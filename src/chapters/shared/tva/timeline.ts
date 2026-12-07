/* ═══════════════════════════════════════════════════════════════
   Motor de líneas temporales (Canvas 2D) reutilizable por la TVA.

   · La Sagrada Línea Temporal es una hebra luminosa trenzada que
     fluye de izquierda a derecha.
   · Cada ramificación es una curva que CRECE desde un punto de su
     línea madre (la principal u otra rama) hacia el borde derecho.
   · Las ramas pueden marcarse como Nexus / alerta, llevar una
     variante, podarse (se encogen en rojo hasta desaparecer) o
     quedar libres (sin control).

   El modelo es un objeto mutable (como GemField en c03): las escenas
   lo modifican y el bucle de dibujo lo lee en cada fotograma, sin
   re-renderizar React. Pensado para laptops: ≤ 48 muestras por curva,
   halos pre-renderizados y límite de partículas.
   ═══════════════════════════════════════════════════════════════ */

export type BranchStatus = 'stable' | 'nexus' | 'alert' | 'pruning' | 'free'

export interface Branch {
  id: number
  /** Línea madre: null = Sagrada Línea Temporal. */
  parent: number | null
  /** Posición del nacimiento sobre la línea madre (0–1). */
  t: number
  /** Desplazamiento vertical del extremo (fracción de la altura). */
  dy: number
  /** Crecimiento actual y objetivo (0–1). */
  g: number
  target: number
  /** Velocidad de crecimiento (unidades/seg). */
  speed: number
  rgb: string
  status: BranchStatus
  depth: number
  born: number
  /** Marca de variante detectada (anillo pulsante). */
  variant: boolean
  /** Opacidad base (ramas lejanas más tenues). */
  alpha: number
  label?: string
}

interface Spark {
  x: number
  y: number
  vx: number
  vy: number
  life: number
}

export interface FlowModel {
  branches: Branch[]
  nextId: number
  /** Rama seleccionada (se dibuja resaltada). */
  selected: number | null
  /** Altura de la línea principal (fracción). */
  mainY: number
  mainRgb: string
  /** Velocidad del flujo de partículas (0 = detenido). */
  flow: number
  /** Brillo de la línea principal (0–1). */
  mainAlpha: number
  /** Cursor vertical (0–1) para monitores con "reproducción". */
  cursor: number | null
  /** Brotes automáticos que la TVA poda enseguida (estructura controlada). */
  auto: { every: number; acc: number; prune: boolean } | null
  /** Cantidad de ruido/temblor (alerta). */
  shake: number
  /** Punto donde la línea principal empieza a dibujarse (0–1), para revelarla. */
  reveal: number
  sparks: Spark[]
  /** Ramas podadas en total (incluidas las automáticas). */
  prunedTotal: number
  time: number
  /** Puntos muestreados del último fotograma (para clics). */
  cache: Map<number, Float32Array>
  /** Ancho/alto del último fotograma. */
  w: number
  h: number
}

export const RGB = {
  amber: '255,180,58',
  orange: '255,122,26',
  red: '229,72,46',
  gold: '255,212,138',
  cold: '127,200,255',
  violet: '185,138,242',
  green: '155,227,138',
  white: '255,240,220',
}

const N = 40

export function createFlow(patch: Partial<FlowModel> = {}): FlowModel {
  return {
    branches: [],
    nextId: 1,
    selected: null,
    mainY: 0.5,
    mainRgb: RGB.amber,
    flow: 1,
    mainAlpha: 1,
    cursor: null,
    auto: null,
    shake: 0,
    reveal: 1,
    sparks: [],
    prunedTotal: 0,
    time: 0,
    cache: new Map(),
    w: 1,
    h: 1,
    ...patch,
  }
}

/** Ajusta propiedades del modelo (cursor, flujo, brotes automáticos…). */
export function setFlow(m: FlowModel, patch: Partial<FlowModel>) {
  Object.assign(m, patch)
}

