import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { useRef, type RefObject } from 'react'
import { EASE } from '../../../animations/presets'
import { setAtmosphere } from '../../../engine/atmosphere'
import { audio } from '../../../engine/audio'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { usePrevStep } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { makeGlow, useCanvasLoop } from '../c03/canvasLoop'
import { GemIcon } from '../c03/GemIcon'
import { GEMS } from '../c03/gemData'
import { GEM_ORDER } from './cast'
import { ThanosGauntlet } from './kit05'

/* ═══════════════════════════════════════════════════════════════
   Escena 14 · El Guantelete del Infinito
   0 Las seis gemas, con lo aprendido en el Capítulo 03
   1 Acumulación de energía multicolor
   2 Thor clava Stormbreaker en el pecho de Thanos
   3 «Debiste apuntar a la cabeza.» Silencio. Todo se vuelve blanco.
   La escena no tiene música; en el paso 3 no suena nada.
   ═══════════════════════════════════════════════════════════════ */

export const FULL_STEPS = 4

function Surge({ ctrlRef }: { ctrlRef: RefObject<{ p: number }> }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const dataRef = useRef<{ glows: HTMLCanvasElement[]; parts: { a: number; d: number; s: number; c: number }[] } | null>(null)
  useCanvasLoop(canvas, (ctx, w, h, dt, time) => {
    const P = ctrlRef.current.p
    ctx.clearRect(0, 0, w, h)
    if (P <= 0.01) return
    const d = (dataRef.current ??= { glows: GEMS.map((g) => makeGlow(g.rgb, 96, 1)), parts: Array.from({ length: prefersReducedMotion() ? 60 : 200 }, (_, i) => ({ a: (i * 2.39996) % (Math.PI * 2), d: (i % 50) / 50, s: 0.3 + (i % 7) * 0.1, c: i % 6 })) })
    const cx = w / 2
    const cy = h * 0.47
    ctx.globalCompositeOperation = 'lighter'
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2 + time * 0.3
      ctx.globalAlpha = 0.12 * P
      ctx.strokeStyle = GEMS[i % 6].color
      ctx.lineWidth = 4 + 10 * P
      ctx.beginPath()
      ctx.moveTo(cx, cy)
      ctx.lineTo(cx + Math.cos(a) * w * (0.2 + 0.5 * P), cy + Math.sin(a) * w * (0.2 + 0.5 * P))
      ctx.stroke()
    }
    for (const p of d.parts) {
      p.d -= dt * p.s * 0.4 * (0.5 + P)
      if (p.d < 0) p.d = 1
      const r = p.d * Math.max(w, h) * 0.55
      const sz = 8 + (1 - p.d) * 10
      ctx.globalAlpha = P * (1 - p.d)
      ctx.drawImage(d.glows[p.c], cx + Math.cos(p.a) * r - sz / 2, cy + Math.sin(p.a) * r - sz / 2, sz, sz)
    }
    ctx.globalAlpha = 1
    ctx.globalCompositeOperation = 'source-over'
  })
  return <canvas ref={canvas} className="pointer-events-none absolute inset-0 h-full w-full" />
}

const RING = GEM_ORDER.map((id, i) => {
  const a = -Math.PI / 2 + (i / 6) * Math.PI * 2
  return { id, x: 50 + Math.cos(a) * 32, y: 54 + Math.sin(a) * 29 }
})

