import { Icon } from './Icon'
import { contact } from '../data/contact'
import { useState } from 'react'

type PortfolioRailProps = {
  active: 'projects' | 'branding' | 'about' | 'lab' | 'toolkit'
}

const itemClass = (active: boolean) => `portfolio-rail-link${active ? ' is-active' : ''}`

export function PortfolioRail({ active }: PortfolioRailProps) {
  const [collapsed, setCollapsed] = useState(() => localStorage.getItem('m:rail-collapsed') === 'true')
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light')
  const toggleCollapsed = () => setCollapsed(previous => {
    const next = !previous
    localStorage.setItem('m:rail-collapsed', String(next))
    return next
  })
  const toggleTheme = () => setTheme(previous => {
    const next = previous === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    localStorage.setItem('m:portfolio-theme-choice', next)
    return next
  })
  const projectsHref = '/#projects'
  return <aside className={`portfolio-app-rail${collapsed ? ' is-collapsed' : ''}`} aria-label="Portfolio navigation">
    <div className="portfolio-rail-profile">
      <img src="/malik-portrait.jpg" alt="" aria-hidden="true" />
      <span><strong>Temitayo Lawal Malik</strong><small>Product &amp; Brand Designer</small></span>
      <button className="portfolio-rail-collapse" type="button" onClick={toggleCollapsed} aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'} aria-expanded={!collapsed}><Icon name="sidebar" /></button>
    </div>
    <nav className="portfolio-rail-nav" aria-label="Primary navigation">
      <a className={itemClass(false)} href="/#home"><Icon name="home" /><span>Home</span></a>
      <a className={itemClass(active !== 'about')} href={projectsHref}><Icon name="product" /><span>Projects</span></a>
      <a className={itemClass(active === 'about')} href="/#about"><Icon name="user" /><span>About</span></a>
      <a className={itemClass(active === 'toolkit')} href="/#toolkit"><Icon name="lab" /><span>Toolkit</span></a>
    </nav>
    <div className="portfolio-rail-bottom">
      <button type="button" className="portfolio-rail-settings" onClick={toggleTheme} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}><Icon name="settings" /><span>Settings</span></button>
      <a href={contact.resume} target="_blank" rel="noreferrer"><Icon name="file" /><span><strong>Résumé</strong><small>PDF · View</small></span><Icon name="download" /></a>
    </div>
  </aside>
}
