import { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { getMusicTrack, musicPlaying, musicTracks, setMusicDark, setMusicTrack, setMusicVolume, startMusic, stopMusic } from './music'
import { favourites, freeFinds, spotifyEmbeds } from './musicList'
import { Pixel } from './pixel'

function rng(seed: string) {
  let s = 0
  for (let i = 0; i < seed.length; i++) s = (s * 31 + seed.charCodeAt(i)) >>> 0
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0
    return s / 4294967296
  }
}

/* ---------- Rail: a train line on the right edge that doubles as navigation ---------- */
export function Rail({ stops, active, go }: { stops: readonly { id: string; label: string }[]; active: string; go: (id: string) => void }) {
  return (
    <nav className="rail" aria-label="Page stations">
      <span className="rail-line" />
      <span className="rail-fill" />
      <span className="rail-train"><Pixel name="train" size={26} /></span>
      {stops.map((s, i) => (
        <button key={s.id} type="button" className={`station${active === s.id ? ' on' : ''}`} style={{ top: `${((i + 0.5) / stops.length) * 100}%` }} onClick={() => go(s.id)} aria-label={`Go to ${s.label}`}>
          <span className="st-name px">{s.label}</span>
          <i />
        </button>
      ))}
    </nav>
  )
}

/* ---------- Hero star map: each star is a section ---------- */
const STAR_POS: Record<string, [number, number]> = { about: [44, 12], projects: [54, 8], cases: [64, 14], blog: [74, 9], resume: [84, 15], contact: [92, 9] }
export function StarMap({ stops, go }: { stops: readonly { id: string; label: string }[]; go: (id: string) => void }) {
  const pts = stops.map((s) => ({ ...s, p: STAR_POS[s.id] ?? [50, 10] }))
  return (
    <div className="starmap">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
        <polyline points={pts.map((q) => q.p.join(',')).join(' ')} className="sm-line" pathLength={1} />
      </svg>
      {pts.map((q, i) => (
        <button key={q.id} type="button" className="sm-star" style={{ left: `${q.p[0]}%`, top: `${q.p[1]}%`, ['--d' as string]: `${0.9 + i * 0.18}s` }} onClick={() => go(q.id)} aria-label={`Go to ${q.label}`}>
          <Pixel name="star" size={18} />
          <span className="px">{q.label}</span>
        </button>
      ))}
    </div>
  )
}

/* ---------- Visual-novel dialogue box ---------- */
export function Dialogue({ lines, portrait }: { lines: string[]; portrait: string }) {
  const [i, setI] = useState(0)
  const [n, setN] = useState(0)
  const text = lines[i]
  useEffect(() => {
    setN(0)
    const t = window.setInterval(() => setN((c) => (c >= text.length ? c : c + 1)), 22)
    return () => window.clearInterval(t)
  }, [text])
  const done = n >= text.length
  const next = () => {
    if (!done) setN(text.length)
    else setI((x) => (x + 1) % lines.length)
  }
  return (
    <button type="button" className="vn" onClick={next} aria-label="Next line">
      <span className="vn-face"><img src={portrait} alt="" width={96} height={96} /></span>
      <span className="vn-box">
        <span className="vn-name px">Soham</span>
        <span className="vn-text" aria-live="polite">{text.slice(0, n)}<span className="vn-ghost">{text.slice(n)}</span></span>
        <span className="vn-foot px"><span>{i + 1}/{lines.length}</span><span className={`vn-next${done ? ' on' : ''}`}>▼ click</span></span>
      </span>
    </button>
  )
}

