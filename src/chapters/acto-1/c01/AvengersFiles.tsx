import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { useRef, useState } from 'react'
import { EASE } from '../../../animations/presets'
import { audio } from '../../../engine/audio'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { AssetSlot, Corners } from '../../../scenes/kit/Kit'
import { usePrevStep, useStepReveal } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'

/* ═══════════════════════════════════════════════════════════════
   Escena 7 · La iniciativa Avengers
   Paso 0: Nick Fury y los seis expedientes sellados.
   Pasos 1–6: cada ESPACIO desbloquea un expediente y abre su ficha.
   También se puede desbloquear o consultar cualquiera con clic.
   ═══════════════════════════════════════════════════════════════ */

interface Hero {
  alias: string
  name: string
  color: string
  skills: string[]
  story: string
  image: string
}

const HEROES: Hero[] = [
  {
    alias: 'Iron Man',
    name: 'Tony Stark',
    color: '#E0A42B',
    skills: ['Genio inventor', 'Armadura de alta tecnología', 'Vuelo y repulsores'],
    story: 'Empresario que convirtió sus armas en una armadura para proteger a otros.',
    image: 'images/acto-1/c01/expediente-iron-man.jpg',
  },
  {
    alias: 'Capitán América',
    name: 'Steve Rogers',
    color: '#5B8CFF',
    skills: ['Supersoldado', 'Escudo indestructible', 'Líder nato'],
    story: 'Soldado de la Segunda Guerra Mundial que despertó casi setenta años después.',
    image: 'images/acto-1/c01/expediente-capitan-america.jpg',
  },
  {
    alias: 'Thor',
    name: 'Thor Odinson',
    color: '#9FD3FF',
    skills: ['Dios del Trueno', 'Martillo Mjolnir', 'Fuerza asgardiana'],
    story: 'Príncipe de Asgard desterrado a la Tierra para aprender humildad.',
    image: 'images/acto-1/c01/expediente-thor.jpg',
  },
  {
    alias: 'Hulk',
    name: 'Bruce Banner',
    color: '#7CFF4F',
    skills: ['Científico brillante', 'Fuerza descomunal', 'Crece con la ira'],
    story: 'Un accidente con radiación gamma lo transformó. Vive huyendo de sí mismo.',
    image: 'images/acto-1/c01/expediente-hulk.jpg',
  },
  {
    alias: 'Black Widow',
    name: 'Natasha Romanoff',
    color: '#FF5A5F',
    skills: ['Espía de élite', 'Combate cuerpo a cuerpo', 'Infiltración'],
    story: 'Exespía rusa entrenada desde niña. Ahora es una agente clave de S.H.I.E.L.D.',
    image: 'images/acto-1/c01/expediente-black-widow.jpg',
  },
  {
    alias: 'Hawkeye',
    name: 'Clint Barton',
    color: '#B48CFF',
    skills: ['Puntería perfecta', 'Arco y flechas especiales', 'Agente de campo'],
    story: 'El mejor tirador de S.H.I.E.L.D. Nunca falla un disparo.',
    image: 'images/acto-1/c01/expediente-hawkeye.jpg',
  },
]

export const FILES_STEPS = HEROES.length + 1

const SHIELD = '#8FB8FF'

