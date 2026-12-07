import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { useRef, type RefObject } from 'react'
import { EASE } from '../../../animations/presets'
import { audio } from '../../../engine/audio'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { usePrevStep } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { useCanvasLoop } from '../c03/canvasLoop'

/* ═══════════════════════════════════════════════════════════════
   Escena 2 · La caída de Asgard (Thor: Ragnarok, 2017)
   1–6  Seis viñetas en una tira (Hela, Mjolnir, Thor y Hulk,
        Ragnarok, la evacuación, el Teseracto)
   7    La tira se apaga: la nave de los supervivientes viaja por el
        espacio… hasta que una sombra enorme le cierra el paso.
   ═══════════════════════════════════════════════════════════════ */

export const ASGARD_STEPS = 8

const PANELS = [
  { t: 'Hela', d: 'La diosa de la muerte, hermana mayor de Thor, regresa para reclamar Asgard.', c: '#4FB86A' },
  { t: 'Adiós, Mjolnir', d: 'Hela destroza el martillo de Thor con una sola mano.', c: '#9FD3FF' },
  { t: 'Thor y Hulk', d: 'En el planeta Sakaar, Thor descubre que el campeón de los gladiadores es Hulk.', c: '#7CFF4F' },
  { t: 'Ragnarok', d: 'Para vencer a Hela, Asgard es destruida. "Asgard no es un lugar: es su pueblo."', c: '#FF7A3A' },
  { t: 'Evacuación', d: 'Los supervivientes huyen en una gran nave, con Thor como nuevo rey.', c: '#D9B45A' },
  { t: 'El Teseracto', d: 'Antes de partir, Loki se lleva el Teseracto en secreto.', c: '#3D8BFF' },
]

function Icon({ i, color }: { i: number; color: string }) {
  const c = { fill: 'none', stroke: color, strokeWidth: 3, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }
  return (
    <svg viewBox="0 0 60 60" className="size-[4.4cqw]" aria-hidden>
      {i === 0 && <path d="M30 50 L30 30 M30 30 L14 8 M30 30 L46 8 M20 30 L8 18 M40 30 L52 18 M22 40 L38 40" {...c} />}
      {i === 1 && (
        <>
          <rect x="16" y="10" width="28" height="14" rx="2" {...c} />
          <path d="M30 24 L30 52" {...c} strokeWidth={4} />
          <path className="js-crack" d="M26 10 L31 17 L27 24" stroke="#ffffff" strokeWidth={2} fill="none" />
        </>
      )}
      {i === 2 && <path d="M10 40 L18 22 L28 22 L28 40 Z M32 40 L32 22 L42 22 L50 40 Z" {...c} />}
      {i === 3 && <path d="M8 50 L20 28 L26 36 L34 18 L52 50 Z M30 10 L32 4 M40 12 L46 6 M20 12 L16 6" {...c} />}
      {i === 4 && <path d="M8 34 Q30 22 52 34 L46 42 L14 42 Z M24 28 L24 18 L36 18 L36 28" {...c} />}
      {i === 5 && (
        <>
          <rect x="16" y="16" width="28" height="28" {...c} />
          <rect x="23" y="23" width="14" height="14" fill={color} opacity="0.6" />
        </>
      )}
    </svg>
  )
}

const makeStars = () => Array.from({ length: prefersReducedMotion() ? 120 : 320 }, () => ({ x: Math.random(), y: Math.random(), z: 0.2 + Math.random() * 0.8 }))

function Journey({ shadowRef }: { shadowRef: RefObject<{ v: number }> }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const starsRef = useRef<ReturnType<typeof makeStars> | null>(null)
  useCanvasLoop(canvas, (ctx, w, h, dt) => {
    const stars = (starsRef.current ??= makeStars())
    ctx.clearRect(0, 0, w, h)
    const slow = 1 - shadowRef.current.v * 0.85
    for (const s of stars) {
      s.x -= dt * 0.12 * s.z * slow
      if (s.x < 0) s.x += 1
      ctx.globalAlpha = 0.3 + s.z * 0.6
      ctx.fillStyle = '#dfe6ff'
      ctx.fillRect(s.x * w, s.y * h, 2 + s.z * 18 * slow, 1.2)
    }
    ctx.globalAlpha = 1
  })
  return <canvas ref={canvas} className="absolute inset-0 h-full w-full" />
}

