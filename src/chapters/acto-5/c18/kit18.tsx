import { type CSSProperties, type ReactNode } from 'react'
import { Corners } from '../../../scenes/kit/Kit'
import { AssetOr, GemIcon } from '../../acto-1/c03/GemIcon'
import { GEMS } from '../../acto-1/c03/gemData'
import { OriginTag } from '../../shared/doom/OriginTag'
import type { OriginKind } from '../../shared/doom/originTags'
import { CAP_RED, IVORY, NAVY, TEMPORAL, TVA_ORANGE, WARM } from './data18'

/* ═══════════════════════════════════════════════════════════════
   Kit visual del Capítulo 18 · de la nostalgia a la amenaza.
   Diseños ORIGINALES (no reproducen fotogramas ni pósteres): los
   materiales oficiales se añaden después en public/assets
   (ver ASSETS.md) y sustituyen a los respaldos sin reconstruir nada.
   · Head18: encabezado con tono (warm 40s / tva / doom) y etiquetas.
   · Panel18: panel con tono.
   · Photo: fotografía antigua (imagen opcional o respaldo sepia).
   · Grain: grano y parpadeo de película.
   · Clock: reloj de época (agujas animadas por CSS).
   · House: casa de mediados del siglo XX con ventanas cálidas.
   · QuantumPad: plataforma cuántica conceptual (.js-q-ring, .js-q-beam).
   · Briefcase: maletín con las seis gemas (.js-gem).
   · Bench: banco junto al lago con figura sentada.
   ═══════════════════════════════════════════════════════════════ */

/** Ruido de película (SVG feTurbulence en mosaico; sin patrones de muaré). */
const NOISE = `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 1.4 -0.4'/></filter><rect width='200' height='200' filter='url(%23n)'/></svg>")`

const rel = (c: string) => (/\b(absolute|fixed)\b/.test(c) ? '' : 'relative')

export type Tone = 'warm' | 'tva' | 'doom' | 'cool'
const TONE: Record<Tone, { color: string; font: string; title: string }> = {
  warm: { color: WARM, font: 'font-regal', title: IVORY },
  tva: { color: TVA_ORANGE, font: 'font-display', title: '#FFE8C8' },
  doom: { color: TEMPORAL, font: 'font-display', title: '#E8F6EE' },
  cool: { color: '#8FB8FF', font: 'font-display', title: '#EEF4FF' },
}

export function Head18({ kicker, title, tag, sub, tone = 'warm', className = '' }: { kicker: string; title: string; tag?: OriginKind | OriginKind[]; sub?: string; tone?: Tone; className?: string }) {
  const t = TONE[tone]
  const tags = tag ? (Array.isArray(tag) ? tag : [tag]) : []
  return (
    <div className={`absolute left-[5cqw] top-[6cqh] ${className}`}>
      <div className="flex flex-wrap items-center gap-[0.7cqw]">
        <span className="font-mono text-[0.68cqw] uppercase tracking-[0.35em]" style={{ color: t.color }}>
          {kicker}
        </span>
        {tags.map((k) => (
          <OriginTag key={k} kind={k} />
        ))}
      </div>
      <h2 className={`mt-[0.8cqh] ${t.font} text-[2.7cqw] font-bold uppercase leading-none tracking-[0.05em]`} style={{ color: t.title, textShadow: `0 0 1.4cqw ${t.color}55` }}>
        {title}
      </h2>
      {sub && <p className="mt-[0.9cqh] max-w-[54cqw] font-body text-[1.02cqw] font-light leading-snug text-white/75">{sub}</p>}
    </div>
  )
}

