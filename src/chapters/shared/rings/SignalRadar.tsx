import { useRef, useState } from 'react'
import { useCanvasLoop } from '../../acto-1/c03/canvasLoop'
import type { RadarCtl } from './ringsModel'

/* ═══════════════════════════════════════════════════════════════
   SignalRadar · radar cósmico de la señal de los diez anillos.
   La señal sale de la Tierra hacia un destino DESCONOCIDO: el radar
   nunca identifica a quién va dirigida (la película no lo revela).
   `ctl.range` (0–1) indica hasta dónde se ha rastreado; `ctl.boost`
   intensifica los pulsos. Canvas 2D, DPR ≤ 1.25, se pausa con P.
   Representación conceptual (no es un mapa real).
   ═══════════════════════════════════════════════════════════════ */

/** Dirección de la señal (radianes, 0 = derecha). */
const DIR = -0.62

export function SignalRadar({ ctl, className = '', color = '#F2B53A' }: { ctl: RadarCtl; className?: string; color?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const [stars] = useState(() => Array.from({ length: 120 }, (_, i) => ({ a: (i * 2.399) % (Math.PI * 2), r: ((i * 73) % 100) / 100, s: 0.4 + ((i * 31) % 10) / 10 })))
  const pulses = useRef<{ r: number }[]>([])
  const acc = useRef(0)
  const shown = useRef(ctl.range)
  useCanvasLoop(ref, (ctx, w, h, dt, time) => {
    ctx.clearRect(0, 0, w, h)
    const cx = w / 2
    const cy = h / 2
    const R = Math.min(w, h) * 0.46
    shown.current += (ctl.range - shown.current) * Math.min(1, dt * 2)
    const range = shown.current

    // Estrellas
    for (const s of stars) {
      ctx.fillStyle = `rgba(200,220,255,${0.15 + 0.25 * Math.abs(Math.sin(time * 0.6 + s.a * 3))})`
      ctx.fillRect(cx + Math.cos(s.a) * s.r * R * 1.1, cy + Math.sin(s.a) * s.r * R * 1.1, s.s, s.s)
    }
    // Anillos y ejes
    ctx.strokeStyle = 'rgba(120,180,255,0.22)'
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

    // Barrido
    const sweep = time * 0.9
    for (let k = 0; k < 24; k++) {
      ctx.strokeStyle = `rgba(90,170,255,${0.22 * (1 - k / 24)})`
      ctx.beginPath()
      ctx.moveTo(cx, cy)
      ctx.lineTo(cx + Math.cos(sweep - k * 0.02) * R, cy + Math.sin(sweep - k * 0.02) * R)
      ctx.stroke()
    }

    // Pulsos de la señal hacia el destino desconocido
    acc.current += dt * (0.9 + ctl.boost * 1.5)
    if (acc.current > 1) {
      acc.current = 0
      pulses.current.push({ r: 0 })
    }
    const maxR = R * (0.25 + range * 0.85)
    ctx.lineWidth = 3
    pulses.current = pulses.current.filter((p) => {
      p.r += dt * R * 0.32
      const a = Math.max(0, 1 - p.r / maxR)
      ctx.strokeStyle = color
      ctx.globalAlpha = a * (0.7 + ctl.boost * 0.3)
      ctx.beginPath()
      ctx.arc(cx, cy, p.r, DIR - 0.32, DIR + 0.32)
      ctx.stroke()
      ctx.globalAlpha = 1
      return p.r < maxR
    })

    // Haz rastreado
    ctx.setLineDash([6, 8])
    ctx.strokeStyle = color
    ctx.globalAlpha = 0.6
    ctx.lineWidth = 1.5
    ctx.beginPath()
    ctx.moveTo(cx, cy)
    ctx.lineTo(cx + Math.cos(DIR) * maxR, cy + Math.sin(DIR) * maxR)
    ctx.stroke()
    ctx.setLineDash([])
    ctx.globalAlpha = 1

    // Origen (la Tierra)
    ctx.fillStyle = '#7FC4FF'
    ctx.shadowColor = '#7FC4FF'
    ctx.shadowBlur = 16
    ctx.beginPath()
    ctx.arc(cx, cy, 6, 0, Math.PI * 2)
    ctx.fill()
    ctx.shadowBlur = 0

    // Destino desconocido: fuera del alcance del radar
    const tx = cx + Math.cos(DIR) * R * 1.02
    const ty = cy + Math.sin(DIR) * R * 1.02
    ctx.globalAlpha = 0.35 + 0.35 * Math.abs(Math.sin(time * 2)) * range
    ctx.strokeStyle = '#F87171'
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.arc(tx, ty, 14 + Math.sin(time * 3) * 2, 0, Math.PI * 2)
    ctx.stroke()
    ctx.fillStyle = '#F87171'
    ctx.font = `bold ${Math.round(R * 0.07)}px Rajdhani, sans-serif`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText('?', tx, ty)
    ctx.globalAlpha = 1
  })
  return <canvas ref={ref} className={`${/\b(absolute|fixed)\b/.test(className) ? '' : 'relative'} ${className}`} />
}
