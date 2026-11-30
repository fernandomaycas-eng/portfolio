import { useEffect, useRef, useState } from 'react'
import type { MediaAsset } from '../../data/types'
import { prefersReducedMotion } from '../../lib/gsap'
import { asset, ratioValue } from '../../lib/media'
import { Placeholder } from './Placeholder'
import s from './MediaFrame.module.css'

interface MediaFrameProps {
  media: MediaAsset
  /**
   * `inview`  – muted preview plays while the frame is on screen (default).
   * `hover`   – plays only while `active` is true (e.g. card hover/focus).
   * `none`    – never autoplays; shows the poster.
   */
  play?: 'inview' | 'hover' | 'none'
  active?: boolean
  index?: string
  className?: string
  /** Responsive `sizes` hint for images. */
  sizes?: string
}

/**
 * Renders any portfolio asset at its native aspect ratio.
 * Videos are muted, inline, `preload="none"` and only start when needed,
 * so nothing downloads until the frame is actually viewed.
 * Assets flagged `audio` get a "Sound on" toggle; sound only ever starts on a click.
 */
export function MediaFrame({
  media,
  play = 'inview',
  active = false,
  index,
  className,
  sizes = '100vw',
}: MediaFrameProps) {
  const ref = useRef<HTMLVideoElement>(null)
  const [inView, setInView] = useState(false)
  const [sound, setSound] = useState(false)
  const src = asset(media.src)
  const poster = asset(media.poster)
  const hasSound = media.kind === 'video' && !!src && !!media.audio

  useEffect(() => {
    const el = ref.current
    if (!el || (play !== 'inview' && !hasSound)) return
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      rootMargin: '120px 0px',
      threshold: 0.2,
    })
    io.observe(el)
    return () => io.disconnect()
  }, [play, src, hasSound])

  // With sound on, the visitor asked for playback, so it runs even with reduced motion
  // (but still pauses when scrolled away).
  const shouldPlay = sound
    ? inView
    : !prefersReducedMotion() && (play === 'inview' ? inView : play === 'hover' && active)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    el.muted = !sound
    if (shouldPlay) el.play().catch(() => {})
    else el.pause()
  }, [shouldPlay, sound])

  const toggleSound = () => {
    const el = ref.current
    if (!el) return
    if (!sound) el.currentTime = 0 // restart from the top when turning sound on
    setSound(!sound)
  }

  return (
    <div className={[s.frame, className].filter(Boolean).join(' ')} style={{ aspectRatio: ratioValue[media.aspect] }}>
      {!src ? (
        <Placeholder aspect={media.aspect} label={media.label} index={index} />
      ) : media.kind === 'video' ? (
        <>
          <video
            ref={ref}
            className={s.media}
            src={src}
            poster={poster}
            muted
            loop={!sound}
            playsInline
            preload="none"
            controls={false}
            disablePictureInPicture
            disableRemotePlayback
            aria-label={media.alt}
            // After one full play with sound, fall back to the silent loop.
            onEnded={() => setSound(false)}
          />
          {hasSound && (
            <button
              type="button"
              className={s.sound}
              aria-pressed={sound}
              aria-label={sound ? `Mute ${media.label ?? 'video'}` : `Play ${media.label ?? 'video'} with sound`}
              onClick={toggleSound}
            >
              <span className={s.bars} data-on={sound} aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
              {sound ? 'Sound off' : 'Sound on'}
            </button>
          )}
        </>
      ) : (
        <img className={s.media} src={src} alt={media.alt} loading="lazy" decoding="async" sizes={sizes} />
      )}
    </div>
  )
}
