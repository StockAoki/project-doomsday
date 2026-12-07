import type { OriginKind } from '../../shared/doom/originTags'
import type { CompareItem, CompareRow } from '../../shared/heroes/compare'

/* ═══════════════════════════════════════════════════════════════
   Textos del Capítulo 18 (El regreso de Steve Rogers).
   Fuentes (revisadas el 2026-12-03, ver PROJECT_STATUS.md):
   · Películas y series del MCU (capítulos anteriores).
   · Disney, «Russo Brothers Unpack Explosive 'Avengers: Doomsday'
     Footage in 'Endgame: Encore'» (29/09/2026) y D23 (mismo título).
   · Avance oficial «Steve Rogers Will Return» (Marvel Entertainment)
     descrito por ABC7 (23/12/2025).
   · Fandango, entrevista a Markus y McFeely (03/05/2019).
   · /Film, declaraciones de Joe Russo a Fox 5 (01/07/2019).
   Sin filtraciones argumentales de Doomsday.
   ═══════════════════════════════════════════════════════════════ */

/* ───────────── Escena 1 · El hombre fuera de su tiempo ───────────── */

export interface LifeMoment {
  id: string
  when: string
  title: string
  text: string
  /** Capítulo o película de referencia. */
  ref: string
  era: 'forties' | 'modern'
}

export const STEVE_LIFE: LifeMoment[] = [
  { id: 'antes', when: 'Antes de 1943', title: 'Antes del suero', text: 'Un joven frágil de Brooklyn al que rechazan una y otra vez cuando intenta alistarse.', ref: 'Captain America: The First Avenger', era: 'forties' },
  { id: 'suero', when: '1943', title: 'Capitán América', text: 'El suero del supersoldado lo transforma.', ref: 'The First Avenger · Capítulo 01', era: 'forties' },
  { id: 'guerra', when: '1943–1945', title: 'La Segunda Guerra Mundial', text: 'Rescata a soldados prisioneros, entre ellos Bucky, y combate a HYDRA y a Red Skull.', ref: 'The First Avenger', era: 'forties' },
  { id: 'peggy', when: '1943–1945', title: 'Peggy Carter', text: 'La agente que cree en él antes que nadie. Se enamoran durante la guerra.', ref: 'The First Avenger', era: 'forties' },
  { id: 'sacrificio', when: '1945', title: 'Su sacrificio', text: 'Estrella en el Ártico el avión de Red Skull para salvar a millones de personas.', ref: 'The First Avenger', era: 'forties' },
  { id: 'hielo', when: '1945–2011', title: 'Décadas congelado', text: 'Pasa casi setenta años en el hielo.', ref: 'The First Avenger', era: 'forties' },
  { id: 'despertar', when: '2011', title: 'El despertar', text: 'Despierta en un mundo moderno que ya no conoce. Todos los que amaba han envejecido o ya no están.', ref: 'The First Avenger', era: 'modern' },
  { id: 'avengers', when: '2012', title: 'Los Avengers', text: 'Lidera al equipo en la batalla de Nueva York.', ref: 'The Avengers · Capítulo 02', era: 'modern' },
  { id: 'civil', when: '2016', title: 'Civil War', text: 'Se niega a firmar los Acuerdos de Sokovia, se enfrenta a Tony y abandona el escudo.', ref: 'Captain America: Civil War · Capítulo 04', era: 'modern' },
  { id: 'iw', when: '2018', title: 'Infinity War', text: 'Lucha en Wakanda, pero no puede impedir el chasquido de Thanos.', ref: 'Avengers: Infinity War · Capítulo 05', era: 'modern' },
  { id: 'endgame', when: '2023', title: 'Endgame', text: 'Dirige el robo en el tiempo y la última batalla contra Thanos.', ref: 'Avengers: Endgame · Capítulo 06', era: 'modern' },
]

/* ───────────── Escena 2 · Peggy Carter ───────────── */

export interface Memory {
  id: string
  title: string
  when: string
  text: string
  ref: string
}

