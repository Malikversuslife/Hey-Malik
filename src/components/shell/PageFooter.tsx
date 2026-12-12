import { useEffect, useState } from 'react'
import { Icon } from '../Icon'
import { contact } from '../../data/contact'

const LINKS = [
  { label: 'Résumé', href: contact.resume },
  { label: 'LinkedIn', href: contact.linkedin },
  { label: 'X', href: contact.x }
]

const lagosTime = () => new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Lagos' }).format(new Date())

// Closing block used at the end of About and the case studies: call to action, links, location and local time.
export function PageFooter({ id }: { id?: string }) {
  const [time, setTime] = useState(lagosTime)
  useEffect(() => {
    const timer = window.setInterval(() => setTime(lagosTime()), 30_000)
    return () => window.clearInterval(timer)
  }, [])
  return <footer className="app-footer" id={id}>
    <div className="app-footer-cta">
      <div>
        <h3>Interested in working together?</h3>
        <p>Tell me what you're building. I usually reply within a day.</p>
      </div>
      <div className="app-footer-actions">
        <a className="app-footer-primary" href={`mailto:${contact.email}`}><Icon name="mail" />Write an email</a>
        <a className="app-footer-secondary" href={contact.linkedin} target="_blank" rel="noreferrer"><Icon name="linkedin" />LinkedIn</a>
      </div>
    </div>
    <nav className="app-footer-links" aria-label="Elsewhere">
      {LINKS.map(link => <a key={link.label} href={link.href} target="_blank" rel="noreferrer">{link.label}<Icon name="arrowUpRight" /></a>)}
    </nav>
    <div className="app-footer-base">
      <span><span>Lagos, Nigeria</span><small><time>{time}</time> · Local time</small></span>
      <small>© {new Date().getFullYear()} Temitayo Lawal Malik</small>
    </div>
  </footer>
}
