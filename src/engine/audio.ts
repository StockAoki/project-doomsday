import { Howl, Howler } from 'howler'
import { AUDIO_LIBRARY } from '../data/audio'
import { asset, hasAsset, resolveAsset } from '../lib/asset'
import type { SfxName } from '../types/presentation'
import { MusicLoop } from './musicLoop'
import { settings } from './settings'

/* ═══════════════════════════════════════════════════════════════
   Motor de audio
   - Archivos reales → Howler (música en streaming HTML5, efectos en Web Audio).
   - Sin archivo → sonidos sintetizados con Web Audio como provisionales.
   El volumen maestro y el silencio se aplican a ambos caminos.
   ═══════════════════════════════════════════════════════════════ */

type MusicKey = keyof typeof AUDIO_LIBRARY.music

/** Fundido entre atmósferas y al entrar/salir de un silencio narrativo (ms). */
const MUSIC_FADE = 1400
/**
 * Nivel de la música respecto al volumen maestro. Las pistas de la biblioteca
 * están normalizadas a −18 LUFS: a 0,7 quedan como fondo (≈ −21 LUFS) bajo la
 * voz del presentador, sin competir con los efectos.
 */
const MUSIC_LEVEL = 0.7
/** Música «una vez» dentro de una escena en silencio narrativo (las notas piden que suene muy bajo). */
const CLIP_MUSIC_LEVEL = 0.35
/**
 * Efectos de capítulo (lote 09): los archivos ya vienen normalizados por tipo
 * (golpes −16 LUFS, latido −18, tictac −22, vinilo −29), así que suenan a 1
 * sobre la música (≈ −21 LUFS efectivos).
 */
const SFX_LEVEL = 1
/** Dos disparos del mismo efecto más juntos que esto son uno solo (callbacks duplicados, StrictMode). */
const RETRIGGER_MS = 250
/** Fundido con el que se cortan los efectos largos al cambiar de escena. */
const SCENE_SFX_FADE = 600

class AudioEngine {
  private ctx: AudioContext | null = null
  private master: GainNode | null = null
  private drone: { stop: () => void; gain: GainNode } | null = null
  private music: MusicLoop | null = null
  private musicId: string | null = null
  /** Nivel actual de la música (MUSIC_LEVEL × `musicLevel` de la escena). */
  private musicLevel = MUSIC_LEVEL
  private sfxCache = new Map<string, Howl>()
  private failed = new Set<string>()
  private clips = new Set<Howl>()
  /** Efectos de capítulo sonando, uno por archivo (o por respaldo sintetizado). */
  private effects = new Map<string, { at: number; stop: (fade: number) => void }>()
  /** > 0 mientras se completa una línea de tiempo de golpe (ver `quietly`). */
  private quiet = 0
  /** Reproductores de vídeo abiertos (VideoSlot, TrailerPlayer): la música se atenúa mientras haya alguno. */
  private ducks = 0
  private ducked = false

  constructor() {
    settings.subscribe(() => this.applyVolume())
  }

  /** Debe llamarse desde un gesto del usuario (clic / tecla). */
  unlock() {
    if (!this.ctx) {
      const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      if (!AC) return
      this.ctx = new AC()
      this.master = this.ctx.createGain()
      this.master.connect(this.ctx.destination)
    }
    void this.ctx.resume()
    this.applyVolume()
    // Si ya tocaba el ambiente sintetizado (sin contexto no pudo arrancar), empieza ahora.
    if (this.musicId === '__drone__' && !this.drone) this.startDrone()
  }

  private get level() {
    const { volume, muted } = settings.get()
    return muted ? 0 : volume
  }

  private applyVolume() {
    const v = this.level
    Howler.volume(v)
    if (this.ctx && this.master) this.master.gain.setTargetAtTime(v, this.ctx.currentTime, 0.08)
  }

  /* ─────────────── Música ─────────────── */

