import type { CompareItem, CompareRow } from '../../shared/heroes/compare'
import type { OriginKind } from '../../shared/doom/originTags'
import { EMERALD, KANG, REED17, SCIENCE, THANOS } from './data17'

/* ═══════════════════════════════════════════════════════════════
   Contenido del Capítulo 17. Casi todo procede de los CÓMICS y así
   se etiqueta en pantalla. Fuentes consultadas: Fantastic Four #5
   (1962) y Fantastic Four Annual #2 (1964) a través de guías
   secundarias; anuncio de la SDCC 2024; página oficial de Avengers:
   Doomsday (ver PROJECT_STATUS.md). Nada de aquí se traslada al
   Doom del MCU salvo lo marcado como «MCU confirmado».
   ═══════════════════════════════════════════════════════════════ */

/* ───────────── Escena 2 · Expediente inicial ───────────── */

export const DOOM_TRAITS: { t: string; d: string }[] = [
  { t: 'Científico', d: 'Una de las mentes más brillantes del universo Marvel.' },
  { t: 'Inventor', d: 'Armaduras, robots y máquinas que cruzan el tiempo.' },
  { t: 'Hechicero', d: 'Estudia las artes místicas además de la ciencia.' },
  { t: 'Estratega', d: 'Planifica cada movimiento con mucha antelación.' },
  { t: 'Gobernante de Latveria', d: 'Monarca absoluto de una nación ficticia europea.' },
  { t: 'Enemigo de los Cuatro Fantásticos', d: 'Su rival histórico desde 1962.' },
  { t: 'Gran antagonista de Marvel', d: 'Uno de los villanos más importantes de la editorial.' },
]

/* ───────────── Escena 3 · Latveria (mapa conceptual) ───────────── */

export const ZONES: { id: string; name: string; d: string; why: string; at: [number, number] }[] = [
  { id: 'castillo', name: 'Castillo Doom', d: 'Residencia y centro de poder de Doom. En los cómics domina la capital desde lo alto.', why: 'Desde aquí gobierna: el castillo es la imagen de su autoridad.', at: [50, 34] },
  { id: 'laboratorios', name: 'Laboratorios', d: 'Instalaciones científicas donde se desarrollan armaduras, robots y máquinas.', why: 'Muestra al Doom científico e inventor.', at: [70, 46] },
  { id: 'capital', name: 'Capital', d: 'En los cómics la capital se llama Doomstadt: calles de aspecto medieval bajo el castillo.', why: 'La vida cotidiana de los latverianos transcurre bajo su vigilancia.', at: [40, 66] },
  { id: 'defensas', name: 'Instalaciones defensivas', d: 'Torres, sensores y robots de vigilancia (representación conceptual).', why: 'Doom presenta la seguridad como prueba de que su gobierno funciona.', at: [18, 44] },
  { id: 'biblioteca', name: 'Biblioteca de artes místicas', d: 'Lugar imaginado para esta presentación: guarda los conocimientos de hechicería de Doom.', why: 'Representa la otra mitad de su identidad: la magia.', at: [84, 24] },
]

export const LATVERIA_WHY: string[] = [
  'Es su lugar de nacimiento y el escenario de su infancia.',
  'Allí sufrió la persecución de su comunidad.',
  'Más tarde se convierte en su gobernante absoluto.',
  'Representa su idea de orden: todo bajo su control.',
]

/* ───────────── Escena 4 · La infancia ───────────── */

export const PARENTS: { id: string; name: string; d: string }[] = [
  { id: 'cynthia', name: 'Cynthia von Doom', d: 'Madre de Victor. Practicaba las artes místicas. La pierde siendo muy pequeño.' },
  { id: 'werner', name: 'Werner von Doom', d: 'Padre de Victor. Un curandero de su comunidad. Muere mientras huye con su hijo.' },
]

export const CHILDHOOD: string[] = [
  'Victor nace en una comunidad romaní de Latveria que sufre persecución y discriminación.',
  'Crece rodeado de pobreza y de injusticias contra su pueblo.',
  'Pierde a su madre y, después, a su padre, siendo todavía un niño.',
  'Estas pérdidas marcan su carácter: Victor decide que nunca volverá a estar indefenso.',
]

/* ───────────── Escena 6 · Dos estaciones de investigación ───────────── */