/** Crea una ramificación nueva y la devuelve. */
export function sprout(m: FlowModel, opts: Partial<Branch> & { parent?: number | null } = {}): Branch {
  const parent = opts.parent ?? null
  const p = parent === null ? null : m.branches.find((b) => b.id === parent)
  const depth = p ? p.depth + 1 : 0
  const sign = Math.random() > 0.5 ? 1 : -1
  const b: Branch = {
    id: m.nextId++,
    parent,
    t: opts.t ?? 0.25 + Math.random() * 0.5,
    dy: opts.dy ?? sign * (0.12 + Math.random() * 0.22) * (depth ? 0.6 : 1),
    g: 0,
    target: 1,
    speed: opts.speed ?? 0.45,
    rgb: opts.rgb ?? (depth ? RGB.gold : RGB.orange),
    status: opts.status ?? 'stable',
    depth,
    born: m.time,
    variant: opts.variant ?? false,
    alpha: opts.alpha ?? Math.max(0.35, 1 - depth * 0.16),
    label: opts.label,
  }
  m.branches.push(b)
  return b
}

/** Poda una rama y todas sus descendientes. Devuelve cuántas se podaron. */
export function prune(m: FlowModel, id: number): number {
  let n = 0
  const mark = (bid: number) => {
    const b = m.branches.find((x) => x.id === bid)
    if (!b || b.status === 'pruning') return
    b.status = 'pruning'
    b.target = 0
    b.speed = 0.9
    b.rgb = RGB.red
    n++
    m.branches.filter((x) => x.parent === bid).forEach((x) => mark(x.id))
  }
  mark(id)
  if (m.selected === id) m.selected = null
  m.prunedTotal += n
  return n
}

export function clearFlow(m: FlowModel) {
  m.branches = []
  m.sparks = []
  m.selected = null
  m.prunedTotal = 0
  m.cache.clear()
}

/* ───────────── Geometría ───────────── */

function mainPoint(m: FlowModel, x: number) {
  return m.mainY * m.h + Math.sin(x * 0.006 + m.time * 0.5) * m.h * 0.006
}

function bez(a: number, b: number, c: number, d: number, t: number) {
  const u = 1 - t
  return u * u * u * a + 3 * u * u * t * b + 3 * u * t * t * c + t * t * t * d
}

/** Punto (x, y) en la posición t de una rama ya muestreada. */
function along(pts: Float32Array, t: number) {
  const f = Math.min(Math.max(t, 0), 1) * (N - 1)
  const i = Math.floor(f)
  const k = f - i
  const j = Math.min(i + 1, N - 1)
  return { x: pts[i * 2] + (pts[j * 2] - pts[i * 2]) * k, y: pts[i * 2 + 1] + (pts[j * 2 + 1] - pts[i * 2 + 1]) * k }
}

function samplePaths(m: FlowModel) {
  const { w, h } = m
  const cache = m.cache
  cache.clear()
  for (const b of m.branches) {
    let sx: number
    let sy: number
    if (b.parent === null) {
      sx = b.t * w
      sy = mainPoint(m, sx)
    } else {
      const pp = cache.get(b.parent)
      if (!pp) continue
      const s = along(pp, b.t)
      sx = s.x
      sy = s.y
    }
    const ex = w * 1.02
    const ey = sy + b.dy * h
    const c1x = sx + (ex - sx) * 0.28
    const c2x = sx + (ex - sx) * 0.5
    const pts = new Float32Array(N * 2)
    for (let i = 0; i < N; i++) {
      const t = i / (N - 1)
      pts[i * 2] = bez(sx, c1x, c2x, ex, t)
      pts[i * 2 + 1] = bez(sy, sy, ey, ey, t)
    }
    cache.set(b.id, pts)
  }
}

/** Rama más cercana a un punto (px CSS), o null. */
export function pickBranch(m: FlowModel, x: number, y: number, radius = 14): number | null {
  let best: number | null = null
  let bestD = radius * radius
  for (const b of m.branches) {
    if (b.status === 'pruning') continue
    const pts = m.cache.get(b.id)
    if (!pts) continue
    const lim = Math.max(1, Math.floor(b.g * (N - 1)))
    for (let i = 0; i <= lim; i++) {
      const dx = pts[i * 2] - x
      const dy = pts[i * 2 + 1] - y
      const d = dx * dx + dy * dy
      if (d < bestD) {
        bestD = d
        best = b.id
      }
    }
  }
  return best
}

