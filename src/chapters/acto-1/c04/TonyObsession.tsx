import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { useRef, useState, type PointerEvent as ReactPointerEvent, type RefObject } from 'react'
import { EASE } from '../../../animations/presets'
import { setAtmosphere } from '../../../engine/atmosphere'
import { audio } from '../../../engine/audio'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { Split } from '../../../scenes/kit/Kit'
import { usePrevStep } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { localPoint, makeGlow, useCanvasLoop } from '../c03/canvasLoop'
import { Dossier, Frame, type Fact } from './kit04'

/* ═══════════════════════════════════════════════════════════════
   Escena 3 · La obsesión de Tony Stark (Avengers: La era de Ultrón)
   0  El miedo de Tony tras Nueva York
   1  La inteligencia escondida en la gema del cetro
   2  Programa Ultrón: la red cubre el planeta (azul)
   3  "UNA ARMADURA ALREDEDOR DEL MUNDO."
   4  La red se vuelve roja e inestable: nace Ultrón
   Interacción: arrastrar sobre el globo lo hace girar; el control
   "Integración" alimenta la red con la inteligencia del cetro.
   ═══════════════════════════════════════════════════════════════ */

const FACTS: Fact[] = [
  { tag: 'Miedo', text: 'En Nueva York, Tony vio lo que esperaba al otro lado del portal. Desde entonces teme la próxima invasión.' },
  { tag: 'El cetro', text: 'Con Bruce Banner estudia la inteligencia oculta en la gema del cetro de Loki (Capítulo 03).' },
  { tag: 'Ultrón', text: 'Quieren usarla para un programa de defensa global: Ultrón.' },
  { tag: 'El sueño', text: 'Robots capaces de proteger el planeta sin que nadie tenga que arriesgar la vida.' },
  { tag: 'El error', text: 'La intención era proteger a la humanidad. El resultado fue completamente diferente.', highlight: true },
]

export const TONY_STEPS = FACTS.length

const RED = { primary: '#7A0E0E', secondary: '#160303', accent: '#FF8A7A', glow: '#FF2A2A', base: '#080202' }

interface Node3 {
  x: number
  y: number
  z: number
}

function buildGlobe() {
  const n = prefersReducedMotion() ? 90 : 150
  const pts: Node3[] = []
  const golden = Math.PI * (3 - Math.sqrt(5))
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2
    const r = Math.sqrt(1 - y * y)
    const t = golden * i
    pts.push({ x: Math.cos(t) * r, y, z: Math.sin(t) * r })
  }
  const links: [number, number, number][] = []
  for (let i = 0; i < n; i++)
    for (let j = i + 1; j < n; j++) {
      const d = Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y, pts[i].z - pts[j].z)
      if (d < 0.32) links.push([i, j, Math.random()])
    }
  return { pts, links, blue: makeGlow('90,170,255', 64, 1), red: makeGlow('255,50,40', 64, 1), eye: makeGlow('255,30,20', 256, 1) }
}

