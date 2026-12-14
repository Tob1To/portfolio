import { useEffect, useRef, useState } from 'react'
import { facts, photos } from './data'
import { Pixel } from './pixel'
import { playSound } from './hooks'

const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
const fine = () => typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches

/* ---------- hero: the sky follows your cursor, a little ---------- */
export function useHeroParallax<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || reduced() || !fine()) return
    let tx = 0, ty = 0, x = 0, y = 0, raf = 0
    const loop = () => {
      x += (tx - x) * 0.07
      y += (ty - y) * 0.07
      el.style.setProperty('--mx', x.toFixed(3))
      el.style.setProperty('--my', y.toFixed(3))
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.002 ? requestAnimationFrame(loop) : 0
    }
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      tx = ((e.clientX - r.left) / r.width) * 2 - 1
      ty = ((e.clientY - r.top) / r.height) * 2 - 1
      if (!raf) raf = requestAnimationFrame(loop)
    }
    el.addEventListener('pointermove', move)
    return () => { el.removeEventListener('pointermove', move); cancelAnimationFrame(raf) }
  }, [])
  return ref
}

/* ---------- buttons that lean toward the pointer ---------- */
export function Magnet({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null)
  const on = (e: React.PointerEvent) => {
    const el = ref.current
    if (!el || e.pointerType !== 'mouse' || reduced()) return
    const r = el.getBoundingClientRect()
    el.style.setProperty('--tx', `${((e.clientX - r.left) / r.width - 0.5) * 14}px`)
    el.style.setProperty('--ty', `${((e.clientY - r.top) / r.height - 0.5) * 10}px`)
  }
  const off = () => { ref.current?.style.setProperty('--tx', '0px'); ref.current?.style.setProperty('--ty', '0px') }
  return <span ref={ref} className="magnet" onPointerMove={on} onPointerLeave={off}>{children}</span>
}

/* ---------- 3D tilt with a glare, for project covers ---------- */
export function tiltHandlers() {
  return {
    onPointerMove: (e: React.PointerEvent<HTMLElement>) => {
      if (e.pointerType !== 'mouse' || reduced()) return
      const el = e.currentTarget.querySelector<HTMLElement>('.work-img')
      if (!el) return
      const r = el.getBoundingClientRect()
      const px = (e.clientX - r.left) / r.width
      const py = (e.clientY - r.top) / r.height
      el.style.setProperty('--rx', `${((0.5 - py) * 9).toFixed(2)}deg`)
      el.style.setProperty('--ry', `${((px - 0.5) * 11).toFixed(2)}deg`)
      el.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`)
      el.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`)
      el.classList.add('tilting')
    },
    onPointerLeave: (e: React.PointerEvent<HTMLElement>) => {
      const el = e.currentTarget.querySelector<HTMLElement>('.work-img')
      if (!el) return
      el.classList.remove('tilting')
      el.style.setProperty('--rx', '0deg')
      el.style.setProperty('--ry', '0deg')
    },
  }
}

/* ---------- a tarot card for every chapter ---------- */
const ARCANA: Record<string, [string, string, string]> = {
  '01': ['0', 'The Fool', 'star'],
  '02': ['I', 'The Magician', 'pad'],
  '03': ['IX', 'The Hermit', 'chat'],
  '04': ['XVIII', 'The Moon', 'camera'],
  '05': ['II', 'The Priestess', 'mail'],
  '06': ['XI', 'Justice', 'floppy'],
  '07': ['XXI', 'The World', 'pin'],
}
export function Arcana({ no }: { no: string }) {
  const a = ARCANA[no]
  if (!a) return null
  return (
    <div className="arcana" aria-hidden>
      <span className="ar-num px">{a[0]}</span>
      <span className="ar-art"><Pixel name={a[2]} size={34} /></span>
      <span className="ar-name px">{a[1]}</span>
    </div>
  )
}

