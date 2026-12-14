import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { photos } from './data'
import { beats, chapters } from './fun'
import { Pixel } from './pixel'

// Tsukihime-style visual novel: photos as scenes, a text box, chapters you can jump between.
export function FunStory({ openPhoto }: { openPhoto: (i: number) => void }) {
  const [i, setI] = useState(0)
  const [n, setN] = useState(0)
  const [drawer, setDrawer] = useState(false)
  const [auto, setAuto] = useState(false)
  const [card, setCard] = useState<string | null>(null)
  const stage = useRef<HTMLDivElement>(null)
  const beat = beats[i]
  const chapter = chapters.find((c) => c.id === beat.chapter)!
  const photoIdx = photos.findIndex((p) => p.id === beat.bg)
  const photo = photoIdx >= 0 ? photos[photoIdx] : null
  const firstOfChapter = i === 0 || beats[i - 1].chapter !== beat.chapter
  const lastOfChapter = i === beats.length - 1 || beats[i + 1].chapter !== beat.chapter
  const nextChapter = chapters.find((c, k) => k > chapters.indexOf(chapter) && !c.locked)
  const done = n >= beat.text.length
  const reduce = useMemo(() => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches, [])

  // typewriter
  useEffect(() => {
    setN(reduce ? beat.text.length : 0)
    if (reduce) return
    const t = window.setInterval(() => setN((c) => (c >= beat.text.length ? c : c + 1)), 20)
    return () => window.clearInterval(t)
  }, [i, beat.text, reduce])

  // chapter title card
  useEffect(() => {
    if (!firstOfChapter) return
    setCard(chapter.id)
    const t = window.setTimeout(() => setCard(null), 1700)
    return () => window.clearTimeout(t)
  }, [i, firstOfChapter, chapter.id])

  const go = useCallback((d: number) => setI((x) => Math.min(beats.length - 1, Math.max(0, x + d))), [])
  const jump = (id: string) => { const k = beats.findIndex((b) => b.chapter === id); if (k >= 0) { setI(k); setDrawer(false); setAuto(false) } }
  const advance = useCallback(() => {
    if (card) return setCard(null)
    if (!done) return setN(beat.text.length)
    if (!lastOfChapter) go(1)
  }, [card, done, beat.text.length, lastOfChapter, go])

  // auto-play
  useEffect(() => {
    if (!auto || !done || lastOfChapter) { if (auto && done && lastOfChapter) setAuto(false); return }
    const t = window.setTimeout(() => go(1), 1700 + beat.text.length * 22)
    return () => window.clearTimeout(t)
  }, [auto, done, lastOfChapter, go, beat.text.length])

  const key = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'Enter') { e.preventDefault(); advance() }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1) }
  }

  return (
    <div className="fun">
      <div ref={stage} className={`vstage${photo ? ' photo' : ' night'}`} tabIndex={0} onKeyDown={key} role="group" aria-label="Fun Corner story. Use the arrow keys or click to continue.">
        {/* backdrop (photo scenes show it above the text box, never behind it) */}
        <div className="vs-view">
        <div className="vs-bg" key={beat.bg}>
          {photo ? (
            <>
              <img className="vs-blur" src={photo.src} alt="" aria-hidden />
              <img className="vs-img" src={photo.src} alt={photo.alt} width={photo.w} height={photo.h} />
            </>
          ) : (
            <div className="vs-night"><Pixel name="moon" size={160} /></div>
          )}
        </div>
        <div className="vs-bars" aria-hidden><i /><i /></div>
        </div>

        <div className="vs-top px">
          <span className="vs-ch"><b>{chapter.no}</b> {chapter.title}</span>
          <span className="vs-btns">
            {photo && <button type="button" onClick={() => openPhoto(photoIdx)}>View original</button>}
            <button type="button" className={auto ? 'on' : ''} onClick={() => setAuto((a) => !a)} aria-pressed={auto}>Auto</button>
            <button type="button" onClick={() => setDrawer((d) => !d)} aria-expanded={drawer}>Chapters</button>
          </span>
        </div>

        {/* click layer */}
        <button type="button" className="vs-click" onClick={advance} aria-label="Continue" />

        {/* dialogue */}
        <div className="vs-box">
          <span className="vs-name px">{beat.speaker ?? (photo ? photo.title : 'Soham')}</span>
          <p className="vs-text" aria-live="polite">{beat.text.slice(0, n)}<span className="vn-ghost">{beat.text.slice(n)}</span></p>
          <div className="vs-foot px">
            <span>{i + 1} / {beats.length}</span>
            {!lastOfChapter && <span className={`vn-next${done ? ' on' : ''}`}>▼</span>}
          </div>
          {lastOfChapter && done && (
            <ul className="vs-choices">
              {nextChapter && <li><button type="button" onClick={() => jump(nextChapter.id)}><span className="px">Next</span> {nextChapter.title}</button></li>}
              <li><button type="button" onClick={() => setDrawer(true)}><span className="px">Open</span> the chapter list</button></li>
              <li><button type="button" onClick={() => { setI(0); setAuto(false) }}><span className="px">Back</span> to the start</button></li>
            </ul>
          )}
        </div>

        {/* chapter title card */}
        {card && (
          <div className="vs-card" onClick={() => setCard(null)}>
            <span className="px">{chapter.tag} · chapter {chapter.no}</span>
            <b>{chapter.title}</b>
          </div>
        )}

        {/* chapter drawer */}
        <aside className={`vs-drawer${drawer ? ' open' : ''}`} aria-hidden={!drawer}>
          <p className="px">Chapters</p>
          <ul>
            {chapters.map((c, k) => (
              <li key={c.id} style={{ ['--k' as string]: k }}>
                <button type="button" disabled={c.locked} className={c.id === chapter.id ? 'on' : ''} onClick={() => jump(c.id)} tabIndex={drawer ? 0 : -1}>
                  <span className="px">{c.no}</span>
                  <b>{c.title}</b>
                  <i className="px">{c.locked ? 'Locked · coming soon' : c.tag}</i>
                </button>
              </li>
            ))}
          </ul>
        </aside>
      </div>

      {/* film strip of the photos */}
      <div className="vs-strip" role="list" aria-label="Photo scenes">
        {photos.map((p, k) => p.id === 'about' ? null : (
          <button key={p.id} type="button" role="listitem" className={beat.bg === p.id ? 'on' : ''} onClick={() => { const b = beats.findIndex((x) => x.bg === p.id); if (b >= 0) { setI(b); setAuto(false) } else openPhoto(k) }} aria-label={`Show photo: ${p.title}`}>
            <img src={p.src} alt="" width={p.w} height={p.h} loading="lazy" />
          </button>
        ))}
      </div>
    </div>
  )
}
