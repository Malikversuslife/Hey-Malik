import { productCaseMeta } from '../../data/productCases'
import { yousewireCase } from '../../data/cases/yousewire'
import { CaseStudyBody } from '../case/CaseStudy'
import { ProductCase, ProductCaseHero } from './ProductCase'

export function YousewireProductCase(_props: { onNext: (slug: string) => void }) {
  return <ProductCase className="pc-case-yousewire" id="top">
    <ProductCaseHero meta={productCaseMeta.yousewire} media={{ index: '01', title: 'Primary product view', ratio: 'full', source: '/Yousewire%20Product%20Files/01-primary-product-view.mp4' }} />
    <CaseStudyBody content={yousewireCase} />
  </ProductCase>
}
