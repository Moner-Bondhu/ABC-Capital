// Build-time flags. `DEMO=1 next build` (npm run build:demo) makes a public
// demo: it shows the samples and drafts that `next dev` shows, and tells
// search engines not to index the site.

export const isDemo = process.env.DEMO === "1";

/** True in `next dev` and in demo builds; false in real production builds. */
export const showDrafts = process.env.NODE_ENV !== "production" || isDemo;

/** Canonical origin, overridable per deploy with SITE_URL. */
export const siteUrl = process.env.SITE_URL;
