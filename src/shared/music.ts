/**
 * The invitation's music, made in the browser: a soft organ hymn that loops
 * quietly behind the page.
 * If a recording is set in the wedding details it is played instead.
 *
 * Browsers only let a page make sound once the guest has touched it, so the
 * music tries to start as soon as the page loads and, if the browser holds it
 * back, starts on the guest's first tap anywhere (the intro included).
 */

const hz = (midi: number) => 440 * 2 ** ((midi - 69) / 12)

/* Organ: a slow hymn in D major, one chord every few seconds (bass + three voices),
   with a quiet flute line on top. */
const CHORDS = [
  [38, 57, 62, 66],
  [49, 57, 61, 64],
  [47, 54, 62, 66],
  [43, 55, 62, 67],
  [42, 57, 62, 66],
  [40, 55, 59, 67],
  [45, 57, 61, 64],
  [38, 57, 62, 66],
]
const MELODY = [
  [74, 76],
  [73, 69],
  [71, 74],
  [74, 71],
  [69, 66],
  [67, 71],
  [69, 73],
  [74, 74],
]
const CHORD_SECS = 4.2
const VOLUME = 0.5

/** Only one player may sound at a time (e.g. after a hot reload or a second start). */
let active: WeddingMusic | null = null

export class WeddingMusic {
  private ctx?: AudioContext
  private master?: GainNode
  private dry?: GainNode
  private wet?: ConvolverNode
  private timer = 0
  private nextChord = 0
  private chordIndex = 0
  private file?: HTMLAudioElement
  /** On unless the guest mutes it. */
  private wanted = true
  playing = false

  constructor(
    private src = '',
    private onChange: (playing: boolean) => void = () => {},
  ) {
    if (active) active.dispose()
    active = this
    document.addEventListener('visibilitychange', this.onVisibility)
  }

  private set(p: boolean) {
    if (this.playing === p) return
    this.playing = p
    this.onChange(p)
  }

  /** Try to play now; if the browser says not yet, wait for the first tap or key. */
  start() {
    if (!this.wanted) return
    if (this.src) {
      // An <audio> element still plays when an iPhone is on silent; full volume for phone speakers.
      this.file ??= Object.assign(new Audio(this.src), { loop: true, volume: 1, preload: 'auto' })
      this.file.play().then(() => this.set(true), () => this.waitForTap())
      return
    }
    if (!this.ctx) this.begin()
    const ctx = this.ctx!
    void ctx.resume().then(() => {
      if (ctx.state === 'running' && this.wanted) this.set(true)
      else this.waitForTap()
    })
    // Some browsers leave resume() pending instead of refusing it.
    window.setTimeout(() => ctx.state !== 'running' && this.waitForTap(), 300)
  }

  /** Mute: silence at once, then stop the audio clock. */
  pause() {
    this.wanted = false
    this.set(false)
    if (this.file) return this.file.pause()
    const ctx = this.ctx
    if (!ctx || !this.master) return
    const g = this.master.gain
    g.cancelScheduledValues(ctx.currentTime)
    g.setValueAtTime(0, ctx.currentTime)
    void ctx.suspend()
  }

  /** Unmute (also the guest's own tap, so the browser allows it). */
  resume() {
    this.wanted = true
    if (this.file || !this.ctx) return this.start()
    const ctx = this.ctx
    void ctx.resume().then(() => {
      if (!this.wanted || !this.master) return
      const g = this.master.gain
      const now = ctx.currentTime
      g.cancelScheduledValues(now)
      g.setValueAtTime(0.0001, now)
      g.exponentialRampToValueAtTime(VOLUME, now + 0.8)
      // carry on from now rather than replaying notes missed while muted
      this.nextChord = Math.max(this.nextChord, now + 0.1)
      this.set(true)
    })
  }

  dispose() {
    this.wanted = false
    this.playing = false
    window.clearInterval(this.timer)
    this.stopWaiting()
    document.removeEventListener('visibilitychange', this.onVisibility)
    this.file?.pause()
    if (this.ctx && this.ctx.state !== 'closed') void this.ctx.close()
    if (active === this) active = null
  }

  /* ---- waiting for the first touch ---- */

  private static GESTURES = ['pointerup', 'touchend', 'keydown', 'click'] as const

