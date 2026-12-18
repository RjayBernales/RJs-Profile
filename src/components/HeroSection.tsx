import cvUrl from '../assets/CV.pdf'
import { useEffect, useState, useSyncExternalStore } from 'react'
import { email, github, facebook } from '../lib/content'
import {
  ArrowDownRight,
  ArrowUpRight,
  MapPin,
  Mail,
  Download,
} from 'lucide-react'
import photo from '../assets/Profile.jpg'

const specialties = [
  'Web Application Development',
  'AI & Automation',
  'IoT & Embedded Systems',
  'Environmental Technology',
]

const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
function subscribeToMotion(notify: () => void) {
  motionPreference.addEventListener('change', notify)
  return () => motionPreference.removeEventListener('change', notify)
}

function Specialty() {
  const reduced = useSyncExternalStore(
    subscribeToMotion,
    () => motionPreference.matches,
  )
  const [text, setText] = useState(specialties[0])
  useEffect(() => {
    if (reduced) return
    let index = 0
    let length = specialties[0].length
    let deleting = true
    const tick = () => {
      length += deleting ? -1 : 1
      setText(specialties[index].slice(0, length))
      if (length === 0) {
        index = (index + 1) % specialties.length
        deleting = false
      } else if (length === specialties[index].length) {
        deleting = true
      }
      timer = window.setTimeout(
        tick,
        deleting ? (length === specialties[index].length ? 2800 : 24) : 51,
      )
    }
    let timer = window.setTimeout(tick, 2800)
    return () => window.clearTimeout(timer)
  }, [reduced])
  return (
    <p className="specialty">
      <span className="visually-hidden">{specialties.join(', ')}</span>
      <span aria-hidden="true">{reduced ? specialties[0] : text}</span>
    </p>
  )
}

function ProfileLinks() {
  return (
    <div className="profile-links">
      <a href={github} aria-label="GitHub" title="GitHub">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 .8a11.5 11.5 0 0 0-3.64 22.41c.58.11.79-.25.79-.55v-2.15c-3.22.7-3.9-1.36-3.9-1.36-.52-1.34-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.57-.29-5.27-1.28-5.27-5.72 0-1.26.45-2.3 1.19-3.11-.12-.29-.52-1.47.11-3.07 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.6.23 2.78.11 3.07a4.5 4.5 0 0 1 1.19 3.11c0 4.45-2.71 5.42-5.29 5.71.42.36.79 1.07.79 2.16v3.15c0 .31.21.67.8.55A11.5 11.5 0 0 0 12 .8Z" />
        </svg>
      </a>
      <a href={'mailto:' + email} aria-label="Email RJ Bernales" title={email}>
        <Mail aria-hidden="true" />
      </a>
      <a href={facebook} aria-label="Facebook" title="Facebook">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M23.5 12a11.5 11.5 0 1 0-13.3 11.36v-8.04H7.28V12h2.92V9.47c0-2.89 1.72-4.49 4.35-4.49 1.26 0 2.58.23 2.58.23v2.83h-1.45c-1.43 0-1.88.88-1.88 1.79V12H17l-.51 3.32H13.8v8.04A11.5 11.5 0 0 0 23.5 12Z" />
        </svg>
      </a>
      <a className="cv-download" href={cvUrl} download="RJ-Bernales-CV.pdf">
        <Download aria-hidden="true" /> Download CV
      </a>
    </div>
  )
}

export default function HeroSection() {
  return (
    <section className="hero" id="home">
      <div className="introduction">
        <p className="location">
          <MapPin />
          Bukidnon, Philippines
        </p>
        <h1>RJ Bernales</h1>
        <Specialty />
        <p className="intro">
          I build web apps and connected devices for agriculture and
          environmental monitoring.
        </p>
        <div className="actions">
          <a href="#projects" className="primary">
            View my work <ArrowDownRight />
          </a>
          <a href="#contact">
            Discuss a project <ArrowUpRight />
          </a>
        </div>
        <ProfileLinks />
      </div>
      <figure className="portrait">
        <svg
          className="portrait-orbit"
          viewBox="0 0 560 560"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="orbit" x1="0" y1="0" x2="0.35" y2="1">
              <stop stopColor="currentColor" stopOpacity=".68" />
              <stop offset="1" stopColor="currentColor" stopOpacity="0" />
            </linearGradient>
          </defs>
          <circle cx="280" cy="280" r="239" stroke="url(#orbit)" />
          <circle
            cx="280"
            cy="280"
            r="259"
            stroke="url(#orbit)"
            strokeDasharray="1 9"
            strokeWidth="2"
          />
          <path
            d="M99 124a239 239 0 0 1 82-61"
            stroke="currentColor"
            strokeWidth="2"
          />
          <circle cx="99" cy="124" r="4" fill="currentColor" />
          <path
            d="M449 90l3 15 15 3-15 3-3 15-3-15-15-3 15-3z"
            fill="currentColor"
          />
        </svg>
        <svg
          className="photo"
          preserveAspectRatio="xMidYMax meet"
          viewBox="252 399 530 561"
          role="img"
          aria-label="RJ Bernales"
        >
          <defs>
            <clipPath id="silhouette">
              <path d="M318 960 L315 909 Q315 894 327 843 Q326 801 339 787 L403 736 Q408 709 442 673 L438 646 L421 638 Q407 628 407 594 L413 591 L403 571 L399 548 L397 544 Q395 528 401 519 Q405 490 433 479 Q449 469 472 474 Q514 457 541 474 Q562 487 569 522 L568 526 L572 533 L562 568 Q580 561 576 596 L571 608 Q573 645 557 667 L593 684 L607 696 Q650 705 659 723 L681 760 Q689 775 694 812 L711 864 L725 899 L719 924 Q732 921 735 928 L737 960Z" />
            </clipPath>
          </defs>
          <image
            href={photo}
            width="951"
            height="960"
            clipPath="url(#silhouette)"
          />
        </svg>
      </figure>
    </section>
  )
}
