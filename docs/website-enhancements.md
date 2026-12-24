# ANVI website enhancements — Phase 1

Branch: `feature/festival-seo-analytics` (preview first; do not merge to `main` until ANVI approves).

## Zero-cost rule
Use open-source code and free tiers only (GitHub, Cloudflare, Google Analytics 4,
Google Search Console, Google Business Profile, Merchant Center). Warn ANVI before
enabling anything that could create a paid bill. The only expected recurring cost is
the Hostinger domain renewal.

## What changed
- SEO: descriptive title, meta description, canonical URL, robots meta, Open Graph /
  Twitter cards, Store/WebSite/FAQ structured data, `robots.txt`, `sitemap.xml`,
  and cache/security headers in `_headers`.
- Festival theme: existing 12-month theme kept; added date-accurate New Year switch
  (26 Dec–5 Jan), a festival announcement bar that updates with the theme, and a
  New Year option in the `?themePreview=1` preview panel.
- Mobile: hero content sits above festival artwork, contact/policy grids stack on
  small screens, cart drawer fits phone widths, horizontal overflow is clipped.
- Analytics: GA4 loader + events are wired but inactive until a Measurement ID is set.
  Events: `view_item`, `add_to_cart`, `begin_checkout`, `whatsapp_click`,
  `instagram_click`, `call_click`, `email_click`, `search`.
  A WhatsApp click is an enquiry, not a purchase — never report it as a sale.

## Connect Google Analytics (free)
1. In Google Analytics, create an account/property for ANVI Fashion Jewellery
   (timezone Asia/Kolkata, currency INR) and a Web data stream for
   `https://store.anvifashion.in`. Keep Enhanced Measurement on.
2. Copy the Measurement ID (`G-XXXXXXXXXX`).
3. In `index.html`, set `window.ANVI_GA_MEASUREMENT_ID = "G-XXXXXXXXXX";`
4. Deploy the preview, visit it, and confirm the visit in GA4 Realtime.
5. Mark `whatsapp_click` as a key event. Link Search Console to GA4.
6. Use UTM links for reels/stories/posters, e.g.
   `https://store.anvifashion.in/?utm_source=instagram&utm_medium=reel&utm_campaign=christmas_gift_edit_2026`

## Search Console (free)
Verify `store.anvifashion.in`, submit `https://store.anvifashion.in/sitemap.xml`,
then check Page Indexing and Core Web Vitals after deployment.

## Next phases
1. Generate crawlable category/product pages from the Google Sheet (see
   `scripts/generate-seo-pages.mjs`) and expand `sitemap.xml`; fill the Sheet
   `link` column with the canonical product URLs.
2. Fill missing `image_link` values (205 of 439 rows had none on 24 Dec 2026) by
   matching Drive photos by product code/title; list exceptions for new photos.
3. Add price/occasion filters, global search, sort, reviews and gift collections.
4. Monthly festival calendar review: variable festival dates checked each year.
