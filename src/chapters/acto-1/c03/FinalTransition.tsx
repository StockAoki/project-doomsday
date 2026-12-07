import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { useRef } from 'react'
import { EASE } from '../../../animations/presets'
import { audio } from '../../../engine/audio'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { Split } from '../../../scenes/kit/Kit'
import { deferAtmosphere, usePrevStep } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { GemField, type GemFieldCtrl } from './GemField'

/* ═══════════════════════════════════════════════════════════════
   Escena 12 · Transición final
   0  Seis gemas flotando en la oscuridad (Three.js)
   1  Atmósfera violeta y dorada + "alguien planeaba reunirlas"
   2  Una grieta divide la pantalla en dos bandos: "…enfrentarse entre ellos"
   3  Próximo capítulo · 04 — La caída de los Avengers
   ═══════════════════════════════════════════════════════════════ */

export const FINAL_STEPS = 4

const VIOLET_GOLD = { primary: '#5B2A86', secondary: '#12061F', accent: '#F2C14E', glow: '#9B5CFF', base: '#05020A' }

export function FinalTransition({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const prevRef = usePrevStep()
  const ctrl = useRef<GemFieldCtrl>({ presence: 0, focus: -1, hover: -1, tint: 0, glow: 0.7 })

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const reduced = prefersReducedMotion()
      const from = prevRef.current
      prevRef.current = step
      const reached = (n: number) => from < n && step >= n
      const tl = gsap.timeline({ defaults: { ease: EASE.cine }, delay: from < 0 ? 0.4 : 0 })
      const showLine = (i: number) => {
        tl.set(q(`.js-line-${i}`), { autoAlpha: 1 }).fromTo(q(`.js-line-${i} .js-word`), { yPercent: 110 }, { yPercent: 0, duration: 1.1, stagger: reduced ? 0 : 0.07 }, '<')
      }

      if (reached(0)) {
        deferAtmosphere({ intensity: 0.02, fog: 0.2, energy: 0 })
        tl.to(ctrl.current, { presence: 1, duration: reduced ? 0.6 : 4, ease: 'power2.out' }).add(() => audio.sfx('reveal'), 0.3)
      }
      if (reached(1)) {
        tl.to(ctrl.current, { tint: 1, glow: 1, duration: reduced ? 0.6 : 3.5, ease: 'power1.inOut' })
          .to(q('.js-veil'), { opacity: 1, duration: 3.5, ease: 'power1.inOut' }, '<')
          .add(() => {
            deferAtmosphere({ palette: VIOLET_GOLD, intensity: 0.45, fog: 0.6 })
            audio.sfx('thunder')
          }, '<')
        showLine(0)
      }
      if (reached(2)) {
        tl.to(q('.js-line-0'), { opacity: 0.4, duration: 0.6 })
          .to(ctrl.current, { glow: 0.45, duration: 1.2 }, '<')
          .set(q('.js-crack'), { autoAlpha: 1 })
          .fromTo(q('.js-crack path'), { strokeDashoffset: 1200 }, { strokeDashoffset: 0, duration: reduced ? 0.3 : 0.9, ease: 'power3.out' })
          .add(() => audio.sfx('impact'), '<')
          .fromTo(q('.js-half-l'), { opacity: 0, x: 0 }, { opacity: 1, x: reduced ? 0 : -8, duration: 1.4, ease: 'power2.out' }, '<0.2')
          .fromTo(q('.js-half-r'), { opacity: 0, x: 0 }, { opacity: 1, x: reduced ? 0 : 8, duration: 1.4, ease: 'power2.out' }, '<')
        showLine(1)
      }
      if (reached(3)) {
        tl.to(q('.js-lines, .js-crack, .js-half-l, .js-half-r'), { autoAlpha: 0, y: -10, duration: 0.8, ease: EASE.in })
          .to(q('.js-canvas'), { autoAlpha: 0.25, scale: 0.94, filter: reduced ? 'none' : 'blur(3px)', duration: 1.6, ease: EASE.heavy }, '<')
          .set(q('.js-next'), { autoAlpha: 1 })
          .fromTo(q('.js-next-kicker'), { autoAlpha: 0, letterSpacing: '1.2em' }, { autoAlpha: 1, letterSpacing: '0.55em', duration: 1.2 }, '-=0.6')
          .fromTo(
            q('.js-next .js-char'),
            { autoAlpha: 0, scale: reduced ? 1 : 1.6, filter: reduced ? 'none' : 'blur(12px)' },
            { autoAlpha: 1, scale: 1, filter: 'blur(0px)', duration: 1, stagger: reduced ? 0 : 0.035 },
            '-=0.8',
          )
          .add(() => audio.sfx('impact'), '<0.3')
          .fromTo(q('.js-next .js-char'), { backgroundPosition: '100% 50%' }, { backgroundPosition: '0% 50%', duration: 1.6, stagger: 0.03, ease: 'power2.inOut' }, '-=0.3')
          .fromTo(q('.js-next-hint'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8 }, '-=1')
      }
      if (from < 0 && step > 0) tl.progress(1)
    },
    { scope: root, dependencies: [step] },
  )

  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <div
        className="js-veil pointer-events-none absolute inset-0 opacity-0"
        style={{ background: 'radial-gradient(ellipse at 25% 30%, rgb(110 40 190 / 0.35), transparent 60%), radial-gradient(ellipse at 80% 80%, rgb(230 170 60 / 0.22), transparent 55%)' }}
      />
      <div className="js-canvas absolute inset-0">
        <GemField ctrl={ctrl} layout="drift" />
      </div>
      {/* Dos mitades enfrentadas: frío a un lado, cálido al otro */}
      <div className="js-half-l pointer-events-none absolute inset-0 opacity-0" style={{ clipPath: 'polygon(0 0, 52% 0, 47% 35%, 53% 58%, 48% 100%, 0 100%)', background: 'linear-gradient(90deg, rgb(60 110 255 / 0.22), transparent 70%)' }} />
      <div className="js-half-r pointer-events-none absolute inset-0 opacity-0" style={{ clipPath: 'polygon(52% 0, 100% 0, 100% 100%, 48% 100%, 53% 58%, 47% 35%)', background: 'linear-gradient(270deg, rgb(255 70 50 / 0.22), transparent 70%)' }} />

      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="js-crack invisible pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
        <path d="M52 0 L47 35 L53 58 L48 100" fill="none" stroke="#F2C14E" strokeWidth="0.35" strokeDasharray="1200" vectorEffect="non-scaling-stroke" style={{ filter: 'drop-shadow(0 0 6px #F2C14E)' }} />
      </svg>

      <div className="js-lines pointer-events-none absolute inset-x-[8cqw] bottom-[14cqh] text-center">
        <p className="js-line-0 invisible font-display text-[2.9cqw] uppercase leading-[1.08] text-white" style={{ textShadow: '0 0 2cqw rgb(155 92 255 / 0.45)' }}>
          <Split text="Mientras los héroes protegían las gemas, alguien planeaba reunirlas." />
        </p>
        <p className="js-line-1 invisible mt-[2cqh] font-display text-[2.9cqw] uppercase leading-[1.08] text-[#F2C14E]" style={{ textShadow: '0 0 2cqw rgb(242 193 78 / 0.35)' }}>
          <Split text="Pero antes de enfrentarse a esa amenaza, los Avengers tendrían que enfrentarse entre ellos." />
        </p>
      </div>

      <div className="js-next invisible absolute inset-0 flex flex-col items-center justify-center text-center">
        <p className="js-next-kicker font-hud text-[1.1cqw] font-bold uppercase tracking-[0.55em] text-[var(--act-accent)]">Próximo capítulo · 04</p>
        <h2 className="mt-[2.4cqh] font-display text-[7cqw] uppercase leading-none">
          <Split text="La caída de los Avengers" by="char" itemClassName="text-act-metal" />
        </h2>
        <p className="js-next-hint mt-[4cqh] font-hud text-[0.9cqw] font-bold uppercase tracking-[0.4em] text-white/45">Espacio para cerrar el capítulo</p>
      </div>
    </div>
  )
}

