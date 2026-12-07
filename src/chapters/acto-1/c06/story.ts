import { ACHIEVEMENTS } from '../../../engine/achievements'
import type { ProgressState } from '../../../engine/progress'
import { createStore } from '../../../lib/createStore'
import { readJSON, writeJSON } from '../../../lib/storage'
import type { GemId } from '../c03/gemData'
import type { C04Decisions } from '../c04/decisions'

/* ═══════════════════════════════════════════════════════════════
   Datos compartidos del Capítulo 06 (Endgame).
   ═══════════════════════════════════════════════════════════════ */

/**
 * Referencias narrativas guardadas en LocalStorage (doomsday:c06).
 * `lokiBranchSeenAt`: cuándo vio Fio la fuga del Loki de 2012. El capítulo
 * de la TVA (Acto II) podrá recuperar esta escena a partir de aquí.
 */
export interface C06Story {
  lokiBranchSeenAt: number | null
  lokiBranchScene: { chapter: 'c06'; scene: 'nueva-york-2012' } | null
}

export const story = createStore<C06Story>(readJSON('c06', { lokiBranchSeenAt: null, lokiBranchScene: null }))
story.subscribe(() => writeJSON('c06', story.get()))

export function markLokiBranch() {
  if (story.get().lokiBranchSeenAt) return
  story.set({ lokiBranchSeenAt: Date.now(), lokiBranchScene: { chapter: 'c06', scene: 'nueva-york-2012' } })
}

/** Gemas recuperadas por el atraco temporal al final de cada misión. */
export const HEIST: Record<string, GemId[]> = {
  plan: [],
  ny: ['mente', 'tiempo'],
  lehigh: ['mente', 'tiempo', 'espacio'],
  asgard: ['mente', 'tiempo', 'espacio', 'realidad'],
  morag: ['mente', 'tiempo', 'espacio', 'realidad', 'poder'],
  vormir: ['mente', 'tiempo', 'espacio', 'realidad', 'poder', 'alma'],
}

/** No regresan con el chasquido de Hulk (murieron, no fueron desintegrados). */
export const NOT_RESTORED = [
  { id: 'natasha', name: 'Natasha Romanoff', mono: 'BW', color: '#FF5A5F', note: 'Se sacrificó en Vormir en 2023.' },
  { id: 'vision', name: 'Vision', mono: 'VI', color: '#E0436B', note: 'Thanos le arrancó la Gema de la Mente.' },
  { id: 'loki', name: 'Loki (Infinity War)', mono: 'LO', color: '#4FB86A', note: 'Asesinado por Thanos en la nave asgardiana.' },
  { id: 'gamora', name: 'Gamora (2018)', mono: 'GA', color: '#4FD18B', note: 'Sacrificada en Vormir en Infinity War.' },
  { id: 'heimdall', name: 'Heimdall', mono: 'HD', color: '#D9B45A', note: 'Asesinado por Thanos.' },
]

/* ───────────── Estadísticas reales del Acto I (escena 25) ───────────── */

export const ACT1 = ['c01', 'c02', 'c03', 'c04', 'c05', 'c06'] as const

/** Personajes presentados en cada capítulo (para contar los descubiertos). */
const CHARACTERS: Record<string, string[]> = {
  c01: ['Iron Man', 'Capitán América', 'Thor', 'Hulk', 'Black Widow', 'Hawkeye', 'Nick Fury', 'Loki', 'Peggy Carter', 'Red Skull', 'Bucky Barnes'],
  c02: ['Phil Coulson', 'Thanos'],
  c03: ['Star-Lord', 'Gamora', 'Drax', 'Rocket', 'Groot', 'Ronan', 'Doctor Strange', 'Wanda Maximoff', 'Pietro Maximoff', 'Vision', 'Jane Foster', 'Malekith', 'El Coleccionista'],
  c04: ['Ultrón', 'Falcon', 'War Machine', 'Black Panther', 'Spider-Man', 'Ant-Man', 'Helmut Zemo', 'J.A.R.V.I.S.'],
  c05: ['Hela', 'Heimdall', 'Nebula', 'Mantis', 'Wong', 'Eitri', 'Shuri', 'Ebony Maw', 'Cull Obsidian', 'Proxima Midnight', 'Corvus Glaive', 'Maria Hill'],
  c06: ['Captain Marvel', 'Hope van Dyne', 'Hank Pym', 'Janet van Dyne', 'Pepper Potts', 'Morgan Stark', 'La Anciana', 'Frigga', 'Howard Stark', 'Valkyrie'],
}

const QUIZ_KEYS: Record<string, { id: string; answer: number }[]> = {
  c01: [
    { id: 'c01-q1', answer: 1 },
    { id: 'c01-q2', answer: 2 },
    { id: 'c01-q3', answer: 3 },
    { id: 'c01-q4', answer: 0 },
  ],
  c02: [
    { id: 'c02-q1', answer: 1 },
    { id: 'c02-q2', answer: 2 },
    { id: 'c02-q3', answer: 0 },
    { id: 'c02-q4', answer: 3 },
    { id: 'c02-q5', answer: 1 },
  ],
}

export interface ScoreLine {
  label: string
  score: number
  max: number
}

/** Solo devuelve evaluaciones con resultado realmente guardado. */
export function collectScores(p: ProgressState, d: C04Decisions): ScoreLine[] {
  const out: ScoreLine[] = []
  for (const [ch, keys] of Object.entries(QUIZ_KEYS)) {
    const answered = keys.filter((k) => (p.quiz[k.id] ?? -1) >= 0)
    if (answered.length) out.push({ label: `Capítulo ${ch.slice(1)} · cuestionario`, score: answered.filter((k) => p.quiz[k.id] === k.answer).length, max: keys.length })
  }
  const s = p.scores ?? {}
  if (s['c03-gemas']) out.push({ label: 'Capítulo 03 · Gemas del Infinito', ...s['c03-gemas'] })
  if (d.quizScore !== null) out.push({ label: 'Capítulo 04 · cuestionario', score: d.quizScore, max: 5 })
  if (d.sortScore !== null) out.push({ label: 'Capítulo 04 · equipos', score: d.sortScore, max: 12 })
  if (s['c05-infinity']) out.push({ label: 'Capítulo 05 · Infinity War', ...s['c05-infinity'] })
  if (s['c06-final']) out.push({ label: 'Capítulo 06 · evaluación final', ...s['c06-final'] })
  return out
}

export function discoveredCharacters(p: ProgressState, includeCurrent = 'c06'): number {
  const set = new Set<string>()
  for (const ch of ACT1) {
    if (p.chapters[ch]?.completed || ch === includeCurrent) CHARACTERS[ch].forEach((c) => set.add(c))
  }
  return set.size
}

export function earnedAchievements(p: ProgressState) {
  return Object.keys(p.achievements ?? {})
    .map((id) => ACHIEVEMENTS[id])
    .filter(Boolean)
}
