// The Fun Corner is a small visual novel. Each "beat" is one screen of the story.
// - bg: the id of a photo from `photos` in data.ts, or 'night' for the moonlit backdrop.
// - To add a photo scene: add the photo in data.ts, then add a beat with its id here.
// - To add a chapter: add an entry to `chapters`, then beats with that chapter's id.
// Everything below comes from your CV and your own notes. Edit freely.

export type Chapter = { id: string; no: string; title: string; tag: string; locked?: boolean }
export type Beat = { chapter: string; bg: string; text: string; speaker?: string }

export const chapters: Chapter[] = [
  { id: 'postcards', no: '00', title: 'Postcards', tag: 'Prologue' },
  { id: 'japan', no: '01', title: 'Japan', tag: 'Travel' },
  { id: 'asia', no: '02', title: 'Southeast Asia', tag: 'Travel' },
  { id: 'states', no: '03', title: 'The States', tag: 'Travel' },
  { id: 'wild', no: '04', title: 'Sky and wild things', tag: 'Travel' },
  { id: 'camera', no: '05', title: 'Behind the camera', tag: 'E-Cell' },
  { id: 'tokyo', no: '06', title: 'Side quest: Tokyo', tag: 'Summer 2025' },
  { id: 'facts', no: '07', title: 'True facts', tag: 'Verified edition' },
  { id: 'games', no: '08', title: 'Where AI meets games', tag: 'Exploring' },
  { id: 'obsessed', no: '09', title: 'Currently obsessed with…', tag: 'Locked', locked: true },
  { id: 'little', no: '10', title: 'Little things I like', tag: 'Locked', locked: true },
  { id: 'thoughts', no: '11', title: 'Random thoughts', tag: 'Locked', locked: true },
]

// For photo beats the name plate shows the photo's title. The captions only say what is visible.
export const beats: Beat[] = [
  { chapter: 'postcards', bg: 'night', text: 'These are frames from places I have been. No script, just things I stopped to look at.' },
  { chapter: 'postcards', bg: 'night', text: 'Click or press the arrow keys to turn the page. Press View original to see any photo in full, or open Chapters to jump to a place.' },

  { chapter: 'japan', bg: 'tokyotower', text: 'Tokyo Tower, looking straight up.' },
  { chapter: 'japan', bg: 'nightstreet', text: 'A quiet street at night, with paper lanterns strung across it.' },
  { chapter: 'japan', bg: 'fuji', text: 'Mount Fuji, half wrapped in cloud.' },
  { chapter: 'japan', bg: 'lake', text: 'A wide lake under a heavy sky.' },
  { chapter: 'japan', bg: 'buddha', text: 'The Great Buddha, sitting very still.' },
  { chapter: 'japan', bg: 'orbs', text: 'A room full of hanging glass orbs, lit from the inside.' },
  { chapter: 'japan', bg: 'orb', text: 'And one of them up close.' },

  { chapter: 'asia', bg: 'merlion', text: 'The Merlion, mid-splash.' },
  { chapter: 'asia', bg: 'supertrees', text: 'The Supertrees of Gardens by the Bay, after dark.' },
  { chapter: 'asia', bg: 'temple', text: 'A red temple under a very blue sky.' },
  { chapter: 'asia', bg: 'towers', text: 'Blue sky, glass towers.' },
  { chapter: 'asia', bg: 'mosque', text: 'A pink-domed mosque in the afternoon sun.' },

  { chapter: 'states', bg: 'timessq', text: 'Times Square at dusk, where every wall is a screen.' },
  { chapter: 'states', bg: 'monument', text: 'The Monument under a heavy sky.' },
  { chapter: 'states', bg: 'castle', text: 'A fairytale castle against a very blue sky.' },
  { chapter: 'states', bg: 'hogwarts', text: 'A castle on a rock that looks like it came out of a wizard story.' },

  { chapter: 'wild', bg: 'jackal', text: 'A jackal in the dry grass. It looked right back at the camera.' },
  { chapter: 'wild', bg: 'hills', text: 'Hazy hills from a high point.' },
  { chapter: 'wild', bg: 'sunbeams', text: 'Sunbeams fanning out from behind a cloud.' },
  { chapter: 'wild', bg: 'palms', text: 'Two palms leaning over an empty field.' },
  { chapter: 'wild', bg: 'pines', text: 'Pine trunks lit from behind at sunset.' },
  { chapter: 'wild', bg: 'dusk', text: 'Purple clouds at dusk.' },
  { chapter: 'wild', bg: 'stream', text: 'Looking down at a stream, and a good place to stop.' },

  { chapter: 'camera', bg: 'night', text: 'From June 2024 to February 2025 I was Head of Photography & Social Media at the Entrepreneurship Cell, IIIT Naya Raipur.' },
  { chapter: 'camera', bg: 'night', text: 'That meant documenting every E-Cell event and running a team of 5+ across videography, editing, reels, posters and branding on every platform.' },
  { chapter: 'camera', bg: 'night', text: 'We grew engagement beyond previous tenures, and that helped bring more people to flagship events like E-Summit.' },

  { chapter: 'tokyo', bg: 'tokyotower', text: 'In July and August 2025 I worked as a Business & Marketing Intern at aSuggestion in Tokyo, Japan.', speaker: 'Soham' },
  { chapter: 'tokyo', bg: 'tokyotower', text: 'I curated and published 50+ posts across Instagram, LinkedIn and YouTube, including content designed for an audience with special needs.', speaker: 'Soham' },
  { chapter: 'tokyo', bg: 'tokyotower', text: 'Changing the posting schedule and content style lifted average engagement by 35%. I also benchmarked 8+ similar brands to find positioning gaps.', speaker: 'Soham' },
  { chapter: 'tokyo', bg: 'tokyotower', text: 'All of it with a cross-functional, international team of 5.', speaker: 'Soham' },

  { chapter: 'facts', bg: 'night', text: 'I got a patent in my second year. A course project for Introduction to IoT became a Government of India design patent: a helmet that will not let the bike start unless you are wearing it.' },
  { chapter: 'facts', bg: 'night', text: "I've worked in Tokyo, and I've been the person behind the camera." },
  { chapter: 'facts', bg: 'night', text: "I've written committee background guides for Model United Nations, along with study material and support documents for delegates." },
  { chapter: 'facts', bg: 'night', text: 'IELTS 7.5. Not very fun, but it is a fact.' },

  { chapter: 'games', bg: 'night', text: 'Two areas keep pulling me in: AI systems and the games industry.' },
  { chapter: 'games', bg: 'night', text: 'What they share is a balancing act. The technology has to be solid, and it also has to feel right to the person using it.' },
  { chapter: 'games', bg: 'night', text: 'A research assistant that is technically clever but makes up answers fails its user. A game mechanic that is elegant on paper but frustrating to play fails too.' },
  { chapter: 'games', bg: 'night', text: 'That is the kind of product and technology-management problem I want to work on.' },
]
