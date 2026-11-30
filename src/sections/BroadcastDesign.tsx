import { useRef } from 'react'
import { MediaFrame } from '../components/media/MediaFrame'
import { ProjectGrid } from '../components/project/ProjectGrid'
import { SectionHeader } from '../components/ui/SectionHeader'
import { StatusTag } from '../components/ui/StatusTag'
import { WipeReveal } from '../components/ui/WipeReveal'
import { categoryById } from '../data/categories'
import { projectsIn } from '../data/projects'
import type { Project } from '../data/types'
import { useReveal } from '../lib/useReveal'
import s from './BroadcastDesign.module.css'

const TBC = 'To be confirmed'
const pad = (n: number) => String(n).padStart(2, '0')

/**
 * Broadcast Design: every `featured` project gets the full package layout
 * (cover, deliverables, spec sheet, component frames); the rest follow as cards.
 */
export function BroadcastDesign() {
  const root = useRef<HTMLElement>(null)
  useReveal(root)

  const all = projectsIn('broadcast')
  const featured = all.filter((p) => p.featured)
  const rest = all.filter((p) => !p.featured)
  const category = categoryById.broadcast

  return (
    <section ref={root} id="broadcast" className={s.section} aria-labelledby="broadcast-title">
      <div className="container">
        <SectionHeader
          id="broadcast-title"
          index="01"
          kicker={category.name}
          title={['Broadcast', 'Package']}
          aside={<p>{category.description}</p>}
        />

        <div className={s.packages}>
          {featured.map((p, i) => (
            <FeaturedPackage key={p.slug} project={p} number={i + 1} />
          ))}
        </div>

        {rest.length > 0 && (
          <div className={s.more}>
            <ProjectGrid projects={rest} startIndex={featured.length} />
          </div>
        )}
      </div>
    </section>
  )
}

function FeaturedPackage({ project: p, number }: { project: Project; number: number }) {
  const titleId = `${p.slug}-title`
  const specs = [
    // Concept work has no client by definition; say so rather than "to be confirmed".
    { k: 'Client', v: p.client ?? (p.status === 'concept' ? 'Self-initiated concept' : TBC) },
    { k: 'Year', v: p.year ?? TBC },
    { k: 'Role', v: p.role?.join(', ') ?? TBC },
    { k: 'Tools', v: p.tools?.join(', ') ?? TBC },
  ]

  return (
    <article aria-labelledby={titleId}>
      <div className={s.projectBar} data-reveal>
        <span className={`tabular ${s.num}`}>{pad(number)}</span>
        <h3 id={titleId} className={`display ${s.projectTitle}`}>
          {p.title}
        </h3>
        <StatusTag status={p.status} />
        {/* Commissioned work names its client up front, setting it apart from the concepts. */}
        {p.status === 'client' && p.client && <span className={s.client}>for {p.client}</span>}
      </div>

      <WipeReveal>
        <MediaFrame media={p.cover} sizes="100vw" />
      </WipeReveal>

      <div className={s.sheet} data-deliverables={!!p.deliverables}>
        <div data-reveal>
          <p className={s.summary}>{p.summary}</p>
          {p.description?.map((para) => (
            <p key={para} className={s.description}>
              {para}
            </p>
          ))}
        </div>

        {p.deliverables && (
          <div data-reveal>
            <h4 className="eyebrow">Deliverables</h4>
            <ol className={s.deliverables}>
              {p.deliverables.map((d, i) => (
                <li key={d}>
                  <span className={`tabular ${s.dNum}`}>{pad(i + 1)}</span>
                  {d}
                </li>
              ))}
            </ol>
          </div>
        )}

        <dl className={s.specs} data-reveal>
          {specs.map(({ k, v }) => (
            <div key={k} className={s.spec}>
              <dt className="eyebrow">{k}</dt>
              <dd data-tbc={v === TBC}>{v}</dd>
            </div>
          ))}
        </dl>
      </div>

      {p.frames && p.frames.length > 0 && (
        <ul className={s.components} data-count={p.frames.length} aria-label={`${p.title} system components`}>
          {p.frames.map((f, i) => (
            <li key={f.label ?? i}>
              <WipeReveal delay={i * 0.08}>
                <MediaFrame media={f} sizes="(min-width: 1200px) 20vw, (min-width: 700px) 33vw, 50vw" />
              </WipeReveal>
              <p className={s.caption}>
                <span className={`tabular ${s.capNum}`}>{String.fromCharCode(65 + i)}</span>
                {f.label}
              </p>
            </li>
          ))}
        </ul>
      )}
    </article>
  )
}
