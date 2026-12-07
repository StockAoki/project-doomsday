import { audio } from '../../../engine/audio'
import { createStore } from '../../../lib/createStore'
import { readJSON, writeJSON } from '../../../lib/storage'
import type { SfxName } from '../../../types/presentation'
import type { Who } from '../../shared/tva/TvaKit'
import type { SourceKind } from '../../shared/tva/tvaTheme'
import { HUNTER } from '../../shared/tva/tvaTheme'

/* ═══════════════════════════════════════════════════════════════
   Datos del Capítulo 11 (Deadpool & Wolverine · Logan).
   Conexiones: LocalStorage doomsday:c11.
   Las "intervenciones" de Deadpool son textos ORIGINALES de la
   presentación, no frases de las películas.
   ═══════════════════════════════════════════════════════════════ */

export interface C11State {
  /** Escena 15: Johnny Storm presentado (referencia para el Capítulo 16). */
  johnnyAt: number | null
  /** Escena 12: variantes de Wolverine abiertas por Fio. */
  wolverinesSeen: string[]
  /** Escena 12: a qué Wolverine reclutaría Fio. */
  wolverinePick: string | null
  /** Escena 17: habitantes del Vacío consultados. */
  dwellersSeen: string[]
  /** Escena 18: expedientes de la resistencia abiertos. */
  resistanceSeen: string[]
  /** Escena 20: variantes de Deadpool descubiertas. */
  deadpoolsSeen: string[]
  /** Escena 10: irregularidades de Paradox descubiertas. */
  evidence: string[]
  /** Escena 25: Tierra-10005 preservada. */
  preservedAt: number | null
  /** Escena 30: Acto II completado. */
  actDoneAt: number | null
}

const EMPTY: C11State = { johnnyAt: null, wolverinesSeen: [], wolverinePick: null, dwellersSeen: [], resistanceSeen: [], deadpoolsSeen: [], evidence: [], preservedAt: null, actDoneAt: null }
export const c11 = createStore<C11State>(readJSON('c11', EMPTY))
c11.subscribe(() => writeJSON('c11', c11.get()))

type ListKey = 'wolverinesSeen' | 'dwellersSeen' | 'resistanceSeen' | 'deadpoolsSeen' | 'evidence'
export const addSeen = (k: ListKey, id: string) => {
  const cur = c11.get()[k]
  if (!cur.includes(id)) c11.set({ [k]: [...cur, id] } as Partial<C11State>)
}
export const markOnce11 = (k: 'johnnyAt' | 'preservedAt' | 'actDoneAt') => {
  if (!c11.get()[k]) c11.set({ [k]: Date.now() } as Partial<C11State>)
}

/* ───────────── Identidad visual ───────────── */

export const DP_RED = '#E8322E'
export const DP_DARK = '#140306'
export const WV_YELLOW = '#FFC72C'
export const WV_BLUE = '#2F5BD8'
export const DESERT = '#E0A060'
export const MIND = '#B86AFF'

export const PAL11 = {
  dp: { primary: '#9A1020', secondary: '#140306', accent: '#FFFFFF', glow: '#E8322E', base: '#070203' },
  wolv: { primary: '#B88A10', secondary: '#0A1430', accent: '#FFD84A', glow: '#2F6BFF', base: '#04060F' },
  tva: { primary: '#B8620F', secondary: '#1A0E04', accent: '#FFB43A', glow: '#FF8A00', base: '#070402' },
  desert: { primary: '#8A5A2A', secondary: '#2a1a0c', accent: '#F2D2A0', glow: '#E09A4A', base: '#0a0604' },
  void: { primary: '#7a5a3a', secondary: '#1a120c', accent: '#E8D2B0', glow: '#C8A070', base: '#080604' },
  ripper: { primary: '#1A4AA8', secondary: '#0A0A1A', accent: '#FF9A3A', glow: '#3FA0FF', base: '#03040A' },
  mind: { primary: '#4A2A7A', secondary: '#0E0618', accent: '#E8D2FF', glow: '#B86AFF', base: '#050208' },
  warm: { primary: '#8A4A2A', secondary: '#1A0C06', accent: '#FFD8A0', glow: '#FFAA5A', base: '#070403' },
  cosmic: { primary: '#0E4A2A', secondary: '#020806', accent: '#F2D27A', glow: '#5BE38A', base: '#010302' },
  hero: { primary: '#1E6BFF', secondary: '#0A1430', accent: '#D3DCE8', glow: '#4DA3FF', base: '#04070F' },
}

