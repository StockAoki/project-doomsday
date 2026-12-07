/* ═══════════════════════════════════════════════════════════════
   Expediente imperial de Doctor Doom (shared/doom · DoomArchive).
   Creado en el Capítulo 17; pensado para reabrirse en Secret Wars
   (c19) y en el capítulo final (c20).
   Cada sección separa:
   · comic  → historia de los cómics,
   · mcu    → MCU confirmado (solo lo establecido oficialmente),
   · films  → adaptaciones cinematográficas anteriores,
   · open   → preguntas sin confirmar.
   Para actualizarlo con información oficial nueva, editar solo
   `mcu` / `open` (y citar la fuente en PROJECT_STATUS.md).
   ═══════════════════════════════════════════════════════════════ */

export interface DoomFileSection {
  id: string
  name: string
  comic?: string[]
  mcu?: string[]
  films?: string[]
  open?: string[]
}

export const DOOM_FILE: DoomFileSection[] = [
  {
    id: 'identidad',
    name: 'Identidad',
    comic: ['Victor von Doom, conocido como Doctor Doom.', 'Científico, inventor, hechicero, estratega y gobernante de Latveria.', 'Primera aparición: Fantastic Four #5 (1962), de Stan Lee y Jack Kirby.'],
    mcu: ['Robert Downey Jr. interpreta a Doctor Doom en Avengers: Doomsday (anuncio oficial en la San Diego Comic-Con de 2024).'],
    open: ['Su identidad exacta en el MCU y su relación con Tony Stark no se han establecido.'],
  },
  {
    id: 'historia',
    name: 'Historia',
    comic: ['Nace en una comunidad romaní perseguida en Latveria; hijo de Cynthia y Werner von Doom.', 'Pierde a sus padres siendo niño.', 'Estudia en Estados Unidos, donde conoce a Reed Richards.', 'Un experimento fallido le daña el rostro; tras viajar al Tíbet forja su armadura.'],
    mcu: [],
    open: ['El origen de este Doom en el MCU no se ha contado.'],
  },
  {
    id: 'latveria',
    name: 'Latveria',
    comic: ['Nación europea ficticia que Doom gobierna desde su castillo.', 'Combina arquitectura medieval y tecnología avanzada.', 'Bajo su mando no existe libertad política.'],
    mcu: [],
    open: ['No se ha confirmado si Latveria existe en el MCU.'],
  },
  {
    id: 'ciencia',
    name: 'Ciencia',
    comic: ['Uno de los científicos más brillantes del universo Marvel.', 'Robótica, armaduras, viajes temporales y tecnología avanzada.'],
    mcu: [],
  },
  {
    id: 'hechiceria',
    name: 'Hechicería',
    comic: ['Estudia las artes místicas que practicaba su madre, Cynthia.', 'Combina la magia con la ciencia: es una de sus características fundamentales.', 'Colabora con Doctor Strange en Triumph and Torment (1989).'],
    mcu: [],
  },
  {
    id: 'armadura',
    name: 'Armadura',
    comic: ['Protección, fuerza aumentada, proyección energética y campos defensivos.', 'Sistemas de vuelo y tecnologías avanzadas según la armadura utilizada.', 'La máscara y la capa verde forman parte de su identidad.'],
    mcu: ['En First Steps se ven una capa verde y una máscara metálica.'],
  },
  {
    id: 'doombots',
    name: 'Doombots',
    comic: ['Duplicados robóticos que actúan en su nombre.', 'Crean incertidumbre sobre la presencia del verdadero Doom.'],
    mcu: [],
    open: ['No hay confirmación oficial de Doombots en Doomsday.'],
  },
  {
    id: 'tiempo',
    name: 'Tecnología temporal',
    comic: ['Su plataforma temporal aparece desde Fantastic Four #5 (1962).'],
    mcu: [],
    open: ['No se ha confirmado que use tecnología de Kang, de la TVA o cuántica.'],
  },
  {
    id: 'reed',
    name: 'Rivalidad con Reed',
    comic: ['Se conocen en la universidad; Reed le advierte de un error en sus cálculos.', 'Doom culpa a Reed del accidente y lo considera su gran rival intelectual.', 'La rivalidad es clave para comprender Secret Wars.'],
    mcu: [],
    open: ['No se han mostrado acontecimientos previos entre el Reed de Pedro Pascal y el Doom de Robert Downey Jr.'],
  },
  {
    id: 'familia',
    name: 'Familia Richards',
    comic: ['Relación compleja con Reed, Sue y sus hijos.', 'En algunas historias es el padrino de Valeria Richards.'],
    mcu: ['En la escena de mitad de créditos de First Steps aparece junto a Franklin en Tierra-828; Sue lo ve.'],
    open: ['Sus intenciones respecto a Franklin no se han revelado.'],
  },
  {
    id: 'cine',
    name: 'Apariciones cinematográficas',
    films: ['Julian McMahon en Fantastic Four (2005) y Fantastic Four: Rise of the Silver Surfer (2007).', 'Toby Kebbell en Fantastic Four (2015).', 'Son continuidades distintas, no variantes conectadas con el MCU.'],
    mcu: ['Robert Downey Jr. en Avengers: Doomsday (estreno anunciado: 18 de diciembre de 2026).'],
  },
  {
    id: 'mcu',
    name: 'Confirmado en el MCU',
    mcu: ['Robert Downey Jr. interpreta a Doctor Doom.', 'Primera aparición: escena de mitad de créditos de The Fantastic Four: First Steps (2025), sin mostrar su rostro.', 'Avengers: Doomsday, dirigida por Joe y Anthony Russo.'],
  },
  {
    id: 'preguntas',
    name: 'Preguntas pendientes',
    open: ['¿Quién es exactamente este Doom?', '¿Qué relación tiene con Tony Stark, si tiene alguna?', '¿Qué quiere de Franklin?', '¿De qué realidad procede?', '¿Qué papel tendrá en Secret Wars?'],
  },
]
