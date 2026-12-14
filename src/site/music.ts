// Original chiptune music made live with WebAudio, so there are no audio files and no copyright issue.
// Five tracks: the first is a slow generative lullaby, the other four are short written loops in the
// small-ensemble 8-bit RPG style (pulse lead, triangle bass, a little noise percussion).
// Everything here is original. Nothing is copied from any game.
// You can also play your own audio files (for example CC0 tracks): see fileTracks in musicList.ts.
import { fileTracks } from './musicList'

type Ev = [step: number, midi: number, len: number] // step is a 16th note inside the bar
type Hit = [step: number, len: number, semis: number]
type Track = {
  id: string
  title: string
  blurb: string
  bpm: number
  chords: number[][]
  bass: number[]
  bassPat: Hit[]
  lead: Ev[][]
  leadWave: 'pulse25' | 'pulse125' | 'square'
  leadVol: number
  arp?: { pat: number[]; wave: 'pulse125' | 'triangle'; vol: number }
  drums?: { kick: number[]; snare: number[]; hat: number[] }
}

export const hz = (m: number) => 440 * Math.pow(2, (m - 69) / 12)

const TRACKS: Track[] = [
  {
    id: 'hometown',
    title: 'Hometown Path',
    blurb: 'Warm and bouncy. For walking somewhere familiar.',
    bpm: 100,
    chords: [[48, 52, 55, 60], [47, 50, 55, 59], [45, 48, 52, 57], [52, 55, 59, 64], [53, 57, 60, 65], [52, 55, 60, 64], [50, 53, 57, 62], [55, 59, 62, 67]],
    bass: [36, 35, 33, 40, 41, 40, 38, 43],
    bassPat: [[0, 3, 0], [4, 2, 7], [6, 2, 0], [8, 3, 0], [12, 2, 7], [14, 2, 12]],
    lead: [
      [[0, 76, 4], [4, 79, 2], [6, 76, 2], [8, 72, 4], [12, 74, 2], [14, 76, 2]],
      [[0, 74, 4], [4, 79, 4], [8, 71, 4], [12, 74, 4]],
      [[0, 72, 2], [2, 76, 2], [4, 81, 4], [8, 79, 2], [10, 76, 2], [12, 72, 4]],
      [[0, 71, 4], [4, 76, 2], [6, 79, 2], [8, 83, 6], [14, 81, 2]],
      [[0, 81, 4], [4, 84, 4], [8, 81, 2], [10, 79, 2], [12, 77, 4]],
      [[0, 79, 2], [2, 76, 2], [4, 79, 4], [8, 84, 4], [12, 83, 2], [14, 79, 2]],
      [[0, 77, 4], [4, 81, 4], [8, 86, 4], [12, 84, 2], [14, 81, 2]],
      [[0, 79, 6], [6, 83, 2], [8, 86, 4], [12, 79, 2], [14, 77, 2]],
    ],
    leadWave: 'square',
    leadVol: 0.034,
    arp: { pat: [0, -1, 2, -1, 1, -1, 3, -1, 0, -1, 2, -1, 1, -1, 3, -1], wave: 'pulse125', vol: 0.016 },
    drums: { kick: [0, 8], snare: [], hat: [2, 6, 10, 14] },
  },
  {
    id: 'cavern',
    title: 'Cavern Lights',
    blurb: 'Slow harp-like arpeggios under a thin, glassy melody.',
    bpm: 76,
    chords: [[50, 53, 57, 62], [46, 50, 53, 58], [53, 57, 60, 65], [48, 52, 55, 60], [50, 53, 57, 62], [55, 58, 62, 67], [46, 50, 53, 58], [45, 49, 52, 57]],
    bass: [38, 34, 41, 36, 38, 43, 34, 33],
    bassPat: [[0, 8, 0], [8, 8, 7]],
    lead: [
      [[0, 81, 6], [6, 77, 2], [8, 74, 8]],
      [[0, 77, 6], [6, 74, 2], [8, 70, 8]],
      [[0, 72, 4], [4, 77, 4], [8, 81, 8]],
      [[0, 79, 6], [6, 76, 2], [8, 72, 8]],
      [[0, 81, 4], [4, 86, 4], [8, 84, 4], [12, 81, 4]],
      [[0, 82, 6], [6, 79, 2], [8, 74, 8]],
      [[0, 77, 4], [4, 79, 4], [8, 82, 8]],
      [[0, 81, 8], [8, 76, 4], [12, 73, 4]],
    ],
    leadWave: 'pulse125',
    leadVol: 0.03,
    arp: { pat: [0, 1, 2, 3, 2, 1, 2, 1, 0, 1, 2, 3, 2, 1, 2, 1], wave: 'triangle', vol: 0.05 },
  },
  {
    id: 'rush',
    title: 'Boss Rush',
    blurb: 'Fast, bright and a little panicked. For the hard part.',
    bpm: 172,
    chords: [[52, 55, 59, 64], [48, 52, 55, 60], [45, 48, 52, 57], [47, 51, 54, 57], [52, 55, 59, 64], [48, 52, 55, 60], [50, 54, 57, 62], [47, 51, 54, 57]],
    bass: [40, 36, 33, 35, 40, 36, 38, 35],
    bassPat: [[0, 2, 0], [2, 2, 0], [4, 2, 12], [6, 2, 0], [8, 2, 0], [10, 2, 0], [12, 2, 12], [14, 2, 7]],
    lead: [
      [[0, 76, 2], [2, 79, 2], [4, 83, 2], [6, 79, 2], [8, 76, 2], [10, 79, 2], [12, 83, 4]],
      [[0, 79, 2], [2, 84, 2], [4, 88, 2], [6, 84, 2], [8, 79, 2], [10, 84, 2], [12, 88, 4]],
      [[0, 81, 2], [2, 84, 2], [4, 88, 2], [6, 84, 2], [8, 81, 2], [10, 84, 2], [12, 81, 4]],
      [[0, 83, 2], [2, 87, 2], [4, 90, 2], [6, 87, 2], [8, 83, 4], [12, 81, 2], [14, 83, 2]],
      [[0, 76, 2], [2, 79, 2], [4, 83, 2], [6, 79, 2], [8, 76, 2], [10, 79, 2], [12, 83, 4]],
      [[0, 79, 2], [2, 84, 2], [4, 88, 2], [6, 84, 2], [8, 79, 2], [10, 84, 2], [12, 88, 4]],
      [[0, 78, 2], [2, 81, 2], [4, 86, 2], [6, 81, 2], [8, 78, 2], [10, 81, 2], [12, 86, 4]],
      [[0, 83, 4], [4, 87, 4], [8, 90, 4], [12, 95, 4]],
    ],
    leadWave: 'pulse25',
    leadVol: 0.04,
    drums: { kick: [0, 6, 8], snare: [4, 12], hat: [0, 2, 4, 6, 8, 10, 12, 14] },
  },
  {
    id: 'victory',
    title: 'Small Victory',
    blurb: 'A jaunty little fanfare that never quite stops grinning.',
    bpm: 124,
    chords: [[55, 59, 62, 67], [50, 54, 57, 62], [52, 55, 59, 64], [48, 52, 55, 60], [55, 59, 62, 67], [50, 54, 57, 62], [48, 52, 55, 60], [50, 54, 57, 62]],
    bass: [43, 38, 40, 36, 43, 38, 36, 38],
    bassPat: [[0, 3, 0], [4, 2, 0], [6, 2, 7], [8, 3, 0], [12, 2, 0], [14, 2, 7]],
    lead: [
      [[0, 79, 4], [4, 83, 2], [6, 86, 2], [8, 83, 4], [12, 79, 2], [14, 81, 2]],
      [[0, 81, 4], [4, 78, 4], [8, 81, 4], [12, 86, 4]],
      [[0, 83, 4], [4, 79, 2], [6, 83, 2], [8, 88, 4], [12, 86, 4]],
      [[0, 84, 4], [4, 79, 4], [8, 76, 4], [12, 79, 4]],
      [[0, 79, 2], [2, 83, 2], [4, 86, 4], [8, 91, 4], [12, 86, 4]],
      [[0, 90, 4], [4, 86, 4], [8, 81, 4], [12, 78, 4]],
      [[0, 88, 4], [4, 84, 4], [8, 79, 4], [12, 84, 2], [14, 88, 2]],
      [[0, 86, 8], [8, 81, 4], [12, 78, 2], [14, 81, 2]],
    ],
    leadWave: 'square',
    leadVol: 0.034,
    arp: { pat: [0, -1, 1, -1, 2, -1, 1, -1, 0, -1, 1, -1, 2, -1, 3, -1], wave: 'pulse125', vol: 0.014 },
    drums: { kick: [0, 8], snare: [4, 12], hat: [2, 6, 10, 14] },
  },
]

