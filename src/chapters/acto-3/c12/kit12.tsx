import { useEffect, type CSSProperties, type ReactNode } from 'react'
import { useStore } from '../../../lib/createStore'
import { Corners } from '../../../scenes/kit/Kit'
import { AssetOr } from '../../acto-1/c03/GemIcon'
import { Source } from '../../shared/tva/TvaKit'
import type { SourceKind } from '../../shared/tva/tvaTheme'
import { addTo12, BLUE, c12, CAST_DIR, ICE, type Person, RECRUIT_BY_ID, RECRUITS, sfx12, SILVER } from './data12'

/* ═══════════════════════════════════════════════════════════════
   Kit visual del Capítulo 12 · identidad del Acto III.
   Azul eléctrico, negro y plateado; cada bloque narrativo añade
   su color (Capitán América, diez anillos, Thor, reino cuántico…).
   · Head12: encabezado de escena.
   · Face: retrato opcional (images/acto-3/c12/cast/<id>.jpg) o monograma.
   · Panel: panel de interfaz con esquinas plateadas.
   · Fact: hecho con etiqueta de procedencia (Source).
   · RecruitTicker: interfaz de reclutamiento que se completa durante
     el capítulo (selección educativa, no la formación oficial).
   ═══════════════════════════════════════════════════════════════ */

const rel = (c: string) => (/\b(absolute|fixed)\b/.test(c) ? '' : 'relative')

export function Head12({ kicker, title, color = BLUE, sub, className = '' }: { kicker: string; title: string; color?: string; sub?: string; className?: string }) {
  return (
    <div className={`absolute left-[5cqw] top-[7cqh] ${className}`}>
      <p className="font-hud text-[0.9cqw] font-bold uppercase tracking-[0.35em]" style={{ color }}>
        {kicker}
      </p>
      <h2 className="mt-[0.4cqh] font-display text-[3cqw] uppercase leading-none text-white" style={{ textShadow: `0 0 1.4cqw ${color}66` }}>
        {title}
      </h2>
      {sub && <p className="mt-[0.8cqh] max-w-[50cqw] font-body text-[1.05cqw] font-light leading-snug text-white/75">{sub}</p>}
    </div>
  )
}

export function Face({ p, className = '', dim = false, label = true, style, dir = CAST_DIR }: { p: Person; className?: string; dim?: boolean; label?: boolean; style?: CSSProperties; dir?: string }) {
  return (
    <div className={`${rel(className)} overflow-hidden border bg-[#040810] ${className}`} style={{ borderColor: `${p.color}88`, filter: dim ? 'grayscale(1) brightness(0.45)' : undefined, ...style }}>
      <AssetOr
        src={`${dir}/${p.id}.jpg`}
        alt={p.name}
        className="absolute inset-0 h-full w-full"
        fallback={
          <div className="absolute inset-0 grid place-items-center" style={{ background: `radial-gradient(circle at 50% 35%, ${p.color}55, transparent 70%), linear-gradient(160deg, ${p.color}22, rgb(0 0 0 / 0.8))` }}>
            <svg viewBox="0 0 100 120" className="absolute inset-x-0 bottom-0 h-[70%] w-full opacity-30" aria-hidden>
              <circle cx="50" cy="40" r="20" fill={p.color} />
              <path d="M14 120 Q16 72 50 68 Q84 72 86 120 Z" fill={p.color} />
            </svg>
            <span className="relative font-display text-[1.8cqw] leading-none text-white/90">{p.mono}</span>
          </div>
        }
      />
      <div className="pointer-events-none absolute inset-0" style={{ background: 'repeating-linear-gradient(to bottom, rgb(160 200 255 / 0.05) 0 1px, transparent 1px 3px)' }} />
      {label && <span className="absolute inset-x-0 bottom-0 bg-black/75 py-[0.4cqh] text-center font-mono text-[0.55cqw] uppercase tracking-[0.12em] text-[#DCE8F6]">{p.name}</span>}
      <Corners size="0.6cqw" className="border-[#C8D2E0]/45" />
    </div>
  )
}

export function Panel({ children, className = '', color = SILVER, style }: { children?: ReactNode; className?: string; color?: string; style?: CSSProperties }) {
  return (
    <div className={`${rel(className)} border bg-black/60 backdrop-blur-[2px] ${className}`} style={{ borderColor: `${color}40`, ...style }}>
      {children}
      <Corners size="0.6cqw" className="border-white/30" />
    </div>
  )
}

/** Hecho con etiqueta de procedencia. */
export function Fact({ t, d, src = 'film', color = ICE, className = '' }: { t: string; d?: string; src?: SourceKind | null; color?: string; className?: string }) {
  return (
    <div className={`${rel(className)} border-l-[0.25cqw] py-[0.5cqh] pl-[1cqw] ${className}`} style={{ borderColor: color }}>
      <div className="flex items-center gap-[0.8cqw]">
        <p className="font-hud text-[1.05cqw] font-bold uppercase leading-tight tracking-[0.06em] text-white">{t}</p>
        {src && <Source kind={src} />}
      </div>
      {d && <p className="mt-[0.3cqh] font-body text-[0.95cqw] leading-snug text-white/75">{d}</p>}
    </div>
  )
}

