import type { CategoryId, MediaAsset, Project } from './types'

/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  PROJECT DATA
 *  Every project now has its real media. Client names are shown only where
 *  Fernando confirmed they may be credited. Roles and tools are confirmed; project years are intentionally omitted.
 *  - Fill `client`, `role` and `tools` only with verified information.
 *  - Set each frame's `aspect` to the real asset's ratio when media arrives.
 *  See README → "Adding or replacing work".
 * ─────────────────────────────────────────────────────────────────────────────
 */

/**
 * Looping 16:9 broadcast clip (muted) in `public/media/<file>.mp4` with a matching `.jpg` poster.
 * Converted from the original GIFs at native resolution and frame timing.
 */
const clip = (file: string, label: string, alt: string): MediaAsset => ({
  kind: 'video',
  src: `media/${file}.mp4`,
  poster: `media/${file}.jpg`,
  aspect: '16:9',
  alt,
  label,
})

/**
 * Silent 8 s card teaser (`<file>-teaser.mp4`, 720p) cut from a longer piece, with a
 * full-resolution `.jpg` poster. The complete video with sound goes in the project's `video`.
 */
const teaser = (file: string, alt: string): MediaAsset => ({
  kind: 'video',
  src: `media/${file}-teaser.mp4`,
  poster: `media/${file}.jpg`,
  aspect: '16:9',
  alt,
})

