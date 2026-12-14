import { useState } from 'react'
import { Icon, type IconName } from './icons'
import { byId } from './launch'
import { MenuList } from './ui'
import { useXP, type MenuItem } from './store'

export function StartMenu() {
  const xp = useXP()
  const [allOpen, setAllOpen] = useState(false)
  if (!xp.state.startOpen) return null

  const go = (id: string) => () => {
    xp.setStart(false)
    setAllOpen(false)
    byId(id)!.open(xp)
  }

  const pinned: { id: string; sub?: string; icon?: IconName }[] = [
    { id: 'about', sub: 'Who I am' },
    { id: 'projects', sub: "Things I've built" },
    { id: 'cases', sub: 'Product & market research' },
    { id: 'resume', sub: 'Download or view' },
    { id: 'contact', sub: 'Outlook Express' },
  ]
  const recent: string[] = ['fun', 'paint', 'mines', 'cmd', 'notepad']

  const item = (id: string, sub?: string) => {
    const l = byId(id)!
    return (
      <button key={id} type="button" className="sm-item" onClick={go(id)}>
        <Icon name={l.icon} size={32} src={id === 'about' ? '/img/about/soham.jpg' : undefined} />
        <span className="t">
          <b>{l.label.replace('.pdf', '')}</b>
          {sub && <small>{sub}</small>}
        </span>
      </button>
    )
  }
  const small = (id: string, label?: string) => {
    const l = byId(id)!
    return (
      <button key={id} type="button" className="sm-item" onClick={go(id)}>
        <Icon name={l.icon} size={20} />
        <span className="t">
          <b>{label ?? l.label}</b>
        </span>
      </button>
    )
  }

  const mi = (id: string, label?: string): MenuItem => {
    const l = byId(id)!
    return { label: label ?? l.label, icon: l.icon === 'me' ? 'info' : l.icon, onClick: () => l.open(xp) }
  }
  const programs: MenuItem[] = [
    { label: 'Accessories', icon: 'folder', sub: [mi('cmd'), mi('notepad'), mi('paint'), mi('computer', 'Windows Explorer'), mi('viewer')] },
    { label: 'Games', icon: 'folder', sub: [mi('mines')] },
    { sep: true },
    mi('projects'),
    mi('cases'),
    mi('fun'),
    mi('resume', 'Resume'),
    mi('contact', 'Outlook Express'),
    mi('search'),
  ]

  return (
    <div className="start-menu" role="menu" aria-label="Start menu">
      <div className="sm-head">
        <span className="pic">
          <img src="/img/about/soham.jpg" alt="" draggable={false} />
        </span>
        Soham Kamble
      </div>
      <div className="sm-cols">
        <div className="sm-left">
          {pinned.map((p) => item(p.id, p.sub))}
          <div className="sm-sep" />
          {recent.map((id) => small(id))}
          <div className="sm-all">
            <button type="button" className="sm-item hl" style={allOpen ? undefined : undefined} onClick={() => setAllOpen((v) => !v)} aria-expanded={allOpen}>
              <span>All Programs</span>
              <Icon name="allprograms" size={16} />
            </button>
          </div>
          {allOpen && (
            <div className="sm-prog">
              <MenuList items={programs} onDone={() => { xp.setStart(false); setAllOpen(false) }} />
            </div>
          )}
        </div>
        <div className="sm-right">
          {small('docs')}
          {small('pictures')}
          {small('computer')}
          <div className="sm-sep" />
          {small('control')}
          <div className="sm-sep" />
          {small('search', 'Search')}
          <button type="button" className="sm-item" onClick={() => { xp.setStart(false); xp.openApp('run', {}, { key: 'run' }) }}>
            <Icon name="run" size={20} />
            <span className="t"><b>Run...</b></span>
          </button>
          {small('readme', 'Help and Support')}
        </div>
      </div>
      <div className="sm-foot">
        <button type="button" onClick={() => { xp.setStart(false); xp.logOff() }}>
          <Icon name="logoff" size={20} /> Log Off
        </button>
        <button type="button" onClick={() => xp.setPower(true)}>
          <Icon name="power" size={20} /> Turn Off Computer
        </button>
      </div>
    </div>
  )
}
