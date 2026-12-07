import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { useRef } from 'react'
import { audio } from '../../../engine/audio'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { Corners } from '../../../scenes/kit/Kit'
import { GauntletArt, GoldDefs, LightDefs } from '../c03/Gauntlet'
import { AssetOr, GemIcon } from '../c03/GemIcon'
import { GEM_BY_ID, GEMS, type GemId } from '../c03/gemData'
import { H, SOCKETS, W } from '../c03/gauntletData'
import type { CastMember } from './cast'

/* ═══════════════════════════════════════════════════════════════
   Piezas compartidas del Capítulo 05.
   ═══════════════════════════════════════════════════════════════ */

/**
 * El guantelete REAL de Thanos dentro de la historia (mismo dibujo que el
 * Capítulo 03). `gems` = gemas engastadas; `fresh` = la que acaba de llegar
 * (vuela, ilumina el metal y suena). Muestra el contador "x / 6".
 */
export function ThanosGauntlet({ gems, fresh, className = '', label = true }: { gems: GemId[]; fresh?: GemId | null; className?: string; label?: boolean }) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      if (!fresh) return
      const q = gsap.utils.selector(root)
      const reduced = prefersReducedMotion()
      const tl = gsap.timeline({ delay: 0.4 })
      tl.fromTo(q(`[data-g="${fresh}"]`), { scale: reduced ? 1 : 3, autoAlpha: 0, rotation: -120 }, { scale: 1, autoAlpha: 1, rotation: 0, duration: 1.1, ease: 'power3.out' })
        .add(() => audio.sfx('unlock'), '-=0.3')
        .fromTo(q(`.js-l-${fresh}`), { opacity: 0, scale: 0.3, svgOrigin: `${SOCKETS[fresh].x} ${SOCKETS[fresh].y}` }, { opacity: 0.95, scale: 1.4, duration: 0.4 }, '-=0.2')
        .to(q(`.js-l-${fresh}`), { opacity: 0.55, scale: 1, duration: 1.2 })
        .fromTo(q('.js-count'), { scale: 1.6, color: GEM_BY_ID[fresh].light }, { scale: 1, color: '#ffffff', duration: 0.8, ease: 'back.out(2)' }, '<')
    },
    { scope: root, dependencies: [fresh] },
  )

  return (
    <div ref={root} className={`${/\b(absolute|fixed)\b/.test(className) ? '' : 'relative'} ${className}`}>
      <div className="relative h-full" style={{ aspectRatio: `${W} / ${H}` }}>
        <AssetOr
          src="images/acto-1/c03/guantelete.png"
          alt="Guantelete del Infinito"
          className="absolute inset-0 h-full w-full object-contain"
          fallback={
            <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full overflow-visible" aria-hidden>
              <GoldDefs />
              <GauntletArt />
            </svg>
          }
        />
        <svg viewBox={`0 0 ${W} ${H}`} className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" aria-hidden>
          <LightDefs />
          {GEMS.map((g) => (
            <circle
              key={g.id}
              className={`js-l-${g.id}`}
              cx={SOCKETS[g.id].x}
              cy={SOCKETS[g.id].y}
              r={SOCKETS[g.id].r * 5}
              fill={`url(#c03-light-${g.id})`}
              opacity={gems.includes(g.id) && g.id !== fresh ? 0.55 : 0}
              style={{ mixBlendMode: 'screen' }}
            />
          ))}
        </svg>
        {GEMS.map((g) => {
          const s = SOCKETS[g.id]
          const has = gems.includes(g.id)
          return (
            <span
              key={g.id}
              className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full"
              style={{ left: `${(s.x / W) * 100}%`, top: `${(s.y / H) * 100}%`, width: `${((s.r * 2.3) / W) * 100}%`, aspectRatio: '1', background: 'radial-gradient(circle, #1a1208, #3a2708 70%, #8a6418)' }}
            >
              {has && (
                <span data-g={g.id} className="absolute inset-[-14%]" style={{ visibility: g.id === fresh ? 'hidden' : undefined }}>
                  <GemIcon gem={g} className="size-full" />
                </span>
              )}
            </span>
          )
        })}
      </div>
      {label && (
        <p className="mt-[1cqh] text-center font-hud text-[0.85cqw] font-bold uppercase tracking-[0.35em] text-[#E0B44A]">
          Gemas de Thanos <span className="js-count inline-block font-display text-[1.8cqw] tracking-normal text-white">{gems.length}</span> / 6
        </p>
      )}
    </div>
  )
}

/** Ficha compacta de personaje (retrato opcional o monograma). */
export function CastCard({ c, className = '', dim = false }: { c: CastMember; className?: string; dim?: boolean }) {
  return (
    <div className={`relative overflow-hidden border ${className}`} style={{ borderColor: `${c.color}66`, filter: dim ? 'grayscale(1) brightness(0.55)' : undefined }}>
      <AssetOr
        src={`images/acto-1/c05/cast/${c.id}.jpg`}
        alt={c.name}
        className="absolute inset-0 h-full w-full"
        fallback={
          <div className="absolute inset-0 grid place-items-center" style={{ background: `radial-gradient(circle at 50% 35%, ${c.color}55, transparent 70%), linear-gradient(160deg, ${c.color}22, rgb(0 0 0 / 0.7))` }}>
            <span className="font-display text-[1.8cqw] leading-none text-white/85">{c.mono}</span>
          </div>
        }
      />
      <span className="absolute inset-x-0 bottom-0 bg-black/70 py-[0.4cqh] text-center font-hud text-[0.62cqw] font-bold uppercase tracking-[0.12em] text-white">{c.name}</span>
      <Corners size="0.6cqw" className="border-white/30" />
    </div>
  )
}

/** Tarjeta narrativa de un "golpe" de historia (kicker + título + texto). */
export function Beat({ kicker, title, text, color, className = '' }: { kicker: string; title: string; text: string; color: string; className?: string }) {
  return (
    <div className={`relative border-l-[0.25cqw] bg-black/55 px-[1.6cqw] py-[2cqh] ${className}`} style={{ borderColor: color }}>
      <p className="font-hud text-[0.8cqw] font-bold uppercase tracking-[0.4em]" style={{ color }}>
        {kicker}
      </p>
      <p className="mt-[0.8cqh] font-display text-[2.4cqw] uppercase leading-[0.95] text-white">{title}</p>
      <p className="mt-[1.2cqh] font-body text-[1.25cqw] font-light leading-snug text-white/85">{text}</p>
    </div>
  )
}
