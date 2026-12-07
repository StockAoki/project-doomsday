/* ═══════════════════════════════════════════════════════════════
   DoomsdayConnectionBoard · nodos y relaciones.
   · confirmed  (línea continua): relación narrativa confirmada en
     pantalla o por material oficial.
   · possible   (línea discontinua): paralelismo o posible relación
     todavía no establecida.
   · Nodos sin línea: acontecimientos independientes cuya relación
     se desconoce. NO hay ninguna cadena causal inventada.
   ═══════════════════════════════════════════════════════════════ */

export type LinkKind = 'confirmed' | 'possible'

export interface BoardNode {
  id: string
  label: string
  /** Posición en el tablero (porcentajes). Disposición conceptual. */
  x: number
  y: number
  color: string
  chapter: string
  text: string
  source: string
}

export interface BoardLink {
  a: string
  b: string
  kind: LinkKind
  text: string
}

export const BOARD_NODES: BoardNode[] = [
  { id: 'clea', label: 'La advertencia de Clea', x: 9, y: 16, color: '#C84AE8', chapter: 'c09', text: 'En la escena poscréditos de Multiverse of Madness, Clea le dice a Strange que ha provocado una incursión.', source: 'Doctor Strange in the Multiverse of Madness' },
  { id: 'incursions', label: 'Las incursiones', x: 30, y: 12, color: '#E8403A', chapter: 'c09', text: 'Dos universos que colisionan. Disney describe incursiones simultáneas en el adelanto de Encore; la causa es un misterio.', source: 'Multiverse of Madness · The Walt Disney Company (29/09/2026)' },
  { id: 'tva', label: 'La TVA', x: 52, y: 10, color: '#FF8A2A', chapter: 'c08', text: 'Mobius, Casey y OB observan el multiverso colapsando por incursiones simultáneas (adelanto de Encore).', source: 'Loki · The Walt Disney Company (29/09/2026)' },
  { id: 'loki', label: 'Loki y el árbol multiversal', x: 72, y: 16, color: '#4FD88A', chapter: 'c10', text: 'Loki sostiene las líneas temporales en el final del tiempo. En Encore llama a la puerta de Steve.', source: 'Loki T2 · The Walt Disney Company (29/09/2026)' },
  { id: 'steve', label: 'Steve Rogers', x: 90, y: 30, color: '#4A7AE8', chapter: 'c18', text: 'Se quedó en el pasado con Peggy. Avance oficial «Steve Rogers Will Return».', source: 'Avengers: Endgame · Marvel Entertainment (YouTube)' },
  { id: 'peggy', label: 'Peggy Carter', x: 90, y: 56, color: '#C8423A', chapter: 'c18', text: 'Hayley Atwell regresa como Peggy Carter (Comic-Con 2026). Vive su «final feliz» con Steve cuando llega Loki.', source: 'The Walt Disney Company (25/07/2026 y 29/09/2026)' },
  { id: 'doom', label: 'Doctor Doom', x: 52, y: 52, color: '#2FBF6A', chapter: 'c17', text: 'Robert Downey Jr. es Victor von Doom: monarca de Latveria, maestro de la hechicería y la tecnología.', source: 'Anuncio del reparto (26/03/2025) · guía de Disney+ (01/12/2026)' },
  { id: 'banner', label: 'Bruce Banner', x: 72, y: 72, color: '#5AC85A', chapter: 'c18', text: 'En el adelanto de Encore, Doom recoge a Bruce Banner por razones desconocidas.', source: 'The Walt Disney Company (29/09/2026)' },
  { id: 'franklin', label: 'Franklin Richards', x: 30, y: 72, color: '#FFD23A', chapter: 'c16', text: 'Doom aparece junto a Franklin en la escena de mitad de créditos de First Steps.', source: 'The Fantastic Four: First Steps' },
  { id: 'ship', label: 'La nave de los Cuatro Fantásticos', x: 14, y: 52, color: '#6FC4FF', chapter: 'c14', text: 'Desde la Watchtower, los New Avengers detectan una nave extradimensional con el símbolo «4».', source: 'Thunderbolts*' },
  { id: 'newav', label: 'Los Nuevos Avengers', x: 9, y: 84, color: '#C8CED8', chapter: 'c14', text: 'Valentina presenta al equipo de Thunderbolts* como los New Avengers.', source: 'Thunderbolts*' },
  { id: 'monica', label: 'Monica Rambeau', x: 30, y: 92, color: '#F2C14E', chapter: 'c15', text: 'Atrapada en una realidad alternativa, junto a Bestia.', source: 'The Marvels' },
  { id: 'xmen', label: 'Los X-Men', x: 52, y: 90, color: '#FFD23A', chapter: 'c15', text: 'Vuelven actores de las películas de X-Men; Kelsey Grammer (Bestia) apareció junto a Monica.', source: 'Disney UK Press (23/11/2026) · The Marvels' },
  { id: 'rings', label: 'Los diez anillos', x: 92, y: 84, color: '#7FB8FF', chapter: 'c12', text: 'Los anillos emiten una señal desconocida (escena poscréditos de Shang-Chi).', source: 'Shang-Chi y la leyenda de los diez anillos' },
  { id: 'sterns', label: 'La advertencia de Samuel Sterns', x: 72, y: 94, color: '#7AD86A', chapter: 'c12', text: 'The Leader advierte sobre otros mundos (Brave New World).', source: 'Captain America: Brave New World' },
  { id: 'wakanda', label: 'Wakanda y Talokan', x: 8, y: 32, color: '#9A7AE8', chapter: 'c13', text: 'Las dos naciones del vibranium alcanzan un acuerdo al final de Wakanda Forever.', source: 'Black Panther: Wakanda Forever' },
]

