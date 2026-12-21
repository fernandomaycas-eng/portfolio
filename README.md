# Fernando Maycas — Portfolio

Sports broadcast design, sports social content and filmmaking & editing.

Homepage prototype built with **React + Vite + TypeScript**, lean CSS Modules and **GSAP** (ScrollTrigger) for motion.

> **Status:** live at https://fernandomaycas-eng.github.io/portfolio/ (GitHub Pages, free plan). Every project has its real media; role and tools are confirmed, project years are intentionally omitted. Web media lives in `public/media/` and is published with the site on GitHub Pages (see *Media hosting* and *Deploying* below).

---

## Setup

Requires Node 20+.

```bash
npm install
npm run dev       # http://localhost:5173/portfolio/
npm run build     # type-check + production build into dist/
npm run preview   # serve the production build locally
npm run lint
```

The site is configured for GitHub Pages at `/portfolio/` (`base` in `vite.config.ts`). All media paths go through `asset()` in `src/lib/media.ts`, so changing the base in one place is enough.

### Deploying (GitHub Pages)

Changes go live through pull requests:

1. Work on a branch and open a pull request into `main`. CI (`.github/workflows/ci.yml`) lints, builds and checks GitHub limits.
2. Once the PR is approved and merged, **Deploy to GitHub Pages** runs automatically on `main` and publishes `dist/` to https://fernandomaycas-eng.github.io/portfolio/ (about two minutes).
3. Verify the live media: `npm run media:check -- https://fernandomaycas-eng.github.io/portfolio/media`.

A manual redeploy is still available: **Actions → Deploy to GitHub Pages → Run workflow** on `main`. Pages source is set to **GitHub Actions** (Settings → Pages).

### Search and social sharing

- `index.html` holds the description, canonical URL, Open Graph / Twitter Card tags and Person structured data.
- `public/og-image.png` (1200×630) is the link preview. Edit `scripts/og/og.html` and run `npm run og:image` to regenerate it (uses a local Chrome or Edge, headless).
- `public/sitemap.xml` lists the page; update `<lastmod>` on major content changes. Search engines only read `robots.txt` at a domain root, so `public/robots.txt` is informational; submit the sitemap in Google Search Console (free) to speed up indexing.

### Optional contact extras

In `src/data/site.ts`, `cv` (a PDF path in `public/`, e.g. `cv/fernando-maycas-cv.pdf`) shows a **Download CV** button, and `motionInSports` (a URL) adds a Motion in Sports link. Both stay hidden while `null`.

Pull requests run the same checks (`.github/workflows/ci.yml`) without deploying.

---

## Project structure

```
src/
  data/                 ← all editable content lives here
    types.ts            content model (Project, MediaAsset, AspectRatio…)
    projects.ts         every project, grouped by category
    categories.ts       the three disciplines and their sub-categories
    site.ts             name, hero lines, about copy, contact links, nav
  components/
    media/              MediaFrame (native-ratio video/image, sound toggle), VideoPlayer (full video modal), Placeholder
    project/            ProjectCard, ProjectGrid
    ui/                 SectionHeader, StatusTag, WipeReveal
    layout/             Nav, Footer
  sections/             Hero, BroadcastDesign, WorkSection (social + film), About, Contact
  lib/                  gsap setup, scroll reveal hook, media helpers
  styles/global.css     design tokens, reset, utilities
public/
  media/                web-optimised exports (not committed yet)
```

### Homepage sections

- Navigation: Broadcast · Social · Film · About · Contact (full-screen menu on mobile)
- Typographic hero — *Sports. Motion. Broadcast.* with discipline ticker
- **01 Broadcast Design** — three packages with the full layout: LaLiga Broadcast Package and Premier League Broadcast Package (concepts, with component strips), then Copa UNIDAVI 2026 — Opening Sequence (client: UNIDAVI)
- **02 Sports Social Content** — Brighton, Harry Kane and Riquelme (original productions under Fernando’s own brand, MIS — Motion in Sports), 16:9
- **03 Filmmaking & Editing** — Carrera Popular AESAN 25 — Aftermovie (client: AESAN) and Padel — Aftermovie (no client shown), side by side
- **04 About**
- **05 Contact**, footer

Project grids adapt automatically: one project spans full width, two sit side by side, three or more form a row.

---

## Adding or replacing work

### 1. Export web-optimised media

Never commit masters or project files (`.mov`, `.prproj`, `.aep`, `.hip`, `.psd`… are git-ignored).

