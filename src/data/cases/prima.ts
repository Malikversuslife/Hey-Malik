import type { CaseStudyContent } from '../../components/case/CaseStudy'
import { productCaseMeta } from '../productCases'
import { roleFrom } from './shared'

const ROOT = '/Prima Files/'
const META = productCaseMeta.prima

export const primaCase: CaseStudyContent = {
  slug: 'prima',
  overview: {
    statement: 'Making machine trust understandable to humans.',
    body: [
      'Prima explores a future where decentralized identity, Verifiable Credentials and digital currencies have become part of everyday retail payments, and what the merchant side of that future needs to look like.',
      META.intro,
    ],
  },
  problem: {
    statement: 'Verification was happening. Understanding wasn’t.',
    body: [
      'A customer can authorize a payment directly from a digital wallet, without the card infrastructure merchants rely on today. But a decentralized payment can fail for very different reasons: an expired credential, an invalid cryptographic proof, an unavailable issuer, a revoked credential, a replayed presentation, or unusual behaviour.',
      'Reducing all of that to a red FAILED status leaves the real question unanswered: what exactly failed, and what should I do next? A cashier needs a clear outcome, an operator needs to know what requires attention, and an investigator needs the evidence behind it.',
    ],
    question: 'Can I trust this transaction enough to accept it?',
  },
  role: roleFrom(META.role, META.scope),
  decisions: [
    {
      title: 'Separate verification from interpretation',
      statement: 'AI should help interpret deterministic evidence, not decide whether that evidence is valid.',
      body: ['If Prima used AI to decide whether cryptographic evidence was valid, the most important decision in the system would become probabilistic. So the system has two layers, and this decision fixes where probabilistic thinking is allowed to live.'],
      compare: {
        label: 'Two layers',
        left: { heading: 'Establishes what the evidence says', label: 'Deterministic verification', items: ['DID Resolution', 'Credential Proof', 'Issuer Information', 'Credential Status', 'Merchant Policy', 'Payment Authorization'], outcome: 'Verified / failed / indeterminate', tone: 'ok' },
        right: { heading: 'Helps humans understand what it means', label: 'AI-assisted investigation', items: ['Failure Explanation', 'Evidence Correlation', 'Probable Causes', 'Anomaly Interpretation', 'Recommended Actions'], outcome: 'Analysis / evidence / recommendation', tone: 'muted' },
      },
    },
    {
      title: 'Show where it failed',
      statement: 'A failed payment wasn’t enough. I needed to show where it failed.',
      flow: {
        label: 'One verification, three outcomes',
        kind: 'branch',
        steps: [
          { title: 'DID resolution', actor: 'Deterministic', copy: 'Resolve who issued the credential.' },
          { title: 'Credential proof', actor: 'Deterministic', copy: 'Check the cryptographic proof.' },
          { title: 'Issuer and status', actor: 'Deterministic', copy: 'Confirm the issuer and that the credential is still valid.' },
          { title: 'Merchant policy', actor: 'Deterministic', copy: 'Apply what this merchant accepts.' },
        ],
        outcomes: [
          { title: 'Verified', tone: 'ok', copy: 'Ready for the merchant to authorize settlement.' },
          { title: 'Failed', tone: 'danger', copy: 'An invalid proof blocks settlement. Replay shows where the chain broke.' },
          { title: 'Indeterminate', tone: 'warn', copy: 'An unavailable issuer holds the transaction for review.' },
        ],
      },
      body: ['Replay reconstructs a verification and highlights where the trust chain broke. Prima also separates failed from indeterminate: an invalid proof blocks settlement, while an unavailable issuer holds the transaction for review.'],
      note: { sticky: true, text: 'Instead of a generic failure message, Replay reconstructs the verification and highlights where the trust chain broke. “Failed” explained the outcome; Replay exposes the point of failure.' },
    },
    {
      title: 'AI explains, it doesn’t decide',
      statement: 'AI explains the evidence. It doesn’t decide the truth.',
      body: ['Rather than one trust score, Prima keeps the signals separate and the Trust Chain shows how they relate. The AI Investigator turns that evidence into incident analysis, probable causes and a recommended action. Escalating an investigation never rewrites the verification result, and nothing settles automatically: the merchant authorizes.'],
    },
    {
      title: 'From feature to operating system',
      statement: 'Verification wasn’t a screen. It became an operating system.',
      body: ['Operations brings verification volume, blocked transactions, service health, Priority Review and AI-assisted interpretation into one command surface. A verification event opened there stays the same event in the Timeline and in its investigation.'],
    },
  ],
  outcome: {
    statement: 'I built enough of Prima to test the product logic, not just the screens.',
    body: ['Eight deterministic scenarios let the prototype demonstrate different verification, investigation and settlement outcomes without random behaviour: a clean verification, a proof mismatch, revoked and expired credentials, two kinds of service outage, a replayed presentation and a high-value anomaly. Dense flows become list-to-detail flows on small screens.'],
    note: { label: 'Prototype scope', text: 'Simulates verification scenarios, shared application state and connected operational behaviour. Excludes real authentication, DID resolution, VC verification, AI calls, payment settlement, network connections and production infrastructure.' },
    links: [{ label: 'Open live prototype', url: 'https://prima-mu-nine.vercel.app/' }],
  },
  reflection: {
    statement: 'Explainability isn’t the same as simplification.',
    body: [
      'Prima started as an interface for verifying decentralized payments. It became an exploration of how people make decisions when the systems providing the evidence are too complex to understand at a glance. For high-stakes systems, the better experience isn’t always to remove complexity; sometimes it is to reveal the right complexity at the right moment.',
      'Prima became more believable when AI stopped being the thing that “verified” transactions and became what it was better suited for: helping humans understand evidence and decide what to do next.',
    ],
    note: { label: 'What changed my thinking', text: 'I used to hide the system. Now the system teaches when it matters.' },
  },
  media: [
    { src: `${ROOT}VERIFY · PIPELINE.mp4`, layout: 'half', title: 'Verify pipeline', caption: 'Each check resolves in view before the answer is delivered.' },
    { src: `${ROOT}IDENTITY VERIFIED _ MERCHANT AUTHORIZATION.mp4`, layout: 'half', title: 'Merchant authorization', caption: 'A successful identity verification does not automatically move money.' },
    { src: `${ROOT}VERIFICATION REPLAY.mp4`, title: 'Verification replay', caption: 'DID, credential and issuer passed; the cryptographic proof failed; settlement was halted.' },
    { src: `${ROOT}AI INVESTIGATOR · CRYPTOGRAPHIC MISMATCH.mp4`, title: 'AI Investigator', caption: 'Incident analysis above the evidence and ranked causes. Its confidence describes the interpretation, not the validity of the proof.' },
    { src: `${ROOT}OPERATIONS · PRIORITY REVIEW.mp4`, title: 'Priority Review', caption: 'The transactions that need human attention, with AI summaries beside the deterministic signals.' },
    { src: `${ROOT}ALERTS.mp4`, layout: 'half', title: 'Alerts', caption: 'Security, infrastructure and transaction anomalies, separated from routine events.' },
    { src: `${ROOT}TRUST POLICIES.mp4`, layout: 'half', title: 'Trust policies', caption: 'Active, paused and disabled acceptance rules bound to integrations.' },
    { src: `${ROOT}VERIFY · SETTLEMENT CONFIRMED.mp4`, title: 'Settlement confirmed', caption: 'Verification, then merchant authorization, then settlement confirmation.' },
  ],
}
