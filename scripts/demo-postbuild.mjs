// Runs after `npm run build:demo`: keeps the demo out of search engines.
// robots.txt asks crawlers to stay away; Cloudflare Pages' _headers file adds
// an X-Robots-Tag on every response (pages also carry a noindex meta tag).
import { writeFileSync } from "node:fs";

writeFileSync("out/robots.txt", "User-agent: *\nDisallow: /\n");
writeFileSync(
  "out/_headers",
  "/*\n  X-Robots-Tag: noindex, nofollow\n\n/opengraph-image\n  Content-Type: image/png\n",
);
console.log("demo: wrote out/robots.txt and out/_headers (noindex)");