export const PEGGY_MEMORIES: Memory[] = [
  { id: 'encuentro', title: 'El primer encuentro', when: '1943', text: 'Peggy es la oficial que entrena a los reclutas del programa del supersoldado. Ve en Steve algo que otros no ven.', ref: 'The First Avenger' },
  { id: 'guerra', title: 'Juntos en la guerra', when: '1943–1945', text: 'Lo apoya cuando decide rescatar a los soldados prisioneros y lucha a su lado contra HYDRA.', ref: 'The First Avenger' },
  { id: 'baile', title: 'El baile pendiente', when: '1945', text: 'Antes de estrellar el avión, por radio, se prometen un baile que nunca llega a ocurrir.', ref: 'The First Avenger' },
  { id: 'perdida', title: 'La desaparición', when: '1945', text: 'Steve desaparece en el hielo. Para Peggy y para el mundo, el Capitán América ha muerto.', ref: 'The First Avenger' },
  { id: 'vida', title: 'La vida de Peggy', when: 'Después de la guerra', text: 'Peggy continúa su vida y su carrera, y forma parte de los inicios de S.H.I.E.L.D.', ref: 'The Winter Soldier · Agent Carter' },
  { id: 'reencuentro', title: 'El reencuentro', when: '2014', text: 'Décadas después, Steve visita a una Peggy anciana. Ella fallece en 2016.', ref: 'The Winter Soldier · Civil War' },
]

/* ───────────── Escena 3 · La última batalla ───────────── */

export const LAST_BATTLE: { id: string; title: string; text: string }[] = [
  { id: 'mjolnir', title: 'Mjolnir', text: 'Steve levanta el martillo de Thor: es digno.' },
  { id: 'escudo', title: 'El escudo dañado', text: 'Thanos destroza el escudo, pero Steve se levanta para seguir luchando.' },
  { id: 'portales', title: 'Los portales', text: 'Los héroes regresan a través de portales y los Avengers se reúnen.' },
  { id: 'thanos', title: 'La derrota de Thanos', text: 'Thanos y su ejército desaparecen.' },
  { id: 'tony', title: 'El sacrificio de Tony', text: 'Tony usa las gemas y entrega su vida.' },
]

/* ───────────── Escena 6 · Vormir ───────────── */

export const VORMIR_FACTS: { t: string; d: string; src: OriginKind }[] = [
  { t: 'Red Skull', d: 'Custodia la Gema del Alma en Vormir desde Infinity War (Capítulos 05 y 06).', src: 'mcu' },
  { t: 'El sacrificio de Natasha', d: 'Natasha se sacrifica para que Clint consiga la gema en 2014.', src: 'mcu' },
  { t: 'La devolución', d: 'La misión de Steve incluía devolverla, pero la película no muestra cómo se hizo.', src: 'mcu' },
]

/* ───────────── Escena 10 · El avance oficial ───────────── */

/** Lo que muestra el avance según la descripción publicada (ABC7, 23/12/2025). Sin diálogos. */
export const TEASER_SHOTS: { id: string; t: string; d: string }[] = [
  { id: 'moto', t: 'La llegada', d: 'Steve llega en motocicleta a una casa y se quita el casco.' },
  { id: 'puerta', t: 'El hogar', d: 'Camina hasta la puerta y entra.' },
  { id: 'traje', t: 'El traje', d: 'Dentro, saca su traje del Capitán América.' },
  { id: 'bebe', t: 'El bebé', d: 'Sostiene en brazos a un bebé y lo mira con cariño.' },
  { id: 'rotulo', t: 'El rótulo', d: 'Pantalla en negro: «Steve Rogers Will Return in Avengers: Doomsday».' },
]

export const TEASER_UNKNOWN = ['El nombre del bebé', 'Si tiene poderes', 'Su importancia en la historia', 'Quién es su madre (el avance no la muestra)', 'Por qué Steve vuelve a sacar el traje']

/* ───────────── Escena 11 · Endgame: Encore ───────────── */

export const ENCORE_FACTS: { t: string; d: string; src: OriginKind }[] = [
  { t: 'Regreso a los cines', d: 'Avengers: Endgame volvió a las salas el 25 de septiembre de 2026 como «Avengers Endgame: Encore», en IMAX e Infinity Vision.', src: 'mcu' },
  { t: 'Un adelanto extendido', d: 'La presentación incluyó un adelanto extendido y exclusivo de Avengers: Doomsday (estreno: 18 de diciembre de 2026).', src: 'mcu' },
  { t: 'Taquilla', d: 'Unos 86 millones de dólares en su estreno mundial, número uno; según Disney, el segundo mejor debut mundial de un reestreno.', src: 'mcu' },
]

