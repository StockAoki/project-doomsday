import { audio } from '../../../engine/audio'
import { createStore } from '../../../lib/createStore'
import { readJSON, writeJSON } from '../../../lib/storage'
import type { SfxName } from '../../../types/presentation'
import type { Person } from '../c12/data12'

/* ═══════════════════════════════════════════════════════════════
   Datos del Capítulo 13 (Wakanda y Talokan).
   Black Panther: Wakanda Forever, con lo necesario de Civil War,
   Black Panther, Infinity War y Endgame.
   Conexiones: LocalStorage doomsday:c13.
   ═══════════════════════════════════════════════════════════════ */

export type Choice = 'vengeance' | 'peace'

export interface C13State {
  /** Escena 4: puntos de Wakanda consultados. */
  wakandaSeen: string[]
  /** Escena 8: zonas de Talokan exploradas. */
  talokanSeen: string[]
  /** Escena 6: Namor se identifica como mutante (referencia para el Capítulo 15). */
  namorMutantAt: number | null
  /** Escena 10: expediente de Riri Williams registrado. */
  ririAt: number | null
  /** Escena 11: argumentos con los que Fio está de acuerdo (análisis, no decisión). */
  agree: string[]
  /** Escena 14: laboratorio completado. */
  labDone: number | null
  /** Escena 21: reflexión de Fio (no cambia la película). */
  choice: Choice | null
  choiceAt: number | null
  /** Escena 27: archivos clasificados vistos (adelanto del Capítulo 14). */
  classifiedAt: number | null
  doneAt: number | null
}

const EMPTY: C13State = { wakandaSeen: [], talokanSeen: [], namorMutantAt: null, ririAt: null, agree: [], labDone: null, choice: null, choiceAt: null, classifiedAt: null, doneAt: null }
export const c13 = createStore<C13State>({ ...EMPTY, ...readJSON<Partial<C13State>>('c13', EMPTY) })
c13.subscribe(() => writeJSON('c13', c13.get()))

type ListKey = 'wakandaSeen' | 'talokanSeen' | 'agree'
export const addTo13 = (k: ListKey, id: string) => {
  const cur = c13.get()[k]
  if (!cur.includes(id)) c13.set({ [k]: [...cur, id] } as Partial<C13State>)
}
export const toggleAgree = (id: string) => {
  const cur = c13.get().agree
  c13.set({ agree: cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id] })
}
export const markOnce13 = (k: 'namorMutantAt' | 'ririAt' | 'labDone' | 'classifiedAt' | 'doneAt') => {
  if (!c13.get()[k]) c13.set({ [k]: Date.now() } as Partial<C13State>)
}
export const setChoice = (choice: Choice) => c13.set({ choice, choiceAt: Date.now() })

/* ───────────── Identidad visual ───────────── */

export const VIOLET = '#8A4AFF'
export const VIOLET_SOFT = '#C8A8FF'
export const GOLD13 = '#F2C24A'
export const MOURN = '#F4EEDF'
export const TEAL = '#2FD8C8'
export const DEEP = '#0A2A4A'
export const SEA_GREEN = '#3FC88A'
export const ABYSS = '#020A14'
export const FIRE = '#FF7A2A'
export const RIRI = '#E8403A'
export const GRAY_Y = '#E8C21A'

export const PAL13 = {
  wakanda: { primary: '#5A2AA8', secondary: '#140A04', accent: '#F2D27A', glow: '#8A4AFF', base: '#050208' },
  mourn: { primary: '#B8A888', secondary: '#1A160E', accent: '#FFF8E8', glow: '#F2D8A0', base: '#0A0806' },
  intel: { primary: '#4A2AA8', secondary: '#0A0618', accent: '#E8DCFF', glow: '#9A6AFF', base: '#040208' },
  ocean: { primary: '#0E5A7A', secondary: '#02121C', accent: '#C8FFF6', glow: '#2FD8C8', base: '#010608' },
  abyss: { primary: '#062A3A', secondary: '#010608', accent: '#9FE8E0', glow: '#1A8AA8', base: '#000304' },
  talokan: { primary: '#0E6A5A', secondary: '#02141A', accent: '#D8FFF0', glow: '#3FC88A', base: '#010806' },
  riri: { primary: '#A82A2A', secondary: '#140606', accent: '#FFD8C8', glow: '#FF6A3A', base: '#060202' },
  fire: { primary: '#A8461A', secondary: '#120402', accent: '#FFD0A0', glow: '#FF7A2A', base: '#060100' },
  desert: { primary: '#9A6A2A', secondary: '#1A1006', accent: '#FFE2B0', glow: '#E8A050', base: '#080503' },
  gray: { primary: '#5A5A5A', secondary: '#0E0E0E', accent: '#E8C21A', glow: '#C8A81A', base: '#050505' },
}

