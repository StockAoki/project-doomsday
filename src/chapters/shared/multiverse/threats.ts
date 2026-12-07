/* ═══════════════════════════════════════════════════════════════
   Archivo de amenazas multiversales: conceptos aprendidos desde Loki
   hasta Multiverse of Madness. Lo usa ThreatArchive (escena 28 del
   c09) y está pensado para reutilizarse en los capítulos posteriores:
   basta con añadir conceptos nuevos a CONCEPTS.
   ═══════════════════════════════════════════════════════════════ */

export interface Concept {
  id: string
  name: string
  short: string
  color: string
  /** Capítulo donde se explicó. */
  chapter: string
  definition: string
  example: string
  people: string[]
  consequences: string
  differs: string
  /** ¿Lo explica la ficción oficial o es una idea de la presentación? */
  status: 'confirmed' | 'partial'
}

export const CONCEPTS: Concept[] = [
  {
    id: 'variant',
    name: 'Variantes',
    short: 'Otra versión de la misma persona',
    color: '#4CC47A',
    chapter: 'Capítulo 08',
    definition: 'Versiones distintas de una misma persona, nacidas en otra línea temporal, otra rama u otro universo.',
    example: 'Loki de 2012, Sylvie y los Lokis del Vacío; los tres Peter Parker; los Doctor Strange de otras realidades.',
    people: ['Loki', 'Sylvie', 'Peter Parker', 'Stephen Strange'],
    consequences: 'Pueden compartir origen pero tener personalidades, poderes y objetivos muy diferentes.',
    differs: 'Es una persona, no un acontecimiento. Puede existir sin que nadie viaje entre universos.',
    status: 'confirmed',
  },
  {
    id: 'nexus',
    name: 'Eventos Nexus',
    short: 'Una desviación que crea una rama',
    color: '#FFB43A',
    chapter: 'Capítulo 08',
    definition: 'En Loki, una desviación importante que hace que una línea temporal se separe de la Sagrada Línea Temporal.',
    example: 'La fuga del Loki de 2012 con el Teseracto; la conexión de Loki y Sylvie en Lamentis-1.',
    people: ['Loki', 'Sylvie', 'la TVA'],
    consequences: 'Bajo el control de la TVA, provocaba la intervención y la poda de la rama.',
    differs: 'Es la causa de una ramificación. No implica que dos universos choquen.',
    status: 'confirmed',
  },
  {
    id: 'branch',
    name: 'Ramificaciones',
    short: 'Una línea temporal se divide',
    color: '#FF7A1A',
    chapter: 'Capítulos 06 y 08',
    definition: 'Cuando algo ocurre de otra manera, la historia se divide y continúa por caminos distintos.',
    example: 'El atraco temporal de Endgame; la ramificación incontrolada tras la muerte de Aquel que Permanece.',
    people: ['Aquel que Permanece', 'la TVA', 'los Avengers'],
    consequences: 'Sin control, crecen sin límite. Que existan muchas ramas no significa, por sí solo, que choquen entre ellas.',
    differs: 'Una rama nace y se aleja. Una incursión es lo contrario: dos realidades que se acercan hasta chocar.',
    status: 'confirmed',
  },
  {
    id: 'travel',
    name: 'Viajes multiversales',
    short: 'Cruzar de un universo a otro',
    color: '#5AC8FF',
    chapter: 'Capítulo 09',
    definition: 'Pasar físicamente de un universo a otro: por un hechizo, un portal o un poder como el de América Chávez.',
    example: 'Los visitantes de No Way Home; Strange y América cayendo hasta Tierra-838.',
    people: ['América Chávez', 'Doctor Strange', 'los Peter Parker'],
    consequences: 'Las personas acaban fuera de su realidad. Lo que hagan allí puede tener consecuencias.',
    differs: 'El cuerpo viaja de verdad. En el Dreamwalking, solo viaja la conciencia.',
    status: 'confirmed',
  },
  {
    id: 'reality',
    name: 'Alteraciones de la realidad',
    short: 'Reescribir el mundo con poder',
    color: '#D8203B',
    chapter: 'Capítulos 07 y 09',
    definition: 'Cambiar cómo es el mundo con un poder enorme, sin cambiar de universo.',
    example: 'El Hex de Westview creado por Wanda; el hechizo de Strange en No Way Home.',
    people: ['Wanda Maximoff', 'Doctor Strange'],
    consequences: 'Afecta a personas reales de ese mismo universo, a veces contra su voluntad.',
    differs: 'Ocurre dentro de un universo. No es una rama del tiempo ni un viaje a otro universo.',
    status: 'confirmed',
  },
  {
    id: 'dreamwalk',
    name: 'Dreamwalking',
    short: 'Controlar a una variante a distancia',
    color: '#B04AFF',
    chapter: 'Capítulo 09',
    definition: 'Magia del Darkhold: proyectar la conciencia y tomar el control del cuerpo de una variante en otro universo.',
    example: 'Wanda controla a la Wanda de Tierra-838; Strange controla el cuerpo de Defender Strange.',
    people: ['Wanda Maximoff', 'Doctor Strange', 'el Strange de Tierra-838'],
    consequences: 'Es magia oscura y peligrosa: en la película, otras almas intentan impedirlo.',
    differs: 'No hay viaje físico: el cuerpo original se queda donde estaba.',
    status: 'confirmed',
  },
  {
    id: 'incursion',
    name: 'Incursiones',
    short: 'Dos universos colisionan',
    color: '#8E5CFF',
    chapter: 'Capítulo 09',
    definition: 'La frontera entre dos universos se erosiona y ambos chocan, lo que puede destruir uno o los dos.',
    example: 'El universo arrasado donde vive Sinister Strange; la advertencia de Clea al final de la película.',
    people: ['Sinister Strange', 'Clea', 'los Illuminati'],
    consequences: 'La destrucción de realidades enteras. Es la amenaza multiversal más grave que hemos visto.',
    differs: 'No es una rama (que se separa) ni un viaje: es un choque entre universos que ya existen.',
    status: 'confirmed',
  },
]

