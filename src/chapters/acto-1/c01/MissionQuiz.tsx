import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { useEffect, useRef, useState } from 'react'
import { EASE } from '../../../animations/presets'
import { setAtmosphere } from '../../../engine/atmosphere'
import { audio } from '../../../engine/audio'
import { progress, saveQuizAnswer } from '../../../engine/progress'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { Split } from '../../../scenes/kit/Kit'
import type { SceneComponentProps } from '../../../types/presentation'

/* ═══════════════════════════════════════════════════════════════
   Escena 8 · Evaluación de campo para la Agente Fio
   4 preguntas con puntuación. Teclas 1–4 para responder,
   ESPACIO para pasar a la siguiente. Mientras la evaluación no
   termina, ESPACIO no avanza de escena.
   ═══════════════════════════════════════════════════════════════ */

interface Question {
  id: string
  question: string
  options: string[]
  answer: number
  explanation: string
}

const QUESTIONS: Question[] = [
  {
    id: 'c01-q1',
    question: '¿Quién ayudó a Tony Stark a construir su primera armadura?',
    options: ['Nick Fury', 'Yinsen', 'Bruce Banner', 'Howard Stark'],
    answer: 1,
    explanation: 'Yinsen, otro prisionero, lo ayudó a escapar de la cueva.',
  },
  {
    id: 'c01-q2',
    question: '¿A qué organización enfrentó el Capitán América en la guerra?',
    options: ['S.H.I.E.L.D.', 'Los Nueve Reinos', 'HYDRA', 'El ejército de Ross'],
    answer: 2,
    explanation: 'HYDRA, dirigida por Red Skull.',
  },
  {
    id: 'c01-q3',
    question: '¿Cuál es el verdadero origen de Loki?',
    options: ['Hijo biológico de Odín', 'Un humano de Midgard', 'Un hechicero de Vanaheim', 'Gigante de Hielo adoptado'],
    answer: 3,
    explanation: 'Odín lo adoptó de bebé tras una guerra contra los Gigantes de Hielo.',
  },
  {
    id: 'c01-q4',
    question: '¿Quién terminó custodiando el Teseracto?',
    options: ['S.H.I.E.L.D.', 'HYDRA', 'Asgard', 'Tony Stark'],
    answer: 0,
    explanation: 'Howard Stark lo recuperó y S.H.I.E.L.D. lo estudia en secreto.',
  },
]

const LETTERS = ['A', 'B', 'C', 'D']

const verdict = (score: number) =>
  score === 4
    ? 'Puntuación perfecta. S.H.I.E.L.D. te quiere en el equipo.'
    : score === 3
      ? 'Excelente trabajo de campo, agente.'
      : score === 2
        ? 'Bien hecho. Un repaso más y serás imparable.'
        : 'Toda gran agente empieza así. ¡Vamos por la revancha!'

function loadAnswers(): (number | null)[] {
  const saved = progress.get().quiz
  // -1 = respuesta borrada al repetir la evaluación
  return QUESTIONS.map((q) => {
    const a = saved[q.id]
    return a === undefined || a < 0 ? null : a
  })
}

