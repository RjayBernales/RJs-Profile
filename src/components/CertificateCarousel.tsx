import { useLayoutEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'

const certificates = [
  ['aideas', 'A.I.Deas for Impact', 'First place · NBSCians'],
  ['DevFest', 'DevFest 2026', 'GDG Cagayan de Oro'],
  ['nextgen', 'NextGen Agri Hackathon', 'Top 10 finalist · CutiePie'],
  ['google-ai', 'Google AI Professional Certificate', 'Google · Coursera'],
  ['DICT', 'Foundations of Computer Networking', 'DICT Region X'],
  ['pitchup', 'PitchUp 4', 'Finalist letter · Team OTP'],
  ['ai-apps', 'AI for App Building', 'Google · Coursera'],
  ['ai-analysis', 'AI for Data Analysis', 'Google · Coursera'],
  ['ai-content', 'AI for Content Creation', 'Google · Coursera'],
  ['ai-research', 'AI for Research and Insights', 'Google · Coursera'],
  ['ai-planning', 'AI for Brainstorming and Planning', 'Google · Coursera'],
  ['ai-writing', 'AI for Writing and Communicating', 'Google · Coursera'],
  ['ai-fundamentals', 'AI Fundamentals', 'Google · Coursera'],
]
const total = certificates.length
const wrap = (n: number) => (n + total) % total

function Viewer({ index, close }: { index: number; close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [current, setCurrent] = useState(index)
  const [id, title, detail] = certificates[current]
  useLayoutEffect(() => {
    const el = dialog.current!
    el.showModal()
    return () => el.close()
  }, [])
  return (
    <dialog
      className="certificate-viewer"
      ref={dialog}
      aria-label={title}
      onClick={(e) => {
        if (e.target === e.currentTarget) close()
      }}
      onCancel={(e) => {
        e.preventDefault()
        close()
      }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') setCurrent(wrap(current - 1))
        if (e.key === 'ArrowRight') setCurrent(wrap(current + 1))
      }}
    >
      <div className="certificate-caption">
        <button aria-label="Close certificate" onClick={close}>
          <X />
        </button>
      </div>
      <a
        className="certificate-original"
        href={'/certificates/' + id + '.webp'}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={'Open full-size image of ' + title}
        title="Open full-size image"
      >
        <img
          src={'/certificates/' + id + '.webp'}
          alt={title + ' — ' + detail}
        />
      </a>
      <div className="certificate-nav">
        <button
          aria-label="Previous image"
          onClick={() => setCurrent(wrap(current - 1))}
        >
          <ChevronLeft />
        </button>
        <span>
          {current + 1} / {total}
        </span>
        <button
          aria-label="Next image"
          onClick={() => setCurrent(wrap(current + 1))}
        >
          <ChevronRight />
        </button>
      </div>
    </dialog>
  )
}

export default function CertificateCarousel() {
  const [selected, setSelected] = useState<number | null>(null)

  return (
    <section id="certificates" className="certificates" aria-label="Certificates">
      <div className="certificate-window">
        <div className="certificate-strip">
          {/* Two identical runs meet at the midpoint for a seamless loop. */}
          {[0, 1].map((copy) => (
            <div className="certificate-run" key={copy} aria-hidden={copy === 1}>
              {certificates.map(([id, title, detail], index) => (
                <button
                  className="certificate-card"
                  key={id}
                  tabIndex={copy === 1 ? -1 : 0}
                  onClick={() => setSelected(index)}
                >
                  <img
                    src={'/certificates/' + id + '.webp'}
                    alt={title + ' — ' + detail}
                    loading="lazy"
                  />
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>
      {selected !== null && (
        <Viewer index={selected} close={() => setSelected(null)} />
      )}
    </section>
  )
}
