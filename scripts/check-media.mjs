// Check that every file in public/media/ is live at the media host, byte-for-byte in size,
// with the right Content-Type and HTTP range support (needed for video seeking).
//
//   npm run media:check -- https://media.example.com
//
// Exits non-zero if anything is missing or wrong.
import { mb, mediaFiles } from './media-files.mjs'

const base = (process.argv[2] ?? process.env.VITE_MEDIA_BASE_URL ?? '').trim().replace(/\/+$/, '')
if (!/^https?:\/\//.test(base)) {
  console.error('Usage: npm run media:check -- <media base URL>')
  process.exit(1)
}

let failures = 0
const files = mediaFiles()
for (const f of files) {
  const url = `${base}/${f.key}`
  const problems = []
  try {
    // A 2-byte range request proves the object exists, its size, and that seeking works.
    const res = await fetch(url, { headers: { Range: 'bytes=0-1' } })
    await res.arrayBuffer()
    if (res.status !== 206) problems.push(`status ${res.status} (expected 206 Partial Content)`)
    const size = Number(res.headers.get('content-range')?.split('/')[1])
    if (res.status === 206 && size !== f.size) problems.push(`size ${size} ≠ local ${f.size}`)
    const type = res.headers.get('content-type')?.split(';')[0]
    if (res.ok && type !== f.type) problems.push(`type ${type} ≠ ${f.type}`)
  } catch (e) {
    problems.push(e.cause?.code ?? e.message)
  }
  failures += problems.length ? 1 : 0
  console.log(`${problems.length ? 'FAIL' : ' ok '}  ${f.key.padEnd(44)} ${mb(f.size).padStart(9)}  ${problems.join('; ')}`)
}
console.log(`\n${files.length - failures}/${files.length} files OK at ${base}`)
process.exit(failures ? 1 : 0)