export type MusicChoice = { id: string; title: string; blurb: string; kind: 'live' | 'generated' | 'file'; credit?: string }
export const musicTracks: MusicChoice[] = [
  { id: 'midnight', title: 'Midnight loop', blurb: 'A slow generative lullaby that never repeats exactly.', kind: 'generated' },
  ...TRACKS.map((t) => ({ id: t.id, title: t.title, blurb: t.blurb, kind: 'live' as const })),
  ...fileTracks.map((f) => ({ id: 'file:' + f.src, title: f.title, blurb: f.credit, kind: 'file' as const, credit: f.credit })),
]

let ctx: AudioContext | null = null
let master: GainNode | null = null
let tone: BiquadFilterNode | null = null
let noiseBuf: AudioBuffer | null = null
let timer = 0
let step = 0
let next = 0
let dark = false
let playing = false
let current = 'midnight'
let audioEl: HTMLAudioElement | null = null
const waves: Record<string, PeriodicWave> = {}
const LOUD = 2.2 // the tracks are mixed quietly so nothing clips; this brings the slider up to a normal listening level

function pulse(c: BaseAudioContext, duty: number) {
  const n = 64
  const real = new Float32Array(n)
  const imag = new Float32Array(n)
  for (let k = 1; k < n; k++) real[k] = (2 / (k * Math.PI)) * Math.sin(k * Math.PI * duty)
  return c.createPeriodicWave(real, imag)
}
function wave(w: string): { type?: OscillatorType; custom?: PeriodicWave } {
  if (!ctx) return { type: 'square' }
  if (w === 'pulse25') return { custom: (waves.p25 ??= pulse(ctx, 0.25)) }
  if (w === 'pulse125') return { custom: (waves.p125 ??= pulse(ctx, 0.125)) }
  return { type: w as OscillatorType }
}

