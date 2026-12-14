import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { Icon } from './icons'
import { useXP, type MenuItem } from './store'

/* ---------------- menus ---------------- */

export function MenuList({ items, onDone, className = '' }: { items: MenuItem[]; onDone: () => void; className?: string }) {
  const [hl, setHl] = useState<number | null>(null)
  return (
    <div className={`menu ${className}`} role="menu" onPointerDown={(e) => e.stopPropagation()}>
      {items.map((it, i) =>
        it.sep ? (
          <div key={i} className="menu-sep" role="separator" />
        ) : (
          <div key={i} className="menu-wrap" onMouseEnter={() => setHl(i)}>
            <button
              type="button"
              role="menuitem"
              disabled={it.disabled}
              className={`menu-item ${it.bold ? 'bold' : ''} ${hl === i && it.sub ? 'hl' : ''}`}
              onClick={() => {
                if (it.sub) return
                onDone()
                it.onClick?.()
              }}
            >
              <span className="ck" style={it.icon ? { width: 16, display: 'inline-flex' } : undefined}>{it.icon ? <Icon name={it.icon} size={16} /> : it.checked ? '✓' : ''}</span>
              <span>{it.label}</span>
              {it.sub && <span className="arrow">▸</span>}
            </button>
            {it.sub && hl === i && <MenuList items={it.sub} onDone={onDone} className="menu-sub" />}
          </div>
        ),
      )}
    </div>
  )
}

export function MenuBar({ menus }: { menus: { label: string; items: MenuItem[] }[] }) {
  const [open, setOpen] = useState<number | null>(null)
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (open === null) return
    const away = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(null)
    }
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(null)
    document.addEventListener('pointerdown', away)
    document.addEventListener('keydown', esc)
    return () => {
      document.removeEventListener('pointerdown', away)
      document.removeEventListener('keydown', esc)
    }
  }, [open])
  return (
    <div className="menubar" ref={ref} role="menubar">
      {menus.map((m, i) => (
        <div key={m.label} className="menu-wrap">
          <button
            type="button"
            className={open === i ? 'open' : ''}
            onClick={() => setOpen(open === i ? null : i)}
            onMouseEnter={() => open !== null && setOpen(i)}
          >
            {m.label}
          </button>
          {open === i && <MenuList items={m.items} onDone={() => setOpen(null)} />}
        </div>
      ))}
    </div>
  )
}

/* ---------------- context menu host ---------------- */

export function ContextMenuHost() {
  const { state, hideCtx } = useXP()
  const ctx = state.ctx
  const ref = useRef<HTMLDivElement>(null)
  const [pos, setPos] = useState<{ left: number; top: number } | null>(null)

  useLayoutEffect(() => {
    if (!ctx || !ref.current) return setPos(null)
    const r = ref.current.getBoundingClientRect()
    const left = Math.max(0, Math.min(ctx.x, window.innerWidth - r.width - 2))
    const top = Math.max(0, Math.min(ctx.y, window.innerHeight - r.height - 34))
    setPos({ left, top })
  }, [ctx])

  useEffect(() => {
    if (!ctx) return
    const away = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) hideCtx()
    }
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && hideCtx()
    document.addEventListener('pointerdown', away, true)
    document.addEventListener('keydown', esc)
    window.addEventListener('blur', hideCtx)
    return () => {
      document.removeEventListener('pointerdown', away, true)
      document.removeEventListener('keydown', esc)
      window.removeEventListener('blur', hideCtx)
    }
  }, [ctx, hideCtx])

  if (!ctx) return null
  return (
    <div className="ctx" ref={ref} style={{ left: pos?.left ?? ctx.x, top: pos?.top ?? ctx.y, visibility: pos ? 'visible' : 'hidden' }} onContextMenu={(e) => e.preventDefault()}>
      <MenuList items={ctx.items} onDone={hideCtx} />
    </div>
  )
}

/* ---------------- tabs ---------------- */

export function Tabs({ tabs, initial = 0 }: { tabs: { label: string; content: ReactNode }[]; initial?: number }) {
  const [i, setI] = useState(initial)
  return (
    <div className="tabs">
      <div className="tab-strip" role="tablist">
        {tabs.map((t, n) => (
          <button key={t.label} role="tab" aria-selected={i === n} type="button" className={`tab ${i === n ? 'on' : ''}`} onClick={() => setI(n)}>
            {t.label}
          </button>
        ))}
      </div>
      <div className="tab-panel xp-scroll" role="tabpanel">
        {tabs[i].content}
      </div>
    </div>
  )
}

/* ---------------- tooltips (data-tip) ---------------- */

export function TooltipHost() {
  const [tip, setTip] = useState<{ x: number; y: number; text: string } | null>(null)
  const timer = useRef<number | undefined>(undefined)
  const cur = useRef<Element | null>(null)

  const hide = useCallback(() => {
    window.clearTimeout(timer.current)
    cur.current = null
    setTip(null)
  }, [])

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return
    const over = (e: PointerEvent) => {
      const el = (e.target as Element).closest?.('[data-tip]') ?? null
      if (el === cur.current) return
      hide()
      if (!el) return
      cur.current = el
      const text = el.getAttribute('data-tip') ?? ''
      if (!text) return
      const x = e.clientX
      const y = e.clientY
      timer.current = window.setTimeout(() => setTip({ x, y, text }), 550)
    }
    document.addEventListener('pointerover', over)
    document.addEventListener('pointerdown', hide, true)
    document.addEventListener('keydown', hide)
    return () => {
      document.removeEventListener('pointerover', over)
      document.removeEventListener('pointerdown', hide, true)
      document.removeEventListener('keydown', hide)
      window.clearTimeout(timer.current)
    }
  }, [hide])

  if (!tip) return null
  const left = Math.min(tip.x + 12, window.innerWidth - 290)
  const top = Math.min(tip.y + 18, window.innerHeight - 50)
  return (
    <div className="xp-tip" style={{ left: Math.max(2, left), top }} role="tooltip">
      {tip.text}
    </div>
  )
}

/* ---------------- small helpers ---------------- */

export function openLink(href: string, download?: boolean) {
  const a = document.createElement('a')
  a.href = href
  if (download) a.download = ''
  else {
    a.target = '_blank'
    a.rel = 'noreferrer'
  }
  document.body.appendChild(a)
  a.click()
  a.remove()
}

export function useNow(intervalMs = 1000) {
  const [now, setNow] = useState<Date | null>(null)
  useEffect(() => {
    setNow(new Date())
    const t = window.setInterval(() => setNow(new Date()), intervalMs)
    return () => window.clearInterval(t)
  }, [intervalMs])
  return now
}