  private waiting = false

  private waitForTap() {
    if (this.waiting || !this.wanted) return
    this.waiting = true
    WeddingMusic.GESTURES.forEach((e) => document.addEventListener(e, this.onTap, { capture: true }))
  }

  private stopWaiting() {
    if (!this.waiting) return
    this.waiting = false
    WeddingMusic.GESTURES.forEach((e) => document.removeEventListener(e, this.onTap, { capture: true }))
  }

  private onTap = (e: Event) => {
    // the speaker button handles its own tap (it may be the guest saying "no music")
    if (e.target instanceof Element && e.target.closest('.music-toggle')) return
    this.stopWaiting()
    if (this.wanted) this.resume()
  }

  /** Go quiet while the page is in a background tab; come back if it was playing. */
  private onVisibility = () => {
    if (document.hidden) {
      this.file?.pause()
      void this.ctx?.suspend()
    } else if (this.wanted && this.playing) {
      if (this.file) void this.file.play()
      else void this.ctx?.resume()
    }
  }

  /** Build the audio graph and start the hymn's clock (it only runs once allowed). */
  private begin() {
    this.setup()
    const ctx = this.ctx!
    const now = ctx.currentTime + 0.05
    this.master!.gain.setValueAtTime(0.0001, now)
    this.master!.gain.exponentialRampToValueAtTime(VOLUME, now + 1.5)
    this.nextChord = now + 0.2
    this.chordIndex = 0
    this.timer = window.setInterval(() => this.schedule(), 400)
  }

  private setup() {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    const ctx = new Ctx()
    this.ctx = ctx
    this.master = ctx.createGain()
    this.master.gain.value = 0.0001
    this.master.connect(ctx.destination)
    // a stone church: a long, soft reverb made from decaying noise
    this.wet = ctx.createConvolver()
    const len = Math.floor(ctx.sampleRate * 4)
    const ir = ctx.createBuffer(2, len, ctx.sampleRate)
    for (let c = 0; c < 2; c++) {
      const d = ir.getChannelData(c)
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2)
    }
    this.wet.buffer = ir
    const wetGain = ctx.createGain()
    wetGain.gain.value = 0.42
    this.wet.connect(wetGain).connect(this.master)
    this.dry = ctx.createGain()
    this.dry.gain.value = 0.75
    this.dry.connect(this.master)
  }

  private out(node: AudioNode) {
    node.connect(this.dry!)
    node.connect(this.wet!)
  }

  /** One organ note: a few pipe harmonics with a slow swell. */
  private pipe(midi: number, t: number, dur: number, vol: number, flute = false) {
    const ctx = this.ctx!
    const f = hz(midi)
    const env = ctx.createGain()
    env.gain.setValueAtTime(0.0001, t)
    env.gain.linearRampToValueAtTime(vol, t + 0.7)
    env.gain.setValueAtTime(vol, t + dur - 0.2)
    env.gain.linearRampToValueAtTime(0.0001, t + dur + 1.2)
    const lp = ctx.createBiquadFilter()
    lp.type = 'lowpass'
    lp.frequency.value = flute ? 3200 : 2200
    env.connect(lp)
    this.out(lp)
    const harmonics = flute ? [[1, 1], [2, 0.18]] : [[1, 1], [2, 0.55], [3, 0.22], [4, 0.16], [6, 0.06]]
    for (const [r, a] of harmonics) {
      const o = ctx.createOscillator()
      o.frequency.value = f * r
      const g = ctx.createGain()
      g.gain.value = a
      o.connect(g).connect(env)
      o.start(t)
      o.stop(t + dur + 1.3)
    }
  }

  private schedule() {
    const ctx = this.ctx
    if (!ctx || ctx.state !== 'running') return
    while (this.nextChord < ctx.currentTime + 1.5) {
      const t = this.nextChord
      const i = this.chordIndex
      CHORDS[i].forEach((m, v) => this.pipe(m, t, CHORD_SECS, v === 0 ? 0.05 : 0.032))
      MELODY[i].forEach((m, k) => this.pipe(m, t + (k * CHORD_SECS) / 2, CHORD_SECS / 2, 0.026, true))
      this.chordIndex = (i + 1) % CHORDS.length
      this.nextChord += CHORD_SECS
    }
  }
}