export function AvengersFiles({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const prevRef = usePrevStep()
  const [manual, setManual] = useState<Set<number>>(() => new Set())
  const [picked, setPicked] = useState<{ index: number; atStep: number } | null>(null)
  useStepReveal(root, step)

  const unlockedByStep = Math.max(0, Math.min(step, HEROES.length))
  const isUnlocked = (i: number) => i < unlockedByStep || manual.has(i)
  const selected = picked && picked.atStep === step ? picked.index : unlockedByStep > 0 ? unlockedByStep - 1 : null
  const hero = selected !== null ? HEROES[selected] : null

  const unlockAnim = (i: number) => {
    const q = gsap.utils.selector(root)
    const reduced = prefersReducedMotion()
    audio.sfx('unlock')
    gsap
      .timeline()
      .to(q(`.js-file-${i} .js-stamp`), { scale: reduced ? 1 : 1.4, autoAlpha: 0, rotate: -24, duration: 0.45, ease: EASE.in })
      .fromTo(q(`.js-file-${i} .js-granted`), { autoAlpha: 1, scaleX: 0 }, { scaleX: 1, duration: 0.35, ease: EASE.cine }, '-=0.1')
      .to(q(`.js-file-${i} .js-granted`), { autoAlpha: 0, duration: 0.5, delay: 0.5 })
      .fromTo(q(`.js-file-${i} .js-open`), { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.6, ease: EASE.cine }, '-=0.6')
  }

  // Desbloqueo por pasos
  useGSAP(
    () => {
      const from = prevRef.current
      prevRef.current = step
      // Al volver a la escena (from < 0) los ya abiertos se muestran sin animación
      if (from >= 0) {
        for (let s = from + 1; s <= Math.min(step, HEROES.length); s++) {
          if (s >= 1 && !manual.has(s - 1)) unlockAnim(s - 1)
        }
      }
      if (from < 0) {
        gsap.fromTo('.js-file', { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.08, ease: EASE.cine, delay: 0.6 })
      }
    },
    { scope: root, dependencies: [step] },
  )

  // Ficha: se anima cada vez que cambia el expediente mostrado
  useGSAP(
    () => {
      const reduced = prefersReducedMotion()
      gsap.fromTo(
        '.js-dossier > *',
        { autoAlpha: 0, x: reduced ? 0 : 24 },
        { autoAlpha: 1, x: 0, duration: 0.7, stagger: 0.07, ease: EASE.cine, delay: 0.2 },
      )
      if (!reduced && selected !== null) {
        gsap
          .timeline()
          .set('.js-dossier-scan', { autoAlpha: 1 })
          .fromTo('.js-dossier-scan', { yPercent: -100 }, { yPercent: 100, duration: 1.1, ease: 'power2.inOut' })
          .set('.js-dossier-scan', { autoAlpha: 0 })
      }
    },
    { scope: root, dependencies: [selected] },
  )

  const onFile = (i: number) => {
    if (!isUnlocked(i)) {
      setManual((m) => new Set(m).add(i))
      unlockAnim(i)
    } else audio.sfx('select')
    setPicked({ index: i, atStep: step })
  }

  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      {/* Cabecera: Nick Fury */}
      <div className="absolute left-[6cqw] top-[10cqh] flex items-center gap-[1.6cqw]">
        <div data-at={0} data-fx="scale" className="reveal-block relative">
          <AssetSlot src="images/acto-1/c01/nick-fury.jpg" alt="Nick Fury" label="Nick Fury" className="bevel size-[8cqw] border border-white/15" />
          <Corners size="0.8cqw" className="border-[#8FB8FF]" />
        </div>
        <div>
          <p data-at={0} data-fx="fade" className="reveal-block font-hud text-[0.9cqw] font-bold uppercase tracking-[0.45em]" style={{ color: SHIELD }}>
            S.H.I.E.L.D. · Director Nick Fury
          </p>
          <h2 data-at={0} data-fx="mask" className="reveal-block mt-[0.8cqh] font-display text-[4.4cqw] uppercase leading-none text-white">
            Iniciativa Avengers
          </h2>
          <p data-at={0} data-fx="rise" className="reveal-block mt-[1cqh] max-w-[36cqw] font-body text-[1.35cqw] font-light leading-snug text-white/75">
            Reunir a personas extraordinarias para enfrentar lo que nadie más puede.
          </p>
        </div>
      </div>

      {/* Expedientes */}
      <div className="absolute left-[6cqw] top-[36cqh] grid w-[44cqw] grid-cols-3 gap-[1.2cqw]">
        {HEROES.map((h, i) => {
          const open = isUnlocked(i)
          const active = selected === i
          return (
            <button
              key={h.alias}
              type="button"
              onClick={(e) => {
                onFile(i)
                e.currentTarget.blur()
              }}
              onMouseEnter={() => audio.sfx('hover')}
              className={`js-file js-file-${i} invisible bevel relative h-[17cqh] overflow-hidden border text-left transition-colors duration-300 ${
                active ? 'bg-white/[0.08]' : 'bg-black/35 hover:bg-white/[0.05]'
              }`}
              style={{ borderColor: active ? h.color : 'rgb(255 255 255 / 0.12)' }}
            >
              <span className="absolute left-[1cqw] top-[1.2cqh] font-hud text-[0.75cqw] font-bold tracking-[0.3em] text-white/40">
                EXP-{String(i + 1).padStart(2, '0')}
              </span>
              <span className="absolute left-0 top-0 h-full w-[3px] transition-opacity duration-500" style={{ background: h.color, opacity: open ? 1 : 0.15 }} />
              {/* Sellado */}
              <span className={`js-stamp absolute inset-0 grid place-items-center ${open ? 'invisible' : ''}`}>
                  <span className="-rotate-12 border-2 border-[#FF4D4D] px-[0.8cqw] py-[0.4cqh] font-hud text-[1cqw] font-bold uppercase tracking-[0.3em] text-[#FF4D4D]">
                  Clasificado
                </span>
              </span>
              <span className="js-granted invisible absolute inset-x-0 top-1/2 origin-left -translate-y-1/2 bg-[#2FBF6A]/25 py-[0.6cqh] text-center font-hud text-[0.8cqw] font-bold uppercase tracking-[0.3em] text-[#8BF0B4]">
                Acceso concedido
              </span>
              <span className={`js-open absolute bottom-[1.4cqh] left-[1cqw] right-[0.8cqw] ${open ? '' : 'invisible'}`}>
                  <span className="block font-display text-[1.75cqw] uppercase leading-none text-white">{h.alias}</span>
                  <span className="mt-[0.5cqh] block font-hud text-[0.8cqw] font-semibold uppercase tracking-[0.2em]" style={{ color: h.color }}>
                  {h.name}
                </span>
              </span>
            </button>
          )
        })}
      </div>
      <p data-at={0} data-fx="fade" data-delay="1.2" className="reveal-block absolute left-[6cqw] top-[76cqh] font-hud text-[0.75cqw] uppercase tracking-[0.35em] text-doom-silver/40">
        Espacio para desbloquear · clic para consultar
      </p>

      {/* Ficha */}
      <div data-at={0} data-fx="slide-right" data-delay="0.5" className="reveal-block absolute bottom-[14cqh] left-[54cqw] right-[6cqw] top-[12cqh]">
        <div className="bevel relative h-full overflow-hidden border border-white/10 bg-black/45 backdrop-blur-sm">
          <Corners className="border-[#8FB8FF]/70" />
          <div className="js-dossier-scan pointer-events-none invisible absolute inset-x-0 top-0 h-full" style={{ background: `linear-gradient(to bottom, transparent, ${hero?.color ?? SHIELD}22 80%, ${hero?.color ?? SHIELD}66 99%, transparent)`, transform: 'translateY(-100%)' }} />
          {hero ? (
            <div key={selected} className="js-dossier flex h-full gap-[2cqw] p-[2.4cqw]">
              <AssetSlot src={hero.image} alt={hero.alias} label={`Foto de ${hero.alias}`} className="bevel h-full w-[14cqw] shrink-0 border border-white/10" />
              <div className="flex min-w-0 flex-1 flex-col">
                <p className="font-hud text-[0.8cqw] font-bold uppercase tracking-[0.45em] text-white/45">Expediente {String((selected ?? 0) + 1).padStart(2, '0')} · Desclasificado</p>
                <h3 className="mt-[1cqh] font-display text-[3.6cqw] uppercase leading-none" style={{ color: hero.color }}>
                  {hero.alias}
                </h3>
                <p className="mt-[2cqh] font-hud text-[0.8cqw] font-bold uppercase tracking-[0.4em] text-white/45">Nombre real</p>
                <p className="font-body text-[1.6cqw] text-white">{hero.name}</p>
                <p className="mt-[2cqh] font-hud text-[0.8cqw] font-bold uppercase tracking-[0.4em] text-white/45">Habilidades</p>
                <ul className="mt-[0.8cqh] flex flex-wrap gap-[0.6cqw]">
                  {hero.skills.map((s) => (
                    <li key={s} className="border px-[0.7cqw] py-[0.4cqh] font-hud text-[0.85cqw] font-semibold uppercase tracking-[0.12em] text-white/85" style={{ borderColor: `${hero.color}66` }}>
                      {s}
                    </li>
                  ))}
                </ul>
                <p className="mt-[2cqh] font-hud text-[0.8cqw] font-bold uppercase tracking-[0.4em] text-white/45">Historia</p>
                <p className="mt-[0.4cqh] font-body text-[1.45cqw] font-light leading-snug text-white/85">{hero.story}</p>
              </div>
            </div>
          ) : (
            <div className="js-dossier grid h-full place-items-center text-center">
              <div>
                <p className="font-hud text-[1cqw] font-bold uppercase tracking-[0.5em]" style={{ color: SHIELD }}>
                  Acceso restringido
                </p>
                <p className="mt-[1.2cqh] font-body text-[1.4cqw] font-light text-white/60">Seis candidatos. Pulsa ESPACIO para abrir el primero.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
