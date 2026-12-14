import { useCallback, useEffect, useRef } from 'react'
import { Desktop } from './Desktop'
import { openFromPath, pathForWin } from './deeplink'
import { IconSprite } from './icons'
import { byId } from './launch'
import { BootScreen, BsodScreen, LoadingScreen, OffScreen, PowerDialog, ScreenSaver, ShutdownScreen, StandbyScreen, WelcomeScreen } from './Screens'
import { Taskbar } from './Taskbar'
import { XPProvider, useXP } from './store'
import { ContextMenuHost, TooltipHost } from './ui'

const KONAMI = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a']
const IDLE_MS = 150_000

export function XPApp({ initialPath }: { initialPath: string }) {
  return (
    <XPProvider>
      <IconSprite />
      <Stage initialPath={initialPath} />
    </XPProvider>
  )
}

function Stage({ initialPath }: { initialPath: string }) {
  const xp = useXP()
  const { state, isMobile } = xp
  const bootedOnce = useRef(false)
  const firstDesktop = useRef(true)
  const sessionActive = useRef(false)
  const xpRef = useRef(xp)
  xpRef.current = xp

  // Decide how to start: cold visit -> boot; deep link or same session -> straight in.
  useEffect(() => {
    if (bootedOnce.current) return
    bootedOnce.current = true
    let session = false
    try {
      session = sessionStorage.getItem('xp-session') === '1'
    } catch {
      /* ignore */
    }
    if (session || initialPath !== '/') xp.setPhase('loading')
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const onDesktopReady = useCallback(() => {
    if (sessionActive.current) return // waking from stand by: keep everything as it was
    sessionActive.current = true
    try {
      sessionStorage.setItem('xp-session', '1')
    } catch {
      /* ignore */
    }
    const x = xpRef.current
    if (firstDesktop.current) {
      firstDesktop.current = false
      const ok = openFromPath(initialPath, x, window.matchMedia('(max-width: 760px)').matches)
      if (!ok) {
        x.msgBox({
          title: 'Windows Explorer',
          icon: 'error',
          text: `Windows cannot find '${initialPath}'. Make sure you typed the name correctly, and then try again.`,
        })
        openFromPath('/', x, window.matchMedia('(max-width: 760px)').matches)
      }
    } else if (!window.matchMedia('(max-width: 760px)').matches) {
      openFromPath('/', x, false)
    }
    window.setTimeout(() => {
      xpRef.current.balloon({
        title: 'Welcome to SOHAM-PC',
        text: 'Double-click an icon to explore, or open the Start menu. Right-click for a few surprises.',
        icon: 'info',
      })
    }, 1400)
    window.setTimeout(() => {
      xpRef.current.balloon({
        title: 'Soham just signed in',
        text: 'Interested in product and technology-management roles. Click here to write to him.',
        icon: 'info',
        action: () => byId('contact')!.open(xpRef.current),
      })
    }, 5200)
  }, [initialPath])

  // Keep the address bar and tab title in step with the focused window.
  useEffect(() => {
    if (state.phase !== 'desktop') return
    const w = state.wins.find((x) => x.id === state.active)
    const path = pathForWin(w)
    try {
      if (window.location.pathname !== path) window.history.replaceState(null, '', path)
    } catch {
      /* ignore */
    }
    document.title = w ? `${w.title} · Soham Kamble` : 'Soham Kamble · SOHAM-PC'
  }, [state.active, state.phase, state.wins])

  // Global keys: Konami code, Escape closes Start.
  useEffect(() => {
    let i = 0
    const key = (e: KeyboardEvent) => {
      const k = e.key.length === 1 ? e.key.toLowerCase() : e.key
      i = k === KONAMI[i] ? i + 1 : k === KONAMI[0] ? 1 : 0
      if (i === KONAMI.length) {
        i = 0
        xpRef.current.setPhase('bsod')
      }
      if (e.key === 'Escape') xpRef.current.setStart(false)
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [])

  // Idle screen saver (desktop only).
  useEffect(() => {
    if (state.phase !== 'desktop' || isMobile) return
    let t = window.setTimeout(() => xpRef.current.setScreensaver(true), IDLE_MS)
    const reset = () => {
      window.clearTimeout(t)
      t = window.setTimeout(() => xpRef.current.setScreensaver(true), IDLE_MS)
    }
    const evs = ['pointermove', 'pointerdown', 'keydown', 'wheel', 'scroll'] as const
    evs.forEach((e) => window.addEventListener(e, reset, true))
    return () => {
      window.clearTimeout(t)
      evs.forEach((e) => window.removeEventListener(e, reset, true))
    }
  }, [state.phase, isMobile])

  const closeStartAway = (e: React.PointerEvent) => {
    if (state.startOpen && !(e.target as HTMLElement).closest('.start-menu, .start-btn')) xp.setStart(false)
  }

  const blockNativeMenu = (e: React.MouseEvent) => {
    const t = e.target as HTMLElement
    if (t.closest('input, textarea, .selectable, .doc, .paper, .np, .cmd, .msg-body')) return
    e.preventDefault()
  }

  let restartNext = false
  try {
    restartNext = sessionStorage.getItem('xp-restart') === '1'
  } catch {
    /* ignore */
  }

  let screen: React.ReactNode = null
  switch (state.phase) {
    case 'boot':
      screen = <BootScreen />
      break
    case 'login':
      screen = <WelcomeScreen />
      break
    case 'loading':
      screen = <LoadingScreen onDone={() => xp.setPhase('desktop')} />
      break
    case 'logoff':
      screen = <ShutdownScreen title="Logging off..." next="login" />
      break
    case 'shutdown':
      screen = <ShutdownScreen title="Windows is shutting down..." next={restartNext ? 'boot' : 'off'} />
      break
    case 'off':
      screen = <OffScreen />
      break
    case 'standby':
      screen = <StandbyScreen />
      break
    case 'bsod':
      screen = <BsodScreen />
      break
    default:
      screen = null
  }

  // After a restart the flag is consumed once we are back at the login screen.
  useEffect(() => {
    if (state.phase === 'login' || state.phase === 'boot' || state.phase === 'off') sessionActive.current = false
    if (state.phase === 'login') {
      try {
        sessionStorage.removeItem('xp-restart')
        if (!restartNext) sessionStorage.removeItem('xp-session')
      } catch {
        /* ignore */
      }
    }
  }, [state.phase, restartNext])

  return (
    <div id="xp-root" onPointerDownCapture={closeStartAway} onContextMenu={blockNativeMenu}>
      {state.phase === 'desktop' && <DesktopPhase onReady={onDesktopReady} />}
      {screen}
      {state.phase === 'desktop' && state.screensaver && <ScreenSaver />}
      <TooltipHost />
    </div>
  )
}

function DesktopPhase({ onReady }: { onReady: () => void }) {
  useEffect(() => {
    onReady()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return (
    <>
      <Desktop />
      <Taskbar />
      <PowerDialog />
      <ContextMenuHost />
    </>
  )
}
