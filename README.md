# Ark Animal Care — Next.js frontend

Next.js front end for the Ark Animal Care website. Content comes from the WordPress site at
`https://arkanimalcare.getkgkrunch.com` (WPGraphQL for news posts; other pages are built in code to match the live site).

## Stack

- Next.js 16.5 (App Router) — this version has breaking changes, see `AGENTS.md` and `node_modules/next/dist/docs/`
- React 19, TypeScript
- Tailwind CSS 4 (design tokens in `app/globals.css`)

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # run the production build
```

Create a `.env` file with the WordPress GraphQL endpoint (see `src/lib/graphql-client.ts` for the variable name).
Never commit `.env`.

## Pages

| Route | Notes |
| --- | --- |
| `/` | Home |
| `/about-us` | About |
| `/our-products_en`, `/product-category/cattle`, `/brand/bolus-range` | Product listings |
| `/udder-vital-bolus` | Product page |
| `/news`, `/[slug]` | News list and single post (WPGraphQL) |
| `/contact-us` | Details, form (opens an email via `mailto:`), map |
| `/newsletter-subscription` | Posts to the live Mailchimp list |
| `/privacy-policy`, `/terms-of-sale`, `/cookie-policy-eu`, `/cookie-policy-uk` | Legal pages with an "On this page" nav |
| `/christmas-opening-hours` | Image notice (the hours shown are from 2021) |

## Project structure

```
app/                    routes (App Router) and global styles
src/components/
  layout/               Header, Footer, TeamCTA, Newsletter
  ui/                   SectionNav, ShineWord, SocialIcon, ArrowIcon, Skeleton
  shop/                 product cards, grid, filters, listing hero
  news/                 news card and post content
  legal/                cookie services list
  contact/              contact form
src/lib/
  data/                 static product and news data
  queries/              WPGraphQL queries
  graphql-client.ts     fetch wrapper (1 week cache)
```

## Conventions

- Container: `mx-auto max-w-[1460px] px-4 sm:px-6 lg:px-8`; sections use `py-10 md:py-12`.
- Page banner: `bg-warm` band with breadcrumb, `badge-eyebrow`, and an `h1` whose last word is red with a curved underline.
- Legal pages: sticky `SectionNav` on the left, numbered sections on the right.
- `<TeamCTA />` is placed on each page, not in the global layout.
- Remote images are limited to the hosts in `next.config.mjs`.

## Known gaps

- Product detail pages under `/product/...` are not built yet (only Udder-Vital Bolus).
- No cookie-consent banner yet, so the cookie pages have no "Manage your consent" button.
- The contact form has no backend; it opens the visitor's email app.