export function MissionQuiz({ active }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [answers, setAnswers] = useState<(number | null)[]>(loadAnswers)
  const [index, setIndex] = useState(() => {
    const first = loadAnswers().findIndex((a) => a === null)
    return first < 0 ? QUESTIONS.length - 1 : first
  })
  const [done, setDone] = useState(() => loadAnswers().every((a) => a !== null))

  const q = QUESTIONS[index]
  const chosen = answers[index]
  const answered = chosen !== null
  const score = answers.reduce<number>((acc, a, i) => acc + (a === QUESTIONS[i].answer ? 1 : 0), 0)

  const choose = (opt: number) => {
    if (done || answered) return
    setAnswers((prev) => prev.map((a, i) => (i === index ? opt : a)))
    saveQuizAnswer(q.id, opt)
    audio.sfx(opt === q.answer ? 'correct' : 'wrong')
  }

  const next = () => {
    if (index < QUESTIONS.length - 1) {
      setIndex(index + 1)
      audio.sfx('whoosh')
    } else {
      setDone(true)
      audio.sfx('impact')
    }
  }

  const retry = () => {
    QUESTIONS.forEach((qq) => saveQuizAnswer(qq.id, -1))
    setAnswers(QUESTIONS.map(() => null))
    setIndex(0)
    setDone(false)
    audio.sfx('select')
  }

  // Teclado (fase de captura: tiene prioridad sobre el motor)
  useEffect(() => {
    if (!active) return
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return
      if (done) return // la evaluación terminó: el motor avanza con normalidad
      const n = Number.parseInt(e.key, 10)
      if (n >= 1 && n <= q.options.length) {
        e.stopPropagation()
        choose(n - 1)
        return
      }
      if (e.key === ' ' || e.key === 'Enter' || e.key === 'PageDown') {
        e.stopPropagation()
        e.preventDefault()
        if (e.repeat) return
        if (answered) next()
        else gsap.fromTo(root.current?.querySelectorAll('.js-opt') ?? [], { x: -6 }, { x: 0, duration: 0.5, ease: 'elastic.out(1, 0.3)' })
      }
    }
    window.addEventListener('keydown', onKey, { capture: true })
    return () => window.removeEventListener('keydown', onKey, { capture: true })
  })

  // Entrada de cada pregunta
  useGSAP(
    () => {
      if (done) return
      const reduced = prefersReducedMotion()
      gsap.fromTo(
        '.js-q > *',
        { autoAlpha: 0, y: reduced ? 0 : 18, filter: reduced ? 'none' : 'blur(6px)' },
        { autoAlpha: 1, y: 0, filter: 'blur(0px)', duration: 0.7, stagger: 0.07, ease: EASE.cine, delay: 0.3 },
      )
    },
    { scope: root, dependencies: [index, done] },
  )

  useGSAP(
    () => {
      if (!answered || done) return
      gsap.fromTo('.js-feedback', { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.6, ease: EASE.cine })
    },
    { scope: root, dependencies: [answered, index] },
  )

  // Misión completada
  useGSAP(
    () => {
      if (!done) return
      const reduced = prefersReducedMotion()
      const tl = gsap.timeline({ delay: 0.2 })
      tl.fromTo('.js-done-kicker', { autoAlpha: 0, letterSpacing: '1.2em' }, { autoAlpha: 1, letterSpacing: '0.6em', duration: 1.2, ease: EASE.cine })
        .fromTo(
          '.js-done .js-char',
          { autoAlpha: 0, yPercent: reduced ? 0 : 60, rotateX: reduced ? 0 : -80 },
          { autoAlpha: 1, yPercent: 0, rotateX: 0, duration: 1.1, stagger: reduced ? 0 : 0.06, ease: EASE.cine },
          '-=0.7',
        )
        .fromTo(
          '.js-done .js-char',
          { backgroundPosition: '100% 50%' },
          { backgroundPosition: '0% 50%', duration: 1.6, stagger: 0.04, ease: 'power2.inOut' },
          '-=0.4',
        )
        .fromTo('.js-stamp', { autoAlpha: 0, scale: reduced ? 1 : 2.6, rotate: -12 }, { autoAlpha: 1, scale: 1, rotate: -3, duration: 0.45, ease: 'power4.in' }, '-=1.4')
        .add(() => {
          audio.sfx('impact')
          setAtmosphere({ energy: 0.75 })
          gsap.delayedCall(2.2, () => setAtmosphere({ energy: 0 }))
        })
        .fromTo('.js-done-rest > *', { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.12, ease: EASE.cine }, '+=0.1')
    },
    { scope: root, dependencies: [done] },
  )

  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      {/* Cabecera */}
      <div className="absolute left-[6cqw] right-[6cqw] top-[10cqh] flex items-end justify-between">
        <div>
          <p className="font-hud text-[0.9cqw] font-bold uppercase tracking-[0.45em] text-[var(--act-glow)]">S.H.I.E.L.D. · Evaluación de campo</p>
          <p className="mt-[0.6cqh] font-display text-[2.6cqw] uppercase leading-none text-white">Agente Fio</p>
        </div>
        <div className="flex items-center gap-[2cqw]">
          <div className="flex gap-[0.5cqw]" aria-label="Progreso de la evaluación">
            {QUESTIONS.map((qq, i) => {
              const a = answers[i]
              const state = a === null ? (i === index && !done ? 'now' : 'idle') : a === qq.answer ? 'ok' : 'ko'
              return (
                <span
                  key={qq.id}
                  className="h-[0.5cqh] w-[3cqw] transition-colors duration-500"
                  style={{
                    background: state === 'ok' ? '#34D399' : state === 'ko' ? '#F87171' : state === 'now' ? 'var(--act-accent)' : 'rgb(255 255 255 / 0.15)',
                  }}
                />
              )
            })}
          </div>
          <p className="font-hud text-[0.9cqw] font-bold uppercase tracking-[0.3em] text-white/60">
            Puntos <span className="font-display text-[2cqw] tracking-normal text-white">{score}</span>
            <span className="text-white/40"> / {QUESTIONS.length}</span>
          </p>
        </div>
      </div>

      {!done ? (
        <div key={index} className="js-q absolute left-[6cqw] right-[6cqw] top-[27cqh]">
          <p className="font-hud text-[0.95cqw] font-bold uppercase tracking-[0.45em] text-[var(--act-accent)]">
            Pregunta {String(index + 1).padStart(2, '0')} / {String(QUESTIONS.length).padStart(2, '0')}
          </p>
          <h3 className="mt-[1.6cqh] max-w-[70cqw] font-display text-[3.6cqw] uppercase leading-[1.02] text-white">{q.question}</h3>
          <ul className="mt-[4.5cqh] grid max-w-[74cqw] grid-cols-2 gap-x-[1.6cqw] gap-y-[1.8cqh]">
            {q.options.map((opt, i) => {
              const state = !answered ? 'idle' : i === q.answer ? 'right' : i === chosen ? 'wrong' : 'dim'
              return (
                <li key={opt} className="js-opt">
                  <button
                    type="button"
                    disabled={answered}
                    onClick={(e) => {
                      choose(i)
                      e.currentTarget.blur()
                    }}
                    onMouseEnter={() => !answered && audio.sfx('hover')}
                    className={`group bevel relative flex w-full items-center gap-[1.4cqw] px-[1.6cqw] py-[2cqh] text-left transition-colors duration-300 ${
                      state === 'right'
                        ? 'bg-emerald-500/20 text-white'
                        : state === 'wrong'
                          ? 'bg-red-600/25 text-white'
                          : state === 'dim'
                            ? 'bg-white/[0.03] text-white/30'
                            : 'bg-white/[0.06] text-white/90 hover:bg-[color-mix(in_oklab,var(--act-primary)_35%,transparent)]'
                    }`}
                  >
                    <span className="font-hud text-[1.1cqw] font-bold text-white/45">{i + 1}</span>
                    <span
                      className={`font-hud text-[1.3cqw] font-bold ${state === 'right' ? 'text-emerald-300' : state === 'wrong' ? 'text-red-300' : 'text-[var(--act-glow)]'}`}
                    >
                      {LETTERS[i]}
                    </span>
                    <span className="font-body text-[1.7cqw]">{opt}</span>
                    <span
                      className={`absolute bottom-0 left-0 h-[2px] transition-all duration-500 ${
                        state === 'right' ? 'w-full bg-emerald-400' : state === 'wrong' ? 'w-full bg-red-500' : 'w-0 bg-[var(--act-glow)] group-hover:w-full'
                      }`}
                    />
                  </button>
                </li>
              )
            })}
          </ul>
          <div className="mt-[4cqh] min-h-[6cqh]">
            {answered ? (
              <div className="js-feedback flex items-baseline gap-[1.4cqw]">
                <span className={`font-display text-[2.4cqw] uppercase ${chosen === q.answer ? 'text-emerald-300' : 'text-red-300'}`}>
                  {chosen === q.answer ? '¡Correcto!' : 'Incorrecto'}
                </span>
                <span className="font-body text-[1.5cqw] font-light text-white/85">{q.explanation}</span>
                <span className="ml-auto font-hud text-[0.85cqw] font-bold uppercase tracking-[0.35em] text-white/45">
                  Espacio · {index < QUESTIONS.length - 1 ? 'siguiente' : 'ver resultado'}
                </span>
              </div>
            ) : (
              <p className="font-hud text-[0.85cqw] uppercase tracking-[0.35em] text-white/40">Responde con clic o con las teclas 1–4</p>
            )}
          </div>
        </div>
      ) : (
        <div className="js-done absolute inset-0 flex flex-col items-center justify-center text-center">
          <p className="js-done-kicker invisible font-hud text-[1.1cqw] font-bold uppercase tracking-[0.6em] text-[var(--act-accent)]">Reporte final</p>
          <h2 className="mt-[2cqh] font-regal text-[8cqw] font-black uppercase leading-none" style={{ perspective: '60cqw' }}>
            <Split text="Agente Fio" by="char" itemClassName="text-act-metal" />
          </h2>
          <p className="js-stamp invisible mt-[4cqh] border-[0.25cqw] border-emerald-400 px-[2cqw] py-[1cqh] font-display text-[3.4cqw] uppercase leading-none tracking-[0.08em] text-emerald-300" style={{ boxShadow: '0 0 2.5cqw rgb(52 211 153 / 0.4)' }}>
            Misión completada
          </p>
          <div className="js-done-rest mt-[4cqh]">
            <p className="font-display text-[2.4cqw] text-white">
              {score} <span className="text-white/45">/ {QUESTIONS.length} respuestas correctas</span>
            </p>
            <p className="mt-[1.2cqh] font-body text-[1.5cqw] font-light italic text-white/75">{verdict(score)}</p>
            <div className="mt-[3cqh] flex items-center justify-center gap-[2.4cqw]">
              <button
                type="button"
                onClick={(e) => {
                  retry()
                  e.currentTarget.blur()
                }}
                className="font-hud text-[0.9cqw] font-bold uppercase tracking-[0.35em] text-white/55 transition-colors hover:text-white"
              >
                Repetir evaluación
              </button>
              <span className="font-hud text-[0.9cqw] font-bold uppercase tracking-[0.35em] text-white/35">Espacio · continuar</span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
