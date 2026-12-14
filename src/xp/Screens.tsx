import { useEffect, useRef } from 'react'
import { Icon } from './icons'
import { sfx } from './sound'
import { useXP } from './store'

export function BootScreen() {
  const { setPhase } = useXP()
  useEffect(() => {
    const t = window.setTimeout(() => setPhase('login'), 3200)
    const skip = () => setPhase('login')
    window.addEventListener('keydown', skip)
    return () => {
      window.clearTimeout(t)
      window.removeEventListener('keydown', skip)
    }
  }, [setPhase])
  return (
    <div className="xp-screen boot" onClick={() => setPhase('login')} role="presentation">
      <div className="boot-logo">
        <Icon name="flag" size={78} />
        <div className="boot-word">
          <small>Soham Kamble's</small>
          Portfolio<b>XP</b>
        </div>
      </div>
      <div className="boot-bar" aria-label="Starting up">
        <i />
        <i />
        <i />
      </div>
      <div className="boot-foot">
        <span>Copyright © 2026 Soham Kamble</span>
        <span>SOHAM-PC · Portfolio Professional</span>
      </div>
      <span className="boot-skip">Click to skip</span>
    </div>
  )
}

export function WelcomeScreen() {
  const { setPhase } = useXP()
  const login = () => {
    sfx.startup()
    setPhase('loading')
  }
  return (
    <div className="xp-screen welcome">
      <div className="welcome-top" />
      <div className="welcome-mid">
        <div className="welcome-left">
          <div className="boot-logo" style={{ justifyContent: 'flex-end' }}>
            <Icon name="flag" size={64} />
            <div className="boot-word">
              <small>Soham Kamble's</small>
              Portfolio<b>XP</b>
            </div>
          </div>
          <p>To begin, click your user name</p>
        </div>
        <div className="welcome-div" />
        <div className="welcome-right">
          <button type="button" className="user-tile" onClick={login} autoFocus>
            <span className="pic">
              <img src="/img/about/soham.jpg" alt="" draggable={false} />
            </span>
            <span>
              <b>Soham Kamble</b>
              <span>Click to log on</span>
            </span>
          </button>
        </div>
      </div>
      <div className="welcome-bot">
        <button type="button" className="welcome-off" onClick={() => setPhase('shutdown')}>
          <Icon name="power" size={32} />
          <span>Turn off computer</span>
        </button>
        <p className="welcome-hint">After you log on, double-click the icons to explore. Right-click for a few surprises.</p>
      </div>
    </div>
  )
}

export function LoadingScreen({ title = 'Welcome', onDone, ms = 1500 }: { title?: string; onDone: () => void; ms?: number }) {
  useEffect(() => {
    const t = window.setTimeout(onDone, ms)
    return () => window.clearTimeout(t)
  }, [onDone, ms])
  return (
    <div className="xp-screen loading-screen" role="status">
      <h2>{title}</h2>
      <p>Loading your personal settings...</p>
    </div>
  )
}

export function ShutdownScreen({ title, next }: { title: string; next: 'login' | 'off' | 'boot' }) {
  const { setPhase } = useXP()
  useEffect(() => {
    const t = window.setTimeout(() => setPhase(next), 1700)
    return () => window.clearTimeout(t)
  }, [next, setPhase])
  return (
    <div className="xp-screen shutdown-screen" role="status">
      <h2>{title}</h2>
    </div>
  )
}

export function OffScreen() {
  const { setPhase } = useXP()
  const on = () => setPhase('boot')
  useEffect(() => {
    window.addEventListener('keydown', on)
    return () => window.removeEventListener('keydown', on)
  })
  return (
    <div className="xp-screen off-screen" onClick={on} role="button" tabIndex={0}>
      <div>
        <p>It is now safe to turn off your computer.</p>
        <small>(Or click anywhere to turn it back on.)</small>
      </div>
    </div>
  )
}

export function StandbyScreen() {
  const { setPhase } = useXP()
  const wake = () => setPhase('desktop')
  useEffect(() => {
    window.addEventListener('keydown', wake)
    return () => window.removeEventListener('keydown', wake)
  })
  return <div className="xp-screen standby-screen" onClick={wake} role="button" tabIndex={0} aria-label="Wake up" />
}

