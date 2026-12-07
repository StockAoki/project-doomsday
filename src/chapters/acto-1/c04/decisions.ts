import { createStore } from '../../../lib/createStore'
import { readJSON, writeJSON } from '../../../lib/storage'

/* ═══════════════════════════════════════════════════════════════
   Decisiones de Fio en el Capítulo 04 (LocalStorage: doomsday:c04).
   · accords   → escena 8 (firmar o no los Acuerdos de Sokovia)
   · pick      → escena 11 (personaje elegido en la selección de equipos)
   · finalSide → escena 15 (¿sigue en el mismo lado?)
   ═══════════════════════════════════════════════════════════════ */

export type Side = 'iron' | 'cap'

export interface C04Decisions {
  /** 'firmar' = de acuerdo con la supervisión (lado de Tony). */
  accords: 'firmar' | 'no-firmar' | null
  /** Firma dibujada (trazo SVG) si firmó. */
  signature: string | null
  pick: string | null
  finalSide: Side | null
  changedMind: boolean | null
  quizScore: number | null
  sortScore: number | null
}

const EMPTY: C04Decisions = { accords: null, signature: null, pick: null, finalSide: null, changedMind: null, quizScore: null, sortScore: null }

export const decisions = createStore<C04Decisions>(readJSON('c04', EMPTY))
decisions.subscribe(() => writeJSON('c04', decisions.get()))

/** Lado que corresponde a la decisión sobre los Acuerdos. */
export function accordsSide(d: C04Decisions): Side | null {
  if (d.accords === 'firmar') return 'iron'
  if (d.accords === 'no-firmar') return 'cap'
  return null
}

export const SIDE_LABEL: Record<Side, string> = { iron: 'Team Iron Man', cap: 'Team Cap' }
export const SIDE_COLOR: Record<Side, string> = { iron: '#E0503A', cap: '#4F86FF' }
