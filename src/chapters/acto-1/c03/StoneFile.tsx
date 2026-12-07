import { useRef, type ReactNode } from 'react'
import { Corners } from '../../../scenes/kit/Kit'
import { useStepReveal } from '../../../scenes/kit/useStepReveal'
import { GemIcon } from './GemIcon'
import type { Gem } from './gemData'

/* ═══════════════════════════════════════════════════════════════
   Plantilla de expediente de una gema (escenas 3–7).
   Columna izquierda: cabecera (paso 0) + hechos (pasos 1…n).
   Columna derecha: la simulación interactiva (`children`).
   Los elementos con `data-at` dentro de `children` también se revelan.
   ═══════════════════════════════════════════════════════════════ */

export interface Fact {
  tag: string
  text: string
  /** Resalta el hecho (p. ej. Gamora, hija adoptiva de Thanos). */
  highlight?: boolean
}

export function StoneFile({
  gem,
  number,
  vesselLabel = 'Recipiente',
  facts,
  step,
  children,
  footer,
}: {
  gem: Gem
  number: number
  vesselLabel?: string
  facts: Fact[]
  step: number
  children: ReactNode
  footer?: ReactNode
}) {
  const root = useRef<HTMLDivElement>(null)
  useStepReveal(root, step)

  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      {/* Columna del expediente */}
      <div className="absolute left-[5cqw] top-[10cqh] w-[35cqw]">
        <div data-at="0" data-fx="fade" className="reveal-block">
          <p className="font-hud text-[0.85cqw] font-bold uppercase tracking-[0.45em]" style={{ color: gem.color }}>
            Expediente {String(number).padStart(2, '0')} / 06 · Archivo cósmico
          </p>
        </div>
        <div data-at="0" data-fx="mask" className="reveal-block mt-[1.4cqh] flex items-center gap-[1.4cqw]">
          <GemIcon gem={gem} className="size-[6.2cqw] shrink-0" />
          <h2 className="font-display text-[4.4cqw] uppercase leading-[0.92] text-white" style={{ textShadow: `0 0 2.2cqw ${gem.color}66` }}>
            {gem.full}
          </h2>
        </div>
        <div data-at="0" data-fx="rise" className="reveal-block mt-[2cqh] grid grid-cols-[auto_1fr] gap-x-[1.2cqw] gap-y-[0.8cqh] border-l-[0.2cqw] pl-[1.2cqw]" style={{ borderColor: gem.color }}>
          <span className="font-hud text-[0.8cqw] font-bold uppercase tracking-[0.3em] text-white/45">{vesselLabel}</span>
          <span className="font-hud text-[1.15cqw] font-bold uppercase tracking-[0.12em] text-white">{gem.vessel}</span>
          <span className="font-hud text-[0.8cqw] font-bold uppercase tracking-[0.3em] text-white/45">Poder</span>
          <span className="font-body text-[1.1cqw] text-white/85">{gem.power}</span>
        </div>

        <ol className="mt-[3.2cqh] flex flex-col gap-[1.7cqh]">
          {facts.map((f, i) => (
            <li
              key={f.tag + i}
              data-at={i + 1}
              data-fx="slide-left"
              className={`reveal-block relative flex gap-[1.1cqw] ${f.highlight ? 'py-[1cqh] pr-[1cqw]' : ''}`}
              style={f.highlight ? { background: `linear-gradient(90deg, ${gem.color}26, transparent)` } : undefined}
            >
              <span className="mt-[0.35cqh] w-[6.6cqw] shrink-0 text-right font-hud text-[0.82cqw] font-bold uppercase tracking-[0.18em]" style={{ color: gem.color }}>
                {f.tag}
              </span>
              <span className={`font-body text-[1.22cqw] leading-snug ${f.highlight ? 'font-semibold text-white' : 'font-light text-white/85'}`}>{f.text}</span>
              {f.highlight && <Corners size="0.8cqw" className="border-white/40" />}
            </li>
          ))}
        </ol>
        {footer}
      </div>

      {/* Simulación */}
      <div className="absolute bottom-[11cqh] left-[43cqw] right-[4cqw] top-[10cqh]">{children}</div>
    </div>
  )
}

/** Marco HUD para las simulaciones. */
export function SimFrame({ gem, title, hint, children, className = '' }: { gem: Gem; title: string; hint?: string; children: ReactNode; className?: string }) {
  return (
    <div
      className={`relative h-full w-full overflow-hidden ${className}`}
      style={{
        background: `radial-gradient(ellipse at 50% 45%, ${gem.color}14, transparent 70%), rgb(0 0 0 / 0.35)`,
        boxShadow: `inset 0 0 0 1px ${gem.color}33`,
      }}
    >
      {children}
      <div className="pointer-events-none absolute left-[1.2cqw] top-[1.4cqh] flex items-center gap-[0.6cqw]">
        <span className="size-[0.45cqw] animate-pulse rounded-full" style={{ background: gem.color, boxShadow: `0 0 0.6cqw ${gem.color}` }} />
        <span className="font-hud text-[0.78cqw] font-bold uppercase tracking-[0.4em] text-white/70">{title}</span>
      </div>
      {hint && <p className="pointer-events-none absolute right-[1.2cqw] top-[1.4cqh] font-hud text-[0.72cqw] font-bold uppercase tracking-[0.3em] text-white/40">{hint}</p>}
      <Corners size="1.2cqw" className="border-white/35" />
    </div>
  )
}
