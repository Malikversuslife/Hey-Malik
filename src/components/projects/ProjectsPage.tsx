import { type MouseEvent } from 'react'
import { ProjectStackMedia } from '../ProjectStackMedia'
import { workProjects } from '../../data/work'
import { brandingIndex } from '../../data/branding'
import { labExperiments, type LabExperiment } from '../../data/lab'
import { sandboxExplorations, type SandboxExploration } from '../../data/sandbox'
import { Segmented } from '../shell/Segmented'
import { brandLogos, productLogos } from '../../data/logos'
import './projects.css'

export type ProjectMode = 'product' | 'branding' | 'lab' | 'sandbox'

const SEGMENT_TABS: { value: ProjectMode; label: string }[] = [
  { value: 'product', label: 'Product design' },
  { value: 'branding', label: 'Branding' },
  { value: 'lab', label: 'Lab' },
  { value: 'sandbox', label: 'Sandbox' }
]

const titleCase = (title: string) => title.toLocaleLowerCase().replace(/(^|[\s/-])\p{L}/gu, letter => letter.toLocaleUpperCase())
const splitTags = (line?: string) => (line ?? '').split(/\s*[·/]\s*/).map(tag => tag.trim()).filter(Boolean)

// Short, human tag lines for product cards (the data's `category` is written for SEO).
export const PRODUCT_TAGS: Record<string, string> = {
  prima: 'AI · Fintech',
  nomi: 'AI · Education',
  hanya: 'AI · Healthcare',
  yousewire: 'Fintech · Systems',
  'anansi-gallery': 'Immersive web · Art',
  roomwise: 'Proptech · Mobile',
  'finlancer-app': 'Fintech · Mobile',
  'nomi-website': 'Web design · Education'
}
// Tools used on each project, shown as outlined badges after the industry badges.
export const PRODUCT_TOOLS: Record<string, string[]> = {
  prima: ['Figma', 'OpenAI'],
  nomi: ['Figma', 'OpenAI'],
  hanya: ['OpenAI'],
  yousewire: ['Figma'],
  'anansi-gallery': ['OpenAI', 'Blender', 'Claude'],
  roomwise: ['Figma', 'Claude'],
  'finlancer-app': ['Figma'],
  'nomi-website': ['Figma', 'Figma Make', 'OpenAI']
}
const PRODUCT_YEAR: Record<string, string> = { 'finlancer-app': '2025' }
export const PRODUCT_POSTER: Record<string, string> = {
  roomwise: '/roomwise/videos/roomwise-00-thumbnail-loop.jpg',
  'finlancer-app': '/finlancer-app/videos/03-home.jpg'
}

function Chips({ tags, tools = [] }: { tags: string[]; tools?: string[] }) {
  if (!tags.length && !tools.length) return null
  return <span className="pj-chips">
    {tags.map(tag => <span className="pj-chip" key={tag}>{tag}</span>)}
    {tools.map(tool => <span className="pj-chip is-tool" key={`tool-${tool}`}>{tool}</span>)}
  </span>
}

type CardLink = { href: string; external?: boolean; onOpen?: () => void; label: string }
const linkHandler = (link: CardLink) => (event: MouseEvent) => {
  if (link.external || !link.onOpen || event.metaKey || event.ctrlKey || event.shiftKey || event.button === 1) return
  event.preventDefault()
  link.onOpen()
}

function ProjectCard({ title, tags, tools, year, media, poster, logo, link }: { title: string; tags: string[]; tools?: string[]; year?: string; media?: string | null; poster?: string; logo?: string; link: CardLink }) {
  return <article className="pj-card">
    <div className="pj-media">
      <ProjectStackMedia baseClassName="pj-media-inner" label={title} source={media} poster={poster} note="Project media coming soon" />
    </div>
    <div className="pj-meta">
      <span className="pj-mark" aria-hidden="true">{logo ? <img src={logo} alt="" loading="lazy" decoding="async" /> : title.charAt(0)}</span>
      <div className="pj-meta-text">
        <h3><a href={link.href} target={link.external ? '_blank' : undefined} rel={link.external ? 'noreferrer' : undefined} aria-label={link.label} onClick={linkHandler(link)}>{title}</a></h3>
        <Chips tags={tags} tools={tools} />
      </div>
      {year && <span className="pj-year">{year}</span>}
    </div>
  </article>
}

