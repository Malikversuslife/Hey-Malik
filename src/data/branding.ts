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
  { id: 'b-finlancer', index: '001', slug: 'finlancer', title: 'FINLANCER', category: 'BRANDING', descriptor: 'Brand Identity · Fintech', ratio: '16:9', caseStudy: 'live', cover: '/finlancer/cover.webp' },
  { id: 'b-belsquared', index: '002', slug: 'belsquared', title: 'BELSQUARED', category: 'BRANDING', descriptor: 'Brand Identity · Packaging · Food', ratio: '16:9', caseStudy: 'live', cover: '/belsquared/cover.webp' },
  { id: 'b-the-kim-couture', index: '003', slug: 'the-kim-couture', title: 'THE KIM COUTURE', category: 'BRANDING', descriptor: 'Brand Identity · Fashion', ratio: '3:4', caseStudy: 'live', cover: '/Kim%20Branding%20files/Kim%20Thubnail.webp' },
  { id: 'b-side-b', index: '004', slug: 'side-b', title: 'SIDE B', category: 'BRANDING', descriptor: 'Brand Identity · Packaging · Art Direction', ratio: 'ultra-wide', caseStudy: 'live', cover: '/side-b/cover.webp' },
  { id: 'b-nomi', index: '005', slug: 'nomi', title: 'NOMI', category: 'BRANDING', descriptor: 'Brand Identity · Education', ratio: '16:9', caseStudy: 'live', cover: '/nomi/cover.webp' },
  { id: 'b-logofolio', index: '006', slug: 'logofolio', title: 'LOGOFOLIO', category: 'BRANDING', descriptor: 'Logo Design', ratio: '16:9', caseStudy: 'live', cover: '/logofolio/cover.webp' }
]

