import { createStore } from '../../../lib/createStore'
import { readJSON, writeJSON } from '../../../lib/storage'
import type { Who } from '../../shared/tva/TvaKit'
import { MV } from '../../shared/multiverse/mvTheme'

/* ═══════════════════════════════════════════════════════════════
   Datos del Capítulo 09 (No Way Home y Multiverse of Madness).
   Conexiones pendientes: LocalStorage doomsday:c09.
   ═══════════════════════════════════════════════════════════════ */

export interface C09State {
  /** Escena 9: estado de Peter al final de No Way Home. */
  nwhEnd: { at: number; identityKnown: false; mjAndNedRemember: false; suit: 'casero' } | null
  /** Escena 27: advertencia de Clea (conexión pendiente hacia el Acto V). */
  cleaAt: number | null
  /** Escena 28: archivo de amenazas consultado. */
  archiveAt: number | null
  /** Escena 5: tratamientos emparejados en el laboratorio. */
  labDone: number | null
}

const EMPTY: C09State = { nwhEnd: null, cleaAt: null, archiveAt: null, labDone: null }
export const c09 = createStore<C09State>(readJSON('c09', EMPTY))
c09.subscribe(() => writeJSON('c09', c09.get()))

export const saveOnce = (k: 'cleaAt' | 'archiveAt' | 'labDone') => {
  if (!c09.get()[k]) c09.set({ [k]: Date.now() } as Partial<C09State>)
}
export const saveNwhEnd = () => {
  if (!c09.get().nwhEnd) c09.set({ nwhEnd: { at: Date.now(), identityKnown: false, mjAndNedRemember: false, suit: 'casero' } })
}

/* ───────────── Personajes (retrato opcional: images/acto-2/c09/cast/<id>.jpg) ───────────── */

const P = (id: string, name: string, mono: string, color: string): Who => ({ id, name, mono, color })
export const CAST_DIR = 'images/acto-2/c09/cast'

export const CAST: Record<string, Who> = {
  peter1: P('peter-1', 'Peter 1 · Tom Holland', 'P1', MV.spiderRed),
  peter2: P('peter-2', 'Peter 2 · Tobey Maguire', 'P2', '#C8302E'),
  peter3: P('peter-3', 'Peter 3 · Andrew Garfield', 'P3', '#3A6AD8'),
  mj: P('mj', 'MJ', 'MJ', '#E8734A'),
  ned: P('ned', 'Ned Leeds', 'NL', '#F2C14E'),
  may: P('may', 'Tía May', 'M', '#E8A0B0'),
  strange: P('strange', 'Doctor Strange', 'DS', MV.mystic),
  wong: P('wong', 'Wong', 'W', '#C8902E'),
  america: P('america', 'América Chávez', 'AC', MV.star),
  wanda: P('wanda', 'Wanda Maximoff', 'WM', MV.scarlet),
  christine: P('christine', 'Christine Palmer (838)', 'CP', '#9AC8E8'),
  clea: P('clea', 'Clea', 'CL', '#B04AFF'),
  mordo: P('mordo', 'Karl Mordo', 'KM', '#4FB86A'),
  carter: P('captain-carter', 'Captain Carter', 'CC', '#D8263A'),
  blackbolt: P('black-bolt', 'Black Bolt', 'BB', '#8A8AC8'),
  maria: P('maria-rambeau', 'Maria Rambeau', 'MR', '#F2C14E'),
  reed: P('reed-richards', 'Reed Richards', 'RR', '#3D8BFF'),
  xavier: P('charles-xavier', 'Charles Xavier', 'CX', '#F2D84E'),
  goblin: P('green-goblin', 'Green Goblin', 'GG', '#4FB83A'),
  ock: P('doctor-octopus', 'Doctor Octopus', 'DO', '#C89A4A'),
  sandman: P('sandman', 'Sandman', 'SM', '#D8B88A'),
  electro: P('electro', 'Electro', 'EL', '#4FC8FF'),
  lizard: P('lizard', 'Lizard', 'LZ', '#6AA83A'),
  sinister: P('sinister-strange', 'Sinister Strange', 'SS', '#8E2AC8'),
  defender: P('defender-strange', 'Defender Strange', 'DF', '#C8A04A'),
}

/* ───────────── Continuidades cinematográficas ───────────── */

