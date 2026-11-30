// Render scripts/og/og.html to public/og-image.png (1200×630) with a locally installed
// Chromium browser (Edge or Chrome) in headless mode. Free, no extra dependencies.
//
//   npm run og:image            (or set BROWSER=<path to chrome/msedge>)
import { execFileSync } from 'node:child_process'
import { existsSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const root = join(import.meta.dirname, '..')
const source = join(root, 'scripts', 'og', 'og.html')
const out = join(root, 'public', 'og-image.png')

// Headless Chrome blocks file:// fonts, so inline every relative url()/src as a data URI.
const MIME = { '.woff2': 'font/woff2', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png' }
const inline = (rel) => {
  const file = resolve(dirname(source), rel)
  const type = MIME[file.slice(file.lastIndexOf('.')).toLowerCase()]
  return `data:${type};base64,${readFileSync(file).toString('base64')}`
}
const page = readFileSync(source, 'utf8')
  .replace(/url\('(\.\.\/[^']+)'\)/g, (_, rel) => `url('${inline(rel)}')`)
  .replace(/src="(\.\.\/[^"]+)"/g, (_, rel) => `src="${inline(rel)}"`)
const tmp = mkdtempSync(join(tmpdir(), 'og-'))
const html = join(tmp, 'og.html')
writeFileSync(html, page)

const candidates = [
  process.env.BROWSER,
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].filter(Boolean)
const browser = candidates.find((p) => existsSync(p))
if (!browser) {
  console.error('No Chrome/Edge found. Set BROWSER=<path> and retry.')
  process.exit(1)
}

execFileSync(
  browser,
  [
    '--headless=new',
    '--disable-gpu',
    '--hide-scrollbars',
    '--force-device-scale-factor=1',
    '--allow-file-access-from-files',
    '--virtual-time-budget=3000', // let fonts and images load before the capture
    '--window-size=1200,630',
    `--screenshot=${out}`,
    pathToFileURL(html).href,
  ],
  { stdio: 'ignore' },
)
rmSync(tmp, { recursive: true, force: true })
console.log(`${out} (${(statSync(out).size / 1024).toFixed(0)} KB)`)
