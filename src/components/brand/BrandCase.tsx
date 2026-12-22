import { brandLogos } from '../../data/logos'
import { useEffect, useRef } from 'react'
import type { BrandMediaData, BrandProject, BrandRatio } from '../../data/branding'
import { brandProjects, brandingIndex, logofolioBoards } from '../../data/branding'
import { CaseActions } from '../shell/CaseActions'
import { CaseStudyBody, Figures } from '../case/CaseStudy'
import { brandCases } from '../../data/cases/brands'
import { displayTitle, sentenceCase } from '../work/ProductCase'

function pad(value: number) { return String(value).padStart(2, '0') }

function BrandMedia({ media, priority = false }: { media: BrandMediaData; priority?: boolean }) {
  const ratio: BrandRatio = media.ratio ?? '16:9'
  const frame = media.source ? (
    <img src={media.source} alt={media.alt ?? ''} loading={priority ? 'eager' : 'lazy'} decoding="async" fetchPriority={priority ? 'high' : 'low'} />
  ) : (
    <div className="brand-media-frame" role="img" aria-label={`${pad(media.index)} / ${media.title}`} />
  )
  return <figure className="brand-media brand-reveal" data-ratio={ratio}>{frame}</figure>
}

const flat = (text: string) => text.replace(/\s*\n\s*/g, ' ')

function BrandHero({ project, headingOnly = false }: { project: BrandProject; headingOnly?: boolean }) {
  const title = displayTitle(flat(project.name))
  const metaValue = (label: string) => project.meta.find(entry => entry.label === label)?.value
  const tags = (brandingIndex.find(entry => entry.slug === project.slug)?.descriptor ?? 'Brand identity').split(/\s*[·/]\s*/).filter(Boolean)
  const facts = project.meta.filter(entry => entry.label !== 'YEAR').slice(0, 4)
  return <header className="pc-hero" id="top">
    <CaseActions title={title} text={flat(project.tagline)} />
    <div className="pc-hero-opening">
      <span className="pc-project-icon" aria-hidden="true">{brandLogos[project.slug] ? <img src={brandLogos[project.slug]} alt="" decoding="async" /> : title.charAt(0)}</span>
      <div className="pc-hero-heading">
        <h1 className="pc-hero-title" id="project-title">{title}</h1>
        <span className="pc-hero-chips">{tags.map(tag => <span className="pc-hero-chip" key={tag}>{tag}</span>)}</span>
      </div>
      {metaValue('YEAR') && <span className="pc-hero-year">{metaValue('YEAR')}</span>}
    </div>
    {!headingOnly && <p className="pc-hero-descriptor">{sentenceCase(flat(project.tagline))}</p>}
    {!headingOnly && <><dl className="pc-meta">
      {facts.map(entry => <div className="pc-meta-row" key={entry.label}><dt>{entry.label === 'PROJECT TYPE' ? 'Type' : sentenceCase(entry.label)}</dt><dd>{entry.value}</dd></div>)}
    </dl>
    <div className="pc-hero-media"><BrandMedia media={project.hero} priority /></div></>}
  </header>
}

const logoMedia = logofolioBoards.map(({ file, name }) => ({ src: `/logofolio/${file}.webp`, small: `/logofolio/${file}-sm.webp`, title: name, caption: '' }))

export function BrandCase({ project, onNext }: { project?: BrandProject; onNext: (slug: string) => void }) {
  const rootRef = useRef<HTMLElement>(null)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const root = rootRef.current
    if (!root) return
    const targets = [...root.querySelectorAll<HTMLElement>('.brand-reveal')]
    if (!targets.length) return
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-in'); observer.unobserve(entry.target) }
    }), { threshold: 0.18, rootMargin: '0px 0px -8% 0px' })
    targets.forEach(element => observer.observe(element))
    return () => observer.disconnect()
  }, [project?.slug])
  if (!project) {
    const fallback = brandProjects[0]
    return <section className="brand-preparation" id="top" ref={rootRef}>
      <div className="brand-case-label"><b>B/ BRANDING</b><span>CASE</span></div>
      <h1>CASE STUDY<br /><em>IN PREPARATION.</em></h1>
      <p>This brand case is being prepared.</p>
      {fallback && <button className="brand-preparation-back" onClick={() => onNext(fallback.slug)}>← BACK TO {fallback.name}</button>}
    </section>
  }
  if (project.slug === 'logofolio') return <article className="brand-case" ref={rootRef} id={project.slug}>
    <BrandHero project={project} headingOnly />
    <Figures media={logoMedia} />
  </article>
  const content = brandCases[project.slug]
  return <article className={`brand-case brand-world-${project.world}`} ref={rootRef} data-world={project.world} id={project.slug}>
    <BrandHero project={project} />
    {content && <CaseStudyBody content={content} />}
  </article>
}