export function AsgardFalls({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const prevRef = usePrevStep()
  const shadow = useRef({ v: 0 })

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const reduced = prefersReducedMotion()
      const from = prevRef.current
      prevRef.current = step
      const reached = (n: number) => from < n && step >= n
      const tl = gsap.timeline({ defaults: { ease: EASE.cine }, delay: from < 0 ? 0.3 : 0 })
      if (reached(0)) tl.fromTo(q('.js-head > *'), { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.12 })
      PANELS.forEach((_, i) => {
        if (!reached(i + 1)) return
        tl.fromTo(q(`.js-panel-${i}`), { autoAlpha: 0, y: 30, filter: reduced ? 'none' : 'blur(8px)' }, { autoAlpha: 1, y: 0, filter: 'blur(0px)', duration: 0.9 }).add(() => audio.sfx(i === 3 ? 'impact' : 'reveal'), '<')
        if (i === 1) tl.fromTo(q('.js-crack'), { strokeDasharray: 30, strokeDashoffset: 30 }, { strokeDashoffset: 0, duration: 0.4 }).add(() => audio.sfx('thunder'), '<')
        if (i === 3 && !reduced) tl.fromTo(root.current, { x: -8 }, { x: 0, duration: 0.7, ease: 'elastic.out(1.2, 0.25)' }, '<')
      })
      if (reached(7)) {
        tl.to(q('.js-strip, .js-head'), { autoAlpha: 0, y: -20, duration: 0.8, ease: EASE.in })
          .set(q('.js-space'), { autoAlpha: 1 })
          .fromTo(q('.js-ship'), { x: '-30%' }, { x: '0%', duration: reduced ? 0.5 : 3, ease: 'power2.out' })
          .fromTo(q('.js-space-text'), { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 1 }, '<0.6')
          .fromTo(q('.js-shadow'), { xPercent: 100 }, { xPercent: 0, duration: reduced ? 0.6 : 4, ease: 'power2.inOut' }, '+=0.8')
          .to(shadow.current, { v: 1, duration: 3 }, '<')
          .add(() => audio.sfx('alarm'), '<1.5')
          .fromTo(q('.js-threat'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.2 }, '-=0.8')
      }
      if (from < 0 && step > 0) tl.progress(1)
    },
    { scope: root, dependencies: [step] },
  )

  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <div className="js-head absolute left-[5cqw] top-[9cqh]">
        <p className="invisible font-hud text-[0.85cqw] font-bold uppercase tracking-[0.45em] text-[#FF7A3A]">Antes de Infinity War · Thor: Ragnarok</p>
        <h2 className="invisible mt-[0.8cqh] font-display text-[4cqw] uppercase leading-none text-white">La caída de Asgard</h2>
      </div>

      <div className="js-strip absolute inset-x-[5cqw] top-[30cqh] grid grid-cols-6 gap-[1cqw]">
        {PANELS.map((p, i) => (
          <div key={p.t} className={`js-panel-${i} invisible relative h-[44cqh] overflow-hidden border bg-black/55 px-[1cqw] py-[2cqh]`} style={{ borderColor: `${p.c}66`, boxShadow: `inset 0 -6cqh 6cqh -4cqh ${p.c}22` }}>
            <span className="absolute right-[0.8cqw] top-[1cqh] font-display text-[3cqw] leading-none text-white/10">{i + 1}</span>
            <Icon i={i} color={p.c} />
            <p className="mt-[2cqh] font-display text-[1.6cqw] uppercase leading-none text-white">{p.t}</p>
            <p className="mt-[1.2cqh] font-body text-[1.05cqw] font-light leading-snug text-white/80">{p.d}</p>
          </div>
        ))}
      </div>

      <div className="js-space invisible absolute inset-0">
        <Journey shadowRef={shadow} />
        <svg viewBox="0 0 200 60" className="js-ship absolute left-[22cqw] top-[44cqh] w-[22cqw]" aria-hidden>
          <path d="M10 30 L60 14 L170 18 L196 30 L170 42 L60 46 Z" fill="#8a8f99" stroke="#d9b45a" strokeWidth="1.5" />
          <path d="M60 14 L80 30 L60 46" fill="none" stroke="#5a5f69" />
          {[90, 110, 130, 150].map((x) => (
            <rect key={x} x={x} y="26" width="10" height="3" fill="#ffe6a8" />
          ))}
          <path d="M10 30 L-20 26 L-20 34 Z" fill="#8fd0ff" opacity="0.7" />
        </svg>
        <div className="js-shadow absolute inset-y-[10cqh] right-0 w-[48cqw]" style={{ background: 'radial-gradient(ellipse at 70% 50%, #0b0612 55%, transparent 72%)' }}>
          {[30, 45, 60, 75].map((y, i) => (
            <span key={y} className="absolute right-[8cqw] h-[0.6cqh] w-[0.6cqh] rounded-full bg-[#b07aff]" style={{ top: `${y}%`, right: `${10 + i * 6}cqw`, boxShadow: '0 0 1cqw #b07aff' }} />
          ))}
        </div>
        <div className="js-space-text absolute bottom-[12cqh] left-[5cqw] max-w-[44cqw]">
          <p className="font-hud text-[0.85cqw] font-bold uppercase tracking-[0.4em] text-[#D9B45A]">La nave de los supervivientes</p>
          <p className="mt-[1cqh] font-body text-[1.4cqw] font-light leading-snug text-white/90">Rumbo a la Tierra, con Thor, Loki, Hulk, Heimdall y el pueblo de Asgard…</p>
        </div>
        <p className="js-threat absolute right-[6cqw] top-[12cqh] font-display text-[2.6cqw] uppercase text-[#C9A2FF]" style={{ textShadow: '0 0 2cqw rgb(150 80 255 / 0.6)' }}>
          …hasta que algo les cierra el paso.
        </p>
      </div>
    </div>
  )
}
