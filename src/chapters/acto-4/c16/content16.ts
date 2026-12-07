import type { LoreEntry } from '../../shared/heroes/compare'
import type { SourceKind } from '../../shared/tva/tvaTheme'
import { BEN, CAST16, FRANKLIN, GALACTUS, HERBIE, JOHNNY, REED, SUE, SURFER } from './data16'

/* ═══════════════════════════════════════════════════════════════
   Contenido del Capítulo 16 (The Fantastic Four: First Steps).
   Cada dato lleva su procedencia: 'film' (hecho de la película),
   'mcu' (otras producciones del MCU), 'comic' (referencia de los
   cómics), 'interp' (simplificación de la presentación), 'sim'
   (simulación educativa) o 'theory' (hipótesis, no confirmado).
   ═══════════════════════════════════════════════════════════════ */

export interface Fact16 {
  t: string
  d: string
  src: SourceKind
}

/* ───────────── Escena 2 · La misión ───────────── */

export const ORIGIN: { id: 'reed' | 'sue' | 'johnny' | 'ben'; power: string; react: string }[] = [
  { id: 'reed', power: 'Cuerpo elástico', react: 'La energía lo estira y lo deforma.' },
  { id: 'sue', power: 'Invisibilidad y campos de fuerza', react: 'La energía la vuelve transparente y la rodea de un escudo.' },
  { id: 'johnny', power: 'Fuego y vuelo', react: 'La energía prende en llamas a su alrededor.' },
  { id: 'ben', power: 'Cuerpo de roca', react: 'La energía lo cubre de fragmentos de piedra.' },
]

/* ───────────── Escena 3 · Laboratorio de Reed ───────────── */

export const LAB_TOOLS: { id: string; name: string; d: string }[] = [
  { id: 'blueprint', name: 'Mesa de planos', d: 'Reed diseña máquinas y naves antes de construirlas. Planos ficticios de la presentación.' },
  { id: 'scope', name: 'Telescopio de señales', d: 'Observación del espacio: la ciencia como forma de exploración.' },
  { id: 'reactor', name: 'Generador experimental', d: 'Un experimento ficticio que mide energía con agujas analógicas.' },
  { id: 'stretch', name: 'Brazo elástico', d: 'SIMULACIÓN: Reed alcanza el panel del fondo sin moverse de su sitio.' },
]

export const REED_FACTS: Fact16[] = [
  { t: 'Inteligencia extraordinaria', d: 'Científico e inventor; busca soluciones mediante la ciencia, a veces antes que con las emociones.', src: 'film' },
  { t: 'Cuerpo elástico', d: 'Puede estirar y modificar su cuerpo después de la exposición a la radiación cósmica.', src: 'film' },
  { t: 'Sue Storm', d: 'Reed y Sue están casados.', src: 'film' },
  { t: 'Papel en el equipo', d: 'Planifica y diseña; la misión espacial fue idea suya.', src: 'interp' },
]

/* ───────────── Escena 4 · Sue Storm ───────────── */

export const SUE_MODES: { id: string; name: string; d: string }[] = [
  { id: 'barrier', name: 'Barrera defensiva', d: 'Un muro de fuerza detiene lo que viene de fuera.' },
  { id: 'invisible', name: 'Invisibilidad', d: 'Sue (y lo que ella elija) deja de verse.' },
  { id: 'protect', name: 'Proteger a otros', d: 'Una burbuja rodea a varias personas a la vez.' },
  { id: 'push', name: 'Manipular el campo', d: 'El campo se mueve: empuja, levanta o contiene.' },
]

export const SUE_FACTS: Fact16[] = [
  { t: 'Invisibilidad', d: 'Puede volverse invisible.', src: 'film' },
  { t: 'Campos de fuerza', d: 'Genera escudos y campos capaces de proteger o empujar.', src: 'film' },
  { t: 'Liderazgo y diplomacia', d: 'Habla con el mundo en nombre de la familia y del equipo.', src: 'film' },
  { t: 'Reed y Johnny', d: 'Es la esposa de Reed y la hermana mayor de Johnny.', src: 'film' },
]

