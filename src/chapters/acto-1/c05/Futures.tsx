import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { useRef, useState, type PointerEvent as ReactPointerEvent } from 'react'
import { EASE } from '../../../animations/presets'
import { setAtmosphere } from '../../../engine/atmosphere'
import { audio } from '../../../engine/audio'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { usePrevStep } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { MAX_DPR, useCanvasLoop } from '../c03/canvasLoop'
import { gemsUpTo } from './cast'
import { ThanosGauntlet } from './kit05'

/* ═══════════════════════════════════════════════════════════════
   Escena 11 · 14.000.605 futuros
   Árbol de ramificaciones (4.096 hojas, ~8.000 trazos) prerrenderizado
   en un lienzo fuera de pantalla: en cada fotograma solo se dibuja la
   imagen, la revelación y el camino resaltado (barato para laptops).
   0 Strange mira el futuro (contador acelerado)
   1 14.000.605 futuros: el puntero explora un camino cualquiera
   2 Todas se apagan menos una: 1 VICTORIA
   3 Strange entrega la Gema del Tiempo para salvar a Tony (5/6)
   ═══════════════════════════════════════════════════════════════ */

export const FUTURES_STEPS = 4

const L = 12
const LEAVES = 1 << L
const WIN = 2731
const TOTAL = 14000605

function hash(n: number) {
  const x = Math.sin(n * 127.1) * 43758.5453
  return x - Math.floor(x)
}

interface Tree {
  w: number
  h: number
  img: HTMLCanvasElement
  node: (l: number, k: number) => [number, number]
}

function buildTree(w: number, h: number): Tree {
  const x0 = w * 0.08
  const x1 = w * 0.94
  const top = h * 0.12
  const span = h * 0.76
  const node = (l: number, k: number): [number, number] => {
    const size = LEAVES >> l
    const mid = k * size + size / 2
    const x = x0 + Math.pow(l / L, 0.8) * (x1 - x0)
    const spread = Math.pow(l / L, 0.6)
    const y = h / 2 + ((top + (mid / LEAVES) * span) - h / 2) * spread + (hash(l * 9973 + k) - 0.5) * 14 * spread
    return [x, y]
  }
  const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR)
  const img = document.createElement('canvas')
  img.width = Math.round(w * dpr)
  img.height = Math.round(h * dpr)
  const g = img.getContext('2d')!
  g.scale(dpr, dpr)
  g.globalCompositeOperation = 'lighter'
  for (let l = 0; l < L; l++) {
    const count = 1 << l
    g.lineWidth = Math.max(0.4, 2.4 - l * 0.18)
    g.strokeStyle = `rgba(${l < 4 ? '160,255,200' : '47,224,122'},${Math.max(0.08, 0.6 - l * 0.045)})`
    g.beginPath()
    for (let k = 0; k < count; k++) {
      const [px, py] = node(l, k)
      for (const c of [2 * k, 2 * k + 1]) {
        const [cx, cy] = node(l + 1, c)
        g.moveTo(px, py)
        g.quadraticCurveTo((px + cx) / 2, py, cx, cy)
      }
    }
    g.stroke()
  }
  return { w, h, img, node }
}

