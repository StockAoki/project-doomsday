import { useLayoutEffect, useRef, type RefObject } from 'react'
import { revealBlock } from '../../animations/presets'
import { setAtmosphere, type AtmosphereState } from '../../engine/atmosphere'
import type { BlockAnimation } from '../../types/presentation'

/**
 * Revelación por pasos dentro de un componente de escena.
 *
 * Marca los elementos con `data-at="<paso>"` (y opcionalmente `data-fx`,
 * `data-delay`) y la clase `reveal-block`. Cuando `step` alcanza ese paso,
 * el elemento aparece con el preset GSAP indicado.
 *
 * Devuelve el paso anterior (útil para saber si se está entrando a la escena).
 */
export function useStepReveal(
  scope: RefObject<HTMLElement | null>,
  step: number,
  opts: { baseDelay?: number; stagger?: number } = {},
) {
  const prev = useRef(-1)
  const { baseDelay = 0.45, stagger = 0.12 } = opts

  // Reinicio al desmontar (StrictMode y reinicio de escena)
  useLayoutEffect(
    () => () => {
      prev.current = -1
    },
    [],
  )

  useLayoutEffect(() => {
    const root = scope.current
    if (!root) return
    const from = prev.current
    if (step <= from) {
      prev.current = step
      return
    }
    const entering = from < 0
    let order = 0
    root.querySelectorAll<HTMLElement>('[data-at]').forEach((el) => {
      const at = Number(el.dataset.at)
      if (at <= from || at > step) return
      const extra = el.dataset.delay !== undefined ? Number(el.dataset.delay) : order * stagger
      revealBlock(el, (el.dataset.fx as BlockAnimation | undefined) ?? 'rise', (entering ? baseDelay : 0.05) + extra)
      order++
    })
    prev.current = step
  }, [scope, step, baseDelay, stagger])

  return prev
}

/**
 * Cambia la atmósfera desde un componente de escena. Se difiere un tick para
 * que no lo pise el ajuste de atmósfera que el motor aplica al entrar a la escena.
 */
export function deferAtmosphere(patch: Partial<AtmosphereState>) {
  window.setTimeout(() => setAtmosphere(patch), 0)
}

/**
 * Referencia al último paso procesado por un componente, reiniciada a -1 al
 * desmontar (StrictMode, tecla R). Declárala ANTES de useGSAP.
 */
export function usePrevStep() {
  const ref = useRef(-1)
  useLayoutEffect(
    () => () => {
      ref.current = -1
    },
    [],
  )
  return ref
}
