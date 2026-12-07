import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { useMemo, useRef, type RefObject } from 'react'
import { EASE } from '../../../animations/presets'
import { audio } from '../../../engine/audio'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { Split } from '../../../scenes/kit/Kit'
import { deferAtmosphere, usePrevStep } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { makeGlow, useCanvasLoop } from './canvasLoop'
import { GemIcon } from './GemIcon'
import { GEMS } from './gemData'

/* ═══════════════════════════════════════════════════════════════
   Escena 1 · El origen de las gemas (Canvas 2D con profundidad)
   0  Un punto de luz en la oscuridad: "Antes de la creación…"
   1  Seis chispas orbitan el punto: "…existían seis singularidades."
   2  Big Bang: destello, ondas expansivas, partículas y nebulosas
   3  Las chispas se asientan y se revelan las seis gemas, una a una
   4  Título del capítulo + "seis aspectos de la existencia"
   ═══════════════════════════════════════════════════════════════ */

export const GENESIS_STEPS = 5

/** Posición final de cada gema (fracción del escenario). */
const SLOT = GEMS.map((_, i) => ({ x: 0.2 + i * 0.12, y: 0.5 + Math.abs(i - 2.5) * 0.025 }))

interface Ctrl {
  seed: number
  sparks: number
  expand: number
  nebula: number
  settle: number
  flash: number
  dim: number
  gem: number[]
}

interface Particle {
  x: number
  y: number
  z: number
  r: number
  size: number
  hue: number
}

const NEBULA = ['120,70,255', '40,120,255', '255,60,140', '255,140,60', '40,200,190', '170,60,255', '255,90,60']

function buildAssets() {
  const reduced = prefersReducedMotion()
  const count = reduced ? 500 : 1300
  const particles: Particle[] = Array.from({ length: count }, () => {
    // Dirección uniforme en la esfera, radio con más densidad al centro
    const u = Math.random() * 2 - 1
    const t = Math.random() * Math.PI * 2
    const s = Math.sqrt(1 - u * u)
    return { x: s * Math.cos(t), y: u * 0.7, z: s * Math.sin(t), r: 0.15 + Math.pow(Math.random(), 0.55) * 1, size: 0.6 + Math.random() * 1.6, hue: Math.random() }
  })
  const stars = Array.from({ length: reduced ? 120 : 260 }, () => ({ x: Math.random(), y: Math.random(), a: 0.2 + Math.random() * 0.6, p: Math.random() * 6 }))
  const nebula = NEBULA.map((rgb, i) => ({ img: makeGlow(rgb, 256, 0.55), a: (i / NEBULA.length) * Math.PI * 2, d: 0.12 + Math.random() * 0.2, s: 0.45 + Math.random() * 0.35 }))
  const gemGlow = GEMS.map((g) => makeGlow(g.rgb, 128, 1))
  const white = makeGlow('255,255,255', 128, 1)
  return { particles, stars, nebula, gemGlow, white }
}

