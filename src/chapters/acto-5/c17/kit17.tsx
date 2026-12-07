import { type CSSProperties, type ReactNode, useRef } from 'react'
import { Corners } from '../../../scenes/kit/Kit'
import { AssetOr } from '../../acto-1/c03/GemIcon'
import { makeGlow, useCanvasLoop } from '../../acto-1/c03/canvasLoop'
import { OriginTag } from '../../shared/doom/OriginTag'
import type { OriginKind } from '../../shared/doom/originTags'
import { EMERALD, GOLD17, MYSTIC, SILVER, STEEL } from './data17'

/* ═══════════════════════════════════════════════════════════════
   Kit visual del Capítulo 17 · «archivos secretos del castillo».
   Verde esmeralda, verde oscuro, plateado y negro; arquitectura
   medieval + tecnología + símbolos místicos. Todo es diseño
   ORIGINAL de la presentación (no reproduce viñetas, logotipos ni
   diseños oficiales); las imágenes autorizadas se añaden después en
   public/assets/images/acto-5/c17/ (ver ASSETS.md).
   · Head17: encabezado imperial con etiqueta de procedencia.
   · Imperial: panel de interfaz imperial (bordes plateados, remaches).
   · Line17: línea de texto con rombo. Note17: aviso/aclaración.
   · Castle: paisaje de Latveria (montañas, pueblo, castillo, antenas).
   · Sigil: círculo místico con glifos inventados.
   · ComicFrame: viñeta con trama (imagen autorizada opcional).
   · TimePlatform: dispositivo temporal conceptual.
   · Helm: casco metálico genérico (transición Iron Man → Doom).
   · Motes: partículas Canvas 2D (polvo verde, brasas, energía).
   ═══════════════════════════════════════════════════════════════ */

const rel = (c: string) => (/\b(absolute|fixed)\b/.test(c) ? '' : 'relative')

export function Head17({ kicker, title, tag, sub, color = EMERALD, className = '' }: { kicker: string; title: string; tag?: OriginKind | OriginKind[]; sub?: string; color?: string; className?: string }) {
  const tags = tag ? (Array.isArray(tag) ? tag : [tag]) : []
  return (
    <div className={`absolute left-[5cqw] top-[6cqh] ${className}`}>
      <div className="flex items-center gap-[0.8cqw]">
        <span className="font-mono text-[0.68cqw] uppercase tracking-[0.35em]" style={{ color }}>
          {kicker}
        </span>
        {tags.map((t) => (
          <OriginTag key={t} kind={t} />
        ))}
      </div>
      <h2 className="mt-[0.8cqh] font-regal text-[2.7cqw] font-bold uppercase leading-none tracking-[0.06em] text-[#E8EEEA]" style={{ textShadow: `0 0 1.4cqw ${color}55` }}>
        {title}
      </h2>
      {sub && <p className="mt-[0.9cqh] max-w-[52cqw] font-body text-[1.02cqw] font-light leading-snug text-white/75">{sub}</p>}
    </div>
  )
}

export function Imperial({ children, className = '', color = EMERALD, title, tag, style }: { children?: ReactNode; className?: string; color?: string; title?: string; tag?: OriginKind; style?: CSSProperties }) {
  return (
    <div className={`${rel(className)} border bg-[#020a05]/80 ${className}`} style={{ borderColor: `${color}55`, boxShadow: `inset 0 0 2cqw rgb(0 0 0 / 0.7), 0 0 1.2cqw ${color}14`, ...style }}>
      {(title || tag) && (
        <div className="flex items-center justify-between gap-[0.8cqw] border-b px-[1cqw] py-[0.5cqh]" style={{ borderColor: `${color}33`, background: `linear-gradient(90deg, ${color}26, transparent)` }}>
          {title && <span className="font-regal text-[0.9cqw] font-bold uppercase tracking-[0.14em] text-[#E8EEEA]">{title}</span>}
          {tag && <OriginTag kind={tag} />}
        </div>
      )}
      <div className="px-[1cqw] py-[0.9cqh]">{children}</div>
      <Corners size="0.7cqw" className="border-[#C9D3CF]/45" />
    </div>
  )
}

export function Line17({ children, color = EMERALD, className = '' }: { children: ReactNode; color?: string; className?: string }) {
  return (
    <p className={`flex gap-[0.6cqw] font-body text-[0.98cqw] leading-snug text-white/88 ${className}`}>
      <span className="mt-[0.9cqh] size-[0.42cqw] shrink-0 rotate-45" style={{ background: color }} />
      <span>{children}</span>
    </p>
  )
}

