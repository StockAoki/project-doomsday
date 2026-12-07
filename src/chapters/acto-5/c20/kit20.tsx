import type { CSSProperties, ReactNode } from 'react'
import { Corners } from '../../../scenes/kit/Kit'
import { OriginTag } from '../../shared/doom/OriginTag'
import type { OriginKind } from '../../shared/doom/originTags'
import { DOOM20, SILVER20 } from './data20'

/* ═══════════════════════════════════════════════════════════════
   Kit visual del Capítulo 20 · informe final de la misión.
   · Head20: encabezado de informe (código de archivo + etiquetas).
   · Panel20: panel de consola con el color de cada equipo.
   · Scan20: barrido y rejilla de interfaz de operaciones.
   ═══════════════════════════════════════════════════════════════ */

const rel = (c: string) => (/\b(absolute|fixed)\b/.test(c) ? '' : 'relative')

export function Head20({ kicker, title, sub, tag, color = DOOM20, className = '' }: { kicker: string; title: string; sub?: string; tag?: OriginKind | OriginKind[]; color?: string; className?: string }) {
  const tags = tag ? (Array.isArray(tag) ? tag : [tag]) : []
  return (
    <div className={`absolute left-[5cqw] top-[5.5cqh] ${className}`}>
      <div className="flex flex-wrap items-center gap-[0.7cqw]">
        <span className="font-mono text-[0.66cqw] uppercase tracking-[0.35em]" style={{ color }}>
          {kicker}
        </span>
        {tags.map((k) => (
          <OriginTag key={k} kind={k} />
        ))}
      </div>
      <h2 className="mt-[0.7cqh] font-display text-[2.6cqw] uppercase leading-none tracking-[0.04em] text-[#EEF4F0]" style={{ textShadow: `0 0 1.4cqw ${color}55` }}>
        {title}
      </h2>
      {sub && <p className="mt-[0.8cqh] max-w-[60cqw] font-body text-[0.98cqw] font-light leading-snug text-white/75">{sub}</p>}
    </div>
  )
}

export function Panel20({ children, className = '', title, tag, color = SILVER20, style }: { children?: ReactNode; className?: string; title?: string; tag?: OriginKind | OriginKind[]; color?: string; style?: CSSProperties }) {
  const tags = tag ? (Array.isArray(tag) ? tag : [tag]) : []
  return (
    <div className={`${rel(className)} border bg-black/70 ${className}`} style={{ borderColor: `${color}55`, boxShadow: `inset 0 0 2cqw rgb(0 0 0 / 0.6), 0 0 1.2cqw ${color}14`, ...style }}>
      {(title || tags.length > 0) && (
        <div className="flex flex-wrap items-center justify-between gap-[0.6cqw] border-b px-[1cqw] py-[0.5cqh]" style={{ borderColor: `${color}33`, background: `linear-gradient(90deg, ${color}22, transparent)` }}>
          {title && <span className="font-hud text-[0.8cqw] font-bold uppercase tracking-[0.16em] text-white">{title}</span>}
          <span className="flex flex-wrap gap-[0.4cqw]">
            {tags.map((k) => (
              <OriginTag key={k} kind={k} />
            ))}
          </span>
        </div>
      )}
      <div className="px-[1cqw] py-[0.8cqh]">{children}</div>
      <Corners size="0.6cqw" className="border-white/30" />
    </div>
  )
}

/** Rejilla y barrido de la interfaz de operaciones. */
export function Scan20({ color = DOOM20, className = '' }: { color?: string; className?: string }) {
  return (
    <div className={`pointer-events-none absolute inset-0 ${className}`} aria-hidden>
      <div className="absolute inset-0 opacity-[0.07]" style={{ backgroundImage: `linear-gradient(${color} 1px, transparent 1px), linear-gradient(90deg, ${color} 1px, transparent 1px)`, backgroundSize: '4cqw 4cqw' }} />
      <div className="absolute inset-0" style={{ background: 'repeating-linear-gradient(to bottom, rgb(200 230 210 / 0.035) 0 1px, transparent 1px 4px)' }} />
    </div>
  )
}
