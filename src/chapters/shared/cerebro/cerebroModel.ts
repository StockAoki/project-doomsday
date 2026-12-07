/* ═══════════════════════════════════════════════════════════════
   Modelo de CerebroScanner (Capítulo 15 · reutilizable).
   Representación CONCEPTUAL de Cerebro: una cámara esférica que
   amplifica la telepatía de Charles Xavier para localizar personas,
   especialmente mutantes. Las posiciones de las señales en la esfera
   son decorativas: no representan lugares reales.
   ═══════════════════════════════════════════════════════════════ */

export interface CerebroTarget {
  id: string
  /** Nombre que aparece al identificar la señal. */
  name: string
  /** Texto corto bajo el nombre (alias, poder…). */
  tag?: string
  color: string
  /** Latitud y longitud en la esfera (radianes). Decorativas. */
  lat: number
  lon: number
}

/** Coloca n señales repartidas por la esfera de forma determinista. */
export function spreadTargets<T extends { id: string }>(items: T[], seed = 3): (T & { lat: number; lon: number })[] {
  const golden = Math.PI * (3 - Math.sqrt(5))
  return items.map((it, i) => {
    const y = 0.75 - (1.5 * (i + 0.5)) / Math.max(1, items.length)
    return { ...it, lat: Math.asin(Math.max(-0.9, Math.min(0.9, y))), lon: (i * golden + seed) % (Math.PI * 2) }
  })
}

export type V3 = [number, number, number]

export const onSphere = (lat: number, lon: number): V3 => [Math.cos(lat) * Math.cos(lon), Math.sin(lat), Math.cos(lat) * Math.sin(lon)]

/** Gira un punto (yaw alrededor de Y, pitch alrededor de X). */
export function rotate([x, y, z]: V3, yaw: number, pitch: number): V3 {
  const cy = Math.cos(yaw)
  const sy = Math.sin(yaw)
  const x1 = x * cy - z * sy
  const z1 = x * sy + z * cy
  const cp = Math.cos(pitch)
  const sp = Math.sin(pitch)
  return [x1, y * cp - z1 * sp, y * sp + z1 * cp]
}

/** Diferencia angular normalizada a (-π, π]. */
export const angDiff = (a: number, b: number) => {
  let d = (a - b) % (Math.PI * 2)
  if (d > Math.PI) d -= Math.PI * 2
  if (d <= -Math.PI) d += Math.PI * 2
  return d
}

/** Tiempo (s) entre la detección de una señal y su identificación. */
export const IDENTIFY_TIME = 1.3
