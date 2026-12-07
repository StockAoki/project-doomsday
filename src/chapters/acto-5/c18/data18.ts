import { audio } from '../../../engine/audio'
import { hasAsset } from '../../../lib/asset'
import { createStore } from '../../../lib/createStore'
import { readJSON, writeJSON } from '../../../lib/storage'
import type { SfxName } from '../../../types/presentation'

/* ═══════════════════════════════════════════════════════════════
   Datos del Capítulo 18 (El regreso de Steve Rogers).
   Conecta el final de Avengers: Endgame con el material oficial de
   Avengers: Doomsday (avance «Steve Rogers Will Return») y de
   Avengers Endgame: Encore (artículos de Disney y D23 del
   29/09/2026). Sin filtraciones argumentales.
   Identidad: empieza nostálgica (azul oscuro, rojo, blanco, dorado
   cálido, sepia, años 40) y se transforma hacia la TVA, la energía
   temporal verde, las incursiones y el verde oscuro de Doom.
   Conexiones: LocalStorage doomsday:c18.
   ═══════════════════════════════════════════════════════════════ */

export type Interp = 'a' | 'b'

export interface C18State {
  /** Escena 1: momentos de la línea temporal de Steve consultados. */
  lifeSeen: string[]
  /** Escena 2: recuerdos de Peggy abiertos. */
  memoriesSeen: string[]
  /** Escena 5: destinos consultados en InfinityStoneReturnMap. */
  stonesSeen: string[]
  /** Escena 9: interpretaciones y acontecimientos revisados (SteveTimelineComparison). */
  interpSeen: Interp[]
  eventsSeen: string[]
  /** Escena 13: preguntas pendientes abiertas. */
  questionsSeen: string[]
  /** Escena 15: simulaciones del colapso ejecutadas (educativas). */
  collapseRuns: number
  /** Escena 16: conexión Doom / Bruce guardada para el capítulo 20. */
  doomBruceAt: number | null
  /** Escena 17: acontecimientos del tablero consultados. */
  boardSeen: string[]
  /** Escena 18: conceptos diferenciados. */
  conceptsSeen: string[]
  /** Escena 19: expedientes Steve / Sam preparados para el capítulo final. */
  legacyFilesAt: number | null
  /** Escena 21: capítulo completado. */
  doneAt: number | null
}

const EMPTY: C18State = {
  lifeSeen: [],
  memoriesSeen: [],
  stonesSeen: [],
  interpSeen: [],
  eventsSeen: [],
  questionsSeen: [],
  collapseRuns: 0,
  doomBruceAt: null,
  boardSeen: [],
  conceptsSeen: [],
  legacyFilesAt: null,
  doneAt: null,
}
export const c18 = createStore<C18State>({ ...EMPTY, ...readJSON<Partial<C18State>>('c18', EMPTY) })
c18.subscribe(() => writeJSON('c18', c18.get()))

type ListKey = 'lifeSeen' | 'memoriesSeen' | 'stonesSeen' | 'eventsSeen' | 'questionsSeen' | 'boardSeen' | 'conceptsSeen'
export const addTo18 = (k: ListKey, id: string) => {
  const cur = c18.get()[k]
  if (!cur.includes(id)) c18.set({ [k]: [...cur, id] } as Partial<C18State>)
}
export const addInterp18 = (v: Interp) => {
  const cur = c18.get().interpSeen
  if (!cur.includes(v)) c18.set({ interpSeen: [...cur, v] })
}
type StampKey = 'doomBruceAt' | 'legacyFilesAt' | 'doneAt'
export const markOnce18 = (k: StampKey) => {
  if (!c18.get()[k]) c18.set({ [k]: Date.now() } as Partial<C18State>)
}
export const countRun18 = () => c18.set({ collapseRuns: c18.get().collapseRuns + 1 })

/* ───────────── Identidad visual ───────────── */

/** Años 40 / nostalgia. */
export const NAVY = '#13284F'
export const CAP_RED = '#C8323A'
export const CAP_BLUE = '#2F5BB8'
export const IVORY = '#F2EBDC'
export const WARM = '#E3B866'
export const SEPIA = '#B8976A'
export const INK = '#2A2018'
/** Transformación: TVA, energía temporal, Doom. */
export const TVA_ORANGE = '#FF8A2A'
export const TEMPORAL = '#4FE08A'
export const LOKI18 = '#4FB86A'
export const ALERT = '#FF4A3A'
export const DOOM_GREEN = '#2FBF6A'
export const SILVER18 = '#C9D3CF'
export const GAMMA18 = '#6ACB4A'
export const SAM_BLUE = '#3A6AD8'

