import { productCaseMeta } from '../../data/productCases'
import { nomiCase } from '../../data/cases/nomi'
import { CaseStudyBody } from '../case/CaseStudy'
import { ProductCase, ProductCaseHero } from './ProductCase'

const META = productCaseMeta.nomi

export function NomiProductCase(_props: { onNext: (slug: string) => void }) {
  return <ProductCase className="pc-case-nomi" id="top">
    <ProductCaseHero meta={META} media={{ index: '01', title: 'Signed-in home', ratio: 'full', source: '/Nomi%20Product%20Files/01-signed-in-home.mp4' }} />
    <CaseStudyBody content={nomiCase} />
  </ProductCase>
}
