import { useRef, useState, type PointerEvent as ReactPointerEvent } from 'react'
import { audio } from '../../../engine/audio'
import type { SceneComponentProps } from '../../../types/presentation'
import { localPoint, makeGlow, useCanvasLoop } from './canvasLoop'
import { GEM_BY_ID } from './gemData'
import { SimFrame, StoneFile, type Fact } from './StoneFile'

/* ═══════════════════════════════════════════════════════════════
   Escena 5 · Gema de la Realidad (el Éter) — Thor: The Dark World
   0  Cabecera   1  Jane Foster   2  Malekith y los Elfos Oscuros
   3  La Convergencia   4  El Coleccionista
   Simulación de materia (Canvas 2D) con controles reales:
   · Apariencia: piedra / cristal / líquido / éter
   · Gravedad: de invertida a normal (control deslizante)
   · Estructura: fragmentar y recomponer
   · Clic en un objeto: cambia su forma. Arrastrar: el Éter lo deforma.
   ═══════════════════════════════════════════════════════════════ */

const GEM = GEM_BY_ID.realidad

const FACTS: Fact[] = [
  { tag: 'Jane Foster', text: 'Astrofísica y gran amor de Thor. En Londres, el Éter se refugia en su cuerpo.' },
  { tag: 'Malekith', text: 'Líder de los Elfos Oscuros: quiere el Éter para sumir el universo en la oscuridad.' },
  { tag: 'Convergencia', text: 'Thor lo derrota en Greenwich, cuando los Nueve Reinos se alinean.' },
  { tag: 'Custodia', text: 'Asgard entrega el Éter al Coleccionista: no era prudente guardar dos gemas juntas.' },
]

export const REALITY_STEPS = FACTS.length + 1

type Look = 'piedra' | 'cristal' | 'liquido' | 'eter'
const LOOKS: { id: Look; label: string }[] = [
  { id: 'piedra', label: 'Piedra' },
  { id: 'cristal', label: 'Cristal' },
  { id: 'liquido', label: 'Líquido' },
  { id: 'eter', label: 'Éter' },
]
const SIDES = [0, 4, 3, 6]

interface Body {
  x: number
  y: number
  vx: number
  vy: number
  a: number
  va: number
  r: number
  sides: number
  warp: number
  phase: number
}
interface Shard {
  body: number
  x: number
  y: number
  vx: number
  vy: number
  a: number
  va: number
  ox: number
  oy: number
  s: number
}

function shapePath(ctx: CanvasRenderingContext2D, b: Body, time: number, wobble: number) {
  ctx.beginPath()
  const n = b.sides || 28
  for (let k = 0; k <= n; k++) {
    const t = (k / n) * Math.PI * 2 + b.a
    const wob = 1 + wobble * Math.sin(t * 3 + time * 4 + b.phase) * 0.14 + b.warp * Math.sin(t * 5 - time * 6) * 0.18
    const x = b.x + Math.cos(t) * b.r * wob
    const y = b.y + Math.sin(t) * b.r * wob
    if (k === 0) ctx.moveTo(x, y)
    else ctx.lineTo(x, y)
  }
  ctx.closePath()
}

function makeBodies(w: number, h: number): Body[] {
  return Array.from({ length: 8 }, (_, i) => ({
    x: w * (0.15 + (i % 4) * 0.23),
    y: h * (0.25 + Math.floor(i / 4) * 0.3),
    vx: (Math.random() - 0.5) * 60,
    vy: 0,
    a: Math.random() * Math.PI,
    va: (Math.random() - 0.5) * 0.8,
    r: Math.min(w, h) * (0.045 + Math.random() * 0.03),
    sides: SIDES[i % SIDES.length],
    warp: 0,
    phase: Math.random() * 6,
  }))
}