| Format | Video export | Poster |
| --- | --- | --- |
| 16:9 | 1920×1080 H.264 MP4, ~6–10 Mbps, no audio for previews | 1920×1080 JPG/WebP |
| 9:16 | 1080×1920 H.264 MP4 | 1080×1920 JPG/WebP |
| 4:5 / 1:1 | 1080×1350 / 1080×1080 | same size |

Keep looping previews short (6–15 s) and small (ideally < 8 MB). Long pieces with sound get two files: a silent 8 s 720p teaser for the card (`<name>-teaser.mp4`) and the full 1080p video with audio, which only downloads when the visitor presses **Watch**.

Place files under `public/media/`, e.g. `public/media/brazil-opening-sequence/cover.mp4`.

Set each asset's `aspect` to the real export (e.g. `'16:9'`, `'9:16'` or `'4:5'`). The frame and grid adapt to it — nothing is forced into a fixed ratio.

### 2. Point the data at the files

In `src/data/projects.ts`, add `src` (and `poster`) to any `MediaAsset`. Paths are relative to `public/`:

```ts
cover: {
  kind: 'video',
  src: 'media/projects/my-project/cover.mp4',
  poster: 'media/projects/my-project/cover.jpg',
  aspect: '16:9',
  alt: 'Animated scoreboard for …',
}
```

As soon as `src` is set, the placeholder frame is replaced by the real media at its native ratio. Videos are muted, inline, `preload="none"`, and only play while on screen (or on hover in the work grid). Nothing autoplays with sound, and nothing plays when the visitor prefers reduced motion.

- `audio: true` on a `MediaAsset` (whose file has a soundtrack) adds a **Sound on** button: the loop restarts with sound and plays through once.
- `video: { src, duration }` on a `Project` adds a **Watch** button to its card, opening the complete piece with sound and controls in a modal player.

### Media hosting

Web media is committed in `public/media/` and published with the site on **GitHub Pages** (free plan, no Git LFS, no paid services). Keep within GitHub's limits:

| Limit | Value | Current |
| --- | --- | --- |
| Single file (git push warns over 50 MiB, rejects over 100 MiB) | keep each file under 50 MiB | largest 48.9 MiB (AESAN aftermovie) |
| Published Pages site | 1 GB | about 265 MB |
| Repository (recommended) | under 1 GB | about 264 MB of media |
| Pages bandwidth (soft) | 100 GB / month | — |

`npm run media:limits` checks the files and `dist/` against these limits, and runs in CI and before every deploy. Re-encode anything that would exceed 50 MiB rather than committing it. Replacing a video adds its full size to the repository history again, so prefer final exports.

#### Moving media to an external host later

The site can load every `media/…` file from another host without code changes:

1. Upload the contents of `public/media/` to the host with the same folder structure. Files must be publicly readable, served with `Content-Type: video/mp4` / `image/jpeg`, and support HTTP range requests (any CDN or object store does).
2. Check the upload: `npm run media:check -- https://<host URL>` (size, type and range support for every file).
3. Set the repository variable `MEDIA_BASE_URL` (Settings → Secrets and variables → Actions → Variables) to that URL. Locally, use `VITE_MEDIA_BASE_URL` (see `.env.example`). Builds then point at the host and leave `media/` out of `dist/`.

`npm run media:upload -- <bucket>` uploads to a Cloudflare R2 bucket with Wrangler, if that host is ever used.

### 3. Set the project status

- `client` — commissioned work with publication rights confirmed (labelled **Client project**)
- `concept` — self-initiated, not commissioned (labelled **Concept**)
- `original` — original production under the creator’s own brand (labelled **Original production**; use `brand`, not `client`)
- `placeholder` — details not provided yet (labelled **Placeholder**)

LaLiga and Premier League packages are confirmed concept work and stay `concept`. Only fill `client`, `role` and `tools` with verified information. Do not display project years, except when part of an event’s title.

### 4. Add a new project

Append an object to `projects` in `src/data/projects.ts` with the right `category` (`broadcast`, `social` or `film`). It appears in that section automatically. In Broadcast Design, projects with `featured: true` get the full package layout (spec sheet, plus deliverables and component frames when present). No component changes are needed.

### Contact details

`src/data/site.ts` holds the email and social links. They are `null` placeholders for now. The repository is public, so add only details you're happy to publish.

---

## Design notes

- Palette: carbon `#0C0C0C`, off-white `#F2F2ED`, graphite `#282828`, volt `#C5FF00`.
- Type: Barlow Condensed (display) + Inter Tight (text), self-hosted via Fontsource.
- Motion: masked line reveals, a volt wipe reveal on media, hover previews in project grids. All non-essential motion is gated behind `prefers-reduced-motion: no-preference`.
- Placeholders draw broadcast action/title-safe guides so compositions can be judged at true delivery ratio.
