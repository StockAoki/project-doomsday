import { audio } from '../../../engine/audio'
import { createStore } from '../../../lib/createStore'
import { readJSON, writeJSON } from '../../../lib/storage'
import type { SfxName } from '../../../types/presentation'
import type { Person } from '../c12/data12'

/* ═══════════════════════════════════════════════════════════════
   Datos del Capítulo 14 (Los nuevos Avengers · Thunderbolts*).
   Cierra el Acto III y conecta con la llegada de los Cuatro
   Fantásticos. Conexiones: LocalStorage doomsday:c14.
   ═══════════════════════════════════════════════════════════════ */

export type TeamView = 'sam' | 'new' | 'both'

export interface C14State {
  /** Escena 3: expedientes clasificados abiertos. */
  filesSeen: string[]
  /** Escena 7: actividad de habilidades completada. */
  escapeAt: number | null
  /** Escena 14: facetas de Bob consultadas. */
  facetsSeen: string[]
  /** Escena 16: habitaciones del Vacío recorridas. */
  roomsSeen: string[]
  /** Escena 23: zonas de la Watchtower consultadas. */
  towerSeen: string[]
  /** Escena 24: opinión personal de Fio sobre los dos equipos (no oficial). */
  teamView: TeamView | null
  teamViewAt: number | null
  /** Escena 25: nave extradimensional detectada (para el Acto IV y V). */
  shipAt: number | null
  /** Escena 29: Acto III completado. */
  actDoneAt: number | null
}

const EMPTY: C14State = { filesSeen: [], escapeAt: null, facetsSeen: [], roomsSeen: [], towerSeen: [], teamView: null, teamViewAt: null, shipAt: null, actDoneAt: null }
export const c14 = createStore<C14State>({ ...EMPTY, ...readJSON<Partial<C14State>>('c14', EMPTY) })
c14.subscribe(() => writeJSON('c14', c14.get()))

type ListKey = 'filesSeen' | 'facetsSeen' | 'roomsSeen' | 'towerSeen'
export const addTo14 = (k: ListKey, id: string) => {
  const cur = c14.get()[k]
  if (!cur.includes(id)) c14.set({ [k]: [...cur, id] } as Partial<C14State>)
}
export const markOnce14 = (k: 'escapeAt' | 'shipAt' | 'actDoneAt') => {
  if (!c14.get()[k]) c14.set({ [k]: Date.now() } as Partial<C14State>)
}
export const setTeamView = (v: TeamView) => c14.set({ teamView: v, teamViewAt: Date.now() })

/* ───────────── Identidad visual ───────────── */

export const YELLOW = '#E8C21A'
export const STEEL = '#8A9098'
export const INK = '#0A0A0A'
export const SENTRY_GOLD = '#FFC83A'
export const VOID_DARK = '#1A1A22'
export const NEW_BLUE = '#4D8BFF'
export const NEW_SILVER = '#C8D2E0'
export const RED_G = '#C8202E'
export const GHOST_C = '#B8D0E8'
export const WARM = '#FFB070'
export const FF_BLUE = '#3A8BFF'

export const PAL14 = {
  ops: { primary: '#5A5A5A', secondary: '#0E0E0E', accent: '#E8C21A', glow: '#C8A81A', base: '#050505' },
  vault: { primary: '#4A3A1A', secondary: '#0E0A04', accent: '#FFD84A', glow: '#E84A2A', base: '#050302' },
  sentry: { primary: '#B8861A', secondary: '#1A1206', accent: '#FFF2C8', glow: '#FFC83A', base: '#080502' },
  void: { primary: '#2A2A30', secondary: '#050508', accent: '#A0A0A8', glow: '#3A3A48', base: '#010102' },
  warm: { primary: '#8A5A2A', secondary: '#140A04', accent: '#FFE2B8', glow: '#FFB070', base: '#060302' },
  newAv: { primary: '#2A5AC8', secondary: '#0A1020', accent: '#E8EEF6', glow: '#4D8BFF', base: '#03050C' },
  space: { primary: '#1A3A7A', secondary: '#02040C', accent: '#E8F0FF', glow: '#3A8BFF', base: '#010208' },
  cosmic: { primary: '#0E4A2A', secondary: '#020806', accent: '#F2D27A', glow: '#5BE38A', base: '#010302' },
}

export const btn14 = 'border px-[1cqw] py-[0.6cqh] font-hud text-[0.8cqw] font-bold uppercase tracking-[0.2em] text-white transition-colors hover:bg-white/10'

/* ───────────── Recursos opcionales ───────────── */

export const CAST_DIR14 = 'images/acto-3/c14/cast'

export const MEDIA14 = {
  shipVideo: 'videos/acto-3/c14/nave-extradimensional.mp4',
  pressVideo: 'videos/acto-3/c14/rueda-de-prensa.mp4',
}

const SFX14: Record<string, [string, SfxName]> = {
  alarm: ['sfx/c14/alarma.mp3', 'alarm'],
  door: ['sfx/c14/compuerta.mp3', 'impact'],
  gold: ['sfx/c14/sentry.mp3', 'reveal'],
  void: ['sfx/c14/the-void.mp3', 'thunder'],
  flash: ['sfx/c14/flash.mp3', 'select'],
  ping: ['sfx/c14/deteccion.mp3', 'scan'],
}
export const sfx14 = (k: keyof typeof SFX14) => {
  const [path, fb] = SFX14[k]
  audio.playClip(path, fb)
}

/* ───────────── Personajes (retrato opcional: images/acto-3/c14/cast/<id>.jpg) ───────────── */

const P = (id: string, name: string, mono: string, color: string): Person => ({ id, name, mono, color })

export const CAST14: Record<string, Person> = {
  yelena: P('yelena', 'Yelena Belova', 'YB', '#B8C4D0'),
  bucky: P('bucky', 'Bucky Barnes', 'BB', '#8FA3B8'),
  alexei: P('red-guardian', 'Alexei Shostakov / Red Guardian', 'RG', RED_G),
  walker: P('us-agent', 'John Walker / U.S. Agent', 'UA', '#9AA3AD'),
  ghost: P('ghost', 'Ava Starr / Ghost', 'GH', GHOST_C),
  taskmaster: P('taskmaster', 'Antonia Dreykov / Taskmaster', 'TM', '#7A8A9A'),
  valentina: P('valentina', 'Valentina Allegra de Fontaine', 'VA', '#E8E1D0'),
  mel: P('mel', 'Mel', 'ML', '#B8A8C8'),
  bob: P('bob', 'Robert «Bob» Reynolds', 'BR', SENTRY_GOLD),
}

/** Integrantes de los Thunderbolts / New Avengers (Taskmaster NO forma parte de la formación final). */
export const TEAM_IDS = ['yelena', 'bucky', 'alexei', 'walker', 'ghost', 'bob'] as const