export const BOARD_LINKS: BoardLink[] = [
  { a: 'clea', b: 'incursions', kind: 'confirmed', text: 'Clea advierte a Strange de una incursión (Multiverse of Madness).' },
  { a: 'tva', b: 'incursions', kind: 'confirmed', text: 'Disney: Mobius, Casey y OB ven colapsar el multiverso por incursiones simultáneas.' },
  { a: 'loki', b: 'tva', kind: 'confirmed', text: 'Loki y la TVA: el árbol multiversal nace al final de Loki T2.' },
  { a: 'loki', b: 'steve', kind: 'confirmed', text: 'Disney: Loki llama a la puerta de Steve en el adelanto de Encore. El motivo no se ha explicado.' },
  { a: 'steve', b: 'peggy', kind: 'confirmed', text: 'Steve vive con Peggy tras Endgame; los dos aparecen en el adelanto de Encore.' },
  { a: 'doom', b: 'banner', kind: 'confirmed', text: 'Disney: Doom recoge a Bruce Banner por razones desconocidas.' },
  { a: 'doom', b: 'franklin', kind: 'confirmed', text: 'Doom aparece junto a Franklin al final de First Steps. Su intención no se conoce.' },
  { a: 'newav', b: 'ship', kind: 'confirmed', text: 'Los New Avengers detectan la nave desde la Watchtower (Thunderbolts*).' },
  { a: 'xmen', b: 'monica', kind: 'confirmed', text: 'Bestia (Kelsey Grammer) aparece junto a Monica en The Marvels.' },
  { a: 'doom', b: 'incursions', kind: 'possible', text: 'No se ha confirmado que Doom provoque las incursiones. Disney dice que la causa es un misterio.' },
  { a: 'ship', b: 'doom', kind: 'possible', text: 'Doom aparece en Tierra-828 y la nave llega a Tierra-616: conexión narrativa pendiente (Capítulo 16).' },
  { a: 'loki', b: 'incursions', kind: 'possible', text: 'Loki sostiene el árbol, pero nada indica que pueda impedir cualquier incursión.' },
  { a: 'sterns', b: 'incursions', kind: 'possible', text: 'Sterns habla de otros mundos; no se ha establecido relación con las incursiones.' },
]

export const LINK_STYLE: Record<LinkKind, { label: string; color: string; dash?: string }> = {
  confirmed: { label: 'Línea continua · relación narrativa confirmada', color: '#5BE3C8' },
  possible: { label: 'Línea discontinua · paralelismo o posible relación no establecida', color: '#F2B53A', dash: '1.4 1.2' },
}
