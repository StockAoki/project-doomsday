import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { useRef, useState } from 'react'
import { EASE } from '../../../animations/presets'
import { audio } from '../../../engine/audio'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { hasAsset } from '../../../lib/asset'
import { Corners } from '../../../scenes/kit/Kit'
import { usePrevStep } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { AssetOr } from '../c03/GemIcon'
import { Emblem } from '../c02/heroes'
import type { HeroId } from '../c02/heroData'
import { Portrait } from './kit04'
import { ROSTER_BY_ID, type RosterId } from './roster'

/* ═══════════════════════════════════════════════════════════════
   Escena 7 · Una nueva formación
   0  Los seis originales
   1  Cuatro se alejan (bajan a la repisa, en gris, con su motivo)
   2  Cuatro héroes nuevos ocupan sus huecos
   3  Steve y Natasha, al frente del entrenamiento
   Clic en cualquier tarjeta: ficha con más detalle.
   ═══════════════════════════════════════════════════════════════ */

export const FORMATION_STEPS = 4

/** Retrato opcional de un original (misma carpeta que el plantel; alias del catálogo → shared/characters). */
const originalPhoto = (id: HeroId) => `images/acto-1/c04/heroes/${id}.jpg`

interface Slot {
  original: { id: HeroId; alias: string; color: string; leaves?: string; detail: string }
  newcomer?: { id: RosterId; detail: string }
}

const SLOTS: Slot[] = [
  { original: { id: 'iron-man', alias: 'Iron Man', color: '#E0A42B', leaves: 'Se aparta del equipo activo', detail: 'Tony da un paso atrás tras Ultrón, aunque sigue financiando a los Avengers.' }, newcomer: { id: 'war-machine', detail: 'James Rhodes, el mejor amigo de Tony, se une con su armadura militar.' } },
  { original: { id: 'cap', alias: 'Capitán América', color: '#4F86FF', detail: 'Steve se queda para liderar y entrenar al nuevo equipo.' } },
  { original: { id: 'thor', alias: 'Thor', color: '#9FD3FF', leaves: 'Parte a investigar las Gemas', detail: 'Ha visto demasiadas gemas juntas: se marcha a averiguar qué está pasando.' }, newcomer: { id: 'vision', detail: 'Recién nacido, con la Gema de la Mente en la frente.' } },
  { original: { id: 'hulk', alias: 'Hulk', color: '#7CFF4F', leaves: 'Desaparece en un quinjet', detail: 'Hulk huye tras la batalla. Nadie sabe dónde está.' }, newcomer: { id: 'wanda', detail: 'Tras perder a Pietro, Wanda se queda con los Avengers.' } },
  { original: { id: 'widow', alias: 'Black Widow', color: '#FF5A5F', detail: 'Natasha entrena al nuevo equipo junto a Steve.' } },
  { original: { id: 'hawkeye', alias: 'Hawkeye', color: '#B48CFF', leaves: 'Se retira con su familia', detail: 'Clint vuelve a casa con su esposa e hijos.' }, newcomer: { id: 'falcon', detail: 'Sam Wilson, aliado de Steve desde la caída de S.H.I.E.L.D.' } },
]