/* ───────────── Escena 5 · Johnny Storm ───────────── */

export const JOHNNY_FACTS: Fact16[] = [
  { t: 'Fuego', d: 'Envuelve su cuerpo en llamas y las controla.', src: 'film' },
  { t: 'Vuelo', d: 'Vuela a gran velocidad; ideal para reconocimiento.', src: 'film' },
  { t: 'Personalidad', d: 'Impulsivo y divertido, pero también curioso.', src: 'interp' },
  { t: 'Señales y lenguajes', d: 'Se interesa por estudiar señales y mensajes; será clave más adelante (escena 21).', src: 'film' },
]

/* ───────────── Escena 6 · Ben Grimm ───────────── */

export const BEN_FACTS: Fact16[] = [
  { t: 'Amigo de Reed', d: 'Se conocen desde hace muchos años.', src: 'film' },
  { t: 'La misión', d: 'Era parte de la tripulación expuesta a la radiación cósmica.', src: 'film' },
  { t: 'Transformación permanente', d: 'Su cuerpo quedó cubierto de roca; no puede volver a su aspecto anterior.', src: 'film' },
  { t: 'Fuerza y resistencia', d: 'Extraordinarias.', src: 'film' },
  { t: 'Quién es', d: 'Cálido, con humor, parte esencial de la familia. Su apariencia cambió; él sigue siendo Ben.', src: 'interp' },
]

/* ───────────── Escena 7 · Una familia ───────────── */

export const BONDS: { id: string; a: 'reed' | 'sue' | 'johnny' | 'ben'; b: 'reed' | 'sue' | 'johnny' | 'ben'; label: string; d: string }[] = [
  { id: 'rs', a: 'reed', b: 'sue', label: 'Matrimonio', d: 'Reed y Sue están casados.' },
  { id: 'sj', a: 'sue', b: 'johnny', label: 'Hermanos', d: 'Sue y Johnny son hermanos.' },
  { id: 'rb', a: 'reed', b: 'ben', label: 'Amigos de muchos años', d: 'Una amistad anterior a la misión.' },
  { id: 'all', a: 'johnny', b: 'ben', label: 'Familia y exploradores', d: 'Los cuatro: compañeros de exploración y familia.' },
]

export const VS_AVENGERS: { k: string; ff: string; av: string }[] = [
  { k: 'Cómo se forman', ff: 'Una misión de exploración y un mismo accidente.', av: 'Una iniciativa que reúne a héroes de orígenes distintos.' },
  { k: 'Qué los une', ff: 'Son una familia.', av: 'Un objetivo común: proteger la Tierra.' },
  { k: 'Qué hacen', ff: 'Exploran, investigan, protegen… y viven juntos.', av: 'Responden a amenazas.' },
]

/* ───────────── Escena 8 · Edificio Baxter ───────────── */

export const BAXTER_ZONES: { id: string; name: string; d: string; floor: number }[] = [
  { id: 'hangar', name: 'Hangar', d: 'Donde se guarda la nave.', floor: 0 },
  { id: 'lab', name: 'Laboratorio de Reed', d: 'Experimentos, planos y máquinas.', floor: 1 },
  { id: 'ops', name: 'Centro de operaciones', d: 'Pantallas, comunicaciones y vigilancia.', floor: 2 },
  { id: 'research', name: 'Área de investigación', d: 'Análisis de señales y muestras.', floor: 3 },
  { id: 'home', name: 'Espacios familiares', d: 'Cocina, salón… una casa.', floor: 4 },
]

