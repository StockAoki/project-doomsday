import type { Person } from '../../acto-3/c12/data12'
import type { OriginKind } from '../../shared/doom/originTags'
import { COSMIC, DOOM19, EARTH616, GOLD19, OWEN, POP_BLUE, POP_RED, POP_YELLOW, REED19, RIFT_RED, RIFT_VIOLET, SILVER19, STRANGE19, ULTIMATE } from './data19'

/* ═══════════════════════════════════════════════════════════════
   Textos del Capítulo 19 (Secret Wars).
   Fuentes (consultadas el 2026-12-03): share.marvel.com «Secret
   Wars» (2015, #1–9, Hickman · Ribić · Ross); Wikipedia «Secret
   Wars (2015 comic book)», «Secret Wars» (1984–85), «Beyonder»,
   «Beyonders», «Molecule Man», «Maker (character)», «Miles
   Morales», «Future Foundation», «Illuminati (comics)».
   Todo es HISTORIA DE LOS CÓMICS salvo lo marcado de otra forma.
   Narración original de la presentación: sin citas literales.
   ═══════════════════════════════════════════════════════════════ */

/* ───────────── Personajes (retratos opcionales: images/acto-5/c19/cast/<id>.jpg; arte de los cómics) ───────────── */

const P = (id: string, name: string, mono: string, color: string): Person => ({ id, name, mono, color })

export const CAST19 = {
  doom: P('doctor-doom', 'Doctor Doom', 'D', DOOM19),
  godDoom: P('god-emperor-doom', 'God Emperor Doom', 'GD', GOLD19),
  reed: P('reed-richards', 'Reed Richards', 'RR', REED19),
  maker: P('the-maker', 'The Maker', 'MK', ULTIMATE),
  owen: P('owen-reece', 'Owen Reece / Molecule Man', 'MM', OWEN),
  strange: P('doctor-strange', 'Doctor Strange', 'DS', STRANGE19),
  tchalla: P('black-panther', "T'Challa / Black Panther", 'BP', '#9A7AE8'),
  namor: P('namor', 'Namor', 'NM', '#3AC8C8'),
  tony: P('tony-stark', 'Tony Stark', 'TS', '#E8523A'),
  blackBolt: P('black-bolt', 'Black Bolt', 'BB', '#6A7AA8'),
  beast: P('beast', 'Beast', 'BS', '#5A7AE8'),
  steve: P('steve-rogers', 'Steve Rogers', 'SR', '#4A7AE8'),
  thanos: P('thanos', 'Thanos', 'TH', '#9A6AD8'),
  maximus: P('maximus', 'Maximus', 'MX', '#8A9AB8'),
  terrax: P('terrax', 'Terrax', 'TX', '#B08A5A'),
  swan: P('black-swan', 'Black Swan', 'BW', '#C8C8D8'),
  corvus: P('corvus-glaive', 'Corvus Glaive', 'CG', '#6A8A6A'),
  proxima: P('proxima-midnight', 'Proxima Midnight', 'PM', '#5A6AA8'),
  miles: P('miles-morales', 'Miles Morales', 'MM', '#E8403A'),
  cyclops: P('cyclops', 'Cyclops', 'CY', '#E8C23A'),
  sue: P('sue-storm', 'Sue Storm', 'SS', '#7FC4FF'),
  franklin: P('franklin-richards', 'Franklin Richards', 'FR', '#FFD23A'),
  valeria: P('valeria-richards', 'Valeria Richards', 'VR', '#B89AFF'),
  jane: P('jane-foster', 'Jane Foster (Thor)', 'JF', '#9FC8F2'),
}
export type Cast19Id = keyof typeof CAST19

/* ───────────── Escena 2 · Secret Wars de 1984 ───────────── */

export interface Combatant {
  id: string
  name: string
  side: 'hero' | 'villain' | 'neutral'
  team?: string
  color: string
}

