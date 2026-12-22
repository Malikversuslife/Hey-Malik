import { Icon } from '../Icon'
import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { CaseFlowDiagram, type CaseFlow } from './CaseFlow'
import { CaseNavMap, type CaseNavMapData } from './CaseNavMap'
import { ProductCaseCompare, ProductCaseNote, ProductCaseSticky } from '../work/ProductCase'

/*
 * One structure for every case study:
 * Overview → The problem → My role → Key decisions → Outcome → Reflection → Gallery.
 * Sections without content are left out rather than padded.
 */

type Tone = 'ok' | 'warn' | 'danger' | 'muted'

export type CaseNote = { text: string; label?: string; sticky?: boolean }
export type CaseLink = { label: string; url: string }

export type CaseBlock = {
  statement?: string
  question?: string
  body?: string[]
  points?: string[]
  note?: CaseNote
  links?: CaseLink[]
}

export type CaseCompare = {
  label: string
  left: { label: string; heading: string; items: string[]; outcome: string; tone?: Tone }
  right: { label: string; heading: string; items: string[]; outcome: string; tone?: Tone }
}

export type CaseDecision = CaseBlock & {
  title: string
  flow?: CaseFlow
  map?: CaseNavMapData
  compare?: CaseCompare
  /** Shown large inside the decision, in order. 'half' items sit two to a row. */
  media?: CaseMediaItem[]
}

export type CaseMediaItem = {
  src: string
  /** Smaller copy of a still, used on narrow screens. */
  small?: string
  poster?: string
  title: string
  caption: string
  layout?: 'full' | 'half'
}

export type CaseStudyContent = {
  slug: string
  overview: CaseBlock
  problem: CaseBlock
  role: CaseBlock
  decisions: CaseDecision[]
  outcome?: CaseBlock
  reflection?: CaseBlock
  media: CaseMediaItem[]
}

function BlockContent({ block }: { block: CaseBlock }) {
  return <>
    {block.statement && <p className="pc-statement">{block.statement}</p>}
    {block.body?.map(paragraph => <p className="pc-copy" key={paragraph}>{paragraph}</p>)}
    {block.question && <p className="pc-pull">{block.question}</p>}
    {block.points && block.points.length > 0 && <ul className="pc-case-list">{block.points.map(point => <li key={point}>{point}</li>)}</ul>}
    {block.note && (block.note.sticky
      ? <ProductCaseSticky>{block.note.text}</ProductCaseSticky>
      : <ProductCaseNote label={block.note.label ?? 'Note'}>{block.note.text}</ProductCaseNote>)}
    {block.links && block.links.length > 0 && <div className="cs-links">{block.links.map(link =>
      <a className="cs-link" key={link.url} href={link.url} target="_blank" rel="noreferrer">{link.label}<Icon name="arrowUpRight" /></a>)}</div>}
  </>
}

function Section({ id, label, block }: { id: string; label: string; block?: CaseBlock }) {
  if (!block) return null
  return <section className="pc-section" id={id}>
    <h2 className="pc-section-label">{label}</h2>
    <div className="pc-section-body"><BlockContent block={block} /></div>
  </section>
}

function Decisions({ id, decisions }: { id: string; decisions: CaseDecision[] }) {
  if (!decisions.length) return null
  return <section className="pc-section" id={id}>
    <h2 className="pc-section-label">Key decisions</h2>
    <ol className="cs-decisions">
      {decisions.map(decision => <li className="cs-decision" key={decision.title}>
        <div className="pc-section-body cs-decision-body">
          <h3 className="cs-decision-title">{decision.title}</h3>
          <BlockContent block={{ statement: decision.statement, body: decision.body, question: decision.question }} />
          {decision.flow && <CaseFlowDiagram flow={decision.flow} />}
          {decision.map && <CaseNavMap map={decision.map} />}
          {decision.compare && <ProductCaseCompare label={decision.compare.label} left={decision.compare.left} right={decision.compare.right} />}
          {decision.media && <Figures media={decision.media} />}
          <BlockContent block={{ points: decision.points, note: decision.note, links: decision.links }} />
        </div>
      </li>)}
    </ol>
  </section>
}

