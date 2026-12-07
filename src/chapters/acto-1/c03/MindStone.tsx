import { useRef, useState, type PointerEvent as ReactPointerEvent } from 'react'
import { audio } from '../../../engine/audio'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import type { SceneComponentProps } from '../../../types/presentation'
import { localPoint, makeGlow, useCanvasLoop } from './canvasLoop'
import { GEM_BY_ID } from './gemData'
import { SimFrame, StoneFile, type Fact } from './StoneFile'

/* ═══════════════════════════════════════════════════════════════
   Escena 4 · Gema de la Mente (cetro de Loki)
   0  Cabecera   1  Control mental   2  HYDRA   3  Wanda y Pietro   4  Vision
   Simulación neuronal (Canvas 2D):
   · Mover el puntero excita las neuronas cercanas (energía mental).
   · Clic: descarga intensa en ese punto.
   · Botón "Control mental": la gema emite ondas que sincronizan la red.
   Cada paso del relato marca nodos con nombre (Hawkeye, Selvig, Wanda…).
   NO se cuenta aún la historia de Ultrón (Capítulo 04).
   ═══════════════════════════════════════════════════════════════ */

const GEM = GEM_BY_ID.mente

const FACTS: Fact[] = [
  { tag: 'Control', text: 'Con el cetro, Loki controló las mentes de Hawkeye y del Dr. Selvig.' },
  { tag: 'HYDRA', text: 'Tras la batalla, HYDRA se quedó el cetro y experimentó con su energía.' },
  { tag: 'Gemelos', text: 'Esos experimentos despertaron los poderes de Wanda y Pietro Maximoff.' },
  { tag: 'Vision', text: 'Más tarde, la gema pasó a formar parte de Vision.' },
]

export const MIND_STEPS = FACTS.length + 1

interface Neuron {
  x: number
  y: number
  e: number
  rest: number
  ctl: number
  links: number[]
}
interface Signal {
  a: number
  b: number
  t: number
  rgb: string
}

/** Nodos con nombre: posición deseada, paso en que aparecen y color. */
const NAMED = [
  { key: 'hawkeye', label: 'Hawkeye', at: 1, fx: 0.2, fy: 0.34, rgb: '255,210,63' },
  { key: 'selvig', label: 'Dr. Selvig', at: 1, fx: 0.26, fy: 0.72, rgb: '255,210,63' },
  { key: 'hydra', label: 'HYDRA · laboratorio', at: 2, fx: 0.5, fy: 0.2, rgb: '255,90,70' },
  { key: 'wanda', label: 'Wanda · mente', at: 3, fx: 0.76, fy: 0.32, rgb: '255,70,110' },
  { key: 'pietro', label: 'Pietro · velocidad', at: 3, fx: 0.8, fy: 0.7, rgb: '110,210,255' },
]

function buildNetwork() {
  const n = prefersReducedMotion() ? 46 : 74
  const nodes: Neuron[] = []
  let guard = 0
  while (nodes.length < n && guard++ < 4000) {
    const a = Math.random() * Math.PI * 2
    const r = Math.sqrt(Math.random())
    const x = 0.5 + Math.cos(a) * r * 0.44
    const y = 0.52 + Math.sin(a) * r * 0.4
    if (Math.hypot(x - 0.5, (y - 0.52) * 1.2) < 0.08) continue
    if (nodes.some((o) => Math.hypot(o.x - x, o.y - y) < 0.05)) continue
    nodes.push({ x, y, e: 0, rest: 0, ctl: 0, links: [] })
  }
  // Fuerza los nodos con nombre en su posición
  const named: Record<string, number> = {}
  NAMED.forEach((d) => {
    let best = 0
    let bd = Infinity
    nodes.forEach((o, i) => {
      const dd = Math.hypot(o.x - d.fx, o.y - d.fy)
      if (dd < bd && !Object.values(named).includes(i)) {
        bd = dd
        best = i
      }
    })
    nodes[best].x = d.fx
    nodes[best].y = d.fy
    named[d.key] = best
  })
  // Conexiones con los 3 vecinos más próximos
  nodes.forEach((o, i) => {
    const near = nodes
      .map((p, j) => ({ j, d: Math.hypot(p.x - o.x, p.y - o.y) }))
      .filter((q) => q.j !== i)
      .sort((a, b) => a.d - b.d)
      .slice(0, 3)
    near.forEach(({ j }) => {
      if (!o.links.includes(j)) o.links.push(j)
      if (!nodes[j].links.includes(i)) nodes[j].links.push(i)
    })
  })
  const glows: Record<string, HTMLCanvasElement> = {
    '255,210,63': makeGlow('255,210,63', 64, 1),
    '200,220,255': makeGlow('200,220,255', 64, 0.8),
    '255,90,70': makeGlow('255,90,70', 64, 1),
    '255,70,110': makeGlow('255,70,110', 64, 1),
    '110,210,255': makeGlow('110,210,255', 64, 1),
  }
  return { nodes, named, glows, gem: makeGlow(GEM.rgb, 256, 1) }
}