  /**
   * Cambia la música de fondo con fundido cruzado.
   * Acepta una clave de AUDIO_LIBRARY.music o una ruta en public/assets.
   * Si no hay archivo disponible, suena el dron ambiental sintetizado.
   * `level` (0–1) escala MUSIC_LEVEL; con la misma pista y otro nivel, solo hace un fundido.
   */
  playMusic(keyOrPath: MusicKey | string | null, level = 1) {
    const path = keyOrPath && keyOrPath in AUDIO_LIBRARY.music ? AUDIO_LIBRARY.music[keyOrPath as MusicKey] : keyOrPath
    // Se compara el ARCHIVO resuelto (ruta original o biblioteca compartida):
    // dos escenas seguidas con rutas distintas que comparten pista no la reinician.
    const file = path ? (resolveAsset(path)?.path ?? null) : null
    const id = file && !this.failed.has(file) ? file : '__drone__'
    const target = MUSIC_LEVEL * Math.min(1, Math.max(0, level))
    if (id === this.musicId) {
      if (target !== this.musicLevel) {
        this.musicLevel = target
        if (this.music && !this.ducked && !settings.get().paused) this.music.fadeTo(target, MUSIC_FADE)
      }
      return
    }
    this.musicId = id
    this.musicLevel = target

    // Fundido cruzado: la atmósfera anterior se apaga mientras entra la nueva.
    this.music?.destroy(MUSIC_FADE)
    this.music = null

    if (id === '__drone__' || !path) {
      this.startDrone()
      return
    }

    this.stopDrone()
    const loop = new MusicLoop(asset(path), () => {
      console.warn(`[audio] No se pudo cargar la música "${path}". Usando ambiente sintetizado.`)
      this.failed.add(id)
      if (this.musicId === id) {
        this.music?.destroy(0)
        this.music = null
        this.startDrone()
      }
    })
    this.music = loop
    if (!this.ducked && !settings.get().paused) loop.play(this.musicLevel, MUSIC_FADE)
  }

  /** Silencio narrativo: apaga la atmósfera y la libera (un vídeo que se cierre después no la recupera). */
  stopMusic() {
    this.musicId = null
    this.music?.destroy(MUSIC_FADE)
    this.music = null
    this.stopDrone()
  }

  /* ─────────────── Efectos ─────────────── */

  /**
   * Ejecuta `fn` sin efectos de sonido: lo usa `useSteps` al completar de golpe
   * la línea de tiempo anterior (el presentador avanzó rápido) y al reentrar en
   * una escena con todos los pasos revelados. Así un efecto no suena tarde,
   * apilado con el del paso nuevo, ni todos a la vez al volver atrás.
   * La música «una vez» (pistas de shared/music) no se ve afectada.
   */
  quietly<T>(fn: () => T): T {
    this.quiet++
    try {
      return fn()
    } finally {
      this.quiet--
    }
  }

  /** Corta con un fundido los efectos de capítulo que sigan sonando (cambio de escena, salida). */
  releaseEffects(fade = SCENE_SFX_FADE) {
    this.effects.forEach((e) => e.stop(fade))
    this.effects.clear()
  }

  /**
   * Descarga y decodifica un efecto por adelantado (queda en la caché de Howler),
   * para que su primer disparo suene sin retraso y coincida con la animación.
   */
  preload(path: string | undefined) {
    if (path && hasAsset(path) && !this.failed.has(path)) this.howl(path, () => {})
  }

  sfx(name: SfxName) {
    if (this.quiet || this.ducked) return
    const path = AUDIO_LIBRARY.sfx[name]
    if (hasAsset(path) && !this.failed.has(path)) {
      this.howl(path, () => this.synth(name)).play()
      return
    }
    this.synth(name)
  }

