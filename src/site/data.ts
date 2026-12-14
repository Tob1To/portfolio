// Everything on the site that is not in the Markdown collections or profile.ts.

export type PhotoItem = { id: string; src: string; alt: string; title: string; note?: string; w: number; h: number }

// Your own photos. `about` is the portrait used in the hero and About; the rest are the travel photos in the Fun Corner story and the lightbox.
// To add one: drop the file into public/img/travel/ and add a line here (w and h are its real pixel size).
// `title` is the caption shown in the story. Aspect ratios are preserved everywhere.
// The captions only say what is visible in each photo. Edit them to name the places yourself.
export const photos: PhotoItem[] = [
  { id: 'about', src: '/img/about/soham.jpg', alt: 'Soham smiling, wearing round glasses and a striped shirt with headphones around his neck', title: "hi, i'm soham", w: 400, h: 400 },
  { id: 'tokyotower', src: '/img/travel/tokyotower.jpg', alt: 'Looking up at the red-and-white lattice of Tokyo Tower against a blue sky with wispy clouds', title: 'Tokyo Tower', w: 1496, h: 1496 },
  { id: 'nightstreet', src: '/img/travel/nightstreet.jpg', alt: 'A narrow street in Japan at night, with a red hydrant sign and paper lanterns strung above the road', title: 'A quiet street at night', w: 1528, h: 1528 },
  { id: 'fuji', src: '/img/travel/fuji.jpg', alt: 'Mount Fuji rising behind a lake under a sky of heavy white clouds', title: 'Mount Fuji', w: 1600, h: 900 },
  { id: 'lake', src: '/img/travel/lake.jpg', alt: 'A wide lake with small waves below a dramatic cloudy sky and dark hills', title: 'A wide lake', w: 1600, h: 900 },
  { id: 'buddha', src: '/img/travel/buddha.jpg', alt: 'A large bronze seated Buddha statue seen close up, in a warm vintage-film look', title: 'The Great Buddha', w: 1528, h: 1528 },
  { id: 'orbs', src: '/img/travel/orbs.jpg', alt: 'Hundreds of glowing glass orbs hanging in a dark room, lit in blue', title: 'A room of glass orbs', w: 1528, h: 1528 },
  { id: 'orb', src: '/img/travel/orb.jpg', alt: 'A single large glass orb covered in glittering reflections, with many more behind it', title: 'One orb up close', w: 1528, h: 1528 },
  { id: 'merlion', src: '/img/travel/merlion.jpg', alt: 'The Merlion statue spouting water in front of a harbour and tall buildings under a deep blue sky', title: 'The Merlion', w: 1528, h: 1528 },
  { id: 'supertrees', src: '/img/travel/supertrees.jpg', alt: 'The giant tree-shaped Supertrees at Gardens by the Bay in Singapore, lit up against a night sky', title: 'The Supertrees at night', w: 1528, h: 1528 },
  { id: 'temple', src: '/img/travel/temple.jpg', alt: 'A multi-tiered red and white Chinese-style temple under a bright blue sky', title: 'A red temple', w: 1496, h: 1496 },
  { id: 'towers', src: '/img/travel/towers.jpg', alt: 'A bright street corner with glass skyscrapers in the distance and white clouds in a deep blue sky', title: 'Blue sky, glass towers', w: 1496, h: 1496 },
  { id: 'mosque', src: '/img/travel/mosque.jpg', alt: 'A large pink mosque with a central dome and small domes, palm trees in front, under a blue sky', title: 'A pink-domed mosque', w: 1528, h: 1528 },
  { id: 'timessq', src: '/img/travel/timessq.jpg', alt: 'Times Square at dusk, looking up between tall buildings covered in bright billboards, with a crowd below', title: 'Times Square', w: 1200, h: 1600 },
  { id: 'monument', src: '/img/travel/monument.jpg', alt: 'A tall stone obelisk against a heavy cloudy sky, seen from a lawn', title: 'The Monument', w: 900, h: 1600 },
  { id: 'castle', src: '/img/travel/castle.jpg', alt: 'A pale fairytale castle with blue-grey spires against a very blue sky', title: 'A fairytale castle', w: 1121, h: 1533 },
  { id: 'hogwarts', src: '/img/travel/hogwarts.jpg', alt: 'A large stone castle on a rocky hill with towers, under a blue sky with white clouds', title: 'A castle on a rock', w: 1600, h: 853 },
  { id: 'jackal', src: '/img/travel/jackal.jpg', alt: 'A golden-brown jackal standing in dry grass, looking toward the camera', title: 'Jackal in dry grass', w: 1600, h: 1060 },
  { id: 'hills', src: '/img/travel/hills.jpg', alt: 'Layers of hazy blue hills seen from a high point, framed by trees', title: 'Hazy hills', w: 1600, h: 900 },
  { id: 'sunbeams', src: '/img/travel/sunbeams.jpg', alt: 'Sunbeams fanning out from behind a cloud as the sun sets behind dark trees', title: 'Sunbeams', w: 1512, h: 1512 },
  { id: 'palms', src: '/img/travel/palms.jpg', alt: 'Two tall palms leaning over a dry field with a large tree on the right', title: 'Leaning palms', w: 1600, h: 900 },
  { id: 'pines', src: '/img/travel/pines.jpg', alt: 'A line of tall pine trunks lit from behind by the setting sun, above a still pond', title: 'Pines at sunset', w: 1600, h: 900 },
  { id: 'dusk', src: '/img/travel/dusk.jpg', alt: 'Dark purple clouds across a dusk sky above a line of trees', title: 'Purple clouds at dusk', w: 1600, h: 900 },
  { id: 'stream', src: '/img/travel/stream.jpg', alt: 'A first-person view of feet in sneakers on a rocky stream bank, looking down at the water', title: 'Looking down at a stream', w: 900, h: 1600 },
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

// Certificates shown in the Resume section. Only what is printed on each certificate.
export const certificates: (PhotoItem & { issuer: string; kind: string; date: string; line: string })[] = [
  {
    id: 'isicva',
    src: '/img/certs/isicva-authorship.jpg',
    alt: 'Certificate of Authorship for the research paper Multi-Modal Concealed Weapon Detection Using YOLOv8 on X-Ray and Thermal Imagery, ISICVA 2026, Techno International New Town, listing Soham Kamble among the authors',
    title: 'Certificate of Authorship, ISICVA 2026',
    issuer: 'Techno International New Town, Dept. of CSE',
    kind: 'Research paper',
    date: '13 – 14 Oct 2026',
    line: 'Author / co-author of “Multi-Modal Concealed Weapon Detection Using YOLOv8 on X-Ray and Thermal Imagery”, 2nd International Symposium on Innovations in Computer Vision and Applications.',
    w: 1755,
    h: 1241,
  },
  {
    id: 'design',
    src: '/img/certs/design-registration.jpg',
    alt: 'Certificate of Registration of Design from the Patent Office, Government of India, Design No. 437333-001, for a helmet with bike ignition access sensor',
    title: 'Certificate of Registration of Design',
    issuer: 'The Patent Office, Government of India',
    kind: 'Design registration',
    date: 'Dated 14 Nov 2024 · issued 9 Jan 2025',
    line: 'Design No. 437333-001, Helmet with Bike Ignition Access Sensor (class 02-03). Registered jointly in the names of seven team members.',
    note: 'Design No. 437333-001',
    w: 567,
    h: 800,
  },
  {
    id: 'hpair',
    src: '/img/certs/hpair.jpg',
    alt: 'Harvard College Project for Asian and International Relations certificate of completion for Soham Kamble as an HPAIR Delegate, Tokyo conference, 22 to 24 August 2025',
    title: 'Certificate of Completion, HPAIR Delegate',
    issuer: 'Harvard College Project for Asian and International Relations',
    kind: 'Conference',
    date: '22 – 24 Aug 2025',
    line: 'HPAIR Delegate at the HPAIR Virtual Conference in Tokyo, Japan: keynote sessions, executive masterclasses and fireside chats with world leaders.',
    w: 1286,
    h: 909,
  },
  {
    id: 'intern',
    src: '/img/certs/intern-group.jpg',
    alt: 'The Intern Group certificate of recognition awarded to Soham Kamble for participating as a Content Creator, dated 18 August 2025',
    title: 'Certificate of Recognition, Content Creator',
    issuer: 'The Intern Group',
    kind: 'Recognition',
    date: '18 Aug 2025',
    line: 'Recognised as a Destination Ambassador for Tokyo. Skills listed: storytelling, time management, self-confidence, social media marketing, content creation.',
    w: 1280,
    h: 720,
  },
]
