import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { EASE } from '../../../animations/presets'
import { unlockAchievement } from '../../../engine/achievements'
import { saveScore } from '../../../engine/progress'
import { setAtmosphere } from '../../../engine/atmosphere'
import { audio } from '../../../engine/audio'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { Split } from '../../../scenes/kit/Kit'
import type { SceneComponentProps } from '../../../types/presentation'
import { GemIcon } from './GemIcon'
import { GEMS, GEM_BY_ID, type GemId } from './gemData'

/* ═══════════════════════════════════════════════════════════════
   Escena 11 · Cuestionario interactivo
   Fase 1 · Emparejamiento: unir cada gema con su poder (clic en
            gema y en poder, en cualquier orden). Punto si acierta
            a la primera.
   Fase 2 · Seis preguntas de tres tipos: elegir la gema, opción
            múltiple y verdadero/falso.
   Final · Puntuación sobre 12 + logro "Guardiana de las Gemas".
   Teclas: 1–6 / 1–4 / 1–2 según la pregunta; ESPACIO continúa.
   Mientras no termina, ESPACIO no cambia de escena.
   ═══════════════════════════════════════════════════════════════ */

const POWERS: Record<GemId, string> = {
  espacio: 'Abrir portales entre dos puntos',
  mente: 'Controlar y potenciar mentes',
  realidad: 'Alterar la materia y la realidad',
  poder: 'Energía capaz de arrasar planetas',
  tiempo: 'Adelantar o retroceder el tiempo',
  alma: 'Un misterio sin resolver',
}
const POWER_ORDER: GemId[] = ['tiempo', 'realidad', 'espacio', 'alma', 'poder', 'mente']

type Question =
  | { kind: 'gem'; text: string; answer: GemId; why: string }
  | { kind: 'choice'; text: string; options: string[]; answer: number; why: string }
  | { kind: 'tf'; text: string; answer: boolean; why: string }

const QUESTIONS: Question[] = [
  { kind: 'gem', text: '¿Qué gema se escondía dentro del Teseracto?', answer: 'espacio', why: 'El cubo era solo el recipiente de la Gema del Espacio.' },
  { kind: 'choice', text: '¿Cuál fue el primer recipiente conocido de la Gema de la Mente?', options: ['El Orbe', 'El cetro de Loki', 'El Éter', 'El Ojo de Agamotto'], answer: 1, why: 'Loki la usó para controlar a Hawkeye y a Selvig.' },
  { kind: 'gem', text: '¿Qué gema tomó la forma de un fluido rojo llamado Éter?', answer: 'realidad', why: 'Malekith la quería para sumir el universo en la oscuridad.' },
  { kind: 'choice', text: '¿Quién custodiaba la Gema del Poder antes de Infinity War?', options: ['El Coleccionista', 'Doctor Strange', 'Los Nova Corps, en Xandar', 'Asgard'], answer: 2, why: 'Los Guardianes la dejaron en Xandar tras vencer a Ronan.' },
  { kind: 'tf', text: 'Doctor Strange usó la Gema del Tiempo para atrapar a Dormammu en un bucle.', answer: true, why: '«Dormammu, he venido a negociar.»' },
  { kind: 'gem', text: '¿Qué gema seguía siendo un misterio, sin ubicación conocida?', answer: 'alma', why: 'Su secreto se revelará más adelante.' },
]

const RANKS = [
  { min: 12, title: 'Guardiana suprema', text: 'Doce de doce. El universo está en buenas manos.' },
  { min: 9, title: 'Guardiana del Infinito', text: 'Dominas el archivo cósmico.' },
  { min: 6, title: 'Custodia en formación', text: 'Vas por buen camino. ¿Revancha?' },
  { min: 0, title: 'Aprendiz cósmica', text: 'Las gemas guardan muchos secretos. ¡Otra vez!' },
]

const OK = '#34D399'
const KO = '#F87171'

type Phase = 'match' | 'questions' | 'done'

