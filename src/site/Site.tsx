import { useCallback, useEffect, useRef, useState } from 'react'
import { useRouter } from '@tanstack/react-router'
import { caseStudies, projects } from '@/lib/content'
import { photos, sections } from './data'
import { Hero } from './Hero'
import { playSound, useNow, useScrollVars } from './hooks'
import { Lightbox, Modal, Reticle, Toasts, Viewfinder, type ToastMsg } from './Overlays'
import { Intro, MusicDock, P3Menu, Rail, Wipe } from './Extras'
import { KEY_IDS, KeyCounter, KeysCtx } from './keys'
import { Pixel } from './pixel'
import { Water } from './Water'
import { About, Blog, CaseDetail, Cases, Contact, Footer, Fun, Marquee, ProjectDetail, Projects, Resume } from './Sections'

type ModalState = { kind: 'project' | 'case'; slug: string } | null

const KONAMI = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a']
const PHASES = ['crescent', 'half', 'full', 'red'] as const
const ROLL = 36

const pathFor = (m: ModalState) => (!m ? '/' : m.kind === 'project' ? `/projects/${m.slug}` : m.kind === 'case' ? `/case-studies/${m.slug}` : `/fun-corner/${m.slug}`)

export function Site() {
  const router = useRouter()
  useScrollVars()
  const now = useNow(20000)
  const [dark, setDark] = useState(false)
  const [phase, setPhase] = useState(0)
  const [modal, setModal] = useState<ModalState>(null)
  const [lb, setLb] = useState<number | null>(null)
  const [frames, setFrames] = useState(0)
  const [flash, setFlash] = useState(false)
  const [hourFlash, setHourFlash] = useState(false)
  const [sound, setSound] = useState(false)
  const [menu, setMenu] = useState(false)
  const [active, setActive] = useState('')
  const [toasts, setToasts] = useState<ToastMsg[]>([])
  const [found, setFound] = useState<string[]>([])
  const [allKeys, setAllKeys] = useState(false)
  const [uv, setUv] = useState(false)
  const [p3, setP3] = useState(false)
  const [wipe, setWipe] = useState<{ label: string; no: string; k: number } | null>(null)
  const soundRef = useRef(false)
  const darkRef = useRef(false)
  const tid = useRef(0)
  soundRef.current = sound

  const toast = useCallback((text: string, sprite?: string) => {
    const id = ++tid.current
    setToasts((t) => [...t.slice(-2), { id, text, sprite }])
    window.setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3600)
  }, [])

  useEffect(() => {
    try {
      const raw = JSON.parse(localStorage.getItem('dh-keys') || '[]')
      if (Array.isArray(raw)) setFound(raw.filter((k: unknown) => typeof k === 'string' && KEY_IDS.includes(k)))
    } catch {
      /* ignore */
    }
  }, [])
  const foundRef = useRef<string[]>([])
  foundRef.current = found
  const collect = useCallback((id: string) => {
    const cur = foundRef.current
    if (cur.includes(id)) return
    const n = [...cur, id]
    foundRef.current = n
    setFound(n)
    try { localStorage.setItem('dh-keys', JSON.stringify(n)) } catch { /* ignore */ }
    if (soundRef.current) playSound('key')
    if (n.length === KEY_IDS.length) {
      window.setTimeout(() => { setAllKeys(true); window.setTimeout(() => setAllKeys(false), 6500) }, 250)
    } else {
      toast(`Key found · ${n.length}/${KEY_IDS.length}`, 'key')
    }
  }, [toast])

  useEffect(() => {
    document.documentElement.classList.toggle('uv', uv)
    if (!uv) return
    let raf = 0
    const mv = (e: PointerEvent) => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        document.documentElement.style.setProperty('--mx', `${e.clientX}px`)
        document.documentElement.style.setProperty('--my', `${e.clientY}px`)
      })
    }
    window.addEventListener('pointermove', mv)
    window.addEventListener('pointerdown', mv)
    return () => { window.removeEventListener('pointermove', mv); window.removeEventListener('pointerdown', mv); cancelAnimationFrame(raf) }
  }, [uv])
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement
      if (/INPUT|TEXTAREA|SELECT/.test(el.tagName) || e.metaKey || e.ctrlKey || e.altKey) return
      if (e.key === 'u' || e.key === 'U') setUv((v) => !v)
      if (e.key === 'm' || e.key === 'M') setP3((v) => !v)
    }
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [])

  const scrollTo = useCallback((id: string) => {
    setMenu(false)
    setP3(false)
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const el = document.getElementById(id)
    if (reduce || !el) {
      el?.scrollIntoView({ behavior: 'auto', block: 'start' })
      return
    }
    const idx = sections.findIndex((s) => s.id === id)
    setWipe({ label: sections[idx]?.label ?? '', no: String(idx + 1).padStart(2, '0'), k: Date.now() })
    window.setTimeout(() => el.scrollIntoView({ behavior: 'instant' as ScrollBehavior, block: 'start' }), 420)
    window.setTimeout(() => setWipe(null), 1100)
  }, [])

  const openModal = useCallback((m: ModalState) => {
    setModal(m)
    // Router navigation with resetScroll off, so opening a card keeps your place on the page.
    void router.navigate({ to: pathFor(m) as never, replace: true, resetScroll: false })
  }, [router])
  const closeModal = useCallback(() => openModal(null), [openModal])

  /* restore sound preference + deep links */
  useEffect(() => {
    try {
      setSound(localStorage.getItem('dh-sound') === '1')
    } catch {
      /* ignore */
    }
    const parts = window.location.pathname.split('/').filter(Boolean)
    const [a, b] = parts
    if (a === 'projects' && b && projects.some((p) => p.slug === b)) setModal({ kind: 'project', slug: b })
    else if (a === 'case-studies' && b && caseStudies.some((c) => c.slug === b)) setModal({ kind: 'case', slug: b })
    else {
      const map: Record<string, string> = { about: 'about', projects: 'projects', 'case-studies': 'cases', resume: 'resume', blog: 'blog', 'fun-corner': 'blog', contact: 'contact' }
      if (a && map[a]) window.setTimeout(() => document.getElementById(map[a])?.scrollIntoView(), 250)
    }
    // eslint-disable-next-line no-console
    console.log('%c🌙 hi. the source is on GitHub. try ↑↑↓↓←→←→BA', 'font:14px monospace;color:#5de0ff;background:#050b1f;padding:6px')
  }, [])

  const toggleSound = () => {
    const v = !sound
    setSound(v)
    try {
      localStorage.setItem('dh-sound', v ? '1' : '0')
    } catch {
      /* ignore */
    }
    if (v) playSound('blip')
    toast(v ? 'Sound on' : 'Sound off', 'clock')
  }

  /* the Dark Hour + active nav, driven by scroll */
  useEffect(() => {
    let raf = 0
    const check = () => {
      raf = 0
      const about = document.getElementById('about')
      const isDark = !!about && about.getBoundingClientRect().top < window.innerHeight * 0.35
      if (isDark !== darkRef.current) {
        darkRef.current = isDark
        setDark(isDark)
        document.body.dataset.hour = isDark ? 'dark' : 'dusk'
        setHourFlash(true)
        window.setTimeout(() => setHourFlash(false), 700)
        if (isDark) {
          toast('00:00 · the Dark Hour begins', 'moon')
          if (soundRef.current) playSound('chime')
        }
      }
      let cur = ''
      for (const s of sections) {
        const el = document.getElementById(s.id)
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) cur = s.id
      }
      setActive(cur)
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(check)
    }
    document.body.dataset.hour = 'dusk'
    check()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [toast])

  /* click anywhere = take a photo */
  useEffect(() => {
    const click = (e: MouseEvent) => {
      const t = e.target as HTMLElement | null
      if (!t || t.closest('a, button, input, textarea, label, select, [data-nosnap], .modal, .lightbox, .polaroid, .frame, .tilt')) return
      setFlash(true)
      window.setTimeout(() => setFlash(false), 140)
      if (soundRef.current) playSound('shutter')
      setFrames((f) => {
        if (f + 1 >= ROLL) {
          window.setTimeout(() => toast('Roll finished. Loading a fresh one…', 'film'), 200)
          return 0
        }
        return f + 1
      })
    }
    document.addEventListener('click', click)
    return () => document.removeEventListener('click', click)
  }, [toast])

  const setRed = useCallback(
    (red: boolean) => {
      document.documentElement.dataset.moon = red ? 'red' : ''
      if (red) toast('…the moon turned red.', 'moon')
    },
    [toast],
  )

  /* Konami code */
  useEffect(() => {
    let i = 0
    const k = (e: KeyboardEvent) => {
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key
      i = key === KONAMI[i] ? i + 1 : key === KONAMI[0] ? 1 : 0
      if (i === KONAMI.length) {
        i = 0
        setPhase(3)
        setRed(true)
        if (soundRef.current) playSound('chime')
      }
    }
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [setRed])

  const cycleMoon = () => {
    const n = (phase + 1) % PHASES.length
    setPhase(n)
    setRed(PHASES[n] === 'red')
    if (soundRef.current) playSound('blip')
  }

  const clock = now ? `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}` : '--:--'
  const project = modal?.kind === 'project' ? projects.find((p) => p.slug === modal.slug) : undefined
  const study = modal?.kind === 'case' ? caseStudies.find((c) => c.slug === modal.slug) : undefined

  return (
    <KeysCtx.Provider value={{ found, collect }}>
    <div className={`site ${dark ? 'is-dark' : 'is-dusk'}`}>
      <a className="skip" href="#about">Skip to content</a>
      <div className="progress" aria-hidden />
      <Intro />
      <P3Menu open={p3} stops={sections} active={active} go={scrollTo} onClose={() => setP3(false)} />
      {wipe && <Wipe key={wipe.k} label={wipe.label} no={wipe.no} />}
      <MusicDock dark={dark} />
      <div className="uv-dark" aria-hidden />
      <Rail stops={sections} active={active} go={scrollTo} />
      <Water />
      <div className="grain" aria-hidden />
      <div className="scan" aria-hidden />
      <div className={`flash ${flash ? 'on' : ''}`} aria-hidden />
      <div className={`hour-flash ${hourFlash ? 'on' : ''}`} aria-hidden />
      <Viewfinder frames={frames} total={ROLL} />
      <Reticle />

      <nav className="nav" aria-label="Main">
        <a className="brand px" href="#top" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>
          <Pixel name="moon" size={22} /> Soham Kamble
        </a>
        <button type="button" className="burger px" onClick={() => setP3(true)} aria-label="Open menu">≡</button>
        <ul className={menu ? 'open' : ''}>
          {sections.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`} className={active === s.id ? 'on px' : 'px'} onClick={(e) => { e.preventDefault(); scrollTo(s.id) }}>{s.label}</a>
            </li>
          ))}
        </ul>
        <div className="hud px">
          <button type="button" className="snd menu-btn" onClick={() => setP3(true)} aria-label="Open menu (M)">Menu</button>
          <KeyCounter />
          <span className="clock" title={dark ? 'The Dark Hour' : 'Your local time'}>{dark ? '24:00' : clock}</span>
          <span className="hour-tag">{dark ? 'DARK HOUR' : 'ALMOST MIDNIGHT'}</span>
          <button type="button" className="snd" onClick={() => { setUv((v) => !v); if (!uv) toast('Blacklight on. Move around and look closely.') }} aria-pressed={uv} aria-label="Toggle blacklight">{uv ? 'UV on' : 'UV'}</button>
          <button type="button" className="snd" onClick={toggleSound} aria-pressed={sound} aria-label={sound ? 'Turn sound off' : 'Turn sound on'}>{sound ? '♪ on' : '♪ off'}</button>
        </div>
      </nav>

      <main>
        <Hero dark={dark} onMoon={cycleMoon} phase={PHASES[phase] === 'red' ? 'full' : PHASES[phase]} onPortrait={() => setLb(photos.findIndex((p) => p.id === 'about'))} />
        <Marquee />
        <About go={scrollTo} onPhoto={(id) => setLb(photos.findIndex((p) => p.id === id))} />
        <Projects open={(slug) => openModal({ kind: 'project', slug })} />
        <Cases open={(slug) => openModal({ kind: 'case', slug })} />
        <Fun openPhoto={setLb} />
        <Blog />
        <Resume />
        <Contact toast={toast} />
      </main>
      <Footer />
      {allKeys && (
        <div className="rankup" role="status">
          <span className="px">ALL KEYS FOUND</span>
          <b>Carpe <em>diem.</em></b>
          <small>Social link maxed. Thanks for looking around.</small>
        </div>
      )}
      <Toasts items={toasts} />

      {project && (
        <Modal key={project.slug} label={project.title} onClose={closeModal} kind="m-project">
          <ProjectDetail p={project} go={(slug) => openModal({ kind: 'project', slug })} />
        </Modal>
      )}
      {study && (
        <Modal key={study.slug} label={study.title} onClose={closeModal} kind="m-case">
          <CaseDetail c={study} go={(slug) => openModal({ kind: 'case', slug })} />
        </Modal>
      )}
      {lb !== null && <Lightbox items={photos} index={lb} onIndex={setLb} onClose={() => setLb(null)} />}
    </div>
    </KeysCtx.Provider>
  )
}
