/* Colores, capas y modos del Time Ripper (compartidos). */

export type RipperMode = 'idle' | 'active' | 'overload' | 'broken'

export const RIPPER_BLUE = '#3FA0FF'
export const RIPPER_ORANGE = '#FF9A3A'

export const RIPPER_LAYERS = [
  { id: 'core', label: 'Núcleo', text: 'Concentra la energía y la proyecta hacia la línea temporal.', color: '#FFFFFF' },
  { id: 'orange', label: 'Anillo naranja', text: 'Energía que "rasga" la realidad (concepto visual).', color: RIPPER_ORANGE },
  { id: 'blue', label: 'Anillo azul', text: 'Energía de contención que dirige el haz (concepto visual).', color: RIPPER_BLUE },
  { id: 'pylons', label: 'Pilones', text: 'Estructura que sostiene los anillos.', color: '#9AA3AD' },
  { id: 'base', label: 'Plataforma', text: 'Base de la máquina, anclada a la realidad que se quiere eliminar.', color: '#5a5f66' },
]
