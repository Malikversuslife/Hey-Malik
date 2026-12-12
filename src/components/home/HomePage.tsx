import './home.css'
import { HeroScene } from './HeroScene'

// Landing view: a fixed-height composition (no scrolling) with the hero visual filling the remaining space.
export function HomePage() {
  return <section className="hm-page" aria-labelledby="hm-title">
    <div className="hm-copy">
      <h2 id="hm-title" className="hm-title">Product Designer <span>&amp;</span> Brand Designer</h2>
      <p className="hm-lead">I design and build digital products end to end, <strong>from discovery to production-ready prototypes.</strong> I also build visual identities that stay coherent across product, campaign, print and digital.</p>
      <p className="hm-meta">Lagos, Nigeria · Open to full-time remote roles</p>
    </div>
    <div className="hm-visual" aria-hidden="true">
      <HeroScene />
    </div>
  </section>
}
