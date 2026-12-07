import type { ReactNode } from 'react'
import { TVA } from '../../shared/tva/tvaTheme'

/* ═══════════════════════════════════════════════════════════════
   Figuras SVG del Capítulo 08 (siluetas genéricas, sin rasgos
   de actores). Se dibujan dentro de un <svg> padre.
   ═══════════════════════════════════════════════════════════════ */

/** Silueta con cuernos (Loki y variantes). x, y = pies. */
export function HornedFigure({ x, y, s = 1, fill = '#1a3a22', horns = true, className }: { x: number; y: number; s?: number; fill?: string; horns?: boolean; className?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill={fill} className={className}>
      <path d="M-22 0 L-16 -92 Q-14 -112 0 -114 Q14 -112 16 -92 L22 0 Z" />
      <path d="M-16 -96 L-30 -20 L-20 -20 Z M16 -96 L30 -20 L20 -20 Z" opacity="0.85" />
      <circle cx="0" cy="-128" r="15" />
      {horns && <path d="M-8 -140 Q-20 -170 -30 -176 Q-18 -156 -16 -136 Z M8 -140 Q20 -170 30 -176 Q18 -156 16 -136 Z" />}
    </g>
  )
}

/** Agente Minuteman de la TVA (casco y bastón), silueta. */
export function Minuteman({ x, y, s = 1, fill = '#2a1a0c', className }: { x: number; y: number; s?: number; fill?: string; className?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} className={className}>
      <path d="M-20 0 L-16 -90 Q-14 -108 0 -110 Q14 -108 16 -90 L20 0 Z" fill={fill} />
      <path d="M-16 -122 Q0 -146 16 -122 L14 -112 L-14 -112 Z" fill={fill} />
      <circle cx="0" cy="-120" r="13" fill={fill} />
      <rect x="-14" y="-124" width="28" height="5" fill={TVA.amber} opacity="0.75" />
      <line x1="26" y1="-96" x2="26" y2="0" stroke={TVA.orange} strokeWidth="4" />
      <circle cx="26" cy="-98" r="4" fill={TVA.glow} />
    </g>
  )
}

/** Persona genérica (silueta neutra). */
export function Person({ x, y, s = 1, fill = '#1a120a', className }: { x: number; y: number; s?: number; fill?: string; className?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill={fill} className={className}>
      <path d="M-18 0 L-14 -80 Q-12 -96 0 -98 Q12 -96 14 -80 L18 0 Z" />
      <circle cx="0" cy="-112" r="13" />
    </g>
  )
}

/** Esfera de energía para representar un universo. */
export function Sphere({ id, cx, cy, r, color, children, className, onClick, selected = false }: { id: string; cx: number; cy: number; r: number; color: string; children?: ReactNode; className?: string; onClick?: () => void; selected?: boolean }) {
  const g = `sph-${id}`
  return (
    <g className={className} onClick={onClick} style={{ cursor: onClick ? 'pointer' : undefined }}>
      <defs>
        <radialGradient id={g} cx="36%" cy="32%" r="75%">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.9" />
          <stop offset="0.2" stopColor={color} stopOpacity="0.95" />
          <stop offset="0.75" stopColor={color} stopOpacity="0.35" />
          <stop offset="1" stopColor="#000000" stopOpacity="0.6" />
        </radialGradient>
        <radialGradient id={`${g}-h`}>
          <stop offset="0.55" stopColor={color} stopOpacity="0.45" />
          <stop offset="1" stopColor={color} stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx={cx} cy={cy} r={r * 1.7} fill={`url(#${g}-h)`} />
      <circle cx={cx} cy={cy} r={r} fill={`url(#${g})`} stroke={selected ? '#ffffff' : color} strokeWidth={selected ? 3 : 1.5} />
      <ellipse cx={cx} cy={cy} rx={r * 1.35} ry={r * 0.32} fill="none" stroke={color} strokeOpacity="0.55" strokeWidth="1.5" transform={`rotate(-18 ${cx} ${cy})`} />
      {children}
    </g>
  )
}
