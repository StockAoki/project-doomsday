import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { useRef } from 'react'
import { EASE, metalSheen } from '../../../animations/presets'
import { audio } from '../../../engine/audio'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { Split } from '../../../scenes/kit/Kit'
import { deferAtmosphere, usePrevStep } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'

/* ═══════════════════════════════════════════════════════════════
   Escena 1 · El comienzo de una historia
   Paso 0: negro + "2008"          Paso 1: la frase, palabra a palabra
   Paso 2: el año sube y nace la línea temporal de la Fase Uno
   ═══════════════════════════════════════════════════════════════ */

const PHASE_ONE = [
  { year: '2008', title: 'Iron Man' },
  { year: '2008', title: 'El increíble Hulk' },
  { year: '2010', title: 'Iron Man 2' },
  { year: '2011', title: 'Thor' },
  { year: '2011', title: 'Capitán América' },
  { year: '2012', title: 'Avengers' },
]

export function Origin({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const prevRef = usePrevStep()

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const reduced = prefersReducedMotion()
      const from = prevRef.current
      prevRef.current = step
      const reached = (n: number) => from < n && step >= n
      const tl = gsap.timeline({ defaults: { ease: EASE.cine } })

      if (reached(0)) {
        gsap.set(q('.js-phrase, .js-phase, .js-track-wrap'), { autoAlpha: 0 })
        tl.fromTo(
          q('.js-year'),
          { autoAlpha: 0, scale: reduced ? 1 : 1.25, filter: reduced ? 'none' : 'blur(24px)', letterSpacing: '0.4em' },
          { autoAlpha: 1, scale: 1, filter: 'blur(0px)', letterSpacing: '0.02em', duration: reduced ? 0.5 : 2.4 },
          0.6,
        )
        tl.add(() => audio.sfx('impact'), 0.9)
        tl.add(metalSheen(q('.js-year')[0]), '-=0.8')
      }

      if (reached(1)) {
        deferAtmosphere({ intensity: 0.35 })
        tl.set(q('.js-phrase'), { autoAlpha: 1 })
        tl.fromTo(q('.js-phrase .js-word'), { yPercent: 110 }, { yPercent: 0, duration: 0.9, stagger: reduced ? 0 : 0.07 }, from < 0 ? 2 : 0)
      }

      if (reached(2)) {
        deferAtmosphere({ intensity: 0.9 })
        const lift = -(root.current?.clientHeight ?? 800) * 0.27
        tl.to(q('.js-hero'), { y: lift, scale: 0.42, duration: reduced ? 0.3 : 1.4, ease: EASE.heavy }, from < 0 ? 2.6 : 0)
          .to(q('.js-phrase'), { autoAlpha: 0, y: -10, duration: 0.5 }, '<')
          .fromTo(q('.js-phase'), { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.9 }, '-=0.6')
          .set(q('.js-track-wrap'), { autoAlpha: 1 })
          .fromTo(q('.js-track'), { scaleX: 0 }, { scaleX: 1, duration: reduced ? 0.3 : 1.8, ease: EASE.heavy })
          .fromTo(
            q('.js-node'),
            { autoAlpha: 0, y: reduced ? 0 : 24 },
            { autoAlpha: 1, y: 0, duration: 0.8, stagger: reduced ? 0 : 0.22 },
            '-=1.4',
          )
          .add(() => audio.sfx('reveal'), '<')
        if (!reduced) {
          tl.fromTo(
            q('.js-pulse'),
            { left: '0%', autoAlpha: 1 },
            { left: '100%', duration: 3.2, ease: 'sine.inOut', repeat: -1, repeatDelay: 1.2 },
          )
        }
      }
    },
    { scope: root, dependencies: [step] },
  )

  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      {/* Año + frase */}
      <div className="js-hero absolute inset-0 flex flex-col items-center justify-center text-center">
        <p className="js-year text-act-metal invisible font-display text-[21cqw] leading-[0.85]">2008</p>
        <p className="js-phrase invisible mt-[3cqh] max-w-[64cqw] font-body text-[2.6cqw] font-light leading-tight text-white/90">
          <Split text="Todo comenzó con un hombre que construyó una armadura para sobrevivir." />
        </p>
      </div>

      {/* Fase Uno */}
      <p className="js-phase invisible absolute left-0 right-0 top-[39cqh] text-center font-hud text-[1.05cqw] font-semibold uppercase tracking-[0.5em] text-[var(--act-accent)]">
        Fase Uno · Nace el universo cinematográfico de Marvel
      </p>

      <div className="js-track-wrap invisible absolute left-[8cqw] right-[8cqw] top-[56cqh]">
        <div className="js-track relative h-px origin-left bg-gradient-to-r from-transparent via-[var(--act-glow)] to-transparent">
          <span
            className="js-pulse invisible absolute top-1/2 h-[0.5cqw] w-[6cqw] -translate-x-1/2 -translate-y-1/2"
            style={{ background: 'radial-gradient(ellipse, var(--act-glow), transparent 70%)', filter: 'blur(0.2cqw)' }}
          />
        </div>
        <ol className="relative -mt-[1.1cqw] flex justify-between">
          {PHASE_ONE.map((film, i) => (
            <li key={film.title} className="js-node invisible flex w-0 flex-1 flex-col items-center text-center">
              <span
                className={`grid size-[2.2cqw] rotate-45 place-items-center border bg-[var(--act-base)] ${
                  i === 0 ? 'border-[var(--act-accent)]' : 'border-[var(--act-glow)]'
                }`}
                style={i === 0 ? { boxShadow: '0 0 1.6cqw var(--act-accent)' } : undefined}
              >
                <span className={`size-[0.6cqw] ${i === 0 ? 'bg-[var(--act-accent)]' : 'bg-[var(--act-glow)]'}`} />
              </span>
              <span className={`mt-[2.4cqh] font-display text-[2.6cqw] leading-none ${i === 0 ? 'text-[var(--act-accent)]' : 'text-white'}`}>
                {film.year}
              </span>
              <span className="mt-[1cqh] font-hud text-[1cqw] font-bold uppercase tracking-[0.2em] text-doom-silver/80">{film.title}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}
