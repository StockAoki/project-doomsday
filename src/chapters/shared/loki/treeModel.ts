/* ═══════════════════════════════════════════════════════════════
   Modelo del árbol multiversal (generación determinista).
   Lo comparten la versión Three.js y la alternativa Canvas 2D.
   Interpretación visual de la serie (inspirada en Yggdrasil): la
   forma y las posiciones NO representan universos concretos.
   ═══════════════════════════════════════════════════════════════ */

export type V3 = [number, number, number]

export interface TreeBranch {
  id: number
  kind: 'trunk' | 'branch' | 'root'
  depth: number
  pts: V3[]
  /** Momento (0–1 del crecimiento total) en que empieza a crecer. */
  t0: number
  dur: number
}

/** Control mutable que lee el árbol en cada fotograma. */
export interface TreeCtl {
  /** Crecimiento 0–1 (de unas pocas líneas a la estructura completa). */
  growth: number
  /** Distancia objetivo de la cámara (mayor = más lejos). */
  zoom: number
  /** Intensidad del brillo 0–1. */
  glow: number
  /** Trono y figura central visibles (0–1). */
  throne: number
  /** Giro automático lento. */
  autoRotate: boolean
  /** Inestabilidad 0–1 (Capítulo 11): las ramas tiemblan y viran al rojo. Representación conceptual. */
  danger: number
}

export const createTreeCtl = (patch: Partial<TreeCtl> = {}): TreeCtl => ({ growth: 0, zoom: 20, glow: 1, throne: 0, autoRotate: true, danger: 0, ...patch })

export function setTree(ctl: TreeCtl, patch: Partial<TreeCtl>) {
  Object.assign(ctl, patch)
}

export const SEG = 16

const rng = (seed: number) => {
  let s = seed
  return () => ((s = (s * 9301 + 49297) % 233280) / 233280)
}

function curve(a: V3, b: V3, bend: V3): V3[] {
  const c: V3 = [(a[0] + b[0]) / 2 + bend[0], (a[1] + b[1]) / 2 + bend[1], (a[2] + b[2]) / 2 + bend[2]]
  const out: V3[] = []
  for (let i = 0; i <= SEG; i++) {
    const t = i / SEG
    const u = 1 - t
    out.push([u * u * a[0] + 2 * u * t * c[0] + t * t * b[0], u * u * a[1] + 2 * u * t * c[1] + t * t * b[1], u * u * a[2] + 2 * u * t * c[2] + t * t * b[2]])
  }
  return out
}

export function buildTree({ seed = 7, levels = 4, lite = false } = {}): TreeBranch[] {
  const r = rng(seed)
  const out: TreeBranch[] = []
  let id = 0
  const BASE = -2
  const TOP = 2.6
  // Tronco: hebras de energía trenzadas
  const strands = lite ? 5 : 8
  for (let i = 0; i < strands; i++) {
    const a = (i / strands) * Math.PI * 2
    const pts: V3[] = []
    for (let k = 0; k <= SEG; k++) {
      const t = k / SEG
      const rad = 0.45 * (1 - t * 0.6) + 0.12 * Math.sin(t * 9 + i)
      const ang = a + t * 2.4
      pts.push([Math.cos(ang) * rad, BASE + (TOP - BASE) * t, Math.sin(ang) * rad])
    }
    out.push({ id: id++, kind: 'trunk', depth: 0, pts, t0: 0.02 * i, dur: 0.22 })
  }
  // Copa: ramificación recursiva
  const grow = (from: V3, dir: V3, len: number, depth: number, t0: number) => {
    const to: V3 = [from[0] + dir[0] * len, from[1] + dir[1] * len, from[2] + dir[2] * len]
    const bend: V3 = [(r() - 0.5) * len * 0.5, len * 0.15, (r() - 0.5) * len * 0.5]
    out.push({ id: id++, kind: 'branch', depth, pts: curve(from, to, bend), t0, dur: 0.14 })
    if (depth >= levels) return
    const kids = depth === 1 ? 3 : lite ? 2 : 3
    for (let i = 0; i < kids; i++) {
      const yaw = Math.atan2(dir[2], dir[0]) + (i - (kids - 1) / 2) * 1.0 + (r() - 0.5) * 0.4
      const up = Math.max(0.15, dir[1] * 0.75 + (r() - 0.3) * 0.4)
      const h = Math.sqrt(Math.max(0.01, 1 - up * up))
      grow(to, [Math.cos(yaw) * h, up, Math.sin(yaw) * h], len * 0.72, depth + 1, t0 + 0.12 + r() * 0.04)
    }
  }
  const crowns = 6
  for (let i = 0; i < crowns; i++) {
    const yaw = (i / crowns) * Math.PI * 2 + 0.3
    grow([0, TOP, 0], [Math.cos(yaw) * 0.82, 0.58, Math.sin(yaw) * 0.82], 2.4, 1, 0.22 + i * 0.012)
  }
  // Raíces temporales
  const roots = lite ? 5 : 8
  for (let i = 0; i < roots; i++) {
    const yaw = (i / roots) * Math.PI * 2
    const a: V3 = [0, BASE + 0.2, 0]
    const b: V3 = [Math.cos(yaw) * 3.2, BASE - 1.6 - r() * 0.6, Math.sin(yaw) * 3.2]
    out.push({ id: id++, kind: 'root', depth: 1, pts: curve(a, b, [0, -0.8, 0]), t0: 0.1 + r() * 0.1, dur: 0.18 })
    const c: V3 = [b[0] * 1.5, b[1] - 0.6, b[2] * 1.5]
    out.push({ id: id++, kind: 'root', depth: 2, pts: curve(b, c, [0, -0.3, 0]), t0: 0.3 + r() * 0.1, dur: 0.15 })
  }
  return out
}

/** Puntas de las ramas más externas (para marcadores educativos). */
export function tipsOf(tree: TreeBranch[], n: number): V3[] {
  const tips = tree.filter((b) => b.kind === 'branch' && b.depth >= 3).map((b) => b.pts[b.pts.length - 1])
  const step = Math.max(1, Math.floor(tips.length / n))
  return Array.from({ length: Math.min(n, tips.length) }, (_, i) => tips[(i * step + 3) % tips.length])
}

/** Fracción visible de una rama para un crecimiento dado. */
export const visibleOf = (b: TreeBranch, growth: number) => Math.max(0, Math.min(1, (growth - b.t0) / b.dur))
