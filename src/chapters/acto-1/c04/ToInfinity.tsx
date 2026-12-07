import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { useRef } from 'react'
import { EASE } from '../../../animations/presets'
import { audio } from '../../../engine/audio'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { Split } from '../../../scenes/kit/Kit'
import { deferAtmosphere, usePrevStep } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { GemIcon } from '../c03/GemIcon'
import { GEMS } from '../c03/gemData'
import { SIDE_COLOR } from './decisions'
import { AvengersMark } from './kit04'

/* ═══════════════════════════════════════════════════════════════
   Escena 16 · Transición hacia Infinity War
   0 símbolo fracturado entre luz azul y roja
   1 la luz vira a violeta y dorado
   2 seis destellos: las Gemas del Infinito
   3–4 las dos frases · 5 Próximo capítulo · 05 — Thanos gana
   ═══════════════════════════════════════════════════════════════ */

export const INFINITY_STEPS = 6

const VIOLET_GOLD = { primary: '#5B2A86', secondary: '#12061F', accent: '#F2C14E', glow: '#9B5CFF', base: '#05020A' }
const SPOTS = [
  [18, 30],
  [32, 70],
  [50, 18],
  [68, 72],
  [82, 32],
  [50, 84],
]

export function ToInfinity({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const prevRef = usePrevStep()

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const reduced = prefersReducedMotion()
      const from = prevRef.current
      prevRef.current = step
      const reached = (n: number) => from < n && step >= n
      const tl = gsap.timeline({ defaults: { ease: EASE.cine }, delay: from < 0 ? 0.4 : 0 })
      const line = (i: number) => tl.set(q(`.js-line-${i}`), { autoAlpha: 1 }).fromTo(q(`.js-line-${i} .js-word`), { yPercent: 110 }, { yPercent: 0, duration: 1.1, stagger: reduced ? 0 : 0.08 })

      if (reached(0)) {
        gsap.set(q('.js-half-a'), { x: -30, y: 6, rotation: -6, svgOrigin: '100 100' })
        gsap.set(q('.js-half-b'), { x: 30, y: -4, rotation: 6, svgOrigin: '100 100' })
        gsap.set(q('.js-crack'), { autoAlpha: 0 })
        tl.fromTo(q('.js-mark'), { autoAlpha: 0, scale: 0.9 }, { autoAlpha: 1, scale: 1, duration: 2 }).fromTo(q('.js-blue, .js-red'), { opacity: 0 }, { opacity: 1, duration: 2 }, '<')
      }
      if (reached(1)) {
        tl.to(q('.js-blue, .js-red'), { opacity: 0, duration: reduced ? 0.5 : 3, ease: 'power1.inOut' })
          .to(q('.js-violet'), { opacity: 1, duration: reduced ? 0.5 : 3, ease: 'power1.inOut' }, '<')
          .to(q('.js-mark'), { filter: 'grayscale(1) brightness(0.6)', duration: 2.4 }, '<')
          .add(() => {
            deferAtmosphere({ palette: VIOLET_GOLD, intensity: 0.4, fog: 0.5 })
            audio.sfx('thunder')
          }, '<0.5')
      }
      if (reached(2)) {
        GEMS.forEach((_, i) => {
          tl.fromTo(q(`.js-spark-${i}`), { autoAlpha: 0, scale: 0 }, { autoAlpha: 1, scale: 1, duration: 0.6, ease: 'back.out(2)' }, i === 0 ? '>' : '>-0.35')
            .fromTo(q(`.js-spark-${i} .js-flare`), { scale: 3, opacity: 1 }, { scale: 1, opacity: 0.5, duration: 0.8 }, '<')
            .add(() => audio.sfx(i === 5 ? 'impact' : 'reveal'), '<')
        })
      }
      if (reached(3)) {
        tl.to(q('.js-mark'), { autoAlpha: 0.15, duration: 1 })
        line(0)
      }
      if (reached(4)) line(1)
      if (reached(5)) {
        tl.to(q('.js-lines, .js-sparks, .js-mark'), { autoAlpha: 0, duration: 0.8, ease: EASE.in })
          .set(q('.js-next'), { autoAlpha: 1 })
          .fromTo(q('.js-next-kicker'), { autoAlpha: 0, letterSpacing: '1.2em' }, { autoAlpha: 1, letterSpacing: '0.55em', duration: 1.2 })
          .fromTo(q('.js-next .js-char'), { autoAlpha: 0, scale: reduced ? 1 : 1.6, filter: reduced ? 'none' : 'blur(12px)' }, { autoAlpha: 1, scale: 1, filter: 'blur(0px)', duration: 1, stagger: reduced ? 0 : 0.05 }, '-=0.8')
          .add(() => audio.sfx('impact'), '<0.3')
          .fromTo(q('.js-next .js-char'), { backgroundPosition: '100% 50%' }, { backgroundPosition: '0% 50%', duration: 1.6, stagger: 0.04, ease: 'power2.inOut' }, '-=0.3')
          .fromTo(q('.js-next-hint'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8 }, '-=1')
      }
      if (from < 0 && step > 0) tl.progress(1)
    },
    { scope: root, dependencies: [step] },
  )

  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <div className="js-blue pointer-events-none absolute inset-0 opacity-0" style={{ background: `radial-gradient(ellipse at 20% 50%, ${SIDE_COLOR.cap}55, transparent 60%)` }} />
      <div className="js-red pointer-events-none absolute inset-0 opacity-0" style={{ background: `radial-gradient(ellipse at 80% 50%, ${SIDE_COLOR.iron}55, transparent 60%)` }} />
      <div className="js-violet pointer-events-none absolute inset-0 opacity-0" style={{ background: 'radial-gradient(ellipse at 30% 30%, rgb(120 50 200 / 0.4), transparent 60%), radial-gradient(ellipse at 75% 75%, rgb(230 170 60 / 0.25), transparent 55%)' }} />

      <div className="js-mark invisible absolute left-1/2 top-1/2 w-[24cqw] -translate-x-1/2 -translate-y-1/2">
        <AvengersMark className="w-full" left={SIDE_COLOR.cap} right={SIDE_COLOR.iron} />
      </div>

      <div className="js-sparks pointer-events-none absolute inset-0">
        {GEMS.map((g, i) => (
          <div key={g.id} className={`js-spark-${i} invisible absolute -translate-x-1/2 -translate-y-1/2`} style={{ left: `${SPOTS[i][0]}%`, top: `${SPOTS[i][1]}%` }}>
            <span className="js-flare absolute left-1/2 top-1/2 size-[10cqw] -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ background: `radial-gradient(circle, ${g.color}aa, transparent 65%)` }} />
            <GemIcon gem={g} className="relative size-[3.4cqw]" />
          </div>
        ))}
      </div>

      <div className="js-lines pointer-events-none absolute inset-x-[8cqw] top-[38cqh] text-center">
        <p className="js-line-0 invisible font-display text-[3.4cqw] uppercase leading-[1.05] text-white">
          <Split text="Mientras los héroes luchaban entre ellos…" />
        </p>
        <p className="js-line-1 invisible mt-[2cqh] font-display text-[3.4cqw] uppercase leading-[1.05] text-[#F2C14E]" style={{ textShadow: '0 0 2cqw rgb(242 193 78 / 0.4)' }}>
          <Split text="Thanos se preparaba para reunir las seis gemas." />
        </p>
      </div>

      <div className="js-next invisible absolute inset-0 flex flex-col items-center justify-center text-center">
        <p className="js-next-kicker font-hud text-[1.1cqw] font-bold uppercase tracking-[0.55em] text-[var(--act-accent)]">Próximo capítulo · 05</p>
        <h2 className="mt-[2.4cqh] font-display text-[8cqw] uppercase leading-none">
          <Split text="Thanos gana" by="char" itemClassName="text-act-metal" />
        </h2>
        <p className="js-next-hint mt-[4cqh] font-hud text-[0.9cqw] font-bold uppercase tracking-[0.4em] text-white/45">Espacio para cerrar el capítulo</p>
      </div>
    </div>
  )
}
