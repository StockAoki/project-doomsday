/* ═══════════════════════════════════════════════════════════════
   Modelo del DoomArmorInspector (shared/doom).
   Partes de la armadura con capacidades GENERALES demostradas en
   los cómics. Sin estadísticas ni especificaciones oficiales: cada
   armadura y cada historia presentan variaciones.
   `at` = posición del marcador en el viewBox 200×400 de DoomFigure
   (si se sustituye la figura por arte autorizado, se pueden pasar
   posiciones propias con la prop `parts`).
   ═══════════════════════════════════════════════════════════════ */

export type ArmorPartId = 'mask' | 'gauntlets' | 'armor' | 'defense' | 'energy' | 'cape' | 'tech'

export interface ArmorPart {
  id: ArmorPartId
  name: string
  /** Capacidades generales (cómics). */
  shows: string[]
  /** Nota de contexto o aclaración. */
  note: string
  at: [number, number]
}

export const ARMOR_PARTS: ArmorPart[] = [
  {
    id: 'mask',
    name: 'Máscara',
    shows: ['Protege el rostro y oculta su identidad.', 'Se ha convertido en el símbolo de Doom: su imagen pública es la máscara.'],
    note: 'En los cómics la máscara también es parte de su historia personal (escena 9).',
    at: [100, 62],
  },
  {
    id: 'gauntlets',
    name: 'Guanteletes',
    shows: ['Proyección de energía en muchas historias.', 'Fuerza aumentada en las manos y los brazos.'],
    note: 'Lo que pueden hacer depende de la armadura y de la historia concreta.',
    at: [58, 196],
  },
  {
    id: 'armor',
    name: 'Armadura',
    shows: ['Protección frente a ataques físicos y energéticos.', 'Fuerza aumentada respecto a la de un ser humano.'],
    note: 'Doom ha utilizado muchas versiones de su armadura a lo largo de las décadas.',
    at: [100, 140],
  },
  {
    id: 'defense',
    name: 'Sistemas defensivos',
    shows: ['Campos de fuerza defensivos en numerosas historias.', 'Contramedidas preparadas contra rivales concretos.'],
    note: 'Representado aquí como un campo genérico (diseño de la presentación).',
    at: [150, 120],
  },
  {
    id: 'energy',
    name: 'Sistemas de energía',
    shows: ['Alimentan las armas y las defensas de la armadura.', 'Algunas historias combinan esta energía con hechicería.'],
    note: 'No se indica una fuente de energía oficial única: varía según la versión.',
    at: [100, 201],
  },
  {
    id: 'cape',
    name: 'Capa',
    shows: ['Parte de su imagen de monarca y hechicero.', 'La capa verde y la capucha son reconocibles al instante.'],
    note: 'Es un elemento de identidad, no un arma: refuerza su imagen de gobernante.',
    at: [44, 300],
  },
  {
    id: 'tech',
    name: 'Tecnología integrada',
    shows: ['Sistemas de vuelo en distintas versiones de la armadura.', 'Comunicaciones, sensores y tecnologías avanzadas según la historia.'],
    note: 'Las tecnologías concretas cambian de una armadura a otra.',
    at: [124, 250],
  },
]