/** Aclaración destacada (qué NO se afirma). */
export function Note17({ children, className = '', color = GOLD17 }: { children: ReactNode; className?: string; color?: string }) {
  return (
    <div className={`${rel(className)} flex gap-[0.8cqw] border px-[1cqw] py-[0.8cqh] ${className}`} style={{ borderColor: `${color}66`, background: `${color}12` }}>
      <span className="font-hud text-[1.1cqw] font-bold leading-none" style={{ color }}>
        !
      </span>
      <div className="font-body text-[0.9cqw] leading-snug text-white/85">{children}</div>
    </div>
  )
}

/** Paisaje de Latveria (diseño propio): montañas, pueblo, castillo con torres y antenas. */
export function Castle({ className = '', night = 1, lights = true }: { className?: string; night?: number; lights?: boolean }) {
  return (
    <svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMax slice" className={className} aria-hidden>
      <defs>
        <linearGradient id="c17-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={night > 0.5 ? '#010302' : '#2a3a34'} />
          <stop offset="0.7" stopColor={night > 0.5 ? '#0b2016' : '#7a9a88'} />
          <stop offset="1" stopColor="#123020" />
        </linearGradient>
      </defs>
      <rect width="320" height="180" fill="url(#c17-sky)" />
      <circle cx="262" cy="34" r="10" fill="#E8EEEA" opacity="0.5" />
      <path d="M0 120 L30 80 L52 100 L84 56 L112 92 L140 70 L170 104 L200 62 L232 96 L262 66 L292 98 L320 78 L320 180 L0 180 Z" fill="#06140c" />
      <path d="M0 138 L40 112 L74 128 L110 108 L150 130 L196 114 L240 132 L280 116 L320 130 L320 180 L0 180 Z" fill="#0a1e12" />
      <g className="js-castle" fill="#030805" stroke={STEEL} strokeOpacity="0.5" strokeWidth="0.6">
        <path d="M128 120 L128 70 L136 62 L144 70 L144 120 Z" />
        <path d="M150 120 L150 44 L160 30 L170 44 L170 120 Z" />
        <path d="M176 120 L176 66 L184 58 L192 66 L192 120 Z" />
        <rect x="118" y="96" width="84" height="26" />
        <path d="M118 96 L118 90 L124 90 L124 96 M130 96 L130 90 L136 90 L136 96 M184 96 L184 90 L190 90 L190 96 M196 96 L196 90 L202 90 L202 96" />
        <line x1="160" y1="30" x2="160" y2="14" stroke={EMERALD} strokeOpacity="0.9" />
        <circle cx="160" cy="13" r="1.6" fill={EMERALD} />
        <path d="M136 62 L136 52 M184 58 L184 46" stroke={EMERALD} strokeOpacity="0.7" />
      </g>
      {lights && (
        <g fill={EMERALD} opacity="0.85">
          {[
            [158, 56], [162, 70], [140, 84], [180, 80], [156, 104], [166, 104],
          ].map(([x, y]) => (
            <rect key={`${x}-${y}`} x={x} y={y} width="2" height="3" />
          ))}
        </g>
      )}
      <g className="js-village" fill="#08140c" stroke="#1E3A28" strokeWidth="0.5">
        {[20, 46, 70, 230, 256, 284].map((x, i) => (
          <path key={x} d={`M${x} 160 L${x} ${146 - (i % 2) * 4} L${x + 9} ${138 - (i % 2) * 4} L${x + 18} ${146 - (i % 2) * 4} L${x + 18} 160 Z`} />
        ))}
      </g>
      {lights && (
        <g fill="#F2D88A" opacity="0.7">
          {[24, 52, 76, 236, 262, 290].map((x) => (
            <rect key={x} x={x + 4} y="150" width="2" height="2.4" />
          ))}
        </g>
      )}
      <rect y="160" width="320" height="20" fill="#030805" />
    </svg>
  )
}

