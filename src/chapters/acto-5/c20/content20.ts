import type { TreeMarker } from '../../shared/loki/MultiverseTree'
import type { EmblemId } from '../../shared/doomsday/emblems'
import { REALITY_ARCHIVE } from '../../shared/multiverse/realityData'
import type { Category, TeamSlot } from './data20'

/* ═══════════════════════════════════════════════════════════════
   Textos del Capítulo 20. Resúmenes que REUTILIZAN lo explicado en
   los capítulos 01–19 (sin nuevas versiones de la historia).
   ═══════════════════════════════════════════════════════════════ */

/* ───────────── Escena 2 · Retrospectiva por actos ───────────── */

export const ACT_SUMMARY: Record<string, { summary: string; emblems: EmblemId[]; color: string }> = {
  infinito: { summary: 'Desde el primer traje de Tony Stark hasta Endgame: los Avengers se forman, se dividen, pierden ante Thanos y recuperan a la mitad del universo con el Atraco en el Tiempo. Steve se queda en el pasado con Peggy.', emblems: ['arc', 'shield', 'mjolnir', 'gauntlet', 'avengers'], color: '#E8523A' },
  multiverso: { summary: 'La línea temporal se rompe: la TVA, las variantes, las primeras incursiones, Loki convertido en el árbol multiversal y otras realidades en peligro, como Tierra-10005.', emblems: ['tva', 'tree'], color: '#FF8A2A' },
  'nueva-generacion': { summary: 'Una nueva generación: Sam como Capitán América, Shang-Chi, Wakanda y Talokan, y los Thunderbolts convertidos en los New Avengers, que detectan una nave de otro universo.', emblems: ['rings', 'panther', 'talokan', 'newav'], color: '#4A9AE8' },
  'mas-alla': { summary: 'Más allá del universo principal: los mutantes, Cerebro, Monica atrapada en otra realidad y los Cuatro Fantásticos de Tierra-828 frente a Galactus.', emblems: ['xmen', 'ff'], color: '#FFD23A' },
  doomsday: { summary: 'La llegada de Doomsday: Doctor Doom, el regreso de Steve Rogers, la historia de Secret Wars en los cómics y este informe final.', emblems: ['doom', 'battleworld'], color: '#2FBF6A' },
}

/* ───────────── Escena 3 · El multiverso hoy ───────────── */

export type PlaceKind = 'universe' | 'organization' | 'space'
export const PLACE_KIND: Record<PlaceKind, string> = {
  universe: 'Universo o realidad',
  organization: 'Organización (no es un universo)',
  space: 'Espacio fuera de las realidades (no es un universo convencional)',
}

export interface Place {
  id: string
  label: string
  kind: PlaceKind
  color: string
  characters: string[]
  events: string[]
  links: string[]
  note?: string
  chapter: string
}

const fromArchive = (id: string, chapter: string): Place => {
  const e = REALITY_ARCHIVE.find((x) => x.id === id)!
  return { id, label: e.label, kind: 'universe', color: e.color, characters: e.characters, events: e.events, links: e.links.map((l) => `${l.status === 'confirmed' ? 'Confirmada' : 'Pendiente'} · ${l.label}`), note: e.note, chapter }
}

export const PLACES: Place[] = [
  fromArchive('616', 'c07'),
  fromArchive('828', 'c16'),
  fromArchive('10005', 'c11'),
  fromArchive('838', 'c09'),
  fromArchive('marvels', 'c15'),
  {
    id: 'tva',
    label: 'La TVA',
    kind: 'organization',
    color: '#FF8A2A',
    characters: ['Mobius', 'Casey', 'Ouroboros (OB)', 'Hunter B-15'],
    events: ['Vigilaba la línea temporal sagrada (Loki T1)', 'Tras la temporada 2 cuida de las ramas del árbol multiversal', 'Adelanto de Encore: ve colapsar el multiverso por incursiones simultáneas'],
    links: ['Confirmada · Loki sostiene el árbol que la TVA protege'],
    chapter: 'c08',
  },
  {
    id: 'void',
    label: 'El Vacío al final del tiempo',
    kind: 'space',
    color: '#8A8A9A',
    characters: ['Alioth', 'Cassandra Nova (Deadpool & Wolverine)', 'Variantes podadas'],
    events: ['Destino de lo que la TVA poda (Loki T1)', 'Wade y Logan quedan atrapados allí (Deadpool & Wolverine)'],
    links: ['Confirmada · la TVA envía allí lo que poda'],
    note: 'Un espacio fuera de las realidades, no un universo convencional.',
    chapter: 'c08',
  },
]

