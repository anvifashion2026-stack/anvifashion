#!/usr/bin/env node
/**
 * Phase 2 (not wired into deployment yet): generate crawlable product pages
 * from the public Google Sheet feed, using only Node's standard library.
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

const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;",
}[c]));
const slugify = (v) => String(v || "product").toLowerCase()
  .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80) || "product";
const driveThumb = (raw) => {
  const m = String(raw || "").match(/(?:\/file\/d\/|[?&]id=)([a-zA-Z0-9_-]+)/);
  return m ? `https://drive.google.com/thumbnail?id=${m[1]}&sz=w1000` : String(raw || "");
};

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

const urls = [`${SITE}/`];
for (const product of byTitle.values()) {
  const slug = slugify(`${product.title}-${product.id || ""}`);
  const pageUrl = `${SITE}/products/${slug}/`;
  urls.push(pageUrl);
  const image = driveThumb(product.image_link);
  const price = Number(product.price);
  const description = String(product.description || `${product.title} by ANVI Fashion Jewellery.`).slice(0, 300);
  const schema = {
    "@context": "https://schema.org", "@type": "Product",
    name: product.title, sku: product.id || undefined,
    brand: { "@type": "Brand", name: "ANVI Fashion Jewellery" },
    description, image: image || undefined,
    offers: { "@type": "Offer", url: pageUrl, priceCurrency: "INR", price,
      availability: String(product.availability).includes("out")
        ? "https://schema.org/OutOfStock" : "https://schema.org/InStock" },
  };
  const wa = `https://wa.me/919585511457?text=${encodeURIComponent(`Hi ANVI Fashion Jewellery! I want to order ${product.title} (₹${price}). ${pageUrl}`)}`;
  const html = `<!DOCTYPE html>
<html lang="en-IN"><head><meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(product.title)} | ANVI Fashion Jewellery</title>
<meta name="description" content="${esc(description.slice(0, 155))}">
<link rel="canonical" href="${pageUrl}">
<meta property="og:type" content="product"><meta property="og:title" content="${esc(product.title)}">
<meta property="og:description" content="${esc(description.slice(0, 155))}">
<meta property="og:url" content="${pageUrl}">${image ? `\n<meta property="og:image" content="${esc(image)}">` : ""}
<script type="application/ld+json">${JSON.stringify(schema)}</script>
<style>body{font-family:system-ui,sans-serif;margin:0;color:#26201C;background-color:#FAF6F0;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='56' viewBox='0 0 56 56'%3E%3Cpath d='M14 6l2 6 6 2-6 2-2 6-2-6-6-2 6-2z' fill='%23521E2A' fill-opacity='0.055'/%3E%3Ccircle cx='42' cy='42' r='2.2' fill='%23B08D57' fill-opacity='0.10'/%3E%3C/svg%3E");background-size:56px 56px}main{max-width:760px;margin:0 auto;padding:28px 20px 60px}img{max-width:100%;border-radius:8px}a.btn{display:inline-block;background:#521E2A;color:#FAF6F0;padding:13px 24px;border-radius:4px;text-decoration:none}.price{font-size:24px;color:#521E2A;font-weight:700}</style>
<script async src="https://www.googletagmanager.com/gtag/js?id=G-4W0QKQ8FCX"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-4W0QKQ8FCX',{currency:'INR'});</script></head><body><main>
<p><a href="/">ANVI Fashion Jewellery</a> · ${esc(product.google_product_category || "")} · ${esc(product["sub-category"] || "")}</p>
<h1>${esc(product.title)}</h1>
${image ? `<img src="${esc(image)}" alt="${esc(product.title)}" loading="lazy">` : ""}
<p class="price">₹${price.toLocaleString("en-IN")}</p>
<p>${esc(description)}</p>
<p>Free delivery on orders above ₹1,500. Delivery across India.</p>
<p><a class="btn" href="${wa}">Order on WhatsApp</a> <a href="/#shop">Browse the full catalogue</a></p>
</main></body></html>\n`;
  const dir = path.join(OUT, "products", slug);
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, "index.html"), html);
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${
  urls.map((u) => `  <url><loc>${u}</loc></url>`).join("\n")}\n</urlset>\n`;
await mkdir(OUT, { recursive: true });
await writeFile(path.join(OUT, "sitemap.xml"), sitemap);
console.log(`Generated ${byTitle.size} product pages + sitemap (${urls.length} URLs) in ${OUT}/`);
console.log("Review generated-seo/, then copy products/ and sitemap.xml into the site root in a branch.");
