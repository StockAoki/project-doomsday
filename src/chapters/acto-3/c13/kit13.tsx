import type { CSSProperties, ReactNode } from 'react'
import { audio } from '../../../engine/audio'
import { Corners } from '../../../scenes/kit/Kit'
import type { Person } from '../c12/data12'
import { Face } from '../c12/kit12'
import { CAST_DIR13, GOLD13, VIOLET } from './data13'

/* ═══════════════════════════════════════════════════════════════
   Kit visual del Capítulo 13 (Wakanda y Talokan).
   Reutiliza el kit del Acto III (Head12, Panel, Fact, Caveat…) y añade:
   · Face13: retrato opcional en images/acto-3/c13/cast/<id>.jpg.
   · PantherMark: emblema propio de la presentación (no el oficial).
   · Holo: panel holográfico wakandiano (violeta y dorado).
   · Stance: tarjeta de una postura en las reflexiones (sin puntuación).
   ═══════════════════════════════════════════════════════════════ */

const rel = (c: string) => (/\b(absolute|fixed)\b/.test(c) ? '' : 'relative')

export function Face13(props: { p: Person; className?: string; dim?: boolean; label?: boolean; style?: CSSProperties }) {
  return <Face {...props} dir={CAST_DIR13} />
}

/** Cabeza de pantera estilizada (icono propio). */
export function PantherMark({ className = '', color = '#C8A8FF', glow = VIOLET }: { className?: string; color?: string; glow?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden style={{ filter: `drop-shadow(0 0 1cqw ${glow})` }}>
      <path d="M40 46 L70 70 Q100 58 130 70 L160 46 L156 104 Q150 150 100 176 Q50 150 44 104 Z" fill="none" stroke={color} strokeWidth="5" strokeLinejoin="round" />
      <path d="M66 100 L90 108 L84 118 L64 112 Z M134 100 L110 108 L116 118 L136 112 Z" fill={color} />
      <path d="M86 140 L100 150 L114 140" fill="none" stroke={color} strokeWidth="4" strokeLinecap="round" />
      <path d="M100 76 L100 130" stroke={color} strokeOpacity="0.5" strokeWidth="2" />
    </svg>
  )
}

export function Holo({ children, className = '', color = VIOLET, style }: { children?: ReactNode; className?: string; color?: string; style?: CSSProperties }) {
  return (
    <div className={`${rel(className)} border backdrop-blur-[2px] ${className}`} style={{ borderColor: `${color}66`, background: `linear-gradient(160deg, ${color}1c, rgb(4 2 10 / 0.75))`, boxShadow: `inset 0 0 2cqw ${color}22`, ...style }}>
      <div className="pointer-events-none absolute inset-0" style={{ background: `repeating-linear-gradient(to bottom, ${color}10 0 1px, transparent 1px 4px)` }} />
      {children}
      <Corners size="0.6cqw" className="border-[#F2D27A]/50" />
    </div>
  )
}

/** Postura seleccionable en una reflexión (sin respuestas correctas ni puntos). */
export function Stance({ title, color, on, onClick, children, className = '' }: { title: string; color: string; on: boolean; onClick: () => void; children: ReactNode; className?: string }) {
  return (
    <button
      type="button"
      onClick={(e) => {
        onClick()
        audio.sfx('select')
        e.currentTarget.blur()
      }}
      className={`${rel(className)} border-2 px-[1.4cqw] py-[1.6cqh] text-left transition-colors ${className}`}
      style={{ borderColor: on ? color : `${color}44`, background: on ? `${color}26` : 'rgb(0 0 0 / 0.55)' }}
    >
      <p className="font-display text-[2cqw] uppercase leading-none" style={{ color: on ? '#fff' : color }}>
        {title}
      </p>
      <div className="mt-[1cqh] font-body text-[1cqw] leading-snug text-white/85">{children}</div>
      {on && (
        <span className="absolute right-[0.8cqw] top-[0.8cqh] font-hud text-[0.75cqw] font-bold uppercase tracking-[0.2em]" style={{ color: GOLD13 }}>
          ✓ Tu reflexión
        </span>
      )}
    </button>
  )
}
