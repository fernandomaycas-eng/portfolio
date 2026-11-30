import type { AspectRatio } from '../data/types'

/**
 * External host for everything under `media/` (e.g. `https://media.example.com/portfolio`),
 * set with `VITE_MEDIA_BASE_URL` at build time. The host must mirror `public/media/`:
 * `media/social/brighton.mp4` is fetched from `<base>/social/brighton.mp4`.
 * Unset (local dev, or until the media is uploaded) = served from this site's own `public/media/`.
 */
const MEDIA_BASE = (import.meta.env.VITE_MEDIA_BASE_URL ?? '').trim().replace(/\/+$/, '')

/**
 * Resolve a `public/` path against the Vite base (`/portfolio/`), or `media/…` paths
 * against the external media host when one is configured. Absolute URLs pass through.
 */
export function asset(path?: string): string | undefined {
  if (!path) return undefined
  if (/^(https?:)?\/\//.test(path) || path.startsWith('data:')) return path
  const clean = path.replace(/^\/+/, '')
  if (MEDIA_BASE && clean.startsWith('media/')) return `${MEDIA_BASE}/${clean.slice('media/'.length)}`
  return `${import.meta.env.BASE_URL}${clean}`
}

/** CSS `aspect-ratio` value for a delivery format. */
export const ratioValue: Record<AspectRatio, string> = {
  '16:9': '16 / 9',
  '9:16': '9 / 16',
  '4:5': '4 / 5',
  '3:4': '3 / 4',
  '1:1': '1 / 1',
}

/** Nominal delivery resolution, shown on placeholder frames. */
export const ratioResolution: Record<AspectRatio, string> = {
  '16:9': '1920 × 1080',
  '9:16': '1080 × 1920',
  '4:5': '1080 × 1350',
  '3:4': '1200 × 1600',
  '1:1': '1080 × 1080',
}
