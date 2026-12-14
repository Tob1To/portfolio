import { createContext, memo, useContext, useRef } from 'react'
import type { PointerEvent as RPE } from 'react'
import { APPS } from './appMeta'
import { Icon } from './icons'
import { TASKBAR_H, useXP, type Win } from './store'
import { COMPONENTS } from './appComponents'

const WinCtx = createContext<Win | null>(null)
export function useWin(): Win {
  const w = useContext(WinCtx)
  if (!w) throw new Error('useWin outside window')
  return w
}

const Content = memo(function Content({ win }: { win: Win }) {
  const C = COMPONENTS[win.app]
  return (
    <WinCtx.Provider value={win}>
      <C />
    </WinCtx.Provider>
  )
})

type Dir = 'n' | 's' | 'e' | 'w' | 'ne' | 'nw' | 'se' | 'sw'
const DIRS: Dir[] = ['n', 's', 'e', 'w', 'ne', 'nw', 'se', 'sw']

export function Window({ win, active }: { win: Win; active: boolean }) {
  const xp = useXP()
  const meta = APPS[win.app]
  const ref = useRef<HTMLDivElement>(null)
  const dialog = !!meta.center && win.app !== 'mines'
  const maxed = win.max && meta.maxable

  const startDrag = (e: RPE) => {
    if (e.button !== 0) return
    xp.focus(win.id)
    const t = e.target as HTMLElement
    if (xp.isMobile || maxed || t.closest('.win-btn')) return
    const el = ref.current
    if (!el) return
    const sx = e.clientX
    const sy = e.clientY
    const ox = win.x
    const oy = win.y
    const vw = window.innerWidth
    const vh = window.innerHeight - TASKBAR_H
    el.classList.add('dragging')
    let nx = ox
    let ny = oy
    const move = (ev: PointerEvent) => {
      nx = Math.max(-win.w + 140, Math.min(ox + ev.clientX - sx, vw - 70))
      ny = Math.max(0, Math.min(oy + ev.clientY - sy, vh - 26))
      el.style.left = `${nx}px`
      el.style.top = `${ny}px`
    }
    const up = () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
      window.removeEventListener('pointercancel', up)
      el.classList.remove('dragging')
      xp.setGeom(win.id, { x: nx, y: ny, w: win.w, h: win.h })
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
    window.addEventListener('pointercancel', up)
  }

  const startResize = (dir: Dir) => (e: RPE) => {
    if (e.button !== 0 || maxed) return
    e.stopPropagation()
    xp.focus(win.id)
    const el = ref.current
    if (!el) return
    const sx = e.clientX
    const sy = e.clientY
    const o = { x: win.x, y: win.y, w: win.w, h: win.h }
    let g = { ...o }
    el.classList.add('resizing')
    const move = (ev: PointerEvent) => {
      const dx = ev.clientX - sx
      const dy = ev.clientY - sy
      let { x, y, w, h } = o
      if (dir.includes('e')) w = Math.max(meta.minW, o.w + dx)
      if (dir.includes('s')) h = Math.max(meta.minH, o.h + dy)
      if (dir.includes('w')) {
        w = Math.max(meta.minW, o.w - dx)
        x = o.x + (o.w - w)
      }
      if (dir.includes('n')) {
        h = Math.max(meta.minH, o.h - dy)
        y = Math.max(0, o.y + (o.h - h))
        h = o.h + (o.y - y)
      }
      g = { x, y, w, h }
      el.style.left = `${x}px`
      el.style.top = `${y}px`
      el.style.width = `${w}px`
      el.style.height = `${h}px`
    }
    const up = () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
      el.classList.remove('resizing')
      xp.setGeom(win.id, g)
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
  }

  const sysMenu = (e: React.MouseEvent) => {
    e.preventDefault()
    xp.showCtx(e.clientX, e.clientY, [
      { label: 'Restore', disabled: !maxed, onClick: () => xp.toggleMax(win.id) },
      { label: 'Minimize', disabled: dialog, onClick: () => xp.minimize(win.id) },
      { label: 'Maximize', disabled: !meta.maxable || maxed, onClick: () => xp.toggleMax(win.id) },
      { sep: true },
      { label: 'Close', bold: true, onClick: () => xp.close(win.id) },
    ])
  }

  return (
    <div
      ref={ref}
      className={`win ${active ? 'active' : ''} ${win.min ? 'min' : ''} ${maxed ? 'max' : ''} ${dialog ? 'dialog' : ''} ${win.app === 'about' || win.app === 'resume' || win.app === 'viewer' ? '' : ''}`}
      style={{ left: win.x, top: win.y, width: win.w, height: win.h, zIndex: win.z }}
      onPointerDownCapture={() => !active && xp.focus(win.id)}
      data-win={win.id}
      data-app={win.app}
      role="dialog"
      aria-label={win.title}
    >
      <div
        className="win-title"
        onPointerDown={startDrag}
        onDoubleClick={(e) => {
          if (!(e.target as HTMLElement).closest('.win-btn') && meta.maxable) xp.toggleMax(win.id)
        }}
        onContextMenu={sysMenu}
      >
        <Icon name={win.icon} size={16} />
        <span className="win-title-text">{win.title}</span>
        <div className="win-btns">
          {!dialog && (
            <button type="button" className="win-btn" aria-label="Minimize" onClick={() => xp.minimize(win.id)}>
              <svg viewBox="0 0 11 11"><rect x="1.500" y="7.500" width="5" height="2.500" fill="#fff" /></svg>
            </button>
          )}
          {!dialog && (
            <button type="button" className="win-btn max" aria-label={maxed ? 'Restore' : 'Maximize'} disabled={!meta.maxable} onClick={() => xp.toggleMax(win.id)}>
              {maxed ? (
                <svg viewBox="0 0 11 11" fill="none" stroke="#fff"><rect x="3.500" y="1.500" width="6" height="5" strokeWidth="1" /><path d="M3.500 2.500h6" strokeWidth="2" /><rect x="1.500" y="4.500" width="6" height="5" fill="#2a63d0" strokeWidth="1" /><path d="M1.500 5.500h6" strokeWidth="2" /></svg>
              ) : (
                <svg viewBox="0 0 11 11" fill="none" stroke="#fff"><rect x="1.500" y="1.500" width="8" height="8" strokeWidth="1" /><path d="M1.500 2.500h8" strokeWidth="2" /></svg>
              )}
            </button>
          )}
          <button type="button" className="win-btn close" aria-label="Close" onClick={() => xp.close(win.id)}>
            <svg viewBox="0 0 11 11" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="square"><path d="M2 2l7 7M9 2L2 9" /></svg>
          </button>
        </div>
      </div>
      <div className="win-body">
        <Content win={win} />
      </div>
      {meta.resizable && DIRS.map((d) => <div key={d} className={`rz ${d}`} onPointerDown={startResize(d)} />)}
    </div>
  )
}

export const MemoWindow = memo(Window)