/** Botón estándar del capítulo. */
export const btn11 = 'border-2 px-[1cqw] py-[0.6cqh] font-hud text-[0.8cqw] font-bold uppercase tracking-[0.2em] text-white transition-colors hover:bg-white/10'

/* ───────────── Recursos opcionales (se usan solo si existen) ───────────── */

export const POSTERS = {
  deadpool: 'images/acto-2/c11/posters/deadpool.jpg',
  deadpool2: 'images/acto-2/c11/posters/deadpool-2.jpg',
  logan: 'images/acto-2/c11/posters/logan.jpg',
  dw: 'images/acto-2/c11/posters/deadpool-wolverine.jpg',
}

export const MEDIA = {
  happyVideo: 'videos/acto-2/c11/entrevista-happy.mp4',
  suitVideo: 'videos/acto-2/c11/traje-amarillo.mp4',
  loganTomb: 'images/acto-2/c11/tumba-logan.jpg',
  family: 'images/acto-2/c11/familia.jpg',
}

/** Efectos propios del capítulo; sin archivo, suena el efecto sintetizado indicado. */
const SFX11: Record<string, [string, SfxName]> = {
  glitch: ['sfx/c11/interferencia.mp3', 'alarm'],
  claws: ['sfx/c11/garras.mp3', 'impact'],
  tempad: ['sfx/c11/tempad.mp3', 'whoosh'],
  ripper: ['sfx/c11/time-ripper.mp3', 'thunder'],
}
export const sfx11 = (k: keyof typeof SFX11) => {
  const [path, fb] = SFX11[k]
  audio.playClip(path, fb)
}

/* ───────────── Personajes (retrato opcional: images/acto-2/c11/cast/<id>.jpg) ───────────── */

const P = (id: string, name: string, mono: string, color: string): Who => ({ id, name, mono, color })
export const CAST_DIR = 'images/acto-2/c11/cast'

export const CAST: Record<string, Who> = {
  wade: P('wade-wilson', 'Wade Wilson / Deadpool', 'DP', DP_RED),
  vanessa: P('vanessa', 'Vanessa', 'V', '#E86A8A'),
  peter: P('peter', 'Peter', 'P', '#C8A070'),
  cable: P('cable', 'Cable', 'CB', '#9AA3AD'),
  domino: P('domino', 'Domino', 'DO', '#E8E8E8'),
  happy: P('happy-hogan', 'Happy Hogan', 'HH', '#7FA8D8'),
  logan: P('logan-2029', 'Logan (Logan, 2017)', 'L', '#C8A070'),
  charles: P('charles-xavier', 'Charles Xavier', 'CX', '#9AB8E8'),
  laura: P('laura', 'Laura / X-23', 'X23', '#D8A040'),
  paradox: P('paradox', 'Mr. Paradox', 'MP', '#FFB43A'),
  b15: P('hunter-b15', 'Hunter B-15', 'B15', HUNTER),
  wolverine: P('wolverine', 'Wolverine (Deadpool & Wolverine)', 'W', WV_YELLOW),
  johnny: P('johnny-storm', 'Johnny Storm', 'JS', '#FF7A2A'),
  cassandra: P('cassandra-nova', 'Cassandra Nova', 'CN', MIND),
  blade: P('blade', 'Blade', 'BL', '#8A1A1A'),
  elektra: P('elektra', 'Elektra', 'EL', '#C81E3A'),
  gambit: P('gambito', 'Gambito', 'G', '#C83AA0'),
  pyro: P('pyro', 'Pyro', 'PY', '#FF8A2A'),
  sabretooth: P('dientes-de-sable', 'Dientes de Sable', 'DS', '#A87A4A'),
  juggernaut: P('juggernaut', 'Juggernaut', 'JG', '#A83A2A'),
  toad: P('sapo', 'Sapo', 'SP', '#6A9A3A'),
}

/* ───────────── Escena 2 · Expediente de Wade Wilson ───────────── */

export interface FileSection {
  id: string
  tab: string
  title: string
  text: string
  /** Anotación humorística ORIGINAL de la presentación. */
  note: string
  source: SourceKind
  clarify?: string
}

