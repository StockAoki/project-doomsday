import type { GemId } from '../../acto-1/c03/gemData'

/* ═══════════════════════════════════════════════════════════════
   Datos de InfinityStoneReturnMap (shared/legacy).
   Reconstruye los OBJETIVOS CONOCIDOS de la última misión de Steve
   en Avengers: Endgame (2019): cada objeto vuelve al momento y
   lugar de donde se tomó durante el robo en el tiempo (Capítulo 06).
   La película NO muestra el recorrido ni el orden de las
   devoluciones: los destinos no van numerados y no hay ruta.
   ═══════════════════════════════════════════════════════════════ */

export interface ReturnObject {
  id: string
  name: string
  /** Gema asociada (para GemIcon); sin gema = Mjolnir u otro objeto. */
  gem?: GemId
  color: string
  /** Dónde y cuándo se obtuvo. */
  where: string
  /** Quién lo recuperó durante Endgame. */
  who: string
  /** Por qué debe devolverse. */
  why: string
  /** Acontecimiento relacionado de esa época. */
  event: string
}

export interface ReturnDestination {
  id: string
  year: string
  place: string
  color: string
  /** Posición en el mapa temporal conceptual (porcentaje del ancho / alto). */
  x: number
  y: number
  objects: ReturnObject[]
}

/** Regla mostrada en la película (Capítulo 06): por qué hay que devolverlas. */
export const RETURN_RULE =
  'En Endgame, la Ancestral advierte que quitar una gema de su línea temporal crea una realidad alternativa. Bruce promete devolverlas; antes de la última misión explica que deben volver al momento exacto en que se tomaron para no abrir realidades alternativas.'

const WHY_STONE = 'Debe volver al instante exacto en que se tomó para que esa línea temporal no quede sin su gema (regla explicada en la película).'

export const RETURN_DESTINATIONS: ReturnDestination[] = [
  {
    id: 'ny-2012',
    year: '2012',
    place: 'Nueva York',
    color: '#7FC4FF',
    x: 76,
    y: 26,
    objects: [
      {
        id: 'mente',
        name: 'Gema de la Mente',
        gem: 'mente',
        color: '#F2C53D',
        where: 'Dentro del cetro de Loki, en Nueva York, justo después de la batalla de 2012.',
        who: 'Steve Rogers, que engaña a los agentes de HYDRA infiltrados en S.H.I.E.L.D. para quedarse con el cetro.',
        why: WHY_STONE,
        event: 'La batalla de Nueva York de 2012: el nacimiento de los Avengers (Capítulo 02).',
      },
      {
        id: 'tiempo',
        name: 'Gema del Tiempo',
        gem: 'tiempo',
        color: '#34D399',
        where: 'En el Ojo de Agamotto, en el Sanctum Sanctorum de Nueva York (2012).',
        who: 'Bruce Banner. La Ancestral se la entrega cuando él promete devolverla.',
        why: 'La Ancestral solo acepta entregarla con la promesa de que volverá. ' + WHY_STONE,
        event: 'La conversación entre Bruce y la Ancestral sobre las realidades alternativas.',
      },
    ],
  },
  {
    id: 'asgard-2013',
    year: '2013',
    place: 'Asgard',
    color: '#E8C24A',
    x: 82,
    y: 54,
    objects: [
      {
        id: 'realidad',
        name: 'Gema de la Realidad',
        gem: 'realidad',
        color: '#E5484D',
        where: 'El Éter, dentro del cuerpo de Jane Foster, en Asgard (2013).',
        who: 'Rocket, que la extrae mientras Thor habla con su madre.',
        why: WHY_STONE,
        event: 'Asgard en 2013 (Thor: The Dark World): Thor reencuentra a Frigga el día de su muerte.',
      },
      {
        id: 'mjolnir',
        name: 'Mjolnir',
        color: '#C8D2E0',
        where: 'Asgard, 2013: el martillo de ese Thor del pasado.',
        who: 'Thor, que lo llama y descubre que todavía es digno.',
        why: 'Pertenece al Asgard de 2013. La película muestra a Steve llevándolo junto al maletín de las gemas; no explica más sobre su devolución.',
        event: 'Thor recupera la confianza en sí mismo al ver que el martillo responde.',
      },
    ],
  },
  {
    id: 'morag-2014',
    year: '2014',
    place: 'Morag',
    color: '#9B5CFF',
    x: 88,
    y: 80,
    objects: [
      {
        id: 'poder',
        name: 'Gema del Poder',
        gem: 'poder',
        color: '#9B5CFF',
        where: 'El Orbe, en un templo de Morag (2014).',
        who: 'Rhodey y Nebula, antes de que Peter Quill llegue a por él.',
        why: WHY_STONE,
        event: 'El inicio de Guardianes de la Galaxia (2014): Quill debía encontrar el Orbe allí.',
      },
    ],
  },
  {
    id: 'vormir-2014',
    year: '2014',
    place: 'Vormir',
    color: '#F2A23A',
    x: 62,
    y: 72,
    objects: [
      {
        id: 'alma',
        name: 'Gema del Alma',
        gem: 'alma',
        color: '#F2A23A',
        where: 'En lo alto de Vormir (2014), custodiada por Red Skull.',
        who: 'Clint Barton. Natasha Romanoff se sacrifica para que la consigan.',
        why: WHY_STONE + ' La película no muestra cómo se devuelve esta gema.',
        event: 'El sacrificio de Natasha (Capítulo 06).',
      },
    ],
  },
  {
    id: 'lehigh-1970',
    year: '1970',
    place: 'Campamento Lehigh',
    color: '#5A8AE8',
    x: 16,
    y: 46,
    objects: [
      {
        id: 'espacio',
        name: 'Gema del Espacio',
        gem: 'espacio',
        color: '#3D8BFF',
        where: 'El Teseracto, en una base militar de Nueva Jersey (Campamento Lehigh, 1970).',
        who: 'Tony Stark y Steve Rogers. Tony se lleva el Teseracto; Steve, partículas Pym.',
        why: WHY_STONE + ' En 2012 el Teseracto había escapado con Loki, por eso tuvieron que ir a 1970.',
        event: 'Tony se encuentra con su padre, Howard; Steve ve a Peggy a través de un cristal.',
      },
    ],
  },
]
