/* ═══════════════════════════════════════════════════════════════
   Modelo de las piezas submarinas (Talokan). Reutilizable.
   Controles mutables que leen las vistas en cada fotograma.
   Las zonas de la ciudad son CONCEPTUALES (no ubicaciones oficiales).
   ═══════════════════════════════════════════════════════════════ */

export type V3 = [number, number, number]

export interface OceanCtl {
  /** Zona a la que mira la cámara (índice de OCEAN_ZONES). */
  zone: number
  /** Revelado de la ciudad 0–1 (la cámara desciende desde la superficie). */
  reveal: number
  /** Intensidad de los rayos de luz 0–1. */
  light: number
}

export const createOceanCtl = (patch: Partial<OceanCtl> = {}): OceanCtl => ({ zone: 0, reveal: 0, light: 1, ...patch })

export interface OceanZone {
  id: string
  cam: V3
  look: V3
}

/** Posiciones de cámara de cada zona conceptual (los textos los aporta cada capítulo). */
export const OCEAN_ZONES: OceanZone[] = [
  { id: 'overview', cam: [0, 7, 22], look: [0, 1, 0] },
  { id: 'temples', cam: [-9, 4.5, 9], look: [-6, 2.5, -2] },
  { id: 'homes', cam: [10, 3.2, 10], look: [7, 1, 2] },
  { id: 'vibranium', cam: [3, 2.4, -2], look: [1, 0.5, -9] },
  { id: 'guard', cam: [-2, 9, 4], look: [0, 6, -6] },
]

/** Control del sonar. */
export interface SonarCtl {
  /** Contactos visibles 0–N. */
  contacts: number
  /** Los contactos se revelan como desconocidos (rojo). */
  unknown: boolean
}
export const createSonarCtl = (patch: Partial<SonarCtl> = {}): SonarCtl => ({ contacts: 0, unknown: false, ...patch })

/** Capa submarina 2D. */
export interface WaterCtl {
  /** Luz 0 (abismo) – 1 (superficie). */
  light: number
  /** Velocidad vertical aparente (descenso). */
  sink: number
  /** Siluetas de guerreros 0–1. */
  figures: number
}
export const createWaterCtl = (patch: Partial<WaterCtl> = {}): WaterCtl => ({ light: 1, sink: 0, figures: 0, ...patch })

export function setOcean(ctl: OceanCtl, patch: Partial<OceanCtl>) {
  Object.assign(ctl, patch)
}