export const WADE_FILE: FileSection[] = [
  { id: 'merc', tab: 'Pasado', title: 'Mercenario', text: 'Antiguo soldado de fuerzas especiales. Después trabaja como mercenario: cobra por intimidar o castigar a gente que, según él, se lo merece.', note: '«Mercenario» suena fatal. Prefiero «autónomo con principios flexibles».', source: 'film' },
  { id: 'cancer', tab: 'Diagnóstico', title: 'Cáncer terminal', text: 'Le diagnostican un cáncer terminal que se ha extendido por varios órganos. Su vida con Vanessa se derrumba.', note: 'Aquí no hay chiste. Pasa a la siguiente pestaña, que ahí sí.', source: 'film' },
  { id: 'exp', tab: 'Experimentos', title: 'Un programa clandestino', text: 'Acepta entrar en un programa secreto que promete curarle. Allí lo torturan para activar un gen mutante latente. Funciona… a un precio enorme.', note: 'Reseña del programa: cero estrellas. Personal muy antipático.', source: 'film' },
  { id: 'heal', tab: 'Poderes', title: 'Factor de regeneración', text: 'Su cuerpo se recupera de casi cualquier herida, pero su piel queda cubierta de cicatrices. Por eso usa máscara.', note: 'Sí, puedo regenerar una pierna. No, no hace falta comprobarlo.', source: 'film' },
  { id: 'vanessa', tab: 'Vanessa', title: 'Vanessa', text: 'El amor de su vida. Tras el experimento, Wade se esconde de ella por miedo a cómo reaccionará al verle.', note: 'Esta pestaña la he dejado tranquila. Por una vez.', source: 'film' },
  { id: 'person', tab: 'Personalidad', title: 'Irreverente', text: 'Habla sin parar, bromea en los peores momentos y usa el humor para esconder lo que le duele.', note: 'Calumnias. Muy bien documentadas, pero calumnias.', source: 'film' },
  { id: 'wall', tab: 'Cuarta pared', title: 'Romper la cuarta pared', text: 'Habla directamente al público, comenta la película y sabe que está en una.', note: 'Hola, Fio. Sí, te hablo a ti. No mires atrás.', source: 'film', clarify: 'Es un recurso narrativo de sus películas: no significa que pueda controlar físicamente las realidades ni cambiar el multiverso a su antojo.' },
]

/* ───────────── Escena 3 · Deadpool 2 ───────────── */

export interface D2Event {
  id: string
  title: string
  text: string
  /** Si el dispositivo temporal puede cambiarlo, el resultado alternativo. */
  alt?: { title: string; text: string }
  who?: Who
}

export const D2_EVENTS: D2Event[] = [
  { id: 'vanessa', title: 'Pierde a Vanessa', text: 'Al principio de la película, Vanessa muere. Wade se hunde.', alt: { title: 'Vanessa salvada', text: 'En las escenas finales, Wade usa el dispositivo reparado y la salva.' }, who: CAST.vanessa },
  { id: 'cable', title: 'Llega Cable', text: 'Un soldado del futuro viaja con un dispositivo temporal para impedir que un joven mutante, Russell, se convierta en un asesino.', who: CAST.cable },
  { id: 'domino', title: 'Domino', text: 'Se une a Wade. Su poder: la suerte. Todo le sale bien… literalmente.', who: CAST.domino },
  { id: 'xforce', title: 'Nace X-Force', text: 'Wade reúne un equipo. Su primera misión, un salto en paracaídas, sale fatal para casi todos. Peter incluido.', alt: { title: 'Peter salvado', text: 'Con el dispositivo, Wade vuelve atrás y salva a su amigo Peter.' }, who: CAST.peter },
  { id: 'device', title: 'El dispositivo', text: 'El aparato de Cable tiene energía limitada. Cable usa la carga que le queda para volver unos instantes atrás y salvar a Wade.', who: CAST.cable },
  { id: 'fix', title: 'Arreglos temporales', text: 'Con el dispositivo reparado, Wade "corrige" varios momentos a su manera en las escenas finales.' },
]

export const TIME_RULES = [
  { id: 'd2', t: 'Deadpool 2', c: DP_RED, d: 'Un dispositivo portátil con cargas limitadas. Wade cambia momentos de su propia historia. La película no explica qué pasa con la versión anterior.' },
  { id: 'eg', t: 'Endgame', c: '#5AC8FF', d: 'Viajar al pasado no cambia tu propio futuro: si alteras algo, se crea una ramificación (Capítulo 06).' },
  { id: 'loki', t: 'Loki y la TVA', c: '#FFB43A', d: 'Las desviaciones crean ramas. La TVA vigilaba las líneas temporales y podaba las ramas (Capítulos 08 y 10).' },
]

/* ───────────── Escena 4 · Después de la entrevista ───────────── */