/* ---------- Tags as a star map (original art drawn from the project's real tags) ---------- */
export function Constellation({ seed, labels, caption }: { seed: string; labels: string[]; caption: string }) {
  const stars = useMemo(() => {
    const r = rng(seed)
    const n = Math.min(labels.length, 9)
    const pts = labels.slice(0, n).map((l, i) => ({ l, x: 70 + (i / Math.max(1, n - 1)) * 500 + (r() - 0.5) * 50, y: 70 + r() * 220, s: 4 + r() * 3 }))
    const dust = Array.from({ length: 70 }, () => ({ x: r() * 640, y: r() * 360, o: 0.2 + r() * 0.6, s: 0.6 + r() * 1.2 }))
    return { pts, dust }
  }, [seed, labels])
  return (
    <figure className="starfig">
      <svg viewBox="0 0 640 360" role="img" aria-label={caption}>
        <rect width="640" height="360" rx="18" className="sf-bg" />
        {stars.dust.map((d, i) => <circle key={i} cx={d.x} cy={d.y} r={d.s} fill="#fff" opacity={d.o} />)}
        <circle cx="560" cy="64" r="26" className="sf-moon" />
        <circle cx="570" cy="58" r="24" className="sf-bg2" />
        <polyline points={stars.pts.map((p) => `${p.x},${p.y}`).join(' ')} className="sf-line" />
        {stars.pts.map((p, i) => (
          <g key={p.l} className="sf-star" style={{ ['--i' as string]: i }}>
            <path d={`M${p.x},${p.y - p.s * 2} L${p.x + p.s * 0.6},${p.y - p.s * 0.6} L${p.x + p.s * 2},${p.y} L${p.x + p.s * 0.6},${p.y + p.s * 0.6} L${p.x},${p.y + p.s * 2} L${p.x - p.s * 0.6},${p.y + p.s * 0.6} L${p.x - p.s * 2},${p.y} L${p.x - p.s * 0.6},${p.y - p.s * 0.6}Z`} />
            <text x={p.x} y={p.y + p.s * 2 + 17} textAnchor="middle">{p.l}</text>
          </g>
        ))}
      </svg>
      <figcaption className="px">{caption}</figcaption>
    </figure>
  )
}

/* ---------- Opening screen, once per visit ---------- */
export function Intro() {
  const [show, setShow] = useState(true)
  const [out, setOut] = useState(false)
  useEffect(() => {
    try {
      if (document.documentElement.classList.contains('no-intro') || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        setShow(false)
        return
      }
      sessionStorage.setItem('dh-intro', '1')
    } catch {
      setShow(false)
      return
    }
    const a = window.setTimeout(() => setOut(true), 2500)
    const b = window.setTimeout(() => setShow(false), 3200)
    return () => { window.clearTimeout(a); window.clearTimeout(b) }
  }, [])
  if (!show) return null
  const skip = () => { setOut(true); window.setTimeout(() => setShow(false), 600) }
  return (
    <div className={`intro${out ? ' out' : ''}`} onClick={skip} role="presentation">
      <div className="intro-track">
        <span className="intro-train"><Pixel name="train" size={72} /></span>
        <span className="intro-rail" />
      </div>
      <p className="intro-t px">Now boarding</p>
      <p className="intro-n">Soham <em>Kamble</em></p>
      <p className="intro-s px">23:59 · next stop: midnight · click to skip</p>
    </div>
  )
}

/* ---------- Project index with a floating preview that follows the cursor ---------- */
export function IndexList({ items, open }: { items: { slug: string; no: string; title: string; cat: string; img?: string }[]; open: (slug: string) => void }) {
  const prev = useRef<HTMLDivElement>(null)
  const [hot, setHot] = useState<string | null>(null)
  const img = items.find((x) => x.slug === hot)?.img
  return (
    <div className="index" onMouseMove={(e) => { if (prev.current) prev.current.style.transform = `translate(${e.clientX + 28}px, ${e.clientY - 90}px)` }} onMouseLeave={() => setHot(null)}>
      {items.map((x) => (
        <button key={x.slug} type="button" className="idx-row" onMouseEnter={() => setHot(x.slug)} onFocus={() => setHot(x.slug)} onBlur={() => setHot(null)} onClick={() => open(x.slug)}>
          <span className="px idx-no">{x.no}</span>
          <span className="idx-title">{x.title}</span>
          <span className="px idx-cat">{x.cat}</span>
          <span className="idx-go px">↗</span>
        </button>
      ))}
      <IndexPreview anchor={null as never}><div ref={prev} className={`idx-prev${img ? ' on' : ''}`} aria-hidden>{img && <img src={img} alt="" />}</div></IndexPreview>
    </div>
  )
}

