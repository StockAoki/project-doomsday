/* ═══════════════════════════════════════════════════════════════
   Modelo EDUCATIVO de MultiverseCollapseSimulator (shared/multiverse).
   Una red conceptual de universos con fronteras dimensionales.
   · Incursión aislada: dos universos colisionan y la red se detiene.
   · Múltiples incursiones simultáneas: cada colisión desestabiliza a
     sus vecinos y aparecen nuevas colisiones (reacción en cadena).
   Todos los parámetros (número de universos, velocidades,
   probabilidades) son FICTICIOS: no representan el mecanismo real,
   que en Avengers: Doomsday no se conoce.
   El modelo es mutable y sin React: la vista lo lee cada fotograma.
   ═══════════════════════════════════════════════════════════════ */

export type UState = 'stable' | 'warning' | 'colliding' | 'lost'
export type CollapseMode = 'idle' | 'single' | 'chain'

export interface Universe {
  id: number
  /** Posición normalizada 0–1. */
  x: number
  y: number
  r: number
  state: UState
  /** Brillo 0–1 (pierde brillo al desestabilizarse). */
  light: number
  /** Desplazamiento hacia su pareja durante una colisión (0–1). */
  pull: number
  partner: number | null
  seed: number
}

export interface Collision {
  a: number
  b: number
  t: number
  dur: number
  spread: boolean
}

export interface CollapseEvent {
  id: number
  text: string
  kind: 'alert' | 'lost' | 'info'
}

export interface CollapseModel {
  u: Universe[]
  links: [number, number][]
  neighbors: number[][]
  collisions: Collision[]
  mode: CollapseMode
  /** Atenuación global 0–1 (escenas guiadas: las señales se apagan). */
  dim: number
  /** Explosiones en curso (posición normalizada y edad). */
  flashes: { x: number; y: number; age: number }[]
  log: CollapseEvent[]
  pending: { at: number; a: number; b: number }[]
  clock: number
  nextId: number
  aspect: number
  rand: () => number
}

const mulberry = (seed: number) => () => {
  seed |= 0
  seed = (seed + 0x6d2b79f5) | 0
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296
}

const name = (i: number) => `U-${String(i + 1).padStart(2, '0')}`

export function createCollapse({ count = 40, seed = 18, aspect = 1.9 }: { count?: number; seed?: number; aspect?: number } = {}): CollapseModel {
  const rand = mulberry(seed)
  const u: Universe[] = []
  let guard = 0
  while (u.length < count && guard++ < 4000) {
    const x = 0.06 + rand() * 0.88
    const y = 0.1 + rand() * 0.8
    const ok = u.every((o) => Math.hypot((o.x - x) * aspect, o.y - y) > 0.13)
    if (ok) u.push({ id: u.length, x, y, r: 0.018 + rand() * 0.012, state: 'stable', light: 1, pull: 0, partner: null, seed: rand() })
  }
  const dist = (a: Universe, b: Universe) => Math.hypot((a.x - b.x) * aspect, a.y - b.y)
  const links: [number, number][] = []
  const seen = new Set<string>()
  for (const a of u) {
    const near = u.filter((b) => b !== a).sort((p, q) => dist(a, p) - dist(a, q)).slice(0, 3)
    for (const b of near) {
      const k = a.id < b.id ? `${a.id}-${b.id}` : `${b.id}-${a.id}`
      if (!seen.has(k)) {
        seen.add(k)
        links.push([Math.min(a.id, b.id), Math.max(a.id, b.id)])
      }
    }
  }
  const neighbors = u.map(() => [] as number[])
  for (const [a, b] of links) {
    neighbors[a].push(b)
    neighbors[b].push(a)
  }
  return { u, links, neighbors, collisions: [], mode: 'idle', dim: 0, flashes: [], log: [], pending: [], clock: 0, nextId: 1, aspect, rand }
}

const push = (m: CollapseModel, text: string, kind: CollapseEvent['kind']) => {
  m.log.unshift({ id: m.nextId++, text, kind })
  if (m.log.length > 6) m.log.length = 6
}

function start(m: CollapseModel, a: number, b: number, spread: boolean) {
  const A = m.u[a]
  const B = m.u[b]
  if (A.state === 'lost' || B.state === 'lost' || A.state === 'colliding' || B.state === 'colliding') return false
  A.state = B.state = 'colliding'
  A.partner = b
  B.partner = a
  const lost = m.u.filter((x) => x.state === 'lost').length
  // En cadena, cada colisión es más rápida que la anterior (efecto visual, no físico).
  const dur = spread ? Math.max(0.7, 2.6 - lost * 0.08) : 3.2
  m.collisions.push({ a, b, t: 0, dur, spread })
  push(m, `Incursión detectada · ${name(a)} ↔ ${name(b)}`, 'alert')
  return true
}

