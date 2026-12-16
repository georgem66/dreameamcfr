# TUT Colour Fun Run 2026 — Event Website

Official event site for the **TUT Colour Fun Run 2026** (5 km colour run, 21 October 2026, TUT West Campus Main Stadium, Pretoria), organised by Tshwane University of Technology Sport Management students.

**Live site:** [dreameamcfr.vercel.app](https://dreameamcfr.vercel.app)

> The repository and original npm package were named "bubbly" / "dreameamcfr"; the site itself is the TUT Colour Fun Run. The package is now named `tut-colour-fun-run`.

## What's on the site

- **Home** — hero, live countdown to the 14:00 SAST start, event highlights, entry fees (Students R20, Staff & Alumni R50), event flow (warm-up → colour run → celebration), what to bring and safety notes.
- **About** — who runs the event, mission and goals.
- **The Run** — route and event-day details.
- **Blog** — posts with an embedded/optimised PDF flipbook (official playlist) and event poster/QR registration image.
- **Podcast** — "Run For Change" episode player with adaptive HLS streaming (`hls.js` on Chrome/Firefox, native HLS on Safari) and an MP4 fallback.
- **Contact** — contact details and Instagram link.
- **Registration** — opens the official Google Form in a new tab.
- **SEO & sharing** — per-page metadata, JSON-LD structured data (`Event`, `Organization`), Open Graph image, sitemap, robots.txt and web app manifest.

All editable copy, dates, fees, links, blog posts and podcast episodes live in one file: [`src/lib/content.ts`](src/lib/content.ts).

## Tech stack

| Layer | Tech |
|---|---|
| Framework | Next.js 16 (App Router, static export via `output: "export"`) |
| UI | React 19, Tailwind CSS 4, `motion` (animations) |
| Media | `hls.js` for the HLS podcast stream, pre-optimised responsive images from `sharp`, `next/font` (Anton, Outfit, Share Tech Mono) |
| Tests | Node's built-in test runner + native TypeScript type-stripping (`tests/content.test.mjs`) |
| Hosting | Vercel (`vercel.json` cache/content-type headers); any static host can serve `out/` |

## Project structure

```text
src/
  app/                 # App Router pages (/, /about, /the-run, /blog, /blog/[slug], /podcast, /contact)
                       # plus manifest.ts, robots.ts, sitemap.ts, opengraph-image.tsx, icon.svg
  components/          # Hero, Countdown, EpisodePlayer, Navbar, Footer, JsonLd, Section, …
  lib/
    content.ts         # ← all event content and links
    media.ts           # generated image metadata (do not edit by hand)
    jsonld.ts, seo.ts  # structured data and metadata helpers
assets/                # source images used by the image optimiser
public/
  blog/                # optimised blog PDF
  podcast/             # episode-1.mp4 fallback + HLS renditions (360p, 540p) + poster
  logo/, team/, register/, poster/
scripts/               # optimize-images.mjs, optimize-video.sh, optimize-pdf.py/.sh
tests/                 # content integrity tests
vercel.json            # cache + content-type headers for static assets
```

## Local development

Requirements: **Node.js 22.18+** (for `npm test`; the build itself needs Node 20.9+).

```bash
npm ci
npm run dev        # http://localhost:3000
```

Quality gates:

```bash
npm test           # 5 content-integrity tests (event, links, blog, podcast)
npm run lint       # ESLint (next core-web-vitals + TypeScript)
npm run build      # static export to out/
```

The site is a **static export**, so there is no `next start` server. To preview the production build locally:

```bash
npm run build
npx serve out
```

### Configuration

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical site origin used for metadata, sitemap, robots.txt and JSON-LD. If unset, the Vercel production domain (`VERCEL_PROJECT_PRODUCTION_URL`) is used at build time, falling back to `https://tut-colour-fun-run.vercel.app`. |

## Updating content

1. Edit `src/lib/content.ts` — text, `event.date` / `startISO` / `endISO`, fees, registration link (`links.register`), contact details, `blogPosts`, `podcast.episodes`.
2. Run `npm test` to confirm the content shape is still valid.
3. Add or replace media in `public/` (keep the filenames referenced in `content.ts`, or update the references).

### Media optimisation scripts

These are maintainer tools; they are not needed to build or deploy.

- `npm run optimize:images` — reads `assets/team-src.jpg` / `assets/logo-src.png` and regenerates hashed AVIF/WebP/JPEG variants in `public/team` and `public/logo`, plus `src/lib/media.ts`.
- `npm run optimize:video` — transcodes `public/podcast/episode-1.mp4` into HLS renditions (360p/540p, 720p/1080p when source is large enough) and a poster in `public/podcast/episode-1/`. Requires `ffmpeg`/`ffprobe`; writes to `public/podcast/episode-1/` (the MP4 source stays in place as fallback).
- `npm run optimize:pdf -- <input.pdf> <output.pdf>` — shrinks embedded images and linearises a PDF (requires Python 3 with `pikepdf` and `Pillow`). The shell variant `scripts/optimize-pdf.sh <in> <out>` uses Ghostscript + `qpdf` on macOS.

## Deployment

The repo is set up for Vercel import with zero configuration (`vercel.json` supplies long-lived cache headers for `/team/*`, `/logo/*`, `/blog/*`, `/register/*`, `/poster/*` and the podcast assets, with immutable caching for HLS playlists/segments plus explicit `application/vnd.apple.mpegurl` / `video/mp2t` content types).

Because `output: "export"` and `images.unoptimized` are enabled, the build produces a fully static `out/` directory that can also be hosted on any static host.

## License

No license file is included; this is an event website for TUT Sport Management students. Contact the repository owner before reusing the content or branding.
