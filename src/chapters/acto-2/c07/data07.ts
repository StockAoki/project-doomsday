import { createStore } from '../../../lib/createStore'
import { readJSON, writeJSON } from '../../../lib/storage'

/* ═══════════════════════════════════════════════════════════════
   Datos compartidos del Capítulo 07 (El mundo después de Endgame).
   ═══════════════════════════════════════════════════════════════ */

/**
 * Referencias narrativas para capítulos futuros (LocalStorage: doomsday:c07).
 * Cada clave guarda cuándo vio Fio la escena que la origina.
 * · noWayHome    → identidad de Peter revelada (escena 3)
 * · theMarvels   → expediente de Monica Rambeau (escena 8; también X-Men)
 * · madness      → el Darkhold y las voces de los niños (escena 14)
 * · thunderbolts → John Walker / U.S. Agent y Valentina (escena 17)
 * · newHeroes    → Yelena y Kate Bishop (escena 20)
 */
export type RefKey = 'noWayHome' | 'theMarvels' | 'madness' | 'thunderbolts' | 'newHeroes'
export type C07Refs = Record<RefKey, number | null>

export const refs = createStore<C07Refs>(readJSON('c07', { noWayHome: null, theMarvels: null, madness: null, thunderbolts: null, newHeroes: null }))
refs.subscribe(() => writeJSON('c07', refs.get()))

export function saveRef(key: RefKey) {
  if (refs.get()[key]) return
  refs.set({ [key]: Date.now() } as Partial<C07Refs>)
}

export const REF_LABEL: Record<RefKey, string> = {
  noWayHome: 'Spider-Man: No Way Home',
  theMarvels: 'The Marvels · X-Men',
  madness: 'Doctor Strange in the Multiverse of Madness',
  thunderbolts: 'Thunderbolts',
  newHeroes: 'Futuros capítulos',
}

/* ───────────── Personajes ───────────── */

export interface Person {
  id: string
  name: string
  mono: string
  color: string
}

const P = (id: string, name: string, mono: string, color: string): Person => ({ id, name, mono, color })

export const PEOPLE: Record<string, Person> = {
  tony: P('tony', 'Tony Stark', 'TS', '#E0A42B'),
  natasha: P('natasha', 'Natasha Romanoff', 'NR', '#FF5A5F'),
  steve: P('steve', 'Steve Rogers', 'SR', '#4F86FF'),
  thor: P('thor', 'Thor', 'TH', '#9FD3FF'),
  bruce: P('bruce', 'Bruce Banner', 'BB', '#7CFF4F'),
  clint: P('clint', 'Clint Barton', 'CB', '#8A4FD8'),
  peter: P('peter', 'Peter Parker', 'PP', '#E33B3B'),
  beck: P('beck', 'Quentin Beck', 'QB', '#3FD1A8'),
  wanda: P('wanda', 'Wanda Maximoff', 'WM', '#D8203B'),
  vision: P('vision', 'Vision (Westview)', 'VI', '#E0436B'),
  white: P('white', 'White Vision', 'WV', '#E8EEF6'),
  monica: P('monica', 'Monica Rambeau', 'MR', '#F2C14E'),
  agatha: P('agatha', 'Agatha Harkness', 'AH', '#9B5CFF'),
  billy: P('billy', 'Billy', 'BI', '#4F86FF'),
  tommy: P('tommy', 'Tommy', 'TO', '#7CD8FF'),
  sam: P('sam', 'Sam Wilson', 'SW', '#2F5BD8'),
  bucky: P('bucky', 'Bucky Barnes', 'BB', '#8FA3B8'),
  walker: P('walker', 'John Walker', 'JW', '#9AA3AD'),
  lemar: P('lemar', 'Lemar Hoskins', 'LH', '#7A8A9A'),
  karli: P('karli', 'Karli Morgenthau', 'KM', '#C8483F'),
  zemo: P('zemo', 'Helmut Zemo', 'HZ', '#9B6BFF'),
  isaiah: P('isaiah', 'Isaiah Bradley', 'IB', '#E8B86A'),
  valentina: P('valentina', 'Valentina Allegra de Fontaine', 'VA', '#E8E1D0'),
  yelena: P('yelena', 'Yelena Belova', 'YB', '#B8C4D0'),
  alexei: P('alexei', 'Alexei Shostakov', 'AS', '#C8202E'),
  melina: P('melina', 'Melina Vostokoff', 'MV', '#7A5A9A'),
  dreykov: P('dreykov', 'Dreykov', 'DR', '#6A6A6A'),
  taskmaster: P('taskmaster', 'Taskmaster', 'TM', '#3A5A8A'),
  kate: P('kate', 'Kate Bishop', 'KB', '#A66BFF'),
  kingpin: P('kingpin', 'Kingpin', 'KP', '#E8E8E8'),
}

/** Retrato opcional: images/acto-2/c07/cast/<id>.jpg (ver ASSETS.md). */
export const portraitPath = (id: string) => `images/acto-2/c07/cast/${id}.jpg`

/* ───────────── Escena 21: expedientes de la nueva generación ───────────── */

export interface HeroFile {
  id: string
  name: string
  identity: string
  abilities: string[]
  last: string
  links: { id: string; why: string }[]
  source: string
}