function TileCard({ title, tags, year, image, label, onOpen }: { title: string; tags: string[]; year?: string; image?: string | null; label: string; onOpen: (trigger: HTMLButtonElement) => void }) {
  return <article className="pj-tile">
    <div className="pj-media pj-media-natural">
      {image ? <img src={image} alt="" loading="lazy" decoding="async" /> : <span className="pj-media-empty">Image coming soon</span>}
    </div>
    <div className="pj-meta">
      <div className="pj-meta-text">
        <h3><button type="button" aria-label={label} onClick={event => onOpen(event.currentTarget)}>{title}</button></h3>
        <Chips tags={tags} />
      </div>
      {year && <span className="pj-year">{year}</span>}
    </div>
  </article>
}

export function ProjectsPage({ mode, onModeChange, onProductOpen, onBrandOpen, onLabOpen, onSandboxOpen }: {
  mode: ProjectMode
  onModeChange: (mode: ProjectMode) => void
  onProductOpen: (slug: string) => void
  onBrandOpen: (slug: string) => void
  onLabOpen: (experiment: LabExperiment, trigger: HTMLButtonElement) => void
  onSandboxOpen: (item: SandboxExploration, trigger: HTMLButtonElement) => void
}) {
  const intro: Record<ProjectMode, string | null> = {
    product: null,
    branding: null,
    lab: `${labExperiments.length} small builds, made to learn in public.`,
    sandbox: `${sandboxExplorations.length} visual studies, made without a brief.`
  }
  return <section className="pj-page" aria-labelledby="projects-title">
    <header className="pj-head">
      <h2 id="projects-title">Projects</h2>
      <Segmented tabs={SEGMENT_TABS} value={mode} onChange={onModeChange} label="Project categories" />
      {intro[mode] && <p className="pj-intro">{intro[mode]}</p>}
    </header>

    <div role="tabpanel" id={`panel-${mode}`} aria-labelledby={`tab-${mode}`} key={mode}>
      {mode === 'product' && <div className="pj-grid" id="product-anchor">
        {workProjects.map(project => {
          const title = titleCase(project.name)
          return <ProjectCard key={project.slug} title={title} tags={splitTags(PRODUCT_TAGS[project.slug] ?? project.category)} tools={PRODUCT_TOOLS[project.slug]} year={PRODUCT_YEAR[project.slug] ?? '2026'} media={project.cover} poster={PRODUCT_POSTER[project.slug]} logo={productLogos[project.slug]}
            link={project.externalUrl
              ? { href: project.externalUrl, external: true, label: `${title}: visit the live website (opens in a new tab)` }
              : { href: `/work/${project.slug}`, onOpen: () => onProductOpen(project.slug), label: `${title}: open case study` }} />
        })}
      </div>}

      {mode === 'branding' && <div className="pj-grid" id="branding-anchor">
        {brandingIndex.map(project => {
          const title = titleCase(project.title)
          return <ProjectCard key={project.id} title={title} tags={splitTags(project.descriptor)} media={project.cover} logo={brandLogos[project.slug]}
            link={{ href: `/branding/${project.slug}`, onOpen: () => onBrandOpen(project.slug), label: `${title}: open case study` }} />
        })}
      </div>}

      {mode === 'lab' && (labExperiments.length
        ? <div className="pj-masonry" id="lab-anchor">
          {labExperiments.map(experiment => <TileCard key={experiment.slug} title={titleCase(experiment.title)} tags={[...(experiment.badges ?? []), ...(experiment.aiTool ? [experiment.aiTool] : [])]} year={experiment.year} image={experiment.cover}
            label={`${titleCase(experiment.title)}: open interactive preview`} onOpen={trigger => onLabOpen(experiment, trigger)} />)}
        </div>
        : <p className="pj-empty">Experiments in progress. New builds will appear here.</p>)}

      {mode === 'sandbox' && <div className="pj-masonry" id="sandbox-anchor">
        {sandboxExplorations.map(item => <TileCard key={item.image} title={item.title} tags={[]} image={item.image} label={`View ${item.title} enlarged`} onOpen={trigger => onSandboxOpen(item, trigger)} />)}
      </div>}
    </div>
  </section>
}
