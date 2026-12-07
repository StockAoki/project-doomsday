import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { useMemo, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react'
import { EASE } from '../../../animations/presets'
import { audio } from '../../../engine/audio'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { deferAtmosphere, usePrevStep } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { localPoint, makeGlow, useCanvasLoop } from './canvasLoop'
import { GemIcon } from './GemIcon'
import { GEM_BY_ID } from './gemData'
import { SimFrame, StoneFile, type Fact } from './StoneFile'

/* ═══════════════════════════════════════════════════════════════
   Escena 3 · Gema del Espacio (Teseracto)
   0  Cabecera del expediente
   1–4  Historia del Teseracto
   5  Revelación: el cubo de los capítulos 01 y 02 era el recipiente
   Interacción: clic en dos puntos del simulador → portal de entrada y
   de salida. Los viajeros que entran por uno salen por el otro.
   ═══════════════════════════════════════════════════════════════ */

const GEM = GEM_BY_ID.espacio

const FACTS: Fact[] = [
  { tag: '1942', text: 'Aparece en plena Segunda Guerra Mundial: Red Skull lo usa para armar a HYDRA.' },
  { tag: '1945', text: 'Howard Stark lo rescata del océano mientras busca al Capitán América.' },
  { tag: '2012', text: 'Loki lo roba y abre el portal de la invasión de Nueva York.' },
  { tag: '2012', text: 'Thor se lo lleva a Asgard, junto a su hermano prisionero.' },
]

export const SPACE_STEPS = FACTS.length + 2

interface Portal {
  x: number
  y: number
  open: number
  born: number
}
interface Traveler {
  x: number
  y: number
  vx: number
  vy: number
  jumped: boolean
  trail: { x: number; y: number }[]
  size: number
  cube: boolean
}

const makeStars = () => Array.from({ length: prefersReducedMotion() ? 80 : 180 }, () => ({ x: Math.random(), y: Math.random(), z: 0.2 + Math.random() * 0.8 }))

function PortalSim({ onJump, onPortal }: { onJump: () => void; onPortal: (n: number) => void }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const state = useRef({ portals: [] as Portal[], travelers: [] as Traveler[], spawn: 0, time: 0, link: 0 })
  const glow = useMemo(() => ({ blue: makeGlow('90,170,255', 128, 1), white: makeGlow('220,240,255', 64, 1) }), [])
  const stars = useMemo(() => makeStars(), [])

  const place = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    const p = localPoint(e.currentTarget, e)
    const s = state.current
    if (s.portals.length >= 2) s.portals = []
    s.portals.push({ x: p.x / p.w, y: p.y / p.h, open: 0, born: s.time })
    onPortal(s.portals.length)
    audio.sfx(s.portals.length === 2 ? 'thunder' : 'scan')
    if (s.portals.length === 2) s.link = 1
  }

  useCanvasLoop(canvas, (ctx, w, h, dt, time) => {
    const s = state.current
    s.time = time
    ctx.clearRect(0, 0, w, h)
    const R = Math.min(w, h) * 0.09
    const P = s.portals.map((p) => {
      p.open = Math.min(1, p.open + dt * 1.8)
      const e = 1 - Math.pow(1 - p.open, 3)
      return { x: p.x * w, y: p.y * h, r: R * e }
    })

    // Estrellas con parallax
    ctx.fillStyle = '#cfe4ff'
    for (const st of stars) {
      const x = ((st.x - time * 0.01 * st.z) % 1 + 1) % 1
      ctx.globalAlpha = 0.25 + st.z * 0.5
      ctx.fillRect(x * w, st.y * h, st.z * 1.6, st.z * 1.6)
    }

    // Tejido del espacio: rejilla que se curva hacia los portales
    ctx.globalAlpha = 0.22
    ctx.strokeStyle = '#4f8fff'
    ctx.lineWidth = 1
    const warp = (x: number, y: number) => {
      let dx = 0
      let dy = 0
      for (const p of P) {
        const vx = p.x - x
        const vy = p.y - y
        const d2 = vx * vx + vy * vy
        const f = (p.r * p.r * 2.2) / (d2 + p.r * p.r * 1.2)
        dx += vx * f * 0.55
        dy += vy * f * 0.55
      }
      return [x + dx, y + dy]
    }
    const cols = 18
    const rows = 11
    for (let i = 0; i <= cols; i++) {
      ctx.beginPath()
      for (let k = 0; k <= 24; k++) {
        const [x, y] = warp((i / cols) * w, (k / 24) * h)
        if (k === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      }
      ctx.stroke()
    }
    for (let j = 0; j <= rows; j++) {
      ctx.beginPath()
      for (let k = 0; k <= 30; k++) {
        const [x, y] = warp((k / 30) * w, (j / rows) * h)
        if (k === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      }
      ctx.stroke()
    }

    // Pliegue entre los dos portales (al abrirse)
    if (P.length === 2) {
      s.link = Math.max(0, s.link - dt * 0.6)
      const [a, b] = P
      ctx.globalCompositeOperation = 'lighter'
      ctx.globalAlpha = 0.15 + s.link * 0.6
      ctx.strokeStyle = '#8fc6ff'
      ctx.setLineDash([6, 10])
      ctx.lineDashOffset = -time * 40
      ctx.lineWidth = 1.5
      ctx.beginPath()
      ctx.moveTo(a.x, a.y)
      ctx.quadraticCurveTo((a.x + b.x) / 2, Math.min(a.y, b.y) - h * 0.22, b.x, b.y)
      ctx.stroke()
      ctx.setLineDash([])
      ctx.globalCompositeOperation = 'source-over'
    }

    // Viajeros: cruzan el espacio; si hay dos portales, entran por A y salen por B
    s.spawn -= dt
    if (s.spawn <= 0) {
      s.spawn = 0.45 + Math.random() * 0.35
      const cube = Math.random() < 0.18
      s.travelers.push({ x: -10, y: h * (0.15 + Math.random() * 0.7), vx: w * (0.16 + Math.random() * 0.08), vy: 0, jumped: false, trail: [], size: cube ? 5 : 2 + Math.random() * 1.5, cube })
    }
    ctx.globalCompositeOperation = 'lighter'
    for (const t of s.travelers) {
      if (P.length === 2 && !t.jumped) {
        const a = P[0]
        const dx = a.x - t.x
        const dy = a.y - t.y
        const d = Math.hypot(dx, dy)
        // Atracción suave hacia el portal de entrada
        const speed = Math.hypot(t.vx, t.vy)
        const k = Math.min(1, (R * 6) / (d + 1)) * 2.4 * dt
        t.vx += (dx / d) * speed * k
        t.vy += (dy / d) * speed * k
        const n = Math.hypot(t.vx, t.vy)
        t.vx = (t.vx / n) * speed
        t.vy = (t.vy / n) * speed
        if (d < a.r * 0.45) {
          const b = P[1]
          t.x = b.x
          t.y = b.y
          t.jumped = true
          t.trail = []
          onJump()
        }
      }
      t.x += t.vx * dt
      t.y += t.vy * dt
      t.trail.push({ x: t.x, y: t.y })
      if (t.trail.length > 14) t.trail.shift()
      ctx.strokeStyle = t.jumped ? '#bfe6ff' : '#5fa8ff'
      ctx.lineWidth = t.size * 0.7
      ctx.globalAlpha = 0.5
      ctx.beginPath()
      t.trail.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)))
      ctx.stroke()
      ctx.globalAlpha = 1
      if (t.cube) {
        ctx.save()
        ctx.translate(t.x, t.y)
        ctx.rotate(time * 2)
        ctx.strokeStyle = '#dff1ff'
        ctx.lineWidth = 1.2
        ctx.strokeRect(-t.size, -t.size, t.size * 2, t.size * 2)
        ctx.restore()
      }
      ctx.drawImage(glow.white, t.x - t.size * 3, t.y - t.size * 3, t.size * 6, t.size * 6)
    }
    s.travelers = s.travelers.filter((t) => t.x > -40 && t.x < w + 40 && t.y > -40 && t.y < h + 40)

    // Portales
    P.forEach((p, i) => {
      if (p.r <= 0.5) return
      ctx.globalAlpha = 0.9
      ctx.drawImage(glow.blue, p.x - p.r * 2.4, p.y - p.r * 2.4, p.r * 4.8, p.r * 4.8)
      ctx.globalCompositeOperation = 'source-over'
      ctx.globalAlpha = 0.85
      ctx.fillStyle = '#020611'
      ctx.beginPath()
      ctx.ellipse(p.x, p.y, p.r * 0.62, p.r * 0.62, 0, 0, Math.PI * 2)
      ctx.fill()
      ctx.globalCompositeOperation = 'lighter'
      for (let k = 0; k < 4; k++) {
        ctx.globalAlpha = 0.65 - k * 0.12
        ctx.strokeStyle = k % 2 ? '#bfe2ff' : '#3d8bff'
        ctx.lineWidth = 2.2 - k * 0.35
        ctx.setLineDash([p.r * (0.3 + k * 0.1), p.r * 0.18])
        ctx.lineDashOffset = (i ? -1 : 1) * time * (60 + k * 25)
        ctx.beginPath()
        ctx.ellipse(p.x, p.y, p.r * (0.66 + k * 0.1), p.r * (0.66 + k * 0.1), time * 0.4 * (k % 2 ? 1 : -1), 0, Math.PI * 2)
        ctx.stroke()
      }
      ctx.setLineDash([])
      ctx.globalAlpha = 0.9
      ctx.fillStyle = '#ffffff'
      ctx.font = `700 ${Math.max(10, w * 0.012)}px Rajdhani, sans-serif`
      ctx.textAlign = 'center'
      ctx.fillText(i === 0 ? 'ENTRADA' : 'SALIDA', p.x, p.y + p.r * 1.25)
    })
    ctx.globalAlpha = 1
    ctx.globalCompositeOperation = 'source-over'
  })

  return <canvas ref={canvas} onPointerDown={place} className="absolute inset-0 h-full w-full cursor-crosshair touch-none" />
}

