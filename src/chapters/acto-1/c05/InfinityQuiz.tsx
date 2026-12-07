import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { useEffect, useRef, useState } from 'react'
import { EASE } from '../../../animations/presets'
import { unlockAchievement } from '../../../engine/achievements'
import { saveScore } from '../../../engine/progress'
import { audio } from '../../../engine/audio'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { Corners } from '../../../scenes/kit/Kit'
import type { SceneComponentProps } from '../../../types/presentation'
import { GemIcon } from '../c03/GemIcon'
import { GEM_BY_ID, type GemId } from '../c03/gemData'
import { CAST_BY_ID, GEM_ORDER, type Fate } from './cast'

/* ═══════════════════════════════════════════════════════════════
   Escena 18 · Cuestionario (estética apagada, de derrota)
   1 Ordenar las seis gemas (clic en el orden en que Thanos las consiguió)
   2 Relacionar personajes con Titán, Wakanda o Nidavellir (clic alterna)
   3 El precio de la Gema del Alma · 4 Cuántos futuros vio Strange
   5 Clasificar: superviviente, desaparecido o fallecido ANTES del chasquido
   6 Resultado + logro "Superviviente de Infinity War"
   ESPACIO avanza dentro de la escena hasta el resultado.
   ═══════════════════════════════════════════════════════════════ */

type Phase = 'order' | 'places' | 'soul' | 'futures' | 'fates' | 'done'
const PHASES: Phase[] = ['order', 'places', 'soul', 'futures', 'fates', 'done']
const TITLES: Record<Phase, string> = {
  order: '¿En qué orden consiguió Thanos las gemas?',
  places: '¿Qué lugar asocias a cada uno?',
  soul: '¿Qué precio exige la Gema del Alma?',
  futures: '¿Cuántos futuros observó Doctor Strange?',
  fates: '¿Qué le pasó a cada uno?',
  done: 'Informe final',
}

const SHUFFLED: GemId[] = ['tiempo', 'espacio', 'alma', 'poder', 'mente', 'realidad']
type Place = 'Titán' | 'Wakanda' | 'Nidavellir'
const PLACES: Place[] = ['Titán', 'Wakanda', 'Nidavellir']
const PLACE_KEY: Record<string, Place> = {
  'iron-man': 'Titán',
  strange: 'Titán',
  spider: 'Titán',
  'star-lord': 'Titán',
  thor: 'Nidavellir',
  rocket: 'Nidavellir',
  groot: 'Nidavellir',
  cap: 'Wakanda',
  panther: 'Wakanda',
  wanda: 'Wakanda',
  bucky: 'Wakanda',
  widow: 'Wakanda',
}
const FATE_IDS = ['spider', 'thor', 'gamora', 'bucky', 'rocket', 'vision', 'fury', 'nebula', 'loki']
const FATES: Fate[] = ['survivor', 'vanished', 'dead-before']
const FATE_LABEL: Record<Fate, string> = { survivor: 'Superviviente', vanished: 'Desapareció', 'dead-before': 'Murió antes' }
const FATE_COLOR: Record<Fate, string> = { survivor: '#C9D1DA', vanished: '#a08a72', 'dead-before': '#8a5a6a' }

const MC = {
  soul: { o: ['Una montaña de oro', 'Sacrificar a alguien amado', 'Derrotar a Red Skull', 'Entregar otra gema'], a: 1 },
  futures: { o: ['6', '1.400', '14.000.605', '1 millón'], a: 2 },
}

