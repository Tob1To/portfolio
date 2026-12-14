import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useRef } from 'react'
import type { ReactNode } from 'react'
import { APPS, type AppId } from './appMeta'
import type { IconName } from './icons'
import { setSoundEnabled, sfx } from './sound'

export const TASKBAR_H = 30
export const TASKBAR_H_MOBILE = 40

export type Phase = 'boot' | 'login' | 'loading' | 'desktop' | 'logoff' | 'shutdown' | 'off' | 'standby' | 'bsod'

export interface Win {
  id: string
  key: string
  app: AppId
  props: Record<string, unknown>
  title: string
  icon: IconName
  x: number
  y: number
  w: number
  h: number
  z: number
  min: boolean
  max: boolean
}

export interface MenuItem {
  label?: string
  onClick?: () => void
  disabled?: boolean
  checked?: boolean
  bold?: boolean
  sep?: boolean
  icon?: IconName
  sub?: MenuItem[]
}

export interface Balloon {
  id: number
  title: string
  text: string
  icon: 'info' | 'warn' | 'error'
  action?: () => void
}

export interface MsgButton {
  label: string
  run?: () => void
  primary?: boolean
}

interface State {
  phase: Phase
  wins: Win[]
  z: number
  active: string | null
  wallpaper: string
  sound: boolean
  binEmpty: boolean
  balloons: Balloon[]
  startOpen: boolean
  ctx: { x: number; y: number; items: MenuItem[] } | null
  powerDialog: boolean
  iconPos: Record<string, { x: number; y: number }>
  iconsNonce: number
  screensaver: boolean
}

type Action =
  | { type: 'phase'; phase: Phase }
  | { type: 'open'; win: Win }
  | { type: 'close'; id: string }
  | { type: 'focus'; id: string }
  | { type: 'min'; id: string }
  | { type: 'max'; id: string }
  | { type: 'geom'; id: string; x: number; y: number; w: number; h: number }
  | { type: 'meta'; id: string; title?: string; icon?: IconName }
  | { type: 'showDesktop' }
  | { type: 'hydrate'; patch: Partial<State> }
  | { type: 'wallpaper'; id: string }
  | { type: 'sound'; on: boolean }
  | { type: 'balloon+'; b: Balloon }
  | { type: 'balloon-'; id: number }
  | { type: 'start'; open: boolean }
  | { type: 'ctx'; ctx: State['ctx'] }
  | { type: 'power'; open: boolean }
  | { type: 'iconPos'; id: string; x: number; y: number }
  | { type: 'iconsReset' }
  | { type: 'binEmpty' }
  | { type: 'resetWins' }
  | { type: 'screensaver'; on: boolean }

const initial: State = {
  phase: 'boot',
  wins: [],
  z: 10,
  active: null,
  wallpaper: 'hills',
  sound: false,
  binEmpty: false,
  balloons: [],
  startOpen: false,
  ctx: null,
  powerDialog: false,
  iconPos: {},
  iconsNonce: 0,
  screensaver: false,
}

function topActive(wins: Win[]): string | null {
  const vis = wins.filter((w) => !w.min && !APPS[w.app].modal).sort((a, b) => b.z - a.z)
  const modal = wins.filter((w) => !w.min && APPS[w.app].modal).sort((a, b) => b.z - a.z)
  return modal[0]?.id ?? vis[0]?.id ?? null
}

