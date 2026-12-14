import { useCallback, useEffect, useRef, useState } from 'react'
import { useXP } from '../store'
import { MenuBar } from '../ui'
import { useWin } from '../Window'

type Tool = 'pencil' | 'brush' | 'eraser' | 'fill' | 'line' | 'rect' | 'ellipse' | 'picker' | 'spray'

const COLORS = [
  '#000000', '#808080', '#800000', '#808000', '#008000', '#008080', '#000080', '#800080', '#808040', '#004040', '#0080ff', '#004080', '#4000ff', '#804000',
  '#ffffff', '#c0c0c0', '#ff0000', '#ffff00', '#00ff00', '#00ffff', '#0000ff', '#ff00ff', '#ffff80', '#00ff80', '#80ffff', '#8080ff', '#ff0080', '#ff8040',
]

const TOOLS: { id: Tool; label: string }[] = [
  { id: 'pencil', label: 'Pencil' },
  { id: 'brush', label: 'Brush' },
  { id: 'eraser', label: 'Eraser' },
  { id: 'fill', label: 'Fill With Color' },
  { id: 'line', label: 'Line' },
  { id: 'rect', label: 'Rectangle' },
  { id: 'ellipse', label: 'Ellipse' },
  { id: 'picker', label: 'Pick Color' },
  { id: 'spray', label: 'Airbrush' },
]

function Glyph({ t }: { t: Tool }) {
  const p = { width: 16, height: 16, viewBox: '0 0 16 16', fill: 'none', stroke: '#000', strokeWidth: 1 } as const
  switch (t) {
    case 'pencil':
      return <svg {...p}><path d="M2 14l1-4 8-8 3 3-8 8z" fill="#f4d03f" /><path d="M2 14l1-4 3 3z" fill="#444" /></svg>
    case 'brush':
      return <svg {...p}><path d="M10 2l4 4-5 5-4-4z" fill="#c78d3b" /><path d="M5 7l4 4c-1 3-4 4-7 3 1-2 1-5 3-7z" fill="#2a6fd6" /></svg>
    case 'eraser':
      return <svg {...p}><path d="M2 10l6-7 6 5-5 6H5z" fill="#f4a6b8" /><path d="M5 14h8" /></svg>
    case 'fill':
      return <svg {...p}><path d="M3 8l5-5 5 5-5 5z" fill="#fff" /><path d="M12 10c1 2 2 3 2 4a2 2 0 01-4 0c0-1 1-2 2-4z" fill="#2a6fd6" stroke="#2a6fd6" /></svg>
    case 'line':
      return <svg {...p}><path d="M2 14L14 2" strokeWidth="1.5" /></svg>
    case 'rect':
      return <svg {...p}><rect x="2.500" y="3.500" width="11" height="9" /></svg>
    case 'ellipse':
      return <svg {...p}><ellipse cx="8" cy="8" rx="6" ry="4.500" /></svg>
    case 'picker':
      return <svg {...p}><path d="M13 3l-2 2 1 1-5 5-2 1 1 2 2-1 5-5 1 1 2-2z" fill="#9fb4d8" /></svg>
    case 'spray':
      return <svg {...p} fill="#000"><circle cx="4" cy="4" r=".8" /><circle cx="8" cy="3" r=".8" /><circle cx="11" cy="6" r=".8" /><circle cx="6" cy="8" r=".8" /><circle cx="10" cy="11" r=".8" /><circle cx="4" cy="12" r=".8" /><circle cx="13" cy="12" r=".8" /><circle cx="8" cy="13" r=".8" /></svg>
  }
}

const W = 640
const H = 400

function hexToRgba(hex: string): [number, number, number, number] {
  const n = parseInt(hex.slice(1), 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255, 255]
}

