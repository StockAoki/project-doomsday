import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { EASE } from '../../../animations/presets'
import { audio } from '../../../engine/audio'
import { claimMedia } from '../../../engine/media'
import { asset, assetEntry, hasAsset } from '../../../lib/asset'
import { YouTubeEmbed, YouTubeLink } from '../../shared/media/YouTubeEmbed'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { GemIcon } from '../c03/GemIcon'
import { GEM_BY_ID, GEMS, type GemId } from '../c03/gemData'

/* ═══════════════════════════════════════════════════════════════
   Piezas compartidas del Capítulo 06.
   ═══════════════════════════════════════════════════════════════ */

export interface Line {
  k?: string
  t?: string
  d: string
}

/**
 * Texto narrativo por pasos: una línea por paso, con fundido.
 * `place` coloca el bloque; `tone` cambia el estilo (normal / íntimo).
 */
export function Narration({ lines, step, color, place = 'bottom-left', tone = 'normal' }: { lines: Line[]; step: number; color: string; place?: 'bottom-left' | 'top-center' | 'bottom-center' | 'right'; tone?: 'normal' | 'quiet' }) {
  const root = useRef<HTMLDivElement>(null)
  const i = Math.min(Math.max(step, 0), lines.length - 1)
  const l = lines[i]
  useGSAP(
    () => {
      const quiet = tone === 'quiet'
      gsap.fromTo('.js-n > *', { autoAlpha: 0, y: prefersReducedMotion() ? 0 : 10 }, { autoAlpha: 1, y: 0, duration: quiet ? 2 : 0.9, stagger: quiet ? 0.6 : 0.12, ease: EASE.cine, delay: quiet ? 0.6 : 0.15 })
    },
    { scope: root, dependencies: [i] },
  )
  const pos = {
    'bottom-left': 'bottom-[10cqh] left-[5cqw] w-[44cqw] text-left',
    'top-center': 'top-[9cqh] inset-x-[14cqw] text-center',
    'bottom-center': 'bottom-[10cqh] inset-x-[14cqw] text-center',
    right: 'top-[20cqh] right-[5cqw] w-[32cqw] text-left',
  }[place]
  const boxed = place === 'bottom-left' || place === 'right'
  return (
    <div ref={root} className={`pointer-events-none absolute ${pos}`}>
      <div key={i} className={`js-n ${boxed ? 'border-l-[0.25cqw] bg-black/60 px-[1.6cqw] py-[1.8cqh]' : ''}`} style={boxed ? { borderColor: color } : undefined}>
        {l.k && (
          <p className="font-hud text-[0.8cqw] font-bold uppercase tracking-[0.4em]" style={{ color }}>
            {l.k}
          </p>
        )}
        {l.t && <p className={`mt-[0.6cqh] uppercase leading-none text-white ${tone === 'quiet' ? 'font-regal text-[2.4cqw]' : 'font-display text-[2cqw]'}`}>{l.t}</p>}
        <p className={`mt-[1cqh] leading-snug ${tone === 'quiet' ? 'font-body text-[1.4cqw] font-light italic text-white/80' : 'font-body text-[1.2cqw] font-light text-white/85'}`}>{l.d}</p>
      </div>
    </div>
  )
}

/** Inventario del atraco temporal: "Gemas recuperadas x / 6". */
export function HeistCounter({ gems, fresh, className = '' }: { gems: GemId[]; fresh?: GemId | null; className?: string }) {
  const root = useRef<HTMLDivElement>(null)
  useGSAP(
    () => {
      if (!fresh) return
      gsap.fromTo(`[data-h="${fresh}"]`, { scale: 2.4, autoAlpha: 0, rotation: -90 }, { scale: 1, autoAlpha: 1, rotation: 0, duration: 1, ease: 'back.out(2)', delay: 0.6, onStart: () => audio.sfx('unlock') })
      gsap.fromTo('.js-hc', { scale: 1.6 }, { scale: 1, duration: 0.8, ease: 'back.out(2)', delay: 0.9 })
    },
    { scope: root, dependencies: [fresh] },
  )
  return (
    <div ref={root} className={`pointer-events-none flex items-center gap-[0.8cqw] border border-white/15 bg-black/60 px-[1cqw] py-[0.8cqh] ${className}`}>
      <span className="font-hud text-[0.7cqw] font-bold uppercase tracking-[0.3em] text-white/55">Gemas recuperadas</span>
      <span className="js-hc inline-block font-display text-[1.6cqw] leading-none text-white">{gems.length}</span>
      <span className="font-hud text-[0.8cqw] text-white/40">/ 6</span>
      <span className="ml-[0.4cqw] flex gap-[0.3cqw]">
        {GEMS.map((g) => {
          const has = gems.includes(g.id)
          return (
            <span key={g.id} className="relative size-[1.5cqw] rounded-full border border-white/15">
              {has && (
                <span data-h={g.id} className="absolute inset-[-15%]" style={{ visibility: g.id === fresh ? 'hidden' : undefined }}>
                  <GemIcon gem={GEM_BY_ID[g.id]} className="size-full" glow={false} />
                </span>
              )}
            </span>
          )
        })}
      </span>
    </div>
  )
}