/** Reparto de Marvel Super Heroes Secret Wars (1984–85), según el apartado «Combatants» de Wikipedia. */
export const ROSTER_1984: Combatant[] = [
  { id: 'cap', name: 'Captain America', side: 'hero', team: 'Avengers', color: POP_BLUE },
  { id: 'spidey', name: 'Spider-Man', side: 'hero', color: POP_RED },
  { id: 'hulk', name: 'Hulk', side: 'hero', team: 'Avengers', color: '#5FC46A' },
  { id: 'thor', name: 'Thor', side: 'hero', team: 'Avengers', color: '#9FC8F2' },
  { id: 'avengers', name: 'Iron Man · Wasp · Hawkeye · She-Hulk · Captain Marvel', side: 'hero', team: 'Avengers', color: POP_BLUE },
  { id: 'xmen', name: 'X-Men: Professor X, Cyclops, Storm, Wolverine, Colossus, Nightcrawler, Rogue', side: 'hero', team: 'X-Men', color: POP_YELLOW },
  { id: 'ff', name: 'Cuatro Fantásticos: Mister Fantastic, Human Torch, Thing', side: 'hero', team: 'Fantastic Four', color: '#4A8AF0' },
  { id: 'doom', name: 'Doctor Doom', side: 'villain', color: DOOM19 },
  { id: 'villains', name: 'Ultron · Enchantress · Absorbing Man · Doctor Octopus · Lizard · Kang · Klaw · Molecule Man · Wrecking Crew', side: 'villain', color: '#A84AE8' },
  { id: 'magneto', name: 'Magneto', side: 'neutral', color: '#C8323A' },
  { id: 'galactus', name: 'Galactus', side: 'neutral', color: '#8A6AE8' },
]

/* ───────────── Escena 4 · El primer Battleworld ───────────── */

export const WORLD_1984 = [
  { id: 'heroes', name: 'Campamento de los héroes', color: POP_BLUE, text: 'Avengers, X-Men, Cuatro Fantásticos y Spider-Man. Magneto aparece al principio con los héroes, aunque luego actúa por su cuenta.' },
  { id: 'villanos', name: 'Fortaleza de los villanos', color: DOOM19, text: 'Doom intenta liderar a los villanos. Allí crea a Titania y Volcana, dos personajes nuevos.' },
  { id: 'galactus', name: 'La amenaza de Galactus', color: '#8A6AE8', text: 'Galactus empieza a devorar el planeta: su hambre está por encima de héroes y villanos.' },
  { id: 'denver', name: 'Un barrio de Denver', color: POP_YELLOW, text: 'El Beyonder trajo también un barrio de Denver con sus habitantes. Al final, Molecule Man lo devuelve a la Tierra.' },
]

/* ───────────── Escena 9 · Incursiones de los cómics ───────────── */

export const COMIC_RULES = [
  { n: 1, t: 'Dos universos se conectan a través de sus Tierras.' },
  { n: 2, t: 'Las dos Tierras empiezan a aproximarse en el cielo de la otra.' },
  { n: 3, t: 'Si chocan, los dos universos se destruyen.' },
  { n: 4, t: 'En esta historia, destruir una de las Tierras antes del choque evita —temporalmente— la destrucción de ambas realidades.' },
]

export const OUTCOMES = [
  { id: 'choque', name: 'Nadie interviene', result: 'Las Tierras chocan: los dos universos desaparecen.', color: RIFT_RED },
  { id: 'una', name: 'Se destruye una Tierra', result: 'La otra realidad sobrevive… hasta la siguiente incursión.', color: RIFT_VIOLET },
  { id: 'busqueda', name: 'Buscar otra salida', result: 'Los héroes buscan alternativas mientras el tiempo se agota. Es el centro del dilema.', color: COSMIC },
]

/* ───────────── Escena 10 · Los Illuminati ───────────── */

export interface Seat {
  id: Cast19Id
  role: string
  text: string
}
export const ILLUMINATI: Seat[] = [
  { id: 'reed', role: 'El científico', text: 'Mister Fantastic. Investiga las incursiones con todos los recursos de la ciencia.' },
  { id: 'tony', role: 'El inventor', text: 'Iron Man. Aporta tecnología y recursos.' },
  { id: 'strange', role: 'El hechicero', text: 'Hechicero Supremo: la magia es otra herramienta para afrontar la amenaza.' },
  { id: 'tchalla', role: 'El rey de Wakanda', text: 'Black Panther. En esta etapa se incorpora al grupo.' },
  { id: 'namor', role: 'El rey de Atlantis', text: 'Namor. Su manera de afrontar el dilema terminará separándolo del grupo.' },
  { id: 'blackBolt', role: 'El rey de los Inhumanos', text: 'Black Bolt. Su voz es tan poderosa que permanece en silencio.' },
  { id: 'beast', role: 'El científico mutante', text: 'Beast (Hank McCoy), de los X-Men, se une al grupo en esta etapa.' },
]
export const CAP_SEAT = {
  id: 'steve' as Cast19Id,
  role: 'El que dijo «no»',
  text: 'Steve Rogers participa al principio. Se opone a usar un arma capaz de destruir planetas, y Doctor Strange borra sus recuerdos de las reuniones (New Avengers #3, 2013). Más tarde los recupera.',
}

