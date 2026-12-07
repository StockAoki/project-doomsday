import type { GemId } from '../c03/gemData'

/* ═══════════════════════════════════════════════════════════════
   Datos compartidos del Capítulo 05 (Infinity War).
   Los estados son NARRATIVOS: describen la situación tras el chasquido
   dentro de la historia. No tocan el progreso ni los logros guardados.
   Retrato opcional: images/acto-1/c05/cast/<id>.jpg (ver ASSETS.md).
   ═══════════════════════════════════════════════════════════════ */

export type Fate = 'vanished' | 'survivor' | 'dead-before'

export interface CastMember {
  id: string
  name: string
  mono: string
  color: string
  fate: Fate
  /** Para los fallecidos antes del chasquido: cómo murieron. */
  note?: string
}

export const CAST: CastMember[] = [
  // Desaparecidos por el chasquido
  { id: 'spider', name: 'Spider-Man', mono: 'SM', color: '#E33B3B', fate: 'vanished' },
  { id: 'strange', name: 'Doctor Strange', mono: 'DS', color: '#2FE07A', fate: 'vanished' },
  { id: 'panther', name: 'Black Panther', mono: 'BP', color: '#9B6BFF', fate: 'vanished' },
  { id: 'wanda', name: 'Wanda', mono: 'SW', color: '#E0315C', fate: 'vanished' },
  { id: 'bucky', name: 'Bucky', mono: 'WS', color: '#8FA3B8', fate: 'vanished' },
  { id: 'falcon', name: 'Falcon', mono: 'FA', color: '#C24A3A', fate: 'vanished' },
  { id: 'star-lord', name: 'Star-Lord', mono: 'SL', color: '#E0703A', fate: 'vanished' },
  { id: 'drax', name: 'Drax', mono: 'DX', color: '#C8483F', fate: 'vanished' },
  { id: 'mantis', name: 'Mantis', mono: 'MA', color: '#7FD48A', fate: 'vanished' },
  { id: 'groot', name: 'Groot', mono: 'GR', color: '#7FB55A', fate: 'vanished' },
  { id: 'fury', name: 'Nick Fury', mono: 'NF', color: '#9AA3AD', fate: 'vanished' },
  { id: 'hill', name: 'Maria Hill', mono: 'MH', color: '#9AA3AD', fate: 'vanished' },
  // Supervivientes
  { id: 'iron-man', name: 'Iron Man', mono: 'IM', color: '#E0A42B', fate: 'survivor' },
  { id: 'cap', name: 'Capitán América', mono: 'CA', color: '#4F86FF', fate: 'survivor' },
  { id: 'thor', name: 'Thor', mono: 'TH', color: '#9FD3FF', fate: 'survivor' },
  { id: 'hulk', name: 'Hulk', mono: 'HK', color: '#7CFF4F', fate: 'survivor' },
  { id: 'widow', name: 'Black Widow', mono: 'BW', color: '#FF5A5F', fate: 'survivor' },
  { id: 'hawkeye', name: 'Hawkeye', mono: 'HE', color: '#B48CFF', fate: 'survivor' },
  { id: 'war-machine', name: 'War Machine', mono: 'WM', color: '#9AA3AD', fate: 'survivor' },
  { id: 'rocket', name: 'Rocket', mono: 'RO', color: '#C79A5A', fate: 'survivor' },
  { id: 'nebula', name: 'Nebula', mono: 'NE', color: '#5A8AD4', fate: 'survivor' },
  { id: 'ant-man', name: 'Ant-Man', mono: 'AM', color: '#E0503A', fate: 'survivor' },
  // Fallecidos ANTES del chasquido (no son víctimas del chasquido)
  { id: 'loki', name: 'Loki', mono: 'LO', color: '#4FB86A', fate: 'dead-before', note: 'Asesinado por Thanos en la nave asgardiana.' },
  { id: 'heimdall', name: 'Heimdall', mono: 'HD', color: '#D9B45A', fate: 'dead-before', note: 'Asesinado tras enviar a Hulk a la Tierra.' },
  { id: 'gamora', name: 'Gamora', mono: 'GA', color: '#4FD18B', fate: 'dead-before', note: 'Sacrificada en Vormir por la Gema del Alma.' },
  { id: 'vision', name: 'Vision', mono: 'VI', color: '#E0436B', fate: 'dead-before', note: 'Thanos le arrancó la Gema de la Mente.' },
]

export const CAST_BY_ID = Object.fromEntries(CAST.map((c) => [c.id, c])) as Record<string, CastMember>

/** Orden en que Thanos consigue las gemas en Infinity War. */
export const GEM_ORDER: GemId[] = ['poder', 'espacio', 'realidad', 'alma', 'tiempo', 'mente']

/** Gemas en el guantelete tras las primeras `n` adquisiciones. */
export const gemsUpTo = (n: number) => GEM_ORDER.slice(0, n)

export const THANOS = { violet: '#7A3FD1', gold: '#E0B44A', deep: '#1a0b2e' }
export const VIOLET_GOLD = { primary: '#5B2A86', secondary: '#12061F', accent: '#F2C14E', glow: '#9B5CFF', base: '#05020A' }
