import { useEffect, useRef, useState } from 'react'
import { Pixel } from './pixel'
import type { PhotoItem } from './data'

/* ---------- Modal ---------- */
export function Modal({ label, onClose, children, kind = '' }: { label: string; onClose: () => void; children: React.ReactNode; kind?: string }) {
  const closeRef = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    document.documentElement.classList.add('lock')
    closeRef.current?.focus()
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', k)
    return () => {
      document.documentElement.classList.remove('lock')
      window.removeEventListener('keydown', k)
    }
  }, [onClose])
  return (
    <div className="modal-back" onMouseDown={(e) => e.target === e.currentTarget && onClose()} data-nosnap>
      <div className={`modal ${kind}`} role="dialog" aria-modal="true" aria-label={label}>
        <button ref={closeRef} type="button" className="modal-x" onClick={onClose} aria-label="Close">
          ✕
        </button>
        <div className="modal-scroll">{children}</div>
      </div>
    </div>
  )
}

/* ---------- Photo lightbox ---------- */
export function Lightbox({ items, index, onIndex, onClose }: { items: PhotoItem[]; index: number; onIndex: (i: number) => void; onClose: () => void }) {
  const p = items[index]
  const go = (d: number) => onIndex((index + d + items.length) % items.length)
  useEffect(() => {
    document.documentElement.classList.add('lock')
    const k = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', k)
    return () => {
      document.documentElement.classList.remove('lock')
      window.removeEventListener('keydown', k)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index])
  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={p.title} onMouseDown={(e) => e.target === e.currentTarget && onClose()} data-nosnap>
      <button type="button" className="modal-x" onClick={onClose} aria-label="Close">✕</button>
      <button type="button" className="lb-nav prev" onClick={() => go(-1)} aria-label="Previous photo">◀</button>
      <figure className="lb-fig">
        <img src={p.src} alt={p.alt} width={p.w} height={p.h} />
        <figcaption>
          <span className="hand">{p.title}</span>
          <span className="px">{index + 1} / {items.length}</span>
          {p.note && <small>{p.note}</small>}
          <a className="px lb-orig" href={p.src} download>save original</a>
        </figcaption>
      </figure>
      <button type="button" className="lb-nav next" onClick={() => go(1)} aria-label="Next photo">▶</button>
    </div>
  )
}

/* ---------- Camera HUD: viewfinder corners, frame counter ---------- */
export function Viewfinder({ frames, total }: { frames: number; total: number }) {
  return (
    <div className="vf" aria-hidden>
      <i className="c tl" />
      <i className="c tr" />
      <i className="c bl" />
      <i className="c br" />
      <div className="vf-rec"><b /> REC</div>
      <div className="vf-count">FRAME {String(frames).padStart(2, '0')}/{total}</div>
    </div>
  )
}

/* ---------- Reticle cursor ---------- */
export function Reticle() {
  const ref = useRef<HTMLDivElement>(null)
  const [on, setOn] = useState(false)
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    setOn(true)
    document.documentElement.classList.add('has-reticle')
    let raf = 0
    let x = 0
    let y = 0
    const move = (e: MouseEvent) => {
      x = e.clientX
      y = e.clientY
      if (!raf)
        raf = requestAnimationFrame(() => {
          raf = 0
          if (ref.current) ref.current.style.transform = `translate3d(${x}px, ${y}px, 0)`
          const t = e.target as HTMLElement | null
          ref.current?.classList.toggle('hot', !!t?.closest('a, button, [role=button], input, textarea, .tilt, .polaroid, .frame'))
        })
    }
    const down = () => ref.current?.classList.add('press')
    const up = () => ref.current?.classList.remove('press')
    window.addEventListener('mousemove', move)
    window.addEventListener('mousedown', down)
    window.addEventListener('mouseup', up)
    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mousedown', down)
      window.removeEventListener('mouseup', up)
      document.documentElement.classList.remove('has-reticle')
    }
  }, [])
  return on ? <div ref={ref} className="reticle" aria-hidden><i /><i /><i /><i /></div> : null
}

/* ---------- Pixel cat that walks along the bottom as you scroll ---------- */
const barks = ['wan!', 'bork.', '*tail wags*', 'carpe diem.', 'keep scrolling.', 'the moon is out.', 'any keys?', 'photo?']
export function Shiba({ onPet }: { onPet: () => void }) {
  const [line, setLine] = useState<string | null>(null)
  const [dir, setDir] = useState(1)
  const last = useRef(0)
  useEffect(() => {
    const f = () => {
      const y = window.scrollY
      if (Math.abs(y - last.current) > 4) setDir(y > last.current ? 1 : -1)
      last.current = y
    }
    window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  const pet = () => {
    setLine(barks[Math.floor(Math.random() * barks.length)])
    onPet()
    window.setTimeout(() => setLine(null), 1800)
  }
  return (
    <button type="button" className="shiba" onClick={pet} aria-label="Pet the pixel shiba inu">
      {line && <span className="shiba-say px">{line}</span>}
      <span className="shiba-body" style={{ transform: `scaleX(${dir})` }}>
        <Pixel name="dog" size={46} />
      </span>
    </button>
  )
}

/* ---------- Toasts ---------- */
export type ToastMsg = { id: number; text: string; sprite?: string }
export function Toasts({ items }: { items: ToastMsg[] }) {
  return (
    <div className="toasts" aria-live="polite" data-nosnap>
      {items.map((t) => (
        <div className="toast px" key={t.id}>
          {t.sprite && <Pixel name={t.sprite} size={24} />}
          <span>{t.text}</span>
        </div>
      ))}
    </div>
  )
}
