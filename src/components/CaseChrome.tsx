import { Icon } from './Icon'
import type { ReactNode } from 'react'
import { SocialLinks } from './SocialLinks'
import { contact } from '../data/contact'

export type Crumb = {
  label: ReactNode
  onClick?: () => void
  current?: boolean
  mark?: boolean
}

export function CaseChrome({ onBack, onAsk, crumbs }: { onBack: () => void; onAsk: () => void; crumbs: Crumb[] }) {
  return <header className="case-chrome">
    <button className="case-chrome-title" type="button" onClick={onBack}>Projects</button>
    <span className="case-chrome-context">{crumbs.filter(crumb => crumb.current).map(crumb => crumb.label)}</span>
    <SocialLinks />
    <a className="case-chrome-contact" href={`mailto:${contact.email}`}><Icon name="mail" />Schedule a call</a>
  </header>
}