/* ---------- Warp: every pull is something true ---------- */
type Pull = { stars: 3 | 4 | 5; title: string; text: string; sprite?: string; photo?: number }
const pi = (id: string) => photos.findIndex((p) => p.id === id)
const pool: Pull[] = [
  { stars: 5, title: 'Design patent', text: facts[0].text, sprite: 'star' },
  { stars: 5, title: 'Tokyo, summer 2025', text: facts[1].text, sprite: 'pin' },
  { stars: 5, title: 'Mount Fuji', text: 'Half wrapped in cloud, across a wide lake.', photo: pi('fuji') },
  { stars: 5, title: 'The Supertrees', text: 'Gardens by the Bay, after dark.', photo: pi('supertrees') },
  { stars: 4, title: 'Tokyo Tower', text: 'Looking straight up.', photo: pi('tokyotower') },
  { stars: 4, title: 'The Merlion', text: 'Mid-splash, under a deep blue sky.', photo: pi('merlion') },
  { stars: 4, title: 'The Great Buddha', text: 'Sitting very still.', photo: pi('buddha') },
  { stars: 4, title: 'Times Square', text: 'Every wall is a screen.', photo: pi('timessq') },
  { stars: 4, title: 'A room of glass orbs', text: 'Lit from the inside.', photo: pi('orbs') },
  { stars: 3, title: 'Camera crew', text: facts[2].text, sprite: 'camera' },
  { stars: 3, title: 'Background guides', text: facts[3].text, sprite: 'mail' },
  { stars: 3, title: 'Current obsession', text: facts[4].text, sprite: 'pad' },
]
const roll = (pity: number): Pull => {
  const r = Math.random()
  const stars: 3 | 4 | 5 = pity >= 9 || r < 0.12 ? 5 : r < 0.5 ? 4 : 3
  const list = pool.filter((p) => p.stars === stars)
  return list[Math.floor(Math.random() * list.length)]
}

export function Warp({ openPhoto }: { openPhoto: (i: number) => void }) {
  const [phase, setPhase] = useState<'idle' | 'fly' | 'show'>('idle')
  const [cur, setCur] = useState<Pull | null>(null)
  const [log, setLog] = useState<Pull[]>([])
  const [pity, setPity] = useState(0)
  const t = useRef<number[]>([])
  useEffect(() => () => t.current.forEach(clearTimeout), [])
  const pull = () => {
    if (phase === 'fly') return
    const p = roll(pity)
    setCur(p)
    setPity(p.stars === 5 ? 0 : pity + 1)
    const quick = reduced()
    setPhase('fly')
    playSound('blip')
    t.current.push(window.setTimeout(() => {
      setPhase('show')
      setLog((l) => [p, ...l].slice(0, 12))
      playSound('chime')
    }, quick ? 150 : 1500))
  }
  return (
    <div className="warp" data-r={cur?.stars ?? 3} data-phase={phase}>
      <div className="warp-stage" aria-live="polite">
        <div className="warp-sky" aria-hidden>
          {phase === 'fly' && <span className="warp-streak" />}
          {phase === 'fly' && <span className="warp-flash" />}
        </div>
        {phase === 'idle' && <p className="warp-idle px">Make a wish.</p>}
        {phase === 'show' && cur && (
          <div className="warp-card" key={log.length}>
            <span className="warp-stars" aria-label={`${cur.stars} stars`}>{'★'.repeat(cur.stars)}</span>
            <div className="warp-art">
              {cur.photo !== undefined ? (
                <img src={photos[cur.photo].src} alt={photos[cur.photo].alt} width={photos[cur.photo].w} height={photos[cur.photo].h} loading="lazy" />
              ) : (
                <Pixel name={cur.sprite ?? 'star'} size={64} />
              )}
            </div>
            <b className="warp-title">{cur.title}</b>
            <p className="warp-text">{cur.text}</p>
            {cur.photo !== undefined && <button type="button" className="btn small ghost" onClick={() => openPhoto(cur.photo!)}>View original</button>}
          </div>
        )}
      </div>
      <div className="warp-side">
        <p className="px kicker">Warp</p>
        <h3 className="warp-h">Pull a <em>memory</em></h3>
        <p className="warp-p">Not a real gacha, and nothing is for sale. Every pull is something true about me, and the rarity is whatever I decided it should be.</p>
        <button type="button" className="btn" onClick={pull} disabled={phase === 'fly'}>{phase === 'fly' ? 'Warping…' : 'Warp ×1'}</button>
        <p className="warp-pity px">Guaranteed ★★★★★ within 10 pulls · next in {Math.max(1, 10 - pity)}</p>
        {log.length > 0 && (
          <ul className="warp-log" aria-label="Recent pulls">
            {log.map((l, i) => <li key={i} data-r={l.stars} title={`${l.stars}★ ${l.title}`}>{'★'.repeat(l.stars)}</li>)}
          </ul>
        )}
      </div>
    </div>
  )
}
