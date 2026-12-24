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
const FESTIVAL_FX = `<style id="anjok-offset-style">:root{--anjok-top:0px}#anjok-fx-canvas{top:var(--anjok-top)!important;bottom:auto!important;height:calc(100% - var(--anjok-top))!important}#anjok-fx-banner{top:max(56px,calc(var(--anjok-top) + 12px))!important}</style>
<script>/* Keep Anjok Festival FX below the header + announcement bar (ANVI, Dec 2026). */
(function(){function u(){var h=document.querySelector('header'),a=document.getElementById('festivalAnnouncement'),t=0;if(h)t=Math.max(t,h.getBoundingClientRect().bottom);if(a)t=Math.max(t,a.getBoundingClientRect().bottom);t=Math.max(0,Math.min(t,window.innerHeight));document.documentElement.style.setProperty('--anjok-top',Math.round(t)+'px');}var tick=false;function q(){if(tick)return;tick=true;requestAnimationFrame(function(){tick=false;u();});}window.addEventListener('scroll',q,{passive:true});window.addEventListener('resize',q);window.addEventListener('load',u);if(document.readyState!=='loading')u();else document.addEventListener('DOMContentLoaded',u);})();
</script>
<script src="https://festivalvfxanimations.anjoktechnologies.in/assets/festival-fx.js" data-key="a8a2ebee3dffc734" defer></script>`;
const GA_SNIPPET = `<script async src="https://www.googletagmanager.com/gtag/js?id=${GA_ID}"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}',{currency:'INR'});</script>`;
const STYLE = `body{font-family:system-ui,sans-serif;margin:0;color:#26201C;background-color:#FAF6F0;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='56' viewBox='0 0 56 56'%3E%3Cpath d='M14 6l2 6 6 2-6 2-2 6-2-6-6-2 6-2z' fill='%23521E2A' fill-opacity='0.055'/%3E%3Ccircle cx='42' cy='42' r='2.2' fill='%23B08D57' fill-opacity='0.10'/%3E%3C/svg%3E");background-size:56px 56px}main{max-width:860px;margin:0 auto;padding:28px 20px 60px}img{max-width:100%;border-radius:8px}a{color:#521E2A}a.btn{display:inline-block;background:#521E2A;color:#FAF6F0;padding:13px 24px;border-radius:4px;text-decoration:none}.price{font-size:24px;color:#521E2A;font-weight:700}.crumbs{font-size:13.5px;color:#5B4F45}.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:16px;margin-top:20px}.card{background:#fff;border:1px solid #E4D6C7;border-radius:8px;padding:12px;text-decoration:none;color:#26201C}.card img{width:100%;aspect-ratio:1;object-fit:cover}.card .t{font-weight:600;margin:8px 0 2px}.card .p{color:#521E2A;font-weight:700}footer{margin-top:44px;font-size:13px;color:#5B4F45}footer a{margin-right:14px}
main.collection{max-width:1180px}
.tile-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:18px;margin-top:22px}
.tile{background:#fff;border:1px solid #E4D6C7;border-radius:12px;overflow:hidden;text-decoration:none;color:#26201C;display:flex;flex-direction:column;transition:box-shadow .2s,transform .2s}
.tile:hover{box-shadow:0 10px 30px -12px rgba(38,32,28,.25);transform:translateY(-3px)}
.tile-media{position:relative;aspect-ratio:1;background:#F0E1D3;overflow:hidden}
.tile-media img{width:100%;height:100%;object-fit:cover;border-radius:0;display:block}
.tile-media.no-image::after{content:'ANVI';position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-family:Georgia,serif;font-size:34px;letter-spacing:2px;color:#6E2A3A;background:#F0E1D3}
.tile-body{padding:14px 16px 16px;display:flex;flex-direction:column;gap:4px}
.tile-cat{font-size:10.5px;letter-spacing:.14em;text-transform:uppercase;color:#5B4F45}
.tile-name{font-weight:600;font-size:15.5px;line-height:1.35}
.tile-price{color:#521E2A;font-weight:700;font-size:17px;margin-top:2px}
.tile-cta{font-size:12.5px;color:#B08D57;font-weight:600;margin-top:4px}
.product-modal{position:fixed;inset:0;z-index:100;background:rgba(12,14,24,.48);backdrop-filter:blur(3px);display:none;align-items:center;justify-content:center;padding:24px;overscroll-behavior:contain}
.product-modal.open{display:flex}
.product-modal-card{width:min(880px,100%);max-height:calc(100vh - 48px);overflow:auto;background:#fff;border-radius:20px;box-shadow:0 28px 90px rgba(0,0,0,.28);position:relative}
.product-modal-close{position:absolute;right:14px;top:14px;z-index:20;width:42px;height:42px;border-radius:50%;background:#fff;color:#182235;font-size:28px;line-height:1;border:1px solid rgba(0,0,0,.12);box-shadow:0 4px 18px rgba(0,0,0,.16);cursor:pointer}
.pm-grid{display:grid;grid-template-columns:1fr 1fr;gap:0}
.pm-media{background:#F0E1D3;min-height:320px;position:relative}
.pm-media img{width:100%;height:100%;object-fit:cover;border-radius:0;display:block;position:absolute;inset:0}
.pm-media.no-image::after{content:'ANVI';position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-family:Georgia,serif;font-size:44px;letter-spacing:2px;color:#6E2A3A}
.pm-body{padding:30px 30px 34px}
.pm-cat{font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:#B08D57;font-weight:700}
.pm-title{font-family:Georgia,serif;font-size:30px;font-weight:500;margin:8px 0 6px;color:#26201C}
.pm-price{font-size:26px;color:#521E2A;font-weight:700;margin:6px 0 14px}
.pm-desc{color:#5B4F45;font-size:15px;line-height:1.6}
.pm-details{margin:16px 0;font-size:14px;color:#5B4F45}
.pm-details div{display:flex;gap:10px;padding:6px 0;border-bottom:1px solid #F0E1D3}
.pm-details dt{font-weight:700;color:#26201C;min-width:110px}
.pm-actions{display:flex;flex-wrap:wrap;gap:12px;align-items:center;margin-top:20px}
a.btn-wa{display:inline-block;background:#25D366;color:#102d1b;padding:13px 22px;border-radius:6px;text-decoration:none;font-weight:700}
.pm-full{font-weight:600}
.pm-note{font-size:13px;color:#5B4F45;margin-top:14px}
@media(max-width:700px){.tile-grid{grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px}.pm-grid{grid-template-columns:1fr}.pm-media{min-height:260px;aspect-ratio:1}.pm-body{padding:22px}.product-modal{padding:12px}}`
const FOOTER = `<footer><a href="/">Home</a><a href="/#shop">Shop</a><a href="/collections/gifts-under-499/">Gifts under ₹499</a><a href="/collections/gifts-500-999/">Gifts ₹500–₹999</a><a href="/collections/gifts-above-999/">Gifts above ₹999</a><a href="/shipping-returns/">Shipping &amp; Returns</a><a href="/privacy/">Privacy</a><a href="/terms/">Terms</a><a href="/wholesale/">Wholesale</a><p>© ANVI Fashion Jewellery · WhatsApp <a href="https://wa.me/919585511457">95855 11457</a></p></footer>`;