/* ───────────── Escena 11 · El dilema imposible ───────────── */

export const PERSPECTIVES: { id: Cast19Id; stance: string; text: string; color: string }[] = [
  { id: 'steve', stance: 'Nunca', text: 'Destruir un mundo lleno de vidas no puede ser la respuesta. Se niega y por eso lo apartan.', color: '#4A7AE8' },
  { id: 'tchalla', stance: 'Lo intenta… y no puede', text: 'Llega a preparar la destrucción de otra Tierra, pero en el último momento se echa atrás.', color: '#9A7AE8' },
  { id: 'namor', stance: 'Lo hace', text: 'Toma la decisión que los demás no se atreven a tomar y destruye esa Tierra. El grupo lo expulsa.', color: '#3AC8C8' },
  { id: 'reed', stance: 'Busca otra salida', text: 'Reed y los demás buscan alternativas científicas o mágicas mientras el tiempo se agota.', color: REED19 },
]

export const DILEMMA_OPTIONS = [
  { id: 'nunca', label: 'Nunca sería aceptable' },
  { id: 'depende', label: 'Depende de las circunstancias' },
  { id: 'nose', label: 'No sabría qué decidir' },
  { id: 'prefiero-no', label: 'Prefiero no responder' },
] as const

/* ───────────── Escena 12 · La Cábala ───────────── */

export const CABAL: Cast19Id[] = ['thanos', 'maximus', 'terrax', 'swan', 'corvus', 'proxima']

/* ───────────── Escena 14 · Molecule Man ───────────── */

export const OWEN_FILE = [
  { id: 'quien', title: 'Quién es', text: 'Owen Reece, conocido como Molecule Man. En 1984 era uno de los villanos de Secret Wars.', shape: 'scatter' },
  { id: 'poder', title: 'Su capacidad', text: 'Manipula la materia y, más adelante, la realidad a escala multiversal. Es ciencia ficción: no hay medidas ni estadísticas oficiales de su poder.', shape: 'lattice' },
  { id: 'versiones', title: 'Versiones', text: 'Existe un Molecule Man en cada universo. En esta historia, cada uno es un fragmento de una única entidad interdimensional.', shape: 'sphere' },
  { id: 'arma', title: 'El experimento', text: 'Los Beyonders crearon a los Molecule Men como armas: detonar el de una realidad es la forma de terminar con ella.', shape: 'helix' },
] as const

/* ───────────── Escena 15 · El verdadero origen del colapso ───────────── */

export interface CauseNode {
  id: string
  label: string
  text: string
  x: number
  y: number
  color: string
}
export const CAUSE_NODES: CauseNode[] = [
  { id: 'beyonders', label: 'Los Beyonders', text: 'En esta historia fueron los originadores de la realidad, pero se convirtieron en sus destructores.', x: 14, y: 22, color: '#F4EFE2' },
  { id: 'molecules', label: 'Los Molecule Men', text: 'Los Beyonders los crearon en cada universo como armas: detonar el de una realidad la termina.', x: 40, y: 22, color: OWEN },
  { id: 'muerte', label: 'El multiverso muere', text: 'Strange explica a los supervivientes que los Beyonders estaban detrás de los choques entre universos: las incursiones son el síntoma.', x: 68, y: 22, color: RIFT_RED },
  { id: 'trio', label: 'Doom · Strange · Owen', text: 'Doom, Strange y el Molecule Man de Tierra-616 investigan el plan e intentan detenerlo (New Avengers #33).', x: 22, y: 66, color: DOOM19 },
  { id: 'bomba', label: 'Una bomba de Molecule Men', text: 'Reúnen Molecule Men de todo el multiverso y los detonan contra los Beyonders. Detener la catástrofe exige un método con consecuencias enormes.', x: 48, y: 66, color: GOLD19 },
  { id: 'final', label: 'Incursión final', text: 'Las incursiones continúan hasta que solo quedan dos universos (escena 17–18). El poder de los Beyonders acaba en manos de Doom (Secret Wars #5).', x: 76, y: 66, color: RIFT_VIOLET },
]
export const CAUSE_EDGES: [string, string][] = [
  ['beyonders', 'molecules'],
  ['molecules', 'muerte'],
  ['beyonders', 'trio'],
  ['trio', 'bomba'],
  ['bomba', 'final'],
  ['muerte', 'final'],
]

