import type { ProgressState } from '../../../engine/progress'
import { type C12State, CAST, RECRUIT_BY_ID } from '../c12/data12'
import { type C13State, CAST13 } from '../c13/data13'
import { type C14State, CAST14 } from './data14'

/* ═══════════════════════════════════════════════════════════════
   Estadísticas REALES del Acto III (escena 29 del Capítulo 14).
   Todo sale de LocalStorage; si algo no se registró, se dice.
   ═══════════════════════════════════════════════════════════════ */

export const ACT3 = ['c12', 'c13', 'c14'] as const

const NAMES: Record<string, string[]> = {
  c12: Object.values(CAST).map((p) => p.name),
  c13: Object.values(CAST13).map((p) => p.name),
  c14: Object.values(CAST14).map((p) => p.name),
}

/** Personajes presentados en los capítulos completados (sin repetir). */
export function act3Characters(p: ProgressState, current = 'c14'): number {
  const set = new Set<string>()
  for (const ch of ACT3) if (p.chapters[ch]?.completed || ch === current) NAMES[ch].forEach((n) => set.add(n.split(' / ')[0].split(' (')[0]))
  return set.size
}

const SCORE_LABELS: [string, string][] = [
  ['c12-avengers', 'Capítulo 12 · la nueva generación'],
  ['c13-reinos', 'Capítulo 13 · Wakanda y Talokan'],
  ['c14-thunderbolts', 'Capítulo 14 · los nuevos Avengers'],
  ['c14-acto3', 'Evaluación final del Acto III'],
]

export function act3Scores(p: ProgressState) {
  const s = p.scores ?? {}
  return SCORE_LABELS.filter(([id]) => s[id]).map(([id, label]) => ({ label, ...s[id] }))
}

/** Decisiones y reflexiones guardadas en el Acto III (opiniones personales, no oficiales). */
export function act3Decisions(s12: C12State, s13: C13State, s14: C14State): { k: string; v: string | null }[] {
  const team = s12.team.map((id) => RECRUIT_BY_ID[id]?.who.name.split(' / ')[0]).filter(Boolean)
  return [
    { k: 'Equipo ideal (Capítulo 12)', v: team.length ? team.join(', ') : null },
    { k: 'Reflexión de Shuri (Capítulo 13)', v: s13.choice === 'peace' ? 'Paz' : s13.choice === 'vengeance' ? 'Venganza' : null },
    { k: 'Los dos equipos (Capítulo 14)', v: s14.teamView === 'sam' ? 'El de Sam' : s14.teamView === 'new' ? 'Los New Avengers' : s14.teamView === 'both' ? 'Los dos' : null },
  ]
}