/** Círculo místico con glifos inventados (no son símbolos reales ni oficiales). */
export function Sigil({ className = '', color = MYSTIC, style, spin = true }: { className?: string; color?: string; style?: CSSProperties; spin?: boolean }) {
  const glyphs = ['M-4 -4 L4 4 M4 -4 L0 0', 'M0 -5 L0 5 M-4 0 L4 0', 'M-4 4 L0 -4 L4 4', 'M-3 -4 Q4 0 -3 4', 'M-4 -2 L4 -2 M-4 2 L4 2', 'M0 -5 L4 0 L0 5 L-4 0 Z']
  return (
    <svg viewBox="-100 -100 200 200" className={className} style={style} aria-hidden>
      <g className={spin ? 'c17-spin' : undefined} fill="none" stroke={color} strokeWidth="1.2">
        <circle r="92" strokeOpacity="0.7" />
        <circle r="80" strokeOpacity="0.4" strokeDasharray="2 5" />
        {Array.from({ length: 12 }, (_, i) => {
          const a = (i / 12) * Math.PI * 2
          return (
            <g key={i} transform={`translate(${Math.cos(a) * 86} ${Math.sin(a) * 86}) rotate(${(i * 360) / 12 + 90})`}>
              <path d={glyphs[i % glyphs.length]} strokeWidth="1.4" />
            </g>
          )
        })}
      </g>
      <g className={spin ? 'c17-spin-rev' : undefined} fill="none" stroke={color} strokeWidth="1.2" strokeOpacity="0.85">
        <path d="M0 -66 L57 33 L-57 33 Z" />
        <path d="M0 66 L57 -33 L-57 -33 Z" strokeOpacity="0.5" />
        <circle r="34" />
      </g>
      <circle r="10" fill={color} opacity="0.5" />
    </svg>
  )
}

/** Viñeta con trama de puntos. Si existe `src` (imagen autorizada) se usa esa imagen. */
export function ComicFrame({ src, alt, caption, children, className = '', color = GOLD17 }: { src?: string; alt?: string; caption?: string; children?: ReactNode; className?: string; color?: string }) {
  const fallback = (
    <div className="absolute inset-0" style={{ backgroundColor: '#0c120e', backgroundImage: `radial-gradient(${color}33 1px, transparent 1.4px)`, backgroundSize: '0.7cqw 0.7cqw' }}>
      {children}
    </div>
  )
  return (
    <div className={`${rel(className)} overflow-hidden border-[0.25cqw] border-[#E8EEEA] bg-black ${className}`} style={{ boxShadow: '0.4cqw 0.4cqw 0 rgb(0 0 0 / 0.7)' }}>
      {src ? <AssetOr src={src} alt={alt} className="absolute inset-0 h-full w-full" fallback={fallback} /> : fallback}
      {caption && <span className="absolute left-0 top-0 bg-[#F2E6C8] px-[0.5cqw] py-[0.15cqh] font-hud text-[0.62cqw] font-bold uppercase tracking-[0.1em] text-[#111]">{caption}</span>}
    </div>
  )
}

/** Plataforma temporal conceptual (diseño propio). Clases: .js-ring (anillos), .js-beam (haz). */
export function TimePlatform({ className = '', color = EMERALD, style }: { className?: string; color?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 200 200" className={className} style={style} aria-hidden>
      <ellipse cx="100" cy="160" rx="80" ry="18" fill="#0a1a10" stroke={SILVER} strokeOpacity="0.6" strokeWidth="1.5" />
      <ellipse cx="100" cy="156" rx="64" ry="13" fill="none" stroke={color} strokeWidth="1.5" strokeDasharray="6 4" />
      <path d="M36 160 L36 172 Q100 196 164 172 L164 160" fill="#06100a" stroke={STEEL} strokeOpacity="0.5" />
      <g className="js-beam">
        <path d="M44 156 L70 30 L130 30 L156 156 Z" fill={color} opacity="0.12" />
        <line x1="100" y1="30" x2="100" y2="156" stroke={color} strokeOpacity="0.5" strokeDasharray="2 6" />
      </g>
      <g className="js-ring" fill="none" stroke={color} strokeWidth="2">
        <ellipse cx="100" cy="120" rx="50" ry="10" strokeOpacity="0.8" />
        <ellipse cx="100" cy="84" rx="40" ry="8" strokeOpacity="0.6" />
        <ellipse cx="100" cy="52" rx="30" ry="6" strokeOpacity="0.45" />
      </g>
      {[-1, 1].map((s) => (
        <path key={s} d={`M${100 + s * 74} 158 L${100 + s * 62} 40 L${100 + s * 54} 40`} fill="none" stroke={SILVER} strokeOpacity="0.55" strokeWidth="2" />
      ))}
    </svg>
  )
}

