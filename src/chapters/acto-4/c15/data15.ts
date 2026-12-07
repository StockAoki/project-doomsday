import { audio } from '../../../engine/audio'
import { createStore } from '../../../lib/createStore'
import { readJSON, writeJSON } from '../../../lib/storage'
import type { SfxName } from '../../../types/presentation'
import type { Person } from '../../acto-3/c12/data12'

/* ═══════════════════════════════════════════════════════════════
   Datos del Capítulo 15 (El universo de los X-Men).
   Películas de Fox (X-Men 2000 → Dark Phoenix 2019, Logan,
   Deadpool & Wolverine), referencias del MCU (Wakanda Forever,
   Ms. Marvel, The Marvels, Multiverse of Madness) y los siete
   X-Men confirmados oficialmente para Avengers: Doomsday.
   Conexiones: LocalStorage doomsday:c15.
   ═══════════════════════════════════════════════════════════════ */

export type IdealView = 'coexist' | 'protect' | 'both'
export type FutureView = 'ruined' | 'changed'

export interface C15State {
  /** Escena 2: clasificación de personajes completada. */
  typesAt: number | null
  /** Escena 4: habilidades de Charles consultadas. */
  charlesSeen: string[]
  /** Escena 6: reflexión personal de Fio (no forma parte de la historia oficial). */
  view: IdealView | null
  viewAt: number | null
  /** Escena 7: zonas de la Mansión X exploradas. */
  roomsSeen: string[]
  /** Escena 8: señales identificadas con Cerebro (acumulado). */
  cerebroFound: string[]
  /** Escena 10: conexión de Bestia con The Marvels guardada (la recupera la escena 27). */
  beastLinkAt: number | null
  /** Escena 11: expediente de Mystique guardado para Days of Future Past. */
  mystiqueFileAt: number | null
  /** Escena 13: participación confirmada de Gambito registrada. */
  gambitAt: number | null
  /** Escena 14: expedientes de los demás X-Men abiertos. */
  othersSeen: string[]
  /** Escena 17: Centinelas identificados. */
  sentinelsSeen: string[]
  /** Escena 26: Monica atrapada en otra realidad. */
  monicaAt: number | null
  /** Escena 28: realidades consultadas. */
  realitiesSeen: string[]
  /** Escena 29: expedientes de los siete X-Men confirmados (para el Capítulo 20). */
  doomsdayFiles: string[]
  doomsdayAt: number | null
  /** Escena 31: capítulo terminado. */
  doneAt: number | null
}

const EMPTY: C15State = {
  typesAt: null,
  charlesSeen: [],
  view: null,
  viewAt: null,
  roomsSeen: [],
  cerebroFound: [],
  beastLinkAt: null,
  mystiqueFileAt: null,
  gambitAt: null,
  othersSeen: [],
  sentinelsSeen: [],
  monicaAt: null,
  realitiesSeen: [],
  doomsdayFiles: [],
  doomsdayAt: null,
  doneAt: null,
}
export const c15 = createStore<C15State>({ ...EMPTY, ...readJSON<Partial<C15State>>('c15', EMPTY) })
c15.subscribe(() => writeJSON('c15', c15.get()))

type ListKey = 'charlesSeen' | 'roomsSeen' | 'cerebroFound' | 'othersSeen' | 'sentinelsSeen' | 'realitiesSeen' | 'doomsdayFiles'
export const addTo15 = (k: ListKey, id: string) => {
  const cur = c15.get()[k]
  if (!cur.includes(id)) c15.set({ [k]: [...cur, id] } as Partial<C15State>)
}
type StampKey = 'typesAt' | 'beastLinkAt' | 'mystiqueFileAt' | 'gambitAt' | 'monicaAt' | 'doomsdayAt' | 'doneAt'
export const markOnce15 = (k: StampKey) => {
  if (!c15.get()[k]) c15.set({ [k]: Date.now() } as Partial<C15State>)
}
export const setView15 = (v: IdealView) => c15.set({ view: v, viewAt: Date.now() })

/* ───────────── Identidad visual ───────────── */

export const X_BLUE = '#2F7BFF'
export const X_YELLOW = '#FFC72C'
export const SILVER = '#C8D2E0'
export const CEREBRO = '#5AB8FF'
export const GENE = '#5BE3C8'
export const MAG = '#C8304A'
export const MAG_PURPLE = '#8A3AC8'
export const RUBY = '#FF3A4A'
export const BEAST = '#3A5ACF'
export const MYSTIQUE = '#2E62D8'
export const MYST_EYE = '#FFB020'
export const KURT = '#3A3AA8'
export const GAMBIT = '#B048FF'
export const PHOENIX = '#FF7A1A'
export const SENTINEL = '#B03A3A'
export const MONICA = '#F2C14E'
export const CAROL = '#F2B33D'
export const KAMALA = '#E8443A'
export const DAR_BENN = '#3FD0C0'
export const RETRO = '#3FC8C0'
export const RETRO_ORANGE = '#FF8A3A'
export const FF_BLUE = '#3A8BFF'

