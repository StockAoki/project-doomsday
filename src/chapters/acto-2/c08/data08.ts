import { createStore } from '../../../lib/createStore'
import { readJSON, writeJSON } from '../../../lib/storage'
import type { Who } from '../../shared/tva/TvaKit'
import { HUNTER, HWR, LOKI_GREEN, MOBIUS, SYLVIE, TVA } from '../../shared/tva/tvaTheme'

/* ═══════════════════════════════════════════════════════════════
   Datos del Capítulo 08 (Loki, temporada 1).
   Expediente de agente temporal de Fio: LocalStorage doomsday:c08.
   ═══════════════════════════════════════════════════════════════ */

export type Choice = 'A' | 'B'

export interface C08File {
  /** Escena 20: qué habría hecho Fio en la Ciudadela. */
  decision: Choice | null
  decidedAt: number | null
  /** Escena 16: expediente de Alioth guardado (para Deadpool & Wolverine). */
  aliothSavedAt: number | null
  /** Escena 7: récord del simulador. */
  sim: { branches: number; anomalies: number; prunes: number } | null
  /** Escena 23: certificado de agente temporal. */
  certifiedAt: number | null
  examScore: { score: number; max: number } | null
  /** Escena 22: referencia para la temporada 2 de Loki. */
  season2At: number | null
}

const EMPTY: C08File = { decision: null, decidedAt: null, aliothSavedAt: null, sim: null, certifiedAt: null, examScore: null, season2At: null }

export const tvaFile = createStore<C08File>(readJSON('c08', EMPTY))
tvaFile.subscribe(() => writeJSON('c08', tvaFile.get()))

export function saveDecision(c: Choice) {
  tvaFile.set({ decision: c, decidedAt: Date.now() })
}

export function saveAlioth() {
  if (!tvaFile.get().aliothSavedAt) tvaFile.set({ aliothSavedAt: Date.now() })
}

export function saveSeason2() {
  if (!tvaFile.get().season2At) tvaFile.set({ season2At: Date.now() })
}

export function saveSim(s: { branches: number; anomalies: number; prunes: number }) {
  const prev = tvaFile.get().sim
  tvaFile.set({ sim: prev ? { branches: Math.max(prev.branches, s.branches), anomalies: Math.max(prev.anomalies, s.anomalies), prunes: Math.max(prev.prunes, s.prunes) } : s })
}

export const fmtDate = (t: number) => new Date(t).toLocaleDateString('es', { day: 'numeric', month: 'long', year: 'numeric' })

/* ───────────── Personajes ───────────── */

const P = (id: string, name: string, mono: string, color: string): Who => ({ id, name, mono, color })

/** Retrato opcional: images/acto-2/c08/cast/<id>.jpg (ver ASSETS.md). */
export const CAST: Record<string, Who> = {
  loki: P('loki', 'Loki · variante 2012', 'L', LOKI_GREEN),
  lokiMain: P('loki-principal', 'Loki · universo principal', 'L', '#2E8A55'),
  sylvie: P('sylvie', 'Sylvie', 'S', SYLVIE),
  mobius: P('mobius', 'Mobius M. Mobius', 'MM', MOBIUS),
  b15: P('hunter-b15', 'Hunter B-15', 'B15', HUNTER),
  ravonna: P('ravonna', 'Ravonna Renslayer', 'RR', '#C98A5A'),
  casey: P('casey', 'Casey', 'C', TVA.amber),
  classic: P('classic-loki', 'Classic Loki', 'CL', '#3FA05A'),
  kid: P('kid-loki', 'Kid Loki', 'KL', '#7AD88A'),
  boastful: P('boastful-loki', 'Boastful Loki', 'BL', '#D8B04A'),
  alligator: P('alligator-loki', 'Alligator Loki', 'AL', '#6AA83A'),
  president: P('president-loki', 'President Loki', 'PL', '#5A8AD8'),
  hwr: P('he-who-remains', 'Aquel que Permanece', 'HR', HWR),
}

/* ───────────── Escena 5 · fichas de identidad temporal ───────────── */

export interface Identity {
  id: string
  who: Who
  origin: string
  rows: { k: string; v: string }[]
  sealed?: boolean
}

