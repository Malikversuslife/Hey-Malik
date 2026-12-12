import { useState } from 'react'
import { Segmented } from '../shell/Segmented'
import { GitHubActivity } from './GitHubActivity'
import '../projects/projects.css'
import './toolkit.css'

const PROCESS = [
  ['Understand', 'Map the problem, people, context and constraints.'],
  ['Simplify', 'Reduce complexity without removing what matters.'],
  ['Prototype', 'Make assumptions tangible enough to test.'],
  ['Evaluate', 'Observe what works, what fails and what remains unclear.'],
  ['Refine', 'Improve behaviour, clarity and implementation.'],
  ['Ship', 'Move the work into reality and learn from use.']
] as const

const SKILLS = [
  { title: 'Product design', items: ['Product strategy', 'UX architecture', 'Interaction design', 'UI design', 'Design systems', 'Prototyping', 'Design QA'] },
  { title: 'Brand & visual', items: ['Brand identity', 'Visual direction', 'Art direction', 'Campaign design', 'Packaging', 'Illustration', 'Motion & digital content'] },
  { title: 'Build', items: ['HTML', 'CSS', 'Production-ready prototypes', 'React collaboration', 'Framer', 'Webflow', 'Shopify'] },
  { title: 'AI', items: ['AI product design', 'Prompt systems', 'Agent workflows', 'Evaluation thinking', 'Responsible AI patterns', 'AI-assisted prototyping'] },
  { title: 'Domains', items: ['Fintech', 'SaaS', 'E-commerce', 'Education', 'Healthcare', 'Web3'] }
] as const

// Tool marks. Black ("ink") marks are inverted in the dark theme so they stay visible.
const TOOL_LOGOS = {
  figma: { name: 'Figma', src: '/tool-logos/figma.svg' },
  photoshop: { name: 'Photoshop', src: '/tool-logos/photoshop.svg' },
  illustrator: { name: 'Illustrator', src: '/tool-logos/illustrator.svg' },
  html: { name: 'HTML', src: '/tool-logos/html.svg' },
  css: { name: 'CSS', src: '/tool-logos/css.svg' },
  framer: { name: 'Framer', src: '/tool-logos/framer.svg', ink: true },
  lovable: { name: 'Lovable', src: '/tool-logos/lovable.ico' },
  claude: { name: 'Claude', src: '/tool-logos/claude.svg' },
  openai: { name: 'OpenAI', src: '/openai-logo.svg', ink: true },
  webflow: { name: 'Webflow', src: '/tool-logos/webflow.svg' },
  shopify: { name: 'Shopify', src: '/tool-logos/shopify.svg' },
  miro: { name: 'Miro', src: '/tool-logos/miro.svg', ink: true },
  notion: { name: 'Notion', src: '/tool-logos/notion.svg', ink: true }
} as const
type ToolLogo = keyof typeof TOOL_LOGOS

const TOOLS: { title: string; items: [name: string, text: string, category: string, logos: ToolLogo[]][] }[] = [
  { title: 'Design and brand', items: [
    ['Figma + Figma Make', 'Interface design, visual systems and exploratory product concepts', 'Design', ['figma']],
    ['Photoshop + Illustrator', 'Image making, illustration and precise identity assets', 'Brand', ['photoshop', 'illustrator']]
  ] },
  { title: 'Build and prototype', items: [
    ['HTML + CSS', 'Working interfaces that bring decisions closer to the final experience', 'Build', ['html', 'css']],
    ['Framer + Lovable', 'Rapid ways to make an idea tangible and test its flow', 'Prototype', ['framer', 'lovable']],
    ['Claude + Codex', 'AI-assisted development and iteration on working interfaces', 'Build', ['claude', 'openai']],
    ['Webflow + Shopify', 'Building and refining branded web and commerce experiences', 'Publish', ['webflow', 'shopify']]
  ] },
  { title: 'Think and organise', items: [
    ['ChatGPT', 'A partner for exploring possibilities and pressure-testing ideas', 'Think', ['openai']],
    ['FigJam + Miro + Notion', 'Mapping systems, collaborating and keeping decisions visible', 'Organise', ['figma', 'miro', 'notion']]
  ] }
]