/* ---------- Pine forest silhouette (hero bottom) ---------- */
function pineLayer(seed: string, count: number, minH: number, maxH: number) {
  const r = rng(seed)
  let d = ''
  for (let i = 0; i < count; i++) {
    const x = (i / count) * 1600 + (r() - 0.5) * 40
    const h = minH + r() * (maxH - minH)
    const w = h * 0.38
    const base = 220
    // three stacked triangles and a trunk
    for (let t = 0; t < 3; t++) {
      const y0 = base - h * (0.18 + t * 0.26)
      const tw = w * (1 - t * 0.28)
      d += `M${x - tw},${y0} L${x},${y0 - h * 0.38} L${x + tw},${y0}Z `
    }
    d += `M${x - 3},${base} L${x - 3},${base - h * 0.2} L${x + 3},${base - h * 0.2} L${x + 3},${base}Z `
  }
  return d
}
export function Pines() {
  const back = useMemo(() => pineLayer('back', 34, 90, 150), [])
  const front = useMemo(() => pineLayer('front', 22, 120, 200), [])
  return (
    <div className="pines" aria-hidden>
      <svg viewBox="0 0 1600 220" preserveAspectRatio="xMidYMax slice">
        <path d={back} className="pine-b" />
        <path d={front} className="pine-f" />
      </svg>
    </div>
  )
}

/* ---------- Blacklight messages: only readable in UV mode ---------- */
const UV: Record<string, string> = {
  '01': 'the moon is watching',
  '02': 'ask me about the helmet',
  '03': 'every case starts with a question',
  '04': 'there are six keys. you have some.',
  '05': 'one page. read it twice.',
  '06': "say hello. don't be a stranger.",
}
export function Uv({ id }: { id: string }) {
  return UV[id] ? <span className={`uv-msg u${id}`} aria-hidden>{UV[id]}</span> : null
}

/* ---------- Caesar cipher in the footer ---------- */
const PLAIN = 'KEEP LOOKING. THERE ARE SIX KEYS.'
const SECRET = 7
function shift(t: string, n: number) {
  return t.replace(/[A-Z]/g, (c) => String.fromCharCode(((c.charCodeAt(0) - 65 + n + 26 * 4) % 26) + 65))
}
export function Cipher() {
  const [k, setK] = useState(0)
  const cipher = useMemo(() => shift(PLAIN, SECRET), [])
  const out = shift(cipher, -k)
  const ok = out === PLAIN
  return (
    <div className={`cipher${ok ? ' ok' : ''}`}>
      <p className="px">Intercepted message. It is a Caesar cipher, so turn the wheel.</p>
      <p className="cipher-out">{out}</p>
      <label className="px">Shift {k}
        <input type="range" min={0} max={25} value={k} onChange={(e) => setK(+e.target.value)} aria-label="Cipher shift" />
      </label>
      {ok && <p className="px cipher-ok">Decoded. Now go and find them.</p>}
    </div>
  )
}