function GenesisCanvas({ ctrl, bangRef }: { ctrl: RefObject<Ctrl>; bangRef: RefObject<number> }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const assets = useMemo(() => buildAssets(), [])

  useCanvasLoop(canvas, (ctx, w, h, _dt, time) => {
    const c = ctrl.current
    const cx = w / 2
    const cy = h * 0.5
    ctx.clearRect(0, 0, w, h)
    ctx.globalCompositeOperation = 'lighter'
    const since = bangRef.current > 0 ? time - bangRef.current : -1
    if (bangRef.current < 0) bangRef.current = time // marca el momento del Big Bang en el reloj del lienzo

    // Estrellas lejanas
    if (c.expand > 0) {
      ctx.fillStyle = '#dfe6ff'
      for (const s of assets.stars) {
        ctx.globalAlpha = c.expand * s.a * (0.6 + 0.4 * Math.sin(time * 1.3 + s.p)) * (1 - c.dim * 0.5)
        ctx.fillRect(s.x * w, s.y * h, 1.2, 1.2)
      }
    }

    // Nebulosas
    if (c.nebula > 0) {
      for (const n of assets.nebula) {
        const a = n.a + time * 0.03
        const size = w * n.s * (0.6 + 0.4 * c.expand)
        ctx.globalAlpha = c.nebula * 0.32 * (1 - c.dim * 0.55)
        ctx.drawImage(n.img, cx + Math.cos(a) * w * n.d - size / 2, cy + Math.sin(a) * h * n.d * 0.8 - size / 2, size, size)
      }
    }

    // Partículas en 3D (rotación lenta sobre Y + cámara que avanza)
    if (c.expand > 0) {
      const rot = time * 0.06
      const cos = Math.cos(rot)
      const sin = Math.sin(rot)
      const R = Math.max(w, h) * 0.55
      const cam = 2.4 - c.expand * 0.6
      for (const p of assets.particles) {
        const rr = p.r * c.expand
        const x = (p.x * cos - p.z * sin) * rr
        const z = (p.x * sin + p.z * cos) * rr
        const y = p.y * rr
        const depth = cam + z
        if (depth < 0.2) continue
        const k = 1 / depth
        const sx = cx + x * R * k
        const sy = cy + y * R * k
        if (sx < -4 || sx > w + 4 || sy < -4 || sy > h + 4) continue
        const sz = p.size * k * 1.4
        ctx.globalAlpha = Math.min(1, 0.25 + k * 0.5) * (1 - c.dim * 0.6)
        ctx.fillStyle = p.hue < 0.55 ? '#cfd8ff' : p.hue < 0.75 ? '#b99bff' : p.hue < 0.9 ? '#ffb87a' : '#8fd4ff'
        ctx.fillRect(sx, sy, sz, sz)
      }
    }

    // Ondas expansivas del Big Bang + ondas de energía periódicas
    if (since >= 0) {
      ctx.lineWidth = 2
      for (let i = 0; i < 3; i++) {
        const t = since - i * 0.25
        if (t < 0 || t > 3) continue
        ctx.globalAlpha = (1 - t / 3) * 0.8
        ctx.strokeStyle = i === 0 ? '#ffffff' : i === 1 ? '#bda4ff' : '#7fc4ff'
        ctx.beginPath()
        ctx.ellipse(cx, cy, t * w * 0.42, t * w * 0.42 * 0.62, 0, 0, Math.PI * 2)
        ctx.stroke()
      }
      const period = 3.2
      const wt = (since % period) / period
      if (since > 3) {
        ctx.globalAlpha = (1 - wt) * 0.18 * (1 - c.dim)
        ctx.strokeStyle = '#c9b6ff'
        ctx.lineWidth = 1
        ctx.beginPath()
        ctx.ellipse(cx, cy, wt * w * 0.5, wt * w * 0.5 * 0.62, 0, 0, Math.PI * 2)
        ctx.stroke()
      }
    }

    // Núcleo (antes del Big Bang)
    if (c.seed > 0) {
      const pulse = 1 + Math.sin(time * 3) * 0.12
      const s = w * 0.05 * c.seed * pulse * (1 - c.expand)
      ctx.globalAlpha = c.seed * (1 - c.expand)
      ctx.drawImage(assets.white, cx - s, cy - s, s * 2, s * 2)
    }

    // Seis singularidades: orbitan el núcleo y después se asientan
    GEMS.forEach((_, i) => {
      if (c.sparks <= 0) return
      const a = (i / 6) * Math.PI * 2 + time * (1.4 - c.settle * 1.4)
      const orbit = w * (0.02 + c.expand * 0.2)
      const ox = cx + Math.cos(a) * orbit
      const oy = cy + Math.sin(a) * orbit * 0.5
      const slot = SLOT[i]
      const e = c.settle * c.settle * (3 - 2 * c.settle)
      const x = ox + (slot.x * w - ox) * e
      const y = oy + (slot.y * h - oy) * e
      const s = w * (0.012 + c.gem[i] * 0.045) * (1 + Math.sin(time * 2 + i) * 0.08)
      ctx.globalAlpha = c.sparks
      ctx.drawImage(assets.gemGlow[i], x - s, y - s, s * 2, s * 2)
    })

    // Destello
    if (c.flash > 0) {
      ctx.globalCompositeOperation = 'source-over'
      ctx.globalAlpha = c.flash
      ctx.fillStyle = '#ffffff'
      ctx.fillRect(0, 0, w, h)
    }
    ctx.globalAlpha = 1
    ctx.globalCompositeOperation = 'source-over'
  })

  return <canvas ref={canvas} className="absolute inset-0 h-full w-full" />
}

