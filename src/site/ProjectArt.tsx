// Original illustrations for each project, drawn in the site's own palette.
// They show the idea of each project (concept art, not photographs or results).
const C = '#5de0ff'
const G = '#ffd84d'
const W = '#f4f7ff'
const R = '#ff4d6d'
const B1 = '#2a45b8'
const B2 = '#0c1654'

function Frame({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <svg className="art" viewBox="0 0 640 400" role="img" aria-label={label}>
      <defs>
        <linearGradient id="artbg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#1b2f9a" /><stop offset="1" stopColor="#060c2e" /></linearGradient>
        <pattern id="artgrid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0V32" fill="none" stroke={C} strokeOpacity="0.1" /></pattern>
      </defs>
      <rect width="640" height="400" fill="url(#artbg)" />
      <rect width="640" height="400" fill="url(#artgrid)" />
      {Array.from({ length: 26 }, (_, i) => <circle key={i} cx={(i * 197) % 640} cy={(i * 89) % 400} r={(i % 3) * 0.5 + 0.8} fill="#fff" opacity={0.2 + (i % 5) * 0.12} />)}
      {children}
      <path d="M14 36V14h22M626 36V14h-22M14 364v22h22M626 364v22h-22" fill="none" stroke={C} strokeWidth="2" />
    </svg>
  )
}
const T = ({ x, y, children, a = 'middle' }: { x: number; y: number; children: React.ReactNode; a?: 'start' | 'middle' | 'end' }) => (
  <text x={x} y={y} textAnchor={a} className="art-t">{children}</text>
)

function Helmet() {
  return (
    <Frame label="Concept illustration of a helmet with a pressure sensor, Bluetooth link and a ignition lock">
      <path d="M130 270c-10-90 40-170 130-180 90-10 150 50 150 130v50q0 20-20 20H150q-18 0-20-20z" fill={B1} stroke={C} strokeWidth="3" />
      <path d="M270 190h140v60H270q-10-30 0-60z" fill={B2} stroke={C} strokeWidth="2" />
      <rect x="200" y="112" width="90" height="26" rx="13" fill={G} className="art-pulse" />
      <T x={245} y={74}>pressure sensor (SEN38)</T>
      <path d="M200 138c-10 10-10 40 0 60" fill="none" stroke={W} strokeDasharray="4 4" />
      <g fill="none" stroke={C} strokeWidth="3" strokeLinecap="round">
        <path d="M430 150q30 20 0 40" className="art-wave" /><path d="M446 136q50 34 0 68" className="art-wave d2" /><path d="M462 122q70 48 0 96" className="art-wave d3" />
      </g>
      <T x={470} y={112}>HC-05 Bluetooth</T>
      <g transform="translate(470 232)">
        <rect width="120" height="86" rx="14" fill={B2} stroke={C} strokeWidth="2.5" />
        <circle cx="38" cy="43" r="22" fill="none" stroke={W} strokeWidth="3" />
        <path d="M38 43l14-14" stroke={G} strokeWidth="5" strokeLinecap="round" className="art-servo" />
        <rect x="76" y="26" width="30" height="34" rx="5" fill={G} /><path d="M82 26v-8a9 9 0 0 1 18 0v8" fill="none" stroke={G} strokeWidth="4" />
        <T x={60} y={108}>servo ignition lock</T>
      </g>
      <T x={320} y={384}>Arduino logic keeps the ignition locked until the sensor says the helmet is on</T>
    </Frame>
  )
}

