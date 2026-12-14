// Single source of truth for CV facts used across Home, About, Resume and Contact.
// Everything here comes from Soham_Kamble_CV.pdf — keep it in sync when the CV changes.

export const profile = {
  name: 'Soham Kamble',
  initials: 'S.K',
  tagline: 'Building things. Breaking them down. Figuring out why they work.',
  intro:
    "I'm an Electronics and Communication Engineering student exploring AI, engineering, product thinking, and ideas that turn into real-world experiences.",
  summary:
    'Electronics and Communication Engineering undergraduate (CGPA 7.87/10, IELTS 7.5) with a design patent, a conference paper in the publication process, and hands-on experience in product design, user research and digital marketing. Interested in technology management and product roles, particularly around AI systems and the games industry, where technical understanding and user needs must be balanced.',
  location: 'Naya Raipur, India',
  resumePdf: '/docs/Soham_Kamble_CV.pdf',
}

export const contact = {
  email: 'sohamkamble1108@gmail.com',
  phone: '+91 98340 93545',
  phoneHref: 'tel:+919834093545',
  linkedin: 'https://www.linkedin.com/in/soham-kamble-88553a288',
  linkedinLabel: 'linkedin.com/in/soham-kamble-88553a288',
  github: 'https://github.com/Shaaan2005',
  githubLabel: 'github.com/Shaaan2005',
}

export const education = [
  {
    school: 'International Institute of Information Technology, Naya Raipur',
    degree: 'B.Tech in Electronics and Communication Engineering',
    period: '2023 – 2027',
    detail: 'CGPA: 7.87/10',
  },
]

export const languageScore = 'English proficiency: IELTS 7.5'

export const publications = [
  {
    kind: 'Conference paper',
    title:
      'Multi-Modal Concealed Weapon Detection Using YOLOv8 on X-Ray and Thermal Imagery',
    authors: 'M. Sharma, M. Malviya, S. Kamble, G. Atram, S. N. Mishra',
    venue:
      'Presented at the 2nd International Symposium on Innovations in Computer Vision and Applications (ISICVA 2026), 13–14 October 2026',
    status: 'In the publication process',
    href: '/projects/concealed-weapon-detection',
  },
  {
    kind: 'Design patent',
    title: 'Smart Helmet System — Design Patent, Government of India',
    authors: 'Soham Kamble',
    venue:
      "An IoT safety product that keeps a bike's ignition locked unless the rider wears a helmet.",
    status: 'Granted',
    href: '/projects/smart-helmet-system',
  },
]

export const experience = [
  {
    role: 'Business & Marketing Intern',
    org: 'aSuggestion',
    period: 'July 2025 – August 2025',
    location: 'Tokyo, Japan',
    points: [
      'Increased average social media engagement by 35% through optimized posting schedules and content style.',
      'Curated and published 50+ posts across Instagram, LinkedIn & YouTube during the internship cycle, including content designed for an audience with special needs.',
      'Collaborated with a cross-functional international team of 5 members to maintain a consistent brand identity.',
      'Performed competitor analysis and benchmarking on 8+ similar brands to identify positioning gaps, refine content strategy and find differentiation opportunities.',
    ],
  },
]

export const leadership = [
  {
    role: 'Head of Photography & Social Media',
    org: 'Entrepreneurship Cell, IIIT Naya Raipur',
    period: 'June 2024 – Feb 2025',
    points: [
      'Led visual content strategy, event documentation, and social media operations across all E-Cell events.',
      'Directed a 5+ member team managing videography, editing, reels, posters, and cross-platform branding.',
      'Scaled engagement beyond previous tenures, contributing to increased attendance at flagship events like E-Summit.',
    ],
  },
  {
    role: 'Drafting Team Lead',
    org: 'MUN Club, IIIT Naya Raipur',
    period: 'July 2024 – April 2025',
    points: [
      'Led documentation, research, and moderated content creation for Model United Nations events.',
      'Oversaw committee background guides, study material, and delegate support documents.',
    ],
  },
]

export const skills = [
  {
    group: 'Product',
    items: [
      'User Research',
      'PRD drafting (basic)',
      'Feature Prioritization',
      'Roadmapping',
      'KPI Definition',
      'Wireframing',
    ],
  },
  {
    group: 'Software Concepts',
    items: [
      'APIs (basic understanding)',
      'Web architecture fundamentals',
      'Databases (basic)',
      'Agile concepts',
      'SQL',
    ],
  },
  {
    group: 'AI / ML',
    items: [
      'PyTorch',
      'Scikit-learn',
      'YOLOv8',
      'RAG (ChromaDB, TF-IDF)',
      'Computer Vision',
    ],
  },
  {
    group: 'Tools',
    items: ['Git', 'Streamlit', 'Firebase (basic)', 'Linux', 'MATLAB'],
  },
]

// Headline numbers shown on Home. Each is a CV fact with its context.
export const highlights = [
  { value: '1', label: 'Government of India design patent', note: 'Smart Helmet System' },
  { value: '1', label: 'Conference paper', note: 'ISICVA 2026 · in publication' },
  { value: '35%', label: 'Avg. engagement increase', note: 'aSuggestion internship, Tokyo' },
  { value: '7.87', label: 'CGPA / 10', note: 'B.Tech ECE · IIIT Naya Raipur' },
]

export const nav = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/case-studies', label: 'Case Studies' },
  { to: '/resume', label: 'Resume' },
  { to: '/fun-corner', label: 'Fun Corner' },
  { to: '/contact', label: 'Contact' },
] as const
