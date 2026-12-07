import type { CSSProperties, ReactNode } from 'react'
import { Corners } from '../../../scenes/kit/Kit'
import { AssetOr } from '../../acto-1/c03/GemIcon'
import type { Person } from '../../acto-3/c12/data12'
import { Face } from '../../acto-3/c12/kit12'
import { CAST_DIR16, CREAM, DOOM, FF, GALACTUS, HERBIE, METAL, ORANGE, SKY, SURFER } from './data16'

/* ═══════════════════════════════════════════════════════════════
   Kit visual del Capítulo 16 · retrofuturismo de los años 60.
   Todas las figuras son representaciones ORIGINALES de la
   presentación (siluetas, formas geométricas), no recreaciones del
   diseño de la película. Las imágenes oficiales se añaden después
   en public/assets/images/acto-4/c16/ (ver ASSETS.md).
   · Head16: encabezado de escena retro.
   · RetroPanel: panel crema/plateado de instrumento analógico.
   · RetroTv: televisor de época (usa una pantalla con líneas CRT).
   · Figure16: silueta humana genérica con varias posturas.
   · Colossus: gigante cósmico abstracto por capas (Galactus).
   · Herbie: robot asistente (diseño propio).
   · MetalMask: máscara metálica genérica (diseño propio).
   · Dial: medidor analógico. Stars: campo de estrellas estático.
   · RetroCity: Nueva York de Tierra-828 (diseño propio).
   ═══════════════════════════════════════════════════════════════ */

const rel = (c: string) => (/\b(absolute|fixed)\b/.test(c) ? '' : 'relative')

export function Head16({ kicker, title, color = SKY, sub, className = '' }: { kicker: string; title: string; color?: string; sub?: string; className?: string }) {
  return (
    <div className={`absolute left-[5cqw] top-[6.5cqh] ${className}`}>
      <p className="inline-block rounded-full border px-[0.9cqw] py-[0.25cqh] font-hud text-[0.78cqw] font-bold uppercase tracking-[0.35em]" style={{ color, borderColor: `${color}77` }}>
        {kicker}
      </p>
      <h2 className="mt-[0.8cqh] font-display text-[3cqw] uppercase italic leading-none tracking-[0.02em] text-[#F6F1E4]" style={{ textShadow: `0.18cqw 0.18cqw 0 ${color}66` }}>
        {title}
      </h2>
      {sub && <p className="mt-[0.8cqh] max-w-[50cqw] font-body text-[1.02cqw] font-light leading-snug text-white/75">{sub}</p>}
    </div>
  )
}

/** Panel de instrumento retro: bordes redondeados crema, tornillos en las esquinas. */
export function RetroPanel({ children, className = '', color = CREAM, title, code, style, dark = true }: { children?: ReactNode; className?: string; color?: string; title?: string; code?: string; style?: CSSProperties; dark?: boolean }) {
  return (
    <div className={`${rel(className)} rounded-[0.9cqw] border-2 ${dark ? 'bg-[#0A1C26]/88' : 'bg-[#F2E6C8]/95'} ${className}`} style={{ borderColor: `${color}66`, boxShadow: `inset 0 0 1.4cqw rgb(0 0 0 / 0.45), 0 0.6cqh 1.6cqw rgb(0 0 0 / 0.35)`, ...style }}>
      {(title || code) && (
        <div className="flex items-center justify-between gap-[1cqw] rounded-t-[0.7cqw] border-b px-[1cqw] py-[0.45cqh]" style={{ borderColor: `${color}44`, background: `${color}1c` }}>
          <span className={`font-hud text-[0.82cqw] font-bold uppercase tracking-[0.18em] ${dark ? 'text-[#F6F1E4]' : 'text-[#0B2433]'}`}>{title}</span>
          {code && <span className="font-mono text-[0.55cqw] uppercase tracking-[0.2em]" style={{ color }}>{code}</span>}
        </div>
      )}
      <div className="px-[1cqw] py-[0.9cqh]">{children}</div>
      {['left-[0.4cqw] top-[0.5cqh]', 'right-[0.4cqw] top-[0.5cqh]', 'bottom-[0.5cqh] left-[0.4cqw]', 'bottom-[0.5cqh] right-[0.4cqw]'].map((p) => (
        <span key={p} className={`pointer-events-none absolute ${p} size-[0.35cqw] rounded-full`} style={{ background: `${color}55` }} />
      ))}
    </div>
  )
}

