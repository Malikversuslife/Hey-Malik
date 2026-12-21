import type { CaseMediaItem, CaseStudyContent } from '../../components/case/CaseStudy'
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

const sideB = (file: string, title: string, caption: string, layout: CaseMediaItem['layout'] = 'full'): CaseMediaItem =>
  ({ src: `/side-b/${file}.webp`, small: `/side-b/${file}-sm.webp`, title, caption, layout })

export const brandCases: Record<string, CaseStudyContent> = {
  'side-b': toCase('side-b', {
    overview: {
      statement: 'Every pair is a tape.',
      body: ['SIDE B is a sock label built around old objects. Every pair works like a cassette: it has a name, a number, a colour and one old object with a story. The label stays the same and everything else can change.'],
    },
    problem: {
      statement: 'Socks are the most ordinary thing in the drawer.',
      body: ['They get worn every day and noticed last. SIDE B needed a reason to pick one pair over another, and a system that could take a new drop without being redesigned each time.'],
    },
    role: { statement: 'Brand and visual designer.', points: ['Brand identity', 'Packaging', 'Art direction', 'Campaign and digital'] },
    decisions: [
      {
        title: 'Idea', statement: 'One label that never moves.',
        body: ['A tape label already knows how to hold a name, a number and a stripe. I used it as the layout for the whole brand, so a new drop only needs a new name, colour and object.'],
        media: [
          sideB('idea', 'Every pair is a tape', 'The idea on one page.'),
          sideB('tape-label', 'The tape label', 'The five parts of the label: name, number, stripe, window and sign-off.'),
          sideB('five-tapes', 'Five tapes', 'The first five drops, each with its own colour.'),
        ],
      },
      {
        title: 'Logo', statement: 'A leaning clover and a soft, heavy wordmark.',
        body: ['The clover is a little off balance on purpose. I measured both drawings from one clover petal, so the lean, the gaps and the clear space can be repeated exactly.'],
        media: [
          sideB('logo', 'Logo', 'Clover, wordmark and one promise underlined.'),
          sideB('clover-grid', 'The clover, measured', 'One petal is the unit for everything else.'),
          sideB('logo-grid', 'The logo, measured', 'How the letters climb, where they touch and how much room they need.'),
        ],
      },
      {
        title: 'Colour and type', statement: 'One drop, one colour.',
        body: ['Navy, cream and cherry are always there. Each drop then picks one lead colour and one stripe. The knit shades are for fabric backgrounds on screen, so large areas of colour feel like the product.'],
        media: [
          sideB('colour-palette', 'Colour', 'Flat colours, with softer knit shades for fabric backgrounds.'),
          sideB('headline', 'Headline type', 'Bagel Fat One: loud, round and easy to read.'),
        ],
      },
      {
        title: 'Product', statement: 'Stitched, never printed.',
        body: ['Each drop gets one object, drawn with a thick navy outline and flat colour. The same object is embroidered on both socks, on the outside of the leg.'],
        media: [
          sideB('collection', 'The collection', 'Walkman, TV, Skate, Arcade and The Pair.'),
          sideB('stitching', 'Embroidery', 'The stitching up close.'),
          sideB('drawings', 'Drawings', 'The drawings behind the embroidery, boxes and stickers.'),
        ],
      },
      {
        title: 'Packaging', statement: 'Find your drop from across the shop.',
        body: ['The label sits in the same place on every box, so the range lines up in a row. Swing tags follow the same layout, and stickers carry the drawings onto lockers, laptops and decks.'],
        media: [
          sideB('boxes', 'Boxes', 'The full range, side by side.'),
          sideB('box-opened', 'Box opened', 'The object on the lid is the one on the socks inside.', 'half'),
          sideB('swing-tags', 'Swing tags', 'Same label, same circle, one hole at the top.', 'half'),
          sideB('stickers', 'Stickers', 'For anything else you own.'),
        ],
      },
      {
        title: 'Campaign', statement: 'Dry, soft and real.',
        body: ['Every pair is shown with the object it is named after, in soft window light on plain paper. When people wear them, we stay below the knee and keep real walls and real ground in the frame.'],
        media: [
          sideB('lagos', 'Lagos', 'The TV pair, worn on a Lagos street.'),
          sideB('campaign-set', 'Campaign set', 'Skate, TV and Arcade, each with its object.'),
          sideB('on-the-leg', 'On the leg', 'The rules for showing socks being worn.'),
          sideB('posters', 'Posters', 'Three posters, one line of type each.'),
        ],
      },
      {
        title: 'Digital', statement: 'Photo first, one line, one thing to tap.',
        body: ['Stories and the shop use the same colours, type and tape label as the boxes. I also built the shop as a clickable prototype, so you can open a drop, look through the photos and add a pair to the bag.'],
        media: [
          sideB('website', 'Website', 'The shop on a laptop.'),
          sideB('website-pages', 'Website pages', 'Home and product pages.', 'half'),
          sideB('stories-phone', 'Stories on phone', 'Three drops as stories.', 'half'),
        ],
      },
    ],
    outcome: {
      statement: 'One label, five drops, every surface.',
      body: ['The result is a full identity that runs from the logo to socks, boxes, tags, posters, stories and a shop. A sixth drop would need a name, a number, two colours and one drawing.'],
    },
    captions: {
      'LOGO SIZES': ['Logo sizes', 'Full logo, short logo and clover, and when to use each one.'],
      'LOGO ON COLOUR': ['Logo on colour', 'The short logo on all eight brand colours.'],
      'LOGO MISUSE': ['Logo misuse', 'Six things to avoid.'],
      'COLOUR PAIRS': ['Colour pairs', 'Text and background pairs, with their contrast.'],
      'TYPE SYSTEM': ['Type system', 'Bagel Fat One, Inter and Permanent Marker.'],
      'THE TAPE': ['The tape', 'The label on a cassette.'],
      'PHOTOGRAPHY RULES': ['Photography rules', 'Light, fabric, set and object.'],
      'STORIES': ['Stories', 'Six stories from one layout.'],
      'WEBSITE ON PHONE': ['Website on phone', 'The shop at phone size.'],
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