export function BsodScreen() {
  const { setPhase } = useXP()
  const restart = () => setPhase('boot')
  useEffect(() => {
    window.addEventListener('keydown', restart)
    return () => window.removeEventListener('keydown', restart)
  })
  return (
    <div className="xp-screen bsod" onClick={restart} role="button" tabIndex={0}>
      <h3>Windows</h3>
      <p>A problem has been detected and Windows has been shut down to prevent damage to your portfolio.</p>
      <p>OPEN_TO_OPPORTUNITIES</p>
      <p>If this is the first time you've seen this Stop error screen, relax. Nothing is wrong. You found an Easter egg.</p>
      <p>
        Technical information:
        <br />
        <br />*** STOP: 0x0000002A (0xC0FFEE, 0xHIRE_ME, 0x2027, 0x0000)
      </p>
      <p>Beginning dump of physical memory. Physical memory dump complete. Contact Soham to find out why this machine is so excited.</p>
      <p>Press any key or click to restart.</p>
    </div>
  )
}

/* Mystify-style screen saver (idle after a couple of minutes) */
export function ScreenSaver() {
  const { setScreensaver } = useXP()
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const c = ref.current
    if (!c) return
    const ctx = c.getContext('2d')
    if (!ctx) return
    const resize = () => {
      c.width = window.innerWidth
      c.height = window.innerHeight
      ctx.fillStyle = '#000'
      ctx.fillRect(0, 0, c.width, c.height)
    }
    resize()
    const mk = (color: string) => ({
      color,
      pts: Array.from({ length: 4 }, () => ({
        x: Math.random() * c.width,
        y: Math.random() * c.height,
        vx: (Math.random() < 0.5 ? -1 : 1) * (1.5 + Math.random() * 2.5),
        vy: (Math.random() < 0.5 ? -1 : 1) * (1.5 + Math.random() * 2.5),
      })),
      trail: [] as { x: number; y: number }[][],
    })
    const shapes = [mk('#4aa3ff'), mk('#ff5ac8')]
    let raf = 0
    const tick = () => {
      ctx.fillStyle = 'rgba(0,0,0,0.12)'
      ctx.fillRect(0, 0, c.width, c.height)
      for (const s of shapes) {
        for (const p of s.pts) {
          p.x += p.vx
          p.y += p.vy
          if (p.x < 0 || p.x > c.width) p.vx *= -1
          if (p.y < 0 || p.y > c.height) p.vy *= -1
        }
        ctx.strokeStyle = s.color
        ctx.lineWidth = 2
        ctx.beginPath()
        s.pts.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)))
        ctx.closePath()
        ctx.stroke()
      }
      raf = requestAnimationFrame(tick)
    }
    tick()
    window.addEventListener('resize', resize)
    const wake = () => setScreensaver(false)
    const t = window.setTimeout(() => {
      window.addEventListener('pointermove', wake)
      window.addEventListener('pointerdown', wake)
      window.addEventListener('keydown', wake)
      window.addEventListener('wheel', wake)
    }, 400)
    return () => {
      cancelAnimationFrame(raf)
      window.clearTimeout(t)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', wake)
      window.removeEventListener('pointerdown', wake)
      window.removeEventListener('keydown', wake)
      window.removeEventListener('wheel', wake)
    }
  }, [setScreensaver])
  return (
    <div className="xp-screen screensaver" aria-hidden>
      <canvas ref={ref} />
    </div>
  )
}

export function PowerDialog() {
  const xp = useXP()
  if (!xp.state.powerDialog) return null
  return (
    <div className="power-dim" onClick={() => xp.setPower(false)}>
      <div className="power-box" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="Turn off computer">
        <header>Turn off computer</header>
        <div className="opts">
          <button type="button" onClick={() => xp.setPhase('standby')}>
            <Icon name="clock" size={40} />
            Stand By
          </button>
          <button type="button" onClick={() => xp.setPhase('shutdown')}>
            <Icon name="power" size={40} />
            Turn Off
          </button>
          <button
            type="button"
            onClick={() => {
              xp.dispatch({ type: 'resetWins' })
              xp.setPhase('shutdown')
              try {
                sessionStorage.setItem('xp-restart', '1')
              } catch {
                /* ignore */
              }
            }}
          >
            <Icon name="logoff" size={40} />
            Restart
          </button>
        </div>
        <footer>
          <button type="button" className="xp-btn" onClick={() => xp.setPower(false)}>
            Cancel
          </button>
        </footer>
      </div>
    </div>
  )
}
