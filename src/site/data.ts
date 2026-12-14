// Everything on the site that is not in the Markdown collections or profile.ts.

export type PhotoItem = { id: string; src: string; alt: string; title: string; note?: string; w: number; h: number }

// Your own photos, used by the Fun Corner story and the lightbox.
// To add one: drop the file into public/img/fun/ and add a line here (w and h are its real pixel size).
// `title` is the caption shown in the story. Aspect ratios are preserved everywhere.
export const photos: PhotoItem[] = [
  { id: 'thinking', src: '/img/fun/thinking.jpg', alt: 'Soham in a navy suit and red tie with round gold glasses, hand on chin, looking to the side', title: 'Hmm.', w: 1199, h: 1312 },
  { id: 'shh', src: '/img/fun/shh.jpg', alt: 'Soham in a white shirt with a navy blazer over his shoulders, a finger raised to his lips', title: 'Shhh.', w: 721, h: 1024 },
  { id: 'ride', src: '/img/fun/ride.jpg', alt: 'Soham laughing with two friends in the back of an open vehicle under trees', title: 'Good company', w: 1440, h: 1440 },
  { id: 'pool', src: '/img/fun/pool.jpg', alt: 'Soham lining up a shot at a pool table in a bright cafe', title: 'Lining up the shot', w: 1122, h: 1402 },
  { id: 'orbs', src: '/img/fun/orbs.jpg', alt: 'A mirrored glass orb in a room full of glowing orbs, with a phone selfie reflected in it', title: 'A thousand tiny moons', w: 1528, h: 1528 },
  { id: 'about', src: '/img/about/soham.jpg', alt: 'Soham smiling, wearing round glasses and a striped shirt with headphones around his neck', title: "hi, i'm soham", w: 400, h: 400 },
]

export const projectSprite: Record<string, string> = {
  'smart-helmet-system': 'helmet',
  'concealed-weapon-detection': 'shield',
  'ai-research-assistant': 'chat',
  'marine-wireless-channel-analysis': 'wave',
  'solar-wireless-ev-charging': 'sun',
}

export const roman = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII']

export const hats = [
  {
    k: 'Engineer',
    sprite: 'helmet',
    body: "I study Electronics and Communication Engineering at IIIT Naya Raipur (2023–2027). I like systems you can poke at: sensors that lie, models that over-detect, retrieval that pulls the wrong page. Then I work out why.",
    to: 'projects',
    cta: 'See what I built',
  },
  {
    k: 'Researcher',
    sprite: 'shield',
    body: 'My smart-helmet project became a design patent. Our multi-modal weapon-detection paper was presented at ISICVA 2026. My final-year project is a research assistant that refuses to make things up.',
    to: 'projects',
    cta: 'Read the research',
  },
  {
    k: 'Product thinker',
    sprite: 'film',
    body: "I'm drawn to technology management and product roles, where technical understanding and user needs have to be balanced. I practise that through market studies, CRO audits and product concepts.",
    to: 'cases',
    cta: 'Open the case studies',
  },
  {
    k: 'Storyteller',
    sprite: 'camera',
    body: 'I led photography and social media for the Entrepreneurship Cell, and the MUN drafting team. In Tokyo I curated 50+ posts, including content designed for an audience with special needs.',
    to: 'fun',
    cta: 'Visit the Fun Corner',
  },
]

export const facts = [
  { sprite: 'star', text: 'Got a Government of India design patent for a 2nd-semester IoT course project.' },
  { sprite: 'pin', text: 'Spent summer 2025 working in Tokyo.' },
  { sprite: 'camera', text: 'Used to run the camera (and the team) for E-Cell events.' },
  { sprite: 'mail', text: 'Has written MUN committee background guides.' },
  { sprite: 'pad', text: 'Keeps circling back to AI systems and the games industry.' },
]

export const sections = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'cases', label: 'Case Studies' },
  { id: 'fun', label: 'Fun Corner' },
  { id: 'blog', label: 'Blog' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
] as const
