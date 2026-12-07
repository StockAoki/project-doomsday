import type { ProgressState } from '../../../engine/progress'
import { c15, CAST15, type C15State } from '../c15/data15'
import { CAST16, type C16State } from './data16'

/* ═══════════════════════════════════════════════════════════════
   Estadísticas REALES del Acto IV (escena 34 del Capítulo 16).
   Todo sale de LocalStorage; si algo no se registró, se dice.
   ═══════════════════════════════════════════════════════════════ */

export const ACT4 = ['c15', 'c16'] as const

const NAMES: Record<string, string[]> = {
  c15: Object.values(CAST15).map((p) => p.name),
  c16: Object.values(CAST16).map((p) => p.name),
}

/** Personajes presentados en los capítulos completados (sin repetir). */
export function act4Characters(p: ProgressState, current = 'c16'): number {
  const set = new Set<string>()
  for (const ch of ACT4) if (p.chapters[ch]?.completed || ch === current) NAMES[ch].forEach((n) => set.add(n.split(' / ')[0].split(' (')[0]))
  return set.size
}

const SCORE_LABELS: [string, string][] = [
  ['c15-xmen', 'Capítulo 15 · el universo de los X-Men'],
  ['c16-ff', 'Capítulo 16 · los Cuatro Fantásticos'],
  ['c16-acto4', 'Evaluación final del Acto IV'],
]

export function act4Scores(p: ProgressState) {
  const s = p.scores ?? {}
  return SCORE_LABELS.filter(([id]) => s[id]).map(([id, label]) => ({ label, ...s[id] }))
}

/** Realidades consultadas en los dos capítulos (sin repetir). */
export function act4Realities(s15: C15State, s16: C16State) {
  return new Set([...s15.realitiesSeen, ...s16.realitiesSeen]).size
}

export const act4View = (s15: C15State = c15.get()) => (s15.view === 'coexist' ? 'Convivencia' : s15.view === 'protect' ? 'Enfrentarse para protegerse' : s15.view === 'both' ? 'Las dos ideas' : null)
