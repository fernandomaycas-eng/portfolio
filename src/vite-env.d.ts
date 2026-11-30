/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** External host mirroring `public/media/` (no trailing slash needed). See `src/lib/media.ts`. */
  readonly VITE_MEDIA_BASE_URL?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
