import { audio } from '../../../engine/audio'
import { createStore } from '../../../lib/createStore'
import { readJSON, writeJSON } from '../../../lib/storage'
import type { SfxName } from '../../../types/presentation'
import type { Person } from '../../acto-3/c12/data12'

/* ═══════════════════════════════════════════════════════════════
   Datos del Capítulo 16 (Los Cuatro Fantásticos).
   Producción principal: The Fantastic Four: First Steps (2025).
   Identidad retrofuturista de los años 60 (azul celeste, blanco,
   crema, plateado y naranja suave) que se oscurece con Galactus y
   vira al verde metálico con Doctor Doom.
   Conexiones: LocalStorage doomsday:c16.
   ═══════════════════════════════════════════════════════════════ */

export interface C16State {
  /** Escena 3: instrumentos del laboratorio de Reed consultados. */
  labSeen: string[]
  /** Escena 4: demostraciones de campos de fuerza consultadas. */
  fieldsSeen: string[]
  /** Escena 7: relaciones familiares consultadas. */
  bondsSeen: string[]
  /** Escena 8: zonas del Edificio Baxter exploradas. */
  zonesSeen: string[]
  /** Escena 14: escalas comparadas. */
  scaleSeen: string[]
  /** Escena 15: etapas del viaje exploradas. */
  legsSeen: string[]
  /** Escena 19: instalaciones de puentes activadas (simulación). */
  bridgesOn: string[]
  bridgeSimAt: number | null
  /** Escena 20: el plan de traslado deja de ser viable. */
  bridgeFailAt: number | null
  /** Escena 21: mensajes de Shalla-Bal analizados. */
  signalsRead: string[]
  /** Escena 23: aportaciones consultadas en la batalla. */
  contribSeen: string[]
  /** Escena 26: expediente de Franklin registrado para los capítulos 17, 19 y 20. */
  franklinFileAt: number | null
  /** Escena 28: primera aparición de Doctor Doom vista. */
  doomAt: number | null
  /** Escena 29: conexión narrativa pendiente 828 ↔ 616 registrada. */
  linkAt: number | null
  /** Escena 30: expedientes consultados. */
  filesSeen: string[]
  /** Escena 31: realidades consultadas (archivo reutilizable en el Capítulo 20). */
  realitiesSeen: string[]
  /** Escena 34: Acto IV completado. */
  doneAt: number | null
  actDoneAt: number | null
}

const EMPTY: C16State = {
  labSeen: [],
  fieldsSeen: [],
  bondsSeen: [],
  zonesSeen: [],
  scaleSeen: [],
  legsSeen: [],
  bridgesOn: [],
  bridgeSimAt: null,
  bridgeFailAt: null,
  signalsRead: [],
  contribSeen: [],
  franklinFileAt: null,
  doomAt: null,
  linkAt: null,
  filesSeen: [],
  realitiesSeen: [],
  doneAt: null,
  actDoneAt: null,
}
export const c16 = createStore<C16State>({ ...EMPTY, ...readJSON<Partial<C16State>>('c16', EMPTY) })
c16.subscribe(() => writeJSON('c16', c16.get()))

type ListKey = 'labSeen' | 'fieldsSeen' | 'bondsSeen' | 'zonesSeen' | 'scaleSeen' | 'legsSeen' | 'bridgesOn' | 'signalsRead' | 'contribSeen' | 'filesSeen' | 'realitiesSeen'
export const addTo16 = (k: ListKey, id: string) => {
  const cur = c16.get()[k]
  if (!cur.includes(id)) c16.set({ [k]: [...cur, id] } as Partial<C16State>)
}
type StampKey = 'bridgeSimAt' | 'bridgeFailAt' | 'franklinFileAt' | 'doomAt' | 'linkAt' | 'doneAt' | 'actDoneAt'
export const markOnce16 = (k: StampKey) => {
  if (!c16.get()[k]) c16.set({ [k]: Date.now() } as Partial<C16State>)
}

/* ───────────── Identidad visual ───────────── */

export const SKY = '#7EC8E8'
export const CREAM = '#F2E6C8'
export const PAPER = '#F6F1E4'
export const SILVER16 = '#C8D2E0'
export const ORANGE = '#F2A65A'
export const TEAL = '#1E5A6E'
export const NAVY = '#0B2433'
export const FF = '#3A8BFF'
export const REED = '#4A9CFF'
export const SUE = '#9FD8FF'
export const JOHNNY = '#FF8A3A'
export const BEN = '#D88A4A'
export const FRANKLIN = '#FFD27A'
export const SURFER = '#DDE8F6'
export const GALACTUS = '#7A4AC8'
export const VOID = '#05040C'
export const DOOM = '#3FA860'
export const DOOM_DARK = '#0B1A10'
export const METAL = '#AEB8B4'
export const ALERT = '#FF5A4A'
export const HERBIE = '#E8E2CF'