export function GemQuiz({ active }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [phase, setPhase] = useState<Phase>('match')
  // Emparejamiento
  const [pickGem, setPickGem] = useState<GemId | null>(null)
  const [pickPower, setPickPower] = useState<GemId | null>(null)
  const [matched, setMatched] = useState<GemId[]>([])
  const [missed, setMissed] = useState<GemId[]>([])
  const [lines, setLines] = useState<{ id: GemId; x1: number; y1: number; x2: number; y2: number }[]>([])
  // Preguntas
  const [qi, setQi] = useState(0)
  const [answers, setAnswers] = useState<(string | null)[]>(() => QUESTIONS.map(() => null))

  const matchScore = matched.filter((id) => !missed.includes(id)).length
  const qScore = answers.reduce<number>((acc, a, i) => acc + (a !== null && isRight(QUESTIONS[i], a) ? 1 : 0), 0)
  const total = matchScore + qScore
  const rank = RANKS.find((r) => total >= r.min) ?? RANKS[RANKS.length - 1]

  function isRight(q: Question, a: string) {
    if (q.kind === 'gem') return a === q.answer
    if (q.kind === 'choice') return Number(a) === q.answer
    return (a === 'true') === q.answer
  }

  /* ─── Emparejamiento ─── */
  const tryPair = (gem: GemId, power: GemId) => {
    if (gem === power) {
      setMatched((m) => [...m, gem])
      audio.sfx('correct')
      setAtmosphere({ energy: 0.3 })
      gsap.delayedCall(0.6, () => setAtmosphere({ energy: 0 }))
    } else {
      setMissed((m) => (m.includes(gem) ? m : [...m, gem]))
      audio.sfx('wrong')
      const el = root.current?.querySelector(`[data-power="${power}"]`)
      if (el && !prefersReducedMotion()) gsap.fromTo(el, { x: -10 }, { x: 0, duration: 0.6, ease: 'elastic.out(1, 0.3)' })
    }
    setPickGem(null)
    setPickPower(null)
  }
  const clickGem = (id: GemId) => {
    if (matched.includes(id)) return
    if (pickPower) tryPair(id, pickPower)
    else {
      setPickGem(id === pickGem ? null : id)
      audio.sfx('select')
    }
  }
  const clickPower = (id: GemId) => {
    if (matched.includes(id)) return
    if (pickGem) tryPair(pickGem, id)
    else {
      setPickPower(id === pickPower ? null : id)
      audio.sfx('select')
    }
  }

  // Líneas entre gema y poder emparejados
  useLayoutEffect(() => {
    const host = root.current
    if (!host || phase !== 'match') return
    const measure = () => {
      const hb = host.getBoundingClientRect()
      setLines(
        matched.flatMap((id) => {
          const a = host.querySelector(`[data-gem="${id}"]`)?.getBoundingClientRect()
          const b = host.querySelector(`[data-power="${id}"]`)?.getBoundingClientRect()
          if (!a || !b) return []
          return [{ id, x1: a.right - hb.left, y1: a.top + a.height / 2 - hb.top, x2: b.left - hb.left, y2: b.top + b.height / 2 - hb.top }]
        }),
      )
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(host)
    return () => ro.disconnect()
  }, [matched, phase])

  /* ─── Preguntas ─── */
  const q = QUESTIONS[qi]
  const chosen = answers[qi]
  const answered = chosen !== null
  const answer = (a: string) => {
    if (answered || phase !== 'questions') return
    setAnswers((prev) => prev.map((x, i) => (i === qi ? a : x)))
    const right = isRight(q, a)
    audio.sfx(right ? 'correct' : 'wrong')
    if (right) {
      setAtmosphere({ energy: 0.35 })
      gsap.delayedCall(0.7, () => setAtmosphere({ energy: 0 }))
    }
  }

  const advance = () => {
    if (phase === 'match') {
      if (matched.length === GEMS.length) {
        setPhase('questions')
        audio.sfx('whoosh')
      } else {
        gsap.fromTo(root.current?.querySelectorAll('.js-gem-btn:not([disabled])') ?? [], { x: -6 }, { x: 0, duration: 0.5, ease: 'elastic.out(1, 0.3)' })
      }
      return
    }
    if (phase === 'questions') {
      if (!answered) {
        gsap.fromTo(root.current?.querySelectorAll('.js-opt') ?? [], { y: -4 }, { y: 0, duration: 0.5, ease: 'elastic.out(1, 0.3)' })
        return
      }
      if (qi < QUESTIONS.length - 1) {
        setQi(qi + 1)
        audio.sfx('whoosh')
      } else {
        setPhase('done')
      }
    }
  }

  const retry = () => {
    setPhase('match')
    setMatched([])
    setMissed([])
    setPickGem(null)
    setPickPower(null)
    setQi(0)
    setAnswers(QUESTIONS.map(() => null))
    audio.sfx('select')
  }

  // Teclado (antes que el motor)
  useEffect(() => {
    if (!active || phase === 'done') return
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return
      const n = Number.parseInt(e.key, 10)
      if (n >= 1 && n <= 6) {
        e.stopPropagation()
        if (phase === 'match') clickGem(GEMS[n - 1].id)
        else if (q.kind === 'gem') answer(GEMS[n - 1].id)
        else if (q.kind === 'choice' && n <= 4) answer(String(n - 1))
        else if (q.kind === 'tf' && n <= 2) answer(n === 1 ? 'true' : 'false')
        return
      }
      if (e.key === ' ' || e.key === 'Enter' || e.key === 'PageDown') {
        e.stopPropagation()
        e.preventDefault()
        if (!e.repeat) advance()
      }
    }
    window.addEventListener('keydown', onKey, { capture: true })
    return () => window.removeEventListener('keydown', onKey, { capture: true })
  })

  // Animaciones de entrada por fase / pregunta
  useGSAP(
    () => {
      const reduced = prefersReducedMotion()
      if (phase === 'match') {
        gsap.fromTo('.js-gem-btn', { autoAlpha: 0, x: reduced ? 0 : -24 }, { autoAlpha: 1, x: 0, duration: 0.7, stagger: 0.07, ease: EASE.cine, delay: 0.3 })
        gsap.fromTo('.js-power', { autoAlpha: 0, x: reduced ? 0 : 24 }, { autoAlpha: 1, x: 0, duration: 0.7, stagger: 0.07, ease: EASE.cine, delay: 0.45 })
      }
      if (phase === 'questions') {
        gsap.fromTo('.js-q-num', { autoAlpha: 0, scale: reduced ? 1 : 1.4 }, { autoAlpha: 1, scale: 1, duration: 0.8, ease: EASE.cine, delay: 0.15 })
        gsap.fromTo('.js-q-text', { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.8, ease: EASE.cine, delay: 0.25 })
        gsap.fromTo('.js-opt', { autoAlpha: 0, y: reduced ? 0 : 18 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.06, ease: EASE.cine, delay: 0.4 })
      }
    },
    { scope: root, dependencies: [phase, qi] },
  )

  useGSAP(
    () => {
      if (phase !== 'done') return
      const reduced = prefersReducedMotion()
      const tl = gsap.timeline({ delay: 0.2 })
      tl.fromTo('.js-done-kicker', { autoAlpha: 0, letterSpacing: '1.2em' }, { autoAlpha: 1, letterSpacing: '0.55em', duration: 1.2, ease: EASE.cine })
        .fromTo('.js-done-gem', { autoAlpha: 0, y: reduced ? 0 : -30, scale: 0.5 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.6, stagger: 0.1, ease: 'back.out(2)' }, '-=0.6')
        .add(() => {
          audio.sfx('impact')
          setAtmosphere({ energy: 0.7 })
          gsap.delayedCall(2, () => setAtmosphere({ energy: 0 }))
          unlockAchievement('guardiana-gemas', { replay: true })
          saveScore('c03-gemas', total, 12)
        })
        .fromTo('.js-done .js-char', { autoAlpha: 0, yPercent: reduced ? 0 : 50 }, { autoAlpha: 1, yPercent: 0, duration: 0.9, stagger: reduced ? 0 : 0.035, ease: EASE.cine }, '<')
        .fromTo('.js-done .js-char', { backgroundPosition: '100% 50%' }, { backgroundPosition: '0% 50%', duration: 1.6, stagger: 0.03, ease: 'power2.inOut' }, '-=0.4')
        .fromTo('.js-done-rest > *', { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.12, ease: EASE.cine }, '-=1.2')
    },
    { scope: root, dependencies: [phase] },
  )

  const header = (
    <div className="absolute left-[6cqw] right-[6cqw] top-[9cqh] flex items-end justify-between">
      <div>
        <p className="font-hud text-[0.9cqw] font-bold uppercase tracking-[0.45em] text-[var(--act-glow)]">Archivo cósmico · Evaluación</p>
        <p className="mt-[0.6cqh] font-display text-[2.4cqw] uppercase leading-none text-white">
          {phase === 'match' ? 'Fase 1 · Une cada gema con su poder' : 'Fase 2 · Seis preguntas'}
        </p>
      </div>
      <div className="flex items-center gap-[1.6cqw] font-hud text-[0.85cqw] font-bold uppercase tracking-[0.3em] text-white/50">
        <span>
          Emparejamiento <span className="font-display text-[1.6cqw] tracking-normal text-white">{matchScore}</span>/6
        </span>
        <span>
          Preguntas <span className="font-display text-[1.6cqw] tracking-normal text-white">{qScore}</span>/6
        </span>
      </div>
    </div>
  )

  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      {phase !== 'done' && header}

      {phase === 'match' && (
        <>
          <svg className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
            {lines.map((l) => {
              const g = GEM_BY_ID[l.id]
              const mx = (l.x1 + l.x2) / 2
              return <path key={l.id} d={`M${l.x1} ${l.y1} C${mx} ${l.y1} ${mx} ${l.y2} ${l.x2} ${l.y2}`} fill="none" stroke={g.color} strokeWidth="2.5" style={{ filter: `drop-shadow(0 0 6px ${g.color})` }} />
            })}
          </svg>
          <div className="absolute left-[10cqw] top-[22cqh] flex w-[24cqw] flex-col gap-[1.4cqh]">
            {GEMS.map((g, i) => {
              const done = matched.includes(g.id)
              const sel = pickGem === g.id
              return (
                <button
                  key={g.id}
                  type="button"
                  data-gem={g.id}
                  disabled={done}
                  onClick={(e) => {
                    clickGem(g.id)
                    e.currentTarget.blur()
                  }}
                  className="js-gem-btn invisible flex items-center gap-[1cqw] border px-[1cqw] py-[1cqh] text-left transition-all enabled:hover:bg-white/[0.07]"
                  style={{ borderColor: sel || done ? g.color : 'rgb(255 255 255 / 0.15)', background: sel ? `${g.color}2e` : done ? `${g.color}14` : 'rgb(0 0 0 / 0.35)', boxShadow: sel ? `0 0 1.2cqw ${g.color}66` : undefined }}
                >
                  <GemIcon gem={g} className="size-[2.8cqw] shrink-0" />
                  <span className="font-display text-[1.5cqw] uppercase leading-none text-white">{g.full}</span>
                  <span className="ml-auto font-hud text-[0.8cqw] font-bold text-white/30">{done ? (missed.includes(g.id) ? '·' : '★') : i + 1}</span>
                </button>
              )
            })}
          </div>
          <div className="absolute right-[10cqw] top-[22cqh] flex w-[30cqw] flex-col gap-[1.4cqh]">
            {POWER_ORDER.map((id) => {
              const done = matched.includes(id)
              const sel = pickPower === id
              const g = GEM_BY_ID[id]
              return (
                <button
                  key={id}
                  type="button"
                  data-power={id}
                  disabled={done}
                  onClick={(e) => {
                    clickPower(id)
                    e.currentTarget.blur()
                  }}
                  className="js-power invisible flex h-[5.6cqh] items-center border px-[1.4cqw] text-left transition-all enabled:hover:bg-white/[0.07]"
                  style={{ borderColor: done ? g.color : sel ? 'var(--act-accent)' : 'rgb(255 255 255 / 0.15)', background: done ? `${g.color}14` : sel ? 'rgb(255 255 255 / 0.1)' : 'rgb(0 0 0 / 0.35)' }}
                >
                  <span className="font-body text-[1.3cqw]" style={{ color: done ? g.light : '#fff' }}>
                    {POWERS[id]}
                  </span>
                </button>
              )
            })}
          </div>
          <p className="absolute inset-x-0 bottom-[10cqh] text-center font-hud text-[0.85cqw] font-bold uppercase tracking-[0.35em] text-white/45">
            {matched.length === GEMS.length ? 'Emparejamiento completo · Espacio para continuar' : 'Elige una gema y después su poder (o al revés) · ★ = a la primera'}
          </p>
        </>
      )}

      {phase === 'questions' && (
        <div key={qi} className="absolute inset-x-[6cqw] top-[22cqh]">
          <div className="flex items-start gap-[2.4cqw]">
            <p className="js-q-num font-display text-[7cqw] leading-none text-transparent" style={{ WebkitTextStroke: '0.1cqw var(--act-accent)' }}>
              {String(qi + 1).padStart(2, '0')}
            </p>
            <div className="pt-[1cqh]">
              <p className="font-hud text-[0.8cqw] font-bold uppercase tracking-[0.35em] text-white/45">
                {q.kind === 'gem' ? 'Elige la gema' : q.kind === 'choice' ? 'Opción múltiple' : 'Verdadero o falso'}
              </p>
              <h3 className="js-q-text mt-[1cqh] max-w-[70cqw] font-display text-[2.9cqw] uppercase leading-[1.05] text-white">{q.text}</h3>
            </div>
          </div>

          <div className="mt-[4cqh]">
            {q.kind === 'gem' && (
              <div className="grid grid-cols-6 gap-[1.2cqw]">
                {GEMS.map((g, i) => {
                  const state = !answered ? 'idle' : g.id === q.answer ? 'right' : g.id === chosen ? 'wrong' : 'dim'
                  return (
                    <button
                      key={g.id}
                      type="button"
                      disabled={answered}
                      onClick={(e) => {
                        answer(g.id)
                        e.currentTarget.blur()
                      }}
                      className={`js-opt flex flex-col items-center gap-[1cqh] border py-[2cqh] transition-all ${state === 'dim' ? 'opacity-30' : ''} ${state === 'idle' ? 'hover:-translate-y-[0.6cqh] hover:bg-white/[0.07]' : ''}`}
                      style={{ borderColor: state === 'right' ? OK : state === 'wrong' ? KO : 'rgb(255 255 255 / 0.15)', background: state === 'right' ? 'rgb(52 211 153 / 0.14)' : state === 'wrong' ? 'rgb(248 113 113 / 0.16)' : 'rgb(0 0 0 / 0.35)' }}
                    >
                      <GemIcon gem={g} className="size-[4.4cqw]" />
                      <span className="font-display text-[1.3cqw] uppercase leading-none text-white">{g.name}</span>
                      <span className="font-hud text-[0.75cqw] font-bold text-white/30">{i + 1}</span>
                    </button>
                  )
                })}
              </div>
            )}
            {q.kind === 'choice' && (
              <div className="grid grid-cols-2 gap-[1.2cqw]">
                {q.options.map((opt, i) => {
                  const state = !answered ? 'idle' : i === q.answer ? 'right' : String(i) === chosen ? 'wrong' : 'dim'
                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={answered}
                      onClick={(e) => {
                        answer(String(i))
                        e.currentTarget.blur()
                      }}
                      className={`js-opt flex items-center gap-[1.4cqw] border-l-[0.3cqw] px-[1.6cqw] py-[2.2cqh] text-left transition-all ${state === 'dim' ? 'opacity-35' : ''} ${state === 'idle' ? 'hover:bg-white/[0.08]' : ''}`}
                      style={{ borderColor: state === 'right' ? OK : state === 'wrong' ? KO : 'rgb(255 255 255 / 0.2)', background: state === 'right' ? 'rgb(52 211 153 / 0.14)' : state === 'wrong' ? 'rgb(248 113 113 / 0.16)' : 'rgb(255 255 255 / 0.04)' }}
                    >
                      <span className="font-hud text-[1.1cqw] font-bold text-[var(--act-glow)]">{'ABCD'[i]}</span>
                      <span className="font-body text-[1.6cqw] text-white">{opt}</span>
                      <span className="ml-auto font-hud text-[0.85cqw] font-bold text-white/30">{i + 1}</span>
                    </button>
                  )
                })}
              </div>
            )}
            {q.kind === 'tf' && (
              <div className="flex gap-[2cqw]">
                {[true, false].map((v, i) => {
                  const state = !answered ? 'idle' : v === q.answer ? 'right' : String(v) === chosen ? 'wrong' : 'dim'
                  return (
                    <button
                      key={String(v)}
                      type="button"
                      disabled={answered}
                      onClick={(e) => {
                        answer(String(v))
                        e.currentTarget.blur()
                      }}
                      className={`js-opt w-[24cqw] border py-[3cqh] font-display text-[2.6cqw] uppercase transition-all ${state === 'dim' ? 'opacity-35' : ''} ${state === 'idle' ? 'hover:bg-white/[0.08]' : ''}`}
                      style={{ borderColor: state === 'right' ? OK : state === 'wrong' ? KO : 'rgb(255 255 255 / 0.2)', background: state === 'right' ? 'rgb(52 211 153 / 0.14)' : state === 'wrong' ? 'rgb(248 113 113 / 0.16)' : 'rgb(0 0 0 / 0.35)', color: '#fff' }}
                    >
                      {v ? 'Verdadero' : 'Falso'} <span className="font-hud text-[0.9cqw] text-white/30">{i + 1}</span>
                    </button>
                  )
                })}
              </div>
            )}
          </div>

          <div className="mt-[3.4cqh] min-h-[8cqh]">
            {answered ? (
              <div>
                <p className="font-display text-[1.9cqw] uppercase" style={{ color: isRight(q, chosen) ? OK : KO }}>
                  {isRight(q, chosen) ? 'Correcto' : 'No exactamente'}
                </p>
                <p className="mt-[0.6cqh] font-body text-[1.3cqw] font-light text-white/80">{q.why}</p>
                <p className="mt-[1.2cqh] font-hud text-[0.8cqw] font-bold uppercase tracking-[0.35em] text-white/45">
                  Espacio · {qi < QUESTIONS.length - 1 ? 'siguiente pregunta' : 'ver resultado'}
                </p>
              </div>
            ) : (
              <p className="font-hud text-[0.85cqw] uppercase tracking-[0.35em] text-white/40">Clic o teclas numéricas</p>
            )}
          </div>
        </div>
      )}

      {phase === 'done' && (
        <div className="js-done absolute inset-0 flex flex-col items-center justify-center text-center">
          <p className="js-done-kicker invisible font-hud text-[1.1cqw] font-bold uppercase tracking-[0.55em] text-[var(--act-accent)]">Logro · Guardiana de las Gemas del Infinito</p>
          <div className="mt-[3cqh] flex gap-[1.4cqw]">
            {GEMS.map((g) => (
              <span key={g.id} className="js-done-gem invisible">
                <GemIcon gem={g} className="size-[4.4cqw]" />
              </span>
            ))}
          </div>
          <h2 className="mt-[3.4cqh] font-display text-[5.6cqw] uppercase leading-none">
            <Split key={rank.title} text={rank.title} by="char" itemClassName="text-act-metal" />
          </h2>
          <div className="js-done-rest mt-[3cqh]">
            <p className="font-display text-[2.4cqw] text-white">
              {total} <span className="text-white/45">/ 12 puntos</span>
            </p>
            <p className="mt-[0.8cqh] font-hud text-[0.85cqw] font-bold uppercase tracking-[0.3em] text-white/50">
              Emparejamiento {matchScore}/6 · Preguntas {qScore}/6
            </p>
            <p className="mt-[1.4cqh] font-body text-[1.5cqw] font-light italic text-white/75">{rank.text}</p>
            <div className="mt-[3cqh] flex items-center justify-center gap-[2.4cqw]">
              <button
                type="button"
                onClick={(e) => {
                  retry()
                  e.currentTarget.blur()
                }}
                className="font-hud text-[0.9cqw] font-bold uppercase tracking-[0.35em] text-white/55 transition-colors hover:text-white"
              >
                Repetir
              </button>
              <span className="font-hud text-[0.9cqw] font-bold uppercase tracking-[0.35em] text-white/35">Espacio · continuar</span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
