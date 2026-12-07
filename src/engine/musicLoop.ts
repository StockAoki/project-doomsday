import { Howl } from 'howler'

/* ═══════════════════════════════════════════════════════════════
   Pista de música en bucle con fundido cruzado.
   Las pistas de la biblioteca son piezas completas (empiezan y acaban
   como canciones): el bucle nativo saltaría del acorde final al primer
   compás. Aquí, unos segundos antes del final arranca una copia nueva
   desde el principio y ambas se cruzan. Nunca suenan más de dos copias.
   ═══════════════════════════════════════════════════════════════ */

/** Duración del fundido cruzado al dar la vuelta (ms). */
export const LOOP_CROSSFADE = 4000

export class MusicLoop {
  private cur: Howl
  private prev: Howl | null = null
  private level = 0
  private paused = true
  private dead = false
  private timer: number
  private readonly src: string
  private readonly onError: () => void

  constructor(src: string, onError: () => void) {
    this.src = src
    this.onError = onError
    this.cur = this.make()
    this.timer = window.setInterval(() => this.tick(), 250)
  }

  /** Empieza (o reanuda) y sube hasta `level` en `ms`. */
  play(level: number, ms: number) {
    if (this.dead) return
    this.level = level
    this.paused = false
    const h = this.cur
    const fadeIn = () => {
      if (!this.dead && !this.paused && this.cur === h) h.fade(h.volume(), this.level, ms)
    }
    if (h.playing()) fadeIn()
    else {
      h.once('play', fadeIn)
      h.play()
    }
  }

  /** Cambia el volumen sin detener la reproducción. */
  fadeTo(level: number, ms: number) {
    if (this.dead) return
    this.level = level
    this.cur.fade(this.cur.volume(), level, ms)
    this.dropPrev(Math.min(ms, 300))
  }

  pause() {
    this.paused = true
    this.cur.pause()
    this.dropPrev(0)
  }

  playing() {
    return !this.dead && !this.paused && this.cur.playing()
  }

  /** Fundido de salida y liberación completa (no se puede reutilizar). */
  destroy(ms: number) {
    if (this.dead) return
    this.dead = true
    window.clearInterval(this.timer)
    const all = [this.cur, this.prev].filter(Boolean) as Howl[]
    this.prev = null
    all.forEach((h) => h.fade(h.volume(), 0, ms))
    window.setTimeout(() => all.forEach((h) => h.unload()), ms + 60)
  }

  private make(): Howl {
    const h: Howl = new Howl({
      src: [this.src],
      html5: true,
      loop: false,
      volume: 0,
      onloaderror: () => {
        if (h === this.cur) this.onError()
      },
      // Respaldo: si el temporizador no llegó a tiempo (pestaña en segundo plano), se reinicia igual.
      onend: () => {
        if (h === this.cur && !this.dead && !this.paused) this.wrap(400)
      },
    })
    return h
  }

  private tick() {
    if (this.dead || this.paused) return
    const h = this.cur
    const duration = h.duration()
    if (!duration || !h.playing() || duration * 1000 < LOOP_CROSSFADE * 3) return
    const left = (duration - (h.seek() as number)) * 1000
    if (left <= LOOP_CROSSFADE) this.wrap(Math.max(300, left))
  }

  /** Arranca una copia desde el principio y cruza ambas en `ms`. */
  private wrap(ms: number) {
    this.dropPrev(0)
    const old = this.cur
    this.prev = old
    old.fade(old.volume(), 0, ms)
    window.setTimeout(() => {
      if (this.prev === old) this.dropPrev(0)
    }, ms + 80)
    const next = this.make()
    this.cur = next
    next.once('play', () => {
      if (!this.dead && this.cur === next) next.fade(0, this.level, ms)
    })
    next.play()
  }

  private dropPrev(ms: number) {
    const p = this.prev
    if (!p) return
    this.prev = null
    if (ms <= 0) p.unload()
    else {
      p.fade(p.volume(), 0, ms)
      window.setTimeout(() => p.unload(), ms + 60)
    }
  }
}
