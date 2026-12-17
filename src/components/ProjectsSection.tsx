import { useLayoutEffect, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowUpRight,
  ArrowRight,
  ChevronDown,
  Flower2,
  Waves,
  Wrench,
  ChartNoAxesCombined,
  Smartphone,
  Boxes,
  Database,
  Coffee,
  ShoppingBag,
  GraduationCap,
  ListChecks,
  X,
  CodeXml,
} from 'lucide-react'
import { featured, projects, type Project } from '../lib/content'

const symbols: Record<string, typeof CodeXml> = {
  lpmas: Flower2,
  PondWise: Waves,
  FieldFix: Wrench,
  SUS_Analysis: ChartNoAxesCombined,
  'it35c-mobile': Smartphone,
  'ERP-Alomah-s': Boxes,
  'Database-MySQL': Database,
  'RJs-Coffee-Corner': Coffee,
  'TechBazaar-PH': ShoppingBag,
  'Student-Information-System': GraduationCap,
  ToDoList: ListChecks,
}

function ProjectCard({
  project: p,
  show,
}: {
  project: Project
  show: (project: Project) => void
}) {
  const Icon = symbols[p.id] || CodeXml
  return (
    <button className="project" onClick={() => show(p)}>
      <span className="card-top">
        <span className="symbol">
          <Icon />
        </span>
        <span className="status">{p.status}</span>
        <ArrowUpRight />
      </span>
      <b>{p.title}</b>
      <small>{p.summary}</small>
      <span className="card-bottom">
        <span>{p.tags.slice(0, 2).join(' · ')}</span>
        <time dateTime={p.updated} title={'Updated ' + p.updated}>
          {new Date(p.updated).toLocaleDateString('en', {
            month: 'short',
            year: 'numeric',
            timeZone: 'UTC',
          })}
        </time>
      </span>
    </button>
  )
}

function ProjectMedia({
  project: p,
  still = false,
}: {
  project: Project
  still?: boolean
}) {
  const [failed, setFailed] = useState(false)
  const [broken, setBroken] = useState(false)
  const reduce = useReducedMotion()
  const video = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    const player = video.current
    if (!player) return
    if (reduce) player.pause()
    else
      void player.play().catch(() => {
        /* Native controls remain available if autoplay is blocked. */
      })
  }, [reduce])
  if (p.video && !failed && !still)
    return (
      <video
        ref={video}
        loop
        muted
        playsInline
        autoPlay={!reduce}
        src={p.video}
        poster={p.id === 'lpmas' ? '/lpmas-poster.webp' : p.image}
        aria-label={p.title + ' promotional film with on-screen text'}
        onError={() => setFailed(true)}
      />
    )
  return (
    <div className="screen">
      {p.image && !broken ? (
        <img
          src={p.image}
          alt={p.title + ' interface'}
          onError={() => setBroken(true)}
        />
      ) : (
        <CodeXml />
      )}
      {failed && <span className="glass">Film unavailable</span>}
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
        {(p.image || p.video) && <ProjectMedia project={p} still={!!p.image && !p.video} />}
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
            <a href={p.source}>
              View source <ArrowUpRight />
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
}: {
  show: (p: Project) => void
}) {
  const [filter, setFilter] = useState('All')
  const [expanded, setExpanded] = useState(false)
  const reduce = useReducedMotion()
  const list = projects.filter((p) => filter === 'All' || p.status === filter)
  return (
    <>
      <section id="projects" className="block">
        <h2>Featured work</h2>
        <div className="feature">
          <ProjectMedia project={featured} />
          <div>
            <h3>{featured.title}</h3>
            <p>{featured.summary}</p>
            <div className="tags">
              {featured.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
            <button
              className="link"
              onClick={() => {
                show(featured)
              }}
            >
              Read case study <ArrowRight />
            </button>
          </div>
        </div>
      </section>
      <section id="all-projects" className="block">
        <div className="row">
          <h2>All projects</h2>
          <div className="filters" role="group" aria-label="Filter projects">
            {['All', 'In progress', 'Released', 'Archived'].map((s) => (
              <button
                key={s}
                aria-pressed={filter === s}
                onClick={() => {
                  setFilter(s)
                  setExpanded(false)
                }}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            className="project-grid"
            key={filter + String(expanded)}
            initial={{ opacity: 0, y: reduce ? 0 : 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.2 }}
          >
            {list.slice(0, expanded ? undefined : 6).map((p) => (
              <ProjectCard project={p} key={p.id} show={show} />
            ))}
            {!list.length && <p>No projects in this category yet.</p>}
          </motion.div>
        </AnimatePresence>
        {list.length > 6 && (
          <button
            className="more"
            aria-expanded={expanded}
            onClick={() => {
              if (expanded)
                document.querySelector('#all-projects')?.scrollIntoView()
              setExpanded(!expanded)
            }}
          >
            {expanded ? 'Show fewer' : 'Show all ' + list.length + ' projects'}
            <ChevronDown />
          </button>
        )}
      </section>
    </>
  )
}
export { Details }
