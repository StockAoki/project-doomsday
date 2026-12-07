/* ═══════════════════════════════════════════════════════════════
   Escena 20 · Tablero de investigación de la conspiración de
   Samuel Sterns (Brave New World). Posiciones en % del tablero.
   ═══════════════════════════════════════════════════════════════ */

export interface BoardCard {
  id: string
  t: string
  d: string
  x: number
  y: number
  tilt: number
}

export interface BoardLink {
  id: string
  a: string
  b: string
  why: string
}

export const BOARD_CARDS: BoardCard[] = [
  { id: 'blood', t: 'Sangre de Bruce (2008)', d: 'Sterns queda expuesto en The Incredible Hulk.', x: 16, y: 17, tilt: -3 },
  { id: 'mind', t: 'Intelecto extraordinario', d: 'La inteligencia de Sterns crece enormemente.', x: 48, y: 14, tilt: 2 },
  { id: 'prison', t: 'Confinamiento', d: 'Ross lo mantiene encerrado y trabajando para él.', x: 82, y: 18, tilt: -2 },
  { id: 'control', t: 'Control mental', d: 'Personas que actúan sin saber lo que hacen.', x: 34, y: 50, tilt: 3 },
  { id: 'pills', t: 'Tratamientos de Ross', d: 'Sterns prepara la medicación para el corazón de Ross.', x: 78, y: 52, tilt: -4 },
  { id: 'isaiah', t: 'Atentado en la Casa Blanca', d: 'Isaiah Bradley dispara durante un acto oficial.', x: 16, y: 84, tilt: 2 },
  { id: 'adam', t: 'Crisis del adamantium', d: 'Tensión internacional por la Isla Celestial.', x: 50, y: 84, tilt: -2 },
  { id: 'sam', t: 'Sam investiga', d: 'No cree que Isaiah actuara por voluntad propia.', x: 83, y: 84, tilt: 3 },
]

export const BOARD_LINKS: BoardLink[] = [
  { id: 'blood-mind', a: 'blood', b: 'mind', why: 'La exposición a la sangre de Bruce Banner desarrolla la inteligencia de Sterns.' },
  { id: 'prison-pills', a: 'prison', b: 'pills', why: 'Mientras está confinado, Sterns prepara los tratamientos médicos de Ross.' },
  { id: 'prison-control', a: 'prison', b: 'control', why: 'El motivo: vengarse de Ross, que lo tuvo encerrado durante años.' },
  { id: 'mind-control', a: 'mind', b: 'control', why: 'Sterns usa su inteligencia para manipular mentalmente a otras personas.' },
  { id: 'control-isaiah', a: 'control', b: 'isaiah', why: 'Isaiah actuó bajo control mental, no por voluntad propia.' },
  { id: 'control-adam', a: 'control', b: 'adam', why: 'La manipulación de Sterns también alimenta el conflicto internacional por el adamantium.' },
  { id: 'sam-isaiah', a: 'sam', b: 'isaiah', why: 'Sam busca la verdad para limpiar el nombre de su amigo Isaiah.' },
]
