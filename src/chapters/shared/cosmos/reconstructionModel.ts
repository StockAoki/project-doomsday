/* ═══════════════════════════════════════════════════════════════
   Modelo de MultiverseReconstruction (shared/cosmos).
   REPRESENTACIÓN EDUCATIVA: visualiza la idea de los cómics (Secret
   Wars, 2015) de reconstruir realidades «una a una». Las etapas
   (partículas → materia → estrellas → planetas → galaxias → nuevos
   universos) son una metáfora visual propia, no un proceso descrito
   paso a paso en las historietas.
   Modelo mutable y sin React: la vista lo lee cada fotograma.
   Espacio de coordenadas: x ∈ [-ASPECT, ASPECT], y ∈ [-1, 1].
   ═══════════════════════════════════════════════════════════════ */

export const STAGES = [
  { id: 'particulas', name: 'Partículas dispersas', text: 'Tras el final de Battleworld solo queda energía sin forma.' },
  { id: 'materia', name: 'Materia', text: 'La energía empieza a agruparse: aparecen las primeras estructuras.' },
  { id: 'estrellas', name: 'Estrellas', text: 'Los núcleos se encienden. La luz vuelve a existir.' },
  { id: 'planetas', name: 'Planetas', text: 'Alrededor de las estrellas se forman mundos que orbitan.' },
  { id: 'galaxias', name: 'Galaxias', text: 'Millones de estrellas se organizan en espirales.' },
  { id: 'universos', name: 'Nuevos universos', text: 'Cada burbuja es una realidad distinta: el multiverso vuelve a crecer, una realidad tras otra.' },
] as const

export const ASPECT = 1.75
const CLUSTERS = 14
const GALAXIES = 5
const UNIVERSES = 7

export const PALETTE = ['#E8F0FF', '#8FC8FF', '#5FE0F0', '#F2D9A0', '#B89AFF', '#FFFFFF']
export const UNIVERSE_COLORS = ['#8FC8FF', '#F2D9A0', '#5FE0F0', '#B89AFF', '#9FE8B0', '#FF9AC8', '#E8F0FF']

export interface Particle {
  x: number
  y: number
  /** Posición dispersa inicial. */
  sx: number
  sy: number
  /** Desplazamiento aleatorio gaussiano (para las nubes). */
  gx: number
  gy: number
  speed: number
  color: number
  /** Parámetros de espiral / órbita. */
  r: number
  a: number
  arm: number
}

export interface Center {
  x: number
  y: number
  r: number
}

export interface ReconModel {
  stage: number
  /** Progreso visual de la etapa actual (0–1, sube solo). */
  t: number
  time: number
  p: Particle[]
  clusters: Center[]
  galaxies: Center[]
  universes: Center[]
}

function rng(seed: number) {
  let s = seed >>> 0
  return () => {
    s = (s + 0x6d2b79f5) >>> 0
    let t = s
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function createRecon(count = 1100, seed = 19): ReconModel {
  const R = rng(seed)
  const gauss = () => (R() + R() + R() - 1.5) / 1.5
  const spread = (n: number, pad: number, rMin: number, rMax: number): Center[] => {
    const out: Center[] = []
    let tries = 0
    while (out.length < n && tries++ < 2000) {
      const c = { x: (R() * 2 - 1) * (ASPECT - pad), y: (R() * 2 - 1) * (1 - pad), r: rMin + R() * (rMax - rMin) }
      if (out.every((o) => Math.hypot(o.x - c.x, o.y - c.y) > o.r + c.r + 0.05)) out.push(c)
    }
    return out
  }
  const p: Particle[] = Array.from({ length: count }, () => {
    const sx = (R() * 2 - 1) * ASPECT
    const sy = R() * 2 - 1
    return { x: sx, y: sy, sx, sy, gx: gauss(), gy: gauss(), speed: 0.6 + R() * 1.2, color: Math.floor(R() * PALETTE.length), r: Math.pow(R(), 0.6), a: R() * Math.PI * 2, arm: R() < 0.5 ? 0 : Math.PI }
  })
  return { stage: 0, t: 0, time: 0, p, clusters: spread(CLUSTERS, 0.15, 0.08, 0.12), galaxies: spread(GALAXIES, 0.3, 0.26, 0.34), universes: spread(UNIVERSES, 0.3, 0.24, 0.3) }
}

/** Posición objetivo de la partícula i en la etapa indicada. */
export function targetOf(m: ReconModel, i: number, stage: number): [number, number] {
  const q = m.p[i]
  const time = m.time
  switch (stage) {
    case 0:
      return [q.sx + Math.sin(time * 0.2 + i) * 0.03, q.sy + Math.cos(time * 0.17 + i * 1.3) * 0.03]
    case 1: {
      const c = m.clusters[i % m.clusters.length]
      return [c.x + q.gx * c.r * 1.4, c.y + q.gy * c.r * 1.4]
    }
    case 2: {
      const c = m.clusters[i % m.clusters.length]
      return [c.x + q.gx * c.r * 0.45, c.y + q.gy * c.r * 0.45]
    }
    case 3: {
      const c = m.clusters[i % m.clusters.length]
      if (i % 6 === 0) {
        const rr = c.r * (0.9 + q.r * 1.3)
        const a = q.a + time * (0.9 / (0.4 + q.r))
        return [c.x + Math.cos(a) * rr, c.y + Math.sin(a) * rr * 0.55]
      }
      return [c.x + q.gx * c.r * 0.3, c.y + q.gy * c.r * 0.3]
    }
    case 4: {
      const g = m.galaxies[i % m.galaxies.length]
      const rr = q.r * g.r
      const a = q.arm + q.r * 6.5 + time * 0.12 + q.gx * 0.25
      return [g.x + Math.cos(a) * rr, g.y + Math.sin(a) * rr * 0.62]
    }
    default: {
      const u = m.universes[i % m.universes.length]
      const rr = q.r * u.r * 0.72
      const a = q.arm + q.r * 5.5 + time * 0.1 * (i % 2 ? 1 : -1)
      return [u.x + Math.cos(a) * rr, u.y + Math.sin(a) * rr * 0.7]
    }
  }
}

export function stepRecon(m: ReconModel, dt: number) {
  m.time += dt
  m.t = Math.min(1, m.t + dt / 3)
  for (let i = 0; i < m.p.length; i++) {
    const q = m.p[i]
    const [tx, ty] = targetOf(m, i, m.stage)
    const k = 1 - Math.exp(-dt * 1.3 * q.speed)
    q.x += (tx - q.x) * k
    q.y += (ty - q.y) * k
  }
}

export function setStage(m: ReconModel, stage: number) {
  if (stage === m.stage) return
  m.stage = Math.max(0, Math.min(STAGES.length - 1, stage))
  m.t = 0
}

/** Coloca todas las partículas directamente en su destino (al volver a una escena). */
export function settleRecon(m: ReconModel) {
  for (let i = 0; i < m.p.length; i++) {
    const [x, y] = targetOf(m, i, m.stage)
    m.p[i].x = x
    m.p[i].y = y
  }
  m.t = 1
}
