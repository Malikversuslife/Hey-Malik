import type { CaseStudyContent } from '../../components/case/CaseStudy'
import { productCaseMeta } from '../productCases'
import { roleFrom } from './shared'

const ROOT = '/finlancer-app/'
const META = productCaseMeta['finlancer-app']
const video = (file: string) => ({ src: `${ROOT}videos/${file}.mp4`, poster: `${ROOT}videos/${file}.jpg` })
const image = (file: string) => ({ src: `${ROOT}${file}.png` })

export const finlancerAppCase: CaseStudyContent = {
  slug: 'finlancer-app',
  overview: {
    statement: 'Money that explains itself.',
    body: [META.intro],
  },
  problem: {
    statement: 'Freelancers get paid. They rarely know what is theirs.',
    body: [
      'Independent income arrives unevenly, through clients and platforms, often in several currencies. A balance alone does not show what is available to spend, what belongs in a tax reserve, or whether a savings goal is on track.',
      'The first Finlancer app had the right features, but the screens did not yet feel like one product. Its colour, charts and layouts needed a shared system.',
    ],
    question: 'How much of this payment is actually mine?',
  },
  role: roleFrom(META.role, META.scope),
  decisions: [
    {
      title: 'Design around the payment',
      statement: 'Design around the payment, not the account.',
      flow: {
        label: 'One payment, three answers',
        kind: 'branch',
        steps: [
          { title: 'Invoice #2023-12 paid', copy: '$2,400 from Acme Corporation.' },
          { title: 'Your automation rules', copy: '25% of each payment to tax, 10% to goals.' },
        ],
        outcomes: [
          { title: 'Available', tone: 'ok', highlight: true, copy: '+$1,560: what I can use.' },
          { title: 'Tax reserve', tone: 'warn', copy: '+$600: set aside for tax.' },
          { title: 'Studio fund', copy: '+$240: closer to a goal.' },
        ],
      },
      body: ['A paid $2,400 invoice can become $1,560 available, $600 reserved for tax and $240 toward a studio fund, split by the user’s own automation rules. The same explanation follows the payment through its notification, transaction detail and Intelligence feed.'],
    },
    {
      title: 'Interpret, don’t advise',
      statement: 'Finlancer interprets numbers. The user makes decisions.',
      body: ['Each Intelligence card says what Finlancer noticed, what data supports it and what the user can do next, with a “Why you see this” sheet behind it. It does not give tax, legal or financial advice.'],
    },
    {
      title: 'From brand to product',
      statement: 'The uneven year became a useful interface idea.',
      body: ['The brand turns changing monthly income into twelve columns of different heights, and that idea carries into the income, expenses, cash flow and FX charts. Navy gives hero cards structure, green marks money in, yellow draws attention to tax and pending invoices. iOS conventions shape the behaviour: SF Pro, SF Symbols, a floating tab bar and bottom sheets.'],
    },
    {
      title: 'Calm through consistent rules',
      statement: 'One system, 108 screens.',
      map: {
        label: 'App map',
        root: { label: 'First run', path: true, children: [
          { label: 'Intro screens' },
          { label: 'Setup questions' },
          { label: 'Identity check' },
          { label: 'Tab bar', path: true, children: [
            { label: 'Home', children: [{ label: 'Summary cards' }, { label: 'Notifications' }] },
            { label: 'Income', path: true, children: [{ label: 'Income by source' }, { label: 'Transaction', path: true }, { label: 'Income report' }, { label: 'Log income' }] },
            { label: 'Expenses', children: [{ label: 'By category' }, { label: 'Log an expense' }, { label: 'Scan receipt' }] },
            { label: 'Clients', children: [{ label: 'Client detail' }, { label: 'Invoices' }, { label: 'Create invoice' }] },
            { label: 'More', children: [{ label: 'Taxes' }, { label: 'FX and convert' }, { label: 'Goals' }, { label: 'Intelligence' }, { label: 'Automation' }, { label: 'Account settings' }] },
          ] },
        ] },
      },
      body: ['I wrote a design spec covering typography, spacing, colour meaning, cards, rows, fields, sheets and navigation before rebuilding the app. One prominent figure leads each screen, and one status language covers paid, pending and overdue everywhere.'],
    },
    {
      title: 'Show the real product first',
      statement: 'Show the real product, then ask only what is needed.',
      body: ['Onboarding introduces the app through its actual interface, then asks five setup questions one at a time. Identity verification has three visible steps, and platform connection previews exact permissions before proceeding.'],
    },
  ],
  outcome: {
    statement: 'A coherent pre-launch iOS design across eleven flows.',
    body: ['I rebuilt the screens from the spec with auto layout, then audited all 108 side by side for alignment, overflow, content and repeated data. The work includes sample data and the design spec.'],
    note: { label: 'Scope', text: 'Usability testing, live account connections, Android and dark mode are outside this design scope.' },
  },
  reflection: {
    statement: 'Calm is a system property.',
    body: ['The strongest change was not a new palette. It was removing small contradictions between screens, so the same money, action and status always mean the same thing.'],
  },
  media: [
    { ...video('03-home'), title: 'Home', caption: 'Cash flow health, upcoming tax and savings progress before the first scroll.' },
    { ...video('04-income'), title: 'Income', caption: 'Twelve monthly columns, a payment’s split, and a report across three, six or twelve months.' },
    { ...video('05-expenses'), title: 'Expenses', caption: 'The same chart, list and form structure, so the pattern is learned once.' },
    { ...video('06-clients'), title: 'Clients', caption: 'Billing and payment behaviour beside each client, such as a typical nine-day delay.' },
    { ...video('07-invoices'), title: 'Invoices', caption: 'Create, review and track invoices with the same paid, pending, overdue and sent states.' },
    { ...video('08-goals'), title: 'Goals', caption: 'Each target with its saved amount, distance and forecast, plus runway in months.' },
    { ...video('09-tax'), title: 'Tax', caption: 'The next due date and estimate first, with reserve, calendar and checklist for context.' },
    { ...video('10-fx-and-automation'), title: 'FX and automation', caption: 'Rate, fee and final amount before converting, and explicit switches for every rule.' },
    { ...video('11-intelligence'), title: 'Intelligence', caption: 'Observations with the evidence behind each one.' },
    { ...video('01-onboarding'), title: 'Onboarding', caption: 'The real interface first, then five setup questions one at a time.' },
    { ...video('02-sign-up-and-verification'), title: 'Sign up and verification', caption: 'Identity verification in three visible steps.' },
    { ...video('13-log-in'), title: 'Log in', caption: 'Returning to the app.' },
    { ...video('12-account-settings'), title: 'Account settings', caption: 'Current values beside each option, and permission previews before connecting a platform.' },
    { ...image('12-before-after'), title: 'Before and after', caption: 'Income and Log income before and after the rebuild from the spec.' },
    { ...video('00-full-prototype'), title: 'Full prototype walkthrough', caption: 'The complete six-minute prototype.' },
  ],
}