function Weapon() {
  return (
    <Frame label="Concept illustration of a screening portal that scans a person with thermal imaging and luggage with X-ray">
      <path d="M240 340V120a80 80 0 0 1 160 0v220" fill="none" stroke={C} strokeWidth="5" />
      <path d="M262 340V124a58 58 0 0 1 116 0v216" fill="none" stroke={C} strokeOpacity="0.4" strokeWidth="2" />
      <g transform="translate(320 150)">
        <defs><linearGradient id="therm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={G} /><stop offset="0.5" stopColor={R} /><stop offset="1" stopColor={B1} /></linearGradient></defs>
        <circle cy="-20" r="20" fill="url(#therm)" /><path d="M-30 6q30-16 60 0l8 70h-20l-4 64h-18v-50h-12v50h-18l-4-64h-20z" fill="url(#therm)" opacity="0.92" />
      </g>
      <rect x="262" y="104" width="116" height="170" fill="none" stroke={G} strokeWidth="2" strokeDasharray="6 4" className="art-pulse" />
      <T x={320} y={92}>thermal · person</T>
      <g transform="translate(60 230)">
        <rect width="150" height="100" rx="10" fill={B2} stroke={C} strokeWidth="2.5" />
        <rect x="20" y="22" width="80" height="26" rx="4" fill="none" stroke={W} strokeOpacity="0.6" /><circle cx="116" cy="40" r="14" fill="none" stroke={W} strokeOpacity="0.6" />
        <path d="M30 70l36-6 18 12" stroke={W} strokeOpacity="0.6" fill="none" strokeWidth="3" />
        <rect x="24" y="58" width="70" height="30" fill="none" stroke={G} strokeWidth="3" className="art-pulse" />
        <T x={75} y={122}>X-ray · luggage</T>
      </g>
      <path d="M215 280h30" stroke={C} strokeWidth="3" strokeDasharray="6 6" className="art-flow" />
      <g transform="translate(430 120)">
        <rect width="170" height="120" rx="10" fill={B2} stroke={C} strokeWidth="2.5" />
        <rect x="16" y="20" width="76" height="46" fill="none" stroke={G} strokeWidth="2.5" /><T x={16} y={14} a="start">detected</T>
        <path d="M16 96h138M16 82h96" stroke={W} strokeOpacity="0.4" strokeWidth="4" strokeLinecap="round" />
        <T x={85} y={142}>YOLOv8n detector</T>
      </g>
      <path d="M382 190h48" stroke={C} strokeWidth="3" strokeDasharray="6 6" className="art-flow" />
    </Frame>
  )
}

function Rag() {
  const dots = [[0.2, 0.3], [0.5, 0.2], [0.7, 0.5], [0.35, 0.7], [0.8, 0.8], [0.55, 0.62], [0.15, 0.85]]
  return (
    <Frame label="Concept illustration of a retrieval pipeline: paper, chunks, retrieval, agents and a cited answer">
      <g transform="translate(40 120)">
        {[0, 1, 2].map((i) => <rect key={i} x={i * 8} y={-i * 8} width="80" height="106" rx="6" fill={i === 2 ? W : B1} stroke={C} strokeWidth="2" />)}
        <path d="M32 24h46M32 40h46M32 56h32" stroke={B2} strokeWidth="4" strokeLinecap="round" /><T x={50} y={134}>paper</T>
      </g>
      <path d="M146 170h40" stroke={C} strokeWidth="3" strokeDasharray="6 6" className="art-flow" />
      <g transform="translate(200 120)">
        {Array.from({ length: 12 }, (_, i) => <rect key={i} x={(i % 4) * 24} y={Math.floor(i / 4) * 24} width="18" height="18" rx="3" fill={i === 5 ? G : B1} stroke={C} />)}
        <T x={45} y={106}>chunks</T>
      </g>
      <path d="M312 170h34" stroke={C} strokeWidth="3" strokeDasharray="6 6" className="art-flow" />
      <g transform="translate(350 100)">
        <rect width="110" height="120" rx="10" fill={B2} stroke={C} strokeWidth="2" />
        {dots.map(([x, y], i) => <circle key={i} cx={x * 110} cy={y * 120} r={i === 5 ? 7 : 4} fill={i === 5 ? G : C} className={i === 5 ? 'art-pulse' : ''} />)}
        <T x={55} y={142}>retrieve</T>
      </g>
      <path d="M470 160h24" stroke={C} strokeWidth="3" strokeDasharray="6 6" className="art-flow" />
      <g transform="translate(500 100)">
        {[0, 1, 2].map((i) => <g key={i}><circle cx={i * 40 - 10} cy={i === 1 ? 30 : 14} r="16" fill={B1} stroke={C} strokeWidth="2" /><circle cx={i * 40 - 10} cy={i === 1 ? 30 : 14} r="5" fill={W} /></g>)}
        <path d="M6 14L30 30L54 14" fill="none" stroke={C} strokeOpacity="0.6" /><T x={30} y={70}>agents</T>
      </g>
      <g transform="translate(170 280)">
        <rect width="300" height="70" rx="12" fill={W} />
        <path d="M20 24h200M20 42h150" stroke={B2} strokeWidth="6" strokeLinecap="round" />
        <rect x="232" y="16" width="52" height="24" rx="12" fill={G} /><text x="258" y="33" textAnchor="middle" className="art-t dark">p.12 [3]</text>
      </g>
      <T x={320} y={380}>answer with its page and citation</T>
      <path d="M320 232v40" stroke={C} strokeWidth="3" strokeDasharray="6 6" className="art-flow" />
    </Frame>
  )
}

