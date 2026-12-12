import { productCaseMeta } from '../../data/productCases'
import { primaCase } from '../../data/cases/prima'
import { CaseStudyBody } from '../case/CaseStudy'
import { ProductCase, ProductCaseHero } from './ProductCase'

export function PrimaProductCase(_props: { onNext: (slug: string) => void }) {
  return <ProductCase className="pc-case-prima" id="top">
    <ProductCaseHero meta={productCaseMeta.prima} media={{ index: '01', title: 'Operations dashboard', ratio: 'full', source: '/Prima Files/OPERATIONS DASHBOARD.mp4' }} />
    <CaseStudyBody content={primaCase} />
  </ProductCase>
}
