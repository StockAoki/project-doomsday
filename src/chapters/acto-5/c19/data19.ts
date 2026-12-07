import { audio } from '../../../engine/audio'
import { createStore } from '../../../lib/createStore'
import { readJSON, writeJSON } from '../../../lib/storage'
import type { SfxName } from '../../../types/presentation'

/* ═══════════════════════════════════════════════════════════════
   Datos del Capítulo 19 (Secret Wars).
   HISTORIA DE LOS CÓMICS: Marvel Super Heroes Secret Wars (1984–85)
   y, sobre todo, Secret Wars (2015–16) de Jonathan Hickman y Esad
   Ribić, precedido por Avengers / New Avengers y «Time Runs Out».
   Nada de este capítulo modifica los estados narrativos del MCU de
   capítulos anteriores: los acontecimientos pertenecen a los cómics.
   Cuatro etapas visuales:
   1 · clásica (1984): colores intensos, tramas y viñetas.
   2 · colapso: negro, rojo, violeta y fracturas dimensionales.
   3 · Battleworld: blanco, dorado y plateado, arquitectura imperial.
   4 · renacimiento: azul, blanco y energía cósmica.
   Conexiones: LocalStorage doomsday:c19.
   ═══════════════════════════════════════════════════════════════ */

export type Dilemma = 'nunca' | 'depende' | 'nose' | 'prefiero-no'

export interface C19State {
  /** Elementos consultados por escena (clave = escena). */
  seen: Record<string, string[]>
  /** Escena 11: reflexión opcional de Fio (opinión personal, sin respuesta correcta). */
  dilemma: Dilemma | null
  dilemmaAt: number | null
  /** Escena 23: fragmentos añadidos por Fio al construir Battleworld. */
  fragmentsBuilt: number
  /** Escena 35: etapa más avanzada de la reconstrucción activada por Fio (0–5). */
  reconStage: number
  /** Escena 39: expediente de misterios guardado para el capítulo 20. */
  mysteriesAt: number | null
  /** Escena 41: capítulo completado. */
  doneAt: number | null
}

const EMPTY: C19State = { seen: {}, dilemma: null, dilemmaAt: null, fragmentsBuilt: 0, reconStage: 0, mysteriesAt: null, doneAt: null }
export const c19 = createStore<C19State>({ ...EMPTY, ...readJSON<Partial<C19State>>('c19', EMPTY) })
c19.subscribe(() => writeJSON('c19', c19.get()))

export const see19 = (key: string, id: string) => {
  const seen = c19.get().seen
  const cur = seen[key] ?? []
  if (!cur.includes(id)) c19.set({ seen: { ...seen, [key]: [...cur, id] } })
}
export const setDilemma19 = (v: Dilemma) => c19.set({ dilemma: v, dilemmaAt: Date.now() })
export const addFragment19 = () => c19.set({ fragmentsBuilt: c19.get().fragmentsBuilt + 1 })
export const setRecon19 = (n: number) => {
  if (n > c19.get().reconStage) c19.set({ reconStage: n })
}
export const markOnce19 = (k: 'mysteriesAt' | 'doneAt') => {
  if (!c19.get()[k]) c19.set({ [k]: Date.now() } as Partial<C19State>)
}

/* ───────────── Identidad visual ───────────── */

/** Etapa 1 · cómic clásico. */
export const POP_RED = '#E8312A'
export const POP_YELLOW = '#FFD23A'
export const POP_BLUE = '#2A6AE8'
export const PAPER = '#F4E8C8'
export const INK19 = '#111014'
/** Etapa 2 · colapso. */
export const RIFT_RED = '#FF3A4A'
export const RIFT_VIOLET = '#9A4AFF'
export const VOID19 = '#05030A'
/** Etapa 3 · Battleworld. */
export const GOLD19 = '#E8C25A'
export const IVORY19 = '#F4EFE2'
export const SILVER19 = '#C8CED8'
/** Etapa 4 · renacimiento. */
export const COSMIC = '#8FC8FF'
export const STAR = '#E8F0FF'
/** Personajes. */
export const DOOM19 = '#2FBF6A'
export const REED19 = '#4A8AF0'
export const OWEN = '#5FE0C8'
export const STRANGE19 = '#E0502A'
export const ULTIMATE = '#FF8A3A'
export const EARTH616 = '#4A9AFF'

export type Stage19 = 'classic' | 'collapse' | 'battle' | 'rebirth'

