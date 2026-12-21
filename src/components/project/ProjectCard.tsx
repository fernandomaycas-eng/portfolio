import { useState } from 'react'
import type { Project } from '../../data/types'
import { MediaFrame } from '../media/MediaFrame'
import { VideoPlayer } from '../media/VideoPlayer'
import { StatusTag } from '../ui/StatusTag'
import s from './ProjectCard.module.css'

interface ProjectCardProps {
  project: Project
  index: number
  /** When case-study pages exist, pass their URL to make the card a link. */
  href?: string
}

export function ProjectCard({ project, index, href }: ProjectCardProps) {
  const [active, setActive] = useState(false)
  const [watching, setWatching] = useState(false)
  const number = String(index + 1).padStart(2, '0')
  const { video } = project

  const frame = (
    <MediaFrame media={project.cover} play="hover" active={active} index={number} sizes="(min-width: 900px) 50vw, 100vw" />
  )

  const meta = (
    <div className={s.meta}>
      <span className={`${s.number} tabular`} aria-hidden="true">
        {number}
      </span>
      <div className={s.text}>
        <h3 className={`display ${s.title}`}>{project.title}</h3>
        {(project.brand || project.client) && <p className={s.client}>{project.brand ?? project.client}</p>}
        {project.tags.length > 0 && <p className={s.sub}>{project.tags.join(' · ')}</p>}
      </div>
      {project.status && <StatusTag status={project.status} />}
    </div>
  )

  const credits = (project.role?.length || project.tools?.length) ? (
    <div className={s.creditsWrap}>
      <dl className={s.credits}>
        {!!project.role?.length && (
          <div>
            <dt className="eyebrow">Role</dt>
            <dd>{project.role.join(', ')}</dd>
          </div>
        )}
        {!!project.tools?.length && (
          <div>
            <dt className="eyebrow">Tools</dt>
            <dd>{project.tools.join(', ')}</dd>
          </div>
        )}
      </dl>
    </div>
  ) : null

  const handlers = {
    onPointerEnter: () => setActive(true),
    onPointerLeave: () => setActive(false),
    onFocus: () => setActive(true),
    onBlur: () => setActive(false),
  }

  // Pieces with a full-length video: the whole frame is the "Watch" button (silent teaser inside).
  if (video) {
    return (
      <article className={s.card} data-card {...handlers}>
        <button
          type="button"
          className={`${s.media} ${s.watch}`}
          onClick={() => setWatching(true)}
          aria-label={`Watch ${project.title} with sound, ${video.duration}`}
        >
          {frame}
          <span className={s.chip} aria-hidden="true">
            <span className={s.play} />
            Watch
            <span className={`tabular ${s.time}`}>{video.duration}</span>
          </span>
        </button>
        {meta}
        {project.summary && <p className={s.summary}>{project.summary}</p>}
        {credits}
        <VideoPlayer
          open={watching}
          onClose={() => setWatching(false)}
          title={project.title}
          video={video}
          poster={project.cover.poster}
        />
      </article>
    )
  }

  const body = (
    <>
      <div className={s.media}>{frame}</div>
      {meta}
      {credits}
    </>
  )

  return (
    <article className={s.card} data-card {...handlers}>
      {href ? (
        <a href={href} className={s.link}>
          {body}
        </a>
      ) : (
        body
      )}
    </article>
  )
}
