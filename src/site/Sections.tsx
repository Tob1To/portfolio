import { useRef, useState } from 'react'
import { contact, education, experience, highlights, languageScore, leadership, profile, publications, skills } from '@/data/profile'
import { caseStudies, cdn, formatDate, posts, projects, slideSrc } from '@/lib/content'
import { Markdown } from '@/components/site/Markdown'
import { ProjectDiagram } from '@/components/site/Diagrams'
import { facts, hats, photos, projectSprite } from './data'
import { useCountUp, useInView } from './hooks'
import { KeyPickup } from './keys'
import { Pixel } from './pixel'

type Project = (typeof projects)[number]
type Case = (typeof caseStudies)[number]
type Post = (typeof posts)[number]

export function Reveal({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const [ref, seen] = useInView<HTMLDivElement>(0.12)
  return (
    <div ref={ref} className={`reveal ${seen ? 'in' : ''} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  )
}

function Head({ no, kicker, title, sprite, sub }: { no: string; kicker: string; title: React.ReactNode; sprite: string; sub?: string }) {
  return (
    <Reveal className="sec-head">
      <KeyPickup id={no} />
      <p className="px kicker"><span className="no">{no}</span><Pixel name={sprite} size={18} /> {kicker}</p>
      <h2 className="h-big">{title}</h2>
      {sub && <p className="sub">{sub}</p>}
    </Reveal>
  )
}

/* ============ ABOUT ============ */
function Stat({ value, label, note, run }: { value: string; label: string; note: string; run: boolean }) {
  const shown = useCountUp(value, run)
  return (
    <div className="stat">
      <b className="num">{shown}</b>
      <span>{label}</span>
      <small>{note}</small>
    </div>
  )
}

export function About({ go, onPhoto }: { go: (id: string) => void; onPhoto: (id: string) => void }) {
  const [ref, seen] = useInView<HTMLDivElement>(0.3)
  const [hat, setHat] = useState(0)
  const timeline = [
    { when: '2023', what: 'Started B.Tech in ECE at IIIT Naya Raipur', detail: 'CGPA 7.87/10 · IELTS 7.5' },
    { when: '2nd sem', what: 'Smart Helmet System', detail: 'Introduction to IoT course project, later a granted design patent' },
    { when: 'Jun 2024 – Feb 2025', what: leadership[0].role, detail: leadership[0].org },
    { when: 'Jul 2024 – Apr 2025', what: leadership[1].role, detail: leadership[1].org },
    { when: 'Jul – Aug 2025', what: `${experience[0].role}, ${experience[0].org}`, detail: experience[0].location },
    { when: 'Oct 2026', what: 'Presented at ISICVA 2026', detail: publications[0].title },
    { when: 'Now', what: 'Final-year project: Multi-Agent AI Research Assistant', detail: 'In progress' },
  ]
  const h = hats[hat]
  return (
    <section id="about" className="sec">
      <Head no="01" kicker="Status" title={<>About <em>me</em></>} sprite="star" />
      <div className="about-grid">
        <Reveal className="about-pic">
          <button type="button" className="polaroid big" onClick={() => onPhoto('about')} aria-label="Open portrait photo">
            <span className="tape" />
            <img src="/img/about/soham.jpg" alt="Soham smiling at a cafe, wearing round glasses and a striped shirt" width={900} height={1600} loading="lazy" />
            <span className="hand">hi, i'm soham</span>
          </button>
        </Reveal>
        <Reveal className="about-text" delay={120}>
          <div className="menu-card">
            <dl>
              <dt className="px">NAME</dt><dd>{profile.name}</dd>
              <dt className="px">CLASS</dt><dd>{education[0].degree}</dd>
              <dt className="px">CAMPUS</dt><dd>IIIT Naya Raipur · {education[0].period}</dd>
              <dt className="px">GPA</dt><dd>{education[0].detail.replace('CGPA: ', '')} · {languageScore.replace('English proficiency: ', '')}</dd>
              <dt className="px">BASE</dt><dd>{profile.location}</dd>
            </dl>
          </div>
          <p className="lede">
            I'm Soham, an Electronics and Communication Engineering student at IIIT Naya Raipur. I'm into AI, engineering, research and product thinking, and I like building things that are actually useful. Sometimes that's a helmet that won't let a bike start. Sometimes it's a slide deck explaining why a product page undersells.
          </p>
          <p className="muted">{profile.summary}</p>
        </Reveal>
      </div>

      <div ref={ref} className="stats">
        {highlights.map((s) => (
          <Stat key={s.label} {...s} run={seen} />
        ))}
      </div>

      <Reveal className="hats">
        <p className="px kicker">The four hats I wear</p>
        <div className="hat-tabs" role="tablist">
          {hats.map((x, i) => (
            <button key={x.k} type="button" role="tab" aria-selected={hat === i} className={hat === i ? 'on' : ''} onClick={() => setHat(i)}>
              <Pixel name={x.sprite} size={28} />
              <span className="px">{x.k}</span>
            </button>
          ))}
        </div>
        <div className="hat-body" role="tabpanel">
          <span className="rn">0{hat + 1}</span>
          <h3>{h.k}</h3>
          <p>{h.body}</p>
          <button type="button" className="btn small" onClick={() => go(h.to)}>{h.cta} →</button>
        </div>
      </Reveal>

      <div className="about-2">
        <Reveal>
          <p className="px kicker">The quick version</p>
          <ul className="notes">
            {facts.map((f, i) => (
              <li key={f.text} style={{ ['--r' as string]: `${i % 2 ? 1.2 : -1.2}deg` }}>
                <Pixel name={f.sprite} size={30} />
                <span>{f.text}</span>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={100}>
          <p className="px kicker">Toolbox</p>
          <div className="toolbox">
            {skills.map((s) => (
              <div key={s.group}>
                <h4 className="px">{s.group}</h4>
                <p>{s.items.map((it) => <span className="chip" key={it}>{it}</span>)}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      <Reveal>
        <p className="px kicker">So far</p>
        <ol className="timeline">
          {timeline.map((t) => (
            <li key={t.what}>
              <span className="when px">{t.when}</span>
              <b>{t.what}</b>
              <small>{t.detail}</small>
            </li>
          ))}
        </ol>
      </Reveal>
    </section>
  )
}

/* ============ PROJECTS ============ */
function WorkCard({ img, alt, no, cat, title, desc, tags, sprite, cta, open, delay }: { img?: string; alt: string; no: string; cat: string; title: string; desc: string; tags: string[]; sprite: string; cta: string; open: () => void; delay: number }) {
  return (
    <Reveal delay={delay}>
      <button type="button" className="work" onClick={open} aria-label={`${cta}: ${title}`}>
        <span className="work-img">
          {img ? <img src={img} alt={alt} loading="lazy" draggable={false} /> : null}
          <span className="work-no px">{no}</span>
          <span className="work-sprite"><Pixel name={sprite} size={34} /></span>
        </span>
        <span className="work-meta px">{cat}</span>
        <span className="work-title">{title}</span>
        <span className="work-desc">{desc}</span>
        <span className="work-tags">{tags.slice(0, 4).map((t) => <span className="chip" key={t}>{t}</span>)}</span>
        <span className="work-cta px">{cta} →</span>
      </button>
    </Reveal>
  )
}

export function Projects({ open }: { open: (slug: string) => void }) {
  return (
    <section id="projects" className="sec">
      <Head no="02" kicker="Work" title={<>Selected <em>projects</em></>} sprite="helmet" sub="Technical work: things built, tested, simulated or researched." />
      <div className="work-grid">
        {projects.map((p, i) => (
          <WorkCard key={p.slug} img={p.cover ? cdn(p.cover, 900) : undefined} alt={p.coverCaption ?? p.title} no={String(i + 1).padStart(2, '0')} cat={p.category} title={p.shortTitle} desc={p.summary} tags={p.tags} sprite={projectSprite[p.slug] ?? 'star'} cta="View project" open={() => open(p.slug)} delay={(i % 2) * 90} />
        ))}
      </div>
    </section>
  )
}

function ReadNext({ no, kicker, title, blurb, go }: { no: string; kicker: string; title: string; blurb: string; go: () => void }) {
  return (
    <button type="button" className="read-next" onClick={go}>
      <span className="px">Read next · {no}</span>
      <span className="rn-title">{title}</span>
      <span className="rn-blurb">{blurb}</span>
      <span className="px rn-go">{kicker} →</span>
    </button>
  )
}

export function ProjectDetail({ p, go }: { p: Project; go: (slug: string) => void }) {
  const i = projects.findIndex((x) => x.slug === p.slug)
  return (
    <article className="detail">
      <p className="px kicker">PROJECT {String(i + 1).padStart(2, '0')} · {p.category}</p>
      <h2 className="h-mid">{p.title}</h2>
      <p className="lede">{p.summary}</p>
      {p.badge && <span className="badge px">{p.badge}</span>}
      <dl className="meta">
        <dt className="px">Status</dt><dd>{p.status}</dd>
        <dt className="px">My role</dt><dd>{p.role}</dd>
        {p.period && (<><dt className="px">Period</dt><dd>{p.period}</dd></>)}
        <dt className="px">Tools</dt><dd>{p.tags.map((t) => <span className="chip" key={t}>{t}</span>)}</dd>
      </dl>
      {p.cover && (
        <figure className="cover">
          <img src={cdn(p.cover, 1400)} alt={p.coverCaption ?? p.title} loading="lazy" />
          {p.coverCaption && <figcaption>{p.coverCaption}</figcaption>}
        </figure>
      )}
      {p.metrics.length > 0 && (
        <>
          <div className="metrics">
            {p.metrics.map((m) => (
              <div className="stat" key={m.label}>
                <b className="num">{m.value}</b>
                <span>{m.label}</span>
                {m.note && <small>{m.note}</small>}
              </div>
            ))}
          </div>
          {p.metricsNote && <p className="muted small">{p.metricsNote}</p>}
        </>
      )}
      <ProjectDiagram id={p.diagram} />
      <div className="chapters"><Markdown source={p.content} /></div>
      {projects.length > 1 && (() => {
        const n = projects[(i + 1) % projects.length]
        return <ReadNext no={String(((i + 1) % projects.length) + 1).padStart(2, '0')} kicker="View project" title={n.shortTitle} blurb={n.summary} go={() => go(n.slug)} />
      })()}
      {p.links.length > 0 && (
        <p className="links">
          {p.links.map((l) => (
            <a className="btn small" key={l.url} href={l.url} target="_blank" rel="noreferrer">{l.label} ↗</a>
          ))}
        </p>
      )}
    </article>
  )
}

/* ============ CASE STUDIES ============ */
export function Cases({ open }: { open: (slug: string) => void }) {
  return (
    <section id="cases" className="sec">
      <Head no="03" kicker="Thinking" title={<>Case <em>studies</em></>} sprite="film" sub="Product, market and business analysis: the questions asked, how I answered them, and what I'd do next. Each one is a full slide deck." />
      <div className="work-grid cases">
        {caseStudies.map((c, i) => (
          <WorkCard key={c.slug} img={cdn(slideSrc(c.slides, 0), 900)} alt={`Title slide of ${c.title}`} no={String(i + 1).padStart(2, '0')} cat={c.discipline} title={c.title} desc={c.question} tags={c.methods} sprite="film" cta="Open case study" open={() => open(c.slug)} delay={(i % 2) * 90} />
        ))}
      </div>
    </section>
  )
}

export function CaseDetail({ c, go: goTo }: { c: Case; go: (slug: string) => void }) {
  const [i, setI] = useState(0)
  const go = (d: number) => setI((i + d + c.slideCount) % c.slideCount)
  const i0 = caseStudies.findIndex((x) => x.slug === c.slug)
  return (
    <article className="detail" style={{ ['--accent' as string]: c.accent }}>
      <p className="px kicker">CASE STUDY {String(i0 + 1).padStart(2, '0')} · {c.discipline}</p>
      <h2 className="h-mid">{c.title}</h2>
      <p className="question">{c.question}</p>
      <p className="lede">{c.summary}</p>
      <blockquote className="insight"><span className="px">KEY INSIGHT</span>{c.keyInsight}</blockquote>
      <dl className="meta-grid">
        <div><dt className="px">Role</dt><dd>{c.role}</dd></div>
        <div><dt className="px">Nature</dt><dd>{c.nature}</dd></div>
        <div><dt className="px">Format</dt><dd>{c.slideCount}-slide deck{c.deck ? ' · PDF' : ''}</dd></div>
        <div><dt className="px">Discipline</dt><dd>{c.discipline}</dd></div>
      </dl>
      <p className="meta-methods">{c.methods.map((m) => <span className="chip" key={m}>{m}</span>)}</p>
      {c.stats.length > 0 && (
        <div className="metrics">
          {c.stats.map((m) => (
            <div className="stat" key={m.label}>
              <b className="num">{m.value}</b>
              <span>{m.label}</span>
              {m.note && <small>{m.note}</small>}
            </div>
          ))}
        </div>
      )}
      <div className="projector">
        <div className="proj-screen">
          <button type="button" className="proj-nav l" onClick={() => go(-1)} aria-label="Previous slide">◀</button>
          <img src={slideSrc(c.slides, i)} alt={c.slideCaptions[i] ?? `Slide ${i + 1}`} />
          <button type="button" className="proj-nav r" onClick={() => go(1)} aria-label="Next slide">▶</button>
        </div>
        <p className="px proj-cap">SLIDE {i + 1}/{c.slideCount}{c.slideCaptions[i] ? ` · ${c.slideCaptions[i]}` : ''}</p>
        <div className="thumbs">
          {Array.from({ length: c.slideCount }, (_, k) => (
            <button key={k} type="button" className={k === i ? 'on' : ''} onClick={() => setI(k)} aria-label={`Go to slide ${k + 1}`}>
              <img src={slideSrc(c.slides, k)} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      </div>
      <p className="links">
        {c.deck && <a className="btn small" href={c.deck} download>Download the deck (PDF)</a>}
        {c.links.map((l) => (
          <a className="btn small ghost" key={l.url} href={l.url} target="_blank" rel="noreferrer">{l.label} ↗</a>
        ))}
      </p>
      <div className="chapters"><Markdown source={c.content} /></div>
      {caseStudies.length > 1 && (() => {
        const n = caseStudies[(i0 + 1) % caseStudies.length]
        return <ReadNext no={String(((i0 + 1) % caseStudies.length) + 1).padStart(2, '0')} kicker="Open case study" title={n.title} blurb={n.question} go={() => goTo(n.slug)} />
      })()}
    </article>
  )
}

/* ============ FUN CORNER ============ */
function Polaroid({ p, i, z, bump, open }: { p: (typeof photos)[number]; i: number; z: number; bump: () => number; open: () => void }) {
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const [zi, setZi] = useState(z)
  const st = useRef<{ sx: number; sy: number; ox: number; oy: number; moved: boolean } | null>(null)
  const rot = [-4, 3, -2, 5, -5, 2][i % 6]
  const down = (e: React.PointerEvent) => {
    if (e.pointerType === 'touch') return
    ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
    st.current = { sx: e.clientX, sy: e.clientY, ox: pos.x, oy: pos.y, moved: false }
    setZi(bump())
  }
  const move = (e: React.PointerEvent) => {
    const s = st.current
    if (!s) return
    const dx = e.clientX - s.sx
    const dy = e.clientY - s.sy
    if (Math.abs(dx) + Math.abs(dy) > 6) s.moved = true
    if (s.moved) setPos({ x: s.ox + dx, y: s.oy + dy })
  }
  const up = () => {
    const s = st.current
    st.current = null
    if (s && !s.moved) open()
  }
  return (
    <div className="pol-slot" style={{ zIndex: zi }}>
      <button
        type="button"
        className="polaroid dev"
        style={{ ['--rot' as string]: `${rot}deg`, ['--i' as string]: i, transform: `translate(${pos.x}px, ${pos.y}px) rotate(${rot}deg)` }}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onClick={(e) => {
          if (e.detail === 0) open()
        }}
        aria-label={`Open photo: ${p.title}`}
      >
        <span className="tape" />
        <span className="ph" style={{ aspectRatio: `${p.w} / ${p.h}` }}>
          <img src={p.src} alt={p.alt} width={p.w} height={p.h} loading="lazy" draggable={false} />
        </span>
        <span className="hand">{p.title}</span>
      </button>
    </div>
  )
}

export function Fun({ openPhoto, openPost }: { openPhoto: (i: number) => void; openPost: (slug: string) => void }) {
  const [ref, seen] = useInView<HTMLDivElement>(0.15)
  const zc = useRef(10)
  const bump = () => ++zc.current
  return (
    <section id="fun" className="sec wide">
      <Head no="04" kicker="Darkroom" title={<>Fun <em>corner</em></>} sprite="camera" sub="Photos and little notes from outside the CV. Drag the polaroids around, tap one to see it full size." />
      <div ref={ref} className={`wall ${seen ? 'developed' : ''}`}>
        {photos.map((p, i) => (
          <Polaroid key={p.id} p={p} i={i} z={i + 1} bump={bump} open={() => openPhoto(i)} />
        ))}
      </div>
      <Reveal>
        <p className="px kicker"><Pixel name="mail" size={20} /> Journal</p>
        <div className="journal">
          {posts.map((n) => (
            <button key={n.slug} type="button" className={`entry ${n.placeholder ? 'draft' : ''}`} onClick={() => openPost(n.slug)}>
              <span className="emoji" aria-hidden>{n.emoji}</span>
              <span className="px">{n.category}{n.placeholder ? ' · draft' : ''}</span>
              <b>{n.title}</b>
              <small>{formatDate(n.date)}</small>
            </button>
          ))}
        </div>
      </Reveal>
    </section>
  )
}

export function PostDetail({ n }: { n: Post }) {
  return (
    <article className="detail">
      <p className="px kicker">{n.category} · {formatDate(n.date)}</p>
      <h2 className="h-mid">{n.emoji} {n.title}</h2>
      <p className="lede">{n.summary}</p>
      <Markdown source={n.content} />
    </article>
  )
}

/* ============ RESUME ============ */
export function Resume() {
  return (
    <section id="resume" className="sec">
      <Head no="05" kicker="Save point" title={<>The <em>resume</em></>} sprite="floppy" />
      <div className="resume-grid">
        <Reveal className="save-card">
          <Pixel name="floppy" size={96} />
          <h3>Soham_Kamble_CV.pdf</h3>
          <p className="muted">The full CV, one page.</p>
          <a className="btn" href={profile.resumePdf} download>Save data (download)</a>
          <a className="btn ghost" href={profile.resumePdf} target="_blank" rel="noreferrer">Open in new tab</a>
        </Reveal>
        <Reveal className="cv" delay={100}>
          <h3 className="px">Education</h3>
          {education.map((e) => (
            <div key={e.school} className="row"><b>{e.school}</b><i>{e.period}</i><p>{e.degree} · {e.detail} · {languageScore.replace('English proficiency: ', '')}</p></div>
          ))}
          <h3 className="px">Publications &amp; patents</h3>
          {publications.map((p) => (
            <div key={p.title} className="row"><b>{p.title}</b><i>{p.status}</i><p>{p.authors} · {p.venue}</p></div>
          ))}
          <h3 className="px">Work experience</h3>
          {experience.map((x) => (
            <div key={x.org} className="row"><b>{x.org}: {x.role}</b><i>{x.period}</i><p>{x.location}</p><ul>{x.points.map((pt) => <li key={pt}>{pt}</li>)}</ul></div>
          ))}
          <h3 className="px">Positions of responsibility</h3>
          {leadership.map((x) => (
            <div key={x.org} className="row"><b>{x.org}: {x.role}</b><i>{x.period}</i><ul>{x.points.map((pt) => <li key={pt}>{pt}</li>)}</ul></div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}

/* ============ CONTACT ============ */
export function Contact({ toast }: { toast: (t: string, sprite?: string) => void }) {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [sending, setSending] = useState(false)
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm((f) => ({ ...f, [k]: e.target.value }))
  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (sending) return
    const endpoint = import.meta.env.VITE_FORM_ENDPOINT as string | undefined
    if (!endpoint) {
      window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(form.subject || `Portfolio message from ${form.name}`)}&body=${encodeURIComponent(`${form.message}\n\n${form.name} <${form.email}>`)}`
      toast('Opening your mail app…', 'mail')
      return
    }
    setSending(true)
    try {
      const res = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ ...form, _gotcha: '' }) })
      if (!res.ok) throw new Error(String(res.status))
      setForm({ name: '', email: '', subject: '', message: '' })
      toast("Message sent. I'll get back to you soon.", 'heart')
    } catch {
      toast(`Couldn't send. Please email ${contact.email}.`, 'mail')
    } finally {
      setSending(false)
    }
  }
  return (
    <section id="contact" className="sec">
      <Head no="06" kicker="Dawn" title={<>Say <em>hello</em></>} sprite="mail" sub="Interested in technology management and product roles, particularly around AI systems and the games industry." />
      <div className="contact-grid">
        <Reveal className="contact-links">
          <a href={`mailto:${contact.email}`}><Pixel name="mail" size={34} /><span><b className="px">EMAIL</b>{contact.email}</span></a>
          <a href={contact.phoneHref}><Pixel name="phone" size={34} /><span><b className="px">PHONE</b>{contact.phone}</span></a>
          <a href={contact.linkedin} target="_blank" rel="noreferrer"><Pixel name="chat" size={34} /><span><b className="px">LINKEDIN</b>{contact.linkedinLabel}</span></a>
          <a href={contact.github} target="_blank" rel="noreferrer"><Pixel name="pad" size={34} /><span><b className="px">GITHUB</b>{contact.githubLabel}</span></a>
        </Reveal>
        <Reveal delay={100}>
          <form className="form" onSubmit={submit}>
            <label>Your name<input required value={form.name} onChange={set('name')} autoComplete="name" /></label>
            <label>Your email<input required type="email" value={form.email} onChange={set('email')} autoComplete="email" /></label>
            <label>Subject<input value={form.subject} onChange={set('subject')} /></label>
            <label>Message<textarea required rows={5} value={form.message} onChange={set('message')} /></label>
            <button className="btn" type="submit" disabled={sending}>{sending ? 'Sending…' : 'Send message'}</button>
          </form>
        </Reveal>
      </div>
    </section>
  )
}

export function Marquee() {
  const items = skills.flatMap((g) => g.items)
  const row = items.concat(items)
  return (
    <div className="marquee" aria-label="Tools and skills">
      <div className="marquee-track">
        {row.map((t, i) => (
          <span key={i} aria-hidden={i >= items.length ? true : undefined}><Pixel name="star" size={14} /> {t}</span>
        ))}
      </div>
    </div>
  )
}

export function Footer() {
  return (
    <footer className="foot">
      <Pixel name="moon" size={36} />
      <p className="px">© {new Date().getFullYear()} {profile.name} · built with pixels and moonlight</p>
      <p className="px hintf">psst: try the Konami code, click the moon, or pet the cat.</p>
    </footer>
  )
}