/* ───────────── Escena 17 · Time Runs Out ───────────── */

export const AFFECTED_REALITIES = ['Ultimate (1610)', 'Marvel 2099', 'Age of Apocalypse', 'Marvel 1602', 'House of M']

/* ───────────── Escena 19 · Las naves de supervivencia ───────────── */

export const RAFTS = [
  {
    id: 'raft-616',
    name: 'La nave de Reed (Tierra-616)',
    color: EARTH616,
    path: 'M 30 62 C 40 40, 60 26, 84 18',
    facts: [
      'Reed Richards la diseña y selecciona a héroes y científicos para salvar algo de su mundo.',
      'Manifold teletransporta a varios héroes a bordo; Cyclops, con la Fuerza Fénix, también llega.',
      'Reed y Black Panther la pilotan.',
      'Una brecha en el casco separa a Sue Storm, Ben Grimm y la mayoría de la joven Fundación Futuro, que no sobreviven.',
    ],
  },
  {
    id: 'raft-1610',
    name: 'La nave del Maker (Tierra-1610)',
    color: ULTIMATE,
    path: 'M 70 62 C 66 44, 72 30, 92 34',
    facts: [
      'The Maker es el Reed Richards del universo Ultimate: un villano.',
      'Escapa en una nave creada para ese fin, junto a la Cábala (con Thanos).',
      'Su intención es salvarse a sí mismo y a la Cábala.',
    ],
  },
]
export const MILES_FACT = 'Miles Morales, el Spider-Man del universo Ultimate, se cuela en una de las naves justo antes de que la incursión destruya su planeta.'

/* ───────────── Escena 24 · El orden de God Emperor Doom ───────────── */

export const ORDER = [
  { id: 'dios', title: 'Un dios', text: 'Doom gobierna como «God Emperor»: Señor y Mesías de Battleworld. Sus habitantes lo ven como el dios que creó el mundo.' },
  { id: 'dominios', title: 'Dominios', text: 'Cada dominio es el punto de incursión de una realidad destruida: un fragmento conservado de ese universo.' },
  { id: 'barones', title: 'Barones', text: 'Doom nombra un barón para cada dominio. Algunos son leales; otros intrigan entre sí.' },
  { id: 'leyes', title: 'Leyes y fronteras', text: 'Desplazarse entre territorios está limitado: quien cruza las fronteras sin permiso es enviado a trabajar en el Escudo.' },
  { id: 'castigo', title: 'Desafiarlo', text: 'Las faltas graves se castigan con el exilio al otro lado del Escudo, donde están las Tierras Muertas.' },
]

/* ───────────── Escena 25 · El Cuerpo de Thors ───────────── */

export const THORS = [
  { name: 'Variante 1', note: 'Martillo pesado · ilustrativo' },
  { name: 'Variante 2', note: 'Martillo largo · ilustrativo' },
  { name: 'Variante 3', note: 'Martillo con runas · ilustrativo' },
  { name: 'Jane Foster', note: 'Thor de los cómics · documentada' },
  { name: 'Variante 5', note: 'Martillo ceremonial · ilustrativo' },
  { name: 'Variante 6', note: 'Martillo de guerra · ilustrativo' },
]

/* ───────────── Escena 26 · Doctor Strange ───────────── */

export const STRANGE_COMPARE = [
  { k: 'Continuidad', mcu: 'Universo cinematográfico (Capítulos 06, 09 y 12).', comic: 'Battleworld, después de la incursión final (cómics, 2015).' },
  { k: 'Posición', mcu: 'Hechicero Supremo y protector frente a amenazas místicas.', comic: 'Sheriff de Battleworld y mano derecha de Doom.' },
  { k: 'Lo que sabe', mcu: 'Conoce el peligro de las incursiones (Multiverse of Madness).', comic: 'Conoce la verdadera historia: él y Doom acabaron con los Beyonders y tomaron su poder.' },
  { k: 'Con quién trabaja', mcu: 'Wong, los Avengers y aliados del Capítulo 09.', comic: 'Doom, el Cuerpo de Thors y los barones.' },
]

