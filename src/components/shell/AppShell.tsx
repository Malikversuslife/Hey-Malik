import { createContext, useContext, useEffect, useRef, useState, type ReactNode, type RefObject } from 'react'
import { Icon, type IconName } from '../Icon'
import { contact } from '../../data/contact'

export type NavKey = 'home' | 'projects' | 'about' | 'toolkit'
export type ShellTheme = 'light' | 'dark'

type ShellSettings = {
  theme: ShellTheme
  setTheme: (theme: ShellTheme) => void
  soundOn: boolean
  toggleSound: () => void
  goTo: (key: NavKey) => void
}

export const ShellContext = createContext<ShellSettings | null>(null)

function useShell() {
  const settings = useContext(ShellContext)
  if (!settings) throw new Error('AppShell must be rendered inside ShellContext')
  return settings
}

const NAV: { key: NavKey; label: string; icon: IconName }[] = [
  { key: 'home', label: 'Home', icon: 'home' },
  { key: 'projects', label: 'Projects', icon: 'folder' },
  { key: 'about', label: 'About', icon: 'user' },
  { key: 'toolkit', label: 'Toolkit', icon: 'toolkit' }
]

const SOCIALS: { label: string; icon: IconName; url: string }[] = [
  { label: 'LinkedIn', icon: 'linkedin', url: contact.linkedin },
  { label: 'X', icon: 'x', url: contact.x }
]

const COLLAPSE_KEY = 'm:rail-collapsed'
const readCollapsed = () => { try { return localStorage.getItem(COLLAPSE_KEY) === 'true' } catch { return false } }

function SettingsMenu({ collapsed }: { collapsed: boolean }) {
  const { theme, setTheme, soundOn, toggleSound } = useShell()
  const [open, setOpen] = useState(false)
  const wrapRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!open) return
    const onPointer = (event: PointerEvent) => { if (!wrapRef.current?.contains(event.target as Node)) setOpen(false) }
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setOpen(false) }
    document.addEventListener('pointerdown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => { document.removeEventListener('pointerdown', onPointer); document.removeEventListener('keydown', onKey) }
  }, [open])
  return <div className="app-settings" ref={wrapRef}>
    {open && <div className={`app-settings-menu${collapsed ? ' is-beside' : ''}`} role="dialog" aria-label="Settings">
      <div className="app-settings-row">
        <span>Theme</span>
        <div className="app-segment" role="group" aria-label="Theme">
          <button type="button" aria-pressed={theme === 'light'} aria-label="Light theme" onClick={() => setTheme('light')}><Icon name="sun" /></button>
          <button type="button" aria-pressed={theme === 'dark'} aria-label="Dark theme" onClick={() => setTheme('dark')}><Icon name="moon" /></button>
        </div>
      </div>
      <div className="app-settings-row">
        <span>Sound</span>
        <button type="button" className="app-switch" role="switch" aria-checked={soundOn} aria-label="Click sound" onClick={toggleSound}><i /></button>
      </div>
    </div>}
    <button type="button" className="app-side-item" aria-expanded={open} aria-haspopup="dialog" title={collapsed ? 'Settings' : undefined} onClick={() => setOpen(value => !value)}>
      <Icon name="settings" /><span>Settings</span>
    </button>
  </div>
}