function reducer(s: State, a: Action): State {
  switch (a.type) {
    case 'phase':
      return { ...s, phase: a.phase, startOpen: false, ctx: null, powerDialog: false, screensaver: false }
    case 'open':
      return { ...s, wins: [...s.wins, a.win], z: a.win.z, active: a.win.id, startOpen: false, ctx: null }
    case 'close': {
      const wins = s.wins.filter((w) => w.id !== a.id)
      return { ...s, wins, active: s.active === a.id ? topActive(wins) : s.active }
    }
    case 'focus': {
      const w = s.wins.find((x) => x.id === a.id)
      if (!w) return s
      const z = s.z + 1
      return {
        ...s,
        z,
        active: a.id,
        startOpen: false,
        wins: s.wins.map((x) => (x.id === a.id ? { ...x, z, min: false } : x)),
      }
    }
    case 'min': {
      const wins = s.wins.map((w) => (w.id === a.id ? { ...w, min: true } : w))
      return { ...s, wins, active: s.active === a.id ? topActive(wins) : s.active }
    }
    case 'max':
      return { ...s, wins: s.wins.map((w) => (w.id === a.id ? { ...w, max: !w.max } : w)) }
    case 'geom':
      return { ...s, wins: s.wins.map((w) => (w.id === a.id ? { ...w, x: a.x, y: a.y, w: a.w, h: a.h } : w)) }
    case 'meta':
      return {
        ...s,
        wins: s.wins.map((w) => (w.id === a.id ? { ...w, title: a.title ?? w.title, icon: a.icon ?? w.icon } : w)),
      }
    case 'showDesktop': {
      const anyVisible = s.wins.some((w) => !w.min && !APPS[w.app].modal)
      const wins = s.wins.map((w) => (APPS[w.app].modal ? w : { ...w, min: anyVisible }))
      return { ...s, wins, active: anyVisible ? null : topActive(wins), startOpen: false }
    }
    case 'hydrate':
      return { ...s, ...a.patch }
    case 'wallpaper':
      return { ...s, wallpaper: a.id }
    case 'sound':
      return { ...s, sound: a.on }
    case 'balloon+':
      return { ...s, balloons: [...s.balloons.slice(-2), a.b] }
    case 'balloon-':
      return { ...s, balloons: s.balloons.filter((b) => b.id !== a.id) }
    case 'start':
      return { ...s, startOpen: a.open, ctx: null }
    case 'ctx':
      return { ...s, ctx: a.ctx, startOpen: false }
    case 'power':
      return { ...s, powerDialog: a.open, startOpen: false }
    case 'iconPos':
      return { ...s, iconPos: { ...s.iconPos, [a.id]: { x: a.x, y: a.y } } }
    case 'iconsReset':
      return { ...s, iconPos: {}, iconsNonce: s.iconsNonce + 1 }
    case 'binEmpty':
      return { ...s, binEmpty: true }
    case 'resetWins':
      return { ...s, wins: [], active: null, balloons: [], startOpen: false, ctx: null }
    case 'screensaver':
      return { ...s, screensaver: a.on }
    default:
      return s
  }
}

export interface OpenOpts {
  key?: string
  title?: string
  icon?: IconName
  max?: boolean
  w?: number
  h?: number
}

export interface XPApi {
  state: State
  isMobile: boolean
  openApp: (app: AppId, props?: Record<string, unknown>, opts?: OpenOpts) => string
  close: (id: string) => void
  focus: (id: string) => void
  minimize: (id: string) => void
  toggleMax: (id: string) => void
  setGeom: (id: string, g: { x: number; y: number; w: number; h: number }) => void
  setMeta: (id: string, m: { title?: string; icon?: IconName }) => void
  msgBox: (o: { title: string; text: string; icon?: 'info' | 'warn' | 'error' | 'question'; buttons?: MsgButton[] }) => void
  balloon: (b: Omit<Balloon, 'id'>) => void
  dismissBalloon: (id: number) => void
  setPhase: (p: Phase) => void
  setWallpaper: (id: string) => void
  setSound: (on: boolean) => void
  setStart: (open: boolean) => void
  showCtx: (x: number, y: number, items: MenuItem[]) => void
  hideCtx: () => void
  setPower: (open: boolean) => void
  showDesktop: () => void
  setIconPos: (id: string, x: number, y: number) => void
  resetIcons: () => void
  emptyBin: () => void
  logOff: () => void
  setScreensaver: (on: boolean) => void
  dispatch: (a: Action) => void
}

const Ctx = createContext<XPApi | null>(null)

export function useXP(): XPApi {
  const c = useContext(Ctx)
  if (!c) throw new Error('useXP outside provider')
  return c
}

const LS = 'xp-soham-v1'

function useIsMobile() {
  // Initial value false for SSR; the provider corrects it right after mount.
  const [m, setM] = useReducer((_: boolean, v: boolean) => v, false)
  useEffect(() => {
    const q = window.matchMedia('(max-width: 760px)')
    const on = () => setM(q.matches)
    on()
    q.addEventListener('change', on)
    return () => q.removeEventListener('change', on)
  }, [])
  return m
}

