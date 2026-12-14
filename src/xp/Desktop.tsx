import { useEffect, useRef, useState } from 'react'
import type { PointerEvent as RPE } from 'react'
import { Icon, type IconName } from './icons'
import { byId, type Launchable } from './launch'
import { useXP } from './store'
import { Wallpaper } from './wallpapers'
import { MemoWindow } from './Window'

const CELL_W = 86
const CELL_H = 90
const PAD = 8

const ORDER = ['computer', 'about', 'projects', 'cases', 'resume', 'fun', 'contact', 'readme']

export function Desktop() {
  const xp = useXP()
  const { state, isMobile } = xp
  const ref = useRef<HTMLDivElement>(null)
  const [size, setSize] = useState({ w: 1200, h: 700 })
  const [sel, setSel] = useState<string[]>([])
  const [rubber, setRubber] = useState<{ x: number; y: number; w: number; h: number } | null>(null)
  const touchRef = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(() => setSize({ w: el.clientWidth, h: el.clientHeight }))
    ro.observe(el)
    setSize({ w: el.clientWidth, h: el.clientHeight })
    return () => ro.disconnect()
  }, [])

  const rows = Math.max(1, Math.floor((size.h - PAD) / CELL_H))
  const defPos = (id: string): { x: number; y: number } => {
    if (id === 'bin') return { x: size.w - CELL_W - 4, y: size.h - CELL_H - 6 }
    const i = ORDER.indexOf(id)
    return { x: PAD + Math.floor(i / rows) * CELL_W, y: PAD + (i % rows) * CELL_H }
  }
  const posOf = (id: string) => state.iconPos[id] ?? defPos(id)

  const items: (Launchable & { icon: IconName })[] = [...ORDER, 'bin'].map((id) => {
    const l = byId(id)!
    return id === 'bin' ? { ...l, icon: state.binEmpty ? 'recycle' : 'recycle-full' } : l
  })

  const openIcon = (l: Launchable) => {
    setSel([l.id])
    l.open(xp)
  }

  const iconMenu = (e: React.MouseEvent, l: Launchable) => {
    e.preventDefault()
    e.stopPropagation()
    setSel([l.id])
    xp.showCtx(e.clientX, e.clientY, [
      { label: 'Open', bold: true, onClick: () => l.open(xp) },
      ...(l.id === 'bin'
        ? [
            {
              label: 'Empty Recycle Bin',
              disabled: state.binEmpty,
              onClick: () =>
                xp.msgBox({
                  title: 'Confirm Multiple File Delete',
                  icon: 'question',
                  text: 'Are you sure you want to delete these 4 items?',
                  buttons: [{ label: 'Yes', primary: true, run: () => xp.emptyBin() }, { label: 'No' }],
                }),
            },
          ]
        : []),
      { sep: true },
      {
        label: 'Properties',
        onClick: () =>
          xp.openApp('props', { name: l.label, type: l.id === 'readme' ? 'Text Document' : l.id === 'resume' ? 'Adobe Acrobat Document' : 'Shortcut', desc: l.tip, location: 'Desktop', icon: l.icon }, { key: `props:${l.id}`, title: `${l.label} Properties` }),
      },
    ])
  }

  const startIconDrag = (e: RPE, l: Launchable) => {
    touchRef.current = e.pointerType === 'touch'
    if (e.button !== 0) return
    e.stopPropagation()
    if (!sel.includes(l.id)) setSel([l.id])
    if (isMobile) return
    const el = e.currentTarget as HTMLElement
    const start = posOf(l.id)
    const sx = e.clientX
    const sy = e.clientY
    let moved = false
    let nx = start.x
    let ny = start.y
    const move = (ev: PointerEvent) => {
      if (!moved && Math.hypot(ev.clientX - sx, ev.clientY - sy) < 5) return
      moved = true
      el.classList.add('dragging')
      nx = Math.max(0, Math.min(start.x + ev.clientX - sx, size.w - 78))
      ny = Math.max(0, Math.min(start.y + ev.clientY - sy, size.h - 70))
      el.style.left = `${nx}px`
      el.style.top = `${ny}px`
    }
    const up = () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
      el.classList.remove('dragging')
      if (moved) {
        const gx = PAD + Math.round((nx - PAD) / CELL_W) * CELL_W
        const gy = PAD + Math.round((ny - PAD) / CELL_H) * CELL_H
        xp.setIconPos(l.id, Math.max(0, gx), Math.max(0, gy))
        el.style.left = ''
        el.style.top = ''
      }
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
  }

  const startRubber = (e: RPE) => {
    if (e.button !== 0 || e.target !== e.currentTarget) return
    xp.hideCtx()
    setSel([])
    if (isMobile) return
    const host = e.currentTarget.getBoundingClientRect()
    const sx = e.clientX - host.left
    const sy = e.clientY - host.top
    const move = (ev: PointerEvent) => {
      const cx = ev.clientX - host.left
      const cy = ev.clientY - host.top
      const r = { x: Math.min(sx, cx), y: Math.min(sy, cy), w: Math.abs(cx - sx), h: Math.abs(cy - sy) }
      setRubber(r)
      const hit = items
        .filter((l) => {
          const p = posOf(l.id)
          return p.x < r.x + r.w && p.x + 78 > r.x && p.y < r.y + r.h && p.y + 70 > r.y
        })
        .map((l) => l.id)
      setSel(hit)
    }
    const up = () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
      setRubber(null)
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
  }

  const deskMenu = (e: React.MouseEvent) => {
    e.preventDefault()
    if (e.target !== e.currentTarget) return
    xp.showCtx(e.clientX, e.clientY, [
      { label: 'Arrange Icons By', sub: [{ label: 'Name', onClick: () => xp.resetIcons() }, { label: 'Default positions', onClick: () => xp.resetIcons() }] },
      { label: 'Refresh', onClick: () => xp.resetIcons() },
      { sep: true },
      { label: 'Command Prompt', icon: 'cmd', onClick: () => xp.openApp('cmd', {}, { key: 'cmd' }) },
      { label: 'Search...', onClick: () => xp.openApp('search', {}, { key: 'search' }) },
      { sep: true },
      { label: 'Properties', onClick: () => xp.openApp('display', {}, { key: 'display' }) },
    ])
  }

  return (
    <div className="desktop" ref={ref} onPointerDown={startRubber} onContextMenu={deskMenu}>
      <Wallpaper id={state.wallpaper} />
      <div className="desk-icons" key={state.iconsNonce} style={{ pointerEvents: 'none' }}>
        {items.map((l, idx) => {
          const p = posOf(l.id)
          const selected = sel.includes(l.id)
          const mobilePos = isMobile ? { position: 'relative' as const, left: 'auto' as const, top: 'auto' as const } : { left: p.x, top: p.y }
          return (
            <button
              key={l.id}
              type="button"
              className={`d-icon ${selected ? 'sel' : ''}`}
              style={{ ...mobilePos, pointerEvents: 'auto', ...(isMobile ? {} : {}) }}
              data-tip={l.tip}
              data-idx={idx}
              onPointerDown={(e) => startIconDrag(e, l)}
              onClick={() => {
                if (touchRef.current || isMobile) openIcon(l)
              }}
              onDoubleClick={() => openIcon(l)}
              onKeyDown={(e) => e.key === 'Enter' && openIcon(l)}
              onContextMenu={(e) => iconMenu(e, l)}
              aria-label={l.label}
            >
              <Icon name={l.icon} size={isMobile ? 40 : 36} src={l.id === 'about' ? '/img/about/soham.jpg' : undefined} shortcut={['projects', 'cases', 'contact', 'fun'].includes(l.id) && false} />
              <span className="lbl">{l.label}</span>
            </button>
          )
        })}
      </div>
      {rubber && <div className="rubber" style={{ left: rubber.x, top: rubber.y, width: rubber.w, height: rubber.h }} />}
      {state.wins.map((w) => (
        <MemoWindow key={w.id} win={w} active={state.active === w.id} />
      ))}
    </div>
  )
}
