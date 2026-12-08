import { useEffect, useState, type ReactNode } from 'react'
import { CaseChrome, type Crumb } from './CaseChrome'
import { PortfolioRail } from './PortfolioRail'
import { ProjectDirectoryRail, SectionDirectoryRail, type ContextualProject } from './ContextualRail'
import { workProjects } from '../data/work'
import { brandingIndex } from '../data/branding'
import { labExperiments } from '../data/lab'

export function NewCaseShell({
  kind,
  crumbs,
  onBack,
  onAsk,
  currentSlug,
  onProjectOpen,
  children
}: {
  kind: 'brand' | 'product' | 'lab'
  crumbs: Crumb[]
  onBack: () => void
  onAsk: () => void
  currentSlug?: string
  onProjectOpen?: (slug: string) => void
  children: ReactNode
}) {
  const [sections, setSections] = useState<{ id: string; label: string }[]>([])
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const found = Array.from(document.querySelectorAll<HTMLElement>('.portfolio-app-main .pc-section[id], .portfolio-app-main .brand-movement-label[id]')).map(section => ({
        id: section.id,
        label: section.querySelector<HTMLElement>('.pc-section-label')?.innerText.trim() || section.querySelector<HTMLElement>('span')?.innerText.replace(/^\/\s*/, '').trim() || section.id.replace(/^.*?-/, '').replace(/-/g, ' ')
      }))
      setSections(found)
      if (found[0]) setActiveSection(found[0].id)
    }, 0)
    return () => window.clearTimeout(timer)
  }, [children])

  useEffect(() => {
    if (!sections.length) return
    const main = document.querySelector<HTMLElement>('.portfolio-app-main')
    if (!main) return
    const update = () => {
      const threshold = main.getBoundingClientRect().top + 150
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
    const main = document.querySelector<HTMLElement>('.portfolio-app-main')
    const target = document.getElementById(id)
    if (!main || !target) return
    const top = main.scrollTop + target.getBoundingClientRect().top - main.getBoundingClientRect().top - 72
    main.scrollTo({ top: Math.max(0, top), behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }
  const otherProjects: ContextualProject[] = kind === 'brand'
    ? brandingIndex.map(project => ({ slug: project.slug, title: project.title, cover: project.cover }))
    : kind === 'lab'
      ? labExperiments.map(project => ({ slug: project.slug, title: project.title, cover: project.cover }))
      : workProjects.map(project => ({ slug: project.slug, title: project.name, cover: project.cover }))

  return (
    <div className={`portfolio-app-shell new-case new-case-${kind}`}>
      <PortfolioRail active={kind === 'brand' ? 'branding' : kind === 'lab' ? 'lab' : 'projects'} />
      <div className="portfolio-app-main">
        <CaseChrome onBack={onBack} onAsk={onAsk} crumbs={crumbs} />
        <div className="new-case-body">{children}</div>
      </div>
      {onProjectOpen
        ? <SectionDirectoryRail sections={sections} activeSection={activeSection} onSectionOpen={goToSection} otherProjects={otherProjects} currentSlug={currentSlug} onProjectOpen={onProjectOpen} />
        : <ProjectDirectoryRail projects={otherProjects} currentSlug={currentSlug} onOpen={() => undefined} />}
    </div>
  )
}
