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
   Escena 8 · Informe de la misión (5 preguntas)
   Clic o teclas 1–4 para responder; ESPACIO para continuar.
   Cada acierto gana una insignia con estallido de partículas.
   Mientras no termina, ESPACIO no avanza de escena.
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
    id: 'c02-q1',
    question: '¿Qué objeto robó Loki?',
    options: ['El cetro', 'El Teseracto', 'El martillo de Thor', 'El escudo del Capitán'],
    answer: 1,
    explanation: 'Se lo llevó de la base de S.H.I.E.L.D. para abrir el portal.',
  },
  {
    id: 'c02-q2',
    question: '¿A qué Avenger controló mentalmente Loki?',
    options: ['Black Widow', 'Hulk', 'Hawkeye', 'Thor'],
    answer: 2,
    explanation: 'Con el cetro tomó la mente de Clint Barton.',
  },
  {
    id: 'c02-q3',
    question: '¿Cómo se llamaba el ejército invasor?',
    options: ['Chitauri', 'HYDRA', 'Gigantes de Hielo', 'Asgardianos'],
    answer: 0,
    explanation: 'Los Chitauri cruzaron el portal sobre la Torre Stark.',
  },
  {
    id: 'c02-q4',
    question: '¿Quién desvió el misil nuclear?',
    options: ['Thor', 'Capitán América', 'Hulk', 'Iron Man'],
    answer: 3,
    explanation: 'Tony lo llevó a través del portal, sin saber si volvería.',
  },
  {
    id: 'c02-q5',
    question: '¿Quién estaba detrás de los aliados de Loki?',
    options: ['Nick Fury', 'Thanos', 'Odín', 'Red Skull'],
    answer: 1,
    explanation: 'El verdadero enemigo aún esperaba en las sombras.',
  },
]

const LETTERS = ['A', 'B', 'C', 'D']
const GOLD = '#F2C14E'
const OK = '#34D399'
const KO = '#F87171'

const RANKS = [
  { min: 5, title: 'Leyenda de S.H.I.E.L.D.', text: 'Cinco de cinco. Fury quiere tu número.' },
  { min: 4, title: 'Agente de élite', text: 'Casi perfecto. El equipo cuenta contigo.' },
  { min: 3, title: 'Agente de campo', text: 'Buen trabajo. Lista para la siguiente misión.' },
  { min: 0, title: 'Recluta prometedora', text: 'Todo héroe empieza así. ¿Revancha?' },
]

function loadAnswers(): (number | null)[] {
  const saved = progress.get().quiz
  return QUESTIONS.map((q) => {
    const a = saved[q.id]
    return a === undefined || a < 0 ? null : a
  })
}

