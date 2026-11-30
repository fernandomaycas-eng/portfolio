import { useRef } from 'react'
import { Availability } from '../components/ui/Availability'
import { site } from '../data/site'
import { asset } from '../lib/media'
import { useReveal } from '../lib/useReveal'
import s from './Contact.module.css'

export function Contact() {
  const root = useRef<HTMLElement>(null)
  useReveal(root)

  return (
    <section ref={root} id="contact" className={s.section} aria-labelledby="contact-title">
      <div className="container">
        <p className={`eyebrow ${s.kicker}`} data-reveal>
          <span className={s.num}>05</span> — Contact
        </p>

        <h2 id="contact-title" className={`display ${s.title}`}>
          <span className="line-mask">
            <span data-reveal="line">Kick</span>
          </span>
          <span className="line-mask">
            <span data-reveal="line">
              off<span className={s.dot}>.</span>
            </span>
          </span>
        </h2>

        <div className={s.grid}>
          <div className={s.intro} data-reveal>
            <p className={s.pitch}>
              Broadcast packages, matchday content, social campaigns and film. Get in touch to talk about a project.
            </p>
            <Availability />
          </div>

          <div data-reveal>
            <p className="eyebrow">Email</p>
            {site.email ? (
              <a className={s.email} href={`mailto:${site.email}`}>
                {site.email}
              </a>
            ) : (
              <p className={`${s.email} ${s.tbc}`}>Contact email — placeholder</p>
            )}
            {/* Shown only once a CV PDF is set in site.ts. */}
            {site.cv && (
              <a className={s.cv} href={asset(site.cv)} download>
                Download CV <span aria-hidden="true">↓</span>
              </a>
            )}
          </div>

          <div data-reveal>
            <p className="eyebrow">Elsewhere</p>
            <ul className={s.links}>
              {[
                ...site.links,
                // Shown only once the Motion in Sports URL is set in site.ts.
                ...(site.motionInSports ? [{ label: 'Motion in Sports', href: site.motionInSports }] : []),
              ].map((l) =>
                l.href ? (
                  <li key={l.label}>
                    <a href={l.href} target="_blank" rel="noopener noreferrer" className={s.link}>
                      {l.label} <span aria-hidden="true">↗</span>
                    </a>
                  </li>
                ) : (
                  <li key={l.label} className={s.tbcLink}>
                    {l.label} <span className={s.tbcNote}>— link TBC</span>
                  </li>
                ),
              )}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
