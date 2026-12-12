import { productCaseMeta } from '../../data/productCases'
import { hanyaCase } from '../../data/cases/hanya'
import { CaseStudyBody } from '../case/CaseStudy'
import { ProductCase, ProductCaseHero } from './ProductCase'

export function HanyaProductCase(_props: { onNext: (slug: string) => void }) {
  return <ProductCase className="pc-case-hanya" id="top">
    <ProductCaseHero meta={productCaseMeta.hanya} media={{ index: '01', title: 'Understanding', ratio: 'full', source: '/Hanya%20Product%20Files/01-hanya-understanding.mp4' }} />
    <CaseStudyBody content={hanyaCase} />
  </ProductCase>
}