export const btn13 = 'border px-[1cqw] py-[0.6cqh] font-hud text-[0.8cqw] font-bold uppercase tracking-[0.2em] text-white transition-colors hover:bg-white/10'

/* ───────────── Recursos opcionales ───────────── */

export const CAST_DIR13 = 'images/acto-3/c13/cast'

export const MEDIA13 = {
  funeral: 'images/acto-3/c13/funeral.jpg',
  sonarVideo: 'videos/acto-3/c13/expedicion.mp4',
  battleVideo: 'videos/acto-3/c13/enfrentamiento-final.mp4',
  creditsVideo: 'videos/acto-3/c13/escena-creditos.mp4',
}

const SFX13: Record<string, [string, SfxName]> = {
  holo: ['sfx/c13/holograma.mp3', 'scan'],
  sonar: ['sfx/c13/sonar.mp3', 'scan'],
  water: ['sfx/c13/agua.mp3', 'whoosh'],
  nano: ['sfx/c13/nanotecnologia.mp3', 'boot'],
  herb: ['sfx/c13/hierba.mp3', 'reveal'],
  clash: ['sfx/c13/choque.mp3', 'impact'],
}
export const sfx13 = (k: keyof typeof SFX13) => {
  const [path, fb] = SFX13[k]
  audio.playClip(path, fb)
}

/* ───────────── Personajes (retrato opcional: images/acto-3/c13/cast/<id>.jpg) ───────────── */

const P = (id: string, name: string, mono: string, color: string): Person => ({ id, name, mono, color })

export const CAST13: Record<string, Person> = {
  tchalla: P('tchalla', "T'Challa", 'TC', VIOLET),
  shuri: P('shuri', 'Shuri', 'SH', '#B88AFF'),
  ramonda: P('ramonda', 'Reina Ramonda', 'RA', '#F4EEDF'),
  okoye: P('okoye', 'Okoye', 'OK', '#E8403A'),
  nakia: P('nakia', 'Nakia', 'NK', '#3FC88A'),
  mbaku: P('mbaku', "M'Baku", 'MB', '#C8A878'),
  ayo: P('ayo', 'Ayo', 'AY', '#C83A4A'),
  aneka: P('aneka', 'Aneka', 'AN', '#E8B84A'),
  riri: P('riri-williams', 'Riri Williams', 'RW', RIRI),
  namor: P('namor', "Namor / K'uk'ulkan", 'NM', TEAL),
  namora: P('namora', 'Namora', 'NA', '#5BC8E8'),
  attuma: P('attuma', 'Attuma', 'AT', '#2A8AA8'),
  killmonger: P('killmonger', 'Erik Killmonger', 'EK', FIRE),
  toussaint: P('toussaint', "Toussaint / T'Challa", 'TO', GOLD13),
  everett: P('everett-ross', 'Everett Ross', 'ER', '#9AA8B8'),
  valentina: P('valentina', 'Valentina Allegra de Fontaine', 'VA', '#E8E1D0'),
  yelena: P('yelena', 'Yelena Belova', 'YB', '#B8C4D0'),
  bucky: P('bucky', 'Bucky Barnes', 'BB', '#8FA3B8'),
  alexei: P('red-guardian', 'Red Guardian', 'RG', '#C8202E'),
  walker: P('us-agent', 'U.S. Agent', 'UA', '#9AA3AD'),
  ghost: P('ghost', 'Ghost', 'GH', '#C8D8E8'),
  taskmaster: P('taskmaster', 'Taskmaster', 'TM', '#7A8A9A'),
}
