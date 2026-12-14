import type { ComponentType } from 'react'
import type { AppId } from './appMeta'
import { AboutApp } from './apps/About'
import { CmdApp } from './apps/Cmd'
import { ContactApp } from './apps/Contact'
import { ExplorerApp } from './apps/Explorer'
import { MinesApp } from './apps/Minesweeper'
import { NotepadApp } from './apps/Notepad'
import { PaintApp } from './apps/Paint'
import { PhotosApp } from './apps/Photos'
import { ResumeApp } from './apps/Resume'
import { ClockApp, ControlApp, DisplayApp, MsgBoxApp, PropsApp, RunApp, SearchApp, SoundsApp } from './apps/Small'
import { ViewerApp } from './apps/Viewer'

export const COMPONENTS: Record<AppId, ComponentType> = {
  explorer: ExplorerApp,
  viewer: ViewerApp,
  about: AboutApp,
  resume: ResumeApp,
  contact: ContactApp,
  photos: PhotosApp,
  notepad: NotepadApp,
  paint: PaintApp,
  mines: MinesApp,
  cmd: CmdApp,
  search: SearchApp,
  control: ControlApp,
  display: DisplayApp,
  sounds: SoundsApp,
  run: RunApp,
  props: PropsApp,
  msgbox: MsgBoxApp,
  clock: ClockApp,
}
