import { useRef, useState } from 'react'
import { Icon } from '../Icon'
import { PageFooter } from '../shell/PageFooter'
import { portfolioPolaroids } from '../../data/polaroids'
import './about.css'

export type ExperienceRecord = [period: string, role: string, organization: string, location: string, responsibilities: string[]]

// Section ids are shared with the right panel ("On this page") and Ask Malik routes.
export const ABOUT_SECTIONS = [
  { id: 'about-overview', label: 'About me' },
  { id: 'about-background', label: 'Background' },
  { id: 'about-experience', label: 'Experience' },
  { id: 'about-leadership', label: 'Leadership & impact' },
  { id: 'about-offline', label: 'Beyond work' },
  { id: 'about-testimonials', label: 'Testimonials' },
  { id: 'about-together', label: 'Working together' }
]

const EVOLUTION = [
  ['Visual & brand design', 'Communication, composition, identity'],
  ['Product design', 'Behaviour, usability, user problems'],
  ['Product systems', 'Relationships, scale, complexity'],
  ['Design leadership', 'Critique, collaboration, decisions'],
  ['Design + build', 'Implementation, feasibility, iteration'],
  ['AI product design', 'Intelligent behaviour, trust, uncertainty, human judgement']
] as const

const IMPACT = [
  ['4,000+', 'users reached across the multi-product SaaS portfolio I help lead at Emerj.'],
  ['1,000+', 'visitors supported per PyCon Nigeria event through clearer discovery, ticketing, speaker and session journeys.'],
  ['1,000+', 'customers served by the Belsquared commerce experience I redesigned, from information architecture through handoff.'],
  ['1,000+', 'design interns mentored at HNG through structured critique, sprint reviews and implementation-ready decisions.']
] as const

const TESTIMONIALS = [
  { title: 'A reliable product designer that exceeds expectations', quote: "Malik is amazing to work with. He isn't only all about pushing pixels but also about the user's experience and solving real problems which is what a product should be about. He's also quick to respond and work on feedbacks if necessary. If you're looking for a reliable product designer that will exceed your expectations, he is the one.", author: 'Pleroma', role: 'Product designer & Illustrator' },
  { title: 'Thoughtful & open to feedback', quote: "I've had the opportunity to work with Malik, and one thing that stands out is how intentional he is with his work. He's thoughtful, open to feedback, and genuinely cares about building products that solve real problems. Beyond his design skills, he's someone who shows up for people and is always willing to help. I'd confidently recommend him to any team looking for a reliable product designer.", author: 'Zah', role: 'Design Engineer' },
  { title: 'Projects delivered right on time', quote: 'Malik consistently delivered projects on time and has since become our go-to person for everything from web design and development to content design. I highly recommend Malik.', author: 'Aisha Bello', role: 'Founder, Belsquared Inc.' },
  { title: 'Highly skilled, creative, and detail oriented', quote: 'Working with Malik was a pleasure. His expertise in UI/UX design is impressive. He designed high-performance projects like the PyCon Nigeria website, merchandise, and some other graphic design resources while ensuring a wonderful experience for visitors and the community. Highly skilled, creative, and detail-oriented. A true asset to any team.', author: 'Ichux', role: 'Director, Python Software Foundation, Nigeria' },
  { title: 'Very timely and meticulous', quote: 'Malik is well-knowledgeable at his work. He is very timely and meticulous. You will always be satisfied with his input and contributions.', author: 'Clinton Michael', role: 'Coordinator, T.C.U' }
] as const

const ORG_LOGOS: Record<string, string> = {
  'HNG TECH': '/partner-logos/hng.png',
  'PYTHON NIGERIA': '/partner-logos/pycon-nigeria.png',
  'BELSQUARED INC.': '/logos/belsquared-brand.webp',
  'SELF-EMPLOYED': '/favicon.png',
  'EMERJ LLC': '/logos/emerj.webp'
}

