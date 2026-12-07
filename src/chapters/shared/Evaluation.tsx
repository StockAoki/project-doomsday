import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { useEffect, useRef, useState } from 'react'
import { EASE } from '../../animations/presets'
import { audio } from '../../engine/audio'
import { saveScore } from '../../engine/progress'
import { prefersReducedMotion } from '../../hooks/useReducedMotion'
import { Corners } from '../../scenes/kit/Kit'
import type { SceneComponentProps } from '../../types/presentation'
import { GemIcon } from '../acto-1/c03/GemIcon'
import { GEM_BY_ID, type GemId } from '../acto-1/c03/gemData'

/* ═══════════════════════════════════════════════════════════════
   Evaluación por actividades (compartida entre capítulos).
   Tipos: ordenar (clic en orden) · asignar (clic alterna opción) · test.
   ESPACIO: si no hay respuesta, OMITE la actividad (nunca bloquea);
   si hay respuesta, comprueba; tras comprobar, pasa a la siguiente.
   Al final: puntuación + repaso de fallos con explicación.
   Se guarda la mejor puntuación con saveScore(scoreId).
   ═══════════════════════════════════════════════════════════════ */

export type Activity =
  | { kind: 'order'; title: string; items: { id: string; label: string; sub?: string }[]; shuffled: string[]; why: string }
  | { kind: 'assign'; title: string; help: string; options: string[]; items: { id: string; label: string; answer: string; gem?: GemId }[]; why: string }
  | { kind: 'mc'; title: string; options: string[]; answer: number; why: string }

export type EvalAnswer = string[] | Record<string, string> | number | null
type Answer = EvalAnswer
export type EvalResult = { score: number; max: number; skipped: boolean }
type Result = EvalResult

const maxOf = (a: Activity) => (a.kind === 'mc' ? 1 : a.items.length)

function grade(a: Activity, ans: Answer): Result {
  const max = maxOf(a)
  if (ans === null) return { score: 0, max, skipped: true }
  if (a.kind === 'order') return { score: (ans as string[]).filter((id, i) => a.items[i].id === id).length, max, skipped: false }
  if (a.kind === 'assign') return { score: a.items.filter((it) => (ans as Record<string, string>)[it.id] === it.answer).length, max, skipped: false }
  return { score: ans === a.answer ? 1 : 0, max, skipped: false }
}


export interface EvaluationProps extends SceneComponentProps {
  activities: Activity[]
  /** Sin `scoreId` no se guarda puntuación (modo repaso). */
  scoreId?: string
  kicker: string
  accent: string
  verdicts?: [string, string, string]
  /** Se llama al terminar con la puntuación real de este intento. */
  onDone?: (score: number, max: number) => void
  /** Resultado de cada actividad al terminar (para estadísticas propias). */
  onDetail?: (results: EvalResult[], answers: EvalAnswer[]) => void
  /** Reanudar un intento guardado. */
  resume?: { i: number; answers: EvalAnswer[] } | null
  /** Se llama al pasar de actividad (para guardar y continuar después). */
  onProgress?: (i: number, answers: EvalAnswer[]) => void
}

