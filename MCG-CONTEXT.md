
## Header dynamic (2026-12-04)
- Header ab props leta: `src/lib/queries/header.ts` (getHeader) -> layout.tsx. Split: MobileMenu.tsx, SocialLinks.tsx.
- ACF root assumed `siteSettings.headerAcfHeadless` (options page slug site-settings). Menu = WP menu by slug from `headerMenu` (default main-menu).
- Missing ACF => header hides logo/strip/CTA, menu still works. To-do: create options page w/ GraphQL name `siteSettings`, import scf-header-import.json, fill data.

## Footer dynamic (2026-12-04)
- Footer props-based: `src/lib/queries/footer.ts` (getFooter), `footerStatic.ts` fallback, shared menu code in `queries/menu.ts`. Socials reused from header.
- ACF root `headerFooterAcfHeadless.footerAcfHeadless`. Address is WYSIWYG html (has phone/email inside).
- To-do: Footer Menu field needs "Show in GraphQL" ON (until then quick links = main-menu top level).

## About Us SCF fields (2026-12-04)
- `scf-about-import.json` banavi (gitignored). Group graphql name `aboutPageAcfHeadless`, location = Page ID 36 (about-us).
- Fields: hero (eyebrow, heading, lead, 2 buttons, image), intro (heading, wysiwyg text, CTA), contact band (eyebrow, heading, text, 2 buttons).
- Next.js side (query/type/page) hji banavyu nathi.
- (update) `scf-about-import.json` redone: 3 tabs — Hero Section, Trust Strip (repeater `trustItems`), Who We Are. Contact band hataviyu.
- About Us dynamic (2026-12-04): `src/lib/queries/about.ts` (getAboutAcf, page URI /about-us/), `src/types/about.ts`, `components/about/{AboutHero,WhoWeAre}.tsx`, TrustStrip reused from home, `app/about-us/{page,loading}.tsx`. To-do: import scf-about-import.json + fill data (else page = 404).

## Privacy Policy SCF (2026-12-04)
- `scf-privacy-import.json` (group `privacyPolicyAcfHeadless`, page ID 419): tabs Hero Section, Company Box, Policy Sections (repeater `policySections` = sectionTitle + sectionContent wysiwyg). Single fields have default_value prefilled.
- `scf-privacy-seed.php` = one-time snippet that fills all values incl. repeater rows (visit /wp-admin/?seed_privacy=1 as admin, then remove). Both gitignored.
- Next.js side (query/page/loading) not built yet.
- Privacy Policy dynamic (2026-12-04): queries/privacy.ts, types/privacy.ts, components/privacy/{PrivacyHero,PrivacyBody}.tsx, app/privacy-policy/{page,loading}.tsx. Anchor ids = slug of section title.

## Terms of Sale SCF (2026-12-04)
- `scf-terms-import.json` (group `termsOfSaleAcfHeadless`, page ID 1001): tabs Hero Section, Intro Box, Clauses (repeater `clauses` = clauseLabel + clauseText textarea, 18 rows). Defaults prefilled.
- `scf-terms-seed.php` fills all values (visit /wp-admin/?seed_terms=1 as admin, then delete). Both gitignored. Next.js side not built yet.
- Terms of Sale dynamic (2026-12-04): queries/terms.ts, types/terms.ts, components/terms/{TermsHero,TermsBody}.tsx, app/terms-of-sale/{page,loading}.tsx. Clause ids = clause-N by row order.

## Christmas Opening Hours SCF (2026-12-04)
- `scf-christmas-import.json` (group `christmasHoursAcfHeadless`, page ID 899): tabs Hero Section (breadcrumb, eyebrow, heading line1 + highlight), Notice (`noticeImage`). `scf-christmas-seed.php` (visit /wp-admin/?seed_christmas=1, then delete) fills values + tries to set image. Both gitignored. Next.js side not built yet.
- Christmas hours dynamic (2026-12-04): queries/christmas.ts, types/christmas.ts, components/christmas/{ChristmasHero,ChristmasNotice}.tsx, app/christmas-opening-hours/{page,loading}.tsx. Image alt in WP media is empty -> fallback alt in code; user to-do: set Alt Text in Media Library.

- Contact Us dynamic (2026-12-07): `src/lib/queries/contact.ts` (getContactAcf, URI /contact-us/), `src/types/contact.ts`, `app/contact-us/{page,loading}.tsx`, ContactForm takes `toEmail`. ACF group `contactPageAcfHeadless` (Page ID 10) via `scf-contact-import.json` (tabs Hero, Enquiry Box, Map). To-do: import JSON + fill data + `mapEmbedUrl` (else page = 404 / map hidden).

- Our Team dynamic (2026-12-07): `src/lib/queries/team.ts`, `src/types/team.ts`, `components/team/TeamCard.tsx` (client, Read More toggle), `app/our-team/{page,loading}.tsx`. ACF group `ourTeamAcfHeadless` (Page ID 1065), repeater `teamMembers` (name, role, photo, intro, more). `scf-team-import.json` + `scf-team-seed.php` (gitignored; visit /wp-admin/?seed_team=1, then delete). To-do: import + seed (else page = 404).

- TeamCTA global dynamic (2026-12-07): `TeamCTA` is now an async server component (`src/lib/queries/teamCta.ts`, `src/types/teamCta.ts`). ACF group `teamCtaAcfHeadless` on the SAME options page as header/footer (`header-footer-acf-headless`), read via `headerFooterAcfHeadless.teamCtaAcfHeadless`. Import `scf-teamcta-import.json` (gitignored). Page props (eyebrow/heading/text) still override; no ACF => built-in defaults, nothing breaks.

- Cookie banner dynamic (2026-12-07): floating cookie button -> small notice -> "Learn more" opens full popup (tabs, like old WP/Enfold popup). `components/layout/CookieBanner.tsx`, `lib/queries/cookie.ts` (own isolated query + built-in defaults), `types/cookie.ts`. ACF group `cookieBannerAcfHeadless` on the header/footer options page; `scf-cookie-import.json` + `scf-cookie-seed.php` (gitignored; /wp-admin/?seed_cookie=1 then delete). Accept = localStorage flag only, no tracking scripts on the Next site yet.

- Cookie banner source CHANGED (2026-12-07): text now comes from the Enfold theme options (WP admin > Enfold > Privacy & Cookies) via custom WP endpoint `/wp-json/ark-headless/v1/cookie-settings` (snippet in `wp-ark-cookie-endpoint.php`, must stay active in WP). `lib/queries/cookie.ts` uses "use cache" + tag `cookies` (clear: /api/revalidate?tag=cookies). No static text in code; WP down / consent off => no banner. Enfold shortcodes ([av_privacy_*]) dropped, [av_privacy_link] -> /privacy-policy/. The ACF files `scf-cookie-*` are no longer used.