function NeuralSim({ step, control, onFire }: { step: number; control: boolean; onFire: () => void }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const netRef = useRef<ReturnType<typeof buildNetwork> | null>(null)
  const getNet = () => (netRef.current ??= buildNetwork())
  const sim = useRef({ signals: [] as Signal[], pointer: { x: -1, y: -1, active: false }, waves: [] as number[], clicks: [] as { x: number; y: number; t0: number }[], waveClock: 0, fired: 0, time: 0 })

  const fire = (i: number, rgb: string, strong = false) => {
    const o = getNet().nodes[i]
    if (o.rest > 0) return
    o.e = 1
    o.rest = strong ? 0.25 : 0.6
    sim.current.fired++
    for (const j of o.links) sim.current.signals.push({ a: i, b: j, t: 0, rgb })
  }

  const onMove = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    const p = localPoint(e.currentTarget, e)
    sim.current.pointer = { x: p.x / p.w, y: p.y / p.h, active: true }
  }
  const onDown = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    const p = localPoint(e.currentTarget, e)
    const x = p.x / p.w
    const y = p.y / p.h
    getNet().nodes.forEach((o, i) => {
      if (Math.hypot(o.x - x, o.y - y) < 0.12) {
        o.rest = 0
        fire(i, '255,210,63', true)
      }
    })
    sim.current.clicks.push({ x, y, t0: sim.current.time })
    audio.sfx('scan')
    onFire()
  }

  useCanvasLoop(canvas, (ctx, w, h, dt, time) => {
    const s = sim.current
    s.time = time
    const net = getNet()
    const { nodes, named, glows } = net
    const cx = w * 0.5
    const cy = h * 0.52
    const named0 = (k: string) => nodes[named[k]]
    ctx.clearRect(0, 0, w, h)

    // Estado persistente según el relato
    if (step >= 1) {
      named0('hawkeye').ctl = 1
      named0('selvig').ctl = 1
    }

    // Puntero: excita las neuronas próximas
    if (s.pointer.active) {
      nodes.forEach((o, i) => {
        const d = Math.hypot((o.x - s.pointer.x) * w, (o.y - s.pointer.y) * h)
        if (d < w * 0.06 && Math.random() < dt * 6) fire(i, '200,220,255')
      })
    }

    // Control mental: ondas periódicas desde la gema
    if (control) {
      s.waveClock -= dt
      if (s.waveClock <= 0) {
        s.waveClock = 1.3
        s.waves.push(time)
        audio.sfx('hover')
      }
    }
    const maxR = Math.hypot(w, h) * 0.55
    s.waves = s.waves.filter((t0) => time - t0 < 2.2)
    ctx.lineWidth = 2
    for (const t0 of s.waves) {
      const r = ((time - t0) / 2.2) * maxR
      ctx.globalAlpha = (1 - (time - t0) / 2.2) * 0.6
      ctx.strokeStyle = GEM.color
      ctx.beginPath()
      ctx.arc(cx, cy, r, 0, Math.PI * 2)
      ctx.stroke()
      nodes.forEach((o, i) => {
        const d = Math.hypot(o.x * w - cx, o.y * h - cy)
        if (Math.abs(d - r) < 10) {
          o.ctl = Math.min(1, o.ctl + 0.5)
          fire(i, '255,210,63')
        }
      })
    }
    // Descargas del clic
    s.clicks = s.clicks.filter((k) => time - k.t0 < 0.8)
    for (const k of s.clicks) {
      const p = (time - k.t0) / 0.8
      ctx.globalAlpha = (1 - p) * 0.8
      ctx.strokeStyle = GEM.light
      ctx.beginPath()
      ctx.arc(k.x * w, k.y * h, p * w * 0.12, 0, Math.PI * 2)
      ctx.stroke()
    }
    if (!control) nodes.forEach((o, i) => i !== named.hawkeye && i !== named.selvig && (o.ctl = Math.max(0, o.ctl - dt * 0.35)))

    // Actividad espontánea
    if (Math.random() < dt * 2.2) fire(Math.floor(Math.random() * nodes.length), '200,220,255')

    // Conexiones
    ctx.lineWidth = 1
    nodes.forEach((o, i) => {
      for (const j of o.links) {
        if (j < i) continue
        const p = nodes[j]
        const c = (o.ctl + p.ctl) / 2
        ctx.globalAlpha = 0.12 + (o.e + p.e) * 0.2 + c * 0.15
        ctx.strokeStyle = c > 0.4 ? GEM.color : '#8fa4d8'
        ctx.beginPath()
        ctx.moveTo(o.x * w, o.y * h)
        ctx.lineTo(p.x * w, p.y * h)
        ctx.stroke()
      }
    })

    // Señales viajando por las sinapsis
    ctx.globalCompositeOperation = 'lighter'
    const arrived: Signal[] = []
    s.signals = s.signals.filter((sg) => {
      const a = nodes[sg.a]
      const b = nodes[sg.b]
      const len = Math.hypot((b.x - a.x) * w, (b.y - a.y) * h)
      sg.t += (dt * 260) / Math.max(len, 1)
      if (sg.t >= 1) {
        arrived.push(sg)
        return false
      }
      const x = (a.x + (b.x - a.x) * sg.t) * w
      const y = (a.y + (b.y - a.y) * sg.t) * h
      ctx.globalAlpha = 0.95
      const img = glows[sg.rgb] ?? glows['200,220,255']
      ctx.drawImage(img, x - 7, y - 7, 14, 14)
      return true
    })
    arrived.forEach((sg) => {
      const b = nodes[sg.b]
      b.e = Math.min(1, b.e + 0.35)
      if (b.e > 0.6 && Math.random() < 0.45) fire(sg.b, b.ctl > 0.4 ? '255,210,63' : sg.rgb)
    })
    if (s.signals.length > 500) s.signals.splice(0, s.signals.length - 500)

    // Neuronas
    nodes.forEach((o) => {
      o.e = Math.max(0, o.e - dt * 1.6)
      o.rest = Math.max(0, o.rest - dt)
      const x = o.x * w
      const y = o.y * h
      const r = 2.2 + o.e * 3
      const rgb = o.ctl > 0.4 ? '255,210,63' : '200,220,255'
      ctx.globalAlpha = 0.35 + o.e * 0.65
      ctx.drawImage(glows[rgb], x - r * 3, y - r * 3, r * 6, r * 6)
      ctx.globalAlpha = 0.9
      ctx.fillStyle = o.ctl > 0.4 ? GEM.light : '#dfe8ff'
      ctx.beginPath()
      ctx.arc(x, y, 1.8 + o.e * 1.2, 0, Math.PI * 2)
      ctx.fill()
    })

    // Gema central (en el paso 4 se convierte en Vision)
    const pulse = 1 + Math.sin(time * 2.6) * 0.08 + (control ? 0.1 : 0)
    const gs = w * (step >= 4 ? 0.12 : 0.085) * pulse
    ctx.globalAlpha = 1
    ctx.drawImage(net.gem, cx - gs, cy - gs, gs * 2, gs * 2)
    ctx.globalCompositeOperation = 'source-over'
    ctx.fillStyle = GEM.light
    ctx.beginPath()
    ctx.moveTo(cx, cy - 11)
    ctx.lineTo(cx + 8, cy)
    ctx.lineTo(cx, cy + 11)
    ctx.lineTo(cx - 8, cy)
    ctx.closePath()
    ctx.fill()

    // Etiquetas
    const fs = Math.max(10, w * 0.0135)
    ctx.font = `700 ${fs}px Rajdhani, sans-serif`
    ctx.textAlign = 'center'
    NAMED.forEach((d) => {
      if (step < d.at) return
      const o = named0(d.key)
      const x = o.x * w
      const y = o.y * h
      if (d.key === 'wanda' || d.key === 'pietro' || d.key === 'hydra') {
        o.e = Math.max(o.e, 0.6 + Math.sin(time * 4) * 0.3)
        if (Math.random() < dt * 3) fire(named[d.key], d.rgb)
      }
      ctx.globalAlpha = 0.9
      ctx.strokeStyle = `rgb(${d.rgb})`
      ctx.lineWidth = 1.5
      ctx.beginPath()
      ctx.arc(x, y, 9 + Math.sin(time * 3) * 1.5, 0, Math.PI * 2)
      ctx.stroke()
      ctx.fillStyle = `rgb(${d.rgb})`
      ctx.fillText(d.label.toUpperCase(), x, y - 16)
    })
    if (step >= 4) {
      ctx.fillStyle = GEM.light
      ctx.font = `700 ${fs * 1.3}px Rajdhani, sans-serif`
      ctx.fillText('VISION', cx, cy + gs * 0.75)
    }
    ctx.globalAlpha = 1
  })

  return (
    <canvas
      ref={canvas}
      onPointerMove={onMove}
      onPointerLeave={() => {
        sim.current.pointer.active = false
      }}
      onPointerDown={onDown}
      className="absolute inset-0 h-full w-full cursor-crosshair touch-none"
    />
  )
}

