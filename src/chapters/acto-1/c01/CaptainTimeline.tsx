import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { useRef, useState } from 'react'
import { EASE } from '../../../animations/presets'
import { audio } from '../../../engine/audio'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { AssetSlot } from '../../../scenes/kit/Kit'
import { usePrevStep, useStepReveal } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'

/* ═══════════════════════════════════════════════════════════════
   Escena 3 · Capitán América — línea temporal 1943 → 2011
   Cada ESPACIO avanza un hito; los hitos ya vistos se pueden
   seleccionar con clic. Peggy tiene un tratamiento emocional propio.
   ═══════════════════════════════════════════════════════════════ */

interface Milestone {
  year: number
  label: string
  title: string
  text: string
  /** Posición horizontal en la pista (cqw). */
  x: number
  kind?: 'peggy' | 'ice'
}

const MILESTONES: Milestone[] = [
  { year: 1943, label: 'Quiere servir', title: 'Un chico de Brooklyn', text: 'Rechazado una y otra vez por el ejército. Solo quería servir.', x: 6 },
  { year: 1943, label: 'El suero', title: 'El supersoldado', text: 'Elegido para un programa secreto, el suero lo convierte en el soldado perfecto.', x: 17 },
  { year: 1944, label: 'HYDRA', title: 'Contra HYDRA', text: 'Lidera la lucha contra HYDRA y su jefe, Red Skull, que quería dominar el mundo.', x: 28 },
  { year: 1945, label: 'Peggy Carter', title: 'Peggy Carter', text: 'Agente, aliada y su gran amor.', x: 39, kind: 'peggy' },
  { year: 1945, label: 'El sacrificio', title: 'El sacrificio', text: 'Estrella la aeronave de Red Skull en el Ártico para salvar millones de vidas.', x: 50 },
  { year: 2011, label: 'El despertar', title: 'El despertar', text: 'Despierta en Nueva York. Han pasado casi setenta años.', x: 88, kind: 'ice' },
]

export const CAPTAIN_STEPS = MILESTONES.length

const PEGGY = '#E9B872'

