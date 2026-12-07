import { useRef } from 'react'
import { useCanvasLoop } from '../../acto-1/c03/canvasLoop'
import type { SonarCtl } from './oceanModel'

/* ═══════════════════════════════════════════════════════════════
   Sonar · pantalla de sonar en Canvas 2D (reutilizable).
   Barrido circular; `ctl.contacts` contactos que parpadean al pasar
   el barrido; con `ctl.unknown` se marcan como señales desconocidas.
   Representación conceptual.
   ═══════════════════════════════════════════════════════════════ */

const CONTACTS = Array.from({ length: 9 }, (_, i) => ({ a: (i * 2.4 + 0.6) % (Math.PI * 2), r: 0.35 + ((i * 37) % 55) / 100 }))

export function Sonar({ ctl, className = '' }: { ctl: SonarCtl; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useCanvasLoop(ref, (ctx, w, h, _dt, time) => {
    ctx.clearRect(0, 0, w, h)
    const cx = w / 2
    const cy = h / 2
    const R = Math.min(w, h) * 0.46
    ctx.fillStyle = 'rgba(0,20,24,0.85)'
    ctx.beginPath()
    ctx.arc(cx, cy, R, 0, Math.PI * 2)
    ctx.fill()
    ctx.strokeStyle = 'rgba(47,216,200,0.3)'
    ctx.lineWidth = 1
    for (let k = 1; k <= 4; k++) {
      ctx.beginPath()
      ctx.arc(cx, cy, (R * k) / 4, 0, Math.PI * 2)
      ctx.stroke()
    }
    ctx.beginPath()
    ctx.moveTo(cx - R, cy)
    ctx.lineTo(cx + R, cy)
    ctx.moveTo(cx, cy - R)
    ctx.lineTo(cx, cy + R)
    ctx.stroke()
    const sweep = (time * 1.4) % (Math.PI * 2)
    for (let k = 0; k < 30; k++) {
      ctx.strokeStyle = `rgba(47,216,200,${0.35 * (1 - k / 30)})`
      ctx.beginPath()
      ctx.moveTo(cx, cy)
      ctx.lineTo(cx + Math.cos(sweep - k * 0.02) * R, cy + Math.sin(sweep - k * 0.02) * R)
      ctx.stroke()
    }
    const n = Math.min(CONTACTS.length, Math.round(ctl.contacts))
    for (let i = 0; i < n; i++) {
      const c = CONTACTS[i]
      const since = (sweep - c.a + Math.PI * 2) % (Math.PI * 2)
      const a = Math.max(0.25, 1 - since / 3)
      ctx.fillStyle = ctl.unknown ? `rgba(255,90,90,${a})` : `rgba(160,255,240,${a})`
      ctx.beginPath()
      ctx.arc(cx + Math.cos(c.a) * c.r * R, cy + Math.sin(c.a) * c.r * R, 5, 0, Math.PI * 2)
      ctx.fill()
      if (ctl.unknown) {
        ctx.fillStyle = `rgba(255,140,140,${a})`
        ctx.font = `bold ${Math.round(R * 0.06)}px Rajdhani, sans-serif`
        ctx.fillText('?', cx + Math.cos(c.a) * c.r * R + 8, cy + Math.sin(c.a) * c.r * R - 6)
      }
    }
    ctx.fillStyle = '#C8FFF6'
    ctx.beginPath()
    ctx.arc(cx, cy, 4, 0, Math.PI * 2)
    ctx.fill()
  })
  return <canvas ref={ref} className={`${/\b(absolute|fixed)\b/.test(className) ? '' : 'relative'} ${className}`} />
}
