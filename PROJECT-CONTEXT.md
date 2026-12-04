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
