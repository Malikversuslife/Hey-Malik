import type { CaseStudyContent } from '../../components/case/CaseStudy'
import { productCaseMeta } from '../productCases'
import { roleFrom } from './shared'

const ROOT = '/Anansi%20Gallery%20Files/'
const META = productCaseMeta['anansi-gallery']

export const anansiCase: CaseStudyContent = {
  slug: 'anansi-gallery',
  overview: {
    statement: 'A place for things that remain.',
    body: ['Anansi is a browser-based art experience where guests can discover exhibitions, enter an explorable gallery, read artwork stories, save favourites, and create photographic keepsakes of their visit.'],
  },
  problem: {
    statement: 'What if visiting art online felt less like browsing a catalogue and more like entering a place?',
    body: ['An artwork can mean more after a few minutes spent with it. Scale, surroundings, story and nearby works shape the encounter, and most online galleries flatten all of that into a grid of images.'],
    question: 'How might an online gallery feel like somewhere to spend time, without making art harder to access?',
    points: [
      'Make the gallery feel spatial and atmospheric.',
      'Keep artwork stories and next actions easy to find.',
      'Stay useful for someone who cannot, or does not want to, run the 3D view.',
    ],
  },
  role: roleFrom(META.role, META.scope),
  decisions: [
    {
      title: 'Two ways in',
      statement: 'The website is the front door. The virtual gallery is the spatial encounter.',
      body: ['The public website supports direct discovery through exhibitions, artworks, artists and saved pieces. The gallery lets guests move through the architecture at their own pace. Neither route is treated as secondary.'],
    },
    {
      title: 'A believable building',
      statement: 'A striking image had to become a believable place from every direction.',
      body: ['The entrance, atrium, staircase, upper gallery and glazing were developed as one building. Iteration resolved details such as the staircase meeting the upper floor, railings staying within their bounds, and seating clearing the walls.'],
    },
    {
      title: 'Honest self-expression',
      statement: 'Six coherent presets over unlimited customisation.',
      body: ['Procedurally generated heads did not reach the intended standard, so the design returned to licensed modelled presets and built honest controls around what those assets could support: skin tone, hair colour, clothing tint, footwear and accessories.'],
      note: { sticky: true, text: 'Six coherent presets were more useful than a promise of unlimited customisation that the model quality could not sustain.' },
    },
    {
      title: 'The artwork stays in focus',
      statement: 'Atmosphere matters only when the artwork remains the focus.',
      body: ['Selecting a work opens its story, with clear routes to save it, express interest or keep exploring. The illustrative collection is disclosed as AI-generated presentation assets, never attributed to invented artists or presented as real works for sale.'],
    },
    {
      title: 'Presence without interruption',
      statement: 'Social presence should wait until the visitor is ready.',
      body: ['Instead of a conversation modal during exploration, a notification control lets guests decide when to respond. Display names and pseudonymous IDs avoid mandatory email or phone collection for ordinary entry.'],
    },
    {
      title: 'A new mobile hierarchy',
      statement: 'Mobile needed a new control hierarchy, not a smaller desktop arrangement.',
      body: ['Gallery actions moved into an expandable menu beside the guest name, destinations became a separate compact control, and movement got dedicated space. The frontend also reduces mobile resolution, pauses offscreen scenes and falls back to still imagery when 3D is unavailable.'],
    },
  ],
  outcome: {
    statement: 'A connected guest journey, ready for the systems that make it trustworthy at scale.',
    points: [
      'A public website with exhibition, artwork, artist and saved-work journeys.',
      'An explorable architectural gallery with guest entry and appearance choices.',
      'Artwork stories, browser-local saves and a demonstrated interest path.',
      'Simulated social interactions, seating, sound control and photographic keepsakes.',
      'Responsive navigation and a non-3D browsing alternative.',
    ],
    note: { label: 'Current limits', text: 'Shared visitor presence, private messaging, durable server-side records and headset VR are not live. There are no validated conversion, retention, satisfaction or visitor-growth results to report.' },
    links: [
      { label: 'Explore the website', url: 'https://anansi-gallery.vercel.app/catalogue.html#home' },
      { label: 'Enter as a guest', url: 'https://anansi-gallery.vercel.app/gallery.html' },
    ],
  },
  reflection: {
    statement: 'Realism is a relationship between space, story, behaviour, and restraint.',
    body: [
      'Realism is not one rendering setting. It emerges from a staircase meeting the floor properly, a bench belonging in the room, a story opening when someone approaches a painting, and a message waiting until the visitor is ready.',
      'Accepting the limits of character presets, offering a still-view alternative, and keeping a useful non-3D website made the experience more coherent.',
    ],
  },
  media: [
    { src: `${ROOT}anansi-website-hero.mp4`, title: 'Public website', caption: 'The website introduces the exhibition and invites visitors into the spatial gallery.' },
    { src: `${ROOT}anansi-visit-controls.mp4`, title: 'Visit guide and movement', caption: 'Movement choices are explained before the guest explores at their own pace.' },
    { src: `${ROOT}anansi-gallery-rooms.mp4`, title: 'Atrium and upper floor', caption: 'A continuous route through the atrium, exhibition rooms, sculpture court, staircase and upper floor.' },
    { src: `${ROOT}anansi-identity-creation.mp4`, title: 'Guest entry', caption: 'Display name, character preset and supported appearance controls before entering.' },
    { src: `${ROOT}anansi-artwork-story.mp4`, title: 'Artwork story and saved works', caption: 'An encounter in the gallery opens the work’s story, with saving and a disclosed demonstration interest path.' },
    { src: `${ROOT}anansi-guest-chat.mp4`, title: 'Guest chat', caption: 'A simulated invitation, acceptance and conversation between guests.' },
    { src: `${ROOT}anansi-linger-sequence.mp4`, title: 'Reasons to linger', caption: 'Choosing a bench, muting the soundtrack and taking a photographic keepsake.' },
    { src: `${ROOT}anansi-mobile.webp`, title: 'Mobile controls', caption: 'Compact menus separate visit actions from movement and destinations.' },
  ],
}
