# Portfolio — Fernando Maycas

## Objective
Premium personal portfolio for sports broadcast design, sports social content and filmmaking & editing. Prioritize complete visual systems for leagues, competitions and clubs: openers, scoreboards, player cards, lineups, lower thirds and matchday graphics. Premier League and LaLiga are quality references, not assets to copy. The site should stay focused, credible and aligned with real work only.

## Creative direction (approved — preserve, do not redesign)
Editorial, cinematic, high-contrast, bold condensed typography (Barlow Condensed display, Inter Tight text). Carbon #0C0C0C, off-white #F2F2ED, graphite #282828, volt #C5FF00 accent. Hero: SPORTS. MOTION. BROADCAST. with volt full stops and a volt discipline ticker. Masked line reveals, volt wipe reveals on media, broadcast safe-area guides on placeholders. Avoid generic SaaS layouts, excessive glow and gamer aesthetics. English-first copy. Subtle, purposeful motion; respect reduced-motion preferences.

## Structure
Home, in order: navigation, hero, 01 Broadcast Design, 02 Sports Social Content, 03 Filmmaking & Editing, 04 About, 05 Contact, footer. Navigation: Broadcast, Social, Film, About, Contact. No showreel section and no selected-work filter; the hero leads straight into Broadcast Design.

Work categories (three only): Broadcast Design, Sports Social Content, Filmmaking & Editing. 3D & CGI has been removed. Keep broadcast as the primary specialization.

- **Broadcast Design** — three projects, all with the full package layout: LaLiga Broadcast Package and Premier League Broadcast Package (concepts; PL cover is the master opening sequence with a sound toggle), then Copa UNIDAVI 2026 — Opening Sequence (client project, client UNIDAVI confirmed; the Brazil project). Broadcast deliverables: competition opener, scoreboard, player cards, lineups, lower thirds. Replay transitions are not included. The LaLiga and Premier League packages are complete: preserve their media and layout; both have concise parallel descriptions and explicit unofficial-concept disclaimers.
- **Sports Social Content** — three 16:9 story-led social videos produced under Fernando’s own brand, MIS — Motion in Sports (original productions, not client commissions): Brighton, Harry Kane, Riquelme. Silent teaser on the card, full video with sound in the player. No "Built for Vertical" section and no vertical reels. Do not force 9:16 layouts.
- **Filmmaking & Editing** — Carrera Popular AESAN 25 — Aftermovie (client AESAN confirmed), watchable in full with sound.

Project labels: `client` (commissioned, rights confirmed), `concept` (not commissioned), `original` (creator-owned production; use `brand`, not `client`), `placeholder` (details pending). LaLiga and Premier League packages are concept work (confirmed: not commissioned) and must stay labelled Concept. Fill client, role and tools only with verified information. Do not display project years; keep the year when part of an event's title. Confirmed credits: LaLiga and Premier League — Creative Direction, Design & Motion; UNIDAVI — 2D Sports Motion Designer; the three MIS videos — Full Creative Production; AESAN — Filmmaking & Editing — Full Production. Tools for all seven: Adobe After Effects, Adobe Creative Cloud, Claude (AI-assisted workflow). Never invent client claims or represent stock imagery as original work.

Allow mixed aspect ratios in project data and case studies. Reusable case studies: title, role, video, stills, breakdown, deliverables and tools. Other candidate projects (not on the homepage yet): Matchday System, Playtomic, WIMU; verify details and publication rights first.

## Technical approach
React + Vite + TypeScript, CSS Modules, GSAP + ScrollTrigger. Responsive, accessible, keyboard-friendly. All content lives in `src/data/` (projects, categories, site copy); sections render from it. Optimize videos with posters and lazy loading; no autoplay audio (sound only after a click). Never use ScrollTrigger `once: true` (it crashes when the page loads scrolled down); use `PLAY_ONCE` from `src/lib/gsap.ts`. Source masters live outside the repo and are never modified. Commit only web-optimised media (never masters), and no credentials or private information. Repository is public. GitHub Pages-compatible base path /portfolio/; do not deploy without approval.

## Current milestone
Live at https://fernandomaycas-eng.github.io/portfolio/ (keep this URL). PR #1 (homepage) is merged. Work happens on feature branches with a pull request into `main`; never merge without approval. Merging to `main` deploys automatically via the "Deploy to GitHub Pages" workflow (manual run also available). Media (~215 MB in `public/media/`) is committed and served from GitHub Pages on the free plan: no Git LFS, no paid services, every file under 50 MiB (`npm run media:limits`). The external-host path (`VITE_MEDIA_BASE_URL` / repo variable `MEDIA_BASE_URL`, `media:check`, `media:upload` for R2) stays available for a future move. Pending from Fernando: CV PDF and Motion in Sports URL (`site.cv`, `site.motionInSports`, hidden while null). Keep README setup and media docs current.
