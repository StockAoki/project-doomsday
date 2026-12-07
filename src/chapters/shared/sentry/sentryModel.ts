/* ═══════════════════════════════════════════════════════════════
   Facetas de Robert Reynolds (Thunderbolts*). Reutilizable.
   Bob, Sentry y The Void son FACETAS DEL MISMO INDIVIDUO: no son
   variantes multiversales ni tres seres distintos.
   The Void es ficción sobrenatural: no representa condiciones de
   salud mental reales.
   ═══════════════════════════════════════════════════════════════ */

export type Facet = 'bob' | 'sentry' | 'void'

export interface FacetInfo {
  id: Facet
  name: string
  tag: string
  /** Colores del lienzo: fondo arriba/abajo, partículas y halo. */
  top: [number, number, number]
  bottom: [number, number, number]
  particle: [number, number, number]
  glow: [number, number, number]
  accent: string
  file: { label: string; text: string }[]
}

export const FACETS: Record<Facet, FacetInfo> = {
  bob: {
    id: 'bob',
    name: 'Bob Reynolds',
    tag: 'La persona',
    top: [42, 44, 50],
    bottom: [10, 10, 12],
    particle: [180, 180, 186],
    glow: [160, 160, 170],
    accent: '#B8BCC4',
    file: [
      { label: 'Quién es', text: 'Robert Reynolds, un hombre con una vida difícil que se siente solo y sin rumbo.' },
      { label: 'Lo que vive', text: 'Fue sujeto del Proyecto Sentry. Al principio no entiende qué le ha pasado.' },
      { label: 'Al final', text: 'Forma parte del equipo y evita usar sus poderes por el peligro de The Void.' },
    ],
  },
  sentry: {
    id: 'sentry',
    name: 'Sentry',
    tag: 'El poder',
    top: [120, 84, 20],
    bottom: [24, 14, 4],
    particle: [255, 210, 110],
    glow: [255, 200, 58],
    accent: '#FFC83A',
    file: [
      { label: 'Qué muestra la película', text: 'Una fuerza extraordinaria, la capacidad de volar y una enorme resistencia.' },
      { label: 'Su riesgo', text: 'Tener tanto poder no garantiza saber usarlo de forma responsable.' },
      { label: 'Cómics', text: '«El poder de un millón de soles» es una descripción tradicional de los cómics, no una medida del MCU.' },
    ],
  },
  void: {
    id: 'void',
    name: 'The Void',
    tag: 'La sombra',
    top: [18, 18, 22],
    bottom: [0, 0, 0],
    particle: [30, 30, 36],
    glow: [70, 70, 90],
    accent: '#8A8A9A',
    file: [
      { label: 'Qué es', text: 'Una manifestación oscura y peligrosa de Bob, ligada a su sufrimiento y a sus poderes.' },
      { label: 'Lo que hace', text: 'Extiende una oscuridad que convierte a las personas en sombras atrapadas en recuerdos dolorosos.' },
      { label: 'Importante', text: 'Es ficción sobrenatural. Las personas con problemas de salud mental no son peligrosas por tenerlos.' },
    ],
  },
}

export const FACET_ORDER: Facet[] = ['bob', 'sentry', 'void']
