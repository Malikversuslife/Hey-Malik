import type { CaseStudyContent } from '../../components/case/CaseStudy'
import { productCaseMeta } from '../productCases'
import { roleFrom } from './shared'

const ROOT = '/Yousewire%20Product%20Files/'
const META = productCaseMeta.yousewire

export const yousewireCase: CaseStudyContent = {
  slug: 'yousewire',
  overview: {
    statement: 'One system, two contexts.',
    body: [META.intro, 'Personal and Business share one product ecosystem while navigation, data and responsibilities stay segmented. The shared system stays consistent; the complexity changes with the context.'],
  },
  problem: {
    statement: 'Cross-border finance becomes complex very quickly.',
    body: ['Multiple currencies, different payment rails, compliance requirements and, for businesses, teams who each need different authority. The risk was a product that exposed all of that complexity to everyone, all the time.'],
  },
  role: roleFrom(META.role, META.scope, {
    body: ['I designed the work in Figma with Product and Project Managers, Developers and Stakeholders, working through requirements, operational rules, implementation feasibility, edge cases, evolving flows and development handoff.'],
  }),
  decisions: [
    {
      title: 'One account model',
      statement: 'Multiple currencies. Different rails. One account model.',
      map: {
        label: 'App map · one system, two contexts',
        root: { label: 'Yousewire', path: true, children: [
          { label: 'Personal', children: [
            { label: 'Wallets', children: [{ label: 'Wallet details' }, { label: 'Convert' }, { label: 'Proof of address' }] },
            { label: 'Send money', children: [{ label: 'Recipient' }, { label: 'Amount and fees' }, { label: 'Review and PIN' }] },
            { label: 'Settings', children: [{ label: 'Verification' }, { label: 'Account limits' }] },
          ] },
          { label: 'Business', path: true, children: [
            { label: 'Dashboard', children: [{ label: 'Switch account' }] },
            { label: 'Transactions' },
            { label: 'Balances', children: [{ label: 'Sub-accounts' }, { label: 'Sweep funds' }] },
            { label: 'Bulk payouts', path: true, children: [{ label: 'New batch', path: true }] },
            { label: 'Approvals' },
            { label: 'Team and roles', children: [{ label: 'Create role' }, { label: 'Invite member' }] },
            { label: 'Payroll', children: [{ label: 'Employees' }, { label: 'Run payroll' }] },
            { label: 'Settings', children: [{ label: 'Compliance' }, { label: 'Integrations' }, { label: 'Audit logs' }] },
          ] },
        ] },
      },
      body: ['Currency wallets bring balance, account information, funding, sending and conversion into one model, so every currency behaves the same way.'],
    },
    {
      title: 'Compliance in context',
      statement: 'Yousewire owns the context. The verification provider owns the verification process.',
      body: ['Verification status and transaction limits stay legible inside the product and appear when they become relevant to an action, instead of dominating the whole experience.'],
    },
    {
      title: 'From wallet to operations workspace',
      statement: 'A business needs more than a wallet.',
      body: ['The business console expands into pay-ins, payouts, bulk payouts, balances, disputes and referrals. A bulk payout starts from one uploaded file of recipients, so a business can pay many suppliers in a single batch instead of one transfer at a time.'],
    },
    {
      title: 'Designing control',
      statement: 'Moving money is an action. Controlling who can move it is a system.',
      body: ['Roles, permissions, limits, approvals, transaction states and audit activity form one authority model. Every financial state answers what happened, what the user can do, and whether action is required.'],
      note: { sticky: true, text: 'Moving money and deciding who can move it are two different design problems.' },
    },
    {
      title: 'Settings as a control center',
      statement: 'Settings became a control center.',
      body: ['Personal settings cover profile, verification, security, payment preferences and linked accounts. Business settings expand into compliance, teams, roles, approval workflows, limits, payment configuration, payout methods, documents, audit activity and payroll.'],
    },
  ],
  outcome: {
    statement: 'A live product for personal money and business financial operations.',
    body: ['Yousewire is a live product, built on the personal and business system described above.'],
    links: [{ label: 'Visit live product', url: 'https://app.yousewire.com/personal/wallets' }],
  },
  reflection: {
    statement: 'The product became more complex. The experience did not have to.',
    body: ['Most of the work was deciding where complexity belongs: compliance at the moment it matters, authority in a dedicated model, and operations in a workspace only businesses see.'],
  },
  media: [
    { src: `${ROOT}02-personal-dashboard.mp4`, layout: 'half', title: 'Personal dashboard', caption: 'Balances and everyday actions for an individual.' },
    { src: `${ROOT}03-business-dashboard.mp4`, layout: 'half', title: 'Business dashboard', caption: 'The same system, expanded for business operations.' },
    { src: `${ROOT}04-multi-currency-wallets.mp4`, layout: 'half', title: 'Multi-currency wallets', caption: 'Every currency shares one model for funding, sending and converting.' },
    { src: `${ROOT}05-send-money.mp4`, layout: 'half', title: 'Send money', caption: 'A transfer review that shows the full picture before money moves.' },
    { src: `${ROOT}06-verification-limits.mp4`, layout: 'half', title: 'Verification and limits', caption: 'Status and limits stay readable inside the product.' },
    { src: `${ROOT}07-address-verification.mp4`, layout: 'half', title: 'Address verification', caption: 'A verification step that appears when an action needs it.' },
    { src: `${ROOT}08-bulk-payouts.mp4`, title: 'Bulk payouts', caption: 'Creating a batch from one uploaded file of recipients. The validation, approval and results steps shown after it are proposed, not yet live.' },
    { src: `${ROOT}09-payins-payouts.mp4`, layout: 'half', title: 'Pay-ins and payouts', caption: 'Money in and out of the business in one view.' },
    { src: `${ROOT}10-balances.mp4`, layout: 'half', title: 'Balances', caption: 'Business balances across currencies.' },
    { src: `${ROOT}11-team-roles-permissions.mp4`, layout: 'half', title: 'Team, roles and permissions', caption: 'Who can do what, defined in one place.' },
    { src: `${ROOT}12-approval-queue.mp4`, layout: 'half', title: 'Approval queue', caption: 'Payments that need a second person wait here.' },
    { src: `${ROOT}13-business-settings.mp4`, layout: 'half', title: 'Business settings', caption: 'Compliance, teams, approval workflows and limits.' },
    { src: `${ROOT}14-payroll.mp4`, layout: 'half', title: 'Payroll', caption: 'Employee pay configuration built on the same system.' },
  ],
}
