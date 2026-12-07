import type { OriginKind } from '../doom/originTags'

/* ═══════════════════════════════════════════════════════════════
   Datos de SteveTimelineComparison (shared/legacy).
   Dos explicaciones PÚBLICAS y distintas del final de Steve en
   Avengers: Endgame (2019). No son hechos simultáneamente
   confirmados: cada una lleva su fuente.
   A · Joe Russo (Fox 5, 2019; recogido por /Film, 01/07/2019):
       Steve crea una «realidad ramificada» y vive allí; cómo vuelve
       a la línea principal sería «una historia para otro momento».
   B · Christopher Markus y Stephen McFeely (Fandango, 03/05/2019):
       quedarse no crea una línea nueva; desde aprox. el 48 hay dos
       Steve Rogers, uno de ellos congelado en el hielo.
   El material oficial revisado en 2026 (Endgame: Encore, avance
   «Steve Rogers Will Return») no resuelve la cuestión.
   ═══════════════════════════════════════════════════════════════ */

export type Lane = 'main' | 'branch'
export type SteveVersion = 'joven' | 'pasado' | 'anciano' | 'viajero'

export interface TimelineEvent {
  id: string
  lane: Lane
  /** Posición horizontal 0–100 (no es una escala de años exacta). */
  x: number
  when: string
  title: string
  text: string
  versions: SteveVersion[]
  src: OriginKind
}

export interface Interpretation {
  id: 'a' | 'b'
  name: string
  who: string
  source: string
  src: OriginKind
  summary: string
  lanes: Lane[]
  events: TimelineEvent[]
}

export const STEVE_VERSIONS: Record<SteveVersion, { label: string; color: string; text: string }> = {
  joven: { label: 'Steve congelado', color: '#8FC8FF', text: 'El Steve de 1945, atrapado en el hielo hasta 2011.' },
  pasado: { label: 'Steve con Peggy', color: '#E3B866', text: 'El Steve que se queda en el pasado tras la misión.' },
  anciano: { label: 'Steve anciano', color: '#F2EBDC', text: 'El Steve del banco junto al lago (2023).' },
  viajero: { label: 'Steve viajero', color: '#7FA8FF', text: 'El Steve que sale de la plataforma cuántica en 2023.' },
}

