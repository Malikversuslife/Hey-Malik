import type { CaseStudyContent } from '../../components/case/CaseStudy'
import { productCaseMeta } from '../productCases'
import { roleFrom } from './shared'

const V = '/roomwise/videos/'
const clip = (name: string) => ({ src: `${V}${name}.mp4`, poster: `${V}${name}.jpg` })

export const roomwiseCase: CaseStudyContent = {
  slug: 'roomwise',
  overview: {
    statement: 'A property app where every photo connects to the room it shows.',
    body: [productCaseMeta.roomwise.intro],
  },
  problem: {
    statement: 'Photos showed the home. They didn’t show its size.',
    body: [
      'Wide-angle photos can make a bedroom feel bigger, while a careful crop can hide the corridor. In Lagos, discovering the real proportions often means paying an inspection fee and spending hours on a viewing. People relocating from elsewhere may have to decide from photos alone.',
      'A renter wants to know whether a bed and wardrobe fit. A buyer wants to compare what the price buys per square metre. A land buyer needs to understand boundaries and frontage. Roomwise treats these as one design problem: a listing should make its size verifiable.',
    ],
    question: 'Will my life fit in this space?',
  },
  role: roleFrom(productCaseMeta.roomwise.role, productCaseMeta.roomwise.scope),
  decisions: [
    {
      title: 'Keep photos first',
      statement: 'Photos sell the feeling. The plan proves the size. Neither replaces the other.',
      body: [
        'People already browse property through photos. Replacing that familiar entry point with a diagram would ask them to change behaviour before they trust the product, so Roomwise keeps the visual story and the spatial evidence connected, with the plan one tap away.',
        'A proposed on-site measurement date appears with the plan, so the dimensions become a claim the service stands behind rather than an unverified agent estimate.',
      ],
    },
    {
      title: 'Connect every photo to its room',
      statement: 'Every photo knows which room it shows.',
      body: ['Room tags put dimensions directly on the image, such as “Master bedroom · 4.0 × 4.0 m · 16.0 m².” Selecting “Show on floor plan” highlights that room; tapping a room on the plan brings its photo back. If a room has no agent photo, the interface says so.'],
      note: { label: 'Interaction principle', text: 'The photo viewer, floor plan and 3D view share one room selection. Moving between them should preserve context.' },
    },
    {
      title: 'Give numbers a reference',
      statement: 'The floor plan is an interface, not an attachment.',
      flow: {
        label: 'From a photo to a fit decision',
        kind: 'branch',
        steps: [
          { title: 'Room-tagged photo', copy: 'Master bedroom · 4.0 × 4.0 m · 16.0 m² sits on the image.' },
          { title: 'Show on floor plan', copy: 'The same room is highlighted on the scaled plan.' },
          { title: 'Furniture fit check', copy: 'A footprint is tested both ways with 0.6 m of walking clearance.' },
        ],
        outcomes: [
          { title: 'Fits', tone: 'ok', copy: 'Room for the piece and space to walk around it.' },
          { title: 'Tight', tone: 'warn', copy: 'It fits, but without the full clearance.' },
          { title: 'Doesn’t fit', tone: 'danger', copy: 'Not in either orientation.' },
        ],
      },
      body: ['The 3D tour’s wall-height slider moves from full walls to a dollhouse view, and a 1.75 m figure and a king bed turn floor area into familiar scale. The furniture fit check tests a footprint in both orientations with 0.6 m of walking clearance and marks it as fits, tight or doesn’t fit.'],
    },
    {
      title: 'Make size useful everywhere',
      statement: 'Size becomes useful wherever a decision happens.',
      map: {
        label: 'App map · first visit to viewing request',
        root: { label: 'Onboarding', path: true, children: [
          { label: 'Welcome' },
          { label: 'Phone number' },
          { label: 'Verify code' },
          { label: 'Preferences' },
          { label: 'Tab bar', path: true, children: [
            { label: 'Home', path: true, children: [
              { label: 'Search results' },
              { label: 'Map' },
              { label: 'Filters' },
              { label: 'Rent listing', path: true, children: [
                { label: 'Photo gallery' },
                { label: 'Photo viewer' },
                { label: 'Floor plan' },
                { label: '3D tour' },
                { label: 'Book a viewing', path: true, children: [{ label: 'Requested', path: true }] },
              ] },
              { label: 'Buy listing' },
              { label: 'Shortlet listing', children: [{ label: 'Payment' }] },
              { label: 'Land listing' },
            ] },
            { label: 'Saved', children: [{ label: 'Compare' }] },
            { label: 'Viewings' },
            { label: 'Inbox', children: [{ label: 'Chat' }] },
            { label: 'Profile' },
          ] },
        ] },
      },
      body: ['Measured area filters search, appears on every card and supports price-per-square-metre comparison. Compare overlays two plans at the same scale. The same listing structure adapts to rent, purchase, shortlet and land, each surfacing the facts that matter for it.'],
    },
  ],
  outcome: {
    statement: 'One home, one set of facts across the journey.',
    body: [
      'The concept spans 25 screens and six flows: onboarding, discovery, listing details, listing types and comparison, booking, and saved homes with viewings and inbox. A home saved from the map is the same home in Compare and chat, and a plan sent in a message keeps its room context.',
      'Viewing requests separate waiting from confirmed, share the exact address after confirmation and make the plan available offline, so the visit can focus on light, noise, finishes and the street.',
    ],
  },
  reflection: {
    statement: 'Trust in property is a measurement problem.',
    body: ['Roomwise began with listing photos and became a question about evidence. Putting the plan on the photo, one tap away and linked room by room, made size part of browsing instead of a separate document to find later.'],
  },
  media: [
    { ...clip('roomwise-02-the-problem'), title: 'Room-tagged photos', caption: 'Dimensions sit on the image itself, so a photo can no longer hide a room’s real size.' },
    { ...clip('roomwise-03-connected-room-view'), title: 'Photo to plan', caption: 'Selecting a room in a photo highlights the same room on the floor plan, and back again.' },
    { ...clip('roomwise-04-floor-plan'), title: 'Floor plan and measurement', caption: 'A scaled plan with doors and furniture, plus a two-point tool for specific clearance questions.' },
    { ...clip('roomwise-05-3d-and-scale'), title: '3D tour and scale', caption: 'Lowering the walls reveals the layout from above; a figure and a bed give the space a familiar reference.' },
    { ...clip('roomwise-06-furniture-fit'), title: 'Furniture fit check', caption: 'A footprint is tested in both orientations and the result is drawn on the plan.' },
    { ...clip('roomwise-07-search-and-map'), title: 'Search, size and map', caption: 'Measured area becomes a search filter and appears on every property card.' },
    { ...clip('roomwise-08-compare'), title: 'Two homes, one scale', caption: 'Overlaying plans makes a 140 m² and a 92 m² flat visibly different shapes, not just different numbers.' },
    { ...clip('roomwise-09-four-listing-types'), title: 'Rent, buy, shortlet and land', caption: 'One listing structure that surfaces service charges, title status, full fees or plot boundaries.' },
    { ...clip('roomwise-10-booking'), title: 'Booking a viewing', caption: 'Waiting and confirmed are clearly different states, and the plan is ready offline for the visit.' },
    { ...clip('roomwise-11-connected-journey'), title: 'Saved homes and inbox', caption: 'A saved home keeps its facts across the map, Compare and conversations.' },
    { ...clip('roomwise-full-app-walkthrough'), title: 'Full app walkthrough', caption: 'The complete concept in 2 min 39 sec, from first visit to viewing request.' },
  ],
}
