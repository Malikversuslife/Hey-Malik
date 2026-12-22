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

const fin = (file: string, title: string, caption: string, layout: CaseMediaItem['layout'] = 'full'): CaseMediaItem =>
  ({ src: `/finlancer/${file}.webp`, small: `/finlancer/${file}-sm.webp`, title, caption, layout })

const nomi = (file: string, title: string, caption: string, layout: CaseMediaItem['layout'] = 'full'): CaseMediaItem =>
  ({ src: `/nomi/${file}.webp`, small: `/nomi/${file}-sm.webp`, title, caption, layout })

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
    overview: {
      statement: 'Every payment, in its place.',
      body: ['Finlancer is a money app for freelancers. Every payment is split the moment it arrives: what you can use, what is set aside for tax and what goes to your goals. The new identity keeps the existing logo and builds everything else around that one idea.'],
    },
    problem: {
      statement: 'The old identity was about uneven months. The app is about one payment.',
      body: ['The first identity was built around irregular income, with twelve monthly wordmarks, elastic type and land art. The app does something simpler: it sorts each payment into three places. The brand needed to show that one idea, on every surface.'],
    },
    role: { statement: 'Brand and visual designer.', points: ['Brand identity', 'Art direction', 'Campaign', 'Digital'] },
    decisions: [
      {
        title: 'Idea', statement: 'One payment, three places.',
        body: ['The logo is already made of three pieces, so the idea came from the logo itself. Each payment goes to three places: yours to use, set aside for tax, and your goals. The line “Every payment, in its place.” says the same thing in words.'],
        media: [
          fin('overview', 'Overview', 'The idea on one page.'),
          fin('collage', 'At a glance', 'People, the symbol and the line together.'),
        ],
      },
      {
        title: 'Logo', statement: 'The logo stays.',
        body: ['The logo is the one thing kept from the old brand. Its pieces were recoloured in lavender, navy and mint, and it keeps clear space of a quarter of the symbol’s width on every side.'],
        media: [
          fin('logo', 'Logo', 'The symbol and wordmark.'),
          fin('construction', 'Clear space', 'A quarter of the symbol width on every side.'),
          fin('logo-detail', 'Logo detail', 'Three parts, one payment.'),
        ],
      },
      {
        title: 'Colour and type', statement: 'Lavender leads.',
        body: ['Lavender is the main surface, navy carries small text and mint marks goals. Bricolage Grotesque sets headlines and big amounts, Hanken Grotesk sets text and the app, and DM Mono sets labels.'],
        media: [
          fin('type-colour', 'Type and colour', 'Bricolage Grotesque beside the six brand colours.'),
          fin('portrait-tagline', 'The line', '“Every payment, in its place.” beside a portrait.'),
        ],
      },
      {
        title: 'People and screens', statement: 'Every phone shows the real app.',
        body: ['People are shown outdoors and in daylight, using their phones. Every phone shows a screen from the Finlancer app design, and the notifications use items from the app’s own Notifications screen.'],
        media: [
          fin('person-app', 'Person and app', 'The tax screen, with three notifications from the app.'),
          fin('person-phone', 'Person and phone', 'The app held up against a giant wordmark.', 'half'),
          fin('phone-in-hand', 'Phone in hand', 'The cash screen, out in the city.', 'half'),
          fin('lifestyle', 'Paid in full', 'A payment’s detail screen beside “Paid in full. Sorted on arrival.”'),
          fin('friends', 'Friends', 'Two friends with notifications from the app.'),
        ],
      },
      {
        title: 'Out of home', statement: 'One line, big enough for the street.',
        body: ['Posters, billboards and lightboxes each carry one headline, one photo and the logo, so they can be read from across the street.'],
        media: [
          fin('rooftop', 'Rooftop billboard', '“Know what is yours.” above the city.'),
          fin('shelter-billboard', 'Shelter and billboard', 'A bus shelter poster and a roadside billboard.'),
          fin('metro', 'Metro lightbox', '“Paid once. Sorted three ways.” on a platform.', 'half'),
          fin('plaza-stand', 'Plaza stand', '“Know what is yours.” on a standing sign.', 'half'),
          fin('wall', 'Wall', '“Every payment, in its place.” along a wall.'),
        ],
      },
      {
        title: 'Digital', statement: 'The same idea at phone size.',
        body: ['The app icon is the symbol on lavender. The social profile, the browser tab and the app listing all use it, with the same line.'],
        media: [
          fin('website-listing', 'Profile and listing', 'A social profile, a browser tab and the app listing.'),
          fin('app-icon', 'App icon', 'The lock screen and the app icon.'),
        ],
      },
    ],
    outcome: {
      statement: 'One idea on every surface.',
      body: ['The identity now runs from the logo to the app, social, the web, posters, billboards, signage and stationery. Every piece repeats the same idea: one payment, three places.'],
    },
    captions: {
      'COUPLE': ['Couple', 'Two people with notifications from the app, beside the line.'],
      'SIGN AND STUDIO': ['Sign and studio', 'A projecting sign on a stone building, and the income report on a phone.'],
      'STATIONERY': ['Stationery', 'Letterhead and envelopes.'],
      'PORTRAIT': ['Portrait', 'The logo in white over a portrait.'],
    },
  }),
  nomi: toCase('nomi', {
    overview: {
      statement: 'Nomi learns how you learn.',
      body: ['Nomi is an AI learning companion for secondary-school students in Maths, Physics, Chemistry and Biology. After every answer it changes what comes next: the next question, the way it explains and the practice that follows. The new identity puts Nomi, the character, at the centre of everything.'],
    },
    problem: {
      statement: 'The tutor was hard to take anywhere.',
      body: ['Nomi the character is the tutor, so it has to appear wherever the product does. In the first identity it was a soft 3D render, which is hard to redraw, animate or print small. The brand needed a Nomi that could show up anywhere, from a browser tab to a bus shelter, and still be the same character.'],
    },
    role: { statement: 'Brand and visual designer.', points: ['Brand identity', 'Character design', 'Art direction', 'Campaign and digital'] },
    decisions: [
      {
        title: 'Idea', statement: 'The mascot is the brand.',
        body: ['The identity starts with Nomi and one short line. The voice comes from the product: a clever, supportive study buddy who never uses guilt or punishment.'],
        media: [
          nomi('overview', 'Overview', 'What Nomi does, on one page.'),
          nomi('voice', 'Logo and voice', 'The wordmark as a sticker, and Nomi’s way of talking: “Nice. You’ve got the pattern.”'),
        ],
      },
      {
        title: 'Mascot', statement: 'Same character, fewer shapes.',
        body: ['I redrew Nomi as flat vector shapes and kept the silhouette, the white face and the two oval eyes. Each of the eight moods matches something the product does, such as thinking, encouraging or offering a harder question.'],
        media: [
          nomi('before-after', 'Before and after', 'The 3D render and the flat redraw.'),
          nomi('mascot-construction', 'Construction', 'Front, three-quarter, side and back, as outlines and filled.'),
          nomi('mascot-vector', 'Vector', 'The supportive mood, with its outlines and anchor points.'),
          nomi('moods', 'Eight moods', 'Neutral, thinking, curious, encouraging, celebrating, reinforcing, challenge and supportive.'),
        ],
      },
      {
        title: 'Logo', statement: 'A round wordmark with one mint dot.',
        body: ['The wordmark is built from the same round forms as the character. For small sizes the icon drops everything except Nomi’s face, so it still reads in a browser tab.'],
        media: [
          nomi('logo-construction', 'Construction', 'The wordmark on its grid.'),
          nomi('app-icon', 'App icon', 'The face at five sizes.', 'half'),
          nomi('browser-tab', 'Browser tab', 'The smallest place the brand lives.', 'half'),
        ],
      },
      {
        title: 'Colour and type', statement: 'Purple is Nomi. Everything else is the room.',
        body: ['Purple belongs to the character first. Bright yellow, mint, blue and pink backgrounds let it stand out, and dark ink carries the text on them. Nunito sets every word, because its rounded ends match the wordmark.'],
        media: [
          nomi('colour-primary', 'Primary colours', 'Purple, ink and paper.', 'half'),
          nomi('colour-secondary', 'Secondary colours', 'Mint, yellow, pink, blue, lilac and deep blue.', 'half'),
          nomi('typeface', 'Typeface', 'Nunito, in its heaviest weight.'),
          nomi('playful', 'Playful', 'One word, with Nomi underneath it.'),
          nomi('curious', 'Curious', 'Letters that move the way the character does.', 'half'),
          nomi('words', 'Words', 'The five places in the app, set big.', 'half'),
        ],
      },
      {
        title: 'Learning moments', statement: 'Nomi has a job in every scene.',
        body: ['Scenes show Nomi doing what the product does: reading notes, weighing up answers, asking a question or staying close when something is hard. Even the missing page has a role for it.'],
        media: [
          nomi('answers', 'Weighing answers', 'Nomi with four possible answers.'),
          nomi('quiz', 'Quiz', 'Nomi beside three choices.', 'half'),
          nomi('notes', 'An idea', 'Pages of notes on their way to Nomi.', 'half'),
          nomi('scenes-study', 'Studying', 'Working through notes and on a laptop.'),
          nomi('scenes-support', 'Support', 'A heart outdoors, and a quiet read.'),
          nomi('not-found', 'Page not found', '“Hmm,” is how the app’s own missing page begins.'),
        ],
      },
      {
        title: 'Things to keep', statement: 'Made to be stuck on something.',
        body: ['A thick white outline turns any mood into a sticker and keeps Nomi clear on any colour. The same stickers move on to laptops and phones, and the wordmark goes large on a hoodie.'],
        media: [
          nomi('stickers', 'Stickers', 'Six moods and the wordmark.'),
          nomi('hoodie', 'Hoodie', 'The wordmark across the chest.'),
          nomi('laptop', 'Laptop', 'Stickers on a lid and beside the keyboard.'),
          nomi('cards', 'Business cards', 'Yellow fronts and purple backs.'),
        ],
      },
      {
        title: 'Out of home', statement: 'One colour, one line, one Nomi.',
        body: ['Each poster has one flat colour, one short line and one figure, so it can be read from across the street.'],
        media: [
          nomi('shelter-day', 'Bus shelter by day', '“Your AI learning companion.”'),
          nomi('window', 'Window poster', '“Maths, Physics, Chemistry and Biology.”'),
          nomi('screens', 'Corridor and street screens', '“Learns how you learn.” and “Practice that adapts to you.”'),
          nomi('shelter-night', 'Bus shelter at night', '“Stuck on a problem? Nomi guides you.”'),
        ],
      },
    ],
    outcome: {
      statement: 'One character, every size.',
      body: ['The identity now runs from a browser tab to a bus shelter with the same Nomi in all of it. A new poster, sticker or screen needs a mood, a colour and one short line.'],
    },
    captions: {
      'BUSINESS CARDS UP CLOSE': ['Business cards up close', 'Front and back, and the pair as a pattern.'],
      'PRACTICE AND PROGRESS': ['Practice and progress', 'Two words from the app, repeated behind two learners.'],
      'STORIES': ['Stories', 'Four story layouts from one system.'],
      'BANNER': ['Banner', 'Nomi on a stack of books.'],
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
