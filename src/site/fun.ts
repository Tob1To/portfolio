// The Fun Corner is a small visual novel. Each "beat" is one screen of the story.
// - bg: the id of a photo from `photos` in data.ts, or 'night' for the moonlit backdrop.
// - To add a photo scene: add the photo in data.ts, then add a beat with its id here.
// - To add a chapter: add an entry to `chapters`, then beats with that chapter's id.
// Everything below comes from your CV and your own notes. Edit freely.

export type Chapter = { id: string; no: string; title: string; tag: string; locked?: boolean }
export type Beat = { chapter: string; bg: string; text: string; speaker?: string }

export const chapters: Chapter[] = [
  { id: 'frames', no: '00', title: 'Frames', tag: 'Prologue' },
  { id: 'camera', no: '01', title: 'Behind the camera', tag: 'E-Cell' },
  { id: 'tokyo', no: '02', title: 'Side quest: Tokyo', tag: 'Summer 2025' },
  { id: 'facts', no: '03', title: 'True facts', tag: 'Verified edition' },
  { id: 'games', no: '04', title: 'Where AI meets games', tag: 'Exploring' },
  { id: 'obsessed', no: '05', title: 'Currently obsessed with…', tag: 'Locked', locked: true },
  { id: 'little', no: '06', title: 'Little things I like', tag: 'Locked', locked: true },
  { id: 'thoughts', no: '07', title: 'Random thoughts', tag: 'Locked', locked: true },
]

export const beats: Beat[] = [
  { chapter: 'frames', bg: 'thinking', text: 'Hmm.' },
  { chapter: 'frames', bg: 'shh', text: 'Shhh.' },
  { chapter: 'frames', bg: 'ride', text: 'Good company.' },
  { chapter: 'frames', bg: 'pool', text: 'Lining up the shot.' },
  { chapter: 'frames', bg: 'orbs', text: 'A thousand tiny moons.' },
  { chapter: 'frames', bg: 'about', text: "hi, i'm soham." },

  { chapter: 'camera', bg: 'night', text: 'From June 2024 to February 2025 I was Head of Photography & Social Media at the Entrepreneurship Cell, IIIT Naya Raipur.' },
  { chapter: 'camera', bg: 'night', text: 'That meant documenting every E-Cell event and running a team of 5+ across videography, editing, reels, posters and branding on every platform.' },
  { chapter: 'camera', bg: 'night', text: 'We grew engagement beyond previous tenures, and that helped bring more people to flagship events like E-Summit.' },

  { chapter: 'tokyo', bg: 'night', text: 'In July and August 2025 I worked as a Business & Marketing Intern at aSuggestion in Tokyo, Japan.' },
  { chapter: 'tokyo', bg: 'night', text: 'I curated and published 50+ posts across Instagram, LinkedIn and YouTube, including content designed for an audience with special needs.' },
  { chapter: 'tokyo', bg: 'night', text: 'Changing the posting schedule and content style lifted average engagement by 35%. I also benchmarked 8+ similar brands to find positioning gaps.' },
  { chapter: 'tokyo', bg: 'night', text: 'All of it with a cross-functional, international team of 5.' },

  { chapter: 'facts', bg: 'night', text: 'I got a patent in my second year. A course project for Introduction to IoT became a Government of India design patent: a helmet that will not let the bike start unless you are wearing it.' },
  { chapter: 'facts', bg: 'night', text: "I've worked in Tokyo, and I've been the person behind the camera." },
  { chapter: 'facts', bg: 'night', text: "I've written committee background guides for Model United Nations, along with study material and support documents for delegates." },
  { chapter: 'facts', bg: 'night', text: 'IELTS 7.5. Not very fun, but it is a fact.' },

  { chapter: 'games', bg: 'night', text: 'Two areas keep pulling me in: AI systems and the games industry.' },
  { chapter: 'games', bg: 'night', text: 'What they share is a balancing act. The technology has to be solid, and it also has to feel right to the person using it.' },
  { chapter: 'games', bg: 'night', text: 'A research assistant that is technically clever but makes up answers fails its user. A game mechanic that is elegant on paper but frustrating to play fails too.' },
  { chapter: 'games', bg: 'night', text: 'That is the kind of product and technology-management problem I want to work on.' },
]