const PRINCIPLES = [
  ['Trust & explainability', 'Make enough of a system visible for people to make informed decisions.'],
  ['Systems thinking', 'Look for relationships, constraints and effects beyond a single screen.'],
  ['Human-centred AI', 'Use intelligence to support judgement, keeping meaningful decisions with people.'],
  ['Privacy & identity', 'Treat what people share about themselves as a responsibility, not an input.'],
  ['Financial inclusion', 'Make complex financial experiences clearer and more accessible.'],
  ['Design to build', 'Let implementation sharpen the design and expose assumptions early.']
] as const

type UseTab = 'skills' | 'tools' | 'principles'
const USE_TABS: { value: UseTab; label: string }[] = [
  { value: 'skills', label: 'Skills' },
  { value: 'tools', label: 'Tools' },
  { value: 'principles', label: 'Principles' }
]

export function ToolkitPage() {
  const [tab, setTab] = useState<UseTab>('skills')
  return <div className="tk-page" id="toolkit">
    <div className="pj-head"><h2>Toolkit</h2></div>

    <section className="tk-section" aria-labelledby="tk-activity-title">
      <h3 className="tk-label" id="tk-activity-title">Activity</h3>
      <GitHubActivity />
    </section>

    <section className="tk-section" aria-labelledby="tk-process-title">
      <h3 className="tk-label" id="tk-process-title">How I work</h3>
      <ol className="tk-process">
        {PROCESS.map(([title, text], index) => <li key={title}>
          <span className="tk-step">{String(index + 1).padStart(2, '0')}</span>
          <strong>{title}</strong>
          <p>{text}</p>
        </li>)}
      </ol>
    </section>

    <section className="tk-section" aria-labelledby="tk-use-title">
      <h3 className="tk-label" id="tk-use-title">What I use</h3>
      <div className="tk-use">
        <Segmented tabs={USE_TABS} value={tab} onChange={setTab} label="Toolkit categories" idPrefix="tk" />
        <div role="tabpanel" id={`tk-panel-${tab}`} aria-labelledby={`tk-${tab}`} key={tab} className="tk-panel">
          {tab === 'skills' && <div className="tk-grid">
            {SKILLS.map(group => <div className="tk-group" key={group.title}>
              <span className="tk-group-title">{group.title}</span>
              <div className="tk-chips">{group.items.map(item => <span className="pj-chip" key={item}>{item}</span>)}</div>
            </div>)}
          </div>}
          {tab === 'tools' && TOOLS.map(group => <div className="tk-group" key={group.title}>
            <span className="tk-group-title">{group.title}</span>
            <ul className="tk-rows">
              {group.items.map(([name, text, category, logos]) => <li key={name}>
                <span className="tk-logos" aria-hidden="true">{logos.map(key => {
                  const logo: { src: string; ink?: boolean } = TOOL_LOGOS[key]
                  return <span className="tk-logo" key={key}><img src={logo.src} alt="" className={logo.ink ? 'is-ink' : undefined} loading="lazy" /></span>
                })}</span>
                <span className="tk-row-text"><span className="tk-row-title">{name}<span className="pj-chip">{category}</span></span><small>{text}</small></span>
              </li>)}
            </ul>
          </div>)}
          {tab === 'principles' && <ul className="tk-rows">
            {PRINCIPLES.map(([title, text], index) => <li key={title}>
              <span className="tk-tile is-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              <span className="tk-row-text"><span className="tk-row-title">{title}</span><small>{text}</small></span>
            </li>)}
          </ul>}
        </div>
      </div>
    </section>
  </div>
}
