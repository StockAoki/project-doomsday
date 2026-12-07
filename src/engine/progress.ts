import { TOTAL_CHAPTERS } from '../data/acts'
import { createStore } from '../lib/createStore'
import { readJSON, removeKey, writeJSON } from '../lib/storage'

/* ═══════════════════════════════════════════════════════════════
   Progreso persistente en LocalStorage.
   ═══════════════════════════════════════════════════════════════ */

export interface ChapterProgress {
  /** Última escena vista. */
  scene: number
  /** Escena más avanzada alcanzada. */
  furthest: number
  total: number
  completed: boolean
  updatedAt: number
}

export interface ProgressState {
  version: 1
  lastChapterId: string | null
  chapters: Record<string, ChapterProgress>
  /** Respuestas de cuestionarios: id → índice elegido. */
  quiz: Record<string, number>
  /** Logros desbloqueados: id → fecha (ms). Opcional por compatibilidad con guardados antiguos. */
  achievements?: Record<string, number>
  /** Puntuaciones de evaluaciones: id → mejor resultado. Opcional (guardados antiguos). */
  scores?: Record<string, { score: number; max: number }>
}

const EMPTY: ProgressState = { version: 1, lastChapterId: null, chapters: {}, quiz: {} }

export const progress = createStore<ProgressState>(readJSON('progress', EMPTY))

progress.subscribe(() => writeJSON('progress', progress.get()))

export function saveScene(chapterId: string, scene: number, total: number) {
  progress.set((p) => {
    const prev = p.chapters[chapterId]
    const furthest = Math.max(prev?.furthest ?? 0, scene)
    return {
      lastChapterId: chapterId,
      chapters: {
        ...p.chapters,
        [chapterId]: {
          scene,
          furthest,
          total,
          completed: prev?.completed ?? false,
          updatedAt: Date.now(),
        },
      },
    }
  })
}

export function markCompleted(chapterId: string, total: number) {
  progress.set((p) => ({
    chapters: {
      ...p.chapters,
      [chapterId]: {
        scene: 0,
        furthest: total - 1,
        total,
        completed: true,
        updatedAt: Date.now(),
      },
    },
  }))
}

export function saveQuizAnswer(quizId: string, option: number) {
  progress.set((p) => ({ quiz: { ...p.quiz, [quizId]: option } }))
}

/** Registra un logro. Devuelve `true` solo la primera vez. */
export function saveAchievement(id: string): boolean {
  if (progress.get().achievements?.[id]) return false
  progress.set((p) => ({ achievements: { ...p.achievements, [id]: Date.now() } }))
  return true
}

/** Guarda la puntuación de una evaluación (se conserva la mejor). */
export function saveScore(id: string, score: number, max: number) {
  progress.set((p) => {
    const prev = p.scores?.[id]
    if (prev && prev.score >= score) return {}
    return { scores: { ...p.scores, [id]: { score, max } } }
  })
}

export function resetProgress() {
  removeKey('progress')
  progress.set({ ...EMPTY, chapters: {}, quiz: {} })
}

/** Porcentaje 0–1 de un capítulo. */
export function chapterRatio(state: ProgressState, chapterId: string): number {
  const c = state.chapters[chapterId]
  if (!c) return 0
  if (c.completed) return 1
  return c.total > 0 ? (c.furthest + 1) / c.total : 0
}

/** Porcentaje 0–1 global (capítulos oficiales, sin el prólogo). */
export function overallRatio(state: ProgressState, chapterIds: string[]): number {
  const sum = chapterIds.reduce((acc, id) => acc + (state.chapters[id]?.completed ? 1 : 0), 0)
  return sum / TOTAL_CHAPTERS
}
