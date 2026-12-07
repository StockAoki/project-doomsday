/* ═══════════════════════════════════════════════════════════════
   Las seis Gemas del Infinito: datos compartidos por todas las
   escenas del Capítulo 03. (Archivo .ts aparte por Fast Refresh.)
   ═══════════════════════════════════════════════════════════════ */

export type GemId = 'espacio' | 'mente' | 'realidad' | 'poder' | 'tiempo' | 'alma'

export interface Gem {
  id: GemId
  /** Nombre corto ("Espacio"). */
  name: string
  /** Nombre completo ("Gema del Espacio"). */
  full: string
  /** Aspecto de la existencia que representa. */
  aspect: string
  /** Color principal, tono claro y tono profundo. */
  color: string
  light: string
  deep: string
  /** Mismo color en "r,g,b" para canvas. */
  rgb: string
  /** Recipiente o forma conocida. */
  vessel: string
  /** Poder en una frase. */
  power: string
  /** Escena del capítulo con su expediente completo. */
  scene: number
}

export const GEMS: Gem[] = [
  {
    id: 'espacio',
    name: 'Espacio',
    full: 'Gema del Espacio',
    aspect: 'El lugar donde existe todo',
    color: '#3D8BFF',
    light: '#BFE2FF',
    deep: '#0B2A7A',
    rgb: '61,139,255',
    vessel: 'El Teseracto',
    power: 'Abre portales entre dos puntos del universo.',
    scene: 3,
  },
  {
    id: 'mente',
    name: 'Mente',
    full: 'Gema de la Mente',
    aspect: 'El pensamiento y la conciencia',
    color: '#FFD23F',
    light: '#FFF4BF',
    deep: '#8A5A00',
    rgb: '255,210,63',
    vessel: 'El cetro de Loki',
    power: 'Controla y potencia las mentes.',
    scene: 4,
  },
  {
    id: 'realidad',
    name: 'Realidad',
    full: 'Gema de la Realidad',
    aspect: 'La materia y lo que es real',
    color: '#FF2E3A',
    light: '#FFC2C2',
    deep: '#6E0008',
    rgb: '255,46,58',
    vessel: 'El Éter',
    power: 'Altera la materia y la propia realidad.',
    scene: 5,
  },
  {
    id: 'poder',
    name: 'Poder',
    full: 'Gema del Poder',
    aspect: 'La energía y la fuerza',
    color: '#A23BFF',
    light: '#E4C7FF',
    deep: '#3A0A73',
    rgb: '162,59,255',
    vessel: 'El Orbe',
    power: 'Energía capaz de arrasar planetas.',
    scene: 6,
  },
  {
    id: 'tiempo',
    name: 'Tiempo',
    full: 'Gema del Tiempo',
    aspect: 'El pasado, el presente y el futuro',
    color: '#2FE07A',
    light: '#C8FFD9',
    deep: '#0A5A2A',
    rgb: '47,224,122',
    vessel: 'El Ojo de Agamotto',
    power: 'Adelanta, detiene o retrocede el tiempo.',
    scene: 7,
  },
  {
    id: 'alma',
    name: 'Alma',
    full: 'Gema del Alma',
    aspect: 'La esencia de la vida',
    color: '#FF8A1F',
    light: '#FFD9AE',
    deep: '#7A3300',
    rgb: '255,138,31',
    vessel: 'Desconocido',
    power: 'Un misterio… todavía.',
    scene: 8,
  },
]

export const GEM_BY_ID: Record<GemId, Gem> = Object.fromEntries(GEMS.map((g) => [g.id, g])) as Record<GemId, Gem>