export function NewFormation({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const prevRef = usePrevStep()
  const [info, setInfo] = useState<string | null>(null)

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const reduced = prefersReducedMotion()
      const from = prevRef.current
      prevRef.current = step
      const reached = (n: number) => from < n && step >= n
      const tl = gsap.timeline({ defaults: { ease: EASE.cine }, delay: from < 0 ? 0.3 : 0 })
      if (reached(0)) {
        tl.fromTo(q('.js-head > *'), { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.12 })
          .fromTo(q('.js-orig'), { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.08 }, '<0.3')
      }
      if (reached(1)) {
        tl.to(q('.js-orig.js-leaves'), { y: () => (root.current?.clientHeight ?? 800) * 0.3, scale: 0.55, filter: reduced ? 'none' : 'grayscale(1) brightness(0.6)', duration: 1.4, stagger: 0.15, ease: EASE.heavy })
          .fromTo(q('.js-reason'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6, stagger: 0.15 }, '-=0.6')
          .fromTo(q('.js-shelf'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8 }, '<')
          .add(() => audio.sfx('whoosh'), 0)
      }
      if (reached(2)) {
        tl.fromTo(q('.js-new'), { autoAlpha: 0, y: -60, scale: 1.1 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.9, stagger: 0.18, ease: 'back.out(1.4)' }).add(() => audio.sfx('unlock'), 0.2)
      }
      if (reached(3)) {
        tl.to(q('.js-lead'), { boxShadow: '0 0 2.4cqw rgb(242 193 78 / 0.7)', borderColor: '#F2C14E', duration: 0.8 })
          .fromTo(q('.js-lead-tag'), { autoAlpha: 0, y: -8 }, { autoAlpha: 1, y: 0, duration: 0.6 }, '<')
          .fromTo(q('.js-base'), { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.9 }, '<0.3')
          .add(() => audio.sfx('reveal'), 0)
      }
      if (from < 0 && step > 0) tl.progress(1)
    },
    { scope: root, dependencies: [step] },
  )

  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <div className="js-head absolute left-[5cqw] top-[9cqh]">
        <p className="invisible font-hud text-[0.85cqw] font-bold uppercase tracking-[0.45em] text-[var(--act-accent)]">Tras La era de Ultrón</p>
        <h2 className="invisible mt-[0.8cqh] font-display text-[4cqw] uppercase leading-none text-white">Una nueva formación</h2>
      </div>

      <div className="absolute inset-x-[5cqw] top-[25cqh] grid grid-cols-6 gap-[1.2cqw]">
        {SLOTS.map((s) => {
          const lead = !s.original.leaves
          const nc = s.newcomer ? ROSTER_BY_ID[s.newcomer.id] : null
          const photo = hasAsset(originalPhoto(s.original.id))
          return (
            <div key={s.original.id} className="relative h-[34cqh]">
              {/* Original */}
              <button
                type="button"
                onClick={(e) => {
                  setInfo(s.original.detail)
                  audio.sfx('select')
                  e.currentTarget.blur()
                }}
                className={`js-orig invisible absolute inset-0 flex flex-col items-center justify-end border bg-black/50 pb-[2cqh] ${s.original.leaves ? 'js-leaves' : ''} ${lead ? 'js-lead' : ''}`}
                style={{ borderColor: `${s.original.color}66`, background: `linear-gradient(to top, rgb(0 0 0 / 0.7), ${s.original.color}22)` }}
              >
                {photo ? (
                  <>
                    {/* Capa recortada aparte: el motivo de «Se alejan» se dibuja fuera de la tarjeta. */}
                    <span className="pointer-events-none absolute inset-0 overflow-hidden">
                      <AssetOr src={originalPhoto(s.original.id)} alt={s.original.alias} className="absolute inset-0 h-full w-full" fallback={null} />
                      <span className="absolute inset-0" style={{ background: `linear-gradient(180deg, ${s.original.color}30 0%, transparent 32%, rgb(0 0 0 / 0.5) 58%, rgb(0 0 0 / 0.9) 82%, #000 100%)` }} />
                    </span>
                    <Emblem id={s.original.id} className="relative mb-[0.8cqh] size-[2.2cqw] drop-shadow-[0_0_0.6cqw_rgb(0_0_0/0.9)]" />
                  </>
                ) : (
                  <Emblem id={s.original.id} className="absolute top-[4cqh] size-[6cqw]" />
                )}
                <p className="relative font-display text-[1.5cqw] uppercase leading-none text-white" style={photo ? { textShadow: '0 0.15cqw 0.6cqw rgb(0 0 0 / 0.9)' } : undefined}>{s.original.alias}</p>
                {lead && <p className="js-lead-tag invisible relative mt-[0.8cqh] font-hud text-[0.66cqw] font-bold uppercase tracking-[0.2em] text-[#F2C14E]">Entrenador</p>}
                {s.original.leaves && (
                  <p className="js-reason invisible absolute inset-x-0 top-[calc(100%+1.6cqh)] text-center font-hud text-[1.45cqw] font-bold uppercase leading-tight tracking-[0.1em] text-white/80">{s.original.leaves}</p>
                )}
              </button>
              {/* Nuevo */}
              {nc && s.newcomer && (
                <button
                  type="button"
                  onClick={(e) => {
                    setInfo(s.newcomer!.detail)
                    audio.sfx('select')
                    e.currentTarget.blur()
                  }}
                  className="js-new invisible absolute inset-0 flex flex-col items-center justify-end overflow-hidden border pb-[2cqh]"
                  style={{ borderColor: nc.color, boxShadow: `0 0 1.4cqw ${nc.color}55` }}
                >
                  <Portrait hero={nc} className="absolute inset-0 text-[1.6cqw]" />
                  <span className="relative font-hud text-[0.66cqw] font-bold uppercase tracking-[0.3em] text-[#F2C14E]">Nuevo</span>
                  <p className="relative mt-[0.4cqh] font-display text-[1.5cqw] uppercase leading-none text-white">{nc.alias}</p>
                </button>
              )}
            </div>
          )
        })}
      </div>

      <div className="js-shelf invisible pointer-events-none absolute inset-x-[5cqw] top-[63cqh] border-t border-dashed border-white/20 pt-[0.6cqh]">
        <p className="font-hud text-[0.75cqw] font-bold uppercase tracking-[0.4em] text-white/40">Se alejan</p>
      </div>

      <p className="js-base invisible pointer-events-none absolute left-[5cqw] top-[19.5cqh] font-body text-[1.15cqw] text-[#F2C14E]">
        Steve y Natasha quedan al frente del entrenamiento en la nueva base de los Avengers.
      </p>

      {info && (
        <div className="absolute right-[5cqw] top-[9cqh] w-[40cqw] border border-white/20 bg-black/75 px-[1.6cqw] py-[1.4cqh]">
          <p className="font-body text-[1.2cqw] text-white/90">{info}</p>
          <Corners size="0.8cqw" className="border-white/40" />
        </div>
      )}
    </div>
  )
}