export function XPProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initial)
  const ref = useRef(state)
  ref.current = state
  const counter = useRef(1)
  const balloonId = useRef(1)
  const isMobile = useIsMobile()
  const mobileRef = useRef(isMobile)
  mobileRef.current = isMobile

  // Restore preferences
  useEffect(() => {
    try {
      const raw = localStorage.getItem(LS)
      if (raw) {
        const p = JSON.parse(raw) as Partial<State>
        const patch: Partial<State> = {}
        if (typeof p.wallpaper === 'string') patch.wallpaper = p.wallpaper
        if (typeof p.sound === 'boolean') patch.sound = p.sound
        if (p.iconPos && typeof p.iconPos === 'object') patch.iconPos = p.iconPos
        if (typeof p.binEmpty === 'boolean') patch.binEmpty = p.binEmpty
        dispatch({ type: 'hydrate', patch })
      }
    } catch {
      /* storage unavailable */
    }
  }, [])

  useEffect(() => {
    setSoundEnabled(state.sound)
  }, [state.sound])

  useEffect(() => {
    try {
      localStorage.setItem(
        LS,
        JSON.stringify({ wallpaper: state.wallpaper, sound: state.sound, iconPos: state.iconPos, binEmpty: state.binEmpty }),
      )
    } catch {
      /* ignore */
    }
  }, [state.wallpaper, state.sound, state.iconPos, state.binEmpty])

  const openApp = useCallback<XPApi['openApp']>((app, props = {}, opts = {}) => {
    const meta = APPS[app]
    const key = opts.key ?? `${app}:${JSON.stringify(props).slice(0, 120)}`
    const existing = ref.current.wins.find((w) => w.key === key)
    if (existing) {
      dispatch({ type: 'focus', id: existing.id })
      return existing.id
    }
    const mobile = mobileRef.current
    const tb = mobile ? TASKBAR_H_MOBILE : TASKBAR_H
    const vw = typeof window === 'undefined' ? 1280 : window.innerWidth
    const vh = (typeof window === 'undefined' ? 800 : window.innerHeight) - tb
    const w = Math.min(opts.w ?? meta.w, vw - 8)
    const h = Math.min(opts.h ?? meta.h, vh - 8)
    const n = ref.current.wins.filter((x) => !APPS[x.app].modal).length
    let x = 90 + (n % 8) * 28
    let y = 26 + (n % 8) * 28
    if (meta.center) {
      x = Math.round((vw - w) / 2) + (n % 4) * 10
      y = Math.max(10, Math.round((vh - h) / 2.4)) + (n % 4) * 10
    }
    x = Math.max(0, Math.min(x, vw - w))
    y = Math.max(0, Math.min(y, vh - h))
    const id = `w${counter.current++}`
    const z = ref.current.z + 1
    dispatch({
      type: 'open',
      win: {
        id,
        key,
        app,
        props,
        title: opts.title ?? meta.title,
        icon: opts.icon ?? meta.icon,
        x,
        y,
        w,
        h,
        z,
        min: false,
        max: !!opts.max,
      },
    })
    return id
  }, [])

  const msgBox = useCallback<XPApi['msgBox']>(
    (o) => {
      if (o.icon === 'error') sfx.error()
      else sfx.ding()
      const id = `msg-${counter.current}`
      const lines = o.text.split('\n').reduce((n, l) => n + Math.max(1, Math.ceil(l.length / 46)), 0)
      openApp(
        'msgbox',
        { text: o.text, icon: o.icon ?? 'info', buttons: o.buttons ?? [{ label: 'OK', primary: true }] },
        { key: id, title: o.title, icon: o.icon === 'question' ? 'question' : (o.icon ?? 'info'), w: o.text.length > 140 ? 440 : 380, h: Math.min(420, 118 + lines * 19) },
      )
    },
    [openApp],
  )

  const api = useMemo<XPApi>(
    () => ({
      state,
      isMobile,
      openApp,
      close: (id) => dispatch({ type: 'close', id }),
      focus: (id) => dispatch({ type: 'focus', id }),
      minimize: (id) => {
        sfx.click()
        dispatch({ type: 'min', id })
      },
      toggleMax: (id) => dispatch({ type: 'max', id }),
      setGeom: (id, g) => dispatch({ type: 'geom', id, ...g }),
      setMeta: (id, m) => dispatch({ type: 'meta', id, ...m }),
      msgBox,
      balloon: (b) => {
        sfx.notify()
        dispatch({ type: 'balloon+', b: { ...b, id: balloonId.current++ } })
      },
      dismissBalloon: (id) => dispatch({ type: 'balloon-', id }),
      setPhase: (phase) => dispatch({ type: 'phase', phase }),
      setWallpaper: (id) => dispatch({ type: 'wallpaper', id }),
      setSound: (on) => dispatch({ type: 'sound', on }),
      setStart: (open) => dispatch({ type: 'start', open }),
      showCtx: (x, y, items) => dispatch({ type: 'ctx', ctx: { x, y, items } }),
      hideCtx: () => dispatch({ type: 'ctx', ctx: null }),
      setPower: (open) => dispatch({ type: 'power', open }),
      showDesktop: () => dispatch({ type: 'showDesktop' }),
      setIconPos: (id, x, y) => dispatch({ type: 'iconPos', id, x, y }),
      resetIcons: () => dispatch({ type: 'iconsReset' }),
      emptyBin: () => dispatch({ type: 'binEmpty' }),
      logOff: () => {
        sfx.logoff()
        dispatch({ type: 'resetWins' })
        dispatch({ type: 'phase', phase: 'logoff' })
      },
      setScreensaver: (on) => dispatch({ type: 'screensaver', on }),
      dispatch,
    }),
    [state, isMobile, openApp, msgBox],
  )

  return <Ctx.Provider value={api}>{children}</Ctx.Provider>
}
