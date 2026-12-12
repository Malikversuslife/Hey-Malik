import type { CaseStudyContent } from '../../components/case/CaseStudy'
import { brandProjects, type BrandMediaData } from '../branding'

type BrandText = Omit<CaseStudyContent, 'slug' | 'media'> & {
  /** Caption for each gallery image, keyed by its title in the branding data. */
  captions: Record<string, [title: string, caption: string]>
}

const WIDE = new Set(['16:9', '21:9', 'ultra-wide'])

function toCase(slug: string, text: BrandText): CaseStudyContent {
  const project = brandProjects.find(entry => entry.slug === slug)
  const seen = new Set<string>()
  const gallery = (project?.movements ?? []).flatMap(movement => movement.segments).flatMap(segment =>
    segment.kind === 'media' ? [segment.media] : segment.kind === 'pair' ? [segment.left, segment.right] : segment.kind === 'grid' ? segment.tiles : [])
    .filter((media): media is BrandMediaData & { source: string } => !!media.source)
    .filter(media => !seen.has(media.source) && !!seen.add(media.source))
    .filter(media => media.source !== project?.hero.source)
  const { captions, ...rest } = text
  return {
    slug: `brand-${slug}`,
    ...rest,
    media: gallery.map(media => {
      const [title, caption] = captions[media.title] ?? [media.title, '']
      return { src: media.source, title, caption, layout: WIDE.has(media.ratio ?? '16:9') ? 'full' : 'half' }
    }),
  }
}

