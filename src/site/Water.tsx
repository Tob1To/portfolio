import { useMemo } from 'react'
import { useNow } from './hooks'

function seeded(seed: number) {
  let s = seed
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296
    return s / 4294967296
  }
}

// Fixed underwater layer: light shafts, caustics and rising bubbles.
export function Water() {
  const bubbles = useMemo(() => {
    const r = seeded(21)
    return Array.from({ length: 26 }, () => ({ x: r() * 100, s: 4 + r() * 16, d: 14 + r() * 22, delay: -r() * 30, sway: 8 + r() * 26 }))
  }, [])
  return (
    <div className="water" aria-hidden>
      <div className="shafts" />
      <div className="caustics" />
      {bubbles.map((b, i) => (
        <i key={i} className="bub" style={{ left: `${b.x}%`, width: b.s, height: b.s, animationDuration: `${b.d}s`, animationDelay: `${b.delay}s`, ['--sway' as string]: `${b.sway}px` }} />
      ))}
    </div>
  )
}

const ROMAN = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI']

export function BigClock({ dark }: { dark: boolean }) {
  const now = useNow(1000)
  const h = dark ? 0 : now ? now.getHours() % 12 + now.getMinutes() / 60 : 11.98
  const m = dark ? 0 : now ? now.getMinutes() + now.getSeconds() / 60 : 59
  const sec = now && !dark ? now.getSeconds() : 0
  return (
    <div className={`bigclock${dark ? ' dark' : ''}`} aria-hidden>
      <svg viewBox="-200 -200 400 400">
        <defs>
          <path id="ring" d="M0,-172 a172,172 0 1,1 -0.01,0" />
        </defs>
        <g className="ring-rot">
          <circle r="190" className="c-line" />
          <circle r="150" className="c-line" />
          <text className="c-ring"><textPath href="#ring" startOffset="0">CARPE DIEM ✦ MEMENTO MORI ✦ CARPE DIEM ✦ MEMENTO MORI ✦ CARPE DIEM ✦ MEMENTO MORI ✦</textPath></text>
        </g>
        {Array.from({ length: 60 }, (_, i) => (
          <line key={i} x1="0" x2="0" y1={i % 5 ? -140 : -134} y2="-146" transform={`rotate(${i * 6})`} className="c-tick" />
        ))}
        {ROMAN.map((n, i) => {
          const a = (i * 30 * Math.PI) / 180
          return <text key={n} x={+(Math.sin(a) * 114).toFixed(2)} y={+(-Math.cos(a) * 114 + 7).toFixed(2)} className="c-num">{n}</text>
        })}
        <line x1="0" y1="10" x2="0" y2="-80" className="c-hand h" transform={`rotate(${h * 30})`} />
        <line x1="0" y1="14" x2="0" y2="-118" className="c-hand m" transform={`rotate(${m * 6})`} />
        <line x1="0" y1="22" x2="0" y2="-128" className="c-hand s" transform={`rotate(${sec * 6})`} />
        <circle r="7" className="c-pin" />
      </svg>
    </div>
  )
}
