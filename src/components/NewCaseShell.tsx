import { useEffect, useRef, useState, type ReactNode } from 'react'
import { AppShell } from './shell/AppShell'
import { Icon } from './Icon'
import { ProjectDirectoryRail, SectionDirectoryRail, type ContextualProject } from './ContextualRail'
import { workProjects } from '../data/work'
import { brandingIndex } from '../data/branding'
import { CaseActionsSlot } from './shell/CaseActions'
import { PageFooter } from './shell/PageFooter'
import { OtherProjects } from './case/OtherProjects'
import { brandLogos, productLogos } from '../data/logos'
import './shell/case.css'

const titleCase = (title: string) => title.toLocaleLowerCase().replace(/(^|[\s/-])\p{L}/gu, letter => letter.toLocaleUpperCase())

export function NewCaseShell({
  kind,
  title,
  onBack,
  currentSlug,
  onProjectOpen,
  children
}: {
  kind: 'brand' | 'product'
  title: string
  onBack: () => void
  currentSlug?: string
  onProjectOpen?: (slug: string) => void
  children: ReactNode
}) {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [sections, setSections] = useState<{ id: string; label: string }[]>([])
  const [activeSection, setActiveSection] = useState('')
  const [actionsSlot, setActionsSlot] = useState<HTMLDivElement | null>(null)

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const root = scrollRef.current
      if (!root) return
      // textContent (not innerText) so CSS uppercasing in the case body doesn't leak into the panel.
      const sentenceCase = (text: string) => text === text.toUpperCase() ? text.charAt(0) + text.slice(1).toLowerCase() : text
      const found = Array.from(root.querySelectorAll<HTMLElement>('.pc-section[id], .brand-movement-label[id]')).map(section => {
        const raw = section.querySelector<HTMLElement>('.pc-section-label')?.textContent?.trim()
          || section.querySelector<HTMLElement>('span')?.textContent?.replace(/^\/\s*/, '').trim()
          || section.id.replace(/^.*?-/, '').replace(/-/g, ' ')
        return { id: section.id, label: sentenceCase(raw) }
      })
      setSections(found)
      if (found[0]) setActiveSection(found[0].id)
    }, 0)
    return () => window.clearTimeout(timer)
  }, [children])

  useEffect(() => {
    const main = scrollRef.current
    if (!sections.length || !main) return
    // The active entry is the last section whose top has passed a line near the top of the scroller.
    const update = () => {
      const threshold = main.getBoundingClientRect().top + 120
      let current = sections[0].id
      sections.forEach(section => {
        const element = document.getElementById(section.id)
        if (element && element.getBoundingClientRect().top <= threshold) current = section.id
      })
      setActiveSection(current)
    }
    update()
    main.addEventListener('scroll', update, { passive: true })
    return () => main.removeEventListener('scroll', update)
  }, [sections])

  const goToSection = (id: string) => {
    const main = scrollRef.current
    const target = document.getElementById(id)
    if (!main || !target) return
    const top = main.scrollTop + target.getBoundingClientRect().top - main.getBoundingClientRect().top - 24
    main.scrollTo({ top: Math.max(0, top), behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }
  const otherProjects: ContextualProject[] = kind === 'brand'
    ? brandingIndex.map(project => ({ slug: project.slug, title: titleCase(project.title), cover: project.cover, logo: brandLogos[project.slug] }))
    : workProjects.filter(project => project.hasCaseStudy).map(project => ({ slug: project.slug, title: titleCase(project.name), cover: project.cover, logo: productLogos[project.slug] }))

  const panel = onProjectOpen
    ? <SectionDirectoryRail sections={sections} activeSection={activeSection} onSectionOpen={goToSection} otherProjects={otherProjects} currentSlug={currentSlug} onProjectOpen={onProjectOpen} />
    : <ProjectDirectoryRail projects={otherProjects} currentSlug={currentSlug} onOpen={() => undefined} />

  return <AppShell active="projects" title="Projects" panel={panel} scrollRef={scrollRef} contentClassName={`portfolio-app-shell new-case new-case-${kind}`}>
    <div className="portfolio-app-main">
      <div className="app-case-bar">
        <nav className="app-case-crumbs" aria-label="Breadcrumb">
          <a href="/#projects" onClick={event => { event.preventDefault(); onBack() }}>Projects</a>
          <Icon name="chevronRight" /><span aria-current="page">{titleCase(title)}</span>
        </nav>
        <div className="app-case-actions" ref={setActionsSlot} />
      </div>
      <CaseActionsSlot.Provider value={actionsSlot}><div className="new-case-body">{children}</div></CaseActionsSlot.Provider>
      <OtherProjects kind={kind} currentSlug={currentSlug} onOpen={onProjectOpen} />
      <PageFooter />
    </div>
  </AppShell>
}
