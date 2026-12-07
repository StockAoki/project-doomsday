import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { useCallback, useEffect, useRef, useState } from 'react'
import { EASE } from '../../../animations/presets'
import { audio } from '../../../engine/audio'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { Corners } from '../../../scenes/kit/Kit'
import { deferAtmosphere, usePrevStep, useStepReveal } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { BattleMap, type BattleApi, type BattleStats } from './BattleMap'
import { HERO_POS, WORLD } from './battleData'
import { HEROES, HERO_ORDER, type HeroId } from './heroData'
import { Emblem } from './heroes'

/* ═══════════════════════════════════════════════════════════════
   Escena 4 · La batalla de Nueva York
   0  El mapa se enciende: portal sobre la Torre Stark, Chitauri
   1  Llegan los Leviatanes
   2  Los Avengers toman posiciones → Fio selecciona a cada uno
      (clic o teclas 1–6) y lanza su maniobra sobre el mapa.
   ═══════════════════════════════════════════════════════════════ */

const PHASES = [
  'Loki abre el portal sobre la Torre Stark. Por él llega el ejército Chitauri.',
  'Detrás de ellos, los Leviatanes: enormes criaturas acorazadas.',
  'Los seis Avengers toman posiciones. Selecciona a cada uno para ver su papel.',
]

const ROLES: Record<HeroId, { move: string; text: string }> = {
  'iron-man': { move: 'Señuelo aéreo', text: 'Vuela entre los edificios y arrastra a los Chitauri lejos de las calles.' },
  cap: { move: 'Mando táctico', text: 'Toma el mando: da a cada Avenger una posición y protege a los civiles.' },
  thor: { move: 'Tormenta', text: 'Desde lo alto de un rascacielos lanza rayos contra el portal y el enemigo.' },
  hulk: { move: 'Fuerza bruta', text: 'Derriba a un Leviatán de un golpe. La orden de Cap: «Hulk… aplasta».' },
  widow: { move: 'Infiltración', text: 'Sube a la Torre Stark: el cetro de Loki puede cerrar el portal.' },
  hawkeye: { move: 'Ojo de halcón', text: 'Libre ya del control de Loki, vigila desde una azotea y no falla un disparo.' },
}

export const BATTLE_STEPS = 3

