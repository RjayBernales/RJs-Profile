import { useState } from 'react'
import { Copy, Check, ArrowUpRight, Mail, Phone } from 'lucide-react'
import { email, github, facebook } from '../lib/content'

const contacts = [
  ...[email, 'rjaybernales00@gmail.com'].map((value) => ({
    value,
    icon: Mail,
    action: 'Compose in Gmail',
    href:
      'https://mail.google.com/mail/?view=cm&fs=1&to=' +
      encodeURIComponent(value),
  })),
  {
    value: '09569109817',
    icon: Phone,
    action: 'Call',
    href: 'tel:+639569109817',
  },
]

export default function ContactSection() {
  const [message, setMessage] = useState('')
  async function copy(value: string) {
    try {
      await navigator.clipboard.writeText(value)
      setMessage('Copied ' + value)
    } catch {
      setMessage('Select the contact information to copy it manually.')
    }
  }
  return (
    <section id="contact" className="block">
      <h2>Let’s talk about your project.</h2>
      <p>Tell me what you’re building, who it’s for and when you need it.</p>
      <div className="contact-list">
        {contacts.map(({ value, icon: Icon, action, href }) => (
          <div className="contact-item" key={value}>
            <a
              className={Icon === Mail ? 'compose-email' : 'call-number'}
              href={href}
              target={href.startsWith('https:') ? '_blank' : undefined}
              rel="noreferrer"
            >
              <Icon aria-hidden="true" />
              <span>
                <span className="contact-action">
                  {action}
                  {Icon === Mail && <ArrowUpRight aria-hidden="true" />}
                </span>
                {value}
              </span>
            </a>
            <button
              onClick={() => copy(value)}
              aria-label={'Copy ' + value}
              title={'Copy ' + value}
            >
              {message === 'Copied ' + value ? <Check /> : <Copy />}
            </button>
          </div>
        ))}
      </div>
      <small role="status">{message}</small>
      <div className="social">
        <a href={github}>
          GitHub <ArrowUpRight />
        </a>
        <a href={facebook}>
          Facebook <ArrowUpRight />
        </a>
      </div>
    </section>
  )
}