  /**
   * Reproduce un clip puntual (bloques de audio, música «una vez» de una escena).
   * Devuelve una función para detenerlo. Si el clip es una pista de la biblioteca
   * de música (shared/music), suena en streaming, bajo (CLIP_MUSIC_LEVEL) y con
   * fundidos de entrada y salida; si no, es un efecto (SFX_LEVEL).
   * Efectos: uno por archivo. Un segundo disparo en menos de RETRIGGER_MS se
   * ignora; uno posterior corta el anterior (fundido corto) y lo relanza, en
   * vez de apilar copias (clics repetidos en tarjetas, pasos seguidos).
   */
  playClip(path: string | undefined, fallback?: SfxName): () => void {
    const resolved = path ? resolveAsset(path)?.path : undefined
    const isMusic = resolved?.startsWith('shared/music/') ?? false
    // Sin efectos durante un salto de línea de tiempo ni con un vídeo abierto (no sonarían a tiempo).
    if (!isMusic && (this.quiet || this.ducked)) return () => {}
    const key = resolved ?? path ?? fallback ?? ''
    if (!isMusic) {
      const prev = this.effects.get(key)
      if (prev && performance.now() - prev.at < RETRIGGER_MS) return () => {}
      prev?.stop(120)
      this.effects.delete(key)
    }

    if (!path || !hasAsset(path) || this.failed.has(path)) {
      if (fallback) {
        this.synth(fallback)
        this.effects.set(key, { at: performance.now(), stop: () => {} })
      }
      return () => {}
    }
    let stopped = false
    const howl = new Howl({
      src: [asset(path)],
      html5: isMusic,
      volume: isMusic ? 0 : SFX_LEVEL,
      onloaderror: () => {
        // Una carga interrumpida al salir de la escena no es un archivo roto.
        if (stopped) return
        console.warn(`[audio] No se pudo cargar "${path}".`)
        this.failed.add(path)
        if (fallback) this.synth(fallback)
      },
      onend: () => {
        this.clips.delete(howl)
        if (this.effects.get(key)?.stop === stop) this.effects.delete(key)
      },
    })
    if (isMusic) howl.once('play', () => !stopped && howl.fade(0, CLIP_MUSIC_LEVEL, 2000))
    this.clips.add(howl)
    if (!this.ducked && !settings.get().paused) howl.play()
    const stop = (fade = 0) => {
      if (stopped) return
      stopped = true
      this.clips.delete(howl)
      if (this.effects.get(key)?.stop === stop) this.effects.delete(key)
      const ms = isMusic ? 1000 : fade
      if (ms > 0 && howl.playing()) {
        howl.fade(howl.volume(), 0, ms)
        window.setTimeout(() => howl.unload(), ms + 60)
      } else {
        howl.stop()
        howl.unload()
      }
    }
    if (!isMusic) this.effects.set(key, { at: performance.now(), stop })
    return () => stop()
  }

  /**
   * Atenúa la música y los clips mientras un reproductor de vídeo está abierto
   * (cuenta referencias: varias llamadas se equilibran). Al cerrar todos los
   * reproductores, la música y el dron vuelven a su nivel.
   */
  duck(on: boolean) {
    this.ducks = Math.max(0, this.ducks + (on ? 1 : -1))
    const ducked = this.ducks > 0
    if (ducked === this.ducked) return
    this.ducked = ducked
    const m = this.music
    if (ducked) {
      if (m) {
        m.fadeTo(0, 400)
        window.setTimeout(() => {
          if (this.ducked && this.music === m) m.pause()
        }, 450)
      }
      // Los efectos se cortan (no deben reanudarse al cerrar el vídeo); la música «una vez» se pausa.
      this.releaseEffects(300)
      this.clips.forEach((c) => c.pause())
    } else if (!settings.get().paused) {
      // play() es asíncrono en html5: MusicLoop lanza el fundido cuando de verdad suena.
      m?.play(this.musicLevel, 900)
      this.clips.forEach((c) => c.play())
    }
    if (this.ctx && this.drone) this.drone.gain.gain.setTargetAtTime(ducked ? 0 : 0.055, this.ctx.currentTime, 0.3)
  }

