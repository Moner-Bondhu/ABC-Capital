# ABC Capital — website

Marketing site for ABC Capital, a venture capital firm. It's built with Next.js 16 (App Router), Tailwind CSS v4 and React Three Fiber.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Pages

- `/` is the home page: a 3D globe hero, thesis and stats, sector grid, company marquee, insights and a call to action.
- `/sectors` lists all sectors. `/sectors/[slug]` has one page per sector, each with its own 3D scene.
- `/insights` is a filterable list of articles. `/insights/[slug]` is a single article.
- `/contact` has contact details and the "Pitch us" form. Validation runs in the browser, and submission is simulated (see the TODO in `ContactForm.tsx`).

## Editing content

All copy is placeholder text and lives in `src/data/`:

| File | What it holds |
| --- | --- |
| `site.ts` | Firm name, offices, stats, principles, marquee company names |
| `sectors.ts` | The 7 sectors. **TODO:** replace the template copy (`short`, `summary`, `whyNow`, `focus`, `companies`) |
| `insights.ts` | Articles |
| `hubs.ts` | Cities and arcs on the home-page globe |

`globe-dots.json` is generated from Natural Earth land data by `node scripts/gen-globe-dots.mjs`.

## 3D

- `src/components/three/Globe.tsx` draws the hero globe: instanced land dots, animated arcs, hub pulses, an atmosphere glow and bloom.
- `src/components/three/sectors/*` holds one scene per sector.
- Canvases are client-only and code-split (`three/lazy.tsx`). They mount when scrolled into view, pause when off-screen, respect `prefers-reduced-motion`, and fall back to a gradient when WebGL isn't available.
