// src/lib/cacheTags.ts
// Every cached WP call carries "all" + a family tag + (optional) a page tag, so one URL can clear anything.
export const TAG_ALL = "all";

export const productTags = (...page: string[]) => [TAG_ALL, "products", ...page];
export const newsTags = (...page: string[]) => [TAG_ALL, "news", ...page];
export const stockistTags = () => [TAG_ALL, "stockists"];
export const cookieTags = () => [TAG_ALL, "cookies"];
export const bannerTags = () => [TAG_ALL, "banner"];
// header + footer + menu + TeamCTA (one shared query)
export const siteTags = () => [TAG_ALL, "site"];
// ACF pages: home, about-us, contact-us, our-team, privacy-policy, terms-of-sale, christmas-opening-hours
export const pageTags = (slug: string) => [TAG_ALL, "pages", `page:${slug}`];

// Tags the clear-cache route accepts: fixed families + per-page ones like product:calf-saver
export const TAG_PATTERN = /^(all|products|categories|brands|news|stockists|cookies|banner|seo|site|pages|(product|category|brand|post|page):[a-z0-9_-]{1,100})$/i;
