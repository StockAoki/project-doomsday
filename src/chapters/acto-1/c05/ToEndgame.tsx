import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { useRef } from 'react'
import { EASE } from '../../../animations/presets'
import { audio } from '../../../engine/audio'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { Split } from '../../../scenes/kit/Kit'
import { deferAtmosphere, usePrevStep } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'

/* ═══════════════════════════════════════════════════════════════
   Escena 19 · Transición hacia Endgame
   0 Negro · "¿Y ahora qué?"   1 "Cinco años después…"
   2 Próximo capítulo · 06 — El final de una era
   ═══════════════════════════════════════════════════════════════ */

export const ENDGAME_STEPS = 3

export function ToEndgame({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const prevRef = usePrevStep()
  const runRef = useRef<gsap.core.Timeline | null>(null)

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const reduced = prefersReducedMotion()
      const from = prevRef.current
      prevRef.current = step
      const reached = (n: number) => from < n && step >= n
      runRef.current?.progress(1)
      const tl = gsap.timeline({ defaults: { ease: EASE.cine }, delay: from < 0 ? 1.5 : 0 })
      runRef.current = tl
      if (reached(0)) {
        deferAtmosphere({ intensity: 0, energy: 0 })
        tl.fromTo(q('.js-q'), { autoAlpha: 0 }, { autoAlpha: 1, duration: reduced ? 0.6 : 3, ease: 'power1.inOut' })
      }
      if (reached(1)) {
        tl.to(q('.js-q'), { autoAlpha: 0, duration: 1.4, ease: 'power1.inOut' })
          .set(q('.js-five'), { autoAlpha: 1 })
          .fromTo(q('.js-five .js-char'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8, stagger: reduced ? 0 : 0.09, ease: 'none' })
      }
      if (reached(2)) {
        tl.to(q('.js-five'), { autoAlpha: 0, duration: 1 })
          .add(() => {
            deferAtmosphere({ intensity: 0.3 })
            audio.sfx('impact')
          })
          .set(q('.js-next'), { autoAlpha: 1 })
          .fromTo(q('.js-next-kicker'), { autoAlpha: 0, letterSpacing: '1.2em' }, { autoAlpha: 1, letterSpacing: '0.55em', duration: 1.2 })
          .fromTo(q('.js-next .js-char'), { autoAlpha: 0, scale: reduced ? 1 : 1.6, filter: reduced ? 'none' : 'blur(12px)' }, { autoAlpha: 1, scale: 1, filter: 'blur(0px)', duration: 1, stagger: reduced ? 0 : 0.04 }, '-=0.8')
          .fromTo(q('.js-next .js-char'), { backgroundPosition: '100% 50%' }, { backgroundPosition: '0% 50%', duration: 1.6, stagger: 0.03, ease: 'power2.inOut' }, '-=0.3')
          .fromTo(q('.js-next-hint'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8 }, '-=1')
      }
      if (from < 0 && step > 0) tl.progress(1)
    },
    { scope: root, dependencies: [step] },
  )

  return (
    <div ref={root} className="relative h-full w-full overflow-hidden bg-black">
      <p className="js-q invisible absolute inset-x-0 top-1/2 -translate-y-1/2 text-center font-regal text-[4cqw] text-white/90">¿Y ahora qué?</p>
      <p className="js-five invisible absolute inset-x-0 top-1/2 -translate-y-1/2 text-center font-display text-[5.4cqw] uppercase tracking-[0.12em] text-white">
        <Split text="Cinco años después…" by="char" />
      </p>
      <div className="js-next invisible absolute inset-0 flex flex-col items-center justify-center text-center">
        <p className="js-next-kicker font-hud text-[1.1cqw] font-bold uppercase tracking-[0.55em] text-[var(--act-accent)]">Próximo capítulo · 06</p>
        <h2 className="mt-[2.4cqh] font-display text-[7.4cqw] uppercase leading-none">
          <Split text="El final de una era" by="char" itemClassName="text-act-metal" />
        </h2>
        <p className="js-next-hint mt-[4cqh] font-hud text-[0.9cqw] font-bold uppercase tracking-[0.4em] text-white/45">Espacio para cerrar el capítulo</p>
      </div>
    </div>
  )
}
