import { ACTS, CHAPTER_ORDER, TOTAL_CHAPTERS } from '../../../data/acts'
import { ACHIEVEMENTS } from '../../../engine/achievements'
import type { ProgressState } from '../../../engine/progress'
import { readJSON } from '../../../lib/storage'

/* ═══════════════════════════════════════════════════════════════
   Estadísticas REALES de toda la experiencia (Capítulo 20).
   Todo se calcula a partir de LocalStorage (doomsday:progress y las
   conexiones de cada capítulo). Si algo no se registró, no se
   muestra: no hay tiempos ni cifras inventadas.
   ═══════════════════════════════════════════════════════════════ */

export const FINAL_ACHIEVEMENT = 'guardiana-multiverso-doomsday'

/** Capítulo que desbloquea cada logro (verificado en el código de cada capítulo). */
export const ACHIEVEMENT_CHAPTER: Record<string, string> = {
  'iniciativa-avengers': 'c02',
  'guantelete-infinito': 'c03',
  'guardiana-gemas': 'c03',
  'guerra-civil': 'c04',
  'superviviente-infinity-war': 'c05',
  'avenger-honoraria': 'c06',
  'guardiana-legado': 'c07',
  'agente-temporal': 'c08',
  'exploradora-multiverso': 'c09',
  'protectora-lineas': 'c10',
  'superviviente-vacio': 'c11',
  'guardiana-multiverso': 'c11',
  'reclutadora-avengers': 'c12',
  'guardiana-dos-reinos': 'c13',
  'miembro-nuevos-avengers': 'c14',
  'defensora-tierra-616': 'c14',
  'agente-honoraria-xmen': 'c15',
  'exploradora-tierra-828': 'c16',
  'viajera-entre-universos': 'c16',
  'especialista-doctor-doom': 'c17',
  'guardiana-legado-capitan-america': 'c18',
  'superviviente-secret-wars': 'c19',
  [FINAL_ACHIEVEMENT]: 'c20',
}

export const SCORE_LABELS: Record<string, string> = {
  'c03-gemas': 'Cap. 03 · Las Gemas del Infinito',
  'c05-infinity': 'Cap. 05 · Infinity War',
  'c06-final': 'Cap. 06 · Evaluación del Acto I',
  'c07-quiz': 'Cap. 07 · El mundo después de Endgame',
  'c08-tva': 'Cap. 08 · Agente de la TVA',
  'c09-multiverso': 'Cap. 09 · Las primeras consecuencias',
  'c10-telar': 'Cap. 10 · El Telar Temporal',
  'c11-vacio': 'Cap. 11 · El Vacío',
  'c11-acto2': 'Cap. 11 · Evaluación del Acto II',
  'c12-avengers': 'Cap. 12 · La nueva generación',
  'c13-reinos': 'Cap. 13 · Wakanda y Talokan',
  'c14-thunderbolts': 'Cap. 14 · Thunderbolts*',
  'c14-acto3': 'Cap. 14 · Evaluación del Acto III',
  'c15-xmen': 'Cap. 15 · Los X-Men',
  'c16-ff': 'Cap. 16 · Los Cuatro Fantásticos',
  'c16-acto4': 'Cap. 16 · Evaluación del Acto IV',
  'c17-doom': 'Cap. 17 · Doctor Doom',
  'c18-legado': 'Cap. 18 · El legado del Capitán América',
  'c19-secret-wars': 'Cap. 19 · Secret Wars',
  'c20-clasificacion': 'Cap. 20 · Confirmado, pendiente o teoría',
  'c20-final-completa': 'Cap. 20 · Evaluación final completa',
  'c20-final-rapida': 'Cap. 20 · Evaluación final rápida',
}

/** Capítulos obligatorios para el certificado y el logro final (todos los capítulos narrativos). */
export const REQUIRED_CHAPTERS = CHAPTER_ORDER