  /** Pausa global (tecla P). */
  setPaused(paused: boolean) {
    if (!this.ducked) {
      if (paused) this.music?.pause()
      else this.music?.play(this.musicLevel, 300)
      this.clips.forEach((h) => (paused ? h.pause() : h.play()))
    }
    if (this.ctx) void (paused ? this.ctx.suspend() : this.ctx.resume())
  }

  private howl(path: string, onFail: () => void): Howl {
    let h = this.sfxCache.get(path)
    if (!h) {
      h = new Howl({
        src: [asset(path)],
        onloaderror: () => {
          console.warn(`[audio] No se pudo cargar el efecto "${path}".`)
          this.failed.add(path)
          onFail()
        },
      })
      this.sfxCache.set(path, h)
    }
    return h
  }

  /* ─────────────── Síntesis provisional ─────────────── */

  private startDrone() {
    if (!this.ctx || !this.master || this.drone) return
    const ctx = this.ctx
    const out = ctx.createGain()
    out.gain.value = 0
    out.gain.setTargetAtTime(this.ducked ? 0 : 0.055, ctx.currentTime, 1.5)

    const filter = ctx.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.value = 320
    filter.Q.value = 6

    const lfo = ctx.createOscillator()
    const lfoGain = ctx.createGain()
    lfo.frequency.value = 0.07
    lfoGain.gain.value = 160
    lfo.connect(lfoGain).connect(filter.frequency)

    const oscs = [55, 55.4, 82.4, 110.2].map((f, i) => {
      const o = ctx.createOscillator()
      o.type = i < 2 ? 'sawtooth' : 'triangle'
      o.frequency.value = f
      o.connect(filter)
      return o
    })
    filter.connect(out).connect(this.master)
    oscs.forEach((o) => o.start())
    lfo.start()

    this.drone = {
      gain: out,
      stop: () => {
        out.gain.setTargetAtTime(0, ctx.currentTime, 0.6)
        window.setTimeout(() => {
          oscs.forEach((o) => o.stop())
          lfo.stop()
          out.disconnect()
        }, 2500)
      },
    }
  }

  private stopDrone() {
    this.drone?.stop()
    this.drone = null
  }

  private noise(duration: number): AudioBufferSourceNode | null {
    if (!this.ctx) return null
    const len = Math.floor(this.ctx.sampleRate * duration)
    const buffer = this.ctx.createBuffer(1, len, this.ctx.sampleRate)
    const data = buffer.getChannelData(0)
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1
    const src = this.ctx.createBufferSource()
    src.buffer = buffer
    return src
  }

  private tone(freq: number, type: OscillatorType, start: number, dur: number, peak: number, endFreq?: number) {
    if (!this.ctx || !this.master) return
    const ctx = this.ctx
    const o = ctx.createOscillator()
    const g = ctx.createGain()
    o.type = type
    o.frequency.setValueAtTime(freq, start)
    if (endFreq) o.frequency.exponentialRampToValueAtTime(endFreq, start + dur)
    g.gain.setValueAtTime(0.0001, start)
    g.gain.exponentialRampToValueAtTime(peak, start + 0.01)
    g.gain.exponentialRampToValueAtTime(0.0001, start + dur)
    o.connect(g).connect(this.master)
    o.start(start)
    o.stop(start + dur + 0.05)
  }