export const PAL18 = {
  forties: { primary: '#2A3A5A', secondary: '#0A0E18', accent: '#F2EBDC', glow: '#E3B866', base: '#05070C' },
  sepia: { primary: '#6A5232', secondary: '#120C06', accent: '#F2EBDC', glow: '#E3B866', base: '#070503' },
  battle: { primary: '#3A4A8A', secondary: '#0A0C1A', accent: '#F2F4F8', glow: '#F2B53A', base: '#04050C' },
  quantum: { primary: '#2A4AA8', secondary: '#060A1A', accent: '#E8F0FF', glow: '#7FA8FF', base: '#02040C' },
  vormir: { primary: '#3A2A6A', secondary: '#0A0614', accent: '#F2D8B0', glow: '#F2A23A', base: '#040208' },
  home: { primary: '#7A5A2A', secondary: '#140C04', accent: '#FFE8C0', glow: '#F2C27A', base: '#080502' },
  lake: { primary: '#3A6A8A', secondary: '#081018', accent: '#F2F4F0', glow: '#BFD8E8', base: '#03060A' },
  tva: { primary: '#8A4A1E', secondary: '#120804', accent: '#FFE2B0', glow: '#FF8A2A', base: '#060302' },
  green: { primary: '#1E7A4A', secondary: '#04120A', accent: '#D8FFE8', glow: '#4FE08A', base: '#010603' },
  incursion: { primary: '#8A2A1E', secondary: '#140404', accent: '#FFD0C0', glow: '#FF4A3A', base: '#060101' },
  doom: { primary: '#1F8A4C', secondary: '#06140C', accent: '#D8E2DC', glow: '#3FD07A', base: '#020604' },
  void: { primary: '#2A2A4A', secondary: '#04040A', accent: '#E8E8F2', glow: '#9A9AC8', base: '#010103' },
}

/** Fondo nostálgico: papel envejecido + viñeta. */
export const FORTIES_BG = {
  backgroundColor: '#0B0906',
  backgroundImage: 'radial-gradient(ellipse at 50% 40%, rgb(227 184 102 / 0.14), transparent 65%), radial-gradient(ellipse at 50% 120%, rgb(19 40 79 / 0.6), transparent 70%)',
}
/** Fondo de la TVA / incursiones: rejilla naranja-verde. */
export const TEMPORAL_BG = {
  backgroundColor: '#030504',
  backgroundImage: 'radial-gradient(ellipse at 50% 40%, rgb(79 224 138 / 0.10), transparent 65%), linear-gradient(rgb(79 224 138 / 0.05) 1px, transparent 1px), linear-gradient(90deg, rgb(79 224 138 / 0.05) 1px, transparent 1px)',
  backgroundSize: '100% 100%, 4cqw 4cqw, 4cqw 4cqw',
}

export const btn18 = 'border px-[1cqw] py-[0.6cqh] font-hud text-[0.8cqw] font-bold uppercase tracking-[0.18em] text-white transition-colors hover:bg-white/10'

/* ───────────── Recursos opcionales (ver ASSETS.md) ───────────── */

export const IMG18 = 'images/acto-5/c18'
export const VID18 = 'videos/acto-5/c18'

export const MEDIA18 = {
  /** PRIORIDAD ALTA · avance oficial «Steve Rogers Will Return» (Marvel Entertainment, YouTube UiMg566PREA). */
  teaser: `${VID18}/steve-rogers-will-return.mp4`,
  teaserStill: `${IMG18}/steve-rogers-will-return.jpg`,
  /** PRIORIDAD ALTA · tráiler oficial de Avengers Endgame: Encore (YouTube L2NAh3CIdig). */
  encoreTrailer: `${VID18}/endgame-encore-trailer.mp4`,
  encorePoster: `${IMG18}/endgame-encore-poster.jpg`,
  /** PRIORIDAD ALTA · imágenes oficiales del adelanto de Doomsday en Encore (si Marvel las publica). */
  encoreLoki: `${IMG18}/encore-loki.jpg`,
  encoreTva: `${IMG18}/encore-tva.jpg`,
  encoreDoomBanner: `${IMG18}/encore-doom-banner.jpg`,
  /** Fragmentos de Avengers: Endgame (2019). */
  dance: `${VID18}/endgame-baile.mp4`,
  danceStill: `${IMG18}/endgame-baile.jpg`,
  bench: `${VID18}/endgame-escudo-sam.mp4`,
  benchStill: `${IMG18}/endgame-banco.jpg`,
  platform: `${IMG18}/endgame-plataforma.jpg`,
  vormir: `${IMG18}/vormir.jpg`,
  /** Fotografías de época (opcionales). */
  peggyPhoto: 'images/acto-5/c17/peggy-carter.jpg',
}

/** Retratos propios del capítulo (images/acto-5/c18/cast/<id>.jpg): peggy-carter, steve-peggy. */
export const CAST_DIR18 = `${IMG18}/cast`

const SFX18: Record<string, [string, SfxName]> = {
  clock: ['sfx/c18/reloj.mp3', 'scan'],
  film: ['sfx/c18/proyector.mp3', 'whoosh'],
  portal: ['sfx/c18/portal-cuantico.mp3', 'whoosh'],
  alert: ['sfx/c18/alerta-tva.mp3', 'alarm'],
  collapse: ['sfx/c18/colapso.mp3', 'thunder'],
  knock: ['sfx/c18/llamada-puerta.mp3', 'impact'],
  record: ['sfx/c18/tocadiscos.mp3', 'reveal'],
  doom: ['sfx/c17/doom.mp3', 'thunder'],
}
export const sfx18 = (k: keyof typeof SFX18) => {
  const [path, fb] = SFX18[k]
  audio.playClip(path, fb)
}
/** Carga el efecto antes de dispararlo (sincronía exacta con la animación). */
export const preload18 = (k: keyof typeof SFX18) => audio.preload(SFX18[k][0])
/**
 * Instantes (s) de los cinco golpes de shared/sfx/llamada-puerta.mp3, medidos
 * sobre el archivo. Sin archivo, el respaldo sintetizado es un solo golpe.
 */
export const knockTimes18 = (): number[] => (hasAsset(SFX18.knock[0]) ? [0.08, 0.41, 0.72, 1.03, 1.33] : [0.05])
