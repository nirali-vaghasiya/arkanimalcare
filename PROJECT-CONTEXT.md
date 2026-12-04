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
