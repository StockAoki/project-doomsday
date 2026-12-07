/* Módulos del DoomsdayCommandCenter (Capítulo 20). */

export type CommandModule = 'teams' | 'roster' | 'universes' | 'threats' | 'events' | 'trailers' | 'mysteries' | 'exam'

export const COMMAND_MODULES: { id: CommandModule; label: string; code: string }[] = [
  { id: 'teams', label: 'Equipos', code: 'EQP' },
  { id: 'roster', label: 'Personajes', code: 'PRS' },
  { id: 'universes', label: 'Universos', code: 'UNV' },
  { id: 'threats', label: 'Amenazas', code: 'AMZ' },
  { id: 'events', label: 'Acontecimientos', code: 'ACN' },
  { id: 'trailers', label: 'Avances oficiales', code: 'AVN' },
  { id: 'mysteries', label: 'Misterios pendientes', code: 'MST' },
  { id: 'exam', label: 'Evaluación final', code: 'EVL' },
]
