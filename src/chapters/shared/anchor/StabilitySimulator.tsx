import { useEffect, useRef, useState } from 'react'
import { audio } from '../../../engine/audio'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { useCanvasLoop } from '../../acto-1/c03/canvasLoop'
import { Source } from '../tva/TvaKit'
import { createStability, phaseOf, setStability, stepStability, type StabilityCtl } from './stability'

/* ═══════════════════════════════════════════════════════════════
   Simulador de estabilidad temporal (SIMULACIÓN EDUCATIVA, reutilizable).
   Una línea temporal trenzada en Canvas 2D: con su ser ancla se
   mantiene firme; sin él, se deshilacha poco a poco desde el futuro;
   con el Time Ripper, se desintegra en segundos.
   · `ctl` opcional: una escena puede guiarlo paso a paso.
   · `controls`: botones para que Fio experimente.
   Porcentajes, años y velocidades son ficticios.
   ═══════════════════════════════════════════════════════════════ */

interface Mote {
  x: number
  y: number
  vx: number
  vy: number
  life: number
}

export interface StabilitySimulatorProps {
  ctl?: StabilityCtl
  className?: string
  controls?: boolean
  allowRipper?: boolean
  /** Nombre de la realidad que se muestra. */
  reality?: string
  /** Nombre del ser ancla (o texto genérico). */
  anchorName?: string
}

const pct = (s: number) => `${Math.round(s * 100)} %`

