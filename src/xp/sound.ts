// Tiny synthesized "system sounds". Original tones, off by default, switched on from the tray speaker.
let ctx: AudioContext | null = null
let enabled = false

export function setSoundEnabled(v: boolean) {
  enabled = v
}

function ac(): AudioContext | null {
  if (typeof window === 'undefined') return null
  try {
    if (!ctx) {
      const C = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      if (!C) return null
      ctx = new C()
    }
    if (ctx.state === 'suspended') void ctx.resume()
    return ctx
  } catch {
    return null
  }
}

function tone(freq: number, start: number, dur: number, type: OscillatorType = 'sine', gain = 0.07) {
  const c = ac()
  if (!c) return
  const o = c.createOscillator()
  const g = c.createGain()
  const t0 = c.currentTime + start
  o.type = type
  o.frequency.setValueAtTime(freq, t0)
  g.gain.setValueAtTime(0.0001, t0)
  g.gain.exponentialRampToValueAtTime(gain, t0 + 0.02)
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur)
  o.connect(g).connect(c.destination)
  o.start(t0)
  o.stop(t0 + dur + 0.05)
}

export const sfx = {
  click() {
    if (!enabled) return
    tone(1900, 0, 0.03, 'square', 0.015)
  },
  ding() {
    if (!enabled) return
    tone(988, 0, 0.35, 'sine', 0.08)
    tone(1318, 0.08, 0.5, 'sine', 0.06)
  },
  error() {
    if (!enabled) return
    tone(196, 0, 0.35, 'triangle', 0.1)
    tone(165, 0.16, 0.5, 'triangle', 0.1)
  },
  startup() {
    if (!enabled) return
    ;[523, 659, 784, 1047, 784].forEach((f, i) => tone(f, i * 0.16, 0.9, 'sine', 0.06))
    tone(262, 0, 1.6, 'triangle', 0.04)
  },
  logoff() {
    if (!enabled) return
    ;[784, 659, 523].forEach((f, i) => tone(f, i * 0.16, 0.7, 'sine', 0.06))
  },
  notify() {
    if (!enabled) return
    tone(1175, 0, 0.18, 'sine', 0.06)
    tone(1568, 0.1, 0.3, 'sine', 0.05)
  },
}