export function Panel18({ children, className = '', tone = 'warm', title, tag, style }: { children?: ReactNode; className?: string; tone?: Tone; title?: string; tag?: OriginKind | OriginKind[]; style?: CSSProperties }) {
  const c = TONE[tone].color
  const tags = tag ? (Array.isArray(tag) ? tag : [tag]) : []
  return (
    <div className={`${rel(className)} border bg-black/65 ${className}`} style={{ borderColor: `${c}55`, boxShadow: `inset 0 0 2cqw rgb(0 0 0 / 0.6), 0 0 1.2cqw ${c}12`, ...style }}>
      {(title || tags.length > 0) && (
        <div className="flex flex-wrap items-center justify-between gap-[0.6cqw] border-b px-[1cqw] py-[0.5cqh]" style={{ borderColor: `${c}33`, background: `linear-gradient(90deg, ${c}22, transparent)` }}>
          {title && <span className="font-hud text-[0.82cqw] font-bold uppercase tracking-[0.16em] text-white">{title}</span>}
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

/** Fotografía antigua con marco blanco. Usa `src` si existe; si no, el respaldo sepia. */
export function Photo({ src, caption, children, className = '', tilt = 0, style }: { src?: string; caption?: string; children?: ReactNode; className?: string; tilt?: number; style?: CSSProperties }) {
  const fallback = (
    <div className="absolute inset-0 overflow-hidden" style={{ background: `radial-gradient(ellipse at 50% 35%, #8a7250, #3a2c1c 80%)`, filter: 'sepia(0.5)' }}>
      {children}
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 50% 50%, transparent 50%, rgb(20 12 4 / 0.6))' }} />
    </div>
  )
  return (
    <div className={`${rel(className)} bg-[#EFE6D2] p-[0.45cqw] pb-[2.2cqh] shadow-[0_0.8cqh_2cqw_rgb(0_0_0/0.65)] ${className}`} style={{ transform: tilt ? `rotate(${tilt}deg)` : undefined, ...style }}>
      <div className="relative h-full w-full overflow-hidden">{src ? <AssetOr src={src} alt={caption ?? ''} className="absolute inset-0 h-full w-full" fallback={fallback} /> : fallback}</div>
      {caption && <p className="absolute inset-x-0 bottom-[0.3cqh] text-center font-[family-name:Georgia] text-[0.7cqw] italic text-[#3a2e22]">{caption}</p>}
    </div>
  )
}

/** Silueta de persona para fotografías (respaldo). */
export function PhotoFigure({ className = '', color = '#2a1e12', cap = false, hat = false }: { className?: string; color?: string; cap?: boolean; hat?: boolean }) {
  return (
    <svg viewBox="0 0 100 140" className={className} aria-hidden>
      {hat && <path d="M32 30 Q50 14 68 30 L72 34 L28 34 Z" fill={color} />}
      <circle cx="50" cy="40" r="15" fill={color} />
      <path d="M16 140 Q18 74 50 68 Q82 74 84 140 Z" fill={color} />
      {cap && <path d="M44 86 L50 80 L56 86 L54 94 L46 94 Z" fill="#EFE6D2" opacity="0.7" />}
    </svg>
  )
}

/** Grano y parpadeo de película antigua (capa decorativa). */
export function Grain({ className = 'absolute inset-0', strength = 1 }: { className?: string; strength?: number }) {
  return (
    <div className={`pointer-events-none ${className}`} aria-hidden>
      <div className="c17-flicker absolute inset-0" style={{ opacity: 0.06 * strength, backgroundImage: NOISE, backgroundSize: '18cqw 18cqw' }} />
      <div className="absolute inset-0" style={{ opacity: 0.5 * strength, background: 'radial-gradient(ellipse at 50% 50%, transparent 55%, rgb(0 0 0 / 0.85))' }} />
      <div className="c17-scan absolute inset-x-0 top-0 h-[0.3cqh] bg-white/10" style={{ opacity: strength }} />
    </div>
  )
}

/** Reloj de época. `spin` controla la velocidad de la aguja (s por vuelta). */
export function Clock({ className = '', color = WARM, spin = 12, style }: { className?: string; color?: string; spin?: number; style?: CSSProperties }) {
  return (
    <svg viewBox="-50 -50 100 100" className={className} style={style} aria-hidden>
      <circle r="46" fill="#120c06" stroke={color} strokeWidth="2.5" />
      <circle r="40" fill="none" stroke={color} strokeOpacity="0.35" />
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * Math.PI * 2
        return <line key={i} x1={Math.sin(a) * 34} y1={-Math.cos(a) * 34} x2={Math.sin(a) * 39} y2={-Math.cos(a) * 39} stroke={color} strokeWidth={i % 3 === 0 ? 2.4 : 1.2} />
      })}
      <g className="c18-hand" style={{ '--spin': `${spin * 12}s` } as CSSProperties}>
        <line x1="0" y1="4" x2="0" y2="-20" stroke={IVORY} strokeWidth="3" strokeLinecap="round" />
      </g>
      <g className="c18-hand" style={{ '--spin': `${spin}s` } as CSSProperties}>
        <line x1="0" y1="6" x2="0" y2="-32" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
      </g>
      <circle r="2.6" fill={color} />
    </svg>
  )
}

/** Casa de mediados del siglo XX (diseño propio). Clases: .js-window (ventanas), .js-door. */
export function House({ className = '', light = WARM, style }: { className?: string; light?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 300 200" className={className} style={style} aria-hidden>
      <path d="M20 96 L150 26 L280 96 Z" fill="#1c140c" stroke="#3a2a18" strokeWidth="2" />
      <rect x="236" y="34" width="16" height="40" fill="#24180e" />
      <rect x="36" y="96" width="228" height="96" fill="#2a1e12" stroke="#3a2a18" strokeWidth="2" />
      <path d="M36 120 L264 120" stroke="#3a2a18" strokeOpacity="0.5" />
      <path d="M36 146 L264 146" stroke="#3a2a18" strokeOpacity="0.5" />
      <path d="M36 172 L264 172" stroke="#3a2a18" strokeOpacity="0.5" />
      {[
        [58, 112],
        [196, 112],
      ].map(([x, y]) => (
        <g key={x} className="js-window">
          <rect x={x} y={y} width="46" height="40" fill={light} opacity="0.85" />
          <path d={`M${x + 23} ${y} L${x + 23} ${y + 40} M${x} ${y + 20} L${x + 46} ${y + 20}`} stroke="#2a1e12" strokeWidth="3" />
        </g>
      ))}
      <g className="js-door">
        <rect x="134" y="124" width="32" height="68" fill="#3a2414" stroke="#5a3a20" strokeWidth="2" />
        <circle cx="160" cy="160" r="2" fill={light} />
      </g>
      <path d="M126 192 L174 192 L180 200 L120 200 Z" fill="#3a2a18" />
    </svg>
  )
}