/** Casco metálico genérico de color rojo y dorado (no reproduce el diseño oficial). */
export function Helm({ className = '', style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 120 160" className={className} style={style} aria-hidden>
      <path d="M60 6 C 98 6 112 36 110 80 C 108 120 90 150 60 154 C 30 150 12 120 10 80 C 8 36 22 6 60 6 Z" fill="#A8281E" stroke="#3A0A06" strokeWidth="2" />
      <path d="M30 50 Q60 36 90 50 L86 120 Q60 140 34 120 Z" fill="#D8A84A" stroke="#5A3A0A" strokeWidth="1.5" />
      <path d="M38 70 L54 72 L52 77 L38 76 Z M82 70 L66 72 L68 77 L82 76 Z" fill="#E8F4FF" style={{ filter: 'drop-shadow(0 0 3px #BFE4FF)' }} />
      <path d="M46 116 L74 116" stroke="#5A3A0A" strokeWidth="2" />
    </svg>
  )
}

type MoteKind = 'dust' | 'embers' | 'energy' | 'snow'

/**
 * Partículas Canvas 2D (sprites pre-renderizados, DPR ≤ 1.25, se congelan con la pausa).
 * `energy`: convergen hacia el centro (escena 24). `power` 0–1 escala densidad y brillo.
 */
export function Motes({ kind = 'dust', color = EMERALD, className = 'absolute inset-0', power = 1, count = 70 }: { kind?: MoteKind; color?: string; className?: string; power?: number; count?: number }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const st = useRef<{ glow: HTMLCanvasElement | null; color: string; ps: { x: number; y: number; v: number; s: number; p: number }[] }>({ glow: null, color: '', ps: [] })
  useCanvasLoop(ref, (ctx, w, h, dt, t) => {
    const s = st.current
    if (!s.glow || s.color !== color) {
      const hex = color.replace('#', '')
      const rgb = `${parseInt(hex.slice(0, 2), 16)},${parseInt(hex.slice(2, 4), 16)},${parseInt(hex.slice(4, 6), 16)}`
      s.glow = makeGlow(rgb, 64)
      s.color = color
    }
    if (s.ps.length !== count) s.ps = Array.from({ length: count }, (_, i) => ({ x: ((i * 97) % 100) / 100, y: ((i * 61) % 100) / 100, v: 0.3 + ((i * 13) % 10) / 14, s: 0.5 + ((i * 7) % 10) / 10, p: i * 1.7 }))
    ctx.clearRect(0, 0, w, h)
    ctx.globalCompositeOperation = 'lighter'
    const size = Math.min(w, h) * 0.02
    for (const p of s.ps) {
      if (kind === 'energy') {
        const ang = p.p + t * 0.4 * p.v
        const r0 = ((p.y + t * 0.08 * p.v) % 1) * 0.55
        const r = 0.55 - r0
        const x = w / 2 + Math.cos(ang) * r * w * 0.7
        const y = h / 2 + Math.sin(ang) * r * h * 0.9
        ctx.globalAlpha = Math.min(1, power * (0.25 + r0 * 1.4))
        const z = size * p.s * (0.35 + power * 0.45)
        ctx.drawImage(s.glow, x - z, y - z, z * 2, z * 2)
        continue
      }
      if (kind === 'embers') p.y -= dt * 0.05 * p.v
      else if (kind === 'snow') p.y += dt * 0.04 * p.v
      else p.y -= dt * 0.012 * p.v
      if (p.y < -0.05) p.y = 1.05
      if (p.y > 1.05) p.y = -0.05
      const x = (p.x + Math.sin(t * 0.3 + p.p) * 0.02) * w
      ctx.globalAlpha = power * (0.25 + 0.35 * Math.sin(t * p.v + p.p) ** 2)
      const z = size * p.s * (kind === 'snow' ? 0.5 : 1)
      ctx.drawImage(s.glow, x - z, p.y * h - z, z * 2, z * 2)
    }
    ctx.globalAlpha = 1
    ctx.globalCompositeOperation = 'source-over'
  })
  return <canvas ref={ref} className={`pointer-events-none h-full w-full ${className}`} aria-hidden />
}

/** Placa de nombre imperial (VICTOR VON DOOM / DOCTOR DOOM). */
export function NamePlate({ top, main, className = '' }: { top?: string; main: string; className?: string }) {
  return (
    <div className={`text-center ${className}`}>
      {top && <p className="font-regal text-[1.6cqw] font-bold uppercase tracking-[0.5em] text-[#C9D3CF]">{top}</p>}
      <p className="mt-[0.8cqh] font-display text-[6.4cqw] uppercase leading-none tracking-[0.12em] text-[#E8EEEA]" style={{ textShadow: `0 0 2.4cqw ${EMERALD}, 0 0 0.4cqw #000` }}>
        {main}
      </p>
    </div>
  )
}