/** Televisor de los años 60: mueble crema, antena y pantalla con líneas CRT. */
export function RetroTv({ children, className = '', label, color = ORANGE, style }: { children?: ReactNode; className?: string; label?: string; color?: string; style?: CSSProperties }) {
  return (
    <div className={`${rel(className)} ${className}`} style={style}>
      <svg viewBox="0 0 100 20" className="absolute -top-[18%] left-[20%] h-[20%] w-[60%]" aria-hidden preserveAspectRatio="none">
        <path d="M50 20 L20 0 M50 20 L82 2" stroke={METAL} strokeWidth="1.6" fill="none" />
      </svg>
      <div className="relative h-full w-full rounded-[1.4cqw] border-[0.35cqw] p-[0.7cqw]" style={{ borderColor: '#D8CBA8', background: 'linear-gradient(160deg, #EFE3C2, #C9B98E)' }}>
        <div className="relative h-[86%] overflow-hidden rounded-[1.2cqw] bg-[#0b1418]" style={{ boxShadow: 'inset 0 0 2cqw rgb(0 0 0 / 0.95)' }}>
          {children}
          <div className="pointer-events-none absolute inset-0" style={{ background: 'repeating-linear-gradient(to bottom, rgb(255 255 255 / 0.05) 0 1px, transparent 1px 3px)' }} />
          <div className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(ellipse at center, transparent 55%, rgb(0 0 0 / 0.6))' }} />
        </div>
        <div className="flex h-[14%] items-center justify-between px-[0.5cqw]">
          <span className="truncate font-mono text-[0.55cqw] uppercase tracking-[0.2em] text-[#5A4A2A]">{label}</span>
          <span className="flex gap-[0.4cqw]">
            <span className="size-[0.8cqw] rounded-full border border-[#5A4A2A]/50" style={{ background: color }} />
            <span className="size-[0.8cqw] rounded-full border border-[#5A4A2A]/50 bg-[#B8A880]" />
          </span>
        </div>
      </div>
    </div>
  )
}

export type Pose = 'stand' | 'stretch' | 'fly' | 'heavy' | 'child' | 'shield' | 'cloak' | 'reach'