export function DebriefQuiz({ active }: SceneComponentProps) {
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
  const rank = RANKS.find((r) => score >= r.min) ?? RANKS[RANKS.length - 1]

  const burst = (el: Element | null, color: string) => {
    const host = root.current
    if (!el || !host || prefersReducedMotion()) return
    const hb = host.getBoundingClientRect()
    const b = el.getBoundingClientRect()
    const cx = b.left - hb.left + b.width * 0.15
    const cy = b.top - hb.top + b.height / 2
    for (let i = 0; i < 22; i++) {
      const p = document.createElement('span')
      p.style.cssText = `position:absolute;left:${cx}px;top:${cy}px;width:6px;height:6px;background:${color};pointer-events:none;box-shadow:0 0 8px ${color}`
      host.appendChild(p)
      const a = Math.random() * Math.PI * 2
      const d = 40 + Math.random() * 140
      gsap.fromTo(
        p,
        { x: 0, y: 0, rotation: 0, opacity: 1, scale: 1 },
        { x: Math.cos(a) * d, y: Math.sin(a) * d, rotation: 180, opacity: 0, scale: 0.3, duration: 0.9 + Math.random() * 0.5, ease: 'power3.out', onComplete: () => p.remove() },
      )
    }
  }

  const choose = (opt: number) => {
    if (done || answered) return
    const correct = opt === q.answer
    setAnswers((prev) => prev.map((a, i) => (i === index ? opt : a)))
    saveQuizAnswer(q.id, opt)
    audio.sfx(correct ? 'correct' : 'wrong')
    const optEl = root.current?.querySelectorAll('.js-opt')[opt] ?? null
    const medal = root.current?.querySelectorAll('.js-medal')[index] ?? null
    if (correct) {
      burst(optEl, GOLD)
      if (medal) gsap.fromTo(medal, { scale: 1.8, rotation: -90 }, { scale: 1, rotation: 0, duration: 0.8, ease: 'back.out(2.2)' })
      setAtmosphere({ energy: 0.4 })
      gsap.delayedCall(0.8, () => setAtmosphere({ energy: 0 }))
    } else if (optEl) {
      gsap.fromTo(optEl, { x: -10 }, { x: 0, duration: 0.6, ease: 'elastic.out(1, 0.3)' })
    }
  }

  const next = () => {
    if (index < QUESTIONS.length - 1) {
      setIndex(index + 1)
      audio.sfx('whoosh')
    } else {
      setDone(true)
    }
  }

  const retry = () => {
    QUESTIONS.forEach((qq) => saveQuizAnswer(qq.id, -1))
    setAnswers(QUESTIONS.map(() => null))
    setIndex(0)
    setDone(false)
    audio.sfx('select')
  }

  useEffect(() => {
    if (!active) return
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return
      if (done) return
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
      gsap.fromTo('.js-q-num', { autoAlpha: 0, scale: reduced ? 1 : 1.4 }, { autoAlpha: 1, scale: 1, duration: 0.8, ease: EASE.cine, delay: 0.2 })
      gsap.fromTo('.js-q-text', { autoAlpha: 0, y: reduced ? 0 : 16 }, { autoAlpha: 1, y: 0, duration: 0.8, ease: EASE.cine, delay: 0.3 })
      gsap.fromTo('.js-opt', { autoAlpha: 0, x: reduced ? 0 : 30 }, { autoAlpha: 1, x: 0, duration: 0.7, stagger: 0.08, ease: EASE.cine, delay: 0.45 })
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

  // Informe final
  useGSAP(
    () => {
      if (!done) return
      const reduced = prefersReducedMotion()
      const tl = gsap.timeline({ delay: 0.2 })
      tl.fromTo('.js-done-kicker', { autoAlpha: 0, letterSpacing: '1.2em' }, { autoAlpha: 1, letterSpacing: '0.6em', duration: 1.2, ease: EASE.cine })
        .fromTo(
          '.js-done-medal',
          { autoAlpha: 0, y: reduced ? 0 : -40, rotation: reduced ? 0 : -60 },
          { autoAlpha: 1, y: 0, rotation: 0, duration: 0.7, stagger: 0.14, ease: 'back.out(2)', onStart: () => audio.sfx('unlock') },
          '-=0.6',
        )
        .add(() => {
          audio.sfx('impact')
          setAtmosphere({ energy: 0.7 })
          gsap.delayedCall(2.2, () => setAtmosphere({ energy: 0 }))
        })
        .fromTo('.js-done .js-char', { autoAlpha: 0, yPercent: reduced ? 0 : 50 }, { autoAlpha: 1, yPercent: 0, duration: 0.9, stagger: reduced ? 0 : 0.035, ease: EASE.cine }, '<')
        .fromTo('.js-done .js-char', { backgroundPosition: '100% 50%' }, { backgroundPosition: '0% 50%', duration: 1.6, stagger: 0.03, ease: 'power2.inOut' }, '-=0.4')
        .fromTo('.js-done-rest > *', { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.12, ease: EASE.cine }, '-=1.2')
    },
    { scope: root, dependencies: [done] },
  )

  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      {/* Cabecera con insignias */}
      <div className="absolute left-[6cqw] right-[6cqw] top-[9cqh] flex items-center justify-between">
        <div>
          <p className="font-hud text-[0.9cqw] font-bold uppercase tracking-[0.45em] text-[var(--act-glow)]">Informe de misión · Nueva York</p>
          <p className="mt-[0.6cqh] font-display text-[2.4cqw] uppercase leading-none text-white">Agente Fio</p>
        </div>
        {!done && (
          <div className="flex items-center gap-[0.8cqw]" aria-label={`Puntuación ${score} de ${QUESTIONS.length}`}>
            {QUESTIONS.map((qq, i) => {
              const a = answers[i]
              const state = a === null ? (i === index ? 'now' : 'idle') : a === qq.answer ? 'ok' : 'ko'
              const color = state === 'ok' ? GOLD : state === 'ko' ? KO : state === 'now' ? 'var(--act-accent)' : 'rgb(255 255 255 / 0.18)'
              return (
                <svg key={qq.id} viewBox="0 0 40 40" className="js-medal size-[2.8cqw]" aria-hidden>
                  <polygon points="20,2 36,11 36,29 20,38 4,29 4,11" fill={state === 'ok' ? `${GOLD}33` : 'transparent'} stroke={color} strokeWidth="2.5" />
                  {state === 'ok' && <path d="M13 20 L18 25 L28 14" fill="none" stroke={GOLD} strokeWidth="3" strokeLinecap="round" />}
                  {state === 'ko' && <path d="M14 14 L26 26 M26 14 L14 26" stroke={KO} strokeWidth="3" strokeLinecap="round" />}
                  {(state === 'now' || state === 'idle') && (
                    <text x="20" y="25" textAnchor="middle" fontSize="13" fontWeight="700" fill={color} className="font-hud">
                      {i + 1}
                    </text>
                  )}
                </svg>
              )
            })}
          </div>
        )}
      </div>

      {!done ? (
        <div key={index} className="absolute inset-x-[6cqw] top-[24cqh] grid grid-cols-[1fr_1.05fr] gap-[4cqw]">
          {/* Pregunta */}
          <div>
            <p className="js-q-num font-display text-[9cqw] leading-none text-transparent" style={{ WebkitTextStroke: '0.1cqw var(--act-accent)' }}>
              {String(index + 1).padStart(2, '0')}
            </p>
            <h3 className="js-q-text mt-[2cqh] font-display text-[3.4cqw] uppercase leading-[1.02] text-white">{q.question}</h3>
            <div className="mt-[4cqh] min-h-[10cqh]">
              {answered ? (
                <div className="js-feedback">
                  <p className="font-display text-[2.2cqw] uppercase" style={{ color: chosen === q.answer ? OK : KO }}>
                    {chosen === q.answer ? 'Insignia conseguida' : 'Respuesta incorrecta'}
                  </p>
                  <p className="mt-[0.8cqh] font-body text-[1.4cqw] font-light text-white/80">{q.explanation}</p>
                  <p className="mt-[1.6cqh] font-hud text-[0.8cqw] font-bold uppercase tracking-[0.35em] text-white/45">
                    Espacio · {index < QUESTIONS.length - 1 ? 'siguiente pregunta' : 'ver informe'}
                  </p>
                </div>
              ) : (
                <p className="font-hud text-[0.85cqw] uppercase tracking-[0.35em] text-white/40">Clic o teclas 1–4</p>
              )}
            </div>
          </div>

          {/* Opciones */}
          <ul className="flex flex-col gap-[1.6cqh] pt-[3cqh]">
            {q.options.map((opt, i) => {
              const state = !answered ? 'idle' : i === q.answer ? 'right' : i === chosen ? 'wrong' : 'dim'
              const accent = state === 'right' ? OK : state === 'wrong' ? KO : 'var(--act-glow)'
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
                    className={`group relative flex w-full items-center gap-[1.6cqw] border-l-[0.3cqw] px-[1.8cqw] py-[2.2cqh] text-left transition-all duration-300 ${
                      state === 'dim' ? 'opacity-35' : ''
                    } ${state === 'idle' ? 'hover:translate-x-[0.6cqw] hover:bg-white/[0.08]' : ''}`}
                    style={{
                      borderColor: state === 'idle' ? 'rgb(255 255 255 / 0.15)' : accent,
                      background: state === 'right' ? 'rgb(52 211 153 / 0.14)' : state === 'wrong' ? 'rgb(248 113 113 / 0.16)' : 'rgb(255 255 255 / 0.04)',
                    }}
                  >
                    <span className="font-hud text-[1.2cqw] font-bold" style={{ color: accent }}>
                      {LETTERS[i]}
                    </span>
                    <span className="font-body text-[1.7cqw] text-white">{opt}</span>
                    <span className="ml-auto font-hud text-[0.9cqw] font-bold text-white/30">{i + 1}</span>
                  </button>
                </li>
              )
            })}
          </ul>
        </div>
      ) : (
        <div className="js-done absolute inset-0 flex flex-col items-center justify-center text-center">
          <p className="js-done-kicker invisible font-hud text-[1.1cqw] font-bold uppercase tracking-[0.6em] text-[var(--act-accent)]">Rango obtenido</p>
          <div className="mt-[3cqh] flex gap-[1.2cqw]">
            {QUESTIONS.map((qq, i) => {
              const ok = answers[i] === qq.answer
              return (
                <svg key={qq.id} viewBox="0 0 40 40" className="js-done-medal invisible size-[4.4cqw]" aria-hidden>
                  <polygon points="20,2 36,11 36,29 20,38 4,29 4,11" fill={ok ? `${GOLD}40` : 'rgb(255 255 255 / 0.04)'} stroke={ok ? GOLD : 'rgb(255 255 255 / 0.2)'} strokeWidth="2.5" />
                  {ok ? (
                    <path d="M20 10 L22.6 17 L30 17 L24 21.4 L26.3 28.6 L20 24.2 L13.7 28.6 L16 21.4 L10 17 L17.4 17 Z" fill={GOLD} />
                  ) : (
                    <circle cx="20" cy="20" r="3" fill="rgb(255 255 255 / 0.25)" />
                  )}
                </svg>
              )
            })}
          </div>
          <h2 className="mt-[3.5cqh] font-display text-[6cqw] uppercase leading-none">
            <Split key={rank.title} text={rank.title} by="char" itemClassName="text-act-metal" />
          </h2>
          <div className="js-done-rest mt-[3cqh]">
            <p className="font-display text-[2.2cqw] text-white">
              {score} <span className="text-white/45">/ {QUESTIONS.length} insignias</span>
            </p>
            <p className="mt-[1.2cqh] font-body text-[1.5cqw] font-light italic text-white/75">{rank.text}</p>
            <div className="mt-[3cqh] flex items-center justify-center gap-[2.4cqw]">
              <button
                type="button"
                onClick={(e) => {
                  retry()
                  e.currentTarget.blur()
                }}
                className="font-hud text-[0.9cqw] font-bold uppercase tracking-[0.35em] text-white/55 transition-colors hover:text-white"
              >
                Repetir informe
              </button>
              <span className="font-hud text-[0.9cqw] font-bold uppercase tracking-[0.35em] text-white/35">Espacio · continuar</span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
