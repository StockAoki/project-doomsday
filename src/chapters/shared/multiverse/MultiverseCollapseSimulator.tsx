import { useEffect, useMemo, useRef, useState } from 'react'
import { audio } from '../../../engine/audio'
import { Corners } from '../../../scenes/kit/Kit'
import { makeGlow, useCanvasLoop } from '../../acto-1/c03/canvasLoop'
import { OriginTag } from '../doom/OriginTag'
import { type CollapseModel, createCollapse, resetCollapse, statsOf, stepCollapse, triggerChain, triggerSingle, type UState } from './collapseModel'

/* ═══════════════════════════════════════════════════════════════
   MultiverseCollapseSimulator (reutilizable) · Capítulo 18.
   Red conceptual de universos (Canvas 2D): fronteras dimensionales,
   curvas de energía entre universos, partículas, alertas temporales,
   universos que pierden su brillo y colisiones.
   Controles: incursión aislada · múltiples incursiones · reiniciar.
   SIMULACIÓN EDUCATIVA: los parámetros son ficticios y no explican
   el mecanismo real de la reacción en cadena de Doomsday.
   Props: model (externo, para escenas guiadas), controls, compact,
   onRun(mode), className. Con `model` externo la escena puede llamar
   a triggerChain / dim (ver collapseModel.ts).
   ═══════════════════════════════════════════════════════════════ */

const RGB: Record<UState, string> = { stable: '79,224,180', warning: '255,170,60', colliding: '255,74,58', lost: '120,124,140' }