export const LIFE = [
  { id: 'cars', t: 'Vendedor de coches', d: 'Años después, en Tierra-10005, Wade vende coches de segunda mano.' },
  { id: 'vanessa', t: 'Lejos de Vanessa', d: 'Wade y Vanessa ya no están juntos.' },
  { id: 'retired', t: 'Deadpool, retirado', d: 'Ha guardado el traje. Aparentemente, se acabó.' },
  { id: 'friends', t: 'Sus amigos', d: 'Peter, Vanessa y el resto de su gente siguen celebrando su cumpleaños con él.' },
]

/* ───────────── Escena 5 · Dos universos ───────────── */

export const EARTHS = [
  { k: 'Qué es', a: 'El universo principal del MCU, producido por Marvel Studios.', b: 'Una realidad relacionada con las películas de los X-Men producidas por Fox.' },
  { k: 'Sus héroes', a: 'Los Avengers y los héroes de los capítulos anteriores.', b: 'Los X-Men, Deadpool y Wolverine.' },
  { k: 'Mutantes', a: 'Hasta ahora, apenas han aparecido.', b: 'Forman parte de su historia desde el principio.' },
  { k: 'En esta presentación', a: 'Capítulos 01 a 11.', b: 'Este capítulo. Los X-Men en detalle: Capítulo 15.' },
]

/* ───────────── Escena 6 · Expediente científico de Logan ───────────── */

export const WOLVERINE_FACTS = [
  { id: 'mutant', t: 'Mutante', d: 'Nació con sus poderes: un gen mutante, no un experimento.' },
  { id: 'heal', t: 'Regeneración', d: 'Se cura de heridas que matarían a cualquiera.' },
  { id: 'claws', t: 'Garras', d: 'Tres garras en cada mano que salen de entre sus nudillos.' },
  { id: 'adam', t: 'Adamantium', d: 'Un experimento cubrió todo su esqueleto con adamantium, un metal casi indestructible.' },
  { id: 'xmen', t: 'X-Men', d: 'Durante años formó parte de los X-Men, el equipo de Charles Xavier.' },
  { id: 'age', t: 'Longevidad', d: 'Su regeneración le hace envejecer muy despacio: ha vivido mucho más que una vida normal.' },
]

/* ───────────── Escena 10 · Irregularidades de Paradox ───────────── */

export const EVIDENCE = [
  { id: 'protocol', t: 'Fuera del nuevo protocolo', d: 'Tras la temporada 2 de Loki, la TVA vigila amenazas: ya no borra realidades enteras por norma (Capítulo 10).' },
  { id: 'auth', t: 'Sin autorización', d: 'Paradox prepara la operación sin el permiso de sus superiores.' },
  { id: 'speed', t: 'Acelerar el final', d: 'No quiere esperar a que Tierra-10005 se apague sola: quiere adelantar su final.' },
  { id: 'machine', t: 'Una máquina preparada', d: 'Para hacerlo ha preparado el Time Ripper (escena 11).' },
  { id: 'offer', t: 'Una oferta interesada', d: 'Ofrece a Wade una vida en Tierra-616 mientras su propio mundo desaparece.' },
]

/* ───────────── Escena 12 · Variantes de Wolverine ───────────── */

export interface WolverineVariant {
  id: string
  name: string
  look: string
  /** Cuánto lo vemos en la película. */
  screen: 'breve' | 'protagonista'
  suit: string
  accent: string
}

export const WOLVERINES: WolverineVariant[] = [
  { id: 'short', name: 'Wolverine de baja estatura', look: 'Más bajo que las demás variantes.', screen: 'breve', suit: '#FFC72C', accent: '#2F5BD8' },
  { id: 'cross', name: 'Wolverine crucificado', look: 'Aparece crucificado en un paisaje desolado.', screen: 'breve', suit: '#6a5a4a', accent: '#3a2a1a' },
  { id: 'old', name: 'Old Man Logan', look: 'Una versión mayor, de pelo y barba canosos.', screen: 'breve', suit: '#8a8a8a', accent: '#4a4a4a' },
  { id: 'patch', name: 'Patch', look: 'Con parche en el ojo y ropa elegante.', screen: 'breve', suit: '#1a1a1a', accent: '#E8E8E8' },
  { id: 'brown', name: 'Traje marrón', look: 'Traje marrón y naranja.', screen: 'breve', suit: '#8A5A2A', accent: '#E08A3A' },
  { id: 'cavill', name: 'Variante de Henry Cavill', look: 'Interpretada por Henry Cavill en un cameo muy breve.', screen: 'breve', suit: '#FFC72C', accent: '#2F5BD8' },
  { id: 'ours', name: 'El que acompaña a Deadpool', look: 'Traje amarillo y azul. El protagonista de la película.', screen: 'protagonista', suit: '#FFC72C', accent: '#2F5BD8' },
]