function osc(t: number, midi: number, len: number, w: string, vol: number, attack = 0.006) {
  if (!ctx || !master) return
  const o = ctx.createOscillator()
  const g = ctx.createGain()
  const k = wave(w)
  if (k.custom) o.setPeriodicWave(k.custom)
  else o.type = k.type ?? 'square'
  o.frequency.value = hz(midi)
  g.gain.setValueAtTime(0.0001, t)
  g.gain.exponentialRampToValueAtTime(vol, t + attack)
  g.gain.setValueAtTime(vol * 0.8, t + Math.max(attack + 0.001, len * 0.6))
  g.gain.exponentialRampToValueAtTime(0.0001, t + len)
  o.connect(g).connect(master)
  o.start(t)
  o.stop(t + len + 0.03)
}
function kick(t: number, vol = 0.14) {
  if (!ctx || !master) return
  const o = ctx.createOscillator(); const g = ctx.createGain()
  o.type = 'triangle'
  o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(45, t + 0.12)
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.16)
  o.connect(g).connect(master); o.start(t); o.stop(t + 0.2)
}
function noise(t: number, len: number, vol: number, hp: number) {
  if (!ctx || !master) return
  if (!noiseBuf) {
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate)
    const d = noiseBuf.getChannelData(0)
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1
  }
  const s = ctx.createBufferSource(); s.buffer = noiseBuf
  const f = ctx.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = hp
  const g = ctx.createGain()
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + len)
  s.connect(f).connect(g).connect(master); s.start(t); s.stop(t + len + 0.02)
}

/* ---- the generative lullaby (first track) ---- */
const BAR = [[57, 60, 64, 67], [53, 57, 60, 64], [48, 52, 55, 59], [55, 59, 62, 65]]
const BAR_DARK = [[50, 53, 57, 60], [46, 50, 53, 57], [53, 57, 60, 64], [48, 52, 55, 58]]
const PENT = [69, 72, 74, 76, 79, 81]
function midnight(spb: number) {
  const bar = Math.floor(step / 8) % 4
  const i = step % 8
  const chord = (dark ? BAR_DARK : BAR)[bar]
  osc(next, chord[[0, 1, 2, 3, 2, 1, 2, 1][i]] + 12, spb * 1.6, 'square', 0.018)
  if (i === 0 || i === 4) osc(next, chord[0] - 12, spb * 3.4, 'triangle', 0.07)
  if (i === 0) chord.slice(0, 3).forEach((m) => osc(next, m, spb * 7.5, 'triangle', 0.03))
  if (i % 4 === 2 && Math.random() < 0.45) osc(next, PENT[Math.floor(Math.random() * PENT.length)] + (dark ? -12 : 0), spb * 3, 'sine', 0.035)
}

