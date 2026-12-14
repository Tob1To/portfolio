import { useEffect, useRef, useState } from 'react'

// Adds `in` state once the element has scrolled into view.
export function useInView<T extends HTMLElement>(threshold = 0.25) {
  const ref = useRef<T>(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (typeof IntersectionObserver === 'undefined') {
      setSeen(true)
      return
    }
    const io = new IntersectionObserver(
      (es) => {
        if (es.some((e) => e.isIntersecting)) {
          setSeen(true)
          io.disconnect()
        }
      },
      { threshold },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [threshold])
  return [ref, seen] as const
}

// Publishes scroll position as CSS variables so parallax stays in CSS:
// --sy (px scrolled) and --sp (0..1 page progress).
export function useScrollVars() {
  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const y = window.scrollY
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      const root = document.documentElement.style
      root.setProperty('--sy', String(Math.round(y)))
      root.setProperty('--sp', (y / max).toFixed(4))
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])
}

export function useNow(ms = 1000) {
  const [now, setNow] = useState<Date | null>(null)
  useEffect(() => {
    setNow(new Date())
    const t = window.setInterval(() => setNow(new Date()), ms)
    return () => window.clearInterval(t)
  }, [ms])
  return now
}

// Counts a number like "35%", "7.87" or "1" up from zero once visible.
export function useCountUp(value: string, run: boolean) {
  const m = /^(\d+(?:\.\d+)?)(.*)$/.exec(value)
  const [shown, setShown] = useState(m ? '0' + (m[1].includes('.') ? '.' + '0'.repeat(m[1].split('.')[1].length) : '') + m[2] : value)
  useEffect(() => {
    if (!m || !run) return
    const target = parseFloat(m[1])
    const dec = m[1].includes('.') ? m[1].split('.')[1].length : 0
    const t0 = performance.now()
    let raf = 0
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0) / 1100)
      const e = 1 - Math.pow(1 - k, 3)
      setShown((target * e).toFixed(dec) + m[2])
      if (k < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [run, value])
  return shown
}

// Tiny WebAudio sounds, created lazily and only played when the visitor turns sound on.
let ctx: AudioContext | null = null
export function playSound(kind: 'shutter' | 'blip' | 'chime' | 'bark' | 'key') {
  try {
    ctx ??= new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)()
    const c = ctx
    const now = c.currentTime
    if (kind === 'shutter') {
      const len = Math.floor(c.sampleRate * 0.06)
      const buf = c.createBuffer(1, len, c.sampleRate)
      const d = buf.getChannelData(0)
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len)
      const src = c.createBufferSource()
      src.buffer = buf
      const g = c.createGain()
      g.gain.value = 0.18
      src.connect(g).connect(c.destination)
      src.start(now)
      const o = c.createOscillator()
      o.type = 'square'
      o.frequency.setValueAtTime(180, now + 0.09)
      o.frequency.exponentialRampToValueAtTime(60, now + 0.16)
      const g2 = c.createGain()
      g2.gain.setValueAtTime(0.08, now + 0.09)
      g2.gain.exponentialRampToValueAtTime(0.001, now + 0.17)
      o.connect(g2).connect(c.destination)
      o.start(now + 0.09)
      o.stop(now + 0.18)
      return
    }
    if (kind === 'bark') {
      ;[0, 0.14].forEach((dt) => {
        const o = c.createOscillator()
        o.type = 'sawtooth'
        o.frequency.setValueAtTime(420, now + dt)
        o.frequency.exponentialRampToValueAtTime(170, now + dt + 0.09)
        const g = c.createGain()
        g.gain.setValueAtTime(0.07, now + dt)
        g.gain.exponentialRampToValueAtTime(0.001, now + dt + 0.11)
        o.connect(g).connect(c.destination)
        o.start(now + dt)
        o.stop(now + dt + 0.12)
      })
      return
    }
    const notes = kind === 'key' ? [988, 1319, 1760] : kind === 'chime' ? [659, 880, 1319] : [880]
    notes.forEach((f, i) => {
      const o = c.createOscillator()
      o.type = kind === 'key' ? 'triangle' : 'square'
      o.frequency.value = f
      const g = c.createGain()
      const t = now + i * 0.09
      g.gain.setValueAtTime(0.0001, t)
      g.gain.exponentialRampToValueAtTime(0.06, t + 0.01)
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.14)
      o.connect(g).connect(c.destination)
      o.start(t)
      o.stop(t + 0.16)
    })
  } catch {
    /* audio unavailable */
  }
}