/** Silueta humana genérica (no reproduce el diseño de ningún personaje). */
export function Figure16({ pose = 'stand', color = SKY, glow, className = '', style, fill = '#0A1A24' }: { pose?: Pose; color?: string; glow?: string; className?: string; style?: CSSProperties; fill?: string }) {
  const limb = { stroke: fill, strokeWidth: pose === 'heavy' ? 15 : pose === 'child' ? 8 : 10, strokeLinecap: 'round' as const, fill: 'none' }
  const edge = { stroke: color, strokeWidth: 1.4, fill: 'none', strokeLinecap: 'round' as const, opacity: 0.9 }
  const body = (() => {
    switch (pose) {
      case 'stretch':
        return { head: [50, 30], torso: 'M38 46 Q50 42 62 46 L60 112 L40 112 Z', limbs: ['M40 50 Q20 70 24 104', 'M60 50 C 90 40, 120 70, 96 30 S 150 10, 170 30', 'M44 112 L40 180', 'M56 112 L62 180'] }
      case 'fly':
        return { head: [86, 64], torso: 'M74 70 L30 62 L28 84 L74 84 Z', limbs: ['M74 72 L100 50', 'M74 82 L102 96', 'M30 68 L2 60', 'M30 80 L4 88'] }
      case 'heavy':
        return { head: [50, 34], torso: 'M24 50 Q50 40 76 50 L72 118 L28 118 Z', limbs: ['M26 56 L14 112', 'M74 56 L86 112', 'M38 118 L36 182', 'M62 118 L64 182'] }
      case 'child':
        return { head: [50, 110], torso: 'M42 122 L58 122 L57 152 L43 152 Z', limbs: ['M43 126 L36 148', 'M57 126 L64 148', 'M46 152 L45 180', 'M54 152 L55 180'] }
      case 'shield':
        return { head: [50, 30], torso: 'M38 46 Q50 42 62 46 L60 112 L40 112 Z', limbs: ['M40 50 L14 34', 'M60 50 L86 34', 'M44 112 L38 180', 'M56 112 L62 180'] }
      case 'reach':
        return { head: [50, 30], torso: 'M38 46 Q50 42 62 46 L60 112 L40 112 Z', limbs: ['M40 50 L30 100', 'M60 50 L92 66', 'M44 112 L40 180', 'M56 112 L60 180'] }
      case 'cloak':
        return { head: [50, 30], torso: 'M30 44 Q50 34 70 44 L88 184 L12 184 Z', limbs: [] }
      default:
        return { head: [50, 30], torso: 'M38 46 Q50 42 62 46 L60 112 L40 112 Z', limbs: ['M40 50 L30 104', 'M60 50 L70 104', 'M44 112 L40 180', 'M56 112 L60 180'] }
    }
  })()
  const r = pose === 'heavy' ? 14 : pose === 'child' ? 8 : 12
  return (
    <svg viewBox="0 0 100 190" className={className} style={{ overflow: 'visible', filter: glow ? `drop-shadow(0 0 0.8cqw ${glow})` : undefined, ...style }} aria-hidden>
      {pose === 'cloak' && <path d="M34 26 Q50 2 66 26 L66 46 L34 46 Z" fill={fill} stroke={color} strokeWidth="1.4" />}
      {body.limbs.map((d) => (
        <path key={`e${d}`} d={d} {...edge} strokeWidth={limb.strokeWidth + 2.4} opacity={0.55} />
      ))}
      {body.limbs.map((d) => (
        <path key={d} d={d} {...limb} />
      ))}
      <path d={body.torso} fill={fill} stroke={color} strokeWidth="1.4" />
      {pose !== 'cloak' && <circle cx={body.head[0]} cy={body.head[1]} r={r} fill={fill} stroke={color} strokeWidth="1.4" />}
    </svg>
  )
}

/** Retrato opcional (images/acto-4/c16/cast/<id>.jpg) o monograma. */
export function Face16(props: { p: Person; className?: string; dim?: boolean; label?: boolean; style?: CSSProperties }) {
  return <Face {...props} dir={CAST_DIR16} />
}

/**
 * Gigante cósmico ABSTRACTO por capas (representación original de la
 * presentación, no el diseño de la película). Clases para revelar:
 * .js-g-struct (estructura), .js-g-sil (silueta), .js-g-armor
 * (armadura), .js-g-helm (casco), .js-g-eyes (brillo del visor).
 */
