import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { caseStudies, cdn, slideSrc } from '@/lib/content'
import { allPictures } from '../photos'
import { Icon } from '../icons'
import { useXP } from '../store'
import { openLink } from '../ui'
import { useWin } from '../Window'

interface Item {
  src: string
  thumb: string
  title: string
  caption?: string
  file: string
}

export function PhotosApp() {
  const win = useWin()
  const xp = useXP()
  const p = win.props as { set: 'pictures' | 'slides'; slug?: string; index?: number; autoplay?: boolean }

  const items = useMemo<Item[]>(() => {
    if (p.set === 'slides') {
      const c = caseStudies.find((x) => x.slug === p.slug)
      if (!c) return []
      return Array.from({ length: c.slideCount }, (_, i) => ({
        src: slideSrc(c.slides, i),
        thumb: cdn(slideSrc(c.slides, i), 200),
        title: `${c.title.split(':')[0]} - slide ${i + 1} of ${c.slideCount}`,
        caption: `${i + 1}. ${c.slideCaptions[i] ?? ''}`,
        file: `${c.slug}-${String(i + 1).padStart(2, '0')}.png`,
      }))
    }
    return allPictures.map((x) => ({ src: x.src, thumb: cdn(x.src, 200), title: x.name, caption: x.caption, file: x.name }))
  }, [p.set, p.slug])

  const [i, setI] = useState(Math.min(p.index ?? 0, Math.max(0, items.length - 1)))
  const [mode, setMode] = useState<'fit' | number>('fit')
  const [rot, setRot] = useState(0)
  const [playing, setPlaying] = useState(!!p.autoplay)
  const [nat, setNat] = useState({ w: 0, h: 0 })
  const [stage, setStage] = useState({ w: 600, h: 400 })
  const stageRef = useRef<HTMLDivElement>(null)
  const cur = items[i]

  const go = useCallback((d: number) => {
    setI((x) => (x + d + items.length) % items.length)
    setRot(0)
    setMode('fit')
  }, [items.length])

  useEffect(() => {
    if (cur) xp.setMeta(win.id, { title: `${cur.title} - Windows Picture and Fax Viewer`, icon: 'photo-viewer' })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i, items.length])

  useEffect(() => {
    if (!playing || items.length < 2) return
    const t = window.setInterval(() => go(1), 3200)
    return () => window.clearInterval(t)
  }, [playing, go, items.length])

  useEffect(() => {
    const el = stageRef.current
    if (!el) return
    const ro = new ResizeObserver(() => setStage({ w: el.clientWidth, h: el.clientHeight }))
    ro.observe(el)
    setStage({ w: el.clientWidth, h: el.clientHeight })
    return () => ro.disconnect()
  }, [])

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight' || e.key === 'PageDown') go(1)
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp') go(-1)
    else if (e.key === '+' || e.key === '=') zoomBy(1.25)
    else if (e.key === '-') zoomBy(0.8)
    else if (e.key === 'Escape') xp.close(win.id)
  }

  const rotated = rot % 180 !== 0
  const rw = rotated ? nat.h : nat.w
  const rh = rotated ? nat.w : nat.h
  const fitScale = rw && rh ? Math.min(1, (stage.w - 8) / rw, (stage.h - 8) / rh) : 1
  const scale = mode === 'fit' ? fitScale : mode
  const zoomBy = (f: number) => setMode((m) => Math.max(0.05, Math.min(8, (m === 'fit' ? fitScale : m) * f)))

  if (!cur) return <div className="empty">There are no pictures to show.</div>

  return (
    <div className="pv" tabIndex={0} onKeyDown={onKey}>
      <div className="pv-stage xp-scroll" ref={stageRef}>
        <div style={{ width: Math.max(1, rw * scale), height: Math.max(1, rh * scale), position: 'relative', margin: 'auto', flex: 'none' }}>
          <img
            src={cur.src}
            alt={cur.caption ?? cur.title}
            draggable={false}
            onLoad={(e) => setNat({ w: e.currentTarget.naturalWidth, h: e.currentTarget.naturalHeight })}
            style={{
              position: 'absolute',
              left: '50%',
              top: '50%',
              width: nat.w * scale || undefined,
              height: nat.h * scale || undefined,
              maxWidth: 'none',
              transform: `translate(-50%, -50%) rotate(${rot}deg)`,
              boxShadow: '0 2px 14px rgba(0,0,0,.55)',
            }}
          />
        </div>
        {cur.caption && <div className="pv-cap">{cur.caption}</div>}
      </div>
      {items.length > 1 && (
        <div className="pv-strip xp-scroll" aria-label="Pictures">
          {items.map((it, n) => (
            <button
              key={it.file}
              type="button"
              className={n === i ? 'on' : ''}
              onClick={() => {
                setI(n)
                setRot(0)
                setMode('fit')
              }}
              aria-label={it.title}
              aria-current={n === i}
            >
              <img src={it.thumb} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      )}
      <div className="pv-bar">
        <button type="button" className="tbtn" onClick={() => go(-1)} disabled={items.length < 2} data-tip="Previous Image (Left Arrow)">◀ Previous</button>
        <button type="button" className="tbtn" onClick={() => go(1)} disabled={items.length < 2} data-tip="Next Image (Right Arrow)">Next ▶</button>
        <span className="tsep" />
        <button type="button" className={`tbtn ${mode === 'fit' ? 'on' : ''}`} onClick={() => setMode('fit')} data-tip="Best fit">Best fit</button>
        <button type="button" className={`tbtn ${mode === 1 ? 'on' : ''}`} onClick={() => setMode(1)} data-tip="Actual size">Actual size</button>
        <span className="tsep" />
        <button type="button" className={`tbtn ${playing ? 'on' : ''}`} onClick={() => setPlaying((v) => !v)} disabled={items.length < 2} data-tip="Start slide show">
          {playing ? '❚❚ Stop' : '▶ Slide show'}
        </button>
        <span className="tsep" />
        <button type="button" className="tbtn" onClick={() => zoomBy(1.25)} data-tip="Zoom in (+)" aria-label="Zoom in">
          <Icon name="search" size={20} /> +
        </button>
        <button type="button" className="tbtn" onClick={() => zoomBy(0.8)} data-tip="Zoom out (-)" aria-label="Zoom out">
          <Icon name="search" size={20} /> −
        </button>
        <span className="tsep" />
        <button type="button" className="tbtn" onClick={() => setRot((r) => (r + 270) % 360)} data-tip="Rotate counterclockwise" aria-label="Rotate counterclockwise">⟲</button>
        <button type="button" className="tbtn" onClick={() => setRot((r) => (r + 90) % 360)} data-tip="Rotate clockwise" aria-label="Rotate clockwise">⟳</button>
        <span className="tsep" />
        <button type="button" className="tbtn" onClick={() => openLink(cur.src, true)} data-tip="Save a copy of the original file">
          <Icon name="floppy" size={20} /> Save
        </button>
      </div>
      <div className="statusbar">
        <div>
          {i + 1} of {items.length}
        </div>
        <div>{nat.w ? `${nat.w} × ${nat.h} · ${Math.round(scale * 100)}%` : 'Loading…'}</div>
      </div>
    </div>
  )
}
