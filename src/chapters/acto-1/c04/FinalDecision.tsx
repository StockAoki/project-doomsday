import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { useEffect, useRef, useState } from 'react'
import { EASE } from '../../../animations/presets'
import { unlockAchievement } from '../../../engine/achievements'
import { setAtmosphere } from '../../../engine/atmosphere'
import { audio } from '../../../engine/audio'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { useStore } from '../../../lib/createStore'
import { Corners } from '../../../scenes/kit/Kit'
import type { SceneComponentProps } from '../../../types/presentation'
import { accordsSide, decisions, SIDE_COLOR, SIDE_LABEL, type Side } from './decisions'
import { ROSTER, ROSTER_BY_ID, type RosterId } from './roster'

/* ═══════════════════════════════════════════════════════════════
   Escena 15 · Cuestionario y decisión final
   Fase 1 · cinco preguntas (HYDRA, Bucky, Ultrón, Sokovia, Zemo)
   Fase 2 · clasificar a los 12 personajes en su equipo de Civil War
   Fase 3 · pregunta sin respuesta correcta: ¿sigues en el mismo lado?
   Fase 4 · resumen de las decisiones de Fio (guardado en LocalStorage)
   ESPACIO avanza dentro de la escena hasta llegar al resumen.
   ═══════════════════════════════════════════════════════════════ */

const QUESTIONS = [
  { q: '¿Qué organización se escondía dentro de S.H.I.E.L.D.?', o: ['HYDRA', 'Los Chitauri', 'Los Elfos Oscuros', 'Los Nova Corps'], a: 0, why: 'HYDRA llevaba décadas infiltrada.' },
  { q: '¿Quién era el Soldado del Invierno?', o: ['Sam Wilson', 'Bucky Barnes', 'Helmut Zemo', 'Clint Barton'], a: 1, why: 'El mejor amigo de Steve, controlado por HYDRA.' },
  { q: '¿Qué pretendía Ultrón?', o: ['Proteger a la humanidad en secreto', 'Unirse a los Avengers', 'Provocar una extinción masiva', 'Llevar a la humanidad a Asgard'], a: 2, why: 'Quería dejar caer Sokovia sobre la Tierra.' },
  { q: '¿Quién murió en Sokovia salvando a Hawkeye y a un niño?', o: ['Vision', 'Pietro Maximoff', 'Wanda Maximoff', 'War Machine'], a: 1, why: 'Pietro se interpuso entre ellos y los disparos.' },
  { q: '¿Qué buscaba Zemo?', o: ['Robar el escudo', 'Gobernar Sokovia', 'Que los Avengers se destruyeran entre ellos', 'Encontrar las Gemas del Infinito'], a: 2, why: 'Destruirlos desde dentro, sin luchar él mismo.' },
]

type Phase = 'quiz' | 'sort' | 'opinion' | 'summary'
const OK = '#34D399'
const KO = '#F87171'
const SORT_ORDER: RosterId[] = ['falcon', 'vision', 'spider', 'bucky', 'widow', 'ant-man', 'panther', 'wanda', 'war-machine', 'hawkeye', 'iron-man', 'cap']