export const PAL15 = {
  xmen: { primary: '#1F4FB8', secondary: '#05080F', accent: '#FFC72C', glow: '#2F7BFF', base: '#02040A' },
  cerebro: { primary: '#1A5AB8', secondary: '#020814', accent: '#DDF2FF', glow: '#5AB8FF', base: '#01040C' },
  silver: { primary: '#5A6A80', secondary: '#080A10', accent: '#E8EEF6', glow: '#C8D2E0', base: '#030407' },
  magneto: { primary: '#6A1A3A', secondary: '#0E0408', accent: '#E8C8D8', glow: '#C8304A', base: '#050203' },
  phoenix: { primary: '#B8400F', secondary: '#140602', accent: '#FFE2A0', glow: '#FF7A1A', base: '#070201' },
  sentinel: { primary: '#3A2A4A', secondary: '#07050A', accent: '#FF8A7A', glow: '#B03A3A', base: '#030204' },
  future: { primary: '#3A3A40', secondary: '#060608', accent: '#FFB49A', glow: '#C84A3A', base: '#020203' },
  marvels: { primary: '#7A4A1A', secondary: '#0C0610', accent: '#FFE6A0', glow: '#F2C14E', base: '#040208' },
  cosmic: { primary: '#2B44C9', secondary: '#0B0F2E', accent: '#F5C518', glow: '#6B7CFF', base: '#05061A' },
  retro: { primary: '#1A6A78', secondary: '#04101A', accent: '#FFD8A0', glow: '#3FC8C0', base: '#02060A' },
}

/** Fondo de interfaz genética: rejilla fina. */
export const GRID_BG = {
  backgroundImage: 'linear-gradient(rgb(47 123 255 / 0.07) 1px, transparent 1px), linear-gradient(90deg, rgb(47 123 255 / 0.07) 1px, transparent 1px)',
  backgroundSize: '3cqw 3cqw',
}

export const btn15 = 'border px-[1cqw] py-[0.6cqh] font-hud text-[0.8cqw] font-bold uppercase tracking-[0.2em] text-white transition-colors hover:bg-white/10'

/* ───────────── Recursos opcionales ───────────── */

export const CAST_DIR15 = 'images/acto-4/c15/cast'
export const POSTER_DIR15 = 'images/acto-4/c15/posters'

export const MEDIA15 = {
  marvelsMidCredits: 'videos/acto-4/c15/the-marvels-mitad-creditos.mp4',
  mansion: 'images/acto-4/c15/mansion-x.jpg',
  xLogo: 'images/acto-4/c15/simbolo-x.png',
}

const SFX15: Record<string, [string, SfxName]> = {
  cerebro: ['sfx/c15/cerebro.mp3', 'scan'],
  beam: ['sfx/c15/rayo-optico.mp3', 'impact'],
  bamf: ['sfx/c15/teletransporte.mp3', 'whoosh'],
  card: ['sfx/c15/carta-cargada.mp3', 'reveal'],
  metal: ['sfx/c15/magnetismo.mp3', 'thunder'],
  sentinel: ['sfx/c15/centinela.mp3', 'alarm'],
  phoenix: ['sfx/c15/phoenix.mp3', 'thunder'],
  swap: ['sfx/c15/intercambio.mp3', 'whoosh'],
  morph: ['sfx/c15/transformacion.mp3', 'reveal'],
}
export const sfx15 = (k: keyof typeof SFX15) => {
  const [path, fb] = SFX15[k]
  audio.playClip(path, fb)
}

/* ───────────── Personajes (retrato opcional: images/acto-4/c15/cast/<id>.jpg) ───────────── */

const P = (id: string, name: string, mono: string, color: string): Person => ({ id, name, mono, color })

export const CAST15: Record<string, Person> = {
  charles: P('charles-xavier', 'Charles Xavier / Profesor X', 'CX', CEREBRO),
  erik: P('erik-lehnsherr', 'Erik Lehnsherr / Magneto', 'EL', MAG),
  scott: P('scott-summers', 'Scott Summers / Cíclope', 'SS', RUBY),
  hank: P('hank-mccoy', 'Hank McCoy / Bestia', 'HM', BEAST),
  raven: P('raven-darkholme', 'Raven Darkhölme / Mystique', 'RD', MYSTIQUE),
  kurt: P('kurt-wagner', 'Kurt Wagner / Nightcrawler', 'KW', KURT),
  remy: P('remy-lebeau', 'Remy LeBeau / Gambito', 'RL', GAMBIT),
  logan: P('logan', 'Logan / Wolverine', 'W', X_YELLOW),
  jean: P('jean-grey', 'Jean Grey', 'JG', PHOENIX),
  storm: P('storm', 'Ororo Munroe / Storm', 'ST', '#DDE6F2'),
  rogue: P('rogue', 'Rogue', 'RG', '#4FB86A'),
  bobby: P('iceman', 'Bobby Drake / Iceman', 'IC', '#9FE0FF'),
  kitty: P('kitty-pryde', 'Kitty Pryde', 'KP', '#E8A0C8'),
  colossus: P('colossus', 'Piotr Rasputin / Colossus', 'CO', '#A8B4C4'),
  shaw: P('sebastian-shaw', 'Sebastian Shaw', 'SH', '#C8A050'),
  trask: P('bolivar-trask', 'Bolivar Trask', 'BT', SENTINEL),
  laura: P('laura', 'Laura / X-23', 'X23', '#D8A040'),
  namor: P('namor', 'Namor', 'NM', '#2FB8A8'),
  kamala: P('kamala-khan', 'Kamala Khan / Ms. Marvel', 'KK', KAMALA),
  carol: P('carol-danvers', 'Carol Danvers / Captain Marvel', 'CD', CAROL),
  monica: P('monica-rambeau', 'Monica Rambeau', 'MR', MONICA),
  darbenn: P('dar-benn', 'Dar-Benn', 'DB', DAR_BENN),
  binary: P('maria-binary', 'Maria Rambeau / Binary (variante)', 'MB', '#FFB84A'),
}

/** Los siete X-Men confirmados oficialmente para Avengers: Doomsday (Disney+, guía del reparto). */
export const CONFIRMED_IDS = ['charles', 'erik', 'scott', 'hank', 'raven', 'kurt', 'remy'] as const