/* ───────────── Escena 28 · Supervivientes ───────────── */

export interface Survivor {
  id: Cast19Id
  from: '616' | '1610' | 'cabal'
  text: string
}
/** Lista PARCIAL: solo personajes que las fuentes consultadas sitúan entre los supervivientes. */
export const SURVIVORS: Survivor[] = [
  { id: 'reed', from: '616', text: 'Pilotó la nave. Despierta tras ocho años en suspensión y recuerda todo el multiverso anterior.' },
  { id: 'tchalla', from: '616', text: 'Copiloto de la nave de Reed. Será decisivo en la rebelión.' },
  { id: 'cyclops', from: '616', text: 'Llega a la nave con la Fuerza Fénix.' },
  { id: 'miles', from: '1610', text: 'Se coló en una nave antes de que su planeta desapareciera.' },
  { id: 'maker', from: '1610', text: 'El Reed Richards del universo Ultimate. Sale de su nave junto a la Cábala.' },
  { id: 'namor', from: 'cabal', text: 'Recuerda el viejo multiverso. Acabará aliándose con Black Panther.' },
  { id: 'thanos', from: 'cabal', text: 'Llega con la Cábala y actúa por su cuenta.' },
  { id: 'proxima', from: 'cabal', text: 'Miembro de la Cábala.' },
  { id: 'corvus', from: 'cabal', text: 'Miembro de la Cábala.' },
  { id: 'maximus', from: 'cabal', text: 'Miembro de la Cábala. Más tarde se revela como «el Profeta» de la rebelión.' },
]
export const FROM_LABEL = { '616': 'Tierra-616 de los cómics', '1610': 'Universo Ultimate', cabal: 'La Cábala' }

/* ───────────── Escena 30 · La rebelión ───────────── */

export interface AllyNode {
  id: string
  label: string
  text: string
  x: number
  y: number
  color: string
  wave: number
  /** Lado: rebelión o Doom. */
  side: 'rebel' | 'doom'
}
export const ALLIES: AllyNode[] = [
  { id: 'doom', label: 'God Emperor Doom', text: 'El centro del orden imperial.', x: 50, y: 50, color: GOLD19, wave: 0, side: 'doom' },
  { id: 'leales', label: 'Barones leales', text: 'Algunos barones siguen siendo fieles a Doom.', x: 50, y: 70, color: SILVER19, wave: 0, side: 'doom' },
  { id: 'supervivientes', label: 'Supervivientes', text: 'Reed y los demás recuerdan la verdad e investigan el origen del poder de Doom.', x: 14, y: 26, color: EARTH616, wave: 1, side: 'rebel' },
  { id: 'profeta', label: 'El Profeta y los reinos rebeldes', text: 'Un líder llamado «el Profeta» derroca reinos y varios dominios se rebelan. Resulta ser Maximus.', x: 86, y: 24, color: RIFT_RED, wave: 2, side: 'rebel' },
  { id: 'panther', label: 'Black Panther y Namor', text: 'Recuperan objetos de Strange y dirigen la ofensiva final.', x: 16, y: 72, color: '#9A7AE8', wave: 3, side: 'rebel' },
  { id: 'thors', label: 'Cuerpo de Thors', text: 'Con Jane Foster, los Thors se vuelven contra Doom.', x: 84, y: 70, color: '#9FC8F2', wave: 3, side: 'rebel' },
  { id: 'zombis', label: 'Las Tierras Muertas', text: 'Black Panther convence a los zombis de unirse a los rebeldes.', x: 24, y: 91, color: '#7A6A6A', wave: 3, side: 'rebel' },
  { id: 'escudo', label: 'Thanos y el Escudo', text: 'Thanos convence al Escudo —una versión gigante de Ben Grimm— de rechazar a Doom, y el muro cae.', x: 76, y: 91, color: '#9A6AD8', wave: 3, side: 'rebel' },
]

/* ───────────── Escena 31 · El poder oculto ───────────── */

