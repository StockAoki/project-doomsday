/* ═══════════════════════════════════════════════════════════════
   Emblemas del recorrido (Capítulo 20 y reutilizables).
   Diseños vectoriales ORIGINALES y simplificados de la
   presentación: no son logotipos oficiales.
   ═══════════════════════════════════════════════════════════════ */

export type EmblemId =
  | 'arc'
  | 'shield'
  | 'mjolnir'
  | 'gauntlet'
  | 'avengers'
  | 'tva'
  | 'tree'
  | 'panther'
  | 'talokan'
  | 'xmen'
  | 'ff'
  | 'doom'
  | 'newav'
  | 'rings'
  | 'battleworld'

export interface EmblemMeta {
  id: EmblemId
  label: string
  color: string
  /** Capítulo(s) donde se explicó. */
  chapter: string
}

export const EMBLEMS: Record<EmblemId, EmblemMeta> = {
  arc: { id: 'arc', label: 'Reactor ARC', color: '#7FE0FF', chapter: 'Cap. 01' },
  shield: { id: 'shield', label: 'Escudo del Capitán América', color: '#4A7AE8', chapter: 'Cap. 01 · 18' },
  mjolnir: { id: 'mjolnir', label: 'Mjolnir', color: '#C8D2E0', chapter: 'Cap. 01 · 18' },
  gauntlet: { id: 'gauntlet', label: 'Guantelete del Infinito', color: '#F2B53A', chapter: 'Cap. 03 · 05' },
  avengers: { id: 'avengers', label: 'Los Avengers', color: '#9FB8FF', chapter: 'Cap. 02' },
  tva: { id: 'tva', label: 'La TVA', color: '#FF8A2A', chapter: 'Cap. 08' },
  tree: { id: 'tree', label: 'Árbol multiversal', color: '#4FD88A', chapter: 'Cap. 10' },
  rings: { id: 'rings', label: 'Los diez anillos', color: '#7FB8FF', chapter: 'Cap. 12' },
  panther: { id: 'panther', label: 'Wakanda', color: '#9A7AE8', chapter: 'Cap. 13' },
  talokan: { id: 'talokan', label: 'Talokan', color: '#3AC8C8', chapter: 'Cap. 13' },
  newav: { id: 'newav', label: 'Los Nuevos Avengers', color: '#C8CED8', chapter: 'Cap. 14' },
  xmen: { id: 'xmen', label: 'Los X-Men', color: '#FFD23A', chapter: 'Cap. 15' },
  ff: { id: 'ff', label: 'Los Cuatro Fantásticos', color: '#6FC4FF', chapter: 'Cap. 16' },
  doom: { id: 'doom', label: 'Doctor Doom', color: '#2FBF6A', chapter: 'Cap. 17' },
  battleworld: { id: 'battleworld', label: 'Battleworld (cómics)', color: '#E8C878', chapter: 'Cap. 19' },
}

/** Secuencia de la escena de apertura del Capítulo 20. */
export const OPENING_EMBLEMS: EmblemId[] = ['arc', 'shield', 'mjolnir', 'gauntlet', 'avengers', 'tva', 'tree', 'panther', 'xmen', 'ff', 'doom']