/* ───────────── Escena 17 · Habitantes del Vacío ───────────── */

export interface Dweller {
  id: string
  who: Who
  power: string
  /** Producciones anteriores donde apareció el personaje. */
  films: string[]
  note: string
}

export const DWELLERS: Dweller[] = [
  { id: 'pyro', who: CAST.pyro, power: 'Controla el fuego, pero necesita una llama para empezar.', films: ['X-Men 2 (2003)', 'X-Men: La decisión final (2006)'], note: 'En el Vacío forma parte del grupo de Cassandra.' },
  { id: 'sabretooth', who: CAST.sabretooth, power: 'Fuerza, garras y una ferocidad animal.', films: ['X-Men (2000)'], note: 'Uno de los seguidores de Cassandra.' },
  { id: 'juggernaut', who: CAST.juggernaut, power: 'Imparable una vez que se pone en marcha. Su casco bloquea la telepatía.', films: ['X-Men: La decisión final (2006)'], note: 'Su casco será clave contra Cassandra (escena 21).' },
  { id: 'toad', who: CAST.toad, power: 'Gran agilidad y una lengua larguísima.', films: ['X-Men (2000)'], note: 'Otro habitante del Vacío.' },
]

/* ───────────── Escena 18 · Los héroes olvidados ───────────── */

export interface Hero {
  id: string
  who: Who
  identity: string
  powers: string
  origin: string
  role: string
  extra?: string
}

export const RESISTANCE: Hero[] = [
  { id: 'blade', who: CAST.blade, identity: 'Cazador de vampiros, mitad humano y mitad vampiro.', powers: 'Fuerza y reflejos sobrehumanos. Espada, armas y equipo para cazar vampiros.', origin: 'Blade (1998), Blade II (2002) y Blade: Trinity (2004), protagonizadas por Wesley Snipes.', role: 'Lidera parte de la resistencia contra Cassandra en el Vacío.' },
  { id: 'elektra', who: CAST.elektra, identity: 'Asesina y experta en artes marciales.', powers: 'Combate cuerpo a cuerpo con sus sais.', origin: 'Daredevil (2003) y Elektra (2005), con Jennifer Garner. En el cine estuvo unida a la historia de Daredevil.', role: 'Lucha junto a la resistencia.' },
  { id: 'gambit', who: CAST.gambit, identity: 'Mutante, muy unido a los X-Men en los cómics.', powers: 'Carga objetos (como sus cartas) con energía cinética y los hace estallar.', origin: 'Esta versión, interpretada por Channing Tatum, aparece aquí sin haber tenido antes su propia película: el proyecto nunca llegó a rodarse.', role: 'Se une a la lucha contra Cassandra.', extra: 'Los mutantes, en detalle: Capítulo 15.' },
  { id: 'laura', who: CAST.laura, identity: 'Laura, X-23. Creada con el material genético de Logan.', powers: 'Garras (en manos y pies) y regeneración, como Logan.', origin: 'Logan (2017), con Dafne Keen.', role: 'Su encuentro con el nuevo Wolverine le ayuda a recuperar su propósito.' },
]

/* ───────────── Escena 20 · Variantes de Deadpool ───────────── */

export const DEADPOOLS = [
  { id: 'nicepool', name: 'Nicepool', d: 'La versión "simpática": pelo perfecto y modales impecables. Quizá demasiado encantador.', tag: 'Encantador' },
  { id: 'dogpool', name: 'Dogpool', d: 'Una perrita con traje de Deadpool. Se vuelve inseparable de Wade.', tag: 'Adorable' },
  { id: 'ladypool', name: 'Ladypool', d: 'Una versión femenina de Deadpool.', tag: 'Letal' },
  { id: 'cowboy', name: 'Cowboy Deadpool', d: 'Deadpool con sombrero y aires del Oeste.', tag: 'Yee-haw' },
  { id: 'headpool', name: 'Headpool', d: 'Solo una cabeza. Literalmente.', tag: 'Ligero' },
  { id: 'babypool', name: 'Babypool', d: 'Un bebé con traje de Deadpool.', tag: 'Pequeño' },
  { id: 'kidpool', name: 'Kidpool', d: 'Un niño con traje de Deadpool.', tag: 'Junior' },
]