export function BattleNY({ step, active }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const prevRef = usePrevStep()
  const api = useRef<BattleApi | null>(null)
  const lastAct = useRef(0)
  const [selected, setSelected] = useState<HeroId | null>(null)
  const [visited, setVisited] = useState<HeroId[]>([])
  const killsEl = useRef<HTMLSpanElement>(null)
  const levEl = useRef<HTMLSpanElement>(null)
  const threatEl = useRef<HTMLDivElement>(null)
  const deployed = step >= 2
  const allDone = visited.length === HERO_ORDER.length
  useStepReveal(root, step, { baseDelay: 0.3 })

  const onStats = useCallback((s: BattleStats) => {
    if (killsEl.current) killsEl.current.textContent = String(s.kills).padStart(3, '0')
    if (levEl.current) levEl.current.textContent = String(s.leviathans)
    if (threatEl.current) threatEl.current.style.transform = `scaleX(${Math.min(1, s.units / 110 * 0.75 + s.leviathans * 0.09).toFixed(3)})`
  }, [])

  const select = useCallback(
    (id: HeroId) => {
      if (!deployed) return
      const now = performance.now()
      if (id === selected && now - lastAct.current < 2500) return
      lastAct.current = now
      setSelected(id)
      setVisited((v) => (v.includes(id) ? v : [...v, id]))
      audio.sfx('select')
      api.current?.act(id)
    },
    [deployed, selected],
  )

  // Teclas 1–6 (fase de captura)
  useEffect(() => {
    if (!active || !deployed) return
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return
      const n = Number.parseInt(e.key, 10)
      if (n >= 1 && n <= HERO_ORDER.length) {
        e.stopPropagation()
        select(HERO_ORDER[n - 1])
      }
    }
    window.addEventListener('keydown', onKey, { capture: true })
    return () => window.removeEventListener('keydown', onKey, { capture: true })
  }, [active, deployed, select])

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const reduced = prefersReducedMotion()
      const from = prevRef.current
      prevRef.current = step
      const reached = (n: number) => from < n && step >= n

      if (reached(0)) {
        gsap.fromTo(q('.js-map'), { autoAlpha: 0, scale: reduced ? 1 : 1.04 }, { autoAlpha: 1, scale: 1, duration: 1.4, ease: EASE.cine, delay: 0.2 })
        gsap.delayedCall(0.4, () => {
          api.current?.phase(0)
          audio.sfx('boot')
        })
        gsap.delayedCall(1.9, () => {
          audio.sfx('thunder')
          deferAtmosphere({ energy: 0.35 })
        })
      }
      if (reached(1)) {
        gsap.delayedCall(from < 0 ? 1.2 : 0.1, () => {
          api.current?.phase(1)
          audio.sfx('impact')
        })
      }
      if (reached(2)) {
        gsap.fromTo(
          q('.js-marker'),
          { autoAlpha: 0, scale: 2.4 },
          { autoAlpha: 1, scale: 1, duration: 0.6, stagger: 0.12, ease: 'power4.in', delay: from < 0 ? 2 : 0.2, onStart: () => audio.sfx('unlock') },
        )
      }
      // Texto de fase
      gsap.fromTo(q('.js-phase'), { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.7, ease: EASE.cine, delay: 0.2 })
    },
    { scope: root, dependencies: [step] },
  )

  useGSAP(
    () => {
      if (!selected) return
      gsap.fromTo('.js-hero-card > *', { autoAlpha: 0, x: 14 }, { autoAlpha: 1, x: 0, duration: 0.6, stagger: 0.06, ease: EASE.cine })
    },
    { scope: root, dependencies: [selected] },
  )

  useGSAP(
    () => {
      if (!allDone) return
      deferAtmosphere({ energy: 0 })
      gsap.fromTo('.js-done', { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.9, ease: EASE.cine, delay: 3.2 })
    },
    { scope: root, dependencies: [allDone] },
  )

  const hero = selected ? HEROES[selected] : null

  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      {/* ── Mapa ── */}
      <p data-at={0} data-fx="fade" className="reveal-block absolute left-[3cqw] top-[4.2cqh] font-hud text-[0.85cqw] font-bold uppercase tracking-[0.45em] text-[#8FB8FF]">
        Manhattan · Midtown · Zona de combate
      </p>
      <div className="js-map invisible absolute left-[3cqw] top-[9cqh] h-[84cqh] w-[62cqw] border border-[#8FB8FF]/20" style={{ aspectRatio: `${WORLD.w} / ${WORLD.h}` }}>
        <BattleMap apiRef={api} onStats={onStats} />
        <Corners className="border-[#8FB8FF]/70" />

        {/* Leyenda */}
        <div className="pointer-events-none absolute bottom-[1.6cqh] left-[1.2cqw] flex gap-[1.4cqw] bg-black/55 px-[1cqw] py-[0.8cqh] font-hud text-[0.7cqw] font-bold uppercase tracking-[0.25em] text-white/60 backdrop-blur-sm">
          <span className="flex items-center gap-[0.4cqw]">
            <span className="size-[0.6cqw] rotate-45 bg-[#FF5A4F]" /> Chitauri
          </span>
          <span className="flex items-center gap-[0.4cqw]">
            <span className="h-[0.6cqw] w-[1.4cqw] rounded-full border border-[#8CE6D2] bg-[#1A262E]" /> Leviatán
          </span>
          <span className="flex items-center gap-[0.4cqw]">
            <span className="size-[0.7cqw] rounded-full border-2 border-[#AADCFF]" /> Portal · Torre Stark
          </span>
        </div>

        {/* Avengers */}
        {HERO_ORDER.map((id, i) => {
          const p = HERO_POS[id]
          const h = HEROES[id]
          const isSel = selected === id
          const seen = visited.includes(id)
          return (
            <button
              key={id}
              type="button"
              disabled={!deployed}
              onClick={(e) => {
                select(id)
                e.currentTarget.blur()
              }}
              onMouseEnter={() => deployed && audio.sfx('hover')}
              aria-label={h.alias}
              className="js-marker group invisible absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${(p.x / WORLD.w) * 100}%`, top: `${(p.y / WORLD.h) * 100}%` }}
            >
              {!seen && deployed && <span className="absolute inset-0 animate-ping rounded-full border" style={{ borderColor: h.color }} />}
              <span
                className="relative grid size-[3cqw] place-items-center rounded-full border-2 bg-black/75 transition-transform duration-300 group-hover:scale-115"
                style={{ borderColor: h.color, boxShadow: isSel ? `0 0 1.8cqw ${h.color}` : `0 0 0.6cqw ${h.color}66` }}
              >
                <Emblem id={id} className="size-[1.9cqw]" />
              </span>
              <span
                className={`absolute left-1/2 top-full mt-[0.5cqh] -translate-x-1/2 whitespace-nowrap font-hud text-[0.7cqw] font-bold uppercase tracking-[0.2em] transition-opacity ${isSel ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}
                style={{ color: h.color }}
              >
                {i + 1} · {h.alias}
              </span>
            </button>
          )
        })}
      </div>

      {/* ── Panel ── */}
      <div className="absolute left-[68cqw] right-[4cqw] top-[9cqh]">
        <p data-at={0} data-fx="fade" className="reveal-block font-hud text-[0.85cqw] font-bold uppercase tracking-[0.45em] text-[var(--act-glow)]">
          Nueva York · 2012
        </p>
        <h2 data-at={0} data-fx="mask" className="reveal-block mt-[1cqh] font-display text-[3.3cqw] uppercase leading-[0.95] text-white">
          La batalla de Nueva York
        </h2>
        <p key={step} className="js-phase mt-[1.6cqh] min-h-[6cqh] font-body text-[1.3cqw] font-light leading-snug text-white/80">
          {PHASES[Math.min(Math.max(step, 0), PHASES.length - 1)]}
        </p>

        {/* Indicadores */}
        <div data-at={0} data-fx="fade" className="reveal-block mt-[1.4cqh] grid grid-cols-2 gap-[1cqw] border-y border-white/10 py-[1.6cqh]">
          <div>
            <p className="font-hud text-[0.7cqw] font-bold uppercase tracking-[0.3em] text-white/45">Chitauri abatidos</p>
            <span ref={killsEl} className="font-display text-[2.4cqw] leading-none text-white">000</span>
          </div>
          <div>
            <p className="font-hud text-[0.7cqw] font-bold uppercase tracking-[0.3em] text-white/45">Leviatanes activos</p>
            <span ref={levEl} className="font-display text-[2.4cqw] leading-none text-[#8CE6D2]">0</span>
          </div>
          <div className="col-span-2">
            <p className="font-hud text-[0.7cqw] font-bold uppercase tracking-[0.3em] text-white/45">Amenaza sobre la ciudad</p>
            <div className="mt-[0.8cqh] h-[0.7cqh] bg-white/10">
              <div ref={threatEl} className="h-full origin-left bg-gradient-to-r from-[#FFB43A] to-[#FF3B3B] transition-transform duration-300" style={{ transform: 'scaleX(0)' }} />
            </div>
          </div>
        </div>

        {/* Héroe seleccionado */}
        <div className="mt-[2cqh] min-h-[15cqh]">
          {hero && selected ? (
            <div key={selected} className="js-hero-card border-l-2 pl-[1.2cqw]" style={{ borderColor: hero.color }}>
              <p className="font-hud text-[0.8cqw] font-bold uppercase tracking-[0.4em]" style={{ color: hero.color }}>
                Maniobra · {ROLES[selected].move}
              </p>
              <p className="mt-[0.8cqh] font-display text-[2.2cqw] uppercase leading-none text-white">{hero.alias}</p>
              <p className="mt-[1.4cqh] font-body text-[1.25cqw] font-light leading-snug text-white/85">{ROLES[selected].text}</p>
            </div>
          ) : (
            deployed && (
              <p className="font-hud text-[0.85cqw] font-bold uppercase leading-relaxed tracking-[0.3em] text-white/45">
                Clic en un Avenger del mapa
                <br />o teclas 1–6
              </p>
            )
          )}
        </div>

        {/* Plantilla */}
        <div data-at={2} data-fx="rise" className="reveal-block grid grid-cols-2 gap-[0.5cqw]">
          {HERO_ORDER.map((id, i) => {
            const h = HEROES[id]
            const seen = visited.includes(id)
            return (
              <button
                key={id}
                type="button"
                onClick={(e) => {
                  select(id)
                  e.currentTarget.blur()
                }}
                className="flex items-center gap-[0.5cqw] border px-[0.6cqw] py-[0.8cqh] text-left transition-colors duration-300 hover:bg-white/5"
                style={{ borderColor: selected === id ? h.color : 'rgb(255 255 255 / 0.1)' }}
              >
                <span className="font-hud text-[0.75cqw] font-bold text-white/40">{i + 1}</span>
                <Emblem id={id} className="size-[1.3cqw]" color={seen ? h.color : 'rgb(255 255 255 / 0.3)'} />
                <span className="truncate font-hud text-[0.7cqw] font-bold uppercase tracking-[0.1em]" style={{ color: seen ? '#fff' : 'rgb(255 255 255 / 0.45)' }}>
                  {h.alias}
                </span>
              </button>
            )
          })}
        </div>
        <p data-at={2} data-fx="fade" className="reveal-block mt-[1cqh] font-hud text-[0.75cqw] font-bold uppercase tracking-[0.35em] text-white/40">
          Avengers consultados · <span className="text-white">{visited.length}</span> / 6
        </p>

        {allDone && (
          <div className="js-done invisible mt-[2cqh] border border-[#FF3B3B]/40 bg-[#FF3B3B]/10 px-[1.2cqw] py-[1.2cqh]">
            <p className="font-display text-[1.6cqw] uppercase leading-none text-white">Nueva York resiste</p>
            <p className="mt-[0.6cqh] font-body text-[1.1cqw] text-white/75">Pero el portal sigue abierto…</p>
          </div>
        )}
      </div>
    </div>
  )
}
