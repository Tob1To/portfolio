import { useMemo } from 'react'
import { profile } from '@/data/profile'
import { Pixel } from './pixel'
import { Pines } from './Extras'
import { BigClock } from './Water'
import { Magnet, useHeroParallax } from './Flair'

function seeded(seed: number) {
  let s = seed
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296
    return s / 4294967296
  }
}

export function Stars() {
  const stars = useMemo(() => {
    const r = seeded(7)
    return Array.from({ length: 110 }, (_, i) => ({
      x: r() * 100,
      y: r() * 100,
      s: r() < 0.12 ? 4 : r() < 0.4 ? 3 : 2,
      d: r() * 5,
      layer: i % 3,
      plus: r() < 0.1,
    }))
  }, [])
  return (
    <div className="stars" aria-hidden>
      {[0, 1, 2].map((l) => (
        <div key={l} className={`stars-l l${l}`}>
          {stars
            .filter((s) => s.layer === l)
            .map((s, i) => (
              <i key={i} className={s.plus ? 'plus' : ''} style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.s, height: s.s, animationDelay: `${s.d}s` }} />
            ))}
        </div>
      ))}
    </div>
  )
}

export function Hero({ onMoon, phase, onPortrait, dark }: { onMoon: () => void; phase: string; onPortrait: () => void; dark: boolean }) {
  const ref = useHeroParallax<HTMLElement>()
  return (
    <header className="hero" id="top" ref={ref}>
      <Stars />
      <BigClock dark={dark} />
      <button type="button" className="moon" data-phase={phase} onClick={onMoon} aria-label="Change the phase of the moon" data-nosnap />
      <Pines />
      <div className="hero-in">
        <p className="px kicker">
          <Pixel name="clock" size={18} /> 23:59 · {profile.location} · carpe diem
        </p>
        <h1 className="title">
          <span>Soham</span>
          <span><em>Kamble</em></span>
        </h1>
        <p className="tag">{profile.tagline}</p>
        <ul className="roles px">
          <li>Engineer</li>
          <li>Researcher</li>
          <li>Product thinker</li>
          <li>Storyteller</li>
        </ul>
        <div className="hero-cta">
          <Magnet><a className="btn" href="#projects">See the work</a></Magnet>
          <Magnet><a className="btn ghost" href="#blog">Read the blog</a></Magnet>
        </div>
      </div>
      <button type="button" className="hero-polaroid polaroid" onClick={onPortrait} aria-label="Open portrait photo">
        <span className="tape" />
        <img src="/img/about/soham.jpg" alt="Soham smiling, wearing round glasses and a striped shirt with headphones around his neck" width={400} height={400} />
        <span className="hand">hi, i'm soham</span>
      </button>
      <a className="scroll-hint px" href="#about">scroll ▾<br /><small>something happens at midnight</small></a>
    </header>
  )
}