export function PaintApp() {
  const win = useWin()
  const xp = useXP()
  const cvs = useRef<HTMLCanvasElement>(null)
  const [tool, setTool] = useState<Tool>('pencil')
  const [fg, setFg] = useState('#000000')
  const [bg, setBg] = useState('#ffffff')
  const [size, setSize] = useState(2)
  const [pos, setPos] = useState('')
  const undo = useRef<ImageData[]>([])
  const [canUndo, setCanUndo] = useState(false)
  const drawing = useRef<{
    last: { x: number; y: number }
    start: { x: number; y: number }
    snap?: ImageData
    color: string
    timer?: number
  } | null>(null)

  const ctx = () => cvs.current!.getContext('2d', { willReadFrequently: true })!

  useEffect(() => {
    const c = ctx()
    c.fillStyle = '#fff'
    c.fillRect(0, 0, W, H)
    xp.setMeta(win.id, { title: 'untitled - Paint', icon: 'paint' })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const push = () => {
    const c = ctx()
    undo.current.push(c.getImageData(0, 0, W, H))
    if (undo.current.length > 25) undo.current.shift()
    setCanUndo(true)
  }
  const doUndo = useCallback(() => {
    const s = undo.current.pop()
    if (s) ctx().putImageData(s, 0, 0)
    setCanUndo(undo.current.length > 0)
  }, [])

  const point = (e: React.PointerEvent) => {
    const r = cvs.current!.getBoundingClientRect()
    return { x: Math.round(((e.clientX - r.left) * W) / r.width), y: Math.round(((e.clientY - r.top) * H) / r.height) }
  }

  const fill = (sx: number, sy: number, color: string) => {
    const c = ctx()
    const img = c.getImageData(0, 0, W, H)
    const px = new Uint32Array(img.data.buffer)
    const [r, g, b, a] = hexToRgba(color)
    const target = (a << 24) | (b << 16) | (g << 8) | r
    const from = px[sy * W + sx]
    if (from === target) return
    const stack = [sx, sy]
    while (stack.length) {
      const y = stack.pop()!
      const x = stack.pop()!
      let xl = x
      while (xl >= 0 && px[y * W + xl] === from) xl--
      xl++
      let up = false
      let dn = false
      for (let xx = xl; xx < W && px[y * W + xx] === from; xx++) {
        px[y * W + xx] = target
        if (y > 0) {
          const u = px[(y - 1) * W + xx] === from
          if (u && !up) stack.push(xx, y - 1)
          up = u
        }
        if (y < H - 1) {
          const d = px[(y + 1) * W + xx] === from
          if (d && !dn) stack.push(xx, y + 1)
          dn = d
        }
      }
    }
    c.putImageData(img, 0, 0)
  }

  const stroke = (a: { x: number; y: number }, b: { x: number; y: number }, color: string) => {
    const c = ctx()
    c.strokeStyle = color
    c.lineJoin = 'round'
    if (tool === 'pencil') {
      c.lineWidth = 1
      c.lineCap = 'square'
    } else if (tool === 'brush') {
      c.lineWidth = size * 2
      c.lineCap = 'round'
    } else {
      c.lineWidth = size * 4
      c.lineCap = 'square'
    }
    c.beginPath()
    c.moveTo(a.x + 0.5, a.y + 0.5)
    c.lineTo(b.x + 0.5, b.y + 0.5)
    c.stroke()
  }

  const spray = (p: { x: number; y: number }, color: string) => {
    const c = ctx()
    c.fillStyle = color
    const rad = size * 5
    for (let i = 0; i < 14; i++) {
      const a = Math.random() * Math.PI * 2
      const r = Math.random() * rad
      c.fillRect(Math.round(p.x + Math.cos(a) * r), Math.round(p.y + Math.sin(a) * r), 1, 1)
    }
  }

  const shape = (a: { x: number; y: number }, b: { x: number; y: number }, color: string) => {
    const c = ctx()
    c.strokeStyle = color
    c.lineWidth = size
    c.lineCap = 'round'
    c.beginPath()
    if (tool === 'line') {
      c.moveTo(a.x, a.y)
      c.lineTo(b.x, b.y)
    } else if (tool === 'rect') {
      c.rect(a.x + 0.5, a.y + 0.5, b.x - a.x, b.y - a.y)
    } else {
      c.ellipse((a.x + b.x) / 2, (a.y + b.y) / 2, Math.abs(b.x - a.x) / 2, Math.abs(b.y - a.y) / 2, 0, 0, Math.PI * 2)
    }
    c.stroke()
  }

  const down = (e: React.PointerEvent) => {
    if (e.button !== 0 && e.button !== 2) return
    e.preventDefault()
    ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
    const p = point(e)
    const color = e.button === 2 ? bg : fg
    if (tool === 'picker') {
      const d = ctx().getImageData(p.x, p.y, 1, 1).data
      const hex = '#' + [d[0], d[1], d[2]].map((n) => n.toString(16).padStart(2, '0')).join('')
      if (e.button === 2) setBg(hex)
      else setFg(hex)
      return
    }
    push()
    if (tool === 'fill') {
      fill(p.x, p.y, color)
      return
    }
    drawing.current = { last: p, start: p, color }
    if (tool === 'line' || tool === 'rect' || tool === 'ellipse') {
      drawing.current.snap = ctx().getImageData(0, 0, W, H)
    } else if (tool === 'spray') {
      spray(p, color)
      drawing.current.timer = window.setInterval(() => drawing.current && spray(drawing.current.last, color), 30)
    } else {
      stroke(p, p, tool === 'eraser' ? '#ffffff' : color)
    }
  }

  const move = (e: React.PointerEvent) => {
    const p = point(e)
    setPos(`${p.x}, ${p.y}`)
    const d = drawing.current
    if (!d) return
    if (d.snap) {
      ctx().putImageData(d.snap, 0, 0)
      shape(d.start, p, d.color)
    } else if (tool !== 'spray') {
      stroke(d.last, p, tool === 'eraser' ? '#ffffff' : d.color)
    }
    d.last = p
  }

  const up = () => {
    if (drawing.current?.timer) window.clearInterval(drawing.current.timer)
    drawing.current = null
  }

  const save = () => {
    cvs.current?.toBlob((b) => {
      if (!b) return
      const a = document.createElement('a')
      a.href = URL.createObjectURL(b)
      a.download = 'untitled.png'
      document.body.appendChild(a)
      a.click()
      a.remove()
      setTimeout(() => URL.revokeObjectURL(a.href), 2000)
    })
  }

  const clear = () => {
    push()
    const c = ctx()
    c.fillStyle = '#fff'
    c.fillRect(0, 0, W, H)
  }

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z' && xp.state.active === win.id) {
        e.preventDefault()
        doUndo()
      }
    }
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [doUndo, win.id, xp.state.active])

  return (
    <>
      <MenuBar
        menus={[
          {
            label: 'File',
            items: [
              { label: 'New', onClick: clear },
              { label: 'Save As (PNG)...', onClick: save },
              { sep: true },
              { label: 'Exit', onClick: () => xp.close(win.id) },
            ],
          },
          { label: 'Edit', items: [{ label: 'Undo', disabled: !canUndo, onClick: doUndo }, { label: 'Clear Image', onClick: clear }] },
          {
            label: 'Help',
            items: [{ label: 'About Paint', onClick: () => xp.msgBox({ title: 'About Paint', icon: 'info', text: 'Paint, SOHAM-PC edition.\n\nLeft-click draws with the foreground color, right-click with the background color. File > Save As downloads a PNG.' }) }],
          },
        ]}
      />
      <div className="pt">
        <div className="pt-tools">
          <div className="pt-grid">
            {TOOLS.map((t) => (
              <button key={t.id} type="button" className={tool === t.id ? 'on' : ''} onClick={() => setTool(t.id)} data-tip={t.label} aria-label={t.label} aria-pressed={tool === t.id}>
                <Glyph t={t.id} />
              </button>
            ))}
          </div>
          <div className="pt-opt" aria-label="Line width">
            {[1, 2, 3, 4].map((s) => (
              <button key={s} type="button" className={size === s ? 'on' : ''} onClick={() => setSize(s)} aria-label={`Width ${s}`}>
                <i style={{ height: s }} />
              </button>
            ))}
          </div>
        </div>
        <div className="pt-canvas-wrap xp-scroll">
          <canvas
            ref={cvs}
            className="pt-canvas"
            width={W}
            height={H}
            style={{ width: '100%', maxWidth: W }}
            onPointerDown={down}
            onPointerMove={move}
            onPointerUp={up}
            onPointerCancel={up}
            onContextMenu={(e) => e.preventDefault()}
          />
        </div>
      </div>
      <div className="pt-bottom">
        <div className="pt-cur" aria-label="Current colors">
          <div className="bg" style={{ background: bg }} />
          <div className="fg" style={{ background: fg }} />
        </div>
        <div className="pt-pal" role="listbox" aria-label="Colors">
          {COLORS.map((c) => (
            <button
              key={c}
              type="button"
              className={c === fg ? 'on' : ''}
              style={{ background: c }}
              aria-label={c}
              onClick={() => setFg(c)}
              onContextMenu={(e) => {
                e.preventDefault()
                setBg(c)
              }}
            />
          ))}
        </div>
      </div>
      <div className="statusbar">
        <div>{TOOLS.find((t) => t.id === tool)?.label}. Left-click: foreground, right-click: background.</div>
        <div>{pos}</div>
      </div>
    </>
  )
}