export function FinalDecision({ active }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const d = useStore(decisions)
  const prior = accordsSide(d)
  const [phase, setPhase] = useState<Phase>(() => (d.finalSide ? 'summary' : 'quiz'))
  const [qi, setQi] = useState(0)
  const [answers, setAnswers] = useState<(number | null)[]>(() => QUESTIONS.map(() => null))
  const [sorted, setSorted] = useState<Partial<Record<RosterId, Side>>>({})
  const [checked, setChecked] = useState(false)

  const q = QUESTIONS[qi]
  const chosen = answers[qi]
  const quizScore = answers.reduce<number>((acc, a, i) => acc + (a === QUESTIONS[i].a ? 1 : 0), 0)
  const sortScore = ROSTER.reduce((acc, h) => acc + (sorted[h.id] === h.side ? 1 : 0), 0)
  const allSorted = ROSTER.every((h) => sorted[h.id])

  const answer = (i: number) => {
    if (chosen !== null) return
    setAnswers((prev) => prev.map((x, k) => (k === qi ? i : x)))
    audio.sfx(i === q.a ? 'correct' : 'wrong')
  }

  const cycle = (id: RosterId) => {
    if (checked) return
    setSorted((s) => ({ ...s, [id]: s[id] === 'iron' ? 'cap' : s[id] === 'cap' ? undefined : 'iron' }))
    audio.sfx('select')
  }

  const decide = (side: Side) => {
    const tookQuiz = answers.some((a) => a !== null)
    decisions.set({
      finalSide: side,
      changedMind: prior ? side !== prior : null,
      quizScore: tookQuiz ? quizScore : decisions.get().quizScore,
      sortScore: checked ? sortScore : decisions.get().sortScore,
    })
    setPhase('summary')
    audio.sfx('impact')
  }

  const next = () => {
    if (phase === 'quiz') {
      if (chosen === null) return
      if (qi < QUESTIONS.length - 1) {
        setQi(qi + 1)
        audio.sfx('whoosh')
      } else {
        setPhase('sort')
        audio.sfx('whoosh')
      }
    } else if (phase === 'sort') {
      if (!checked) {
        if (!allSorted) return
        setChecked(true)
        audio.sfx(sortScore >= 10 ? 'correct' : 'reveal')
      } else {
        setPhase('opinion')
        audio.sfx('whoosh')
      }
    }
  }

  const restart = () => {
    setPhase('quiz')
    setQi(0)
    setAnswers(QUESTIONS.map(() => null))
    setSorted({})
    setChecked(false)
    decisions.set({ finalSide: null, changedMind: null })
    audio.sfx('select')
  }

  useEffect(() => {
    if (!active || phase === 'summary') return
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return
      const n = Number.parseInt(e.key, 10)
      if (phase === 'quiz' && n >= 1 && n <= 4) {
        e.stopPropagation()
        answer(n - 1)
        return
      }
      if (phase === 'opinion' && (n === 1 || n === 2)) {
        e.stopPropagation()
        decide(n === 1 ? 'iron' : 'cap')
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
      const reduced = prefersReducedMotion()
      gsap.fromTo('.js-in', { autoAlpha: 0, y: reduced ? 0 : 16 }, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.06, ease: EASE.cine, delay: 0.2 })
      if (phase === 'summary') {
        setAtmosphere({ energy: 0.5 })
        gsap.delayedCall(1.6, () => setAtmosphere({ energy: 0 }))
        unlockAchievement('guerra-civil')
      }
    },
    { scope: root, dependencies: [phase, qi] },
  )

  const finalSide = d.finalSide
  const pickHero = d.pick && d.pick in ROSTER_BY_ID ? ROSTER_BY_ID[d.pick as RosterId] : null

  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <div className="absolute left-[6cqw] right-[6cqw] top-[8cqh] flex items-end justify-between">
        <div>
          <p className="font-hud text-[0.85cqw] font-bold uppercase tracking-[0.45em] text-[var(--act-accent)]">Informe final · Civil War</p>
          <p className="mt-[0.6cqh] font-display text-[2.4cqw] uppercase leading-none text-white">
            {phase === 'quiz' ? `Pregunta ${qi + 1} de 5` : phase === 'sort' ? '¿En qué equipo estaba cada uno?' : phase === 'opinion' ? 'La última pregunta' : 'Tus decisiones'}
          </p>
        </div>
        <div className="flex gap-[0.4cqw]">
          {(['quiz', 'sort', 'opinion', 'summary'] as Phase[]).map((p) => (
            <span key={p} className="h-[0.6cqh] w-[3cqw]" style={{ background: p === phase ? '#F2C14E' : 'rgb(255 255 255 / 0.15)' }} />
          ))}
        </div>
      </div>

      {phase === 'quiz' && (
        <div key={qi} className="absolute inset-x-[6cqw] top-[24cqh]">
          <h3 className="js-in font-display text-[3cqw] uppercase leading-[1.05] text-white">{q.q}</h3>
          <div className="mt-[4cqh] grid grid-cols-2 gap-[1.2cqw]">
            {q.o.map((opt, i) => {
              const state = chosen === null ? 'idle' : i === q.a ? 'right' : i === chosen ? 'wrong' : 'dim'
              return (
                <button
                  key={opt}
                  type="button"
                  disabled={chosen !== null}
                  onClick={(e) => {
                    answer(i)
                    e.currentTarget.blur()
                  }}
                  className={`js-in flex items-center gap-[1.4cqw] border-l-[0.3cqw] px-[1.6cqw] py-[2.2cqh] text-left transition-all ${state === 'dim' ? 'opacity-35' : ''} ${state === 'idle' ? 'hover:bg-white/[0.08]' : ''}`}
                  style={{ borderColor: state === 'right' ? OK : state === 'wrong' ? KO : 'rgb(255 255 255 / 0.2)', background: state === 'right' ? 'rgb(52 211 153 / 0.14)' : state === 'wrong' ? 'rgb(248 113 113 / 0.16)' : 'rgb(255 255 255 / 0.04)' }}
                >
                  <span className="font-hud text-[1.1cqw] font-bold text-[var(--act-glow)]">{'ABCD'[i]}</span>
                  <span className="font-body text-[1.5cqw] text-white">{opt}</span>
                  <span className="ml-auto font-hud text-[0.85cqw] font-bold text-white/30">{i + 1}</span>
                </button>
              )
            })}
          </div>
          <p className="mt-[3cqh] min-h-[4cqh] font-body text-[1.3cqw] text-white/80">
            {chosen !== null ? (
              <>
                <b style={{ color: chosen === q.a ? OK : KO }}>{chosen === q.a ? 'Correcto. ' : 'No exactamente. '}</b>
                {q.why} <span className="ml-[1cqw] font-hud text-[0.8cqw] font-bold uppercase tracking-[0.3em] text-white/45">Espacio · seguir</span>
              </>
            ) : (
              <span className="font-hud text-[0.85cqw] uppercase tracking-[0.35em] text-white/40">Clic o teclas 1–4</span>
            )}
          </p>
        </div>
      )}

      {phase === 'sort' && (
        <div className="absolute inset-x-[6cqw] top-[22cqh]">
          <p className="js-in font-body text-[1.2cqw] text-white/75">
            Toca cada personaje para asignarlo: <b style={{ color: SIDE_COLOR.iron }}>Team Iron Man</b> → <b style={{ color: SIDE_COLOR.cap }}>Team Cap</b> → sin asignar.
          </p>
          <div className="mt-[3cqh] grid grid-cols-6 gap-[1cqw]">
            {SORT_ORDER.map((id) => {
              const h = ROSTER_BY_ID[id]
              const s = sorted[id]
              const right = checked && s === h.side
              const wrong = checked && s !== h.side
              return (
                <button
                  key={id}
                  type="button"
                  onClick={(e) => {
                    cycle(id)
                    e.currentTarget.blur()
                  }}
                  className="js-in relative border-2 px-[0.6cqw] py-[1.6cqh] text-center transition-colors"
                  style={{ borderColor: s ? SIDE_COLOR[s] : 'rgb(255 255 255 / 0.15)', background: s ? `${SIDE_COLOR[s]}26` : 'rgb(0 0 0 / 0.4)' }}
                >
                  <p className="font-display text-[1.25cqw] uppercase leading-none text-white">{h.alias}</p>
                  <p className="mt-[0.8cqh] font-hud text-[0.65cqw] font-bold uppercase tracking-[0.15em]" style={{ color: s ? SIDE_COLOR[s] : 'rgb(255 255 255 / 0.35)' }}>
                    {s ? SIDE_LABEL[s] : 'Sin asignar'}
                  </p>
                  {checked && (
                    <span className="absolute right-[0.4cqw] top-[0.2cqh] font-hud text-[0.9cqw] font-bold" style={{ color: right ? OK : KO }}>
                      {right ? '✓' : '✕'}
                    </span>
                  )}
                  {wrong && <p className="mt-[0.4cqh] font-hud text-[0.6cqw] uppercase text-white/60">Era: {SIDE_LABEL[h.side]}</p>}
                </button>
              )
            })}
          </div>
          <div className="mt-[4cqh] flex items-center gap-[2cqw]">
            <button
              type="button"
              disabled={!allSorted && !checked}
              onClick={(e) => {
                next()
                e.currentTarget.blur()
              }}
              className="js-in border-2 border-white/60 px-[1.6cqw] py-[1cqh] font-hud text-[0.9cqw] font-bold uppercase tracking-[0.3em] text-white disabled:opacity-30"
            >
              {checked ? 'Continuar' : 'Comprobar'}
            </button>
            {checked && <p className="font-display text-[1.8cqw] text-white">{sortScore} <span className="text-white/45">/ 12 bien clasificados</span></p>}
          </div>
        </div>
      )}

      {phase === 'opinion' && (
        <div className="absolute inset-x-[10cqw] top-[22cqh] text-center">
          <p className="js-in font-regal text-[2.4cqw] leading-snug text-white">Después de conocer toda la historia, ¿sigues estando del mismo lado que elegiste anteriormente?</p>
          <p className="js-in mt-[1.6cqh] font-hud text-[0.85cqw] font-bold uppercase tracking-[0.3em]" style={{ color: prior ? SIDE_COLOR[prior] : 'rgb(255 255 255 / 0.5)' }}>
            {prior ? `Elegiste: ${SIDE_LABEL[prior]} (${d.accords === 'firmar' ? 'firmaste' : 'no firmaste'} los Acuerdos)` : 'No llegaste a decidir sobre los Acuerdos'}
          </p>
          <div className="mt-[5cqh] grid grid-cols-2 gap-[3cqw]">
            {(['iron', 'cap'] as Side[]).map((s, i) => (
              <button
                key={s}
                type="button"
                onClick={(e) => {
                  decide(s)
                  e.currentTarget.blur()
                }}
                className="js-in border-2 bg-black/50 px-[2cqw] py-[3cqh] transition-colors hover:bg-white/5"
                style={{ borderColor: SIDE_COLOR[s] }}
              >
                <p className="font-display text-[2.6cqw] uppercase leading-none" style={{ color: SIDE_COLOR[s] }}>
                  {SIDE_LABEL[s]}
                </p>
                <p className="mt-[1cqh] font-body text-[1.15cqw] text-white/75">
                  {prior ? (prior === s ? 'Mantengo mi decisión' : 'He cambiado de opinión') : s === 'iron' ? 'Supervisión y responsabilidad' : 'Libertad para decidir cuándo actuar'}
                </p>
                <p className="mt-[1cqh] font-hud text-[0.8cqw] font-bold text-white/35">{i + 1}</p>
              </button>
            ))}
          </div>
          <p className="js-in mt-[3cqh] font-body text-[1.1cqw] italic text-white/50">No hay respuesta correcta.</p>
        </div>
      )}

      {phase === 'summary' && finalSide && (
        <div className="absolute inset-x-[8cqw] top-[22cqh]">
          <div className="grid grid-cols-3 gap-[1.4cqw]">
            {[
              { k: 'Acuerdos de Sokovia', v: d.accords === 'firmar' ? 'Firmaste' : d.accords === 'no-firmar' ? 'No firmaste' : 'Sin decidir', c: prior ? SIDE_COLOR[prior] : '#ffffff' },
              { k: 'Tu héroe elegido', v: pickHero?.alias ?? 'Ninguno', c: pickHero?.color ?? '#ffffff' },
              { k: 'Tu lado final', v: SIDE_LABEL[finalSide], c: SIDE_COLOR[finalSide] },
              { k: '¿Cambiaste de opinión?', v: d.changedMind === null ? '—' : d.changedMind ? 'Sí' : 'No', c: '#F2C14E' },
              { k: 'Cuestionario', v: `${d.quizScore ?? quizScore} / 5`, c: '#34D399' },
              { k: 'Clasificación', v: `${d.sortScore ?? sortScore} / 12`, c: '#34D399' },
            ].map((x) => (
              <div key={x.k} className="js-in relative border border-white/15 bg-black/50 px-[1.4cqw] py-[2cqh]">
                <p className="font-hud text-[0.72cqw] font-bold uppercase tracking-[0.3em] text-white/50">{x.k}</p>
                <p className="mt-[0.8cqh] font-display text-[2.2cqw] uppercase leading-none" style={{ color: x.c }}>
                  {x.v}
                </p>
                <Corners size="0.8cqw" className="border-white/30" />
              </div>
            ))}
          </div>
          <p className="js-in mt-[3.4cqh] text-center font-body text-[1.3cqw] italic text-white/70">
            {d.changedMind ? 'Conocer toda la historia te hizo cambiar de bando. Les pasó a muchos personajes.' : 'Mantuviste tu postura. Steve y Tony tampoco cedieron.'}
          </p>
          <div className="js-in mt-[3cqh] flex items-center justify-center gap-[2.4cqw]">
            <button
              type="button"
              onClick={(e) => {
                setPhase('opinion')
                audio.sfx('select')
                e.currentTarget.blur()
              }}
              className="font-hud text-[0.9cqw] font-bold uppercase tracking-[0.35em] text-white/60 hover:text-white"
            >
              Cambiar de opinión
            </button>
            <button
              type="button"
              onClick={(e) => {
                restart()
                e.currentTarget.blur()
              }}
              className="font-hud text-[0.9cqw] font-bold uppercase tracking-[0.35em] text-white/60 hover:text-white"
            >
              Repetir todo
            </button>
            <span className="font-hud text-[0.9cqw] font-bold uppercase tracking-[0.35em] text-white/35">Espacio · continuar</span>
          </div>
        </div>
      )}
    </div>
  )
}