export function SpaceStone({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const prevRef = usePrevStep()
  const [jumps, setJumps] = useState(0)
  const [portals, setPortals] = useState(0)

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const from = prevRef.current
      prevRef.current = step
      const reduced = prefersReducedMotion()
      if (from < 0 && step >= 0) deferAtmosphere({ intensity: 0.45, fog: 0.5 })
      if (from < 5 && step >= 5) {
        const tl = gsap.timeline({ delay: from < 0 ? 0.6 : 0.2, defaults: { ease: EASE.cine } })
        tl.fromTo(q('.js-cube'), { scale: 0.6, rotation: -20, autoAlpha: 0 }, { scale: 1, rotation: 0, autoAlpha: 1, duration: 0.9 })
          .to(q('.js-cube-face'), { scale: reduced ? 1 : 1.6, svgOrigin: '30 30', autoAlpha: 0, duration: 1.1, stagger: 0.05, ease: 'power3.inOut' }, '+=0.3')
          .fromTo(q('.js-cube-gem'), { scale: 0.2, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 1, ease: 'back.out(1.8)' }, '<0.3')
          .add(() => audio.sfx('impact'), '<')
          .fromTo(q('.js-reveal-chip'), { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.12 }, '-=0.4')
        if (from < 0) tl.progress(1)
      }
    },
    { scope: root, dependencies: [step] },
  )

  return (
    <div ref={root} className="h-full w-full">
      <StoneFile
        gem={GEM}
        number={1}
        facts={FACTS}
        step={step}
        footer={
          <div data-at="5" data-fx="fade" className="reveal-block mt-[3cqh] flex items-center gap-[1.6cqw] border-t border-white/10 pt-[2cqh]">
            <div className="relative size-[6cqw] shrink-0">
              <svg viewBox="0 0 60 60" className="js-cube absolute inset-0 size-full overflow-visible" aria-hidden>
                {['M10 18 L30 8 L50 18 L30 28 Z', 'M10 18 L30 28 L30 52 L10 42 Z', 'M50 18 L30 28 L30 52 L50 42 Z'].map((d) => (
                  <path key={d} d={d} className="js-cube-face" fill="rgb(61 139 255 / 0.18)" stroke="#BFE2FF" strokeWidth="1.2" />
                ))}
              </svg>
              <div className="js-cube-gem invisible absolute inset-[0.6cqw]">
                <GemIcon gem={GEM} className="size-full" />
              </div>
            </div>
            <div>
              <p className="font-body text-[1.2cqw] text-white">
                El cubo de los capítulos 01 y 02 <b className="font-semibold" style={{ color: GEM.color }}>era solo el recipiente.</b>
              </p>
              <div className="mt-[1cqh] flex flex-wrap gap-[0.6cqw]">
                {['Cap. 01 · El Teseracto', 'Cap. 02 · El portal de Nueva York'].map((t) => (
                  <span key={t} className="js-reveal-chip invisible border border-white/20 px-[0.7cqw] py-[0.4cqh] font-hud text-[0.72cqw] font-bold uppercase tracking-[0.2em] text-white/70">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        }
      >
        <div data-at="0" data-fx="blur" className="reveal-block h-full w-full">
          <SimFrame gem={GEM} title="Simulador de portales" hint={portals === 0 ? 'Clic: portal de entrada' : portals === 1 ? 'Clic: portal de salida' : 'Clic: nuevo portal'}>
            <PortalSim onJump={() => setJumps((j) => j + 1)} onPortal={setPortals} />
            <div className="pointer-events-none absolute bottom-[1.6cqh] left-[1.2cqw] right-[1.2cqw] flex items-end justify-between">
              <p className="max-w-[26cqw] font-body text-[1cqw] font-light text-white/60">
                {portals < 2 ? 'Marca dos puntos del espacio y abre un atajo entre ellos.' : 'Todo lo que entra por un portal sale por el otro.'}
              </p>
              <p className="font-hud text-[0.85cqw] font-bold uppercase tracking-[0.3em] text-white/55">
                Saltos <span className="font-display text-[1.6cqw] tracking-normal" style={{ color: GEM.light }}>{jumps}</span>
              </p>
            </div>
          </SimFrame>
        </div>
      </StoneFile>
    </div>
  )
}
