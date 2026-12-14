import { contact, education, experience, highlights, languageScore, leadership, profile, publications, skills } from '@/data/profile'
import { Icon } from '../icons'
import { byId } from '../launch'
import { useXP } from '../store'
import { Tabs } from '../ui'
import { useWin } from '../Window'

const chapters = [
  {
    k: 'Engineer',
    body: "I study Electronics and Communication Engineering at IIIT Naya Raipur (2023–2027). I like systems you can poke at: sensors that lie, models that over-detect, retrieval that pulls the wrong page. Then I work out why.",
    id: 'projects',
    cta: 'See what I built',
  },
  {
    k: 'Researcher',
    body: 'My smart-helmet project became a design patent. Our multi-modal weapon-detection paper was presented at ISICVA 2026. My final-year project is a research assistant that refuses to make things up.',
    id: 'projects',
    cta: 'Read the research',
  },
  {
    k: 'Product thinker',
    body: "I'm drawn to technology management and product roles, where technical understanding and user needs have to be balanced. I practise that through market studies, CRO audits and product concepts.",
    id: 'cases',
    cta: 'Open the case studies',
  },
  {
    k: 'Storyteller',
    body: 'I led photography and social media for the Entrepreneurship Cell, and the MUN drafting team. In Tokyo I curated 50+ posts, including content designed for an audience with special needs.',
    id: 'fun',
    cta: 'Visit the Fun Corner',
  },
]

const facts = [
  { emoji: '🎖️', text: 'Got a Government of India design patent for a 2nd-semester IoT course project.' },
  { emoji: '🗼', text: 'Spent summer 2025 working in Tokyo.' },
  { emoji: '📷', text: 'Used to run the camera (and the team) for E-Cell events.' },
  { emoji: '🌐', text: 'Has written MUN committee background guides.' },
  { emoji: '🎮', text: 'Keeps circling back to AI systems and the games industry.' },
]

export function AboutApp() {
  const xp = useXP()
  const win = useWin()
  const open = (id: string) => () => byId(id)!.open(xp)

  const timeline = [
    { when: '2023', what: 'Started B.Tech in ECE at IIIT Naya Raipur', detail: 'CGPA 7.87/10 · IELTS 7.5' },
    { when: '2nd sem', what: 'Smart Helmet System', detail: 'Introduction to IoT course project, later a granted design patent' },
    { when: 'Jun 2024 – Feb 2025', what: leadership[0].role, detail: leadership[0].org },
    { when: 'Jul 2024 – Apr 2025', what: leadership[1].role, detail: leadership[1].org },
    { when: 'Jul – Aug 2025', what: `${experience[0].role}, ${experience[0].org}`, detail: experience[0].location },
    { when: 'Oct 2026', what: 'Presented at ISICVA 2026', detail: publications[0].title },
    { when: 'Now', what: 'Final-year project: Multi-Agent AI Research Assistant', detail: 'In progress' },
  ]

  const general = (
    <div className="about-gen">
      <div className="about-pic">
        <div className="frame">
          <img src="/img/about/soham.jpg" alt="Soham Kamble smiling at a cafe, wearing round glasses and a striped shirt" />
        </div>
        <p>hi, i'm soham 👋</p>
      </div>
      <div>
        <div className="blk">
          <h3>System:</h3>
          <p>
            <b>{profile.name}</b>
          </p>
          <p>{education[0].degree}</p>
          <p>
            IIIT Naya Raipur · {education[0].period}
          </p>
        </div>
        <div className="blk">
          <h3>Registered to:</h3>
          <p>Engineer · Researcher · Product thinker · Storyteller</p>
          <p>{profile.location}</p>
        </div>
        <div className="blk">
          <h3>Computer:</h3>
          <p>
            {education[0].detail} · {languageScore.replace('English proficiency: ', '')}
          </p>
          <p>{profile.tagline}</p>
        </div>
        <p style={{ margin: '0 0 8px' }}>
          I'm Soham, an Electronics and Communication Engineering student at IIIT Naya Raipur. I'm into AI, engineering, research and product thinking, and I like building things that are actually useful. Sometimes that's a helmet that won't let a bike start. Sometimes it's a slide deck explaining why a product page undersells.
        </p>
        <div className="hl-grid">
          {highlights.map((h) => (
            <div className="hl" key={h.label}>
              <b>{h.value}</b>
              <span>{h.label}</span>
              <small>{h.note}</small>
            </div>
          ))}
        </div>
        <div className="about-quote">{profile.summary}</div>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 12 }}>
          <button type="button" className="xp-btn tb primary" onClick={open('projects')}><Icon name="folder-proj" size={16} /> Projects</button>
          <button type="button" className="xp-btn tb" onClick={open('cases')}><Icon name="folder-case" size={16} /> Case Studies</button>
          <button type="button" className="xp-btn tb" onClick={open('resume')}><Icon name="pdf" size={16} /> Resume</button>
          <button type="button" className="xp-btn tb" onClick={open('contact')}><Icon name="mail" size={16} /> Contact</button>
        </div>
      </div>
    </div>
  )

  return (
    <>
      <Tabs
        tabs={[
          { label: 'General', content: general },
          {
            label: 'Four Hats',
            content: (
              <div className="hats">
                {chapters.map((c, i) => (
                  <div className="hat" key={c.k}>
                    <span className="n">0{i + 1}</span>
                    <h4>{c.k}</h4>
                    <p style={{ margin: 0 }}>{c.body}</p>
                    <button type="button" className="xp-btn" onClick={open(c.id)}>{c.cta} →</button>
                  </div>
                ))}
              </div>
            ),
          },
          {
            label: 'Quick Facts',
            content: (
              <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'grid', gap: 8, font: '12px/1.5 var(--font-ui)' }}>
                {facts.map((f) => (
                  <li key={f.text} style={{ display: 'flex', gap: 10, alignItems: 'center', background: '#fff', border: '1px solid #b9c3d9', borderRadius: 4, padding: '8px 10px' }}>
                    <span style={{ fontSize: 22 }} aria-hidden>{f.emoji}</span>
                    {f.text}
                  </li>
                ))}
              </ul>
            ),
          },
          {
            label: 'Toolbox',
            content: (
              <div style={{ display: 'grid', gap: 10 }}>
                {skills.map((s) => (
                  <fieldset key={s.group} className="xp-group" style={{ margin: '8px 0 0' }}>
                    <legend>{s.group}</legend>
                    <div>{s.items.map((it) => <span className="xp-chip" key={it}>{it}</span>)}</div>
                  </fieldset>
                ))}
              </div>
            ),
          },
          {
            label: 'Timeline',
            content: (
              <ol className="tl">
                {timeline.map((t) => (
                  <li key={t.what}>
                    <span className="when">{t.when}</span>
                    <b>{t.what}</b>
                    {t.detail}
                  </li>
                ))}
              </ol>
            ),
          },
        ]}
      />
      <div className="dialog-foot">
        <button type="button" className="xp-btn primary" onClick={() => xp.close(win.id)}>OK</button>
        <button type="button" className="xp-btn" onClick={() => xp.close(win.id)}>Cancel</button>
      </div>
      <div className="sr-only">
        {contact.email}
      </div>
    </>
  )
}
