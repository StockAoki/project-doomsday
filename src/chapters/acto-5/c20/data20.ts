import { unlockAchievement } from '../../../engine/achievements'
import { audio } from '../../../engine/audio'
import { progress } from '../../../engine/progress'
import { CHAPTER_ORDER } from '../../../data/acts'
import { createStore } from '../../../lib/createStore'
import { readJSON, writeJSON } from '../../../lib/storage'
import type { CSSProperties } from 'react'
import type { ActPalette, SfxName } from '../../../types/presentation'
import type { EvalAnswer } from '../../shared/Evaluation'

/* ═══════════════════════════════════════════════════════════════
   Datos del Capítulo 20 · Estamos listos para Doomsday.
   Informe final de la misión: reúne los diecinueve capítulos, la
   información oficial disponible (fecha de corte 03/12/2026) y una
   experiencia personal para Fio.
   Identidad final: verde oscuro, negro, plateado y energía cósmica,
   con los colores de cada equipo como acentos.
   Conexiones: LocalStorage doomsday:c20.
   ═══════════════════════════════════════════════════════════════ */

export type EvalMode = 'full' | 'quick' | 'review'
export type ActKey = 1 | 2 | 3 | 4 | 5
export type TeamSlot = 'liderazgo' | 'ciencia' | 'magia' | 'cosmico' | 'fuerza' | 'tecnologia' | 'tiempo'
export type Category = 'confirmed' | 'pending' | 'theory'

export interface EvalSession {
  mode: EvalMode
  ids: string[]
  i: number
  answers: EvalAnswer[]
  startedAt: number
}

export interface EvalAttempt {
  mode: Exclude<EvalMode, 'review'>
  at: number
  score: number
  max: number
  answered: number
  total: number
  /** Ids de las preguntas falladas (no omitidas). */
  errors: string[]
  byAct: Record<ActKey, { score: number; max: number }>
}

export interface C20State {
  seen: Record<string, string[]>
  team: Partial<Record<TeamSlot, string>>
  teamAt: number | null
  session: EvalSession | null
  attempts: EvalAttempt[]
  reviews: number
  classify: Record<string, Category>
  classifyAt: number | null
  letterAt: number | null
  /** Capítulo completado (escena 26: resultados de la misión). */
  doneAt: number | null
  /** Escena 33 alcanzada. */
  finalAt: number | null
}

const EMPTY: C20State = { seen: {}, team: {}, teamAt: null, session: null, attempts: [], reviews: 0, classify: {}, classifyAt: null, letterAt: null, doneAt: null, finalAt: null }
export const c20 = createStore<C20State>({ ...EMPTY, ...readJSON<Partial<C20State>>('c20', EMPTY) })
c20.subscribe(() => writeJSON('c20', c20.get()))

export const see20 = (key: string, id: string) => {
  const seen = c20.get().seen
  const cur = seen[key] ?? []
  if (!cur.includes(id)) c20.set({ seen: { ...seen, [key]: [...cur, id] } })
}
export const setTeam20 = (slot: TeamSlot, id: string | null) => {
  const team = { ...c20.get().team }
  if (id) team[slot] = id
  else delete team[slot]
  c20.set({ team, teamAt: Date.now() })
}
export const resetTeam20 = () => c20.set({ team: {}, teamAt: null })
export const setCategory20 = (id: string, cat: Category) => c20.set({ classify: { ...c20.get().classify, [id]: cat } })
export const resetClassify20 = () => c20.set({ classify: {}, classifyAt: null })
export const markOnce20 = (k: 'classifyAt' | 'letterAt' | 'doneAt' | 'finalAt') => {
  if (!c20.get()[k]) c20.set({ [k]: Date.now() } as Partial<C20State>)
}
export const startSession20 = (s: EvalSession) => c20.set({ session: s })
export const progressSession20 = (i: number, answers: EvalAnswer[]) => {
  const s = c20.get().session
  if (s) c20.set({ session: { ...s, i, answers } })
}
export const discardSession20 = () => c20.set({ session: null })
export const endSession20 = (attempt: EvalAttempt | null) => {
  const st = c20.get()
  c20.set(attempt ? { session: null, attempts: [...st.attempts, attempt] } : { session: null, reviews: st.reviews + 1 })
}

/* ───────────── Identidad visual ───────────── */

export const VOID20 = '#010403'
export const DOOM20 = '#2FBF6A'
export const DEEP20 = '#0B1F12'
export const SILVER20 = '#C8D2E0'
export const COSMIC20 = '#8FD8FF'
export const GOLD20 = '#E8C878'
export const AVENGERS20 = '#4A7AE8'
export const TVA20 = '#FF8A2A'
export const TREE20 = '#4FD88A'
export const WAKANDA20 = '#9A7AE8'
export const TALOKAN20 = '#3AC8C8'
export const XMEN20 = '#FFD23A'
export const FF20 = '#6FC4FF'
export const ROSE20 = '#F2A6C8'

