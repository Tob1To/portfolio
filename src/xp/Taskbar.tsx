import { useEffect, useRef } from 'react'
import { APPS } from './appMeta'
import { Icon } from './icons'
import { byId } from './launch'
import { StartMenu } from './StartMenu'
import { useXP } from './store'
import { useNow } from './ui'
import { sfx } from './sound'

function fmtTime(d: Date | null) {
  if (!d) return ''
  return d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
}

export function Taskbar() {
  const xp = useXP()
  const { state } = xp
  const now = useNow(5000)
  const tasks = state.wins.filter((w) => !APPS[w.app].modal && APPS[w.app].center !== true)

  const taskMenu = (e: React.MouseEvent, id: string) => {
    e.preventDefault()
    const w = state.wins.find((x) => x.id === id)!
    xp.showCtx(e.clientX, Math.min(e.clientY, window.innerHeight - 140), [
      { label: 'Restore', disabled: !w.max && !w.min, onClick: () => (w.min ? xp.focus(id) : xp.toggleMax(id)) },
      { label: 'Minimize', disabled: w.min, onClick: () => xp.minimize(id) },
      { label: 'Maximize', disabled: !APPS[w.app].maxable || w.max, onClick: () => xp.toggleMax(id) },
      { sep: true },
      { label: 'Close', bold: true, onClick: () => xp.close(id) },
    ])
  }

  return (
    <>
      <StartMenu />
      <div className="taskbar" onContextMenu={(e) => e.preventDefault()}>
        <button
          type="button"
          className={`start-btn ${state.startOpen ? 'open' : ''}`}
          data-tip="Click here to begin."
          aria-label="Start"
          aria-expanded={state.startOpen}
          onClick={() => {
            sfx.click()
            xp.setStart(!state.startOpen)
          }}
        >
          <Icon name="flag" size={22} />
          start
        </button>
        <div className="ql">
          <button type="button" data-tip="Show Desktop" aria-label="Show Desktop" onClick={() => xp.showDesktop()}>
            <Icon name="display" size={20} />
          </button>
          <button type="button" data-tip="My Computer" aria-label="My Computer" onClick={() => byId('computer')!.open(xp)}>
            <Icon name="computer" size={20} />
          </button>
          <button type="button" data-tip="Outlook Express: write to Soham" aria-label="Contact" onClick={() => byId('contact')!.open(xp)}>
            <Icon name="mail" size={20} />
          </button>
        </div>
        <div className="tasks">
          {tasks.map((w) => {
            const on = state.active === w.id && !w.min
            return (
              <button
                key={w.id}
                type="button"
                className={`task-btn ${on ? 'on' : ''}`}
                data-tip={w.title}
                onClick={() => (on ? xp.minimize(w.id) : xp.focus(w.id))}
                onContextMenu={(e) => taskMenu(e, w.id)}
              >
                <Icon name={w.icon} size={16} />
                <span>{w.title}</span>
              </button>
            )
          })}
        </div>
        <Tray now={now} />
      </div>
      <Balloons />
    </>
  )
}

function Tray({ now }: { now: Date | null }) {
  const xp = useXP()
  const { state } = xp
  return (
    <div className="tray">
      <button type="button" className="hide-m" data-tip="Soham is online. Click to send a message." aria-label="Messenger: write to Soham" onClick={() => byId('contact')!.open(xp)}>
        <Icon name="msn" size={16} />
      </button>
      <button
        type="button"
        className={`hide-m ${state.sound ? '' : 'muted'}`}
        data-tip={state.sound ? 'Volume: system sounds are on. Click to mute.' : 'Volume: system sounds are off. Click to turn them on.'}
        aria-label={state.sound ? 'Mute system sounds' : 'Turn on system sounds'}
        aria-pressed={state.sound}
        onClick={() => {
          const on = !state.sound
          xp.setSound(on)
          if (on) setTimeout(() => sfx.ding(), 60)
          xp.balloon({ title: 'Volume', text: on ? 'System sounds are on.' : 'System sounds are off.', icon: 'info' })
        }}
      >
        <Icon name="sound" size={16} />
      </button>
      <button
        type="button"
        className="clock"
        data-tip={now ? now.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }) : ''}
        onDoubleClick={() => xp.openApp('clock', {}, { key: 'clock' })}
        onClick={(e) => e.detail === 1 && xp.isMobile && xp.openApp('clock', {}, { key: 'clock' })}
        aria-label="Clock"
      >
        {fmtTime(now)}
      </button>
    </div>
  )
}

function Balloons() {
  const { state, dismissBalloon } = useXP()
  return (
    <div className="balloons" aria-live="polite">
      {state.balloons.map((b) => (
        <BalloonItem key={b.id} b={b} onClose={() => dismissBalloon(b.id)} />
      ))}
    </div>
  )
}

function BalloonItem({ b, onClose }: { b: { id: number; title: string; text: string; icon: 'info' | 'warn' | 'error'; action?: () => void }; onClose: () => void }) {
  const closeRef = useRef(onClose)
  closeRef.current = onClose
  useEffect(() => {
    const t = window.setTimeout(() => closeRef.current(), 9000)
    return () => window.clearTimeout(t)
  }, [])
  return (
    <div
      className="balloon"
      style={{ cursor: b.action ? 'pointer' : 'default' }}
      onClick={() => {
        b.action?.()
        onClose()
      }}
    >
      <Icon name={b.icon} size={20} />
      <div>
        <b>{b.title}</b>
        {b.text}
      </div>
      <button
        type="button"
        className="x"
        aria-label="Close"
        onClick={(e) => {
          e.stopPropagation()
          onClose()
        }}
      >
        ×
      </button>
    </div>
  )
}
