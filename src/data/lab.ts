import type { ComponentType } from 'react'

export type LabStatus = 'EXPERIMENT' | 'PROTOTYPE' | 'IN PROGRESS' | 'SHIPPED' | 'ARCHIVED'

export type LabExperiment = {
  id: string
  slug: string
  title: string
  year: string
  category: string
  question: string
  summary: string
  experiment: string
  learning: string[]
  tools: string[]
  cover: string | null
  media: string | null
  liveUrl?: string
  aiTool?: string
  badges?: string[]
  previewMode?: 'mobile' | 'desktop'
  status: LabStatus
  Artifact?: ComponentType
}

export const labExperiments: LabExperiment[] = [
  {
    id: '004', slug: 'promise-card', title: 'PROMISE CARD', year: '2026',
    category: 'WEB APP / CULTURAL NOSTALGIA',
    question: 'HOW MIGHT A CHILDHOOD FESTIVE TRADITION LIVE ON DIGITALLY WITHOUT LOSING ITS CHARM?',
    summary: 'Remember promise cards? Create a personalised card, share it with friends and family, and collect gift promises written by hand, just like the old days.',
    experiment: 'Promise Card brings back the little printed card children in the ’90s and early 2000s gave older relatives at festive celebrations, so they could write down the gifts they promised. It keeps the vintage paper textures, handwritten entries and traditional layouts, and adds custom themes, personal sharing links, passwordless Google sign-in, handwritten signatures, promise and fulfilment tracking, downloadable cards and WhatsApp sharing. Recipients can make a promise without creating an account.',
    learning: [
      'Familiar paper textures, handwriting and layouts carry the nostalgia of the original card into a digital one.',
      'Letting people promise without an account keeps the experience simple across generations.',
      'Sharing links, downloads and WhatsApp bring an offline ritual into the way people connect today.',
    ],
    tools: ['CUSTOM THEMES', 'GOOGLE SIGN-IN', 'HANDWRITTEN SIGNATURES', 'PROMISE TRACKING'],
    cover: '/promise-card-lab.webp', media: '/promise-card-lab.webp',
    liveUrl: 'https://promise-card-one.vercel.app/', aiTool: 'OpenAI (Codex)', previewMode: 'mobile', status: 'SHIPPED',
  },
  {
    id: '003', slug: 'scythe-night', title: 'SCYTHE NIGHT', year: '2026',
    category: 'INTERACTIVE GAME / STORYTELLING',
    question: 'HOW CAN TWO STORIES SHARE ONE HAUNTED NIGHT?',
    summary: 'A moonlit horror game where two stories unfold across one haunted night.',
    experiment: 'Scythe Night explores atmosphere, character, and choice through a playable horror experience.',
    learning: ['A strong visual world can set the tone before play begins.', 'A shared setting can connect distinct character stories.'],
    tools: ['GAME DESIGN', 'INTERACTIVE STORYTELLING'],
    cover: '/scythe-night-lab.webp', media: '/scythe-night-lab.webp',
    liveUrl: 'https://scythe-night.vercel.app/', aiTool: 'Claude', previewMode: 'mobile', status: 'SHIPPED',
  },
  {
    id: '002', slug: 'ad-astra', title: 'AD ASTRA', year: '2026',
    category: 'ICON LIBRARY / FIGMA PLUGIN',
    question: 'HOW MIGHT A SCULPTURAL ICON SYSTEM FEEL PREMIUM WITHOUT LOSING EDITABILITY?',
    summary: 'Explore Ad Astra, a sculptural icon library of 106 editable SVG objects for premium digital products. Search, favorite, copy, and insert its chrome, graphite, and spectral icons directly in Figma with the Ad Astra plugin.',
    experiment: 'Ad Astra brings a searchable library of sculptural SVG icons into one focused browsing experience, then extends the same collection into Figma for direct insertion and editing.',
    learning: [
      'A distinctive material language can remain usable when every object stays editable as SVG.',
      'Search and favourites make a large visual library easier to revisit during active design work.',
      'The Figma plugin shortens the path from discovery to placement without flattening the character of the set.',
    ],
    tools: ['SVG ICON SYSTEM', 'SEARCH + FAVORITES', 'FIGMA PLUGIN'],
    cover: '/ad-astra-lab.png', media: '/ad-astra-lab.png',
    liveUrl: 'https://ad-astra-icons-library.vercel.app/', aiTool: 'OpenAI (Codex)', badges: ['Figma Plugin'], previewMode: 'desktop', status: 'SHIPPED',
  },
  {
    id: '001', slug: 'clear-road', title: 'CLEAR ROAD', year: '2026',
    category: 'CIVIC TECH / INTERACTIVE MAP',
    question: 'HOW MIGHT PEOPLE SEE WHAT IS HAPPENING ON THE ROAD BEFORE SETTING OUT?',
    summary: "See what's ahead with Clear Road. Explore community-reported traffic, road hazards, flooding and checkpoints on an interactive map of Nigerian roads.",
    experiment: 'Clear Road turns community road reports into a shared live map for Nigerian commuters. People can scan nearby conditions, switch map views, locate themselves and report traffic, hazards, flooding or checkpoints.',
    learning: [
      'Community reports become more useful when people can see them in their geographic context.',
      'A reporting flow needs to stay quick enough to use while road conditions are changing.',
      'Clear hierarchy helps a live map remain readable while keeping its most useful actions close at hand.',
    ],
    tools: ['INTERACTIVE MAP', 'GEOLOCATION', 'COMMUNITY REPORTING'],
    cover: '/clear-road-lab.png', media: '/clear-road-lab.png',
    liveUrl: 'https://clear-road-zeta.vercel.app/', aiTool: 'OpenAI (Codex)', previewMode: 'mobile', status: 'SHIPPED',
  },
]