/** Aviso educativo (aclaraciones del guion). */
export function Caveat({ children, className = '', color = '#F2B53A' }: { children: ReactNode; className?: string; color?: string }) {
  return (
    <div className={`${rel(className)} flex gap-[0.8cqw] border px-[1cqw] py-[0.8cqh] ${className}`} style={{ borderColor: `${color}66`, background: `${color}12` }}>
      <span className="font-hud text-[1.1cqw] font-bold leading-none" style={{ color }}>
        !
      </span>
      <p className="font-body text-[0.9cqw] leading-snug text-white/85">{children}</p>
    </div>
  )
}

/**
 * Indicador de la interfaz de reclutamiento. Con `add` y `on`, añade ese
 * expediente al store (una sola vez) y lo anuncia.
 */
export function RecruitTicker({ add, on = true, className = 'absolute left-[40cqw] right-[18cqw] top-[3cqh]' }: { add?: string | string[]; on?: boolean; className?: string }) {
  const { files } = useStore(c12)
  const ids = add ? ([] as string[]).concat(add) : []
  const key = ids.join(',')
  useEffect(() => {
    if (!key || !on) return
    const missing = key.split(',').filter((id) => !c12.get().files.includes(id))
    if (!missing.length) return
    missing.forEach((id) => addTo12('files', id))
    sfx12('recruit')
  }, [key, on])
  const fresh = on ? ids.map((id) => RECRUIT_BY_ID[id]).filter(Boolean) : []
  return (
    <div className={`${className} pointer-events-none z-20 flex items-center justify-center gap-[0.8cqw]`}>
      <p className="font-mono text-[0.6cqw] uppercase tracking-[0.25em] text-[#9FD0FF]">
        Reclutamiento · {files.filter((f) => RECRUIT_BY_ID[f]).length}/{RECRUITS.length}
      </p>
      <div className="flex justify-center gap-[0.25cqw]">
        {RECRUITS.map((r) => {
          const has = files.includes(r.id)
          return <span key={r.id} title={r.who.name} className="h-[0.9cqh] w-[1.3cqw] transition-colors duration-700" style={{ background: has ? r.who.color : 'rgb(255 255 255 / 0.1)', boxShadow: ids.includes(r.id) && has ? `0 0 0.8cqw ${r.who.color}` : undefined }} />
        })}
      </div>
      {fresh.length > 0 && (
        <p className="font-hud text-[0.72cqw] font-bold uppercase tracking-[0.15em] text-white">
          <span className="text-[#34D399]">+</span> {fresh.map((f) => f.who.name.split(' / ')[0]).join(' · ')}
        </p>
      )}
    </div>
  )
}

/** Diez anillos en SVG (decoración ligera; el modelo 3D está en shared/rings). */
export function RingsSvg({ className = '', color = '#F2B53A', glow = '#FF8A2A', spin = true }: { className?: string; color?: string; glow?: string; spin?: boolean }) {
  return (
    <svg viewBox="-100 -100 200 200" className={className} aria-hidden>
      <defs>
        <radialGradient id="c12-ring-glow">
          <stop offset="0" stopColor={glow} stopOpacity="0.5" />
          <stop offset="1" stopColor={glow} stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle r="96" fill="url(#c12-ring-glow)" />
      <g className={spin ? 'c12-spin' : undefined}>
        {Array.from({ length: 10 }, (_, i) => {
          const a = (i / 10) * Math.PI * 2
          return (
            <g key={i} transform={`translate(${Math.cos(a) * 70} ${Math.sin(a) * 70}) rotate(${(a * 180) / Math.PI + 90})`}>
              <ellipse className="js-ring" rx="13" ry="5" fill="none" stroke={color} strokeWidth="3.2" />
              <ellipse rx="13" ry="5" fill="none" stroke="#fff" strokeOpacity="0.5" strokeWidth="0.8" />
            </g>
          )
        })}
      </g>
    </svg>
  )
}

/** Escudo circular (icono de la presentación, no el logotipo oficial). */
export function ShieldIcon({ className = '', star = '#F2F4F8' }: { className?: string; star?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden>
      <circle cx="100" cy="100" r="94" fill="#C8303A" />
      <circle cx="100" cy="100" r="74" fill="#E8ECF2" />
      <circle cx="100" cy="100" r="56" fill="#C8303A" />
      <circle cx="100" cy="100" r="40" fill="#2450B8" />
      <path d="M100 62 L109 89 L138 89 L114 106 L123 134 L100 117 L77 134 L86 106 L62 89 L91 89 Z" fill={star} />
    </svg>
  )
}

/** Silueta humana genérica (para escenas sin retratos). */
export function Figure({ className = '', color = SILVER, style }: { className?: string; color?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 60 140" className={className} style={style} aria-hidden>
      <circle cx="30" cy="16" r="11" fill={color} />
      <path d="M12 36 Q30 28 48 36 L52 84 L44 86 L42 62 L40 138 L32 138 L30 92 L28 138 L20 138 L18 62 L16 86 L8 84 Z" fill={color} />
    </svg>
  )
}

/** Barra de procedencia para el pie de escena. */
export function Footnote({ children, className = 'absolute bottom-[11cqh] left-[5cqw]' }: { children: ReactNode; className?: string }) {
  return <p className={`${className} max-w-[60cqw] font-mono text-[0.62cqw] uppercase leading-relaxed tracking-[0.15em] text-white/45`}>{children}</p>
}

