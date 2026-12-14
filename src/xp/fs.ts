// A small virtual file system built from the real site content.
// Every file here maps to something that exists on the portfolio: nothing is decorative.
import { caseStudies, cdn, formatDate, posts, projects, slideSrc } from '@/lib/content'
import { contact, profile } from '@/data/profile'
import { allPictures } from './photos'
import type { XPApi } from './store'
import type { AppId } from './appMeta'
import type { IconName } from './icons'

export type FsAction =
  | { t: 'folder'; path: string }
  | { t: 'app'; app: AppId; props?: Record<string, unknown>; key?: string }
  | { t: 'link'; href: string; download?: boolean }
  | { t: 'run'; run: (xp: XPApi) => void }

export type ViewMode = 'icons' | 'tiles' | 'thumbs' | 'list' | 'details'

export interface FsItem {
  name: string
  kind: string
  icon: IconName
  action: FsAction
  thumb?: string
  shortcut?: boolean
  group?: string
  detail?: string[]
  col3?: string
  desc?: string
}

export interface FsTask {
  label: string
  icon: IconName
  action: FsAction
}

export interface FsFolder {
  path: string
  name: string
  icon: IconName
  items: FsItem[]
  view: ViewMode
  desc: string
  tasks: FsTask[]
  taskTitle: string
}