/** Posición en pantalla (px) de un punto de una rama, para colocar etiquetas HTML. */
export function branchPoint(m: FlowModel, id: number, t = 0.85) {
  const pts = m.cache.get(id)
  if (!pts) return null
  return along(pts, t)
}

/* ───────────── Simulación ───────────── */

export function stepFlow(m: FlowModel, dt: number) {
  m.time += dt
  for (const b of m.branches) {
    if (b.g < b.target) b.g = Math.min(b.target, b.g + b.speed * dt)
    else if (b.g > b.target) b.g = Math.max(b.target, b.g - b.speed * dt)
  }
  // Brotes automáticos: aparecen y la TVA los poda (estructura controlada).
  if (m.auto) {
    m.auto.acc += dt
    if (m.auto.acc > m.auto.every) {
      m.auto.acc = 0
      const sign = Math.random() > 0.5 ? 1 : -1
      sprout(m, { t: 0.15 + Math.random() * 0.7, dy: sign * (0.06 + Math.random() * 0.1), speed: 0.35, rgb: RGB.orange, alpha: 0.75 })
    }
    if (m.auto.prune) for (const b of m.branches) if (b.status !== 'pruning' && b.g > 0.4 && b.depth === 0) prune(m, b.id)
  }
  // Retira las ramas podadas que ya han desaparecido.
  if (m.branches.some((b) => b.status === 'pruning' && b.g <= 0)) m.branches = m.branches.filter((b) => !(b.status === 'pruning' && b.g <= 0))
  for (const s of m.sparks) {
    s.x += s.vx * dt
    s.y += s.vy * dt
    s.vy += 30 * dt
    s.life -= dt * 1.4
  }
  if (m.sparks.length) m.sparks = m.sparks.filter((s) => s.life > 0)
}

/* ───────────── Dibujo ───────────── */

export interface Glows {
  get(rgb: string): HTMLCanvasElement
}

export function makeGlowCache(make: (rgb: string) => HTMLCanvasElement): Glows {
  const map = new Map<string, HTMLCanvasElement>()
  return {
    get(rgb) {
      let c = map.get(rgb)
      if (!c) {
        c = make(rgb)
        map.set(rgb, c)
      }
      return c
    },
  }
}

function strokePath(ctx: CanvasRenderingContext2D, pts: Float32Array, upto: number) {
  const f = Math.max(0, Math.min(1, upto)) * (N - 1)
  const last = Math.floor(f)
  ctx.beginPath()
  ctx.moveTo(pts[0], pts[1])
  for (let i = 1; i <= last; i++) ctx.lineTo(pts[i * 2], pts[i * 2 + 1])
  if (last < N - 1) {
    const tip = along(pts, upto)
    ctx.lineTo(tip.x, tip.y)
  }
  ctx.stroke()
}