export const RUSSO_QUOTES: { who: string; text: string }[] = [
  { who: 'Anthony Russo', text: 'Endgame se planteó como el final de historias, no como el comienzo de otras nuevas.' },
  { who: 'Anthony Russo', text: 'Para continuar había que retomar la historia desde donde se dejó en Endgame.' },
]

/* ───────────── Escena 13 · ¿Por qué Loki busca a Steve? ───────────── */

export const LOKI_QUESTIONS: { id: string; q: string }[] = [
  { id: 'porque', q: '¿Por qué busca a Steve?' },
  { id: 'amenaza', q: '¿Qué amenaza motiva su visita?' },
  { id: 'peggy', q: '¿Qué papel tendrá la vida de Steve con Peggy?' },
  { id: 'doomsday', q: '¿Cómo se relaciona este encuentro con Doomsday?' },
]

/* ───────────── Escena 17 · Tablero multiversal ───────────── */

export interface BoardEvent {
  id: string
  t: string
  src: string
  kind: OriginKind
  /** Lo que se sabe. */
  known: string
  /** Lo que sigue pendiente. */
  open: string
  x: number
  y: number
  color: string
  ch: string
}

export const BOARD: BoardEvent[] = [
  { id: 'clea', t: 'La advertencia de Clea', src: 'Doctor Strange in the Multiverse of Madness (2022) · escena poscréditos', kind: 'mcu', known: 'Clea le dice a Strange que ha provocado una incursión y le pide ayuda.', open: '¿Qué ocurrió después con esa incursión?', x: 15, y: 14, color: '#C86AFF', ch: 'Capítulo 09' },
  { id: 'incursiones', t: 'Las incursiones', src: 'Doctor Strange in the Multiverse of Madness (2022)', kind: 'mcu', known: 'Los Illuminati de Tierra-838 explican qué es una incursión: dos universos que colisionan.', open: '¿Cuántas se han producido desde entonces?', x: 45, y: 14, color: '#FF7A5A', ch: 'Capítulo 09' },
  { id: 'loki', t: 'El sacrificio de Loki', src: 'Loki, temporada 2 (2023)', kind: 'mcu', known: 'Loki sostiene las líneas temporales y se convierte en el centro del árbol multiversal.', open: '¿Qué le ocurre al árbol si el multiverso colapsa?', x: 75, y: 14, color: '#4FB86A', ch: 'Capítulo 10' },
  { id: 'sterns', t: 'La advertencia de Samuel Sterns', src: 'Captain America: Brave New World (2025) · escena poscréditos', kind: 'mcu', known: 'Sterns advierte a Sam de que hay otros mundos ahí fuera.', open: '¿Qué sabe exactamente y cómo lo sabe?', x: 30, y: 36, color: '#6ACB4A', ch: 'Capítulo 12' },
  { id: 'monica', t: 'Monica atrapada', src: 'The Marvels (2023) · escena poscréditos', kind: 'mcu', known: 'Monica Rambeau queda atrapada en otra realidad, donde aparece Bestia.', open: '¿Volverá a su universo?', x: 60, y: 36, color: '#E8C24A', ch: 'Capítulos 07 y 15' },
  { id: 'nave', t: 'La nave de los Cuatro Fantásticos', src: 'Thunderbolts* (2025) · escena poscréditos', kind: 'mcu', known: 'Se detecta una nave extradimensional con el símbolo «4» acercándose a Tierra-616.', open: '¿Por qué viajan y qué los trae?', x: 15, y: 58, color: '#4A9CFF', ch: 'Capítulos 14 y 16' },
  { id: 'franklin', t: 'Doom junto a Franklin', src: 'The Fantastic Four: First Steps (2025) · escena de mitad de créditos', kind: 'mcu', known: 'Una figura con capa verde y máscara metálica aparece junto a Franklin; Sue reacciona.', open: '¿Qué quiere Doom de Franklin?', x: 45, y: 58, color: '#2FBF6A', ch: 'Capítulos 16 y 17' },
  { id: 'steve', t: 'Loki visita a Steve y Peggy', src: 'Avengers Endgame: Encore (2026) · adelanto de Doomsday · Disney', kind: 'promo', known: 'El adelanto muestra la llegada de Loki cuando Steve y Peggy tenían su final feliz.', open: '¿Por qué los busca?', x: 75, y: 58, color: '#E3B866', ch: 'Capítulo 18' },
  { id: 'bruce', t: 'Doom va a por Bruce Banner', src: 'Avengers Endgame: Encore (2026) · adelanto de Doomsday · Disney', kind: 'promo', known: 'Doctor Doom recoge a Bruce Banner por razones desconocidas.', open: '¿Para qué lo busca?', x: 30, y: 80, color: '#9AE86A', ch: 'Capítulo 18' },
  { id: 'tva', t: 'La TVA observa el colapso', src: 'Avengers Endgame: Encore (2026) · adelanto de Doomsday · Disney', kind: 'promo', known: 'Mobius, Casey y OB observan el colapso del multiverso mediante una cadena de incursiones simultáneas.', open: '¿Quién o qué lo provoca? Disney: «un misterio, por ahora».', x: 60, y: 80, color: '#FF8A2A', ch: 'Capítulo 18' },
]