const SMALL_WORDS = new Set(['and', 'of', 'the', 'at'])
const titleCase = (text: string) => text.toLocaleLowerCase().split(/(\s+|\/|&)/).map((word, index) => {
  if (!word.trim() || word === '/' || word === '&') return word
  if (index > 0 && SMALL_WORDS.has(word)) return word
  if (/^(llc|inc\.?|hng)$/i.test(word)) return word.toUpperCase().replace('INC.', 'Inc.').replace('INC', 'Inc')
  return word.charAt(0).toLocaleUpperCase() + word.slice(1)
}).join('')
const formatPeriod = (period: string) => period.replace(/–/g, ' — ').split(' ').map(part => /^[A-Z]{3,}$/.test(part) ? part.charAt(0) + part.slice(1).toLowerCase() : part).join(' ')
const formatOrg = (org: string) => org === 'SELF-EMPLOYED' ? 'Self-employed' : org === 'EMERJ LLC' ? 'Emerj LLC' : org === 'HNG TECH' ? 'HNG Tech' : titleCase(org)

function PhotoDeck() {
  const [front, setFront] = useState(0)
  const [leaving, setLeaving] = useState(false)
  const count = portfolioPolaroids.length
  const next = () => {
    if (leaving) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setFront(value => (value + 1) % count); return }
    setLeaving(true)
    window.setTimeout(() => { setFront(value => (value + 1) % count); setLeaving(false) }, 320)
  }
  const visible = Array.from({ length: Math.min(5, count) }, (_, depth) => ({ depth, photo: portfolioPolaroids[(front + depth) % count] }))
  return <div className="ab-deck-wrap">
    <button type="button" className={`ab-deck${leaving ? ' is-leaving' : ''}`} onClick={next} aria-label={`Show the next photo (${front + 1} of ${count})`}>
      {visible.slice().reverse().map(({ depth, photo }) => <span className="ab-photo" data-depth={depth} key={photo.src} aria-hidden="true">
        <img src={photo.src} alt="" style={{ objectPosition: photo.position }} loading={depth < 2 ? 'eager' : 'lazy'} decoding="async" />
      </span>)}
    </button>
  </div>
}

function ExperienceList({ records }: { records: ExperienceRecord[] }) {
  const [open, setOpen] = useState<string | null>(null)
  return <ul className="ab-list">
    {records.map(([period, role, organization, location, responsibilities]) => {
      const key = `${period}-${organization}`
      const isOpen = open === key
      const logo = ORG_LOGOS[organization]
      return <li key={key} className={isOpen ? 'is-open' : undefined}>
        <button type="button" className="ab-row" aria-expanded={isOpen} aria-controls={`exp-${key}`} onClick={() => setOpen(isOpen ? null : key)}>
          {logo ? <img className="ab-logo" src={logo} alt="" /> : <span className="ab-logo is-monogram" aria-hidden="true">{formatOrg(organization).charAt(0)}</span>}
          <span className="ab-row-title"><span>{titleCase(role)}</span> <span className="ab-row-faint">at {formatOrg(organization)}</span></span>
          <span className="ab-row-period">{formatPeriod(period)}</span>
          <span className="ab-row-toggle" aria-hidden="true" />
        </button>
        <div className="ab-row-detail" id={`exp-${key}`} hidden={!isOpen}>
          <p>{location ? titleCase(location) : 'Remote'}</p>
          <ul>{responsibilities.map(item => <li key={item}>{item}</li>)}</ul>
        </div>
      </li>
    })}
  </ul>
}

