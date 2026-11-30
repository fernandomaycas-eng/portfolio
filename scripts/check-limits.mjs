// Check media and the built site against GitHub's free-plan limits (no Git LFS):
//   - git push rejects files over 100 MiB and warns over 50 MiB  -> fail over 50 MiB
//   - GitHub Pages published sites may be at most 1 GB           -> fail over 1 GB
//   - repositories should stay under 1 GB                         -> warn over 750 MiB of media
//
//   npm run media:limits            (checks public/media/, and dist/ if it exists)
import { existsSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { mb, mediaFiles } from './media-files.mjs'

const MiB = 1024 * 1024
const FILE_WARN = 50 * MiB
const SITE_MAX = 1e9
const REPO_MEDIA_WARN = 750 * MiB

let failed = false
const files = mediaFiles()
const total = files.reduce((n, f) => n + f.size, 0)
const largest = files.reduce((a, b) => (b.size > a.size ? b : a))

for (const f of files.filter((f) => f.size > FILE_WARN)) {
  console.error(`FAIL  ${f.key} is ${mb(f.size)}: over GitHub's 50 MiB file warning (100 MiB hard limit).`)
  failed = true
}
console.log(`media: ${files.length} files, ${mb(total)} total; largest ${largest.key} ${mb(largest.size)} (limit 50 MiB)`)
if (total > REPO_MEDIA_WARN) console.warn(`WARN  media totals ${mb(total)}; GitHub recommends repositories under 1 GB.`)

const dist = join(import.meta.dirname, '..', 'dist')
if (existsSync(dist)) {
  const size = (dir) =>
    readdirSync(dir).reduce((n, name) => {
      const p = join(dir, name)
      const st = statSync(p)
      return n + (st.isDirectory() ? size(p) : st.size)
    }, 0)
  const site = size(dist)
  console.log(`site: dist/ is ${mb(site)} (GitHub Pages limit 1 GB)`)
  if (site > SITE_MAX) {
    console.error('FAIL  dist/ is over the 1 GB GitHub Pages site limit.')
    failed = true
  }
}

console.log(failed ? '\nLimits check failed.' : '\nWithin GitHub limits.')
process.exit(failed ? 1 : 0)
