import type { CSSProperties, ReactNode } from 'react'
import { Corners } from '../../../scenes/kit/Kit'
import { AssetOr } from '../../acto-1/c03/GemIcon'
import { DP_DARK, DP_RED, WV_BLUE, WV_YELLOW } from './data11'

/* ═══════════════════════════════════════════════════════════════
   Kit visual del Capítulo 11.
   · DpNote: "intervenciones" de Deadpool en la presentación. Son
     textos ORIGINALES de humor (no citas de las películas) y lo
     indican en una etiqueta discreta.
   · DpMask / Claws / WolverineMask: iconografía simplificada propia.
   · Poster: póster opcional de cada película o un cartel dibujado.
   ═══════════════════════════════════════════════════════════════ */

const rel = (c: string) => (/\b(absolute|fixed)\b/.test(c) ? '' : 'relative')

export function DpNote({ children, className = '', tilt = -2, label = true, style }: { children: ReactNode; className?: string; tilt?: number; label?: boolean; style?: CSSProperties }) {
  return (
    <div className={`${rel(className)} ${className}`} style={{ transform: `rotate(${tilt}deg)`, ...style }}>
      <div className="border-[0.22cqw] border-black px-[1cqw] py-[0.9cqh] shadow-[0.4cqw_0.4cqw_0_#000]" style={{ background: DP_RED }}>
        <p className="font-hud text-[1.05cqw] font-bold uppercase leading-tight tracking-[0.02em] text-white">{children}</p>
      </div>
      {label && <p className="mt-[0.3cqh] text-right font-mono text-[0.5cqw] uppercase tracking-[0.15em] text-white/45">Interrupción · humor original de la presentación</p>}
    </div>
  )
}

/** Máscara simplificada (icono de la presentación). */
export function DpMask({ className = '', eyes = 'normal' }: { className?: string; eyes?: 'normal' | 'squint' | 'wide' }) {
  const ey = eyes === 'squint' ? 6 : eyes === 'wide' ? 20 : 13
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden>
      <circle cx="100" cy="100" r="92" fill={DP_RED} stroke="#000" strokeWidth="6" />
      <path d="M100 8 L100 192" stroke="#7a0a12" strokeWidth="5" />
      <path d="M20 70 Q60 52 92 86 Q90 126 52 128 Q24 120 20 70 Z" fill="#111" />
      <path d="M180 70 Q140 52 108 86 Q110 126 148 128 Q176 120 180 70 Z" fill="#111" />
      <ellipse cx="62" cy="98" rx="20" ry={ey} fill="#fff" />
      <ellipse cx="138" cy="98" rx="20" ry={ey} fill="#fff" />
    </svg>
  )
}

/** Máscara amarilla y azul (icono de la presentación). */
export function WolverineMask({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden>
      <path d="M100 30 Q150 30 158 100 Q160 160 100 186 Q40 160 42 100 Q50 30 100 30 Z" fill={WV_YELLOW} stroke="#000" strokeWidth="5" />
      <path d="M44 96 L8 18 L70 56 Z M156 96 L192 18 L130 56 Z" fill={WV_BLUE} stroke="#000" strokeWidth="5" />
      <path d="M54 92 L94 100 L86 124 L58 116 Z M146 92 L106 100 L114 124 L142 116 Z" fill="#111" />
      <path d="M64 104 L88 106 L84 116 L66 112 Z M136 104 L112 106 L116 116 L134 112 Z" fill="#fff" />
    </svg>
  )
}

/** Tres garras (para animarlas, usa la clase js-claw en cada una). */
export function Claws({ className = '', color = '#D8DEE6' }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 120 200" className={className} aria-hidden>
      {[20, 60, 100].map((x, i) => (
        <path key={x} className="js-claw" d={`M${x - 7} 200 L${x - 5} 40 Q${x} ${10 + i * 4} ${x + 6} 40 L${x + 7} 200 Z`} fill={color} stroke="#5a6068" strokeWidth="2" />
      ))}
    </svg>
  )
}

export function Poster({ src, title, year, color, className = '' }: { src: string; title: string; year: string; color: string; className?: string }) {
  return (
    <div className={`${rel(className)} overflow-hidden border border-white/15 bg-black ${className}`}>
      <AssetOr
        src={src}
        alt={title}
        className="absolute inset-0 h-full w-full"
        fallback={
          <div className="absolute inset-0 flex flex-col justify-end p-[0.8cqw]" style={{ background: `linear-gradient(160deg, ${color}55, #000 75%)` }}>
            <p className="font-mono text-[0.55cqw] uppercase tracking-[0.2em] text-white/55">{year}</p>
            <p className="font-display text-[1.3cqw] uppercase leading-none text-white">{title}</p>
          </div>
        }
      />
      <Corners size="0.5cqw" className="border-white/25" />
    </div>
  )
}

/** Barras de cine (formato panorámico). */
export function Letterbox({ className = '' }: { className?: string }) {
  return (
    <>
      <div className={`js-lb pointer-events-none absolute inset-x-0 top-0 z-10 h-[9cqh] bg-black ${className}`} />
      <div className={`js-lb pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[9cqh] bg-black ${className}`} />
    </>
  )
}

/** Encabezado de escena con el color del capítulo. */
export function Head11({ kicker, title, color = DP_RED, sub, className = '' }: { kicker: string; title: string; color?: string; sub?: string; className?: string }) {
  return (
    <div className={`absolute left-[5cqw] top-[7cqh] ${className}`}>
      <p className="font-hud text-[0.9cqw] font-bold uppercase tracking-[0.35em]" style={{ color }}>
        {kicker}
      </p>
      <h2 className="mt-[0.4cqh] font-display text-[3cqw] uppercase leading-none text-white" style={{ textShadow: `0.2cqw 0.2cqw 0 ${DP_DARK}` }}>
        {title}
      </h2>
      {sub && <p className="mt-[0.8cqh] max-w-[46cqw] font-body text-[1.05cqw] font-light leading-snug text-white/75">{sub}</p>}
    </div>
  )
}

