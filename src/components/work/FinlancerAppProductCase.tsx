import { productCaseMeta } from '../../data/productCases'
import { finlancerAppCase } from '../../data/cases/finlancer-app'
import { CaseStudyBody } from '../case/CaseStudy'
import { ProductCase, ProductCaseHero } from './ProductCase'

export function FinlancerAppProductCase(_props: { onNext: (slug: string) => void }) {
  return <ProductCase className="pc-case-finlancer-app" id="top">
    <ProductCaseHero meta={productCaseMeta['finlancer-app']} media={{ index: '01', title: 'Home, income and intelligence', ratio: 'full', source: '/finlancer-app/01-cover.png' }} />
    <CaseStudyBody content={finlancerAppCase} />
  </ProductCase>
}
