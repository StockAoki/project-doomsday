import { createStore } from '../../../lib/createStore'
import { readJSON, writeJSON } from '../../../lib/storage'
import type { Who } from '../../shared/tva/TvaKit'
import { HUNTER, HWR, LOKI_GREEN, MOBIUS, SYLVIE, TVA } from '../../shared/tva/tvaTheme'

/* ═══════════════════════════════════════════════════════════════
   Datos del Capítulo 10 (Loki, temporada 2).
   Conexiones: LocalStorage doomsday:c10.
   ═══════════════════════════════════════════════════════════════ */

export interface C10State {
  /** Escena 22: ¿Fio mantiene o cambia su decisión del Capítulo 08? */
  reflection: 'keep' | 'change' | null
  reflectAt: number | null
  /** Escena 27: árbol multiversal completado. */
  treeAt: number | null
  /** Escena 29: informe de la variante cercana a Tierra-616 (enlace con Quantumania). */
  quantumAt: number | null
  /** Escena 33: anomalía relacionada con Wade Wilson (enlace con el Capítulo 11). */
  wadeAt: number | null
}

const EMPTY: C10State = { reflection: null, reflectAt: null, treeAt: null, quantumAt: null, wadeAt: null }
export const c10 = createStore<C10State>(readJSON('c10', EMPTY))
c10.subscribe(() => writeJSON('c10', c10.get()))

export const markOnce = (k: 'treeAt' | 'quantumAt' | 'wadeAt') => {
  if (!c10.get()[k]) c10.set({ [k]: Date.now() } as Partial<C10State>)
}

/* ───────────── Evolución cromática del capítulo (naranja → esmeralda) ───────────── */

export const EMERALD = '#3FD07A'
export const GOLD = '#E8C24A'

export const PAL10 = {
  tva: { primary: '#B8620F', secondary: '#1A0E04', accent: '#FFB43A', glow: '#FF8A00', base: '#070402' },
  alarm: { primary: '#A8321A', secondary: '#1A0704', accent: '#FFB49A', glow: '#E5482E', base: '#070202' },
  warm: { primary: '#8A5A2A', secondary: '#1a1008', accent: '#FFE0B0', glow: '#F2A33A', base: '#080503' },
  victorian: { primary: '#6a4a2a', secondary: '#120c06', accent: '#E8D2A8', glow: '#C89A4A', base: '#060403' },
  shift: { primary: '#4a6a2a', secondary: '#0a1206', accent: '#E8F0B0', glow: '#B8D84A', base: '#040603' },
  emerald: { primary: '#1A6A3A', secondary: '#04120A', accent: '#E8C24A', glow: '#3FD07A', base: '#020604' },
  cosmic: { primary: '#0E4A2A', secondary: '#020806', accent: '#F2D27A', glow: '#5BE38A', base: '#010302' },
  wade: { primary: '#8A1A1A', secondary: '#160404', accent: '#FFD84A', glow: '#E8322E', base: '#060202' },
}

/* ───────────── Personajes (retrato opcional: images/acto-2/c10/cast/<id>.jpg) ───────────── */

const P = (id: string, name: string, mono: string, color: string): Who => ({ id, name, mono, color })
export const CAST_DIR = 'images/acto-2/c10/cast'

export const CAST: Record<string, Who> = {
  loki: P('loki', 'Loki', 'L', LOKI_GREEN),
  mobius: P('mobius', 'Mobius', 'MM', MOBIUS),
  b15: P('hunter-b15', 'Hunter B-15', 'B15', HUNTER),
  sylvie: P('sylvie', 'Sylvie', 'S', SYLVIE),
  ob: P('ouroboros', 'Ouroboros (O.B.)', 'OB', '#E8A04A'),
  casey: P('casey', 'Casey', 'C', TVA.amber),
  dox: P('dox', 'General Dox', 'GD', '#9AA3AD'),
  ravonna: P('ravonna', 'Ravonna Renslayer', 'RR', '#C98A5A'),
  miss: P('miss-minutes', 'Miss Minutes', 'MM', TVA.orange),
  victor: P('victor-timely', 'Victor Timely', 'VT', '#C89A4A'),
  hwr: P('he-who-remains', 'Aquel que Permanece', 'HR', HWR),
}

