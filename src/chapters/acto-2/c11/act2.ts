import type { ProgressState } from '../../../engine/progress'
import { PEOPLE } from '../c07/data07'
import { CAST as CAST08, type C08File, VOID_LOKIS } from '../c08/data08'
import { CAST as CAST09, PETERS } from '../c09/data09'
import { type C10State, CAST as CAST10 } from '../c10/data10'
import { type C11State, CAST as CAST11, WOLVERINES } from './data11'

/* ═══════════════════════════════════════════════════════════════
   Estadísticas REALES del Acto II (escena 30). Todo sale de lo que
   está guardado en LocalStorage; si algo no se registró, se dice.
   ═══════════════════════════════════════════════════════════════ */

export const ACT2 = ['c07', 'c08', 'c09', 'c10', 'c11'] as const

const NAMES: Record<string, string[]> = {
  c07: Object.values(PEOPLE).map((p) => p.name),
  c08: Object.values(CAST08).map((p) => p.name),
  c09: Object.values(CAST09).map((p) => p.name),
  c10: Object.values(CAST10).map((p) => p.name),
  c11: Object.values(CAST11).map((p) => p.name),
}

/** Personajes presentados en los capítulos completados (sin repetir nombres). */
export function act2Characters(p: ProgressState, current = 'c11'): number {
  const set = new Set<string>()
  for (const ch of ACT2) if (p.chapters[ch]?.completed || ch === current) NAMES[ch].forEach((n) => set.add(n.split(' (')[0]))
  return set.size
}

/** Variantes: las que Fio abrió en este capítulo + las presentadas en capítulos completados. */
export function act2Variants(p: ProgressState, s11: C11State) {
  const opened = s11.wolverinesSeen.length + s11.deadpoolsSeen.length
  const presented = (p.chapters.c08?.completed ? VOID_LOKIS.length : 0) + (p.chapters.c09?.completed ? PETERS.length : 0)
  return { opened, presented, total: opened + presented }
}

const SCORE_LABELS: [string, string][] = [
  ['c07-quiz', 'Capítulo 07 · repaso'],
  ['c08-tva', 'Capítulo 08 · examen de la TVA'],
  ['c09-multiverso', 'Capítulo 09 · evaluación multiversal'],
  ['c10-telar', 'Capítulo 10 · evaluación temporal'],
  ['c11-vacio', 'Capítulo 11 · evaluación multiversal'],
  ['c11-acto2', 'Evaluación final del Acto II'],
]

export function act2Scores(p: ProgressState) {
  const s = p.scores ?? {}
  return SCORE_LABELS.filter(([id]) => s[id]).map(([id, label]) => ({ label, ...s[id] }))
}

/** Decisiones guardadas en el Acto II. */
export function act2Decisions(f08: C08File, s10: C10State, s11: C11State): { k: string; v: string | null }[] {
  const pick = s11.wolverinePick ? (WOLVERINES.find((w) => w.id === s11.wolverinePick)?.name ?? null) : null
  return [
    { k: 'En la Ciudadela (Capítulo 08)', v: f08.decision === 'A' ? 'Matar a Aquel que Permanece' : f08.decision === 'B' ? 'Ocupar su lugar' : null },
    { k: 'Al repensarlo (Capítulo 10)', v: s10.reflection === 'keep' ? 'Mantuvo su decisión' : s10.reflection === 'change' ? 'Cambió de opinión' : null },
    { k: 'Wolverine reclutado (Capítulo 11)', v: pick },
  ]
}