const stablePairs = (m: CollapseModel) => m.links.filter(([a, b]) => m.u[a].state !== 'lost' && m.u[b].state !== 'lost' && m.u[a].state !== 'colliding' && m.u[b].state !== 'colliding')

/** Una incursión aislada: un solo par colisiona; no se propaga. */
export function triggerSingle(m: CollapseModel) {
  const pairs = stablePairs(m)
  if (!pairs.length) return
  const [a, b] = pairs[Math.floor(m.rand() * pairs.length)]
  m.mode = m.mode === 'chain' ? 'chain' : 'single'
  start(m, a, b, false)
}

/** Varias incursiones simultáneas que se propagan a los vecinos. */
export function triggerChain(m: CollapseModel, seeds = 3) {
  m.mode = 'chain'
  for (let i = 0; i < seeds; i++) {
    const pairs = stablePairs(m)
    if (!pairs.length) break
    const [a, b] = pairs[Math.floor(m.rand() * pairs.length)]
    start(m, a, b, true)
  }
  push(m, 'Colisiones simultáneas en varias ramas', 'info')
}

export function resetCollapse(m: CollapseModel) {
  for (const x of m.u) {
    x.state = 'stable'
    x.light = 1
    x.pull = 0
    x.partner = null
  }
  m.collisions = []
  m.flashes = []
  m.pending = []
  m.log = []
  m.mode = 'idle'
  m.dim = 0
}

export function stepCollapse(m: CollapseModel, dt: number) {
  m.clock += dt
  // Colisiones programadas (propagación).
  for (let i = m.pending.length - 1; i >= 0; i--) {
    const p = m.pending[i]
    if (m.clock >= p.at) {
      m.pending.splice(i, 1)
      start(m, p.a, p.b, true)
    }
  }
  for (let i = m.collisions.length - 1; i >= 0; i--) {
    const c = m.collisions[i]
    c.t = Math.min(1, c.t + dt / c.dur)
    const A = m.u[c.a]
    const B = m.u[c.b]
    A.pull = B.pull = Math.min(1, c.t * 1.15) * 0.5
    A.light = B.light = 1 - c.t * 0.7
    if (c.t >= 1) {
      m.collisions.splice(i, 1)
      m.flashes.push({ x: (A.x + B.x) / 2, y: (A.y + B.y) / 2, age: 0 })
      A.pull = B.pull = 0
      A.partner = B.partner = null
      if (c.spread) {
        A.state = B.state = 'lost'
        A.light = B.light = 0
        push(m, `Señal perdida · ${name(c.a)} y ${name(c.b)}`, 'lost')
        // Propagación: los vecinos se desestabilizan y algunos chocan entre sí.
        for (const id of [...m.neighbors[c.a], ...m.neighbors[c.b]]) {
          const n = m.u[id]
          if (n.state === 'stable') n.state = 'warning'
          if (n.state !== 'warning') continue
          const others = m.neighbors[id].filter((k) => m.u[k].state === 'stable' || m.u[k].state === 'warning')
          if (others.length && m.rand() < 0.75) {
            const k = others[Math.floor(m.rand() * others.length)]
            m.pending.push({ at: m.clock + 0.15 + m.rand() * 0.6, a: id, b: k })
          }
        }
      } else {
        // Aislada: uno de los dos universos se pierde, el otro queda dañado.
        A.state = 'lost'
        A.light = 0
        B.state = 'warning'
        B.light = 0.55
        push(m, `Señal perdida · ${name(c.a)} · ${name(c.b)} dañado`, 'lost')
      }
    }
  }
  for (const x of m.u) if (x.state === 'warning') x.light = Math.max(0.35, x.light - dt * 0.05)
  for (const f of m.flashes) f.age += dt
  m.flashes = m.flashes.filter((f) => f.age < 1.4)
  if (m.mode !== 'idle' && !m.collisions.length && !m.pending.length) {
    if (m.mode === 'chain' && m.log[0]?.kind !== 'info') push(m, 'La reacción en cadena se detiene: no quedan colisiones activas', 'info')
    m.mode = 'idle'
  }
}

export function statsOf(m: CollapseModel) {
  let stable = 0
  let warning = 0
  let colliding = 0
  let lost = 0
  for (const x of m.u) {
    if (x.state === 'stable') stable++
    else if (x.state === 'warning') warning++
    else if (x.state === 'colliding') colliding++
    else lost++
  }
  return { stable, warning, colliding, lost, total: m.u.length }
}