function MatterSim({ look, gravity, broken }: { look: Look; gravity: number; broken: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const sim = useRef({
    bodies: [] as Body[],
    shards: [] as Shard[],
    pointer: { x: 0, y: 0, down: false, inside: false },
    wasBroken: false,
    glow: null as HTMLCanvasElement | null,
    w: 0,
    h: 0,
  })

  const onDown = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    const p = localPoint(e.currentTarget, e)
    const s = sim.current
    s.pointer = { x: p.x, y: p.y, down: true, inside: true }
    const hit = s.bodies.find((b) => Math.hypot(b.x - p.x, b.y - p.y) < b.r * 1.2)
    if (hit && !broken) {
      hit.sides = SIDES[(SIDES.indexOf(hit.sides) + 1) % SIDES.length]
      hit.warp = 1
      hit.vy -= 120
      audio.sfx('reveal')
    }
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  const onMove = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    const p = localPoint(e.currentTarget, e)
    Object.assign(sim.current.pointer, { x: p.x, y: p.y, inside: true })
  }
  const onUp = () => {
    sim.current.pointer.down = false
  }

  useCanvasLoop(canvas, (ctx, w, h, dt, time) => {
    const s = sim.current
    if (!s.glow) s.glow = makeGlow(GEM.rgb, 128, 1)
    if (s.bodies.length === 0 || Math.abs(s.w - w) > 40 || Math.abs(s.h - h) > 40) {
      s.bodies = makeBodies(w, h)
      s.shards = []
      s.w = w
      s.h = h
    }
    const g = gravity * h * 1.1
    const floor = h * 0.85
    ctx.clearRect(0, 0, w, h)

    // Niebla de Éter de fondo
    ctx.globalCompositeOperation = 'lighter'
    for (let i = 0; i < 5; i++) {
      const x = w * (0.5 + Math.sin(time * 0.15 + i * 1.7) * 0.4)
      const y = h * (0.5 + Math.cos(time * 0.12 + i * 2.3) * 0.35)
      const r = w * (0.2 + (i % 2) * 0.1)
      ctx.globalAlpha = 0.12
      ctx.drawImage(s.glow, x - r, y - r, r * 2, r * 2)
    }
    ctx.globalAlpha = 1
    ctx.globalCompositeOperation = 'source-over'

    // Fragmentación / recomposición
    if (broken && !s.wasBroken) {
      s.shards = []
      s.bodies.forEach((b, bi) => {
        for (let k = 0; k < 10; k++) {
          const a = (k / 10) * Math.PI * 2
          const ox = Math.cos(a) * b.r * 0.55
          const oy = Math.sin(a) * b.r * 0.55
          const sp = 80 + Math.random() * 160
          s.shards.push({ body: bi, x: b.x + ox, y: b.y + oy, vx: Math.cos(a) * sp + b.vx, vy: Math.sin(a) * sp + b.vy, a: Math.random() * 6, va: (Math.random() - 0.5) * 8, ox, oy, s: b.r * (0.28 + Math.random() * 0.2) })
        }
      })
      audio.sfx('impact')
    }
    if (!broken && s.wasBroken) audio.sfx('reveal')
    s.wasBroken = broken

    // Física de los cuerpos (siempre; ocultos mientras están fragmentados)
    const P = s.pointer
    for (const b of s.bodies) {
      if (!broken) {
        b.vy += g * dt
        if (Math.abs(gravity) < 0.08) {
          b.vx += Math.sin(time * 0.8 + b.phase) * 8 * dt
          b.vy += Math.cos(time * 0.7 + b.phase) * 8 * dt
        }
        if (P.down && P.inside) {
          const dx = b.x - P.x
          const dy = b.y - P.y
          const d = Math.hypot(dx, dy)
          if (d < w * 0.16) {
            const f = (1 - d / (w * 0.16)) * 900 * dt
            b.vx += (-dy / (d + 1)) * f
            b.vy += (dx / (d + 1)) * f
            b.warp = Math.min(1, b.warp + dt * 3)
          }
        }
        b.vx *= 0.995
        b.vy *= 0.995
        b.x += b.vx * dt
        b.y += b.vy * dt
        b.a += b.va * dt + b.vx * dt * 0.004
        if (b.x < b.r) {
          b.x = b.r
          b.vx = Math.abs(b.vx) * 0.7
        }
        if (b.x > w - b.r) {
          b.x = w - b.r
          b.vx = -Math.abs(b.vx) * 0.7
        }
        if (b.y > floor - b.r) {
          b.y = floor - b.r
          b.vy = -Math.abs(b.vy) * 0.55
          b.vx *= 0.96
        }
        if (b.y < b.r + 8) {
          b.y = b.r + 8
          b.vy = Math.abs(b.vy) * 0.55
          b.vx *= 0.96
        }
      }
      b.warp = Math.max(0, b.warp - dt * 0.5)
    }
    // Colisiones simples entre cuerpos
    if (!broken) {
      for (let i = 0; i < s.bodies.length; i++)
        for (let j = i + 1; j < s.bodies.length; j++) {
          const a = s.bodies[i]
          const b = s.bodies[j]
          const dx = b.x - a.x
          const dy = b.y - a.y
          const d = Math.hypot(dx, dy) || 1
          const min = a.r + b.r
          if (d < min) {
            const nx = dx / d
            const ny = dy / d
            const push = (min - d) / 2
            a.x -= nx * push
            a.y -= ny * push
            b.x += nx * push
            b.y += ny * push
            const rel = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny
            if (rel < 0) {
              a.vx += rel * nx * 0.8
              a.vy += rel * ny * 0.8
              b.vx -= rel * nx * 0.8
              b.vy -= rel * ny * 0.8
            }
          }
        }
    }

    // Fragmentos
    for (const sh of s.shards) {
      const b = s.bodies[sh.body]
      if (broken) {
        sh.vy += g * dt
        sh.vx *= 0.99
        sh.x += sh.vx * dt
        sh.y += sh.vy * dt
        sh.a += sh.va * dt
        if (sh.y > floor - 3) {
          sh.y = floor - 3
          sh.vy = -Math.abs(sh.vy) * 0.4
          sh.vx *= 0.85
        }
        if (sh.y < 10) {
          sh.y = 10
          sh.vy = Math.abs(sh.vy) * 0.4
        }
        if (sh.x < 3 || sh.x > w - 3) sh.vx *= -0.7
      } else {
        sh.x += (b.x + sh.ox - sh.x) * Math.min(1, dt * 5)
        sh.y += (b.y + sh.oy - sh.y) * Math.min(1, dt * 5)
        sh.s *= 1 - dt * 2.2
      }
    }
    if (!broken) s.shards = s.shards.filter((sh) => sh.s > 1)

    // Dibujo
    const drawBody = (b: Body) => {
      const tint = b.warp
      switch (look) {
        case 'piedra': {
          shapePath(ctx, b, time, 0)
          const gr = ctx.createLinearGradient(b.x - b.r, b.y - b.r, b.x + b.r, b.y + b.r)
          gr.addColorStop(0, tint > 0.3 ? '#a8443f' : '#8d8f96')
          gr.addColorStop(1, '#3a3b40')
          ctx.fillStyle = gr
          ctx.fill()
          ctx.strokeStyle = 'rgb(0 0 0 / 0.6)'
          ctx.lineWidth = 1.5
          ctx.stroke()
          ctx.beginPath()
          ctx.moveTo(b.x - b.r * 0.3, b.y - b.r * 0.2)
          ctx.lineTo(b.x + b.r * 0.1, b.y + b.r * 0.1)
          ctx.lineTo(b.x + b.r * 0.05, b.y + b.r * 0.45)
          ctx.stroke()
          break
        }
        case 'cristal': {
          shapePath(ctx, b, time, 0)
          ctx.fillStyle = `rgba(${tint > 0.3 ? '255,120,130' : '190,230,255'},0.14)`
          ctx.fill()
          ctx.globalCompositeOperation = 'lighter'
          ctx.strokeStyle = tint > 0.3 ? '#ffb3b8' : '#dff4ff'
          ctx.lineWidth = 1.6
          ctx.stroke()
          ctx.globalAlpha = 0.5
          ctx.beginPath()
          ctx.moveTo(b.x - b.r * 0.5, b.y - b.r * 0.5)
          ctx.lineTo(b.x + b.r * 0.4, b.y + b.r * 0.2)
          ctx.stroke()
          ctx.globalAlpha = 1
          ctx.globalCompositeOperation = 'source-over'
          break
        }
        case 'liquido': {
          shapePath(ctx, b, time, 1)
          const gr = ctx.createRadialGradient(b.x - b.r * 0.3, b.y - b.r * 0.4, b.r * 0.1, b.x, b.y, b.r * 1.2)
          gr.addColorStop(0, '#ffb3b8')
          gr.addColorStop(0.4, GEM.color)
          gr.addColorStop(1, GEM.deep)
          ctx.fillStyle = gr
          ctx.fill()
          break
        }
        case 'eter': {
          ctx.globalCompositeOperation = 'lighter'
          for (let k = 0; k < 6; k++) {
            const a = time * (1 + k * 0.2) + k + b.phase
            const rr = b.r * (0.9 + 0.3 * Math.sin(a * 1.3))
            const x = b.x + Math.cos(a) * b.r * 0.35
            const y = b.y + Math.sin(a * 1.1) * b.r * 0.35
            ctx.globalAlpha = 0.55
            ctx.drawImage(s.glow!, x - rr, y - rr, rr * 2, rr * 2)
          }
          ctx.globalAlpha = 1
          ctx.globalCompositeOperation = 'source-over'
          shapePath(ctx, b, time, 0.6)
          ctx.fillStyle = 'rgb(30 0 4 / 0.75)'
          ctx.fill()
          ctx.strokeStyle = 'rgb(255 60 70 / 0.7)'
          ctx.lineWidth = 1
          ctx.stroke()
          break
        }
      }
      if (b.warp > 0.05) {
        ctx.globalCompositeOperation = 'lighter'
        ctx.globalAlpha = b.warp * 0.8
        ctx.drawImage(s.glow!, b.x - b.r * 2, b.y - b.r * 2, b.r * 4, b.r * 4)
        ctx.globalAlpha = 1
        ctx.globalCompositeOperation = 'source-over'
      }
    }
    if (!broken && s.shards.length === 0) s.bodies.forEach(drawBody)
    else if (!broken) {
      ctx.globalAlpha = 0.5
      s.bodies.forEach(drawBody)
      ctx.globalAlpha = 1
    }

    ctx.fillStyle = look === 'liquido' || look === 'eter' ? GEM.color : look === 'cristal' ? '#dff4ff' : '#8d8f96'
    for (const sh of s.shards) {
      ctx.save()
      ctx.translate(sh.x, sh.y)
      ctx.rotate(sh.a)
      ctx.beginPath()
      ctx.moveTo(0, -sh.s)
      ctx.lineTo(sh.s * 0.8, sh.s * 0.6)
      ctx.lineTo(-sh.s * 0.7, sh.s * 0.5)
      ctx.closePath()
      ctx.fill()
      ctx.restore()
    }

    // Puntero: tentáculo de Éter
    if (P.down && P.inside) {
      ctx.globalCompositeOperation = 'lighter'
      const r = w * 0.1 * (1 + Math.sin(time * 8) * 0.1)
      ctx.globalAlpha = 0.6
      ctx.drawImage(s.glow, P.x - r, P.y - r, r * 2, r * 2)
      ctx.globalAlpha = 1
      ctx.globalCompositeOperation = 'source-over'
    }

    // Suelo
    ctx.strokeStyle = 'rgb(255 255 255 / 0.12)'
    ctx.beginPath()
    ctx.moveTo(0, floor)
    ctx.lineTo(w, floor)
    ctx.stroke()
  })

  return (
    <canvas
      ref={canvas}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
      onPointerLeave={() => {
        sim.current.pointer.inside = false
      }}
      className="absolute inset-0 h-full w-full cursor-crosshair touch-none"
    />
  )
}

