import { audio } from '../../../engine/audio'
import { createStore } from '../../../lib/createStore'
import { readJSON, writeJSON } from '../../../lib/storage'
import type { SfxName } from '../../../types/presentation'

/* ═══════════════════════════════════════════════════════════════
   Datos del Capítulo 17 (Doctor Doom) · abre el Acto V.
   La mayor parte del capítulo procede de los CÓMICS: cada bloque
   lleva una etiqueta visible (Tag17) que separa cómics, MCU,
   adaptaciones anteriores, interpretación y teoría.
   Identidad: verde esmeralda, verde oscuro, plateado y negro;
   castillo medieval + tecnología + símbolos místicos.
   Conexiones: LocalStorage doomsday:c17.
   ═══════════════════════════════════════════════════════════════ */

/** Opinión personal de Fio en la escena 18 (no es una respuesta correcta o incorrecta). */
export type FreedomView = 'no' | 'depende' | 'si' | 'nose'

export interface C17State {
  /** Escena 3: zonas del mapa conceptual de Latveria exploradas. */
  zonesSeen: string[]
  /** Escena 7: aspectos de la comparación Reed / Victor consultados. */
  traitsSeen: string[]
  /** Escena 10: políticas de gobierno analizadas. */
  ruleSeen: string[]
  /** Escena 11: partes de la armadura inspeccionadas (DoomArmorInspector). */
  partsSeen: string[]
  /** Escena 12: ciencia y magia combinadas. */
  fusionAt: number | null
  /** Escena 14: Doombots inspeccionados. */
  botsSeen: string[]
  /** Escena 15: tecnologías temporales comparadas. */
  techSeen: string[]
  /** Escena 16: hitos de la rivalidad consultados. */
  rivalSeen: string[]
  /** Escena 18: reflexión personal sobre la libertad. */
  view: FreedomView | null
  viewAt: number | null
  /** Escena 20: adaptaciones consultadas. */
  filmsSeen: string[]
  /** Escena 22: teorías revisadas. */
  theoriesSeen: string[]
  /** Escena 23: columnas del análisis de la escena con Franklin. */
  franklinSeen: string[]
  /** Escena 25: expediente imperial guardado (reutilizable en c19 y c20). */
  doomFileAt: number | null
  archiveSeen: string[]
  /** Escena 27: capítulo completado. */
  doneAt: number | null
}

const EMPTY: C17State = {
  zonesSeen: [],
  traitsSeen: [],
  ruleSeen: [],
  partsSeen: [],
  fusionAt: null,
  botsSeen: [],
  techSeen: [],
  rivalSeen: [],
  view: null,
  viewAt: null,
  filmsSeen: [],
  theoriesSeen: [],
  franklinSeen: [],
  doomFileAt: null,
  archiveSeen: [],
  doneAt: null,
}
export const c17 = createStore<C17State>({ ...EMPTY, ...readJSON<Partial<C17State>>('c17', EMPTY) })
c17.subscribe(() => writeJSON('c17', c17.get()))

type ListKey = 'zonesSeen' | 'traitsSeen' | 'ruleSeen' | 'partsSeen' | 'botsSeen' | 'techSeen' | 'rivalSeen' | 'filmsSeen' | 'theoriesSeen' | 'franklinSeen' | 'archiveSeen'
export const addTo17 = (k: ListKey, id: string) => {
  const cur = c17.get()[k]
  if (!cur.includes(id)) c17.set({ [k]: [...cur, id] } as Partial<C17State>)
}
type StampKey = 'fusionAt' | 'doomFileAt' | 'doneAt'
export const markOnce17 = (k: StampKey) => {
  if (!c17.get()[k]) c17.set({ [k]: Date.now() } as Partial<C17State>)
}
export const setView17 = (v: FreedomView) => c17.set({ view: v, viewAt: Date.now() })

/* ───────────── Identidad visual ───────────── */

export const EMERALD = '#2FBF6A'
export const EMERALD_LIGHT = '#7CF0A8'
export const DEEP = '#0B2A18'
export const NIGHT = '#020604'
export const SILVER = '#C9D3CF'
export const STEEL = '#8C9894'
export const GOLD17 = '#C8A85A'
export const MYSTIC = '#6FFFC8'
export const SCIENCE = '#8FD3FF'
export const HELL = '#D8344A'
export const REED17 = '#4A9CFF'
export const SUE17 = '#9FD8FF'
export const FRANKLIN17 = '#FFD27A'
export const VALERIA = '#C9A2FF'
export const THANOS = '#B07ACF'
export const KANG = '#5AD8E8'
export const STARK = '#E0533A'
export const CAP = '#5A8AE8'

