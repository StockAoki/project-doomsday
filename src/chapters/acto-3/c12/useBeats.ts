import { gsap } from 'gsap'
import type { RefObject } from 'react'
import { EASE } from '../../../animations/presets'
import { type StepCtx, useSteps } from '../../acto-1/c06/useSteps'

/**
 * Revelado por pasos basado en `useSteps`: en cada paso `n` alcanzado
 * aparecen los elementos con la clase `js-s<n>` (deben empezar `invisible`).
 * `extra` añade animaciones propias de la escena.
 * Cada paso se construye en su propia sub-línea de tiempo y se encadena
 * en orden: al volver desde la escena siguiente (todos los pasos a la vez)
 * el estado final respeta el orden de los pasos aunque un mismo elemento
 * aparezca en un paso y se oculte en otro.
 */
export function useBeats(root: RefObject<HTMLElement | null>, step: number, extra?: (c: StepCtx) => void, opts: { y?: number; stagger?: number } = {}) {
  useSteps(root, step, (c) => {
    const { q, reduced, from } = c
    for (let n = Math.max(0, from + 1); n <= step; n++) {
      const sub = gsap.timeline({ defaults: { ease: EASE.cine } })
      const els = q(`.js-s${n}`)
      if (els.length) sub.fromTo(els, { autoAlpha: 0, y: reduced ? 0 : (opts.y ?? 14) }, { autoAlpha: 1, y: 0, duration: 0.7, stagger: opts.stagger ?? 0.12 }, 0)
      extra?.({ ...c, tl: sub, reached: (k) => k === n })
      c.tl.add(sub)
    }
  })
}