function Sidebar({ active, collapsed, onToggle, onNavigate, drawer, onClose }: {
  active: NavKey
  collapsed: boolean
  onToggle: () => void
  onNavigate: (key: NavKey) => void
  drawer?: boolean
  onClose?: () => void
}) {
  const isCollapsed = collapsed && !drawer
  return <aside className={`app-sidebar${isCollapsed ? ' is-collapsed' : ''}${drawer ? ' is-drawer' : ''}`} aria-label="Site navigation and profile">
    <div className="app-side-top">
      <div className="app-profile">
        <img src="/malik-portrait.jpg" alt="" />
        <span className="app-profile-text"><strong>Temitayo Lawal Malik</strong><small>Product &amp; Brand Designer</small></span>
        {drawer
          ? <button type="button" className="app-icon-button app-collapse" aria-label="Close menu" onClick={onClose}><Icon name="close" /></button>
          : <button type="button" className="app-icon-button app-collapse" aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'} aria-expanded={!collapsed} onClick={onToggle}><Icon name="sidebar" /></button>}
      </div>
      <nav className="app-side-nav" aria-label="Primary">
        {NAV.map(item => <a key={item.key} href={`/#${item.key}`} className={`app-side-item${active === item.key ? ' is-active' : ''}`} aria-current={active === item.key ? 'page' : undefined} title={isCollapsed ? item.label : undefined} onClick={event => { event.preventDefault(); onNavigate(item.key) }}>
          <Icon name={item.icon} /><span>{item.label}</span>
        </a>)}
      </nav>
    </div>
    <div className="app-side-bottom">
      <SettingsMenu collapsed={isCollapsed} />
      <div className="app-resume">
        <a className="app-resume-link" href={contact.resume} target="_blank" rel="noreferrer" aria-label="View résumé (PDF, opens in a new tab)" title={isCollapsed ? 'Résumé' : undefined}>
          <span className="app-resume-icon"><Icon name="file" /></span>
          <span className="app-resume-text"><strong>Résumé</strong><small>PDF · View</small></span>
        </a>
        <a className="app-icon-button app-resume-download" href={contact.resume} download aria-label="Download résumé"><Icon name="download" /></a>
      </div>
    </div>
  </aside>
}

export function AppShell({ active, title, panel, scrollRef, contentClassName = '', onNavigate, children }: {
  active: NavKey
  title: string
  panel?: ReactNode
  scrollRef?: RefObject<HTMLDivElement | null>
  contentClassName?: string
  onNavigate?: (key: NavKey) => void
  children: ReactNode
}) {
  const { goTo } = useShell()
  const [collapsed, setCollapsed] = useState(readCollapsed)
  const [menuOpen, setMenuOpen] = useState(false)
  const navigate = (key: NavKey) => { setMenuOpen(false); (onNavigate ?? goTo)(key) }
  const toggleCollapsed = () => setCollapsed(previous => {
    const next = !previous
    try { localStorage.setItem(COLLAPSE_KEY, String(next)) } catch { /* storage unavailable */ }
    return next
  })
  useEffect(() => {
    if (!menuOpen) return
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setMenuOpen(false) }
    const desktop = window.matchMedia('(min-width: 1024px)')
    const onResize = () => { if (desktop.matches) setMenuOpen(false) }
    document.addEventListener('keydown', onKey)
    desktop.addEventListener('change', onResize)
    return () => { document.removeEventListener('keydown', onKey); desktop.removeEventListener('change', onResize) }
  }, [menuOpen])

  return <div className={`app-shell${collapsed ? ' is-collapsed' : ''}${panel ? ' has-panel' : ''}`}>
    <Sidebar active={active} collapsed={collapsed} onToggle={toggleCollapsed} onNavigate={navigate} />
    <div className="app-center">
      <header className="app-header">
        <button type="button" className="app-icon-button app-menu-button" aria-label="Open menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(true)}><Icon name="menu" /></button>
        <span className="app-header-title">{title}</span>
        <nav className="app-socials" aria-label="Social links">
          {SOCIALS.map(social => <a key={social.label} href={social.url} target="_blank" rel="noopener noreferrer" aria-label={`${social.label} (opens in a new tab)`} title={social.label}><Icon name={social.icon} /></a>)}
        </nav>
        <a className="app-cta" href={`mailto:${contact.email}`} aria-label="Schedule a call"><Icon name="calendar" /><span>Schedule a call</span></a>
      </header>
      <div className="app-scroll" ref={scrollRef} tabIndex={-1}>
        <div className={`app-content ${contentClassName}`.trim()}>{children}</div>
      </div>
      <nav className="app-dock" aria-label="Site navigation">
        {NAV.map(item => <a key={item.key} href={`/#${item.key}`} className={active === item.key ? 'is-active' : undefined} aria-current={active === item.key ? 'page' : undefined} aria-label={item.label} onClick={event => { event.preventDefault(); navigate(item.key) }}>
          <Icon name={item.icon} /><span>{item.label}</span>
        </a>)}
      </nav>
    </div>
    {panel && <aside className="app-panel">{panel}</aside>}
    {menuOpen && <div className="app-drawer-layer">
      <div className="app-drawer-backdrop" onClick={() => setMenuOpen(false)} />
      <Sidebar active={active} collapsed={false} onToggle={toggleCollapsed} onNavigate={navigate} drawer onClose={() => setMenuOpen(false)} />
    </div>}
  </div>
}