export const PAL17 = {
  emerald: { primary: '#1F8A4C', secondary: '#06140C', accent: '#D8E2DC', glow: '#3FD07A', base: '#020604' },
  castle: { primary: '#2A5A3C', secondary: '#050A07', accent: '#C9D3CF', glow: '#5AC88A', base: '#010302' },
  mystic: { primary: '#1E6A5A', secondary: '#040C0A', accent: '#BFF4D8', glow: '#6FFFC8', base: '#010403' },
  hell: { primary: '#7A1E2A', secondary: '#120406', accent: '#FFC2B4', glow: '#D8344A', base: '#060102' },
  forge: { primary: '#8A4A1E', secondary: '#120804', accent: '#FFE2B0', glow: '#FF8A3A', base: '#060302' },
  snow: { primary: '#5A6A7A', secondary: '#0A0E12', accent: '#EAF2F6', glow: '#BFD4E8', base: '#030406' },
  science: { primary: '#1E5A8A', secondary: '#040A12', accent: '#D8F0FF', glow: '#8FD3FF', base: '#020408' },
  cosmic: { primary: '#2A3AA8', secondary: '#05061A', accent: '#E8F0FF', glow: '#7CF0A8', base: '#02030A' },
  stark: { primary: '#8A2A1E', secondary: '#120604', accent: '#FFD8A0', glow: '#E0533A', base: '#060202' },
  endgame: { primary: '#2B4AA8', secondary: '#060A1A', accent: '#F2F4F8', glow: '#7FA8FF', base: '#03040A' },
  retro: { primary: '#2E7A96', secondary: '#0B2433', accent: '#F2E6C8', glow: '#7EC8E8', base: '#06141C' },
}

/** Fondo imperial: rejilla fina verde + viñeta. */
export const IMPERIAL_BG = {
  backgroundColor: NIGHT,
  backgroundImage: `radial-gradient(ellipse at 50% 40%, rgb(47 191 106 / 0.10), transparent 65%), linear-gradient(rgb(47 191 106 / 0.06) 1px, transparent 1px), linear-gradient(90deg, rgb(47 191 106 / 0.06) 1px, transparent 1px)`,
  backgroundSize: '100% 100%, 4cqw 4cqw, 4cqw 4cqw',
}

export const btn17 = 'border px-[1cqw] py-[0.6cqh] font-hud text-[0.8cqw] font-bold uppercase tracking-[0.18em] text-white transition-colors hover:bg-white/10'

/* ───────────── Recursos opcionales ───────────── */

export const IMG17 = 'images/acto-5/c17'

export const MEDIA17 = {
  latveria: `${IMG17}/latveria.jpg`,
  ff5: `${IMG17}/comics/fantastic-four-5-1962.jpg`,
  annual2: `${IMG17}/comics/fantastic-four-annual-2-1964.jpg`,
  triumph: `${IMG17}/comics/triumph-and-torment-1989.jpg`,
  firstSteps: 'images/acto-4/c16/doom-mitad-creditos.jpg',
  midCredits: 'videos/acto-4/c16/first-steps-mitad-creditos.mp4',
  sdcc: `${IMG17}/sdcc-2024.jpg`,
  sdccVideo: 'videos/acto-5/c17/sdcc-2024-anuncio.mp4',
  peggy: `${IMG17}/peggy-carter.jpg`,
}

/** Retratos de las adaptaciones (images/acto-5/c17/cine/<id>.jpg). */
export const FILM_DIR17 = `${IMG17}/cine`
/** Retratos del archivo imperial y de la familia (images/acto-5/c17/cast/<id>.jpg). */
export const CAST_DIR17 = `${IMG17}/cast`

const SFX17: Record<string, [string, SfxName]> = {
  doom: ['sfx/c17/doom.mp3', 'thunder'],
  rune: ['sfx/c17/runa.mp3', 'reveal'],
  tech: ['sfx/c17/tecnologia.mp3', 'boot'],
  forge: ['sfx/c17/forja.mp3', 'impact'],
  blast: ['sfx/c17/explosion.mp3', 'impact'],
  bot: ['sfx/c17/doombot.mp3', 'scan'],
  portal: ['sfx/c17/plataforma-temporal.mp3', 'whoosh'],
  cosmic: ['sfx/c17/energia-cosmica.mp3', 'thunder'],
  page: ['sfx/c17/grimorio.mp3', 'whoosh'],
}
export const sfx17 = (k: keyof typeof SFX17) => {
  const [path, fb] = SFX17[k]
  audio.playClip(path, fb)
}