export function MindStone({ step }: SceneComponentProps) {
  const [control, setControl] = useState(false)
  const [discharges, setDischarges] = useState(0)

  return (
    <StoneFile gem={GEM} number={2} vesselLabel="Recipiente inicial" facts={FACTS} step={step}>
      <div data-at="0" data-fx="blur" className="reveal-block h-full w-full">
        <SimFrame gem={GEM} title="Red neuronal · energía mental" hint="Mueve el puntero · clic para descargar">
          <NeuralSim step={step} control={control} onFire={() => setDischarges((d) => d + 1)} />
          <div className="absolute bottom-[1.6cqh] left-[1.2cqw] right-[1.2cqw] flex items-end justify-between">
            <button
              type="button"
              onClick={(e) => {
                setControl((c) => !c)
                audio.sfx(control ? 'select' : 'unlock')
                e.currentTarget.blur()
              }}
              className="flex items-center gap-[0.8cqw] border px-[1.1cqw] py-[1cqh] font-hud text-[0.9cqw] font-bold uppercase tracking-[0.25em] transition-colors"
              style={{ borderColor: control ? GEM.color : 'rgb(255 255 255 / 0.25)', background: control ? `${GEM.color}26` : 'rgb(0 0 0 / 0.4)', color: control ? GEM.light : 'rgb(255 255 255 / 0.8)' }}
            >
              <span className="size-[0.6cqw] rounded-full" style={{ background: control ? GEM.color : 'rgb(255 255 255 / 0.3)', boxShadow: control ? `0 0 0.8cqw ${GEM.color}` : undefined }} />
              Control mental · {control ? 'activo' : 'apagado'}
            </button>
            <p className="pointer-events-none font-hud text-[0.85cqw] font-bold uppercase tracking-[0.3em] text-white/55">
              Descargas <span className="font-display text-[1.6cqw] tracking-normal" style={{ color: GEM.light }}>{discharges}</span>
            </p>
          </div>
        </SimFrame>
      </div>
    </StoneFile>
  )
}