export function Futures({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const prevRef = usePrevStep()
  const treeRef = useRef<Tree | null>(null)
  const ctrl = useRef({ reveal: 0, dim: 0, win: 0, hover: -1 })
  const counter = useRef<HTMLSpanElement>(null)
  const [hoverLabel, setHoverLabel] = useState<string | null>(null)

  const pathTo = (t: Tree, leaf: number) => Array.from({ length: L + 1 }, (_, l) => t.node(l, leaf >> (L - l)))

  useCanvasLoop(canvas, (ctx, w, h, _dt, time) => {
    if (!treeRef.current || Math.abs(treeRef.current.w - w) > 2 || Math.abs(treeRef.current.h - h) > 2) treeRef.current = buildTree(w, h)
    const t = treeRef.current
    const c = ctrl.current
    ctx.clearRect(0, 0, w, h)
    // Árbol (revelado de izquierda a derecha)
    const rw = w * c.reveal
    if (rw > 1) {
      ctx.globalAlpha = 1 - c.dim * 0.94
      ctx.drawImage(t.img, 0, 0, (t.img.width * rw) / w, t.img.height, 0, 0, rw, h)
      ctx.globalAlpha = 1
    }
    ctx.globalCompositeOperation = 'lighter'
    // Camino explorado
    if (c.hover >= 0 && c.dim < 0.5) {
      const p = pathTo(t, c.hover)
      ctx.strokeStyle = c.hover === WIN ? '#ffe07a' : '#ffffff'
      ctx.lineWidth = 2
      ctx.globalAlpha = 0.9
      ctx.beginPath()
      p.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)))
      ctx.stroke()
    }
    // La única victoria
    if (c.win > 0) {
      const p = pathTo(t, WIN)
      const n = Math.ceil(c.win * L)
      ctx.strokeStyle = '#ffe07a'
      ctx.lineWidth = 3.5
      ctx.shadowColor = '#ffe07a'
      ctx.shadowBlur = 18
      ctx.globalAlpha = 1
      ctx.beginPath()
      p.slice(0, n + 1).forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)))
      ctx.stroke()
      ctx.shadowBlur = 0
      const [ex, ey] = p[Math.min(n, L)]
      ctx.fillStyle = '#fff6c8'
      ctx.beginPath()
      ctx.arc(ex, ey, 6 + Math.sin(time * 4) * 2, 0, Math.PI * 2)
      ctx.fill()
    }
    // Origen: Strange
    const [ox, oy] = t.node(0, 0)
    ctx.fillStyle = '#2FE07A'
    ctx.globalAlpha = 0.9
    ctx.beginPath()
    ctx.arc(ox, oy, 10 + Math.sin(time * 3) * 2, 0, Math.PI * 2)
    ctx.fill()
    ctx.globalAlpha = 1
    ctx.globalCompositeOperation = 'source-over'
  })

  const explore = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    const t = treeRef.current
    if (!t || step < 1 || step >= 2) return
    const b = e.currentTarget.getBoundingClientRect()
    const y = (e.clientY - b.top) / b.height
    const leaf = Math.min(LEAVES - 1, Math.max(0, Math.floor(((y - 0.12) / 0.76) * LEAVES)))
    ctrl.current.hover = leaf
    const n = Math.floor(hash(leaf + 1) * (TOTAL - 1)) + 1
    setHoverLabel(`Futuro nº ${n.toLocaleString('es-ES')} · ${leaf === WIN ? 'Victoria' : 'Derrota'}`)
  }

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const reduced = prefersReducedMotion()
      const from = prevRef.current
      prevRef.current = step
      const reached = (n: number) => from < n && step >= n
      const c = ctrl.current
      const tl = gsap.timeline({ defaults: { ease: EASE.cine }, delay: from < 0 ? 0.6 : 0 })
      if (reached(0)) {
        const num = { v: 0 }
        tl.fromTo(q('.js-head > *'), { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.15 })
          .to(c, { reveal: 1, duration: reduced ? 0.6 : 5, ease: 'power2.inOut' }, 0.4)
          .to(num, { v: TOTAL, duration: reduced ? 0.6 : 5.5, ease: 'expo.in', onUpdate: () => counter.current && (counter.current.textContent = Math.round(num.v).toLocaleString('es-ES')) }, 0.4)
          .add(() => {
            audio.sfx('scan')
            setAtmosphere({ energy: 0.5 })
          }, 0.4)
          .add(() => audio.sfx('impact'))
      }
      if (reached(1)) {
        tl.fromTo(q('.js-big'), { autoAlpha: 0, scale: 1.3 }, { autoAlpha: 1, scale: 1, duration: 0.9 }).fromTo(q('.js-explore'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8 })
      }
      if (reached(2)) {
        c.hover = -1
        setHoverLabel(null)
        tl.to(q('.js-big, .js-explore'), { autoAlpha: 0, duration: 0.6 })
          .add(() => setAtmosphere({ energy: 0 }))
          .to(c, { dim: 1, duration: reduced ? 0.5 : 3, ease: 'power2.inOut' })
          .to(c, { win: 1, duration: reduced ? 0.5 : 2.4, ease: 'power1.inOut' }, '-=0.6')
          .fromTo(q('.js-one'), { autoAlpha: 0, scale: 0.8 }, { autoAlpha: 1, scale: 1, duration: 1 })
          .add(() => audio.sfx('unlock'), '<')
      }
      if (reached(3)) {
        tl.to(q('.js-one'), { autoAlpha: 0, duration: 0.6 }).fromTo(q('.js-give'), { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 1 }, '<')
      }
      if (from < 0 && step > 0) {
        tl.progress(1)
        if (counter.current) counter.current.textContent = TOTAL.toLocaleString('es-ES')
      }
    },
    { scope: root, dependencies: [step] },
  )

  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <canvas ref={canvas} onPointerMove={explore} onPointerLeave={() => (ctrl.current.hover = -1)} className="absolute inset-0 h-full w-full" />

      <div className="js-head pointer-events-none absolute left-[5cqw] top-[8cqh]">
        <p className="invisible font-hud text-[0.85cqw] font-bold uppercase tracking-[0.45em] text-[#2FE07A]">La Gema del Tiempo</p>
        <p className="invisible mt-[0.6cqh] font-display text-[3cqw] uppercase leading-none text-white">
          <span ref={counter}>0</span>
        </p>
        <p className="invisible mt-[0.4cqh] font-hud text-[0.8cqw] font-bold uppercase tracking-[0.3em] text-white/55">Futuros observados por Strange</p>
      </div>

      <div className="js-big invisible pointer-events-none absolute inset-x-0 bottom-[12cqh] text-center">
        <p className="font-display text-[5cqw] uppercase leading-none text-white" style={{ textShadow: '0 0 2.4cqw rgb(47 224 122 / 0.6)' }}>
          14.000.605 futuros posibles
        </p>
      </div>
      <div className="js-explore invisible pointer-events-none absolute right-[5cqw] top-[9cqh] text-right">
        <p className="font-hud text-[0.8cqw] font-bold uppercase tracking-[0.3em] text-white/55">Mueve el puntero para explorar un futuro</p>
        {hoverLabel && <p className="mt-[0.8cqh] font-hud text-[1.1cqw] font-bold uppercase tracking-[0.15em] text-white">{hoverLabel}</p>}
      </div>

      <div className="js-one invisible pointer-events-none absolute inset-x-0 bottom-[12cqh] text-center">
        <p className="font-display text-[7cqw] uppercase leading-none text-[#ffe07a]" style={{ textShadow: '0 0 3cqw rgb(255 224 122 / 0.6)' }}>
          1 victoria
        </p>
        <p className="mt-[1.4cqh] font-body text-[1.4cqw] font-light text-white/80">De todos los futuros, solo en uno ganaban.</p>
      </div>

      <div className="js-give invisible pointer-events-none absolute bottom-[11cqh] left-[5cqw] w-[48cqw]">
        <div className="border-l-[0.25cqw] border-[#2FE07A] bg-black/65 px-[1.6cqw] py-[1.8cqh]">
          <p className="font-display text-[2cqw] uppercase leading-none text-white">«Era la única forma»</p>
          <p className="mt-[1cqh] font-body text-[1.2cqw] font-light leading-snug text-white/85">
            Thanos está a punto de matar a Tony. Strange le entrega la Gema del Tiempo a cambio de su vida. No explica por qué.
          </p>
        </div>
      </div>
      {step >= 3 && <ThanosGauntlet gems={gemsUpTo(5)} fresh={step === 3 ? 'tiempo' : null} className="pointer-events-none absolute bottom-[10cqh] right-[6cqw] h-[34cqh]" />}
    </div>
  )
}