/** Conceptos añadidos tras Loki, temporada 2 (Capítulo 10). */
export const CONCEPTS_LOKI2: Concept[] = [
  {
    id: 'slip',
    name: 'Deslizamiento temporal',
    short: 'Saltar entre momentos sin quererlo',
    color: '#9BE38A',
    chapter: 'Capítulo 10',
    definition: 'Loki es arrastrado entre distintos momentos de la TVA sin control; más tarde aprende a dirigirlo.',
    example: 'Loki salta entre el pasado, el presente y el futuro de la TVA.',
    people: ['Loki', 'Ouroboros', 'Mobius'],
    consequences: 'Al principio es peligroso; al dominarlo, Loki puede volver una y otra vez al mismo momento.',
    differs: 'No usa máquinas ni el reino cuántico, a diferencia del viaje temporal de Endgame.',
    status: 'confirmed',
  },
  {
    id: 'loom',
    name: 'Telar Temporal',
    short: 'La máquina que tejía el tiempo',
    color: '#FFB43A',
    chapter: 'Capítulo 10',
    definition: 'Máquina de la TVA que convertía el tiempo en bruto en líneas temporales… y que escondía un mecanismo de seguridad.',
    example: 'Al saturarse, estaba diseñado para eliminar las ramas y dejar solo la Sagrada Línea Temporal.',
    people: ['Aquel que Permanece', 'Ouroboros', 'Victor Timely', 'Loki'],
    consequences: 'Loki lo destruye para salvar las ramificaciones.',
    differs: 'Es tecnología, no un fenómeno: una capacidad finita frente a un crecimiento sin límite.',
    status: 'confirmed',
  },
  {
    id: 'tree',
    name: 'Árbol multiversal',
    short: 'Las ramas sostenidas por Loki',
    color: '#3FD07A',
    chapter: 'Capítulo 10',
    definition: 'La estructura con forma de árbol que forman las líneas temporales cuando Loki las sostiene al final del tiempo.',
    example: 'Inspirado en Yggdrasil, el árbol de la mitología nórdica.',
    people: ['Loki'],
    consequences: 'Las ramas ya no se podan. Eso no las protege de todas las amenazas, como las incursiones.',
    differs: 'No es un mapa oficial con universos numerados: es la forma que toma la estructura temporal.',
    status: 'confirmed',
  },
]

/** Conceptos añadidos con Deadpool & Wolverine (Capítulo 11). */
export const CONCEPTS_C11: Concept[] = [
  {
    id: 'prune',
    name: 'Poda',
    short: 'La TVA elimina o retira algo',
    color: '#E5482E',
    chapter: 'Capítulos 08 y 11',
    definition: 'Mecanismo de la TVA para eliminar ramificaciones o retirar personas y objetos, que pueden acabar en el Vacío.',
    example: 'Loki podado en la temporada 1; Deadpool y Wolverine podados por Paradox y enviados al Vacío.',
    people: ['la TVA', 'Mr. Paradox', 'Loki'],
    consequences: 'Lo podado desaparece de su línea temporal; las personas pueden sobrevivir en el Vacío.',
    differs: 'Es una acción deliberada de la TVA sobre algo concreto, no un deterioro natural ni un choque entre universos.',
    status: 'confirmed',
  },
  {
    id: 'anchor',
    name: 'Pérdida de un ser ancla',
    short: 'Una realidad pierde su pilar',
    color: '#FFD84A',
    chapter: 'Capítulo 11',
    definition: 'Según la explicación de Mr. Paradox, algunas realidades tienen individuos fundamentales para su estabilidad; si mueren, su línea temporal se deteriora poco a poco.',
    example: 'El Wolverine que muere en Logan era, según Paradox, el ser ancla de Tierra-10005.',
    people: ['Mr. Paradox', 'Logan', 'Deadpool'],
    consequences: 'Un final lento: la realidad se va apagando con el paso del tiempo.',
    differs: 'No hay choque con otro universo (incursión) ni una máquina (Time Ripper). No sabemos quiénes son los seres ancla de otras realidades.',
    status: 'partial',
  },
  {
    id: 'ripper',
    name: 'Time Ripper',
    short: 'Una máquina para acelerar el final',
    color: '#3FA0FF',
    chapter: 'Capítulo 11',
    definition: 'Tecnología ficticia que Paradox quiere usar para acelerar la eliminación de una línea temporal.',
    example: 'Paradox lo prepara para borrar Tierra-10005; Cassandra Nova intenta usarlo contra todas las realidades.',
    people: ['Mr. Paradox', 'Cassandra Nova', 'Deadpool', 'Wolverine'],
    consequences: 'Lo que tardaría mucho tiempo en ocurrir pasaría casi de inmediato.',
    differs: 'No es el Telar (que tejía y protegía la Sagrada Línea) ni una poda habitual: es una operación no autorizada para destruir una realidad entera.',
    status: 'confirmed',
  },
]

/** Busca conceptos por id en todos los archivos (para componer archivos a medida). */
export function conceptsById(ids: string[]): Concept[] {
  const all = [...CONCEPTS, ...CONCEPTS_LOKI2, ...CONCEPTS_C11]
  return ids.map((id) => all.find((c) => c.id === id)).filter((c): c is Concept => !!c)
}