export const HERBIE_TASKS: { id: string; label: string; reply: string }[] = [
  { id: 'status', label: 'Estado del laboratorio', reply: 'Todos los experimentos estables. (simulación)' },
  { id: 'clean', label: 'Ordenar herramientas', reply: 'Herramientas clasificadas por tamaño. (simulación)' },
  { id: 'kitchen', label: 'Ayudar en la cocina', reply: 'Receta en preparación con Ben. (simulación)' },
]

/* ───────────── Escena 9 · Fundación Futuro ───────────── */

export const INFLUENCE: { id: string; name: string; d: string }[] = [
  { id: 'science', name: 'Investigación científica', d: 'Reed comparte inventos y descubrimientos.' },
  { id: 'space', name: 'Exploración espacial', d: 'La misión que los convirtió en héroes.' },
  { id: 'coop', name: 'Cooperación internacional', d: 'Trabajan con naciones de todo el mundo.' },
  { id: 'protect', name: 'Protección', d: 'Defienden a la población de amenazas.' },
  { id: 'tech', name: 'Desarrollo tecnológico', d: 'Su tecnología cambia la vida cotidiana de Tierra-828.' },
]

/* ───────────── Escena 14 · Escala ───────────── */

export const SCALES: { id: string; name: string; zoom: number; d: string }[] = [
  { id: 'person', name: 'Una persona', zoom: 0, d: 'Nuestro punto de partida.' },
  { id: 'building', name: 'Un edificio', zoom: 1, d: 'Un rascacielos de Nueva York.' },
  { id: 'ship', name: 'Una nave espacial', zoom: 2, d: 'Una gran nave de exploración.' },
  { id: 'galactus', name: 'Galactus', zoom: 3, d: 'Una entidad enorme que puede plantarse sobre una ciudad.' },
  { id: 'planet', name: 'Un planeta', zoom: 4, d: 'Lo que Galactus consume.' },
]

/* ───────────── Escena 15 · El viaje ───────────── */

export const LEGS: { id: string; name: string; d: string; danger: number }[] = [
  { id: 'launch', name: 'Despegue', d: 'La nave abandona la Tierra.', danger: 0.1 },
  { id: 'orbit', name: 'Más allá de la órbita', d: 'Instrumentos analógicos, rumbo hacia la señal.', danger: 0.3 },
  { id: 'signal', name: 'Señales cósmicas', d: 'Las agujas oscilan: algo enorme se acerca.', danger: 0.55 },
  { id: 'structure', name: 'La estructura de Galactus', d: 'Una construcción gigantesca en el espacio.', danger: 0.8 },
  { id: 'meeting', name: 'El encuentro', d: 'La familia intenta salvar su planeta.', danger: 1 },
]

/* ───────────── Escena 18 · Un mundo dividido ───────────── */

export const BROADCASTS: { id: string; head: string; d: string }[] = [
  { id: 'news', head: 'Noticia', d: 'El mundo conoce la exigencia de Galactus.' },
  { id: 'fear', head: 'Miedo', d: 'Muchas personas temen por sus vidas.' },
  { id: 'pressure', head: 'Presión', d: 'Hay quien culpa a la familia y exige otra respuesta.' },
  { id: 'sue', head: 'Sue habla', d: 'Sue se dirige a la población y defiende buscar otra solución.' },
]

/* ───────────── Escena 21 · Mensajes de Shalla-Bal ───────────── */

export const SIGNALS: { id: string; glyph: number; meaning: string }[] = [
  { id: 'home', glyph: 0, meaning: 'Un mundo natal: Zenn-La.' },
  { id: 'deal', glyph: 1, meaning: 'Un acuerdo: servir a Galactus para proteger su planeta.' },
  { id: 'herald', glyph: 2, meaning: 'Su papel: anunciar a los mundos elegidos.' },
  { id: 'pain', glyph: 3, meaning: 'Un peso: lo que ese papel le ha costado.' },
]

/* ───────────── Escena 23 · La batalla ───────────── */