export const PAL19 = {
  classic: { primary: '#C8322A', secondary: '#120A0A', accent: '#FFD23A', glow: '#FFD23A', base: '#07050A' },
  collapse: { primary: '#8A1E3A', secondary: '#0A040E', accent: '#FFC0D0', glow: '#FF3A4A', base: '#040106' },
  violet: { primary: '#5A2AA8', secondary: '#08041A', accent: '#E0C8FF', glow: '#9A4AFF', base: '#03010A' },
  battle: { primary: '#A88A3A', secondary: '#141006', accent: '#F4EFE2', glow: '#E8C25A', base: '#080603' },
  silver: { primary: '#6A7488', secondary: '#0A0C12', accent: '#F4EFE2', glow: '#C8CED8', base: '#040508' },
  rebirth: { primary: '#2A5AA8', secondary: '#040A1A', accent: '#E8F0FF', glow: '#8FC8FF', base: '#01030A' },
  void: { primary: '#1A1A2A', secondary: '#020206', accent: '#C8C8D8', glow: '#6A6A8A', base: '#000002' },
  doom: { primary: '#1F8A4C', secondary: '#06140C', accent: '#D8E2DC', glow: '#3FD07A', base: '#020604' },
}

/** Etapa 1: papel de cómic con trama de puntos. */
export const COMIC_BG = {
  backgroundColor: '#0E0A12',
  backgroundImage: 'radial-gradient(rgb(255 210 58 / 0.16) 1px, transparent 1.4px), radial-gradient(ellipse at 50% 40%, rgb(232 49 42 / 0.22), transparent 70%)',
  backgroundSize: '0.9cqw 0.9cqw, 100% 100%',
}
/** Etapa 2: grietas rojas y violetas sobre negro. */
export const RIFT_BG = {
  backgroundColor: VOID19,
  backgroundImage: 'radial-gradient(ellipse at 30% 30%, rgb(154 74 255 / 0.16), transparent 55%), radial-gradient(ellipse at 75% 70%, rgb(255 58 74 / 0.14), transparent 55%)',
}
/** Etapa 3: mármol imperial blanco y dorado. */
export const IMPERIAL19_BG = {
  backgroundColor: '#0C0A06',
  backgroundImage: 'radial-gradient(ellipse at 50% 20%, rgb(232 194 90 / 0.2), transparent 60%), linear-gradient(90deg, rgb(244 239 226 / 0.04) 1px, transparent 1px)',
  backgroundSize: '100% 100%, 6cqw 100%',
}
/** Etapa 4: azul cósmico. */
export const COSMOS_BG = {
  backgroundColor: '#01030A',
  backgroundImage: 'radial-gradient(ellipse at 50% 50%, rgb(143 200 255 / 0.14), transparent 65%), radial-gradient(ellipse at 20% 80%, rgb(184 154 255 / 0.1), transparent 50%)',
}

export const btn19 = 'border px-[1cqw] py-[0.55cqh] font-hud text-[0.78cqw] font-bold uppercase tracking-[0.16em] text-white transition-colors hover:bg-white/10'

/* ───────────── Recursos opcionales (ver ASSETS.md) ───────────── */

export const IMG19 = 'images/acto-5/c19'
export const MEDIA19 = {
  /** Portadas oficiales (arte autorizado, opcional). */
  cover1984: `${IMG19}/secret-wars-1984-1.jpg`,
  cover1984n8: `${IMG19}/secret-wars-1984-8.jpg`,
  /** Mapa oficial de Battleworld (si se dispone de él, sustituye al mapa conceptual de la escena 24). */
  battleworldMap: `${IMG19}/battleworld-mapa.jpg`,
  reedDoom: `${IMG19}/reed-vs-doom.jpg`,
}
/** Retratos propios del capítulo (images/acto-5/c19/cast/<id>.jpg). */
export const CAST_DIR19 = `${IMG19}/cast`

const SFX19: Record<string, [string, SfxName]> = {
  pow: ['sfx/c19/golpe-comic.mp3', 'impact'],
  cosmic: ['sfx/c19/energia-cosmica.mp3', 'reveal'],
  rift: ['sfx/c19/fractura.mp3', 'thunder'],
  alarm: ['sfx/c19/incursion.mp3', 'alarm'],
  throne: ['sfx/c19/trono.mp3', 'impact'],
  hammer: ['sfx/c19/martillo.mp3', 'thunder'],
  create: ['sfx/c19/creacion.mp3', 'unlock'],
  silence: ['sfx/c19/silencio.mp3', 'whoosh'],
  doom: ['sfx/c17/doom.mp3', 'thunder'],
}
export const sfx19 = (k: keyof typeof SFX19) => {
  const [path, fb] = SFX19[k]
  audio.playClip(path, fb)
}
