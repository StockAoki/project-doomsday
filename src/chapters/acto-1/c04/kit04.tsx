import { useId, useRef, type ReactNode } from 'react'
import { Corners } from '../../../scenes/kit/Kit'
import { useStepReveal } from '../../../scenes/kit/useStepReveal'
import { AssetOr } from '../c03/GemIcon'
import type { RosterHero } from './roster'

/* ═══════════════════════════════════════════════════════════════
   Piezas compartidas del Capítulo 04.
   ═══════════════════════════════════════════════════════════════ */

export interface Fact {
  tag: string
  text: string
  highlight?: boolean
}

/**
 * Expediente con hechos revelados por pasos (pasos 1…n; el 0 es la cabecera).
 * `side` coloca la columna de texto a la izquierda o a la derecha.
 */
export function Dossier({
  color,
  kicker,
  title,
  facts,
  step,
  children,
  side = 'left',
  firstAt = 1,
  footer,
}: {
  color: string
  kicker: string
  title: string
  facts: Fact[]
  step: number
  children?: ReactNode
  side?: 'left' | 'right'
  firstAt?: number
  footer?: ReactNode
}) {
  const root = useRef<HTMLDivElement>(null)
  useStepReveal(root, step)
  const left = side === 'left'
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <div className={`absolute top-[10cqh] w-[35cqw] ${left ? 'left-[5cqw]' : 'right-[5cqw]'}`}>
        <p data-at="0" data-fx="fade" className="reveal-block font-hud text-[0.85cqw] font-bold uppercase tracking-[0.45em]" style={{ color }}>
          {kicker}
        </p>
        <h2 data-at="0" data-fx="mask" className="reveal-block mt-[1.2cqh] font-display text-[4cqw] uppercase leading-[0.95] text-white" style={{ textShadow: `0 0 2cqw ${color}55` }}>
          {title}
        </h2>
        <ol className="mt-[3cqh] flex flex-col gap-[1.6cqh]">
          {facts.map((f, i) => (
            <li
              key={f.tag + i}
              data-at={i + firstAt}
              data-fx={left ? 'slide-left' : 'slide-right'}
              className={`reveal-block relative flex gap-[1cqw] ${f.highlight ? 'py-[1cqh] pr-[1cqw]' : ''}`}
              style={f.highlight ? { background: `linear-gradient(90deg, ${color}2a, transparent)` } : undefined}
            >
              <span className="mt-[0.35cqh] w-[6.4cqw] shrink-0 text-right font-hud text-[0.8cqw] font-bold uppercase tracking-[0.16em]" style={{ color }}>
                {f.tag}
              </span>
              <span className={`font-body text-[1.2cqw] leading-snug ${f.highlight ? 'font-semibold text-white' : 'font-light text-white/85'}`}>{f.text}</span>
              {f.highlight && <Corners size="0.8cqw" className="border-white/40" />}
            </li>
          ))}
        </ol>
        {footer}
      </div>
      <div className={`absolute bottom-[11cqh] top-[10cqh] ${left ? 'left-[43cqw] right-[4cqw]' : 'left-[4cqw] right-[43cqw]'}`}>{children}</div>
    </div>
  )
}

/** Retrato del héroe: imagen opcional o monograma vectorial. */
export function Portrait({ hero, className = '', dim = false }: { hero: RosterHero; className?: string; dim?: boolean }) {
  return (
    <div className={`${/\b(absolute|fixed)\b/.test(className) ? '' : 'relative'} overflow-hidden ${className}`} style={{ filter: dim ? 'grayscale(1) brightness(0.45)' : undefined }}>
      <AssetOr
        src={`images/acto-1/c04/heroes/${hero.id}.jpg`}
        alt={hero.alias}
        className="absolute inset-0 h-full w-full"
        fallback={
          <div
            className="absolute inset-0 grid place-items-center"
            style={{ background: `radial-gradient(circle at 50% 35%, ${hero.color}55, transparent 70%), linear-gradient(160deg, ${hero.color}26, rgb(0 0 0 / 0.6))` }}
          >
            <svg viewBox="0 0 100 120" className="absolute inset-x-0 bottom-0 h-[78%] w-full opacity-35" aria-hidden>
              <circle cx="50" cy="38" r="20" fill={hero.color} />
              <path d="M12 120 Q14 70 50 66 Q86 70 88 120 Z" fill={hero.color} />
            </svg>
            <span className="relative font-display text-[2.4em] leading-none text-white/90" style={{ textShadow: `0 0 0.4em ${hero.color}` }}>
              {hero.mono}
            </span>
          </div>
        }
      />
    </div>
  )
}

