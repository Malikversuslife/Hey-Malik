import { productLogos } from '../../data/logos'
import { Icon } from '../Icon'
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import type { ProductCaseMediaData, ProductCaseMeta } from '../../data/productCases'
import { CaseActions } from '../shell/CaseActions'
import { PRODUCT_TAGS, PRODUCT_TOOLS } from '../projects/ProjectsPage'

// Uppercase source labels ("THE PRODUCT DECISION") read as sentence case, keeping acronyms intact.
const ACRONYMS = new Set(['AI', 'DID', 'VC', 'PDF', 'FX', 'UX', 'UI', '3D', 'KYC', 'MVP', 'API', 'iOS', 'OS', 'QR', 'SMS', 'NG', 'USD'])
export function sentenceCase(text: string): string {
  if (text !== text.toUpperCase()) return text
  return text.toLowerCase().split(/(\s+|\/|-)/).map((word, index) => {
    const upper = word.toUpperCase()
    if (ACRONYMS.has(upper)) return upper === 'IOS' ? 'iOS' : upper
    return index === 0 ? word.charAt(0).toUpperCase() + word.slice(1) : word
  }).join('').replace(/([.!?]\s+)(\p{Ll})/gu, (_, gap: string, letter: string) => gap + letter.toUpperCase())
}
export const displayTitle = (title: string) => title === title.toUpperCase() ? title.toLowerCase().replace(/(^|\s)\p{L}/gu, letter => letter.toUpperCase()) : title

/* =========================================================================
   PRODUCT CASE : shared primitives for the product case-study system.
   Composition stays per-case (editorial freedom); these are the building
   blocks Nomi / Hanya / Yousewire can reuse.
   ========================================================================= */

export function pad(value: string | number): string {
  const s = String(value)
  return s.length === 1 ? `0${s}` : s
}

export function ProductCase({ id, className = '', children, style }: { id?: string; className?: string; children: ReactNode; style?: CSSProperties }) {
  const rootRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const root = rootRef.current
    if (!root) return
    const targets = Array.from(root.querySelectorAll<HTMLElement>('.pc-reveal'))
    if (!targets.length) return
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in')
            io.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    )
    targets.forEach((t) => io.observe(t))
    return () => io.disconnect()
  }, [])

  return (
    <article ref={rootRef} id={id} className={`product-case ${className}`.trim()} style={style}>
      {children}
    </article>
  )
}

/* ------------------------------------------------------------------ HERO */

function MetaRow({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="pc-meta-row">
      <dt>{label}</dt>
      <dd>{value}</dd>
    </div>
  )
}

// Short header facts in the reference's style; the full role and scope stay in "My role".
const HEADER_FACTS: Record<string, { role: string; scope: string; platform: string; projectType: string }> = {
  prima: { role: 'Product Designer', scope: 'Product, UX/UI, AI prototype', platform: 'Merchant web app', projectType: 'Concept' },
  nomi: { role: 'Product Designer & Design Engineer', scope: 'Product, UX, AI, design system', platform: 'Responsive web app', projectType: 'Production build' },
  hanya: { role: 'Product Designer & Design Engineer', scope: 'Product, UX, safety, front-end', platform: 'Responsive web app', projectType: 'MVP' },
  yousewire: { role: 'Product Designer', scope: 'Product, UX/UI, design system', platform: 'Responsive web app', projectType: 'Live product' },
  'anansi-gallery': { role: 'Experience Designer & Design Engineer', scope: 'Product, 3D experience, front-end', platform: 'Web + 3D gallery', projectType: 'Interactive demo' },
  roomwise: { role: 'Product Designer', scope: 'Product, UX/UI, design system', platform: 'iOS & Android', projectType: 'Pre-launch concept' },
  'finlancer-app': { role: 'Product & Brand Designer', scope: 'Product, UX/UI, brand', platform: 'iOS app', projectType: 'Pre-launch' }
}

export function ProductCaseHero({ meta, media }: { meta: ProductCaseMeta; media: ProductCaseMediaData }) {
  const title = displayTitle(meta.title)
  const tags = (PRODUCT_TAGS[meta.slug] ?? meta.discipline).split(/\s*[·/]\s*/).filter(Boolean)
  return (
    <header className="pc-hero">
      <CaseActions liveUrl={meta.prototypeUrl} liveLabel={meta.prototypeLabel?.toLowerCase().includes('prototype') ? 'Prototype' : 'Live site'} title={title} text={meta.descriptor} />
      <div className="pc-hero-opening">
        <span className="pc-project-icon" aria-hidden="true">{productLogos[meta.slug] ? <img src={productLogos[meta.slug]} alt="" decoding="async" /> : title.charAt(0)}</span>
        <div className="pc-hero-heading">
          <h1 className="pc-hero-title" id="project-title">{title}</h1>
          <span className="pc-hero-chips">{tags.map(tag => <span className="pc-hero-chip" key={tag}>{tag}</span>)}{(PRODUCT_TOOLS[meta.slug] ?? []).map(tool => <span className="pc-hero-chip is-tool" key={`tool-${tool}`}>{tool}</span>)}</span>
        </div>
        <span className="pc-hero-year">{meta.year}</span>
      </div>
      <p className="pc-hero-descriptor">{meta.descriptor}</p>
      <dl className="pc-meta">
        <MetaRow label="Role" value={(HEADER_FACTS[meta.slug] ?? meta).role} />
        <MetaRow label="Scope" value={(HEADER_FACTS[meta.slug] ?? meta).scope} />
        <MetaRow label="Platform" value={(HEADER_FACTS[meta.slug] ?? meta).platform} />
        <MetaRow label="Type" value={(HEADER_FACTS[meta.slug] ?? meta).projectType} />
      </dl>
      <div className="pc-hero-media">
        <ProductCaseMedia media={media} priority />
      </div>
    </header>
  )
}