/**
 * Hueco para un fragmento audiovisual oficial. Prioridad:
 *   1. copia local autorizada (ruta original o biblioteca compartida);
 *   2. reproductor oficial de YouTube, si el catálogo (o `youtube`) tiene un id verificado;
 *   3. nada: la escena animada sigue siendo el respaldo.
 * El reproductor se monta solo al pulsar el botón, detiene cualquier otro
 * vídeo y atenúa la música hasta cerrarse (Esc o «Cerrar»).
 */
export function VideoSlot({ src, label, youtube }: { src: string; label: string; youtube?: string }) {
  const [open, setOpen] = useState(false)
  const local = hasAsset(src)
  const yt = youtube ?? assetEntry(src)?.youtube
  useEffect(() => {
    if (!open) return
    const release = claimMedia(() => setOpen(false))
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      e.preventDefault()
      e.stopPropagation()
      setOpen(false)
    }
    window.addEventListener('keydown', onKey, { capture: true })
    return () => {
      window.removeEventListener('keydown', onKey, { capture: true })
      release()
    }
  }, [open])
  if (!local && !yt) return null
  return (
    <>
      <button
        type="button"
        onClick={(e) => {
          setOpen(true)
          e.currentTarget.blur()
        }}
        className="absolute bottom-[11cqh] right-[5cqw] border border-white/40 bg-black/60 px-[1cqw] py-[0.8cqh] font-hud text-[0.8cqw] font-bold uppercase tracking-[0.3em] text-white hover:bg-white/10"
      >
        ▶ {label}
        {!local && <span className="ml-[0.6cqw] font-mono text-[0.55cqw] tracking-[0.15em] text-white/55">· reproductor oficial</span>}
      </button>
      {open && (
        <div className="absolute inset-0 z-20 grid place-items-center bg-black/90">
          {local ? (
            <video src={asset(src)} className="max-h-[80cqh] max-w-[88cqw]" autoPlay controls onEnded={() => setOpen(false)} />
          ) : (
            yt && <YouTubeEmbed id={yt} title={label} className="aspect-video w-[72%] max-h-[80%] border border-white/15 bg-black" />
          )}
          {!local && yt && (
            <YouTubeLink id={yt} className="absolute bottom-[4cqh] left-1/2 -translate-x-1/2 border border-white/30 bg-black/60 px-[1cqw] py-[0.5cqh] font-hud text-[0.72cqw] font-bold uppercase tracking-[0.2em] text-white/75 hover:text-white" />
          )}
          <button type="button" onClick={() => setOpen(false)} className="absolute right-[3cqw] top-[3cqh] font-hud text-[0.9cqw] font-bold uppercase tracking-[0.3em] text-white/70 hover:text-white">
            Cerrar ✕
          </button>
        </div>
      )}
    </>
  )
}

/** Línea de constantes vitales: plana o con latido. */
export function Vitals({ alive, color = '#34D399', className = '' }: { alive: boolean; color?: string; className?: string }) {
  const beat = 'M0 20 L30 20 L36 8 L42 32 L48 14 L52 20 L100 20 L106 8 L112 32 L118 14 L122 20 L160 20'
  return (
    <svg viewBox="0 0 160 40" preserveAspectRatio="none" className={className} aria-hidden>
      <path d={alive ? beat : 'M0 20 L160 20'} fill="none" stroke={alive ? color : '#6a6a6a'} strokeWidth="2" vectorEffect="non-scaling-stroke" strokeDasharray={alive ? '320' : undefined} className={alive ? 'js-beat-line' : undefined} />
    </svg>
  )
}

/** Contenedor de escena con capa de contenido a medida. */
export function SceneShell({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`relative h-full w-full overflow-hidden ${className}`}>{children}</div>
}