export const brandCases: Record<string, CaseStudyContent> = {
  'side-b': toCase('side-b', {
    overview: {
      statement: 'Old stuff. New socks.',
      body: ['SIDE B is a sock label built on a simple belief: the objects we stop noticing deserve as much attention as the ones we talk about. This pilot walks a full brand arc, from first mark to product world, packaging, campaign and digital space, for the people who dress for themselves.'],
    },
    problem: {
      statement: 'Socks are the most ordinary object in the drawer.',
      body: ['Socks are old stuff: repeated daily, worn without ceremony, noticed last. SIDE B starts where most brands stop looking.'],
    },
    role: { statement: 'Brand and visual designer.', points: ['Brand identity', 'Packaging', 'Art direction', 'Campaign and digital'] },
    decisions: [
      { title: 'Identity', statement: 'A small icon. A bigger story.', body: ['The mark had to live on a hang tag, hold its own on a sock, and survive a billboard three stories up.'] },
      { title: 'Visual language', statement: 'Illustration and photography share one voice.', body: ['The drawn world extends what the real world gives it.'] },
      { title: 'Product world', statement: 'Press play.', body: ['A sock is the closest a brand gets to living with you, so each drop carries its own object and colour.'] },
      { title: 'Packaging', statement: 'The same point of view, from box to catalogue.', body: ['Packaging carries the same point of view as the sock, from the shipping box to the catalogue.'] },
    ],
    outcome: {
      statement: 'A full brand arc across product, campaign and digital.',
      body: ['The campaign treats the sock like a cultural artefact: big enough to claim the street, small enough to be worn. Online, the same voice works at thumb-motion size across feed, story, store and reel.'],
    },
    captions: {
      'LOGO SYSTEM': ['Logo system', 'The clover mark and wordmark with the “Old stuff. New socks.” line.'],
      'CONSTRUCTION GRID': ['Construction grid', 'How the clover is built, and the clear space and minimum sizes that keep it legible on a tag.'],
      'COLOUR STUDY': ['Colour study', 'The palette tested on real objects, from a backpack to a skateboard.'],
      'ILLUSTRATION SYSTEM': ['Illustration system', 'Cassettes, controllers, cherries and trainers drawn as one cast of characters.'],
      'REAL × ILLUSTRATED': ['Real × illustrated', 'Photographed objects and drawn graphics sharing the same scene.'],
      'DROP 001': ['Drop 001', 'Blue, with a cassette motif.'],
      'DROP 002': ['Drop 002', 'Cream with a blue and red stripe and a TV motif.'],
      'DROP 003': ['Drop 003', 'Red with a game-controller motif.'],
      'DROP 004': ['Drop 004', 'Yellow with a cassette-player motif.'],
      'DROP 005': ['Drop 005', 'Green with a skateboard motif.'],
      'DROP 006': ['Drop 006', 'Purple, shot in an arcade setting.'],
      'DROP 007': ['Drop 007', 'A mismatched pair: one yellow, one purple.'],
      'EMBROIDERY DETAIL': ['Embroidery detail', 'The wordmark and patches stitched at sock scale.'],
      'TAGS AND LABELS': ['Tags and labels', 'Hang tags, woven labels and stickers carrying the brand lines.'],
      'ALL PACKAGING': ['Packaging family', 'Illustrated boxes, one for each drop.'],
      'FRAME 22': ['Tote', 'A canvas tote using the illustration system.'],
      'FRAME 35': ['Campaign still', 'White socks with the “A small icon. A bigger story.” line.'],
    },
  }),
  'the-kim-couture': toCase('the-kim-couture', {
    overview: { statement: 'Made to be remembered.', body: ['A fashion identity shaped through elegance, confidence, and a clear visual point of view.'] },
    problem: {
      statement: 'Expressive, without competing with the clothes.',
      body: ['The identity needed to feel considered and expressive without competing with the clothes, giving each collection a confident frame.'],
    },
    role: { statement: 'Brand and visual designer.', points: ['Brand identity', 'Typography and colour', 'Packaging and labels', 'Campaign and social'] },
    decisions: [
      { title: 'Identity', statement: 'Quiet form. Clear presence.', body: ['Typography, proportion and restraint give the brand a recognisable presence across large and small applications.'] },
      { title: 'Visual language', statement: 'Let each garment lead.', body: ['A controlled visual language keeps photography, campaign layouts and product communication connected while leaving space for the clothes.'] },
    ],
    outcome: {
      statement: 'One coherent fashion identity across every touchpoint.',
      body: ['The system extends across labels, packaging, campaign material, social content and digital touchpoints.'],
    },
    captions: {
      'LUXURY BRAND BOARD': ['Brand board', 'Deep brown, ivory and black, with fabric and finish references.'],
      'LOGO GRID': ['Logo', 'The monogram and wordmark with their construction and lockups.'],
      'TYPOGRAPHY BOARD': ['Typography', 'Tenor Sans, Playfair Display and Allura, each with a defined role.'],
      'EDITORIAL MOODBOARD': ['Editorial moodboard', 'Bridal and evening references that set the tone for photography.'],
      'LUXURY BRAND CARDS': ['Brand cards', 'Business cards in brown and black with the monogram.'],
      'LABEL COLLECTION': ['Label collection', 'Woven labels, hang tags and size labels.'],
      'COUTURE ELEGANCE': ['Couture elegance', 'Campaign photography in the brand’s warm tones.'],
      'GOLDEN HOUR BRIDE': ['Golden hour bride', 'Bridal campaign imagery with the monogram as a quiet signature.'],
      'GRAND ATELIER': ['Grand atelier', 'Campaign photography inside an atelier setting.'],
      'BRIDAL SHOWROOM': ['Bridal showroom', 'The identity applied to a retail interior.'],
      'LUXURY PACKAGING': ['Packaging', 'A brown gift box with tissue and a sealed card.'],
      'SHOPPING BAG DISPLAY': ['Shopping bag', 'The carrier bag in brown and ivory.'],
      'SOCIAL MEDIA': ['Social media', 'Post templates that keep the garment in front.'],
      'GOLDEN HOUR CAMPAIGN': ['Outdoor campaign', 'A large-format campaign on a city façade.'],
      'LOOKBOOK FLATLAY': ['Lookbook', 'The printed lookbook with editorial layouts.'],
    },
  }),
  finlancer: toCase('finlancer', {
    overview: { statement: 'Finance for independent work.', body: ['A visual identity for a financial product built around the realities of independent work.'] },
    problem: {
      statement: 'Capable, without the cold language of banking.',
      body: ['Independent professionals often manage irregular income, tax, invoices, expenses and goals across disconnected tools. Finlancer needed to feel financially capable without adopting the cold, institutional language of traditional banking.'],
    },
    role: { statement: 'Product and brand designer.', points: ['Product brand identity', 'Digital product', 'Web', 'Campaign'] },
    decisions: [
      { title: 'Identity', statement: 'Clarity for every move.', body: ['The identity balances the stability expected from a financial product with the flexibility and momentum of freelance work. The mark, word system and structured compositions make variable financial activity feel organised.'] },
      { title: 'Visual language', statement: 'Complex information, a clear rhythm.', body: ['A disciplined system of type, colour, iconography, grids and interface-led composition. Repetition creates recognition while open space keeps it calm.'] },
      { title: 'Brand as product infrastructure', statement: 'Designed as infrastructure, not a layer around the product.', body: ['The same rules run through the app, so the brand and the product speak with one voice.'] },
    ],
    outcome: {
      statement: 'One identity across 108 screens and every touchpoint.',
      body: ['The identity moves consistently across 108 mobile screens, the website, social communication, outdoor material, stationery and everyday financial touchpoints.'],
    },
    captions: {
      'STATEMENT': ['Statement', '“Independent work does not move in a straight line,” set beside the brand on a bus shelter.'],
      'FULL AND QUIET': ['Full and quiet', 'The headline system: some months are full, some are quiet.'],
      'BOTH': ['Both', '“Your money needs a system that understands both”: the busy month and the slow one, side by side.'],
      'MONTH GRID': ['Month grid', '“Your work. Your money. In motion.” with a single rising column.'],
      'MANIFESTO': ['Manifesto', 'Unpredictable income turned into forward motion.'],
      'SYMBOL': ['Symbol', 'The interlocking mark and wordmark on navy and green.'],
      'LAND ART': ['Land art', 'The symbol at landscape scale.'],
      'CONSTRUCTION': ['Construction', 'Four pieces, three colours, one open centre.'],
      'PEOPLE': ['People', 'Designers, photographers, developers, consultants and writers, each with their own income pattern.'],
      'TYPEFACE': ['Typeface', 'One typeface with every height: a custom display face beside SF Pro, Inter and Geist Mono.'],
      'TWELVE WORDMARKS': ['Twelve wordmarks', 'A wordmark for every month, each with a different rhythm.'],
      'SKYLINE': ['Skyline', 'The wordmark as a row of columns of different heights.'],
      'COLOUR': ['Colour', 'Navy, green, yellow, calm white and paper.'],
      'ICONS': ['Icons', 'The functional icon set.'],
      'ONE PAYMENT': ['One payment', 'A single $2,400 payment split into $1,560, $600 and $240.'],
      'MONOLITH': ['Monolith', 'The app on a phone in front of the yellow column.'],
      'INCOME': ['Income', '“Income that adds up”, pairing a stacked-column sculpture with the app’s income card.'],
      'INVOICES': ['Invoices', '“Invoices that keep moving”, with the invoice list beside it.'],
      'TAX': ['Tax', '“Tax without the surprise”, with the tax reserve card.'],
      'GOALS': ['Goals', '“Goals with momentum”, with a savings goal card.'],
      'IN HAND': ['In hand', 'Intelligence on a phone: everything between getting paid and knowing what to do next.'],
      'WEBSITE ON LAPTOP': ['Website', 'The marketing site on a laptop.'],
      'YEAR DESK': ['Year desk', 'Twelve months as a desk object.'],
      'SOCIAL': ['Social', 'Social posts built from the headline system and app screens.'],
      'POSTER WALL': ['Poster wall', 'Three posters in yellow, navy and green.'],
      'BILLBOARD': ['Billboard', '“Every payment, explained” on a city billboard.'],
      'TOTE': ['Tote', 'A navy tote with the symbol.'],
      'STATIONERY': ['Stationery', 'Cards, letterhead and envelopes.'],
      'PIN': ['Pin', 'The symbol as an enamel pin.'],
      'APP ICON': ['App icon', 'The symbol on the home screen.'],
      'WATCH': ['Watch', 'An income notification on the wrist.'],
      'CLOSING': ['Closing', 'Independent by design.'],
    },
  }),
  nomi: toCase('nomi', {
    overview: { statement: 'Learning with a personality.', body: ['A warm visual identity for an adaptive learning product that responds to each learner.'] },
    problem: {
      statement: 'Adaptive learning can feel abstract or mechanical.',
      body: ['Nomi needed a brand that made intelligence feel supportive, understandable and personal.'],
    },
    role: { statement: 'Brand and visual designer.', points: ['Product brand identity', 'Character and illustration', 'Digital product', 'Campaign'] },
    decisions: [
      { title: 'Identity', statement: 'Smart enough to feel human.', body: ['A clear learning system paired with a warm personality that can guide, encourage, explain and celebrate progress.'] },
      { title: 'Visual language', statement: 'One consistent emotional language.', body: ['Colour, rounded forms, character expression, illustration and approachable typography.'] },
    ],
    outcome: {
      statement: 'A brand that lives inside the product.',
      body: ['The brand extends through onboarding, subject discovery, assessed practice, progress, contextual tutoring, campaigns and the marketing website.'],
    },
    captions: {
      'COLOUR SYSTEM': ['Colour system', 'Primary purple with mint, yellow, pink and lavender, plus neutrals for text and surfaces.'],
      'TYPOGRAPHY': ['Typography', 'A custom wordmark, Bricolage Grotesque for headings and Inter for interface text.'],
      'APP ICON': ['App icon', 'Nomi on the home screen beside subject icons.'],
      'FAVICON': ['Favicon', 'The character at browser-tab size.'],
      'NOMI MOODS': ['Nomi moods', 'The character sheet of expressions used across the product.'],
      'ILLUSTRATION 1': ['Illustration: reading', 'A learner settled in with a book.'],
      'ILLUSTRATION 2': ['Illustration: ideas', 'A learner surrounded by notes and Nomi.'],
      'ILLUSTRATION 3': ['Illustration: planning', 'A learner beside a study calendar.'],
      'ILLUSTRATION 4': ['Illustration: momentum', 'Nomi on a skateboard.'],
      'LEARNING DASHBOARD': ['Learning dashboard', 'The identity inside the product dashboard.'],
      'STATIONERY': ['Notebook', 'A Nomi notebook: “Curiosity builds brighter tomorrows.”'],
      'SOCIAL MEDIA': ['Social media', 'Posts that pair short lines with Nomi.'],
      'BANNER': ['Street banners', '“A kinder way to learn” on lamppost banners.'],
      'BILLBOARD': ['Billboard', '“A kinder way to learn” at billboard scale.'],
      'MERCH 1': ['Hoodie', 'A cream hoodie with the wordmark.'],
      'MERCH 2': ['Cap', 'A cap with the character mark.'],
      'MERCH 3': ['Bottle', 'A water bottle with Nomi.'],
      'MERCH 4': ['Tote', 'A tote with the celebrating Nomi.'],
    },
  }),
  belsquared: toCase('belsquared', {
    overview: { statement: 'A little crunch. A lot of happy.', body: ['A joyful identity and packaging system that brings authentic African snacking into everyday moments.'] },
    problem: {
      statement: 'Familiar, joyful and easy to recognise across a growing range.',
      body: ['Belsquared needed to make authentic African snacks feel familiar and joyful. The system had to organise flavours and product information without losing the warmth of the food or the people around it.'],
    },
    role: { statement: 'Founding product and brand designer.', points: ['Brand identity', 'Packaging', 'E-commerce', 'Campaign'] },
    decisions: [
      { title: 'Identity', statement: 'Simple shapes. Strong recall.', body: ['Clear geometry, bold typography and repeatable graphic devices create recognition at shelf distance, in a social feed and throughout the shopping experience.'] },
      { title: 'Visual language', statement: 'One family, a colour for each flavour.', body: ['Each flavour has its own colour and expression while typography, pattern, composition and photography hold the family together: flexible enough for campaigns, disciplined enough for packaging.'] },
    ],
    outcome: {
      statement: 'One system for a customer experience serving more than 1,000 people.',
      body: ['The architecture scales across three flavour pouches, shipping touchpoints, social stories, outdoor campaigns, lifestyle imagery and e-commerce.'],
    },
    captions: {
      'TYPOGRAPHY AND COLOUR SYSTEM': ['Typography and colour', 'Shrikhand and Roboto, with a colour for each flavour.'],
      'SIGNATURE FLAVOUR HERO': ['Signature flavour', 'The red Signature pouch presented on a tray.'],
      'PACKAGING PATTERN': ['Packaging pattern', 'The three pouches repeated as a pattern.'],
      'SIGNATURE POUCH ANIMATION': ['Signature pouch', 'The Signature pouch on its own colour.'],
      'A LITTLE CRUNCH CAMPAIGN': ['Campaign', '“A little crunch. A lot of happy.”'],
      'COCONUT AND CINNAMON LIFESTYLE': ['Coconut and cinnamon', 'Lifestyle photography for two flavours.'],
      'SOCIAL STORY SYSTEM': ['Social stories', 'Story templates: “Made for happy moments.”'],
      'OUTDOOR CAMPAIGN WALL': ['Outdoor wall', 'The campaign across a street wall.'],
      'CONSUMER AND SHIPPING TOUCHPOINTS': ['Shipping touchpoints', 'Branded boxes alongside the product moment.'],
      'PICNIC LIFESTYLE': ['Picnic', 'The pouches in a picnic setting.'],
      'COCONUT BILLBOARD': ['Billboard', 'The campaign line on a roadside billboard.'],
      'PACKAGING AND LIFESTYLE': ['Packaging and lifestyle', 'Product and people side by side.'],
      'CRUNCH PRODUCT COMPOSITION': ['Crunch', 'The product up close with the repeated “Crunch.” line.'],
      'LOGO ON GINGHAM': ['Logo', 'The roundel logo on blue gingham.'],
    },
  }),
}
