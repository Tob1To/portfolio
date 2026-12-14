import { useState } from 'react'
import { contact, education, experience, languageScore, leadership, profile, publications, skills } from '@/data/profile'
import { projects } from '@/lib/content'
import { Icon } from '../icons'
import { useXP } from '../store'
import { MenuBar, openLink } from '../ui'
import { useWin } from '../Window'

export function ResumeApp() {
  const xp = useXP()
  const win = useWin()
  const [zoom, setZoom] = useState(1)

  const openProject = (slug: string) => xp.openApp('viewer', { kind: 'project', slug }, { key: `viewer:project:${slug}` })
  const openCase = (slug: string) => xp.openApp('viewer', { kind: 'case', slug }, { key: `viewer:case:${slug}` })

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

  return (
    <>
      <MenuBar
        menus={[
          {
            label: 'File',
            items: [
              { label: 'Save a Copy (PDF)...', onClick: () => openLink(profile.resumePdf, true) },
              { label: 'Open the PDF in a new tab', onClick: () => openLink(profile.resumePdf) },
              { label: 'Print...', onClick: print },
              { sep: true },
              { label: 'Exit', onClick: () => xp.close(win.id) },
            ],
          },
          {
            label: 'View',
            items: [
              { label: 'Zoom In', onClick: () => setZoom((z) => Math.min(1.6, +(z + 0.1).toFixed(2))) },
              { label: 'Zoom Out', onClick: () => setZoom((z) => Math.max(0.7, +(z - 0.1).toFixed(2))) },
              { label: 'Actual Size', onClick: () => setZoom(1) },
            ],
          },
        ]}
      />
      <div className="toolbar">
        <button type="button" className="tbtn" onClick={() => openLink(profile.resumePdf, true)}>
          <Icon name="floppy" size={22} /> Download PDF
        </button>
        <button type="button" className="tbtn" onClick={() => openLink(profile.resumePdf)}>
          <Icon name="pdf" size={22} /> <span className="hide-m">Open PDF</span>
        </button>
        <button type="button" className="tbtn" onClick={print}>
          <Icon name="doc" size={22} /> <span className="hide-m">Print</span>
        </button>
        <span className="tsep" />
        <button type="button" className="tbtn" onClick={() => setZoom((z) => Math.max(0.7, +(z - 0.1).toFixed(2)))} aria-label="Zoom out">
          <Icon name="search" size={20} /> −
        </button>
        <button type="button" className="tbtn" onClick={() => setZoom((z) => Math.min(1.6, +(z + 0.1).toFixed(2)))} aria-label="Zoom in">
          <Icon name="search" size={20} /> +
        </button>
        <span style={{ marginLeft: 4, color: '#444' }}>{Math.round(zoom * 100)}%</span>
      </div>
      <div className="paper-wrap xp-scroll">
        <article className="paper" style={{ zoom }}>
          <h1>{profile.name}</h1>
          <p className="contactline">
            <a href={`mailto:${contact.email}`}>{contact.email}</a> · <a href={contact.phoneHref}>{contact.phone}</a> ·{' '}
            <a href={contact.linkedin} target="_blank" rel="noreferrer">LinkedIn</a> ·{' '}
            <a href={contact.github} target="_blank" rel="noreferrer">GitHub</a> · {profile.location}
          </p>
          <p>{profile.summary}</p>

          <h2>Education</h2>
          {education.map((e) => (
            <div key={e.school}>
              <div className="row"><b>{e.school}</b><i>{e.period}</i></div>
              <div>{e.degree} · {e.detail}</div>
              <div>{languageScore}</div>
            </div>
          ))}

          <h2>Publications &amp; Patents</h2>
          <ul>
            {publications.map((p) => (
              <li key={p.title}>
                <a
                  href={p.href}
                  onClick={(e) => {
                    e.preventDefault()
                    openProject(p.href.split('/').pop() as string)
                  }}
                >
                  <b>{p.title}</b>
                </a>
                <br />
                {p.authors} · {p.venue} · <b>{p.status}</b>
              </li>
            ))}
          </ul>

          <h2>Work Experience</h2>
          {experience.map((x) => (
            <div key={x.org}>
              <div className="row"><b>{x.org}: {x.role}</b><i>{x.period}</i></div>
              <div>{x.location}</div>
              <ul>{x.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
            </div>
          ))}

          <h2>Projects</h2>
          <ul>
            {projects.slice(0, 3).map((p) => (
              <li key={p.slug}>
                <a href={`/projects/${p.slug}`} onClick={(e) => { e.preventDefault(); openProject(p.slug) }}><b>{p.title}</b></a>
                <br />
                {p.summary}
              </li>
            ))}
            <li>
              <a href="/case-studies/journeyq" onClick={(e) => { e.preventDefault(); openCase('journeyq') }}><b>JourneyQ: AI-enabled Travel SaaS Prototype</b></a>
              <br />
              Designed a travel app prototype for 3 user groups (solo, girls' groups, families), with 15+ low-fidelity wireframes, 4 end-to-end user flows, defined KPIs and a proposed Phase-3 AI itinerary feature.
            </li>
          </ul>

          <h2>Positions of Responsibility</h2>
          {leadership.map((x) => (
            <div key={x.org}>
              <div className="row"><b>{x.org}: {x.role}</b><i>{x.period}</i></div>
              <ul>{x.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
            </div>
          ))}

          <h2>Technical Skills</h2>
          {skills.map((s) => (
            <p className="sk" key={s.group}><b>{s.group}:</b> {s.items.join(', ')}</p>
          ))}
        </article>
      </div>
      <div className="statusbar">
        <div>Soham_Kamble_CV.pdf</div>
        <div>Resume viewer</div>
      </div>
    </>
  )
}
