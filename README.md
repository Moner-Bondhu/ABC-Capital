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
