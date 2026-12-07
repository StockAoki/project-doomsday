import type { ActDefinition, ActId, ActPalette, ChapterMeta } from '../types/presentation'

/* ═══════════════════════════════════════════════════════════════
   Los cinco actos de PROJECT DOOMSDAY.
   Los títulos de capítulo son provisionales: se reemplazarán
   cuando llegue el guion de cada uno.
   ═══════════════════════════════════════════════════════════════ */

const pad = (n: number) => String(n).padStart(2, '0')

type ChapterNames = Record<number, { title: string; subtitle?: string }>

/**
 * Genera los metadatos de un acto con numeración global continua.
 * Los capítulos sin nombre en `names` quedan como provisionales.
 */
function placeholderChapters(start: number, count: number, names: ChapterNames = {}): ChapterMeta[] {
  return Array.from({ length: count }, (_, i) => {
    const n = start + i
    const named = names[n]
    return {
      id: `c${pad(n)}`,
      number: n,
      title: named?.title ?? `Capítulo ${pad(n)}`,
      subtitle: named ? named.subtitle : 'Guion pendiente',
    }
  })
}

export const DOOM_PALETTE: ActPalette = {
  primary: '#27834D',
  secondary: '#122A1C',
  accent: '#C4CDC7',
  glow: '#2FBF6A',
  base: '#080C09',
}

export const ACTS: ActDefinition[] = [
  {
    id: 'infinito',
    numeral: 'I',
    title: 'La Saga del Infinito',
    tagline: 'Donde todo comenzó.',
    atmosphere: 'embers',
    palette: { primary: '#B3121B', secondary: '#1A0607', accent: '#D9A72B', glow: '#FF4A2B', base: '#0A0505' },
    chapters: placeholderChapters(1, 6, {
      1: { title: 'El comienzo de todo', subtitle: 'Los primeros héroes' },
      2: { title: 'Nacen los Avengers', subtitle: 'Nueva York, 2012' },
      3: { title: 'Las Gemas del Infinito', subtitle: 'Seis singularidades' },
      4: { title: 'La caída de los Avengers', subtitle: 'Un equipo dividido' },
      5: { title: 'Thanos gana', subtitle: 'Infinity War' },
      6: { title: 'El final de una era', subtitle: 'Endgame' },
    }),
  },
  {
    id: 'multiverso',
    numeral: 'II',
    title: 'La Saga del Multiverso',
    tagline: 'La línea temporal se rompió.',
    atmosphere: 'tva',
    palette: { primary: '#E8731A', secondary: '#2A1607', accent: '#FFB43A', glow: '#FF8A00', base: '#0D0804' },
    chapters: placeholderChapters(7, 5, {
      7: { title: 'El mundo después de Endgame', subtitle: 'Un nuevo legado' },
      8: { title: 'Entendiendo el multiverso', subtitle: 'Loki · temporada 1' },
      9: { title: 'Las primeras consecuencias', subtitle: 'No Way Home · Multiverse of Madness' },
      10: { title: 'Loki, el protector del multiverso', subtitle: 'Loki · temporada 2' },
      11: { title: 'Otros universos están en peligro', subtitle: 'Deadpool & Wolverine · Logan' },
    }),
  },
  {
    id: 'nueva-generacion',
    numeral: 'III',
    title: 'La nueva generación de héroes',
    tagline: 'Nuevos nombres. Viejos legados.',
    atmosphere: 'electric',
    palette: { primary: '#1E6BFF', secondary: '#0A1430', accent: '#D3DCE8', glow: '#4DA3FF', base: '#04070F' },
    chapters: placeholderChapters(12, 3, {
      12: { title: 'La nueva generación de Avengers', subtitle: 'Shang-Chi · Thor · Quantumania · Brave New World' },
      13: { title: 'Wakanda y Talokan', subtitle: 'Black Panther: Wakanda Forever' },
      14: { title: 'Los nuevos Avengers', subtitle: 'Thunderbolts*' },
    }),
  },
  {
    id: 'mas-alla',
    numeral: 'IV',
    title: 'Más allá del universo principal',
    tagline: 'Otros mundos también cuentan.',
    atmosphere: 'cosmic',
    palette: { primary: '#2B44C9', secondary: '#0B0F2E', accent: '#F5C518', glow: '#6B7CFF', base: '#05061A' },
    chapters: placeholderChapters(15, 2, {
      15: { title: 'El universo de los X-Men', subtitle: 'De Fox a The Marvels' },
      16: { title: 'Los Cuatro Fantásticos', subtitle: 'The Fantastic Four: First Steps' },
    }),
  },
  {
    id: 'doomsday',
    numeral: 'V',
    title: 'La llegada de Doomsday',
    tagline: 'Los universos colisionan.',
    atmosphere: 'doom',
    palette: DOOM_PALETTE,
    chapters: placeholderChapters(17, 4, {
      17: { title: 'Doctor Doom', subtitle: 'Los archivos secretos de Latveria' },
      18: { title: 'El regreso de Steve Rogers', subtitle: 'De Endgame a Doomsday' },
      19: { title: 'Secret Wars', subtitle: 'El fin del multiverso en los cómics' },
      20: { title: 'Estamos listos para Doomsday', subtitle: 'Informe final de la misión' },
    }),
  },
]

/** Capítulo de demostración del motor (fuera de la numeración oficial). */
export const PROLOGUE: ChapterMeta = {
  id: 'demo',
  number: 0,
  title: 'Prólogo',
  subtitle: 'Protocolo de prueba del motor',
}

export const TOTAL_CHAPTERS = ACTS.reduce((sum, act) => sum + act.chapters.length, 0)

export function getAct(id: ActId): ActDefinition {
  const act = ACTS.find((a) => a.id === id)
  if (!act) throw new Error(`Acto desconocido: ${id}`)
  return act
}

/** Localiza un capítulo y su acto. El prólogo pertenece visualmente al Acto V. */
export function findChapterMeta(chapterId: string): { act: ActDefinition; meta: ChapterMeta; index: number } | null {
  if (chapterId === PROLOGUE.id) return { act: getAct('doomsday'), meta: PROLOGUE, index: -1 }
  for (const act of ACTS) {
    const index = act.chapters.findIndex((c) => c.id === chapterId)
    if (index >= 0) return { act, meta: act.chapters[index], index }
  }
  return null
}

/** Orden lineal de todos los capítulos (para "siguiente / anterior capítulo"). */
export const CHAPTER_ORDER: string[] = ACTS.flatMap((a) => a.chapters.map((c) => c.id))

export function adjacentChapter(chapterId: string, dir: 1 | -1): string | null {
  if (chapterId === PROLOGUE.id) return dir === 1 ? CHAPTER_ORDER[0] : null
  const i = CHAPTER_ORDER.indexOf(chapterId)
  if (i < 0) return null
  return CHAPTER_ORDER[i + dir] ?? null
}
