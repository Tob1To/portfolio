import { useEffect, useMemo, useState } from 'react'
import { allFolderPaths, folderNameOf, getFolder, norm, parentPath, ROOT, type FsAction, type FsItem, type ViewMode } from '../fs'
import { Icon } from '../icons'
import { byId, resolveLaunch } from '../launch'
import { useXP } from '../store'
import { MenuBar, openLink } from '../ui'
import { useWin } from '../Window'

const VIEWS: { id: ViewMode; label: string }[] = [
  { id: 'thumbs', label: 'Thumbnails' },
  { id: 'tiles', label: 'Tiles' },
  { id: 'icons', label: 'Icons' },
  { id: 'list', label: 'List' },
  { id: 'details', label: 'Details' },
]

export function ExplorerApp() {
  const win = useWin()
  const xp = useXP()
  const start = (win.props.path as string) ?? ROOT
  const [hist, setHist] = useState<string[]>([start])
  const [idx, setIdx] = useState(0)
  const [viewOverride, setViewOverride] = useState<ViewMode | null>(null)
  const [selName, setSelName] = useState<string | null>(null)
  const [tree, setTree] = useState(false)
  const path = hist[idx]
  const folder = getFolder(path, { binEmpty: xp.state.binEmpty })
  const [addr, setAddr] = useState(path)

  useEffect(() => {
    setAddr(folder?.path ?? path)
    setSelName(null)
    if (folder) xp.setMeta(win.id, { title: folder.name, icon: folder.icon === 'folder' ? 'folder-open' : folder.icon })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [path, xp.state.binEmpty])

  const view: ViewMode = viewOverride ?? folder?.view ?? 'tiles'

  const go = (p: string) => {
    if (!getFolder(p, { binEmpty: xp.state.binEmpty })) {
      xp.msgBox({ title: 'Windows Explorer', icon: 'error', text: `Windows cannot find '${p}'. Make sure you typed the name correctly, and then try again.` })
      return
    }
    const next = [...hist.slice(0, idx + 1), p]
    setHist(next)
    setIdx(next.length - 1)
  }
  const up = parentPath(path)
  const canBack = idx > 0
  const canFwd = idx < hist.length - 1

  const run = (a: FsAction) => {
    if (a.t === 'folder') go(a.path)
    else if (a.t === 'app') xp.openApp(a.app, a.props ?? {}, { key: a.key })
    else if (a.t === 'link') openLink(a.href, a.download)
    else a.run(xp)
  }

  const submitAddr = () => {
    const q = addr.trim()
    if (getFolder(q, { binEmpty: xp.state.binEmpty })) return go(getFolder(q, { binEmpty: xp.state.binEmpty })!.path)
    const l = resolveLaunch(q)
    if (l) {
      l.open(xp)
      setAddr(folder?.path ?? path)
      return
    }
    if (/^(https?:\/\/|www\.)/i.test(q)) return openLink(q.startsWith('www.') ? `https://${q}` : q)
    xp.msgBox({ title: 'Windows Explorer', icon: 'error', text: `Windows cannot find '${q}'. Make sure you typed the name correctly, and then try again.` })
  }

  const selected = folder?.items.find((i) => i.name === selName)

  const itemMenu = (e: React.MouseEvent, it: FsItem) => {
    e.preventDefault()
    e.stopPropagation()
    setSelName(it.name)
    xp.showCtx(e.clientX, e.clientY, [
      { label: 'Open', bold: true, onClick: () => run(it.action) },
      ...(it.action.t === 'link' || it.name.endsWith('.jpg') ? [] : []),
      { sep: true },
      {
        label: 'Properties',
        onClick: () =>
          xp.openApp(
            'props',
            { name: it.name, type: it.kind, desc: [...(it.detail ?? []), it.desc ?? ''].filter(Boolean).join('\n'), location: folder?.path ?? path, icon: it.icon },
            { key: `props:${path}:${it.name}`, title: `${it.name} Properties` },
          ),
      },
    ])
  }

  const viewMenu = (e: React.MouseEvent) => {
    if (e.target !== e.currentTarget) return
    e.preventDefault()
    xp.showCtx(e.clientX, e.clientY, [
      { label: 'View', sub: VIEWS.map((v) => ({ label: v.label, checked: view === v.id, onClick: () => setViewOverride(v.id) })) },
      { label: 'Refresh', onClick: () => setSelName(null) },
    ])
  }

  const openItem = (it: FsItem) => run(it.action)
  const onItemClick = (e: React.MouseEvent, it: FsItem) => {
    setSelName(it.name)
    if (xp.isMobile || (e.nativeEvent as PointerEvent).pointerType === 'touch') openItem(it)
  }

  const groups = useMemo(() => {
    const out: { g?: string; items: FsItem[] }[] = []
    for (const it of folder?.items ?? []) {
      const last = out[out.length - 1]
      if (last && last.g === it.group) last.items.push(it)
      else out.push({ g: it.group, items: [it] })
    }
    return out
  }, [folder])

  const renderItem = (it: FsItem) => {
    const sel = selName === it.name
    const common = {
      type: 'button' as const,
      className: `fi ${sel ? 'sel' : ''}`,
      onClick: (e: React.MouseEvent) => onItemClick(e, it),
      onDoubleClick: () => openItem(it),
      onContextMenu: (e: React.MouseEvent) => itemMenu(e, it),
      onKeyDown: (e: React.KeyboardEvent) => e.key === 'Enter' && openItem(it),
      'data-tip': it.desc ? `${it.name}\n${it.desc}`.slice(0, 220) : it.detail?.[0] ? `${it.name}\n${it.detail[0]}` : it.name,
    }
    if (view === 'thumbs') {
      return (
        <button key={it.name} {...common}>
          <span className="thumb">{it.thumb ? <img src={it.thumb} alt="" loading="lazy" draggable={false} /> : <Icon name={it.icon} size={48} shortcut={it.shortcut} />}</span>
          <span className="nm">{it.name}</span>
        </button>
      )
    }
    if (view === 'icons') {
      return (
        <button key={it.name} {...common}>
          <Icon name={it.icon} size={32} shortcut={it.shortcut} />
          <span className="nm">{it.name}</span>
        </button>
      )
    }
    if (view === 'list') {
      return (
        <button key={it.name} {...common}>
          <Icon name={it.icon} size={16} shortcut={it.shortcut} />
          <span className="nm">{it.name}</span>
        </button>
      )
    }
    if (view === 'details') {
      return (
        <button key={it.name} {...common}>
          <Icon name={it.icon} size={16} shortcut={it.shortcut} />
          <span className="nm">{it.name}</span>
          <span className="c2">{it.kind}</span>
          <span className="c3">{it.col3 ?? it.detail?.[0] ?? ''}</span>
        </button>
      )
    }
    return (
      <button key={it.name} {...common}>
        <Icon name={it.icon} size={32} shortcut={it.shortcut} />
        <span>
          <span className="nm" style={{ display: 'block' }}>{it.name}</span>
          <span className="sub" style={{ display: 'block' }}>{it.kind}</span>
          {it.detail?.[0] && <span className="sub" style={{ display: 'block' }}>{it.detail[0]}</span>}
        </span>
      </button>
    )
  }

  if (!folder) {
    return <div className="empty">This folder is not available.</div>
  }

  return (
    <>
      <MenuBar
        menus={[
          {
            label: 'File',
            items: [
              { label: 'Open', bold: true, disabled: !selected, onClick: () => selected && openItem(selected) },
              { sep: true },
              { label: 'Close', onClick: () => xp.close(win.id) },
            ],
          },
          {
            label: 'View',
            items: [
              ...VIEWS.map((v) => ({ label: v.label, checked: view === v.id, onClick: () => setViewOverride(v.id) })),
              { sep: true },
              { label: 'Folders', checked: tree, onClick: () => setTree((t) => !t) },
            ],
          },
          {
            label: 'Go',
            items: [
              { label: 'Back', disabled: !canBack, onClick: () => setIdx(idx - 1) },
              { label: 'Forward', disabled: !canFwd, onClick: () => setIdx(idx + 1) },
              { label: 'Up One Level', disabled: !up, onClick: () => up && go(up) },
              { sep: true },
              { label: 'My Computer', onClick: () => go(ROOT) },
            ],
          },
          { label: 'Help', items: [{ label: 'About SOHAM-PC', onClick: () => byId('about')!.open(xp) }, { label: 'Read me', onClick: () => byId('readme')!.open(xp) }] },
        ]}
      />
      <div className="toolbar">
        <button type="button" className="tbtn" disabled={!canBack} onClick={() => setIdx(idx - 1)} aria-label="Back">
          <Icon name="back" size={24} /> <span className="hide-m">Back</span>
        </button>
        <button type="button" className="tbtn" disabled={!canFwd} onClick={() => setIdx(idx + 1)} aria-label="Forward">
          <Icon name="forward" size={24} />
        </button>
        <button type="button" className="tbtn" disabled={!up} onClick={() => up && go(up)} aria-label="Up one level">
          <Icon name="up" size={24} />
        </button>
        <span className="tsep" />
        <button type="button" className="tbtn" onClick={() => byId('search')!.open(xp)}>
          <Icon name="search" size={22} /> <span className="hide-m">Search</span>
        </button>
        <button type="button" className={`tbtn ${tree ? 'on' : ''}`} onClick={() => setTree((t) => !t)} aria-pressed={tree}>
          <Icon name="folder" size={22} /> <span className="hide-m">Folders</span>
        </button>
        <span className="tsep" />
        <ViewsMenu view={view} onPick={setViewOverride} />
      </div>
      <div className="addrbar">
        <label htmlFor={`addr-${win.id}`}>Address</label>
        <div className="addr-in">
          <Icon name={folder.icon} size={16} />
          <input
            id={`addr-${win.id}`}
            value={addr}
            onChange={(e) => setAddr(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && submitAddr()}
            spellCheck={false}
            aria-label="Address"
          />
        </div>
        <button type="button" className="gobtn" onClick={submitAddr}>
          <Icon name="go" size={16} /> Go
        </button>
      </div>
      <div className="ex">
        <aside className="ex-side xp-scroll" aria-label="Task pane">
          {tree ? (
            <div className="pane">
              <h4>Folders</h4>
              <div className="ex-tree" style={{ background: '#fff' }}>
                <TreeRow label="My Computer" icon="computer" cur={norm(path) === norm(ROOT)} onClick={() => go(ROOT)} depth={0} />
                <TreeRow label="SOHAM-PC (C:)" icon="drive" cur={norm(path) === 'c:'} onClick={() => go('C:\\')} depth={1} />
                {allFolderPaths().map((p) => (
                  <TreeRow
                    key={p}
                    label={folderNameOf(p)}
                    icon={getFolder(p, { binEmpty: false })?.icon ?? 'folder'}
                    cur={norm(path) === norm(p)}
                    onClick={() => go(p)}
                    depth={1 + p.split('\\').length - 1}
                  />
                ))}
                <TreeRow label="Recycle Bin" icon={xp.state.binEmpty ? 'recycle' : 'recycle-full'} cur={norm(path) === 'recycle bin'} onClick={() => go('Recycle Bin')} depth={1} />
              </div>
            </div>
          ) : (
            <>
              {(folder.tasks.length > 0 || norm(path) === 'recycle bin') && (
                <div className="pane">
                  <h4>{folder.taskTitle}</h4>
                  <div className="pb">
                    {norm(path) === 'recycle bin' && (
                      <button
                        type="button"
                        className="lnk"
                        disabled={xp.state.binEmpty}
                        onClick={() =>
                          xp.msgBox({
                            title: 'Confirm Multiple File Delete',
                            icon: 'question',
                            text: `Are you sure you want to delete these ${folder.items.length} items?`,
                            buttons: [{ label: 'Yes', primary: true, run: () => xp.emptyBin() }, { label: 'No' }],
                          })
                        }
                      >
                        <Icon name="recycle" size={16} /> Empty the Recycle Bin
                      </button>
                    )}
                    {folder.tasks.map((t) => (
                      <button key={t.label} type="button" className="lnk" onClick={() => run(t.action)}>
                        <Icon name={t.icon} size={16} /> {t.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              <div className="pane alt">
                <h4>Other Places</h4>
                <div className="pb">
                  <button type="button" className="lnk" onClick={() => go(ROOT)}>
                    <Icon name="computer" size={16} /> My Computer
                  </button>
                  <button type="button" className="lnk" onClick={() => go('C:\\My Documents')}>
                    <Icon name="folder-docs" size={16} /> My Documents
                  </button>
                  <button type="button" className="lnk" onClick={() => go('C:\\Fun Corner\\Pictures')}>
                    <Icon name="folder-pics" size={16} /> My Pictures
                  </button>
                  <button type="button" className="lnk" onClick={() => byId('control')!.open(xp)}>
                    <Icon name="control" size={16} /> Control Panel
                  </button>
                </div>
              </div>
              <div className="pane">
                <h4>Details</h4>
                <div className="pb det">
                  {selected ? (
                    <>
                      <b>{selected.name}</b>
                      <p>{selected.kind}</p>
                      {(selected.detail ?? []).map((d) => (
                        <p key={d}>{d}</p>
                      ))}
                      {selected.desc && <p style={{ marginTop: 6 }}>{selected.desc}</p>}
                    </>
                  ) : (
                    <>
                      <b>{folder.name}</b>
                      <p>{folder.desc}</p>
                    </>
                  )}
                </div>
              </div>
            </>
          )}
        </aside>
        <div className={`ex-main xp-scroll v-${view}`} onClick={(e) => e.target === e.currentTarget && setSelName(null)} onContextMenu={viewMenu}>
          {folder.items.length === 0 ? (
            <div className="empty">{folder.desc}</div>
          ) : (
            <>
              {view === 'details' && (
                <div className="ex-head">
                  <span>Name</span>
                  <span>Type</span>
                  <span>Description</span>
                </div>
              )}
              {groups.map((g, i) => (
                <div key={i} onClick={(e) => e.target === e.currentTarget && setSelName(null)}>
                  {g.g && <div className="ex-group">{g.g}</div>}
                  <div className="ex-grid">{g.items.map(renderItem)}</div>
                </div>
              ))}
            </>
          )}
        </div>
      </div>
      <div className="statusbar">
        <div>
          {selected ? selected.name : `${folder.items.length} object${folder.items.length === 1 ? '' : 's'}`}
        </div>
        <div>{selected ? selected.kind : folder.name}</div>
      </div>
    </>
  )
}

function TreeRow({ label, icon, cur, onClick, depth }: { label: string; icon: import('../icons').IconName; cur: boolean; onClick: () => void; depth: number }) {
  return (
    <button type="button" className={`tree-row ${cur ? 'cur' : ''}`} style={{ paddingLeft: 4 + depth * 12 }} onClick={onClick}>
      <Icon name={icon === 'folder' ? 'folder' : icon} size={16} /> {label}
    </button>
  )
}

function ViewsMenu({ view, onPick }: { view: ViewMode; onPick: (v: ViewMode) => void }) {
  const xp = useXP()
  return (
    <button
      type="button"
      className="tbtn"
      aria-haspopup="menu"
      onClick={(e) => {
        const r = (e.currentTarget as HTMLElement).getBoundingClientRect()
        xp.showCtx(r.left, r.bottom, VIEWS.map((v) => ({ label: v.label, checked: view === v.id, onClick: () => onPick(v.id) })))
      }}
    >
      <Icon name="image" size={22} /> <span className="hide-m">Views ▾</span>
    </button>
  )
}