export function drawFlow(ctx: CanvasRenderingContext2D, m: FlowModel, w: number, h: number, glows: Glows, opts: { particles?: number } = {}) {
  m.w = w
  m.h = h
  ctx.clearRect(0, 0, w, h)
  samplePaths(m)
  const t = m.time
  const shakeY = m.shake ? (Math.random() - 0.5) * m.shake * 4 : 0
  ctx.save()
  ctx.translate(0, shakeY)
  ctx.globalCompositeOperation = 'lighter'
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'

  /* Ramas (detrás de la línea principal) */
  const many = m.branches.length > 80
  for (const b of m.branches) {
    const pts = m.cache.get(b.id)
    if (!pts || b.g <= 0.001) continue
    const sel = m.selected === b.id
    const pulse = b.status === 'alert' || b.status === 'nexus' ? 0.75 + Math.sin(t * 6) * 0.25 : 1
    const a = b.alpha * pulse
    const width = Math.max(0.8, 3.2 - b.depth * 0.7)
    if (!many || b.depth < 2) {
      ctx.strokeStyle = `rgba(${b.rgb},${0.16 * a})`
      ctx.lineWidth = width * 4.5
      strokePath(ctx, pts, b.g)
    }
    ctx.strokeStyle = sel ? `rgba(255,255,255,${0.95})` : `rgba(${b.rgb},${0.85 * a})`
    ctx.lineWidth = sel ? width + 1.6 : width
    strokePath(ctx, pts, b.g)
    // Punta luminosa mientras crece o se poda
    if (b.g < 0.999 && b.g > 0.01) {
      const tip = along(pts, b.g)
      const s = 22 + (b.status === 'pruning' ? 10 : 0)
      ctx.globalAlpha = 0.9 * b.alpha
      ctx.drawImage(glows.get(b.rgb), tip.x - s / 2, tip.y - s / 2, s, s)
      ctx.globalAlpha = 1
      if (b.status === 'pruning' && Math.random() < 0.5 && m.sparks.length < 160) m.sparks.push({ x: tip.x, y: tip.y, vx: (Math.random() - 0.5) * 90, vy: (Math.random() - 0.7) * 80, life: 1 })
    }
    // Marca de variante
    if (b.variant && b.g > 0.6) {
      const p = along(pts, 0.6)
      const r = 7 + Math.sin(t * 4) * 2
      ctx.strokeStyle = `rgba(${RGB.red},0.9)`
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.arc(p.x, p.y, r, 0, Math.PI * 2)
      ctx.stroke()
      ctx.drawImage(glows.get(RGB.red), p.x - 14, p.y - 14, 28, 28)
    }
  }

  /* Partículas que fluyen por las ramas completas */
  const maxP = opts.particles ?? 60
  let used = 0
  if (m.flow > 0) {
    for (const b of m.branches) {
      if (used >= maxP) break
      if (b.g < 0.98 || b.status === 'pruning') continue
      const pts = m.cache.get(b.id)
      if (!pts) continue
      const k = ((t * 0.12 * m.flow + b.id * 0.37) % 1 + 1) % 1
      const p = along(pts, k)
      const s = 10
      ctx.globalAlpha = 0.8 * b.alpha
      ctx.drawImage(glows.get(b.rgb), p.x - s / 2, p.y - s / 2, s, s)
      used++
    }
    ctx.globalAlpha = 1
  }

  /* Sagrada Línea Temporal: tres hebras trenzadas */
  if (m.mainAlpha > 0) {
    const end = w * m.reveal
    const strands = 3
    for (let k = 0; k < strands; k++) {
      ctx.beginPath()
      for (let x = 0; x <= end; x += 8) {
        const y = mainPoint(m, x) + Math.sin(x * 0.018 - t * 1.4 * m.flow + k * 2.1) * h * 0.008
        if (x === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      }
      ctx.strokeStyle = `rgba(${m.mainRgb},${0.18 * m.mainAlpha})`
      ctx.lineWidth = 9
      ctx.stroke()
      ctx.strokeStyle = `rgba(${m.mainRgb},${0.75 * m.mainAlpha})`
      ctx.lineWidth = 1.8
      ctx.stroke()
    }
    // Pulsos que viajan por la línea principal
    if (m.flow > 0) {
      for (let i = 0; i < 7; i++) {
        const x = (((t * 70 * m.flow + i * (w / 7)) % w) + w) % w
        if (x > end) continue
        const y = mainPoint(m, x)
        ctx.globalAlpha = 0.9 * m.mainAlpha
        ctx.drawImage(glows.get(m.mainRgb), x - 14, y - 14, 28, 28)
      }
      ctx.globalAlpha = 1
    }
  }

  /* Chispas de las podas */
  for (const s of m.sparks) {
    ctx.globalAlpha = Math.max(0, s.life)
    ctx.drawImage(glows.get(RGB.red), s.x - 4, s.y - 4, 8, 8)
  }
  ctx.globalAlpha = 1
  ctx.globalCompositeOperation = 'source-over'

  /* Cursor de reproducción */
  if (m.cursor !== null) {
    const x = m.cursor * w
    ctx.strokeStyle = 'rgba(255,240,220,0.55)'
    ctx.lineWidth = 1
    ctx.setLineDash([4, 6])
    ctx.beginPath()
    ctx.moveTo(x, 0)
    ctx.lineTo(x, h)
    ctx.stroke()
    ctx.setLineDash([])
    ctx.drawImage(glows.get(RGB.white), x - 18, mainPoint(m, x) - 18, 36, 36)
  }
  ctx.restore()
}
