import { useEffect, useRef, useState } from 'react'
import { formatDate, posts } from '@/lib/content'
import { mdToText } from '@/lib/text'
import { contact, profile } from '@/data/profile'
import { useXP } from '../store'
import { MenuBar } from '../ui'
import { useWin } from '../Window'

const README = `README.TXT  -  SOHAM-PC
============================================================

Hi, I'm Soham.

This little computer is my portfolio. Everything on it is real:
the projects I built, the case studies I wrote, my resume, and a
few things that aren't on a CV.

WHERE THINGS ARE
  About Me ........ who I am, in a few tabs
  Projects ........ engineering, AI and research work
  Case Studies .... product and market research, with slides
  Resume.pdf ...... view it here or download the PDF
  Fun Corner ...... photos, notes and a couple of games
  Contact Me ...... write to me from Outlook Express

TIPS
  * Double-click an icon to open it (a single tap on a phone).
  * Drag windows by their title bars. Resize from the edges.
  * Right-click the desktop for a few options.
  * Start > Run... understands names like "projects" and "resume".
  * Command Prompt understands "help".
  * The speaker in the tray turns on system sounds. They start muted.
  * Control Panel > Display changes the wallpaper.

A FEW SECRETS
  Not telling. But the Recycle Bin has stories, and the keyboard
  remembers an old cheat code.

${profile.name}
${contact.email}
`

export function NotepadApp() {
  const win = useWin()
  const xp = useXP()
  const p = win.props as { kind: 'post' | 'readme' | 'blank'; slug?: string }
  const post = p.kind === 'post' ? posts.find((x) => x.slug === p.slug) : undefined

  const initial =
    p.kind === 'readme'
      ? README
      : post
        ? `${post.title}\n${'='.repeat(Math.min(post.title.length, 60))}\n${post.category}  ·  ${formatDate(post.date)}\n\n${mdToText(post.content)}\n`
        : ''
  const name = p.kind === 'readme' ? 'readme.txt' : post ? `${post.slug}.txt` : 'Untitled'

  const [text, setText] = useState(initial)
  const [wrap, setWrap] = useState(p.kind !== 'readme')
  const [status, setStatus] = useState(true)
  const [pos, setPos] = useState({ ln: 1, col: 1 })
  const ta = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    xp.setMeta(win.id, { title: `${name} - Notepad`, icon: 'notepad' })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const upd = () => {
    const el = ta.current
    if (!el) return
    const before = el.value.slice(0, el.selectionStart)
    const lines = before.split('\n')
    setPos({ ln: lines.length, col: lines[lines.length - 1].length + 1 })
  }

  const save = () => {
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = name.endsWith('.txt') ? name : `${name}.txt`
    document.body.appendChild(a)
    a.click()
    a.remove()
    setTimeout(() => URL.revokeObjectURL(a.href), 2000)
  }

  return (
    <>
      <MenuBar
        menus={[
          {
            label: 'File',
            items: [
              { label: 'New', onClick: () => setText('') },
              { label: 'Save As...', onClick: save },
              { sep: true },
              { label: 'Exit', onClick: () => xp.close(win.id) },
            ],
          },
          {
            label: 'Edit',
            items: [
              { label: 'Select All', onClick: () => ta.current?.select() },
              {
                label: 'Time/Date',
                onClick: () => {
                  const d = new Date()
                  setText((t) => `${t}${d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })} ${d.toLocaleDateString()}`)
                },
              },
            ],
          },
          { label: 'Format', items: [{ label: 'Word Wrap', checked: wrap, onClick: () => setWrap((w) => !w) }] },
          { label: 'View', items: [{ label: 'Status Bar', checked: status, onClick: () => setStatus((s) => !s) }] },
          {
            label: 'Help',
            items: [
              {
                label: 'About Notepad',
                onClick: () => xp.msgBox({ title: 'About Notepad', icon: 'info', text: 'Notepad, SOHAM-PC edition.\n\nIt is plain text and it is editable, but nothing you type is kept. Use File > Save As to download it.' }),
              },
            ],
          },
        ]}
      />
      <textarea
        ref={ta}
        className={`np xp-scroll ${wrap ? 'wrap' : ''}`}
        value={text}
        spellCheck={false}
        onChange={(e) => setText(e.target.value)}
        onKeyUp={upd}
        onClick={upd}
        aria-label={`${name} contents`}
      />
      {status && (
        <div className="statusbar">
          <div style={{ flex: 1 }} />
          <div>
            Ln {pos.ln}, Col {pos.col}
          </div>
        </div>
      )}
    </>
  )
}