function GlobeNet({ ctrlRef }: { ctrlRef: RefObject<{ grow: number; red: number; integ: number }> }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const dataRef = useRef<ReturnType<typeof buildGlobe> | null>(null)
  const spin = useRef({ a: 0, v: 0.25, drag: false, lastX: 0, pulses: [] as { l: number; t: number }[] })

  const down = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    spin.current.drag = true
    spin.current.lastX = localPoint(e.currentTarget, e).x
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  const move = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    const s = spin.current
    if (!s.drag) return
    const x = localPoint(e.currentTarget, e).x
    s.v = (x - s.lastX) * 0.6
    s.a += (x - s.lastX) * 0.01
    s.lastX = x
  }
  const up = () => {
    spin.current.drag = false
  }

  useCanvasLoop(canvas, (ctx, w, h, dt, time) => {
    const d = (dataRef.current ??= buildGlobe())
    const c = ctrlRef.current
    const s = spin.current
    if (!s.drag) {
      s.v += (0.25 - s.v) * 0.02
      s.a += s.v * dt
    }
    ctx.clearRect(0, 0, w, h)
    const cx = w / 2
    const cy = h * 0.47
    const R = Math.min(w, h) * 0.34
    const red = c.red
    const unstable = Math.max(red, c.integ > 0.9 ? (c.integ - 0.9) * 4 : 0)
    const cos = Math.cos(s.a)
    const sin = Math.sin(s.a)
    const tilt = 0.35

    // Planeta
    const g = ctx.createRadialGradient(cx - R * 0.3, cy - R * 0.3, R * 0.1, cx, cy, R * 0.95)
    g.addColorStop(0, red > 0.5 ? '#2a0a0a' : '#12304f')
    g.addColorStop(1, '#03060c')
    ctx.fillStyle = g
    ctx.beginPath()
    ctx.arc(cx, cy, R * 0.92, 0, Math.PI * 2)
    ctx.fill()

    const proj = d.pts.map((p, i) => {
      const x = p.x * cos - p.z * sin
      let z = p.x * sin + p.z * cos
      const y = p.y * Math.cos(tilt) - z * Math.sin(tilt)
      z = p.y * Math.sin(tilt) + z * Math.cos(tilt)
      const jit = unstable > 0 ? Math.sin(time * 23 + i) * 4 * unstable : 0
      return { x: cx + x * R + jit, y: cy + y * R + jit * 0.5, z, on: i / d.pts.length < c.grow }
    })

    ctx.globalCompositeOperation = 'lighter'
    const col = (a: number) => (red > 0.5 ? `rgba(255,60,50,${a})` : `rgba(110,180,255,${a})`)
    ctx.lineWidth = 1
    for (const [i, j, r] of d.links) {
      const a = proj[i]
      const b = proj[j]
      if (!a.on || !b.on) continue
      if (unstable > 0 && Math.sin(time * 9 + r * 40) > 1 - unstable * 0.9) continue
      const front = (a.z + b.z) / 2
      ctx.strokeStyle = col(front > 0 ? 0.5 : 0.12)
      ctx.beginPath()
      ctx.moveTo(a.x, a.y)
      ctx.lineTo(b.x, b.y)
      ctx.stroke()
    }
    // Pulsos
    if (Math.random() < dt * (4 + c.integ * 10) && d.links.length) s.pulses.push({ l: Math.floor(Math.random() * d.links.length), t: 0 })
    s.pulses = s.pulses.filter((p) => (p.t += dt * 1.8) < 1)
    for (const p of s.pulses) {
      const [i, j] = d.links[p.l]
      const a = proj[i]
      const b = proj[j]
      if (!a.on || !b.on) continue
      const x = a.x + (b.x - a.x) * p.t
      const y = a.y + (b.y - a.y) * p.t
      ctx.drawImage(red > 0.5 ? d.red : d.blue, x - 6, y - 6, 12, 12)
    }
    for (const p of proj) {
      if (!p.on) continue
      const sz = p.z > 0 ? 7 : 4
      ctx.globalAlpha = p.z > 0 ? 0.95 : 0.35
      ctx.drawImage(red > 0.5 ? d.red : d.blue, p.x - sz, p.y - sz, sz * 2, sz * 2)
    }
    ctx.globalAlpha = 1

    // El ojo de Ultrón
    if (red > 0) {
      const es = R * 0.55 * red * (1 + Math.sin(time * 6) * 0.06)
      ctx.globalAlpha = red
      ctx.drawImage(d.eye, cx - es, cy - es, es * 2, es * 2)
      ctx.globalCompositeOperation = 'source-over'
      ctx.fillStyle = `rgba(10,0,0,${0.8 * red})`
      ctx.beginPath()
      ctx.ellipse(cx, cy, es * 0.42, es * 0.14, 0, 0, Math.PI * 2)
      ctx.fill()
      ctx.globalCompositeOperation = 'lighter'
      ctx.fillStyle = `rgba(255,90,60,${red})`
      ctx.beginPath()
      ctx.ellipse(cx, cy, es * 0.3, es * 0.06, 0, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.globalAlpha = 1
    ctx.globalCompositeOperation = 'source-over'
  })

  return <canvas ref={canvas} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} className="absolute inset-0 h-full w-full cursor-grab touch-none active:cursor-grabbing" />
}