/* ---- the written loops ---- */
function play(tr: Track, s16: number, t: number) {
  const bars = tr.chords.length
  const total = Math.floor(s16 / 16)
  const bar = total % bars
  const pass = Math.floor(total / bars)
  const s = s16 % 16
  const d = 60 / tr.bpm / 4
  for (const [st, m, len] of tr.lead[bar]) {
    if (st === s) {
      osc(t, m, d * len * 0.95, tr.leadWave, tr.leadVol)
      if (pass % 2 === 1) osc(t, m + 12, d * len * 0.9, 'pulse125', tr.leadVol * 0.35) // octave shimmer on every second pass
    }
  }
  const ch = tr.chords[bar]
  if (tr.arp) {
    const idx = tr.arp.pat[s]
    if (idx >= 0) {
      const all = [...ch, ...ch.map((m) => m + 12)]
      osc(t, all[idx % all.length] + (tr.arp.wave === 'triangle' ? 12 : 0), d * 1.8, tr.arp.wave, tr.arp.vol)
    }
  }
  for (const [st, len, semi] of tr.bassPat) if (st === s) osc(t, tr.bass[bar] + semi, d * len * 0.9, 'triangle', 0.085)
  if (tr.drums) {
    if (tr.drums.kick.includes(s)) kick(t)
    if (tr.drums.snare.includes(s)) noise(t, 0.09, 0.04, 1800)
    if (tr.drums.hat.includes(s)) noise(t, 0.035, 0.016, 7000)
  }
}

function schedule() {
  if (!ctx) return
  const tr = TRACKS.find((x) => x.id === current)
  while (next < ctx.currentTime + 0.6) {
    if (tr) {
      play(tr, step, next)
      next += 60 / tr.bpm / 4
    } else {
      const spb = 60 / (dark ? 66 : 84) / 2
      midnight(spb)
      next += spb
    }
    step++
  }
}

function ensureCtx(vol: number) {
  if (ctx) return
  ctx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)()
  master = ctx.createGain()
  master.gain.value = vol * LOUD
  tone = ctx.createBiquadFilter()
  tone.type = 'lowpass'
  tone.frequency.value = dark ? 1800 : 18000
  master.connect(tone).connect(ctx.destination)
}

export function musicPlaying() { return playing }
export function getMusicTrack() { return current }
export function setMusicDark(d: boolean) {
  dark = d
  if (tone && ctx) tone.frequency.setTargetAtTime(d ? 1800 : 18000, ctx.currentTime, 0.4) // the Dark Hour muffles everything, like being underwater
}
export function setMusicVolume(v: number) {
  if (master && ctx) master.gain.setTargetAtTime(v * LOUD, ctx.currentTime, 0.05)
  if (audioEl) audioEl.volume = Math.min(1, v)
}
function stopSources() {
  window.clearInterval(timer)
  if (audioEl) { audioEl.pause(); audioEl = null }
}
export function startMusic(vol = 0.9, id = current) {
  try {
    current = id
    stopSources()
    if (id.startsWith('file:')) {
      audioEl = new Audio(id.slice(5))
      audioEl.loop = true
      audioEl.volume = Math.min(1, vol)
      void audioEl.play()
      if (master && ctx) master.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.05)
      playing = true
      return
    }
    ensureCtx(vol)
    void ctx!.resume()
    master!.gain.setTargetAtTime(vol * LOUD, ctx!.currentTime, 0.05)
    next = ctx!.currentTime + 0.1
    step = 0
    timer = window.setInterval(schedule, 120)
    schedule()
    playing = true
  } catch {
    playing = false
  }
}
export function setMusicTrack(id: string, vol: number) {
  current = id
  if (playing) startMusic(vol, id)
}
export function stopMusic() {
  stopSources()
  if (master && ctx) master.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.2)
  window.setTimeout(() => { if (!playing) void ctx?.suspend() }, 600)
  playing = false
}
