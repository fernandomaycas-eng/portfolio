import { rmSync } from 'node:fs'
import { resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv, type Plugin } from 'vite'

/**
 * When media is served from an external host (`VITE_MEDIA_BASE_URL`), leave the
 * local copy of `public/media/` out of the build so the deployed site stays small.
 */
function dropLocalMedia(enabled: boolean): Plugin {
  let outDir = 'dist'
  return {
    name: 'drop-local-media',
    apply: 'build',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir)
    },
    closeBundle() {
      if (enabled) rmSync(resolve(outDir, 'media'), { recursive: true, force: true })
    },
  }
}

// GitHub Pages serves this repository from /portfolio/.
// Every asset path in the app goes through `asset()` (src/lib/media.ts),
// which prefixes this base (or the external media host), so changing it here is enough.
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  return {
    base: '/portfolio/',
    plugins: [react(), dropLocalMedia(!!env.VITE_MEDIA_BASE_URL?.trim())],
  }
})
