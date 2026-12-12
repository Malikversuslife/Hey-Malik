import { productCaseMeta } from '../../data/productCases'
import { anansiCase } from '../../data/cases/anansi'
import { CaseStudyBody } from '../case/CaseStudy'
import { ProductCase, ProductCaseHero } from './ProductCase'

export function AnansiProductCase(_props: { onNext: (slug: string) => void }) {
  return <ProductCase className="pc-case-anansi" id="top">
    <ProductCaseHero meta={productCaseMeta['anansi-gallery']} media={{ index: '01', title: 'A place for things that remain', ratio: 'full', source: '/Anansi%20Gallery%20Files/anansi-gallery-entry.mp4' }} />
    <CaseStudyBody content={anansiCase} />
  </ProductCase>
}