const POPUP_HTML = `<div class="product-modal" id="productModal" aria-hidden="true">
  <div class="product-modal-card" role="dialog" aria-modal="true" aria-labelledby="pmTitle">
    <button class="product-modal-close" id="pmClose" type="button" aria-label="Close product details">&times;</button>
    <div class="pm-grid">
      <div class="pm-media" id="pmMedia"></div>
      <div class="pm-body">
        <div class="pm-cat" id="pmCat"></div>
        <h2 class="pm-title" id="pmTitle"></h2>
        <div class="pm-price" id="pmPrice"></div>
        <p class="pm-desc" id="pmDesc"></p>
        <dl class="pm-details" id="pmDetails"></dl>
        <div class="pm-actions">
          <a class="btn-wa" id="pmWhatsApp" href="https://wa.me/919585511457" target="_blank" rel="noopener">Order on WhatsApp</a>
          <a class="pm-full" id="pmFull" href="/">View full product page</a>
        </div>
        <p class="pm-note">Free delivery on orders above ₹1,500. Payment and delivery are confirmed on WhatsApp.</p>
      </div>
    </div>
  </div>
</div>`;
const POPUP_SCRIPT = `<script>
(function(){
  var dataEl=document.getElementById('collection-products');
  if(!dataEl) return;
  var products={};
  try{ JSON.parse(dataEl.textContent).forEach(function(p){products[p.slug]=p;}); }catch(e){ return; }
  var modal=document.getElementById('productModal'), lastFocus=null, current=null;
  var inr=function(n){return '\\u20B9'+Number(n).toLocaleString('en-IN');};
  function track(name,params){ if(window.gtag) gtag('event',name,params||{}); }
  function open(p){
    current=p; lastFocus=document.activeElement;
    var media=document.getElementById('pmMedia');
    media.className='pm-media'+(p.image?'':' no-image');
    media.innerHTML=p.image?'<img src="" alt="">':'';
    if(p.image){ var img=media.querySelector('img'); img.referrerPolicy='no-referrer'; img.onerror=function(){media.classList.add('no-image');media.innerHTML='';}; img.src=p.image; img.alt=p.alt||p.title; }
    document.getElementById('pmCat').textContent=[p.category,p.subCategory].filter(Boolean).join(' \\u00B7 ');
    document.getElementById('pmTitle').textContent=p.title;
    document.getElementById('pmPrice').textContent=inr(p.price);
    document.getElementById('pmDesc').textContent=p.description||'';
    var rows=[['Product code',p.id],['Material',p.material],['Design',p.design],['Size',p.size],['Colour',p.color]].filter(function(r){return r[1];});
    document.getElementById('pmDetails').innerHTML=rows.map(function(r){
      var d=document.createElement('div'),dt=document.createElement('dt'),dd=document.createElement('dd');
      dt.textContent=r[0]; dd.textContent=r[1]; d.appendChild(dt); d.appendChild(dd); return d.outerHTML;
    }).join('');
    var waText='Hi ANVI Fashion Jewellery! I want to order '+p.title+(p.id?' ('+p.id+')':'')+' ('+inr(p.price)+'). '+p.url;
    document.getElementById('pmWhatsApp').href='https://wa.me/919585511457?text='+encodeURIComponent(waText);
    document.getElementById('pmFull').href=p.url;
    modal.classList.add('open'); modal.setAttribute('aria-hidden','false');
    document.body.style.overflow='hidden';
    document.getElementById('pmClose').focus();
    var item={item_id:p.id||p.slug,item_name:p.title,item_category:p.category,price:p.price,currency:'INR'};
    track('select_item',{items:[item]}); track('view_item',{currency:'INR',value:p.price,items:[item]});
  }
  function close(){
    modal.classList.remove('open'); modal.setAttribute('aria-hidden','true');
    document.body.style.overflow=''; current=null;
    if(lastFocus&&lastFocus.focus) lastFocus.focus();
  }
  document.querySelectorAll('a.tile[data-slug]').forEach(function(a){
    a.addEventListener('click',function(e){
      if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0) return;
      var p=products[a.getAttribute('data-slug')];
      if(!p) return;
      e.preventDefault(); open(p);
    });
  });
  document.getElementById('pmClose').addEventListener('click',close);
  modal.addEventListener('click',function(e){ if(e.target===modal) close(); });
  document.addEventListener('keydown',function(e){ if(e.key==='Escape'&&modal.classList.contains('open')) close(); });
  document.getElementById('pmWhatsApp').addEventListener('click',function(){
    if(!current) return;
    var params={product_id:current.id||current.slug,product_name:current.title,price:current.price,currency:'INR',page_location:location.href};
    track('whatsapp_click',params); track('generate_lead',params);
  });
})();
</script>`;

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
const giftRanges = [
  { slug: "gifts-under-499", name: "Gifts under ₹499", title: "Jewellery Gifts under ₹499 for Her",
    test: (n) => n > 0 && n <= 499,
    description: "Affordable jewellery gifts under ₹499 from ANVI Fashion Jewellery — earrings, chains and festive pieces with WhatsApp ordering and delivery across India." },
  { slug: "gifts-500-999", name: "Gifts ₹500–₹999", title: "Jewellery Gifts ₹500–₹999 for Her",
    test: (n) => n >= 500 && n <= 999,
    description: "Jewellery gifts between ₹500 and ₹999 from ANVI Fashion Jewellery — earrings, chains and festive pieces with WhatsApp ordering and delivery across India." },
  { slug: "gifts-above-999", name: "Gifts above ₹999", title: "Jewellery Gifts above ₹999 for Her",
    test: (n) => n > 999,
    description: "Premium jewellery gifts above ₹999 from ANVI Fashion Jewellery — statement sets and festive pieces with WhatsApp ordering and delivery across India. Free delivery on orders above ₹1,500." },
];
for (const r of giftRanges) {
  const items = products.filter((p) => r.test(p.priceNum)).sort((a, b) => a.priceNum - b.priceNum);
  collections.push({ slug: r.slug, name: r.name, items, title: r.title, description: r.description });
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
  const cards = c.items.map((p) => `<a class="tile" data-slug="${esc(p.slug)}" href="/products/${p.slug}/" aria-label="${esc(p.title)}, ${inr(p.priceNum)} — view details"><div class="tile-media${p.image ? "" : " no-image"}">${p.image ? `<img src="${esc(p.image)}" alt="${esc(altText(p))}" loading="lazy" referrerpolicy="no-referrer" onerror="this.parentElement.classList.add('no-image');this.remove()">` : ""}</div><div class="tile-body"><span class="tile-cat">${esc([p.category, p.subCategory].filter(Boolean).join(" · "))}</span><span class="tile-name">${esc(p.title)}</span><span class="tile-price">${inr(p.priceNum)}</span><span class="tile-cta">Tap to view details</span></div></a>`).join("\n");
  const popupData = c.items.map((p) => ({
    slug: p.slug, id: p.id || "", title: p.title, price: p.priceNum,
    category: p.category, subCategory: p.subCategory, image: p.image || "",
    alt: altText(p), description: String(p.description || "").slice(0, 400),
    material: p.material || "", design: p.design || "", size: p.size || "",
    color: p.color || p.colour || "", url: productUrl(p),
  }));
  const popupJson = JSON.stringify(popupData).replace(/</g, "\\u003c");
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
${GA_SNIPPET}</head><body><main class="collection">
<p class="crumbs"><a href="/">ANVI Fashion Jewellery</a> › ${esc(c.name)}</p>
<h1>${esc(c.title)}</h1>
<p>${esc(c.description)}</p>
<p>${c.items.length} products · Free delivery on orders above ₹1,500 · <a href="/#shop">Shop with filters</a></p>
<div class="tile-grid">
${cards}
</div>
${FOOTER}
</main>
${POPUP_HTML}
<script type="application/json" id="collection-products">${popupJson}</script>
${POPUP_SCRIPT}
${FESTIVAL_FX}</body></html>\n`;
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
  const relatedHtml = related.length ? `<h2>You may also like</h2><div class="grid">${related.map((p) => `<a class="card" href="/products/${p.slug}/">${p.image ? `<img src="${esc(p.image)}" alt="${esc(altText(p))}" loading="lazy" referrerpolicy="no-referrer" onerror="this.parentElement.classList.add('no-image');this.remove()">` : ""}<div class="t">${esc(p.title)}</div><div class="p">${inr(p.priceNum)}</div></a>`).join("")}</div>` : "";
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
</main>${FESTIVAL_FX}</body></html>\n`;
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