export const IDENTITIES: Identity[] = [
  {
    id: 'main',
    who: CAST.lokiMain,
    origin: 'Sagrada Línea Temporal · el Loki de las películas',
    rows: [
      { k: 'Apariencia', v: 'Hombre asgardiano, pelo negro, cuernos dorados en ocasiones especiales.' },
      { k: 'Personalidad', v: 'Empieza ambicioso y resentido; con los años se vuelve más leal a Thor.' },
      { k: 'Historia', v: 'Invade Nueva York (2012), pierde a Frigga (2013), se reconcilia con Thor (Ragnarok).' },
      { k: 'Decisiones', v: 'Entrega el Teseracto a Thanos para salvar a Thor y se enfrenta a él.' },
      { k: 'Destino', v: 'Muere a manos de Thanos al principio de Infinity War (Capítulo 05).' },
    ],
  },
  {
    id: '2012',
    who: CAST.loki,
    origin: 'Rama nacida en Nueva York, 2012 (Endgame)',
    rows: [
      { k: 'Apariencia', v: 'La misma que el Loki de 2012: acaba de perder la batalla de Nueva York.' },
      { k: 'Personalidad', v: 'Orgulloso y manipulador; aún cree en su "glorioso propósito".' },
      { k: 'Historia', v: 'Idéntica hasta 2012. Después escapa con el Teseracto y la TVA lo arresta.' },
      { k: 'Decisiones', v: 'Coger el Teseracto y huir: una decisión que el otro Loki nunca tomó.' },
      { k: 'Destino', v: 'Abierto: es el protagonista de la serie Loki.' },
    ],
  },
  {
    id: 'sylvie',
    who: CAST.sylvie,
    origin: 'Otra línea temporal (la presentaremos en la escena 11)',
    rows: [
      { k: 'Apariencia', v: 'Una mujer: no se parece físicamente al Loki que conocemos.' },
      { k: 'Personalidad', v: 'Desconfiada, decidida, acostumbrada a sobrevivir sola.' },
      { k: 'Historia', v: 'La TVA la arrestó cuando era niña. Escapó y vivió huyendo.' },
      { k: 'Decisiones', v: 'Atacar a la TVA en lugar de esconderse para siempre.' },
      { k: 'Destino', v: 'Rechaza el nombre "Loki": prefiere llamarse Sylvie.' },
    ],
  },
  {
    id: 'others',
    who: P('otros', 'Otras variantes', '?', '#8A7A6A'),
    origin: 'Expediente sellado',
    sealed: true,
    rows: [
      { k: 'Estado', v: 'Se abrirá en la escena 15: algunas variantes de Loki son muy, muy diferentes.' },
    ],
  },
]

/* ───────────── Escena 15 · variantes en el Vacío ───────────── */

export interface LokiVariant {
  id: string
  who: Who
  tagline: string
  known: string[]
  unknown: string
  traits: { k: string; v: number }[]
  /** Fondo y motivo visual propios. */
  bg: string
  motif: 'crown' | 'small' | 'armor' | 'scale' | 'suit'
}

export const VOID_LOKIS: LokiVariant[] = [
  {
    id: 'classic',
    who: CAST.classic,
    tagline: 'El veterano',
    known: ['Un Loki mayor, con el traje clásico verde y dorado.', 'En su realidad sobrevivió a Thanos engañándolo con una ilusión.', 'Vivió muchos años solo en un planeta lejano; cuando decidió volver con Thor, la TVA lo podó.', 'Sus ilusiones son enormes: más tarde creará una Asgard entera.'],
    unknown: 'La serie no cuenta el resto de su vida antes de la TVA.',
    traits: [
      { k: 'Ilusiones', v: 0.98 },
      { k: 'Ambición', v: 0.25 },
      { k: 'Sabiduría', v: 0.9 },
    ],
    bg: 'linear-gradient(160deg, #0f2a16, #050a06)',
    motif: 'crown',
  },
  {
    id: 'kid',
    who: CAST.kid,
    tagline: 'El rey del Vacío',
    known: ['Un Loki niño que manda en el refugio de los Lokis del Vacío.', 'Dice que mató a su Thor.', 'Conoce bien el Vacío y a Alioth.'],
    unknown: 'La serie no muestra cómo ocurrió lo de su Thor.',
    traits: [
      { k: 'Liderazgo', v: 0.75 },
      { k: 'Astucia', v: 0.8 },
      { k: 'Edad', v: 0.15 },
    ],
    bg: 'linear-gradient(160deg, #13301c, #060c08)',
    motif: 'small',
  },
  {
    id: 'boastful',
    who: CAST.boastful,
    tagline: 'El fanfarrón',
    known: ['Presume de grandes victorias (según él, reunió las Gemas del Infinito y venció a héroes de la Tierra).', 'Traiciona a los demás Lokis y se alía con President Loki.'],
    unknown: 'Nada de lo que presume se muestra en la serie: es su versión.',
    traits: [
      { k: 'Arrogancia', v: 0.98 },
      { k: 'Lealtad', v: 0.05 },
      { k: 'Fiabilidad', v: 0.1 },
    ],
    bg: 'linear-gradient(160deg, #2a220a, #0a0804)',
    motif: 'armor',
  },
  {
    id: 'alligator',
    who: CAST.alligator,
    tagline: 'El inesperado',
    known: ['Un caimán con un pequeño casco con cuernos. Los otros Lokis lo aceptan como uno de ellos.', 'Según Kid Loki, lo podaron por comerse "el gato equivocado" del vecino.'],
    unknown: 'La serie no explica cómo un caimán puede ser una variante de Loki: ni lo intenta.',
    traits: [
      { k: 'Mordisco', v: 0.95 },
      { k: 'Palabras', v: 0 },
      { k: 'Lealtad', v: 0.8 },
    ],
    bg: 'linear-gradient(160deg, #142a0c, #050a03)',
    motif: 'scale',
  },
  {
    id: 'president',
    who: CAST.president,
    tagline: 'El político',
    known: ['Un Loki con traje que dirige su propio ejército de variantes de Loki.', 'Traiciona a todos… y su ejército lo traiciona a él enseguida.'],
    unknown: 'La serie no cuenta su historia antes del Vacío.',
    traits: [
      { k: 'Ambición', v: 1 },
      { k: 'Carisma', v: 0.7 },
      { k: 'Lealtad', v: 0.05 },
    ],
    bg: 'linear-gradient(160deg, #0c1a30, #04070c)',
    motif: 'suit',
  },
]