export function Colossus({ className = '', style, color = GALACTUS }: { className?: string; style?: CSSProperties; color?: string }) {
  return (
    <svg viewBox="0 0 400 600" className={className} style={style} aria-hidden>
      <defs>
        <linearGradient id="c16-col-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1a1030" />
          <stop offset="1" stopColor="#05030a" />
        </linearGradient>
        <radialGradient id="c16-col-halo">
          <stop offset="0" stopColor={color} stopOpacity="0.45" />
          <stop offset="1" stopColor={color} stopOpacity="0" />
        </radialGradient>
      </defs>
      <g className="js-g-struct">
        <circle cx="200" cy="300" r="290" fill="url(#c16-col-halo)" />
        {[260, 220, 180].map((r, i) => (
          <circle key={r} cx="200" cy="300" r={r} fill="none" stroke={color} strokeOpacity={0.25 - i * 0.05} strokeWidth="2" strokeDasharray={i === 1 ? '6 10' : undefined} />
        ))}
        {Array.from({ length: 12 }, (_, i) => {
          const a = (i / 12) * Math.PI * 2
          return <line key={i} x1={200 + Math.cos(a) * 180} y1={300 + Math.sin(a) * 180} x2={200 + Math.cos(a) * 270} y2={300 + Math.sin(a) * 270} stroke={color} strokeOpacity="0.22" strokeWidth="2" />
        })}
      </g>
      <g className="js-g-sil">
        <path d="M200 70 C 232 70 250 96 250 130 L252 160 L330 196 L356 330 L326 470 L290 470 L300 330 L280 250 L276 600 L124 600 L120 250 L100 330 L110 470 L74 470 L44 330 L70 196 L148 160 L150 130 C 150 96 168 70 200 70 Z" fill="url(#c16-col-body)" stroke={color} strokeOpacity="0.6" strokeWidth="2" />
      </g>
      <g className="js-g-armor" fill="none" stroke={color} strokeWidth="2.4" strokeOpacity="0.85">
        <path d="M150 196 L200 240 L250 196" />
        <path d="M140 230 L200 282 L260 230" />
        <path d="M132 300 L268 300 M136 360 L264 360 M140 420 L260 420" strokeOpacity="0.5" />
        <path d="M200 282 L200 600" strokeOpacity="0.4" />
        <path d="M72 200 L112 250 M328 200 L288 250" />
        <rect x="56" y="300" width="40" height="70" rx="8" />
        <rect x="304" y="300" width="40" height="70" rx="8" />
      </g>
      <g className="js-g-helm">
        <path d="M152 140 C 150 92 172 62 200 62 C 228 62 250 92 248 140 L240 168 L160 168 Z" fill="#120a22" stroke={color} strokeWidth="3" />
        <path d="M170 76 L200 56 L230 76" fill="none" stroke={color} strokeWidth="3" strokeOpacity="0.7" />
      </g>
      <g className="js-g-eyes">
        <rect x="168" y="118" width="64" height="9" rx="4" fill="#E8DAFF" />
        <rect x="196" y="118" width="8" height="34" rx="3" fill="#E8DAFF" opacity="0.7" />
        <rect x="158" y="110" width="84" height="25" rx="10" fill={color} opacity="0.35" />
      </g>
    </svg>
  )
}

/** Robot asistente del laboratorio (diseño propio, no el de la película). */
export function Herbie({ className = '', style, on = true }: { className?: string; style?: CSSProperties; on?: boolean }) {
  return (
    <svg viewBox="0 0 100 120" className={className} style={style} aria-hidden>
      <ellipse cx="50" cy="114" rx="26" ry="4" fill="#000" opacity="0.35" />
      <path d="M30 98 L70 98 L64 108 L36 108 Z" fill={METAL} />
      <rect x="47" y="70" width="6" height="30" fill={METAL} />
      <ellipse cx="50" cy="46" rx="34" ry="30" fill={HERBIE} stroke="#8A8270" strokeWidth="2" />
      <ellipse cx="50" cy="40" rx="24" ry="14" fill="#14262E" />
      <circle cx="50" cy="40" r="8" fill={on ? SKY : '#33444a'} style={{ filter: on ? `drop-shadow(0 0 4px ${SKY})` : undefined }} />
      <circle cx="50" cy="40" r="3" fill="#fff" opacity={on ? 0.9 : 0.2} />
      <path d="M26 60 Q50 72 74 60" fill="none" stroke="#8A8270" strokeWidth="2" />
      <line x1="50" y1="16" x2="50" y2="6" stroke={METAL} strokeWidth="2" />
      <circle cx="50" cy="5" r="3" fill={ORANGE} />
    </svg>
  )
}

/** Máscara metálica genérica (diseño propio de la presentación). */
export function MetalMask({ className = '', style, glow = DOOM }: { className?: string; style?: CSSProperties; glow?: string }) {
  return (
    <svg viewBox="0 0 120 160" className={className} style={style} aria-hidden>
      <defs>
        <linearGradient id="c16-mask" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#E8EEEA" />
          <stop offset="0.45" stopColor={METAL} />
          <stop offset="1" stopColor="#3A4440" />
        </linearGradient>
      </defs>
      <path d="M60 6 C 96 6 112 34 110 76 C 108 118 88 150 60 154 C 32 150 12 118 10 76 C 8 34 24 6 60 6 Z" fill="url(#c16-mask)" stroke="#1E2A24" strokeWidth="2" />
      <path d="M28 66 L52 70 L50 76 L28 74 Z M92 66 L68 70 L70 76 L92 74 Z" fill="#050806" />
      <path d="M60 30 L60 120" stroke="#1E2A24" strokeOpacity="0.35" strokeWidth="1.5" />
      <path d="M22 50 Q60 40 98 50" fill="none" stroke="#1E2A24" strokeOpacity="0.4" strokeWidth="1.5" />
      <path d="M44 126 L76 126" stroke="#050806" strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="60" cy="80" rx="58" ry="78" fill="none" stroke={glow} strokeOpacity="0.25" strokeWidth="3" />
    </svg>
  )
}