export function TonyObsession({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const prevRef = usePrevStep()
  const ctrl = useRef({ grow: 0.15, red: 0, integ: 0.2 })
  const [integ, setInteg] = useState(20)

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const reduced = prefersReducedMotion()
      const from = prevRef.current
      prevRef.current = step
      const reached = (n: number) => from < n && step >= n
      const tl = gsap.timeline({ defaults: { ease: EASE.cine } })
      if (reached(1)) tl.to(ctrl.current, { grow: 0.4, duration: 1.6, ease: 'power2.out' })
      if (reached(2)) tl.to(ctrl.current, { grow: 1, duration: reduced ? 0.5 : 2.6, ease: 'power2.inOut' }).add(() => audio.sfx('boot'), 0)
      if (reached(3)) {
        tl.set(q('.js-motto'), { autoAlpha: 1 })
          .fromTo(q('.js-motto .js-word'), { yPercent: 110 }, { yPercent: 0, duration: 1, stagger: reduced ? 0 : 0.09 })
          .add(() => audio.sfx('reveal'), 0)
      }
      if (reached(4)) {
        tl.to(q('.js-motto'), { autoAlpha: 0, duration: 0.6 })
          .add(() => {
            audio.sfx('alarm')
            setAtmosphere({ palette: RED, energy: 0.6 })
            gsap.delayedCall(1.5, () => setAtmosphere({ energy: 0.15 }))
          }, '<')
          .to(ctrl.current, { red: 1, duration: reduced ? 0.4 : 1.8, ease: 'power3.in' }, '<')
          .add(() => audio.sfx('impact'))
          .fromTo(q('.js-ultron'), { autoAlpha: 0, scale: 1.3 }, { autoAlpha: 1, scale: 1, duration: 0.6 })
      }
      if (from < 0 && step > 0) tl.progress(1)
    },
    { scope: root, dependencies: [step] },
  )

  const red = step >= 4
  const color = red ? '#FF2A2A' : '#4FA8FF'

  return (
    <div ref={root} className="h-full w-full">
      <Dossier color={color} kicker="Avengers: La era de Ultrón · 2015" title="La obsesión de Tony Stark" facts={FACTS} step={step} firstAt={0}>
        <div data-at="0" data-fx="blur" className="reveal-block h-full w-full">
          <Frame color={color} title={red ? 'Ultrón · sistema fuera de control' : 'Programa Ultrón · defensa global'} hint="Arrastra para girar">
            <GlobeNet ctrlRef={ctrl} />
            <p className="js-motto invisible pointer-events-none absolute inset-x-0 top-[6cqh] text-center font-display text-[2.6cqw] uppercase leading-none text-white" style={{ textShadow: `0 0 1.6cqw ${color}` }}>
              <Split text="Una armadura alrededor del mundo." />
            </p>
            <p className="js-ultron invisible pointer-events-none absolute inset-x-0 top-[6cqh] text-center font-display text-[2.6cqw] uppercase leading-none text-[#FF3A2A]" style={{ textShadow: '2px 0 #00e0ff88, -2px 0 #ff205088' }}>
              Ultrón · en línea
            </p>
            <label className="absolute inset-x-[1.4cqw] bottom-[1.6cqh] flex items-center gap-[1cqw]">
              <span className="font-hud text-[0.75cqw] font-bold uppercase tracking-[0.3em] text-white/55">Integración del cetro</span>
              <input
                type="range"
                min={0}
                max={100}
                value={integ}
                onChange={(e) => {
                  const v = Number(e.target.value)
                  setInteg(v)
                  ctrl.current.integ = v / 100
                  if (step < 2) ctrl.current.grow = Math.max(ctrl.current.grow, v / 100)
                }}
                onPointerUp={(e) => e.currentTarget.blur()}
                className="h-[2.4cqh] flex-1 cursor-pointer"
                style={{ accentColor: color }}
                aria-label="Integración del cetro"
              />
              <span className="w-[4cqw] text-right font-display text-[1.4cqw]" style={{ color: integ > 90 && !red ? '#FF7A5C' : color }}>
                {integ}%
              </span>
            </label>
          </Frame>
        </div>
      </Dossier>
    </div>
  )
}
