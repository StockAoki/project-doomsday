import type { Chapter } from '../../types/presentation'
import { DangerousProposal, KingdomsWar, LOST_STEPS, PROPOSAL_STEPS, RIRI_STEPS, RiriWilliams, ShuriLost, WAR_STEPS } from './c13/Conflict13'
import { PAL13 } from './c13/data13'
import { CivArchive, Exam13, FUTURE_STEPS, REALMS_STEPS, SON_STEPS, TChallaSon, TEAM_STEPS, TwoRealms, UnexpectedTeam, WakandaFuture } from './c13/Finale13'
import { EXPLORE_W_STEPS, ExploreWakanda, LEGACY_STEPS, MOURN_STEPS, PRESSURE_STEPS, TChallaLegacy, WakandaMourns, WorldWantsVibranium } from './c13/Legacy13'
import { CIVS_STEPS, EXPLORE_T_STEPS, ExploreTalokan, NAMOR_STEPS, NamorFile, ORIGIN_STEPS, OceanThreat, TalokanOrigin, THREAT_STEPS, TwoCivilizations } from './c13/Ocean13'
import { AncestralPlane, HERB_STEPS, HeartHerb, NewPanther, PLANE_STEPS, SUIT_STEPS } from './c13/Panther13'
import { BATTLE_STEPS, CHOICE_STEPS, FinalBattle, NamorWeakness, ProtectorChoice, TalokanProtectors, TPROT_STEPS, WakandaProtectors, WEAK_STEPS, WPROT_STEPS } from './c13/Protectors13'

/* ═══════════════════════════════════════════════════════════════
   ACTO III · CAPÍTULO 13 — WAKANDA Y TALOKAN
   Black Panther: Wakanda Forever, con lo necesario de Civil War,
   Black Panther, Infinity War y Endgame.
   Wakanda: violeta, negro y dorado. Talokan: azul profundo,
   turquesa y verde. Duelo: blanco y dorado. Final: gris y amarillo.
   Piezas reutilizables nuevas: shared/ocean/ (OceanCity Three.js,
   WaterLayer, Sonar) y shared/heroes/LoreArchive.
   Conexiones: LocalStorage doomsday:c13.
   ═══════════════════════════════════════════════════════════════ */

const THEME = 'music/acto-3/c13-tema.mp3'