/* ---------- Music dock ---------- */
export function MusicDock({ dark }: { dark: boolean }) {
  const [on, setOn] = useState(false)
  const [open, setOpen] = useState(false)
  const [vol, setVol] = useState(0.6)
  const [track, setTrack] = useState(getMusicTrack())
  const title = musicTracks.find((t) => t.id === track)?.title ?? 'Midnight loop'
  useEffect(() => { setMusicDark(dark) }, [dark])
  useEffect(() => () => { if (musicPlaying()) stopMusic() }, [])
  const toggle = () => {
    if (on) { stopMusic(); setOn(false) } else { startMusic(vol, track); setOn(true) }
  }
  const pick = (id: string) => {
    setTrack(id)
    if (on) setMusicTrack(id, vol)
    else { startMusic(vol, id); setOn(true) }
  }
  return (
    <div className={`dock${open ? ' open' : ''}${on ? ' playing' : ''}`}>
      <div className="dock-bar">
        <button type="button" className="dock-play" onClick={toggle} aria-pressed={on} aria-label={on ? 'Pause music' : 'Play music'}>{on ? '❚❚' : '▶'}</button>
        <span className="dock-title px"><b>{on ? 'Now playing' : 'Music'}</b><i>{title} · original</i></span>
        <span className="eq" aria-hidden><u /><u /><u /><u /></span>
        <button type="button" className="dock-more" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label="More music">{open ? '✕' : '♫'}</button>
      </div>
      {open && (
        <div className="dock-panel">
          <label className="px dock-vol">Volume
            <input type="range" min={0} max={1} step={0.05} value={vol} onChange={(e) => { setVol(+e.target.value); setMusicVolume(+e.target.value) }} aria-label="Volume" />
          </label>
          <p className="px dock-h">Tracks</p>
          <ul className="dock-tracks">
            {musicTracks.map((t) => (
              <li key={t.id}>
                <button type="button" className={t.id === track ? 'on' : ''} onClick={() => pick(t.id)} aria-pressed={t.id === track}>
                  <b>{t.title}</b>
                  <span>{t.blurb}</span>
                </button>
              </li>
            ))}
          </ul>
          <p className="dock-note">These tracks are composed live in your browser, so they are original and royalty free. Scrolling into the Dark Hour muffles them, like going underwater.</p>
          <p className="px dock-h">On repeat for me</p>
          <ul className="dock-fav">
            {favourites.map((f) => (
              <li key={f.title}><a href={f.url} target="_blank" rel="noopener noreferrer"><b>{f.title}</b><span className="px">{f.artist} · {f.where} ↗</span></a></li>
            ))}
          </ul>
          {spotifyEmbeds.map((e) => (
            <iframe key={e.id} title={e.title} className="dock-embed" src={`https://open.spotify.com/embed/${e.kind}/${e.id}?theme=0`} height={e.h} loading="lazy" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" />
          ))}
          <p className="px dock-h">Free chiptune to grab</p>
          <ul className="dock-fav">
            {freeFinds.map((f) => (
              <li key={f.url}><a href={f.url} target="_blank" rel="noopener noreferrer"><b>{f.title}</b><span className="px">{f.by} · {f.license} ↗</span></a></li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

export function IndexPreview({ children }: { children: React.ReactNode; anchor?: unknown }) {
  const [m, setM] = useState(false)
  useEffect(() => setM(true), [])
  return m ? createPortal(children, document.body) : null
}

/* ---------- Persona-style full-screen menu and scene wipe ---------- */
const BLURB: Record<string, string> = {
  about: 'Who I am',
  projects: 'Things I built',
  cases: 'Questions I asked',
  fun: 'After hours',
  blog: 'Writing',
  resume: 'Save point',
  contact: 'Say hello',
}
export function P3Menu({ open, stops, active, go, onClose }: { open: boolean; stops: readonly { id: string; label: string }[]; active: string; go: (id: string) => void; onClose: () => void }) {
  const [sel, setSel] = useState(0)
  const selRef = useRef(0)
  const listRef = useRef<HTMLUListElement>(null)
  const pick = (k: number, focus = true) => {
    selRef.current = k
    setSel(k)
    if (focus) listRef.current?.querySelectorAll('button')[k]?.focus()
  }
  useEffect(() => {
    if (!open) return
    pick(Math.max(0, stops.findIndex((s) => s.id === active)), false)
    const t = window.setTimeout(() => listRef.current?.querySelectorAll('button')[selRef.current]?.focus(), 60)
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowDown') { e.preventDefault(); pick((selRef.current + 1) % stops.length) }
      if (e.key === 'ArrowUp') { e.preventDefault(); pick((selRef.current - 1 + stops.length) % stops.length) }
    }
    window.addEventListener('keydown', key)
    return () => { window.clearTimeout(t); window.removeEventListener('keydown', key) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, active, stops, onClose])
  if (!open) return null
  const cur = stops[sel]
  return (
    <div className="p3menu" role="dialog" aria-modal="true" aria-label="Menu">
      <i className="pm-slash a" /><i className="pm-slash b" />
      <button type="button" className="pm-x px" onClick={onClose} aria-label="Close menu">Back ✕</button>
      <ul ref={listRef} className="pm-list">
        {stops.map((s, k) => (
          <li key={s.id} style={{ ['--k' as string]: k }}>
            <button type="button" className={sel === k ? 'on' : ''} onMouseEnter={() => pick(k, false)} onFocus={() => pick(k, false)} onClick={() => go(s.id)}>
              <span className="pm-no px">{String(k + 1).padStart(2, '0')}</span>
              <span className="pm-label">{s.label}</span>
            </button>
          </li>
        ))}
      </ul>
      <div className="pm-side" aria-hidden>
        <span className="pm-big">{String(sel + 1).padStart(2, '0')}</span>
        <span className="pm-sub">{BLURB[cur.id] ?? ''}</span>
      </div>
      <p className="pm-hint px">↑ ↓ choose · enter go · esc back</p>
    </div>
  )
}

export function Wipe({ label, no }: { label: string; no: string }) {
  return (
    <div className="wipe" aria-hidden>
      <i className="w1" /><i className="w2" /><i className="w3" />
      <div className="wipe-t"><span className="px">{no}</span><b>{label}</b></div>
    </div>
  )
}