/* ───────────── Escena 18 · ¿Steve provocó una incursión? ───────────── */

export const CONCEPTS: { id: string; t: string; d: string; from: string; color: string }[] = [
  { id: 'viaje', t: 'Viaje temporal', d: 'Ir a otro momento. En Endgame, viajar al pasado no cambia el propio presente.', from: 'Avengers: Endgame · Capítulo 06', color: '#7FA8FF' },
  { id: 'rama', t: 'Ramificación', d: 'Una nueva línea temporal que se separa de otra, por ejemplo al sacar una gema.', from: 'Endgame · Loki · Capítulos 06 y 08', color: '#E3B866' },
  { id: 'nexus', t: 'Evento Nexus', d: 'Una desviación que la TVA detectaba porque podía crear una rama.', from: 'Loki T1 · Capítulo 08', color: '#FF8A2A' },
  { id: 'incursion', t: 'Incursión', d: 'Dos universos distintos colisionan; uno de ellos, o ambos, pueden ser destruidos.', from: 'Multiverse of Madness · Capítulo 09', color: '#FF4A3A' },
]

/* ───────────── Escena 19 · Dos generaciones del Capitán América ───────────── */

export const LEGACY_ROWS: CompareRow[] = [
  { key: 'origen', label: 'Origen' },
  { key: 'poder', label: 'Capacidades' },
  { key: 'equipo', label: 'Los Avengers' },
  { key: 'escudo', label: 'El escudo' },
  { key: 'ahora', label: 'Última situación conocida' },
]

export const LEGACY: CompareItem[] = [
  {
    id: 'steve',
    name: 'Steve Rogers',
    sub: 'El Capitán América original',
    color: '#5A8AE8',
    src: 'film',
    values: {
      origen: 'Un joven de Brooklyn transformado por el suero en 1943.',
      poder: 'Supersoldado: fuerza, resistencia y liderazgo.',
      equipo: 'Fundador de los Avengers originales.',
      escudo: 'Al final de Endgame entrega el escudo a Sam.',
      ahora: 'Decidió vivir su vida con Peggy. El avance oficial anuncia su regreso en Doomsday.',
    },
  },
  {
    id: 'sam',
    name: 'Sam Wilson',
    sub: 'El Capitán América actual',
    color: '#3A6AD8',
    src: 'film',
    values: {
      origen: 'Antiguo Falcon y compañero de Steve.',
      poder: 'Piloto y soldado entrenado con traje alado de vibranium; sin suero.',
      equipo: 'Al final de Brave New World decide reconstruir a los Avengers (Capítulo 12).',
      escudo: 'Lo acepta en The Falcon and the Winter Soldier.',
      ahora: 'Capitán América. Anthony Mackie está anunciado en el reparto de Doomsday.',
    },
  },
]

/* ───────────── Escena 21 · El final de los universos ───────────── */

export const END_LINES = ['¿Qué ocurre cuando ya no quedan universos que salvar?', 'Para comprender lo que podría venir…', 'debemos conocer una de las historias más importantes de Marvel.']
