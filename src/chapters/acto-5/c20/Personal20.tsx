import { useEffect, useMemo, useRef, useState } from 'react'
import { ACTS } from '../../../data/acts'
import { nav } from '../../../engine/navigation'
import { markCompleted, progress } from '../../../engine/progress'
import { useStore } from '../../../lib/createStore'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { useBeats } from '../../acto-3/c12/useBeats'
import { OriginTag } from '../../shared/doom/OriginTag'
import type { CertificateData } from '../../shared/doomsday/certificate'
import { DoomsdayCertificate } from '../../shared/doomsday/DoomsdayCertificate'
import { DoomsdayCountdown } from '../../shared/doomsday/DoomsdayCountdown'
import { RosterFace } from '../../shared/doomsday/DoomsdayRoster'
import { ROSTER, ROSTER_BY_ID } from '../../shared/doomsday/rosterData'
import { CHAPTER_TITLE, chapterTag } from '../../shared/doomsday/rosterView'
import { achievementStats, chapterStats, decisionStats, fmtDate, scoreStats } from '../../shared/doomsday/stats'
import { Evaluation, type EvalAnswer, type EvalResult } from '../../shared/Evaluation'
import { CONCEPTS, type ConceptOrigin, ORIGIN_LABEL, TEAM_SLOTS } from './content20'
import {
  type ActKey,
  btn20,
  C20_TOTAL,
  c20,
  checkFinal20,
  discardSession20,
  DOOM20,
  endSession20,
  type EvalAttempt,
  type EvalMode,
  type EvalSession,
  FINAL_ACHIEVEMENT_ID,
  FINAL_BG,
  finalConditions,
  GOLD20,
  markOnce20,
  PAL20,
  progressSession20,
  resetTeam20,
  see20,
  setTeam20,
  sfx20,
  SILVER20,
  startSession20,
  type TeamSlot,
} from './data20'
import { Head20, Panel20, Scan20 } from './kit20'
import { ACT_NAMES, pickQuestions, QUESTION_BY_ID, shuffleActivity } from './questions20'

/* ═════════════ Escena 22 · Forma tu equipo ═════════════ */

export const TEAM_BUILDER_STEPS = 1

