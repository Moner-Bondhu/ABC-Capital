# ABC Capital website

The ABC Capital website, built with Next.js 16 (App Router) and Tailwind CSS v4. The home page has one React Three Fiber globe.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## How content works

All content lives in `src/data/`, and pages read it through `src/lib/content.ts`. **In production, sections with no real data are hidden.** The site never shows an invented number, company or person.

| File | What it holds | While empty / draft |
| --- | --- | --- |
| `site.ts` | Firm name, emails, offices, socials, `replyTime`, and `fund` facts | Each null fact and link is hidden, and no reply time is promised |
| `portfolio.ts` | Companies: `image` (square photo), `logo`, `logoMono` (logo strip), `featured`, sector, stage, status | `/portfolio`, the logo strip and the home grid are hidden |
| `team.ts` | People: photo (`/public/team`), role, sectors, bio, links | `/team` and the team sections are hidden |
| `insights.ts` | Articles: `type` (thesis / memo / news), optional `cover` (`/public/insights`), author | `draft: true` posts appear only in dev |
| `platform.ts` | "After the check" items | `draft: true` items appear only in dev. `/platform` returns 404 while none are published |
| `about.ts` | The firm story | While `draft: true`, the story appears only in dev and production falls back to the firm description |
| `sectors.ts` | 7 sectors (**draft copy; confirm with partners**) | n/a |
| `samples.ts` | **Dev-only** "Sample …" companies and people with generated images | Used only in `npm run dev`, and only while the real list is empty |

Put images in `/public/portfolio`, `/public/team` and `/public/insights`, and reference them as `/portfolio/acme.jpg` and so on.

## Pitch form

`/contact` shows the form only when `PITCH_WEBHOOK_URL` is set at build time. Submissions go to `POST /api/pitch`, which validates them and forwards them as JSON to that URL. A Zapier/Make hook, a Slack workflow or a CRM inbound endpoint will all work. Without the variable, the page shows instructions for emailing `pitchEmail` instead.

## Newsletter

The signup in the footer and on `/insights` renders only when `NEWSLETTER_WEBHOOK_URL` is set at build time. `POST /api/subscribe` forwards `{ email }` to it.

## Writing checklist

The old site read as AI-generated. Before adding copy, check it against this list:

- One headline style. Don't mix an italic serif word into headlines, and don't put a label above every section.
- Don't use slogans like "builders of what's next", "essential", "let's build together" or "One conviction".
- Avoid "X. One Y." and "X, not Y." constructions. Don't make lists of three just for rhythm, and don't end paragraphs on an aphorism.
- Every claim should be specific: a number, a name, an example, or an opinion someone could disagree with.
- Never publish placeholder stats, company names or people. Leave the field empty instead and the section hides itself.
- Use US English ("check", not "cheque").
- Articles are signed by a named partner.

## Design

- The structure is loosely modeled on bvp.com: hero, logo strip, how we invest, featured portfolio tiles, sector chips, insight cards, platform, a navy about band, and a navy footer. Filters live in the URL (`/portfolio?sector=…&stage=…`, `/insights?type=…&sector=…`, `/team?sector=…`).
- **Colors:** white `#FFFFFF` and `#F5F7F9`, navy `#11172D` and `#161F3C`, steel `#5E779D`, and one accent, signal blue `#2F4BFF`. Tokens are in `src/app/globals.css`.
- **Type:** Poppins everywhere (weight 300 for headlines via `font-display`, 400–600 for text and UI), with IBM Plex Mono for the small `.meta` labels.
- **Motion:** only the image hover zoom and the globe's slow rotation, which stops for `prefers-reduced-motion`. A static SVG globe (`GlobeStatic.tsx`) renders on the server and is what visitors without WebGL see.
- `src/proxy.ts` returns a real 404 for unknown `/sectors/*` and `/insights/*` slugs.
