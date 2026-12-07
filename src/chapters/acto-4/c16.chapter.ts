import type { Chapter } from '../../types/presentation'
import { BAXTER_STEPS, BaxterBuilding, FOUNDATION_STEPS, FutureFoundation, LIFE_STEPS, NewLife } from './c16/Baxter16'
import { ARRIVAL_STEPS, BATTLE_STEPS, BattleFor828, FranklinPower, GalactusArrives, POWER_STEPS, SACRIFICE_STEPS, SurferSacrifice, WHY_STEPS, WhyFranklin } from './c16/Battle16'
import { FAIL_STEPS, MoveTheEarth, PLAN_STEPS, PlanFails, SHALLA_STEPS, ShallaBalStory } from './c16/Bridge16'
import { Galactus, GALACTUS_STEPS, GalactusScale, JOURNEY_STEPS, SCALE_STEPS, SIGNAL16_STEPS, SignalFromSpace, SilverSurfer, SpaceJourney, SURFER_STEPS } from './c16/Cosmic16'
import { PAL16 } from './c16/data16'
import { DOOM16_STEPS, DoomAppears, FourShip, FourYearsLater, LATER16_STEPS, SHIP_STEPS } from './c16/Doom16'
import { BEN_STEPS, BenGrimm, FAMILY_STEPS, FamilyNotTeam, JOHNNY_STEPS, JohnnyStorm, REED_STEPS, ReedRichards, SUE_STEPS, SueStorm } from './c16/Family16'
import { ACT4_STEPS, ActFourComplete, ActFourExam, ARCHIVE16_STEPS, CharacterArchive16, DOOM_ARRIVES_STEPS, DoomHasArrived, Exam16, RealityFiles, REALITIES16_STEPS } from './c16/Finale16'
import { BIRTH_STEPS, DIVIDED_STEPS, DividedWorld, FranklinBirth, GalactusWantsFranklin, INTEREST_STEPS } from './c16/Franklin16'
import { Earth828, EARTH_STEPS, MISSION_STEPS, TheMission } from './c16/Opening16'

/* ═══════════════════════════════════════════════════════════════
   ACTO IV · CAPÍTULO 16 — LOS CUATRO FANTÁSTICOS
   The Fantastic Four: First Steps (2025). Cierra el Acto IV y
   prepara la llegada de Doctor Doom (sin desarrollar el Acto V).
   Retrofuturismo de los años 60 (azul celeste, blanco, crema,
   plateado, naranja suave) → oscuridad cósmica (Galactus) →
   verde metálico (Doom).
   Piezas reutilizables nuevas: shared/bridges/PlanetaryBridgeSimulator,
   shared/multiverse/RealityArchive (+ RealityMap).
   Conexiones: LocalStorage doomsday:c16.
   ═══════════════════════════════════════════════════════════════ */

const THEME = 'music/acto-4/c16-tema.mp3'
const COSMIC = 'music/acto-4/c16-galactus.mp3'

