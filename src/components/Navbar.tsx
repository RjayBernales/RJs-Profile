import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    function close(e: KeyboardEvent) {
      if (e.key === 'Escape' && open) {
        setOpen(false)
        toggle.current?.focus()
      }
    }
    document.addEventListener('keydown', close)
    return () => document.removeEventListener('keydown', close)
  }, [open])
  return (
    <header
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false)
      }}
    >
      <div className="wrap bar">
        <a
          href="#home"
          className="mark"
          aria-label="RJ Bernales home"
          onClick={() => setOpen(false)}
        >
          <img src="/rj.svg" width="58" height="44" alt="" />
        </a>
        <button
          ref={toggle}
          className="toggle"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-controls="navigation"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav
          id="navigation"
          className={open ? 'open' : ''}
          aria-label="Primary"
          onClick={() => setOpen(false)}
        >
          <a href="#projects">Work</a>
          <a href="#achievements">Achievements</a>
          <a href="#about">About</a>
          <a href="#training">Training</a>
          <a href="#skills">Skills</a>
          <a href="#experience">Experience</a>
        </nav>
        <a className="outline" href="#contact" onClick={() => setOpen(false)}>
          Let’s talk <ArrowUpRight />
        </a>
      </div>
    </header>
  )
}