export const SAGAS = {
  raimi: { name: 'Trilogía de Sam Raimi', years: '2002–2007', color: '#C8302E' },
  webb: { name: 'Películas de Marc Webb', years: '2012–2014', color: '#3A6AD8' },
  mcu: { name: 'Universo Cinematográfico de Marvel', years: '2016–…', color: MV.spiderRed },
}
export type SagaId = keyof typeof SAGAS

/* ───────────── Escena 3 · visitantes de otros universos ───────────── */

export interface Villain {
  id: string
  who: Who
  identity: string
  saga: SagaId
  film: string
  abilities: string[]
  relation: string
  motivation: string
  event: string
  problem: string
  treatment: string
}

export const VILLAINS: Villain[] = [
  {
    id: 'goblin',
    who: CAST.goblin,
    identity: 'Norman Osborn',
    saga: 'raimi',
    film: 'Spider-Man (2002)',
    abilities: ['Fuerza y resistencia aumentadas', 'Planeador y bombas', 'Una segunda personalidad: el Goblin'],
    relation: 'Padre de Harry, el mejor amigo de ese Peter.',
    motivation: 'El Goblin busca poder y destruir a Spider-Man; Norman, en cambio, quiere ayuda.',
    event: 'Muere en la batalla final de su película, alcanzado por su propio planeador.',
    problem: 'Una personalidad dividida: el Goblin toma el control de Norman.',
    treatment: 'Un suero diseñado para eliminar los efectos del suero que lo transformó.',
  },
  {
    id: 'ock',
    who: CAST.ock,
    identity: 'Otto Octavius',
    saga: 'raimi',
    film: 'Spider-Man 2 (2004)',
    abilities: ['Cuatro brazos mecánicos con inteligencia propia', 'Genio de la física nuclear'],
    relation: 'Un científico al que ese Peter admiraba.',
    motivation: 'Tras el accidente, los brazos influyen en su mente y lo empujan a completar su experimento.',
    event: 'Al final de su película recupera el control y se sacrifica para detener su reactor.',
    problem: 'El chip que protegía su mente de los brazos se rompió.',
    treatment: 'Un nuevo chip inhibidor que le devuelve el control sobre los brazos.',
  },
  {
    id: 'sandman',
    who: CAST.sandman,
    identity: 'Flint Marko',
    saga: 'raimi',
    film: 'Spider-Man 3 (2007)',
    abilities: ['Cuerpo de arena: cambia de forma y tamaño'],
    relation: 'En su película se revela que estuvo implicado en la muerte del tío Ben de ese Peter.',
    motivation: 'Conseguir dinero para curar a su hija enferma. En No Way Home solo quiere volver con ella.',
    event: 'Un accidente en un experimento científico convierte su cuerpo en arena.',
    problem: 'Su cuerpo de arena.',
    treatment: 'Un dispositivo que devuelve a su cuerpo la forma humana.',
  },
  {
    id: 'electro',
    who: CAST.electro,
    identity: 'Max Dillon',
    saga: 'webb',
    film: 'The Amazing Spider-Man 2 (2014)',
    abilities: ['Genera y absorbe electricidad', 'Se desplaza a través de la red eléctrica'],
    relation: 'Admiraba a Spider-Man; al sentirse ignorado, se volvió contra él.',
    motivation: 'Que lo vean, y más poder. En este universo descubre fuentes de energía más potentes.',
    event: 'Un accidente con anguilas eléctricas modificadas en Oscorp lo transforma.',
    problem: 'Una sobrecarga de energía eléctrica.',
    treatment: 'Un dispositivo que extrae y estabiliza su energía.',
  },
  {
    id: 'lizard',
    who: CAST.lizard,
    identity: 'Curt Connors',
    saga: 'webb',
    film: 'The Amazing Spider-Man (2012)',
    abilities: ['Fuerza enorme y regeneración', 'Forma de reptil gigante'],
    relation: 'Científico de Oscorp que trabajó con el padre de ese Peter.',
    motivation: 'Quería regenerar el brazo que había perdido.',
    event: 'Se inyecta un suero experimental de reptil y se transforma en el Lagarto.',
    problem: 'Un suero de reptil que lo transforma.',
    treatment: 'Un antídoto que revierte la transformación.',
  },
]

/* ───────────── Escena 4 · tres historias diferentes ───────────── */

export interface Peter {
  id: string
  who: Who
  label: string
  actor: string
  saga: SagaId
  story: string[]
  compare: { abilities: string; webs: string; experiences: string; losses: string }
}

