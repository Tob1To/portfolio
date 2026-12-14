import { useRef, useState } from 'react'
import { contact, education, experience, highlights, languageScore, leadership, profile, publications, skills } from '@/data/profile'
import { caseStudies, cdn, projects, slideSrc } from '@/lib/content'
import { Markdown } from '@/components/site/Markdown'
import { ProjectDiagram } from '@/components/site/Diagrams'
import { blogSource, formatPostDate, useBlogPosts } from './blog'
import { certificates, facts, hats, projectSprite } from './data'
import { Lightbox } from './Overlays'
import { useCountUp, useInView } from './hooks'
import { FunStory } from './Fun'
import { Arcana, Warp, tiltHandlers } from './Flair'
import { ProjectArt, hasArt } from './ProjectArt'
import { Cipher, Constellation, Dialogue, IndexList, Uv } from './Extras'
import { KeyPickup } from './keys'
import { Pixel } from './pixel'

const VN_LINES = [
  "I'm Soham, an Electronics and Communication Engineering student at IIIT Naya Raipur.",
  "I'm into AI, engineering, research and product thinking.",
  'I like building things that are actually useful.',
  'Interested in technology management and product roles, particularly around AI systems and the games industry.',
  'Keep scrolling. Something happens at midnight.',
]

type Project = (typeof projects)[number]
type Case = (typeof caseStudies)[number]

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
      <span className="bg-no" aria-hidden>{no}</span>
      <Arcana no={no} />
      <KeyPickup id={no} />
      <Uv id={no} />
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
  const [tab, setTab] = useState<'profile' | 'hats' | 'toolbox' | 'traces' | 'highlights'>('profile')
  const tabs = [
    { id: 'profile', label: 'Profile', sprite: 'star' },
    { id: 'hats', label: 'Four hats', sprite: 'helmet' },
    { id: 'toolbox', label: 'Toolbox', sprite: 'pad' },
    { id: 'traces', label: 'Traces', sprite: 'clock' },
    { id: 'highlights', label: 'Highlights', sprite: 'heart' },
  ] as const
  return (
    <section id="about" className="sec">
      <Head no="01" kicker="Status" title={<>About <em>me</em></>} sprite="star" />
      <div className="profile">
        <Reveal className="pf-card">
          <button type="button" className="pf-photo" onClick={() => onPhoto('about')} aria-label="Open portrait photo">
            <img src="/img/about/soham.jpg" alt="Soham smiling, wearing round glasses and a striped shirt with headphones around his neck" width={400} height={400} loading="lazy" />
            <i className="pf-scan" aria-hidden />
            <span className="pf-tag px">ID · 2027</span>
          </button>
          <p className="pf-name">{profile.name}</p>
          <p className="px pf-sub">Electronics &amp; Communication · IIIT Naya Raipur</p>
          <ul className="pf-chips">
            {hats.map((x) => <li key={x.k} className="px"><Pixel name={x.sprite} size={16} /> {x.k}</li>)}
          </ul>
          <dl className="pf-mini">
            <div><dt className="px">Base</dt><dd>{profile.location}</dd></div>
            <div><dt className="px">Batch</dt><dd>{education[0].period}</dd></div>
            <div><dt className="px">Focus</dt><dd>AI · engineering · product</dd></div>
          </dl>
        </Reveal>

        <Reveal className="pf-panel" delay={100}>
          <div className="pf-tabs" role="tablist" aria-label="Profile sections">
            {tabs.map((t, i) => (
              <button key={t.id} type="button" role="tab" aria-selected={tab === t.id} className={tab === t.id ? 'on' : ''} onClick={() => setTab(t.id)}>
                <span className="px pf-i">{String(i + 1).padStart(2, '0')}</span>
                <Pixel name={t.sprite} size={20} />
                <span className="px">{t.label}</span>
              </button>
            ))}
          </div>
          <div className="pf-body" key={tab} role="tabpanel">
            {tab === 'profile' && (
              <>
                <dl className="pf-table">
                  <dt className="px">Name</dt><dd>{profile.name}</dd>
                  <dt className="px">Class</dt><dd>{education[0].degree}</dd>
                  <dt className="px">Campus</dt><dd>IIIT Naya Raipur · {education[0].period}</dd>
                  <dt className="px">GPA</dt><dd>{education[0].detail.replace('CGPA: ', '')} · {languageScore.replace('English proficiency: ', '')}</dd>
                  <dt className="px">Base</dt><dd>{profile.location}</dd>
                </dl>
                <p className="lede">I'm Soham, an Electronics and Communication Engineering student at IIIT Naya Raipur. I'm into AI, engineering, research and product thinking, and I like building things that are actually useful. Sometimes that's a helmet that won't let a bike start. Sometimes it's a slide deck explaining why a product page undersells.</p>
                <p className="muted">{profile.summary}</p>
              </>
            )}
            {tab === 'hats' && (
              <div className="hats-in">
                <div className="hat-tabs" role="tablist">
                  {hats.map((x, i) => (
                    <button key={x.k} type="button" role="tab" aria-selected={hat === i} className={hat === i ? 'on' : ''} onClick={() => setHat(i)}>
                      <Pixel name={x.sprite} size={26} />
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
              </div>
            )}
            {tab === 'toolbox' && (
              <div className="toolbox">
                {skills.map((s) => (
                  <div key={s.group}>
                    <h4 className="px">{s.group}</h4>
                    <p>{s.items.map((it) => <span className="chip" key={it}>{it}</span>)}</p>
                  </div>
                ))}
              </div>
            )}
            {tab === 'traces' && (
              <ol className="timeline">
                {timeline.map((t) => (
                  <li key={t.what}>
                    <span className="when px">{t.when}</span>
                    <b>{t.what}</b>
                    <small>{t.detail}</small>
                  </li>
                ))}
              </ol>
            )}
            {tab === 'highlights' && (
              <>
                <div className="stats">
                  {highlights.map((x) => <Stat key={x.label} {...x} run />)}
                </div>
                <ul className="notes">
                  {facts.map((f, i) => (
                    <li key={f.text} style={{ ['--r' as string]: `${i % 2 ? 1.2 : -1.2}deg` }}>
                      <Pixel name={f.sprite} size={30} />
                      <span>{f.text}</span>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </Reveal>
      </div>

      <Reveal>
        <Dialogue portrait="/img/about/soham.jpg" lines={VN_LINES} />
      </Reveal>
    </section>
  )
}

/* ============ PROJECTS ============ */
function WorkCard({ art, img, alt, no, cat, title, desc, tags, sprite, cta, open, delay }: { art?: React.ReactNode; img?: string; alt: string; no: string; cat: string; title: string; desc: string; tags: string[]; sprite: string; cta: string; open: () => void; delay: number }) {
  return (
    <Reveal delay={delay}>
      <button type="button" className="work" onClick={open} aria-label={`${cta}: ${title}`} {...tiltHandlers()}>
        <span className="work-img">
          {art ?? (img ? <img src={img} alt={alt} loading="lazy" draggable={false} /> : null)}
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
  const [view, setView] = useState<'grid' | 'index'>('grid')
  return (
    <section id="projects" className="sec">
      <Head no="02" kicker="Work" title={<>Selected <em>projects</em></>} sprite="helmet" sub="Technical work: things built, tested, simulated or researched." />
      <div className="view-toggle px" role="group" aria-label="Project view">
        <button type="button" className={view === 'grid' ? 'on' : ''} onClick={() => setView('grid')}>Cards</button>
        <button type="button" className={view === 'index' ? 'on' : ''} onClick={() => setView('index')}>Index</button>
      </div>
      {view === 'grid' ? (
        <div className="work-grid">
          {projects.map((p, i) => (
            <WorkCard key={p.slug} art={hasArt(p.slug) ? <ProjectArt slug={p.slug} /> : undefined} img={p.cover ? cdn(p.cover, 900) : undefined} alt={p.coverCaption ?? p.title} no={String(i + 1).padStart(2, '0')} cat={p.category} title={p.shortTitle} desc={p.summary} tags={p.tags} sprite={projectSprite[p.slug] ?? 'star'} cta="View project" open={() => open(p.slug)} delay={(i % 2) * 90} />
          ))}
        </div>
      ) : (
        <IndexList open={open} items={projects.map((p, i) => ({ slug: p.slug, no: String(i + 1).padStart(2, '0'), title: p.shortTitle, cat: p.category, img: p.cover ? cdn(p.cover, 900) : undefined }))} />
      )}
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
      {hasArt(p.slug) ? (
        <figure className="cover art-cover">
          <ProjectArt slug={p.slug} />
          <figcaption>{p.coverCaption ?? 'Illustration of the concept.'}</figcaption>
        </figure>
      ) : p.cover && (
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
      <Constellation seed={p.slug} labels={p.tags} caption="Tools and ideas behind this project, drawn as a star map" />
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
  const row = useRef<HTMLDivElement>(null)
  const move = (d: number) => row.current?.scrollBy({ left: d * Math.min(600, window.innerWidth * 0.8), behavior: 'smooth' })
  return (
    <section id="cases" className="sec">
      <Head no="03" kicker="Thinking" title={<>Case <em>studies</em></>} sprite="film" sub="Product, market and business analysis: the questions asked, how I answered them, and what I'd do next. Each one comes with its slides or the full document. Hop on and ride along." />
      <div className="train-ctrl px">
        <button type="button" onClick={() => move(-1)} aria-label="Previous carriage">←</button>
        <span>Drag or scroll sideways</span>
        <button type="button" onClick={() => move(1)} aria-label="Next carriage">→</button>
      </div>
      <div ref={row} className="work-grid cases train" tabIndex={0} aria-label="Case studies, scroll sideways">
        {caseStudies.map((c, i) => (
          <WorkCard key={c.slug} img={cdn(slideSrc(c.slides, 0), 900)} alt={`Title slide of ${c.title}`} no={String(i + 1).padStart(2, '0')} cat={c.discipline} title={c.title} desc={c.question} tags={c.methods} sprite="film" cta="Open case study" open={() => open(c.slug)} delay={0} />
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
        <div><dt className="px">Format</dt><dd>{c.format ?? `${c.slideCount}-slide deck`}{c.deck ? ' · PDF' : ''}</dd></div>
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
          <img className={c.format ? 'zoom' : undefined} onClick={c.format ? () => window.open(slideSrc(c.slides, i), '_blank', 'noopener') : undefined} src={slideSrc(c.slides, i)} alt={c.slideCaptions[i] ?? `Slide ${i + 1}`} title={c.format ? 'Click to open full size' : undefined} />
          <button type="button" className="proj-nav r" onClick={() => go(1)} aria-label="Next slide">▶</button>
        </div>
        <p className="px proj-cap">{c.format ? 'SPREAD' : 'SLIDE'} {i + 1}/{c.slideCount}{c.slideCaptions[i] ? ` · ${c.slideCaptions[i]}` : ''}</p>
        <div className="thumbs">
          {Array.from({ length: c.slideCount }, (_, k) => (
            <button key={k} type="button" className={k === i ? 'on' : ''} onClick={() => setI(k)} aria-label={`Go to slide ${k + 1}`}>
              <img src={slideSrc(c.slides, k)} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      </div>
      <p className="links">
        {c.deck && <a className="btn small" href={c.deck} download>{c.format ? 'Download the document (PDF)' : 'Download the deck (PDF)'}</a>}
        {c.links.map((l) => (
          <a className="btn small ghost" key={l.url} href={l.url} target="_blank" rel="noreferrer">{l.label} ↗</a>
        ))}
      </p>
      <Constellation seed={c.slug} labels={c.methods} caption="Methods used in this case study, drawn as a star map" />
      <div className="chapters"><Markdown source={c.content} /></div>
      {caseStudies.length > 1 && (() => {
        const n = caseStudies[(i0 + 1) % caseStudies.length]
        return <ReadNext no={String(((i0 + 1) % caseStudies.length) + 1).padStart(2, '0')} kicker="Open case study" title={n.title} blurb={n.question} go={() => goTo(n.slug)} />
      })()}
    </article>
  )
}

/* ============ BLOG ============ */
export function Blog() {
  const [ref, seen] = useInView<HTMLDivElement>(0.1)
  const { posts, state } = useBlogPosts()
  return (
    <section id="blog" className="sec">
      <Head no="05" kicker="Writing" title={<>The <em>blog</em></>} sprite="pad" sub={blogSource ? `Notes and write-ups, pulled live from ${blogSource.name}.` : 'Notes and write-ups. The first posts are on their way.'} />
      <div ref={ref} className={`blog-list ${seen ? 'in' : ''}`}>
        {state === 'loading' && [0, 1, 2].map((i) => <div key={i} className="post skel" aria-hidden />)}
        {posts.map((p, i) => (
          <a key={p.url} className="post" href={p.url} target="_blank" rel="noopener noreferrer" style={{ ['--i' as string]: i }}>
            <span className="post-date px">{formatPostDate(p.date)}{p.minutes ? ` · ${p.minutes} min read` : ''}</span>
            <span className="post-body">
              <span className="post-title">{p.title}</span>
              {p.excerpt && <span className="post-excerpt">{p.excerpt}</span>}
              {p.tags.length > 0 && <span className="work-tags">{p.tags.slice(0, 4).map((t) => <span className="chip" key={t}>{t}</span>)}</span>}
            </span>
            {p.cover ? <img className="post-cover" src={p.cover} alt="" loading="lazy" /> : <span className="post-cover none"><Pixel name="pad" size={40} /></span>}
            <span className="post-go px">Read on {blogSource?.name} ↗</span>
          </a>
        ))}
        {(state === 'empty' || state === 'error') && (
          <div className="post empty">
            <span className="post-title">{state === 'error' ? 'Could not load the posts right now.' : 'Writing soon.'}</span>
            <span className="post-excerpt">{state === 'error' && blogSource ? <>You can read them directly on <a href={blogSource.url} target="_blank" rel="noopener noreferrer">{blogSource.name}</a>.</> : 'The first posts will show up here as soon as they are published.'}</span>
          </div>
        )}
      </div>
      {blogSource && (
        <p className="blog-all"><a className="px" href={blogSource.url} target="_blank" rel="noopener noreferrer">All posts on {blogSource.name} →</a></p>
      )}
    </section>
  )
}

/* ============ FUN CORNER ============ */
export function Fun({ openPhoto }: { openPhoto: (i: number) => void }) {
  return (
    <section id="fun" className="sec wide">
      <Head no="04" kicker="After hours" title={<>Fun <em>corner</em></>} sprite="camera" sub="The person behind the portfolio, told as a small visual novel. Click or press the arrow keys to turn the page." />
      <FunStory openPhoto={openPhoto} />
      <Reveal><Warp openPhoto={openPhoto} /></Reveal>
    </section>
  )
}

/* ============ RESUME ============ */
export function Resume() {
  const [cert, setCert] = useState<number | null>(null)
  return (
    <section id="resume" className="sec">
      <Head no="06" kicker="Save point" title={<>The <em>resume</em></>} sprite="floppy" />
      <div className="resume-grid">
        <Reveal className="pass">
          <div className="pass-main">
            <p className="px pass-top"><Pixel name="train" size={22} /> Rail pass · No. 2027</p>
            <dl>
              <div><dt className="px">Passenger</dt><dd>{profile.name}</dd></div>
              <div><dt className="px">From</dt><dd>IIIT Naya Raipur</dd></div>
              <div><dt className="px">Class</dt><dd>B.Tech, ECE · {education[0].period}</dd></div>
              <div><dt className="px">Next stop</dt><dd>Technology and product roles</dd></div>
            </dl>
          </div>
          <div className="pass-stub">
            <Pixel name="floppy" size={56} />
            <a className="btn" href={profile.resumePdf} download>Download CV</a>
            <a className="btn ghost" href={profile.resumePdf} target="_blank" rel="noreferrer">Open in new tab</a>
          </div>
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
      <Reveal className="certs">
        <h3 className="px certs-h"><Pixel name="star" size={18} /> Certificates &amp; recognition</h3>
        <ul className="cert-grid">
          {certificates.map((c, i) => (
            <li key={c.id}>
              <button type="button" className="cert" onClick={() => setCert(i)} aria-label={`Open certificate: ${c.title}`}>
                <span className="cert-img"><img src={c.src} alt={c.alt} width={c.w} height={c.h} loading="lazy" /></span>
                <span className="px cert-kind">{c.kind} · {c.date}</span>
                <b className="cert-title">{c.title}</b>
                <span className="cert-issuer">{c.issuer}</span>
                <span className="cert-line">{c.line}</span>
              </button>
            </li>
          ))}
        </ul>
      </Reveal>
      {cert !== null && <Lightbox items={certificates} index={cert} onIndex={setCert} onClose={() => setCert(null)} />}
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
      <Head no="07" kicker="Dawn" title={<>Say <em>hello</em></>} sprite="mail" sub="Interested in technology management and product roles, particularly around AI systems and the games industry." />
      <div className="contact-grid">
        <Reveal className="contact-links">
          <a href={`mailto:${contact.email}`}><Pixel name="mail" size={34} /><span><b className="px">EMAIL</b>{contact.email}</span></a>
          <a href={contact.phoneHref}><Pixel name="phone" size={34} /><span><b className="px">PHONE</b>{contact.phone}</span></a>
          <a href={contact.linkedin} target="_blank" rel="noreferrer"><Pixel name="chat" size={34} /><span><b className="px">LINKEDIN</b>{contact.linkedinLabel}</span></a>
          <a href={contact.github} target="_blank" rel="noreferrer"><Pixel name="pad" size={34} /><span><b className="px">GITHUB</b>{contact.githubLabel}</span></a>
          <button type="button" className="copy-mail px" onClick={() => { void navigator.clipboard?.writeText(contact.email).then(() => toast('Email copied')).catch(() => toast('Could not copy. Select it instead.')) }}>Copy email address</button>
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
      <p className="px hintf">psst: try the Konami code, click the moon, or press U for blacklight.</p>
      <Cipher />
    </footer>
  )
}
