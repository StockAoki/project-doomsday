import { useLayoutEffect, useRef } from 'react'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { localPoint, makeGlow, useCanvasLoop } from '../../acto-1/c03/canvasLoop'
import { drawBird, MORPHS, samplePoints, STAGE_POINTS } from './shapes15'

/* ═══════════════════════════════════════════════════════════════
   Simulaciones visuales del Capítulo 15 (Canvas 2D, DPR ≤ 1.25,
   se congelan con la pausa). Todas son SIMULACIONES EDUCATIVAS:
   no reproducen especificaciones oficiales ni cifras reales.
   · BeamLab: rayos ópticos de Cíclope (fuerza de impacto).
   · MorphCanvas: transformación de Mystique con partículas.
   · TeleportStage: teletransporte de Nightcrawler.
   · PhoenixBird: energía cósmica con forma de ave.
   ═══════════════════════════════════════════════════════════════ */

const RUBY = '255,58,74'

/* ───────────── Cíclope ───────────── */

interface Block {
  x: number
  y: number
  vx: number
  vy: number
  r: number
  vr: number
  live: boolean
}

export function BeamLab({ aperture, visor, rebuild, className = '' }: { aperture: number; visor: boolean; rebuild: number; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const st = useRef({ blocks: [] as Block[], built: -1, w: 0, h: 0, t: 0, glow: null as HTMLCanvasElement | null })
  useCanvasLoop(ref, (g, w, h, dt) => {
    const s = st.current
    s.t += dt
    if (!s.glow) s.glow = makeGlow(RUBY, 96, 1)
    const bs = h * 0.085
    const floor = h * 0.9
    if (s.built !== rebuild || s.w !== w || s.h !== h) {
      s.built = rebuild
      s.w = w
      s.h = h
      s.blocks = []
      for (let c = 0; c < 4; c++) for (let r = 0; r < 7; r++) s.blocks.push({ x: w * 0.7 + c * bs * 1.02, y: floor - (r + 1) * bs * 1.02, vx: 0, vy: 0, r: 0, vr: 0, live: false })
    }
    g.clearRect(0, 0, w, h)
    g.fillStyle = '#0a0d14'
    g.fillRect(0, floor, w, h - floor)
    // cabeza de perfil
    const hx = w * 0.12
    const hy = h * 0.47
    g.fillStyle = '#3A4458'
    g.beginPath()
    g.arc(hx, hy, h * 0.11, 0, Math.PI * 2)
    g.fill()
    g.fillRect(hx - h * 0.06, hy + h * 0.08, h * 0.12, h * 0.4)
    const on = !visor || aperture > 0.02
    // visor
    if (visor) {
      g.fillStyle = '#7a1a22'
      g.fillRect(hx - h * 0.02, hy - h * 0.045, h * 0.15, h * 0.05)
      g.fillStyle = `rgba(${RUBY},${0.3 + aperture * 0.7})`
      g.fillRect(hx + h * 0.08, hy - h * 0.04, h * 0.05, h * 0.04)
    }
    const ox = hx + h * 0.12
    const oy = hy - h * 0.02
    const spread = visor ? 0 : 0.22 + 0.05 * Math.sin(s.t * 23)
    const thick = visor ? Math.max(2, aperture * h * 0.1) : h * 0.05
    if (on) {
      g.globalCompositeOperation = 'lighter'
      const len = w - ox
      for (let k = 0; k < 3; k++) {
        const a = visor ? 0 : (k - 1) * spread
        g.save()
        g.translate(ox, oy)
        g.rotate(a)
        const grad = g.createLinearGradient(0, 0, len, 0)
        grad.addColorStop(0, `rgba(${RUBY},0.95)`)
        grad.addColorStop(1, `rgba(${RUBY},0.25)`)
        g.fillStyle = grad
        const th = thick * (0.8 + 0.2 * Math.sin(s.t * 40 + k))
        g.fillRect(0, -th / 2, len, th)
        g.fillStyle = 'rgba(255,230,230,0.8)'
        g.fillRect(0, -th / 6, len, th / 3)
        g.restore()
        if (visor) break
      }
      g.drawImage(s.glow, ox - 40, oy - 40, 80, 80)
      g.globalCompositeOperation = 'source-over'
    }
    // bloques
    for (const b of s.blocks) {
      const cy = b.y + bs / 2
      const dy = cy - oy
      const dx = b.x - ox
      const hitBand = visor ? Math.abs(dy) < thick / 2 + bs / 2 : dx > 0 && Math.abs(Math.atan2(dy, dx)) < spread * 1.2 + 0.04
      if (on && hitBand && dx > 0) {
        b.live = true
        b.vx += (visor ? 60 + aperture * 140 : 120) * dt * 10
        b.vy -= (visor ? 4 : 30) * dt * 10 * (Math.random() - 0.3)
        b.vr += (Math.random() - 0.5) * dt * 20
      }
      if (b.live) {
        b.vy += 900 * dt
        b.x += b.vx * dt
        b.y += b.vy * dt
        b.r += b.vr * dt
        b.vx *= 0.985
        if (b.y + bs > floor) {
          b.y = floor - bs
          b.vy *= -0.3
          b.vx *= 0.8
          b.vr *= 0.7
        }
        if (b.x + bs > w) {
          b.x = w - bs
          b.vx *= -0.4
        }
      }
      g.save()
      g.translate(b.x + bs / 2, b.y + bs / 2)
      g.rotate(b.r)
      g.fillStyle = '#6A7286'
      g.fillRect(-bs / 2, -bs / 2, bs, bs)
      g.strokeStyle = '#2A3040'
      g.lineWidth = 1
      g.strokeRect(-bs / 2, -bs / 2, bs, bs)
      g.restore()
    }
  })
  return <canvas ref={ref} className={className} aria-label="Simulación de los rayos ópticos de Cíclope" />
}

/* ───────────── Mystique ───────────── */

const N_MORPH = 760

export function MorphCanvas({ shape, className = '' }: { shape: string; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const reduced = prefersReducedMotion()
  const st = useRef({ pts: [] as { x: number; y: number; vx: number; vy: number }[], shape: '', burst: 0, glow: null as HTMLCanvasElement | null, color: [46, 98, 216] as number[] })
  useCanvasLoop(ref, (g, w, h, dt) => {
    const s = st.current
    if (!s.glow) s.glow = makeGlow('120,170,255', 32, 1)
    const m = MORPHS.find((x) => x.id === shape) ?? MORPHS[0]
    const target = samplePoints(m.id, m.draw, N_MORPH)
    const S = Math.min(w, h) * 0.95
    const ox = (w - S) / 2
    const oy = (h - S) / 2
    if (!s.pts.length) s.pts = target.map(([x, y]) => ({ x: ox + x * S, y: oy + y * S, vx: 0, vy: 0 }))
    if (s.shape !== shape) {
      s.shape = shape
      s.burst = reduced ? 0 : 0.5
      for (const p of s.pts) {
        p.vx += (Math.random() - 0.5) * 600
        p.vy += (Math.random() - 0.5) * 600
      }
    }
    s.burst = Math.max(0, s.burst - dt)
    const hex = m.color
    const tc = [Number.parseInt(hex.slice(1, 3), 16), Number.parseInt(hex.slice(3, 5), 16), Number.parseInt(hex.slice(5, 7), 16)]
    s.color = s.color.map((c, i) => c + (tc[i] - c) * Math.min(1, dt * 2.5))
    g.clearRect(0, 0, w, h)
    const k = s.burst > 0 ? 1.2 : 7
    g.fillStyle = `rgb(${s.color.map(Math.round).join(',')})`
    for (let i = 0; i < s.pts.length; i++) {
      const p = s.pts[i]
      const [tx, ty] = target[i]
      p.vx += (ox + tx * S - p.x) * k * dt * 10
      p.vy += (oy + ty * S - p.y) * k * dt * 10
      p.vx *= 0.84
      p.vy *= 0.84
      p.x += p.vx * dt
      p.y += p.vy * dt
      g.fillRect(p.x - 1.2, p.y - 1.2, 2.4, 2.4)
    }
    if (s.burst > 0) {
      g.globalCompositeOperation = 'lighter'
      g.globalAlpha = s.burst
      for (let i = 0; i < s.pts.length; i += 6) g.drawImage(s.glow, s.pts[i].x - 8, s.pts[i].y - 8, 16, 16)
      g.globalAlpha = 1
      g.globalCompositeOperation = 'source-over'
    }
  })
  return <canvas ref={ref} className={className} aria-label="Simulación de la transformación de Mystique" />
}

/* ───────────── Nightcrawler ───────────── */

interface Puff {
  x: number
  y: number
  vx: number
  vy: number
  life: number
  max: number
}

function drawKurt(g: CanvasRenderingContext2D, x: number, y: number, s: number, a: number) {
  g.globalAlpha = a
  g.fillStyle = '#2A2A78'
  g.beginPath()
  g.arc(x, y - s * 1.55, s * 0.28, 0, Math.PI * 2)
  g.fill()
  g.fillRect(x - s * 0.3, y - s * 1.25, s * 0.6, s * 0.75)
  g.fillRect(x - s * 0.28, y - s * 0.5, s * 0.22, s * 0.5)
  g.fillRect(x + s * 0.06, y - s * 0.5, s * 0.22, s * 0.5)
  g.strokeStyle = '#2A2A78'
  g.lineWidth = s * 0.07
  g.beginPath()
  g.moveTo(x + s * 0.2, y - s * 0.55)
  g.quadraticCurveTo(x + s * 0.9, y - s * 0.4, x + s * 0.7, y - s * 1.1)
  g.stroke()
  g.fillStyle = '#FFD84A'
  g.fillRect(x - s * 0.14, y - s * 1.6, s * 0.08, s * 0.05)
  g.fillRect(x + s * 0.06, y - s * 1.6, s * 0.08, s * 0.05)
  g.globalAlpha = 1
}

export function TeleportStage({ onJump, className = '' }: { onJump?: (i: number) => void; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const st = useRef({ at: 0, to: -1, phase: 0, puffs: [] as Puff[], t: 0, w: 1, h: 1 })
  const jumpRef = useRef(onJump)
  useLayoutEffect(() => {
    jumpRef.current = onJump
  })
  const puff = (x: number, y: number, n: number) => {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2
      const v = 30 + Math.random() * 110
      st.current.puffs.push({ x, y: y - Math.random() * 60, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 20, life: 0, max: 0.6 + Math.random() * 0.7 })
    }
  }
  useCanvasLoop(ref, (g, w, h, dt) => {
    const s = st.current
    s.w = w
    s.h = h
    s.t += dt
    g.clearRect(0, 0, w, h)
    // vigas y plataformas
    g.strokeStyle = 'rgba(160,170,220,0.12)'
    g.lineWidth = 2
    for (let i = 0; i < 6; i++) {
      g.beginPath()
      g.moveTo((i / 5) * w, 0)
      g.lineTo((i / 5) * w + w * 0.1, h)
      g.stroke()
    }
    const sc = h * 0.075
    STAGE_POINTS.forEach(([px, py], i) => {
      g.fillStyle = i === s.at ? 'rgba(255,216,74,0.35)' : 'rgba(140,160,255,0.22)'
      g.fillRect(px * w - sc * 0.9, py * h, sc * 1.8, 4)
      g.strokeStyle = 'rgba(140,160,255,0.35)'
      g.setLineDash([3, 4])
      g.beginPath()
      g.arc(px * w, py * h - sc * 0.8, sc * 1.1, 0, Math.PI * 2)
      g.stroke()
      g.setLineDash([])
    })
    // fases del salto
    if (s.to >= 0) {
      s.phase += dt
      if (s.phase > 0.28) {
        s.at = s.to
        s.to = -1
        s.phase = 0
        puff(STAGE_POINTS[s.at][0] * w, STAGE_POINTS[s.at][1] * h, 46)
      }
    }
    const [kx, ky] = STAGE_POINTS[s.at]
    if (s.to < 0) drawKurt(g, kx * w, ky * h, sc, 1)
    // humo
    for (const p of s.puffs) {
      p.life += dt
      p.x += p.vx * dt
      p.y += p.vy * dt
      p.vx *= 0.94
      p.vy = p.vy * 0.94 - 10 * dt
      const f = 1 - p.life / p.max
      if (f <= 0) continue
      g.globalAlpha = f * 0.7
      g.fillStyle = p.max > 1 ? '#1A1A3A' : '#3A2A6A'
      g.beginPath()
      g.arc(p.x, p.y, 6 + (1 - f) * 16, 0, Math.PI * 2)
      g.fill()
    }
    g.globalAlpha = 1
    s.puffs = s.puffs.filter((p) => p.life < p.max)
  })
  const click = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const s = st.current
    if (s.to >= 0) return
    const p = localPoint(e.currentTarget, e)
    let best = -1
    let bd = Infinity
    STAGE_POINTS.forEach(([px, py], i) => {
      const d = Math.hypot(px * p.w - p.x, py * p.h - p.h * 0.06 - p.y)
      if (d < bd) {
        bd = d
        best = i
      }
    })
    if (best < 0 || best === s.at || bd > p.h * 0.18) return
    puff(STAGE_POINTS[s.at][0] * s.w, STAGE_POINTS[s.at][1] * s.h, 46)
    s.to = best
    s.phase = 0
    jumpRef.current?.(best)
  }
  return <canvas ref={ref} className={`cursor-pointer touch-none ${className}`} onPointerDown={click} aria-label="Escenario: toca un punto para teletransportar a Nightcrawler" />
}

/* ───────────── Phoenix ───────────── */

const N_FIRE = 900

export function PhoenixBird({ form, className = '' }: { form: number; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const reduced = prefersReducedMotion()
  const st = useRef({ parts: [] as { i: number; life: number; max: number; ox: number; oy: number }[], t: 0, f: 0, glow: null as HTMLCanvasElement | null, core: null as HTMLCanvasElement | null })
  const formRef = useRef(form)
  useLayoutEffect(() => {
    formRef.current = form
  })
  useCanvasLoop(ref, (g, w, h, dt) => {
    const s = st.current
    if (!s.glow) {
      s.glow = makeGlow('255,122,26', 48, 1)
      s.core = makeGlow('255,226,160', 48, 1)
      s.parts = Array.from({ length: reduced ? 220 : N_FIRE }, (_, i) => ({ i, life: Math.random(), max: 0.6 + Math.random() * 0.9, ox: 0, oy: 0 }))
    }
    s.t += dt
    const pts = samplePoints('bird', drawBird, N_FIRE)
    const S = Math.min(w * 0.95, h * 1.25)
    const ox = (w - S) / 2
    const oy = (h - S * 0.9) / 2
    s.f += (formRef.current - s.f) * Math.min(1, dt * (reduced ? 4 : 0.7))
    const f = s.f
    const flap = Math.sin(s.t * 2.2) * 0.04
    g.clearRect(0, 0, w, h)
    g.globalCompositeOperation = 'lighter'
    // cuerpo luminoso del ave (silueta tenue)
    g.save()
    g.translate(ox, oy)
    g.scale(1, 0.9)
    g.globalAlpha = 0.16 * f
    g.fillStyle = '#FF8A2A'
    drawBird(g, S)
    g.restore()
    for (const p of s.parts) {
      p.life += dt / p.max
      if (p.life > 1) {
        p.life = 0
        p.ox = (Math.random() - 0.5) * (1 - f) * S * 0.9
        p.oy = (Math.random() - 0.5) * (1 - f) * S * 0.6
      }
      const [px, py] = pts[p.i % pts.length]
      const wing = (px - 0.5) * flap * (py < 0.5 ? 1 : 0)
      const x = ox + px * S + p.ox
      const y = oy + (py - Math.abs(wing) * 3) * S * 0.9 + p.oy - p.life * S * 0.06
      const a = Math.sin(p.life * Math.PI)
      const sz = (6 + 12 * (1 - p.life)) * (0.4 + f * 0.6)
      g.globalAlpha = a * (0.35 + f * 0.5)
      g.drawImage(p.life < 0.3 ? s.core! : s.glow, x - sz / 2, y - sz / 2, sz, sz)
    }
    g.globalAlpha = 1
    g.globalCompositeOperation = 'source-over'
  })
  return <canvas ref={ref} className={className} aria-label="Energía cósmica con forma de ave (representación)" />
}