/* ---------------------------------------------------------------- SECTIONS */

export function ProductCaseSticky({ children }: { children: ReactNode }) {
  return (
    <aside className="pc-sticky" aria-label="Design note">
      <span className="pc-sticky-label">Design note</span>
      <p>{children}</p>
    </aside>
  )
}
export function ProductCaseNote({ label, children }: { label?: ReactNode; children: ReactNode }) {
  return (
    <aside className="pc-note pc-reveal">
      {label != null && <span className="pc-note-label">{typeof label === 'string' ? sentenceCase(label) : label}</span>}
      <p className="pc-note-copy">{children}</p>
    </aside>
  )
}

/* --------------------------------------------------------------- DECISION */

function ProductCaseMedia({ media, className = '', priority = false }: { media: ProductCaseMediaData; className?: string; priority?: boolean }) {
  const ratio = media.ratio ?? 'wide'
  const isImage = !!media.source && /\.(?:avif|gif|jpe?g|png|svg|webp)(?:[?#].*)?$/i.test(media.source)
  const poster = media.poster ?? media.source?.replace(/\.(?:mp4|webm|mov)(?=([?#]|$))/i, '.jpg')
  const frameRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const playWhenReadyRef = useRef(false)
  const [shouldLoadVideo, setShouldLoadVideo] = useState(priority)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const frame = frameRef.current
    if (isImage || !media.source || shouldLoadVideo || !frame) return
    if (!('IntersectionObserver' in window)) {
      setShouldLoadVideo(true)
      return
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      setShouldLoadVideo(true)
      observer.disconnect()
    }, { rootMargin: '480px 0px' })
    observer.observe(frame)
    return () => observer.disconnect()
  }, [isImage, media.source, shouldLoadVideo])

  useEffect(() => {
    if (!shouldLoadVideo || !playWhenReadyRef.current) return
    playWhenReadyRef.current = false
    videoRef.current?.play().catch(() => undefined)
  }, [shouldLoadVideo])

  const togglePlayback = () => {
    const video = videoRef.current
    if (!video) return
    if (!shouldLoadVideo) {
      playWhenReadyRef.current = true
      setShouldLoadVideo(true)
      return
    }
    if (video.paused) video.play().catch(() => undefined)
    else video.pause()
  }
  return (
    <figure className={`pc-media pc-media-${ratio} pc-reveal ${className}`.trim()} role="group" aria-label={media.title}>
      <div ref={frameRef} className="pc-media-frame">
        {isImage ? <img src={media.source} alt={media.caption ?? media.title} loading={priority ? 'eager' : 'lazy'} decoding="async" fetchPriority={priority ? 'high' : 'low'} /> : media.source ? <>
          <video ref={videoRef} src={shouldLoadVideo ? media.source : undefined} poster={poster} controls playsInline preload={shouldLoadVideo ? 'metadata' : 'none'} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={() => setPlaying(false)} />
          {!playing && <button type="button" className="pc-video-play" onClick={togglePlayback} aria-label={`Play ${media.title}`}><Icon name="play" /></button>}
        </> : <>
          <div className="pc-media-grid" />
          <div className="pc-media-corner" />
          <div className="pc-media-watermark">M/</div>
          <div className="pc-media-caption">
            <span className="pc-media-title">{media.title}</span>
            {media.caption && <span className="pc-media-caption-line">{media.caption}</span>}
          </div>
          <div className="pc-media-foot">
            <span className="pc-label">MEDIA {pad(media.index)}</span>
            <span className="pc-media-pending">REAL PRODUCT CAPTURE PENDING</span>
          </div>
        </>}
      </div>
      {media.note && <figcaption className="pc-media-note">{media.note}</figcaption>}
    </figure>
  )
}

export type PcTone = 'ok' | 'warn' | 'danger' | 'muted'

export function ProductCaseCompare({
  left,
  right,
  label = 'COMPARISON',
  className = ''
}: {
  left: { label: string; heading: string; items: string[]; outcome: string; tone?: PcTone }
  right: { label: string; heading: string; items: string[]; outcome: string; tone?: PcTone }
  label?: string
  className?: string
}) {
  return (
    <div className={`pc-compare pc-reveal ${className}`.trim()}>
      <span className="pc-label">{sentenceCase(label)}</span>
      <div className="pc-compare-cols">
        <div className={`pc-compare-col pc-tone-${left.tone ?? 'muted'}`}>
          <h3>{sentenceCase(left.heading)}</h3>
          <p className="pc-compare-label">{sentenceCase(left.label)}</p>
          <ul>
            {left.items.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
          <p className="pc-compare-outcome">{sentenceCase(left.outcome)}</p>
        </div>
        <div className={`pc-compare-col pc-tone-${right.tone ?? 'muted'}`}>
          <h3>{sentenceCase(right.heading)}</h3>
          <p className="pc-compare-label">{sentenceCase(right.label)}</p>
          <ul>
            {right.items.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
          <p className="pc-compare-outcome">{sentenceCase(right.outcome)}</p>
        </div>
      </div>
    </div>
  )
}

