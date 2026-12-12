export type BrandRatio = '1:1' | '4:5' | '3:4' | '9:16' | '16:9' | '21:9' | 'tall' | 'ultra-wide'

export type BrandMediaData = {
  index: number
  title: string
  ratio?: BrandRatio
  caption?: string
  alt?: string
  source?: string
}

export type BrandSegment =
  | { kind: 'label'; text: string }
  | { kind: 'statement'; text: string }
  | { kind: 'copy'; text: string }
  | { kind: 'media'; media: BrandMediaData }
  | { kind: 'pair'; left: BrandMediaData; right: BrandMediaData }
  | { kind: 'grid'; tiles: BrandMediaData[] }
  | { kind: 'video'; index: number; title: string; ratio?: BrandRatio; caption?: string; source?: string; poster?: string; alt?: string }
  | { kind: 'quote'; text: string; source?: string }
  | { kind: 'spacer'; tall?: boolean }

export type BrandMovement = {
  number: string
  title: string
  id: string
  segments: BrandSegment[]
}

export type BrandProject = {
  slug: string
  category: string
  number: string
  name: string
  tagline: string
  descriptor: string
  intro: string
  meta: { label: string; value: string }[]
  hero: BrandMediaData
  movements: BrandMovement[]
  next: { name: string; slug: string; note: string; available?: boolean }
  world: string
}

export type BrandingIndexProject = {
  id: string
  index: string
  slug: string
  title: string
  category: string
  descriptor: string
  ratio: BrandRatio
  caseStudy: 'live' | 'preparing'
  cover?: string
}

export const brandingIndex: BrandingIndexProject[] = [
  { id: 'b-finlancer', index: '001', slug: 'finlancer', title: 'FINLANCER', category: 'BRANDING', descriptor: 'Brand / Visual Identity', ratio: '16:9', caseStudy: 'live', cover: '/finlancer-branding/30-poster-wall.webp' },
  { id: 'b-belsquared', index: '002', slug: 'belsquared', title: 'BELSQUARED', category: 'BRANDING', descriptor: 'Brand Identity · Packaging', ratio: '16:9', caseStudy: 'live', cover: '/Belsquared%20Branding%20Files/04-three-flavour-packaging-family.webp' },
  { id: 'b-the-kim-couture', index: '003', slug: 'the-kim-couture', title: 'THE KIM COUTURE', category: 'BRANDING', descriptor: 'Brand Identity · Fashion', ratio: '3:4', caseStudy: 'live', cover: '/Kim%20Branding%20files/Kim%20Thubnail.webp' },
  { id: 'b-side-b', index: '004', slug: 'side-b', title: 'SIDE B', category: 'BRANDING', descriptor: 'Brand Identity · Packaging · Art Direction', ratio: 'ultra-wide', caseStudy: 'live', cover: '/Side%20b%20files/Side%20b%20thumbnail.webp' },
  { id: 'b-nomi', index: '005', slug: 'nomi', title: 'NOMI', category: 'BRANDING', descriptor: 'Brand / Visual Identity', ratio: '1:1', caseStudy: 'live', cover: '/Nomi%20Branding%20Files/Thimbnail.gif' }
]

const finlancerBrandGallery: BrandMediaData[] = ([
  [2, 'Statement', '16:9'], [3, 'Full and quiet', '3:4'], [4, 'Both', '4:5'],
  [5, 'Month grid', '4:5'], [6, 'Manifesto', '4:5'], [7, 'Symbol', 'ultra-wide'],
  [8, 'Land art', '1:1'], [9, 'Construction', '4:5'], [10, 'People', '16:9'],
  [11, 'Typeface', 'tall'], [12, 'Twelve wordmarks', '4:5'], [13, 'Skyline', '16:9'],
  [14, 'Colour', '4:5'], [15, 'Icons', 'ultra-wide'], [16, 'One payment', '4:5'],
  [17, 'Monolith', '4:5'], [18, 'Income', '16:9'], [19, 'Invoices', '16:9'],
  [20, 'Tax', '16:9'], [21, 'Goals', '16:9'], [22, 'In hand', '4:5'],
  [24, 'Website on laptop', '16:9'], [28, 'Year desk', '16:9'], [29, 'Social', '4:5'],
  [30, 'Poster wall', '16:9'], [31, 'Billboard', '4:5'], [32, 'Tote', '1:1'],
  [34, 'Stationery', '16:9'], [35, 'Pin', '16:9'], [36, 'App icon', '4:5'],
  [38, 'Watch', '1:1'], [39, 'Closing', '4:5']
] as const).map(([index, title, ratio]) => ({
  index,
  title: title.toUpperCase(),
  ratio,
  source: `/finlancer-branding/${String(index).padStart(2, '0')}-${title.toLowerCase().replace(/\s+/g, '-')}.webp`,
  alt: `Finlancer brand identity: ${title}`
}))