export const PLACE_MARKERS: TreeMarker[] = PLACES.map((p) => ({ label: p.label, text: PLACE_KIND[p.kind] }))

/* ───────────── Escena 20 · ¿Qué sabemos realmente? ───────────── */

export const CATEGORY_LABEL: Record<Category, { label: string; color: string }> = {
  confirmed: { label: 'Confirmado', color: '#34D399' },
  pending: { label: 'Pendiente de confirmación', color: '#F2B53A' },
  theory: { label: 'Teoría', color: '#F87171' },
}

export const CLASSIFY_CARDS: { id: string; text: string; answer: Category; why: string }[] = [
  { id: 'rdj', text: 'Robert Downey Jr. interpreta a Victor von Doom.', answer: 'confirmed', why: 'Anuncio oficial del reparto (26/03/2025) y guía de Disney+ (01/12/2026).' },
  { id: 'steve', text: 'Steve Rogers regresa.', answer: 'confirmed', why: 'Avance oficial «Steve Rogers Will Return» y Chris Evans en el reparto.' },
  { id: 'ff', text: 'Los Cuatro Fantásticos participan.', answer: 'confirmed', why: 'Pedro Pascal, Vanessa Kirby, Joseph Quinn y Ebon Moss-Bachrach figuran en el reparto oficial.' },
  { id: 'xmen', text: 'Los X-Men participan.', answer: 'confirmed', why: 'Patrick Stewart, Ian McKellen, James Marsden y otros figuran en el reparto oficial con sus personajes.' },
  { id: 'universes', text: 'Hay amenazas que involucran diferentes universos.', answer: 'confirmed', why: 'Sinopsis oficial: héroes de tres universos distintos ante una amenaza existencial.' },
  { id: 'franklin', text: 'La motivación específica de Doom respecto a Franklin.', answer: 'pending', why: 'Solo vimos a Doom junto a Franklin en First Steps. Su intención no se conoce.' },
  { id: 'banner', text: 'El propósito del encuentro de Doom con Bruce Banner.', answer: 'pending', why: 'Disney dice que lo «recoge» por razones desconocidas.' },
  { id: 'cause', text: 'La causa exacta del colapso multiversal.', answer: 'pending', why: 'Disney: las incursiones simultáneas son un misterio por ahora.' },
  { id: 'loki', text: 'El motivo concreto por el que Loki busca a Steve.', answer: 'pending', why: 'Disney solo describe que llama a su puerta.' },
  { id: 'tony', text: 'Doom es una variante de Tony Stark.', answer: 'theory', why: 'La guía de Disney+ dice que no hay ninguna conexión confirmada entre Tony Stark y Doctor Doom.' },
  { id: 'steve-incursions', text: 'Steve provocó todas las incursiones.', answer: 'theory', why: 'Nada oficial lo indica (Capítulo 18: rama, Nexus e incursión son cosas distintas).' },
  { id: 'battleworld', text: 'Franklin será responsable de crear Battleworld.', answer: 'theory', why: 'Battleworld pertenece a los cómics (Capítulo 19); no hay nada oficial sobre las películas.' },
]

/* ───────────── Escena 21 · Doomsday y Secret Wars ───────────── */

export const COMPARE_COLUMNS = [
  { id: 'doomsday', title: 'Avengers: Doomsday', sub: 'Película · estreno el 17/12/2026 en Costa Rica', color: '#2FBF6A' },
  { id: 'sw-film', title: 'Avengers: Secret Wars', sub: 'Película siguiente', color: '#E8C878' },
  { id: 'sw-comic', title: 'Secret Wars de los cómics', sub: '1984 y 2015 · Capítulo 19', color: '#F4F1E6' },
] as const