/** Plataforma cuántica conceptual (no reproduce el diseño de la película). */
export function QuantumPad({ className = '', style, color = '#7FA8FF' }: { className?: string; style?: CSSProperties; color?: string }) {
  return (
    <svg viewBox="0 0 240 140" className={className} style={{ overflow: 'visible', ...style }} aria-hidden>
      <g className="js-q-beam" opacity="0">
        <path d="M60 104 L84 -60 L156 -60 L180 104 Z" fill={color} opacity="0.18" />
        <path d="M92 104 L108 -60 L132 -60 L148 104 Z" fill="#E8F0FF" opacity="0.25" />
      </g>
      <ellipse cx="120" cy="104" rx="110" ry="26" fill="#0a1020" stroke="#C8D2E0" strokeOpacity="0.6" strokeWidth="2" />
      <ellipse className="js-q-ring" cx="120" cy="100" rx="86" ry="18" fill="none" stroke={color} strokeWidth="2" strokeDasharray="7 5" />
      <ellipse className="js-q-ring" cx="120" cy="98" rx="52" ry="10" fill="none" stroke={color} strokeWidth="1.5" strokeOpacity="0.7" />
      <ellipse cx="120" cy="98" rx="30" ry="6" fill={color} opacity="0.25" />
      <path d="M10 104 L10 116 Q120 152 230 116 L230 104" fill="#060a14" stroke="#C8D2E0" strokeOpacity="0.4" />
      {[30, 70, 170, 210].map((x) => (
        <rect key={x} x={x - 3} y="116" width="6" height="10" fill={color} opacity="0.6" />
      ))}
    </svg>
  )
}

/** Maletín con las seis gemas (cada gema lleva .js-gem). */
export function Briefcase({ className = '', open = true }: { className?: string; open?: boolean }) {
  return (
    <div className={`${rel(className)} ${className}`}>
      <div className="absolute inset-x-[8%] top-0 h-[22%] rounded-t-[0.6cqw] border-2 border-[#8C98A8] bg-[#1a2230]" style={{ transform: open ? 'perspective(20cqw) rotateX(60deg)' : undefined, transformOrigin: 'bottom' }} />
      <div className="absolute inset-x-0 bottom-0 top-[20%] rounded-[0.5cqw] border-2 border-[#8C98A8] bg-[#0e141e] shadow-[inset_0_0_1.4cqw_rgb(0_0_0/0.8)]">
        <div className="absolute inset-[10%] grid grid-cols-3 grid-rows-2 gap-[6%]">
          {GEMS.map((g) => (
            <div key={g.id} className="js-gem grid place-items-center rounded-[0.3cqw] bg-black/60">
              <GemIcon gem={g} className="h-[80%] w-[80%]" />
            </div>
          ))}
        </div>
      </div>
      <div className="absolute left-1/2 top-[14%] h-[8%] w-[22%] -translate-x-1/2 rounded-t-[0.4cqw] border-2 border-b-0 border-[#8C98A8]" />
    </div>
  )
}

/** Banco junto al lago con una figura sentada (diseño propio, sin rostro). */
export function Bench({ className = '', color = '#1a2430' }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 200 120" className={className} aria-hidden>
      <rect x="20" y="70" width="160" height="8" rx="2" fill="#4a3826" />
      <rect x="20" y="50" width="160" height="6" rx="2" fill="#4a3826" />
      <rect x="30" y="78" width="6" height="36" fill="#3a2a1c" />
      <rect x="164" y="78" width="6" height="36" fill="#3a2a1c" />
      <g fill={color}>
        <circle cx="118" cy="26" r="11" />
        <path d="M104 38 Q118 34 132 40 L134 72 L102 72 Z" />
        <path d="M104 70 L80 72 L78 112 L88 112 L90 82 L108 80 Z" />
        <path d="M130 70 L150 72 L150 112 L140 112 L138 82 Z" opacity="0.85" />
      </g>
          </svg>
  )
}

/** Escudo con barras de los años 40 (diseño de la presentación; ver ShieldIcon de c12 para el escudo redondo). */
export function FortiesStripes({ className = '' }: { className?: string }) {
  return (
    <div className={`pointer-events-none ${className}`} aria-hidden style={{ background: `linear-gradient(90deg, ${NAVY} 0 33%, ${IVORY} 33% 66%, ${CAP_RED} 66%)`, opacity: 0.9 }} />
  )
}