export const INTERPRETATIONS: Interpretation[] = [
  {
    id: 'a',
    name: 'Interpretación A · Línea temporal alternativa',
    who: 'Joe y Anthony Russo, directores',
    source: 'Joe Russo en Fox 5 (2019), recogido por /Film el 01/07/2019. En 2021 los Russo mantuvieron esta postura (podcast recogido por la prensa).',
    src: 'directors',
    summary: 'Al quedarse en el pasado, Steve crea una realidad ramificada y vive allí con Peggy. Después vuelve a la línea principal para entregar el escudo; según Joe Russo, cómo lo hace es «una historia para otro momento».',
    lanes: ['main', 'branch'],
    events: [
      { id: 'a-plataforma', lane: 'main', x: 82, when: '2023', title: 'Plataforma cuántica', text: 'Steve parte para devolver las gemas y Mjolnir (hecho de la película).', versions: ['viajero'], src: 'mcu' },
      { id: 'a-hielo', lane: 'main', x: 22, when: '1945–2011', title: 'Steve en el hielo', text: 'En la línea principal, el Steve de 1945 sigue congelado hasta 2011 (hecho de la saga).', versions: ['joven'], src: 'mcu' },
      { id: 'a-rama', lane: 'branch', x: 38, when: 'Siglo XX', title: 'Se crea una rama', text: 'Según Joe Russo, al quedarse Steve crea una realidad ramificada.', versions: ['pasado'], src: 'directors' },
      { id: 'a-dos', lane: 'branch', x: 56, when: 'En la rama', title: 'Dos Steve en la rama', text: 'Joe Russo: Steve existiría en esa rama junto a un segundo Capitán América congelado en el hielo.', versions: ['pasado', 'joven'], src: 'directors' },
      { id: 'a-vuelta', lane: 'main', x: 92, when: '2023', title: 'Regreso al banco', text: 'Ya anciano, aparece en la línea principal y entrega el escudo a Sam. La película no muestra cómo llega; Joe Russo lo dejó como «una historia para otro momento».', versions: ['anciano'], src: 'directors' },
    ],
  },
  {
    id: 'b',
    name: 'Interpretación B · Misma línea temporal',
    who: 'Christopher Markus y Stephen McFeely, guionistas',
    source: 'Entrevista de Fandango publicada el 03/05/2019.',
    src: 'writers',
    summary: 'Quedarse en el pasado no crearía una línea temporal nueva. Steve vive discretamente en la misma historia mientras su versión más joven sigue congelada: desde aproximadamente 1948 habría dos Steve Rogers.',
    lanes: ['main'],
    events: [
      { id: 'b-hielo', lane: 'main', x: 22, when: '1945–2011', title: 'Steve en el hielo', text: 'El Steve de 1945 está congelado; por eso, según Markus, ambos no llegan a cruzarse.', versions: ['joven'], src: 'writers' },
      { id: 'b-queda', lane: 'main', x: 38, when: 'c. 1948', title: 'Steve se queda', text: 'Markus: estar allí no crea una línea temporal nueva. Rechaza la idea de que Steve viva en una realidad alternativa.', versions: ['pasado'], src: 'writers' },
      { id: 'b-dos', lane: 'main', x: 56, when: '1948–2023', title: 'Dos Steve Rogers', text: 'Markus: hay un periodo de la historia, desde el 48 hasta el presente, en el que existen dos Steve Rogers.', versions: ['pasado', 'joven'], src: 'writers' },
      { id: 'b-plataforma', lane: 'main', x: 82, when: '2023', title: 'Plataforma cuántica', text: 'Steve parte para devolver las gemas y Mjolnir (hecho de la película).', versions: ['viajero'], src: 'mcu' },
      { id: 'b-banco', lane: 'main', x: 92, when: '2023', title: 'El banco', text: 'Ha vivido las décadas hasta llegar de nuevo a 2023 y entrega el escudo a Sam.', versions: ['anciano'], src: 'writers' },
    ],
  },
]

/** Reglas aprendidas en capítulos anteriores, comparadas con cada interpretación (análisis de la presentación). */
export const TIMELINE_RULES: { id: string; rule: string; from: string; a: string; b: string }[] = [
  {
    id: 'ancestral',
    rule: 'Quitar una gema de su línea temporal crea una realidad alternativa; devolverla en el momento exacto lo evita.',
    from: 'Avengers: Endgame · Capítulo 06',
    a: 'Encaja con la idea de que los cambios en el pasado crean ramas.',
    b: 'Markus recuerda que la Ancestral habla específicamente de sacar una gema; quedarse en el pasado no sería lo mismo.',
  },
  {
    id: 'nexus',
    rule: 'Las desviaciones importantes (eventos Nexus) crean ramas; la TVA las podaba y, tras Aquel que Permanece, el multiverso crece libremente.',
    from: 'Loki T1–T2 · Capítulos 08 y 10',
    a: 'Podría relacionarse con una rama creada por Steve (interpretación: la serie no menciona a Steve).',
    b: 'La serie no menciona a Steve ni dice si su decisión sería una desviación.',
  },
  {
    id: 'oficial',
    rule: 'Material oficial de 2026: el avance de Doomsday muestra a Steve en una casa y Encore presenta a Loki llegando cuando Steve y Peggy tenían su final feliz.',
    from: 'Marvel · Disney · 2025–2026',
    a: 'No confirma ni desmiente la rama.',
    b: 'No confirma ni desmiente la misma línea.',
  },
]
