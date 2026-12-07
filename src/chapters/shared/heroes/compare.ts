import type { SourceKind } from '../tva/tvaTheme'

/* ═══════════════════════════════════════════════════════════════
   Tipos de las piezas de comparación y archivo de héroes
   (shared/heroes). Archivo .ts aparte por Fast Refresh.
   ═══════════════════════════════════════════════════════════════ */

export interface CompareItem {
  id: string
  name: string
  sub?: string
  color: string
  /** Texto de cada fila (clave = `CompareRow.key`). */
  values: Record<string, string>
  src?: SourceKind
}

export interface CompareRow {
  key: string
  label: string
}

/** Expediente de personaje para `HeroArchive`. */
export interface HeroFile {
  id: string
  name: string
  alias?: string
  mono: string
  color: string
  identity: string
  powers: string
  gear: string
  history: string
  last: string
  mystery?: string
}

export const HERO_ROWS: CompareRow[] = [
  { key: 'identity', label: 'Identidad' },
  { key: 'powers', label: 'Poderes y habilidades' },
  { key: 'gear', label: 'Equipamiento' },
  { key: 'history', label: 'Historia relevante' },
  { key: 'last', label: 'Última situación conocida' },
  { key: 'mystery', label: 'Misterios pendientes' },
]

export const heroToItem = (h: HeroFile): CompareItem => ({
  id: h.id,
  name: h.name,
  sub: h.alias,
  color: h.color,
  values: { identity: h.identity, powers: h.powers, gear: h.gear, history: h.history, last: h.last, mystery: h.mystery ?? '—' },
})

/** Ficha genérica para `LoreArchive` (civilizaciones, recursos, personajes…). */
export interface LoreEntry {
  id: string
  name: string
  /** Categoría visible (Civilización, Recurso, Personaje…). */
  kind: string
  mono: string
  color: string
  fields: { label: string; text: string; highlight?: boolean }[]
}
