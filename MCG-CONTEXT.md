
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
