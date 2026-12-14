import { useState } from 'react'
import { contact } from '@/data/profile'
import { Icon } from '../icons'
import { useXP } from '../store'
import { MenuBar } from '../ui'
import { useWin } from '../Window'

export function ContactApp() {
  const xp = useXP()
  const win = useWin()
  const [sending, setSending] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const submit = async (e?: React.FormEvent) => {
    e?.preventDefault()
    if (sending) return
    const el = (e?.currentTarget as HTMLFormElement | undefined) ?? document.querySelector<HTMLFormElement>(`[data-win="${win.id}"] form`)
    if (el && !el.reportValidity()) return
    setSending(true)
    try {
      // Set VITE_FORM_ENDPOINT (e.g. https://formspree.io/f/xxxx) in Vercel to send mail from the form.
      // Without it, the message opens in the visitor's own mail app instead, so nothing is lost.
      const endpoint = import.meta.env.VITE_FORM_ENDPOINT as string | undefined
      if (!endpoint) {
        window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(form.subject || `Portfolio message from ${form.name}`)}&body=${encodeURIComponent(`${form.message}\n\n${form.name} <${form.email}>`)}`
        return
      }
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...form, _gotcha: '' }),
      })
      if (!res.ok) throw new Error(String(res.status))
      setForm({ name: '', email: '', subject: '', message: '' })
      xp.msgBox({ title: 'Outlook Express', icon: 'info', text: "Your message has been sent.\n\nThanks for reaching out. I'll get back to you as soon as I can." })
    } catch {
      xp.msgBox({
        title: 'Outlook Express',
        icon: 'error',
        text: `The message could not be sent. Your text is still here.\n\nYou can also email me directly at ${contact.email}.`,
        buttons: [{ label: 'Open mail app', primary: true, run: () => { window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(form.message)}` } }, { label: 'Close' }],
      })
    } finally {
      setSending(false)
    }
  }

  return (
    <>
      <MenuBar
        menus={[
          { label: 'File', items: [{ label: 'Send Message', disabled: sending, onClick: () => submit() }, { sep: true }, { label: 'Close', onClick: () => xp.close(win.id) }] },
          { label: 'Edit', items: [{ label: 'Clear message', onClick: () => setForm((f) => ({ ...f, subject: '', message: '' })) }] },
          { label: 'Help', items: [{ label: 'Email Soham directly', onClick: () => (window.location.href = `mailto:${contact.email}`) }] },
        ]}
      />
      <div className="toolbar">
        <button type="submit" form={`oe-${win.id}`} className="oe-send" disabled={sending}>
          <Icon name="mail" size={28} />
          {sending ? 'Sending…' : 'Send'}
        </button>
        <span className="tsep" />
        <a className="oe-send" href={`mailto:${contact.email}`} style={{ textDecoration: 'none', color: 'inherit' }} data-tip="Open your own mail app instead">
          <Icon name="msn" size={28} />
          Mail app
        </a>
      </div>
      <div className="oe">
        <aside className="oe-side" aria-label="Contacts">
          <h4>Contacts</h4>
          <div className="oe-contact xp-scroll">
            <div className="who">
              <span className="dot" /> Soham Kamble
            </div>
            <small>Online · interested in technology management and product roles, particularly around AI systems and the games industry.</small>
            <a href={`mailto:${contact.email}`}><Icon name="mail" size={16} /> {contact.email}</a>
            <a href={contact.phoneHref}><Icon name="msn" size={16} /> {contact.phone}</a>
            <a href={contact.linkedin} target="_blank" rel="noreferrer"><Icon name="ie" size={16} /> LinkedIn</a>
            <a href={contact.github} target="_blank" rel="noreferrer"><Icon name="ie" size={16} /> GitHub</a>
          </div>
        </aside>
        <div className="oe-main">
          <form id={`oe-${win.id}`} className="oe-form" onSubmit={submit} name="contact">
            <div className="hp" aria-hidden>
              <label>
                Don't fill this out: <input name="bot-field" tabIndex={-1} autoComplete="off" />
              </label>
            </div>
            <div className="oe-fields">
              <label>To:</label>
              <div className="to">
                <Icon name="me" size={16} /> Soham Kamble &lt;{contact.email}&gt;
              </div>
              <label htmlFor={`n-${win.id}`}>Your name:</label>
              <input id={`n-${win.id}`} className="xp-input" name="name" required value={form.name} onChange={set('name')} autoComplete="name" />
              <label htmlFor={`e-${win.id}`}>Your email:</label>
              <input id={`e-${win.id}`} className="xp-input" type="email" name="email" required value={form.email} onChange={set('email')} autoComplete="email" />
              <label htmlFor={`s-${win.id}`}>Subject:</label>
              <input id={`s-${win.id}`} className="xp-input" name="subject" value={form.subject} onChange={set('subject')} />
            </div>
            <textarea className="oe-body xp-scroll" name="message" required placeholder="Have a question or want to work together? Drop me a message." aria-label="Message" value={form.message} onChange={set('message')} />
          </form>
        </div>
      </div>
      <div className="statusbar">
        <div>Fields marked by your browser as required must be filled in.</div>
        <div>Working Online</div>
      </div>
    </>
  )
}