  private synth(name: SfxName) {
    if (!this.ctx || !this.master || this.level === 0) return
    const ctx = this.ctx
    const t = ctx.currentTime

    if (name === 'thunder') {
      const src = this.noise(2.6)
      if (!src) return
      const filter = ctx.createBiquadFilter()
      const g = ctx.createGain()
      filter.type = 'lowpass'
      filter.frequency.setValueAtTime(2600, t)
      filter.frequency.exponentialRampToValueAtTime(140, t + 2.2)
      g.gain.setValueAtTime(0.0001, t)
      g.gain.exponentialRampToValueAtTime(0.55, t + 0.02)
      g.gain.exponentialRampToValueAtTime(0.18, t + 0.25)
      g.gain.exponentialRampToValueAtTime(0.32, t + 0.4)
      g.gain.exponentialRampToValueAtTime(0.0001, t + 2.6)
      src.connect(filter).connect(g).connect(this.master)
      src.start(t)
      this.tone(48, 'sine', t, 2, 0.4, 30)
      return
    }

    if (name === 'whoosh' || name === 'impact') {
      const src = this.noise(name === 'whoosh' ? 0.9 : 1.6)
      if (!src) return
      const filter = ctx.createBiquadFilter()
      const g = ctx.createGain()
      filter.type = 'bandpass'
      filter.Q.value = 1.2
      if (name === 'whoosh') {
        filter.frequency.setValueAtTime(300, t)
        filter.frequency.exponentialRampToValueAtTime(3200, t + 0.45)
        filter.frequency.exponentialRampToValueAtTime(500, t + 0.9)
        g.gain.setValueAtTime(0.0001, t)
        g.gain.exponentialRampToValueAtTime(0.22, t + 0.35)
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.9)
      } else {
        filter.type = 'lowpass'
        filter.frequency.setValueAtTime(1800, t)
        filter.frequency.exponentialRampToValueAtTime(90, t + 1.4)
        g.gain.setValueAtTime(0.5, t)
        g.gain.exponentialRampToValueAtTime(0.0001, t + 1.6)
        this.tone(70, 'sine', t, 1.8, 0.6, 32)
      }
      src.connect(filter).connect(g).connect(this.master)
      src.start(t)
      return
    }

    switch (name) {
      case 'hover':
        this.tone(1800, 'sine', t, 0.06, 0.03)
        break
      case 'select':
        this.tone(660, 'triangle', t, 0.12, 0.08)
        this.tone(990, 'sine', t + 0.05, 0.25, 0.05)
        break
      case 'reveal':
        this.tone(392, 'sine', t, 0.9, 0.05)
        this.tone(587, 'sine', t + 0.04, 1.1, 0.035)
        break
      case 'correct':
        this.tone(523, 'triangle', t, 0.2, 0.09)
        this.tone(784, 'triangle', t + 0.12, 0.45, 0.09)
        break
      case 'wrong':
        this.tone(180, 'sawtooth', t, 0.35, 0.06, 120)
        break
      case 'scan':
        this.tone(1200, 'sine', t, 0.18, 0.035, 2400)
        this.tone(2400, 'sine', t + 0.09, 0.12, 0.02)
        break
      case 'unlock':
        this.tone(440, 'square', t, 0.08, 0.035)
        this.tone(880, 'triangle', t + 0.08, 0.3, 0.07)
        this.tone(1320, 'sine', t + 0.16, 0.5, 0.04)
        break
      case 'alarm':
        for (let i = 0; i < 3; i++) {
          this.tone(880, 'square', t + i * 0.42, 0.2, 0.03, 620)
          this.tone(620, 'square', t + i * 0.42 + 0.2, 0.2, 0.025, 880)
        }
        break
      case 'boot':
        this.tone(110, 'sawtooth', t, 1.2, 0.05, 220)
        this.tone(880, 'sine', t + 0.6, 0.8, 0.03)
        break
    }
  }
}

export const audio = new AudioEngine()

// Desbloqueo con el primer gesto del usuario (también con ?saltar, que omite la bienvenida).
if (typeof window !== 'undefined') {
  const firstGesture = () => {
    audio.unlock()
    window.removeEventListener('pointerdown', firstGesture, true)
    window.removeEventListener('keydown', firstGesture, true)
  }
  window.addEventListener('pointerdown', firstGesture, true)
  window.addEventListener('keydown', firstGesture, true)
}

let lastPaused = settings.get().paused
settings.subscribe(() => {
  const paused = settings.get().paused
  if (paused !== lastPaused) {
    lastPaused = paused
    audio.setPaused(paused)
  }
})