const c16: Chapter = {
  id: 'c16',
  title: 'Los Cuatro Fantásticos',
  subtitle: 'The Fantastic Four: First Steps',
  music: THEME,
  scenes: [
    {
      id: 'tierra-828',
      label: 'Bienvenidos a Tierra-828',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'cosmic', palette: PAL16.cosmic, intensity: 0.28 },
      blocks: [{ type: 'component', component: Earth828, steps: EARTH_STEPS }],
      notes: `0 · El árbol multiversal (MultiverseTree). La cámara se aleja de la realidad de los X-Men.
ESPACIO 1 → Una nueva ramificación: Tierra-828 (posición conceptual).
ESPACIO 2 → "TIERRA-828 · UN MUNDO DIFERENTE · UNA FAMILIA EXTRAORDINARIA".
ESPACIO 3 → Nueva York retrofuturista (ilustración propia; si existe images/acto-4/c16/tierra-828.jpg se usa esa imagen).
ESPACIO 4 → Ficha: es una realidad distinta de Tierra-616 y NO es el mismo equipo de las películas anteriores de los Cuatro Fantásticos.
ESPACIO 5 → Símbolo «4» y título del capítulo.`,
    },
    {
      id: 'la-mision',
      label: 'Una misión que cambió cuatro vidas',
      layout: 'free',
      transition: 'slide',
      atmosphere: { mode: 'cosmic', palette: PAL16.space, intensity: 0.25 },
      blocks: [{ type: 'component', component: TheMission, steps: MISSION_STEPS }],
      notes: `0 · La nave en el espacio.
ESPACIO 1 → La radiación cósmica (representación visual, no ciencia real).
ESPACIO 2 → INTERACCIÓN: cuatro siluetas reaccionan de forma distinta; tocar cada una explica su reacción.
ESPACIO 3 → Aclaración: la película no es de origen; empieza cuando llevan años establecidos (unos cuatro años) y el origen se resume.
ESPACIO 4 → "Así nacieron los Cuatro Fantásticos".`,
    },
    {
      id: 'reed-richards',
      label: 'Reed Richards',
      layout: 'free',
      transition: 'zoom',
      atmosphere: { mode: 'cosmic', palette: PAL16.retro, intensity: 0.15 },
      blocks: [{ type: 'component', component: ReedRichards, steps: REED_STEPS }],
      notes: `0 · Expediente de Reed: inteligencia, ciencia, elasticidad, matrimonio con Sue, papel en el equipo.
ESPACIO 1 → INTERACCIÓN: laboratorio ficticio. Mover el puntero estira el brazo de Reed; los botones abren cada instrumento (se guardan).
ESPACIO 2 → Recuperado del Capítulo 09: Reed de Tierra-838 (Illuminati) frente a Reed de Tierra-828. No son la misma persona.
ESPACIO 3 → Referencia de los cómics: Reed es clave en las historias de Doctor Doom y Secret Wars (sin desarrollarlo).`,
    },
    {
      id: 'sue-storm',
      label: 'Sue Storm',
      layout: 'free',
      transition: 'slide',
      atmosphere: { mode: 'cosmic', palette: PAL16.retro, intensity: 0.15 },
      blocks: [{ type: 'component', component: SueStorm, steps: SUE_STEPS }],
      notes: `0 · Expediente de Sue: invisibilidad, campos de fuerza, liderazgo, diplomacia, relación con Reed y Johnny.
ESPACIO 1 → SIMULACIÓN EDUCATIVA de campos de fuerza: barrera, invisibilidad, proteger a otros, manipular el campo (en este modo el campo sigue al puntero).
ESPACIO 2 → Sue no es "la acompañante de Reed": es una de las integrantes más importantes.`,
    },
    {
      id: 'johnny-storm',
      label: 'Johnny Storm',
      layout: 'free',
      transition: 'slide',
      atmosphere: { mode: 'embers', palette: PAL16.warm, intensity: 0.2 },
      blocks: [{ type: 'component', component: JohnnyStorm, steps: JOHNNY_STEPS }],
      notes: `0 · Expediente de Johnny: fuego, vuelo, personalidad, relación con Sue, curiosidad por señales y lenguajes.
ESPACIO 1 → SIMULACIÓN: partículas de fuego; mover el puntero para volar, tocar para una llamarada.
ESPACIO 2 → Recuperado del Capítulo 11: el Johnny de Chris Evans (Deadpool & Wolverine) es OTRA persona.`,
    },
    {
      id: 'ben-grimm',
      label: 'Ben Grimm',
      layout: 'free',
      transition: 'slide',
      atmosphere: { mode: 'cosmic', palette: PAL16.warm, intensity: 0.12 },
      blocks: [{ type: 'component', component: BenGrimm, steps: BEN_STEPS }],
      notes: `0 · Expediente de Ben: amistad con Reed, la misión, transformación permanente, fuerza, personalidad.
ESPACIO 1 → La transformación con fragmentos de roca.
ESPACIO 2 → "Sigue siendo Ben": conserva su identidad.
ESPACIO 3 → No es solo "el fuerte".`,
    },
    {
      id: 'una-familia',
      label: 'Una familia, no solamente un equipo',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'cosmic', palette: PAL16.warm, intensity: 0.2 },
      blocks: [{ type: 'component', component: FamilyNotTeam, steps: FAMILY_STEPS }],
      notes: `0 · Composición de los cuatro.
ESPACIO 1 → INTERACCIÓN: relaciones (matrimonio, hermanos, amigos de muchos años, familia y exploradores).
ESPACIO 2 → Comparación con los Avengers.
ESPACIO 3 → "CUATRO EXPLORADORES. CUATRO PODERES. UNA FAMILIA."`,
    },
    {
      id: 'edificio-baxter',
      label: 'El Edificio Baxter',
      layout: 'free',
      transition: 'zoom',
      atmosphere: { mode: 'cosmic', palette: PAL16.retro, intensity: 0.12 },
      blocks: [{ type: 'component', component: BaxterBuilding, steps: BAXTER_STEPS }],
      notes: `0 · El edificio en plano (distribución CONCEPTUAL, no oficial).
ESPACIO 1 → INTERACCIÓN: laboratorio de Reed, centro de operaciones, hangar, área de investigación y espacios familiares.
ESPACIO 2 → H.E.R.B.I.E. (diseño propio del robot) y pequeñas tareas del laboratorio (respuestas simuladas).`,
    },
    {
      id: 'fundacion-futuro',
      label: 'La Fundación Futuro',
      layout: 'free',
      transition: 'slide',
      atmosphere: { mode: 'cosmic', palette: PAL16.warm, intensity: 0.15 },
      blocks: [{ type: 'component', component: FutureFoundation, steps: FOUNDATION_STEPS }],
      notes: `0 · Televisores antiguos apagados.
ESPACIO 1 → INTERACCIÓN: sintonizar canales (ciencia, exploración, cooperación, protección, tecnología). Emisiones ficticias.
ESPACIO 2 → Mole Man y Subterranea (contexto, su papel vuelve más adelante).
ESPACIO 3 → Aclaración: no se atribuyen a la película acontecimientos que no aparecen en ella.`,
    },
    {
      id: 'nueva-vida',
      label: 'Una nueva vida',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'cosmic', palette: PAL16.retro, intensity: 0.12 },
      blocks: [{ type: 'component', component: NewLife, steps: LIFE_STEPS }],
      notes: `Escena cálida; habla despacio.
0 · Instrumentos del laboratorio.
ESPACIO 1 → La luz se vuelve cálida: Reed y Sue esperan un hijo.
ESPACIO 2 → Franklin Richards.
ESPACIO 3 → Cambian las prioridades. No se revelan todavía sus capacidades.`,
    },
    {
      id: 'senal-espacio',
      label: 'Una señal desde el espacio',
      layout: 'free',
      transition: 'fade',
      music: COSMIC,
      atmosphere: { mode: 'cosmic', palette: PAL16.warm, intensity: 0.12 },
      blocks: [{ type: 'component', component: SignalFromSpace, steps: SIGNAL16_STEPS }],
      notes: `Cambia la música (amenaza cósmica, opcional).
0 · La ciudad al atardecer.
ESPACIO 1 → Transición al espacio exterior.
ESPACIO 2 → Llega Silver Surfer (figura original plateada; si existe images/acto-4/c16/silver-surfer.jpg se usa).
ESPACIO 3 → Anuncia que la Tierra ha sido seleccionada por Galactus.
ESPACIO 4 → "LA TIERRA HA SIDO ELEGIDA".`,
    },
    {
      id: 'silver-surfer',
      label: 'Silver Surfer',
      layout: 'free',
      transition: 'slide',
      atmosphere: { mode: 'cosmic', palette: PAL16.surfer, intensity: 0.3 },
      blocks: [{ type: 'component', component: SilverSurfer, steps: SURFER_STEPS }],
      notes: `0 · Shalla-Bal: heraldo, tabla, poder cósmico, anuncia a Galactus, vinculada a su mundo natal.
ESPACIO 1 → INTERACCIÓN: navegación sobre la tabla plateada (puntero: virar y acelerar).
ESPACIO 2 → No es Norrin Radd (cómics y película de 2007).
ESPACIO 3 → Su historia completa llega en la escena 21.`,
    },
    {
      id: 'galactus',
      label: 'Galactus',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'cosmic', palette: PAL16.galactus, intensity: 0.2 },
      blocks: [{ type: 'component', component: Galactus, steps: GALACTUS_STEPS }],
      notes: `Una de las revelaciones más importantes: ve despacio.
0 · Una estructura espacial enorme.
ESPACIO 1 → La silueta (forma original de la presentación).
ESPACIO 2 → La armadura.
ESPACIO 3 → El casco y el nombre.
ESPACIO 4 → Entidad cósmica que consume mundos; Silver Surfer es su heraldo.
ESPACIO 5 → Diferencia con Thanos. No se inventa su origen.`,
    },
    {
      id: 'escala-galactus',
      label: 'La escala de Galactus',
      layout: 'free',
      transition: 'zoom',
      atmosphere: { mode: 'cosmic', palette: PAL16.galactus, intensity: 0.2 },
      blocks: [{ type: 'component', component: GalactusScale, steps: SCALE_STEPS }],
      notes: `0 · INTERACCIÓN: persona → edificio → nave → Galactus → planeta (botones o deslizador de escala de cámara).
ESPACIO 1 → Aclaración: representación ilustrativa, sin medidas oficiales.`,
    },
    {
      id: 'viaje-espacial',
      label: 'El viaje espacial',
      layout: 'free',
      transition: 'slide',
      atmosphere: { mode: 'cosmic', palette: PAL16.space, intensity: 0.25 },
      blocks: [{ type: 'component', component: SpaceJourney, steps: JOURNEY_STEPS }],
      notes: `0 · INTERACCIÓN: consola retro. Cinco etapas del viaje (los indicadores cambian; valores ilustrativos).
ESPACIO 1 → Viajan para encontrarse con Galactus e intentar salvar su planeta.
ESPACIO 2 → Descubrimiento y peligro.`,
    },
    {
      id: 'interes-franklin',
      label: 'El interés de Galactus por Franklin',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'cosmic', palette: PAL16.galactus, intensity: 0.15 },
      blocks: [{ type: 'component', component: GalactusWantsFranklin, steps: INTEREST_STEPS }],
      notes: `Escena delicada: NO se pregunta a Fio qué haría.
0 · La inmensidad de Galactus frente a una pequeña luz (Franklin).
ESPACIO 1 → Propone perdonar a la Tierra a cambio de Franklin.
ESPACIO 2 → El dilema, explicado (no es una elección para la audiencia).
ESPACIO 3 → La familia se niega.`,
    },
    {
      id: 'nacimiento-franklin',
      label: 'El nacimiento de Franklin',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'cosmic', palette: PAL16.alert, intensity: 0.3 },
      blocks: [{ type: 'component', component: FranklinBirth, steps: BIRTH_STEPS }],
      notes: `0 · La huida por el espacio.
ESPACIO 1 → Persecución de Silver Surfer.
ESPACIO 2 → Cooperación familiar.
ESPACIO 3 → Baja la intensidad: Franklin nace durante el regreso.
ESPACIO 4 → "FRANKLIN RICHARDS · UNA NUEVA VIDA · UN PODER DESCONOCIDO".`,
    },
    {
      id: 'mundo-dividido',
      label: 'Un mundo dividido',
      layout: 'free',
      transition: 'slide',
      music: THEME,
      atmosphere: { mode: 'cosmic', palette: PAL16.alert, intensity: 0.15 },
      blocks: [{ type: 'component', component: DividedWorld, steps: DIVIDED_STEPS }],
      notes: `0 · El mundo conoce la exigencia de Galactus (mapa internacional ilustrativo).
ESPACIO 1 → INTERACCIÓN: canales de televisión (noticia, miedo, presión, Sue).
ESPACIO 2 → Presión sobre la familia.
ESPACIO 3 → Sue habla a la población y defiende otra solución.`,
    },
    {
      id: 'trasladar-tierra',
      label: 'El proyecto para trasladar la Tierra',
      layout: 'free',
      transition: 'zoom',
      atmosphere: { mode: 'cosmic', palette: PAL16.bridge, intensity: 0.22 },
      blocks: [{ type: 'component', component: MoveTheEarth, steps: PLAN_STEPS }],
      notes: `Todo el simulador es EDUCATIVO: instalaciones, energía y resultados son ficticios.
0 · El plan de Reed (puentes de teletransportación). No es America Chavez; no se afirma que el destino fuera otro universo.
ESPACIO 1 → INTERACCIÓN: PlanetaryBridgeSimulator. Tocar instalaciones (lista o globo), "Activar instalación", "Activar todas", "Vista orbital". Arrastrar para girar.
ESPACIO 2 → Activación progresiva automática y vista orbital.
ESPACIO 3 → Simulación conceptual de traslado (resultado HIPOTÉTICO).`,
    },
    {
      id: 'plan-fracasa',
      label: 'El plan fracasa',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'cosmic', palette: PAL16.alert, intensity: 0.25 },
      blocks: [{ type: 'component', component: PlanFails, steps: FAIL_STEPS }],
      notes: `0 · Silver Surfer interfiere (onda roja).
ESPACIO 1 → Las instalaciones pierden la conexión una a una (alertas).
ESPACIO 2 → Trasladar la Tierra deja de ser viable.
ESPACIO 3 → El último puente (★, ubicación conceptual): base del siguiente plan.
ESPACIO 4 → Hipótesis de la simulación vs. lo que ocurre en la película.`,
    },
    {
      id: 'shalla-bal',
      label: 'La historia de Shalla-Bal',
      layout: 'free',
      transition: 'slide',
      atmosphere: { mode: 'cosmic', palette: PAL16.surfer, intensity: 0.2 },
      blocks: [{ type: 'component', component: ShallaBalStory, steps: SHALLA_STEPS }],
      notes: `0 · Johnny analiza las señales de Silver Surfer.
ESPACIO 1 → INTERACCIÓN: traducir cuatro símbolos (gráficos originales, no un idioma oficial).
ESPACIO 2 → Shalla-Bal, Zenn-La y su acuerdo con Galactus para proteger su planeta.
ESPACIO 3 → Johnny comprende sus motivaciones y su sufrimiento.`,
    },
    {
      id: 'llegada-galactus',
      label: 'La llegada de Galactus',
      layout: 'free',
      transition: 'fade',
      music: COSMIC,
      atmosphere: { mode: 'cosmic', palette: PAL16.warm, intensity: 0.12 },
      blocks: [{ type: 'component', component: GalactusArrives, steps: ARRIVAL_STEPS }],
      notes: `0 · La ciudad.
ESPACIO 1 → Galactus llega: cambio de luz, silueta enorme, vibración moderada, movimiento de cámara.
ESPACIO 2 → Sombras sobre los edificios.
ESPACIO 3 → Evacuación y protección de la población.
ESPACIO 4 → El último plan: atraerlo hacia el puente restante usando su interés por Franklin.`,
    },
    {
      id: 'batalla-828',
      label: 'La batalla por Tierra-828',
      layout: 'free',
      transition: 'zoom',
      atmosphere: { mode: 'cosmic', palette: PAL16.galactus, intensity: 0.35, energy: 0.3 },
      blocks: [{ type: 'component', component: BattleFor828, steps: BATTLE_STEPS }],
      notes: `0 · Composición: los cuatro frente a Galactus.
ESPACIO 1 → CONSULTA: tocar a cada integrante para ver su aportación (Reed, Ben, Johnny, Sue). No es un videojuego.
ESPACIO 2 → La cooperación.`,
    },
    {
      id: 'sacrificio-surfer',
      label: 'El sacrificio de Silver Surfer',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'cosmic', palette: PAL16.galactus, intensity: 0.3 },
      blocks: [{ type: 'component', component: SurferSacrifice, steps: SACRIFICE_STEPS }],
      notes: `0 · Sue empuja a Galactus hacia el puente con su campo de fuerza.
ESPACIO 1 → Johnny dispuesto a intervenir aunque le cueste la vida.
ESPACIO 2 → Shalla-Bal empuja a Galactus a través del portal y desaparece con él.
ESPACIO 3 → Transición de energía plateada y azul.
ESPACIO 4 → Galactus es apartado de la Tierra. No se afirma que haya muerto ni el destino de Shalla-Bal.`,
    },
    {
      id: 'poder-franklin',
      label: 'El poder de Franklin Richards',
      layout: 'free',
      transition: 'fade',
      music: null,
      atmosphere: { mode: 'cosmic', palette: PAL16.surfer, intensity: 0.05 },
      blocks: [{ type: 'component', component: FranklinPower, steps: POWER_STEPS }],
      notes: `La escena emocional más importante. Sin música; ve muy despacio.
0 · Sue, aparentemente sin vida tras usar sus poderes al límite.
ESPACIO 1 → Reed acerca a Franklin.
ESPACIO 2 → Luz cálida y energía sutil.
ESPACIO 3 → Franklin le devuelve la vida a Sue (constantes vitales).
ESPACIO 4 → La familia.
ESPACIO 5 → Expediente: CONFIRMADO EN EL MCU / REFERENCIA DE LOS CÓMICS. No es omnipotente; sin niveles de poder.`,
    },
    {
      id: 'por-que-franklin',
      label: '¿Por qué Franklin podría ser importante?',
      layout: 'free',
      transition: 'fade',
      music: THEME,
      atmosphere: { mode: 'cosmic', palette: PAL16.cosmic, intensity: 0.3 },
      blocks: [{ type: 'component', component: WhyFranklin, steps: WHY_STEPS }],
      notes: `0 · Realidades y energía (representación conceptual).
ESPACIO 1 → HECHOS DEL MCU · ANTECEDENTES DE LOS CÓMICS · PREGUNTAS SIN RESPUESTA.
ESPACIO 2 → Por qué es relevante en una saga del multiverso (sin afirmar Battleworld, salvar el multiverso ni incursiones).
ESPACIO 3 → Expediente guardado para los capítulos 17, 19 y 20.`,
    },
    {
      id: 'cuatro-anos-despues',
      label: 'Cuatro años después',
      layout: 'free',
      transition: 'fade',
      music: null,
      atmosphere: { mode: 'embers', palette: PAL16.warm, intensity: 0.08 },
      blocks: [{ type: 'component', component: FourYearsLater, steps: LATER16_STEPS }],
      notes: `Escena de mitad de créditos. Sin música; sonido ambiente opcional (sfx/c16/habitacion-ambiente.mp3).
0 · "CUATRO AÑOS DESPUÉS".
ESPACIO 1 → Habitación del Edificio Baxter; Franklin es un niño pequeño.
ESPACIO 2 → Sue se aleja a buscar otro libro.
ESPACIO 3 → Baja la luz.
ESPACIO 4 → Una silueta desconocida junto a Franklin.`,
    },
    {
      id: 'doctor-doom',
      label: 'La primera aparición de Doctor Doom',
      layout: 'free',
      transition: 'fade',
      music: null,
      atmosphere: { mode: 'doom', palette: PAL16.doom, intensity: 0.08 },
      blocks: [{ type: 'component', component: DoomAppears, steps: DOOM16_STEPS }],
      notes: `La revelación más importante del capítulo. Sin diálogos; el rostro no se ve.
0 · Una capa verde.
ESPACIO 1 → Una figura frente a Franklin.
ESPACIO 2 → Una máscara metálica en sus manos (diseño original de la presentación).
ESPACIO 3 → Sue regresa y lo ve.
ESPACIO 4 → "DOCTOR DOOM" (verde oscuro y plateado).
ESPACIO 5 → Aclaraciones: no se lo lleva, no lo controla, no hay historia todavía.
Si existe videos/acto-4/c16/first-steps-mitad-creditos.mp4 aparece el botón "Ver la escena oficial".`,
    },
    {
      id: 'nave-cuatro',
      label: 'La nave de los Cuatro Fantásticos',
      layout: 'free',
      transition: 'zoom',
      music: THEME,
      atmosphere: { mode: 'cosmic', palette: PAL16.cosmic, intensity: 0.25 },
      blocks: [{ type: 'component', component: FourShip, steps: SHIP_STEPS }],
      notes: `0 · Acontecimiento A: Doom junto a Franklin en Tierra-828.
ESPACIO 1 → Acontecimiento B: la nave con el símbolo «4» detectada por los New Avengers (Capítulo 14).
ESPACIO 2 → Mapa: Tierra-828 · · · Tierra-616 (línea discontinua = conexión narrativa pendiente).
ESPACIO 3 → Lo que NO sabemos (no simultáneas, no sabemos cómo ni por qué, 828 no destruida, no huyen de Doom).
ESPACIO 4 → Conexión pendiente registrada.`,
    },
    {
      id: 'archivo-personajes',
      label: 'Archivo de personajes',
      layout: 'free',
      transition: 'slide',
      atmosphere: { mode: 'cosmic', palette: PAL16.retro, intensity: 0.15 },
      blocks: [{ type: 'component', component: CharacterArchive16, steps: ARCHIVE16_STEPS }],
      notes: `0 · INTERACCIÓN: ocho expedientes (Reed, Sue, Johnny, Ben, Franklin, H.E.R.B.I.E., Shalla-Bal, Galactus). Retratos opcionales en images/acto-4/c16/cast/.
ESPACIO 1 → Leyenda: pantalla vs. cómics; ningún expediente afirma la participación en Doomsday.`,
    },
    {
      id: 'archivo-realidades',
      label: 'Archivo de realidades',
      layout: 'free',
      transition: 'zoom',
      atmosphere: { mode: 'cosmic', palette: PAL16.cosmic, intensity: 0.25 },
      blocks: [{ type: 'component', component: RealityFiles, steps: REALITIES16_STEPS }],
      notes: `0 · INTERACCIÓN: Tierra-616, Tierra-828, Tierra-10005, Tierra-838 y la realidad de The Marvels. Pestañas: personajes, acontecimientos y conexiones (confirmada / pendiente).
ESPACIO 1 → Se reutilizará en el Capítulo 20.`,
    },
    {
      id: 'evaluacion-c16',
      label: 'Evaluación del capítulo',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'cosmic', palette: PAL16.retro, intensity: 0.2 },
      blocks: [{ type: 'component', component: Exam16 }],
      notes: `Diez actividades (test, asignar, ordenar). ESPACIO sin respuesta = omitir. Al terminar: logro "Exploradora de Tierra-828" (c16-ff).`,
    },
    {
      id: 'evaluacion-acto4',
      label: 'Evaluación final del Acto IV',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'cosmic', palette: PAL16.cosmic, intensity: 0.2 },
      blocks: [{ type: 'component', component: ActFourExam }],
      notes: `Diez actividades acumulativas (capítulos 15 y 16). Se guarda la puntuación (c16-acto4).`,
    },
    {
      id: 'acto4-completado',
      label: 'Acto IV completado',
      layout: 'free',
      transition: 'zoom',
      atmosphere: { mode: 'cosmic', palette: PAL16.cosmic, intensity: 0.45, energy: 0.3 },
      blocks: [{ type: 'component', component: ActFourComplete, steps: ACT4_STEPS }],
      notes: `El capítulo queda completado al entrar.
0 · "AGENTE FIO · EXPLORACIÓN MULTIVERSAL COMPLETADA".
ESPACIO 1 → Estadísticas reales del Acto IV.
ESPACIO 2 → Logros (desbloquea "Viajera entre universos").
ESPACIO 3 → Mensaje personal y botones: descansar o volver al menú.`,
    },
    {
      id: 'ha-llegado-doom',
      label: 'Ha llegado Doom',
      layout: 'free',
      transition: 'fade',
      music: null,
      atmosphere: { mode: 'cosmic', palette: PAL16.cosmic, intensity: 0.25 },
      blocks: [{ type: 'component', component: DoomHasArrived, steps: DOOM_ARRIVES_STEPS }],
      notes: `Sin música. Pocos elementos de interfaz.
0 · El árbol multiversal y las realidades conocidas.
ESPACIO 1 → Luz verde.
ESPACIO 2 → La interfaz desaparece; una máscara metálica flota en la oscuridad.
ESPACIO 3 → "NO ES THANOS."
ESPACIO 4 → "NO ES KANG."
ESPACIO 5 → "ES DOCTOR DOOM."
ESPACIO 6 → "ACTO V — LA LLEGADA DE DOOMSDAY · CAPÍTULO 17 — DOCTOR DOOM" (aún sin desarrollar).`,
    },
  ],
}

export default c16