export const PETERS: Peter[] = [
  {
    id: 'p1',
    who: CAST.peter1,
    label: 'Peter 1',
    actor: 'Tom Holland',
    saga: 'mcu',
    story: ['Tony Stark es su mentor.', 'Participa en la batalla del aeropuerto de Civil War.', 'Desaparece en Infinity War y vuelve en Endgame, donde Tony muere.', 'Mysterio lo engaña y revela su identidad.', 'MJ y Ned son su apoyo más cercano.'],
    compare: { abilities: 'Fuerza, agilidad y sentido arácnido.', webs: 'Lanzarredes mecánicos y trajes con tecnología Stark.', experiences: 'Formó parte de los Avengers y luchó contra Thanos.', losses: 'Tony Stark y, en esta película, tía May.' },
  },
  {
    id: 'p2',
    who: CAST.peter2,
    label: 'Peter 2',
    actor: 'Tobey Maguire',
    saga: 'raimi',
    story: ['Pierde al tío Ben, que lo marca para siempre.', 'Se enfrenta al Green Goblin, padre de su mejor amigo.', 'Lucha contra Doctor Octopus.', 'Se enfrenta a Sandman.', 'Su relación con Mary Jane es el centro de su vida.'],
    compare: { abilities: 'Fuerza, agilidad y sentido arácnido.', webs: 'Telarañas que produce su propio cuerpo.', experiences: 'Años como Spider-Man en solitario, sin un equipo de héroes.', losses: 'El tío Ben, y Norman y Harry Osborn.' },
  },
  {
    id: 'p3',
    who: CAST.peter3,
    label: 'Peter 3',
    actor: 'Andrew Garfield',
    saga: 'webb',
    story: ['Pierde al tío Ben.', 'Se enfrenta a Lizard, el doctor Connors.', 'Se enfrenta a Electro.', 'Se enamora de Gwen Stacy.', 'No consigue salvar a Gwen, y eso lo cambia por completo.'],
    compare: { abilities: 'Fuerza, agilidad y sentido arácnido.', webs: 'Lanzarredes mecánicos diseñados por él mismo.', experiences: 'Investiga el pasado de sus padres y Oscorp.', losses: 'El tío Ben, el padre de Gwen y Gwen Stacy.' },
  },
]

/* ───────────── Escena 17 · los Illuminati de Tierra-838 ───────────── */

export interface Member {
  id: string
  who: Who
  title: string
  identity: string
  powers: string
  context: string
  /** Estado tras el ataque de Wanda (escena 20). */
  fate: 'survives' | 'falls'
  highlight?: boolean
}

export const ILLUMINATI: Member[] = [
  { id: 'mordo', who: CAST.mordo, title: 'Hechicero Supremo', identity: 'Karl Mordo', powers: 'Artes místicas.', context: 'En Tierra-838 es el Hechicero Supremo. En nuestro universo, Mordo se había convertido en enemigo de Strange.', fate: 'survives' },
  { id: 'carter', who: CAST.carter, title: 'Captain Carter', identity: 'Peggy Carter', powers: 'Supersoldado. Escudo con la bandera británica.', context: 'En su realidad, Peggy recibió el suero del supersoldado en lugar de Steve Rogers.', fate: 'falls' },
  { id: 'blackbolt', who: CAST.blackbolt, title: 'Black Bolt', identity: 'Blackagar Boltagon', powers: 'Su voz es tan poderosa que un susurro puede destruir. Por eso no habla.', context: 'Rey de los Inhumanos.', fate: 'falls' },
  { id: 'maria', who: CAST.maria, title: 'Captain Marvel', identity: 'Maria Rambeau', powers: 'Poderes cósmicos: vuelo y energía.', context: 'En nuestro universo, Maria era la madre de Monica y Carol Danvers fue Captain Marvel. En Tierra-838 es Maria quien tiene los poderes.', fate: 'falls' },
  { id: 'reed', who: CAST.reed, title: 'Mister Fantastic', identity: 'Reed Richards', powers: 'Cuerpo elástico e inteligencia científica extraordinaria.', context: 'Un nombre clave de los Cuatro Fantásticos, que veremos en los capítulos 15 y 16. Esta versión es de Tierra-838.', fate: 'falls', highlight: true },
  { id: 'xavier', who: CAST.xavier, title: 'Profesor X', identity: 'Charles Xavier', powers: 'El telépata más poderoso: lee y controla mentes.', context: 'Líder de los X-Men en los cómics; su historia completa llegará en los capítulos 15 y 16. Esta versión es de Tierra-838.', fate: 'falls', highlight: true },
]
