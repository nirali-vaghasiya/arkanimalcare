# ARK Animal Care — Project Context
# Internal working log only — gitignored, never committed (see .clauderules 0.3)
# RULE: read this file before starting any prompt; update it after finishing any prompt (.clauderules Section K)

## Project overview

- Stack: Next.js 16, React 19, TypeScript, Tailwind CSS 4
- Backend: WordPress at https://arkanimalcare.getkgkrunch.com (dev/staging backend — production domain not yet confirmed)
- API: WPGraphQL at https://arkanimalcare.getkgkrunch.com/graphql (confirmed present via .env). WooCommerce/WooGraphQL presence NOT yet confirmed on the backend — needs checking before building any shop/product page.
- Project is a fresh create-next-app scaffold — no custom pages/components built yet (only default app/page.tsx, app/layout.tsx).
- Rules file: .clauderules (adapted from the ARK Equine project's rules on 2026-12-04).

## Open questions / blockers (see .clauderules F2)

- [ ] Confirm whether WooCommerce + WooGraphQL is actually active on the backend, or whether this is a non-ecommerce content site
- [ ] Confirm which WP Menu location maps to the header nav
- [ ] Confirm production WordPress domain (currently only arkanimalcare.getkgkrunch.com dev/staging backend is known)
- [ ] Design tokens (colors, fonts, spacing) not yet measured from the live site

## Log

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
