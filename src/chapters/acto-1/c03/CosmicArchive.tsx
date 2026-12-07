import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { useEffect, useRef, useState } from 'react'
import { EASE } from '../../../animations/presets'
import { audio } from '../../../engine/audio'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { Corners } from '../../../scenes/kit/Kit'
import { deferAtmosphere, usePrevStep } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { GemField, type GemFieldCtrl } from './GemField'
import { GemIcon } from './GemIcon'
import { GEMS } from './gemData'

/* ═══════════════════════════════════════════════════════════════
   Escena 2 · El archivo cósmico
   Carrusel 3D de seis gemas. Hover: la gema se acelera y brilla.
   Clic (o teclas 1–6): la cámara viaja hasta la gema, aparecen las
   franjas de cine y se abre su expediente. Esc / Espacio: cerrar.
   ═══════════════════════════════════════════════════════════════ */

export const ARCHIVE_STEPS = 1

export function CosmicArchive({ step, active }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const prevRef = usePrevStep()
  const ctrl = useRef<GemFieldCtrl>({ presence: 0, focus: -1, hover: -1, tint: 0, glow: 1 })
  const [focus, setFocus] = useState(-1)
  const [hover, setHover] = useState(-1)
  const [viewed, setViewed] = useState<number[]>([])
  const openedRef = useRef(false)

  const open = (i: number) => {
    if (i === focus) return
    setFocus(i)
    setViewed((v) => (v.includes(i) ? v : [...v, i]))
    audio.sfx('whoosh')
    gsap.delayedCall(0.5, () => audio.sfx('scan'))
  }
  const close = () => {
    if (focus < 0) return
    setFocus(-1)
    audio.sfx('select')
  }

  useEffect(() => {
    ctrl.current.focus = focus
  }, [focus])

  // Entrada de la escena
  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const from = prevRef.current
      prevRef.current = step
      if (!(from < 0 && step >= 0)) return
      deferAtmosphere({ intensity: 0.12, fog: 0.3 })
      const tl = gsap.timeline({ delay: 0.3, defaults: { ease: EASE.cine } })
      tl.to(ctrl.current, { presence: 1, duration: prefersReducedMotion() ? 0.5 : 2.6, ease: 'power2.out' })
        .add(() => audio.sfx('reveal'), 0.2)
        .fromTo(q('.js-head > *'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.12 }, 0.6)
        .fromTo(q('.js-chip'), { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.07 }, 1.2)
    },
    { scope: root, dependencies: [step] },
  )

  // Transición cinematográfica al expediente
  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const reduced = prefersReducedMotion()
      if (focus < 0 && !openedRef.current) return
      openedRef.current = true
      if (focus >= 0) {
        const tl = gsap.timeline({ defaults: { ease: EASE.cine } })
        tl.to(q('.js-bar-top'), { yPercent: 0, duration: 0.9, ease: EASE.heavy }, 0)
          .to(q('.js-bar-bottom'), { yPercent: 0, duration: 0.9, ease: EASE.heavy }, 0)
          .to(q('.js-head, .js-chips, .js-hover'), { autoAlpha: 0, duration: 0.4 }, 0)
          .fromTo(q('.js-flash'), { opacity: 0 }, { opacity: reduced ? 0.15 : 0.5, duration: 0.12, yoyo: true, repeat: 1, ease: 'none' }, 0.55)
          .set(q('.js-file'), { autoAlpha: 1 }, 0.7)
          .fromTo(q('.js-file'), { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1, ease: EASE.heavy }, 0.7)
          .fromTo(q('.js-scan'), { top: '0%', autoAlpha: 1 }, { top: '100%', autoAlpha: 0, duration: 1.1, ease: 'power2.inOut' }, 0.7)
          .fromTo(q('.js-file-row'), { autoAlpha: 0, x: reduced ? 0 : 24 }, { autoAlpha: 1, x: 0, duration: 0.7, stagger: 0.09 }, 1.1)
      } else {
        const tl = gsap.timeline({ defaults: { ease: EASE.cine } })
        tl.to(q('.js-file'), { autoAlpha: 0, duration: 0.35, ease: EASE.in }, 0)
          .to(q('.js-bar-top'), { yPercent: -100, duration: 0.8, ease: EASE.heavy }, 0.1)
          .to(q('.js-bar-bottom'), { yPercent: 100, duration: 0.8, ease: EASE.heavy }, 0.1)
          .to(q('.js-head, .js-chips'), { autoAlpha: 1, duration: 0.6 }, 0.5)
          .to(q('.js-hover'), { autoAlpha: 1, duration: 0.6 }, 0.5)
      }
    },
    { scope: root, dependencies: [focus], revertOnUpdate: false },
  )

  // Teclado: 1–6 abre, Esc / Espacio cierra (antes que el motor)
  useEffect(() => {
    if (!active) return
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return
      const n = Number.parseInt(e.key, 10)
      if (n >= 1 && n <= 6) {
        e.stopPropagation()
        open(n - 1)
        return
      }
      if (focus >= 0 && (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter' || e.key === 'Backspace')) {
        e.stopPropagation()
        e.preventDefault()
        close()
      }
    }
    window.addEventListener('keydown', onKey, { capture: true })
    return () => window.removeEventListener('keydown', onKey, { capture: true })
  })

  const g = focus >= 0 ? GEMS[focus] : null
  const hg = hover >= 0 ? GEMS[hover] : null

  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <GemField ctrl={ctrl} layout="ring" onHover={setHover} onPick={open} />

      <div className="js-head pointer-events-none absolute left-[6cqw] top-[10cqh]">
        <p className="invisible font-hud text-[0.9cqw] font-bold uppercase tracking-[0.5em] text-[var(--act-accent)]">Archivo cósmico · Nivel Omega</p>
        <h2 className="invisible mt-[1cqh] font-display text-[3.6cqw] uppercase leading-none text-white">Seis gemas. Seis expedientes.</h2>
        <p className="invisible mt-[1.2cqh] font-body text-[1.2cqw] font-light text-white/65">Selecciona una gema para abrir su archivo.</p>
      </div>

      {/* Nombre de la gema bajo el puntero */}
      <div className="js-hover pointer-events-none absolute inset-x-0 bottom-[22cqh] text-center">
        <p
          key={hover}
          className="font-display text-[2.6cqw] uppercase leading-none transition-opacity duration-300"
          style={{ color: hg?.color ?? 'transparent', textShadow: hg ? `0 0 1.6cqw ${hg.color}88` : undefined, opacity: hg ? 1 : 0 }}
        >
          {hg?.full ?? '·'}
        </p>
      </div>

      {/* Fichas inferiores (alternativa al clic en 3D) */}
      <div className="js-chips absolute inset-x-0 bottom-[10cqh] flex items-center justify-center gap-[1.1cqw]">
        {GEMS.map((gem, i) => {
          const seen = viewed.includes(i)
          return (
            <button
              key={gem.id}
              type="button"
              onClick={(e) => {
                open(i)
                e.currentTarget.blur()
              }}
              onMouseEnter={() => audio.sfx('hover')}
              className="js-chip invisible group flex items-center gap-[0.6cqw] border px-[1cqw] py-[1cqh] transition-colors hover:bg-white/10"
              style={{ borderColor: seen ? `${gem.color}aa` : 'rgb(255 255 255 / 0.14)', background: seen ? `${gem.color}1a` : undefined }}
            >
              <GemIcon gem={gem} glow={false} className="size-[1.6cqw]" />
              <span className="font-hud text-[0.85cqw] font-bold uppercase tracking-[0.2em] text-white/85">{gem.name}</span>
              <span className="font-hud text-[0.7cqw] font-bold text-white/30">{i + 1}</span>
            </button>
          )
        })}
        <span className="js-chip invisible ml-[1cqw] font-hud text-[0.85cqw] font-bold uppercase tracking-[0.3em] text-white/50">
          Expedientes <span className="text-white">{viewed.length}</span>/6
        </span>
      </div>

      {/* Franjas de cine */}
      <div className="js-bar-top pointer-events-none absolute inset-x-0 top-0 h-[9cqh] -translate-y-full bg-black" />
      <div className="js-bar-bottom pointer-events-none absolute inset-x-0 bottom-0 h-[9cqh] translate-y-full bg-black" />
      <div className="js-flash pointer-events-none absolute inset-0 bg-white opacity-0" />

      {/* Expediente */}
      <div className="js-file invisible absolute right-[6cqw] top-[17cqh] w-[34cqw] border bg-black/55 px-[2.2cqw] py-[3cqh] backdrop-blur-[2px]" style={{ borderColor: g ? `${g.color}55` : 'transparent' }}>
        {g && (
          <>
            <div className="js-scan pointer-events-none absolute inset-x-0 h-[0.3cqh]" style={{ background: g.color, boxShadow: `0 0 1.4cqw ${g.color}` }} />
            <div className="js-file-row flex items-center justify-between">
              <p className="font-hud text-[0.8cqw] font-bold uppercase tracking-[0.45em]" style={{ color: g.color }}>
                Expediente {String(focus + 1).padStart(2, '0')} / 06
              </p>
              {g.id === 'alma' && <p className="font-hud text-[0.75cqw] font-bold uppercase tracking-[0.3em] text-red-400">Parcialmente clasificado</p>}
            </div>
            <div className="js-file-row mt-[1.4cqh] flex items-center gap-[1.2cqw]">
              <GemIcon gem={g} className="size-[4.2cqw]" />
              <h3 className="font-display text-[3.2cqw] uppercase leading-[0.95] text-white">{g.full}</h3>
            </div>
            <p className="js-file-row mt-[1.4cqh] font-body text-[1.3cqw] italic text-white/70">{g.aspect}.</p>
            <dl className="mt-[2.4cqh] flex flex-col gap-[1.4cqh]">
              {[
                ['Recipiente', g.vessel],
                ['Poder', g.power],
                ['Expediente completo', `Escena ${g.scene} de este capítulo`],
              ].map(([k, v]) => (
                <div key={k} className="js-file-row grid grid-cols-[9cqw_1fr] items-baseline gap-[1cqw] border-t border-white/10 pt-[1.2cqh]">
                  <dt className="font-hud text-[0.78cqw] font-bold uppercase tracking-[0.28em] text-white/45">{k}</dt>
                  <dd className="font-body text-[1.25cqw] text-white">{v}</dd>
                </div>
              ))}
            </dl>
            <button
              type="button"
              onClick={(e) => {
                close()
                e.currentTarget.blur()
              }}
              className="js-file-row mt-[3cqh] font-hud text-[0.85cqw] font-bold uppercase tracking-[0.35em] text-white/55 transition-colors hover:text-white"
            >
              ← Volver al archivo · Esc
            </button>
            <Corners size="1cqw" className="border-white/40" />
          </>
        )}
      </div>
    </div>
  )
}