export const COMPARE_ROWS: { aspect: string; doomsday: string; swFilm: string; comic: string }[] = [
  { aspect: 'Qué sabemos', doomsday: 'Reparto, sinopsis oficial y adelantos descritos por Disney.', swFilm: 'Fue anunciada junto a Doomsday con los hermanos Russo como directores (26/03/2025).', comic: 'La historia completa: colapso del multiverso, Battleworld y reconstrucción.' },
  { aspect: 'El villano', doomsday: 'Doctor Doom (Robert Downey Jr.). Sus planes no se han revelado.', swFilm: 'No confirmado oficialmente en las fuentes consultadas.', comic: 'Doom se convierte en God Emperor Doom (2015).' },
  { aspect: 'El multiverso', doomsday: 'Incursiones simultáneas descritas en Encore; la causa es un misterio.', swFilm: 'Desconocido.', comic: 'Los Beyonders destruyen el multiverso; solo quedan fragmentos.' },
  { aspect: 'Battleworld', doomsday: 'No anunciado.', swFilm: 'No anunciado.', comic: 'Planeta formado por fragmentos de realidades, gobernado por Doom.' },
  { aspect: 'El desenlace', doomsday: 'Desconocido.', swFilm: 'Desconocido.', comic: 'Reed recibe el poder y, con Franklin, Molecule Man y la Fundación Futuro, reconstruye el multiverso.' },
]

/* ───────────── Escena 22 · Forma tu equipo ───────────── */

export const TEAM_SLOTS: { id: TeamSlot; label: string; hint: string; color: string }[] = [
  { id: 'liderazgo', label: 'Liderazgo', hint: 'Quién guía al equipo', color: '#4A7AE8' },
  { id: 'ciencia', label: 'Ciencia', hint: 'Quién entiende el problema', color: '#6FC4FF' },
  { id: 'magia', label: 'Magia', hint: 'Lo que la ciencia no explica', color: '#E8A23A' },
  { id: 'cosmico', label: 'Poder cósmico', hint: 'Energía de otra escala', color: '#C84AE8' },
  { id: 'fuerza', label: 'Fuerza', hint: 'Primera línea', color: '#E8403A' },
  { id: 'tecnologia', label: 'Tecnología', hint: 'Armaduras, naves y laboratorios', color: '#9AE0E8' },
  { id: 'tiempo', label: 'Exploración temporal', hint: 'Ramas, TVA y final del tiempo', color: '#FF8A2A' },
]

/* ───────────── Escena 23 · Biblioteca de conceptos ───────────── */

export type ConceptOrigin = 'mcu' | 'comic' | 'both'
export const ORIGIN_LABEL: Record<ConceptOrigin, { label: string; color: string }> = {
  mcu: { label: 'MCU', color: '#5BE3C8' },
  comic: { label: 'Cómics', color: '#F2B53A' },
  both: { label: 'MCU y cómics', color: '#C8D2E0' },
}