export const STATIONS: { who: 'reed' | 'victor'; name: string; color: string; lines: string[] }[] = [
  { who: 'reed', name: 'Reed Richards', color: REED17, lines: ['Investiga para entender cómo funciona el universo.', 'Revisa sus cálculos y escucha otras opiniones.', 'Comparte lo que descubre.'] },
  { who: 'victor', name: 'Victor von Doom', color: EMERALD, lines: ['Investiga para lograr un objetivo personal.', 'Confía solo en su propio juicio.', 'Trabaja en solitario.'] },
]

/* ───────────── Escena 7 · Reed / Victor ───────────── */

export const REED_TRAITS = ['Exploración', 'Investigación', 'Colaboración', 'Familia', 'Búsqueda de soluciones científicas']
export const VICTOR_TRAITS = ['Investigación', 'Independencia', 'Ambición', 'Orgullo', 'Búsqueda de control']

export const LENSES: { id: string; name: string; reed: string; victor: string }[] = [
  { id: 'mente', name: 'Su inteligencia', reed: 'Una herramienta para explorar y comprender.', victor: 'Una herramienta para alcanzar el poder y el control.' },
  { id: 'otros', name: 'Los demás', reed: 'Trabaja con su familia y su equipo.', victor: 'Prefiere depender solo de sí mismo.' },
  { id: 'error', name: 'Ante un error', reed: 'Puede equivocarse y lo intenta corregir.', victor: 'Le cuesta reconocerlo; busca a otro culpable.' },
  { id: 'meta', name: 'Su objetivo', reed: 'Encontrar soluciones científicas a los problemas.', victor: 'Imponer su propia solución.' },
  { id: 'motor', name: 'Lo que los mueve', reed: 'La curiosidad y las personas a las que quiere.', victor: 'El orgullo, la ambición y la pérdida de su familia.' },
]

/* ───────────── Escena 10 · Gobierno de Latveria ───────────── */

export const RULE: { id: string; name: string; seems: string; cost: string }[] = [
  { id: 'proteccion', name: 'Protección', seems: 'Robots y defensas vigilan fronteras y calles.', cost: 'La vigilancia también se dirige contra la propia población.' },
  { id: 'tecnologia', name: 'Tecnología', seems: 'Infraestructuras avanzadas en un país pequeño.', cost: 'Una sola persona decide qué se construye y para quién.' },
  { id: 'estabilidad', name: 'Estabilidad', seems: 'Orden y calma aparente en las calles.', cost: 'No se permite la oposición política.' },
  { id: 'decisiones', name: 'Decisiones', seems: 'Las decisiones se toman con rapidez.', cost: 'Sin elecciones ni controles: todo el poder se concentra en Doom.' },
  { id: 'imagen', name: 'Su imagen', seems: 'Doom se presenta como el protector de Latveria.', cost: 'Criticar al gobernante tiene consecuencias.' },
]

/* ───────────── Escena 12 · Ciencia y magia ───────────── */

export const SCIENCE_ITEMS = ['Robótica', 'Inteligencia artificial ficticia', 'Armaduras', 'Viajes temporales', 'Tecnología avanzada']
export const MAGIC_ITEMS = ['Hechicería', 'Invocaciones', 'Protección mística', 'Manipulación de energías sobrenaturales']

/* ───────────── Escena 14 · Doombots ───────────── */

export const BOTS: { id: string; name: string; role: string; feats: string[]; tint: string }[] = [
  { id: 'guardian', name: 'Modelo guardián', role: 'Proteger Latveria', feats: ['Patrulla las fronteras', 'Sensores de largo alcance', 'Blindaje reforzado'], tint: EMERALD },
  { id: 'emisario', name: 'Modelo emisario', role: 'Actuar en su nombre', feats: ['Imita su voz y su porte', 'Transmite sus órdenes', 'Aparece en actos oficiales'], tint: '#9FE8C0' },
  { id: 'agente', name: 'Modelo de misión', role: 'Ejecutar misiones', feats: ['Opera lejos de Latveria', 'Recoge información', 'Se autodestruye si es capturado'], tint: SCIENCE },
  { id: 'senuelo', name: 'Modelo señuelo', role: 'Engañar a sus adversarios', feats: ['Indistinguible a simple vista', 'Distrae mientras el verdadero Doom actúa', 'Siembra la duda: ¿es él?'], tint: '#E8C870' },
]

export const BOT_USES = ['Proteger Latveria', 'Ejecutar misiones', 'Actuar en su nombre', 'Engañar a sus adversarios', 'Crear incertidumbre sobre la presencia del verdadero Doom']

