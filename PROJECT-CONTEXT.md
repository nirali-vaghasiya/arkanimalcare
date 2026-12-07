# ARK Animal Care — Project Context
# Internal working log only — gitignored, never committed (see .clauderules 0.3)
# RULE: read this file before starting any prompt; update it after finishing any prompt (.clauderules Section K)

## Project overview

- Stack: Next.js 16, React 19, TypeScript, Tailwind CSS 4
- Backend: WordPress at https://arkanimalcare.getkgkrunch.com (dev/staging backend — production domain not yet confirmed)
- API: WPGraphQL at https://arkanimalcare.getkgkrunch.com/graphql (confirmed present via .env). WooCommerce/WooGraphQL presence NOT yet confirmed on the backend — needs checking before building any shop/product page.
- Project is well past the scaffold: home, listing/category/brand/product/news pages, header/footer, static pages and two stockist locators exist (see Log, newest first). NOTE: update numbers 31–38 appear twice in the Log (product/news work and stockist work were logged in separate sessions); the stockist ones sit lower in the file, around "update 31 — Stockist plugins audited".
- Rules file: .clauderules (adapted from the ARK Equine project's rules on 2026-12-04).

## Open questions / blockers (see .clauderules F2)

- [ ] Confirm whether WooCommerce + WooGraphQL is actually active on the backend, or whether this is a non-ecommerce content site
- [ ] Confirm which WP Menu location maps to the header nav
- [ ] Confirm production WordPress domain (currently only arkanimalcare.getkgkrunch.com dev/staging backend is known)
- [ ] Design tokens (colors, fonts, spacing) not yet measured from the live site

## Stockist locators — current state (summary, 2026-12-04)

- Two WP plugins exist: `kg-stockist-locator` (new, CPT `kg_stockist`, 97 stockists, WP page 1690) and `store-locator-le` / SLP (old, 218 rows, WP pages 56 `/stockists/` + 617 `/distributeurs/`). Neither plugin was modified.
- Next routes: `/find-your-nearest-stockist` (KG; all stockists numbered on load, search, UK block, notice, `?kg_q=` deep link) and `/stockists` (SLP; instructions on load, radius select, up to 25 results, local contacts from the WP page). Floating banner (dark card, WP-settings driven, dismissable) is in `app/layout.tsx`.
- Rule: stockist data changes in WP do NOT reach the site automatically. Everything is `use cache` (weekly) + tags `all`/`stockists`; clear via `/api/revalidate?secret=<REVALIDATE_SECRET>&tag=stockists` or `tag=all`. Secret is in `.env` (restart dev server after changing it; set the same in Vercel).
- Backend helper plugin lives OUTSIDE this repo (rule 0.5): `F:\Wamp64\www\arkanimalcare0412\wp-content\plugins\ark-headless\` (files: `ark-headless.php`, `includes/settings.php` [CORS origins only], `cors.php`, `rest-stockist.php` [`/ark-headless/v1/stockist-settings`, `/stockists`], `rest-slp.php` [`/slp-settings`, `/page?slug=`, `/slp-geocode?q=&region=` (Google via SLP's own class, cached 30 days)]). `revalidate.php` was removed (no auto-ping). Any plugin edit must be reported to the user (rule 0.5).
- STATUS: both locators DONE. `ark-headless` (incl. `slp-geocode`) is uploaded live; `/stockists` page layout (form, full-width Leaflet map, SLP credit, message, 2-col cards, plain contacts) and results match the WP page (user confirmed). SLP is used only by WP page 56 (+ French 617); `staldren` post just links to it; main nav button uses the KG locator.
- Remaining user to-dos: (1) restart dev server so `REVALIDATE_SECRET` loads (clear URL returned 401 before), then open the clear-cache URL once; (2) decide redirects for old WP URLs (`/stockists/`, `/distributeurs/`) + French `/distributeurs/` (not built); (3) set `REVALIDATE_SECRET` in Vercel at deploy and open the clear URL once after; (4) `git add` the new untracked files (app/stockists, app/api/slp, src/components/slp, useSlpLocator, slp lib/types).
- Not verified: the clear-cache URL success path; mobile layout of the new `/stockists` map-on-top layout.

## SEO (Yoast) — current state, read this first (2026-12-07)

- NOTE: update numbers 62–68 appear twice in the Log below (SEO/sitemap work and cache/contact-form/product work were logged in separate sessions). Where the older SEO entries (63–68, "SEO ... aligned", JSON-LD, sitemap) disagree with this block, this block wins.
- Source: WPGraphQL Yoast SEO Addon (installed on WP). Fields in `src/lib/queries/seo.ts` (`SEO_FIELDS`, `SEO_FIELDS_TAXONOMY` without `readingTime`). Mapper `src/lib/seoMetadata.ts` (`seoToMetadata`) makes the head match WP: no meta description when Yoast has none, og/twitter title without " - Ark Animal Care", twitter card `summary`, og:site_name, image size/alt, article:modified_time, reading-time label, robots max-* values, canonical = path only, no trailing slash. JSON-LD: `lib/seoSchema.ts` + `components/seo/JsonLd.tsx` (WP origin swapped for `NEXT_PUBLIC_SITE_URL`).
- Where seo is fetched (one WP call per page): inside the page's own query — ACF pages (`acfPage.ts` -> `{acf, seo}`: home, about, contact, team, privacy, terms, christmas), listings (`products.ts`), product detail (`productPage.ts`), post (REST `yoast_head_json` via `lib/yoastToSeo.ts`). Only 9 static pages (stockists, find-your-nearest-stockist, newsletter, cookie-policy-eu/uk, biotin/calcium/udder-vital bolus, flash-nopa bolus) still use the separate cached `getSeo` + `PageJsonLd`. `/news` has no WP page (fixed fallback title, no schema); `/biotin-hoof-bolus` and `/calcium-bolus` have no WP page either.
- Sitemap + robots: mirrored from WP, not hand-built. `/sitemap_index.xml` and `/<type>-sitemap.xml` via rewrites in `next.config.mjs` -> `app/api/sitemap/[name]/route.ts`; `app/robots.txt/route.ts`; helper `src/lib/wpSitemap.ts` (fetch WP file, cache 1 week, swap domain, drop XSL, strip trailing slash, drop all `/fr/` URLs). `/sitemap.xml` 308 -> `/sitemap_index.xml`. Old `app/sitemap.ts` / `app/robots.ts` deleted.
- Check result: URL counts per sub-sitemap match WP (minus 18 French). Known no-route groups in the mirror (404 on Next): `post_tag`, `product_tag`, `category`, `attachment` (130) sitemaps and some WP-only pages. User decides: hide them in Yoast (Settings > Content types / Taxonomies) or ask Claude to filter them in Next. My URL-resolve check was unreliable (dev returns 200 for notFound).
- Favicon: `icons` in `app/layout.tsx` + `/favicon.ico` rewritten to `/images/cropped-arkfav-1.png`. `app/favicon.ico.bak` is the old file kept only for undo, safe to delete.
- Stockist banner: white->red rounded-full pill, 24rem wide, taller (p-2.5); WP banner colours no longer used.
- User to-do: set `NEXT_PUBLIC_SITE_URL` locally and on Vercel (sitemap, robots, schema, canonical base; fallback localhost:3000); restart dev server after `next.config.mjs` changes; clear SEO cache with `/api/revalidate?secret=...&tag=seo` (or `tag=all`); fill Yoast titles/descriptions in WP (most are empty).

## Log

### 2026-12-07 (update 75) — Listing pages = 2 calls (head, then grid)
- `queries/products.ts`: `get{Category,Brand}Head(slug)` + `get{Category,Brand}Grid(slug, sort)`, `getAllProductsHead()` + `getAllProductsGrid(sort)` (all `use cache`, 1h, same tags). Head = hero, tabs, banner, seo (no searchParams, paints first screen); grid streams in Suspense with `ProductsGridSkeleton`. `ListingBody` split into `ListingToolbar` + `ListingGrid`. Pages no longer wrap everything in Suspense. Old `get*Page` removed.
- Prod build tested: tab click soft-navigates, hero + tabs show at once. Clicking before hydration (~0.5s after load, first-ever load up to 3.5s) is a normal full reload.

### 2026-12-07 (update 74) — Instant navigation: prefetch links + related products stream separately
- `prefetch` (full per-link prefetch, partialPrefetching is on) added to `ProductCard`, `CategoryFilterNav` pills, header menu + submenu links, mobile menu links, so click shows page with warm cache at once.
- Product page: related products removed from the main GraphQL query; new `queries/relatedProducts.ts` (own `use cache`, tag `product:<slug>`) + `RelatedProductsLoader` (Suspense + `RelatedProductsSkeleton`). First screen no longer waits for related. This breaks the "1 call per page" rule for product page on purpose (user ask): now 2 cached calls.
- Not browser-verified; cold cache still waits on slow WP (skeleton shows via loading.tsx).

### 2026-12-07 (update 73) — Cache audit wrap-up: plugin live, tested, final cache map
- Plugin `ark-headless` (`graphql-globals.php` + require in `ark-headless.php`) is uploaded live. Verified on live GraphQL: `arkGlobals` returns stockist/cookie/banner, `arkExtras` returns documents. Layout = 1 GraphQL call, product page = 1 GraphQL call. Whole site: every page = 1 WP call (cold); static pages 1 seo call.
- Bug fixed: bundled `arkExtras.content` is blank for Avia products (theme shortcodes do not render inside GraphQL), so `productPage.ts` makes one extra REST `wp/v2/product` call only when description AND bundled content are empty (flash-bolus, nopa-bolus, udder-vital-bolus, ark-first-start-*).
- Cache lifetimes: everything 1 week (`weeks`) except products/category/brand/product pages = 1 hour (`hours`). SEO, banner, robots.txt and Yoast sitemaps were moved to 1 week. `/favicon.ico` is rewritten to `/images/cropped-arkfav-1.png` and `/favicon.ico` + `/images/*` get `Cache-Control` 1 week (next.config.mjs); before it fell into `[slug]` (4.8s).
- Fixed: product page "use cache took too long" (REST calls were sequential), category/brand SEO (`readingTime` not on TaxonomySEO).
- Clear tags: `all`, `site`, `pages`, `page:<slug>`, `seo`, `products`, `categories`, `brands`, `product:|category:|brand:<slug>`, `news`, `post:<slug>`, `page:news`, `stockists`, `cookies`, `banner`. WP edits do NOT auto-refresh; open `/api/revalidate?secret=...&tag=...`.
- Slow cold loads (~2s on /product-category/sheep, 15s+ some days) = WP host (even a trivial GraphQL query takes ~2s); cached pages 0.15–0.3s. Fix is WP side (object cache / WPGraphQL Smart Cache / fast host).
- Not verified: production build; `.env` has a space after `REVALIDATE_SECRET=` (Next trims it, curl needs trimming). User to-do: set `REVALIDATE_SECRET`, `NEXT_PUBLIC_SITE_URL`, GA/GTM vars on Vercel, open `tag=all` once after deploy.

### 2026-12-07 (update 72) — Footer link hover animation
- Bug: footer links used `hover:text-primary`, and the email link is already primary red, so hover showed nothing (and dark red on dark bg was hard to see).
- Fix in `src/components/layout/Footer.tsx`: hover text white + a white 2px underline that slides 0 → full width (300ms), same pattern as header menu links. Applies to quick links, bottom links (`BOTTOM_LINK` const) and the WYSIWYG address/phone/email links (via `[&_a]` selectors).
- Not browser-verified yet; user to reload and check.

### 2026-12-07 (update 71) — Product detail page = ONE GraphQL call
- New `src/lib/queries/productPage.ts` (`getProductPage(slug)`): product + Yoast seo + _arkpt template meta + related (first category, 5, newest first) in one query, adapted to the old WCProduct shape so components are unchanged. `productTemplate.ts` removed; old REST `getProductPage` removed from products.ts. Unknown slug (WPGraphQL throws) = notFound.
- Plugin `ark-headless/includes/graphql-globals.php` also adds Product field `arkExtras` (documents + Avia-rendered content, via internal REST). Not live yet: without it the code falls back to the 2 old REST calls (documents, wp/v2 content when description empty). Verified fallback on 7 products (Avia content on flash-bolus/nopa-bolus OK).
- User to-do: upload the updated `graphql-globals.php` (same file as update 70), then `tag=all`.

### 2026-12-07 (update 70) — Post page = 1 REST call; layout globals = 1 GraphQL call (needs plugin upload)
- Post `/[slug]`: seo now comes from the REST post's own `yoast_head_json` (`lib/yoastToSeo.ts`, entities decoded) inside `getPostPage` -> 1 call. Meta tags identical to the old GraphQL ones, plus og:image/twitter:image (Staldren) that GraphQL lacked; JSON-LD from REST differs slightly (en-US, breadcrumb without "News").
- Layout: plugin `ark-headless` NEW `includes/graphql-globals.php` (+ one `require_once`) adds GraphQL field `arkGlobals` (JSON of stockist/cookie/banner settings via internal rest_do_request). `site.ts` asks for it in the same query; on error it retries without it and `getStockistSettings`/`getBanner`/`getCookieData` fall back to their own REST fetch, so nothing breaks before the upload. Site cache entry carries tags site + stockists + cookies + banner.
- User to-do: upload the 2 plugin files to live WP, then open `tag=all` once (the site entry cached in fallback mode lasts a week otherwise). Not tested against a WP that has the field.

### 2026-12-07 (update 69) — One WP call per page (ACF/listing/product pages carry their own Yoast seo)
- `fetchAcfPage` (`queries/acfPage.ts`) = page ACF + `seo` in ONE GraphQL call; home/about/contact/team/privacy/terms/christmas use `getXPage()` -> `{acf, seo}` (React `cache()` so metadata + body share it). Listing queries (all/category/brand) and `getProductTemplate` also include `seo`; generateMetadata reads it (listings use `DEFAULT_SORT` entry). `/news` no longer calls seo (no WP page, always null).
- Bug found: taxonomy seo (productCategory/Brand) has no `readingTime`; `SEO_FIELDS_TAXONOMY` omits it (the old separate seo call was silently failing for category/brand).
- Still >1 call: product detail (1 GraphQL + REST product/docs/related, parallel), post (REST + seo GraphQL), layout globals (site GraphQL + 3 ark-headless REST: stockist, cookie, banner). 15 static pages = 1 seo call.

### 2026-12-07 (update 68) — Full cache audit: ACF pages + site (header/footer/menu) now `use cache` + tags
- Bug: home/about/contact/team/privacy/terms/christmas and `getSite()` (header, footer, menu, TeamCTA) had no `use cache`/tags; `fetchGraphQL` had a 1-week fetch-cache without tags, so `tag=all` never cleared them (products/seo passed tags manually).
- Fix: `fetchGraphQL` is now `cache: "no-store"` (no tags param) — only `use cache` caches. 7 ACF queries: `use cache` + `pageTags(slug)` (`all`,`pages`,`page:<slug>`, home = `page:home`) + `cacheLife("weeks")`. `getSite` -> inner `loadSite()` cached with `siteTags()` (`all`,`site`). `TAG_PATTERN` accepts `site`, `pages`. SEO tag `page:<slug>` is the same as the page tag, so one clear covers both.
- Clear: `/api/revalidate?secret=...&tag=all` (or `site`, `pages`, `page:about-us`). tsc clean; not run in browser. User: restart dev server, redeploy.

### 2026-12-07 (update 67) — Contact form submits into WPForms (form id 2103)
- Flow: `ContactForm` (client) -> `POST /api/contact` (`app/api/contact/route.ts`: validation, honeypot `website`) -> `src/lib/submitContact.ts` -> WP `POST /wp-json/ark-headless/v1/wpforms-submit`. Mailto fallback removed. New `ui/Spinner.tsx`, `types/contactForm.ts`. Form uses `noValidate` + field-wise error text under each field (no browser popups); error clears on edit, focus goes to first bad field.
- WP (ark-headless, local copy only): NEW `includes/rest-wpforms.php` + one `require_once` in `ark-headless.php`. Runs WPForms' own `process()` so WPForms sends its notification mail and saves the entry. Fields matched by type/label (no IDs). Allowed forms: filter `ark_hl_wpforms_allowed_forms`, default `[2103]`.
- Bugs fixed on live testing (each needed a re-upload of `rest-wpforms.php`): (1) checkbox must be sent as choice label (or value if show_values), not the key; (2) bypass `wpforms_process_anti_spam_direct_post_bypass` (Modern Anti-spam "Direct POST"); (3) bypass `wpforms_process_time_limit_check_bypass` (time-limit setting). Honeypot filter bypassed too. Debug trick: curl the endpoint, read `errors` per field id.
- Finding: WPForms Lite 2.0.5.2 has no Entries screen (Pro); Lite only keeps a hidden entry backup. Mail comes from WPForms; seeing entries in admin needs Pro.
- Status: after fix 3 not re-tested by the user yet. User to-do: re-upload latest `rest-wpforms.php`; WPForms 2103 > Notifications Send To/From; submit a test, check inbox/spam (WP Mail SMTP if no mail). Form 2103 is not on the local WP.

### 2026-12-07 (update 68) — sitemap + robots.txt now mirror WP (Yoast)
- Replaced hand-built `app/sitemap.ts` / `app/robots.ts` (deleted) with: `/sitemap_index.xml` and `/<type>-sitemap.xml` (rewrites in `next.config.mjs` -> `app/api/sitemap/[name]/route.ts`), `app/robots.txt/route.ts`, helper `src/lib/wpSitemap.ts`. They fetch WP's Yoast files (cached 1h, tags `all`,`seo`), swap the WP origin for `NEXT_PUBLIC_SITE_URL`, drop the XSL line, strip trailing slash from page URLs. `/sitemap.xml` redirects (308) to `/sitemap_index.xml`. robots.txt = WP's rules + Yoast block with `Sitemap: <site>/sitemap_index.xml`.
- French: `rewriteSitemap` drops every `<url>` whose path starts with `/fr/` (18 entries were there); verified 0 left in all sub-sitemaps. The sitemap index itself still lists all 9 files.
- Needs a dev-server restart after the `next.config.mjs` change (it restarted itself here).
- Because it is a mirror, the Next sitemap lists whatever Yoast lists: attachment, tag, category, `/fr/` and some WP-only pages have no Next route (404). Fix is on the WP side (Yoast > Settings > Content types/Taxonomies: hide those from search results) or ask me to filter them in Next.

### 2026-12-07 (update 67) — SEO head compared with WP (`/product/aminofeed`) and aligned
- Finding: WP head = Yoast (title, canonical, robots, og:url, og:site_name, og:image + size/type, article:modified_time, twitter label/data, schema) + Enfold theme (og:title / twitter:title = plain post title without " - Ark Animal Care", og:description, og:type, twitter:card=summary). WP prints NO meta description when Yoast's is empty. Yoast's own `get_head` still has the suffix in og_title, so the plain title is a theme thing.
- `seoMetadata.ts` now: no fallback description when Yoast has none (null = no tag), social titles without the site suffix, twitter card `summary`, og:site_name, image width/height/alt, article:modified_time, reading-time twitter label/data, robots max-snippet/-image-preview/-video-preview. Query adds `opengraphSiteName`, `opengraphModifiedTime`, `readingTime`, image alt/size.
- Verified on localhost vs live WP for aminofeed: all tags present and equal except domain. Not copied: `og:image:type`, `og:article:published_time` (GraphQL gives empty), WP category pages' odd og:title ("Ark Animal Care").

### 2026-12-07 (update 66) — Favicon + stockist banner restyle
- Favicon: `icons: { icon: "/images/cropped-arkfav-1.png" }` in `app/layout.tsx`; old `app/favicon.ico` renamed to `app/favicon.ico.bak` (it would add a second icon link; rename back to undo).
- `FloatingStockistBanner.tsx`: dark/green card replaced by a white rounded-full pill with theme tokens (`border-border`, `bg-primary/10` pin, `bg-primary` arrow, `text-ink-dark`/`text-muted`, round close button). WP banner bg/color settings no longer used for colours (text, position, exclude ids still from WP). Checked on localhost desktop; mobile not checked.

### 2026-12-07 (update 65) — JSON-LD on the remaining static pages
- `src/components/seo/PageJsonLd.tsx` (async wrapper, cached `getSeo("page", uri)`; small deviation from "components never fetch", it reuses the metadata call) added to 15 static pages + `/our-products_en`. Verified schema present on 14; `/biotin-hoof-bolus` and `/calcium-bolus` have no WP page at that URI (GraphQL null), so no schema and fallback metadata only (same as WP having none). `/news` also has no WP page, so no schema.
- `.env`: only `NEXT_PUBLIC_SITE_URL` is missing (set it locally and on Vercel).

### 2026-12-07 (update 64) — JSON-LD schema, sitemap.xml, robots.txt
- `seo.schema.raw` added to the seo query; `src/lib/seoSchema.ts` swaps WP origin for `NEXT_PUBLIC_SITE_URL` and escapes `<`; `src/components/seo/JsonLd.tsx`. Rendered on home, post, product, category, brand (pages call cached `getSeo` in parallel). NOT on the 15 static pages / news / our-products_en yet.
- `app/sitemap.ts` (62 URLs: static routes + posts + products + category/brand from filter pills; no trailing slash) and `app/robots.ts` (allow all, disallow `/api/`, sitemap line). Verified on localhost, tsc clean. Schema URLs keep WP's trailing slash (canonical tag does not).
- User to-do: set `NEXT_PUBLIC_SITE_URL` in production; remember WP robots/sitemap (Yoast) are separate from these.

### 2026-12-07 (update 63) — Yoast SEO via WPGraphQL → `generateMetadata`
- User installed "WPGraphQL Yoast SEO Addon" on WP. `seo{}` works on page (URI), post/product/productCategory/productBrand (SLUG). Verified on localhost: title, canonical, og:title/type match Yoast.
- New: `src/lib/queries/seo.ts` (`getSeo`, `use cache` 1h, tags `all`,`seo`,`<type>:<slug>`; failure -> null), `src/lib/seoMetadata.ts` (`seoToMetadata`, `getSeoMetadata`, `pageSeo(uri, fallback)`), `src/types/seo.ts`. `seo` added to `TAG_PATTERN`; `metadataBase` (from `NEXT_PUBLIC_SITE_URL`, else localhost:3000) in `app/layout.tsx`.
- `generateMetadata` on: home, `[slug]` (post), product, category, brand, `/news`, `/our-products_en`, and the 15 static pages (old hardcoded text kept as fallback via `pageSeo("/<folder>/", fallback)`).
- Canonical = Yoast path only (WP domain dropped), trailing slash removed (Next redirects `/x/` to `/x`). Empty Yoast description -> layout default stays.
- Gaps: `/news` has no WP page at `/news/` (seo null) so it uses the fallback title; JSON-LD schema, sitemap.ts, robots.ts not built; most Yoast meta descriptions are empty in WP; og:type of pages shows "article". User to-do: fill Yoast titles/descriptions in WP; set `NEXT_PUBLIC_SITE_URL` for production. Clear: `/api/revalidate?secret=...&tag=seo`.

### 2026-12-07 (update 62) — Google Site Kit (WP plugin) replaced in Next.js: GA4 + GTM + Consent Mode
- Finding: WP "Site Kit" 1.192.0 only prints tags through the WP theme, so Next had no analytics. On WP, GA4 `G-TWDD4033Y0` and GTM `GTM-TB9BFZ6L` both come from Site Kit (GA4 + Tag Manager modules). Enfold (Theme Options > Google Services) ALSO injects the same GA4 code after consent, so WP loads it from 2 places (left as is; harmless, WP front is going away).
- Done: `src/components/layout/GoogleAnalytics.tsx` (used in `app/layout.tsx`), same behaviour as WP: Consent Mode default denied, GA4 + GTM always load (+ GTM noscript), `analytics_storage` -> granted when cookies accepted AND "tracking" toggle on (`isServiceAllowed("tracking")`). `saveConsent` in `src/lib/consent.ts` fires `ark-consent-changed` so it updates without reload.
- Env: `NEXT_PUBLIC_GA_ID=G-TWDD4033Y0`, `NEXT_PUBLIC_GTM_ID=GTM-TB9BFZ6L` in `.env` (public IDs, not secrets).
- Verified in browser (localhost:3000): gtag.js + gtm.js load, dataLayer order consent default -> config -> update, accept gives `granted`, no console errors.
- User to-do: (1) set both env vars in Vercel + redeploy; (2) open GTM container `GTM-TB9BFZ6L` and make sure it has no GA4 tag (else double count; WP had the same setup); (3) tell Claude the Search Console verification method (WP source has no meta tag) so it can be added via `metadata.verification.google`; (4) after deploy, check GA Realtime. Dev/localhost visits also hit the same GA property (use a hostname filter in GA).
- Unrelated finding: Next "Call us" link is `tel:+` (broken) on home TeamCTA, and shows 433552 while header/footer show 433203. Not fixed.

### 2026-12-07 (update 62) — Newsletter form behaves like WP (Mailchimp)
- `/newsletter-subscription`: form moved to client component `src/components/newsletter/NewsletterForm.tsx`; page stays thin. Same fields as WP (EMAIL, FNAME, LNAME, MMERGE8, `gdpr[121832]` required, honeypot).
- Submit goes to Mailchimp JSONP (`/subscribe/post-json`), inline success/error message, 15s timeout shows an error.
- Finding: Mailchimp returns `result: "redirect", msg: "captcha"` for this list, so JSON subscribe cannot finish. On "redirect" the form is posted natively in a new tab (Mailchimp hosted captcha page) with an info message here.
- Not verified after the captcha-redirect fix (browser tool was blocked). User to-do: test once; to get inline success with no captcha, turn captcha off in Mailchimp audience settings (Mailchimp side, not code). No WP plugin changed.

### 2026-12-07 (update 61) — Simple Banner (WP plugin) wired into Next.js
- WP "Simple Banner" v3.3.3 (free, no Pro) shows a top bar via its own JS, so Next.js never showed it. Settings live in wp_options (`simple_banner_text`, `simple_banner_color`, `simple_banner_text_color`, `simple_banner_link_color`, `simple_banner_font_size`, `hide_simple_banner`).
- Next side done: `src/lib/queries/banner.ts` (cache tag `banner`, 1 hour), `src/components/layout/SimpleBanner.tsx`, placed above Header in `app/layout.tsx`; `banner` added to `cacheTags.ts`. Banner Visibility "Show Banner" in WP => shown, "Hide Banner"/empty text => hidden. Close button not supported (it is off in WP).
- NOT done (blocked, WP plugin folder write was refused): user must add `includes/rest-banner.php` (endpoint `/wp-json/ark-headless/v1/banner-settings`) to the `ark-headless` plugin and one `require_once` line in `ark-headless.php`. Until then the banner stays hidden (fetch fails -> null).
- Not verified: Next.js not run/built after this change. Current WP banner text is the old Dec 2024 Christmas message; user must update it before choosing Show Banner. Clear cache: `/api/revalidate?secret=...&tag=banner`.

### 2026-12-07 (update 60) — WP snippet "Ark — Sitewide Page Design Refresh": decision notes
- It only styles the WP Enfold frontend (hero, CTA, grids, pills); Next.js reads WP via REST/GraphQL only, so it has no effect on Next. Once the domain points to Next, the snippet can be removed: deactivate first (do not delete), check WP front, Next site and `/our-team/`, then delete (keep a copy of the code). Needs the user in WP admin; Claude has not touched it (rule 0.5).
- Still needed WP-side for Next (unrelated to the snippet): team page id 1065 keeps its Enfold structure (parsed by `parseTeamPage`); Staldren featured media 539 is not public in REST (Yoast og_image fallback used); old URL redirects (`/stockists/`, `/distributeurs/`) still undecided.

### 2026-12-07 (update 59) — Mobile fix for post content + 404 page
- `app/wp-content.css` (`.prose`): tables scroll inside the article (WP quote table was widening the page to 680px), images/video/iframe max-width 100%, `overflow-wrap:anywhere`. `PostShare` grid is 3x3 on mobile, 9 in a row from `sm`.
- New `app/not-found.tsx`: hero ("Let’s get you back on track."), Explore our products + Contact the team buttons, TeamCTA. Used by unknown URLs and every `notFound()`. Dev returns HTTP 200 for it (cacheComponents streaming); production status and mobile layout not checked.
- Snippet gap check (latest): not built on purpose/yet = WP category archive (`/category/...` 404) and a search page.

### 2026-12-07 (update 58) — Share links got a full URL
- Bug: `PostShare` built links from `NEXT_PUBLIC_SITE_URL` (not set) so Facebook got `u=/staldren/`. Now a client component taking `path`; origin = `window.location.origin` after mount (env var used only as the first value). Facebook link also adds `&t=<title>` like WP. Verified on localhost. Caveat: with JS off the link has no origin.

### 2026-12-07 (update 57) — Single post: container + WP share row
- Hero, featured image, body and share now sit in the same `max-w-[1460px]` container as header/CTA (left-aligned; text column `max-w-4xl`). Before, hero/body were centered at `max-w-4xl` and misaligned with the rest.
- `PostShare`: all 9 WP networks (Facebook, X, WhatsApp, Pinterest, LinkedIn, Tumblr, VK, Reddit, Email) as plain links in a boxed row; glyph letters instead of brand icons (add an icon lib if exact icons are wanted).
- Known, not fixed: header stockist button overflows ~14px at 1024px width (horizontal scroll). Mobile width of the post page not checked.

### 2026-12-07 (update 56) — News fixes: English only, image fallback, single post page
- `/news`: only English posts (`isEnglishPost` drops Polylang `/fr/` links; REST `lang` param is ignored). Card/post image falls back to Yoast `og_image` when REST featured media is not public (Staldren, Derbymed).
- Single post: breadcrumb Home / News (no duplicate), "min read" removed, meta = date / in category / by author (author from `yoast_head_json.author`; REST users endpoint is 401). Featured image shown above text unless the content already contains it. Added `PostShare` (Share this entry links). Hero width = body width (max-w-4xl).

### 2026-12-07 (update 55) — News card excerpt + Team page
- `NewsCard`: excerpt (WP post excerpt, 140 chars) + "Read the story →" link text (grid + More from Ark). New `/our-team/` route: WP page `our-team` (id 1065, Enfold) parsed by `lib/parseTeamPage.ts` via `queries/team.ts` (cached weekly, tag `page:our-team`), `TeamMemberCard`, loading.tsx. Parser depends on Enfold markup; if WP page structure changes it shows 404. tsc clean, both pages 200.

### 2026-12-07 (update 54) — Listing toolbar links keep the scroll position
- Sort by / Display options, the asc/desc arrow and the pagination numbers now use `<Link scroll={false}>` (`ToolbarMenu`, `ProductSortBar`, `ProductPagination`), so changing sort/display/page no longer jumps to the top of the page. Side effect: after going to page 2 the user stays at the same scroll depth.
- Not verified in the browser (curl/tsc only).

### 2026-12-07 (update 53) — Sort by now matches WP Enfold exactly (all 10 options)
- Options/order as WP: Default, Custom, Name, Price, Date, Popularity, Average rating, Relevance, Random, Product ID. `lib/productSort.ts` is the single source (labels, default direction, GraphQL mapping, href builder).
- Verified against live WP pages (`?product_order=..&avia_extended_shop_select=yes`): WP relevance outside a search = newest first, so Relevance -> GraphQL DATE. Direction defaults: date / id / relevance start DESC, name / price / custom start ASC; popularity, rating, random, default have no asc/desc arrow. Custom reversed = [MENU_ORDER DESC, NAME DESC] (before this fix the arrow did nothing).
- Random = JS shuffle per request; `ListingBody` is async and calls `await connection()` first (Math.random while prerendering gave a "Blocking Route" error). Known limit: with Display < total, page 2 reshuffles (WP uses a session seed).
- `ToolbarMenu`: the list sits in a wrapper with `pt-2` so there is no dead hover gap between button and list (menu used to close when the mouse moved down fast).
- Backend: nothing needed.

### 2026-12-07 (update 52) — Listing page layout, display/pagination, WP default order
- Category/brand pages: hero = text left + category image right (WP term thumbnail via `image { sourceUrl altText }`, same single GraphQL call), then tabs, then category image banner, then Sort by + Display, grid, pagination. No image (brands, Bolus) = text-only hero, no banner, sort sits on the tabs row. Components: `ListingBody`, `CategoryBanner`, `ToolbarMenu` (client, state-driven open/close), `ProductSortBar` (Sort by + asc/desc + Display), `ProductPagination`.
- Display = 15/30/45 per page via `?product_count=`, page via `?paged=` (sliced in JS from the 100 fetched; `listingHref` in `lib/productSort.ts` keeps params together). `/our-products_en` has NO Display dropdown and shows all 29 on one page (matches WP); Sort by stays.
- Default order = WooCommerce "Default sorting (custom ordering + name)": GraphQL `orderby [MENU_ORDER ASC, NAME ASC]` for Default and Custom. Verified identical to WP for All, Cattle, Horses, Bolus. If the WP setting changes, update `toGraphQLOrderby` and clear cache.
- Backend: nothing new. Category images come from WP product category thumbnails (Cattle, Sheep, Pig, Horses, Hygiene have one).

### 2026-12-07 (update 51) — "Sort by" on product listings (same URL params as WP Enfold)
- `?product_order=&product_sort=` read in the 3 listing pages (now Suspense + searchParams; one GraphQL call per sort, cached per args). Options in `lib/productSort.ts` (Default, Custom, Name, Price, Date, Popularity, Rating, Product ID); Relevance/Random left out on purpose. UI: `components/shop/ProductSortBar.tsx` (links, CSS dropdown, asc/desc toggle). WP side: nothing needed.

### 2026-12-07 (update 50) — Product listing pages moved to ONE WPGraphQL call each (ACF-driven pills + grid)
- `queries/products.ts`: getAllProductsPage/getCategoryPage/getBrandPage = one GraphQL request (filters + products). Types in `types/productListing.ts`. Category/brand use `where:{visibility: CATALOG}` so counts match WP archives; All page shows every product of the ACF "gridCategory". Product detail + related still REST.
- Needs ACF group on page 657 (Our Products_en), GraphQL field name `ourProductsAcfHeadless`: `filterCategories` (taxonomy product_cat, multiple), `filterBrands` (taxonomy product_brand, multiple), `gridCategory` (taxonomy product_cat, single). Until created, these 3 listing pages error. No WP plugin code needed.


### 2026-12-07 (update 49) — Product page template restored via GraphQL (admin "Ark Product Page Template")
- `_arkpt_*` postmeta is NOT in REST (neither wc/store nor wp/v2), so only WPGraphQL `product(id: SLUG){ metaData(keysIn:[...]) }` can read it. `src/lib/queries/productTemplate.ts` (`use cache`, `cacheLife("hours")`, tag `product:<slug>`), `src/lib/graphql-client.ts` recreated (plain fetch, caching done by callers). Product + related stay REST.
- `app/product/[slug]/page.tsx` runs `getProductPage` (REST) and `getProductTemplate` (GraphQL) in parallel. Template off (`_arkpt_enabled` != "1") or GraphQL failure (not cached) -> falls back to `ProductDefaultPage`.
- New: `src/lib/parseProductTemplate.ts` (pure; quotes `“text” author` per line, protocol blocks split by blank line), `src/types/productTemplate.ts`, `src/components/product/template/` (`ProductTemplatePage`, `TemplateHero`, `TemplateInfo`, `TemplateTestimonials`, `TemplateTechnical`, `TemplateProtocol`, `TemplateVideo` [mp4 / YouTube / Vimeo]). Order: hero + 4-tab bar, info + infographic, farmer stories, technical accordions (native `<details>`), protocol, TeamCTA (`#meet-the-team`), "Find it near you", related.
- Verified: `tsc` clean, `/product/arkguard-calf` 200, all section texts in HTML, hero screenshot OK, no console errors.
- NOT done: `_arkpt_team` not rendered (empty on arkguard-calf); `loading.tsx` skeleton still the default layout; lower sections not pixel-compared with WP; only arkguard-calf checked. Edit a product in WP -> clear `tag=product:<slug>`.
- WP snippet "Ark site design refresh" (PHP/CSS pasted by user) styles the WP theme only; it does not affect Next.js. Next.js hero/card/CTA already mirror its structure; hero style (pill eyebrow + squiggle) deliberately differs (updates 21/26/28). User not yet decided whether to match the snippet exactly.

### 2026-12-07 (update 48) — Product API payload trimmed
- Products were already all WooCommerce Store REST (no GraphQL). Added `_fields=name,slug,images` (+`categories`/`brands` on category/brand pages) to listing calls in `queries/products.ts`: all-products 285KB -> 118KB. Related products now `per_page=5&exclude[]=<id>` (was 100 products). Filter pills only `name,slug`. Product detail still full fields.
- Cold load 3-5s (slow WP host), cached 0.15-0.4s. Cache unchanged (1h, tags). Dev returns HTTP 200 for unknown slugs (streaming with cacheComponents; page body is the 404) — not checked in a production build.


### 2026-12-04 (update 46) — Site-wide cache rework (all WP data from cache, 1 cached call per page)
- Every WP read is now a `"use cache"` function; WordPress is hit only on a cache miss. `fetchWPRest(path)` in `src/lib/wpRest.ts` is a plain fetch (no revalidate arg). Profiles in `next.config.mjs`: `hours` = 1h (products, categories, brands), `weeks` = 7d (news, stockists, SLP, geocode). Failed fetches throw so they are never cached.
- 1 cached call per page: `getAllProductsPage`, `getCategoryPage(slug)`, `getBrandPage(slug)`, `getProductPage(slug)` (product + related) in `queries/products.ts`; `getAllPosts`, `getPostPage(slug)` (post + "more news") in `queries/posts.ts`. Old multi-call helpers removed. Layout still calls `getStockistSettings` (cached, weekly).
- Tags (`src/lib/cacheTags.ts`): every entry has `all` + family (`products`/`news`/`stockists`) + page tag (`product:<slug>`, `category:<slug>`, `brand:<slug>`, `post:<slug>`, `page:news`, `page:our-products`).
- Clear URL: `/api/revalidate?secret=<REVALIDATE_SECRET>&tag=all` (everything) or `tag=products`, `tag=product:calf-saver,post:xyz` (comma list), optional `&path=/product/calf-saver`. Unknown tags give 400.
- User to-do: RESTART the dev server (next.config changed; cacheLife profiles load only on start), set `REVALIDATE_SECRET` on Vercel. Home page + static pages have no WP fetch, so nothing to cache there.
- Cart is not built yet; when it is, it must stay uncached (no-store / client side).
- Reload fix: Next dev bypasses `use cache` on a browser hard reload (`Cache-Control: no-cache`). Root `proxy.ts` strips `cache-control`/`pragma` from page requests, so reload keeps the cache (verified: 4-5s -> 0.23s). Production never did this.
- Cache map (auto clear / page tag): `/our-products_en/` 1h `page:our-products`; `/product-category/<slug>/` 1h `category:<slug>`; `/brand/<slug>/` 1h `brand:<slug>`; `/product/<slug>/` 1h `product:<slug>`; `/news/` 1w `page:news`; `/<post>/` 1w `post:<slug>`; stockist pages, layout banner and `/stockists/` 1w, tag `stockists` only (no page tag). Family tags: `products`, `news`, `stockists`; `all` clears everything. Home and static pages have no WP fetch.
- Runtime check done: pages 200, 2nd visit 0.1-0.45s, `tag=all` refetches then caches again, bad tag 400, no secret 401. Dev server was restarted by me (old PID killed); hour/week auto-expiry not waited out.

### 2026-12-04 (update 45) — `/stockists` page built on the Store Locator Plus (SLP) plugin
- Audit result: SLP is still live only on WP page 56 `/stockists/` (+ French 617 via "Menu fr", + blog `staldren` links to it); main nav button uses the KG locator.
- Next: new route `app/stockists/` (page + loading) = hero ("Find Ark near you.") -> SLP locator -> WP page content (local contacts, `[SLPLUS]` stripped) -> TeamCTA. Components in `src/components/slp/`, hook `useSlpLocator`, `src/lib/slp.ts`, `src/types/slp.ts`; reuses `StockistMap` (now generic `MapPoint`, optional center/zoom/heightClass).
- Data flow: browser -> `/api/slp/search?q=&radius=` -> server geocodes (free OSM Nominatim; SLP's own geocoder needs a Google key we don't copy) -> the plugin's own `admin-ajax.php?action=csl_ajax_search` (public, no nonce needed) -> up to SLP "max results" (25). Same behaviour as SLP settings: nothing on load + instructions text, radius list `10,25,50,100,(200),500`, labels/messages from SLP options, map center/zoom from SLP.
- Everything is `use cache` + tag `stockists` (same clear URL `/api/revalidate?secret=...&tag=stockists`).
- WP side (local `ark-headless`): NEW `includes/rest-slp.php` -> `GET /ark-headless/v1/slp-settings` (whitelisted SLP options only, no Google keys) and `GET /ark-headless/v1/page?slug=` (published page, shortcodes stripped); `ark-headless.php` requires it. Live copy must be re-uploaded or the page shows "unavailable".
- Verified with a temp mock page (deleted) against live SLP data: search, radius, no-results, bad-address, card/pin select, mobile 414px. NOT verified: the real `/stockists` page (needs the plugin upload).
- Still open: French `/distributeurs/`, redirect of old WP URLs, and the SLP-based page uses OSM tiles via Leaflet (SLP's own Google map is broken on live: "Maps turned off").

### 2026-12-04 (update 44) — Mobile side spacing on stockist list
- `StockistResults.tsx`: list padding `p-2` is now desktop-only (`min-[900px]:p-2`, needed only for the scroll box). On mobile cards sit 24px from the edges, same as form/map/notice (was 32px for cards). Verified at 414px: form, cards, map all 24px left/right. Page section is still `px-6`; going tighter (e.g. 16px) would also need the shared hero changed.

### 2026-12-04 (update 43) — Map spilled across the page after desktop -> mobile resize (fixed)
- Cause: the Leaflet box used `min-[900px]:absolute`. Leaflet reads `position` once at init; loaded at desktop width it saw `absolute` and never set `relative`. Resizing to mobile removed the class, the box became `position: static`, so `overflow-hidden` no longer clipped Leaflet's absolute panes (tiles/pins bled across the whole page, doc scrollWidth blew up).
- Fix (`StockistMap.tsx`): box is always `absolute inset-0`; wrapper owns the size (`h-[360px]`, desktop `min-h-[650px] flex-1`). No more breakpoint-dependent positioning. Verified: load at desktop, resize to 414px without reload -> map 366x360 inside its container, no horizontal overflow.

### 2026-12-04 (update 42) — Banner close button moved inside the card
- The corner-floating "×" looked detached on dark sections. Now the card is one dark container: link on the left, a full-height 40px close column on the right separated by a `border-l border-white/10` (muted ×, hover tint). Card width 28rem so the subtext isn't truncated.

### 2026-12-04 (update 41) — Stockist banner: dark card (user disliked the white one)
- `FloatingStockistBanner.tsx` now a dark card (`bg-ink-dark/95`, white text, ring + shadow, max 26rem): accent rounded-square pin icon, title + subtext, round accent arrow button on the right (accent = WP banner bg/color), small white close "×" at the corner. Still WP-settings driven, Tailwind only.

### 2026-12-04 (update 40) — Stockist banner redesigned again as a card (user wanted a completely different, professional look)
- `FloatingStockistBanner.tsx` is now a compact white card (max 22rem): left accent bar + rounded-square pin icon in the WP banner colour, bold title, subtext (hidden on mobile), "Find a stockist →" link in the accent colour, small dark close "×" on the card's top-right corner. Whole card is the link. Still WP-settings driven, dismiss via sessionStorage, slide-up entrance, Tailwind only. Verified desktop + 375px.

### 2026-12-04 (update 39) — Floating stockist banner redesigned (differs from WP on purpose)
- `FloatingStockistBanner.tsx`: pill with a pulsing pin badge, two-line text, white arrow chip, close "×" (remembered per visit via sessionStorage `ark-stockist-banner-dismissed`), slide-up entrance after 600ms, `motion-reduce` respected. Colours/text/position/exclude-IDs still come from WP settings. Mobile: subtext hidden, compact. Tailwind only (dropped `.btn-shine`). "Use my location" + search buttons got `cursor-pointer`.

### 2026-12-04 (update 34) — News moved from WPGraphQL to REST (wp/v2/posts) + single post page redesigned, all GraphQL now gone
- Conversation was rewound by the user mid-session; files on disk kept whatever had already landed (news listing `/news/` was already WPGraphQL-driven from an earlier pass — see the now-superseded update 30 entry below). Verified actual file state with `git status`/reads rather than trusting prior turn summaries, per the rewind note.
- `src/lib/queries/posts.ts` rewritten on `wp-json/wp/v2/posts` with `_embed=wp:featuredmedia,wp:term` (one REST call gets title/content/date + featured image + category together — no separate media/category lookups). `getAllPosts()` (news grid), `getPostBySlug(slug)` (detail page), `getOtherPosts(excludeSlug)` (new — "More from Ark" strip, one extra REST call). All at `revalidate: 86400` (1 day).
- `src/types/post.ts` rewritten to the REST shape (`WPPost` with `title.rendered`/`content.rendered`/`_embedded`), replacing the WPGraphQL-flavoured `WPPost`/`WPPostSummary`.
- New `src/lib/postHelpers.ts` — pure helpers (`getPostImage`, `getPostCategory`, `getPostCategorySlug`, `formatPostDate`, `estimateReadingMinutes`, `decodeWPEntities`) so every component stops hand-unwrapping REST's optional `_embedded` shape. `decodeWPEntities` covers the handful of HTML entities WP's REST title field can contain (none of the 10 live posts currently have any, but future ones might).
- **Single post page (`app/[slug]/page.tsx`) redesigned**, per user ask, verified against `/staldren/`, `/derbymed-to-sponsor-the-new-amateur-spring-tour-2020/`, `/hello-world/`:
  - New `src/components/news/NewsPostHero.tsx` — breadcrumb now shows the post's real category (was always a static "News"), adds a reading-time estimate next to the date, and the featured image is bigger (up to 400px tall, max-w-4xl) and overlaps the warm hero band below it (negative margin), replacing the old plain stacked layout.
  - Body copy narrowed from full-width (`max-w-[1460px]`) to `max-w-3xl` centered — the old width made long paragraphs hard to read.
  - Added `.prose blockquote` (left border + italic, for WP content with pull-quotes) and `.prose img` (rounded corners) rules.
  - New `src/components/news/MoreNewsSection.tsx` — "More from Ark" strip at the bottom (3 other posts, reuses the same `NewsCard` as the `/news/` grid) so a post page isn't a dead end.
  - `NewsPostContent.tsx` is now a thin orchestrator (hero + article + more-news), each piece its own file to stay under the 200-line limit.
- **Deleted, nothing static left for news or products**: `src/lib/graphql-client.ts` (no callers left anywhere in the repo once posts.ts moved off it), `src/lib/data/news.ts` was already gone from an earlier pass in this session (confirmed via `git status`, not re-created).
- Moved the `.prose` CSS block out of `app/globals.css` into a new `app/prose.css` (imported via `@import`) — `globals.css` was about to cross the project's 200-line file limit after adding the blockquote/img rules.
- Verified desktop + 320px in a fresh browser tab on `/news/`, `/staldren/` (no featured image — handled gracefully), `/hello-world/` (has one — overlap renders correctly), `/derbymed-to-sponsor-the-new-amateur-spring-tour-2020/` ("Uncategorized" category case) — no console errors. `npx tsc --noEmit` clean after a `.next` cache clear.

### 2026-12-04 (update 33) — Product data moved from WPGraphQL to the WooCommerce Store REST API (wc/store/v1) — user decision
- User asked to compare GraphQL vs REST speed. Measured both live against this backend: times were noisy and overlapping either way (2s–8.5s on both), so the backend itself (shared hosting, no object cache) is the bottleneck, not the API technology — logged for the record, but the user then explicitly asked to switch all product data to REST anyway, static arrays removed, and `categoryFilters` made dynamic.
- Important data-availability finding, surfaced to the user before changing anything: the "Ark Product Page Template" toggle (`_arkpt_*` postmeta from update 31/32) is **only readable via WPGraphQL's `metaData` field** — neither `wc/store/v1` (no `meta_data` field at all, it's the customer-facing cart/checkout API) nor `wp/v2/product` (`meta: []` comes back empty — the plugin never registered those fields with `show_in_rest`) expose it. User chose to drop the 2-design template feature rather than keep a GraphQL call just for that — confirmed via an explicit question, not assumed.
- Removed entirely: `src/lib/graphql-client.ts` usage for products (kept for `src/lib/queries/posts.ts` / news, untouched, out of scope), `src/lib/parseArkProductTemplate.ts`, `src/components/product/ProductTemplatePage.tsx` + its Hero/Tabs/Info/Testimonials/Technical sub-components, `src/components/shop/ProductsGrid.tsx` (static version), `src/lib/data/products.ts` (the static 29-product array + `categoryFilters` array) — no static product data left in the repo.
- New `src/lib/wpRest.ts` — one `fetchWPRest(path, revalidate)` wrapper (mirrors `fetchGraphQL`'s shape), used by every product/category/brand/listing call, all at `revalidate: 86400` (1 day, per the earlier ask, unchanged).
- `src/lib/queries/products.ts` rewritten on `wp-json/wc/store/v1/products` (+ `/products/categories`, `/products/brands`) — public Store API, no consumer keys needed (`.clauderules` H2's `WC_CONSUMER_KEY/SECRET` stays unused). `getProductBySlug`, `getProductsByCategory(slug)`, `getProductsByBrand(slug)`, `getAllProducts()` (for `/our-products_en/`), and `getFilterPills()` (categories + brands fetched in parallel, builds the pill nav that used to be the hardcoded `categoryFilters` array — any new WP category/brand shows up automatically, no code change).
- `src/types/product.ts` rewritten to the Store API's own shape (`WCProduct`, `WCProductImage`, `WCProductTerm`) — no more WPGraphQL-flavoured types.
- `app/product/[slug]/page.tsx` is back to one single design (`ProductDefaultPage` — image/title/categories/short+full description, same as before) for every product; related products now come from a second REST call to the product's own first category (`getProductsByCategory`), since the Store API doesn't nest related products the way the WPGraphQL query did.
- `CategoryFilterNav` is now a pure presentational component (`filters: FilterPill[]` prop) — every caller (`our-products_en`, `product-category/[slug]`, `brand/[slug]`) fetches `getFilterPills()` itself and passes it down (no component does its own fetching, per H5).
- Fixed a pre-existing-style bug surfaced by the REST data (some products have zero images, e.g. a couple of category listings): `ProductCard.tsx` now only renders its `<Image>` when `src` is non-empty, instead of passing an empty string to `next/image`.
- Verified desktop + 320px in the built-in browser (fresh tabs, to rule out stale dev-server HMR console noise) on `/product/calf-saver/`, `/our-products_en/`, `/product-category/cattle/`, `/brand/bolus-range/` — no console errors, pill nav shows all live WP categories/brands (including ones never hardcoded before, e.g. "Diagnositic Kits", "Animaux d'élevage").
- `npx tsc --noEmit` clean after a `.next` cache clear.

### 2026-12-04 (update 33) — /news listing grid made dynamic (WPGraphQL)
- `src/lib/queries/posts.ts`: added `getAllPosts()` — one `posts(first: 24)` GraphQL call for the whole listing grid (title/slug/date/featuredImage/categories only, per H4.1).
- `app/news/page.tsx` is now an async server component calling `getAllPosts()` instead of importing the static `newsItems` array; maps each WP post to `NewsCard` props (`href` = `/${slug}/`, formatted date, first category name, fallback image if a post has none).
- `NewsCard.tsx`: dropped its dependency on the now-deleted `src/lib/data/news.ts` `NewsItem` type — takes plain props instead.
- Deleted `src/lib/data/news.ts` (static data no longer used anywhere).
- Added `app/news/loading.tsx` (hero + 9 card skeletons, per Section I — was missing before).
- Verified `/news` at desktop + 320px in the built-in browser — all 9 live WP posts render exactly as before, each card links into the `/[slug]/` dynamic post page (update 30), no console errors.

### 2026-12-04 (update 32) — Category + brand pages made fully slug-wise dynamic
- Replaced the two hardcoded folders (`app/product-category/cattle/`, `app/brand/bolus-range/`) with real dynamic routes: `app/product-category/[slug]/page.tsx` and `app/brand/[slug]/page.tsx` — any WP product category or brand slug now renders automatically (e.g. `/product-category/horses/`, `/product-category/sheep/` work now even though those category pages were never built before; `404`s via `notFound()` if the slug doesn't resolve in WPGraphQL).
- Hero heading/breadcrumb now come from `category.name`/`brand.name` (live data) instead of a hardcoded string per page. Dropped the cattle page's hardcoded hero photo — WPGraphQL's `productCategory`/`productBrand` have no `image`/`description` set on this backend (checked via GraphQL), so a per-category photo can't be sourced from WP yet; kept the design consistent (same text-only hero as bolus-range) instead of hardcoding one image that only existed for "cattle" (H6 rule — no hardcoded content that should be admin-editable).
- `getProductsByCategory(slug)` / `getProductsByBrand(slug)` (already written for update 31) needed no changes — they already took `slug` as a parameter.
- New shared `loading.tsx` skeleton per route (hero text placeholders + `ProductsGridSkeleton`), since there's now no hardcoded per-page hero to reuse as a static shell.
- Verified desktop + 320px in the built-in browser on `/product-category/cattle/`, `/product-category/horses/` (previously a 404), `/product-category/sheep/`, and `/brand/bolus-range/` — all render live data, no console errors on a fresh page load. Noted (not fixed, out of scope): Next.js 16's new "Instant Navigations" validation (`cacheComponents: true` in `next.config.mjs`) logs a dev-only "runtime data during prerendering" warning in the console during *client-side* navigation between these dynamic routes — page content still renders correctly every time; only seen on fresh-load testing being clean, so not treated as a regression.

### 2026-12-04 (update 31) — Dynamic product page (2 admin-selected designs) + dynamic category/brand listings
- Confirmed WooCommerce + WooGraphQL ARE active (open blocker resolved): `product(id, idType: SLUG)`, `productCategory(id, idType: SLUG)`, `productBrand(id, idType: SLUG)` all work on the live GraphQL endpoint, introspection is just disabled for public requests.
- Found the admin toggle from the user's screenshot (`wp-admin/post.php?post=74`, "Ark Product Page Template" meta box, read-only — never touched it): it's plain postmeta, prefix `_arkpt_*` (`_arkpt_enabled` = "1" when the checkbox is on, plus `_arkpt_subtitle/intro/benefits/pack/information/info_heading/info_subtitle/testimonials/video/feeding/composition/storage/team`). Not ACF/typed in the GraphQL schema — WPGraphQL's generic `metaData { key value }` is the only way to read it, so the product query can't select just the `_arkpt_*` keys (schema limitation, not a rule violation — the "minimal fields" rule is honored for every *typed* field requested).
- `src/lib/queries/products.ts`: `getProductBySlug` (1 call, 1-day cache, `revalidate: 86400`) — fetches name/slug/description/shortDescription/image/productCategories/metaData, plus up to 5 related products **nested** inside the same category field (no second GraphQL call for "related products"). `getProductsByCategory` / `getProductsByBrand` (1 call each, 1-day cache) for listing pages.
- `src/lib/graphql-client.ts`: `fetchGraphQL` now takes an optional `revalidate` param (default still 604800 to not change existing callers like `posts.ts`); product queries pass `86400` explicitly per this task's "1 day cache everywhere" ask.
- `src/lib/parseArkProductTemplate.ts`: pure function, turns the raw `metaData` array into a typed `ArkProductTemplateData` (benefits/testimonials are `\n`-separated strings in the meta box, testimonials are `quote | author` per line — parsed here).
- `app/product/[slug]/page.tsx`: one query, then `arkpt.enabled ? <ProductTemplatePage> : <ProductDefaultPage>` — this is the whole toggle logic. `ProductTemplatePage` (+ its Hero/Tabs/Info/Testimonials/Technical sub-components in `src/components/product/`) reproduces the live `/product/calf-saver/` layout (image, subtitle/intro/benefits/pack, CTA buttons, tab nav, product info, farmer testimonials, technical info, reused `TeamCTA` for "Meet the team", related products). `ProductDefaultPage` reproduces the live `/product/aminofeed/` layout (image, title, category pills, short description, full description HTML, same `TeamCTA` + related products for consistency with the rest of the site). Added `app/product/[slug]/loading.tsx` + `ProductPageSkeleton.tsx`.
- `app/product-category/cattle/page.tsx` and `app/brand/bolus-range/page.tsx` switched from the static `src/lib/data/products.ts` array to live `getProductsByCategory("cattle")` / `getProductsByBrand("bolus-range")` (1-day cache) + new `DynamicProductsGrid` (same shared `ProductCard`, built from `WPProductListItem` instead of the static list). Added matching `loading.tsx` + `ProductsGridSkeleton.tsx` for both routes (they do real async work now, unlike before).
- `app/globals.css`: added a minimal `.prose` fallback (no `@tailwindcss/typography` plugin installed) so WP `description`/`content` HTML (product pages here, and the existing news post page) gets readable paragraph/list/heading spacing instead of one unstyled blob.
- NOT changed: `app/our-products_en/page.tsx` (still the static "all 29 products" list — out of scope for this task, only category-wise and brand pages were asked to go dynamic) and the other category pills (sheep/pig/horses/farm hygiene) are still unbuilt (pre-existing blocker).
- Verified desktop + 320px in the built-in browser on `/product/calf-saver/` (template design), `/product/aminofeed/` (default design), `/product-category/cattle/` and `/brand/bolus-range/` (both dynamic) — no console errors, no layout shift at 320px.
- User to-do: none — read-only check of the live admin screen only, no WP changes made.
### 2026-12-04 (update 38) — Stockist page checked on mobile (375px)
- No horizontal overflow, search/form/hint stack fine, map 327x360 with all pins, search + pin popup + notice + TeamCTA OK. Layout breakpoint changed from `lg` (1024) to `min-[900px]` to match the WP plugin's two-column switch (list scroll cap, map stretch, grid).
- Known (same as WP): on mobile the pre-search list is NOT height-capped, so 63 cards (~9700px) push the map/notice far down. Left as WP does; offered a mobile cap to the user.

### 2026-12-04 (update 37) — Map z-index fix + Tailwind-only styling for the stockist map
- Map no longer climbs over the sticky header: map wrapper is `relative isolate z-0` (own stacking context, header is z-50). Map height follows the left column, min 650px on desktop so zoom matches WP (zoom 7); `ResizeObserver` refits on size change.
- Per user: no custom CSS for design, Tailwind only. Removed the `.stockist-pin` block from `app/globals.css`; pins use Tailwind classes (selected pin toggles `bg-ink-dark scale-[1.2]` via JS), tile soft/grey look uses Tailwind filter utilities on `.leaflet-tile-pane` (no inline style/CSS var). Only `leaflet/dist/leaflet.css` (library CSS) is imported. Older custom classes (`.btn-shine`, `.badge-eyebrow`) from earlier updates are untouched.
- Verified: header on top while scrolled, 63 pins, card click -> dark pin + popup, tile filter applied.

### 2026-12-04 (update 36) — Stockist locator now behaves exactly like the WP plugin
- Matched WP behavior: pre-search list shows ALL stockists (per WP `pre_search` mode: all/featured/none) with numbered cards + numbered map pins, label "All N stockists across Ireland — …"; card click selects + pans + opens popup, pin click selects + scrolls card into view; selected card/pin highlighted; scrollable list (max 400px on desktop); search input with icon button + "Use my location" + permission hint; same status/error texts (`src/lib/stockistMessages.ts`), geolocation grace/error handling, `?kg_q=` deep link, UK block ("Visiting from the UK?", timezone guess, shown for UK postcode search + map message), "Please note" notice under map, map empty/none/UK overlay messages, scrollWheelZoom off, request `limit` = WP results count.
- Code: hook `src/hooks/useStockistLocator.ts`; components in `src/components/stockist/` (Locator, SearchForm, Results, Card, Map, UkBlock, Notice). Pin CSS in `app/globals.css` (`.stockist-pin`).
- WP side (local copy `...\plugins\ark-headless`): `includes/rest-stockist.php` rewritten — settings endpoint now also returns `preSearch` + `uk{message,phone,phoneHref,email,ready}` (no more `showFeatured`), and NEW endpoint `GET /ark-headless/v1/stockists` (full pre-search list; uses `Kg_Stockist_Repository`). Live copy must be re-uploaded — until then the page's pre-search list is empty / settings lack `uk`.
- Verified with temp mock page + live search API (card/pin select, Tullamore search with distances, UK postcode, empty-query error); temp page deleted. NOT verified against the real `/stockists` endpoint (not live yet).

### 2026-12-04 (update 35) — Stockist data changes only via manual cache-clear URL (user decision)
- Rule from user: WP stockist/settings edits must NOT reach the site automatically; they appear only after the user opens the Next.js clear-cache URL.
- Next: settings AND search results (`getNearestCached`, keyed by normalized query, lat/lng rounded to 3dp) are `use cache` + tag `stockists` + `cacheLife("max")`; failures (5xx/network) are not cached. `/api/revalidate` is now GET: `/api/revalidate?secret=<REVALIDATE_SECRET>&tag=stockists`, uses `revalidateTag(tag, {expire: 0})` so the next visit is fresh.
- WP plugin `ark-headless` (local copy): `revalidate.php` and its settings fields removed (no auto-ping). Live copy still has the old ping, but it does nothing while Revalidate URL/secret are blank in WP settings — leave them blank or re-upload.
- Verified: search 1.6s -> 0.01s on repeat (cached). NOT verified: the clear URL success path — dev server must be restarted to load `REVALIDATE_SECRET` from `.env` (returned 401 before restart).

### 2026-12-04 (update 34) — Stockist page + banner verified against live WP
- `ark-headless` plugin is live; `stockist-settings` returns JSON. Real page `/find-your-nearest-stockist` verified: featured sample, Tullamore search (live distances), map, banner on other pages, banner hidden on the locator page.
- Fixes: `getStockistSettings` no longer caches a failed fetch (inner `use cache` fn throws, outer wrapper returns null); banner wrapped in `<Suspense>` in `app/layout.tsx` (`usePathname` needs it with cacheComponents); banner got a separate `fixed` wrapper because `.btn-shine` forces `position: relative`; hero text on the page is static (WP intro text already shows inside the locator, was duplicated).
- Still to do by user: set origins/revalidate URL/secret in WP Settings > ARK Headless + `REVALIDATE_SECRET` in `.env.local`, then test a stockist edit -> cache refresh. `content` revalidate tag still unused.

### 2026-12-04 (update 33) — New rule 0.5: backend code never inside the Next project
- Added `.clauderules` 0.5. The `ark-headless` WP plugin was moved out of this repo (`wp-plugin/` deleted, its `.gitignore` line removed) to `F:\Wamp64\www\arkanimalcare0412\wp-content\plugins\ark-headless\` (local WP, not activated). Live WP still needs it uploaded/activated by the user (see update 31/32 to-dos).

### 2026-12-04 (update 32) — Stockist locator + floating banner built in Next.js
- New route `app/find-your-nearest-stockist/` (page + loading), components in `src/components/stockist/` (Locator, SearchForm, Results, Card, Map [Leaflet, client-only], FloatingStockistBanner), `src/types/stockist.ts`, `src/lib/stockists.ts`. Added deps `leaflet`, `@types/leaflet`.
- Search is proxied: browser -> `/api/stockists/nearest` -> WP `kg-stockist/v1/nearest` (no CORS needed, WP URL stays server-side). All search logic stays in WP.
- Settings/banner text come from WP `ark-headless/v1/stockist-settings` (cached with `use cache` + tag `stockists`, 1h safety net). Banner is in `app/layout.tsx`; hides on locator page + cart/checkout.
- `app/api/revalidate/route.ts`: POST with header `x-revalidate-secret`, body `{tag: "stockists"|"content"}`. NOTE: only the `stockists` tag is attached to cached data so far; `content` is accepted but the GraphQL client has no tag yet.
- Verified: search UI + map + results work (tested with a temp page + mock settings, since deleted); proxy route works; revalidate route returns 401 without secret. NOT verified end-to-end: live WP still returns 404 for `ark-headless` endpoint, so the real page shows "unavailable" until the plugin is uploaded.
- User to-do: upload/activate `wp-plugin/ark-headless` on WP, set origins/revalidate URL/secret there; add `REVALIDATE_SECRET=<same value>` to `.env.local` and restart dev server; set the page ID/URL consistent (WP locator page slug is `find-your-nearest-stockist`).

### 2026-12-04 (update 31) — Stockist plugins audited + `ark-headless` WP helper plugin written
- Audit: `kg-stockist-locator` (custom, CPT `kg_stockist`, 97 stockists, page 1690, REST `kg-stockist/v1/nearest`, settings option `kg_sl_settings`) is the new locator; `store-locator-le` (SLP, 218 rows, page 56 `[SLPLUS]`) is the legacy one.
- New `wp-plugin/ark-headless/` (gitignored, upload to WP backend `wp-content/plugins/`): CORS for allowed origins, public `GET /wp-json/ark-headless/v1/stockist-settings` (no secrets), revalidate ping to Next.js on stockist/content save. Settings: Settings > ARK Headless.
- To-do (user): zip + upload + activate on https://arkanimalcare.getkgkrunch.com, fill origins/revalidate URL/secret. Next.js side (stockist page, banner, `/api/revalidate`) NOT built yet — waiting for go-ahead.

### 2026-12-04 (update 30) — Dynamic single news/post page via WPGraphQL (first real GraphQL wiring)
- Added `src/lib/graphql-client.ts` (`fetchGraphQL` wrapper, `next: { revalidate: 604800 }` — 1 week cache, per user ask) and `src/lib/queries/posts.ts` (`getPostBySlug` — one `postBy`/`post(idType: URI)` call, only title/date/content/featuredImage/categories, per H4.1).
- New `app/[slug]/page.tsx` — dynamic catch-all for any WP post slug (e.g. `/ark-animal-care-joins-the-future-of-farming-online-panel/`), one GraphQL call via `getPostBySlug`, 404s via `notFound()` if the slug doesn't resolve. Does not collide with existing static routes (`/news`, `/brand/...`, `/product-category/...`, `/our-products_en`) — Next.js matches static segments first.
- New `src/components/news/NewsPostContent.tsx` (breadcrumb/eyebrow/date/category hero + featured image + WP `content` HTML via `dangerouslySetInnerHTML`, `prose` styling) + `app/[slug]/loading.tsx` + `src/components/ui/Skeleton.tsx` (was missing, referenced by rules but never created).
- NOTE: the specific page requested (`ark-animal-care-joins-the-future-of-farming-online-panel`) is Elementor/page-builder-built on the WP side — its `content` field comes back empty from WPGraphQL (confirmed via direct GraphQL query), so that one post renders hero + featured image only, no body HTML. Every normal WP-editor post (8 of the 9 on `/news`) renders full content fine (verified with `/hello-world/` → "Scour" post, full article HTML renders). This is a WP-side limitation, not a Next.js bug — would need an Elementor-content-exposing plugin on the backend to fix, flagged to user.
- Verified desktop + 320px width in the built-in browser on both the Elementor post and a normal-content post, no console errors.

### 2026-12-04 (update 29) — Mobile drawer scroll/clipping fix when "Our Products" expands
- `Header.tsx`: the mobile drawer's `<nav>` was `justify-center` with no `min-h-0` — once the "Our Products" accordion opened, the centered content grew taller than the drawer and `overflow-y-auto` couldn't scroll properly (flex items without `min-h-0` refuse to shrink, so the box just clipped content, "Find Your Nearest Stockist" button and the bottom links got cut off, matching the user's screenshot).
- Fixed: `nav` is now `min-h-0 ... justify-start` with `pt-24 pb-14` (content starts below the fixed close button instead of trying to vertically center), so it scrolls its full height properly instead of clipping. Also added `shrink-0 mb-2` to the stockist button so it keeps its own space at the bottom of the scroll area.
- Verified: opened the drawer, expanded "Our Products" (longest state), scrolled to the bottom — News/Contact Us/stockist button/social icons are all fully visible now, nothing cut off.

### 2026-12-04 (update 28) — Mobile menu as a right-side 320px drawer + fixed black/red heading split
- `Header.tsx`: mobile menu changed from a full-width/full-screen overlay to a `fixed right-0` drawer, `w-[320px] max-w-[85vw]`, sliding in via `translate-x-full` → `translate-x-0`, with a separate semi-transparent backdrop (`bg-ink/50`, click to close) behind it instead of the drawer itself covering the page — matches the user's reference screenshot (drawer from the right, not edge-to-edge).
- `ProductsPageHero.tsx`: the heading was wrongly rendering the WHOLE title in black with a red underline stretched under all of it. Replaced the single `heading` string prop with `heading` (plain black part) + `highlight` (red text + the red squiggle underline under just that part) + optional `highlightBreak` (puts the highlight on its own line) — exactly the home hero's "Good care." (black) / "From the first day." (red, underlined) pattern.
- Updated all 4 callers: news → black "From the farm." / red+break "From the team.", our-products_en → black "Care for every part of the" / red "farm.", bolus-range → black "Bolus" / red "Range", cattle → red-only "Cattle" (no natural black part for a single word).
- Verified mobile drawer open/close at 320px and the black/red heading split on all 4 pages (desktop) in the built-in browser, no console errors.

### 2026-12-04 (update 27) — Header "Our Products" dropdown submenu
- `Header.tsx`: `NAV_LINKS` items can now carry a `children` array; "Our Products" lists Cattle / Horses / Pig / Sheep / Enviromental Products (`/product-category/<slug>/` — only `cattle` is actually built yet, the rest 404 until those category pages exist, per `.clauderules` F2/the ARK product-category work in progress).
- Desktop: hover on "Our Products" shows a small chevron that flips, and a rounded white card dropdown (shadow, divider-free rows, hover tint + arrow icon per row) below the nav item — same visual language as `ProductCard`/`NewsCard` hover accents.
- Mobile: a separate chevron button next to "Our Products" toggles an inline accordion of the same 5 links (centered, smaller/muted text) inside the existing full-screen dark menu — tapping a link still closes the whole menu via the existing `onClick`.
- Verified hover dropdown on desktop and the accordion open/close on 375px in the built-in browser, no console errors.

### 2026-12-04 (update 26) — News page + red underline on listing page titles
- New `app/news/page.tsx`: same Hero → grid → TeamCTA pattern as the other listing pages. Scraped the 9 live `/news/` posts (title, image, date, category) into `src/lib/data/news.ts`, and built `src/components/news/NewsCard.tsx` (image, category pill + date, title, "Read more" arrow — same elevation/hover language as `ProductCard`) rendered 3-up in `ProductsGrid`-style grid.
- `ProductsPageHero.tsx`: heading now gets the home-hero's red squiggle SVG underline (user ask: "home page jevu kro addhu red color niche line jevu") — automatically applies to all 4 listing pages that use this component (news, our-products_en, bolus-range, product-category/cattle), no per-page change needed.
- Verified desktop + 320px in the built-in browser on all 4 pages — underline wraps correctly under multi-line headings (news page's two-line heading), Cattle's two-column hero still looks right with the underline, no console errors.

### 2026-12-04 (update 25) — Cattle category page (/product-category/cattle/)
- `ProductsPageHero` extended with an optional `heroImage` prop: when set, renders a two-column warm-bg card (text left, photo right, matching live `product-category/cattle` layout) instead of the plain text-only hero used by `/our-products_en/` and `/brand/bolus-range/`. Stacks to image-below-text on mobile.
- `src/lib/data/products.ts`: added `ARKGUARD CALF` product (present on live cattle page, missing from the earlier scrape) and a `cattle` flag on the 9 cattle-category products (Calf Saver, Colostart for Calves, ARKGUARD CALF, Charcovet Gel, Hydrafast, Lubreze, Pro Cud, Recofast Entericum, Recofast Liquid 100ml) + `cattleProducts` export.
- New route `app/product-category/cattle/page.tsx` — same Hero → CategoryFilterNav → ProductsGrid → TeamCTA pattern as the other two listing pages, cattle hero photo from the live WP upload.
- Verified desktop + 320px in the built-in browser — hero image/text stack correctly, active "Cattle" pill highlighted, no console errors.
- Other category pills (Sheep/Pigs/Horses/Farm hygiene) still 404 — not built yet, only Cattle was requested.

### 2026-12-04 (update 24) — Our Products + Bolus Range pages, mobile section spacing fixed
- Measured live `our-products_en` and `brand/bolus-range` pages (breadcrumb + heading hero on warm bg, category pill nav, 4-col product grid, TeamCTA at the bottom) and rebuilt both with the home page's own look (Montserrat/Jakarta fonts, same color tokens, same `ProductCard`/`TeamCTA` components).
- New shared components: `src/components/shop/ProductsPageHero.tsx` (breadcrumb + eyebrow + heading), `src/components/shop/CategoryFilterNav.tsx` (pill nav, highlights active range), `src/components/shop/ProductsGrid.tsx` (renders the homepage's `ProductCard` in a grid — explicit user ask: "home page ma je product na card che teno j use krvo").
- New data file `src/lib/data/products.ts` — static list of all 29 products (name/href/src) scraped from the live site's HTML, plus a `bolus: true` flag for the 5 bolus-range items and the shared `categoryFilters` pill list. Not WPGraphQL yet (live backend's WooCommerce/WooGraphQL status still unconfirmed — see open blockers).
- New routes: `app/our-products_en/page.tsx` (all 29 products) and `app/brand/bolus-range/page.tsx` (5 bolus products only), both: Hero → CategoryFilterNav → ProductsGrid → TeamCTA.
- Mobile spacing fix (user ask: gap between sections too large on mobile, same bug on home page): changed fixed `py-20`/`py-16`/`py-10` section paddings in `app/page.tsx` and `TeamCTA.tsx` to mobile-first responsive pairs (`py-12 md:py-20`, `py-12 md:py-28`, `py-6 md:py-10`, `my-6 md:my-10`) — Range, Featured, Stories, Newsletter and TeamCTA sections now have tighter, consistent gaps on mobile instead of the desktop-sized gaps bleeding onto 320–414px screens.
- Added `.claude/launch.json` (was referenced as already added in update 16's log but was missing from disk) so the built-in browser's `preview_start` can launch `npm run dev` on port 3000.
- Verified both new pages + the home page at desktop and 320px width in the built-in browser: card grid, pill nav active state, breadcrumb, and section spacing all check out, no console errors.
- TODO: product listing is still static (not WPGraphQL-driven) and the card's description text is a generic placeholder (WP listing data has no excerpt) — revisit once WooCommerce/WooGraphQL is confirmed on the backend (F2 blocker).

### 2026-12-04 (update 23) — Testimonial float, trust-icon flip, product/category card redesign (no hover border)
- Hero testimonial card ("Easy to use, no mess.") now has `.animate-float-slow` so it gently bobs up/down, per user's annotated screenshot.
- Trust strip icons: on hover the icon itself now does `scaleX(-1)` (mirror flip), per user's annotated screenshot, instead of only the row background tinting.
- `ProductCard.tsx` redesigned: dropped the border entirely (was `border border-border`, hover `border-primary/30`) — elevation now comes from `shadow-sm` → `shadow-2xl` on hover only. CTA text + arrow row replaced with a separate circular icon button (bg-primary/10 → solid primary + white arrow on hover) sitting next to the text, a more distinct call-to-action than plain inline text+arrow.
- Category tiles redesigned: removed the bottom white hover underline (the border-like accent), replaced with a circular arrow badge that fades/scales in at the top-right corner on hover — same visual language as the product card's arrow button.
- Verified hover states + mobile stacking (375px) in the built-in browser, no console errors.

### 2026-12-04 (update 22) — Arrow icon simplified to a plain horizontal arrow
- User asked for a simpler arrow matching the plain "→" style used in buttons on the live site reference screenshots. Replaced `ArrowIcon`'s diagonal cross-swap (two stacked SVGs fading/sliding) with a single horizontal right-arrow SVG that just nudges right a few pixels on hover (`group-hover:translate-x-1`) — much simpler markup and motion, same `group` usage everywhere it's already wired in (hero, product cards, category tiles, TeamCTA, footer, newsletter).
- Verified in the built-in browser — arrow renders cleanly at rest and on hover across all sections.

### 2026-12-04 (update 21) — Lighter animation pass + shared eyebrow badge everywhere
- User said the animations felt too "spinny"/dizzy — removed `animate-spin-slow` (the dashed rotating ring) and its keyframe entirely, removed the `animate-ping` pulsing dot in the hero badge (now a plain static dot), and removed `animate-float-slow` from the hero photo and testimonial card (they were floating, which read as too much motion for a static image block).
- Tuned the remaining animations to be lighter: `fade-up` now travels 10px over 0.5s (was 18px/0.7s) with a plain `ease-out` instead of an overshoot curve; `float-slow` (kept only on background decorative blobs) now drifts 8px over 10s (was 16px/7s) — much more subtle ambient motion instead of an obvious bob.
- Added two shared CSS classes in `app/globals.css`: `.badge-eyebrow` (light pill: dot + uppercase label, primary-tinted) and `.badge-eyebrow-dark` (same pill, light-on-dark for `TeamCTA`). Applied the same pill style — matching the hero's "Practical animal care · Since 1987" badge — to every other section eyebrow: "Find your range", "Featured products", "What farmers say", and `TeamCTA`'s "Talk to the Ark team", replacing the old plain uppercase text labels so all section headers now share one consistent look.
- Verified desktop + 375px mobile in the built-in browser — calmer motion, consistent badges, no console errors.

### 2026-12-04 (update 20) — Newsletter section: link only, no fake form
- User clarified "Keep in touch" should not look like a real signup form (no mock email input field) — removed the decorative `you@example.com` pill, kept just the icon + heading + text on the left and a single "Join our newsletter" `Link` (styled like the other CTA buttons, with `ArrowIcon`) linking to `/newsletter-subscription/`, same as before this section existed as a form mockup.
- Verified desktop + 375px mobile in the built-in browser.

### 2026-12-04 (update 19) — ArrowIcon hover animation refined
- `ArrowIcon.tsx`: the cross-swap hover was sliding two solid icons past each other (could look like a messy overlap mid-transition). Added an opacity fade to both copies alongside the translate, lengthened the travel distance to 130% (full clearance before the new one lands) and switched to a `cubic-bezier(0.65,0,0.35,1)` ease over 420ms — the swap now reads as one clean diagonal motion instead of two icons colliding.
- Verified hover state on hero CTA and product card CTAs in the built-in browser — clean single arrow at rest and after hover settles, no artifacts.

### 2026-12-04 (update 18) — Trust strip redesign + shared arrow icon everywhere
- Added `src/components/ui/ArrowIcon.tsx`: a reusable diagonal (↗) arrow built from two stacked SVGs inside an `overflow-hidden` box — on hover (via a `group` class on the parent link) the visible arrow slides up-and-out while a duplicate slides in from the bottom-left, a "cross-swap" hover effect instead of a static `→` glyph.
- Replaced every plain `→` text arrow across the codebase with `<ArrowIcon />`: hero's "Explore our products", "View all products", "Explore our bolus range", "More Calf Saver stories", newsletter "Subscribe", `ProductCard`'s CTA, category tiles' hover CTA, `TeamCTA`'s "Contact the team", and `Footer`'s "Find a stockist". Added `group` to each parent link/button so the hover animation fires correctly.
- Trust strip ("Animal care since 1987 / Practical products / People you can talk to"): rebuilt as one elevated white card (rounded-2xl, shadow, divided columns on desktop) with a small icon circle (shield / leaf / chat-bubble SVGs) per item, left-aligned title+text instead of the old plain centered 3-column text block. The card now sits with a negative top margin so it slightly overlaps the hero section above it, a common "floating stat card" pattern.
- Verified hover animation + mobile stacking (375px) in the built-in browser — no console errors.

### 2026-12-04 (update 17) — Animation pass + unique redesign of hero, cards, newsletter, TeamCTA
- Added shared entrance/ambient animation utilities to `app/globals.css`: `.animate-fade-up` (staggered scroll/load-in via inline `animationDelay`), `.animate-float-slow` (slow drifting blobs), `.animate-spin-slow` (slow rotating ring) — all respect `prefers-reduced-motion`.
- Hero: staggered fade-up on badge/heading/paragraph/buttons/stats, a live pulsing dot in the eyebrow badge, a hand-drawn SVG underline beneath "From the first day.", a floating "35+ years" red badge pinned on the hero photo, a dashed slow-spinning ring + drifting blur circles in the background, hero image + testimonial card now gently float.
- Category tiles (`Find your range`): added a faded index number (01–05) per tile, tint-to-primary gradient + a white underline bar on hover, CTA text now slides/fades in on hover instead of always showing — more interactive, less static.
- `ProductCard.tsx`: added a top accent bar that sweeps in on hover, a soft circular glow behind the product image, slight rotate+scale on the image on hover, and a `index` prop so grids can stagger the fade-up entrance.
- `TeamCTA.tsx`: added a giant faint watermark quote mark, overlapping avatar-initial circles (M/A/K/M) next to the eyebrow, and a soft blurred glow — distinguishes it from a plain dark box.
- Newsletter ("Keep in touch"): fully rebuilt as a left-text/right-form split card with an icon badge, a radial-dot pattern background (masked to fade at the edges), a drifting decorative circle, and a mock email-pill + "Subscribe" button (still just links to `/newsletter-subscription/`, no real form yet — Phase 1 scope).
- Verified animations + hover states + mobile stacking (375px) in the built-in browser; no console errors, container width (`max-w-[1460px]`) untouched.

### 2026-12-04 (update 16) — Hero banner redesign + common ProductCard + common TeamCTA section
- Hero: rebuilt with a pill eyebrow badge, bigger accent-colored second line in the heading, a stats row (35+ years / 4 ranges / Co. Kildare), decorative soft red circles in the background, `next/image` hero photo with a floating testimonial quote card overlapping it. Buttons now use `btn-shine` + the same rounded-full/font-semibold style as the header's "Find Your Nearest Stockist" CTA (font family was already the body font — now shares the exact classes/shine effect too).
- Extracted `src/components/shop/ProductCard.tsx` — one shared product card (image, title, text, CTA with hover lift + shadow) used on the homepage now, meant for the shop/category pages later per user ask ("product card design common, used elsewhere too").
- Extracted `src/components/layout/TeamCTA.tsx` — the "A real person when you need advice." strip is now a shared component with props (eyebrow/heading/text) so other pages can reuse it with slightly different copy, per user ask. Homepage passes its own copy; made the layout match the live site's compact single-row version (user shared live-site screenshots as reference) instead of the old two-column stretched block.
- Range category tiles: swapped to `next/image` with a bottom gradient overlay + white text (was plain image + text below).
- Fixed a latent bug: `bg-trust` / `bg-warm` / `bg-newsletter` classes in `page.tsx` referenced CSS vars that didn't exist in `app/globals.css` — added `--color-trust` (#fafafa), `--color-warm` (#f5f2ed), `--color-newsletter` (#faf8f5) to `:root` and the `@theme inline` block.
- Added `images.unsplash.com` to `next.config.mjs` remotePatterns (pig/horse category images were hotlinked from Unsplash and `next/image` was rejecting the hostname — page was 500ing).
- Replaced all remaining plain `<a>`/`<img>` tags in `app/page.tsx` with `next/link` `Link` and `next/image` `Image`.
- Added `.claude/launch.json` so the built-in browser preview can start this project's dev server (`npm run dev`, port 3000).
- Verified desktop + 375px mobile in the built-in browser: hero, range tiles, product cards, stories, TeamCTA, newsletter, footer all render correctly, no layout shift, no console errors.
- TODO: still only two of the five use cases for `ProductCard` exist (homepage); wire it into the shop/category/product pages once those are built (F1 P1-10/P1-11).

### 2026-12-04 (update 15) — White shine hover sweep on CTA buttons
- Added a reusable `.btn-shine` utility in `app/globals.css`: an absolutely-positioned `::before` with a white diagonal gradient, translated off-screen by default and swept left-to-right (`translateX(-130%)` → `translateX(130%)`) on `:hover`, respecting `prefers-reduced-motion`.
- Applied to the primary CTA buttons: Header's desktop + mobile "Find Your Nearest Stockist", and Footer's "Find a stockist" button.
- Verified the computed `::before` styles (gradient + transform) apply correctly in the built-in browser.

### 2026-12-04 (update 14) — Watermark color reverted
- User asked to keep the earlier watermark color — changed the "Ark Animal Care" text from `--color-primary-alt` (red) back to the original subtle `text-white/[0.05]`, keeping the gradient-fade mask and single-line layout from update 13.

### 2026-12-04 (update 13) — Watermark restyled to match a reference footer (gradient fade + overlapping copyright)
- User shared a reference footer (MCG Autostyling) with a huge colored wordmark that fades out top-to-bottom via a CSS mask, with the copyright line centered and overlapping its base.
- Rewrote the watermark to match: single-line "Ark Animal Care" in `--color-primary-alt`, sized with `vw` units (responsive across breakpoints), `[mask-image:linear-gradient(to_bottom,white,transparent)]` (+ `-webkit-` prefix) so it fades to transparent going down, negative margin pulling the copyright bar up to overlap its base like the reference.
- Copyright + legal links are now a single centered block (was a two-side `justify-between` row) to match the reference's centered layout.
- Verified on desktop + 375px mobile in the built-in browser — fade and overlap read correctly at both sizes.

### 2026-12-04 (update 12) — Reduced excess vertical gap before the watermark
- The columns-to-watermark gap was too large (`py-14` on columns + a big `vw` font leaving its own whitespace). Changed columns padding to `pt-14 pb-6`, shrunk the watermark to `text-[5vw]` with `leading-[0.8]` and `pb-2`, tightening the footer vertically without touching colors or content.

### 2026-12-04 (update 11) — Watermark rebuilt as full-bleed, uncropped text
- The absolute-positioned "ARK ANIMAL CARE" watermark was getting cropped at the bottom edge (overflow-hidden + fixed rem font-size didn't scale with viewport, so it never reliably touched both edges and the bottom border clipped it).
- Replaced with a dedicated full-width row below the columns: three separate words ("Ark", "Animal", "Care") in a `flex justify-between` container with fluid `text-[6.5vw]` sizing — the flex layout guarantees the first word touches the left edge and the last word touches the right edge at any screen width, and the row has its own vertical space so nothing clips top or bottom. Desktop only (`lg:block`), same as before.
- Verified on the built-in browser (zoomed into the footer bottom region) — all three words render complete, no clipping, and the copyright bar sits cleanly below.

### 2026-12-04 (update 10) — Footer CTA strip removed, watermark text fixed
- Removed the red "Need help choosing the right product?" CTA strip from `Footer.tsx` entirely (user didn't want it).
- Watermark text changed from "ARK" to "ARK ANIMAL" and resized (`text-[9rem]` → `text-[5rem]`, `whitespace-nowrap`) so the longer text fits fully within the footer width without clipping at the edges.

### 2026-12-04 (update 9) — Fixes from user screenshot feedback
- Added a shared `src/components/ui/SocialIcon.tsx` (Facebook/Instagram/TikTok/YouTube inline SVGs) — replaced the plain text social labels in both `Header.tsx` (contact strip + mobile menu) and `Footer.tsx` with real icons.
- Footer logo: `brightness-0 invert` was turning the red/black Ark logo into a flat white blob on the dark footer — replaced with a small white rounded card (`bg-white p-2.5 rounded-lg`) behind the logo so its real colors show, same treatment the live site effectively gets via a light logo area.
- Footer "ARK" watermark: was pinned top-right and clipped by the viewport edge — repositioned to `inset-x-0 bottom-0` (full width, bottom-anchored) so it's centered and reads as a background texture instead of a stray cut-off word.
- Footer bottom copyright bar: text was `text-muted` (#666666, built for light backgrounds) on the dark bg — barely visible. Changed to `text-dark-text/70` for proper contrast on dark.
- Verified desktop + 375px mobile (including the mobile menu's social icon row) in the built-in browser.

### 2026-12-04 (update 8) — Header + Footer redesigned (user said header design was weak, footer felt generic)
- `Header.tsx`: replaced the grey nav pill with a full red (`--color-primary`) contact strip on desktop (phone, email, socials), a clean white main row with underline-on-hover nav links instead of a pill background, and a pill-shaped CTA. Mobile: hamburger now opens a full-screen dark overlay menu (large centered links + CTA + socials) instead of a small slide-down panel — locks body scroll while open (`useEffect` on `menuOpen`).
- `Footer.tsx`: added a red CTA strip up top ("Need help choosing the right product?"), a large faded "ARK" wordmark watermark in the background (desktop only, `lg:block`, `text-white/[0.03]`) for texture, and switched the 3-column grid to use `md:divide-x` vertical dividers for a magazine-style layout. Same colors/content as before, different visual treatment.
- No color values changed — same tokens from `app/globals.css` throughout.
- Verified desktop + 375px mobile (including opening/closing the new full-screen mobile menu) in the built-in browser.

### 2026-12-04 (update 7) — Heading font switched to Montserrat (user ask)
- `Bricolage Grotesque` replaced with `Montserrat` (weights 600/700/800) for `h1`–`h4`, via `next/font/google` in `app/layout.tsx`. Matches the font family already used on the live WP site. Body stays `Plus Jakarta Sans`.

### 2026-12-04 (update 6) — Heading font swapped (user didn't like the serif)
- `Fraunces` (serif) rejected for headings — swapped to `Bricolage Grotesque` (bold geometric sans, weights 600/700/800), still loaded via `next/font/google` in `app/layout.tsx`, no `<link>` tag.
- Body text stays `Plus Jakarta Sans`. `h1`–`h4` now use `--font-heading` (Bricolage Grotesque) at font-weight 700 by default in `app/globals.css`.

### 2026-12-04 (update 5) — Unique font pairing
- Replaced the default Geist fonts with a distinctive pairing, loaded via `next/font/google` in `app/layout.tsx` (no `<link>` tag, per .clauderules D3):
  - `Plus Jakarta Sans` → body text (`--font-body`)
  - `Fraunces` (serif, with italic) → headings h1–h4 (`--font-heading`)
- Wired both as CSS vars in `app/globals.css`, `h1`–`h4` default to the heading font, everything else to the body font.

### 2026-12-04 (update 4) — Footer redesign + container width
- Removed the "Keep in touch" newsletter section from `Footer.tsx` entirely (user call — no newsletter block in the footer).
- Rebuilt footer as a single dark section: logo + blurb + CTAs, Quick Links column, Get In Touch + Follow Us column, then a slim bottom bar (copyright + legal links). Cleaner than the previous 3-block stack.
- Container width changed from Tailwind's `max-w-7xl` (1280px) to a custom `max-w-[1460px]` across both `Header.tsx` and `Footer.tsx`, per explicit user request.
- Re-verified desktop + 375px mobile in the built-in browser — stacks correctly, no layout shift.

### 2026-12-04 (update 3) — Header + Footer built
- Measured real header/footer colors from live site via browser devtools (JS computed styles, no guessing): primary red `#A81010`, nav pill bg `#CFCFCF`, utility bar `#F8F8F8`, dark footer section `#333333` w/ `#EEEEEE` text, cream newsletter strip `#F5F2ED`. Wrote these as CSS vars in `app/globals.css` (`--color-primary`, `--color-nav-bg`, `--color-dark`, `--color-cream`, etc.) per .clauderules G1 — no hex codes inlined in components.
- Built `src/components/layout/Header.tsx` (client component — mobile hamburger state) and `src/components/layout/Footer.tsx` (server component). Same logo (`logo150.png` from the WP backend), same colors, new layout/spacing — rounded nav pill, sticky header, animated mobile slide-down menu, cleaner footer grid. Responsive mobile → desktop (`lg:` breakpoint for nav/cta, hamburger below it).
- Wired both into `app/layout.tsx` around `{children}`.
- Added `images.remotePatterns` for `arkanimalcare.getkgkrunch.com` in `next.config.mjs` (needed for `next/image` to load the WP logo).
- Fixed `@/*` path alias in `tsconfig.json` — was pointing at repo root, changed to `./src/*` to match the `src/` structure in .clauderules B5.
- Verified visually in the built-in browser at desktop and 375px mobile width (hamburger open/close tested).
- TODO (flagged inline in both components): nav links and social links are hardcoded for now — swap to a WPGraphQL menu query once the header nav menu location is confirmed (see F2 blocker, still open).

### 2026-12-04 (update 2)
- Added Section H4.1 to .clauderules: every GraphQL query must request only the fields the rendering component actually needs — no "just in case" fields, separate small queries per component instead of one big shared over-fetching query.

### 2026-12-04 (update)
- Backend URL corrected: it's https://arkanimalcare.getkgkrunch.com, not staging.arkanimalcare.ie. Fixed the two leftover references in .clauderules (G0 live-site note, F2 blocker line) and here.

### 2026-12-04
- Created .clauderules for this project, adapted from the ARK Equine rules file (same structure: Sections 0, G, H, A–F), with the API strategy switched to WPGraphQL-first since this backend already exposes a GraphQL endpoint.
- Added Section K (context file workflow) to .clauderules: read PROJECT-CONTEXT.md before every prompt, update it after every prompt.
- Created this PROJECT-CONTEXT.md file and added it (plus .clauderules) to .gitignore.
- Nothing built yet — project is still at the default create-next-app scaffold. Next real step is resolving the F2 blockers above before any component work starts.

### 2026-12-04 (home page)
- Built first home page (app/page.tsx) mirroring live site sections: hero, trust strip, range, featured products, stories, team, newsletter, footer. Content copied from live home HTML; images hotlinked from WP via plain <img>.
- globals.css: brand red #a81010 (from live arkhome CSS) as tokens; other tokens are approximate, still need real measuring. No header/nav yet, links are plain <a> to paths not built yet. Not WPGraphQL-driven yet (static content).
- Footer removed from page.tsx: user wants home page body only (no header/footer), like the live site.
- Colors now match live arkhome CSS: --red #a81010 (hover #850b0b), --ink #242628, --warm #f5f2ec, trust #fafafa, newsletter #faf8f5, body text #535658. Hero white, team block dark ink. Still violates .clauderules (hardcoded content, <img>, no loading.tsx, file size) - rebuild pending user OK.
- Container max-width set to 1460px (all sections in page.tsx).
- Fonts: headings (h1-h4) Montserrat, body Plus Jakarta Sans, loaded via next/font in layout.tsx (vars --font-montserrat, --font-jakarta).

## 2026-12-04 — Udder-Vital page: Get In Touch section
- Added src/components/product/GetInTouch.tsx (red gradient card, Mike Hannon + Clodagh O Sullivan contacts), placed above TeamCTA in app/udder-vital-bolus/page.tsx.
- Contacts hardcoded (same as live site); can be reused on other bolus pages.

## 2026-12-04 — /flash-bolus-and-nopa-bolus page
- New app/flash-bolus-and-nopa-bolus/page.tsx + src/components/product/BolusInfo.tsx (reusable product block: image, feeding advice, facts).
- Content copied from live WP page (hardcoded like other bolus pages), 3 YouTube testimonials via youtube-nocookie, bolus range grid, GetInTouch + TeamCTA.

## 2026-12-04 — All bolus pages unified
- New: app/calcium-bolus, app/biotin-hoof-bolus (BolusPageShell + BolusInfo + BolusRange + GetInTouch + TeamCTA). Udder-Vital and Flash/Nopa pages now use shared BolusRange.
- products.ts bolus hrefs now point to local pages (flash/nopa use #flash-bolus / #nopa-bolus anchors).

### 2026-12-04 (update 46) — `/stockists` matched to the WP page
- Verified against the live `ark-headless` endpoints (settings + page both 200). WP page has no map (SLP Google maps off), so the (map removal was reverted in update 47: map is back, full width). Local contacts are now plain single-column text (warm box + 2 columns removed). `slp.ts` decodes HTML entities in names/addresses (`&amp;` bug). Clear cache once (`/api/revalidate?...&tag=stockists`) to drop old cached results. KG locator page still has its map.

### 2026-12-04 (update 47) — `/stockists` origin point matched to WP (Google geocoder)
- Live WP page shows the map again (Google works on the live domain); `/stockists` has map (Leaflet) full width again, then SLP credit, message, results, contacts. Results differed because WP geocodes with Google and Next used OSM (e.g. "Ireland" -> different centre).
- Plugin (local `ark-headless`, file `includes/rest-slp.php`): NEW `GET /ark-headless/v1/slp-geocode?q=&region=` uses SLP's own `SLP_Google` + its server key, cached 30 days per query. `src/lib/slp.ts` calls it first, falls back to OSM if 404/failed. NOT verified against live (needs re-upload; local WP URL not reachable from here). Needs a working Google server key in SLP settings.
- User to-do: re-upload `rest-slp.php` to live, test `.../wp-json/ark-headless/v1/slp-geocode?q=Ireland`, then clear cache (`/api/revalidate?...&tag=stockists`).
- 2026-12-04: user confirmed `/stockists` results now match the WP page after live `slp-geocode` upload + cache clear. Both locators (KG `/find-your-nearest-stockist`, SLP `/stockists`) considered done. Left: French `/distributeurs/`, redirects of old WP URLs, `REVALIDATE_SECRET` in Vercel.

### 2026-12-07 — Single product page (`/product/[slug]`, default layout)
- `ProductDefaultPage`: "Description" is now a tab (`ProductTabs.tsx`, client); WP description tables restyled (flex rows, red header). Order: tabs -> Related products -> TeamCTA. Related products reuse the shared `ProductCard` (same as Our Products).
- "Find stockists in your area" button (-> `/stockists/`) exists in WP only as an `[av_button]` shortcode in the short description of 7 products; the REST API strips it, so `STOCKIST_BUTTON_SLUGS` in `ProductDefaultPage.tsx` re-adds it. Add a slug there when WP gets the button on another product.
- Empty Store API `description` (Avia builder content, e.g. nopa-bolus testimonial) falls back to `wp/v2/product` `content.rendered` (`getProductPage` in `queries/products.ts`).
- Product Documents (WooCommerce Product Documents plugin, e.g. pro-cud "Procud Flyer"): new endpoint `GET /wp-json/ark-headless/v1/product-documents?slug=` in `ark-headless/includes/rest-product-documents.php` (reads `_wc_product_documents*` meta). Next renders it under the short description; PDF links are made relative and `next.config.mjs` rewrites `/wp-content/uploads/*` to WP. Template-based product pages don't show documents yet.
- User to-dos: restart dev server after `next.config.mjs` change; keep `ark-headless` uploaded on live; clear cache with `/api/revalidate?...&tag=product:<slug>` when WP product data changes.

### 2026-12-07 (update 2) — cache clear bug: listing didn't refresh
- `/api/revalidate?tag=products` cleared only the "use cache" entry; `fetchGraphQL` has its own 1-week fetch cache with no tags, so listings (GraphQL) kept old titles while product detail (REST, uncached fetch) updated.
- Fix: `fetchGraphQL(query, vars, tags?)` now accepts fetch-cache tags; `products.ts` (all/category/brand) and `productTemplate.ts` pass the same `productTags(...)` as their `cacheTag`. Rule: any new GraphQL call inside a "use cache" function must pass the same tags.
- Clear examples: `tag=product:<slug>,page:our-products` (one product + listing), `category:<slug>`, `brand:<slug>`, `products`, `all`. Don't use `path=` from Git Bash (path mangling).
- Still untagged (1-week fetch cache, NOT cleared by `tag=all`): header, footer, menu, home, about, privacy, terms, christmas queries. Make them taggable if needed.
- User to-do: use a separate REVALIDATE_SECRET on Vercel (local one was shared in chat).

### 2026-12-07 (update 3) — YouTube `rel=0` + bolus pages matched to WP
- WP plugin "Hide YouTube Related Videos" (v1.4.2) only adds `wmode=transparent&rel=0` to YouTube oEmbed iframes. Used on 2 WP pages: `flash-bolus-and-nopa-bolus` (3 videos) and `udder-vital-bolus` (1 video, `2HFsGss7jUo`). Next.js needs no plugin; `rel=0` is added in code.
- `TemplateVideo.tsx` embed now has `?rel=0`. `NewsPostContent.tsx` has `hideYouTubeRelated()` which adds `rel=0` to YouTube iframes inside WP post HTML. Note: YouTube's pause overlay "More videos" still shows (same-channel videos), cannot be removed.
- Flash/Nopa page iframes use the same params as WP (`youtube.com/embed/ID?wmode=transparent&rel=0&feature=oembed&autoplay=0&loop=1&controls=1&mute=0`).
- `/udder-vital-bolus` layout now like WP: banner on top, video left + text right (packshot removed), 4-card range. Video was missing before.
- `BolusRange` has new `only` prop (explicit list, ordered). Flash/Nopa page and Udder-Vital use it.
- `products.ts` bolus hrefs now point to real product pages `/product/<slug>/` (calcium-bolus, biotin-hoof-bolus, flash-bolus, nopa-bolus, udder-vital-bolus). The hardcoded pages (`/calcium-bolus`, `/biotin-hoof-bolus`, `/udder-vital-bolus`, `/flash-bolus-and-nopa-bolus`) still exist but no card links to them. Delete them only if user confirms.
- User to-do: check pages in browser (not verified), commit.

### 2026-12-07 (update 74) — Pre-render product/category/brand pages at build
- Measured: warm pages 0.2s on localhost; slow = first (cold) visit because each WP GraphQL call takes ~2s. Added `generateStaticParams` (new `src/lib/queries/staticParams.ts`, 1 WP call for all slugs) to `app/product/[slug]`, `app/product-category/[slug]`, `app/brand/[slug]` so `next build` fills the cache and the first visit is instant.
- tsc clean. NOT verified: `next build` (not run); dev mode does not pre-render. After deploy open `/api/revalidate?...&tag=all` only if needed (clearing makes the next visit cold again, hour refresh is stale-while-revalidate).
- Build verified (update 74): graphql-client retries 502/503/504; next.config experimental cpus 2 + staticGenerationMaxConcurrency 2 (WP host 503'd under 11 workers). Prod first visit 0.02-0.15s, build ~108s.

### 2026-12-07 (update 75) — TeamCTA tel fix, product query slimmed, image cache, Avia shortcodes stripped
- `TeamCTA.tsx`: tel: regex was `[^+d]` (literal d) -> `[^\d+]`. Other phone/email links checked, fine. Footer address is a WP WYSIWYG field: links must be added in WP admin (`tel:` / `mailto:`).
- Measured WP host: trivial GraphQL query 7-15s, WP home TTFB ~5s; product query slow mostly from related products (extra ~2.5s+). Host speed is very variable (503 seen). Real fix is WP side: Redis/object cache, WPGraphQL Smart Cache, better hosting.
- `productPage.ts`: related products now only for the FIRST category (alias `relatedCategory: productCategories(first: 1)`); `productCategories` stays light for the chips. Live gain NOT measured.
- Image cache: `images.minimumCacheTTL` 1 year; `/wp-content/uploads/:path*` header `public, max-age=31536000, immutable`. Same file name re-upload in WP would stay stale -> use a new file name. Images inside WP WYSIWYG html still come straight from WP (1 week cache, WP side).
- Enfold shortcodes (`[av_*]`, `[/av_*]`) stripped from product short_description/description/REST content (`stripAv`). New `WCProduct.stockist_button` flag set when short description had `[av_button`; `ProductDefaultPage` shows the stockist button for the flag OR the old slug list. Not stripped yet on news/static pages.
- Windows `Assertion failed: !(handle->flags & UV_HANDLE_CLOSING) ... async.c` on dev exit = Node/libuv exit crash, harmless.
- User to-do: restart dev, deploy, clear cache (`/api/revalidate?secret=...&tag=all`), check product page in browser. tsc clean; build not re-run.