const isImage = (src: string) => /\.(?:avif|gif|jpe?g|png|svg|webp)(?:[?#].*)?$/i.test(src)
const posterOf = (item: CaseMediaItem) => item.poster ?? (isImage(item.src) ? item.src : item.src.replace(/\.(?:mp4|webm|mov)(?=([?#]|$))/i, '.jpg'))

function Lightbox({ media, index, onIndex, onClose }: { media: CaseMediaItem[]; index: number; onIndex: (index: number) => void; onClose: () => void }) {
  const item = media[index]
  const closeRef = useRef<HTMLButtonElement>(null)
  const step = useCallback((delta: number) => onIndex((index + delta + media.length) % media.length), [index, media.length, onIndex])
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    return () => previous?.focus()
  }, [])
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      else if (event.key === 'ArrowRight') step(1)
      else if (event.key === 'ArrowLeft') step(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose, step])
  return createPortal(<div className="cs-lightbox" role="dialog" aria-modal="true" aria-label={item.title} onClick={event => { if (event.target === event.currentTarget) onClose() }}>
    <div className="cs-lightbox-top">
      <span className="cs-lightbox-count">{index + 1} / {media.length}</span>
      <button ref={closeRef} type="button" className="cs-lightbox-button" onClick={onClose} aria-label="Close"><Icon name="close" /></button>
    </div>
    <div className="cs-lightbox-stage" onClick={event => { if (event.target === event.currentTarget) onClose() }}>
      {media.length > 1 && <button type="button" className="cs-lightbox-button cs-lightbox-prev" onClick={() => step(-1)} aria-label="Previous"><Icon name="chevronLeft" /></button>}
      {isImage(item.src)
        ? <img key={item.src} className="cs-lightbox-media" src={item.src} alt={item.title} />
        : <video key={item.src} className="cs-lightbox-media" src={item.src} poster={posterOf(item)} controls autoPlay playsInline />}
      {media.length > 1 && <button type="button" className="cs-lightbox-button cs-lightbox-next" onClick={() => step(1)} aria-label="Next"><Icon name="chevronRight" /></button>}
    </div>
    <div className="cs-lightbox-copy">
      <h3>{item.title}</h3>
      {item.caption && <p>{item.caption}</p>}
    </div>
  </div>, document.body)
}

export function Figures({ media }: { media: CaseMediaItem[] }) {
  const [open, setOpen] = useState<number | null>(null)
  return <div className="cs-figures">
    {media.map((item, index) => <figure className="cs-figure" data-layout={item.layout ?? 'full'} key={item.src}>
      <button type="button" className="cs-figure-button" onClick={() => setOpen(index)} aria-label={`Open ${item.title}`}>
        <img src={item.src} srcSet={item.small ? `${item.small} 1000w, ${item.src} 2000w` : undefined}
          sizes={item.small ? (item.layout === 'half' ? '(max-width: 639px) 100vw, 390px' : '(max-width: 767px) 100vw, 780px') : undefined}
          alt="" loading="lazy" decoding="async" />
      </button>
      <figcaption className="cs-media-caption">{item.caption || item.title}</figcaption>
    </figure>)}
    {open !== null && <Lightbox media={media} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />}
  </div>
}

function Gallery({ id, media }: { id: string; media: CaseMediaItem[] }) {
  const stripRef = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState<number | null>(null)
  const [edges, setEdges] = useState({ start: true, end: false })
  const updateEdges = useCallback(() => {
    const strip = stripRef.current
    if (!strip) return
    setEdges({ start: strip.scrollLeft < 4, end: strip.scrollLeft + strip.clientWidth > strip.scrollWidth - 4 })
  }, [])
  useEffect(() => {
    updateEdges()
    window.addEventListener('resize', updateEdges)
    return () => window.removeEventListener('resize', updateEdges)
  }, [updateEdges])
  const scrollBy = (direction: number) => stripRef.current?.scrollBy({ left: direction * stripRef.current.clientWidth * 0.8, behavior: 'smooth' })
  if (!media.length) return null
  return <section className="pc-section" id={id}>
    <div className="cs-gallery-head">
      <h2 className="pc-section-label">Gallery</h2>
      <div className="cs-gallery-nav">
        <button type="button" className="cs-gallery-arrow" onClick={() => scrollBy(-1)} disabled={edges.start} aria-label="Scroll gallery back"><Icon name="chevronLeft" /></button>
        <button type="button" className="cs-gallery-arrow" onClick={() => scrollBy(1)} disabled={edges.end} aria-label="Scroll gallery forward"><Icon name="chevronRight" /></button>
      </div>
    </div>
    <div className="cs-strip" ref={stripRef} onScroll={updateEdges}>
      {media.map((item, index) => <figure className="cs-strip-item" key={`${item.src}-${index}`}>
        <button type="button" className="cs-strip-thumb" onClick={() => setOpen(index)} aria-label={`Open ${item.title}`}>
          <img src={posterOf(item)} alt="" loading="lazy" decoding="async" onLoad={updateEdges} />
          {!isImage(item.src) && <span className="cs-strip-play" aria-hidden="true"><Icon name="play" /></span>}
        </button>
        <figcaption className="cs-media-copy">
          <h3 className="cs-media-title">{item.title}</h3>
          <p className="cs-media-caption">{item.caption}</p>
        </figcaption>
      </figure>)}
    </div>
    {open !== null && <Lightbox media={media} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />}
  </section>
}

export function CaseStudyBody({ content }: { content: CaseStudyContent }) {
  const id = (part: string) => `${content.slug}-${part}`
  return <>
    <Section id={id('overview')} label="Overview" block={content.overview} />
    <Section id={id('problem')} label="The problem" block={content.problem} />
    <Section id={id('role')} label="My role" block={content.role} />
    <Decisions id={id('decisions')} decisions={content.decisions} />
    <Section id={id('outcome')} label="Outcome" block={content.outcome} />
    <Section id={id('reflection')} label="Reflection" block={content.reflection} />
    <Gallery id={id('gallery')} media={content.media} />
  </>
}
