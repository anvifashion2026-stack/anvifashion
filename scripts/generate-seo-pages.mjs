#!/usr/bin/env node
/**
 * Generate crawlable product + collection pages and sitemap.xml from the
 * public Google Sheet feed, using only Node's standard library.
 *
 * Usage: node scripts/generate-seo-pages.mjs [output-dir]
 * Default output: generated-seo/  (review before copying into the site root)
 */
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const SHEET_ID = process.env.ANVI_SHEET_ID || "1xnFi_5M9OwDbhtWFUtrjeKKLa0FnE1j7aHEU8PR36SQ";
const SHEET_GID = process.env.ANVI_SHEET_GID || "263239141";
const SITE = "https://store.anvifashion.in";
const OUT = process.argv[2] || "generated-seo";
const GA_ID = "G-4W0QKQ8FCX";
const OG_IMAGE = `${SITE}/og-image.svg`;

const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;",
}[c]));
const slugify = (v) => String(v || "product")
  .replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase()
  .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80) || "product";
const displayCategory = (v) => String(v || "")
  .replace(/([a-z])([A-Z])/g, "$1 $2").replace(/[_]+/g, " ").trim();
const driveThumb = (raw) => {
  const m = String(raw || "").match(/(?:\/file\/d\/|[?&]id=)([a-zA-Z0-9_-]+)/);
  return m ? `https://drive.google.com/thumbnail?id=${m[1]}&sz=w1000` : String(raw || "");
};
const inr = (n) => `₹${Number(n).toLocaleString("en-IN")}`;
const GA_SNIPPET = `<script async src="https://www.googletagmanager.com/gtag/js?id=${GA_ID}"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}',{currency:'INR'});</script>`;
const STYLE = `body{font-family:system-ui,sans-serif;margin:0;color:#26201C;background-color:#FAF6F0;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='56' viewBox='0 0 56 56'%3E%3Cpath d='M14 6l2 6 6 2-6 2-2 6-2-6-6-2 6-2z' fill='%23521E2A' fill-opacity='0.055'/%3E%3Ccircle cx='42' cy='42' r='2.2' fill='%23B08D57' fill-opacity='0.10'/%3E%3C/svg%3E");background-size:56px 56px}main{max-width:860px;margin:0 auto;padding:28px 20px 60px}img{max-width:100%;border-radius:8px}a{color:#521E2A}a.btn{display:inline-block;background:#521E2A;color:#FAF6F0;padding:13px 24px;border-radius:4px;text-decoration:none}.price{font-size:24px;color:#521E2A;font-weight:700}.crumbs{font-size:13.5px;color:#5B4F45}.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:16px;margin-top:20px}.card{background:#fff;border:1px solid #E4D6C7;border-radius:8px;padding:12px;text-decoration:none;color:#26201C}.card img{width:100%;aspect-ratio:1;object-fit:cover}.card .t{font-weight:600;margin:8px 0 2px}.card .p{color:#521E2A;font-weight:700}footer{margin-top:44px;font-size:13px;color:#5B4F45}footer a{margin-right:14px}`;
const FOOTER = `<footer><a href="/">Home</a><a href="/#shop">Shop</a><a href="/collections/gifts-under-999/">Gifts under ₹999</a><a href="/shipping-returns/">Shipping &amp; Returns</a><a href="/privacy/">Privacy</a><a href="/terms/">Terms</a><a href="/wholesale/">Wholesale</a><p>© ANVI Fashion Jewellery · WhatsApp <a href="https://wa.me/919585511457">95855 11457</a></p></footer>`;

