import { useEffect, useRef } from 'react'
import type { FullVideo } from '../../data/types'
import { asset } from '../../lib/media'
import s from './VideoPlayer.module.css'

interface VideoPlayerProps {
  open: boolean
  onClose: () => void
  title: string
  video: FullVideo
  poster?: string
}

/**
 * Modal player for a complete piece with sound and native controls.
 * The `<video>` only mounts while open, so the file downloads on demand and
 * playback stops (and the download is dropped) as soon as it closes.
 */
export function VideoPlayer({ open, onClose, title, video, poster }: VideoPlayerProps) {
  const dialog = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const d = dialog.current
    if (!d) return
    if (open && !d.open) {
      d.showModal()
      // Stop page scroll behind the modal.
      document.documentElement.style.overflow = 'hidden'
    } else if (!open && d.open) {
      d.close()
    }
    if (!open) document.documentElement.style.overflow = ''
    return () => {
      document.documentElement.style.overflow = ''
    }
  }, [open])

  return (
    <dialog
      ref={dialog}
      className={s.dialog}
      aria-label={`${title} — video player`}
      // Esc closes natively; keep React state in sync.
      onClose={onClose}
      // A click on the backdrop (the dialog element itself) closes it.
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      {open && (
        <div className={s.inner}>
          <div className={s.bar}>
            <p className={`display ${s.title}`}>{title}</p>
            <button type="button" className={s.close} onClick={onClose}>
              Close <span aria-hidden="true">✕</span>
            </button>
          </div>
          {/* Opened by a click, so playback with sound is allowed to start straight away. */}
          <video
            className={s.video}
            src={asset(video.src)}
            poster={asset(poster)}
            controls
            autoPlay
            playsInline
            preload="auto"
            aria-label={title}
          />
        </div>
      )}
    </dialog>
  )
}
