import type { CaseStudyContent } from '../../components/case/CaseStudy'
import { productCaseMeta } from '../productCases'
import { roleFrom } from './shared'

const ROOT = '/Hanya%20Product%20Files/'
const META = productCaseMeta.hanya

export const hanyaCase: CaseStudyContent = {
  slug: 'hanya',
  overview: {
    statement: 'One conversation. One clearer next step.',
    body: [META.intro, 'Hanya was designed around natural language first, progressive understanding, safety before completion, and guidance rather than diagnosis.'],
  },
  problem: {
    statement: 'People describe symptoms. Healthcare systems ask them to choose services.',
    body: ['The gap is the question between those two moments: what kind of care do I actually need? Intake flows that repeat the same questions, or jump straight to a provider list, leave people to make that judgement alone.'],
  },
  role: roleFrom(META.role, META.scope),
  decisions: [
    {
      title: 'Three decisions, not a long intake',
      statement: 'Reduce the experience to understanding, next step, and find care.',
      body: ['A visible three-stage progress gives the conversation a shape. People always know where they are and what is left.'],
    },
    {
      title: 'Structured underneath',
      statement: 'The conversation feels natural, but the system knows what it still needs.',
      body: ['Natural language is translated into structured context. Hanya tracks what is known, what is missing and the next useful question instead of repeating a fixed intake pattern.'],
    },
    {
      title: 'The AI boundary',
      statement: 'The AI was not allowed to own the safety decision.',
      body: ['The model assists interpretation. A deterministic Hanya engine controls context accumulation, safety rules, missing fields, pathway selection and provider matching.'],
    },
    {
      title: 'Safety interrupts the journey',
      statement: 'When safety becomes the priority, secondary decisions disappear.',
      flow: {
        label: 'Where the AI stops and the rules decide',
        kind: 'branch',
        steps: [
          { title: 'Describe the concern', actor: 'Person', copy: 'In their own words, not a list of services.' },
          { title: 'Interpret', actor: 'AI', copy: 'Natural language becomes structured context.' },
          { title: 'Follow up', actor: 'Engine', copy: 'Ask only for what is still missing.' },
          { title: 'Safety rules', actor: 'Engine', highlight: true, copy: 'Deterministic checks for emergency patterns.' },
        ],
        outcomes: [
          { title: 'Emergency', tone: 'danger', copy: 'One instruction to seek emergency care. Provider browsing is removed.' },
          { title: 'Guidance', tone: 'ok', copy: 'A recommended type of care, then Find Care with that context.' },
        ],
      },
      body: ['Potential emergency patterns interrupt the normal flow with a clear instruction to seek emergency care, and provider browsing is removed, because Hanya cannot determine or rule out a medical emergency.'],
      note: { sticky: true, text: 'When safety interrupts the journey, secondary choices disappear. The next action needs to be unmistakable.' },
    },
    {
      title: 'From guidance to care',
      statement: 'Direction without presenting a diagnosis.',
      body: ['Recommended care type, location, availability, consultation cost, insurance compatibility and match reason carry into Find Care, so provider search begins with context the person has already given.'],
    },
  ],
  outcome: {
    statement: 'A working MVP that does not depend on live AI to be safe.',
    body: ['Mock and OpenAI-ready modes share the same context structure, safety engine and pathway logic, so the interpretation layer can change without touching the safety and navigation architecture.'],
    points: ['263 tests passing across 13 test files.', 'TypeScript and the production build passing in the documented MVP.'],
  },
  reflection: {
    statement: 'Designing AI products is deciding what the model is responsible for.',
    body: ['The real design questions became: what should the model own, which decisions need deterministic control, how should the system show what it understands, and what happens when the AI service is unavailable?'],
  },
  media: [
    { src: `${ROOT}02-three-stage-progress.mp4`, layout: 'half', title: 'Three-stage progress, desktop', caption: 'Understanding, next step and find care stay visible throughout the conversation.' },
    { src: `${ROOT}02-three-stage-progress-mobile.mp4`, layout: 'half', title: 'Three-stage progress, mobile', caption: 'The same structure compressed for a small screen.' },
    { src: `${ROOT}03-initial-concern.mp4`, layout: 'half', title: 'Initial concern', caption: 'People start in their own words rather than choosing from a list of services.' },
    { src: `${ROOT}04-contextual-follow-up.mp4`, layout: 'half', title: 'Contextual follow-up', caption: 'Each question targets what Hanya still needs to know.' },
    { src: `${ROOT}05-emergency-interruption.mp4`, title: 'Emergency interruption', caption: 'A potential emergency replaces the journey with one unmistakable instruction.' },
    { src: `${ROOT}06-conversation-guidance.mp4`, title: 'Guidance', caption: 'A recommended type of care, explained from what the person shared.' },
    { src: `${ROOT}07-find-care-results.mp4`, layout: 'half', title: 'Find Care results', caption: 'Providers matched on care type, location, cost and insurance.' },
    { src: `${ROOT}08-provider-detail.mp4`, layout: 'half', title: 'Provider detail', caption: 'Each match shows why it was recommended.' },
    { src: `${ROOT}09-complete-journey.mp4`, title: 'The complete journey', caption: 'From a first description of symptoms to a chosen provider.' },
  ],
}
