// Shared helpers for the media scripts: list everything under public/media/.
import { readdirSync, statSync } from 'node:fs'
import { join, relative, sep } from 'node:path'

export const MEDIA_DIR = join(import.meta.dirname, '..', 'public', 'media')

export const CONTENT_TYPES = {
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.gif': 'image/gif',
}

/** Every publishable file under public/media/, as { key: 'social/brighton.mp4', path, size, type }. */
export function mediaFiles() {
  const out = []
  const walk = (dir) => {
    for (const name of readdirSync(dir)) {
      if (name.startsWith('.')) continue
      const path = join(dir, name)
      const st = statSync(path)
      if (st.isDirectory()) walk(path)
      else {
        const ext = name.slice(name.lastIndexOf('.')).toLowerCase()
        const type = CONTENT_TYPES[ext]
        if (!type) continue // only web formats are published
        out.push({ key: relative(MEDIA_DIR, path).split(sep).join('/'), path, size: st.size, type })
      }
    }
  }
  walk(MEDIA_DIR)
  return out.sort((a, b) => a.key.localeCompare(b.key))
}

export const mb = (n) => `${(n / 1048576).toFixed(1)} MB`
