import { useEffect, useMemo, useRef, useState } from 'react'
import { audio } from '../../../engine/audio'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { Corners } from '../../../scenes/kit/Kit'
import { makeGlow, useCanvasLoop } from '../../acto-1/c03/canvasLoop'
import { OriginTag } from '../doom/OriginTag'
import { ASPECT, createRecon, PALETTE, type ReconModel, setStage, settleRecon, STAGES, stepRecon, UNIVERSE_COLORS } from './reconstructionModel'

/* ═══════════════════════════════════════════════════════════════
   MultiverseReconstruction (reutilizable) · Capítulo 19.
   Canvas 2D con ~1100 partículas (500 con movimiento reducido) que
   atraviesan seis etapas: partículas dispersas → materia →
   estrellas → planetas → galaxias → nuevos universos (burbujas).
   Halos pre-renderizados (makeGlow) y modo «lighter» solo para los
   núcleos: barato incluso sin GPU real. Se congela con la pausa (P).
   Controlado (`stage`) o libre (botón «Activar la etapa siguiente»).
   Representación educativa de los cómics: no es un proceso descrito
   paso a paso en las historietas.
   Props: stage, onStage, controls, model, className.
   ═══════════════════════════════════════════════════════════════ */

const hexRgb = (h: string) => `${parseInt(h.slice(1, 3), 16)},${parseInt(h.slice(3, 5), 16)},${parseInt(h.slice(5, 7), 16)}`