const LINES = ['Antes de la creación…', '…existían seis singularidades.', 'Entonces, el universo nació.', 'Sus restos se forjaron en seis gemas.']

export function Genesis({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const prevRef = usePrevStep()
  const ctrl = useRef<Ctrl>({ seed: 0, sparks: 0, expand: 0, nebula: 0, settle: 0, flash: 0, dim: 0, gem: GEMS.map(() => 0) })
  // 0 = sin Big Bang; -1 = pedir marca de tiempo al lienzo; >0 = instante del Big Bang
  const bangRef = useRef(0)

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const reduced = prefersReducedMotion()
      const from = prevRef.current
      prevRef.current = step
      const reached = (n: number) => from < n && step >= n
      const c = ctrl.current
      const tl = gsap.timeline({ defaults: { ease: EASE.cine }, delay: from < 0 ? 0.4 : 0 })

      const showLine = (i: number) => {
        tl.to(q('.js-line'), { autoAlpha: 0, y: -12, duration: 0.5, ease: EASE.in })
          .set(q(`.js-line-${i}`), { autoAlpha: 1, y: 0 })
          .fromTo(q(`.js-line-${i} .js-word`), { yPercent: 110 }, { yPercent: 0, duration: 1.1, stagger: reduced ? 0 : 0.08 })
      }

      if (reached(0)) {
        deferAtmosphere({ intensity: 0.03, fog: 0.2, energy: 0 })
        showLine(0)
        tl.to(c, { seed: 1, duration: reduced ? 0.6 : 3, ease: 'power2.inOut' }, 0)
      }
      if (reached(1)) {
        showLine(1)
        tl.to(c, { sparks: 1, duration: 1.8, ease: 'power2.out' }, '<').add(() => audio.sfx('scan'), '<')
      }
      if (reached(2)) {
        tl.to(c, { seed: 1.6, duration: 0.9, ease: 'power3.in' })
          .add(() => {
            bangRef.current = -1
            audio.sfx('thunder')
            audio.sfx('impact')
            deferAtmosphere({ intensity: 0.35, energy: 0.9, fog: 0.5 })
            if (!reduced) gsap.fromTo(root.current, { x: -8 }, { x: 0, duration: 0.9, ease: 'elastic.out(1.2, 0.2)' })
          })
          .to(c, { flash: reduced ? 0.4 : 1, duration: 0.08, ease: 'none' })
          .to(c, { flash: 0, duration: 1.4, ease: 'power2.out' })
          .to(c, { expand: 1, duration: reduced ? 1 : 4.5, ease: 'expo.out' }, '<')
          .to(c, { nebula: 1, duration: 5, ease: 'power1.inOut' }, '<0.4')
          .add(() => deferAtmosphere({ energy: 0.15 }), '<2')
        showLine(2)
      }
      if (reached(3)) {
        showLine(3)
        tl.to(c, { settle: 1, duration: reduced ? 0.6 : 2.6, ease: 'power2.inOut' }, '<')
        GEMS.forEach((_, i) => {
          tl.to(c.gem, { [i]: 1, duration: 0.9, ease: 'power2.out' }, i === 0 ? '>-0.3' : '>-0.45')
            .fromTo(q(`.js-gem-${i}`), { autoAlpha: 0, scale: reduced ? 1 : 0.4, filter: reduced ? 'none' : 'blur(10px)' }, { autoAlpha: 1, scale: 1, filter: 'blur(0px)', duration: 0.9 }, '<')
            .fromTo(q(`.js-gem-${i} .js-name`), { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.7 }, '<0.25')
            .add(() => audio.sfx(i === 5 ? 'unlock' : 'reveal'), '<')
        })
      }
      if (reached(4)) {
        tl.to(q('.js-line'), { autoAlpha: 0, y: -12, duration: 0.6, ease: EASE.in })
          .to(c, { dim: 1, duration: 1.6, ease: 'power2.inOut' }, '<')
          .set(q('.js-title'), { autoAlpha: 1 })
          .fromTo(q('.js-title-kicker'), { autoAlpha: 0, letterSpacing: '1.2em' }, { autoAlpha: 1, letterSpacing: '0.55em', duration: 1.2 }, '<0.3')
          .fromTo(
            q('.js-title .js-char'),
            { autoAlpha: 0, scale: reduced ? 1 : 1.5, filter: reduced ? 'none' : 'blur(10px)' },
            { autoAlpha: 1, scale: 1, filter: 'blur(0px)', duration: 1, stagger: reduced ? 0 : 0.035 },
            '-=0.8',
          )
          .add(() => audio.sfx('impact'), '<0.3')
          .fromTo(q('.js-title .js-char'), { backgroundPosition: '100% 50%' }, { backgroundPosition: '0% 50%', duration: 1.6, stagger: 0.03, ease: 'power2.inOut' }, '-=0.3')
          .fromTo(q('.js-aspects'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 1 }, '-=1.2')
          .fromTo(q('.js-aspect'), { autoAlpha: 0, y: 6 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.12 }, '-=0.6')
      }
      if (from < 0 && step > 0) tl.progress(1)
    },
    { scope: root, dependencies: [step] },
  )

  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <GenesisCanvas ctrl={ctrl} bangRef={bangRef} />

      <div className="pointer-events-none absolute inset-x-0 top-[14cqh] h-[10cqh] text-center">
        {LINES.map((l, i) => (
          <p key={l} className={`js-line js-line-${i} invisible absolute inset-x-0 font-display text-[3.6cqw] uppercase leading-none text-white`} style={{ textShadow: '0 0 2cqw rgb(190 160 255 / 0.35)' }}>
            <Split text={l} />
          </p>
        ))}
      </div>

      <div className="js-title invisible pointer-events-none absolute inset-x-0 top-[11cqh] text-center">
        <p className="js-title-kicker font-hud text-[1cqw] font-bold uppercase tracking-[0.55em] text-[var(--act-accent)]">Acto I · Capítulo 03</p>
        <h2 className="mt-[1.6cqh] font-display text-[6.4cqw] uppercase leading-none">
          <Split text="Las Gemas del Infinito" by="char" itemClassName="text-act-metal" />
        </h2>
      </div>

      {GEMS.map((g, i) => (
        <div
          key={g.id}
          className={`js-gem-${i} invisible pointer-events-none absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center`}
          style={{ left: `${SLOT[i].x * 100}%`, top: `${SLOT[i].y * 100}%` }}
        >
          <GemIcon gem={g} className="size-[4.6cqw]" />
          <div className="js-name absolute top-[calc(100%+1.2cqh)] whitespace-nowrap text-center">
            <p className="font-display text-[1.6cqw] uppercase leading-none" style={{ color: g.color, textShadow: `0 0 1cqw ${g.color}88` }}>
              {g.name}
            </p>
            <p className="js-aspect invisible mx-auto mt-[1cqh] w-[10.4cqw] whitespace-normal font-hud text-[0.78cqw] font-semibold uppercase leading-tight tracking-[0.12em] text-white/70">{g.aspect}</p>
          </div>
        </div>
      ))}

      <div className="js-aspects invisible pointer-events-none absolute inset-x-0 top-[76cqh] text-center">
        <p className="font-body text-[1.6cqw] font-light text-white/85">Cada una controla un aspecto fundamental de la existencia.</p>
      </div>
    </div>
  )
}
