import { useEffect, useMemo, useRef, useState } from 'react'
import { ProjectDiagram } from '@/components/site/Diagrams'
import { caseStudies, cdn, headings, projects, renderMarkdown, slideSrc, withHeadingIds } from '@/lib/content'
import { Icon } from '../icons'
import { byId } from '../launch'
import { useXP } from '../store'
import { MenuBar, openLink } from '../ui'
import { useWin } from '../Window'

type Cur = { kind: 'project' | 'case'; slug: string }

function externalize(html: string) {
  return html.replace(/<a href="(https?:[^"]+)">/g, '<a href="$1" target="_blank" rel="noreferrer">')
}

function hrefToCur(href: string): Cur | null {
  const m = href.match(/^\/(projects|case-studies)\/([^/?#]+)/)
  if (!m) return null
  return { kind: m[1] === 'projects' ? 'project' : 'case', slug: m[2] }
}

export function ViewerApp() {
  const win = useWin()
  const xp = useXP()
  const first = win.props as unknown as Cur
  const [hist, setHist] = useState<Cur[]>([first])
  const [idx, setIdx] = useState(0)
  const [side, setSide] = useState(true)
  const [zoom, setZoom] = useState(1)
  const cur = hist[idx]
  const mainRef = useRef<HTMLDivElement>(null)

  const project = cur.kind === 'project' ? projects.find((p) => p.slug === cur.slug) : undefined
  const study = cur.kind === 'case' ? caseStudies.find((c) => c.slug === cur.slug) : undefined
  const md = project?.content ?? study?.content ?? ''
  const html = useMemo(() => externalize(withHeadingIds(renderMarkdown(md))), [md])
  const toc = useMemo(() => headings(md), [md])
  const title = project?.shortTitle ?? study?.title ?? 'Page not found'
  const filePath = project ? `C:\\Projects\\${project.shortTitle}.htm` : study ? `C:\\Case Studies\\${study.title.split(':')[0]}.htm` : ''

  useEffect(() => {
    xp.setMeta(win.id, { title: `${title} - Microsoft Internet Explorer`, icon: 'ie' })
    mainRef.current?.scrollTo({ top: 0 })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cur.kind, cur.slug])

  const nav = (c: Cur) => {
    const next = [...hist.slice(0, idx + 1), c]
    setHist(next)
    setIdx(next.length - 1)
  }

  const onDocClick = (e: React.MouseEvent) => {
    const a = (e.target as HTMLElement).closest('a')
    if (!a) return
    const href = a.getAttribute('href') ?? ''
    const c = hrefToCur(href)
    if (c) {
      e.preventDefault()
      nav(c)
    } else if (href.startsWith('#')) {
      e.preventDefault()
    }
  }

  const jump = (id: string) => {
    const el = mainRef.current?.querySelector(`#${CSS.escape(id)}`)
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const print = () => {
    document.body.classList.add('printing')
    const el = document.querySelector(`[data-win="${win.id}"]`)
    el?.classList.add('print-target')
    window.setTimeout(() => {
      window.print()
      document.body.classList.remove('printing')
      el?.classList.remove('print-target')
    }, 60)
  }

  const list = cur.kind === 'project' ? projects : caseStudies
  const pos = list.findIndex((x) => x.slug === cur.slug)
  const nextItem = list[(pos + 1) % list.length]

  const homeFolder = cur.kind === 'project' ? 'C:\\Projects' : 'C:\\Case Studies'

  return (
    <>
      <MenuBar
        menus={[
          { label: 'File', items: [{ label: 'Print...', onClick: print }, { sep: true }, { label: 'Close', onClick: () => xp.close(win.id) }] },
          {
            label: 'View',
            items: [
              { label: 'Contents', checked: side, onClick: () => setSide((s) => !s) },
              { sep: true },
              { label: 'Text Size: Larger', onClick: () => setZoom((z) => Math.min(1.4, +(z + 0.1).toFixed(2))) },
              { label: 'Text Size: Smaller', onClick: () => setZoom((z) => Math.max(0.8, +(z - 0.1).toFixed(2))) },
              { label: 'Text Size: Medium', onClick: () => setZoom(1) },
            ],
          },
          {
            label: 'Go To',
            items: [
              { label: 'Back', disabled: idx === 0, onClick: () => setIdx(idx - 1) },
              { label: 'Forward', disabled: idx >= hist.length - 1, onClick: () => setIdx(idx + 1) },
              { sep: true },
              { label: cur.kind === 'project' ? 'Projects folder' : 'Case Studies folder', onClick: () => xp.openApp('explorer', { path: homeFolder }, { key: `explorer:${homeFolder}` }) },
            ],
          },
          { label: 'Help', items: [{ label: 'About SOHAM-PC', onClick: () => byId('about')!.open(xp) }] },
        ]}
      />
      <div className="toolbar">
        <button type="button" className="tbtn" disabled={idx === 0} onClick={() => setIdx(idx - 1)}>
          <Icon name="back" size={24} /> <span className="hide-m">Back</span>
        </button>
        <button type="button" className="tbtn" disabled={idx >= hist.length - 1} onClick={() => setIdx(idx + 1)} aria-label="Forward">
          <Icon name="forward" size={24} />
        </button>
        <span className="tsep" />
        <button type="button" className="tbtn" onClick={() => xp.openApp('explorer', { path: homeFolder }, { key: `explorer:${homeFolder}` })}>
          <Icon name={cur.kind === 'project' ? 'folder-proj' : 'folder-case'} size={22} /> <span className="hide-m">Folder</span>
        </button>
        <button type="button" className="tbtn" onClick={() => byId('search')!.open(xp)}>
          <Icon name="search" size={22} /> <span className="hide-m">Search</span>
        </button>
        <button type="button" className={`tbtn ${side ? 'on' : ''}`} onClick={() => setSide((s) => !s)} aria-pressed={side}>
          <Icon name="folder-docs" size={22} /> <span className="hide-m">Contents</span>
        </button>
        <span className="tsep" />
        <button type="button" className="tbtn" onClick={print}>
          <Icon name="doc" size={22} /> <span className="hide-m">Print</span>
        </button>
      </div>
      <div className="addrbar">
        <label>Address</label>
        <div className="addr-in">
          <Icon name="htm" size={16} />
          <input readOnly value={filePath} aria-label="Address" />
        </div>
      </div>
      <div className="vw">
        {side && toc.length > 0 && (
          <aside className="vw-side" aria-label="Contents">
            <h4>
              Contents
              <button type="button" aria-label="Close contents" style={{ border: 0, background: 'none', fontWeight: 700 }} onClick={() => setSide(false)}>
                ×
              </button>
            </h4>
            <nav className="xp-scroll">
              {toc.map((h) => (
                <button key={h.id} type="button" onClick={() => jump(h.id)}>
                  {h.text}
                </button>
              ))}
            </nav>
          </aside>
        )}
        <div className="vw-main xp-scroll" ref={mainRef} onClick={onDocClick}>
          <div className="doc" style={{ zoom }}>
            {project && <ProjectHead p={project} />}
            {study && <CaseHead c={study} onSlides={(i) => xp.openApp('photos', { set: 'slides', slug: study.slug, index: i }, { key: `photos:slides:${study.slug}` })} />}
            {!project && !study && (
              <>
                <h1>Page not found</h1>
                <p>This page isn't on SOHAM-PC. Try the Projects or Case Studies folder.</p>
              </>
            )}
            <div dangerouslySetInnerHTML={{ __html: html }} />
            {(project || study) && (
              <>
                <hr />
                <p>
                  Next {cur.kind === 'project' ? 'project' : 'case study'}:{' '}
                  <a
                    href={`/${cur.kind === 'project' ? 'projects' : 'case-studies'}/${nextItem.slug}`}
                  >
                    {nextItem.title}
                  </a>
                </p>
              </>
            )}
          </div>
        </div>
      </div>
      <div className="statusbar">
        <div>Done</div>
        <div>{filePath ? 'My Computer' : 'Internet'}</div>
      </div>
    </>
  )
}

function ProjectHead({ p }: { p: (typeof projects)[number] }) {
  return (
    <>
      <p className="eyebrow">
        Project {String(p.order).padStart(2, '0')} · {p.category}
      </p>
      <h1>{p.title}</h1>
      <p className="lede">{p.summary}</p>
      {p.badge && <span className="badge">{p.badge}</span>}
      <dl className="meta">
        <dt>Status</dt>
        <dd>{p.status}</dd>
        <dt>My role</dt>
        <dd>{p.role}</dd>
        {p.period && (
          <>
            <dt>Period</dt>
            <dd>{p.period}</dd>
          </>
        )}
        <dt>Tools</dt>
        <dd>
          {p.tags.map((t) => (
            <span key={t} className="xp-chip">
              {t}
            </span>
          ))}
        </dd>
      </dl>
      {p.cover && (
        <figure>
          <img className="cover" src={cdn(p.cover, 1400)} alt={p.coverCaption ?? `${p.shortTitle} illustration`} />
          {p.coverCaption && <figcaption>{p.coverCaption}</figcaption>}
        </figure>
      )}
      {p.metrics.length > 0 && (
        <>
          <h2 style={{ marginTop: 14 }}>Measured results</h2>
          <div className="stats">
            {p.metrics.map((m) => (
              <div className="stat" key={m.label}>
                <b>{m.value}</b>
                <span>{m.label}</span>
                {m.note && <small>{m.note}</small>}
              </div>
            ))}
          </div>
          {p.metricsNote && <div className="callout callout-note">{p.metricsNote}</div>}
        </>
      )}
      <ProjectDiagram id={p.diagram} />
      {p.links.length > 0 && (
        <div className="actions">
          {p.links.map((l) => (
            <a key={l.url} className="xp-btn" href={l.url} target="_blank" rel="noreferrer">
              <Icon name="ie" size={16} /> {l.label}
            </a>
          ))}
        </div>
      )}
    </>
  )
}

function CaseHead({ c, onSlides }: { c: (typeof caseStudies)[number]; onSlides: (i: number) => void }) {
  return (
    <>
      <p className="eyebrow">
        Case study {String(c.order).padStart(2, '0')} · {c.discipline}
      </p>
      <h1>{c.title}</h1>
      <p className="question">{c.question}</p>
      <p className="lede">{c.summary}</p>
      <div className="keyins">
        <small>Key insight</small>
        {c.keyInsight}
      </div>
      <dl className="meta">
        <dt>Nature</dt>
        <dd>{c.nature}</dd>
        <dt>My role</dt>
        <dd>{c.role}</dd>
        <dt>Methods</dt>
        <dd>
          {c.methods.map((m) => (
            <span key={m} className="xp-chip">
              {m}
            </span>
          ))}
        </dd>
      </dl>
      <div className="stats">
        {c.stats.map((s) => (
          <div className="stat" key={s.label}>
            <b>{s.value}</b>
            <span>{s.label}</span>
            {s.note && <small>{s.note}</small>}
          </div>
        ))}
      </div>
      <div className="actions">
        <button type="button" className="xp-btn primary" onClick={() => onSlides(0)}>
          <Icon name="photo-viewer" size={16} /> View the slides ({c.slideCount})
        </button>
        {c.deck && (
          <button type="button" className="xp-btn" onClick={() => openLink(c.deck as string, true)}>
            <Icon name="pdf" size={16} /> Download the deck (PDF)
          </button>
        )}
        {c.links.map((l) => (
          <a key={l.url} className="xp-btn" href={l.url} target="_blank" rel="noreferrer">
            <Icon name="ie" size={16} /> {l.label}
          </a>
        ))}
      </div>
      <h2 style={{ marginTop: 22 }}>Slides</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))', gap: 8 }}>
        {Array.from({ length: c.slideCount }, (_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => onSlides(i)}
            style={{ border: '1px solid #7f9db9', background: '#fff', padding: 3, textAlign: 'left', boxShadow: '1px 1px 3px rgba(0,0,0,.25)' }}
            aria-label={`Open slide ${i + 1}: ${c.slideCaptions[i] ?? ''}`}
          >
            <img src={cdn(slideSrc(c.slides, i), 320)} alt="" loading="lazy" style={{ width: '100%', aspectRatio: '16/9', objectFit: 'cover' }} />
            <span style={{ display: 'block', font: '10.5px/1.3 var(--font-ui)', padding: '3px 2px 1px', color: '#333' }}>
              {i + 1}. {c.slideCaptions[i] ?? ''}
            </span>
          </button>
        ))}
      </div>
    </>
  )
}