/** Medidor analógico retro (aguja de 0 a 1). */
export function Dial({ value, label, color = ORANGE, className = '', sub }: { value: number; label: string; color?: string; className?: string; sub?: string }) {
  const a = -120 + Math.max(0, Math.min(1, value)) * 240
  return (
    <div className={`${rel(className)} text-center ${className}`}>
      <svg viewBox="0 0 100 70" className="w-full" aria-hidden>
        <path d="M12 60 A 40 40 0 1 1 88 60" fill="#F2E6C8" fillOpacity="0.08" stroke={CREAM} strokeOpacity="0.5" strokeWidth="2" />
        {Array.from({ length: 9 }, (_, i) => {
          const t = ((-120 + i * 30) * Math.PI) / 180
          return <line key={i} x1={50 + Math.sin(t) * 34} y1={50 - Math.cos(t) * 34} x2={50 + Math.sin(t) * 40} y2={50 - Math.cos(t) * 40} stroke={i >= 7 ? '#FF5A4A' : CREAM} strokeOpacity="0.7" strokeWidth="1.6" />
        })}
        <g style={{ transform: `rotate(${a}deg)`, transformOrigin: '50px 50px', transition: 'transform 0.5s cubic-bezier(.3,1.4,.5,1)' }}>
          <line x1="50" y1="50" x2="50" y2="16" stroke={color} strokeWidth="2.4" strokeLinecap="round" />
        </g>
        <circle cx="50" cy="50" r="4" fill={color} />
      </svg>
      <p className="-mt-[0.6cqh] font-hud text-[0.66cqw] font-bold uppercase tracking-[0.18em] text-[#F2E6C8]">{label}</p>
      {sub && <p className="font-mono text-[0.52cqw] uppercase tracking-[0.12em] text-white/50">{sub}</p>}
    </div>
  )
}

/** Campo de estrellas estático y determinista. */
export function Stars({ n = 90, className = 'absolute inset-0', seed = 1 }: { n?: number; className?: string; seed?: number }) {
  return (
    <div className={`pointer-events-none ${className}`} aria-hidden>
      {Array.from({ length: n }, (_, i) => {
        const k = i * 7 + seed * 13
        return <span key={i} className="absolute rounded-full bg-white" style={{ left: `${(k * 37) % 100}%`, top: `${(k * 53) % 100}%`, width: `${0.08 + (k % 3) * 0.06}cqw`, height: `${0.08 + (k % 3) * 0.06}cqw`, opacity: 0.2 + ((k * 7) % 10) / 14 }} />
      })}
    </div>
  )
}

/** Nave retro de los Cuatro Fantásticos (diseño propio). */
export function RetroShip({ className = '', style, color = FF }: { className?: string; style?: CSSProperties; color?: string }) {
  return (
    <svg viewBox="0 0 120 60" className={className} style={style} aria-hidden>
      <path d="M8 34 Q30 14 70 16 Q104 18 116 32 Q104 44 70 46 Q30 48 8 34 Z" fill="#E6ECF2" stroke="#7A8A9A" strokeWidth="1.4" />
      <path d="M40 20 Q60 6 84 20" fill={SKY} fillOpacity="0.85" stroke="#7A8A9A" strokeWidth="1.2" />
      <path d="M20 40 L4 52 L30 44 Z M20 28 L4 16 L30 24 Z" fill="#C8D2E0" stroke="#7A8A9A" strokeWidth="1" />
      <circle cx="76" cy="32" r="6" fill="none" stroke={color} strokeWidth="2" />
      <path d="M78 27 L78 37 M78 27 L72 34 L81 34" stroke={color} strokeWidth="1.6" fill="none" />
      <ellipse cx="6" cy="34" rx="4" ry="6" fill={ORANGE} opacity="0.9" />
    </svg>
  )
}