// Header facts in the reference's style: "Brand Identity · Packaging" becomes "Identity, packaging".
const compactScope = (descriptor: string) => {
  const parts = descriptor.split(/\s*[·/]\s*/).filter(Boolean)
  const kept = parts.length > 1 ? parts.filter(part => !/^brand$/i.test(part)).map(part => part.replace(/^Brand\s+(?=Identity$)/i, '')) : parts
  return compactList(kept.join(' · '))
}
const compactList = (value: string) => value.split(/\s*·\s*/).filter(Boolean)
  .map((part, index) => index ? part.toLowerCase() : part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
  .join(', ')

function galleryProject(config: {
  slug: string
  number: string
  name: string
  descriptor: string
  tagline: string
  intro: string
  year: string
  world: string
  role?: string
  platform?: string
  projectType?: string
  story: { title: string; statement?: string; copy: string }[]
  hero?: BrandMediaData
  gallery?: BrandMediaData[]
  next: BrandProject['next']
}): BrandProject {
  return {
    slug: config.slug,
    category: 'BRANDING',
    number: config.number,
    name: config.name,
    tagline: config.tagline,
    descriptor: config.descriptor,
    intro: config.intro,
    meta: [
      { label: 'ROLE', value: config.role ?? 'Brand & Visual Designer' },
      { label: 'SCOPE', value: compactScope(config.descriptor) },
      { label: 'PLATFORM', value: config.platform ? compactList(config.platform) : 'Digital & print' },
      { label: 'PROJECT TYPE', value: config.projectType ? compactList(config.projectType) : 'Brand identity' },
      { label: 'YEAR', value: config.year }
    ],
    hero: config.hero ?? { index: 1, title: 'HERO IMAGE', ratio: 'ultra-wide' },
    movements: [
      ...config.story.map((section, index): BrandMovement => ({
        number: String(index + 1).padStart(2, '0'),
        title: section.title,
        id: `${config.slug}-${section.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
        segments: [
          ...(section.statement ? [{ kind: 'statement' as const, text: section.statement }] : []),
          { kind: 'copy' as const, text: section.copy }
        ]
      })),
      {
      number: String(config.story.length + 1).padStart(2, '0'),
      title: 'PROJECT GALLERY',
      id: `${config.slug}-gallery`,
      segments: config.gallery?.map(media => ({ kind: 'media' as const, media })) ?? [
        { kind: 'media', media: { index: 2, title: 'PROJECT IMAGE 02', ratio: '16:9' } },
        { kind: 'pair', left: { index: 3, title: 'PROJECT IMAGE 03', ratio: '1:1' }, right: { index: 4, title: 'PROJECT IMAGE 04', ratio: '1:1' } },
        { kind: 'media', media: { index: 5, title: 'PROJECT IMAGE 05', ratio: '21:9' } },
        { kind: 'grid', tiles: [
          { index: 6, title: 'PROJECT IMAGE 06', ratio: '4:5' },
          { index: 7, title: 'PROJECT IMAGE 07', ratio: '4:5' },
          { index: 8, title: 'PROJECT IMAGE 08', ratio: '4:5' }
        ] },
        { kind: 'media', media: { index: 9, title: 'PROJECT IMAGE 09', ratio: 'ultra-wide' } },
        { kind: 'grid', tiles: [
          { index: 10, title: 'PROJECT IMAGE 10', ratio: '4:5' },
          { index: 11, title: 'PROJECT IMAGE 11', ratio: '4:5' },
          { index: 12, title: 'PROJECT IMAGE 12', ratio: '4:5' }
        ] },
        { kind: 'media', media: { index: 13, title: 'PROJECT IMAGE 13', ratio: '16:9' } },
        { kind: 'pair', left: { index: 14, title: 'PROJECT IMAGE 14', ratio: '1:1' }, right: { index: 15, title: 'PROJECT IMAGE 15', ratio: '1:1' } },
        { kind: 'media', media: { index: 16, title: 'PROJECT IMAGE 16', ratio: '21:9' } },
        { kind: 'grid', tiles: [
          { index: 17, title: 'PROJECT IMAGE 17', ratio: '4:5' },
          { index: 18, title: 'PROJECT IMAGE 18', ratio: '4:5' },
          { index: 19, title: 'PROJECT IMAGE 19', ratio: '4:5' }
        ] },
        { kind: 'media', media: { index: 20, title: 'PROJECT IMAGE 20', ratio: '21:9' } }
      ]
    }],
    next: config.next,
    world: config.world
  }
}

export const brandProjects: BrandProject[] = [
  galleryProject({
    slug: 'side-b', number: '001', name: 'SIDE B', descriptor: 'Brand Identity · Packaging · Art Direction', tagline: 'OLD STUFF.\nNEW SOCKS.',
    intro: 'SIDE B is a sock label built on a simple belief: the objects we stop noticing deserve as much attention as the ones we talk about. This pilot walks a full brand arc, from first mark to product world, packaging, campaign and digital space, for the people who dress for themselves.', year: '2026', world: 'sideb',
    hero: { index: 1, title: 'HERO CAMPAIGN IMAGE', ratio: 'ultra-wide', source: '/Side%20b%20files/Hero%20Campaign%20Image.webp' },
    gallery: [
      { index: 2, title: 'LOGO SYSTEM', ratio: '16:9', source: '/Side%20b%20files/LOGO%20SYSTEM.webp' },
      { index: 3, title: 'CONSTRUCTION GRID', ratio: '16:9', source: '/Side%20b%20files/CONSTRUCTION%20GRID.webp' },
      { index: 4, title: 'COLOUR STUDY', ratio: '16:9', source: '/Side%20b%20files/COLOUR%20STUDY.webp' },
      { index: 5, title: 'ILLUSTRATION SYSTEM', ratio: '16:9', source: '/Side%20b%20files/ILLUSTRATION%20SYSTEM.webp' },
      { index: 6, title: 'REAL × ILLUSTRATED', ratio: '16:9', source: '/Side%20b%20files/REAL%20%C3%97%20ILLUSTRATED.webp' },
      { index: 7, title: 'DROP 001', ratio: '4:5', source: '/Side%20b%20files/DROP%20001.webp' },
      { index: 8, title: 'DROP 002', ratio: '4:5', source: '/Side%20b%20files/DROP%20002.webp' },
      { index: 9, title: 'DROP 003', ratio: '4:5', source: '/Side%20b%20files/DROP%20003.webp' },
      { index: 10, title: 'DROP 004', ratio: '4:5', source: '/Side%20b%20files/DROP%20004.webp' },
      { index: 11, title: 'DROP 005', ratio: '4:5', source: '/Side%20b%20files/DROP%20005.webp' },
      { index: 12, title: 'DROP 006', ratio: '4:5', source: '/Side%20b%20files/DROP%20006.webp' },
      { index: 13, title: 'DROP 007', ratio: '4:5', source: '/Side%20b%20files/DROP%20007.webp' },
      { index: 14, title: 'EMBROIDERY DETAIL', ratio: '4:5', source: '/Side%20b%20files/EMBROIDERY%20DETAIL.webp' },
      { index: 15, title: 'TAGS AND LABELS', ratio: '16:9', source: '/Side%20b%20files/Tags%20and%20Labels.webp' },
      { index: 16, title: 'ALL PACKAGING', ratio: '16:9', source: '/Side%20b%20files/All%20Packaging.webp' },
      { index: 17, title: 'FRAME 22', ratio: '1:1', source: '/Side%20b%20files/Frame%2022.webp' },
      { index: 18, title: 'FRAME 35', ratio: '1:1', source: '/Side%20b%20files/Frame%2035.webp' }
    ],
    story: [
      { title: 'Premise', copy: 'Socks are old stuff: repeated daily, worn without ceremony, noticed last. SIDE B starts where most brands stop looking, on the most ordinary object in the drawer.' },
      { title: 'Identity', statement: 'A SMALL ICON.\nA BIGGER STORY.', copy: 'The mark had to live on a hang tag, hold its own on a sock, and survive a billboard three stories up.' },
      { title: 'Visual Language', copy: 'Illustration and photography share one voice; the drawn world extends what the real world gives it.' },
      { title: 'Product World', statement: 'PRESS PLAY.', copy: 'A sock is the closest a brand gets to living with you.' },
      { title: 'Packaging', copy: 'Packaging carries the same point of view as the sock, from the shipping box to the catalogue.' },
      { title: 'Campaign', statement: 'OLD STUFF.\nNEW SOCKS.', copy: 'The campaign treats the sock like a cultural artefact: big enough to claim the street, small enough to be worn.' },
      { title: 'Digital World', copy: 'The same voice at thumb-motion size: feed, story, store and reel.' }
    ], next: { name: 'THE KIM COUTURE', slug: 'the-kim-couture', note: 'Brand Identity · Fashion' }
  }),
  galleryProject({ slug: 'the-kim-couture', number: '002', name: 'THE KIM COUTURE', descriptor: 'Brand Identity · Fashion', tagline: 'MADE TO BE\nREMEMBERED.', intro: 'A fashion identity shaped through elegance, confidence, and a clear visual point of view.', year: '2022', world: 'kim',
    hero: { index: 1, title: 'HERO IMAGE', ratio: 'ultra-wide', source: '/Kim%20Branding%20files/Hero%20Image.webp' },
    gallery: [
      { index: 2, title: 'LUXURY BRAND BOARD', ratio: '16:9', source: '/Kim%20Branding%20files/The%20Kim%20Couture%20Luxury%20Brand%20Board.webp' },
      { index: 3, title: 'LOGO GRID', ratio: '16:9', source: '/Kim%20Branding%20files/The%20Kim%20Couture%20Logo%20Grid.webp' },
      { index: 4, title: 'TYPOGRAPHY BOARD', ratio: '16:9', source: '/Kim%20Branding%20files/The%20Kim%20Couture%20Typography%20Board.webp' },
      { index: 5, title: 'EDITORIAL MOODBOARD', ratio: '1:1', source: '/Kim%20Branding%20files/The%20Kim%20Couture%20Editorial%20Moodboard.webp' },
      { index: 6, title: 'LUXURY BRAND CARDS', ratio: '16:9', source: '/Kim%20Branding%20files/The%20Kim%20Couture%20Luxury%20Brand%20Cards.webp' },
      { index: 7, title: 'LABEL COLLECTION', ratio: '16:9', source: '/Kim%20Branding%20files/The%20Kim%20Couture%20Label%20Collection.webp' },
      { index: 8, title: 'COUTURE ELEGANCE', ratio: '3:4', source: '/Kim%20Branding%20files/Couture%20Elegance%20in%20Warm%20Tones.webp' },
      { index: 9, title: 'GOLDEN HOUR BRIDE', ratio: '3:4', source: '/Kim%20Branding%20files/Timeless%20Couture%20Bride%20at%20Golden%20Hour.webp' },
      { index: 10, title: 'GRAND ATELIER', ratio: '3:4', source: '/Kim%20Branding%20files/Timeless%20Couture%20in%20a%20Grand%20Atelier.webp' },
      { index: 11, title: 'BRIDAL SHOWROOM', ratio: '16:9', source: '/Kim%20Branding%20files/The%20Kim%20Couture%20Bridal%20Showroom.webp' },
      { index: 12, title: 'LUXURY PACKAGING', ratio: '16:9', source: '/Kim%20Branding%20files/The%20Kim%20Couture%20Luxury%20Packaging.webp' },
      { index: 13, title: 'SHOPPING BAG DISPLAY', ratio: '1:1', source: '/Kim%20Branding%20files/Luxury%20Couture%20Shopping%20Bag%20Display.webp' },
      { index: 14, title: 'SOCIAL MEDIA', ratio: '16:9', source: '/Kim%20Branding%20files/Social%20media.webp' },
      { index: 15, title: 'GOLDEN HOUR CAMPAIGN', ratio: '16:9', source: '/Kim%20Branding%20files/The%20Kim%20Couture%20Golden%20Hour%20Campaign.webp' },
      { index: 16, title: 'LOOKBOOK FLATLAY', ratio: '16:9', source: '/Kim%20Branding%20files/The%20Kim%20Couture%20Lookbook%20Flatlay.webp' }
    ], story: [
      { title: 'Premise', copy: 'The identity needed to feel considered and expressive without competing with the clothes. The system creates a confident frame for each collection.' },
      { title: 'Identity', statement: 'QUIET FORM.\nCLEAR PRESENCE.', copy: 'Typography, proportion, and restraint work together to give the brand a recognisable presence across large and small applications.' },
      { title: 'Visual Language', copy: 'A controlled visual language keeps photography, campaign layouts, and product communication connected while leaving space for each garment to lead.' },
      { title: 'Application', copy: 'The system extends across labels, packaging, campaign material, social content, and digital touchpoints as one coherent fashion identity.' }
    ], next: { name: 'FINLANCER', slug: 'finlancer', note: 'Brand / Visual Identity' } }),
  galleryProject({ slug: 'finlancer', number: '003', name: 'FINLANCER', descriptor: 'Brand / Visual Identity', tagline: 'FINANCE FOR\nINDEPENDENT WORK.', intro: 'A visual identity for a financial product built around the realities of independent work.', year: '2025', world: 'finlancer', role: 'Product & Brand Designer', platform: 'Digital Product · Web · Campaign', projectType: 'Product Brand Identity', story: [
    { title: 'Premise', copy: 'Independent professionals often manage irregular income, tax, invoices, expenses, and goals across disconnected tools. Finlancer needed to feel financially capable without adopting the cold, institutional language of traditional banking.' },
    { title: 'Identity', statement: 'CLARITY FOR\nEVERY MOVE.', copy: 'The identity balances the stability expected from a financial product with the flexibility and momentum of freelance work. The mark, word system, and structured compositions make variable financial activity feel organised.' },
    { title: 'Visual Language', copy: 'A disciplined system of type, colour, iconography, grids, and interface-led composition turns complex financial information into a clear rhythm. Repetition creates recognition while open space keeps the system calm.' },
    { title: 'Application', copy: 'The identity was designed as product infrastructure rather than a layer around the product. It moves consistently across 108 mobile screens, the website, social communication, outdoor material, stationery, and everyday financial touchpoints.' }
  ], hero: { index: 1, title: 'HERO', ratio: '4:5', source: '/finlancer-branding/01-hero.webp', alt: 'Finlancer brand identity hero' }, gallery: finlancerBrandGallery, next: { name: 'NOMI', slug: 'nomi', note: 'Brand / Visual Identity' } }),
  galleryProject({ slug: 'pycon-nigeria-2024', number: '004', name: 'PYCON NIGERIA 2024', descriptor: 'Conference Identity', tagline: 'A COMMUNITY\nIN MOTION.', intro: 'A conference identity designed to bring the energy of Nigeria’s Python community into one coherent experience.', year: '2024', world: 'pycon', story: [
    { title: 'Premise', copy: 'The conference brings different people, disciplines, and levels of experience into one community. Its identity needed to feel open, energetic, and unmistakably collective.' },
    { title: 'Identity', statement: 'BUILT BY\nTHE COMMUNITY.', copy: 'The system uses a flexible visual structure that can hold technical information while still feeling celebratory and human.' },
    { title: 'Visual Language', copy: 'Bold colour, modular composition, and expressive graphic elements create continuity across speakers, sessions, schedules, and event communication.' },
    { title: 'Event World', copy: 'The identity scales across the website, stage environment, passes, signage, merchandise, social content, and post-event material.' }
  ], next: { name: 'NOMI', slug: 'nomi', note: 'Brand / Visual Identity' } }),
  galleryProject({ slug: 'nomi', number: '005', name: 'NOMI', descriptor: 'Brand / Visual Identity', tagline: 'LEARNING WITH\nA PERSONALITY.', intro: 'A warm visual identity for an adaptive learning product that responds to each learner.', year: '2022', world: 'nomi', platform: 'Digital Product · Campaign', projectType: 'Product Brand Identity',
    hero: { index: 1, title: 'CURIOUS BY DESIGN', ratio: 'ultra-wide', source: '/Nomi%20Branding%20Files/hero%20image.webp' },
    gallery: [
      { index: 3, title: 'COLOUR SYSTEM', ratio: '16:9', source: '/Nomi%20Branding%20Files/colour%20system.png' },
      { index: 4, title: 'TYPOGRAPHY', ratio: '16:9', source: '/Nomi%20Branding%20Files/typography.webp' },
      { index: 5, title: 'APP ICON', ratio: '1:1', source: '/Nomi%20Branding%20Files/app%20icon.webp' },
      { index: 6, title: 'FAVICON', ratio: '1:1', source: '/Nomi%20Branding%20Files/favicon.png' },
      { index: 2, title: 'NOMI MOODS', ratio: '16:9', source: '/Nomi%20Branding%20Files/Nomi%20moods.jpeg' },
      { index: 7, title: 'ILLUSTRATION 1', ratio: '16:9', source: '/Nomi%20Branding%20Files/illustration%201.png' },
      { index: 8, title: 'ILLUSTRATION 2', ratio: '16:9', source: '/Nomi%20Branding%20Files/illustration%202.png' },
      { index: 9, title: 'ILLUSTRATION 3', ratio: '16:9', source: '/Nomi%20Branding%20Files/illustration%203.png' },
      { index: 10, title: 'ILLUSTRATION 4', ratio: '16:9', source: '/Nomi%20Branding%20Files/illustration%204.png' },
      { index: 11, title: 'LEARNING DASHBOARD', ratio: '16:9', source: '/Nomi%20Branding%20Files/Nomi%20Learning%20Dashboard%20Mockup(1).webp' },
      { index: 12, title: 'STATIONERY', ratio: '16:9', source: '/Nomi%20Branding%20Files/stationery.webp' },
      { index: 13, title: 'SOCIAL MEDIA', ratio: '16:9', source: '/Nomi%20Branding%20Files/social%20media.webp' },
      { index: 14, title: 'BANNER', ratio: '3:4', source: '/Nomi%20Branding%20Files/banner.webp' },
      { index: 15, title: 'BILLBOARD', ratio: '16:9', source: '/Nomi%20Branding%20Files/billboard.webp' },
      { index: 16, title: 'MERCH 1', ratio: '1:1', source: '/Nomi%20Branding%20Files/merch%201.webp' },
      { index: 17, title: 'MERCH 2', ratio: '1:1', source: '/Nomi%20Branding%20Files/merch%202.webp' },
      { index: 18, title: 'MERCH 3', ratio: '1:1', source: '/Nomi%20Branding%20Files/merch%203.webp' },
      { index: 19, title: 'MERCH 4', ratio: '1:1', source: '/Nomi%20Branding%20Files/merch%204.webp' }
    ], story: [
      { title: 'Premise', copy: 'Adaptive learning can feel abstract or mechanical. Nomi needed a brand that made intelligence feel supportive, understandable, and personal.' },
      { title: 'Identity', statement: 'SMART ENOUGH\nTO FEEL HUMAN.', copy: 'The identity combines a clear learning system with a warm personality that can guide, encourage, explain, and celebrate progress.' },
      { title: 'Visual Language', copy: 'Colour, rounded forms, character expression, illustration, and approachable typography give the product a consistent emotional language.' },
      { title: 'Product World', copy: 'The brand extends through onboarding, subject discovery, assessed practice, progress, contextual tutoring, campaigns, and the marketing website.' }
    ], next: { name: 'BELSQUARED', slug: 'belsquared', note: 'Brand Identity · Packaging' } }),
  galleryProject({ slug: 'belsquared', number: '006', name: 'BELSQUARED', descriptor: 'Brand Identity · Packaging', tagline: 'A LITTLE CRUNCH.\nA LOT OF HAPPY.', intro: 'A joyful identity and packaging system that brings authentic African snacking into everyday moments.', year: '2023', world: 'belsquared', role: 'Founding Product & Brand Designer', platform: 'Packaging · E-commerce · Campaign', projectType: 'Client Brand Identity',
    hero: { index: 1, title: 'THREE-FLAVOUR PACKAGING FAMILY', ratio: 'ultra-wide', source: '/Belsquared%20Branding%20Files/04-three-flavour-packaging-family.webp' },
    gallery: [
      { index: 2, title: 'TYPOGRAPHY AND COLOUR SYSTEM', ratio: '16:9', source: '/Belsquared%20Branding%20Files/02-typography-and-colour-system.png' },
      { index: 3, title: 'SIGNATURE FLAVOUR HERO', ratio: '16:9', source: '/Belsquared%20Branding%20Files/03-signature-flavour-hero.webp' },
      { index: 4, title: 'THREE-FLAVOUR PACKAGING FAMILY', ratio: '16:9', source: '/Belsquared%20Branding%20Files/04-three-flavour-packaging-family.webp' },
      { index: 5, title: 'PACKAGING PATTERN', ratio: '16:9', source: '/Belsquared%20Branding%20Files/05-packaging-pattern.webp' },
      { index: 6, title: 'SIGNATURE POUCH ANIMATION', ratio: '16:9', source: '/Belsquared%20Branding%20Files/06-signature-pouch-animation.gif' },
      { index: 7, title: 'A LITTLE CRUNCH CAMPAIGN', ratio: '16:9', source: '/Belsquared%20Branding%20Files/07-a-little-crunch-campaign.webp' },
      { index: 8, title: 'COCONUT AND CINNAMON LIFESTYLE', ratio: '16:9', source: '/Belsquared%20Branding%20Files/08-coconut-cinnamon-lifestyle.webp' },
      { index: 9, title: 'SOCIAL STORY SYSTEM', ratio: '16:9', source: '/Belsquared%20Branding%20Files/09-social-story-system.webp' },
      { index: 10, title: 'OUTDOOR CAMPAIGN WALL', ratio: '16:9', source: '/Belsquared%20Branding%20Files/10-outdoor-campaign-wall.webp' },
      { index: 11, title: 'CONSUMER AND SHIPPING TOUCHPOINTS', ratio: '16:9', source: '/Belsquared%20Branding%20Files/11-consumer-and-shipping-touchpoints.webp' },
      { index: 12, title: 'PICNIC LIFESTYLE', ratio: '16:9', source: '/Belsquared%20Branding%20Files/12-picnic-lifestyle.webp' },
      { index: 13, title: 'COCONUT BILLBOARD', ratio: '16:9', source: '/Belsquared%20Branding%20Files/13-coconut-billboard.webp' },
      { index: 14, title: 'PACKAGING AND LIFESTYLE', ratio: '16:9', source: '/Belsquared%20Branding%20Files/14-packaging-and-lifestyle.webp' },
      { index: 15, title: 'CRUNCH PRODUCT COMPOSITION', ratio: '16:9', source: '/Belsquared%20Branding%20Files/15-crunch-product-composition.webp' },
      { index: 16, title: 'LOGO ON GINGHAM', ratio: '16:9', source: '/Belsquared%20Branding%20Files/16-logo-on-gingham.webp' }
    ], story: [
    { title: 'Premise', copy: 'Belsquared needed to make authentic African snacks feel familiar, joyful, and easy to recognise across a growing range. The system had to organise flavours and product information without losing the warmth of the food or the people around it.' },
    { title: 'Identity', statement: 'SIMPLE SHAPES.\nSTRONG RECALL.', copy: 'Clear geometry, bold typography, and repeatable graphic devices create recognition at shelf distance, in a social feed, and throughout the shopping experience.' },
    { title: 'Visual Language', copy: 'Each flavour receives its own colour and product expression while typography, pattern, composition, and photography hold the family together. The result is flexible enough for campaigns but disciplined enough for packaging.' },
    { title: 'Packaging', copy: 'The architecture scales across three flavour pouches, shipping touchpoints, social stories, outdoor campaigns, lifestyle imagery, and e-commerce, with one system supporting a customer experience serving more than 1,000 people.' }
  ], next: { name: 'SIDE B', slug: 'side-b', note: 'Brand Identity · Packaging · Art Direction' } })
]

