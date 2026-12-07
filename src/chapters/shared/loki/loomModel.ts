/* ═══════════════════════════════════════════════════════════════
   Modelo educativo del Telar Temporal (SIMULACIÓN EDUCATIVA).
   Todos los números son parámetros ficticios de la presentación:
   no son datos de Marvel. La idea que muestran sí es la de la serie:
   una capacidad finita no puede contener un crecimiento sin límite.
   ═══════════════════════════════════════════════════════════════ */

export type LoomMode = 'normal' | 'failsafe' | 'dying' | 'green'

/** Estado visual que lee la escena 3D del Telar en cada fotograma. */
export interface LoomCtl {
  /** Carga relativa (1 = capacidad máxima). */
  load: number
  /** Hilos visibles a la salida (0–160). */
  threads: number
  mode: LoomMode
  /** Explosión / colapso (0–1). */
  burst: number
  /** Velocidad de giro de los anillos. */
  spin: number
}

export const createLoomCtl = (patch: Partial<LoomCtl> = {}): LoomCtl => ({ load: 0.2, threads: 8, mode: 'normal', burst: 0, spin: 1, ...patch })

/** Cambia el control visual (evita mutaciones directas en los componentes). */
export function setLoom(ctl: LoomCtl, patch: Partial<LoomCtl>) {
  Object.assign(ctl, patch)
}

export interface LoomSim {
  capacity: number
  branches: number
  expansions: number
  multiplier: boolean
  running: boolean
  t: number
  history: { cap: number; br: number }[]
}

export const MAX_EXPANSIONS = 3

export const createSim = (): LoomSim => ({ capacity: 100, branches: 12, expansions: 0, multiplier: false, running: true, t: 0, history: [{ cap: 100, br: 12 }] })

/** Avanza la simulación: las ramificaciones crecen cada vez más deprisa. */
export function stepSim(s: LoomSim, dt: number) {
  if (!s.running) return
  s.t += dt
  const g = 0.12 + Math.min(0.25, s.t * 0.004)
  s.branches *= 1 + g * dt
  s.branches = Math.min(1e9, s.branches + dt * 0.6)
}

export function sampleSim(s: LoomSim, max = 60) {
  s.history.push({ cap: s.capacity, br: s.branches })
  if (s.history.length > max) s.history.shift()
}

export function generate(s: LoomSim, n = 15) {
  s.branches += n
}

/** Ampliación temporal de capacidad. Devuelve false si ya no se puede. */
export function expand(s: LoomSim): boolean {
  if (s.expansions >= MAX_EXPANSIONS) return false
  s.capacity = Math.round(s.capacity * 1.6)
  s.expansions++
  return true
}

/** Multiplicador de rendimiento temporal (escena 19): un salto enorme… pero finito. */
export function installMultiplier(s: LoomSim) {
  if (s.multiplier) return
  s.capacity = Math.round(s.capacity * 25)
  s.multiplier = true
}

export const loadOf = (s: LoomSim) => s.branches / s.capacity

export interface Alert {
  level: 'ok' | 'warn' | 'danger'
  text: string
}

export function alertOf(s: LoomSim): Alert {
  const l = loadOf(s)
  if (l >= 1) return { level: 'danger', text: 'Sobrecarga: las ramificaciones superan la capacidad del Telar.' }
  if (l >= 0.75) return { level: 'warn', text: 'Carga alta: el Telar se acerca a su límite.' }
  return { level: 'ok', text: 'Funcionamiento dentro de los parámetros.' }
}