export function FullGauntlet({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const prevRef = usePrevStep()
  const surge = useRef({ p: 0 })

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const reduced = prefersReducedMotion()
      const from = prevRef.current
      prevRef.current = step
      const reached = (n: number) => from < n && step >= n
      const tl = gsap.timeline({ defaults: { ease: EASE.cine }, delay: from < 0 ? 0.4 : 0 })
      if (reached(0)) {
        tl.fromTo(q('.js-glove'), { autoAlpha: 0, scale: 0.85 }, { autoAlpha: 1, scale: 1, duration: 1.6 })
          .fromTo(q('.js-recall'), { autoAlpha: 0, scale: 0.7 }, { autoAlpha: 1, scale: 1, duration: 0.6, stagger: 0.25, ease: 'back.out(1.8)' }, '-=0.6')
          .add(() => audio.sfx('reveal'), '<')
      }
      if (reached(1)) {
        tl.to(q('.js-recall'), { autoAlpha: 0.25, duration: 0.8 })
          .to(surge.current, { p: 1, duration: reduced ? 0.5 : 3.5, ease: 'power2.in' }, '<')
          .to(q('.js-glove'), { filter: 'brightness(1.5) saturate(1.4)', duration: 3.5 }, '<')
          .add(() => {
            audio.sfx('thunder')
            setAtmosphere({ energy: 1 })
          }, '<')
      }
      if (reached(2)) {
        tl.fromTo(q('.js-axe'), { x: () => -(root.current?.clientWidth ?? 1600) * 0.6, rotation: -720, autoAlpha: 1 }, { x: 0, rotation: 0, duration: reduced ? 0.3 : 1, ease: 'power3.in' })
          .add(() => audio.sfx('impact'))
          .fromTo(q('.js-flash'), { opacity: reduced ? 0.2 : 0.85 }, { opacity: 0, duration: 1.2 })
          .fromTo(root.current, { x: reduced ? 0 : -14 }, { x: 0, duration: 0.8, ease: 'elastic.out(1.2, 0.2)' }, '<')
          .to(surge.current, { p: 0.4, duration: 1.4 }, '<')
      }
      if (reached(3)) {
        // Silencio: nada suena a partir de aquí
        tl.add(() => setAtmosphere({ energy: 0, intensity: 0.1 }))
          .to(surge.current, { p: 0, duration: 2.5 })
          .to(q('.js-recall, .js-axe, .js-title'), { autoAlpha: 0, duration: 1.5 }, '<')
          .fromTo(q('.js-whisper'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 3 }, '<0.8')
          .fromTo(q('.js-white'), { opacity: 0 }, { opacity: 1, duration: reduced ? 1 : 5, ease: 'power1.in' }, '+=1.5')
      }
      if (from < 0 && step > 0) tl.progress(1)
    },
    { scope: root, dependencies: [step] },
  )

  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Surge ctrlRef={surge} />
      <div className="js-title absolute inset-x-0 top-[8cqh] text-center">
        <p className="font-hud text-[0.85cqw] font-bold uppercase tracking-[0.5em] text-[#E0B44A]">Seis gemas · recuerda el Capítulo 03</p>
        <h2 className="mt-[0.6cqh] font-display text-[3.6cqw] uppercase leading-none text-white">El Guantelete del Infinito</h2>
      </div>
      <ThanosGauntlet gems={GEM_ORDER} label={false} className="js-glove invisible absolute left-1/2 top-[24cqh] h-[56cqh] -translate-x-1/2" />
      {RING.map((r) => {
        const g = GEMS.find((x) => x.id === r.id)!
        return (
          <div key={r.id} className="js-recall invisible absolute w-[16cqw] -translate-x-1/2 -translate-y-1/2 text-center" style={{ left: `${r.x}%`, top: `${r.y}%` }}>
            <GemIcon gem={g} className="mx-auto size-[3cqw]" />
            <p className="mt-[0.4cqh] font-display text-[1.3cqw] uppercase leading-none" style={{ color: g.color }}>
              {g.name}
            </p>
            <p className="mt-[0.3cqh] font-body text-[0.9cqw] leading-tight text-white/75">{g.power}</p>
          </div>
        )
      })}
      <svg viewBox="0 0 120 60" className="js-axe invisible pointer-events-none absolute left-[46cqw] top-[46cqh] w-[10cqw]" aria-hidden style={{ filter: 'drop-shadow(0 0 10px #9FD3FF)' }}>
        <rect x="10" y="26" width="70" height="8" fill="#7a5a32" />
        <rect x="74" y="14" width="22" height="32" rx="3" fill="#c9d1da" />
        <path d="M96 10 Q122 30 96 50 Z" fill="#e8eef4" />
      </svg>
      <p className="js-whisper invisible pointer-events-none absolute inset-x-0 bottom-[16cqh] text-center font-regal text-[2.4cqw] italic text-white/85">«Debiste… apuntar a la cabeza.»</p>
      <div className="js-flash pointer-events-none absolute inset-0 bg-white opacity-0" />
      <div className="js-white pointer-events-none absolute inset-0 bg-white opacity-0" />
    </div>
  )
}
