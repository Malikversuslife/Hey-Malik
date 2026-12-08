import { Icon } from './Icon'

export type ContextualProject = {
  slug: string
  title: string
  cover?: string | null
}

const canUseAsImage = (source?: string | null) => Boolean(source && /\.(avif|gif|jpe?g|png|webp)(?:\?.*)?$/i.test(source))

function ProjectLink({ project, active, onOpen }: { project: ContextualProject; active?: boolean; onOpen: (slug: string) => void }) {
  return <button type="button" className={`contextual-project-link${active ? ' is-active' : ''}`} aria-current={active ? 'page' : undefined} onClick={() => onOpen(project.slug)}>
    <span className="contextual-project-icon">{canUseAsImage(project.cover) ? <img src={project.cover!} alt="" /> : <Icon name="product" />}</span>
    <span>{project.title}</span>
  </button>
}

export function ProjectDirectoryRail({ projects, currentSlug, onOpen }: { projects: ContextualProject[]; currentSlug?: string; onOpen: (slug: string) => void }) {
  return <aside className="contextual-rail project-directory-rail" aria-label="Projects">
    <h2>Projects</h2>
    <nav>{projects.map(project => <ProjectLink key={project.slug} project={project} active={project.slug === currentSlug} onOpen={onOpen} />)}</nav>
  </aside>
}

export function SectionDirectoryRail({ sections, activeSection, onSectionOpen, otherProjects = [], currentSlug, onProjectOpen }: {
  sections: { id: string; label: string }[]
  activeSection: string
  onSectionOpen: (id: string) => void
  otherProjects?: ContextualProject[]
  currentSlug?: string
  onProjectOpen?: (slug: string) => void
}) {
  const visibleProjects = otherProjects.filter(project => project.slug !== currentSlug)
  return <aside className="contextual-rail section-directory-rail" aria-label="On this page">
    {sections.length > 0 && <><h2>On this page</h2><nav>{sections.map(section => <button type="button" className={activeSection === section.id ? 'is-active' : undefined} aria-pressed={activeSection === section.id} onClick={() => onSectionOpen(section.id)} key={section.id}>{section.label}</button>)}</nav></>}
    {visibleProjects.length > 0 && onProjectOpen && <div className="contextual-other-projects"><h2>Other projects</h2><nav>{visibleProjects.map(project => <ProjectLink key={project.slug} project={project} onOpen={onProjectOpen} />)}</nav></div>}
  </aside>
}
