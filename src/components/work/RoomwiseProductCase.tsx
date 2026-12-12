import { productCaseMeta } from '../../data/productCases'
import { roomwiseCase } from '../../data/cases/roomwise'
import { CaseStudyBody } from '../case/CaseStudy'
import { ProductCase, ProductCaseHero } from './ProductCase'

export function RoomwiseProductCase(_props: { onNext: (slug: string) => void }) {
  return <ProductCase className="pc-case-roomwise" id="top">
    <ProductCaseHero meta={productCaseMeta.roomwise} media={{ index: '01', title: 'Listing, plan and 3D tour', ratio: 'full', source: '/roomwise/videos/roomwise-01-hero.mp4', poster: '/roomwise/videos/roomwise-01-hero.jpg' }} />
    <CaseStudyBody content={roomwiseCase} />
  </ProductCase>
}
