import { findChapterMeta } from '../../../data/acts'
import type { RosterEntry } from './rosterData'

/** Universo simplificado para el filtro del directorio. */
export const UNIVERSE_KEYS = ['Tierra-616', 'Tierra-828', 'TVA y final del tiempo', 'Por confirmar', 'Otras realidades'] as const

export function universeKey(e: RosterEntry): string {
  const u = e.universe
  if (u.startsWith('Tierra-616')) return 'Tierra-616'
  if (u.includes('828')) return 'Tierra-828'
  if (u.startsWith('TVA') || u.includes('final del tiempo')) return 'TVA y final del tiempo'
  if (u.startsWith('Por confirmar')) return 'Por confirmar'
  return 'Otras realidades'
}

export const chapterTag = (id: string) => `Capítulo ${id.replace('c', '')}`

export const CHAPTER_TITLE = (id: string) => findChapterMeta(id)?.meta.title ?? ''