export const PAL16 = {
  retro: { primary: '#2E7A96', secondary: '#0B2433', accent: '#F2E6C8', glow: '#7EC8E8', base: '#06141C' },
  warm: { primary: '#B8743A', secondary: '#1A1410', accent: '#FFE8C2', glow: '#F2A65A', base: '#0C0806' },
  space: { primary: '#1E3A6E', secondary: '#05081A', accent: '#DDE8F6', glow: '#7EC8E8', base: '#02030A' },
  surfer: { primary: '#5A6A8A', secondary: '#060812', accent: '#FFFFFF', glow: '#DDE8F6', base: '#020308' },
  galactus: { primary: '#3A1E6A', secondary: '#07040F', accent: '#C8B4FF', glow: '#7A4AC8', base: '#020106' },
  franklin: { primary: '#B8862A', secondary: '#140C04', accent: '#FFF2C8', glow: '#FFD27A', base: '#070402' },
  bridge: { primary: '#1E6A8A', secondary: '#04101A', accent: '#BFF4FF', glow: '#5AD8FF', base: '#02070C' },
  alert: { primary: '#6A1E1E', secondary: '#120404', accent: '#FFC2B4', glow: '#FF5A4A', base: '#060202' },
  doom: { primary: '#1E5A32', secondary: '#050B07', accent: '#C8D2CC', glow: '#3FA860', base: '#020403' },
  cosmic: { primary: '#2B44C9', secondary: '#0B0F2E', accent: '#F5C518', glow: '#6B7CFF', base: '#05061A' },
}

/** Fondo de plano arquitectónico (cuadrícula azul celeste sobre papel oscuro). */
export const BLUEPRINT_BG = {
  backgroundColor: '#0B2433',
  backgroundImage: 'linear-gradient(rgb(126 200 232 / 0.12) 1px, transparent 1px), linear-gradient(90deg, rgb(126 200 232 / 0.12) 1px, transparent 1px), linear-gradient(rgb(126 200 232 / 0.05) 1px, transparent 1px), linear-gradient(90deg, rgb(126 200 232 / 0.05) 1px, transparent 1px)',
  backgroundSize: '6cqw 6cqw, 6cqw 6cqw, 1.5cqw 1.5cqw, 1.5cqw 1.5cqw',
}

export const btn16 = 'rounded-full border px-[1.1cqw] py-[0.6cqh] font-hud text-[0.8cqw] font-bold uppercase tracking-[0.2em] text-white transition-colors hover:bg-white/10'

/* ───────────── Recursos opcionales ───────────── */

export const CAST_DIR16 = 'images/acto-4/c16/cast'

export const MEDIA16 = {
  city: 'images/acto-4/c16/tierra-828.jpg',
  baxter: 'images/acto-4/c16/edificio-baxter.jpg',
  surfer: 'images/acto-4/c16/silver-surfer.jpg',
  galactus: 'images/acto-4/c16/galactus.jpg',
  doomScene: 'images/acto-4/c16/doom-mitad-creditos.jpg',
  midCredits: 'videos/acto-4/c16/first-steps-mitad-creditos.mp4',
  ambience: 'sfx/c16/habitacion-ambiente.mp3',
}

const SFX16: Record<string, [string, SfxName]> = {
  stretch: ['sfx/c16/estirar.mp3', 'whoosh'],
  field: ['sfx/c16/campo-fuerza.mp3', 'reveal'],
  flame: ['sfx/c16/llamarada.mp3', 'whoosh'],
  rock: ['sfx/c16/roca.mp3', 'impact'],
  tv: ['sfx/c16/television.mp3', 'scan'],
  herbie: ['sfx/c16/herbie.mp3', 'boot'],
  surfer: ['sfx/c16/silver-surfer.mp3', 'whoosh'],
  galactus: ['sfx/c16/galactus.mp3', 'thunder'],
  bridge: ['sfx/c16/puente.mp3', 'scan'],
  failure: ['sfx/c16/fallo.mp3', 'alarm'],
  heart: ['sfx/c16/latido.mp3', 'reveal'],
  doom: ['sfx/c16/doom.mp3', 'thunder'],
}
export const sfx16 = (k: keyof typeof SFX16) => {
  const [path, fb] = SFX16[k]
  audio.playClip(path, fb)
}

/* ───────────── Personajes (retrato opcional: images/acto-4/c16/cast/<id>.jpg) ───────────── */

const P = (id: string, name: string, mono: string, color: string): Person => ({ id, name, mono, color })

export const CAST16: Record<string, Person> = {
  reed: P('reed-richards', 'Reed Richards / Mister Fantastic', 'RR', REED),
  sue: P('sue-storm', 'Sue Storm / Invisible Woman', 'SS', SUE),
  johnny: P('johnny-storm', 'Johnny Storm / Human Torch', 'JS', JOHNNY),
  ben: P('ben-grimm', 'Ben Grimm / The Thing', 'BG', BEN),
  franklin: P('franklin-richards', 'Franklin Richards', 'FR', FRANKLIN),
  shalla: P('shalla-bal', 'Shalla-Bal / Silver Surfer', 'SB', SURFER),
  galactus: P('galactus', 'Galactus', 'G', GALACTUS),
  herbie: P('herbie', 'H.E.R.B.I.E.', 'H', HERBIE),
  mole: P('mole-man', 'Mole Man', 'MM', '#A8884A'),
  doom: P('doctor-doom', 'Doctor Doom', 'D', DOOM),
}

export const FOUR = ['reed', 'sue', 'johnny', 'ben'] as const
export type FourId = (typeof FOUR)[number]
export const FOUR_COLOR: Record<FourId, string> = { reed: REED, sue: SUE, johnny: JOHNNY, ben: BEN }
