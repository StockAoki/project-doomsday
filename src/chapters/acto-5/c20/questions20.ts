import type { Activity } from '../../shared/Evaluation'
import type { ActKey, EvalMode } from './data20'

/* ═══════════════════════════════════════════════════════════════
   Banco de la evaluación final (47 preguntas, 5 actos).
   · Completa: 25 preguntas, 5 por acto.
   · Rápida: 10 preguntas, 2 por acto.
   · Repaso: 25 preguntas sin puntuación.
   Prioriza la comprensión narrativa; tipos: test, asociación,
   orden cronológico, conceptos, universos y hechos frente a teorías.
   ═══════════════════════════════════════════════════════════════ */

export interface Question {
  id: string
  act: ActKey
  a: Activity
}

const mc = (id: string, act: ActKey, title: string, options: string[], answer: number, why: string): Question => ({ id, act, a: { kind: 'mc', title, options, answer, why } })

export const ACT_NAMES: Record<ActKey, string> = {
  1: 'Acto I · La Saga del Infinito',
  2: 'Acto II · La Saga del Multiverso',
  3: 'Acto III · La nueva generación',
  4: 'Acto IV · Más allá del universo principal',
  5: 'Acto V · La llegada de Doomsday',
}

export const QUESTIONS: Question[] = [
  /* ─── Acto I ─── */
  mc('i-steve', 1, '¿Qué hace Steve Rogers al final de Endgame?', ['Se queda en el pasado y vive con Peggy', 'Se une a la TVA', 'Viaja a Tierra-828', 'Se convierte en el Hechicero Supremo'], 0, 'Tras devolver las gemas, Steve vive su vida con Peggy y, ya anciano, entrega el escudo a Sam.'),
  {
    id: 'i-order',
    act: 1,
    a: {
      kind: 'order',
      title: 'Ordena la Saga del Infinito',
      items: [
        { id: 'ny', label: 'Batalla de Nueva York', sub: 'The Avengers' },
        { id: 'ultron', label: 'Ultrón y Sokovia', sub: 'Age of Ultron' },
        { id: 'civil', label: 'Los Acuerdos dividen al equipo', sub: 'Civil War' },
        { id: 'snap', label: 'El chasquido de Thanos', sub: 'Infinity War' },
        { id: 'heist', label: 'El Atraco en el Tiempo', sub: 'Endgame' },
      ],
      shuffled: ['snap', 'ny', 'heist', 'civil', 'ultron'],
      why: 'Nueva York (2012) → Ultrón → Civil War → Infinity War → Endgame.',
    },
  },
  {
    id: 'i-gems',
    act: 1,
    a: {
      kind: 'assign',
      title: 'Identifica cada Gema del Infinito',
      help: 'Toca cada gema para elegir su nombre.',
      options: ['Espacio', 'Mente', 'Realidad', 'Poder', 'Tiempo', 'Alma'],
      items: [
        { id: 'e', label: '', answer: 'Espacio', gem: 'espacio' },
        { id: 'm', label: '', answer: 'Mente', gem: 'mente' },
        { id: 'r', label: '', answer: 'Realidad', gem: 'realidad' },
        { id: 'p', label: '', answer: 'Poder', gem: 'poder' },
        { id: 't', label: '', answer: 'Tiempo', gem: 'tiempo' },
        { id: 'a', label: '', answer: 'Alma', gem: 'alma' },
      ],
      why: 'Espacio (azul), Mente (amarilla), Realidad (roja), Poder (morada), Tiempo (verde) y Alma (naranja).',
    },
  },
  mc('i-civil', 1, '¿Qué dividió a los Avengers en Civil War?', ['Los Acuerdos de Sokovia', 'La TVA', 'Una incursión', 'Galactus'], 0, 'Los Acuerdos de Sokovia proponían supervisión gubernamental: Tony los apoyó y Steve no.'),
  mc('i-snap', 1, '¿Qué consiguió Thanos al final de Infinity War?', ['Eliminar a la mitad de toda la vida del universo', 'Destruir Asgard', 'Conquistar la Tierra', 'Crear un nuevo universo'], 0, 'Con las seis gemas chasqueó los dedos y la mitad de la vida desapareció.'),
  mc('i-heist', 1, '¿Cómo recuperaron las gemas los Avengers en Endgame?', ['Viajando al pasado a través del reino cuántico', 'Pidiendo ayuda a la TVA', 'Robándoselas a Doom', 'Con el Teseracto de Tierra-838'], 0, 'El Atraco en el Tiempo usó el reino cuántico para volver a momentos del pasado.'),
  mc('i-tesseract', 1, '¿Qué gema estaba dentro del Teseracto?', ['Espacio', 'Mente', 'Alma', 'Tiempo'], 0, 'El Teseracto contenía la Gema del Espacio.'),
  mc('i-shield', 1, '¿Quién recibe el escudo del Capitán América al final de Endgame?', ['Sam Wilson', 'Bucky Barnes', 'Peter Parker', 'Clint Barton'], 0, 'Steve, ya anciano, le entrega el escudo a Sam.'),
  mc('i-vormir', 1, '¿Quién se sacrificó en Vormir durante Endgame?', ['Natasha Romanoff', 'Clint Barton', 'Gamora', 'Tony Stark'], 0, 'Natasha dio su vida para que Clint consiguiera la Gema del Alma.'),

  /* ─── Acto II ─── */
  mc('ii-tva', 2, '¿Qué es la TVA?', ['Una organización que vigilaba la línea temporal sagrada', 'Una agencia de S.H.I.E.L.D.', 'Un equipo de Avengers de otro universo', 'Una base de los Cuatro Fantásticos'], 0, 'La Autoridad de Variación Temporal vigilaba la línea temporal y podaba las ramas.'),
  mc('ii-nexus', 2, '¿Qué es un evento Nexus?', ['Una desviación que puede crear una nueva rama', 'El choque entre dos universos', 'Un tipo de gema', 'La muerte de un ser ancla'], 0, 'Un evento Nexus desvía la línea temporal y puede crear una ramificación.'),
  {
    id: 'ii-branch',
    act: 2,
    a: {
      kind: 'assign',
      title: '¿Ramificación o incursión?',
      help: 'Toca cada afirmación para clasificarla.',
      options: ['Ramificación', 'Incursión'],
      items: [
        { id: 'a', label: 'Una línea temporal nueva se separa', answer: 'Ramificación' },
        { id: 'b', label: 'Dos universos colisionan', answer: 'Incursión' },
        { id: 'c', label: 'Nace de un evento Nexus', answer: 'Ramificación' },
        { id: 'd', label: 'Puede destruir uno o ambos universos', answer: 'Incursión' },
      ],
      why: 'Una ramificación se separa de la línea; una incursión es un choque entre universos que ya existen.',
    },
  },
  mc('ii-loki', 2, '¿Qué hace Loki al final de la temporada 2?', ['Sostiene las líneas temporales en el final del tiempo', 'Destruye la TVA', 'Vuelve a Asgard', 'Se une a los Illuminati'], 0, 'Loki ocupa el lugar del Telar y las ramas forman el árbol multiversal.'),
  mc('ii-anchor', 2, 'Según Paradox, ¿qué es un ser ancla?', ['Alguien fundamental para la estabilidad de su realidad', 'Un agente de la TVA', 'Una máquina que sostiene universos', 'Una variante de Loki'], 0, 'Logan era el ser ancla de Tierra-10005; su muerte inició el final de esa realidad.'),
  mc('ii-void', 2, '¿Adónde van las variantes que poda la TVA?', ['Al Vacío al final del tiempo', 'A Tierra-828', 'Al reino cuántico', 'A Knowhere'], 0, 'Lo podado acaba en el Vacío, donde vive Alioth.'),
  mc('ii-clea', 2, '¿Qué le dice Clea a Strange al final de Multiverse of Madness?', ['Que ha provocado una incursión', 'Que Doom ha vuelto', 'Que Loki lo busca', 'Que Wanda sigue viva'], 0, 'Clea le advierte de que ha provocado una incursión y le pide que la acompañe.'),
  {
    id: 'ii-realities',
    act: 2,
    a: {
      kind: 'assign',
      title: 'Clasifica cada realidad',
      help: 'Toca cada elemento para elegir su universo.',
      options: ['Tierra-616', 'Tierra-838', 'Tierra-10005'],
      items: [
        { id: 'a', label: 'Los Illuminati', answer: 'Tierra-838' },
        { id: 'b', label: 'Deadpool', answer: 'Tierra-10005' },
        { id: 'c', label: 'Sam Wilson', answer: 'Tierra-616' },
        { id: 'd', label: 'Logan, el ser ancla', answer: 'Tierra-10005' },
      ],
      why: 'Los Illuminati viven en Tierra-838; Deadpool y el Logan de 2029, en Tierra-10005; Sam, en Tierra-616.',
    },
  },
  mc('ii-ripper', 2, '¿Para qué quería Mr. Paradox el Time Ripper?', ['Para acelerar el final de Tierra-10005', 'Para viajar a Tierra-828', 'Para salvar a Logan', 'Para crear el árbol multiversal'], 0, 'Paradox quería acelerar el final de una realidad que ya se deterioraba.'),
  mc('ii-nwh', 2, '¿Qué consecuencia tiene el hechizo final de No Way Home?', ['Todo el mundo olvida quién es Peter Parker', 'Peter pierde sus poderes', 'Strange se queda atrapado en otra realidad', 'Se abre el multiverso para siempre'], 0, 'Para cerrar las grietas, todos olvidan quién es Peter Parker.'),

  /* ─── Acto III ─── */
  mc('iii-cap', 3, '¿Quién es el Capitán América actual del MCU?', ['Sam Wilson', 'John Walker', 'Bucky Barnes', 'Joaquin Torres'], 0, 'Sam recibió el escudo de Steve y es el Capitán América (Brave New World).'),
  mc('iii-namor', 3, '¿Qué revela Namor sobre sí mismo en Wakanda Forever?', ['Que es un mutante', 'Que viene de Tierra-828', 'Que es una variante de Loki', 'Que fue un Avenger'], 0, 'Namor se describe como mutante: un dato que conecta con el Acto IV.'),
  mc('iii-shuri', 3, '¿Quién asume el manto de Black Panther en Wakanda Forever?', ['Shuri', "M'Baku", 'Okoye', 'Nakia'], 0, 'Shuri se convierte en Black Panther y elige la paz con Talokan.'),
  mc('iii-vibranium', 3, '¿Qué metal tienen en común Wakanda y Talokan?', ['Vibranium', 'Adamantium', 'Uru', 'Carbonadio'], 0, 'Las dos naciones se desarrollaron gracias al vibranium.'),
  mc('iii-newav', 3, '¿Cómo presenta Valentina al equipo al final de Thunderbolts*?', ['Como los New Avengers', 'Como los Illuminati', 'Como la nueva TVA', 'Como los Cuatro Fantásticos'], 0, 'Valentina los presenta públicamente como los New Avengers.'),
  mc('iii-void', 3, '¿Qué es The Void en Thunderbolts*?', ['El lado oscuro de Bob', 'El lugar al final del tiempo', 'Una nave de otro universo', 'Un arma de Doom'], 0, 'The Void es la otra cara de Bob / Sentry. No confundir con el Vacío de Loki.'),
  {
    id: 'iii-groups',
    act: 3,
    a: {
      kind: 'assign',
      title: 'Asocia cada personaje con su grupo',
      help: 'Toca cada personaje para elegir su grupo.',
      options: ['Wakanda', 'Talokan', 'New Avengers'],
      items: [
        { id: 'shuri', label: 'Shuri', answer: 'Wakanda' },
        { id: 'mbaku', label: "M'Baku", answer: 'Wakanda' },
        { id: 'namor', label: 'Namor', answer: 'Talokan' },
        { id: 'namora', label: 'Namora', answer: 'Talokan' },
        { id: 'yelena', label: 'Yelena', answer: 'New Avengers' },
        { id: 'bob', label: 'Bob', answer: 'New Avengers' },
      ],
      why: 'Shuri y M’Baku son de Wakanda; Namor y Namora, de Talokan; Yelena y Bob forman parte de los New Avengers.',
    },
  },
  mc('iii-ship', 3, '¿Qué detectan los New Avengers desde la Watchtower?', ['Una nave extradimensional con el símbolo «4»', 'A Doctor Doom', 'Una incursión', 'A Galactus'], 0, 'Una nave de otro universo con el símbolo de los Cuatro Fantásticos.'),
  mc('iii-rings', 3, '¿Qué ocurre con los diez anillos en la escena poscréditos de Shang-Chi?', ['Emiten una señal desconocida', 'Se destruyen', 'Pasan a manos de Doom', 'Abren un portal a Tierra-838'], 0, 'Los anillos emiten una señal que sigue sin explicación.'),

  /* ─── Acto IV ─── */
  mc('iv-cerebro', 4, '¿Qué usa Charles Xavier para localizar mutantes?', ['Cerebro', 'El Teseracto', 'La Watchtower', 'El Telar Temporal'], 0, 'Cerebro amplifica su telepatía.'),
  mc('iv-828', 4, '¿En qué universo viven los Cuatro Fantásticos de First Steps?', ['Tierra-828', 'Tierra-616', 'Tierra-838', 'Tierra-10005'], 0, 'Su realidad es Tierra-828.'),
  mc('iv-galactus', 4, '¿Qué amenaza enfrentan en First Steps?', ['Galactus', 'Thanos', 'Kang', 'Doctor Doom'], 0, 'Galactus quiere devorar su Tierra; Doom solo aparece al final.'),
  mc('iv-monica', 4, '¿Dónde queda Monica Rambeau al final de The Marvels?', ['En una realidad alternativa sin número oficial confirmado', 'En Tierra-10005', 'En la TVA', 'En Tierra-828'], 0, 'Está en otra realidad con Bestia y una Maria Rambeau alternativa. No se afirma que sea Tierra-10005.'),
  {
    id: 'iv-powers',
    act: 4,
    a: {
      kind: 'assign',
      title: 'Asocia cada mutante con su poder',
      help: 'Toca cada personaje para elegir su poder.',
      options: ['Telepatía', 'Magnetismo', 'Teletransportación', 'Cambio de forma'],
      items: [
        { id: 'charles', label: 'Charles Xavier', answer: 'Telepatía' },
        { id: 'erik', label: 'Magneto', answer: 'Magnetismo' },
        { id: 'kurt', label: 'Nightcrawler', answer: 'Teletransportación' },
        { id: 'raven', label: 'Mystique', answer: 'Cambio de forma' },
      ],
      why: 'Charles: telepatía · Magneto: magnetismo · Nightcrawler: teletransportación · Mystique: cambio de forma.',
    },
  },
  mc('iv-doom', 4, '¿Qué aparece en la escena de mitad de créditos de First Steps?', ['Doctor Doom junto a Franklin', 'Galactus volviendo', 'Loki en la TVA', 'Steve Rogers'], 0, 'Una figura con capa verde, Doom, junto a Franklin. Su intención no se conoce.'),
  mc('iv-cosmic', 4, '¿De dónde vienen los poderes de los Cuatro Fantásticos?', ['De la radiación cósmica', 'De las Gemas del Infinito', 'Del gen X', 'De la TVA'], 0, 'Quedaron expuestos a la radiación cósmica durante un viaje espacial.'),
  mc('iv-actors', 4, '¿Qué significa que vuelvan actores de las películas de X-Men?', ['Que regresan, pero no fija qué versión ni qué cronología interpretan', 'Que Doomsday continúa exactamente X-Men 3', 'Que Tierra-10005 es su universo', 'Que no aparecerán mutantes del MCU'], 0, 'Confirmar a un actor no confirma su variante ni su papel.'),
  {
    id: 'iv-universes',
    act: 4,
    a: {
      kind: 'assign',
      title: '¿De qué universo es cada uno?',
      help: 'Toca cada personaje para elegir su universo.',
      options: ['Tierra-616', 'Tierra-828', 'Tierra-10005'],
      items: [
        { id: 'reed', label: 'Reed Richards (First Steps)', answer: 'Tierra-828' },
        { id: 'sam', label: 'Sam Wilson', answer: 'Tierra-616' },
        { id: 'wade', label: 'Wade Wilson', answer: 'Tierra-10005' },
        { id: 'sue', label: 'Sue Storm (First Steps)', answer: 'Tierra-828' },
      ],
      why: 'Reed y Sue: Tierra-828 · Sam: Tierra-616 · Wade: Tierra-10005.',
    },
  },

  /* ─── Acto V ─── */
  mc('v-rdj', 5, '¿Quién interpreta a Doctor Doom?', ['Robert Downey Jr.', 'Pedro Pascal', 'Chris Evans', 'Tom Hiddleston'], 0, 'Anunciado oficialmente el 26/03/2025 (y en Comic-Con 2024).'),
  mc('v-guide', 5, '¿Cómo describe la guía oficial de Disney+ a Doctor Doom?', ['Monarca de Latveria y maestro de la hechicería y la tecnología', 'Una variante de Tony Stark', 'Un agente de la TVA', 'El creador de Battleworld en el cine'], 0, 'La guía también aclara que no hay ninguna conexión confirmada entre Tony Stark y Doom.'),
  {
    id: 'v-facts',
    act: 5,
    a: {
      kind: 'assign',
      title: 'Hecho, pendiente o teoría',
      help: 'Toca cada afirmación para clasificarla.',
      options: ['Confirmado', 'Pendiente', 'Teoría'],
      items: [
        { id: 'a', label: 'Robert Downey Jr. es Doom', answer: 'Confirmado' },
        { id: 'b', label: 'Steve Rogers regresa', answer: 'Confirmado' },
        { id: 'c', label: 'Por qué Loki busca a Steve', answer: 'Pendiente' },
        { id: 'd', label: 'Doom es una variante de Tony', answer: 'Teoría' },
        { id: 'e', label: 'Franklin creará Battleworld', answer: 'Teoría' },
      ],
      why: 'Lo anunciado es un hecho; lo que Disney deja abierto está pendiente; lo que nadie oficial ha dicho es una teoría.',
    },
  },
  mc('v-banner', 5, 'Según Disney, ¿qué hace Doom en el adelanto de Encore?', ['Recoge a Bruce Banner por razones desconocidas', 'Destruye la TVA', 'Se lleva a Franklin', 'Se enfrenta a Thor'], 0, 'Disney lo describe así; el motivo no se ha revelado.'),
  mc('v-loki', 5, '¿Quién llama a la puerta de Steve y Peggy en ese adelanto?', ['Loki', 'Sam Wilson', 'Bucky', 'Doctor Doom'], 0, 'Loki llega cuando viven su «final feliz».'),
  mc('v-tva', 5, '¿Qué observan Mobius, Casey y OB en el adelanto de Encore?', ['El multiverso colapsando por incursiones simultáneas', 'El nacimiento de Battleworld', 'El regreso de Thanos', 'La destrucción del Vacío'], 0, 'La causa, según Disney, es por ahora un misterio.'),
  mc('v-battleworld', 5, 'En Secret Wars (2015) de los cómics, ¿qué es Battleworld?', ['Un planeta hecho de fragmentos de realidades, gobernado por Doom', 'La base de la TVA', 'Tierra-828 después de Galactus', 'El Vacío al final del tiempo'], 0, 'Es historia de los cómics (Capítulo 19).'),
  mc('v-plot', 5, '¿Secret Wars de los cómics es el argumento confirmado de Doomsday?', ['No: es una posible inspiración, no el argumento confirmado', 'Sí, Marvel lo confirmó', 'Sí, pero solo el de 1984', 'Sí, el de 2015'], 0, 'Los cómics ayudan a entender posibles inspiraciones, pero no predicen la película.'),
  {
    id: 'v-order',
    act: 5,
    a: {
      kind: 'order',
      title: 'Secret Wars (2015): ordena la historia de los cómics',
      items: [
        { id: 'collapse', label: 'Las incursiones destruyen el multiverso', sub: 'Time Runs Out' },
        { id: 'power', label: 'Doom consigue el poder de los Beyonders', sub: 'Con Strange y Molecule Man' },
        { id: 'rule', label: 'Doom gobierna Battleworld', sub: 'God Emperor Doom' },
        { id: 'rebuild', label: 'Reed recibe el poder y reconstruye', sub: 'Final' },
      ],
      shuffled: ['rule', 'rebuild', 'collapse', 'power'],
      why: 'Colapso → poder de los Beyonders → Battleworld → reconstrucción.',
    },
  },
  mc('v-cr', 5, '¿Qué fecha de estreno indica Cinépolis Costa Rica?', ['17 de diciembre de 2026', '18 de diciembre de 2026', '1 de mayo de 2026', '16 de diciembre de 2026'], 0, 'Costa Rica: 17/12/2026. Estados Unidos: 18/12/2026. Reino Unido: 16/12/2026.'),
]

