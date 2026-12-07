import { useLayoutEffect, useRef } from 'react'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { useCanvasLoop } from '../../acto-1/c03/canvasLoop'
import { type Facet, FACETS } from './sentryModel'

/* ═══════════════════════════════════════════════════════════════
   SentryFacets · lienzo de las tres facetas de Bob (reutilizable).
   `facet` cambia de verdad la iluminación, la paleta, las partículas,
   la composición (la figura flota o se encoge) y la animación:
   · bob: luz gris tenue, polvo lento, figura de pie.
   · sentry: luz dorada, chispas que ascienden, halo, figura flotando.
   · void: los colores se apagan, sombras que se expanden y ondulan.
   Las transiciones se interpolan. Canvas 2D (DPR ≤ 1.25, pausa con
   P); con movimiento reducido las partículas no se desplazan.
   ═══════════════════════════════════════════════════════════════ */

interface Mote {
  x: number
  y: number
  s: number
  v: number
  a: number
}

type RGB = [number, number, number]
const mixC = (a: RGB, b: RGB, t: number): RGB => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]
const rgba = (c: RGB, a: number) => `rgba(${Math.round(c[0])},${Math.round(c[1])},${Math.round(c[2])},${a})`

export function SentryFacets({ facet, className = '', figure = true }: { facet: Facet; className?: string; figure?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const facetRef = useRef(facet)
  useLayoutEffect(() => {
    facetRef.current = facet
  })
  const st = useRef<{ w: Record<Facet, number>; motes: Mote[] | null; reduced: boolean }>({ w: { bob: 1, sentry: 0, void: 0 }, motes: null, reduced: false })
  useCanvasLoop(ref, (ctx, w, h, dt, time) => {
    const s = st.current
    if (!s.motes) {
      s.reduced = prefersReducedMotion()
      s.motes = Array.from({ length: s.reduced ? 90 : 220 }, (_, i) => ({ x: ((i * 61) % 100) / 100, y: ((i * 37) % 100) / 100, s: 0.6 + ((i * 13) % 10) / 6, v: 0.02 + ((i * 7) % 10) / 120, a: (i * 2.39) % (Math.PI * 2) }))
    }
    const k = Math.min(1, dt * 1.6)
    for (const f of ['bob', 'sentry', 'void'] as Facet[]) s.w[f] += ((f === facetRef.current ? 1 : 0) - s.w[f]) * k
    const W = s.w
    const blend = (key: 'top' | 'bottom' | 'particle' | 'glow'): RGB => {
      const b = FACETS.bob[key]
      return mixC(mixC(b, FACETS.sentry[key], W.sentry), FACETS.void[key], W.void)
    }
    // Fondo
    const g = ctx.createLinearGradient(0, 0, 0, h)
    g.addColorStop(0, rgba(blend('top'), 1))
    g.addColorStop(1, rgba(blend('bottom'), 1))
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    const cx = w / 2
    const floatY = -h * 0.06 * W.sentry + Math.sin(time * 1.2) * h * 0.008 * W.sentry
    const cy = h * 0.55 + floatY
    // Halo dorado
    if (W.sentry > 0.01) {
      const hg = ctx.createRadialGradient(cx, cy - h * 0.1, 0, cx, cy - h * 0.1, h * 0.55)
      hg.addColorStop(0, `rgba(255,214,120,${0.55 * W.sentry})`)
      hg.addColorStop(1, 'rgba(255,214,120,0)')
      ctx.fillStyle = hg
      ctx.fillRect(0, 0, w, h)
    }
    // Sombras que se expanden (The Void)
    if (W.void > 0.01) {
      ctx.fillStyle = `rgba(0,0,0,${0.75 * W.void})`
      ctx.beginPath()
      const R = Math.max(w, h) * (0.25 + 0.5 * W.void)
      for (let a = 0; a <= Math.PI * 2 + 0.01; a += 0.12) {
        const n = 1 + 0.14 * Math.sin(a * 5 + time * 1.3) + 0.08 * Math.sin(a * 11 - time * 2.1)
        const r = R * n
        if (a === 0) ctx.moveTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r * 0.8)
        else ctx.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r * 0.8)
      }
      ctx.closePath()
      ctx.fill()
    }
    // Partículas
    const pc = blend('particle')
    const rise = 0.4 + 1.6 * W.sentry - 0.6 * W.void
    for (const m of s.motes) {
      if (!s.reduced) {
        m.y -= m.v * dt * rise * 0.5
        m.x += Math.sin(time * 0.7 + m.a) * dt * 0.006 * (1 + W.void * 3)
        if (m.y < -0.02) m.y = 1.02
        if (m.y > 1.02) m.y = -0.02
      }
      const al = (0.25 + 0.55 * Math.abs(Math.sin(time + m.a))) * (0.5 + 0.5 * W.sentry + 0.3 * W.void)
      ctx.fillStyle = rgba(pc, al)
      ctx.beginPath()
      ctx.arc(m.x * w, m.y * h, m.s * (1 + W.sentry * 0.6 + W.void * 1.2), 0, Math.PI * 2)
      ctx.fill()
    }
    // Figura
    if (figure) {
      const sc = h / 300
      const wob = W.void * Math.sin(time * 6) * 3
      ctx.save()
      ctx.translate(cx + wob, cy)
      ctx.scale(sc * (1 + W.void * 0.25), sc * (1 + W.void * 0.25))
      const fc = mixC(mixC([200, 204, 212], [255, 236, 180], W.sentry), [8, 8, 10], W.void)
      ctx.fillStyle = rgba(fc, 1)
      if (W.sentry > 0.05) {
        ctx.shadowColor = `rgba(255,200,58,${W.sentry})`
        ctx.shadowBlur = 30 * W.sentry
      }
      ctx.beginPath()
      ctx.arc(0, -78, 14, 0, Math.PI * 2)
      ctx.fill()
      ctx.beginPath()
      ctx.moveTo(-22, -58)
      ctx.quadraticCurveTo(0, -66, 22, -58)
      ctx.lineTo(26 + W.sentry * 10, 10)
      ctx.lineTo(14, 12)
      ctx.lineTo(12, 80)
      ctx.lineTo(2, 80)
      ctx.lineTo(0, 24)
      ctx.lineTo(-2, 80)
      ctx.lineTo(-12, 80)
      ctx.lineTo(-14, 12)
      ctx.lineTo(-26 - W.sentry * 10, 10)
      ctx.closePath()
      ctx.fill()
      ctx.shadowBlur = 0
      // Símbolo (Sentry): estrella dorada en el pecho, diseño propio
      if (W.sentry > 0.05) {
        ctx.fillStyle = `rgba(255,200,58,${W.sentry})`
        ctx.beginPath()
        for (let i = 0; i < 10; i++) {
          const r = i % 2 ? 4 : 9
          const a = (i / 10) * Math.PI * 2 - Math.PI / 2
          ctx.lineTo(Math.cos(a) * r, -36 + Math.sin(a) * r)
        }
        ctx.closePath()
        ctx.fill()
      }
      ctx.restore()
    }
    ctx.globalAlpha = 1
  })
  return <canvas ref={ref} className={`${/\b(absolute|fixed)\b/.test(className) ? '' : 'relative'} ${className}`} />
}