export function Evaluation({ active, activities: ACTIVITIES, scoreId, kicker, accent, verdicts = ['Perfecto. Lo recuerdas todo.', 'Muy bien. Eres toda una agente.', 'Lo importante es la historia: repasa abajo lo que faltó.'], onDone, onDetail, resume = null, onProgress }: EvaluationProps) {
  const C = { gold: accent }
  const root = useRef<HTMLDivElement>(null)
  const [i, setI] = useState(() => (resume && resume.answers.length === ACTIVITIES.length ? Math.min(resume.i, ACTIVITIES.length) : 0))
  const [answers, setAnswers] = useState<Answer[]>(() => (resume && resume.answers.length === ACTIVITIES.length ? resume.answers : ACTIVITIES.map(() => null)))
  const [draft, setDraft] = useState<Answer>(null)
  const [checked, setChecked] = useState(false)
  const done = i >= ACTIVITIES.length
  const a = ACTIVITIES[Math.min(i, ACTIVITIES.length - 1)]
  const results = ACTIVITIES.map((x, k) => grade(x, answers[k]))
  const total = results.reduce((s, r) => s + r.score, 0)
  const max = results.reduce((s, r) => s + r.max, 0)

  const complete = (d: Answer) => {
    if (a.kind === 'order') return Array.isArray(d) && d.length === a.items.length
    if (a.kind === 'assign') return !!d && typeof d === 'object' && a.items.every((it) => (d as Record<string, string>)[it.id])
    return typeof d === 'number'
  }
  const hasAny = draft !== null && (typeof draft === 'number' || (Array.isArray(draft) ? draft.length > 0 : Object.keys(draft).length > 0))

  const go = (all: Answer[] = answers) => {
    onProgress?.(i + 1, all)
    setI((k) => k + 1)
    setDraft(null)
    setChecked(false)
    audio.sfx('whoosh')
  }

  const next = () => {
    if (done) return
    if (checked) return go()
    if (!hasAny) {
      // Omitir: nunca bloquea el avance.
      const all = answers.map((x, k) => (k === i ? null : x))
      setAnswers(all)
      return go(all)
    }
    setAnswers((all) => all.map((x, k) => (k === i ? draft : x)))
    setChecked(true)
    const r = grade(a, draft)
    audio.sfx(r.score === r.max ? 'correct' : 'wrong')
  }

  const restart = () => {
    setI(0)
    setAnswers(ACTIVITIES.map(() => null))
    onProgress?.(0, ACTIVITIES.map(() => null))
    setDraft(null)
    setChecked(false)
    audio.sfx('select')
  }

  useEffect(() => {
    if (!active || done) return
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return
      const n = Number.parseInt(e.key, 10)
      if (a.kind === 'mc' && !checked && n >= 1 && n <= a.options.length) {
        e.stopPropagation()
        setDraft(n - 1)
        audio.sfx('select')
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
      gsap.fromTo('.js-in', { autoAlpha: 0, y: prefersReducedMotion() ? 0 : 14 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.04, ease: EASE.cine, delay: 0.15 })
      if (done) {
        audio.sfx('unlock')
        if (scoreId) saveScore(scoreId, total, max)
        onDone?.(total, max)
        onDetail?.(results, answers)
      }
    },
    { scope: root, dependencies: [i] },
  )

  const verdict = (ok: boolean) => (checked ? (ok ? '#34D399' : '#F87171') : undefined)
  const hint = checked ? 'Espacio · siguiente' : complete(draft) ? 'Espacio · comprobar' : hasAny ? 'Espacio · comprobar lo que tengas' : 'Espacio · omitir'

  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <div className="absolute left-[6cqw] right-[6cqw] top-[8cqh] flex items-end justify-between">
        <div>
          <p className="font-hud text-[0.85cqw] font-bold uppercase tracking-[0.45em]" style={{ color: C.gold }}>
            {kicker} {done ? '' : `· ${i + 1} / ${ACTIVITIES.length}`}
          </p>
          <p className="mt-[0.6cqh] font-display text-[2.4cqw] uppercase leading-none text-white">{done ? 'Informe del agente' : a.title}</p>
        </div>
        <div className="flex gap-[0.3cqw]">
          {ACTIVITIES.map((_, k) => {
            const r = results[k]
            const color = k < i ? (r.skipped ? 'rgb(255 255 255 / 0.3)' : r.score === r.max ? '#34D399' : r.score > 0 ? C.gold : '#F87171') : k === i ? '#ffffff' : 'rgb(255 255 255 / 0.12)'
            return <span key={k} className="h-[0.6cqh] w-[2.4cqw]" style={{ background: color }} />
          })}
        </div>
      </div>

      <div key={i} className="absolute inset-x-[6cqw] top-[21cqh]">
        {!done && a.kind === 'order' && (
          <>
            <div className="grid grid-cols-6 gap-[0.8cqw]">
              {a.items.map((it, k) => {
                const id = (draft as string[] | null)?.[k]
                const item = a.items.find((x) => x.id === id)
                const ok = id === it.id
                return (
                  <div key={it.id} className="js-in relative flex h-[16cqh] flex-col items-center justify-center border border-dashed px-[0.4cqw] text-center" style={{ borderColor: verdict(ok) ?? 'rgb(255 255 255 / 0.2)' }}>
                    <span className="absolute left-[0.5cqw] top-[0.4cqh] font-hud text-[0.8cqw] font-bold text-white/40">{k + 1}º</span>
                    {item && <span className="font-body text-[1.05cqw] leading-tight text-white/90">{item.label}</span>}
                    {checked && <span className="absolute bottom-[0.6cqh] font-hud text-[0.65cqw] font-bold uppercase text-white/55">{ok ? it.sub : `Era: ${it.label}`}</span>}
                  </div>
                )
              })}
            </div>
            <div className="mt-[4cqh] flex flex-wrap justify-center gap-[1cqw]">
              {a.shuffled.map((id) => {
                const it = a.items.find((x) => x.id === id)!
                const used = ((draft as string[] | null) ?? []).includes(id)
                return (
                  <button
                    key={id}
                    type="button"
                    disabled={used || checked}
                    onClick={(e) => {
                      setDraft((d) => [...((d as string[] | null) ?? []), id])
                      audio.sfx('select')
                      e.currentTarget.blur()
                    }}
                    className="js-in border border-white/20 bg-black/50 px-[1.2cqw] py-[1.2cqh] font-body text-[1.1cqw] text-white/90 disabled:opacity-20"
                  >
                    {it.label}
                  </button>
                )
              })}
              {hasAny && !checked && (
                <button type="button" onClick={(e) => (setDraft((d) => ((d as string[]).length > 1 ? (d as string[]).slice(0, -1) : null)), e.currentTarget.blur())} className="js-in self-center font-hud text-[0.8cqw] font-bold uppercase tracking-[0.25em] text-white/50 underline">
                  Deshacer
                </button>
              )}
            </div>
          </>
        )}

        {!done && a.kind === 'assign' && (
          <>
            <p className="js-in font-body text-[1.1cqw] text-white/60">
              {a.help} Opciones: {a.options.join(' · ')}.
            </p>
            <div className={`mt-[3cqh] grid gap-[1cqw] ${a.items.length > 5 ? 'grid-cols-6' : a.items.length === 5 ? 'grid-cols-5' : 'grid-cols-4'}`}>
              {a.items.map((it) => {
                const val = (draft as Record<string, string> | null)?.[it.id]
                const ok = val === it.answer
                return (
                  <button
                    key={it.id}
                    type="button"
                    disabled={checked}
                    onClick={(e) => {
                      setDraft((d) => {
                        const cur = (d as Record<string, string> | null) ?? {}
                        const nextVal = a.options[(a.options.indexOf(cur[it.id]) + 1) % a.options.length]
                        return { ...cur, [it.id]: nextVal }
                      })
                      audio.sfx('select')
                      e.currentTarget.blur()
                    }}
                    className="js-in relative flex flex-col items-center border bg-black/50 px-[0.8cqw] py-[1.4cqh] text-center"
                    style={{ borderColor: verdict(ok) ?? (val ? C.gold : 'rgb(255 255 255 / 0.15)') }}
                  >
                    {it.gem && <GemIcon gem={GEM_BY_ID[it.gem]} className="mb-[0.8cqh] size-[4cqw]" />}
                    {it.label && <p className="font-display text-[1.2cqw] uppercase leading-tight text-white">{it.label}</p>}
                    <p className="mt-[0.6cqh] font-hud text-[0.75cqw] font-bold uppercase tracking-[0.12em]" style={{ color: val ? C.gold : 'rgb(255 255 255 / 0.3)' }}>
                      {val ?? 'Sin asignar'}
                    </p>
                    {checked && !ok && <p className="mt-[0.3cqh] font-hud text-[0.62cqw] uppercase text-white/50">Era: {it.answer}</p>}
                  </button>
                )
              })}
            </div>
          </>
        )}

        {!done && a.kind === 'mc' && (
          <div className="grid grid-cols-2 gap-[1.2cqw]">
            {a.options.map((opt, k) => {
              const chosen = draft as number | null
              const state = !checked ? (chosen === k ? 'chosen' : 'idle') : k === a.answer ? 'right' : k === chosen ? 'wrong' : 'dim'
              return (
                <button
                  key={opt}
                  type="button"
                  disabled={checked}
                  onClick={(e) => {
                    setDraft(k)
                    audio.sfx('select')
                    e.currentTarget.blur()
                  }}
                  className={`js-in flex items-center gap-[1.2cqw] border-l-[0.3cqw] px-[1.6cqw] py-[2.2cqh] text-left ${state === 'dim' ? 'opacity-35' : ''}`}
                  style={{ borderColor: state === 'right' ? '#34D399' : state === 'wrong' ? '#F87171' : state === 'chosen' ? C.gold : 'rgb(255 255 255 / 0.2)', background: state === 'chosen' ? 'rgb(224 164 43 / 0.12)' : 'rgb(255 255 255 / 0.04)' }}
                >
                  <span className="font-hud text-[1cqw] font-bold text-white/50">{k + 1}</span>
                  <span className="font-body text-[1.4cqw] text-white/90">{opt}</span>
                </button>
              )
            })}
          </div>
        )}

        {!done && checked && (
          <p className="js-in mt-[3cqh] border-l-[0.25cqw] bg-black/50 px-[1.2cqw] py-[1.2cqh] font-body text-[1.1cqw] leading-snug text-white/80" style={{ borderColor: C.gold }}>
            {a.why}
          </p>
        )}

        {done && (
          <div className="grid grid-cols-[0.8fr_1.2fr] gap-[3cqw]">
            <div className="js-in text-center">
              <p className="font-hud text-[0.9cqw] font-bold uppercase tracking-[0.45em]" style={{ color: C.gold }}>
                Puntuación
              </p>
              <p className="mt-[2cqh] font-display text-[7cqw] leading-none text-white">
                {total} <span className="text-white/35">/ {max}</span>
              </p>
              <p className="mt-[2cqh] font-body text-[1.2cqw] italic text-white/60">{total === max ? verdicts[0] : total >= max * 0.7 ? verdicts[1] : verdicts[2]}</p>
              <div className="mt-[3cqh] flex justify-center gap-[2cqw]">
                <button type="button" onClick={(e) => (restart(), e.currentTarget.blur())} className="font-hud text-[0.9cqw] font-bold uppercase tracking-[0.35em] text-white/55 hover:text-white">
                  Repetir
                </button>
                <span className="font-hud text-[0.9cqw] font-bold uppercase tracking-[0.35em] text-white/30">Espacio · continuar</span>
              </div>
            </div>
            <div className="js-in relative max-h-[58cqh] overflow-y-auto border border-white/10 bg-black/50 px-[1.4cqw] py-[1.6cqh]">
              <p className="font-hud text-[0.8cqw] font-bold uppercase tracking-[0.35em] text-white/55">Repaso</p>
              {results.every((r) => r.score === r.max) ? (
                <p className="mt-[1.4cqh] font-body text-[1.1cqw] text-white/75">Sin fallos. Nada que repasar.</p>
              ) : (
                <ul className="mt-[1cqh] space-y-[1.2cqh]">
                  {ACTIVITIES.map((x, k) =>
                    results[k].score === results[k].max ? null : (
                      <li key={x.title}>
                        <p className="font-display text-[1.05cqw] uppercase leading-tight text-white">
                          {x.title} <span className="font-hud text-[0.75cqw] text-white/45">{results[k].skipped ? '· omitida' : `· ${results[k].score}/${results[k].max}`}</span>
                        </p>
                        <p className="mt-[0.3cqh] font-body text-[0.95cqw] leading-snug text-white/70">{x.why}</p>
                      </li>
                    ),
                  )}
                </ul>
              )}
              <Corners size="0.6cqw" className="border-white/20" />
            </div>
          </div>
        )}
      </div>

      {!done && (
        <div className="absolute bottom-[11cqh] right-[6cqw] flex items-center gap-[1.6cqw]">
          <span className="font-hud text-[0.8cqw] font-bold uppercase tracking-[0.35em] text-white/45">{hint}</span>
          <button
            type="button"
            onClick={(e) => {
              next()
              e.currentTarget.blur()
            }}
            className="border-2 border-white/50 px-[1.4cqw] py-[0.8cqh] font-hud text-[0.85cqw] font-bold uppercase tracking-[0.3em] text-white"
          >
            {checked ? 'Siguiente' : hasAny ? 'Comprobar' : 'Omitir'}
          </button>
        </div>
      )}
    </div>
  )
}
