import { gsap } from 'gsap'
import { prefersReducedMotion } from '../hooks/useReducedMotion'
import type { BlockAnimation, SceneTransition } from '../types/presentation'

/* ═══════════════════════════════════════════════════════════════
   Presets de animación cinematográfica.
   Todas las funciones respetan prefers-reduced-motion: en ese caso
   se sustituyen por fundidos cortos sin desplazamiento.
   ═══════════════════════════════════════════════════════════════ */

export const EASE = {
  cine: 'expo.out',
  heavy: 'power4.inOut',
  soft: 'power2.out',
  in: 'power3.in',
} as const

type FromTo = [gsap.TweenVars, gsap.TweenVars]

/** Unidades relativas al escenario, en píxeles. */
const stageWidth = () => Math.min(window.innerWidth, (window.innerHeight * 16) / 9)
const vw = (n: number) => (stageWidth() * n) / 100
const vh = (n: number) => ((stageWidth() * 9) / 16) * n / 100

const HIDDEN = { autoAlpha: 0 }
const SHOWN = { autoAlpha: 1 }

function blockFromTo(anim: BlockAnimation): FromTo {
  switch (anim) {
    case 'fade':
      return [{ ...HIDDEN }, { ...SHOWN, duration: 1.1, ease: EASE.soft }]
    case 'rise':
      return [{ ...HIDDEN, y: vh(2.2) }, { ...SHOWN, y: 0, duration: 1.1, ease: EASE.cine }]
    case 'mask':
      return [
        { ...HIDDEN, clipPath: 'inset(0% 0% 100% 0%)', y: vh(3) },
        { ...SHOWN, clipPath: 'inset(0% 0% 0% 0%)', y: 0, duration: 1.3, ease: EASE.cine, clearProps: 'clipPath' },
      ]
    case 'blur':
      return [
        { ...HIDDEN, filter: 'blur(14px)', scale: 1.04 },
        { ...SHOWN, filter: 'blur(0px)', scale: 1, duration: 1.4, ease: EASE.soft },
      ]
    case 'scale':
      return [{ ...HIDDEN, scale: 0.92 }, { ...SHOWN, scale: 1, duration: 1.2, ease: EASE.cine }]
    case 'slide-left':
      return [{ ...HIDDEN, x: -vw(3) }, { ...SHOWN, x: 0, duration: 1.2, ease: EASE.cine }]
    case 'slide-right':
      return [{ ...HIDDEN, x: vw(3) }, { ...SHOWN, x: 0, duration: 1.2, ease: EASE.cine }]
    case 'glitch':
      return [{ ...HIDDEN, x: 0 }, { ...SHOWN, duration: 0.05 }]
  }
}

/** Revela un bloque de escena. */
export function revealBlock(el: Element, anim: BlockAnimation, delay = 0): gsap.core.Animation {
  if (prefersReducedMotion()) {
    return gsap.fromTo(el, { ...HIDDEN }, { ...SHOWN, duration: 0.4, delay, ease: 'none' })
  }
  if (anim === 'glitch') {
    const tl = gsap.timeline({ delay })
    tl.set(el, { autoAlpha: 1 })
    for (let i = 0; i < 6; i++) {
      tl.to(el, {
        x: gsap.utils.random(-12, 12),
        skewX: gsap.utils.random(-8, 8),
        opacity: gsap.utils.random(0.2, 1),
        duration: 0.05,
        ease: 'none',
      })
    }
    tl.to(el, { x: 0, skewX: 0, opacity: 1, duration: 0.2, ease: EASE.soft })
    return tl
  }
  const [from, to] = blockFromTo(anim)
  return gsap.fromTo(el, from, { ...to, delay })
}

/** Entrada de escena completa. */
export function sceneEnter(el: Element, transition: SceneTransition = 'fade'): gsap.core.Timeline {
  const tl = gsap.timeline()
  if (prefersReducedMotion()) {
    tl.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.35 })
    return tl
  }
  switch (transition) {
    case 'zoom':
      tl.fromTo(el, { autoAlpha: 0, scale: 1.08, filter: 'blur(10px)' }, { autoAlpha: 1, scale: 1, filter: 'blur(0px)', duration: 1.2, ease: EASE.cine })
      break
    case 'slide':
      tl.fromTo(el, { autoAlpha: 0, x: vw(6) }, { autoAlpha: 1, x: 0, duration: 1, ease: EASE.cine })
      break
    case 'flash':
      tl.fromTo(el, { autoAlpha: 0, filter: 'brightness(3)' }, { autoAlpha: 1, filter: 'brightness(1)', duration: 0.9, ease: EASE.soft })
      break
    default:
      tl.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8, ease: EASE.soft })
  }
  return tl
}

/** Salida de escena (dirección: 1 avanzar, -1 retroceder). */
export function sceneExit(el: Element, dir: 1 | -1 = 1): gsap.core.Timeline {
  const tl = gsap.timeline()
  if (prefersReducedMotion()) {
    tl.to(el, { autoAlpha: 0, duration: 0.25 })
    return tl
  }
  tl.to(el, {
    autoAlpha: 0,
    x: -vw(2) * dir,
    filter: 'blur(8px)',
    duration: 0.5,
    ease: EASE.in,
  })
  return tl
}

/** Brillo metálico que recorre un texto `.text-metal`. */
export function metalSheen(el: Element, opts: { repeat?: number; delay?: number } = {}): gsap.core.Tween {
  return gsap.fromTo(
    el,
    { backgroundPosition: '100% 50%' },
    {
      backgroundPosition: '0% 50%',
      duration: 2.6,
      ease: 'power2.inOut',
      delay: opts.delay ?? 0,
      repeat: opts.repeat ?? 0,
      repeatDelay: 4,
    },
  )
}
