export type ContextualProject = {
  slug: string
  title: string
  cover?: string | null
  logo?: string | null
}

// Projects with a mark in src/data/logos.ts show it; the rest get a monogram tile.
function ProjectMark({ project }: { project: ContextualProject }) {
  if (project.logo) return <span className="app-panel-mark"><img src={project.logo} alt="" /></span>
  return <span className="app-panel-mark is-monogram" aria-hidden="true">{project.title.trim().charAt(0).toUpperCase()}</span>
}

function ProjectLink({ project, active, onOpen }: { project: ContextualProject; active?: boolean; onOpen: (slug: string) => void }) {
  return <a href="#" className={`app-panel-link${active ? ' is-active' : ''}`} aria-current={active ? 'page' : undefined} onClick={event => { event.preventDefault(); onOpen(project.slug) }}>
    <ProjectMark project={project} />
    <span>{project.title}</span>
  </a>
}

export function ProjectDirectoryRail({ projects, currentSlug, onOpen }: { projects: ContextualProject[]; currentSlug?: string; onOpen: (slug: string) => void }) {
  return <section className="app-panel-group" aria-label="Projects">
    <h2 className="app-panel-heading">Projects</h2>
    <nav className="app-panel-list">{projects.map(project => <ProjectLink key={project.slug} project={project} active={project.slug === currentSlug} onOpen={onOpen} />)}</nav>
  </section>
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
  return <>
    {sections.length > 0 && <section className="app-panel-group" aria-label="On this page">
      <h2 className="app-panel-heading">On this page</h2>
      <nav className="app-panel-list">{sections.map(section => <a href={`#${section.id}`} key={section.id} className={`app-panel-link is-text${activeSection === section.id ? ' is-active' : ''}`} aria-current={activeSection === section.id ? 'location' : undefined} onClick={event => { event.preventDefault(); onSectionOpen(section.id) }}>
        <span>{section.label}</span>
      </a>)}</nav>
    </section>}
    {visibleProjects.length > 0 && onProjectOpen && <section className="app-panel-group" aria-label="Other projects">
      <h2 className="app-panel-heading">Other projects</h2>
      <nav className="app-panel-list">{visibleProjects.map(project => <ProjectLink key={project.slug} project={project} onOpen={onProjectOpen} />)}</nav>
    </section>}
  </>
}