export const ROOT = 'My Computer'
export const norm = (p: string) =>
  p
    .replace(/\//g, '\\')
    .replace(/\\+$/g, '')
    .trim()
    .toLowerCase()

const folderAct = (path: string): FsAction => ({ t: 'folder', path })
const app = (a: AppId, props?: Record<string, unknown>, key?: string): FsAction => ({ t: 'app', app: a, props, key })

export function parentPath(path: string): string | null {
  const n = norm(path)
  if (n === norm(ROOT) || n === 'recycle bin') return n === 'recycle bin' ? ROOT : null
  if (n === 'c:') return ROOT
  const i = path.replace(/\\+$/, '').lastIndexOf('\\')
  if (i <= 2) return 'C:\\'
  return path.slice(0, i)
}

export function folderNameOf(path: string): string {
  const n = norm(path)
  if (n === norm(ROOT)) return ROOT
  if (n === 'c:') return 'Local Disk (C:)'
  if (n === 'recycle bin') return 'Recycle Bin'
  return path.replace(/\\+$/, '').split('\\').pop() ?? path
}

const apps: FsItem[] = [
  { name: 'Paint', kind: 'Application', icon: 'paint', action: app('paint'), detail: ['Doodle something.'] },
  { name: 'Notepad', kind: 'Application', icon: 'notepad', action: app('notepad', { kind: 'blank' }, 'notepad:blank'), detail: ['Plain text editor.'] },
  { name: 'Command Prompt', kind: 'Application', icon: 'cmd', action: app('cmd'), detail: ['Type "help" to see what it knows.'] },
  { name: 'Minesweeper', kind: 'Application', icon: 'mine', action: app('mines'), detail: ['Flag all the mines.'] },
  { name: 'Windows Picture and Fax Viewer', kind: 'Application', icon: 'photo-viewer', action: app('photos', { set: 'pictures', index: 0 }), detail: ['Opens the Fun Corner pictures.'] },
  { name: 'Outlook Express', kind: 'Application', icon: 'mail', action: app('contact'), detail: ['Write to Soham.'] },
]

export function getFolder(path: string, opts: { binEmpty: boolean }): FsFolder | null {
  const n = norm(path)

  if (n === norm(ROOT)) {
    return {
      path: ROOT,
      name: ROOT,
      icon: 'computer',
      view: 'tiles',
      desc: 'SOHAM-PC. Everything on this computer is a real part of the portfolio.',
      taskTitle: 'System Tasks',
      tasks: [
        { label: 'View system information', icon: 'info', action: app('about') },
        { label: 'Open Control Panel', icon: 'control', action: app('control') },
        { label: 'Search everything', icon: 'search', action: app('search') },
      ],
      items: [
        { name: "Soham's Documents", kind: 'File Folder', icon: 'folder-docs', group: 'Files Stored on This Computer', action: folderAct('C:\\My Documents'), detail: ['Resume and case-study decks.'] },
        { name: 'SOHAM-PC (C:)', kind: 'Local Disk', icon: 'drive', group: 'Hard Disk Drives', action: folderAct('C:\\'), detail: ['Projects, case studies, Fun Corner and more.'] },
        {
          name: '3½ Floppy (A:)', kind: '3½-Inch Floppy Disk', icon: 'floppy', group: 'Devices with Removable Storage',
          action: { t: 'run', run: (xp) => xp.msgBox({ title: 'A:\\', icon: 'error', text: 'A:\\ is not accessible.\n\nThe device is not ready.' }) },
        },
        {
          name: 'CD Drive (D:)', kind: 'CD Drive', icon: 'cd', group: 'Devices with Removable Storage',
          action: { t: 'run', run: (xp) => xp.msgBox({ title: 'D:\\', icon: 'warn', text: 'Please insert a disk into drive D:.' }) },
        },
      ],
    }
  }

  if (n === 'c:') {
    return {
      path: 'C:\\',
      name: 'SOHAM-PC (C:)',
      icon: 'drive',
      view: 'tiles',
      desc: 'Local Disk. The main folders of the portfolio live here.',
      taskTitle: 'System Tasks',
      tasks: [{ label: 'Search everything', icon: 'search', action: app('search') }],
      items: [
        { name: 'Projects', kind: 'File Folder', icon: 'folder-proj', action: folderAct('C:\\Projects'), detail: [`${projects.length} technical builds`] },
        { name: 'Case Studies', kind: 'File Folder', icon: 'folder-case', action: folderAct('C:\\Case Studies'), detail: [`${caseStudies.length} product and market studies`] },
        { name: 'My Documents', kind: 'File Folder', icon: 'folder-docs', action: folderAct('C:\\My Documents'), detail: ['Resume and case-study decks'] },
        { name: 'Fun Corner', kind: 'File Folder', icon: 'folder-pics', action: folderAct('C:\\Fun Corner'), detail: ['Photos, notes and little games'] },
        { name: 'Program Files', kind: 'File Folder', icon: 'folder', action: folderAct('C:\\Program Files'), detail: ['Paint, Notepad, Minesweeper and friends'] },
        { name: 'readme.txt', kind: 'Text Document', icon: 'txt', action: app('notepad', { kind: 'readme' }, 'notepad:readme'), detail: ['A short welcome note.'] },
      ],
    }
  }

  if (n === 'c:\\projects') {
    return {
      path: 'C:\\Projects',
      name: 'Projects',
      icon: 'folder-proj',
      view: 'thumbs',
      desc: 'Technical work: things built, tested, simulated or researched. Double-click one to open it.',
      taskTitle: 'Project Tasks',
      tasks: [
        { label: 'Search projects and case studies', icon: 'search', action: app('search') },
        { label: 'See the case studies', icon: 'folder-case', action: folderAct('C:\\Case Studies') },
        { label: 'Download my resume', icon: 'pdf', action: { t: 'link', href: profile.resumePdf, download: true } },
      ],
      items: projects.map((p) => ({
        name: `${p.shortTitle}.htm`,
        kind: 'Web Page',
        icon: 'htm' as IconName,
        thumb: p.cover ? cdn(p.cover, 360) : undefined,
        col3: p.category,
        detail: [p.category, p.status, ...(p.badge ? [p.badge] : [])],
        desc: p.summary,
        action: app('viewer', { kind: 'project', slug: p.slug }, `viewer:project:${p.slug}`),
      })),
    }
  }

  if (n === 'c:\\case studies') {
    return {
      path: 'C:\\Case Studies',
      name: 'Case Studies',
      icon: 'folder-case',
      view: 'thumbs',
      desc: 'Product, market-research and business analysis. Each one opens with its slides and a PDF deck.',
      taskTitle: 'Case Study Tasks',
      tasks: [
        { label: 'Search projects and case studies', icon: 'search', action: app('search') },
        { label: 'Browse the projects', icon: 'folder-proj', action: folderAct('C:\\Projects') },
        { label: 'Case study decks (PDF)', icon: 'folder-docs', action: folderAct('C:\\My Documents\\Case Study Decks') },
      ],
      items: caseStudies.map((c) => ({
        name: `${c.title.split(':')[0]}.htm`,
        kind: 'Web Page',
        icon: 'htm' as IconName,
        thumb: cdn(slideSrc(c.slides, 0), 360),
        col3: c.discipline,
        detail: [c.discipline, c.nature],
        desc: c.summary,
        action: app('viewer', { kind: 'case', slug: c.slug }, `viewer:case:${c.slug}`),
      })),
    }
  }

  if (n === 'c:\\my documents') {
    return {
      path: 'C:\\My Documents',
      name: 'My Documents',
      icon: 'folder-docs',
      view: 'tiles',
      desc: "Soham's resume and the PDF decks behind each case study.",
      taskTitle: 'File Tasks',
      tasks: [{ label: 'Download my resume', icon: 'pdf', action: { t: 'link', href: profile.resumePdf, download: true } }],
      items: [
        { name: 'Resume.pdf', kind: 'Adobe Acrobat Document', icon: 'pdf', action: app('resume'), detail: ['Opens in the resume viewer, with a download button.'] },
        { name: 'Soham_Kamble_CV.pdf', kind: 'Adobe Acrobat Document', icon: 'pdf', action: { t: 'link', href: profile.resumePdf }, detail: ['The original PDF, opens in a new tab.'] },
        { name: 'Case Study Decks', kind: 'File Folder', icon: 'folder', action: folderAct('C:\\My Documents\\Case Study Decks'), detail: [`${caseStudies.filter((c) => c.deck).length} PDF decks`] },
      ],
    }
  }

  if (n === 'c:\\my documents\\case study decks') {
    return {
      path: 'C:\\My Documents\\Case Study Decks',
      name: 'Case Study Decks',
      icon: 'folder',
      view: 'tiles',
      desc: 'The original slide decks, as PDFs. They open in a new tab.',
      taskTitle: 'File Tasks',
      tasks: [{ label: 'Open the case studies', icon: 'folder-case', action: folderAct('C:\\Case Studies') }],
      items: caseStudies
        .filter((c) => c.deck)
        .map((c) => ({
          name: `${(c.deck as string).split('/').pop()}`,
          kind: 'Adobe Acrobat Document',
          icon: 'pdf' as IconName,
          detail: [c.title],
          action: { t: 'link', href: c.deck as string } as FsAction,
        })),
    }
  }

  if (n === 'c:\\fun corner') {
    return {
      path: 'C:\\Fun Corner',
      name: 'Fun Corner',
      icon: 'folder-pics',
      view: 'tiles',
      desc: 'The person behind the portfolio: photographs, little notes and a couple of games.',
      taskTitle: 'Fun Corner Tasks',
      tasks: [
        { label: 'Play Minesweeper', icon: 'mine', action: app('mines') },
        { label: 'Doodle in Paint', icon: 'paint', action: app('paint') },
      ],
      items: [
        { name: 'Pictures', kind: 'File Folder', icon: 'folder-pics', action: folderAct('C:\\Fun Corner\\Pictures'), detail: [`${allPictures.length} picture${allPictures.length === 1 ? '' : 's'}`] },
        { name: 'Notes', kind: 'File Folder', icon: 'folder', action: folderAct('C:\\Fun Corner\\Notes'), detail: [`${posts.filter((p) => !p.placeholder).length} notes`] },
        { name: 'Minesweeper', kind: 'Shortcut', icon: 'mine', shortcut: true, action: app('mines'), detail: ['A classic.'] },
        { name: 'Paint', kind: 'Shortcut', icon: 'paint', shortcut: true, action: app('paint'), detail: ['Draw something.'] },
      ],
    }
  }

  if (n === 'c:\\fun corner\\pictures') {
    return {
      path: 'C:\\Fun Corner\\Pictures',
      name: 'Pictures',
      icon: 'folder-pics',
      view: 'thumbs',
      desc: 'Double-click a picture to open it in Windows Picture and Fax Viewer.',
      taskTitle: 'Picture Tasks',
      tasks: [{ label: 'View as a slide show', icon: 'photo-viewer', action: app('photos', { set: 'pictures', index: 0, autoplay: true }, 'photos:pictures:show') }],
      items: allPictures.map((p, i) => ({
        name: p.name,
        kind: 'Picture',
        icon: 'image' as IconName,
        thumb: cdn(p.src, 360),
        detail: [p.caption ?? 'Picture'],
        col3: p.caption,
        action: app('photos', { set: 'pictures', index: i }, `photos:pictures:${p.name}`),
      })),
    }
  }

  if (n === 'c:\\fun corner\\notes' || n === 'c:\\fun corner\\notes\\drafts') {
    const drafts = n.endsWith('drafts')
    const list = posts.filter((p) => !!p.placeholder === drafts)
    const items: FsItem[] = list.map((p) => ({
      name: `${p.slug}.txt`,
      kind: 'Text Document',
      icon: 'txt' as IconName,
      col3: `${p.category} · ${formatDate(p.date)}`,
      detail: [p.category, formatDate(p.date), p.summary],
      action: app('notepad', { kind: 'post', slug: p.slug }, `notepad:post:${p.slug}`),
    }))
    if (!drafts && posts.some((p) => p.placeholder)) {
      items.push({
        name: 'Drafts',
        kind: 'File Folder',
        icon: 'folder',
        detail: ['Notes still waiting to be written.'],
        action: folderAct('C:\\Fun Corner\\Notes\\Drafts'),
      })
    }
    return {
      path: drafts ? 'C:\\Fun Corner\\Notes\\Drafts' : 'C:\\Fun Corner\\Notes',
      name: drafts ? 'Drafts' : 'Notes',
      icon: 'folder',
      view: 'tiles',
      desc: drafts ? 'Notes that are still waiting for their first draft.' : 'Short notes, opened in Notepad.',
      taskTitle: 'Note Tasks',
      tasks: [{ label: 'Open the Pictures folder', icon: 'folder-pics', action: folderAct('C:\\Fun Corner\\Pictures') }],
      items,
    }
  }

  if (n === 'c:\\program files') {
    return {
      path: 'C:\\Program Files',
      name: 'Program Files',
      icon: 'folder',
      view: 'tiles',
      desc: 'Little programs installed on SOHAM-PC.',
      taskTitle: 'File Tasks',
      tasks: [],
      items: apps,
    }
  }

  if (n === 'recycle bin') {
    const mk = (name: string, kind: string, icon: IconName, title: string, text: string, open?: { label: string; run: (xp: XPApi) => void }): FsItem => ({
      name,
      kind,
      icon,
      detail: [title],
      action: {
        t: 'run',
        run: (xp) =>
          xp.msgBox({
            title: name,
            icon: 'info',
            text,
            buttons: open
              ? [
                  { label: open.label, primary: true, run: () => open.run(xp) },
                  { label: 'Close' },
                ]
              : undefined,
          }),
      },
    })
    const items: FsItem[] = opts.binEmpty
      ? []
      : [
          mk(
            'Seven_Apps_For_One_Trip.lnk', 'Shortcut', 'doc',
            'Deleted from JourneyQ',
            'Deleted from JourneyQ.\n\nThe research found people juggling seven tools to plan a single trip. The concept replaces them with one workflow.',
            { label: 'Open case study', run: (xp) => xp.openApp('viewer', { kind: 'case', slug: 'journeyq' }, { key: 'viewer:case:journeyq' }) },
          ),
          mk(
            'Equal_Territory_Split.xls', 'Spreadsheet', 'doc',
            'Deleted from ONCORA',
            'Deleted from ONCORA.\n\nAn equal split would give every territory the same goal. The recommendation was to follow patient potential instead.',
            { label: 'Open case study', run: (xp) => xp.openApp('viewer', { kind: 'case', slug: 'oncora-hcp-target-setting' }, { key: 'viewer:case:oncora-hcp-target-setting' }) },
          ),
          mk(
            'Confident_Wrong_Answer.txt', 'Text Document', 'txt',
            'Deleted from the AI Research Assistant',
            'Deleted from the AI Research Assistant.\n\nWhen the paper does not support an answer, the assistant declines instead of inventing one.',
            { label: 'Open project', run: (xp) => xp.openApp('viewer', { kind: 'project', slug: 'ai-research-assistant' }, { key: 'viewer:project:ai-research-assistant' }) },
          ),
          mk(
            'Helmet_Sensor_Layout_v1.dwg', 'Drawing', 'doc',
            'Deleted from the Smart Helmet System',
            'Deleted from the Smart Helmet System.\n\nThe first sensor placement gave inconsistent readings across head shapes and helmet types, so the layout was redesigned.',
            { label: 'Open project', run: (xp) => xp.openApp('viewer', { kind: 'project', slug: 'smart-helmet-system' }, { key: 'viewer:project:smart-helmet-system' }) },
          ),
        ]
    return {
      path: 'Recycle Bin',
      name: 'Recycle Bin',
      icon: opts.binEmpty ? 'recycle' : 'recycle-full',
      view: 'tiles',
      desc: opts.binEmpty ? 'The Recycle Bin is empty.' : 'Early drafts and discarded ideas from the projects. Each one has a story.',
      taskTitle: 'Recycle Bin Tasks',
      tasks: [],
      items,
    }
  }

  return null
}

export function allFolderPaths(): string[] {
  return [
    'C:\\Projects',
    'C:\\Case Studies',
    'C:\\My Documents',
    'C:\\My Documents\\Case Study Decks',
    'C:\\Fun Corner',
    'C:\\Fun Corner\\Pictures',
    'C:\\Fun Corner\\Notes',
    'C:\\Fun Corner\\Notes\\Drafts',
    'C:\\Program Files',
  ]
}

export const contactInfo = contact