export function chapterStats(p: ProgressState) {
  const done = CHAPTER_ORDER.filter((id) => p.chapters[id]?.completed)
  const acts = ACTS.map((a) => {
    const ids = a.chapters.map((c) => c.id)
    const n = ids.filter((id) => p.chapters[id]?.completed).length
    return { id: a.id, numeral: a.numeral, title: a.title, total: ids.length, done: n, complete: n === ids.length }
  })
  return {
    completed: done.length,
    total: TOTAL_CHAPTERS,
    ratio: done.length / TOTAL_CHAPTERS,
    acts,
    actsDone: acts.filter((a) => a.complete).length,
    missing: CHAPTER_ORDER.filter((id) => !p.chapters[id]?.completed),
  }
}

export function achievementStats(p: ProgressState) {
  const got = p.achievements ?? {}
  const all = Object.values(ACHIEVEMENTS).map((a) => ({ ...a, chapter: ACHIEVEMENT_CHAPTER[a.id] ?? '', at: got[a.id] ?? null }))
  return { all, unlocked: all.filter((a) => a.at).length, total: all.length }
}

export function scoreStats(p: ProgressState) {
  const s = p.scores ?? {}
  return Object.entries(SCORE_LABELS)
    .filter(([id]) => s[id])
    .map(([id, label]) => ({ id, label, score: s[id].score, max: s[id].max }))
}

/** Decisiones narrativas guardadas en capítulos anteriores (solo las registradas). */
export function decisionStats(): { chapter: string; label: string; value: string }[] {
  const out: { chapter: string; label: string; value: string }[] = []
  const c04 = readJSON<{ accords?: string | null; finalSide?: string | null }>('c04', {})
  if (c04.accords) out.push({ chapter: 'c04', label: 'Acuerdos de Sokovia', value: c04.accords === 'firmar' ? 'Firmaste' : 'No firmaste' })
  if (c04.finalSide) out.push({ chapter: 'c04', label: 'Bando en Civil War', value: c04.finalSide === 'iron' ? 'Iron Man' : 'Capitán América' })
  const c08 = readJSON<{ decision?: string | null }>('c08', {})
  if (c08.decision) out.push({ chapter: 'c08', label: 'La Ciudadela', value: c08.decision === 'A' ? 'Matarlo y liberar las ramas' : 'Ocupar su lugar' })
  const c10 = readJSON<{ reflection?: string | null }>('c10', {})
  if (c10.reflection) out.push({ chapter: 'c10', label: 'Revisión de la decisión de la Ciudadela', value: c10.reflection === 'keep' ? 'Mantienes tu postura' : 'Ahora cambiarías' })
  const c13 = readJSON<{ choice?: string | null }>('c13', {})
  if (c13.choice) out.push({ chapter: 'c13', label: 'Venganza o paz', value: c13.choice === 'peace' ? 'Paz' : 'Venganza' })
  const c14 = readJSON<{ teamView?: string | null }>('c14', {})
  if (c14.teamView) out.push({ chapter: 'c14', label: 'Equipo preferido', value: c14.teamView === 'sam' ? 'El de Sam' : c14.teamView === 'new' ? 'Los New Avengers' : 'Los dos' })
  const c15 = readJSON<{ view?: string | null }>('c15', {})
  if (c15.view) out.push({ chapter: 'c15', label: 'Mutantes y humanos', value: c15.view === 'coexist' ? 'Convivencia' : c15.view === 'protect' ? 'Enfrentarse para protegerse' : 'Las dos ideas' })
  const c17 = readJSON<{ view?: string | null }>('c17', {})
  if (c17.view) out.push({ chapter: 'c17', label: '¿Proteger a las personas quitándoles la libertad?', value: { no: 'No', depende: 'Depende', si: 'Sí', nose: 'No lo sé' }[c17.view] ?? c17.view })
  const c19 = readJSON<{ dilemma?: string | null }>('c19', {})
  if (c19.dilemma) out.push({ chapter: 'c19', label: 'El dilema de los Illuminati', value: { nunca: 'Nunca', depende: 'Depende', nose: 'No lo sé', 'prefiero-no': 'Prefiero no responder' }[c19.dilemma] ?? c19.dilemma })
  return out
}

/** Equipo ideal del Capítulo 12 (ids de RECRUITS), si existe. */
export const c12Team = () => readJSON<{ team?: string[] }>('c12', {}).team ?? []

export const fmtDate = (ms: number) => new Date(ms).toLocaleDateString('es-CR', { day: 'numeric', month: 'long', year: 'numeric' })
