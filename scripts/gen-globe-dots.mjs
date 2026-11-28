// Generates src/data/globe-dots.json: [lat, lng] pairs of points on land,
// sampled on equal-area latitude rings. Run: node scripts/gen-globe-dots.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { feature } from "topojson-client";
import { geoContains } from "d3-geo";

const topo = JSON.parse(readFileSync(new URL("../node_modules/world-atlas/land-110m.json", import.meta.url)));
const land = feature(topo, topo.objects.land);

const STEP = 1.6; // degrees between rings
const out = [];
for (let lat = -58; lat <= 82; lat += STEP) {
  const circumference = Math.cos((lat * Math.PI) / 180);
  const count = Math.max(1, Math.round((360 / STEP) * circumference));
  for (let i = 0; i < count; i++) {
    const lng = -180 + (i / count) * 360;
    if (geoContains(land, [lng, lat])) out.push([+lat.toFixed(2), +lng.toFixed(2)]);
  }
}
writeFileSync(new URL("../src/data/globe-dots.json", import.meta.url), JSON.stringify(out));
console.log(`wrote ${out.length} dots`);
