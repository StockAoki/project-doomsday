import { createStore } from '../lib/createStore'
import { audio } from './audio'
import { saveAchievement } from './progress'

/* ═══════════════════════════════════════════════════════════════
   Logros de la presentación.
   Se guardan en el progreso (LocalStorage) y muestran un aviso
   global (AchievementToast) la primera vez que se desbloquean.
   ═══════════════════════════════════════════════════════════════ */

export interface Achievement {
  id: string
  title: string
  detail: string
}

export const ACHIEVEMENTS: Record<string, Achievement> = {
  'iniciativa-avengers': {
    id: 'iniciativa-avengers',
    title: 'Iniciativa Avengers completada',
    detail: 'Seis héroes. Un equipo.',
  },
  'guantelete-infinito': {
    id: 'guantelete-infinito',
    title: 'Colección del Infinito completa',
    detail: 'Seis gemas en su engaste.',
  },
  'guardiana-gemas': {
    id: 'guardiana-gemas',
    title: 'Guardiana de las Gemas del Infinito',
    detail: 'Archivo cósmico superado.',
  },
  'guerra-civil': {
    id: 'guerra-civil',
    title: 'Testigo de la Guerra Civil',
    detail: 'Conoces los dos bandos.',
  },
  'superviviente-infinity-war': {
    id: 'superviviente-infinity-war',
    title: 'Superviviente de Infinity War',
    detail: 'Recuerdas lo que se perdió.',
  },
  'avenger-honoraria': {
    id: 'avenger-honoraria',
    title: 'Avenger honoraria',
    detail: 'Saga del Infinito completada.',
  },
  'guardiana-legado': {
    id: 'guardiana-legado',
    title: 'Guardiana del legado',
    detail: 'Conoces a la nueva generación.',
  },
  'agente-temporal': {
    id: 'agente-temporal',
    title: 'Agente temporal certificada',
    detail: 'Acceso multiversal autorizado.',
  },
  'exploradora-multiverso': {
    id: 'exploradora-multiverso',
    title: 'Exploradora del multiverso',
    detail: 'Sabes qué es una incursión.',
  },
  'protectora-lineas': {
    id: 'protectora-lineas',
    title: 'Protectora de las líneas temporales',
    detail: 'Entiendes el sacrificio de Loki.',
  },
  'superviviente-vacio': {
    id: 'superviviente-vacio',
    title: 'Superviviente del Vacío',
    detail: 'Distingues cada amenaza multiversal.',
  },
  'guardiana-multiverso': {
    id: 'guardiana-multiverso',
    title: 'Guardiana del multiverso',
    detail: 'Saga del Multiverso completada.',
  },
  'reclutadora-avengers': {
    id: 'reclutadora-avengers',
    title: 'Reclutadora de los Avengers',
    detail: 'Conoces a la nueva generación de héroes.',
  },
  'guardiana-dos-reinos': {
    id: 'guardiana-dos-reinos',
    title: 'Guardiana de los dos reinos',
    detail: 'Conoces Wakanda y Talokan.',
  },
  'miembro-nuevos-avengers': {
    id: 'miembro-nuevos-avengers',
    title: 'Miembro honoraria de los Nuevos Avengers',
    detail: 'Nadie lucha sola contra la oscuridad.',
  },
  'defensora-tierra-616': {
    id: 'defensora-tierra-616',
    title: 'Defensora de Tierra-616',
    detail: 'La nueva generación de héroes completada.',
  },
  'agente-honoraria-xmen': {
    id: 'agente-honoraria-xmen',
    title: 'Agente honoraria de los X-Men',
    detail: 'Conoces el universo mutante.',
  },
  'exploradora-tierra-828': {
    id: 'exploradora-tierra-828',
    title: 'Exploradora de Tierra-828',
    detail: 'Conoces a la familia más extraordinaria de otro universo.',
  },
  'viajera-entre-universos': {
    id: 'viajera-entre-universos',
    title: 'Viajera entre universos',
    detail: 'Exploración multiversal completada.',
  },
  'especialista-doctor-doom': {
    id: 'especialista-doctor-doom',
    title: 'Especialista en Doctor Doom',
    detail: 'Conoces los archivos secretos de Latveria.',
  },
  'guardiana-legado-capitan-america': {
    id: 'guardiana-legado-capitan-america',
    title: 'Guardiana del legado del Capitán América',
    detail: 'Sigues la historia de Steve Rogers desde 1943 hasta Doomsday.',
  },
  'superviviente-secret-wars': {
    id: 'superviviente-secret-wars',
    title: 'Superviviente de Secret Wars',
    detail: 'Sobreviviste a la incursión final y conoces la historia de Battleworld.',
  },
  'guardiana-multiverso-doomsday': {
    id: 'guardiana-multiverso-doomsday',
    title: 'Guardiana del Multiverso — Doomsday Edition',
    detail: 'Completaste los diecinueve capítulos y la evaluación final. Estás lista para Doomsday.',
  },
}

/** Último logro desbloqueado (para el aviso en pantalla). */
export const achievementToast = createStore<{ current: Achievement | null; key: number }>({ current: null, key: 0 })

/**
 * Desbloquea un logro. Devuelve `true` si es nuevo.
 * Con `replay` muestra el aviso aunque ya estuviera desbloqueado.
 */
export function unlockAchievement(id: string, { replay = false } = {}): boolean {
  const a = ACHIEVEMENTS[id]
  if (!a) return false
  const isNew = saveAchievement(id)
  if (isNew || replay) {
    achievementToast.set((s) => ({ current: a, key: s.key + 1 }))
    audio.sfx('unlock')
  }
  return isNew
}
