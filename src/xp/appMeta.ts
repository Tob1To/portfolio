import type { IconName } from './icons'

export type AppId =
  | 'explorer' | 'viewer' | 'about' | 'resume' | 'contact' | 'photos' | 'notepad'
  | 'paint' | 'mines' | 'cmd' | 'search' | 'control' | 'display' | 'sounds'
  | 'run' | 'props' | 'msgbox' | 'clock'

export interface AppMeta {
  title: string
  icon: IconName
  w: number
  h: number
  minW: number
  minH: number
  resizable: boolean
  maxable: boolean
  modal?: boolean // dialog boxes: centred, no taskbar button
  center?: boolean
}

export const APPS: Record<AppId, AppMeta> = {
  explorer: { title: 'Explorer', icon: 'folder-open', w: 740, h: 480, minW: 380, minH: 260, resizable: true, maxable: true },
  viewer: { title: 'Microsoft Internet Explorer', icon: 'ie', w: 880, h: 620, minW: 420, minH: 320, resizable: true, maxable: true },
  about: { title: 'System Properties', icon: 'computer', w: 640, h: 540, minW: 420, minH: 380, resizable: true, maxable: true },
  resume: { title: 'Resume', icon: 'pdf', w: 820, h: 640, minW: 420, minH: 320, resizable: true, maxable: true },
  contact: { title: 'New Message', icon: 'mail', w: 720, h: 520, minW: 420, minH: 400, resizable: true, maxable: true },
  photos: { title: 'Windows Picture and Fax Viewer', icon: 'photo-viewer', w: 820, h: 600, minW: 400, minH: 320, resizable: true, maxable: true },
  notepad: { title: 'Untitled - Notepad', icon: 'notepad', w: 580, h: 440, minW: 300, minH: 200, resizable: true, maxable: true },
  paint: { title: 'untitled - Paint', icon: 'paint', w: 720, h: 540, minW: 420, minH: 360, resizable: true, maxable: true },
  mines: { title: 'Minesweeper', icon: 'mine', w: 220, h: 330, minW: 160, minH: 200, resizable: false, maxable: false },
  cmd: { title: 'Command Prompt', icon: 'cmd', w: 680, h: 420, minW: 320, minH: 200, resizable: true, maxable: true },
  search: { title: 'Search Results', icon: 'search', w: 740, h: 480, minW: 420, minH: 300, resizable: true, maxable: true },
  control: { title: 'Control Panel', icon: 'control', w: 560, h: 380, minW: 360, minH: 240, resizable: true, maxable: true },
  display: { title: 'Display Properties', icon: 'display', w: 420, h: 520, minW: 420, minH: 520, resizable: false, maxable: false, center: true },
  sounds: { title: 'Sounds and Audio Devices Properties', icon: 'sound', w: 400, h: 250, minW: 400, minH: 250, resizable: false, maxable: false, center: true },
  run: { title: 'Run', icon: 'run', w: 400, h: 200, minW: 400, minH: 200, resizable: false, maxable: false, modal: true, center: true },
  props: { title: 'Properties', icon: 'info', w: 380, h: 330, minW: 380, minH: 330, resizable: false, maxable: false, center: true },
  msgbox: { title: 'Message', icon: 'info', w: 380, h: 150, minW: 260, minH: 120, resizable: false, maxable: false, modal: true, center: true },
  clock: { title: 'Date and Time Properties', icon: 'clock', w: 420, h: 330, minW: 420, minH: 330, resizable: false, maxable: false, center: true },
}
