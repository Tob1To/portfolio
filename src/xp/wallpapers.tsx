// Original, hand-built wallpapers in the spirit of the Luna era (no Microsoft artwork is used).

type HillPalette = {
  sky: [string, string, string]
  cloud: string
  far: [string, string]
  main: [string, string, string]
  near: [string, string]
  glow?: string
  stars?: boolean
}

const palettes: Record<string, HillPalette> = {
  hills: {
    sky: ['#1E5FD3', '#5C9EEB', '#BFE0FA'],
    cloud: '#ffffff',
    far: ['#7BC24C', '#4E9B2B'],
    main: ['#9AD84A', '#5DB32C', '#2F7F1B'],
    near: ['#4C9F28', '#1F6A12'],
  },
  dusk: {
    sky: ['#2B3A8C', '#B5566F', '#FFC283'],
    cloud: '#FFD9C0',
    far: ['#5E8E55', '#34643A'],
    main: ['#7DAA4C', '#4B7F34', '#24512B'],
    near: ['#35653A', '#183C22'],
    glow: '#FFD08A',
  },
  midnight: {
    sky: ['#050B26', '#12245E', '#2C4C94'],
    cloud: '#5B78B8',
    far: ['#1D4A3C', '#10302A'],
    main: ['#2A6A45', '#184A33', '#0C2B20'],
    near: ['#123C2B', '#071C14'],
    stars: true,
  },
}

export const wallpapers = [
  { id: 'hills', name: 'Rolling Hills' },
  { id: 'dusk', name: 'Dusk Hills' },
  { id: 'midnight', name: 'Midnight Hills' },
  { id: 'blue', name: 'Luna Blue (solid)' },
  { id: 'none', name: '(None)' },
] as const

export type WallpaperId = (typeof wallpapers)[number]['id']

const starPoints = Array.from({ length: 70 }, (_, i) => ({
  x: (i * 241 + 97) % 1600,
  y: ((i * 137 + 31) % 430) + 10,
  r: i % 7 === 0 ? 1.8 : 1,
}))

function Hills({ p, id }: { p: HillPalette; id: string }) {
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="xp-wallpaper" aria-hidden>
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={p.sky[0]} />
          <stop offset=".55" stopColor={p.sky[1]} />
          <stop offset="1" stopColor={p.sky[2]} />
        </linearGradient>
        <linearGradient id={`${id}-far`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={p.far[0]} />
          <stop offset="1" stopColor={p.far[1]} />
        </linearGradient>
        <linearGradient id={`${id}-main`} x1="0" y1="0" x2=".15" y2="1">
          <stop offset="0" stopColor={p.main[0]} />
          <stop offset=".45" stopColor={p.main[1]} />
          <stop offset="1" stopColor={p.main[2]} />
        </linearGradient>
        <linearGradient id={`${id}-near`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={p.near[0]} />
          <stop offset="1" stopColor={p.near[1]} />
        </linearGradient>
        <radialGradient id={`${id}-glow`} cx=".5" cy="1" r=".6">
          <stop offset="0" stopColor={p.glow ?? '#fff'} stopOpacity={p.glow ? 0.85 : 0} />
          <stop offset="1" stopColor={p.glow ?? '#fff'} stopOpacity="0" />
        </radialGradient>
        <filter id={`${id}-blur`} x="-20%" y="-50%" width="140%" height="200%">
          <feGaussianBlur stdDeviation="16" />
        </filter>
        <filter id={`${id}-blur2`} x="-20%" y="-50%" width="140%" height="200%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
      </defs>
      <rect width="1600" height="900" fill={`url(#${id}-sky)`} />
      {p.glow && <ellipse cx="1000" cy="640" rx="760" ry="320" fill={`url(#${id}-glow)`} />}
      {p.stars && starPoints.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#fff" opacity={0.35 + (i % 5) * 0.12} />)}
      <g fill={p.cloud} filter={`url(#${id}-blur)`} opacity={p.stars ? 0.35 : 0.9}>
        <ellipse cx="300" cy="190" rx="260" ry="46" />
        <ellipse cx="470" cy="165" rx="190" ry="40" />
        <ellipse cx="1080" cy="150" rx="320" ry="50" />
        <ellipse cx="1290" cy="205" rx="250" ry="38" />
        <ellipse cx="760" cy="330" rx="300" ry="34" />
        <ellipse cx="1430" cy="380" rx="220" ry="30" />
      </g>
      <g fill={p.cloud} filter={`url(#${id}-blur2)`} opacity={p.stars ? 0.3 : 0.75}>
        <ellipse cx="240" cy="205" rx="130" ry="20" />
        <ellipse cx="1140" cy="170" rx="170" ry="22" />
        <ellipse cx="640" cy="345" rx="170" ry="16" />
      </g>
      <path d="M0 640C200 560 420 540 640 580C900 628 1120 560 1380 520C1480 505 1550 508 1600 520V900H0Z" fill={`url(#${id}-far)`} opacity=".95" />
      <path d="M0 900V650C150 560 380 500 640 520C940 545 1180 690 1600 610V900Z" fill={`url(#${id}-main)`} />
      <path d="M0 650C150 560 380 500 640 520C940 545 1180 690 1600 610" fill="none" stroke="#fff" strokeOpacity={p.stars ? 0.05 : 0.22} strokeWidth="6" />
      <path d="M0 900V760C200 720 420 760 700 800C980 840 1280 790 1600 760V900Z" fill={`url(#${id}-near)`} opacity=".9" />
    </svg>
  )
}

export function Wallpaper({ id }: { id: string }) {
  if (id === 'blue') return <div className="xp-wallpaper" style={{ background: '#3A6EA5' }} aria-hidden />
  if (id === 'none') return <div className="xp-wallpaper" style={{ background: '#004E98' }} aria-hidden />
  const p = palettes[id] ?? palettes.hills
  return <Hills p={p} id={`wp-${id}`} />
}