export const POWER_CHAIN = [
  { id: 'beyonders', label: 'Beyonders', text: 'Su poder, el que creaba y destruía realidades, es el que Doom usa ahora.', color: '#F4EFE2' },
  { id: 'owen', label: 'Molecule Man', text: 'Owen absorbió ese poder y lo canaliza hacia Doom. Está oculto bajo Doomstadt: sin él, el poder de Doom no se sostiene.', color: OWEN },
  { id: 'doom', label: 'Doctor Doom', text: 'Usa el poder canalizado por Owen para gobernar como dios.', color: GOLD19 },
  { id: 'battleworld', label: 'Battleworld', text: 'Existe gracias a ese poder. Si el poder cambia de manos, el mundo cambia con él.', color: SILVER19 },
]

/* ───────────── Escena 33 · Reed contra Victor ───────────── */

export const RIVALRY = [
  { k: 'Historia compartida', reed: 'Se conocen desde la universidad (Capítulo 17).', doom: 'Culpa a Reed del accidente que marcó su vida.' },
  { k: 'Su inteligencia', reed: 'Brillante, pero dispuesto a pedir ayuda.', doom: 'Brillante y convencido de no necesitar a nadie.' },
  { k: 'Su orgullo', reed: 'Puede reconocer sus errores.', doom: 'Su orgullo le impide aceptar que otro lo haría mejor.' },
  { k: 'Su obsesión', reed: 'Proteger a su familia y al multiverso.', doom: 'Demostrar que es superior a Reed.' },
]

/* ───────────── Escena 35 · Reconstrucción ───────────── */

export const REBUILDERS: { id: Cast19Id | 'ff'; name: string; text: string; color: string }[] = [
  { id: 'reed', name: 'Reed Richards', text: 'Recibe el poder que sostenía a Doom y lo usa para reconstruir.', color: REED19 },
  { id: 'franklin', name: 'Franklin Richards', text: 'En los cómics tiene el potencial de crear universos (ver su expediente del Capítulo 16).', color: '#FFD23A' },
  { id: 'owen', name: 'Molecule Man', text: 'La fuente del poder: colabora con Reed para restaurar realidades.', color: OWEN },
  { id: 'sue', name: 'Sue Storm', text: 'Se une a Reed en la nueva tarea.', color: '#7FC4FF' },
  { id: 'valeria', name: 'Valeria Richards', text: 'Forma parte de la familia y del equipo.', color: '#B89AFF' },
  { id: 'ff', name: 'Fundación Futuro', text: 'Los jóvenes de la Fundación trabajan con ellos.', color: COSMIC },
]

/* ───────────── Escena 36 · Antes / después ───────────── */

export const BEFORE_AFTER = [
  { k: 'El multiverso', before: 'Destruido por las incursiones; solo queda Battleworld.', after: 'Se restaura y transforma, una realidad tras otra.' },
  { k: 'Miles Morales', before: 'Superviviente del universo Ultimate.', after: 'Despierta en la Tierra-616 restaurada, con sus amigos y su madre de vuelta.' },
  { k: 'Reed y Sue', before: 'Separados por la incursión.', after: 'Reed, Sue, Franklin, Valeria y la Fundación Futuro reconstruyen realidades.' },
  { k: 'Victor von Doom', before: 'El rostro marcado bajo la máscara.', after: 'En Latveria se quita la máscara: su rostro ya no está desfigurado, y ríe de alegría.' },
]

/* ───────────── Escena 37 · 1984 vs 2015 ───────────── */

export const SW_COMPARE: { k: string; y84: string; y15: string }[] = [
  { k: 'Entidad', y84: 'El Beyonder: un solo ser de poder extraordinario, fascinado por los superhéroes.', y15: 'Los Beyonders: entidades de fuera del multiverso que lo están destruyendo.' },
  { k: 'Battleworld', y84: 'Un planeta creado con fragmentos de muchos planetas para servir de campo de batalla.', y15: 'Un planeta hecho con los restos de realidades destruidas, gobernado por Doom.' },
  { k: 'Doctor Doom', y84: 'Roba temporalmente el poder del Beyonder y lo pierde.', y15: 'Toma el poder de los Beyonders y gobierna como God Emperor.' },
  { k: 'Fuente del poder', y84: 'El poder del Beyonder (Doom lo obtiene tras absorber el de Galactus).', y15: 'El poder de los Beyonders, canalizado por Molecule Man.' },
  { k: 'Amenaza principal', y84: 'Una guerra impuesta por un ser todopoderoso.', y15: 'El fin de todo el multiverso.' },
  { k: 'Motivación', y84: 'Curiosidad del Beyonder; ambición de Doom.', y15: 'Supervivencia. Doom salva lo que queda, pero a su manera.' },
  { k: 'Desenlace', y84: 'El Beyonder recupera su poder; los héroes vuelven a casa.', y15: 'Molecule Man entrega el poder a Reed y Battleworld desaparece.' },
  { k: 'Consecuencias', y84: 'El traje negro de Spider-Man; She-Hulk entra en los Cuatro Fantásticos.', y15: 'Un multiverso restaurado; Miles en la Tierra-616; el rostro de Doom restaurado.' },
]

