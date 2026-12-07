import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { useEffect, useRef, useState } from 'react'
import { EASE } from '../../animations/presets'
import { audio } from '../../engine/audio'
import { progress, saveQuizAnswer } from '../../engine/progress'
import { prefersReducedMotion } from '../../hooks/useReducedMotion'
import type { QuizBlock } from '../../types/presentation'

const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F']

/**
 * Cuestionario interactivo. Se responde con clic o con las teclas 1–N.
 * La respuesta se guarda en el progreso y se recuerda al volver.
 */
export function Quiz({ block, active }: { block: QuizBlock; active: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const [choice, setChoice] = useState<number | null>(() => progress.get().quiz[block.id] ?? null)
  const answered = choice !== null
  const correct = choice === block.answer

  const choose = (i: number) => {
    if (answered || i < 0 || i >= block.options.length) return
    setChoice(i)
    saveQuizAnswer(block.id, i)
    audio.sfx(i === block.answer ? 'correct' : 'wrong')
  }

  useEffect(() => {
    if (!active || answered) return
    const onKey = (e: KeyboardEvent) => {
      const n = Number.parseInt(e.key, 10)
      if (n >= 1 && n <= block.options.length) {
        e.stopPropagation()
        choose(n - 1)
      }
    }
    window.addEventListener('keydown', onKey, { capture: true })
    return () => window.removeEventListener('keydown', onKey, { capture: true })
  })

  // Animación de opciones al revelarse y del veredicto al responder
  useGSAP(
    () => {
      if (!active) return
      const reduced = prefersReducedMotion()
      gsap.fromTo(
        '.js-option',
        { autoAlpha: 0, x: reduced ? 0 : -24 },
        { autoAlpha: 1, x: 0, duration: reduced ? 0.3 : 0.7, stagger: reduced ? 0 : 0.09, ease: EASE.cine, delay: 0.25 },
      )
    },
    { scope: ref, dependencies: [active] },
  )

  useGSAP(
    () => {
      if (!answered) return
      gsap.fromTo('.js-verdict', { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.7, ease: EASE.cine })
      if (!prefersReducedMotion()) {
        gsap.fromTo('.js-chosen', { x: -6 }, { x: 0, duration: 0.5, ease: 'elastic.out(1, 0.4)' })
      }
    },
    { scope: ref, dependencies: [answered] },
  )

  return (
    <div ref={ref} className="w-[60cqw] text-left">
      <h3 className="font-display text-[3.4cqw] uppercase leading-[1.02] text-white">{block.question}</h3>
      <ul className="mt-[4cqh] grid grid-cols-2 gap-x-[2cqw] gap-y-[1.6cqh]">
        {block.options.map((opt, i) => {
          const isChoice = choice === i
          const isAnswer = block.answer === i
          const state = !answered ? 'idle' : isAnswer ? 'right' : isChoice ? 'wrong' : 'dim'
          return (
            <li key={i} className="js-option invisible">
              <button
                type="button"
                disabled={answered}
                onClick={() => choose(i)}
                onMouseEnter={() => !answered && audio.sfx('hover')}
                className={`group bevel relative flex w-full items-center gap-[1.2cqw] px-[1.4cqw] py-[1.6cqh] text-left transition-colors duration-300 ${
                  isChoice ? 'js-chosen' : ''
                } ${
                  state === 'right'
                    ? 'bg-emerald-500/20 text-white'
                    : state === 'wrong'
                      ? 'bg-red-600/25 text-white'
                      : state === 'dim'
                        ? 'bg-white/[0.03] text-doom-silver/35'
                        : 'bg-white/[0.05] text-doom-silver hover:bg-[color-mix(in_oklab,var(--act-primary)_30%,transparent)] hover:text-white'
                }`}
              >
                <span
                  className={`font-hud text-[1.2cqw] font-bold ${
                    state === 'right' ? 'text-emerald-300' : state === 'wrong' ? 'text-red-300' : 'text-[var(--act-glow)]'
                  }`}
                >
                  {LETTERS[i]}
                </span>
                <span className="font-body text-[1.55cqw]">{opt}</span>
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
      {answered && (
        <div className="js-verdict invisible mt-[3.5cqh] flex items-baseline gap-[1.4cqw]">
          <span className={`font-display text-[2.2cqw] uppercase ${correct ? 'text-emerald-300' : 'text-red-300'}`}>
            {correct ? '¡Correcto!' : 'Casi…'}
          </span>
          {block.explanation && <span className="font-body text-[1.4cqw] font-light text-doom-silver/85">{block.explanation}</span>}
        </div>
      )}
      {!answered && (
        <p className="mt-[3.5cqh] font-hud text-[0.85cqw] uppercase tracking-[0.35em] text-doom-silver/45">
          Responde con clic o con las teclas 1–{block.options.length}
        </p>
      )}
    </div>
  )
}
