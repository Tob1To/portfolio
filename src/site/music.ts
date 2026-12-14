// An original, endlessly looping chiptune lullaby made live with WebAudio, so there is no audio file
// and no copyright issue. Slow minor chords, a soft arpeggio, a bass note and the odd bell.
let ctx: AudioContext | null = null
let master: GainNode | null = null
let timer = 0
let step = 0
let next = 0
let dark = false
let playing = false

const BAR = [
  [57, 60, 64, 67], // Am7
  [53, 57, 60, 64], // Fmaj7
  [48, 52, 55, 59], // Cmaj7
  [55, 59, 62, 65], // G7
]
const BAR_DARK = [
  [50, 53, 57, 60], // Dm7
  [46, 50, 53, 57], // Bbmaj7
  [53, 57, 60, 64], // Fmaj7
  [48, 52, 55, 58], // C7
]
const PENT = [69, 72, 74, 76, 79, 81]
const hz = (m: number) => 440 * Math.pow(2, (m - 69) / 12)

function note(t: number, midi: number, len: number, type: OscillatorType, vol: number) {
  if (!ctx || !master) return
  const o = ctx.createOscillator()
  const g = ctx.createGain()
  o.type = type
  o.frequency.value = hz(midi)
  g.gain.setValueAtTime(0.0001, t)
  g.gain.exponentialRampToValueAtTime(vol, t + 0.02)
  g.gain.exponentialRampToValueAtTime(0.0001, t + len)
  o.connect(g).connect(master)
  o.start(t)
  o.stop(t + len + 0.05)
}

function schedule() {
  if (!ctx) return
  const spb = 60 / (dark ? 66 : 84) / 2 // eighth note
  while (next < ctx.currentTime + 0.6) {
    const bar = Math.floor(step / 8) % 4
    const i = step % 8
    const chord = (dark ? BAR_DARK : BAR)[bar]
    // arpeggio
    note(next, chord[[0, 1, 2, 3, 2, 1, 2, 1][i]] + 12, spb * 1.6, 'square', 0.018)
    // bass on beat 1 and 5
    if (i === 0 || i === 4) note(next, chord[0] - 12, spb * 3.4, 'triangle', 0.07)
    // pad on bar start
    if (i === 0) chord.slice(0, 3).forEach((m) => note(next, m, spb * 7.5, 'triangle', 0.03))
    // occasional bell
    if (i % 4 === 2 && Math.random() < 0.45) note(next, PENT[Math.floor(Math.random() * PENT.length)] + (dark ? -12 : 0), spb * 3, 'sine', 0.035)
    next += spb
    step++
  }
}

export function musicPlaying() { return playing }
export function setMusicDark(d: boolean) { dark = d }
export function setMusicVolume(v: number) {
  if (master && ctx) master.gain.setTargetAtTime(v, ctx.currentTime, 0.05)
}
export function startMusic(vol = 0.9) {
  try {
    if (!ctx) {
      ctx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)()
      master = ctx.createGain()
      master.gain.value = vol
      master.connect(ctx.destination)
    }
    void ctx.resume()
    master!.gain.setTargetAtTime(vol, ctx.currentTime, 0.05)
    next = ctx.currentTime + 0.1
    step = 0
    window.clearInterval(timer)
    timer = window.setInterval(schedule, 150)
    schedule()
    playing = true
  } catch {
    playing = false
  }
}
export function stopMusic() {
  window.clearInterval(timer)
  if (master && ctx) master.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.2)
  window.setTimeout(() => { if (!playing) void ctx?.suspend() }, 600)
  playing = false
}