export function MultiverseReconstruction({
  stage: stageProp,
  onStage,
  controls = true,
  model,
  className = '',
}: {
  stage?: number
  onStage?: (stage: number) => void
  controls?: boolean
  model?: ReconModel
  className?: string
}) {
  const own = useMemo(() => (model ? null : createRecon(prefersReducedMotion() ? 500 : 1100)), [model])
  const m = model ?? own!
  const [inner, setInner] = useState(0)
  const stage = stageProp ?? inner
  const canvas = useRef<HTMLCanvasElement>(null)
  const glows = useMemo(() => [...PALETTE, ...UNIVERSE_COLORS].map((c) => makeGlow(hexRgb(c), 96, 0.95)), [])
  const first = useRef(true)

  useEffect(() => {
    setStage(m, stage)
    // Al montar en una etapa avanzada (volver a la escena) se muestra el estado final.
    if (first.current) {
      first.current = false
      if (stage > 0) settleRecon(m)
    }
  }, [m, stage])

  useCanvasLoop(canvas, (ctx, w, h, dt) => {
    stepRecon(m, dt)
    ctx.clearRect(0, 0, w, h)
    const unit = Math.min(w / (ASPECT * 2), h / 2) * 0.96
    const cx = w / 2
    const cy = h / 2
    const X = (x: number) => cx + x * unit
    const Y = (y: number) => cy + y * unit
    const s = m.stage
    const t = m.t

    // Burbujas de universos (rim + leve relleno).
    if (s >= 5) {
      m.universes.forEach((u, i) => {
        const col = UNIVERSE_COLORS[i % UNIVERSE_COLORS.length]
        const a = Math.min(1, t * 1.6 - i * 0.08)
        if (a <= 0) return
        ctx.globalAlpha = 0.08 * a
        ctx.fillStyle = col
        ctx.beginPath()
        ctx.arc(X(u.x), Y(u.y), u.r * unit, 0, Math.PI * 2)
        ctx.fill()
        ctx.globalAlpha = 0.7 * a
        ctx.strokeStyle = col
        ctx.lineWidth = 1.2
        ctx.beginPath()
        ctx.arc(X(u.x), Y(u.y), u.r * unit, 0, Math.PI * 2)
        ctx.stroke()
      })
      ctx.globalAlpha = 1
    }

    // Núcleos brillantes: estrellas (2–3), galaxias (4), universos (5).
    ctx.globalCompositeOperation = 'lighter'
    if (s >= 2 && s <= 3) {
      m.clusters.forEach((c, i) => {
        const g = c.r * unit * (1.4 + Math.sin(m.time * 2 + i) * 0.12) * Math.min(1, t * 1.5)
        ctx.globalAlpha = 0.85
        ctx.drawImage(glows[i % 2 ? 3 : 0], X(c.x) - g, Y(c.y) - g, g * 2, g * 2)
      })
    }
    if (s === 4) {
      m.galaxies.forEach((c, i) => {
        const g = c.r * unit * 0.55
        ctx.globalAlpha = 0.8 * Math.min(1, t * 1.5)
        ctx.drawImage(glows[i % 2 ? 3 : 4], X(c.x) - g, Y(c.y) - g, g * 2, g * 2)
      })
    }
    if (s >= 5) {
      m.universes.forEach((u, i) => {
        const g = u.r * unit * 0.5
        ctx.globalAlpha = 0.6 * Math.min(1, t * 1.5)
        ctx.drawImage(glows[PALETTE.length + (i % UNIVERSE_COLORS.length)], X(u.x) - g, Y(u.y) - g, g * 2, g * 2)
      })
    }
    ctx.globalAlpha = 1

    // Partículas (rectángulos de 1–2 px, coloreados).
    const size = s >= 2 ? 1.6 : 1.3
    for (let i = 0; i < m.p.length; i++) {
      const q = m.p[i]
      ctx.globalAlpha = s === 0 ? 0.35 + (i % 5) * 0.08 : 0.75
      ctx.fillStyle = s >= 5 ? UNIVERSE_COLORS[i % m.universes.length % UNIVERSE_COLORS.length] : PALETTE[q.color]
      ctx.fillRect(X(q.x) - size / 2, Y(q.y) - size / 2, size, size)
    }
    // Planetas: algunos puntos más grandes en órbita.
    if (s === 3) {
      ctx.globalAlpha = Math.min(1, t * 1.5)
      for (let i = 0; i < m.p.length; i += 6) {
        const q = m.p[i]
        ctx.fillStyle = PALETTE[(i / 6) % PALETTE.length | 0]
        ctx.beginPath()
        ctx.arc(X(q.x), Y(q.y), 2.4, 0, Math.PI * 2)
        ctx.fill()
      }
    }
    ctx.globalAlpha = 1
    ctx.globalCompositeOperation = 'source-over'
  })

  const next = () => {
    const n = Math.min(STAGES.length - 1, stage + 1)
    if (stageProp === undefined) setInner(n)
    onStage?.(n)
    audio.sfx(n === STAGES.length - 1 ? 'reveal' : 'unlock')
  }
  const reset = () => {
    if (stageProp === undefined) setInner(0)
    onStage?.(0)
    audio.sfx('whoosh')
  }

  return (
    <div className={`${/\b(absolute|fixed)\b/.test(className) ? '' : 'relative'} overflow-hidden border border-[#8FC8FF]/25 bg-[#02040c]/80 ${className}`}>
      <canvas ref={canvas} className="absolute inset-0 h-full w-full" />
      <div className="absolute left-[1.5%] top-[2.5%] flex flex-wrap items-center gap-[0.4cqw]">
        <OriginTag kind="comic" short />
        <OriginTag kind="sim" />
        <span className="font-mono text-[0.55cqw] uppercase tracking-[0.18em] text-white/50">Representación educativa de los cómics</span>
      </div>
      {/* Etapas */}
      <div className="absolute inset-x-[1.5%] bottom-[2.5%] flex items-end gap-[0.4cqw]">
        {STAGES.map((x, i) => (
          <div key={x.id} className="flex-1 border-t-2 pt-[0.4cqh] transition-colors" style={{ borderColor: i <= stage ? '#8FC8FF' : 'rgb(255 255 255 / 0.15)' }}>
            <p className="font-hud text-[0.66cqw] font-bold uppercase tracking-[0.12em]" style={{ color: i === stage ? '#fff' : i < stage ? '#8FC8FF' : 'rgb(255 255 255 / 0.35)' }}>
              {i + 1} · {x.name}
            </p>
          </div>
        ))}
      </div>
      <div className="absolute right-[1.5%] top-[2.5%] flex max-w-[34%] flex-col items-end gap-[0.5cqh] text-right">
        <p className="font-display text-[1.4cqw] uppercase leading-none text-white">{STAGES[stage].name}</p>
        <p className="font-body text-[0.78cqw] leading-snug text-white/75">{STAGES[stage].text}</p>
        {controls && (
          <div className="mt-[0.4cqh] flex gap-[0.4cqw]">
            {stage < STAGES.length - 1 ? (
              <button type="button" onClick={(e) => (next(), e.currentTarget.blur())} className="border border-[#8FC8FF]/70 bg-[#8FC8FF]/15 px-[0.9cqw] py-[0.5cqh] font-hud text-[0.74cqw] font-bold uppercase tracking-[0.14em] text-white hover:bg-[#8FC8FF]/30">
                ✦ Activar la etapa siguiente
              </button>
            ) : (
              <button type="button" onClick={(e) => (reset(), e.currentTarget.blur())} className="border border-white/30 bg-black/60 px-[0.9cqw] py-[0.5cqh] font-hud text-[0.74cqw] font-bold uppercase tracking-[0.14em] text-white hover:bg-white/10">
                ↺ Volver a empezar
              </button>
            )}
          </div>
        )}
      </div>
      <Corners size="0.7cqw" className="border-[#8FC8FF]/50" />
    </div>
  )
}