export function TeamBuilder({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const st = useStore(c20)
  const [slot, setSlot] = useState<TeamSlot>('liderazgo')
  useBeats(root, step, ({ reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL20.final, mode: 'cosmic', intensity: 0.08 })
  })
  const s = TEAM_SLOTS.find((x) => x.id === slot)!
  const sorted = useMemo(() => {
    const match = ROSTER.filter((e) => e.abilities.includes(slot))
    return [...match, ...ROSTER.filter((e) => !e.abilities.includes(slot))]
  }, [slot])
  const filled = Object.keys(st.team).length
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={FINAL_BG}>
      <Scan20 />
      <Head20 kicker="Escena 22 · Creación personal" title="El equipo multiversal de Fio" sub="Elige a quién llevarías en cada función. No hay respuestas correctas ni estadísticas: es tu equipo." tag="interp" className="js-s0 invisible" />
      <div className="js-s0 invisible absolute bottom-[11cqh] left-[5cqw] top-[22cqh] w-[34cqw] space-y-[0.6cqh]">
        {TEAM_SLOTS.map((t) => {
          const e = st.team[t.id] ? ROSTER_BY_ID[st.team[t.id]!] : null
          return (
            <button key={t.id} type="button" onClick={(ev) => (setSlot(t.id), ev.currentTarget.blur())} className="flex w-full items-center gap-[0.8cqw] border bg-black/65 px-[0.7cqw] py-[0.45cqh] text-left" style={{ borderColor: slot === t.id ? t.color : 'rgb(255 255 255 / 0.12)', background: slot === t.id ? `${t.color}22` : undefined }}>
              <span className="w-[8cqw] font-hud text-[0.8cqw] font-bold uppercase tracking-[0.1em]" style={{ color: t.color }}>
                {t.label}
              </span>
              {e ? (
                <>
                  <RosterFace e={e} className="size-[3.2cqw] shrink-0" />
                  <span className="font-hud text-[0.82cqw] font-bold uppercase text-white">{e.name}</span>
                </>
              ) : (
                <span className="font-body text-[0.74cqw] italic text-white/45">{t.hint}</span>
              )}
            </button>
          )
        })}
        <div className="flex items-center justify-between pt-[0.5cqh]">
          <span className="font-mono text-[0.6cqw] uppercase tracking-[0.14em] text-white/55">
            {filled} / {TEAM_SLOTS.length} funciones · se guarda automáticamente
          </span>
          <button type="button" onClick={(ev) => (resetTeam20(), ev.currentTarget.blur())} className={`${btn20} border-white/25`}>
            Reiniciar
          </button>
        </div>
      </div>
      <div className="js-s0 invisible absolute bottom-[11cqh] right-[4cqw] top-[22cqh] flex w-[53cqw] flex-col">
        <p className="mb-[0.6cqh] font-mono text-[0.62cqw] uppercase tracking-[0.16em]" style={{ color: s.color }}>
          ◆ {s.label}: primero los personajes asociados a esta función en sus expedientes
        </p>
        <div className="grid flex-1 grid-cols-6 content-start gap-[0.5cqw] overflow-y-auto pr-[0.3cqw]">
          {sorted.map((e) => {
            const on = st.team[slot] === e.id
            const fit = e.abilities.includes(slot)
            return (
              <button key={e.id} type="button" onClick={(ev) => (setTeam20(slot, on ? null : e.id), sfx20('module'), ev.currentTarget.blur())} className="border bg-black/60 p-[0.3cqw] text-left" style={{ borderColor: on ? s.color : 'rgb(255 255 255 / 0.1)', opacity: fit || on ? 1 : 0.55 }}>
                <RosterFace e={e} className="aspect-square w-full" />
                <p className="mt-[0.3cqh] truncate font-hud text-[0.62cqw] font-bold uppercase text-white">{e.name}</p>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

/* ═════════════ Escena 23 · Biblioteca de conceptos ═════════════ */

export const LIBRARY_STEPS = 1

export function ConceptLibrary({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [q, setQ] = useState('')
  const [origin, setOrigin] = useState<ConceptOrigin | 'all'>('all')
  const [sel, setSel] = useState(CONCEPTS[0].id)
  useBeats(root, step, ({ reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL20.cosmos, mode: 'cosmic', intensity: 0.08 })
  })
  const norm = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
  const list = CONCEPTS.filter((c) => (origin === 'all' || c.origin === origin) && (!q || norm(`${c.label} ${c.text}`).includes(norm(q))))
  const c = CONCEPTS.find((x) => x.id === sel)!
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={FINAL_BG}>
      <Scan20 color="#8FD8FF" />
      <Head20 kicker="Escena 23 · Biblioteca" title="Conceptos del multiverso" sub={`${CONCEPTS.length} conceptos del recorrido, con el capítulo donde se explicaron.`} color="#8FD8FF" className="js-s0 invisible" />
      <div className="js-s0 invisible absolute left-[5cqw] top-[21cqh] flex w-[40cqw] items-center gap-[0.5cqw]">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar…" className="flex-1 border border-white/25 bg-black/70 px-[0.7cqw] py-[0.45cqh] font-body text-[0.85cqw] text-white outline-none placeholder:text-white/35 focus:border-[#8FD8FF]" />
        {(['all', 'mcu', 'comic', 'both'] as const).map((k) => (
          <button key={k} type="button" onClick={(e) => (setOrigin(k), e.currentTarget.blur())} className="border px-[0.5cqw] py-[0.4cqh] font-hud text-[0.62cqw] font-bold uppercase text-white" style={{ borderColor: origin === k ? (k === 'all' ? '#8FD8FF' : ORIGIN_LABEL[k].color) : 'rgb(255 255 255 / 0.18)' }}>
            {k === 'all' ? 'Todos' : ORIGIN_LABEL[k].label}
          </button>
        ))}
      </div>
      <div className="js-s0 invisible absolute bottom-[11cqh] left-[5cqw] top-[27cqh] grid w-[40cqw] grid-cols-2 content-start gap-[0.4cqw] overflow-y-auto pr-[0.3cqw]">
        {list.map((x) => (
          <button key={x.id} type="button" onClick={(e) => (setSel(x.id), see20('concepts', x.id), e.currentTarget.blur())} className="border-l-[0.22cqw] bg-black/60 px-[0.6cqw] py-[0.45cqh] text-left" style={{ borderColor: x.id === sel ? '#8FD8FF' : ORIGIN_LABEL[x.origin].color + '55' }}>
            <p className="font-hud text-[0.76cqw] font-bold uppercase text-white">{x.label}</p>
            <p className="font-mono text-[0.52cqw] uppercase tracking-[0.12em] text-white/45">
              {chapterTag(x.chapter)} · {ORIGIN_LABEL[x.origin].label}
            </p>
          </button>
        ))}
        {list.length === 0 && <p className="col-span-2 font-body text-[0.85cqw] italic text-white/50">Ningún concepto coincide con la búsqueda.</p>}
      </div>
      <Panel20 className="js-s0 invisible absolute right-[4cqw] top-[21cqh] w-[46cqw]" title={c.label} color={ORIGIN_LABEL[c.origin].color}>
        <p className="font-mono text-[0.6cqw] uppercase tracking-[0.16em]" style={{ color: ORIGIN_LABEL[c.origin].color }}>
          {ORIGIN_LABEL[c.origin].label}
        </p>
        <p className="mt-[0.8cqh] font-body text-[1.05cqw] leading-snug text-white/90">{c.text}</p>
        <div className="mt-[1.6cqh] flex items-center justify-between border-t border-white/10 pt-[1cqh]">
          <span className="font-body text-[0.8cqw] text-white/65">
            {chapterTag(c.chapter)} · {CHAPTER_TITLE(c.chapter)}
          </span>
          <button type="button" onClick={(e) => (e.currentTarget.blur(), nav.openChapter(c.chapter, 0))} className={`${btn20} border-[#8FD8FF]`}>
            Ir al capítulo
          </button>
        </div>
        <p className="mt-[0.6cqh] font-body text-[0.64cqw] italic text-white/45">El progreso se conserva: puedes volver a este capítulo desde el menú.</p>
      </Panel20>
    </div>
  )
}

/* ═════════════ Escenas 24–25 · Evaluación final ═════════════ */

const MODES: { id: EvalMode; label: string; sub: string }[] = [
  { id: 'full', label: 'Evaluación completa', sub: '25 preguntas · cinco por acto' },
  { id: 'quick', label: 'Evaluación rápida', sub: '10 preguntas · dos por acto' },
  { id: 'review', label: 'Repaso', sub: 'Sin puntuación · 25 preguntas' },
]

const begin = (mode: EvalMode) => {
  const s: EvalSession = { mode, ids: pickQuestions(mode), i: 0, answers: [], startedAt: Date.now() }
  s.answers = s.ids.map(() => null)
  startSession20(s)
  sfx20('access')
}

function ModePicker({ onStart }: { onStart?: () => void }) {
  const st = useStore(c20)
  const s = st.session
  return (
    <div className="space-y-[1cqh]">
      {s && (
        <div className="border border-[#2FBF6A]/60 bg-[#2FBF6A]/10 px-[1cqw] py-[1cqh]">
          <p className="font-hud text-[0.9cqw] font-bold uppercase text-white">Intento guardado · {MODES.find((m) => m.id === s.mode)!.label}</p>
          <p className="font-body text-[0.8cqw] text-white/70">
            Pregunta {Math.min(s.i + 1, s.ids.length)} de {s.ids.length}
          </p>
          <div className="mt-[0.8cqh] flex gap-[0.5cqw]">
            <button type="button" onClick={(e) => (e.currentTarget.blur(), onStart?.())} className={`${btn20} border-[#2FBF6A] bg-[#2FBF6A]/20`}>
              Continuar
            </button>
            <button type="button" onClick={(e) => (discardSession20(), e.currentTarget.blur())} className={`${btn20} border-white/25`}>
              Descartar
            </button>
          </div>
        </div>
      )}
      <div className="grid grid-cols-3 gap-[0.8cqw]">
        {MODES.map((m) => (
          <button key={m.id} type="button" onClick={(e) => (begin(m.id), e.currentTarget.blur(), onStart?.())} className="border border-white/20 bg-black/70 px-[1cqw] py-[1.4cqh] text-left transition-colors hover:border-[#2FBF6A]">
            <p className="font-display text-[1.4cqw] uppercase leading-none text-white">{m.label}</p>
            <p className="mt-[0.6cqh] font-body text-[0.8cqw] text-white/65">{m.sub}</p>
          </button>
        ))}
      </div>
      <p className="font-body text-[0.76cqw] text-white/55">Sin límite de tiempo. Puedes salir y continuar después: el intento se guarda pregunta a pregunta. Una puntuación baja no bloquea nada.</p>
    </div>
  )
}

export const EXAM_INTRO_STEPS = 4

export function ExamIntro({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL20.final, mode: 'electric', intensity: 0.1 })
    if (reached(0)) sfx20('access')
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden bg-black">
      <Scan20 />
      <div className="absolute inset-x-0 top-[18cqh] text-center">
        <p className="js-s0 invisible font-mono text-[1.1cqw] uppercase tracking-[0.6em] text-[#2FBF6A]">Agente Fio</p>
        <p className="js-s1 invisible mt-[2cqh] font-display text-[3.6cqw] uppercase leading-none text-white">Has completado tu entrenamiento</p>
        <p className="js-s2 invisible mx-auto mt-[2cqh] max-w-[60cqw] font-hud text-[1.5cqw] font-bold uppercase tracking-[0.12em] text-[#C8D2E0]">Ahora es momento de demostrar todo lo que has aprendido</p>
      </div>
      <div className="js-s3 invisible absolute bottom-[12cqh] left-[14cqw] right-[14cqw]">
        <ModePicker onStart={() => nav.goToScene(24)} />
      </div>
    </div>
  )
}

const actOf = (id: string) => QUESTION_BY_ID[id].a

function buildAttempt(s: EvalSession, results: EvalResult[]): EvalAttempt | null {
  if (s.mode === 'review') return null
  const byAct = {} as EvalAttempt['byAct']
  for (const k of [1, 2, 3, 4, 5] as ActKey[]) byAct[k] = { score: 0, max: 0 }
  s.ids.forEach((id, i) => {
    const r = results[i]
    const a = byAct[QUESTION_BY_ID[id].act]
    a.score += r.score
    a.max += r.max
  })
  return {
    mode: s.mode,
    at: Date.now(),
    score: results.reduce((t, r) => t + r.score, 0),
    max: results.reduce((t, r) => t + r.max, 0),
    answered: results.filter((r) => !r.skipped).length,
    total: results.length,
    errors: s.ids.filter((_, i) => !results[i].skipped && results[i].score < results[i].max),
    byAct,
  }
}

export function FinalExam(props: SceneComponentProps) {
  const st = useStore(c20)
  const [finished, setFinished] = useState<EvalSession | null>(null)
  const run = finished ?? st.session
  const activities = useMemo(() => (run ? run.ids.map((id, k) => shuffleActivity(actOf(id), (run.startedAt % 997) + k * 31)) : []), [run])
  useEffect(() => {
    if (props.active) deferAtmosphere({ palette: PAL20.final, mode: 'electric', intensity: 0.06 })
  }, [props.active])
  if (!run) {
    return (
      <div className="relative h-full w-full overflow-hidden" style={FINAL_BG}>
        <Scan20 />
        <Head20 kicker="Escena 25 · Evaluación final" title="Elige el modo" sub="Cinco actos, preguntas equilibradas y explicaciones después de cada respuesta." />
        <div className="absolute bottom-[14cqh] left-[14cqw] right-[14cqw]">
          <ModePicker />
        </div>
      </div>
    )
  }
  const scoreId = run.mode === 'full' ? 'c20-final-completa' : run.mode === 'quick' ? 'c20-final-rapida' : undefined
  return (
    <div className="relative h-full w-full">
      <Evaluation
        key={run.startedAt}
        {...props}
        activities={activities}
        scoreId={scoreId}
        kicker={`Evaluación final · ${MODES.find((m) => m.id === run.mode)!.label}`}
        accent={DOOM20}
        verdicts={['Perfecto. Estás lista para Doomsday.', 'Muy bien. Toda una agente del multiverso.', 'Lo importante es la historia: repasa abajo lo que faltó.']}
        resume={{ i: run.i, answers: run.answers as EvalAnswer[] }}
        onProgress={(i, answers) => progressSession20(i, answers)}
        onDetail={(results) => {
          setFinished(run)
          endSession20(buildAttempt(run, results))
          checkFinal20()
        }}
      />
      {finished && (
        <button type="button" onClick={(e) => (setFinished(null), e.currentTarget.blur())} className={`${btn20} absolute right-[4cqw] top-[5cqh] z-10 border-[#2FBF6A] bg-black/70`}>
          Nuevo intento
        </button>
      )}
    </div>
  )
}

/* ═════════════ Escena 26 · Resultados de la misión ═════════════ */

function Bar({ value, max, color, label, right }: { value: number; max: number; color: string; label: string; right?: string }) {
  const r = max > 0 ? value / max : 0
  return (
    <div>
      <div className="flex justify-between font-body text-[0.72cqw] text-white/75">
        <span className="truncate">{label}</span>
        <span className="font-mono">{right ?? `${value} / ${max}`}</span>
      </div>
      <div className="mt-[0.2cqh] h-[0.7cqh] bg-white/10">
        <div className="h-full" style={{ width: `${Math.round(r * 100)}%`, background: color }} />
      </div>
    </div>
  )
}

function AttemptSummary({ title, list, color }: { title: string; list: EvalAttempt[]; color: string }) {
  if (list.length === 0) return <p className="font-body text-[0.74cqw] italic text-white/45">{title}: todavía sin intentos.</p>
  const best = list.reduce((b, a) => (a.score / a.max > b.score / b.max ? a : b))
  const last = list[list.length - 1]
  return (
    <div className="space-y-[0.4cqh]">
      <p className="font-hud text-[0.76cqw] font-bold uppercase text-white">
        {title} · {list.length} {list.length === 1 ? 'intento' : 'intentos'}
      </p>
      <Bar label="Mejor resultado" value={best.score} max={best.max} color={color} />
      <Bar label={`Último (${fmtDate(last.at)})`} value={last.score} max={last.max} color={`${color}99`} />
      <div className="grid grid-cols-5 gap-[0.3cqw]">
        {([1, 2, 3, 4, 5] as ActKey[]).map((k) => (
          <div key={k} className="text-center">
            <div className="mx-auto flex h-[4cqh] w-[1.2cqw] items-end bg-white/10">
              <div className="w-full" style={{ height: `${last.byAct[k].max ? (last.byAct[k].score / last.byAct[k].max) * 100 : 0}%`, background: color }} />
            </div>
            <p className="font-mono text-[0.5cqw] text-white/55">
              {ACT_NAMES[k].split(' · ')[0].replace('Acto ', '')} · {last.byAct[k].score}/{last.byAct[k].max}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

export const RESULTS_STEPS = 3

export function MissionResults({ step, active }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const p = useStore(progress)
  const st = useStore(c20)
  useEffect(() => {
    if (!active) return
    markCompleted('c20', C20_TOTAL)
    markOnce20('doneAt')
    checkFinal20()
  }, [active])
  useBeats(root, step, ({ reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL20.final, mode: 'electric', intensity: 0.08 })
  })
  const ch = chapterStats(p)
  const ach = achievementStats(p)
  const scores = scoreStats(p)
  const decisions = useMemo(() => (active ? decisionStats() : []), [active])
  const roster = new Set(Object.entries(st.seen).flatMap(([k, ids]) => (k === 'roster' || k === 'xmen' || k.startsWith('team-') ? ids : []))).size
  const team = Object.entries(st.team)
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={FINAL_BG}>
      <Scan20 />
      <Head20 kicker="Escena 26 · Resultados reales" title="Resultados de la misión" sub="Solo datos guardados en este navegador. Nada se inventa ni se estima." className="js-s0 invisible" />
      <div className="absolute bottom-[11cqh] left-[5cqw] right-[4cqw] top-[21cqh] grid grid-cols-3 gap-[1cqw]">
        <Panel20 className="js-s0 invisible" title="Recorrido" color={DOOM20}>
          <p className="font-display text-[3cqw] leading-none text-white">{Math.round(ch.ratio * 100)}%</p>
          <p className="font-body text-[0.76cqw] text-white/65">
            {ch.completed} de {ch.total} capítulos · {ch.actsDone} de {ch.acts.length} actos
          </p>
          <div className="mt-[1cqh] space-y-[0.6cqh]">
            {ch.acts.map((a) => (
              <Bar key={a.id} label={`Acto ${a.numeral} · ${a.title}`} value={a.done} max={a.total} color={a.complete ? DOOM20 : '#F2B53A'} />
            ))}
          </div>
          <div className="mt-[1.2cqh] space-y-[0.4cqh] border-t border-white/10 pt-[0.8cqh] font-body text-[0.74cqw] text-white/75">
            <p>Logros: {ach.unlocked} de {ach.total}</p>
            <p>Expedientes de personajes consultados en este capítulo: {roster}</p>
          </div>
        </Panel20>
        <Panel20 className="js-s1 invisible" title="Evaluaciones" color={GOLD20}>
          <div className="max-h-[24cqh] space-y-[0.5cqh] overflow-y-auto pr-[0.3cqw]">
            {scores.length === 0 && <p className="font-body text-[0.74cqw] italic text-white/45">Sin puntuaciones guardadas.</p>}
            {scores
              .filter((s) => !s.id.startsWith('c20-final'))
              .map((s) => (
                <Bar key={s.id} label={s.label} value={s.score} max={s.max} color={GOLD20} />
              ))}
          </div>
          <div className="mt-[1cqh] space-y-[1cqh] border-t border-white/10 pt-[0.8cqh]">
            <AttemptSummary title="Evaluación final completa" list={st.attempts.filter((a) => a.mode === 'full')} color={DOOM20} />
            <AttemptSummary title="Evaluación final rápida" list={st.attempts.filter((a) => a.mode === 'quick')} color="#8FD8FF" />
            {st.reviews > 0 && <p className="font-body text-[0.7cqw] text-white/55">Repasos sin puntuación: {st.reviews}</p>}
          </div>
        </Panel20>
        <Panel20 className="js-s2 invisible" title="Decisiones y equipo" color={SILVER20}>
          <div className="max-h-[26cqh] space-y-[0.4cqh] overflow-y-auto pr-[0.3cqw]">
            {decisions.length === 0 && <p className="font-body text-[0.74cqw] italic text-white/45">No hay decisiones guardadas.</p>}
            {decisions.map((d) => (
              <p key={d.chapter + d.label} className="font-body text-[0.72cqw] leading-snug text-white/80">
                <span className="font-mono text-[0.56cqw] text-white/45">{chapterTag(d.chapter)} · </span>
                {d.label}: <b className="text-white">{d.value}</b>
              </p>
            ))}
          </div>
          <div className="mt-[1cqh] border-t border-white/10 pt-[0.8cqh]">
            <p className="font-hud text-[0.76cqw] font-bold uppercase text-white">El equipo multiversal de Fio</p>
            {team.length === 0 ? (
              <p className="font-body text-[0.72cqw] italic text-white/45">Sin formar (Escena 22).</p>
            ) : (
              <div className="mt-[0.5cqh] flex flex-wrap gap-[0.4cqw]">
                {team.map(([slot, id]) => (
                  <div key={slot} className="w-[3.6cqw] text-center">
                    <RosterFace e={ROSTER_BY_ID[id!]} className="aspect-square w-full" />
                    <p className="font-mono text-[0.46cqw] uppercase text-white/55">{TEAM_SLOTS.find((t) => t.id === slot)?.label}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </Panel20>
      </div>
    </div>
  )
}

/* ═════════════ Escena 27 · Galería de logros ═════════════ */

export const ACHIEVEMENTS_STEPS = 1

export function AchievementGallery({ step, active }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const p = useStore(progress)
  useStore(c20)
  useEffect(() => {
    if (active) checkFinal20()
  }, [active])
  useBeats(root, step, ({ reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL20.final, mode: 'cosmic', intensity: 0.08 })
  })
  const ach = achievementStats(p)
  const cond = finalConditions()
  const final = ach.all.find((a) => a.id === FINAL_ACHIEVEMENT_ID)
  const others = ach.all.filter((a) => a.id !== FINAL_ACHIEVEMENT_ID)
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={FINAL_BG}>
      <Scan20 />
      <Head20 kicker={`Escena 27 · ${ach.unlocked} de ${ach.total}`} title="Galería de logros" sub="Logros reales del recorrido: obtenidos y pendientes. Pulsa uno para ir a su capítulo sin perder el progreso." className="js-s0 invisible" />
      {final && (
        <div className="js-s0 invisible absolute left-[5cqw] right-[4cqw] top-[21cqh] flex items-center gap-[1.2cqw] border px-[1.2cqw] py-[1cqh]" style={{ borderColor: final.at ? GOLD20 : 'rgb(255 255 255 / 0.2)', background: final.at ? 'linear-gradient(90deg, #E8C87833, transparent)' : 'rgb(0 0 0 / 0.6)' }}>
          <span className="text-[2.4cqw]" style={{ filter: final.at ? 'none' : 'grayscale(1) opacity(0.4)' }}>
            ★
          </span>
          <div className="flex-1">
            <p className="font-display text-[1.5cqw] uppercase leading-none" style={{ color: final.at ? GOLD20 : '#FFFFFF99' }}>
              {final.title}
            </p>
            <p className="font-body text-[0.8cqw] text-white/70">{final.at ? `Obtenido el ${fmtDate(final.at)}` : `Condición: capítulos 1–19 completados (${cond.chapters}/${cond.required}) y una evaluación final terminada (${cond.evaluated ? 'sí' : 'no'}).`}</p>
          </div>
        </div>
      )}
      <div className="js-s0 invisible absolute bottom-[11cqh] left-[5cqw] right-[4cqw] top-[33cqh] grid grid-cols-4 content-start gap-[0.6cqw] overflow-y-auto pr-[0.3cqw]">
        {others.map((a) => (
          <button key={a.id} type="button" disabled={!a.chapter} onClick={(e) => (e.currentTarget.blur(), nav.openChapter(a.chapter, 0))} className="border bg-black/65 px-[0.7cqw] py-[0.6cqh] text-left" style={{ borderColor: a.at ? `${DOOM20}88` : 'rgb(255 255 255 / 0.1)', opacity: a.at ? 1 : 0.6 }}>
            <p className="font-mono text-[0.52cqw] uppercase tracking-[0.12em]" style={{ color: a.at ? DOOM20 : '#FFFFFF77' }}>
              {a.at ? `✓ ${fmtDate(a.at)}` : 'Pendiente'} {a.chapter && `· ${chapterTag(a.chapter)}`}
            </p>
            <p className="font-hud text-[0.78cqw] font-bold uppercase leading-tight text-white">{a.title}</p>
            <p className="font-body text-[0.66cqw] leading-snug text-white/60">{a.detail}</p>
          </button>
        ))}
      </div>
    </div>
  )
}

/* ═════════════ Escena 28 · Certificado ═════════════ */

export const CERTIFICATE_STEPS = 1

export function CertificateScene({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const p = useStore(progress)
  const st = useStore(c20)
  useBeats(root, step, ({ reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL20.final, mode: 'cosmic', intensity: 0.06 })
  })
  const ch = chapterStats(p)
  const best = (mode: 'full' | 'quick') => {
    const l = st.attempts.filter((a) => a.mode === mode)
    return l.length ? l.reduce((b, a) => (a.score / a.max > b.score / b.max ? a : b)) : null
  }
  const ev = best('full') ?? best('quick')
  const data: CertificateData = {
    name: 'Fio',
    full: ch.missing.length === 0,
    date: ch.missing.length === 0 ? (st.doneAt ?? p.chapters.c20?.updatedAt ?? null) : null,
    chapters: ch.completed,
    totalChapters: ch.total,
    acts: ch.actsDone,
    totalActs: ACTS.length,
    finalAchievement: !!p.achievements?.[FINAL_ACHIEVEMENT_ID],
    evaluation: ev ? { label: ev.mode === 'full' ? 'Evaluación final completa' : 'Evaluación final rápida', score: ev.score, max: ev.max } : null,
    missing: ch.missing,
  }
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={FINAL_BG}>
      <div className="js-s0 invisible absolute left-[5cqw] top-[5cqh] flex items-center gap-[0.7cqw]">
        <span className="font-mono text-[0.66cqw] uppercase tracking-[0.35em] text-[#2FBF6A]">Escena 28 · Certificado</span>
        <OriginTag kind="interp" />
        <span className="font-body text-[0.7cqw] text-white/50">Reconocimiento personal, no un certificado oficial de Marvel.</span>
      </div>
      <DoomsdayCertificate data={data} className="js-s0 invisible absolute bottom-[11cqh] left-[10cqw] right-[10cqw] top-[10cqh]" />
    </div>
  )
}

/* ═════════════ Escena 29 · Cuenta regresiva ═════════════ */

export const COUNTDOWN_STEPS = 1

export function CountdownScene({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL20.doom, mode: 'doom', intensity: 0.08 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden bg-black">
      <Scan20 />
      <Head20 kicker="Escena 29 · DoomsdayCountdown" title="Cuenta regresiva" sub="Fecha de Costa Rica por defecto; la hora de la función se configura solo si la conoces." tag="promo" className="js-s0 invisible" />
      <DoomsdayCountdown className="js-s0 invisible absolute bottom-[12cqh] left-[10cqw] right-[10cqw] top-[24cqh]" accent={DOOM20} />
    </div>
  )
}
