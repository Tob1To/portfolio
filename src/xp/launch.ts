// One registry of "things you can open", shared by desktop icons, the Start menu, Run and the command prompt.
import { profile } from '@/data/profile'
import type { IconName } from './icons'
import type { XPApi } from './store'

export interface Launchable {
  id: string
  label: string
  icon: IconName
  tip: string
  aliases: string[]
  open: (xp: XPApi) => void
}

const explorer = (xp: XPApi, path: string) => xp.openApp('explorer', { path }, { key: `explorer:${path}`, title: path === 'My Computer' ? 'My Computer' : undefined })

export const LAUNCH: Launchable[] = [
  { id: 'computer', label: 'My Computer', icon: 'computer', tip: 'Where everything on SOHAM-PC lives.', aliases: ['my computer', 'mycomputer', 'computer', 'explorer', 'explorer.exe'], open: (xp) => explorer(xp, 'My Computer') },
  { id: 'about', label: 'About Me', icon: 'me', tip: 'Who is Soham? Open to find out.', aliases: ['about', 'about me', 'me', 'sysdm.cpl', 'system'], open: (xp) => xp.openApp('about', {}, { key: 'about' }) },
  { id: 'projects', label: 'Projects', icon: 'folder-proj', tip: "Things I've built, tested and simulated.", aliases: ['projects', 'project', 'c:\\projects'], open: (xp) => explorer(xp, 'C:\\Projects') },
  { id: 'cases', label: 'Case Studies', icon: 'folder-case', tip: 'Product and market problems, taken apart.', aliases: ['case studies', 'casestudies', 'case-studies', 'cases', 'c:\\case studies'], open: (xp) => explorer(xp, 'C:\\Case Studies') },
  { id: 'resume', label: 'Resume.pdf', icon: 'pdf', tip: 'The one-page version. Download included.', aliases: ['resume', 'resume.pdf', 'cv', 'soham_kamble_cv.pdf'], open: (xp) => xp.openApp('resume', {}, { key: 'resume' }) },
  { id: 'fun', label: 'Fun Corner', icon: 'folder-pics', tip: 'Photos, notes and a little fun. Mind the mines.', aliases: ['fun corner', 'funcorner', 'fun', 'c:\\fun corner'], open: (xp) => explorer(xp, 'C:\\Fun Corner') },
  { id: 'pictures', label: 'My Pictures', icon: 'folder-pics', tip: 'The Fun Corner photographs.', aliases: ['pictures', 'my pictures', 'photos'], open: (xp) => explorer(xp, 'C:\\Fun Corner\\Pictures') },
  { id: 'docs', label: 'My Documents', icon: 'folder-docs', tip: 'Resume and case-study decks.', aliases: ['my documents', 'documents', 'docs', 'c:\\my documents'], open: (xp) => explorer(xp, 'C:\\My Documents') },
  { id: 'contact', label: 'Contact Me', icon: 'mail', tip: 'Outlook Express. Say hello.', aliases: ['contact', 'contact me', 'mail', 'email', 'outlook', 'msimn', 'msimn.exe', 'outlook express'], open: (xp) => xp.openApp('contact', {}, { key: 'contact' }) },
  { id: 'readme', label: 'readme.txt', icon: 'txt', tip: 'A short welcome note. Read me first.', aliases: ['readme', 'readme.txt', 'help'], open: (xp) => xp.openApp('notepad', { kind: 'readme' }, { key: 'notepad:readme' }) },
  { id: 'notepad', label: 'Notepad', icon: 'notepad', tip: 'Plain text.', aliases: ['notepad', 'notepad.exe'], open: (xp) => xp.openApp('notepad', { kind: 'blank' }, { key: `notepad:blank:${Date.now()}` }) },
  { id: 'paint', label: 'Paint', icon: 'paint', tip: 'Draw something.', aliases: ['paint', 'mspaint', 'mspaint.exe'], open: (xp) => xp.openApp('paint', {}, { key: 'paint' }) },
  { id: 'cmd', label: 'Command Prompt', icon: 'cmd', tip: 'Type "help".', aliases: ['cmd', 'cmd.exe', 'command prompt', 'command'], open: (xp) => xp.openApp('cmd', {}, { key: 'cmd' }) },
  { id: 'mines', label: 'Minesweeper', icon: 'mine', tip: 'Do not click the mines.', aliases: ['minesweeper', 'winmine', 'winmine.exe', 'mines'], open: (xp) => xp.openApp('mines', {}, { key: 'mines' }) },
  { id: 'search', label: 'Search', icon: 'search', tip: 'Find anything on this computer.', aliases: ['search', 'find'], open: (xp) => xp.openApp('search', {}, { key: 'search' }) },
  { id: 'control', label: 'Control Panel', icon: 'control', tip: 'Wallpaper and sounds.', aliases: ['control', 'control panel', 'control.exe'], open: (xp) => xp.openApp('control', {}, { key: 'control' }) },
  { id: 'bin', label: 'Recycle Bin', icon: 'recycle', tip: 'Early drafts and discarded ideas.', aliases: ['recycle bin', 'recyclebin', 'bin', 'trash'], open: (xp) => explorer(xp, 'Recycle Bin') },
  { id: 'viewer', label: 'Windows Picture and Fax Viewer', icon: 'photo-viewer', tip: 'Opens the Fun Corner pictures.', aliases: ['picture viewer', 'photoviewer', 'viewer'], open: (xp) => xp.openApp('photos', { set: 'pictures', index: 0 }, { key: 'photos:pictures:soham.jpg' }) },
]

export const byId = (id: string) => LAUNCH.find((l) => l.id === id)

export function resolveLaunch(input: string): Launchable | undefined {
  const q = input.trim().toLowerCase().replace(/^"|"$/g, '')
  if (!q) return undefined
  return LAUNCH.find((l) => l.aliases.includes(q) || l.label.toLowerCase() === q)
}

export const resumeHref = profile.resumePdf
