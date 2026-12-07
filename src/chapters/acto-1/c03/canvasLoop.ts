import { gsap } from 'gsap'
import { useEffect, useLayoutEffect, useRef, type RefObject } from 'react'
import { settings } from '../../../engine/settings'

/* ═══════════════════════════════════════════════════════════════
   Bucle de dibujo para simulaciones Canvas 2D del Capítulo 03.
   - Pixel ratio limitado (1.25) para laptops convencionales.
   - Se congela con la pausa global (P) y usa el ticker de GSAP.
   - `frame` siempre es la versión más reciente (sin reiniciar el bucle).
   ═══════════════════════════════════════════════════════════════ */

export type Frame = (ctx: CanvasRenderingContext2D, w: number, h: number, dt: number, time: number) => void

export const MAX_DPR = 1.25

export function useCanvasLoop(canvasRef: RefObject<HTMLCanvasElement | null>, frame: Frame) {
  const frameRef = useRef(frame)
  useLayoutEffect(() => {
    frameRef.current = frame
  })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR)
    let w = 1
    let h = 1
    const resize = () => {
      w = canvas.clientWidth || 1
      h = canvas.clientHeight || 1
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
    }
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    resize()

    let time = 0
    const tick = (_t: number, deltaMs: number) => {
      if (settings.get().paused) return
      const dt = Math.min(deltaMs / 1000, 0.05)
      time += dt
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      frameRef.current(ctx, w, h, dt, time)
    }
    gsap.ticker.add(tick)
    return () => {
      gsap.ticker.remove(tick)
      ro.disconnect()
    }
  }, [canvasRef])
}

/** Halo radial pre-renderizado (se dibuja con drawImage, mucho más barato que gradientes por fotograma). */
export function makeGlow(rgb: string, size = 128, core = 0.9): HTMLCanvasElement {
  const c = document.createElement('canvas')
  c.width = c.height = size
  const g = c.getContext('2d')!
  const r = size / 2
  const grad = g.createRadialGradient(r, r, 0, r, r, r)
  grad.addColorStop(0, `rgba(${rgb},${core})`)
  grad.addColorStop(0.25, `rgba(${rgb},${core * 0.4})`)
  grad.addColorStop(1, `rgba(${rgb},0)`)
  g.fillStyle = grad
  g.fillRect(0, 0, size, size)
  return c
}

/** Posición del puntero relativa a un elemento, en píxeles CSS. */
export function localPoint(el: Element, e: { clientX: number; clientY: number }) {
  const b = el.getBoundingClientRect()
  return { x: e.clientX - b.left, y: e.clientY - b.top, w: b.width, h: b.height }
}
