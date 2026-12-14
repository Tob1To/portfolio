import { useCallback, useEffect, useRef, useState } from 'react'
import { useXP } from '../store'
import { MenuBar } from '../ui'
import { useWin } from '../Window'

const LEVELS = {
  beginner: { cols: 9, rows: 9, mines: 10, label: 'Beginner' },
  intermediate: { cols: 16, rows: 16, mines: 40, label: 'Intermediate' },
  expert: { cols: 30, rows: 16, mines: 99, label: 'Expert' },
} as const
type Level = keyof typeof LEVELS

interface Cell {
  mine: boolean
  open: boolean
  flag: boolean
  adj: number
  boom?: boolean
}

const NUM_COLORS = ['', '#0000ff', '#008000', '#ff0000', '#000080', '#800000', '#008080', '#000000', '#808080']

function makeBoard(cols: number, rows: number): Cell[] {
  return Array.from({ length: cols * rows }, () => ({ mine: false, open: false, flag: false, adj: 0 }))
}

function neighbors(i: number, cols: number, rows: number) {
  const x = i % cols
  const y = Math.floor(i / cols)
  const out: number[] = []
  for (let dy = -1; dy <= 1; dy++)
    for (let dx = -1; dx <= 1; dx++) {
      if (!dx && !dy) continue
      const nx = x + dx
      const ny = y + dy
      if (nx >= 0 && ny >= 0 && nx < cols && ny < rows) out.push(ny * cols + nx)
    }
  return out
}

const SEG: Record<string, string> = { '0': 'abcdef', '1': 'bc', '2': 'abdeg', '3': 'abcdg', '4': 'bcfg', '5': 'acdfg', '6': 'acdefg', '7': 'abc', '8': 'abcdefg', '9': 'abcdfg', '-': 'g' }
function Digit({ ch }: { ch: string }) {
  const on = SEG[ch] ?? ''
  const c = (k: string) => (on.includes(k) ? '#ff0000' : '#3a0000')
  return (
    <svg width="13" height="23" viewBox="0 0 13 23" aria-hidden>
      <polygon points="2,1 11,1 10,3 3,3" fill={c('a')} />
      <polygon points="12,2 12,10 10,9 10,4" fill={c('b')} />
      <polygon points="12,13 12,21 10,19 10,14" fill={c('c')} />
      <polygon points="2,22 11,22 10,20 3,20" fill={c('d')} />
      <polygon points="1,13 1,21 3,19 3,14" fill={c('e')} />
      <polygon points="1,2 1,10 3,9 3,4" fill={c('f')} />
      <polygon points="2,11.500 3.500,10.200 9.500,10.200 11,11.500 9.500,12.800 3.500,12.800" fill={c('g')} />
    </svg>
  )
}
function Lcd({ n }: { n: number }) {
  const v = Math.max(-99, Math.min(999, n))
  const s = (v < 0 ? '-' + String(Math.abs(v)).padStart(2, '0') : String(v).padStart(3, '0')).slice(-3)
  return (
    <div className="ms-lcd" aria-label={String(n)}>
      {s.split('').map((ch, i) => (
        <Digit key={i} ch={ch} />
      ))}
    </div>
  )
}

function Face({ state }: { state: 'smile' | 'ooh' | 'dead' | 'cool' }) {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden>
      <circle cx="11" cy="11" r="9.500" fill="#ffff00" stroke="#000" />
      {state === 'cool' ? (
        <>
          <rect x="4.500" y="7.500" width="13" height="3.500" fill="#000" />
          <path d="M6.500 14.500q4.500 3.500 9 0" stroke="#000" fill="none" strokeWidth="1.200" />
        </>
      ) : state === 'dead' ? (
        <>
          <path d="M6 7l3 3M9 7l-3 3M13 7l3 3M16 7l-3 3" stroke="#000" strokeWidth="1.200" />
          <path d="M7 16q4-4 8 0" stroke="#000" fill="none" strokeWidth="1.200" />
        </>
      ) : (
        <>
          <circle cx="7.500" cy="8.500" r="1.400" fill="#000" />
          <circle cx="14.500" cy="8.500" r="1.400" fill="#000" />
          {state === 'ooh' ? <ellipse cx="11" cy="15.500" rx="2.200" ry="2.600" fill="#000" /> : <path d="M6.500 13.500q4.500 4.500 9 0" stroke="#000" fill="none" strokeWidth="1.200" />}
        </>
      )}
    </svg>
  )
}