export const QUESTION_BY_ID: Record<string, Question> = Object.fromEntries(QUESTIONS.map((q) => [q.id, q]))

const PER_ACT: Record<EvalMode, number> = { full: 5, quick: 2, review: 5 }

/** Selección equilibrada por acto, en orden de actos (se llama al pulsar, no en render). */
export function pickQuestions(mode: EvalMode, rnd: () => number = Math.random): string[] {
  const out: string[] = []
  for (const act of [1, 2, 3, 4, 5] as ActKey[]) {
    const pool = QUESTIONS.filter((q) => q.act === act).map((q) => q.id)
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(rnd() * (i + 1))
      ;[pool[i], pool[j]] = [pool[j], pool[i]]
    }
    out.push(...pool.slice(0, PER_ACT[mode]))
  }
  return out
}

/** Mezcla las opciones de un test de forma determinista por intento (la respuesta correcta no siempre es la primera). */
export function shuffleActivity(a: Activity, seed: number): Activity {
  if (a.kind !== 'mc') return a
  const idx = a.options.map((_, i) => i)
  let s = seed
  for (let i = idx.length - 1; i > 0; i--) {
    s = (s * 9301 + 49297) % 233280
    const j = Math.floor((s / 233280) * (i + 1))
    ;[idx[i], idx[j]] = [idx[j], idx[i]]
  }
  return { ...a, options: idx.map((i) => a.options[i]), answer: idx.indexOf(a.answer) }
}