const url = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:json&gid=${SHEET_GID}&headers=1`;
const res = await fetch(url);
if (!res.ok) throw new Error(`Google Sheet HTTP ${res.status}`);
const text = await res.text();
const json = JSON.parse(text.slice(text.indexOf("{"), text.lastIndexOf("}") + 1));
const headers = json.table.cols.map((c) => String(c.label || c.id || "").trim());
const rows = (json.table.rows || []).map((row) => {
  const obj = {};
  headers.forEach((h, i) => { obj[h] = row.c?.[i]?.v ?? row.c?.[i]?.f ?? ""; });
  return obj;
}).filter((r) => r.title && Number(r.price) > 0);

// One page per unique title (variant rows share a page; sizes stay in the shop).
const byTitle = new Map();
for (const row of rows) if (!byTitle.has(row.title)) byTitle.set(row.title, row);
const products = [...byTitle.values()].map((p) => ({
  ...p,
  slug: slugify(`${p.title}-${p.id || ""}`),
  category: displayCategory(p.google_product_category),
  categorySlug: slugify(p.google_product_category || "jewellery"),
  subCategory: displayCategory(p["sub-category"] || ""),
  priceNum: Number(p.price),
  image: driveThumb(p.image_link),
}));
const productUrl = (p) => `${SITE}/products/${p.slug}/`;
const altText = (p) => `${p.title} — ${[p.category, p.subCategory].filter(Boolean).join(" ")} jewellery by ANVI Fashion Jewellery`;

const urls = [`${SITE}/`];

// ---- Collections: main categories + gift budgets ----
const collections = [];
const catMap = new Map();
for (const p of products) {
  if (!catMap.has(p.categorySlug)) catMap.set(p.categorySlug, { slug: p.categorySlug, name: p.category, items: [] });
  catMap.get(p.categorySlug).items.push(p);
}
for (const c of catMap.values()) {
  collections.push({
    ...c,
    title: `${c.name} Jewellery Online in India`,
    description: `Shop ${c.name.toLowerCase()} fashion jewellery online at ANVI Fashion Jewellery — ${c.items.length} designs with WhatsApp ordering and delivery across India. Free delivery on orders above ₹1,500.`,
  });
}
for (const max of [499, 999]) {
  const items = products.filter((p) => p.priceNum <= max).sort((a, b) => a.priceNum - b.priceNum);
  collections.push({
    slug: `gifts-under-${max}`,
    name: `Gifts under ₹${max}`,
    items,
    title: `Jewellery Gifts under ₹${max} for Her`,
    description: `Affordable jewellery gifts under ₹${max} from ANVI Fashion Jewellery — earrings, chains and festive pieces with WhatsApp ordering and delivery across India.`,
  });
}

for (const c of collections) {
  const pageUrl = `${SITE}/collections/${c.slug}/`;
  urls.push(pageUrl);
  const schema = {
    "@context": "https://schema.org", "@type": "CollectionPage",
    name: c.title, description: c.description, url: pageUrl,
    mainEntity: {
      "@type": "ItemList", numberOfItems: c.items.length,
      itemListElement: c.items.slice(0, 50).map((p, i) => ({
        "@type": "ListItem", position: i + 1, url: productUrl(p), name: p.title,
      })),
    },
  };
  const breadcrumb = {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
      { "@type": "ListItem", position: 2, name: c.name, item: pageUrl },
    ],
  };
  const cards = c.items.map((p) => `<a class="card" href="/products/${p.slug}/">${p.image ? `<img src="${esc(p.image)}" alt="${esc(altText(p))}" loading="lazy">` : ""}<div class="t">${esc(p.title)}</div><div class="p">${inr(p.priceNum)}</div></a>`).join("\n");
  const html = `<!DOCTYPE html>