/* ───────────── Escena 38 · Paralelismos ───────────── */

export const PARALLEL_A = [
  { id: 'incursiones', label: 'Incursiones' },
  { id: 'illuminati', label: 'Illuminati' },
  { id: 'doom', label: 'Doom' },
  { id: 'reed', label: 'Reed Richards' },
  { id: 'franklin', label: 'Franklin Richards' },
  { id: 'destruccion', label: 'Destrucción multiversal' },
  { id: 'battleworld', label: 'Battleworld' },
  { id: 'reconstruccion', label: 'Reconstrucción' },
]
export const PARALLEL_B = [
  { id: 'mom', label: 'Incursiones en Multiverse of Madness', src: 'mcu' as OriginKind },
  { id: 'loki', label: 'Loki y las líneas temporales', src: 'mcu' as OriginKind },
  { id: 'universos', label: 'Diferentes universos cinematográficos', src: 'mcu' as OriginKind },
  { id: 'xmen', label: 'X-Men', src: 'mcu' as OriginKind },
  { id: 'ff', label: 'Los Cuatro Fantásticos', src: 'mcu' as OriginKind },
  { id: 'franklin-mcu', label: 'Franklin Richards', src: 'mcu' as OriginKind },
  { id: 'doom-mcu', label: 'Doctor Doom', src: 'mcu' as OriginKind },
  { id: 'avisos', label: 'Advertencias multiversales oficiales', src: 'promo' as OriginKind },
]
export const PARALLEL_LINKS: { a: string; b: string; text: string }[] = [
  { a: 'incursiones', b: 'mom', text: 'En ambos casos dos universos pueden colisionar. Las reglas de los cómics (destruir una Tierra) no se han establecido en el MCU.' },
  { a: 'illuminati', b: 'mom', text: 'En Multiverse of Madness aparecen unos Illuminati de Tierra-838: otro grupo, con otros miembros.' },
  { a: 'doom', b: 'doom-mcu', text: 'Robert Downey Jr. interpreta a Doom en Doomsday (Capítulo 17). Su objetivo en la película no se conoce.' },
  { a: 'reed', b: 'ff', text: 'Reed es central en los cómics; el Reed de Tierra-828 llega al MCU con First Steps (Capítulo 16).' },
  { a: 'franklin', b: 'franklin-mcu', text: 'Franklin tiene un poder extraordinario en ambos; su papel en las películas no está confirmado.' },
  { a: 'destruccion', b: 'avisos', text: 'Disney describió el multiverso colapsando por incursiones simultáneas (Encore, Capítulo 18). Su causa sigue siendo un misterio.' },
  { a: 'destruccion', b: 'universos', text: 'En los cómics desaparecen universos enteros; en el MCU conviven ya varias realidades (616, 828, 10005…).' },
  { a: 'battleworld', b: 'xmen', text: 'Battleworld reúne personajes de muchas realidades; el MCU ya ha reunido héroes de varias continuidades. No hay Battleworld confirmado.' },
  { a: 'reconstruccion', b: 'loki', text: 'En los cómics Reed reconstruye realidades; en el MCU, Loki sostiene las líneas temporales. Es una semejanza temática, no una confirmación.' },
]

/* ───────────── Escena 39 · Lo que todavía desconocemos ───────────── */

