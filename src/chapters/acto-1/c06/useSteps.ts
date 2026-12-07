import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { useRef, type RefObject } from 'react'
import { EASE } from '../../../animations/presets'
import { audio } from '../../../engine/audio'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { usePrevStep } from '../../../scenes/kit/useStepReveal'

export interface StepCtx {
  tl: gsap.core.Timeline
  q: (sel: string) => Element[]
  reached: (n: number) => boolean
  reduced: boolean
  from: number
  /** Se está entrando a la escena con pasos ya revelados (volver atrás). */
  instant: boolean
}

/**
 * Coordina las animaciones por pasos de una escena a medida:
 * · una línea de tiempo por ESPACIO, con `reached(n)` para cada paso;
 * · completa la del paso anterior si el presentador avanza rápido;
 * · al volver a la escena (todos los pasos revelados) salta al final.
 * Ambos saltos se hacen sin efectos de sonido (`audio.quietly`): un efecto
 * pendiente no suena tarde ni se apila con el del paso nuevo, y volver atrás
 * no dispara de golpe los de todos los pasos.
 */
export function useSteps(root: RefObject<HTMLElement | null>, step: number, build: (c: StepCtx) => void, opts: { delay?: number } = {}) {
  const prevRef = usePrevStep()
  const runRef = useRef<gsap.core.Timeline | null>(null)
  useGSAP(
    () => {
      const from = prevRef.current
      prevRef.current = step
      const prevTl = runRef.current
      if (prevTl) audio.quietly(() => prevTl.progress(1))
      const reduced = prefersReducedMotion()
      const tl = gsap.timeline({ defaults: { ease: EASE.cine }, delay: from < 0 ? (opts.delay ?? 0.4) : 0 })
      runRef.current = tl
      const instant = from < 0 && step > 0
      const run = () => build({ tl, q: gsap.utils.selector(root), reached: (n) => from < n && step >= n, reduced, from, instant })
      if (instant)
        audio.quietly(() => {
          run()
          tl.progress(1)
        })
      else run()
    },
    { scope: root, dependencies: [step] },
  )
}
