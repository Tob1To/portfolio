import { useEffect, useMemo, useRef, useState } from 'react'
import { contact, education, experience, leadership, profile, publications, skills } from '@/data/profile'
import { caseStudies, formatDate, posts, projects } from '@/lib/content'
import { plain } from '@/lib/text'
import { getFolder } from '../fs'
import { Icon, type IconName } from '../icons'
import { byId, resolveLaunch } from '../launch'
import { useXP, type MsgButton, type XPApi } from '../store'
import { sfx } from '../sound'
import { Tabs, openLink, useNow } from '../ui'
import { useWin } from '../Window'
import { Wallpaper, wallpapers } from '../wallpapers'

/* ---------------- message box ---------------- */
export function MsgBoxApp() {
  const win = useWin()
  const xp = useXP()
  const p = win.props as { text: string; icon: 'info' | 'warn' | 'error' | 'question'; buttons: MsgButton[] }
  const ref = useRef<HTMLButtonElement>(null)
  useEffect(() => ref.current?.focus(), [])
  const click = (b: MsgButton) => {
    xp.close(win.id)
    b.run?.()
  }
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && xp.state.active === win.id) xp.close(win.id)
    }
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  })
  return (
    <div className="msg" role="alertdialog" aria-describedby={`m-${win.id}`}>
      <div className="msg-body">
        <Icon name={p.icon} size={32} />
        <p id={`m-${win.id}`}>{p.text}</p>
      </div>
      <div className="msg-btns">
        {p.buttons.map((b, i) => (
          <button key={b.label} ref={b.primary || (i === 0 && !p.buttons.some((x) => x.primary)) ? ref : undefined} type="button" className={`xp-btn ${b.primary ? 'primary' : ''}`} onClick={() => click(b)}>
            {b.label}
          </button>
        ))}
      </div>
    </div>
  )
}

/* ---------------- properties ---------------- */
export function PropsApp() {
  const win = useWin()
  const xp = useXP()
  const p = win.props as { name: string; type: string; desc?: string; location: string; icon: IconName }
  return (
    <>
      <Tabs
        tabs={[
          {
            label: 'General',
            content: (
              <div style={{ font: '11px/1.5 var(--font-ui)' }}>
                <div style={{ display: 'flex', gap: 12, alignItems: 'center', paddingBottom: 10, borderBottom: '1px solid #c8c5b3' }}>
                  <Icon name={p.icon} size={32} src="/img/about/soham.jpg" />
                  <b style={{ fontSize: 12 }}>{p.name}</b>
                </div>
                <dl style={{ display: 'grid', gridTemplateColumns: '84px 1fr', gap: '6px 8px', margin: '10px 0 0' }}>
                  <dt>Type of file:</dt>
                  <dd style={{ margin: 0 }}>{p.type}</dd>
                  <dt>Location:</dt>
                  <dd style={{ margin: 0 }}>{p.location}</dd>
                  <dt>Description:</dt>
                  <dd style={{ margin: 0, whiteSpace: 'pre-line' }}>{p.desc || '—'}</dd>
                </dl>
              </div>
            ),
          },
        ]}
      />
      <div className="dialog-foot">
        <button type="button" className="xp-btn primary" onClick={() => xp.close(win.id)}>OK</button>
        <button type="button" className="xp-btn" onClick={() => xp.close(win.id)}>Cancel</button>
      </div>
    </>
  )
}

/* ---------------- run ---------------- */
export function runCommand(xp: XPApi, input: string): boolean {
  const q = input.trim()
  if (!q) return false
  const l = resolveLaunch(q)
  if (l) {
    l.open(xp)
    return true
  }
  const f = getFolder(q, { binEmpty: xp.state.binEmpty })
  if (f) {
    xp.openApp('explorer', { path: f.path }, { key: `explorer:${f.path}` })
    return true
  }
  if (/^(https?:\/\/|www\.)/i.test(q)) {
    openLink(q.startsWith('www.') ? `https://${q}` : q)
    return true
  }
  return false
}