function Flag() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-label="flag">
      <path d="M7 1l-5 3 5 3z" fill="#f00" />
      <path d="M7 1v9M3 12h8M5 10h4v2H5z" stroke="#000" strokeWidth="1.400" fill="#000" />
    </svg>
  )
}
function Mine({ wrong }: { wrong?: boolean }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-label="mine">
      <circle cx="8" cy="8" r="4.200" fill="#000" />
      <path d="M8 1.500v13M1.500 8h13M3.400 3.400l9.200 9.200M12.600 3.400l-9.200 9.200" stroke="#000" strokeWidth="1.300" />
      <circle cx="6.800" cy="6.800" r="1.100" fill="#fff" />
      {wrong && <path d="M2 2l12 12M14 2L2 14" stroke="#f00" strokeWidth="1.800" />}
    </svg>
  )
}

export function MinesApp() {
  const win = useWin()
  const xp = useXP()
  const [level, setLevel] = useState<Level>('beginner')
  const L = LEVELS[level]
  const [board, setBoard] = useState<Cell[]>(() => makeBoard(L.cols, L.rows))
  const [status, setStatus] = useState<'ready' | 'play' | 'won' | 'lost'>('ready')
  const [time, setTime] = useState(0)
  const [pressing, setPressing] = useState(false)
  const [flagMode, setFlagMode] = useState(false)
  const timer = useRef<number | undefined>(undefined)

  const reset = useCallback(
    (lv: Level = level) => {
      window.clearInterval(timer.current)
      const l = LEVELS[lv]
      setBoard(makeBoard(l.cols, l.rows))
      setStatus('ready')
      setTime(0)
    },
    [level],
  )

  const resize = useCallback(
    (lv: Level) => {
      const l = LEVELS[lv]
      xp.setGeom(win.id, { x: win.x, y: win.y, w: l.cols * 20 + 52, h: l.rows * 20 + 178 })
    },
    [xp, win.id, win.x, win.y],
  )

  useEffect(() => {
    resize('beginner')
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (status === 'play') timer.current = window.setInterval(() => setTime((t) => Math.min(999, t + 1)), 1000)
    return () => window.clearInterval(timer.current)
  }, [status])

  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === 'F2' && xp.state.active === win.id && reset()
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [reset, win.id, xp.state.active])

  const pick = (lv: Level) => {
    setLevel(lv)
    reset(lv)
    resize(lv)
  }

  const reveal = (b: Cell[], start: number) => {
    const stack = [start]
    while (stack.length) {
      const i = stack.pop()!
      const c = b[i]
      if (c.open || c.flag) continue
      c.open = true
      if (c.adj === 0 && !c.mine) stack.push(...neighbors(i, L.cols, L.rows))
    }
  }

  const finishCheck = (b: Cell[]) => {
    if (b.every((c) => c.mine || c.open)) {
      b.forEach((c) => c.mine && (c.flag = true))
      setStatus('won')
      const best = JSON.parse(localStorage.getItem('xp-ms-best') ?? '{}') as Record<string, number>
      const t = Math.max(1, time)
      if (!best[level] || t < best[level]) {
        best[level] = t
        try {
          localStorage.setItem('xp-ms-best', JSON.stringify(best))
        } catch {
          /* ignore */
        }
      }
    }
  }

  const click = (i: number) => {
    if (status === 'won' || status === 'lost') return
    if (flagMode) return toggleFlag(i)
    const b = board.map((c) => ({ ...c }))
    const cell = b[i]
    if (cell.flag) return
    if (status === 'ready') {
      // Mines are laid after the first click so it is always safe.
      const safe = new Set([i])
      let placed = 0
      while (placed < L.mines) {
        const r = Math.floor(Math.random() * b.length)
        if (b[r].mine || safe.has(r)) continue
        b[r].mine = true
        placed++
      }
      b.forEach((c, n) => (c.adj = neighbors(n, L.cols, L.rows).filter((m) => b[m].mine).length))
      setStatus('play')
    }
    if (cell.open) {
      // chord: open the neighbours when the right number of flags is around
      const nb = neighbors(i, L.cols, L.rows)
      if (cell.adj > 0 && nb.filter((n) => b[n].flag).length === cell.adj) {
        for (const n of nb) {
          if (b[n].flag || b[n].open) continue
          if (b[n].mine) {
            b[n].boom = true
            return lose(b)
          }
          reveal(b, n)
        }
      }
    } else if (cell.mine) {
      cell.boom = true
      return lose(b)
    } else reveal(b, i)
    setBoard(b)
    finishCheck(b)
  }

  const lose = (b: Cell[]) => {
    b.forEach((c) => c.mine && !c.flag && (c.open = true))
    setBoard(b)
    setStatus('lost')
  }

  const toggleFlag = (i: number) => {
    if (status === 'won' || status === 'lost' || status === 'ready') return
    const b = board.map((c) => ({ ...c }))
    if (b[i].open) return
    b[i].flag = !b[i].flag
    setBoard(b)
  }

  const flags = board.filter((c) => c.flag).length
  const face = status === 'won' ? 'cool' : status === 'lost' ? 'dead' : pressing ? 'ooh' : 'smile'

  const best = () => {
    let b: Record<string, number> = {}
    try {
      b = JSON.parse(localStorage.getItem('xp-ms-best') ?? '{}')
    } catch {
      /* ignore */
    }
    xp.msgBox({
      title: 'Fastest Mine Sweepers',
      icon: 'info',
      text: (Object.keys(LEVELS) as Level[]).map((k) => `${LEVELS[k].label}:  ${b[k] ? `${b[k]} seconds` : '999 seconds (nobody yet)'}`).join('\n'),
    })
  }

  return (
    <>
      <MenuBar
        menus={[
          {
            label: 'Game',
            items: [
              { label: 'New    F2', onClick: () => reset() },
              { sep: true },
              ...(Object.keys(LEVELS) as Level[]).map((k) => ({ label: LEVELS[k].label, checked: level === k, onClick: () => pick(k) })),
              { sep: true },
              { label: 'Best Times...', onClick: best },
              { sep: true },
              { label: 'Exit', onClick: () => xp.close(win.id) },
            ],
          },
          { label: 'Help', items: [{ label: 'About Minesweeper', onClick: () => xp.msgBox({ title: 'About Minesweeper', icon: 'info', text: 'Left-click to open a square, right-click to flag a mine. Click a number with enough flags around it to open its neighbours. The first click is always safe.' }) }] },
        ]}
      />
      <div className="ms-wrap xp-scroll">
        <div className="ms" onContextMenu={(e) => e.preventDefault()}>
          <div className="ms-top">
            <Lcd n={L.mines - flags} />
            <button type="button" className="ms-face" onClick={() => reset()} aria-label="New game">
              <Face state={face} />
            </button>
            <Lcd n={time} />
          </div>
          <div className="ms-board" style={{ gridTemplateColumns: `repeat(${L.cols}, 20px)` }} role="grid" aria-label="Minesweeper board">
            {board.map((c, i) => {
              const showMine = c.open && c.mine
              const wrongFlag = status === 'lost' && c.flag && !c.mine
              return (
                <button
                  key={i}
                  type="button"
                  className={`ms-c ${c.open ? 'open' : ''} ${c.boom ? 'boom' : ''}`}
                  style={{ color: NUM_COLORS[c.adj] }}
                  onPointerDown={(e) => e.button === 0 && !c.open && !c.flag && setPressing(true)}
                  onPointerUp={() => setPressing(false)}
                  onPointerLeave={() => setPressing(false)}
                  onClick={() => click(i)}
                  onContextMenu={(e) => {
                    e.preventDefault()
                    toggleFlag(i)
                  }}
                  aria-label={c.open ? (c.mine ? 'mine' : `${c.adj} adjacent`) : c.flag ? 'flagged' : 'hidden'}
                >
                  {showMine ? <Mine /> : wrongFlag ? <Mine wrong /> : c.flag ? <Flag /> : c.open && c.adj > 0 ? c.adj : ''}
                </button>
              )
            })}
          </div>
        </div>
        <label className="xp-check ms-mode">
          <input type="checkbox" checked={flagMode} onChange={(e) => setFlagMode(e.target.checked)} /> Flag mode (for touch screens)
        </label>
      </div>
    </>
  )
}