/* ───────────── Escena 15 · las vidas que les arrebataron ───────────── */

export interface DoubleLife {
  id: string
  who: Who
  tva: { title: string; text: string }
  life: { title: string; text: string }
}

export const LIVES: DoubleLife[] = [
  { id: 'mobius', who: CAST.mobius, tva: { title: 'Analista de la TVA', text: 'Investigador tranquilo y curioso, obsesionado con las motos de agua… sin haber montado nunca en una.' }, life: { title: 'Don', text: 'Vende motos de agua y es padre de dos hijos. Tiene la vida que nunca supo que había perdido.' } },
  { id: 'b15', who: CAST.b15, tva: { title: 'Cazadora B-15', text: 'Una de las agentes más duras de la TVA. Gracias a Sylvie descubrió que era una variante.' }, life: { title: 'Doctora', text: 'Fuera de la TVA es médica: dedica su vida a cuidar de otras personas.' } },
  { id: 'casey', who: CAST.casey, tva: { title: 'Recepcionista', text: 'El empleado que guardaba Gemas del Infinito en un cajón (Capítulo 08).' }, life: { title: 'Prisionero fugitivo', text: 'En su línea temporal es un preso que intenta escapar de la cárcel.' } },
  { id: 'ob', who: CAST.ob, tva: { title: 'Reparaciones y mejoras', text: 'El técnico que conoce cada pieza de la TVA y escribió su manual.' }, life: { title: 'A.D. Doug', text: 'Científico y escritor de ciencia ficción. Su imaginación ya tenía algo de la TVA.' } },
  { id: 'sylvie', who: CAST.sylvie, tva: { title: 'La variante fugitiva', text: 'Pasó casi toda su vida huyendo de la TVA.' }, life: { title: 'La vida que eligió', text: 'Oklahoma, 1982: un trabajo sencillo, música, tiempo propio. Una vida normal.' } },
]

/* ───────────── Escena 28 · de villano a protector ───────────── */

export interface Milestone {
  id: string
  title: string
  when: string
  text: string
  /** 'main' = el Loki del universo principal (Acto I) · 'variant' = el Loki de la serie. */
  who: 'main' | 'shared' | 'variant'
  power: number
  care: number
}

export const EVOLUTION: Milestone[] = [
  { id: 'thor', title: 'La sombra de Thor', when: 'Thor · Capítulo 01', text: 'Crece sintiéndose inferior a su hermano y desea un trono.', who: 'shared', power: 0.7, care: 0.2 },
  { id: 'ny', title: 'La invasión de Nueva York', when: 'Avengers · Capítulo 02', text: 'Quiere gobernar la Tierra. Su "glorioso propósito" es el poder.', who: 'shared', power: 1, care: 0.05 },
  { id: 'escape', title: 'La fuga de 2012', when: 'Endgame · Capítulo 06', text: 'Coge el Teseracto y escapa: aquí nace la variante de la serie.', who: 'variant', power: 0.9, care: 0.1 },
  { id: 'tva', title: 'Llegada a la TVA', when: 'Loki T1 · Capítulo 08', text: 'Descubre su destino y empieza a cambiar.', who: 'variant', power: 0.6, care: 0.35 },
  { id: 'mobius', title: 'Amistad con Mobius', when: 'Loki T1–T2', text: 'Por primera vez tiene un amigo que confía en él.', who: 'variant', power: 0.4, care: 0.6 },
  { id: 'sylvie', title: 'Sylvie', when: 'Loki T1–T2', text: 'Se reconoce en otra variante y aprende a respetar sus decisiones.', who: 'variant', power: 0.35, care: 0.7 },
  { id: 'throne', title: 'El trono al final del tiempo', when: 'Loki T2 · este capítulo', text: 'Acepta un trono que no es poder, sino soledad y responsabilidad.', who: 'variant', power: 0.2, care: 1 },
]