export function StabilitySimulator({ ctl: external, className = '', controls = true, allowRipper = true, reality = 'Línea temporal', anchorName = 'Ser ancla' }: StabilitySimulatorProps) {
  const [own] = useState(() => createStability())
  const ctl = external ?? own
  const ref = useRef<HTMLCanvasElement>(null)
  const motes = useRef<Mote[]>([])
  const [view, setView] = useState(() => ({ ...ctl }))
  const reduced = prefersReducedMotion()

  useEffect(() => {
    const id = window.setInterval(() => setView({ ...ctl }), 160)
    return () => window.clearInterval(id)
  }, [ctl])

  useCanvasLoop(ref, (g, w, h, dt, time) => {
    stepStability(ctl, dt)
    const s = ctl.stability
    const ph = phaseOf(s, ctl.preserved)
    g.clearRect(0, 0, w, h)
    const x0 = w * 0.06
    const x1 = w * 0.94
    const cy = h * 0.52
    const amp = h * 0.07
    const cut = x0 + (x1 - x0) * Math.max(0, s)
    const fray = 1 - s
    g.lineCap = 'round'
    // Trenzas
    for (let k = 0; k < 3; k++) {
      g.beginPath()
      let started = false
      for (let x = x0; x <= x1; x += 6) {
        const beyond = x > cut
        if (beyond && !started) continue
        const jit = fray * h * 0.05 * Math.sin(x * 0.31 + time * 9 + k * 4) * Math.sin(x * 0.07 + k)
        const y = cy + Math.sin(x * 0.012 + time * 1.3 + k * 2.1) * amp + jit
        if (!started) {
          g.moveTo(x, y)
          started = true
        } else g.lineTo(x, y)
      }
      g.strokeStyle = ph.color
      g.globalAlpha = 0.85
      g.lineWidth = 2.2
      g.stroke()
    }
    // Fantasma de la parte perdida
    if (s < 1) {
      g.setLineDash([4, 10])
      g.globalAlpha = 0.18
      g.strokeStyle = '#ffffff'
      g.lineWidth = 1
      g.beginPath()
      g.moveTo(cut, cy)
      g.lineTo(x1, cy)
      g.stroke()
      g.setLineDash([])
    }
    // Partículas que se desprenden del extremo
    const pool = motes.current
    const spawn = ctl.ripper ? 6 : !ctl.anchor && s > 0.02 && !ctl.preserved ? 1 : 0
    if (!reduced) {
      for (let i = 0; i < spawn; i++) if (pool.length < 220) pool.push({ x: cut + Math.random() * 10, y: cy + (Math.random() - 0.5) * amp * 2, vx: ctl.ripper ? 60 + Math.random() * 120 : 10 + Math.random() * 30, vy: (Math.random() - 0.5) * 40, life: 1 })
    }
    g.fillStyle = ph.color
    for (let i = pool.length - 1; i >= 0; i--) {
      const m = pool[i]
      m.x += m.vx * dt
      m.y += m.vy * dt
      m.life -= dt * 0.7
      if (m.life <= 0) {
        pool.splice(i, 1)
        continue
      }
      g.globalAlpha = m.life * 0.8
      g.fillRect(m.x, m.y, 2, 2)
    }
    // Ser ancla
    const ax = x0 + (x1 - x0) * 0.16
    const ay = cy + Math.sin(ax * 0.012 + time * 1.3) * amp
    g.globalAlpha = 1
    g.beginPath()
    g.arc(ax, ay, h * 0.05, 0, Math.PI * 2)
    if (ctl.anchor) {
      g.fillStyle = '#FFD84A'
      g.shadowColor = '#FFD84A'
      g.shadowBlur = 18
      g.fill()
      g.shadowBlur = 0
    } else {
      g.strokeStyle = '#888'
      g.lineWidth = 2
      g.stroke()
      g.beginPath()
      g.moveTo(ax - h * 0.03, ay - h * 0.03)
      g.lineTo(ax + h * 0.03, ay + h * 0.03)
      g.moveTo(ax + h * 0.03, ay - h * 0.03)
      g.lineTo(ax - h * 0.03, ay + h * 0.03)
      g.stroke()
    }
    // Time Ripper
    if (ctl.ripper) {
      const rx = x1
      for (let r = 0; r < 3; r++) {
        g.beginPath()
        g.strokeStyle = r % 2 ? '#3FA0FF' : '#FF9A3A'
        g.globalAlpha = 0.8
        g.lineWidth = 3
        const a = time * (r % 2 ? -4 : 5)
        g.arc(rx, cy, h * (0.12 + r * 0.06), a, a + Math.PI * 1.3)
        g.stroke()
      }
    }
    // Preservada: pulso
    if (ctl.preserved) {
      const px = x0 + (((time * 0.35) % 1) * (x1 - x0))
      g.globalAlpha = 0.6
      g.fillStyle = '#4CC47A'
      g.beginPath()
      g.arc(px, cy + Math.sin(px * 0.012 + time * 1.3) * amp, h * 0.035, 0, Math.PI * 2)
      g.fill()
    }
    g.globalAlpha = 1
  })

  const ph = phaseOf(view.stability, view.preserved)
  const act = (patch: Partial<StabilityCtl>) => {
    setStability(ctl, patch)
    setView({ ...ctl })
    audio.sfx('select')
  }
  const btn = 'border px-[0.8cqw] py-[0.6cqh] font-mono text-[0.68cqw] uppercase tracking-[0.12em] text-white hover:bg-white/10'
  return (
    <div className={`${/\b(absolute|fixed)\b/.test(className) ? '' : 'relative'} flex flex-col border border-white/15 bg-black/70 ${className}`}>
      <div className="flex items-center justify-between gap-[1cqw] border-b border-white/10 px-[1cqw] py-[0.8cqh]">
        <p className="font-mono text-[0.7cqw] uppercase tracking-[0.2em] text-white/70">{reality}</p>
        <Source kind="sim" />
      </div>
      <div className="relative min-h-0 flex-1">
        <canvas ref={ref} className="absolute inset-0 h-full w-full" />
        <span className="absolute left-[14%] top-[10%] font-mono text-[0.6cqw] uppercase tracking-[0.15em]" style={{ color: view.anchor ? '#FFD84A' : '#888' }}>
          {anchorName}
        </span>
        {view.ripper && <span className="absolute right-[3%] top-[10%] font-mono text-[0.6cqw] uppercase tracking-[0.15em] text-[#FF9A3A]">Time Ripper</span>}
      </div>
      <div className="grid grid-cols-4 gap-[0.6cqw] border-t border-white/10 px-[1cqw] py-[0.8cqh]">
        {[
          ['Estabilidad', pct(view.stability), ph.color],
          ['Estado', ph.label, ph.color],
          ['Tiempo simulado', `${Math.round(view.years)} ${Math.round(view.years) === 1 ? 'año' : 'años'}`, '#fff'],
          ['Ser ancla', view.anchor ? 'Presente' : 'Perdido', view.anchor ? '#FFD84A' : '#aaa'],
        ].map(([k, v, c]) => (
          <div key={k}>
            <p className="font-mono text-[0.55cqw] uppercase tracking-[0.15em] text-white/45">{k}</p>
            <p className="font-display text-[1.3cqw] uppercase leading-none" style={{ color: c }}>
              {v}
            </p>
          </div>
        ))}
      </div>
      {controls && (
        <div className="flex flex-wrap gap-[0.5cqw] border-t border-white/10 px-[1cqw] py-[0.8cqh]">
          <button type="button" className={btn} style={{ borderColor: '#FFD84A88' }} onClick={(e) => (act({ anchor: !ctl.anchor, preserved: false }), e.currentTarget.blur())}>
            {view.anchor ? 'Perder el ser ancla' : 'Devolver el ser ancla (hipotético)'}
          </button>
          {allowRipper && (
            <button type="button" className={btn} style={{ borderColor: view.ripper ? '#FF9A3A' : '#3FA0FF88', background: view.ripper ? 'rgb(255 154 58 / 0.18)' : undefined }} onClick={(e) => (act({ ripper: !ctl.ripper, preserved: false }), e.currentTarget.blur())}>
              {view.ripper ? 'Apagar Time Ripper' : 'Activar Time Ripper'}
            </button>
          )}
          <button type="button" className={btn} style={{ borderColor: 'rgb(255 255 255 / 0.3)' }} onClick={(e) => (act({ speed: ctl.speed > 1 ? 1 : 4 }), e.currentTarget.blur())}>
            Velocidad ×{view.speed > 1 ? '4' : '1'}
          </button>
          <button type="button" className={btn} style={{ borderColor: 'rgb(255 255 255 / 0.3)' }} onClick={(e) => (act({ stability: 1, anchor: true, ripper: false, preserved: false, years: 0, speed: 1 }), e.currentTarget.blur())}>
            Reiniciar
          </button>
        </div>
      )}
    </div>
  )
}