/** Marco HUD genérico para simulaciones. */
export function Frame({ color, title, hint, children, className = '' }: { color: string; title: string; hint?: string; children: ReactNode; className?: string }) {
  return (
    <div className={`relative h-full w-full overflow-hidden ${className}`} style={{ background: `radial-gradient(ellipse at 50% 45%, ${color}14, transparent 70%), rgb(0 0 0 / 0.35)`, boxShadow: `inset 0 0 0 1px ${color}33` }}>
      {children}
      <div className="pointer-events-none absolute left-[1.2cqw] top-[1.4cqh] flex items-center gap-[0.6cqw]">
        <span className="size-[0.45cqw] animate-pulse rounded-full" style={{ background: color, boxShadow: `0 0 0.6cqw ${color}` }} />
        <span className="font-hud text-[0.78cqw] font-bold uppercase tracking-[0.4em] text-white/70">{title}</span>
      </div>
      {hint && <p className="pointer-events-none absolute right-[1.2cqw] top-[1.4cqh] font-hud text-[0.72cqw] font-bold uppercase tracking-[0.3em] text-white/40">{hint}</p>}
      <Corners size="1.2cqw" className="border-white/35" />
    </div>
  )
}

/** Calavera con tentáculos (emblema simplificado de HYDRA, no reproduce el logotipo oficial). */
export function HydraMark({ className = '', color = '#E0281E' }: { className?: string; color?: string }) {
  const arms = [-150, -110, -70, -30, 30, 70, 110, 150]
  return (
    <svg viewBox="-60 -60 120 120" className={className} aria-hidden>
      {arms.map((a, i) => (
        <path
          key={a}
          className="js-arm"
          d="M0 0 C 12 -8, 26 6, 40 -2 C 46 -5, 50 0, 54 4"
          transform={`rotate(${a + 90})`}
          fill="none"
          stroke={color}
          strokeWidth="6"
          strokeLinecap="round"
          style={{ opacity: 0.9 - (i % 2) * 0.1 }}
        />
      ))}
      <path d="M0 -26 C 18 -26 24 -12 24 0 C 24 10 18 14 14 16 L 12 26 L -12 26 L -14 16 C -18 14 -24 10 -24 0 C -24 -12 -18 -26 0 -26 Z" fill={color} />
      <ellipse cx="-9" cy="-2" rx="6" ry="7" fill="#0a0303" />
      <ellipse cx="9" cy="-2" rx="6" ry="7" fill="#0a0303" />
      <path d="M0 6 L-3 12 L3 12 Z" fill="#0a0303" />
      <path d="M-8 20 L-8 26 M0 20 L0 26 M8 20 L8 26" stroke="#0a0303" strokeWidth="2" />
    </svg>
  )
}

/**
 * "A" de los Avengers en un círculo, dividida en dos mitades animables
 * (.js-half-a = izquierda, .js-half-b = derecha). Emblema simplificado.
 */
export function AvengersMark({ className = '', left = '#4F86FF', right = '#E0503A', mono }: { className?: string; left?: string; right?: string; mono?: string }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '')
  const crack = 'M98 6 L92 46 L106 82 L94 120 L104 158 L96 194'
  const leftClip = 'M0 0 L98 0 L98 6 L92 46 L106 82 L94 120 L104 158 L96 194 L96 200 L0 200 Z'
  const rightClip = 'M98 0 L200 0 L200 200 L96 200 L96 194 L104 158 L94 120 L106 82 L92 46 L98 6 Z'
  const art = (stroke: string) => (
    <>
      <circle cx="100" cy="100" r="86" fill="none" stroke={stroke} strokeWidth="12" />
      <path d="M58 168 L100 34 L142 168 M76 116 L124 116" fill="none" stroke={stroke} strokeWidth="18" strokeLinejoin="miter" />
      <path d="M142 168 L142 64" stroke={stroke} strokeWidth="10" />
    </>
  )
  return (
    <svg viewBox="0 0 200 200" className={`overflow-visible ${className}`} aria-hidden>
      <defs>
        <clipPath id={`${uid}a`}>
          <path d={leftClip} />
        </clipPath>
        <clipPath id={`${uid}b`}>
          <path d={rightClip} />
        </clipPath>
      </defs>
      <g className="js-half-a" clipPath={`url(#${uid}a)`}>
        {art(mono ?? left)}
      </g>
      <g className="js-half-b" clipPath={`url(#${uid}b)`}>
        {art(mono ?? right)}
      </g>
      <path className="js-crack" d={crack} fill="none" stroke="#ffffff" strokeWidth="2" strokeDasharray="260" strokeDashoffset="260" />
    </svg>
  )
}