/* ───────────── Escena 15 · Tecnologías temporales ───────────── */

export const TIME_TECH: { id: string; name: string; tag: OriginKind; where: string; how: string; who: string; color: string }[] = [
  { id: 'doom', name: 'Plataforma temporal de Doom', tag: 'comic', where: 'Cómics · desde Fantastic Four #5 (1962)', how: 'Una máquina que envía personas a otras épocas.', who: 'Doctor Doom (y quien la utilice).', color: EMERALD },
  { id: 'endgame', name: 'Tecnología cuántica de Endgame', tag: 'mcu', where: 'MCU · Avengers: Endgame (Capítulo 06)', how: 'Trajes, partículas Pym y el reino cuántico para viajar al pasado.', who: 'Los Avengers durante el «robo en el tiempo».', color: '#7FA8FF' },
  { id: 'tempad', name: 'TemPad de la TVA', tag: 'mcu', where: 'MCU · Loki (Capítulo 08)', how: 'Abre puertas temporales a otros momentos.', who: 'Los agentes de la TVA.', color: '#FFB43A' },
  { id: 'slip', name: 'Deslizamiento temporal de Loki', tag: 'mcu', where: 'MCU · Loki, temporada 2 (Capítulo 10)', how: 'Loki salta sin control entre momentos hasta que aprende a dominarlo.', who: 'Loki.', color: '#6FD86A' },
  { id: 'kang', name: 'Tecnología de Kang', tag: 'mcu', where: 'MCU · Loki y Quantumania (Capítulos 10 y 12)', how: 'Tecnología de una variante que ha dominado el tiempo y otras realidades.', who: 'Kang y sus variantes.', color: KANG },
]

/* ───────────── Escena 16 · Línea temporal de la rivalidad ───────────── */

export const RIVALRY: { id: string; when: string; t: string; d: string }[] = [
  { id: 'uni', when: 'Universidad', t: 'Dos mentes extraordinarias', d: 'Victor y Reed coinciden como estudiantes en Estados Unidos.' },
  { id: 'aviso', when: 'El aviso', t: 'Reed detecta un error', d: 'Reed revisa los cálculos de Victor y le advierte del peligro.' },
  { id: 'culpa', when: 'El accidente', t: 'Victor culpa a Reed', d: 'La máquina explota. Victor no acepta su error y responsabiliza a Reed.' },
  { id: 'ff5', when: '1962', t: 'Primer enfrentamiento', d: 'Fantastic Four #5: la primera aparición de Doom ante los Cuatro Fantásticos.' },
  { id: 'decadas', when: 'Décadas', t: 'Una rivalidad constante', d: 'Doom intenta una y otra vez demostrar que es superior a Reed.' },
  { id: 'sw', when: 'Secret Wars', t: 'La rivalidad, en el centro', d: 'Fundamental para entender Secret Wars (Capítulo 19).' },
]

/* ───────────── Escena 19 · Thanos, Kang y Doom ───────────── */

export const VILLAIN_ROWS: CompareRow[] = [
  { key: 'meta', label: 'Lo que busca' },
  { key: 'medios', label: 'Sus medios' },
  { key: 'metodo', label: 'Su método' },
  { key: 'cree', label: 'Lo que cree' },
  { key: 'fuente', label: 'Procedencia de estos datos' },
]

export const VILLAINS: CompareItem[] = [
  { id: 'thanos', name: 'Thanos', sub: 'Saga del Infinito', color: THANOS, values: { meta: 'Un equilibrio impuesto en el universo.', medios: 'Las Gemas del Infinito.', metodo: 'Destrucción masiva como solución a su problema percibido.', cree: 'Que solo él está dispuesto a hacer lo necesario.', fuente: 'MCU (Capítulos 05 y 06).' } },
  { id: 'kang', name: 'Kang', sub: 'Saga del Multiverso', color: KANG, values: { meta: 'Conquista y dominio sobre otras realidades.', medios: 'Tecnología temporal.', metodo: 'Conflictos entre sus propias variantes.', cree: 'Que el tiempo y las realidades deben estar bajo su control.', fuente: 'MCU (Capítulos 10 y 12).' } },
  { id: 'doom', name: 'Doctor Doom', sub: 'Antecedentes de los cómics', color: EMERALD, values: { meta: 'Control y poder político.', medios: 'Ciencia y magia.', metodo: 'Gobernar e imponer sus soluciones.', cree: 'Que puede gobernar mejor que los demás. Su orgullo lo guía.', fuente: 'Cómics. Su versión del MCU aún no se ha mostrado.' } },
]

