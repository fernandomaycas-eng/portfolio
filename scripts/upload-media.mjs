// Upload public/media/ to a Cloudflare R2 bucket with Wrangler, mirroring the folder structure.
//
//   npx wrangler login                                   (once, opens Cloudflare in the browser)
//   npm run media:upload -- <bucket> [--dry-run] [--only <prefix>]
//
// Each object gets its real Content-Type and a one-week Cache-Control. Filenames are not
// content-hashed, so a replaced file can stay cached for up to a week; rename it to bust caches.
import { execFileSync } from 'node:child_process'
import { mb, mediaFiles } from './media-files.mjs'

const args = process.argv.slice(2)
const bucket = args.find((a) => !a.startsWith('--') && args[args.indexOf(a) - 1] !== '--only')
const dryRun = args.includes('--dry-run')
const only = args.includes('--only') ? args[args.indexOf('--only') + 1] : ''
const CACHE = 'public, max-age=604800'

if (!bucket) {
  console.error('Usage: npm run media:upload -- <bucket> [--dry-run] [--only <prefix>]')
  process.exit(1)
}

const files = mediaFiles().filter((f) => f.key.startsWith(only))
const total = files.reduce((n, f) => n + f.size, 0)
console.log(`${dryRun ? '[dry run] ' : ''}${files.length} files, ${mb(total)} -> r2://${bucket}/\n`)

const npx = process.platform === 'win32' ? 'npx.cmd' : 'npx'
for (const [i, f] of files.entries()) {
  const label = `[${String(i + 1).padStart(2)}/${files.length}] ${f.key.padEnd(44)} ${mb(f.size).padStart(9)}  ${f.type}`
  if (dryRun) {
    console.log(label)
    continue
  }
  process.stdout.write(`${label} ... `)
  execFileSync(
    npx,
    [
      'wrangler', 'r2', 'object', 'put', `${bucket}/${f.key}`,
      '--file', f.path, '--content-type', f.type, '--cache-control', CACHE, '--remote',
    ],
    { stdio: ['ignore', 'ignore', 'inherit'], shell: process.platform === 'win32' },
  )
  console.log('done')
}
console.log(dryRun ? '\nNothing uploaded (dry run).' : '\nUpload complete. Check it with: npm run media:check -- <public URL>')
