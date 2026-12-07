import type { CompareItem, CompareRow, HeroFile } from '../../shared/heroes/compare'
import { CAST14, GHOST_C, NEW_BLUE, RED_G, SENTRY_GOLD } from './data14'

/* ═══════════════════════════════════════════════════════════════
   Contenido del Capítulo 14 (Thunderbolts*). Solo hechos de las
   películas y series citadas; lo dudoso se redacta de forma neutra.
   Instalaciones y mapas: representaciones CONCEPTUALES.
   ═══════════════════════════════════════════════════════════════ */

/* ───────────── Escena 2 · Línea emocional de Yelena ───────────── */

export const YELENA_LIFE = [
  { t: 'La Habitación Roja', d: 'Es entrenada desde niña como espía y asesina.', src: 'Black Widow' },
  { t: 'Natasha, su hermana', d: 'Crecen juntas en una familia encubierta. Años después se reencuentran y se liberan del control de la Habitación Roja.', src: 'Black Widow' },
  { t: 'La pérdida', d: 'Natasha muere en Vormir. Yelena busca respuestas y llega a perseguir a Clint Barton.', src: 'Hawkeye' },
  { t: 'Trabajos para Valentina', d: 'Realiza operaciones encubiertas para ella.', src: 'Thunderbolts*' },
  { t: 'Un vacío', d: 'Siente que su vida no tiene propósito. Esa sensación la conectará con Bob.', src: 'Thunderbolts*' },
]

/* ───────────── Escenas 3 y 22 · Expedientes ───────────── */

const H = (p: { id: string; name: string; mono: string; color: string }, alias: string, rest: Omit<HeroFile, 'id' | 'name' | 'alias' | 'mono' | 'color'>): HeroFile => ({ id: p.id, name: p.name.split(' / ')[0], alias, mono: p.mono, color: p.color, ...rest })

export const CLASSIFIED_FILES: HeroFile[] = [
  H(CAST14.yelena, 'Black Widow', { identity: 'Yelena Belova, hermana de Natasha Romanoff.', powers: 'Espionaje, combate y entrenamiento de Black Widow.', gear: 'Armas de espía.', history: 'Entrenada en la Habitación Roja; trabaja para Valentina.', last: 'Recibe una misión de Valentina.' }),
  H(CAST14.bucky, 'Soldado de Invierno', { identity: 'James «Bucky» Barnes.', powers: 'Supersoldado.', gear: 'Brazo de vibranium.', history: 'Fue un agente controlado por HYDRA y después se liberó (Capítulo 07).', last: 'Es congresista.' }),
  H(CAST14.alexei, 'Red Guardian', { identity: 'Alexei Shostakov.', powers: 'Supersoldado soviético.', gear: 'Traje de Red Guardian.', history: 'Fue la figura paterna de Yelena y Natasha en la familia encubierta (Black Widow).', last: 'Lleva una vida corriente lejos de la acción.' }),
  H(CAST14.walker, 'U.S. Agent', { identity: 'John Walker.', powers: 'Supersoldado.', gear: 'Escudo propio.', history: 'Fue nombrado Capitán América y perdió el título (Capítulo 07). Valentina lo reclutó.', last: 'Trabaja para Valentina.' }),
  H(CAST14.ghost, 'Ghost', { identity: 'Ava Starr.', powers: 'Atraviesa la materia y se vuelve intangible.', gear: 'Traje que la ayuda a controlar su estado.', history: 'En Ant-Man and the Wasp, un accidente en el laboratorio de su padre la dejó atrapada entre fases de la materia.', last: 'Trabaja para Valentina.' }),
  H(CAST14.taskmaster, 'Taskmaster', { identity: 'Antonia Dreykov, hija de Dreykov (Black Widow).', powers: 'Fue entrenada para reproducir los movimientos de combate que observa.', gear: 'Armadura y armas de combate.', history: 'Controlada por su padre hasta los acontecimientos de Black Widow.', last: 'Recibe una misión de Valentina.' }),
]