export function RunApp() {
  const win = useWin()
  const xp = useXP()
  const [v, setV] = useState('')
  const ok = () => {
    xp.close(win.id)
    if (!runCommand(xp, v)) {
      xp.msgBox({ title: v.trim() || 'Run', icon: 'error', text: `Cannot find '${v.trim()}'. Make sure you typed the name correctly, and then try again.\n\n(Try "projects", "resume", "paint", "cmd" or "minesweeper".)` })
    }
  }
  return (
    <div className="msg" style={{ padding: '14px 14px 10px' }}>
      <div className="msg-body" style={{ alignItems: 'center' }}>
        <Icon name="run" size={32} />
        <p style={{ margin: 0 }}>Type the name of a program, folder, document or Internet resource, and Windows will open it for you.</p>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, margin: '12px 0 4px' }}>
        <label htmlFor={`run-${win.id}`}>Open:</label>
        <input id={`run-${win.id}`} className="xp-input" style={{ flex: 1 }} autoFocus value={v} onChange={(e) => setV(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && ok()} spellCheck={false} />
      </div>
      <div className="msg-btns" style={{ justifyContent: 'flex-end' }}>
        <button type="button" className="xp-btn primary" onClick={ok}>OK</button>
        <button type="button" className="xp-btn" onClick={() => xp.close(win.id)}>Cancel</button>
      </div>
    </div>
  )
}

/* ---------------- control panel ---------------- */
export function ControlApp() {
  const xp = useXP()
  const items: { label: string; icon: IconName; run: () => void }[] = [
    { label: 'Display', icon: 'display', run: () => xp.openApp('display', {}, { key: 'display' }) },
    { label: 'Sounds and Audio Devices', icon: 'sound', run: () => xp.openApp('sounds', {}, { key: 'sounds' }) },
    { label: 'Date and Time', icon: 'clock', run: () => xp.openApp('clock', {}, { key: 'clock' }) },
    { label: 'System', icon: 'computer', run: () => byId('about')!.open(xp) },
    { label: 'Search', icon: 'search', run: () => byId('search')!.open(xp) },
  ]
  return (
    <>
      <div className="toolbar" style={{ fontSize: 11 }}>
        <span style={{ padding: '4px 6px' }}>Pick a category or an icon. Everything here does something real.</span>
      </div>
      <div className="cp xp-scroll">
        {items.map((it) => (
          <button key={it.label} type="button" className="cp-item" onDoubleClick={it.run} onClick={(e) => ((e.nativeEvent as PointerEvent).pointerType === 'touch' || xp.isMobile) && it.run()} onKeyDown={(e) => e.key === 'Enter' && it.run()}>
            <Icon name={it.icon} size={32} />
            {it.label}
          </button>
        ))}
      </div>
      <div className="statusbar">
        <div>{items.length} objects</div>
        <div>Control Panel</div>
      </div>
    </>
  )
}

export function DisplayApp() {
  const win = useWin()
  const xp = useXP()
  const [sel, setSel] = useState(xp.state.wallpaper)
  return (
    <>
      <Tabs
        tabs={[
          {
            label: 'Desktop',
            content: (
              <div style={{ font: '11px/1.4 var(--font-ui)' }}>
                <div className="disp-preview">
                  <div className="disp-mon" />
                  <div className="disp-screen">
                    <Wallpaper id={sel} />
                  </div>
                </div>
                <p style={{ margin: '0 0 4px' }}>Background:</p>
                <div className="disp-list xp-scroll" role="listbox" aria-label="Background">
                  {wallpapers.map((w) => (
                    <button key={w.id} type="button" role="option" aria-selected={sel === w.id} className={sel === w.id ? 'on' : ''} onClick={() => setSel(w.id)}>
                      {w.name}
                    </button>
                  ))}
                </div>
              </div>
            ),
          },
        ]}
      />
      <div className="dialog-foot">
        <button type="button" className="xp-btn primary" onClick={() => { xp.setWallpaper(sel); xp.close(win.id) }}>OK</button>
        <button type="button" className="xp-btn" onClick={() => xp.close(win.id)}>Cancel</button>
        <button type="button" className="xp-btn" disabled={sel === xp.state.wallpaper} onClick={() => xp.setWallpaper(sel)}>Apply</button>
      </div>
    </>
  )
}

export function SoundsApp() {
  const win = useWin()
  const xp = useXP()
  return (
    <>
      <Tabs
        tabs={[
          {
            label: 'Sounds',
            content: (
              <div style={{ font: '11px/1.5 var(--font-ui)' }}>
                <p style={{ margin: '0 0 12px' }}>System sounds are tiny synthesized chimes for windows, dialogs and balloons. They start muted so nobody gets surprised.</p>
                <label className="xp-check">
                  <input type="checkbox" checked={xp.state.sound} onChange={(e) => { xp.setSound(e.target.checked); if (e.target.checked) setTimeout(() => sfx.ding(), 80) }} />
                  Play system sounds
                </label>
                <div style={{ marginTop: 14 }}>
                  <button type="button" className="xp-btn" disabled={!xp.state.sound} onClick={() => sfx.ding()}>Test</button>
                </div>
              </div>
            ),
          },
        ]}
      />
      <div className="dialog-foot">
        <button type="button" className="xp-btn primary" onClick={() => xp.close(win.id)}>OK</button>
      </div>
    </>
  )
}