export const MYSTERIES: { id: string; q: string; official?: string; src?: OriginKind }[] = [
  { id: 'battleworld', q: '¿Existirá Battleworld en el MCU?' },
  { id: 'causa', q: '¿Qué provocará las incursiones?', official: 'Disney (29/09/2026): el multiverso colapsa por incursiones simultáneas; quién o qué lo causa «seguirá siendo un misterio, por ahora».', src: 'promo' },
  { id: 'objetivo', q: '¿Cuál será el objetivo de Doctor Doom?', official: 'Disney (29/09/2026): Doom «recoge» a Bruce Banner por razones desconocidas. Su objetivo no se ha revelado.', src: 'promo' },
  { id: 'franklin', q: '¿Qué papel tendrá Franklin?', official: 'First Steps: Doom aparece junto a Franklin en la escena de mitad de créditos (Capítulo 16). Su papel posterior no se conoce.', src: 'mcu' },
  { id: 'beyonders', q: '¿Aparecerán los Beyonders?' },
  { id: 'molecule', q: '¿Existirá una versión cinematográfica de Molecule Man?' },
  { id: 'loki', q: '¿Participará Loki en una posible reconstrucción?', official: 'Loki aparece en Doomsday (Encore, Capítulo 18): llama a la puerta de Steve. No se ha revelado nada sobre una reconstrucción.', src: 'promo' },
  { id: 'equipos', q: '¿Cómo se relacionarán los diferentes equipos?' },
]

/* ───────────── Escena 41 · Todas las historias conducen aquí ───────────── */

export const LEGACY_ICONS: { id: string; label: string; chapter: string; confirmed: boolean; color: string; x: number; y: number }[] = [
  { id: 'ironman', label: 'Iron Man', chapter: 'Acto I', confirmed: false, color: '#E8523A', x: 18, y: 20 },
  { id: 'cap', label: 'Capitán América', chapter: 'Acto I · Cap. 18', confirmed: true, color: '#4A7AE8', x: 30, y: 12 },
  { id: 'gemas', label: 'Gemas del Infinito', chapter: 'Cap. 03', confirmed: false, color: '#FFB43A', x: 44, y: 8 },
  { id: 'thanos', label: 'Thanos', chapter: 'Cap. 05', confirmed: false, color: '#9A6AD8', x: 58, y: 8 },
  { id: 'avengers', label: 'Los Avengers', chapter: 'Acto I', confirmed: true, color: '#7FA8FF', x: 72, y: 12 },
  { id: 'loki', label: 'Loki', chapter: 'Cap. 08 · 10', confirmed: true, color: '#4FB86A', x: 84, y: 20 },
  { id: 'tva', label: 'La TVA', chapter: 'Cap. 08', confirmed: true, color: '#FF8A2A', x: 90, y: 34 },
  { id: 'spidey', label: 'Spider-Man', chapter: 'Cap. 09', confirmed: false, color: '#E8403A', x: 92, y: 50 },
  { id: 'strange', label: 'Doctor Strange', chapter: 'Cap. 09', confirmed: false, color: STRANGE19, x: 90, y: 66 },
  { id: 'wanda', label: 'Wanda', chapter: 'Cap. 09', confirmed: false, color: '#E8304A', x: 84, y: 80 },
  { id: 'xmen', label: 'Los X-Men', chapter: 'Cap. 15', confirmed: true, color: '#FFD23A', x: 72, y: 88 },
  { id: 'logan', label: 'Wolverine', chapter: 'Cap. 11', confirmed: false, color: '#E8C23A', x: 58, y: 92 },
  { id: 'wakanda', label: 'Wakanda', chapter: 'Cap. 13', confirmed: true, color: '#9A7AE8', x: 44, y: 92 },
  { id: 'talokan', label: 'Talokan', chapter: 'Cap. 13', confirmed: true, color: '#3AC8C8', x: 30, y: 88 },
  { id: 'new', label: 'Los Nuevos Avengers', chapter: 'Cap. 14', confirmed: true, color: '#C8CED8', x: 18, y: 80 },
  { id: 'ff', label: 'Los Cuatro Fantásticos', chapter: 'Cap. 16', confirmed: true, color: '#4A8AF0', x: 10, y: 66 },
  { id: 'franklin', label: 'Franklin Richards', chapter: 'Cap. 16', confirmed: false, color: '#FFD23A', x: 8, y: 50 },
  { id: 'doom', label: 'Doctor Doom', chapter: 'Cap. 17', confirmed: true, color: DOOM19, x: 10, y: 34 },
]