function Testimonials() {
  const trackRef = useRef<HTMLDivElement>(null)
  const move = (direction: 1 | -1) => {
    const track = trackRef.current
    const card = track?.querySelector<HTMLElement>('.ab-quote')
    if (!track || !card) return
    track.scrollBy({ left: direction * (card.offsetWidth + 12), behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }
  return <>
    <div className="ab-quotes" ref={trackRef} tabIndex={0} aria-label="Testimonials, scroll horizontally">
      {TESTIMONIALS.map(item => <figure className="ab-quote" key={item.author}>
        <strong>{item.title}</strong>
        <blockquote>“{item.quote}”</blockquote>
        <figcaption><span className="ab-avatar" aria-hidden="true">{item.author.charAt(0)}</span><span><b>{item.author}</b><small>{item.role}</small></span></figcaption>
      </figure>)}
    </div>
    <div className="ab-quote-controls">
      <button type="button" className="ab-round" aria-label="Previous testimonial" onClick={() => move(-1)}><Icon name="arrowLeft" /></button>
      <button type="button" className="ab-round" aria-label="Next testimonial" onClick={() => move(1)}><Icon name="arrowRight" /></button>
    </div>
  </>
}

export function AboutPage({ experienceRecords }: { experienceRecords: ExperienceRecord[] }) {
  return <div className="ab-page" id="about">
    <h2 className="visually-hidden">About</h2>

    <section className="ab-intro" id="about-overview" aria-label="About me">
      <PhotoDeck />
      <div className="ab-intro-text">
        <p className="is-lead">Hi, I'm Temitayo Lawal Malik, a Product and Brand Designer who turns complex systems into clear, useful and memorable experiences.</p>
        <p>My practice began with brand design in 2018 and grew into product thinking, interaction, systems, prototyping and AI experiences.</p>
        <p>On one side, I shape how a brand looks, speaks and holds together across packaging, campaigns, print and digital spaces. On the other, I design how products behave, how people move through complexity, and how decisions become clearer through an interface.</p>
        <p>Both ask the same question: how do you turn an idea into a coherent experience people can understand and use?</p>
        <p className="ab-meta">Lagos, Nigeria · Open to full-time remote roles</p>
      </div>
    </section>

    <section className="ab-section" id="about-background" aria-labelledby="about-background-title">
      <h3 className="ab-label" id="about-background-title">Background</h3>
      <div className="ab-copy">
        <p>I didn't leave visual design behind. I kept adding new questions to it. Brand work taught me to pay attention to expression and consistency; product work pushed that attention toward behaviour, usability and the systems behind an experience.</p>
        <p>Since then I've worked across fintech, SaaS, e-commerce, education, healthcare and Web3, independently and with product teams, increasingly where design and implementation meet.</p>
      </div>
      <ol className="ab-list ab-steps" aria-label="How the practice expanded">
        {EVOLUTION.map(([stage, detail], index) => <li key={stage}><div className="ab-row is-static">
          <span className="ab-step">{String(index + 1).padStart(2, '0')}</span>
          <span className="ab-row-title"><span>{stage}</span></span>
          <span className="ab-row-period">{detail}</span>
        </div></li>)}
      </ol>
    </section>

    <section className="ab-section" id="about-experience" aria-labelledby="about-experience-title">
      <h3 className="ab-label" id="about-experience-title">Experience</h3>
      <ExperienceList records={experienceRecords} />
    </section>

    <section className="ab-section" id="about-leadership" aria-labelledby="about-leadership-title">
      <h3 className="ab-label" id="about-leadership-title">Leadership &amp; impact</h3>
      <div className="ab-stats">
        {IMPACT.map(([value, text]) => <div className="ab-stat" key={text}><strong>{value}</strong><p>{text}</p></div>)}
      </div>
      <div className="ab-copy">
        <p>I work as a hands-on player-coach: shaping product direction, presenting decisions to stakeholders, reviewing work, strengthening shared systems, and staying close enough to implementation to protect the experience through delivery.</p>
      </div>
    </section>

    <section className="ab-section" id="about-offline" aria-labelledby="about-offline-title">
      <h3 className="ab-label" id="about-offline-title">Beyond work</h3>
      <div className="ab-copy">
        <p>Outside client and product work, I'm a contemporary artist and digital illustrator. I keep a steady practice of visual exploration, writing, mentoring and building small experiments; the Lab and Sandbox give those curiosities somewhere to become tangible.</p>
        <p>When I get overstimulated, I touch grass: step away from the screen, spend time outside, and come back with a clearer head.</p>
      </div>
    </section>

    <section className="ab-section" id="about-testimonials" aria-labelledby="about-testimonials-title">
      <h3 className="ab-label" id="about-testimonials-title">Testimonials</h3>
      <Testimonials />
    </section>

    <PageFooter id="about-together" />
  </div>
}
