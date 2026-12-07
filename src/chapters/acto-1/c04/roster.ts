import type { Side } from './decisions'

/* ═══════════════════════════════════════════════════════════════
   Plantel de Civil War (y personajes que aparecen en el capítulo).
   Retrato opcional: images/acto-1/c04/heroes/<id>.jpg (ver ASSETS.md).
   ═══════════════════════════════════════════════════════════════ */

export type RosterId =
  | 'iron-man'
  | 'war-machine'
  | 'widow'
  | 'vision'
  | 'panther'
  | 'spider'
  | 'cap'
  | 'bucky'
  | 'falcon'
  | 'wanda'
  | 'hawkeye'
  | 'ant-man'

export interface RosterHero {
  id: RosterId
  alias: string
  name: string
  side: Side
  color: string
  /** Siglas del monograma cuando no hay retrato. */
  mono: string
  abilities: string
  story: string
  motivation: string
  /** Estadísticas de "videojuego" (0–10) solo como recurso visual. */
  stats: [number, number, number]
}

export const ROSTER: RosterHero[] = [
  {
    id: 'iron-man',
    alias: 'Iron Man',
    name: 'Tony Stark',
    side: 'iron',
    color: '#E0A42B',
    mono: 'IM',
    abilities: 'Armadura de alta tecnología, vuelo y rayos repulsores.',
    story: 'Creó a Ultrón queriendo proteger el mundo. Sokovia le pesa en la conciencia.',
    motivation: 'Cree que los Avengers necesitan límites y supervisión.',
    stats: [8, 9, 10],
  },
  {
    id: 'war-machine',
    alias: 'War Machine',
    name: 'James Rhodes',
    side: 'iron',
    color: '#9AA3AD',
    mono: 'WM',
    abilities: 'Armadura militar con armamento pesado.',
    story: 'Coronel de la Fuerza Aérea y mejor amigo de Tony.',
    motivation: 'Como militar, confía en las órdenes y en la cadena de mando.',
    stats: [8, 7, 7],
  },
  {
    id: 'widow',
    alias: 'Black Widow',
    name: 'Natasha Romanoff',
    side: 'iron',
    color: '#FF5A5F',
    mono: 'BW',
    abilities: 'Espía de élite, combate cuerpo a cuerpo.',
    story: 'Exagente de S.H.I.E.L.D. y gran amiga de Steve.',
    motivation: 'Firma para evitar algo peor… sin dejar de cuidar a Steve.',
    stats: [6, 8, 9],
  },
  {
    id: 'vision',
    alias: 'Vision',
    name: 'Androide sintético',
    side: 'iron',
    color: '#E0436B',
    mono: 'VI',
    abilities: 'Atraviesa objetos, cambia su densidad, rayo de la Gema de la Mente.',
    story: 'Nació en La era de Ultrón con la Gema de la Mente en la frente.',
    motivation: 'Calcula que el poder de los Avengers atrae catástrofes y debe controlarse.',
    stats: [9, 7, 10],
  },
  {
    id: 'panther',
    alias: 'Black Panther',
    name: "T'Challa",
    side: 'iron',
    color: '#9B6BFF',
    mono: 'BP',
    abilities: 'Traje de vibranium que absorbe impactos, fuerza y agilidad.',
    story: "Príncipe de Wakanda. Su padre, el rey T'Chaka, muere en Viena.",
    motivation: 'Quiere atrapar a Bucky, a quien cree culpable.',
    stats: [8, 9, 8],
  },
  {
    id: 'spider',
    alias: 'Spider-Man',
    name: 'Peter Parker',
    side: 'iron',
    color: '#E33B3B',
    mono: 'SM',
    abilities: 'Fuerza, agilidad, sentido arácnido y lanzarredes caseros.',
    story: 'Un adolescente de Queens. Tony lo recluta en persona.',
    motivation: 'Admira a Tony y quiere demostrar lo que vale.',
    stats: [7, 10, 7],
  },
  {
    id: 'cap',
    alias: 'Capitán América',
    name: 'Steve Rogers',
    side: 'cap',
    color: '#4F86FF',
    mono: 'CA',
    abilities: 'Supersoldado, estratega y escudo de vibranium.',
    story: 'Vio cómo HYDRA se escondía dentro de S.H.I.E.L.D.',
    motivation: 'Teme que la política decida cuándo se puede salvar a alguien.',
    stats: [8, 8, 9],
  },
  {
    id: 'bucky',
    alias: 'Soldado del Invierno',
    name: 'Bucky Barnes',
    side: 'cap',
    color: '#8FA3B8',
    mono: 'WS',
    abilities: 'Brazo metálico, entrenamiento de asesino de HYDRA.',
    story: 'Mejor amigo de Steve desde la infancia. HYDRA lo controló durante décadas.',
    motivation: 'Lo acusan de un atentado que no cometió.',
    stats: [9, 8, 7],
  },
  {
    id: 'falcon',
    alias: 'Falcon',
    name: 'Sam Wilson',
    side: 'cap',
    color: '#C24A3A',
    mono: 'FA',
    abilities: 'Alas mecánicas y su dron Redwing.',
    story: 'Exparacaidista. Ayudó a Steve contra HYDRA.',
    motivation: 'Lealtad total a Steve.',
    stats: [6, 9, 7],
  },
  {
    id: 'wanda',
    alias: 'Scarlet Witch',
    name: 'Wanda Maximoff',
    side: 'cap',
    color: '#E0315C',
    mono: 'SW',
    abilities: 'Telequinesis y manipulación mental.',
    story: 'Perdió a su hermano Pietro en Sokovia. Lagos la marcó.',
    motivation: 'No quiere que la encierren por ser peligrosa.',
    stats: [10, 6, 7],
  },
  {
    id: 'hawkeye',
    alias: 'Hawkeye',
    name: 'Clint Barton',
    side: 'cap',
    color: '#B48CFF',
    mono: 'HE',
    abilities: 'Puntería perfecta y flechas especiales.',
    story: 'Se había retirado con su familia tras Sokovia.',
    motivation: 'Le debe una a Pietro: viene a ayudar a Wanda.',
    stats: [5, 7, 9],
  },
  {
    id: 'ant-man',
    alias: 'Ant-Man',
    name: 'Scott Lang',
    side: 'cap',
    color: '#E0503A',
    mono: 'AM',
    abilities: 'Encoge o crece con las partículas Pym.',
    story: 'Exladrón reformado. Falcon lo recluta para la misión.',
    motivation: 'Ayudar al Capitán América, su ídolo.',
    stats: [7, 7, 6],
  },
]

export const ROSTER_BY_ID = Object.fromEntries(ROSTER.map((h) => [h.id, h])) as Record<RosterId, RosterHero>
export const TEAM_IRON = ROSTER.filter((h) => h.side === 'iron')
export const TEAM_CAP = ROSTER.filter((h) => h.side === 'cap')
