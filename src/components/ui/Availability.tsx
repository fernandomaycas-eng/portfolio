import { site } from '../../data/site'
import s from './Availability.module.css'

/** Volt status dot + availability line, styled like the site's eyebrow labels. */
export function Availability() {
  const { status, lines } = site.availability
  return (
    <div className={s.root}>
      <p className={s.status}>
        <span className={s.dot} aria-hidden="true" />
        {status}
      </p>
      {lines.map((l) => (
        <p key={l} className={s.line}>
          {l}
        </p>
      ))}
    </div>
  )
}