export function InfinityQuiz({ active }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [pi, setPi] = useState(0)
  const phase = PHASES[pi]
  const [seq, setSeq] = useState<GemId[]>([])
  const [places, setPlaces] = useState<Record<string, Place | undefined>>({})
  const [fates, setFates] = useState<Record<string, Fate | undefined>>({})
  const [mc, setMc] = useState<{ soul: number | null; futures: number | null }>({ soul: null, futures: null })
  const [checked, setChecked] = useState(false)

  const orderScore = seq.reduce((acc, g, i) => acc + (g === GEM_ORDER[i] ? 1 : 0), 0)
  const placeScore = Object.keys(PLACE_KEY).reduce((acc, id) => acc + (places[id] === PLACE_KEY[id] ? 1 : 0), 0)
  const fateScore = FATE_IDS.reduce((acc, id) => acc + (fates[id] === CAST_BY_ID[id].fate ? 1 : 0), 0)
  const mcScore = (mc.soul === MC.soul.a ? 1 : 0) + (mc.futures === MC.futures.a ? 1 : 0)
  const total = orderScore + placeScore + fateScore + mcScore
  const max = 6 + 12 + 9 + 2

  const ready =
    phase === 'order' ? seq.length === 6 : phase === 'places' ? Object.keys(PLACE_KEY).every((id) => places[id]) : phase === 'fates' ? FATE_IDS.every((id) => fates[id]) : phase === 'soul' ? mc.soul !== null : phase === 'futures' ? mc.futures !== null : false
  const needsCheck = phase === 'order' || phase === 'places' || phase === 'fates'

  const next = () => {
    if (phase === 'done' || !ready) return
    if (needsCheck && !checked) {
      setChecked(true)
      audio.sfx('reveal')
      return
    }
    setChecked(false)
    setPi((i) => i + 1)
    audio.sfx('whoosh')
  }

  const restart = () => {
    setPi(0)
    setSeq([])
    setPlaces({})
    setFates({})
    setMc({ soul: null, futures: null })
    setChecked(false)
    audio.sfx('select')
  }

  useEffect(() => {
    if (!active || phase === 'done') return
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return
      const n = Number.parseInt(e.key, 10)
      if ((phase === 'soul' || phase === 'futures') && n >= 1 && n <= 4 && mc[phase] === null) {
        e.stopPropagation()
        setMc((m) => ({ ...m, [phase]: n - 1 }))
        audio.sfx(n - 1 === MC[phase].a ? 'correct' : 'wrong')
        return
      }
      if (e.key === ' ' || e.key === 'Enter' || e.key === 'PageDown') {
        e.stopPropagation()
        e.preventDefault()
        if (!e.repeat) next()
      }
    }
    window.addEventListener('keydown', onKey, { capture: true })
    return () => window.removeEventListener('keydown', onKey, { capture: true })
  })

  useGSAP(
    () => {
      gsap.fromTo('.js-in', { autoAlpha: 0, y: prefersReducedMotion() ? 0 : 14 }, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.05, ease: EASE.cine, delay: 0.2 })
      if (phase === 'done') {
        audio.sfx('unlock')
        unlockAchievement('superviviente-infinity-war')
        saveScore('c05-infinity', total, max)
      }
    },
    { scope: root, dependencies: [pi] },
  )

  const chip = 'js-in relative border px-[0.8cqw] py-[1.2cqh] text-left transition-colors'
  const hint = checked ? 'Espacio · continuar' : ready ? (needsCheck ? 'Espacio · comprobar' : 'Espacio · continuar') : ''

  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={{ filter: 'saturate(0.6)' }}>
      <div className="absolute left-[6cqw] right-[6cqw] top-[8cqh] flex items-end justify-between">
        <div>
          <p className="font-hud text-[0.85cqw] font-bold uppercase tracking-[0.45em] text-white/45">Lo que se perdió · {Math.min(pi + 1, 5)} / 5</p>
          <p className="mt-[0.6cqh] font-display text-[2.4cqw] uppercase leading-none text-white/90">{TITLES[phase]}</p>
        </div>
        <div className="flex gap-[0.4cqw]">
          {PHASES.slice(0, 5).map((p, i) => (
            <span key={p} className="h-[0.6cqh] w-[3cqw]" style={{ background: i <= pi ? '#a08a72' : 'rgb(255 255 255 / 0.12)' }} />
          ))}
        </div>
      </div>

      <div key={pi} className="absolute inset-x-[6cqw] top-[24cqh]">
        {phase === 'order' && (
          <>
            <div className="grid grid-cols-6 gap-[1cqw]">
              {GEM_ORDER.map((_, i) => {
                const g = seq[i]
                const ok = checked && g === GEM_ORDER[i]
                return (
                  <div key={i} className="js-in relative flex h-[16cqh] flex-col items-center justify-center border border-dashed" style={{ borderColor: checked ? (ok ? '#34D399' : '#F87171') : 'rgb(255 255 255 / 0.2)' }}>
                    <span className="absolute left-[0.5cqw] top-[0.4cqh] font-hud text-[0.8cqw] font-bold text-white/40">{i + 1}º</span>
                    {g && <GemIcon gem={GEM_BY_ID[g]} className="size-[4cqw]" />}
                    {g && <span className="mt-[0.6cqh] font-hud text-[0.75cqw] font-bold uppercase text-white/80">{GEM_BY_ID[g].name}</span>}
                    {checked && !ok && <span className="absolute bottom-[0.4cqh] font-hud text-[0.6cqw] uppercase text-white/50">Era: {GEM_BY_ID[GEM_ORDER[i]].name}</span>}
                  </div>
                )
              })}
            </div>
            <div className="mt-[4cqh] flex justify-center gap-[1.2cqw]">
              {SHUFFLED.map((id) => {
                const used = seq.includes(id)
                return (
                  <button
                    key={id}
                    type="button"
                    disabled={used || checked}
                    onClick={(e) => {
                      setSeq((s) => [...s, id])
                      audio.sfx('select')
                      e.currentTarget.blur()
                    }}
                    className="js-in flex flex-col items-center border border-white/15 bg-black/40 px-[1cqw] py-[1cqh] transition-opacity disabled:opacity-20"
                  >
                    <GemIcon gem={GEM_BY_ID[id]} className="size-[3.4cqw]" />
                    <span className="mt-[0.4cqh] font-hud text-[0.75cqw] font-bold uppercase text-white/80">{GEM_BY_ID[id].name}</span>
                  </button>
                )
              })}
              {seq.length > 0 && !checked && (
                <button type="button" onClick={() => setSeq((s) => s.slice(0, -1))} className="js-in self-center font-hud text-[0.8cqw] font-bold uppercase tracking-[0.25em] text-white/50 underline">
                  Deshacer
                </button>
              )}
            </div>
          </>
        )}

        {(phase === 'places' || phase === 'fates') && (
          <>
            <p className="js-in font-body text-[1.15cqw] text-white/65">
              {phase === 'places' ? 'Titán: el plan contra Thanos · Nidavellir: la forja de Stormbreaker · Wakanda: la defensa de Vision. ' : ''}Toca cada ficha para cambiar su respuesta: {(phase === 'places' ? PLACES : FATES.map((f) => FATE_LABEL[f])).join(' → ')}.
            </p>
            <div className={`mt-[3cqh] grid gap-[1cqw] ${phase === 'places' ? 'grid-cols-6' : 'grid-cols-5'}`}>
              {(phase === 'places' ? Object.keys(PLACE_KEY) : FATE_IDS).map((id) => {
                const c = CAST_BY_ID[id]
                const val = phase === 'places' ? places[id] : fates[id]
                const right = phase === 'places' ? PLACE_KEY[id] : c.fate
                const ok = checked && val === right
                const label = phase === 'places' ? (val as string | undefined) : val ? FATE_LABEL[val as Fate] : undefined
                const color = phase === 'fates' && val ? FATE_COLOR[val as Fate] : '#a08a72'
                return (
                  <button
                    key={id}
                    type="button"
                    disabled={checked}
                    onClick={(e) => {
                      if (phase === 'places') setPlaces((p) => ({ ...p, [id]: PLACES[(PLACES.indexOf(p[id] as Place) + 1) % 3] }))
                      else setFates((f) => ({ ...f, [id]: FATES[(FATES.indexOf(f[id] as Fate) + 1) % 3] }))
                      audio.sfx('select')
                      e.currentTarget.blur()
                    }}
                    className={chip}
                    style={{ borderColor: checked ? (ok ? '#34D399' : '#F87171') : val ? color : 'rgb(255 255 255 / 0.15)', background: 'rgb(0 0 0 / 0.4)' }}
                  >
                    <p className="font-display text-[1.25cqw] uppercase leading-none text-white">{c.name}</p>
                    <p className="mt-[0.6cqh] font-hud text-[0.7cqw] font-bold uppercase tracking-[0.15em]" style={{ color: val ? color : 'rgb(255 255 255 / 0.3)' }}>
                      {label ?? 'Sin asignar'}
                    </p>
                    {checked && !ok && <p className="mt-[0.3cqh] font-hud text-[0.6cqw] uppercase text-white/50">Era: {phase === 'places' ? right : FATE_LABEL[right as Fate]}</p>}
                  </button>
                )
              })}
            </div>
          </>
        )}

        {(phase === 'soul' || phase === 'futures') && (
          <div className="grid grid-cols-2 gap-[1.2cqw]">
            {MC[phase].o.map((opt, i) => {
              const chosen = mc[phase]
              const state = chosen === null ? 'idle' : i === MC[phase].a ? 'right' : i === chosen ? 'wrong' : 'dim'
              return (
                <button
                  key={opt}
                  type="button"
                  disabled={chosen !== null}
                  onClick={(e) => {
                    setMc((m) => ({ ...m, [phase]: i }))
                    audio.sfx(i === MC[phase].a ? 'correct' : 'wrong')
                    e.currentTarget.blur()
                  }}
                  className={`js-in flex items-center gap-[1.2cqw] border-l-[0.3cqw] px-[1.6cqw] py-[2.2cqh] text-left ${state === 'dim' ? 'opacity-35' : ''}`}
                  style={{ borderColor: state === 'right' ? '#34D399' : state === 'wrong' ? '#F87171' : 'rgb(255 255 255 / 0.2)', background: 'rgb(255 255 255 / 0.04)' }}
                >
                  <span className="font-hud text-[1cqw] font-bold text-white/50">{i + 1}</span>
                  <span className="font-body text-[1.5cqw] text-white/90">{opt}</span>
                </button>
              )
            })}
          </div>
        )}

        {phase === 'done' && (
          <div className="text-center">
            <p className="js-in font-hud text-[1cqw] font-bold uppercase tracking-[0.55em] text-[#a08a72]">Logro · Superviviente de Infinity War</p>
            <p className="js-in mt-[3cqh] font-display text-[6cqw] leading-none text-white">
              {total} <span className="text-white/40">/ {max}</span>
            </p>
            <div className="js-in mx-auto mt-[3cqh] grid max-w-[60cqw] grid-cols-4 gap-[1cqw]">
              {[
                ['Orden de las gemas', `${orderScore}/6`],
                ['Lugares', `${placeScore}/12`],
                ['Preguntas', `${mcScore}/2`],
                ['Destinos', `${fateScore}/9`],
              ].map(([k, v]) => (
                <div key={k} className="relative border border-white/10 bg-black/40 py-[1.6cqh]">
                  <p className="font-hud text-[0.7cqw] font-bold uppercase tracking-[0.25em] text-white/45">{k}</p>
                  <p className="mt-[0.6cqh] font-display text-[2cqw] text-white/90">{v}</p>
                  <Corners size="0.6cqw" className="border-white/20" />
                </div>
              ))}
            </div>
            <p className="js-in mt-[3cqh] font-body text-[1.3cqw] italic text-white/55">Recordar lo que se perdió es el primer paso para recuperarlo.</p>
            <div className="js-in mt-[2.4cqh] flex justify-center gap-[2.4cqw]">
              <button type="button" onClick={(e) => (restart(), e.currentTarget.blur())} className="font-hud text-[0.9cqw] font-bold uppercase tracking-[0.35em] text-white/55 hover:text-white">
                Repetir
              </button>
              <span className="font-hud text-[0.9cqw] font-bold uppercase tracking-[0.35em] text-white/30">Espacio · continuar</span>
            </div>
          </div>
        )}
      </div>

      {phase !== 'done' && (
        <div className="absolute bottom-[11cqh] right-[6cqw] flex items-center gap-[1.6cqw]">
          {hint && <span className="font-hud text-[0.8cqw] font-bold uppercase tracking-[0.35em] text-white/45">{hint}</span>}
          <button
            type="button"
            disabled={!ready}
            onClick={(e) => {
              next()
              e.currentTarget.blur()
            }}
            className="border-2 border-white/50 px-[1.4cqw] py-[0.8cqh] font-hud text-[0.85cqw] font-bold uppercase tracking-[0.3em] text-white disabled:opacity-25"
          >
            {needsCheck && !checked ? 'Comprobar' : 'Siguiente'}
          </button>
        </div>
      )}
    </div>
  )
}