export const projects: Project[] = [
  /* ── Broadcast Design ───────────────────────────────────────────────────── */
  {
    slug: 'laliga-broadcast-package',
    role: ["Creative Direction","Design & Motion"],
    tools: ['Adobe After Effects', 'Adobe Creative Cloud', 'Claude (AI-assisted workflow)'],
    title: 'LaLiga Broadcast Package',
    category: 'broadcast',
    // Confirmed concept work — not commissioned by LaLiga.
    status: 'concept',
    featured: true,
    tags: ['Broadcast package', 'Graphics system'],
    summary: 'A self-initiated broadcast motion design concept inspired by LaLiga’s visual identity.',
    description: [
      'The project explores a cohesive graphics system across matchday introductions, player presentations, live scores, lineups, match events and statistics, combining bold typography, dynamic animations and a distinctive red, black and white aesthetic.',
      'Unofficial concept created for portfolio purposes. Not affiliated with or endorsed by LaLiga.',
    ],
    cover: clip('laliga/matchday-intro', 'Matchday intro', 'LaLiga matchday intro: Atlético de Madrid vs Real Madrid'),
    frames: [
      clip('laliga/starting-line-up', 'Starting line-up', 'LaLiga starting line-up graphic for FC Barcelona'),
      clip('laliga/player-of-the-match', 'Player of the match', 'LaLiga player of the match graphic: Raphinha, FC Barcelona'),
      clip('laliga/goal-centre', 'Goal centre', 'LaLiga goal centre with animated scorer cards'),
      clip('laliga/league-standings', 'League standings', 'LaLiga league standings table'),
      clip('laliga/mvp-card', 'MVP card', 'LaLiga MVP of the match cards'),
    ],
    deliverables: ['Matchday intro', 'Starting line-up', 'Player of the match', 'Goal centre', 'League standings', 'MVP card'],
  },
  {
    slug: 'premier-league-broadcast-package',
    role: ["Creative Direction","Design & Motion"],
    tools: ['Adobe After Effects', 'Adobe Creative Cloud', 'Claude (AI-assisted workflow)'],
    title: 'Premier League Broadcast Package',
    category: 'broadcast',
    // Confirmed concept work — not commissioned by the Premier League.
    status: 'concept',
    featured: true,
    tags: ['Broadcast package', 'Graphics system'],
    summary: 'A self-initiated broadcast motion design concept inspired by the Premier League’s visual identity.',
    description: [
      'The project explores a cohesive graphics system across match introductions, player presentations, live scoreboards, match statistics and goal graphics, combining bold typography, dynamic transitions and a distinctive purple and magenta aesthetic.',
      'Unofficial concept created for portfolio purposes. Not affiliated with or endorsed by the Premier League.',
    ],
    // Master opening sequence (from PL_PREVIEW_MASTER_.mp4): 1080p, with soundtrack.
    cover: {
      ...clip(
        'premier-league/opening-sequence',
        'Opening sequence',
        'Premier League match preview opening sequence: Chelsea vs Tottenham Hotspur at Stamford Bridge',
      ),
      audio: true,
    },
    frames: [
      clip('premier-league/season-opening', 'Season opening', 'Premier League season opening title'),
      clip('premier-league/match-intro', 'Match intro', 'Premier League match intro: Arsenal vs Liverpool'),
      clip('premier-league/player-card', 'Player card', 'Premier League player card: Bukayo Saka, Arsenal'),
      clip('premier-league/match-statistics', 'Match statistics', 'Premier League match statistics: Arsenal 2–2 Liverpool'),
      clip('premier-league/goal', 'Goal', 'Premier League goal graphic: Alexander Isak, Liverpool'),
      clip('premier-league/full-time', 'Full time', 'Premier League full-time score: Arsenal 2–2 Liverpool'),
    ],
    deliverables: [
      'Opening sequence',
      'Season opening',
      'Match intro',
      'Player cards',
      'Match statistics',
      'Goal graphics',
      'Full time',
    ],
  },
  {
    slug: 'copa-unidavi-2026-opening-sequence',
    role: ["2D Sports Motion Designer"],
    tools: ['Adobe After Effects', 'Adobe Creative Cloud', 'Claude (AI-assisted workflow)'],
    title: 'Copa UNIDAVI 2026 — Opening Sequence',
    category: 'broadcast',
    status: 'client',
    // Real client work, credited with the client's approval (confirmed by Fernando).
    client: 'UNIDAVI',
    // Shown with the package layout so the client piece carries the same weight as the concepts.
    featured: true,
    tags: ['Opening sequence'],
    // Describes only what the sequence shows on screen.
    summary: 'Opening sequence for the Copa UNIDAVI 2026 multi-sport competition in Brazil.',
    description: [
      'Each discipline gets its own typographic beat: futsal, volleyball, athletics, tennis, table tennis, snooker and beach tennis, followed by the cities of Rio do Sul, Ituporanga, Presidente Getúlio and Taió.',
    ],
    // Original master, remuxed for the web without re-encoding: 1080p, with soundtrack.
    cover: {
      kind: 'video',
      src: 'media/brazil/copa-unidavi-opening.mp4',
      poster: 'media/brazil/copa-unidavi-opening.jpg',
      aspect: '16:9',
      alt: 'Copa UNIDAVI 2026 opening sequence: animated sport titles in blue and gold, ending on the Copa UNIDAVI 2026 logo',
      // Distinct from the PL cover label so the two sound buttons have different accessible names.
      label: 'Copa UNIDAVI opening sequence',
      audio: true,
    },
  },

  /* ── Sports Social Content ──────────────────────────────────────────────── */
  // Original productions under Fernando’s own brand, MIS — Motion in Sports. Spanish-language, 16:9.
  {
    slug: 'social-brighton',
    role: ["Full Creative Production"],
    tools: ['Adobe After Effects', 'Adobe Creative Cloud', 'Claude (AI-assisted workflow)'],
    title: 'Brighton',
    category: 'social',
    status: 'original',
    brand: 'MIS — Motion in Sports',
    tags: ['Social video', 'Motion graphics'],
    summary:
      'How Brighton turned Moisés Caicedo from a £4M signing into a £100M British-record sale, and the data-led model behind it.',
    cover: teaser('social/brighton', 'Brighton story: £4M to £100M title card for Moisés Caicedo'),
    video: { src: 'media/social/brighton.mp4', duration: '1:44' },
  },
  {
    slug: 'social-harry-kane',
    role: ["Full Creative Production"],
    tools: ['Adobe After Effects', 'Adobe Creative Cloud', 'Claude (AI-assisted workflow)'],
    title: 'Harry Kane',
    category: 'social',
    status: 'original',
    brand: 'MIS — Motion in Sports',
    tags: ['Social video', 'Motion graphics'],
    summary:
      'Harry Kane’s career story, from four loan spells to Tottenham’s all-time top scorer and a Bundesliga title with Bayern Munich.',
    cover: teaser('social/harry-kane', 'Harry Kane story: all-time top scorer, 280 goals'),
    video: { src: 'media/social/harry-kane.mp4', duration: '2:07' },
  },
  {
    slug: 'social-riquelme',
    role: ["Full Creative Production"],
    tools: ['Adobe After Effects', 'Adobe Creative Cloud', 'Claude (AI-assisted workflow)'],
    title: 'Riquelme',
    category: 'social',
    status: 'original',
    brand: 'MIS — Motion in Sports',
    tags: ['Social video', 'Motion graphics'],
    summary: 'Riquelme and Villarreal’s 2005/06 Champions League run, all the way to the semi-final against Arsenal.',
    cover: teaser('social/riquelme', 'Riquelme story: Villarreal 2005/06 title card'),
    video: { src: 'media/social/riquelme.mp4', duration: '1:54' },
  },

  /* ── Filmmaking & Editing ───────────────────────────────────────────────── */
  {
    slug: 'carrera-popular-aesan-25-aftermovie',
    role: ["Filmmaking & Editing — Full Production"],
    tools: ['Adobe After Effects', 'Adobe Creative Cloud', 'Claude (AI-assisted workflow)'],
    title: 'Carrera Popular AESAN 25 — Aftermovie',
    category: 'film',
    status: 'client',
    client: 'AESAN',
    tags: ['Aftermovie', 'Filmmaking', 'Editing'],
    summary: 'Aftermovie for the Carrera Popular AESAN 25 community race.',
    cover: teaser('film/aesan-25-aftermovie', 'Carrera Popular AESAN 25: runners passing under the start arch'),
    video: { src: 'media/film/aesan-25-aftermovie.mp4', duration: '0:45' },
  },
  {
    slug: 'padel-aftermovie',
    role: ['Filmmaker & Video Editor'],
    tools: ['Adobe Creative Suite'],
    title: 'Padel — Aftermovie',
    category: 'film',
    // No `status`: whether this was commissioned hasn't been confirmed, so no label or client is shown.
    tags: ['Aftermovie', 'Filmmaking', 'Editing'],
    summary:
      'A padel night under the floodlights: fast-cut rallies and smashes, courtside close-ups and black-and-white moments off the ball.',
    cover: teaser('film/padel-aftermovie', 'Padel match at night: a player follows through on a shot while their partner holds the net'),
    video: { src: 'media/film/padel-aftermovie.mp4', duration: '1:00' },
  },
]

export const projectsIn = (category: CategoryId) => projects.filter((p) => p.category === category)