export const TEAM_FILES: HeroFile[] = [
  H(CAST14.yelena, 'Líder del grupo', { identity: 'Yelena Belova.', powers: 'Espionaje y combate.', gear: 'Equipo de Black Widow.', history: 'Entra en la oscuridad de The Void para acompañar a Bob.', last: 'Forma parte de los New Avengers.', mystery: 'Cómo seguirá su relación con Valentina.' }),
  H(CAST14.bucky, 'Soldado de Invierno', { identity: 'Bucky Barnes, congresista.', powers: 'Supersoldado.', gear: 'Brazo de vibranium.', history: 'Investigaba a Valentina y se unió al grupo.', last: 'Forma parte de los New Avengers.' }),
  H(CAST14.alexei, 'Red Guardian', { identity: 'Alexei Shostakov.', powers: 'Supersoldado.', gear: 'Traje de Red Guardian.', history: 'Apoya a Yelena durante toda la historia.', last: 'Forma parte de los New Avengers.' }),
  H(CAST14.walker, 'U.S. Agent', { identity: 'John Walker.', powers: 'Supersoldado.', gear: 'Escudo.', history: 'Sobrevivió a la trampa de Valentina.', last: 'Forma parte de los New Avengers.' }),
  H(CAST14.ghost, 'Ghost', { identity: 'Ava Starr.', powers: 'Intangibilidad.', gear: 'Traje de contención.', history: 'Sobrevivió a la trampa de Valentina.', last: 'Forma parte de los New Avengers.' }),
  H(CAST14.bob, 'Sentry', { identity: 'Robert Reynolds.', powers: 'Fuerza extraordinaria, vuelo y resistencia (como Sentry).', gear: '—', history: 'Sujeto del Proyecto Sentry; su faceta oscura, The Void, cubrió Nueva York.', last: 'Forma parte del grupo, pero evita usar sus poderes por el peligro de The Void.', mystery: 'Si podrá controlar sus facetas.' }),
]

/* ───────────── Escena 7 · ¿Qué aporta cada uno? ───────────── */

export const SKILLS = [
  { id: 'yelena', skill: 'Estrategia y combate' },
  { id: 'walker', skill: 'Fuerza sobrehumana' },
  { id: 'ghost', skill: 'Intangibilidad' },
  { id: 'all', skill: 'Trabajo en equipo' },
]

/* ───────────── Escena 4 · Red de Valentina ───────────── */

export const VAL_NODES = [
  { id: 'val', name: 'Valentina', x: 50, y: 46, d: 'Directora de la CIA. Organiza operaciones encubiertas y se enfrenta a investigaciones políticas.' },
  { id: 'mel', name: 'Mel', x: 50, y: 14, d: 'Su asistente.' },
  { id: 'walker', name: 'John Walker', x: 16, y: 26, d: 'Lo reclutó tras perder el título de Capitán América (The Falcon and the Winter Soldier).' },
  { id: 'yelena', name: 'Yelena', x: 14, y: 70, d: 'Le dijo que Clint Barton era el responsable de la muerte de Natasha (Hawkeye) y le encarga misiones.' },
  { id: 'ghost', name: 'Ghost', x: 40, y: 86, d: 'Otra agente de sus operaciones.' },
  { id: 'task', name: 'Taskmaster', x: 64, y: 86, d: 'Otra agente de sus operaciones.' },
  { id: 'sentry', name: 'Proyecto Sentry', x: 86, y: 46, d: 'Acceso restringido.' },
]

/* ───────────── Escena 11 · Sentry frente al equipo ───────────── */

export const POWER_ROWS: CompareRow[] = [
  { key: 'skill', label: 'Lo que aporta' },
  { key: 'vs', label: 'Frente a Sentry' },
]

export const POWERS: CompareItem[] = [
  { id: 'sentry', name: 'Sentry', color: SENTRY_GOLD, src: 'film', values: { skill: 'Fuerza extraordinaria, vuelo y resistencia.', vs: 'Se impone al grupo en el enfrentamiento.' } },
  { id: 'yelena', name: 'Yelena', color: CAST14.yelena.color, src: 'film', values: { skill: 'Espionaje, combate y lectura de las personas.', vs: 'No puede vencerlo con fuerza.' } },
  { id: 'bucky', name: 'Bucky', color: CAST14.bucky.color, src: 'film', values: { skill: 'Supersoldado con brazo de vibranium.', vs: 'Tampoco basta.' } },
  { id: 'walker', name: 'U.S. Agent', color: CAST14.walker.color, src: 'film', values: { skill: 'Supersoldado con escudo.', vs: 'Tampoco basta.' } },
  { id: 'ghost', name: 'Ghost', color: GHOST_C, src: 'film', values: { skill: 'Intangibilidad.', vs: 'Puede esquivar, pero no detenerlo.' } },
  { id: 'alexei', name: 'Red Guardian', color: RED_G, src: 'film', values: { skill: 'Supersoldado y figura paterna del grupo.', vs: 'Tampoco basta.' } },
]

/* ───────────── Escena 16 · Habitaciones del Vacío ───────────── */