<html lang="en-IN"><head><meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(c.title)} | ANVI Fashion Jewellery</title>
<meta name="description" content="${esc(c.description.slice(0, 155))}">
<link rel="canonical" href="${pageUrl}">
<meta property="og:type" content="website"><meta property="og:site_name" content="ANVI Fashion Jewellery">
<meta property="og:title" content="${esc(c.title)} | ANVI Fashion Jewellery">
<meta property="og:description" content="${esc(c.description.slice(0, 155))}">
<meta property="og:url" content="${pageUrl}"><meta property="og:image" content="${OG_IMAGE}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${OG_IMAGE}">
<script type="application/ld+json">${JSON.stringify(schema)}</script>
<script type="application/ld+json">${JSON.stringify(breadcrumb)}</script>
<style>${STYLE}</style>
${GA_SNIPPET}</head><body><main>
<p class="crumbs"><a href="/">ANVI Fashion Jewellery</a> › ${esc(c.name)}</p>
<h1>${esc(c.title)}</h1>
<p>${esc(c.description)}</p>
<p>${c.items.length} products · Free delivery on orders above ₹1,500 · <a href="/#shop">Shop with filters</a></p>
<div class="grid">
${cards}
</div>
${FOOTER}
</main></body></html>\n`;
  const dir = path.join(OUT, "collections", c.slug);
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, "index.html"), html);
}

// ---- Product pages ----
for (const product of products) {
  const pageUrl = productUrl(product);
  urls.push(pageUrl);
  const image = product.image;
  const price = product.priceNum;
  const description = String(product.description || `${product.title} by ANVI Fashion Jewellery.`).slice(0, 300);
  const schema = {
    "@context": "https://schema.org", "@type": "Product",
    name: product.title, sku: product.id || undefined,
    brand: { "@type": "Brand", name: "ANVI Fashion Jewellery" },
    category: product.category || undefined,
    description, image: image || OG_IMAGE,
    offers: { "@type": "Offer", url: pageUrl, priceCurrency: "INR", price,
      availability: String(product.availability).includes("out")
        ? "https://schema.org/OutOfStock" : "https://schema.org/InStock" },
  };
  const breadcrumb = {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
      { "@type": "ListItem", position: 2, name: product.category, item: `${SITE}/collections/${product.categorySlug}/` },
      { "@type": "ListItem", position: 3, name: product.title, item: pageUrl },
    ],
  };
  const related = products
    .filter((p) => p.title !== product.title && p.categorySlug === product.categorySlug)
    .sort((a, b) => (b.image ? 1 : 0) - (a.image ? 1 : 0))
    .slice(0, 4);
  const relatedHtml = related.length ? `<h2>You may also like</h2><div class="grid">${related.map((p) => `<a class="card" href="/products/${p.slug}/">${p.image ? `<img src="${esc(p.image)}" alt="${esc(altText(p))}" loading="lazy">` : ""}<div class="t">${esc(p.title)}</div><div class="p">${inr(p.priceNum)}</div></a>`).join("")}</div>` : "";
  const wa = `https://wa.me/919585511457?text=${encodeURIComponent(`Hi ANVI Fashion Jewellery! I want to order ${product.title} (₹${price}). ${pageUrl}`)}`;
  const html = `<!DOCTYPE html>
<html lang="en-IN"><head><meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(product.title)} | ANVI Fashion Jewellery</title>
<meta name="description" content="${esc(description.slice(0, 155))}">
<link rel="canonical" href="${pageUrl}">
<meta property="og:type" content="product"><meta property="og:site_name" content="ANVI Fashion Jewellery">
<meta property="og:title" content="${esc(product.title)} | ANVI Fashion Jewellery">
<meta property="og:description" content="${esc(description.slice(0, 155))}">
<meta property="og:url" content="${pageUrl}"><meta property="og:image" content="${esc(image || OG_IMAGE)}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${esc(image || OG_IMAGE)}">
<script type="application/ld+json">${JSON.stringify(schema)}</script>
<script type="application/ld+json">${JSON.stringify(breadcrumb)}</script>
<style>${STYLE}</style>
${GA_SNIPPET}</head><body><main>
<p class="crumbs"><a href="/">ANVI Fashion Jewellery</a> › <a href="/collections/${product.categorySlug}/">${esc(product.category)}</a>${product.subCategory ? ` › ${esc(product.subCategory)}` : ""} › ${esc(product.title)}</p>
<h1>${esc(product.title)}</h1>
${image ? `<img src="${esc(image)}" alt="${esc(altText(product))}" loading="lazy">` : ""}
<p class="price">${inr(price)}</p>
<p>${esc(description)}</p>
<p>Free delivery on orders above ₹1,500. Delivery across India. Payment and delivery are confirmed on WhatsApp.</p>
<p><a class="btn" href="${wa}">Order on WhatsApp</a> <a href="/collections/${product.categorySlug}/">More ${esc(product.category)}</a> · <a href="/#shop">Browse the full catalogue</a></p>
${relatedHtml}
${FOOTER}
</main></body></html>\n`;
  const dir = path.join(OUT, "products", product.slug);
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, "index.html"), html);
}

// Static information pages live in the repo root; list them in the sitemap.
for (const slug of ["privacy", "terms", "shipping-returns", "wholesale"]) {
  urls.push(`${SITE}/${slug}/`);
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${
  urls.map((u) => `  <url><loc>${u}</loc></url>`).join("\n")}\n</urlset>\n`;
await mkdir(OUT, { recursive: true });
await writeFile(path.join(OUT, "sitemap.xml"), sitemap);
console.log(`Generated ${products.length} product pages + ${collections.length} collection pages + sitemap (${urls.length} URLs) in ${OUT}/`);
console.log("Review generated-seo/, then copy products/, collections/ and sitemap.xml into the site root in a branch.");
