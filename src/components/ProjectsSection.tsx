import {
  createContext,
  useContext,
  useLayoutEffect,
  useEffect,
  useRef,
  useState,
} from 'react'
import {
  ArrowUpRight,
  ArrowRight,
  ChevronDown,
  Volume2,
  VolumeX,
  X,
  CodeXml,
} from 'lucide-react'
import { featured, projects, type Project } from '../lib/content'

type ProjectProps = { project: Project; show: (project: Project) => void }
const second = projects.find((p) => p.id === 'zero-continent' && p !== featured)
const cards = projects.filter((p) => p !== featured && p !== second)
const Playback = createContext<{
  active: boolean
  audible: string
  setAudible: (id: string) => void
} | null>(null)

function ProjectMedia({ project: p }: { project: Project }) {
  const { active, audible, setAudible } = useContext(Playback)!
  const [failed, setFailed] = useState(false)
  const [visible, setVisible] = useState(false)
  const video = useRef<HTMLVideoElement>(null)
  const playing = visible && active
  const muted = audible !== p.id || !playing
  const label = (muted ? 'Unmute ' : 'Mute ') + p.title
  const poster = p.video ? p.video.replace(/\.mp4$/, '-poster.webp') : p.image

  useEffect(() => {
    const player = video.current
    if (!player) return
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting && !document.hidden)
    })
    const refresh = () => {
      observer.unobserve(player)
      observer.observe(player)
    }
    observer.observe(player)
    document.addEventListener('visibilitychange', refresh)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', refresh)
    }
  }, [])

  useEffect(() => {
    const player = video.current
    if (!player) return
    if (!playing) {
      player.pause()
      if (audible === p.id) setAudible('')
    } else {
      void player.play().catch(() => {
        // The sound button also starts playback if autoplay was blocked.
      })
    }
  }, [playing, audible, p.id, setAudible])

  if (!p.video || failed)
    return (
      <div className="screen">
        {poster ? <img src={poster} alt={p.title} /> : <CodeXml />}
        {failed && <span className="glass">Film unavailable</span>}
      </div>
    )

  return (
    <div className="promo">
      <video
        ref={video}
        loop
        muted={muted}
        playsInline
        autoPlay={playing}
        preload="none"
        disablePictureInPicture
        src={p.video}
        poster={poster}
        aria-label={p.title + ' promotional film with on-screen text'}
        onError={() => setFailed(true)}
      />
      <button
        className="sound"
        aria-label={label}
        title={label}
        onClick={() => {
          const player = video.current
          if (!player) return
          player.muted = !muted
          setAudible(muted ? p.id : '')
          void player.play().catch(() => setAudible(''))
        }}
      >
        {muted ? <VolumeX /> : <Volume2 />}
      </button>
    </div>
  )
}

function ProjectCard({ project: p, show }: ProjectProps) {
  return (
    <div className="project">
      <ProjectMedia project={p} />
      <button className="card-info" onClick={() => show(p)}>
        <b>{p.title}</b>
        <span className="indicators">
          {p.tags.slice(0, 2).map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </span>
      </button>
    </div>
  )
}

function Feature({ project: p, show }: ProjectProps) {
  return (
    <div className={p === featured ? 'feature' : 'feature secondary'}>
      <ProjectMedia project={p} />
      <div>
        <h3>{p.title}</h3>
        <p>{p.summary}</p>
        <div className="tags">
          {p.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        <button className="link" onClick={() => show(p)}>
          {p === featured ? 'Read case study' : 'View project'} <ArrowRight />
        </button>
      </div>
    </div>
  )
}

function Details({
  project: p,
  close,
}: {
  project: Project
  close: () => void
}) {
  const ref = useRef<HTMLDialogElement>(null)
  const [audible, setAudible] = useState('')
  useLayoutEffect(() => {
    const dialog = ref.current!
    dialog.showModal()
    return () => dialog.close()
  }, [])
  return (
    <dialog
      aria-labelledby="case-title"
      ref={ref}
      onCancel={(e) => {
        e.preventDefault()
        close()
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) close()
      }}
    >
      <article>
        <button className="close" onClick={close} aria-label="Close project">
          <X />
        </button>
        <small>{p.status}</small>
        <h2 id="case-title">{p.title}</h2>
        <p>{p.summary}</p>
        {(p.image || p.video) && (
          <Playback.Provider value={{ active: true, audible, setAudible }}>
            <ProjectMedia project={p} />
          </Playback.Provider>
        )}
        {[
          ['The problem', p.problem],
          ['My role', p.role],
          ['Design decisions', p.decision],
          ['Outcome', p.result],
          ['Development notes', p.next],
        ].map(
          ([title, text]) =>
            text && (
              <div key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ),
        )}
        <div className="actions">
          {p.live && (
            <a className="primary" href={p.live}>
              Visit project <ArrowUpRight />
            </a>
          )}
          {p.source && (
            <a
              className={p.live ? 'outline' : 'primary'}
              href={p.source}
              target="_blank"
              rel="noopener noreferrer"
              title={`Open ${p.title} on GitHub in a new tab`}
            >
              View Source <ArrowUpRight />
            </a>
          )}
          <a href="#contact" onClick={close}>
            Get in touch <ArrowRight />
          </a>
        </div>
      </article>
    </dialog>
  )
}

export default function ProjectsSection({
  show,
  active,
}: Pick<ProjectProps, 'show'> & { active: boolean }) {
  const [audible, setAudible] = useState('')
  const [expanded, setExpanded] = useState(false)
  const list = useRef<HTMLDivElement>(null)
  function toggleProjects() {
    if (expanded) {
      list.current?.scrollIntoView({ block: 'start', behavior: 'instant' })
    } else {
      const next = Array.from(
        list.current?.querySelectorAll<HTMLElement>('.project') ?? [],
      ).find((card) => !card.offsetWidth)
      requestAnimationFrame(() =>
        next
          ?.querySelector<HTMLButtonElement>('.card-info')
          ?.focus({ preventScroll: true }),
      )
    }
    setExpanded(!expanded)
  }
  return (
    <Playback.Provider value={{ active, audible, setAudible }}>
      <section id="projects" className="block">
        <h2>Featured work</h2>
        <Feature project={featured} show={show} />
        <div
          id="all-projects"
          className={second ? 'showcase' : ''}
          data-expanded={expanded}
        >
          {second && <Feature project={second} show={show} />}
          <div className="project-list" ref={list}>
            <div className="project-grid" id="project-cards">
              {cards.map((p) => (
                <ProjectCard project={p} key={p.id} show={show} />
              ))}
            </div>
            <button
              type="button"
              className="more-projects outline"
              aria-controls="project-cards"
              aria-expanded={expanded}
              onClick={toggleProjects}
            >
              {expanded ? 'Show Less' : 'Show More'} <ChevronDown />
            </button>
          </div>
        </div>
      </section>
    </Playback.Provider>
  )
}
export { Details }