export function CaptainTimeline({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const prevRef = usePrevStep()
  const yearProxy = useRef({ value: 1943 })
  const [picked, setPicked] = useState<{ index: number; atStep: number } | null>(null)
  useStepReveal(root, step)

  const current = Math.min(Math.max(step, 0), MILESTONES.length - 1)
  const shown = picked && picked.atStep === step ? picked.index : current
  const m = MILESTONES[shown]

  // Avance por pasos: nodos, pista y sonido
  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const reduced = prefersReducedMotion()
      const from = prevRef.current
      prevRef.current = step
      if (from < 0) {
        gsap.fromTo(q('.js-rail'), { scaleX: 0 }, { scaleX: 1, duration: reduced ? 0.3 : 1.6, ease: EASE.heavy, delay: 0.3 })
      }
      for (let i = Math.max(from + 1, 0); i <= Math.min(step, MILESTONES.length - 1); i++) {
        const node = q(`.js-node-${i}`)
        gsap.fromTo(node, { autoAlpha: 0, y: reduced ? 0 : 18 }, { autoAlpha: 1, y: 0, duration: 0.7, ease: EASE.cine, delay: from < 0 ? 0.8 : 0.1 })
        if (MILESTONES[i].kind === 'ice') {
          gsap.fromTo(q('.js-ice'), { scaleX: 0 }, { scaleX: 1, duration: reduced ? 0.3 : 1.6, ease: EASE.heavy })
          gsap.fromTo(q('.js-ice-label'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8, delay: 0.8 })
        }
      }
      if (from >= 0 && step > from) audio.sfx('select')
    },
    { scope: root, dependencies: [step] },
  )

  // Cambio de hito mostrado: año, tarjeta y ambientes (Peggy / hielo)
  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const reduced = prefersReducedMotion()
      const yearEl = q('.js-year')[0]
      const target = m.year
      const jump = Math.abs(target - yearProxy.current.value)
      gsap.to(yearProxy.current, {
        value: target,
        duration: reduced ? 0 : jump > 10 ? 2.6 : 0.8,
        ease: jump > 10 ? 'power2.inOut' : 'power2.out',
        onUpdate: () => {
          if (yearEl) yearEl.textContent = String(Math.round(yearProxy.current.value))
        },
      })
      gsap.fromTo(
        q('.js-card > *'),
        { autoAlpha: 0, y: reduced ? 0 : 16, filter: reduced ? 'none' : 'blur(6px)' },
        { autoAlpha: 1, y: 0, filter: 'blur(0px)', duration: 0.8, stagger: 0.08, ease: EASE.cine, delay: 0.15 },
      )
      gsap.to(q('.js-warm'), { autoAlpha: m.kind === 'peggy' ? 1 : 0, duration: 1.4, ease: 'sine.inOut' })
      gsap.to(q('.js-frost'), { autoAlpha: m.kind === 'ice' ? 1 : 0, duration: 2, ease: 'sine.inOut' })
      if (m.kind === 'ice') audio.sfx('whoosh')
    },
    { scope: root, dependencies: [shown] },
  )

  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      {/* Ambientes */}
      <div
        className="js-warm pointer-events-none invisible absolute inset-0"
        style={{ background: `radial-gradient(ellipse at 35% 45%, ${PEGGY}33, transparent 60%)` }}
      />
      <div
        className="js-frost pointer-events-none invisible absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 45%, rgb(190 225 255 / 0.18) 80%, rgb(220 240 255 / 0.35) 100%)',
          boxShadow: 'inset 0 0 8cqw rgb(200 230 255 / 0.25)',
        }}
      />

      {/* Cabecera */}
      <div className="absolute left-[6cqw] top-[11cqh]">
        <p data-at={0} data-fx="fade" className="reveal-block font-hud text-[0.95cqw] font-bold uppercase tracking-[0.5em] text-[var(--act-glow)]">
          Expediente · Steve Rogers
        </p>
        <h2 data-at={0} data-fx="mask" className="reveal-block mt-[1cqh] font-display text-[4.4cqw] uppercase leading-none text-white">
          Capitán América
        </h2>
      </div>

      {/* Año */}
      <p
        data-at={0}
        data-fx="blur"
        className="js-year reveal-block absolute right-[6cqw] top-[8cqh] font-display text-[13cqw] leading-none text-transparent"
        style={{ WebkitTextStroke: '0.12cqw var(--act-accent)' }}
      >
        1943
      </p>

      {/* Tarjeta del hito */}
      <div data-at={0} data-fx="fade" className="reveal-block absolute left-[6cqw] top-[33cqh] flex w-[70cqw] items-start gap-[3cqw]">
        <div key={shown} className="js-card max-w-[46cqw]">
          <p
            className="font-hud text-[0.9cqw] font-bold uppercase tracking-[0.45em]"
            style={{ color: m.kind === 'peggy' ? PEGGY : 'var(--act-accent)' }}
          >
            {m.year} · Hito {String(shown + 1).padStart(2, '0')}
          </p>
          <h3 className="mt-[1.4cqh] font-display text-[3.6cqw] uppercase leading-none" style={{ color: m.kind === 'peggy' ? PEGGY : '#fff' }}>
            {m.title}
          </h3>
          <p className="mt-[1.8cqh] font-body text-[1.8cqw] font-light leading-snug text-white/85">{m.text}</p>
          {m.kind === 'peggy' && (
            <p className="mt-[2.4cqh] border-l-2 pl-[1.2cqw] font-body text-[1.9cqw] italic leading-snug" style={{ borderColor: PEGGY, color: PEGGY }}>
              Antes del final, se prometen un baile.
              <span className="mt-[0.8cqh] block font-hud text-[0.85cqw] not-italic uppercase tracking-[0.4em] text-white/50">
                Recuerda esta promesa
              </span>
            </p>
          )}
        </div>
        {m.kind === 'peggy' && (
          <AssetSlot
            key="peggy"
            src="images/acto-1/c01/peggy-carter.jpg"
            alt="Peggy Carter"
            label="Retrato de Peggy"
            className="js-card bevel aspect-[3/4] w-[15cqw] shrink-0 border border-[#E9B872]/40"
          />
        )}
      </div>

      {/* Pista temporal */}
      <div className="absolute inset-x-0 top-[76cqh]">
        <div className="js-rail absolute left-[4cqw] right-[42cqw] top-0 h-px origin-left bg-[var(--act-accent)]/50" />
        <div
          className="js-ice absolute left-[58cqw] right-[12cqw] top-0 h-[3px] origin-left -translate-y-px"
          style={{ background: 'repeating-linear-gradient(90deg, rgb(200 230 255 / 0.8) 0 0.6cqw, transparent 0.6cqw 1.1cqw)', transform: 'scaleX(0)' }}
        />
        <p className="js-ice-label invisible absolute left-[58cqw] right-[12cqw] top-[-4cqh] text-center font-hud text-[0.9cqw] font-bold uppercase tracking-[0.45em] text-[#CFE8FF]">
          66 años en el hielo
        </p>
        {MILESTONES.map((ms, i) => {
          const isShown = i === shown
          const color = ms.kind === 'peggy' ? PEGGY : ms.kind === 'ice' ? '#CFE8FF' : 'var(--act-accent)'
          return (
            <button
              key={i}
              type="button"
              disabled={i > step}
              onClick={(e) => {
                setPicked({ index: i, atStep: step })
                audio.sfx('select')
                e.currentTarget.blur()
              }}
              onMouseEnter={() => i <= step && audio.sfx('hover')}
              className={`js-node-${i} invisible group absolute top-0 flex -translate-x-1/2 flex-col items-center`}
              style={{ left: `${ms.x}cqw` }}
            >
              <span
                className="-mt-[0.8cqw] grid size-[1.6cqw] rotate-45 place-items-center border transition-transform duration-300 group-hover:scale-125"
                style={{ borderColor: color, background: isShown ? color : 'var(--act-base)', boxShadow: isShown ? `0 0 1.4cqw ${color}` : undefined }}
              />
              <span className="mt-[2cqh] font-display text-[1.6cqw] leading-none" style={{ color: isShown ? '#fff' : 'rgb(196 205 199 / 0.6)' }}>
                {ms.year}
              </span>
              <span
                className="mt-[0.6cqh] whitespace-nowrap font-hud text-[0.8cqw] font-bold uppercase tracking-[0.18em]"
                style={{ color: isShown ? color : 'rgb(196 205 199 / 0.45)' }}
              >
                {ms.label}
              </span>
            </button>
          )
        })}
      </div>

      <p data-at={1} data-fx="fade" className="reveal-block absolute right-[6cqw] top-[33cqh] font-hud text-[0.75cqw] uppercase tracking-[0.35em] text-doom-silver/40">
        Clic en un hito para revisarlo
      </p>
    </div>
  )
}