export const CONTRIB: { id: 'reed' | 'sue' | 'johnny' | 'ben'; title: string; d: string }[] = [
  { id: 'reed', title: 'Ciencia y elasticidad', d: 'Coordina el plan del último puente y usa sus capacidades científicas y físicas.' },
  { id: 'ben', title: 'Fuerza y resistencia', d: 'Aguanta golpes y protege a los demás en primera línea.' },
  { id: 'johnny', title: 'Vuelo y conexión', d: 'Combate en el aire y utiliza su conexión con Shalla-Bal.' },
  { id: 'sue', title: 'Campos de fuerza', d: 'Contiene y empuja a Galactus con sus campos de fuerza.' },
]

/* ───────────── Escena 25 · El poder de Franklin ───────────── */

export const FRANKLIN_MCU: string[] = ['Galactus reconoce que Franklin posee un poder extraordinario.', 'Franklin manifiesta una capacidad que permite restaurar la vida de Sue.']
export const FRANKLIN_COMIC: string[] = ['Franklin ha demostrado capacidades de manipulación de la realidad.', 'Algunas historias muestran su potencial para crear universos.']

/* ───────────── Escena 26 · ¿Por qué podría ser importante? ───────────── */

export const WHY_FRANKLIN: { k: 'mcu' | 'comic' | 'open'; title: string; items: string[] }[] = [
  { k: 'mcu', title: 'Hechos del MCU', items: ['Galactus lo percibe como un poder extraordinario.', 'Devuelve la vida a Sue.', 'Cuatro años después, Doctor Doom aparece junto a él.'] },
  { k: 'comic', title: 'Antecedentes de los cómics', items: ['Manipulación de la realidad.', 'Potencial para crear universos.', 'Es un personaje muy ligado a historias del multiverso.'] },
  { k: 'open', title: 'Preguntas sin respuesta', items: ['¿Cuánto poder tiene en el MCU?', '¿Qué quiere Doctor Doom de él?', '¿Tendrá algún papel en la saga del multiverso?'] },
]

/* ───────────── Escena 30 · Archivo de personajes ───────────── */

const F = (label: string, text: string, highlight = false) => ({ label, text, highlight })

