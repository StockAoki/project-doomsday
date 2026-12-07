import type { CSSProperties, ReactNode } from 'react'
import { Corners } from '../../../scenes/kit/Kit'
import type { Person } from '../c12/data12'
import { Face } from '../c12/kit12'
import { CAST_DIR14 } from './data14'

/* ═══════════════════════════════════════════════════════════════
   Kit visual del Capítulo 14 (operaciones encubiertas).
   · Face14: retrato opcional en images/acto-3/c14/cast/<id>.jpg.
   · Dossier: expediente gubernamental negro y amarillo.
   · Redacted: barras de texto censurado.
   · FourMark: símbolo «4» (diseño propio de la presentación).
   ═══════════════════════════════════════════════════════════════ */

const rel = (c: string) => (/\b(absolute|fixed)\b/.test(c) ? '' : 'relative')

export function Face14(props: { p: Person; className?: string; dim?: boolean; label?: boolean; style?: CSSProperties }) {
  return <Face {...props} dir={CAST_DIR14} />
}

export function Dossier({ children, className = '', title, code, style }: { children?: ReactNode; className?: string; title?: string; code?: string; style?: CSSProperties }) {
  return (
    <div className={`${rel(className)} border border-[#E8C21A]/40 bg-[#0b0b0b]/90 ${className}`} style={style}>
      {(title || code) && (
        <div className="flex items-center justify-between border-b border-[#E8C21A]/30 bg-[#E8C21A]/10 px-[0.8cqw] py-[0.4cqh]">
          <span className="font-hud text-[0.8cqw] font-bold uppercase tracking-[0.15em] text-white">{title}</span>
          <span className="font-mono text-[0.55cqw] uppercase tracking-[0.2em] text-[#E8C21A]">{code}</span>
        </div>
      )}
      <div className="px-[0.8cqw] py-[0.8cqh]">{children}</div>
      <Corners size="0.5cqw" className="border-[#E8C21A]/50" />
    </div>
  )
}

export function Redacted({ lines = 3, className = '' }: { lines?: number; className?: string }) {
  return (
    <div className={`space-y-[0.5cqh] ${className}`}>
      {Array.from({ length: lines }, (_, i) => (
        <span key={i} className="block h-[1.1cqh] bg-white/85" style={{ width: `${60 + ((i * 23) % 35)}%` }} />
      ))}
    </div>
  )
}

export function FourMark({ className = '', color = '#3A8BFF', style }: { className?: string; color?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 200 200" className={className} style={style} aria-hidden>
      <circle cx="100" cy="100" r="86" fill="none" stroke={color} strokeWidth="12" />
      <path d="M118 52 L118 148 M118 52 L62 118 L140 118" fill="none" stroke={color} strokeWidth="16" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  )
}