export const PAL20: Record<'final' | 'avengers' | 'tva' | 'wakanda' | 'talokan' | 'xmen' | 'ff' | 'doom' | 'secret' | 'cosmos' | 'intimate', ActPalette> = {
  final: { primary: '#1F6A3E', secondary: '#06120B', accent: '#C8D2E0', glow: '#2FBF6A', base: '#010302' },
  avengers: { primary: '#2A4A9A', secondary: '#070C18', accent: '#C8D2E0', glow: '#4A7AE8', base: '#020408' },
  tva: { primary: '#B8620F', secondary: '#1A0E04', accent: '#FFB43A', glow: '#FF8A00', base: '#070402' },
  wakanda: { primary: '#5A3AA8', secondary: '#0E0818', accent: '#D8C8FF', glow: '#9A7AE8', base: '#05030A' },
  talokan: { primary: '#1A7A7A', secondary: '#031414', accent: '#B8F0F0', glow: '#3AC8C8', base: '#010606' },
  xmen: { primary: '#A8861A', secondary: '#141004', accent: '#FFE89A', glow: '#FFD23A', base: '#060502' },
  ff: { primary: '#2A6AA8', secondary: '#061220', accent: '#D8F0FF', glow: '#6FC4FF', base: '#02060A' },
  doom: { primary: '#27834D', secondary: '#0A1A10', accent: '#C4CDC7', glow: '#2FBF6A', base: '#020503' },
  secret: { primary: '#A8925A', secondary: '#14110A', accent: '#F4F1E6', glow: '#E8C878', base: '#060504' },
  cosmos: { primary: '#2A5A8A', secondary: '#050A14', accent: '#EEF6FF', glow: '#8FD8FF', base: '#010206' },
  intimate: { primary: '#5A3A6A', secondary: '#0A0610', accent: '#FFE8F0', glow: '#F2A6C8', base: '#020103' },
}

export const FINAL_BG: CSSProperties = { background: 'radial-gradient(ellipse at 50% 35%, #0D2416 0%, #04100A 45%, #010302 100%)' }
export const COSMOS20_BG: CSSProperties = { background: 'radial-gradient(ellipse at 50% 40%, #0A1A2A 0%, #030810 50%, #010205 100%)' }

export const btn20 = 'border px-[1cqw] py-[0.5cqh] font-hud text-[0.75cqw] font-bold uppercase tracking-[0.2em] text-white transition-colors'

/* ───────────── Multimedia opcional (ver ASSETS.md) ───────────── */

export const IMG20 = 'images/acto-5/c20'
export const MEDIA20 = {
  /** Póster final oficial (máscara de Doom), copia autorizada. */
  poster: `${IMG20}/poster-final.jpg`,
  /** Fondo opcional de la apertura (montaje autorizado). */
  opening: `videos/acto-5/c20/apertura.mp4`,
}

export const MUSIC20 = {
  briefing: 'music/acto-5/c20-informe.mp3',
  operations: 'music/acto-5/c20-operaciones.mp3',
  personal: 'music/acto-5/c20-personal.mp3',
  finale: 'music/acto-5/c20-final.mp3',
}

const SFX20: Record<string, [string, SfxName]> = {
  access: ['sfx/c20/acceso.mp3', 'boot'],
  module: ['sfx/c20/modulo.mp3', 'scan'],
  reveal: ['sfx/c20/revelacion.mp3', 'reveal'],
  doom: ['sfx/c17/doom.mp3', 'thunder'],
  medal: ['sfx/c20/medalla.mp3', 'unlock'],
}
export const sfx20 = (k: keyof typeof SFX20) => {
  const [path, fb] = SFX20[k]
  audio.playClip(path, fb)
}

export const C20_TOTAL = 33

/* ───────────── Logro final ───────────── */

export const FINAL_ACHIEVEMENT_ID = 'guardiana-multiverso-doomsday'
/** Condición real: capítulos 1–19 completados y al menos una evaluación final (completa o rápida) terminada. */
export function finalConditions() {
  const p = progress.get()
  const prev = CHAPTER_ORDER.filter((id) => id !== 'c20')
  const chapters = prev.filter((id) => p.chapters[id]?.completed).length
  const evaluated = c20.get().attempts.length > 0
  return { chapters, required: prev.length, evaluated, ready: chapters === prev.length && evaluated }
}
export const checkFinal20 = () => {
  if (finalConditions().ready) unlockAchievement(FINAL_ACHIEVEMENT_ID)
}
