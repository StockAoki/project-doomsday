import { useRef } from 'react'
import { useCanvasLoop } from '../../acto-1/c03/canvasLoop'
import type { WaterCtl } from './oceanModel'

/* ═══════════════════════════════════════════════════════════════
   WaterLayer · capa submarina en Canvas 2D (reutilizable).
   Degradado de profundidad, rayos de luz que oscilan, partículas en
   suspensión, peces lejanos y siluetas opcionales de guerreros.
   `ctl.light` (1 superficie → 0 abismo), `ctl.sink` (sensación de
   descenso), `ctl.figures` (0–1). DPR ≤ 1.25 y pausa con P.
   ═══════════════════════════════════════════════════════════════ */

interface Mote {
  x: number
  y: number
  s: number
  v: number
}

export function WaterLayer({ ctl, className = '' }: { ctl: WaterCtl; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const motesRef = useRef<Mote[] | null>(null)
  useCanvasLoop(ref, (ctx, w, h, dt, time) => {
    motesRef.current ??= Array.from({ length: 140 }, (_, i) => ({ x: ((i * 61) % 100) / 100, y: ((i * 37) % 100) / 100, s: 0.6 + ((i * 13) % 10) / 7, v: 0.004 + ((i * 7) % 10) / 900 }))
    const L = Math.max(0, Math.min(1, ctl.light))
    // Degradado de profundidad
    const g = ctx.createLinearGradient(0, 0, 0, h)
    g.addColorStop(0, `rgb(${Math.round(8 + 30 * L)},${Math.round(40 + 110 * L)},${Math.round(70 + 110 * L)})`)
    g.addColorStop(1, `rgb(${Math.round(1 + 4 * L)},${Math.round(6 + 30 * L)},${Math.round(12 + 50 * L)})`)
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    // Rayos de luz
    ctx.globalCompositeOperation = 'lighter'
    for (let k = 0; k < 7; k++) {
      const cx = w * (0.1 + k * 0.14) + Math.sin(time * 0.3 + k) * w * 0.03
      const spread = w * (0.04 + (k % 3) * 0.02)
      const rg = ctx.createLinearGradient(0, 0, 0, h * 0.95)
      rg.addColorStop(0, `rgba(190,255,245,${0.16 * L})`)
      rg.addColorStop(1, 'rgba(190,255,245,0)')
      ctx.fillStyle = rg
      ctx.beginPath()
      ctx.moveTo(cx - spread * 0.3, 0)
      ctx.lineTo(cx + spread * 0.3, 0)
      ctx.lineTo(cx + spread * 1.6 + w * 0.05, h * 0.95)
      ctx.lineTo(cx - spread * 1.6 + w * 0.05, h * 0.95)
      ctx.closePath()
      ctx.fill()
    }
    ctx.globalCompositeOperation = 'source-over'
    // Partículas en suspensión
    for (const m of motesRef.current) {
      m.y -= (m.v - ctl.sink * 0.02) * dt * 6
      m.x += Math.sin(time * 0.5 + m.s * 5) * dt * 0.002
      if (m.y < -0.02) m.y = 1.02
      if (m.y > 1.02) m.y = -0.02
      ctx.fillStyle = `rgba(200,255,250,${0.2 + 0.35 * (0.4 + L * 0.6)})`
      ctx.beginPath()
      ctx.arc(m.x * w, m.y * h, m.s, 0, Math.PI * 2)
      ctx.fill()
    }
    // Peces lejanos
    ctx.fillStyle = `rgba(150,220,220,${0.25 + 0.3 * L})`
    for (let k = 0; k < 9; k++) {
      const fx = ((time * (0.015 + k * 0.003) + k * 0.13) % 1.2) - 0.1
      const fy = 0.2 + ((k * 37) % 50) / 100 + Math.sin(time + k) * 0.01
      ctx.beginPath()
      ctx.ellipse(fx * w, fy * h, 7, 2.4, 0, 0, Math.PI * 2)
      ctx.moveTo(fx * w - 7, fy * h)
      ctx.lineTo(fx * w - 12, fy * h - 3)
      ctx.lineTo(fx * w - 12, fy * h + 3)
      ctx.fill()
    }
    // Siluetas de guerreros
    if (ctl.figures > 0.01) {
      ctx.globalAlpha = ctl.figures
      ctx.fillStyle = '#021018'
      for (let k = 0; k < 5; k++) {
        const fx = w * (0.18 + k * 0.16)
        const fy = h * (0.55 + ((k * 7) % 3) * 0.06) + Math.sin(time * 0.8 + k) * 6
        const sc = h / 520
        ctx.save()
        ctx.translate(fx, fy)
        ctx.scale(sc, sc)
        ctx.beginPath()
        ctx.arc(0, -46, 12, 0, Math.PI * 2)
        ctx.moveTo(-16, -30)
        ctx.lineTo(16, -30)
        ctx.lineTo(22, 20)
        ctx.lineTo(10, 60)
        ctx.lineTo(-10, 60)
        ctx.lineTo(-22, 20)
        ctx.closePath()
        ctx.fill()
        ctx.strokeStyle = '#021018'
        ctx.lineWidth = 3
        ctx.beginPath()
        ctx.moveTo(26, -60)
        ctx.lineTo(18, 60)
        ctx.stroke()
        ctx.restore()
      }
      ctx.globalAlpha = 1
    }
  })
  return <canvas ref={ref} className={`${/\b(absolute|fixed)\b/.test(className) ? '' : 'relative'} ${className}`} />
}