function Marine() {
  const wave = (amp: number, y: number) => { let d = `M0 ${y}`; for (let x = 0; x <= 640; x += 20) d += ` L${x} ${(y + Math.sin(x / 38) * amp).toFixed(1)}`; return d }
  return (
    <Frame label="Concept illustration of radio rays bouncing off a calm and a rough sea between two antennas">
      <path d={`${wave(14, 290)} V400 H0Z`} fill={B1} opacity="0.7" />
      <path d={wave(14, 290)} fill="none" stroke={C} strokeWidth="3" className="art-bob" />
      <path d={wave(2, 330)} fill="none" stroke={W} strokeOpacity="0.5" strokeWidth="2" strokeDasharray="8 6" />
      <T x={620} y={318} a="end">high sea surface</T><T x={620} y={352} a="end">calm sea (dashed)</T>
      <g transform="translate(70 120)"><path d="M0 170V20M-26 170L0 20L26 170M-14 100h28M-8 60h16" stroke={W} strokeWidth="3" fill="none" /><circle cy="14" r="8" fill={G} className="art-pulse" /><T x={0} y={-8}>TX</T></g>
      <g transform="translate(560 150)"><path d="M0 140V20M-22 140L0 20L22 140M-12 80h24" stroke={W} strokeWidth="3" fill="none" /><circle cy="14" r="8" fill={C} /><T x={0} y={-4}>RX</T></g>
      <path d="M78 134L320 286L552 164" fill="none" stroke={G} strokeWidth="3" strokeDasharray="8 6" className="art-flow" />
      <path d="M78 134C230 100 400 100 552 164" fill="none" stroke={C} strokeWidth="3" />
      <path d="M78 134L220 276L400 280L552 164" fill="none" stroke={R} strokeOpacity="0.8" strokeWidth="2" strokeDasharray="4 6" className="art-flow" />
      <T x={320} y={90}>ray tracing in Ansys HFSS</T>
    </Frame>
  )
}

function Solar() {
  return (
    <Frame label="Concept illustration of a solar panel feeding an inductive charging pad under an electric car">
      <g transform="translate(520 70)">
        <circle r="34" fill={G} className="art-pulse" />
        {Array.from({ length: 12 }, (_, i) => <line key={i} x1="0" y1="-46" x2="0" y2="-62" stroke={G} strokeWidth="4" strokeLinecap="round" transform={`rotate(${i * 30})`} />)}
      </g>
      <g transform="translate(60 150) skewX(-14)">
        <rect width="170" height="100" fill={B2} stroke={C} strokeWidth="3" />
        {[1, 2, 3].map((i) => <line key={i} x1={i * 42.5} y1="0" x2={i * 42.5} y2="100" stroke={C} strokeOpacity="0.6" />)}
        {[1, 2].map((i) => <line key={i} x1="0" y1={i * 33} x2="170" y2={i * 33} stroke={C} strokeOpacity="0.6" />)}
        <path d="M0 0L170 100" stroke={W} strokeOpacity="0.15" strokeWidth="26" />
      </g>
      <T x={110} y={284}>solar PV</T>
      <path d="M190 252V340H330" fill="none" stroke={G} strokeWidth="4" className="art-flow" strokeDasharray="10 6" />
      <g transform="translate(330 300)">
        <rect width="190" height="26" rx="8" fill={B1} stroke={C} strokeWidth="2.5" />
        {[0, 1, 2].map((i) => <ellipse key={i} cx={95} cy={-10 - i * 14} rx={44 + i * 12} ry={8 + i * 3} fill="none" stroke={C} strokeWidth="2.5" strokeOpacity={0.9 - i * 0.25} className="art-wave" />)}
        <T x={95} y={50}>inductive pad</T>
      </g>
      <g transform="translate(300 190)">
        <path d="M20 90v-30q0-18 22-24l30-28q10-8 30-8h46q22 0 30 14l12 20q36 4 36 28v28z" fill={W} />
        <path d="M86 40l12-18h50l14 18z" fill={B2} opacity="0.55" />
        <circle cx="70" cy="92" r="20" fill={B2} stroke={W} strokeWidth="4" /><circle cx="196" cy="92" r="20" fill={B2} stroke={W} strokeWidth="4" />
        <path d="M230 70h-6l-8 14h10z" fill={G} />
      </g>
    </Frame>
  )
}

const ART: Record<string, () => React.JSX.Element> = {
  'smart-helmet-system': Helmet,
  'concealed-weapon-detection': Weapon,
  'ai-research-assistant': Rag,
  'marine-wireless-channel-analysis': Marine,
  'solar-wireless-ev-charging': Solar,
}
export const hasArt = (slug: string) => slug in ART
export function ProjectArt({ slug }: { slug: string }) {
  const A = ART[slug]
  return A ? <A /> : null
}
