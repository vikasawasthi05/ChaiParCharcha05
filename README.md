# Chai Par Charcha — website

*Where Ideas Find a Voice. · Converse. Connect. Co-create.*

Next.js (App Router) · TypeScript · Tailwind CSS v4 · Lucide icons. Fully static, Vercel-ready.

## Run locally

```bash
npm install
cp .env.example .env.local      # optional – see "Configuration"
npm run dev                     # http://localhost:3000
npm run build && npm start      # production check
npm run lint
```

Requires Node 20+.

## Project structure

```
app/                 pages: / · /philosophy · /events · /gallery · /join
                     + sitemap.ts, robots.ts, opengraph-image.tsx, icon.svg
components/          reusable UI (Hero, FeaturedEvent, EventCard, Lightbox, GalleryBrowser …)
data/
  site-config.ts     brand text, nav, social links, registration URL, hero photo
  events.ts          every event (posters, dates, speakers, themes)
  gallery.ts         photographs grouped by event slug
lib/events.ts        upcoming/past logic, date formatting, registerHref()
public/
  posters/           original event posters (shown untouched)
  images/brand|events|gallery/
```

## Configuration

| What | Where |
|---|---|
| Registration form URL | `NEXT_PUBLIC_REGISTRATION_URL` (env) or `registrationUrl` in `data/site-config.ts`; per-event override via `registrationUrl` in `data/events.ts` |
| Site URL (canonical, sitemap, OG) | `NEXT_PUBLIC_SITE_URL` (auto-detected on Vercel) |
| LinkedIn / Instagram links | `social` in `data/site-config.ts` (**currently placeholders**) |
| Hero background photo | `heroImage` in `data/site-config.ts` (drop file in `public/images/brand/`) |
| Logo | `components/Logo.tsx` (currently built from the chai-glass motif; swap in the official artwork here) |

**Native registration form later:** every button goes through `registerHref()` in `lib/events.ts`. Point it at an internal route (e.g. `/join/register`) — no component changes needed.

## Add a new event

1. Copy the poster to `public/posters/` (e.g. `cpc-12-topic.png`). Keep the original file.
2. Add one object to the `events` array in `data/events.ts` (copy an existing one). Required: `slug`, `number`, `title`, `posters` (with the image's real `width`/`height`). Everything else is optional — leave out anything not yet confirmed.
3. Done. Events are sorted automatically, and an event moves from **Upcoming** to **Past Conversations** by itself after its `dateISO` (IST). The site re-checks hourly.

Use `status: "upcoming" | "past"` only to override the automatic behaviour.

## Add gallery photographs

1. Put originals in `public/images/gallery/<event-slug>/`.
2. In `data/gallery.ts`, add entries under the event's slug (see the example in the file): `src`, `width`, `height`, `alt` (+ optional `caption`).

The gallery filters, the lightbox, the "View photographs" link on event cards and the homepage "Moments" strip all update automatically. Until photos are added, the gallery shows an empty state and the homepage shows the poster trail instead.

## Deploy to Vercel

1. Push the repo to GitHub/GitLab/Bitbucket.
2. In Vercel: **Add New → Project**, import the repo. Framework preset is detected as Next.js; no build settings to change.
3. Add environment variables (Project → Settings → Environment Variables): `NEXT_PUBLIC_REGISTRATION_URL`, and `NEXT_PUBLIC_SITE_URL` once the domain is final.
4. Deploy. Attach the custom domain under Settings → Domains, then update `NEXT_PUBLIC_SITE_URL` and redeploy.

Or via CLI: `npm i -g vercel && vercel --prod`.

## SEO & sharing

Per-page metadata, canonical URLs, Open Graph/Twitter tags, a generated social image (`app/opengraph-image.tsx`), `/sitemap.xml`, `/robots.txt`, and Organization + Event JSON-LD.

## Accessibility & performance

Semantic landmarks, skip link, keyboard-navigable lightbox (Esc / ← / →, focus trap), reduced-motion support, `next/image` with explicit dimensions, lazy loading and AVIF/WebP delivery.