// Boards not already shown inside the key decisions (src/data/cases/brands.ts).
const finlancerBrandGallery: BrandMediaData[] = ([
  ['Couple', 'couple'], ['Sign and studio', 'sign-studio'], ['Stationery', 'stationery'], ['Portrait', 'portrait-logo']
] as const).map(([title, file], position) => ({
  index: position + 2,
  title: title.toUpperCase(),
  ratio: '16:9' as const,
  source: `/finlancer/${file}.webp`,
  alt: `Finlancer brand identity: ${title.toLowerCase()}`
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

// Logofolio has no case study text: its page is only these boards, in this order.
export const logofolioBoards: { file: string; name: string }[] = [
  { file: 'kim-couture', name: 'The Kim Couture' },
  { file: 'peor-pantheon', name: 'Peor Pantheon' },
  { file: 'sit-n-fill', name: 'Sit ‘n’ Fill' },
  { file: 'nexus-events', name: 'Nexus Events' },
  { file: 'helios-on-neptune', name: 'Helios On Neptune' },
  { file: 'dollies-haven', name: 'Dollie’s Haven' },
  { file: 'imaginate-mark', name: 'Imaginate, logomark' },
  { file: 'zico-manni', name: 'Zico Manni' },
  { file: 'true-harmony', name: 'True Harmony' },
  { file: 'belsquared', name: 'Belsquared' },
  { file: 'imaginate', name: 'Imaginate, wordmark' },
  { file: 'leads-gate', name: 'Leads Gate' },
  { file: 'aspire-now', name: 'Aspire Now' },
  { file: 'ar', name: 'AR' },
  { file: 'sura', name: 'Sura' },
  { file: 'designing-malik', name: 'Designing Malik' },
  { file: 'chiplenn', name: 'Chiplenn' },
  { file: 'eric-ahmad', name: 'Eric Ahmad' },
  { file: 'gems-unbroken', name: 'Gems Unbroken' },
  { file: 'dome', name: 'Dome' }
]

export const brandProjects: BrandProject[] = [
  galleryProject({
    slug: 'side-b', number: '001', name: 'SIDE B', descriptor: 'Brand Identity · Packaging · Art Direction', tagline: 'OLD STUFF.\nNEW SOCKS.',
    intro: 'SIDE B is a sock label where every pair works like a cassette tape. It has a name, a number, a colour and one old object with a story.', year: '2026', world: 'sideb',
    hero: { index: 1, title: 'CAMPAIGN', ratio: '16:9', source: '/side-b/campaign.webp', alt: 'Side B campaign: a yellow and a pink embroidered sock hanging over an old red television, with the line “Old stuff. New socks.”' },
    // Boards not already shown inside the key decisions (src/data/cases/brands.ts).
    gallery: [
      { index: 2, title: 'LOGO SIZES', ratio: '16:9', source: '/side-b/logo-versions.webp' },
      { index: 3, title: 'LOGO ON COLOUR', ratio: '16:9', source: '/side-b/logo-colour.webp' },
      { index: 4, title: 'LOGO MISUSE', ratio: '16:9', source: '/side-b/logo-misuse.webp' },
      { index: 5, title: 'COLOUR PAIRS', ratio: '16:9', source: '/side-b/colour-pairs.webp' },
      { index: 6, title: 'TYPE SYSTEM', ratio: '16:9', source: '/side-b/type.webp' },
      { index: 7, title: 'THE TAPE', ratio: '16:9', source: '/side-b/real-tape.webp' },
      { index: 8, title: 'PHOTOGRAPHY RULES', ratio: '16:9', source: '/side-b/photography.webp' },
      { index: 9, title: 'STORIES', ratio: '16:9', source: '/side-b/stories.webp' },
      { index: 10, title: 'WEBSITE ON PHONE', ratio: '16:9', source: '/side-b/website-phone.webp' }
    ],
    story: [
      { title: 'Premise', statement: 'EVERY PAIR IS A TAPE.', copy: 'Side B is the side worth turning over for. Every pair has a name, a number, a colour and one old object with a story.' },
      { title: 'Identity', copy: 'A leaning clover, a soft heavy wordmark and one promise underlined.' },
      { title: 'Product', copy: 'Five drops, each with one object, stitched and never printed.' },
      { title: 'Packaging', copy: 'The tape label sits in the same place on every box and tag.' },
      { title: 'Campaign', statement: 'OLD STUFF.\nNEW SOCKS.', copy: 'Socks photographed with the objects they are named after, then worn on the street.' },
      { title: 'Digital', copy: 'Stories, a shop and a clickable prototype.' }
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
  galleryProject({ slug: 'finlancer', number: '003', name: 'FINLANCER', descriptor: 'Brand / Visual Identity', tagline: 'EVERY PAYMENT,\nIN ITS PLACE.', intro: 'Finlancer is a money app for freelancers. Every payment is split the moment it arrives: what you can use, what is set aside for tax and what goes to your goals.', year: '2026', world: 'finlancer', role: 'Product & Brand Designer', platform: 'Digital Product · Web · Campaign', projectType: 'Brand Identity', story: [
    { title: 'Premise', statement: 'EVERY PAYMENT,\nIN ITS PLACE.', copy: 'Finlancer splits every payment the moment it arrives: what you can use, what is set aside for tax and what goes to your goals.' },
    { title: 'Identity', copy: 'The existing logo, recoloured in lavender, navy and mint. Its three pieces carry the idea: one payment, three places.' },
    { title: 'Visual Language', copy: 'Lavender leads. Bricolage Grotesque sets headlines and amounts, Hanken Grotesk sets text and the app, and DM Mono sets labels.' },
    { title: 'Application', copy: 'People with real app screens, posters, billboards, signage, stationery, a social profile and the app listing.' }
  ], hero: { index: 1, title: 'HOARDING', ratio: '16:9', source: '/finlancer/hoarding.webp', alt: 'Finlancer posters in lavender along a street hoarding, with benches in front' }, gallery: finlancerBrandGallery, next: { name: 'NOMI', slug: 'nomi', note: 'Brand / Visual Identity' } }),
  galleryProject({ slug: 'pycon-nigeria-2024', number: '004', name: 'PYCON NIGERIA 2024', descriptor: 'Conference Identity', tagline: 'A COMMUNITY\nIN MOTION.', intro: 'A conference identity designed to bring the energy of Nigeria’s Python community into one coherent experience.', year: '2024', world: 'pycon', story: [
    { title: 'Premise', copy: 'The conference brings different people, disciplines, and levels of experience into one community. Its identity needed to feel open, energetic, and unmistakably collective.' },
    { title: 'Identity', statement: 'BUILT BY\nTHE COMMUNITY.', copy: 'The system uses a flexible visual structure that can hold technical information while still feeling celebratory and human.' },
    { title: 'Visual Language', copy: 'Bold colour, modular composition, and expressive graphic elements create continuity across speakers, sessions, schedules, and event communication.' },
    { title: 'Event World', copy: 'The identity scales across the website, stage environment, passes, signage, merchandise, social content, and post-event material.' }
  ], next: { name: 'NOMI', slug: 'nomi', note: 'Brand / Visual Identity' } }),
  galleryProject({ slug: 'nomi', number: '005', name: 'NOMI', descriptor: 'Brand / Visual Identity', tagline: 'LEARNS HOW\nYOU LEARN.', intro: 'Nomi is an AI learning companion for secondary-school students. The identity puts its character, the tutor, at the centre of everything.', year: '2026', world: 'nomi', platform: 'Digital Product · Campaign', projectType: 'Product Brand Identity',
    hero: { index: 1, title: 'LEARNS HOW YOU LEARN', ratio: '16:9', source: '/nomi/hero.webp', alt: 'Nomi, a purple character with a white face, looking up from the bottom of a yellow board under the line “Learns how you learn.”' },
    // Boards not already shown inside the key decisions (src/data/cases/brands.ts).
    gallery: [
      { index: 2, title: 'BUSINESS CARDS UP CLOSE', ratio: '16:9', source: '/nomi/cards-pair.webp' },
      { index: 3, title: 'PRACTICE AND PROGRESS', ratio: '16:9', source: '/nomi/word-squares.webp' },
      { index: 4, title: 'STORIES', ratio: '16:9', source: '/nomi/stories.webp' },
      { index: 5, title: 'BANNER', ratio: '16:9', source: '/nomi/banner.webp' }
    ], story: [
      { title: 'Premise', statement: 'NOMI LEARNS\nHOW YOU LEARN.', copy: 'After every answer, Nomi changes what comes next. The character is the tutor, so it leads the brand.' },
      { title: 'Identity', copy: 'A flat redraw of the mascot with eight moods, and a round wordmark with one mint dot.' },
      { title: 'Visual Language', copy: 'Purple belongs to Nomi. Yellow, mint, blue and pink backgrounds let it stand out, and Nunito sets every word.' },
      { title: 'Application', copy: 'App icon, stickers, a hoodie, business cards, stories, posters and bus shelters.' }
    ], next: { name: 'BELSQUARED', slug: 'belsquared', note: 'Brand Identity · Packaging' } }),
  galleryProject({ slug: 'belsquared', number: '006', name: 'BELSQUARED', descriptor: 'Brand Identity · Packaging', tagline: 'A LITTLE CRUNCH.\nA LOT OF HAPPY.', intro: 'Belsquared Foods makes authentic African chin-chin in Ontario, Canada. The identity starts with its logo, a frying pan, and puts the snack in every picture.', year: '2023', world: 'belsquared', role: 'Founding Product & Brand Designer', platform: 'Packaging · Merchandise · Campaign', projectType: 'Client Brand Identity',
    hero: { index: 1, title: 'BELSQUARED', ratio: '16:9', source: '/belsquared/hero.webp', alt: 'One golden piece of chin-chin resting on the word “Belsquared” in red, on a sunlit yellow wall' },
    // Boards not already shown inside the key decisions (src/data/cases/brands.ts).
    gallery: [
      { index: 2, title: 'TWO SIGNATURE PACKS', ratio: '16:9', source: '/belsquared/signature-pair.webp' },
      { index: 3, title: 'BOWL AND PACK', ratio: '16:9', source: '/belsquared/bowl-pack.webp' },
      { index: 4, title: 'UP CLOSE', ratio: '16:9', source: '/belsquared/close-up.webp' },
      { index: 5, title: 'SNACK HAPPY', ratio: '16:9', source: '/belsquared/closing.webp' }
    ], story: [
      { title: 'Premise', statement: 'A LITTLE CRUNCH.\nA LOT OF HAPPY.', copy: 'Chin-chin is small golden pieces of fried dough: sweet, crunchy and savoury. The brand is as simple and cheerful as the snack.' },
      { title: 'Identity', copy: 'The logo is a frying pan, so the brand starts there too. One loud typeface, Shrikhand, says everything big.' },
      { title: 'Visual Language', copy: 'Signature is red, Coconut is blue and Cinnamon is yellow. The same three colours fill the walls, posters and stories.' },
      { title: 'Application', copy: 'Three flavour packs, a supermarket shelf, a vending machine, delivery boxes, merchandise, posters and Instagram.' }
    ], next: { name: 'SIDE B', slug: 'side-b', note: 'Brand Identity · Packaging · Art Direction' } }),
  galleryProject({ slug: 'logofolio', number: '007', name: 'LOGOFOLIO', descriptor: 'Logo Design', tagline: 'LOGOS AND MARKS,\nONE BOARD EACH.', intro: 'A collection of logos and marks, each on its own gradient board.', year: '', world: 'logofolio', story: [], gallery: [], next: { name: 'FINLANCER', slug: 'finlancer', note: 'Brand Identity · Fintech' } })
]

