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

### 2026-12-04 (update 2)
- Added Section H4.1 to .clauderules: every GraphQL query must request only the fields the rendering component actually needs — no "just in case" fields, separate small queries per component instead of one big shared over-fetching query.

### 2026-12-04 (update)
- Backend URL corrected: it's https://arkanimalcare.getkgkrunch.com, not staging.arkanimalcare.ie. Fixed the two leftover references in .clauderules (G0 live-site note, F2 blocker line) and here.

### 2026-12-04
- Created .clauderules for this project, adapted from the ARK Equine rules file (same structure: Sections 0, G, H, A–F), with the API strategy switched to WPGraphQL-first since this backend already exposes a GraphQL endpoint.
- Added Section K (context file workflow) to .clauderules: read PROJECT-CONTEXT.md before every prompt, update it after every prompt.
- Created this PROJECT-CONTEXT.md file and added it (plus .clauderules) to .gitignore.
- Nothing built yet — project is still at the default create-next-app scaffold. Next real step is resolving the F2 blockers above before any component work starts.
