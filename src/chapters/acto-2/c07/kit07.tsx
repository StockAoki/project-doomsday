import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { useRef, type CSSProperties, type ReactNode } from 'react'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { Corners } from '../../../scenes/kit/Kit'
import { AssetOr } from '../../acto-1/c03/GemIcon'
import { PEOPLE, portraitPath, type Person } from './data07'
import { AMBER } from './theme07'

/* ═══════════════════════════════════════════════════════════════
   Piezas compartidas del Capítulo 07 · identidad visual del Acto II.
   Negro y ámbar como base; escarlata (Wanda), TV retro (Westview),
   azul/blanco/rojo (escudo) y morado (Hawkeye).
   ═══════════════════════════════════════════════════════════════ */

/**
 * Interferencia temporal: barras horizontales que cruzan la pantalla al
 * entrar a la escena (o cuando cambia `k`). Suave, sin destellos; con
 * movimiento reducido solo hace un fundido breve.
 */
export function Interference({ k = 0, color = AMBER }: { k?: number | string; color?: string }) {
  const root = useRef<HTMLDivElement>(null)
  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      if (prefersReducedMotion()) {
        gsap.fromTo(root.current, { autoAlpha: 0.35 }, { autoAlpha: 0, duration: 0.5 })
        return
      }
      gsap.set(root.current, { autoAlpha: 1 })
      gsap.fromTo(q('.js-bar'), { scaleX: 0, opacity: 0.55 }, { scaleX: 1, opacity: 0, duration: 0.55, stagger: 0.04, ease: 'power2.out', transformOrigin: () => (Math.random() > 0.5 ? 'left center' : 'right center') })
      gsap.fromTo(q('.js-shift'), { x: -12, opacity: 0.25 }, { x: 0, opacity: 0, duration: 0.5, ease: 'steps(4)' })
    },
    { scope: root, dependencies: [k] },
  )
  return (
    <div ref={root} className="pointer-events-none absolute inset-0 z-30 overflow-hidden" aria-hidden>
      {[8, 21, 33, 47, 58, 71, 86].map((y, i) => (
        <div key={y} className="js-bar absolute inset-x-0" style={{ top: `${y}%`, height: `${0.6 + (i % 3) * 0.5}%`, background: `linear-gradient(90deg, transparent, ${color}, transparent)`, opacity: 0 }} />
      ))}
      <div className="js-shift absolute inset-0" style={{ background: `linear-gradient(90deg, ${color}22, transparent 30%, transparent 70%, ${color}22)`, opacity: 0 }} />
    </div>
  )
}

/** Retrato de personaje: imagen opcional o monograma con silueta. */
export function Face({ p, className = '', dim = false, label = true }: { p: Person | string; className?: string; dim?: boolean; label?: boolean }) {
  const person = typeof p === 'string' ? PEOPLE[p] : p
  return (
    <div className={`${/\b(absolute|fixed)\b/.test(className) ? '' : 'relative'} overflow-hidden border ${className}`} style={{ borderColor: `${person.color}66`, filter: dim ? 'grayscale(1) brightness(0.5)' : undefined }}>
      <AssetOr
        src={portraitPath(person.id)}
        alt={person.name}
        className="absolute inset-0 h-full w-full"
        fallback={
          <div className="absolute inset-0 grid place-items-center" style={{ background: `radial-gradient(circle at 50% 35%, ${person.color}55, transparent 70%), linear-gradient(160deg, ${person.color}22, rgb(0 0 0 / 0.7))` }}>
            <svg viewBox="0 0 100 120" className="absolute inset-x-0 bottom-0 h-[70%] w-full opacity-30" aria-hidden>
              <circle cx="50" cy="40" r="20" fill={person.color} />
              <path d="M14 120 Q16 72 50 68 Q84 72 86 120 Z" fill={person.color} />
            </svg>
            <span className="relative font-display text-[1.8cqw] leading-none text-white/90">{person.mono}</span>
          </div>
        }
      />
      {label && <span className="absolute inset-x-0 bottom-0 bg-black/70 py-[0.4cqh] text-center font-hud text-[0.62cqw] font-bold uppercase tracking-[0.12em] text-white">{person.name}</span>}
      <Corners size="0.6cqw" className="border-white/30" />
    </div>
  )
}

/** Pantalla de televisión antigua: líneas CRT, viñeta y ruido suave. */
export function Crt({ children, className = '', mono = false, aspect = '4 / 3', style }: { children: ReactNode; className?: string; mono?: boolean; aspect?: string; style?: CSSProperties }) {
  return (
    <div className={`relative overflow-hidden rounded-[1.2cqw] bg-black ${className}`} style={{ aspectRatio: aspect, boxShadow: 'inset 0 0 3cqw rgb(0 0 0 / 0.9), 0 0 0 0.5cqw #1a1410, 0 0 0 0.8cqw #3a2a1a', filter: mono ? 'grayscale(1) contrast(1.1)' : undefined, transition: 'aspect-ratio 0.6s ease', ...style }}>
      {children}
      <div className="pointer-events-none absolute inset-0" style={{ background: 'repeating-linear-gradient(to bottom, rgb(255 255 255 / 0.05) 0 1px, transparent 1px 3px)' }} />
      <div className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(ellipse at center, transparent 55%, rgb(0 0 0 / 0.65))' }} />
    </div>
  )
}

/** Etiqueta que distingue hechos de simulaciones educativas. */
export function Tag({ kind }: { kind: 'canon' | 'sim' }) {
  const canon = kind === 'canon'
  return (
    <span className="inline-block border px-[0.5cqw] py-[0.15cqh] font-hud text-[0.6cqw] font-bold uppercase tracking-[0.2em]" style={{ borderColor: canon ? '#34D399' : AMBER, color: canon ? '#34D399' : AMBER }}>
      {canon ? 'Hecho del MCU' : 'Simulación educativa'}
    </span>
  )
}

/** Título de escena con kicker (posición superior izquierda). */
export function Head({ kicker, title, color = AMBER, className = '' }: { kicker: string; title: string; color?: string; className?: string }) {
  return (
    <div className={`absolute left-[5cqw] top-[8cqh] ${className}`}>
      <p className="font-hud text-[0.85cqw] font-bold uppercase tracking-[0.45em]" style={{ color }}>
        {kicker}
      </p>
      <h2 className="mt-[0.4cqh] font-display text-[3cqw] uppercase leading-none text-white">{title}</h2>
    </div>
  )
}