const c13: Chapter = {
  id: 'c13',
  title: 'Wakanda y Talokan',
  subtitle: 'Black Panther: Wakanda Forever',
  music: THEME,
  scenes: [
    {
      id: 'legado-tchalla',
      label: 'El legado de T’Challa',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'electric', palette: PAL13.wakanda, intensity: 0.28 },
      blocks: [{ type: 'component', component: TChallaLegacy, steps: LEGACY_STEPS }],
      notes: `Introducción emocional: recordamos quién fue T’Challa antes de hablar de su fallecimiento.
ESPACIO 1 → Civil War: renuncia a la venganza.
ESPACIO 2 → Black Panther: rey, Killmonger y la decisión de abrir Wakanda.
ESPACIO 3 → Infinity War: Wakanda protege a Vision; T’Challa desaparece.
ESPACIO 4 → Endgame: regresa para la batalla final.
ESPACIO 5 → Rey, protector y aliado; compartir los conocimientos de Wakanda.`,
    },
    {
      id: 'luto',
      label: 'Wakanda está de luto',
      layout: 'free',
      transition: 'fade',
      music: null,
      atmosphere: { mode: 'embers', palette: PAL13.mourn, intensity: 0.15 },
      blocks: [{ type: 'component', component: WakandaMourns, steps: MOURN_STEPS }],
      notes: `Escena de duelo, sin música ni interacciones. Habla despacio.
0 · T’Challa enfermo; Shuri intenta sintetizar la hierba en forma de corazón y no llega a tiempo.
ESPACIO 1 → Fallece. La procesión vestida de blanco. Nota al pie: el personaje frente al actor Chadwick Boseman (fallecido en 2020; la película es también un homenaje).
ESPACIO 2 a 5 → Un rey. Un héroe. Un hermano. Un legado. Deja silencios.`,
    },
    {
      id: 'mundo-quiere-vibranium',
      label: 'El mundo quiere vibranium',
      layout: 'free',
      transition: 'slide',
      music: THEME,
      atmosphere: { mode: 'electric', palette: PAL13.intel, intensity: 0.25 },
      blocks: [{ type: 'component', component: WorldWantsVibranium, steps: PRESSURE_STEPS }],
      notes: `0 · Red de inteligencia conceptual y la reina Ramonda.
ESPACIO 1 → Importancia estratégica del vibranium e intentos de conseguirlo (ONU, mercenarios).
ESPACIO 2 → Ramonda se niega; las Dora Milaje detienen a los mercenarios.
ESPACIO 3 → INTERACCIÓN: comparación vibranium / adamantium recuperada del Capítulo 12.`,
    },
    {
      id: 'explora-wakanda',
      label: 'Explora Wakanda',
      layout: 'free',
      transition: 'zoom',
      atmosphere: { mode: 'electric', palette: PAL13.wakanda, intensity: 0.3 },
      blocks: [{ type: 'component', component: ExploreWakanda, steps: EXPLORE_W_STEPS }],
      notes: `INTERACCIÓN: mapa holográfico. Cada punto acerca la cámara y abre su ficha: ciudad, laboratorio de Shuri, palacio, Jabari, centro tecnológico, Dora Milaje. "Vista general" vuelve atrás. Se guarda lo consultado.
ESPACIO 1 → Aviso: mapa conceptual, no cartografía oficial.`,
    },
    {
      id: 'amenaza-oceano',
      label: 'Una amenaza bajo el océano',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'cosmic', palette: PAL13.ocean, intensity: 0.2 },
      blocks: [{ type: 'component', component: OceanThreat, steps: THREAT_STEPS }],
      notes: `0 · La expedición con la máquina que detecta vibranium.
ESPACIO 1 → Lo encuentra: podría revelar otra civilización.
ESPACIO 2 → Descenso: la luz se apaga poco a poco. Aparece el sonar.
ESPACIO 3 → Contactos en el sonar.
ESPACIO 4 → Señales desconocidas y siluetas de guerreros submarinos.
ESPACIO 5 → TALOKAN.`,
    },
    {
      id: 'namor',
      label: 'Namor',
      layout: 'free',
      transition: 'zoom',
      atmosphere: { mode: 'cosmic', palette: PAL13.talokan, intensity: 0.25 },
      blocks: [{ type: 'component', component: NamorFile, steps: NAMOR_STEPS }],
      notes: `0 · Namor, K’uk’ulkan para su pueblo.
ESPACIO 1 → INTERACCIÓN: expediente con 8 rasgos (gobernante, siglos, mutante, respira en ambos medios, fuerza, vuelo, longevidad, su prioridad).
ESPACIO 2 → Se identifica como mutante: referencia guardada para el Capítulo 15. NO pertenece oficialmente a los X-Men.`,
    },
    {
      id: 'origen-talokan',
      label: 'El origen de Talokan',
      layout: 'free',
      transition: 'slide',
      atmosphere: { mode: 'cosmic', palette: PAL13.ocean, intensity: 0.22 },
      blocks: [{ type: 'component', component: TalokanOrigin, steps: ORIGIN_STEPS }],
      notes: `Relato de Namor, una línea temporal del siglo XVI a la actualidad (un hito por ESPACIO):
enfermedad y colonización → la planta → la vida bajo el mar → el nacimiento de Namor → "el niño sin amor" → un secreto que proteger.
ESPACIO 6 → Talokan (MCU) no es la Atlantis de los cómics.`,
    },
    {
      id: 'explora-talokan',
      label: 'Explora Talokan',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'cosmic', palette: PAL13.abyss, intensity: 0.08 },
      blocks: [{ type: 'component', component: ExploreTalokan, steps: EXPLORE_T_STEPS }],
      notes: `Ciudad submarina en 3D (diseño propio). La cámara desciende y revela la ciudad.
INTERACCIÓN: zonas conceptuales (ciudad, arquitectura, vida del pueblo, vibranium, defensa); arrastrar para girar. Se guarda lo explorado.
ESPACIO 1 → Aviso: zonas conceptuales, no ubicaciones oficiales. Talokan tiene cultura y tecnología propias.`,
    },
    {
      id: 'dos-civilizaciones',
      label: 'Dos civilizaciones ocultas',
      layout: 'free',
      transition: 'slide',
      atmosphere: { mode: 'cosmic', palette: PAL13.intel, intensity: 0.22 },
      blocks: [{ type: 'component', component: TwoCivilizations, steps: CIVS_STEPS }],
      notes: `INTERACCIÓN: alterna Wakanda / Talokan (arriba a la derecha) y toca filas de la comparación: historia, cultura, gobernantes, protectores, vibranium, tecnología, ejército y relación con el exterior.
ESPACIO 1 → Ambos protegen su independencia y su vibranium; su visión del exterior los enfrenta.`,
    },
    {
      id: 'riri',
      label: 'Riri Williams',
      layout: 'free',
      transition: 'zoom',
      atmosphere: { mode: 'electric', palette: PAL13.riri, intensity: 0.25 },
      blocks: [{ type: 'component', component: RiriWilliams, steps: RIRI_STEPS }],
      notes: `0 · Joven inventora del MIT.
ESPACIO 1 → Su detector de vibranium; Namor la considera una amenaza.
ESPACIO 2 → INTERACCIÓN: ensamblaje de armadura pieza a pieza (esquema propio) y diferencia con Tony Stark.
ESPACIO 3 → Expediente registrado. No es la sucesora oficial de Tony ni una Avenger confirmada.`,
    },
    {
      id: 'propuesta',
      label: 'Una propuesta peligrosa',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'cosmic', palette: PAL13.talokan, intensity: 0.22 },
      blocks: [{ type: 'component', component: DangerousProposal, steps: PROPOSAL_STEPS }],
      notes: `0 · Namor entra en Wakanda y exige encontrar a la científica.
ESPACIO 1 → Shuri en Talokan; la propuesta de alianza contra la superficie.
ESPACIO 2 → Las motivaciones de Namor y de Shuri.
ESPACIO 3 → INTERACCIÓN de reflexión: Fio marca los argumentos que entiende (de ambos lados). Sin respuestas correctas; se guarda.`,
    },
    {
      id: 'guerra',
      label: 'La guerra entre Wakanda y Talokan',
      layout: 'free',
      transition: 'fade',
      music: null,
      atmosphere: { mode: 'cosmic', palette: PAL13.ocean, intensity: 0.3 },
      blocks: [{ type: 'component', component: KingdomsWar, steps: WAR_STEPS }],
      notes: `Escena emocional, sin música ni interacciones.
0 · El rescate de Nakia y la muerte de un guerrero talokanil.
ESPACIO 1 → El ataque: agua y escudos violetas.
ESPACIO 2 → Las consecuencias para la población.
ESPACIO 3 → Ramonda salva a Riri y pierde la vida. Silencio.
ESPACIO 4 → Su expediente actualizado.`,
    },
    {
      id: 'shuri-lo-ha-perdido-todo',
      label: 'Shuri lo ha perdido todo',
      layout: 'free',
      transition: 'fade',
      music: null,
      atmosphere: { mode: 'embers', palette: PAL13.mourn, intensity: 0.15 },
      blocks: [{ type: 'component', component: ShuriLost, steps: LOST_STEPS }],
      notes: `Recuerdos, uno por ESPACIO: su hermano, su madre, su frustración.
ESPACIO 3 → El dolor se convierte en deseo de venganza (los recuerdos se apagan).
ESPACIO 4 → Paralelismo con Wanda (Capítulo 07), sin igualar sus historias ni sus poderes.`,
    },
    {
      id: 'hierba-corazon',
      label: 'La hierba en forma de corazón',
      layout: 'free',
      transition: 'zoom',
      music: THEME,
      atmosphere: { mode: 'electric', palette: PAL13.wakanda, intensity: 0.25 },
      blocks: [{ type: 'component', component: HeartHerb, steps: HERB_STEPS }],
      notes: `0 · Shuri combina su ciencia con la planta del brazalete de Namor. Es ciencia ficción.
ESPACIO 1 → INTERACCIÓN de laboratorio en 5 fases: análisis, simulación genética ficticia, energía de vibranium, crecimiento y activación.
ESPACIO 2 → Shuri toma la hierba y obtiene las capacidades de Black Panther.`,
    },
    {
      id: 'plano-ancestral',
      label: 'El plano ancestral',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'embers', palette: PAL13.fire, intensity: 0.35 },
      blocks: [{ type: 'component', component: AncestralPlane, steps: PLANE_STEPS }],
      notes: `Fuego y oscuridad.
0 · Esperaba a su madre; aparece Killmonger.
ESPACIO 1 → Quién era Killmonger (Black Panther).
ESPACIO 2 → Venganza, justicia, responsabilidad y protección de Wakanda.
ESPACIO 3 → Killmonger la empuja a la venganza (relato de un personaje).
ESPACIO 4 → ¿Qué clase de protectora quiere ser?`,
    },
    {
      id: 'nueva-black-panther',
      label: 'La nueva Black Panther',
      layout: 'free',
      transition: 'flash',
      atmosphere: { mode: 'electric', palette: PAL13.wakanda, intensity: 0.4 },
      blocks: [{ type: 'component', component: NewPanther, steps: SUIT_STEPS }],
      notes: `Una de las escenas grandes del capítulo.
0 · Nanotecnología: las partículas forman máscara, garras y armadura.
ESPACIO 1 → Energía de vibranium y símbolo. "SHURI. BLACK PANTHER."
ESPACIO 2 → INTERACCIÓN: inspección del traje (tocar cada parte).
ESPACIO 3 → Comparación con T’Challa: Shuri une ciencia y legado.`,
    },
    {
      id: 'protectores-wakanda',
      label: 'Los protectores de Wakanda',
      layout: 'free',
      transition: 'slide',
      atmosphere: { mode: 'electric', palette: PAL13.wakanda, intensity: 0.25 },
      blocks: [{ type: 'component', component: WakandaProtectors, steps: WPROT_STEPS }],
      notes: `INTERACCIÓN: expedientes de Shuri, M’Baku, Okoye, Nakia, Ayo, Aneka y Riri (y modo comparar).
ESPACIO 1 → Los Midnight Angels (Okoye y Aneka). No es el reparto de Doomsday.`,
    },
    {
      id: 'protectores-talokan',
      label: 'Los protectores de Talokan',
      layout: 'free',
      transition: 'slide',
      atmosphere: { mode: 'cosmic', palette: PAL13.talokan, intensity: 0.2 },
      blocks: [{ type: 'component', component: TalokanProtectors, steps: TPROT_STEPS }],
      notes: `INTERACCIÓN: expedientes de Namor, Namora y Attuma.
ESPACIO 1 → INTERACCIÓN: guerreros de Talokan frente a Dora Milaje y Midnight Angels.`,
    },
    {
      id: 'debilidad-namor',
      label: 'La debilidad de Namor',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'cosmic', palette: PAL13.ocean, intensity: 0.22 },
      blocks: [{ type: 'component', component: NamorWeakness, steps: WEAK_STEPS }],
      notes: `0 · Shuri descubre que Namor necesita hidratarse para mantener todas sus capacidades.
ESPACIO 1 → INTERACCIÓN: bajo el agua / húmedo / seco. Niveles CONCEPTUALES, sin cifras oficiales.
ESPACIO 2 → La estrategia: alejarlo del agua.`,
    },
    {
      id: 'enfrentamiento-final',
      label: 'El enfrentamiento final',
      layout: 'free',
      transition: 'zoom',
      atmosphere: { mode: 'cosmic', palette: PAL13.ocean, intensity: 0.3 },
      blocks: [{ type: 'component', component: FinalBattle, steps: BATTLE_STEPS }],
      notes: `0 · La batalla en el mar.
ESPACIO 1 → Shuri aleja a Namor del agua: la nave cae en un lugar seco.
ESPACIO 2 → El combate.
ESPACIO 3 → Baja la intensidad: puede matarlo, recuerda a su madre y le perdona la vida. Namor se rinde.
ESPACIO 4 → Su decisión detiene la guerra.`,
    },
    {
      id: 'decision-protectora',
      label: 'La decisión de una protectora',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'embers', palette: PAL13.mourn, intensity: 0.15 },
      blocks: [{ type: 'component', component: ProtectorChoice, steps: CHOICE_STEPS }],
      notes: `Reflexión, como las decisiones de Civil War y Loki.
ESPACIO 1 → INTERACCIÓN: Venganza o Paz, con sus posibles consecuencias. Se guarda.
ESPACIO 2 → En la película Shuri elige la paz. La elección de Fio no cambia la película.`,
    },
    {
      id: 'wakanda-talokan',
      label: 'Wakanda y Talokan',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'cosmic', palette: PAL13.intel, intensity: 0.25 },
      blocks: [{ type: 'component', component: TwoRealms, steps: REALMS_STEPS }],
      notes: `0 · Los dos reinos se conectan: Namor acepta detener el conflicto y hay un acuerdo.
ESPACIO 1 → La visión estratégica de Namor (le responde a Attuma). No es amistad absoluta ni alianza incondicional.
ESPACIO 2 → Recuperamos lo explorado en los mapas de ambos reinos.
ESPACIO 3 → Dos civilizaciones. Un recurso extraordinario. Un acuerdo frágil.`,
    },
    {
      id: 'futuro-wakanda',
      label: 'El futuro de Wakanda',
      layout: 'free',
      transition: 'slide',
      atmosphere: { mode: 'electric', palette: PAL13.wakanda, intensity: 0.25 },
      blocks: [{ type: 'component', component: WakandaFuture, steps: FUTURE_STEPS }],
      notes: `0 · M’Baku reclama el trono durante la ceremonia. Gobernante ≠ Black Panther (no afirmamos que Shuri ocupe ambos cargos).
ESPACIO 1 → Estado de cada personaje (incluye a Everett Ross, detenido por Valentina).
ESPACIO 2 → Riri vuelve a Estados Unidos; su historia sigue en Ironheart.`,
    },
    {
      id: 'hijo-tchalla',
      label: 'El hijo de T’Challa',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'embers', palette: PAL13.mourn, intensity: 0.2 },
      blocks: [{ type: 'component', component: TChallaSon, steps: SON_STEPS }],
      notes: `Escena de mitad de créditos.
0 · Shuri visita a Nakia en Haití.
ESPACIO 1 → Toussaint, hijo de T’Challa; su nombre wakandiano es T’Challa.
ESPACIO 2 → La línea temporal del comienzo, ahora con él.
ESPACIO 3 → EL LEGADO CONTINÚA.
ESPACIO 4 → No sabemos si será Black Panther ni si aparecerá en Doomsday.`,
    },
    {
      id: 'archivo-civilizaciones',
      label: 'Archivo de civilizaciones',
      layout: 'free',
      transition: 'slide',
      atmosphere: { mode: 'cosmic', palette: PAL13.intel, intensity: 0.2 },
      blocks: [{ type: 'component', component: CivArchive }],
      notes: `INTERACCIÓN: Wakanda, Talokan, vibranium y siete personajes, con contexto y última situación.
En Namor: la conexión mutante para el Capítulo 15 y la aclaración sobre Doctor Doom en los cómics (no ha ocurrido en el MCU).`,
    },
    {
      id: 'evaluacion',
      label: 'Evaluación',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'electric', palette: PAL13.wakanda, intensity: 0.2 },
      blocks: [{ type: 'component', component: Exam13 }],
      notes: `Nueve actividades (test, ordenar y clasificar). ESPACIO sin respuesta = omitir.
Al terminar: logro "Guardiana de los dos reinos" y puntuación c13-reinos.`,
    },
    {
      id: 'equipo-inesperado',
      label: 'Un equipo inesperado',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'electric', palette: PAL13.wakanda, intensity: 0.25 },
      blocks: [{ type: 'component', component: UnexpectedTeam, steps: TEAM_STEPS }],
      notes: `El capítulo queda completado al entrar.
0 · Héroes disponibles en Tierra-616.
ESPACIO 1 → Luz gris y amarilla: archivos clasificados de Yelena, Bucky, Red Guardian, U.S. Agent, Ghost, Taskmaster y Valentina.
ESPACIO 2 → PROYECTO SENTRY · ESTADO: CLASIFICADO.
ESPACIO 3 → "No todos los héroes comienzan siendo héroes."
ESPACIO 4 → Capítulo 14 — Los nuevos Avengers (no desarrollado). No cuentes nada de Thunderbolts todavía.`,
    },
  ],
}

export default c13
