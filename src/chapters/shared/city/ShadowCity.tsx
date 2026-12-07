import { useRef } from 'react'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { useCanvasLoop } from '../../acto-1/c03/canvasLoop'
import { TOWER, WORLD } from '../../acto-1/c02/battleData'
import { drawCity } from '../../acto-1/c02/cityMap'

/* ═══════════════════════════════════════════════════════════════
   ShadowCity · Manhattan del Capítulo 02 cubierta por sombras
   (reutilizable). `ctl.shadow` 0–1 extiende una oscuridad con borde
   irregular desde el centro: las luces de los edificios se apagan y
   las personas quedan como sombras. Al bajar `shadow`, todo vuelve.
   Optimización: la ciudad se pinta una vez en un lienzo auxiliar;
   por fotograma solo se dibujan la sombra, luces y personas (Canvas
   2D, DPR ≤ 1.25, pausa con P, menos elementos con movimiento reducido).
   ═══════════════════════════════════════════════════════════════ */

export interface ShadowCtl {
  /** Extensión de la oscuridad 0–1. */
  shadow: number
  /** Centro de la oscuridad en coordenadas de mundo (por defecto, la torre). */
  cx?: number
  cy?: number
}

interface Pt {
  x: number
  y: number
  p: number
}

export function ShadowCity({ ctl, className = '' }: { ctl: ShadowCtl; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const cache = useRef<{ city: HTMLCanvasElement | null; lights: Pt[]; people: Pt[]; shown: number }>({ city: null, lights: [], people: [], shown: 0 })
  useCanvasLoop(ref, (ctx, w, h, dt, time) => {
    const c = cache.current
    if (!c.city) {
      const off = document.createElement('canvas')
      off.width = WORLD.w
      off.height = WORLD.h
      drawCity(off.getContext('2d')!, { tactical: false })
      c.city = off
      const lite = prefersReducedMotion()
      const rnd = (i: number, k: number) => Math.abs(Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1
      const onIsland = (x: number, y: number) => {
        // Aproximación: franja girada alrededor de la torre (como el mapa del Capítulo 02)
        const t = (29 * Math.PI) / 180
        const dx = x - TOWER.x
        const dy = y - TOWER.y
        const lx = dx * Math.cos(-t) - dy * Math.sin(-t)
        return lx > -320 && lx < 310
      }
      for (let i = 0; c.lights.length < (lite ? 220 : 520) && i < 4000; i++) {
        const x = rnd(i, 1) * WORLD.w
        const y = rnd(i, 2) * WORLD.h
        if (onIsland(x, y)) c.lights.push({ x, y, p: rnd(i, 3) * 6 })
      }
      for (let i = 0; c.people.length < (lite ? 60 : 140) && i < 4000; i++) {
        const x = rnd(i, 5) * WORLD.w
        const y = rnd(i, 6) * WORLD.h
        if (onIsland(x, y)) c.people.push({ x, y, p: rnd(i, 7) * 6 })
      }
    }
    c.shown += (ctl.shadow - c.shown) * Math.min(1, dt * 0.8)
    const S = c.shown
    // Encaje tipo "cover"
    const sc = Math.max(w / WORLD.w, h / WORLD.h)
    const ox = (w - WORLD.w * sc) / 2
    const oy = (h - WORLD.h * sc) / 2
    ctx.clearRect(0, 0, w, h)
    ctx.save()
    ctx.translate(ox, oy)
    ctx.scale(sc, sc)
    ctx.drawImage(c.city, 0, 0)
    const cx = ctl.cx ?? TOWER.x
    const cy = ctl.cy ?? TOWER.y
    const R = S * 1100
    const inside = (x: number, y: number) => {
      const a = Math.atan2(y - cy, x - cx)
      const n = 1 + 0.12 * Math.sin(a * 6 + time * 0.8) + 0.06 * Math.sin(a * 13 - time * 1.4)
      return Math.hypot(x - cx, y - cy) < R * n
    }
    // Luces de los edificios (se apagan dentro de la sombra)
    for (const l of c.lights) {
      if (S > 0.001 && inside(l.x, l.y)) continue
      ctx.fillStyle = `rgba(255,214,140,${0.35 + 0.35 * Math.abs(Math.sin(time * 0.6 + l.p))})`
      ctx.fillRect(l.x, l.y, 3, 3)
    }
    // Oscuridad con borde irregular
    if (S > 0.001) {
      ctx.fillStyle = 'rgba(2,2,4,0.86)'
      ctx.beginPath()
      for (let a = 0; a <= Math.PI * 2 + 0.01; a += 0.08) {
        const n = 1 + 0.12 * Math.sin(a * 6 + time * 0.8) + 0.06 * Math.sin(a * 13 - time * 1.4)
        const x = cx + Math.cos(a) * R * n
        const y = cy + Math.sin(a) * R * n
        if (a === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      }
      ctx.closePath()
      ctx.fill()
    }
    // Personas: puntos de luz fuera, siluetas de sombra dentro
    for (const p of c.people) {
      const dark = S > 0.001 && inside(p.x, p.y)
      if (dark) {
        ctx.fillStyle = 'rgba(70,70,84,0.85)'
        ctx.beginPath()
        ctx.ellipse(p.x, p.y, 3, 7, 0, 0, Math.PI * 2)
        ctx.fill()
      } else {
        ctx.fillStyle = 'rgba(160,210,255,0.8)'
        ctx.beginPath()
        ctx.arc(p.x, p.y, 2.2, 0, Math.PI * 2)
        ctx.fill()
      }
    }
    ctx.restore()
  })
  return <canvas ref={ref} className={`${/\b(absolute|fixed)\b/.test(className) ? '' : 'relative'} ${className}`} />
}
