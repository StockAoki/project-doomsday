import type { SourceKind } from '../tva/tvaTheme'

/* ═══════════════════════════════════════════════════════════════
   Datos del archivo de realidades (Capítulo 16 · escena 31; reutilizable en el
   Capítulo 20). Cada conexión lleva su estado: 'confirmed' (mostrada
   en pantalla) o 'pending' (conexión narrativa pendiente: no se sabe
   cómo ni por qué). Las posiciones del mapa son CONCEPTUALES.
   ═══════════════════════════════════════════════════════════════ */

export type LinkStatus = 'confirmed' | 'pending'

export interface RealityLink {
  to: string
  label: string
  status: LinkStatus
}

export interface RealityEntry {
  id: string
  label: string
  short: string
  color: string
  /** Posición conceptual en el mapa (porcentajes). */
  pos: [number, number]
  characters: string[]
  events: string[]
  links: RealityLink[]
  src: SourceKind
  note?: string
}

export const LINK_LABEL: Record<LinkStatus, { label: string; color: string }> = {
  confirmed: { label: 'Conexión confirmada', color: '#34D399' },
  pending: { label: 'Conexión narrativa pendiente', color: '#F2B53A' },
}

export const REALITY_ARCHIVE: RealityEntry[] = [
  {
    id: '616',
    label: 'Tierra-616',
    short: 'Universo principal del MCU.',
    color: '#5AA8FF',
    pos: [50, 50],
    characters: ['Los Avengers de la Saga del Infinito', 'Sam Wilson (Captain America)', 'Los New Avengers de Thunderbolts*', 'Namor, Kamala Khan, Carol Danvers'],
    events: ['La Saga del Infinito (Acto I)', 'El multiverso se abre (Acto II)', 'Thunderbolts*: la Watchtower detecta una nave extradimensional con el símbolo de los Cuatro Fantásticos'],
    links: [
      { to: '828', label: 'Llega una nave con el símbolo de los Cuatro Fantásticos. No sabemos cómo ni por qué.', status: 'pending' },
      { to: '838', label: 'Doctor Strange y America Chavez viajan a Tierra-838 (Multiverse of Madness).', status: 'confirmed' },
      { to: 'marvels', label: 'Monica Rambeau cruza la ruptura y queda atrapada en otra realidad (The Marvels).', status: 'confirmed' },
    ],
    src: 'mcu',
  },
  {
    id: '828',
    label: 'Tierra-828',
    short: 'Universo de los Cuatro Fantásticos.',
    color: '#7EC8E8',
    pos: [20, 28],
    characters: ['Reed Richards', 'Sue Storm', 'Johnny Storm', 'Ben Grimm', 'Franklin Richards', 'H.E.R.B.I.E.', 'Shalla-Bal (Silver Surfer)', 'Galactus', 'Una figura con capa verde (Doctor Doom)'],
    events: ['Cuatro exploradores quedan expuestos a la radiación cósmica', 'Galactus elige la Tierra', 'Nace Franklin', 'Galactus es apartado de la Tierra a través del último puente', 'Cuatro años después: Doctor Doom aparece junto a Franklin'],
    links: [{ to: '616', label: 'Una nave con su símbolo aparece en Tierra-616 (Thunderbolts*). Conexión pendiente.', status: 'pending' }],
    src: 'film',
    note: 'No se ha confirmado que Tierra-828 haya sido destruida ni por qué la nave viaja a otra realidad.',
  },
  {
    id: '10005',
    label: 'Tierra-10005',
    short: 'Realidad de Deadpool & Wolverine.',
    color: '#FFC72C',
    pos: [80, 26],
    characters: ['Wade Wilson (Deadpool)', 'Una variante de Wolverine', 'Logan (su ser ancla, fallecido en 2029)'],
    events: ['Mr. Paradox intenta acelerar su final con el Time Ripper', 'Wade y Wolverine salvan su realidad'],
    links: [],
    src: 'mcu',
    note: 'El Johnny Storm de Chris Evans aparece en el Vacío; no es el Johnny de Tierra-828.',
  },
  {
    id: '838',
    label: 'Tierra-838',
    short: 'Realidad de los Illuminati.',
    color: '#C9A2FF',
    pos: [80, 74],
    characters: ['Los Illuminati', 'Reed Richards de Tierra-838', 'Charles Xavier de Tierra-838', 'Captain Carter, Black Bolt, Maria Rambeau'],
    events: ['Strange y America Chavez llegan desde Tierra-616', 'Wanda derrota a los Illuminati'],
    links: [{ to: '616', label: 'Visita de Strange y America Chavez (Multiverse of Madness).', status: 'confirmed' }],
    src: 'mcu',
  },
  {
    id: 'marvels',
    label: 'Realidad alternativa de The Marvels',
    short: 'Realidad donde se encuentra Monica Rambeau.',
    color: '#F2C14E',
    pos: [20, 74],
    characters: ['Monica Rambeau', 'Hank McCoy (Bestia)', 'Una Maria Rambeau alternativa (Binary)'],
    events: ['Monica despierta en una instalación desconocida', 'Escena de mitad de créditos de The Marvels'],
    links: [{ to: '616', label: 'Monica llega desde Tierra-616 al cerrar la ruptura.', status: 'confirmed' }],
    src: 'mcu',
    note: 'Sin número oficial confirmado. No se afirma que sea Tierra-10005.',
  },
]

/** Conexiones únicas (sin duplicar A→B y B→A). */
export function uniqueLinks(entries: RealityEntry[]) {
  const seen = new Set<string>()
  const out: { a: RealityEntry; b: RealityEntry; status: LinkStatus; label: string }[] = []
  for (const e of entries)
    for (const l of e.links) {
      const b = entries.find((x) => x.id === l.to)
      if (!b) continue
      const k = [e.id, b.id].sort().join('|')
      if (seen.has(k)) continue
      seen.add(k)
      out.push({ a: e, b, status: l.status, label: l.label })
    }
  return out
}