export function MultiverseCollapseSimulator({
  model,
  controls = true,
  compact = false,
  onRun,
  className = '',
}: {
  model?: CollapseModel
  controls?: boolean
  compact?: boolean
  onRun?: (mode: 'single' | 'chain') => void
  className?: string
}) {
  const own = useMemo(() => (model ? null : createCollapse()), [model])
  const m = model ?? own!
  const canvas = useRef<HTMLCanvasElement>(null)
  const glows = useMemo(() => Object.fromEntries((Object.keys(RGB) as UState[]).map((k) => [k, makeGlow(RGB[k], 128, 0.9)])) as Record<UState, HTMLCanvasElement>, [])
  const [stats, setStats] = useState(() => statsOf(m))
  const [log, setLog] = useState(() => [...m.log])
  const [info, setInfo] = useState<'single' | 'chain'>('single')

  useEffect(() => {
    const id = window.setInterval(() => {
      setStats(statsOf(m))
      setLog([...m.log])
    }, 220)
    return () => window.clearInterval(id)
  }, [m])

  useCanvasLoop(canvas, (ctx, w, h, dt, time) => {
    stepCollapse(m, dt)
    ctx.clearRect(0, 0, w, h)
    const dim = 1 - m.dim
    const px = (x: number) => x * w
    const py = (y: number) => y * h
    const pos = (i: number) => {
      const a = m.u[i]
      if (a.partner === null || !a.pull) return [px(a.x), py(a.y)] as const
      const b = m.u[a.partner]
      return [px(a.x + (b.x - a.x) * a.pull), py(a.y + (b.y - a.y) * a.pull)] as const
    }
    const unit = Math.min(w / m.aspect, h)

    // Curvas de energía entre universos + partículas que viajan por ellas.
    ctx.lineWidth = 1
    for (let i = 0; i < m.links.length; i++) {
      const [a, b] = m.links[i]
      const A = m.u[a]
      const B = m.u[b]
      if (A.state === 'lost' && B.state === 'lost') continue
      const [ax, ay] = pos(a)
      const [bx, by] = pos(b)
      const mx = (ax + bx) / 2 + (ay - by) * 0.18
      const my = (ay + by) / 2 + (bx - ax) * 0.18
      const hot = A.state === 'colliding' || B.state === 'colliding'
      const lost = A.state === 'lost' || B.state === 'lost'
      ctx.globalAlpha = (lost ? 0.08 : hot ? 0.55 : 0.18) * dim
      ctx.strokeStyle = hot ? '#FF4A3A' : '#4FE0B4'
      ctx.beginPath()
      ctx.moveTo(ax, ay)
      ctx.quadraticCurveTo(mx, my, bx, by)
      ctx.stroke()
      if (!lost) {
        const s = (time * (hot ? 0.9 : 0.25) + A.seed + i * 0.13) % 1
        const qx = (1 - s) * (1 - s) * ax + 2 * (1 - s) * s * mx + s * s * bx
        const qy = (1 - s) * (1 - s) * ay + 2 * (1 - s) * s * my + s * s * by
        ctx.globalAlpha = 0.85 * dim
        ctx.fillStyle = hot ? '#FFB0A0' : '#B8FFE8'
        ctx.fillRect(qx - 1, qy - 1, 2, 2)
      }
    }
    ctx.globalAlpha = 1

    // Universos: frontera dimensional (anillo), halo y núcleo.
    for (const a of m.u) {
      const [x, y] = pos(a.id)
      const r = a.r * unit
      const lost = a.state === 'lost'
      const wob = a.state === 'colliding' ? Math.sin(time * 30 + a.seed * 10) * 1.5 : 0
      ctx.globalAlpha = (lost ? 0.25 : 0.25 + a.light * 0.75) * dim
      const g = r * (lost ? 2.2 : 4.2)
      ctx.globalCompositeOperation = 'lighter'
      if (!lost) ctx.drawImage(glows[a.state], x - g + wob, y - g, g * 2, g * 2)
      ctx.globalCompositeOperation = 'source-over'
      ctx.strokeStyle = `rgb(${RGB[a.state]})`
      ctx.setLineDash(lost ? [2, 5] : [4, 4])
      ctx.lineDashOffset = -time * 8
      ctx.beginPath()
      ctx.arc(x + wob, y, r * 1.9, 0, Math.PI * 2)
      ctx.stroke()
      ctx.setLineDash([])
      ctx.fillStyle = lost ? '#2a2c34' : `rgb(${RGB[a.state]})`
      ctx.beginPath()
      ctx.arc(x + wob, y, r * (lost ? 0.6 : 0.75), 0, Math.PI * 2)
      ctx.fill()
      if (lost) {
        // Fragmentos del universo perdido.
        ctx.strokeStyle = 'rgba(160,164,180,0.5)'
        for (let k = 0; k < 4; k++) {
          const ang = a.seed * 6 + k * 1.7
          ctx.beginPath()
          ctx.moveTo(x + Math.cos(ang) * r * 0.8, y + Math.sin(ang) * r * 0.8)
          ctx.lineTo(x + Math.cos(ang) * r * 1.6, y + Math.sin(ang) * r * 1.6)
          ctx.stroke()
        }
      }
    }
    ctx.globalAlpha = 1

    // Colisiones: grietas y destellos.
    for (const f of m.flashes) {
      const x = px(f.x)
      const y = py(f.y)
      const k = f.age / 1.4
      ctx.globalAlpha = (1 - k) * dim
      ctx.strokeStyle = '#FFD0C0'
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.arc(x, y, unit * (0.02 + k * 0.12), 0, Math.PI * 2)
      ctx.stroke()
      ctx.globalCompositeOperation = 'lighter'
      const g = unit * 0.09 * (1 - k * 0.5)
      ctx.drawImage(glows.colliding, x - g, y - g, g * 2, g * 2)
      ctx.globalCompositeOperation = 'source-over'
    }
    ctx.globalAlpha = 1
    ctx.lineWidth = 1
  })

  const run = (mode: 'single' | 'chain') => {
    if (mode === 'single') triggerSingle(m)
    else triggerChain(m)
    setInfo(mode)
    audio.sfx(mode === 'chain' ? 'alarm' : 'impact')
    onRun?.(mode)
  }

  const fs = compact ? 'text-[0.7cqw]' : 'text-[0.78cqw]'
  return (
    <div className={`${/\b(absolute|fixed)\b/.test(className) ? '' : 'relative'} flex gap-[1cqw] ${className}`}>
      <div className="relative min-w-0 flex-1 overflow-hidden border border-[#4FE0B4]/25 bg-[#020605]/80">
        <canvas ref={canvas} className="absolute inset-0 h-full w-full" />
        <div className="absolute left-[1%] top-[1.5%] flex items-center gap-[0.5cqw]">
          <OriginTag kind="sim" />
          <span className="font-mono text-[0.55cqw] uppercase tracking-[0.15em] text-white/45">Red conceptual · universos sin identidad</span>
        </div>
        <Corners size="0.7cqw" className="border-[#4FE0B4]/40" />
      </div>
      {controls && (
        <div className={`flex ${compact ? 'w-[17cqw]' : 'w-[21cqw]'} shrink-0 flex-col gap-[0.8cqh]`}>
          <div className="grid grid-cols-2 gap-[0.4cqw]">
            {(
              [
                ['Estables', stats.stable, '#4FE0B4'],
                ['En alerta', stats.warning, '#FFAA3C'],
                ['Colisionando', stats.colliding, '#FF4A3A'],
                ['Señal perdida', stats.lost, '#9A9CB0'],
              ] as const
            ).map(([k, v, c]) => (
              <div key={k} className="border border-white/10 bg-black/60 px-[0.6cqw] py-[0.4cqh]">
                <p className="font-display text-[1.5cqw] leading-none" style={{ color: c }}>
                  {v}
                </p>
                <p className="font-hud text-[0.6cqw] font-bold uppercase tracking-[0.15em] text-white/55">{k}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-col gap-[0.4cqw]">
            <button type="button" onClick={(e) => (run('single'), e.currentTarget.blur())} className="border border-[#FFAA3C]/70 bg-[#FFAA3C]/10 px-[0.8cqw] py-[0.6cqh] text-left font-hud text-[0.78cqw] font-bold uppercase tracking-[0.15em] text-white hover:bg-[#FFAA3C]/20">
              ◉ Una incursión aislada
            </button>
            <button type="button" onClick={(e) => (run('chain'), e.currentTarget.blur())} className="border border-[#FF4A3A]/70 bg-[#FF4A3A]/10 px-[0.8cqw] py-[0.6cqh] text-left font-hud text-[0.78cqw] font-bold uppercase tracking-[0.15em] text-white hover:bg-[#FF4A3A]/20">
              ◉◉◉ Múltiples incursiones
            </button>
            <button type="button" onClick={(e) => (resetCollapse(m), setStats(statsOf(m)), audio.sfx('select'), e.currentTarget.blur())} className="border border-white/25 px-[0.8cqw] py-[0.5cqh] text-left font-hud text-[0.72cqw] font-bold uppercase tracking-[0.15em] text-white/80 hover:bg-white/10">
              ↺ Reiniciar
            </button>
          </div>
          <div className="border border-white/10 bg-black/55 px-[0.8cqw] py-[0.6cqh]">
            <p className="font-hud text-[0.66cqw] font-bold uppercase tracking-[0.18em]" style={{ color: info === 'single' ? '#FFAA3C' : '#FF4A3A' }}>
              {info === 'single' ? 'Incursión aislada' : 'Múltiples incursiones simultáneas'}
            </p>
            <p className={`mt-[0.3cqh] font-body ${fs} leading-snug text-white/80`}>
              {info === 'single'
                ? 'Dos universos se acercan, su frontera se rompe y colisionan. El resto de la red sigue estable (Capítulo 09).'
                : 'Cada colisión desestabiliza a los universos cercanos y aparecen nuevas colisiones: una reacción en cadena.'}
            </p>
          </div>
          <div className="min-h-0 flex-1 overflow-hidden border border-white/10 bg-black/55 px-[0.8cqw] py-[0.5cqh]">
            <p className="font-mono text-[0.55cqw] uppercase tracking-[0.2em] text-white/45">Alertas temporales · ficticias</p>
            {log.length === 0 && <p className={`mt-[0.4cqh] font-mono ${fs} text-white/40`}>Sin alertas.</p>}
            {log.map((e) => (
              <p key={e.id} className={`mt-[0.3cqh] font-mono ${fs} leading-tight`} style={{ color: e.kind === 'alert' ? '#FF8A7A' : e.kind === 'lost' ? '#B8BAC8' : '#8FE8C8' }}>
                {e.kind === 'alert' ? '▲ ' : e.kind === 'lost' ? '■ ' : '· '}
                {e.text}
              </p>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