/* ───────────── Escena 20 · Doom en el cine ───────────── */

export const FILMS: { id: string; actor: string; film: string; year: string; tag: OriginKind; d: string }[] = [
  { id: 'mcmahon-2005', actor: 'Julian McMahon', film: 'Fantastic Four', year: '2005', tag: 'films', d: 'Victor von Doom es un empresario que adquiere sus poderes durante el mismo accidente cósmico que el equipo.' },
  { id: 'mcmahon-2007', actor: 'Julian McMahon', film: 'Fantastic Four: Rise of the Silver Surfer', year: '2007', tag: 'films', d: 'Regresa en la secuela y busca apoderarse del poder de Silver Surfer.' },
  { id: 'kebbell-2015', actor: 'Toby Kebbell', film: 'Fantastic Four', year: '2015', tag: 'films', d: 'Una versión con otro origen, ligada al viaje a otra dimensión.' },
  { id: 'downey-doomsday', actor: 'Robert Downey Jr.', film: 'Avengers: Doomsday', year: '2026', tag: 'mcu', d: 'Nueva interpretación dentro del MCU. Sus detalles no se han revelado.' },
]

/* ───────────── Escena 21 · Tony Stark (recuperado del Acto I) ───────────── */

export const TONY_PATH: { year: string; t: string }[] = [
  { year: '2008', t: 'Iron Man: Tony Stark construye su primera armadura.' },
  { year: '2012', t: 'The Avengers: se une al equipo en la batalla de Nueva York.' },
  { year: '2016', t: 'Civil War: los Avengers se dividen.' },
  { year: '2018', t: 'Infinity War: Thanos gana.' },
  { year: '2019', t: 'Endgame: Tony usa las Gemas del Infinito y se sacrifica.' },
]

export const NOT_CONFIRMED: string[] = [
  'Que Doctor Doom sea Tony Stark.',
  'Que sea una variante malvada de Iron Man.',
  'Que tenga los recuerdos de Tony.',
  'Que sea el Tony Stark fallecido en Endgame.',
]

/* ───────────── Escena 22 · ¿Variante de Tony? ───────────── */

export const CONFIRMED22: string[] = [
  'Robert Downey Jr. regresa a Marvel interpretando a Doctor Doom (San Diego Comic-Con, 27 de julio de 2024).',
  'Avengers: Doomsday, dirigida por Joe y Anthony Russo; estreno anunciado para el 18 de diciembre de 2026.',
]

export const THEORIES: { id: string; t: string; why: string }[] = [
  { id: 'multiverso', t: 'Posible conexión multiversal con Tony Stark', why: 'Se basa en que comparten actor y en que la saga trata del multiverso. No hay confirmación oficial.' },
  { id: 'semejanza', t: 'Posible semejanza física', why: 'Que el actor sea el mismo no establece que el personaje tenga el rostro de Tony dentro de la historia.' },
  { id: 'origen', t: 'Posible origen alternativo', why: 'Su origen en el MCU no se ha contado; podría no parecerse al de los cómics ni al de Tony.' },
]

export const UNKNOWN22: string[] = ['Su identidad exacta.', 'Su historia personal.', 'Su relación con Tony Stark, más allá de compartir actor.']

/* ───────────── Escena 23 · La aparición junto a Franklin ───────────── */

export const FRANKLIN_COLS: { id: 'vimos' | 'sabemos' | 'no'; title: string; tag: OriginKind | null; items: string[] }[] = [
  { id: 'vimos', title: 'Lo que vimos', tag: 'mcu', items: ['Franklin, todavía un niño pequeño, en una habitación del Edificio Baxter.', 'Una figura encapuchada con una capa verde a su lado.', 'Una máscara metálica en sus manos.', 'Sue regresa y reacciona al verlo.'] },
  { id: 'sabemos', title: 'Lo que sabemos', tag: 'mcu', items: ['La escena ocurre cuatro años después de los hechos principales de First Steps.', 'El personaje es Doctor Doom.', 'Robert Downey Jr. interpreta a Doctor Doom en Avengers: Doomsday.'] },
  { id: 'no', title: 'Lo que todavía no sabemos', tag: null, items: ['¿Qué quiere de Franklin?', '¿Por qué está allí?', '¿Hay alguna relación previa entre ellos?', '¿Qué hará Sue a continuación?'] },
]