export function RealityStone({ step }: SceneComponentProps) {
  const [look, setLook] = useState<Look>('piedra')
  const [gravity, setGravity] = useState(1)
  const [broken, setBroken] = useState(false)
  const gravityLabel = gravity > 0.55 ? 'Normal' : gravity > 0.08 ? 'Ligera' : gravity > -0.08 ? 'Ingravidez' : 'Invertida'

  return (
    <StoneFile gem={GEM} number={3} vesselLabel="Forma conocida" facts={FACTS} step={step}>
      <div data-at="0" data-fx="blur" className="reveal-block h-full w-full">
        <SimFrame gem={GEM} title="Simulador de realidad" hint="Clic: transmutar · arrastrar: deformar">
          <MatterSim look={look} gravity={gravity} broken={broken} />
          <div className="absolute inset-x-[1.2cqw] bottom-[1.6cqh] flex items-end gap-[1.6cqw]">
            <div>
              <p className="mb-[0.6cqh] font-hud text-[0.7cqw] font-bold uppercase tracking-[0.3em] text-white/45">Apariencia</p>
              <div className="flex">
                {LOOKS.map((l) => (
                  <button
                    key={l.id}
                    type="button"
                    onClick={(e) => {
                      setLook(l.id)
                      audio.sfx('select')
                      e.currentTarget.blur()
                    }}
                    className="border px-[0.8cqw] py-[0.7cqh] font-hud text-[0.8cqw] font-bold uppercase tracking-[0.15em] transition-colors"
                    style={{
                      borderColor: look === l.id ? GEM.color : 'rgb(255 255 255 / 0.18)',
                      background: look === l.id ? `${GEM.color}33` : 'rgb(0 0 0 / 0.45)',
                      color: look === l.id ? '#fff' : 'rgb(255 255 255 / 0.65)',
                    }}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
            </div>
            <label className="flex-1">
              <span className="mb-[0.6cqh] flex justify-between font-hud text-[0.7cqw] font-bold uppercase tracking-[0.3em] text-white/45">
                <span>Gravedad</span>
                <span style={{ color: GEM.light }}>{gravityLabel}</span>
              </span>
              <input
                type="range"
                min={-1}
                max={1}
                step={0.05}
                value={gravity}
                onChange={(e) => setGravity(Number(e.target.value))}
                onPointerUp={(e) => e.currentTarget.blur()}
                className="h-[2.4cqh] w-full cursor-pointer"
                style={{ accentColor: GEM.color }}
                aria-label="Gravedad"
              />
            </label>
            <button
              type="button"
              onClick={(e) => {
                setBroken((b) => !b)
                e.currentTarget.blur()
              }}
              className="border px-[1cqw] py-[0.9cqh] font-hud text-[0.82cqw] font-bold uppercase tracking-[0.2em] transition-colors"
              style={{ borderColor: GEM.color, background: broken ? `${GEM.color}40` : 'rgb(0 0 0 / 0.45)', color: '#fff' }}
            >
              {broken ? 'Recomponer' : 'Fragmentar'}
            </button>
          </div>
        </SimFrame>
      </div>
    </StoneFile>
  )
}