export const ROOMS = [
  { id: 'bob', t: 'Los recuerdos de Bob', d: 'Espacios ligados a su pasado y a su culpa. La película los muestra como habitaciones conectadas.' },
  { id: 'yelena', t: 'El recuerdo de Yelena', d: 'Yelena también se enfrenta a un recuerdo doloroso de su propio pasado.' },
  { id: 'shadows', t: 'Las sombras atrapadas', d: 'Las personas de Nueva York quedan atrapadas en espacios relacionados con sus propios recuerdos dolorosos.' },
  { id: 'center', t: 'El centro', d: 'En lo más profundo está Bob, aislado, enfrentándose a su faceta oscura.' },
]

export const VOID_ROWS: CompareRow[] = [
  { key: 'what', label: 'Qué es' },
  { key: 'where', label: 'Dónde aparece' },
  { key: 'who', label: 'Relacionado con' },
]
export const VOIDS: CompareItem[] = [
  { id: 'the-void', name: 'The Void', sub: 'Thunderbolts*', color: '#8A8A9A', src: 'film', values: { what: 'Oscuridad creada por la faceta oscura de Bob.', where: 'Nueva York, Tierra-616.', who: 'Bob Reynolds.' } },
  { id: 'vacio', name: 'El Vacío', sub: 'Loki · Deadpool & Wolverine', color: '#E0A060', values: { what: 'Un desierto al final del tiempo donde la TVA enviaba lo podado (Capítulos 08 y 11).', where: 'Fuera del tiempo.', who: 'La TVA, Alioth, Cassandra Nova.' }, src: 'canon' },
]

/* ───────────── Escena 23 · Watchtower (representación conceptual) ───────────── */

export const TOWER_ZONES = [
  { id: 'meet', t: 'Sala de reuniones', d: 'Donde el equipo se reúne.' },
  { id: 'ops', t: 'Centro de operaciones', d: 'Coordina misiones y alertas.' },
  { id: 'monitors', t: 'Monitores de vigilancia', d: 'Siguen lo que ocurre en la ciudad y en el mundo.' },
  { id: 'files', t: 'Expedientes', d: 'Archivos de amenazas y personas.' },
  { id: 'detect', t: 'Sistemas de detección', d: 'Detectan anomalías… como la que veremos enseguida.' },
]

/* ───────────── Escena 24 · Dos equipos, un mismo nombre ───────────── */

export const TEAM_ROWS: CompareRow[] = [
  { key: 'origin', label: 'Origen' },
  { key: 'lead', label: 'Liderazgo' },
  { key: 'members', label: 'Integrantes' },
  { key: 'public', label: 'Presentación pública' },
]
export const TEAMS: CompareItem[] = [
  { id: 'sam', name: 'Grupo de Sam Wilson', sub: 'Brave New World', color: '#2450B8', src: 'film', values: { origin: 'Sam decide reconstruir a los Avengers (Capítulo 12).', lead: 'Sam Wilson, Capitán América.', members: 'Sin formación definitiva confirmada.', public: 'Proyecto de reconstrucción.' } },
  { id: 'new', name: 'New Avengers', sub: 'Thunderbolts*', color: NEW_BLUE, src: 'film', values: { origin: 'Un grupo de agentes que sobrevivió a la trampa de Valentina.', lead: 'Presentados por Valentina; Yelena es el corazón del grupo.', members: 'Yelena, Bucky, Red Guardian, U.S. Agent, Ghost y Bob.', public: 'Valentina los presenta a la prensa.' } },
]

/* ───────────── Escena 26 · Archivo de conexiones del Acto III ───────────── */

export const ACT3_EVENTS = [
  { id: 'sam', t: 'Sam Wilson intenta reconstruir a los Avengers', ch: 'Capítulo 12', c: '#2450B8' },
  { id: 'rings', t: 'Los diez anillos emiten una señal desconocida', ch: 'Capítulo 12', c: '#F2B53A' },
  { id: 'leader', t: 'Samuel Sterns advierte sobre otros mundos', ch: 'Capítulo 12', c: '#5BD45B' },
  { id: 'shuri', t: 'Shuri protege Wakanda', ch: 'Capítulo 13', c: '#8A4AFF' },
  { id: 'namor', t: 'Namor mantiene un acuerdo con Wakanda', ch: 'Capítulo 13', c: '#2FD8C8' },
  { id: 'new', t: 'Los New Avengers se establecen', ch: 'Capítulo 14', c: NEW_BLUE },
  { id: 'bob', t: 'Bob contiene sus poderes', ch: 'Capítulo 14', c: SENTRY_GOLD },
  { id: 'ship', t: 'Una nave extradimensional llega a Tierra-616', ch: 'Capítulo 14', c: '#3A8BFF' },
]