/** Estados "a fecha de este capítulo": no se adelantan acontecimientos posteriores. */
export const NEW_GEN: HeroFile[] = [
  {
    id: 'sam',
    name: 'Sam Wilson',
    identity: 'Captain America (antes Falcon)',
    abilities: ['Piloto y soldado entrenado', 'Traje alado de Wakanda', 'Escudo de vibranium', 'Sin suero del supersoldado'],
    last: 'Acepta el escudo y se convierte en el nuevo Capitán América.',
    links: [
      { id: 'bucky', why: 'Compañero de misión y amigo.' },
      { id: 'walker', why: 'El gobierno le dio el escudo antes que a él.' },
    ],
    source: 'The Falcon and the Winter Soldier (2021)',
  },
  {
    id: 'bucky',
    name: 'Bucky Barnes',
    identity: 'Antiguo Soldado de Invierno',
    abilities: ['Fuerza de supersoldado', 'Brazo de vibranium', 'Entrenamiento de combate'],
    last: 'Libre del control de HYDRA, intenta reparar el daño que causó.',
    links: [
      { id: 'sam', why: 'Lucha a su lado.' },
      { id: 'zemo', why: 'Lo sacó de prisión para seguir una pista.' },
    ],
    source: 'The Falcon and the Winter Soldier (2021)',
  },
  {
    id: 'yelena',
    name: 'Yelena Belova',
    identity: 'Black Widow · hermana de Natasha',
    abilities: ['Espía y combatiente de élite', 'Formada en la Habitación Roja'],
    last: 'Ya sabe que Clint no fue el culpable de la muerte de Natasha.',
    links: [
      { id: 'alexei', why: 'Su "padre" en la familia encubierta.' },
      { id: 'clint', why: 'Lo buscó para vengar a Natasha.' },
      { id: 'valentina', why: 'Le dio el encargo de buscar a Clint.' },
    ],
    source: 'Black Widow (2021) · Hawkeye (2021)',
  },
  {
    id: 'alexei',
    name: 'Alexei Shostakov',
    identity: 'Red Guardian',
    abilities: ['Supersoldado soviético', 'Gran fuerza física'],
    last: 'Liberado de prisión; vuelve a estar con Yelena y Melina.',
    links: [
      { id: 'yelena', why: 'Su "hija" en la familia encubierta.' },
      { id: 'melina', why: 'Su "esposa" en la misma misión.' },
    ],
    source: 'Black Widow (2021)',
  },
  {
    id: 'walker',
    name: 'John Walker',
    identity: 'U.S. Agent (antes, Capitán América del gobierno)',
    abilities: ['Soldado condecorado', 'Suero del supersoldado'],
    last: 'Trabaja para Valentina Allegra de Fontaine con un nuevo traje.',
    links: [
      { id: 'valentina', why: 'Lo recluta tras perder el escudo.' },
      { id: 'sam', why: 'Su rival por el legado del escudo.' },
    ],
    source: 'The Falcon and the Winter Soldier (2021)',
  },
  {
    id: 'kate',
    name: 'Kate Bishop',
    identity: 'Hawkeye',
    abilities: ['Arquera de gran puntería', 'Experta en artes marciales'],
    last: 'Clint le pasa el nombre de Hawkeye.',
    links: [
      { id: 'clint', why: 'Su mentor.' },
      { id: 'yelena', why: 'Se enfrentan… y acaban entendiéndose.' },
    ],
    source: 'Hawkeye (2021)',
  },
  {
    id: 'monica',
    name: 'Monica Rambeau',
    identity: 'Agente de S.W.O.R.D.',
    abilities: ['Ve y absorbe energía', 'Puede volverse intangible'],
    last: 'Obtiene sus poderes tras cruzar el Hex varias veces.',
    links: [
      { id: 'wanda', why: 'Investiga Westview y acaba ayudándola.' },
      { id: 'white', why: 'Testigo de la reconstrucción de Vision.' },
    ],
    source: 'WandaVision (2021)',
  },
  {
    id: 'white',
    name: 'White Vision',
    identity: 'El cuerpo original de Vision, reactivado',
    abilities: ['Vuelo', 'Densidad variable', 'Recuerdos de Vision recuperados'],
    last: 'Se marcha volando. Su destino queda abierto.',
    links: [
      { id: 'vision', why: 'El Vision de Westview le devuelve sus recuerdos.' },
      { id: 'wanda', why: 'Activado con energía de Wanda.' },
    ],
    source: 'WandaVision (2021)',
  },
  {
    id: 'wanda',
    name: 'Wanda Maximoff',
    identity: 'The Scarlet Witch',
    abilities: ['Magia del caos', 'Alteración de la realidad', 'Telequinesis y control mental'],
    last: 'Aislada, estudia el Darkhold y oye a sus hijos pedir ayuda.',
    links: [
      { id: 'agatha', why: 'Le reveló quién es en realidad.' },
      { id: 'monica', why: 'La defendió frente a S.W.O.R.D.' },
    ],
    source: 'WandaVision (2021)',
  },
  {
    id: 'peter',
    name: 'Peter Parker',
    identity: 'Spider-Man',
    abilities: ['Fuerza y agilidad arácnidas', 'Sentido arácnido', 'Acceso a E.D.I.T.H.'],
    last: 'Su identidad ha sido revelada al mundo y le culpan de la muerte de Mysterio.',
    links: [
      { id: 'tony', why: 'Su mentor; le dejó su tecnología.' },
      { id: 'beck', why: 'Lo manipuló y lo incriminó.' },
    ],
    source: 'Spider-Man: Far From Home (2019)',
  },
]