/** Nueva York de Tierra-828: torres, monorraíl y coches voladores (diseño propio). */
export function RetroCity({ className = '', dusk = 0 }: { className?: string; dusk?: number }) {
  return (
    <svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMax slice" className={className} aria-hidden>
      <defs>
        <linearGradient id="c16-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={dusk > 0.5 ? '#0a0a1a' : '#5FB4D8'} />
          <stop offset="0.6" stopColor={dusk > 0.5 ? '#2a1a3a' : '#BFE4F0'} />
          <stop offset="1" stopColor={dusk > 0.5 ? '#3a2a3a' : '#F6D9A8'} />
        </linearGradient>
      </defs>
      <rect width="320" height="180" fill="url(#c16-sky)" />
      <circle cx="250" cy="52" r="16" fill="#FFF2D0" opacity={dusk > 0.5 ? 0.15 : 0.7} />
      <g fill="#E9E1CB" stroke="#7A8A9A" strokeWidth="0.6">
        <rect x="14" y="96" width="22" height="84" rx="3" />
        <rect x="44" y="70" width="12" height="110" />
        <ellipse cx="50" cy="70" rx="20" ry="5" fill={SKY} />
        <path d="M70 180 L84 60 L98 180 Z" fill="#DCE6EE" />
        <rect x="104" y="88" width="30" height="92" rx="12" />
        <rect x="142" y="40" width="20" height="140" fill="#F6F1E4" />
        <rect x="146" y="30" width="12" height="12" fill={FF} />
        <text x="152" y="39" fontSize="8" textAnchor="middle" fill="#fff" fontFamily="Anton">4</text>
        <rect x="170" y="100" width="26" height="80" />
        <circle cx="216" cy="96" r="12" fill="#DCE6EE" />
        <rect x="213" y="104" width="6" height="76" />
        <rect x="230" y="76" width="18" height="104" rx="6" />
        <path d="M258 180 L268 110 L290 110 L300 180 Z" />
      </g>
      <g fill={ORANGE} opacity="0.6">
        {Array.from({ length: 40 }, (_, i) => (
          <rect key={i} x={16 + ((i * 41) % 290)} y={100 + ((i * 23) % 70)} width="2" height="2.4" />
        ))}
      </g>
      <path d="M0 132 Q160 112 320 134" fill="none" stroke={METAL} strokeWidth="2" />
      <rect className="js-mono" x="40" y="118" width="28" height="7" rx="3.5" fill="#F6F1E4" stroke={ORANGE} strokeWidth="1" />
      <g className="js-cars" fill="#F6F1E4" stroke={FF} strokeWidth="0.8">
        <ellipse cx="80" cy="54" rx="9" ry="3" />
        <ellipse cx="200" cy="66" rx="8" ry="2.6" />
        <ellipse cx="280" cy="80" rx="7" ry="2.4" />
      </g>
      <rect y="168" width="320" height="12" fill="#2a3a44" />
    </svg>
  )
}

/** Tabla plateada con estela (forma genérica, sin figura). */
export function SilverBoard({ className = '', style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 200 60" className={className} style={style} aria-hidden>
      <defs>
        <linearGradient id="c16-trail" x1="0" x2="1">
          <stop offset="0" stopColor={SURFER} stopOpacity="0" />
          <stop offset="1" stopColor={SURFER} stopOpacity="0.8" />
        </linearGradient>
        <linearGradient id="c16-board" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#8A9AB0" />
        </linearGradient>
      </defs>
      <path d="M0 34 L130 28 L130 40 Z" fill="url(#c16-trail)" />
      <ellipse cx="160" cy="34" rx="38" ry="7" fill="url(#c16-board)" />
      <ellipse cx="160" cy="32" rx="30" ry="3" fill="#fff" opacity="0.8" />
    </svg>
  )
}

/** Marca de esquina dorada para pantallas emocionales. */
export function WarmFrame({ className = '' }: { className?: string }) {
  return <Corners size="1.2cqw" className={`border-[#FFD27A]/50 ${className}`} />
}

/** Imagen oficial opcional o respaldo. */
export function Official({ src, alt, className = '', children }: { src: string; alt: string; className?: string; children: ReactNode }) {
  return <AssetOr src={src} alt={alt} className={className} fallback={children} />
}