/* ───────────── Escena 9 · archivos temporales ───────────── */

export interface Memory {
  id: string
  title: string
  film: string
  chapter: string
  text: string
  color: string
}

export const MEMORIES: Memory[] = [
  { id: 'frigga', title: 'La muerte de Frigga', film: 'Thor: The Dark World · 2013', chapter: 'Capítulos 03 y 05', text: 'Loki, encerrado, le indica a un atacante el camino por las mazmorras de Asgard. Ese atacante acaba matando a Frigga, su madre. Loki descubre que él tuvo parte de la culpa.', color: '#E8C27A' },
  { id: 'thor', title: 'Su relación con Thor', film: 'Thor · The Dark World · Ragnarok', chapter: 'Capítulos 01 y 05', text: 'Rivalidad, envidia, engaños y traiciones… pero también un vínculo que ninguno de los dos consigue romper.', color: '#9FD3FF' },
  { id: 'hug', title: 'La reconciliación', film: 'Thor: Ragnarok · 2017', chapter: 'Capítulo 05', text: 'Loki vuelve para ayudar a Thor a salvar al pueblo de Asgard. Los hermanos se reconcilian.', color: '#F2C14E' },
  { id: 'thanos', title: 'La muerte a manos de Thanos', film: 'Avengers: Infinity War · 2018', chapter: 'Capítulo 05', text: 'Loki se enfrenta a Thanos para proteger a Thor. Thanos lo mata.', color: '#7A3FD1' },
]

/* ───────────── Escena 13 · expedientes de la investigación ───────────── */

export interface CaseFile {
  id: string
  title: string
  official: string
  truth: string
  who?: Who
}

export const CASE_FILES: CaseFile[] = [
  { id: 'staff', title: 'Personal de la TVA', official: 'Los agentes fueron creados por los Guardianes del Tiempo para proteger la Sagrada Línea Temporal.', truth: 'Todos son variantes sacadas de sus líneas temporales. Tuvieron vidas anteriores; sus recuerdos fueron borrados o suprimidos.' },
  { id: 'mobius', title: 'Mobius M. Mobius', official: 'Analista ejemplar. Sin incidencias.', truth: 'Empieza a cuestionar la versión oficial cuando Loki le cuenta que los agentes son variantes. Renslayer lo poda.', who: CAST.mobius },
  { id: 'b15', title: 'Hunter B-15', official: 'Cazadora leal. Sin pasado registrado.', truth: 'Sylvie le muestra un recuerdo de su vida anterior. B-15 descubre que fue alguien antes de la TVA y decide ayudarla.', who: CAST.b15 },
  { id: 'keepers', title: 'Los Guardianes del Tiempo', official: 'Los seres que crearon la TVA y vigilan el tiempo.', truth: 'Cuando Loki y Sylvie llegan hasta ellos, descubren que son androides: máquinas sin nadie dentro.' },
  { id: 'ravonna', title: 'Ravonna Renslayer', official: 'Jueza de la TVA. Defiende el orden.', truth: 'Protege el sistema aunque eso suponga podar a sus propios compañeros… y a Loki.', who: CAST.ravonna },
]