/* ---------------- date and time ---------------- */
export function ClockApp() {
  const win = useWin()
  const xp = useXP()
  const now = useNow(1000)
  const d = now ?? new Date()
  const y = d.getFullYear()
  const m = d.getMonth()
  const first = new Date(y, m, 1).getDay()
  const days = new Date(y, m + 1, 0).getDate()
  const prevDays = new Date(y, m, 0).getDate()
  const cells: { n: number; dim?: boolean; today?: boolean }[] = []
  for (let i = first - 1; i >= 0; i--) cells.push({ n: prevDays - i, dim: true })
  for (let i = 1; i <= days; i++) cells.push({ n: i, today: i === d.getDate() })
  while (cells.length % 7) cells.push({ n: cells.length - first - days + 1, dim: true })
  const rows = Array.from({ length: cells.length / 7 }, (_, r) => cells.slice(r * 7, r * 7 + 7))
  const s = d.getSeconds()
  const mi = d.getMinutes() + s / 60
  const h = (d.getHours() % 12) + mi / 60
  return (
    <>
      <div className="tabs" style={{ flex: 1, minHeight: 0 }}>
        <div className="tab-strip">
          <button type="button" className="tab on">Date &amp; Time</button>
        </div>
        <div className="tab-panel" style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
          <div className="cal">
            <div className="cal-h">{d.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</div>
            <table>
              <thead><tr>{['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((x, i) => <th key={i}>{x}</th>)}</tr></thead>
              <tbody>
                {rows.map((r, i) => (
                  <tr key={i}>{r.map((c, j) => <td key={j} className={`${c.today ? 'today' : ''} ${c.dim ? 'dim' : ''}`}>{c.n}</td>)}</tr>
                ))}
              </tbody>
            </table>
          </div>
          <div style={{ textAlign: 'center' }}>
            <svg viewBox="-50 -50 100 100" width="120" height="120" aria-label="Analog clock">
              <circle r="47" fill="#fff" stroke="#4b6fb0" strokeWidth="3" />
              {Array.from({ length: 12 }, (_, i) => (
                <line key={i} x1="0" y1="-40" x2="0" y2={i % 3 === 0 ? -34 : -37} stroke="#1a2a55" strokeWidth={i % 3 === 0 ? 2.5 : 1.2} transform={`rotate(${i * 30})`} />
              ))}
              <line x1="0" y1="4" x2="0" y2="-24" stroke="#1a2a55" strokeWidth="4" strokeLinecap="round" transform={`rotate(${h * 30})`} />
              <line x1="0" y1="6" x2="0" y2="-34" stroke="#1a2a55" strokeWidth="2.6" strokeLinecap="round" transform={`rotate(${mi * 6})`} />
              <line x1="0" y1="8" x2="0" y2="-38" stroke="#c0392b" strokeWidth="1.2" transform={`rotate(${s * 6})`} />
            </svg>
            <div style={{ font: '12px var(--font-ui)', marginTop: 8 }}>{d.toLocaleTimeString('en-US')}</div>
            <div style={{ font: '11px var(--font-ui)', color: '#555', marginTop: 4 }}>{d.toLocaleDateString('en-US', { weekday: 'long' })}</div>
          </div>
        </div>
      </div>
      <div className="dialog-foot">
        <button type="button" className="xp-btn primary" onClick={() => xp.close(win.id)}>OK</button>
      </div>
    </>
  )
}

/* ---------------- search ---------------- */
interface Doc {
  title: string
  path: string
  icon: IconName
  text: string
  open: (xp: XPApi) => void
}

let index: Doc[] | null = null
function buildIndex(): Doc[] {
  if (index) return index
  const docs: Doc[] = []
  for (const p of projects) {
    docs.push({
      title: p.title,
      path: `C:\\Projects\\${p.shortTitle}.htm`,
      icon: 'htm',
      text: plain([p.summary, p.category, p.status, p.role, p.tags.join(' '), p.metrics.map((m) => `${m.value} ${m.label}`).join(' '), p.content].join(' ')),
      open: (xp) => xp.openApp('viewer', { kind: 'project', slug: p.slug }, { key: `viewer:project:${p.slug}` }),
    })
  }
  for (const c of caseStudies) {
    docs.push({
      title: c.title,
      path: `C:\\Case Studies\\${c.title.split(':')[0]}.htm`,
      icon: 'htm',
      text: plain([c.summary, c.discipline, c.question, c.keyInsight, c.methods.join(' '), c.slideCaptions.join(' '), c.content].join(' ')),
      open: (xp) => xp.openApp('viewer', { kind: 'case', slug: c.slug }, { key: `viewer:case:${c.slug}` }),
    })
  }
  for (const n of posts) {
    docs.push({
      title: n.title,
      path: `C:\\Fun Corner\\Notes\\${n.placeholder ? 'Drafts\\' : ''}${n.slug}.txt`,
      icon: 'txt',
      text: plain(`${n.category} ${formatDate(n.date)} ${n.summary} ${n.content}`),
      open: (xp) => xp.openApp('notepad', { kind: 'post', slug: n.slug }, { key: `notepad:post:${n.slug}` }),
    })
  }
  docs.push({
    title: 'Resume.pdf',
    path: 'C:\\My Documents\\Resume.pdf',
    icon: 'pdf',
    text: [
      profile.summary,
      education.map((e) => `${e.school} ${e.degree} ${e.detail}`).join(' '),
      publications.map((p) => `${p.title} ${p.authors} ${p.venue}`).join(' '),
      experience.map((e) => `${e.org} ${e.role} ${e.location} ${e.points.join(' ')}`).join(' '),
      leadership.map((e) => `${e.org} ${e.role} ${e.points.join(' ')}`).join(' '),
      skills.map((s) => `${s.group} ${s.items.join(' ')}`).join(' '),
    ].join(' '),
    open: (xp) => xp.openApp('resume', {}, { key: 'resume' }),
  })
  docs.push({
    title: 'About Me',
    path: 'My Computer\\System Properties',
    icon: 'computer',
    text: `${profile.intro} ${profile.tagline} ${profile.location} ${contact.email}`,
    open: (xp) => xp.openApp('about', {}, { key: 'about' }),
  })
  index = docs
  return docs
}

function snippet(text: string, terms: string[]) {
  const low = text.toLowerCase()
  const at = terms.map((t) => low.indexOf(t)).filter((n) => n >= 0).sort((a, b) => a - b)[0] ?? 0
  const s = Math.max(0, at - 50)
  return (s > 0 ? '…' : '') + text.slice(s, s + 150).trim() + (s + 150 < text.length ? '…' : '')
}

export function SearchApp() {
  const xp = useXP()
  const win = useWin()
  const initial = (win.props as { q?: string }).q ?? ''
  const [q, setQ] = useState(initial)
  const [done, setDone] = useState(initial)
  const docs = useMemo(buildIndex, [])
  const terms = done.toLowerCase().split(/\s+/).filter(Boolean)
  const hits = useMemo(() => {
    if (!terms.length) return []
    return docs
      .map((d) => {
        const hay = `${d.title} ${d.text}`.toLowerCase()
        if (!terms.every((t) => hay.includes(t))) return null
        const score = terms.reduce((n, t) => n + (d.title.toLowerCase().includes(t) ? 10 : 0) + Math.min(5, hay.split(t).length - 1), 0)
        return { d, score }
      })
      .filter(Boolean)
      .sort((a, b) => b!.score - a!.score) as { d: Doc; score: number }[]
  }, [docs, terms.join(' ')]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="search">
      <aside className="search-side">
        <h3>Search Companion</h3>
        <label htmlFor={`q-${win.id}`}>What do you want to search for?</label>
        <input id={`q-${win.id}`} className="xp-input" autoFocus value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && setDone(q)} placeholder="e.g. YOLOv8, TAM, Tokyo" />
        <button type="button" className="xp-btn primary" onClick={() => setDone(q)}>Search</button>
        <p style={{ margin: 0, opacity: 0.9 }}>Looks through all projects, case studies, notes and the resume.</p>
      </aside>
      <div className="search-main xp-scroll">
        {!done && <div className="empty">Type a word and press Search.</div>}
        {done && hits.length === 0 && <div className="empty">Search is complete. There were no results to display.</div>}
        {hits.map(({ d }) => (
          <button key={d.path} type="button" className="res" onClick={() => d.open(xp)}>
            <Icon name={d.icon} size={32} />
            <span>
              <span className="t" style={{ display: 'block' }}>{d.title}</span>
              <span className="p" style={{ display: 'block' }}>{d.path}</span>
              <span className="s" style={{ display: 'block' }}>{snippet(d.text, terms)}</span>
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}
