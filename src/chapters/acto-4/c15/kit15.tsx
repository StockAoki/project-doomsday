import type { CSSProperties, ReactNode } from 'react'
import { Corners } from '../../../scenes/kit/Kit'
import { AssetOr } from '../../acto-1/c03/GemIcon'
import type { Person } from '../../acto-3/c12/data12'
import { Face } from '../../acto-3/c12/kit12'
import { Source } from '../../shared/tva/TvaKit'
import { CAST_DIR15, GENE, MEDIA15, X_BLUE, X_YELLOW } from './data15'

/* ═══════════════════════════════════════════════════════════════
   Kit visual del Capítulo 15 (azul eléctrico, amarillo, negro y
   plateado; interfaces genéticas).
   · XMark: símbolo X de la presentación (diseño propio; si existe
     images/acto-4/c15/simbolo-x.png se usa esa imagen).
   · Face15: retrato opcional en images/acto-4/c15/cast/<id>.jpg.
   · Helix: hélice genética decorativa (no es ciencia real).
   · Confirmed: insignia de reparto confirmado para Doomsday.
   · XPanel: panel de interfaz con borde azul y esquinas amarillas.
   ═══════════════════════════════════════════════════════════════ */

const rel = (c: string) => (/\b(absolute|fixed)\b/.test(c) ? '' : 'relative')

export function XMark({ className = '', color = X_YELLOW, ring = X_BLUE, style, plain = false }: { className?: string; color?: string; ring?: string; style?: CSSProperties; plain?: boolean }) {
  const svg = (
    <svg viewBox="0 0 200 200" className="h-full w-full" aria-hidden>
      <circle cx="100" cy="100" r="88" fill="#05070C" stroke={ring} strokeWidth="10" />
      <circle cx="100" cy="100" r="74" fill="none" stroke={color} strokeOpacity="0.35" strokeWidth="2" />
      <path d="M52 44 L88 100 L52 156 L76 156 L100 118 L124 156 L148 156 L112 100 L148 44 L124 44 L100 82 L76 44 Z" fill={color} />
    </svg>
  )
  return (
    <div className={`${rel(className)} ${className}`} style={style}>
      {plain ? svg : <AssetOr src={MEDIA15.xLogo} alt="Símbolo de los X-Men" className="h-full w-full object-contain" fallback={svg} />}
    </div>
  )
}

export function Face15(props: { p: Person; className?: string; dim?: boolean; label?: boolean; style?: CSSProperties }) {
  return <Face {...props} dir={CAST_DIR15} />
}

/** Hélice genética decorativa (dos hebras y peldaños). `glow` destaca un tramo (el «gen X»). */
export function Helix({ className = '', color = GENE, glow = X_YELLOW, rungs = 22, mark = 0.5, style }: { className?: string; color?: string; glow?: string; rungs?: number; mark?: number; style?: CSSProperties }) {
  const H = 400
  return (
    <svg viewBox={`0 0 100 ${H}`} className={className} style={style} aria-hidden preserveAspectRatio="xMidYMid meet">
      {Array.from({ length: rungs }, (_, i) => {
        const t = i / (rungs - 1)
        const y = 10 + t * (H - 20)
        const a = t * Math.PI * 4
        const x1 = 50 + Math.sin(a) * 34
        const x2 = 50 - Math.sin(a) * 34
        const hot = Math.abs(t - mark) < 0.08
        return (
          <g key={i} className={hot ? 'js-gene' : 'js-rung'}>
            <line x1={x1} y1={y} x2={x2} y2={y} stroke={hot ? glow : color} strokeOpacity={hot ? 1 : 0.45} strokeWidth={hot ? 3 : 1.5} />
            <circle cx={x1} cy={y} r={hot ? 4.5 : 3} fill={hot ? glow : color} />
            <circle cx={x2} cy={y} r={hot ? 4.5 : 3} fill={hot ? glow : color} fillOpacity="0.7" />
          </g>
        )
      })}
    </svg>
  )
}

/** Insignia de reparto confirmado oficialmente para Avengers: Doomsday. */
export function Confirmed({ actor, className = '' }: { actor: string; className?: string }) {
  return (
    <div className={`${rel(className)} flex items-center gap-[0.8cqw] border border-[#5BE3C8]/60 bg-[#5BE3C8]/10 px-[1cqw] py-[0.6cqh] ${className}`}>
      <span className="font-display text-[1.2cqw] leading-none text-[#5BE3C8]">✓</span>
      <div>
        <p className="font-hud text-[0.8cqw] font-bold uppercase tracking-[0.15em] text-white">Confirmado para Avengers: Doomsday</p>
        <p className="font-body text-[0.85cqw] text-white/75">Interpretado por {actor} · fuente: guía oficial del reparto (Disney+)</p>
      </div>
    </div>
  )
}

export function XPanel({ children, className = '', color = X_BLUE, title, code, style }: { children?: ReactNode; className?: string; color?: string; title?: string; code?: string; style?: CSSProperties }) {
  return (
    <div className={`${rel(className)} border bg-[#03060d]/85 ${className}`} style={{ borderColor: `${color}55`, ...style }}>
      {(title || code) && (
        <div className="flex items-center justify-between gap-[1cqw] border-b px-[0.9cqw] py-[0.45cqh]" style={{ borderColor: `${color}40`, background: `${color}18` }}>
          <span className="font-hud text-[0.82cqw] font-bold uppercase tracking-[0.15em] text-white">{title}</span>
          {code && <span className="font-mono text-[0.55cqw] uppercase tracking-[0.2em]" style={{ color }}>{code}</span>}
        </div>
      )}
      <div className="px-[0.9cqw] py-[0.8cqh]">{children}</div>
      <Corners size="0.5cqw" className="border-[#FFC72C]/55" />
    </div>
  )
}

/** Lista de hechos con su procedencia (cada elemento puede llevar su clase de revelado). */
export function FactList({ items, color = X_BLUE, itemClass = () => '', className = '' }: { items: { t: string; d: string; src: Parameters<typeof Source>[0]['kind'] }[]; color?: string; itemClass?: (i: number) => string; className?: string }) {
  return (
    <div className={`${className.includes('grid') ? '' : 'space-y-[1.1cqh]'} ${className}`}>
      {items.map((f, i) => (
        <div key={f.t} className={`border-l-[0.22cqw] pl-[0.9cqw] ${itemClass(i)}`} style={{ borderColor: color }}>
          <div className="flex items-center gap-[0.7cqw]">
            <p className="font-hud text-[1cqw] font-bold uppercase leading-tight tracking-[0.06em] text-white">{f.t}</p>
            <Source kind={f.src} />
          </div>
          <p className="mt-[0.2cqh] font-body text-[0.92cqw] leading-snug text-white/78">{f.d}</p>
        </div>
      ))}
    </div>
  )
}
