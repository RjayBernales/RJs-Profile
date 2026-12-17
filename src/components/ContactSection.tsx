import { useState } from 'react'
import { Copy, Check, ArrowUpRight } from 'lucide-react'
import { email, github } from '../lib/content'

export default function ContactSection() {
  const [message, setMessage] = useState('')
  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
      setMessage('Email copied')
    } catch {
      setMessage('Select the address above to copy it manually.')
    }
  }
  return (
    <section id="contact" className="block">
      <h2>Let’s talk about your project.</h2>
      <p>Tell me what you’re building, who it’s for and when you need it.</p>
      <div className="actions">
        <a
          className="primary"
          href={
            'https://mail.google.com/mail/?view=cm&fs=1&to=' +
            encodeURIComponent(email)
          }
          target="_blank"
          rel="noreferrer"
          aria-label={'Email ' + email + ' in this browser'}
        >
          {email} <ArrowUpRight />
        </a>
        <button onClick={copy}>
          {message === 'Email copied' ? <Check /> : <Copy />} Copy email
        </button>
      </div>
      <small role="status">{message}</small>
      <div className="social">
        <a href={github}>
          GitHub <ArrowUpRight />
        </a>
        <a href="https://www.facebook.com/rainiel.jevson.bernales">
          Facebook <ArrowUpRight />
        </a>
      </div>
    </section>
  )
}
