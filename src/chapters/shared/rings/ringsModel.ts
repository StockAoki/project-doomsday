/* ═══════════════════════════════════════════════════════════════
   Modelo de los diez anillos (Shang-Chi). Reutilizable.
   Control mutable `RingsCtl` (lo leen la vista 3D y la 2D en cada
   fotograma) y posiciones objetivo de cada formación.
   Las formaciones son una SIMULACIÓN EDUCATIVA de la presentación:
   no son modos oficiales establecidos por Marvel.
   ═══════════════════════════════════════════════════════════════ */

export type RingMode = 'arms' | 'orbit' | 'defense' | 'offense'
export type V3 = [number, number, number]

export interface RingsCtl {
  mode: RingMode
  /** Rotación individual de cada anillo. */
  spin: boolean
  /** Giro orbital de la formación. */
  orbit: boolean
  /** Iluminación: 0 = azul, 1 = dorado. */
  warm: number
  /** Ensamblaje 0–1 (aparición de los anillos). */
  power: number
  /** Contador de ondas de energía (cada incremento lanza una onda). */
  pulse: number
}

export const createRingsCtl = (patch: Partial<RingsCtl> = {}): RingsCtl => ({ mode: 'orbit', spin: true, orbit: true, warm: 0, power: 1, pulse: 0, ...patch })

export function setRings(ctl: RingsCtl, patch: Partial<RingsCtl>) {
  Object.assign(ctl, patch)
}

export const RING_COUNT = 10

export const RING_MODES: { id: RingMode; label: string; desc: string }[] = [
  { id: 'arms', label: 'Reposo', desc: 'Cinco anillos en cada antebrazo, como los lleva su portador en la película.' },
  { id: 'orbit', label: 'Órbita', desc: 'Los anillos giran alrededor de su portador.' },
  { id: 'defense', label: 'Formación defensiva', desc: 'Los anillos se agrupan delante para bloquear golpes y ataques.' },
  { id: 'offense', label: 'Formación ofensiva', desc: 'Los anillos se alinean y salen disparados en una misma dirección.' },
]

/**
 * Posición y orientación objetivo del anillo `i` en una formación.
 * `t` es el tiempo (para la órbita y las ondas de la formación ofensiva).
 */
export function ringTarget(i: number, mode: RingMode, t: number, orbit: boolean): { pos: V3; rot: V3 } {
  const o = orbit ? t * 0.6 : 0
  if (mode === 'arms') {
    const side = i < 5 ? -1 : 1
    const k = i % 5
    return { pos: [side * 1.5, -0.9 + k * 0.32, 0], rot: [Math.PI / 2, 0, 0] }
  }
  if (mode === 'orbit') {
    const a = (i / RING_COUNT) * Math.PI * 2 + o
    const tilt = 0.35
    return { pos: [Math.cos(a) * 2.5, Math.sin(a) * 2.5 * Math.sin(tilt) + Math.sin(t * 0.8 + i) * 0.08, Math.sin(a) * 2.5 * Math.cos(tilt)], rot: [Math.PI / 2 - tilt, 0, -a] }
  }
  if (mode === 'defense') {
    // Tres anillos en el centro y siete alrededor: un escudo frente al portador.
    const inner = i < 3
    const n = inner ? 3 : 7
    const k = inner ? i : i - 3
    const a = (k / n) * Math.PI * 2 + (orbit ? o * 0.4 : 0) + (inner ? 0.5 : 0)
    const r = inner ? 0.48 : 1.25
    return { pos: [Math.cos(a) * r, Math.sin(a) * r, 1.4], rot: [0, 0, a] }
  }
  // Ofensiva: alineados como una lanza que avanza.
  const x = -2.2 + i * 0.55
  const wave = Math.sin(t * 6 - i * 0.7) * 0.12
  return { pos: [x, wave, 0.6 + Math.sin(i * 0.5) * 0.05], rot: [0, Math.PI / 2, orbit ? t * 3 + i : 0] }
}

/** Color de la iluminación (azul → dorado). */
export function ringColor(warm: number): [number, number, number] {
  const a = [0x58, 0xb6, 0xff]
  const b = [0xff, 0xb4, 0x3a]
  return [0, 1, 2].map((k) => Math.round(a[k] + (b[k] - a[k]) * warm)) as [number, number, number]
}

/* ───────────── Radar de la señal (SignalRadar) ───────────── */

export interface RadarCtl {
  /** Distancia rastreada 0–1 (el destino sigue siendo desconocido). */
  range: number
  /** Intensidad de los pulsos 0–1. */
  boost: number
}

export const createRadarCtl = (patch: Partial<RadarCtl> = {}): RadarCtl => ({ range: 0.25, boost: 0, ...patch })