export const CONCEPTS: { id: string; label: string; chapter: string; origin: ConceptOrigin; text: string }[] = [
  { id: 'gems', label: 'Gemas del Infinito', chapter: 'c03', origin: 'both', text: 'Seis gemas que controlan el Espacio, la Mente, la Realidad, el Poder, el Tiempo y el Alma. Thanos las reunió en el guantelete.' },
  { id: 'vibranium', label: 'Vibranium', chapter: 'c13', origin: 'both', text: 'El metal de Wakanda, que también existe bajo el mar, en Talokan.' },
  { id: 'adamantium', label: 'Adamantium', chapter: 'c12', origin: 'both', text: 'Metal casi indestructible. En Brave New World, el adamantium de la Isla Celestial provoca tensión internacional.' },
  { id: 'quantum', label: 'Reino cuántico', chapter: 'c06', origin: 'both', text: 'Dimensión subatómica. Permitió el Atraco en el Tiempo y fue el exilio de Kang (Quantumania).' },
  { id: 'variants', label: 'Variantes', chapter: 'c08', origin: 'both', text: 'Versiones de un mismo personaje en otras líneas temporales o realidades.' },
  { id: 'nexus', label: 'Eventos Nexus', chapter: 'c08', origin: 'mcu', text: 'Desviaciones de la línea temporal que pueden crear una nueva rama.' },
  { id: 'branches', label: 'Ramificaciones', chapter: 'c08', origin: 'mcu', text: 'Nuevas líneas temporales que se separan de la principal.' },
  { id: 'tva', label: 'TVA', chapter: 'c08', origin: 'both', text: 'Autoridad de Variación Temporal: vigilaba la línea temporal sagrada y hoy cuida de las ramas.' },
  { id: 'prune', label: 'Poda', chapter: 'c08', origin: 'mcu', text: 'La TVA borra una variante o una rama y la envía al Vacío.' },
  { id: 'void', label: 'Vacío', chapter: 'c08', origin: 'mcu', text: 'Lugar al final del tiempo adonde va lo que se poda. Allí vive Alioth.' },
  { id: 'alioth', label: 'Alioth', chapter: 'c08', origin: 'both', text: 'Criatura que devora lo que llega al Vacío.' },
  { id: 'loom', label: 'Telar Temporal', chapter: 'c10', origin: 'mcu', text: 'Máquina que procesaba las líneas temporales. No pudo soportar tantas ramas y Loki ocupó su lugar.' },
  { id: 'slipping', label: 'Deslizamiento temporal', chapter: 'c10', origin: 'mcu', text: 'Loki salta sin control entre el pasado, el presente y el futuro (Loki T2).' },
  { id: 'dreamwalk', label: 'Dreamwalking', chapter: 'c09', origin: 'both', text: 'Controlar el cuerpo de una variante de otro universo (Multiverse of Madness).' },
  { id: 'incursions', label: 'Incursiones', chapter: 'c09', origin: 'both', text: 'Choque entre universos que ya existen. Puede destruir uno o ambos.' },
  { id: 'anchor', label: 'Seres ancla', chapter: 'c11', origin: 'mcu', text: 'Según Paradox, alguien fundamental para la estabilidad de su realidad (Logan en Tierra-10005).' },
  { id: 'ripper', label: 'Time Ripper', chapter: 'c11', origin: 'mcu', text: 'Máquina de Mr. Paradox para acelerar el final de Tierra-10005.' },
  { id: 'genx', label: 'Gen X', chapter: 'c15', origin: 'both', text: 'El gen de los mutantes. Kamala Khan y Namor son mutantes en el MCU.' },
  { id: 'cerebro', label: 'Cerebro', chapter: 'c15', origin: 'both', text: 'Máquina que amplifica la telepatía de Charles Xavier para localizar mutantes.' },
  { id: 'sentry', label: 'Sentry', chapter: 'c14', origin: 'both', text: 'Bob Reynolds: un poder enorme con un lado oscuro, The Void (Thunderbolts*).' },
  { id: 'galactus', label: 'Galactus', chapter: 'c16', origin: 'both', text: 'Entidad cósmica que devora planetas. Amenazó Tierra-828 en First Steps.' },
  { id: 'franklin', label: 'Franklin Richards', chapter: 'c16', origin: 'both', text: 'Hijo de Reed y Sue. En los cómics tiene un poder extraordinario; en el MCU su papel futuro no se conoce.' },
  { id: 'doom', label: 'Doctor Doom', chapter: 'c17', origin: 'both', text: 'Victor von Doom: monarca de Latveria, maestro de la hechicería y la tecnología.' },
  { id: 'beyonders', label: 'Beyonders', chapter: 'c19', origin: 'comic', text: 'Entidades de fuera del multiverso que lo destruyen en Secret Wars (2015).' },
  { id: 'molecule', label: 'Molecule Man', chapter: 'c19', origin: 'comic', text: 'Owen Reece: su poder es la clave para que Doom consiga el poder de los Beyonders.' },
  { id: 'battleworld', label: 'Battleworld', chapter: 'c19', origin: 'comic', text: 'Planeta formado por fragmentos de realidades destruidas y gobernado por Doom.' },
]