export const ARCHIVE16: LoreEntry[] = [
  {
    id: CAST16.reed.id,
    name: 'Reed Richards',
    kind: 'Los Cuatro Fantásticos',
    mono: 'RR',
    color: REED,
    fields: [F('Identidad', 'Mister Fantastic · científico'), F('Universo', 'Tierra-828'), F('En pantalla', 'Inteligencia extraordinaria; cuerpo elástico.'), F('Relaciones', 'Esposo de Sue, padre de Franklin, amigo de Ben.'), F('Al final de la película', 'Con su familia; cuatro años después vive con Sue y Franklin en el Edificio Baxter.'), F('Relevancia narrativa', 'En los cómics es una figura central de las historias de Doctor Doom y Secret Wars (referencia, no confirmación).', true)],
  },
  {
    id: CAST16.sue.id,
    name: 'Sue Storm',
    kind: 'Los Cuatro Fantásticos',
    mono: 'SS',
    color: SUE,
    fields: [F('Identidad', 'Invisible Woman'), F('Universo', 'Tierra-828'), F('En pantalla', 'Invisibilidad y campos de fuerza; liderazgo y diplomacia.'), F('Relaciones', 'Esposa de Reed, hermana de Johnny, madre de Franklin.'), F('Al final de la película', 'Franklin le devuelve la vida. En la escena de mitad de créditos ve a Doctor Doom junto a su hijo.'), F('Relevancia narrativa', 'Es testigo directa de la primera aparición de Doom.', true)],
  },
  {
    id: CAST16.johnny.id,
    name: 'Johnny Storm',
    kind: 'Los Cuatro Fantásticos',
    mono: 'JS',
    color: JOHNNY,
    fields: [F('Identidad', 'Human Torch'), F('Universo', 'Tierra-828'), F('En pantalla', 'Fuego y vuelo; descifra los mensajes de Shalla-Bal.'), F('Relaciones', 'Hermano de Sue; conexión con Shalla-Bal.'), F('Al final de la película', 'Sobrevive a la batalla junto a su familia.'), F('Otra versión', 'El Johnny de Chris Evans (Deadpool & Wolverine) es otra persona: aparece en el Vacío.', true)],
  },
  {
    id: CAST16.ben.id,
    name: 'Ben Grimm',
    kind: 'Los Cuatro Fantásticos',
    mono: 'BG',
    color: BEN,
    fields: [F('Identidad', 'The Thing'), F('Universo', 'Tierra-828'), F('En pantalla', 'Fuerza y resistencia extraordinarias; cuerpo de roca permanente.'), F('Relaciones', 'Mejor amigo de Reed; parte de la familia.'), F('Al final de la película', 'Sobrevive a la batalla junto a su familia.'), F('Relevancia narrativa', 'Conserva su humanidad pese a su transformación.', true)],
  },
  {
    id: CAST16.franklin.id,
    name: 'Franklin Richards',
    kind: 'La familia',
    mono: 'FR',
    color: FRANKLIN,
    fields: [F('Identidad', 'Hijo de Reed y Sue'), F('Universo', 'Tierra-828'), F('En pantalla', 'Un poder extraordinario que Galactus reconoce; devuelve la vida a Sue.'), F('En los cómics', 'Manipulación de la realidad; potencial para crear universos (no confirmado en el MCU).'), F('Al final de la película', 'Cuatro años después, Doctor Doom aparece junto a él.'), F('Relevancia narrativa', 'Expediente guardado para los capítulos 17, 19 y 20. No se afirma qué papel tendrá.', true)],
  },
  {
    id: CAST16.herbie.id,
    name: 'H.E.R.B.I.E.',
    kind: 'La familia',
    mono: 'H',
    color: HERBIE,
    fields: [F('Identidad', 'Asistente robótico'), F('Universo', 'Tierra-828'), F('En pantalla', 'Ayuda en el Edificio Baxter: laboratorio, tareas y cuidados.'), F('Relaciones', 'Convive con la familia; ayuda incluso en la cocina con Ben.'), F('Al final de la película', 'Sigue en el Edificio Baxter con la familia.'), F('Relevancia narrativa', 'Parte del mundo retrofuturista de Tierra-828.', true)],
  },
  {
    id: CAST16.shalla.id,
    name: 'Shalla-Bal',
    kind: 'Amenaza cósmica',
    mono: 'SB',
    color: SURFER,
    fields: [F('Identidad', 'Silver Surfer · heraldo de Galactus'), F('Universo', 'Procede de Zenn-La'), F('En pantalla', 'Viaja por el espacio sobre su tabla; poder cósmico.'), F('Relaciones', 'Sirve a Galactus; Johnny comprende su historia.'), F('Al final de la película', 'Empuja a Galactus a través del portal y desaparece con él. Su destino no se establece.'), F('Otra versión', 'No es Norrin Radd, el Silver Surfer de los cómics y de la película de 2007.', true)],
  },
  {
    id: CAST16.galactus.id,
    name: 'Galactus',
    kind: 'Amenaza cósmica',
    mono: 'G',
    color: GALACTUS,
    fields: [F('Identidad', 'Entidad cósmica que consume mundos'), F('Universo', 'Llega a Tierra-828'), F('En pantalla', 'Escala colosal; su heraldo anuncia su llegada.'), F('Relaciones', 'Shalla-Bal es su heraldo; quiere a Franklin.'), F('Al final de la película', 'Es apartado de la Tierra a través del último puente. No se afirma que haya muerto.'), F('Relevancia narrativa', 'No es un conquistador como Thanos: su motivación es el hambre.', true)],
  },
]
