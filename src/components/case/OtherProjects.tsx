import { useCallback, useEffect, useRef, useState, type MouseEvent } from 'react'
import { Icon } from '../Icon'
import { ProjectStackMedia } from '../ProjectStackMedia'
import { workProjects } from '../../data/work'
import { productCaseMeta } from '../../data/productCases'
import { brandingIndex, brandProjects } from '../../data/branding'
import { PRODUCT_POSTER } from '../projects/ProjectsPage'

/* "Other projects" at the end of a case study: a scroll-snapping row of cards with arrows. */

type OtherProject = { slug: string; title: string; description: string; cover?: string | null; poster?: string; href: string }

const titleCase = (title: string) => title.toLocaleLowerCase().replace(/(^|[\s/-])\p{L}/gu, letter => letter.toLocaleUpperCase())

function projectsFor(kind: 'product' | 'brand', currentSlug?: string): OtherProject[] {
  if (kind === 'brand') return brandingIndex
    .filter(project => project.caseStudy === 'live' && project.slug !== currentSlug)
    .map(project => ({
      slug: project.slug,
      title: titleCase(project.title),
      description: brandProjects.find(brand => brand.slug === project.slug)?.intro ?? project.descriptor,
      cover: project.cover,
      href: `/branding/${project.slug}`
    }))
  return workProjects
    .filter(project => project.hasCaseStudy && project.slug !== currentSlug)
    .map(project => ({
      slug: project.slug,
      title: titleCase(project.name),
      description: productCaseMeta[project.slug]?.descriptor ?? project.summary ?? '',
      cover: project.cover,
      poster: PRODUCT_POSTER[project.slug],
      href: `/work/${project.slug}`
    }))
}

export function OtherProjects({ kind, currentSlug, onOpen }: { kind: 'product' | 'brand'; currentSlug?: string; onOpen?: (slug: string) => void }) {
  const projects = projectsFor(kind, currentSlug)
  const stripRef = useRef<HTMLDivElement>(null)
  const [edges, setEdges] = useState({ start: true, end: false })

  const update = useCallback(() => {
    const strip = stripRef.current
    if (!strip) return
    setEdges({ start: strip.scrollLeft <= 2, end: strip.scrollLeft + strip.clientWidth >= strip.scrollWidth - 2 })
  }, [])

  useEffect(() => {
    const strip = stripRef.current
    if (!strip) return
    update()
    strip.addEventListener('scroll', update, { passive: true })
    const observer = new ResizeObserver(update)
    observer.observe(strip)
    return () => { strip.removeEventListener('scroll', update); observer.disconnect() }
  }, [update])

  const scrollBy = (direction: 1 | -1) => {
    const strip = stripRef.current
    const card = strip?.querySelector<HTMLElement>('.cs-more-card')
    if (!strip || !card) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    strip.scrollBy({ left: direction * (card.offsetWidth + 16), behavior: reduced ? 'auto' : 'smooth' })
  }

  const open = (slug: string) => (event: MouseEvent) => {
    if (!onOpen || event.metaKey || event.ctrlKey || event.shiftKey || event.button === 1) return
    event.preventDefault()
    onOpen(slug)
  }

  if (!projects.length) return null
  return <section className="cs-more" aria-labelledby="cs-more-title">
    <div className="cs-more-head">
      <h2 id="cs-more-title">Other projects</h2>
      <div className="cs-more-nav">
        <button type="button" className="cs-gallery-arrow" aria-label="Previous projects" disabled={edges.start} onClick={() => scrollBy(-1)}><Icon name="chevronLeft" /></button>
        <button type="button" className="cs-gallery-arrow" aria-label="Next projects" disabled={edges.end} onClick={() => scrollBy(1)}><Icon name="chevronRight" /></button>
      </div>
    </div>
    <div className="cs-more-strip" ref={stripRef}>
      {projects.map(project => <a className="cs-more-card" key={project.slug} href={project.href} onClick={open(project.slug)}>
        <span className="cs-more-media">
          <ProjectStackMedia baseClassName="cs-more-media-inner" label={project.title} source={project.cover} poster={project.poster} note="Media coming soon" />
        </span>
        <span className="cs-more-title">{project.title}</span>
        {project.description && <span className="cs-more-copy">{project.description}</span>}
      </a>)}
    </div>
  </section>
}
