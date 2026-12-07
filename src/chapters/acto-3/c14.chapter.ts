import type { Chapter } from '../../types/presentation'
import { PAL14 } from './c14/data14'
import { ACT3_STEPS, ActThreeComplete, ActThreeConnections, ActThreeExam, BEYOND_STEPS, BeyondEarth616, Exam14, ExtradimensionalSignal, LINKS_STEPS, SIGNAL_STEPS } from './c14/Finale14'
import { ClassifiedFiles, FILES_STEPS, HeroesWithoutPurpose, PURPOSE_STEPS, VAL_STEPS, ValentinaFile, YELENA_STEPS, YelenaBelova } from './c14/Opening14'
import { BIRTH_STEPS, BobFacets, CONTROL_STEPS, ExtraordinaryPower, FACETS_STEPS, POWER_STEPS, SentryBirth, TheVoid, ValentinaLosesControl, VOID_STEPS } from './c14/Sentry14'
import { BOLTS_STEPS, NEWAV_STEPS, NewAvengers, PRESS_STEPS, TEAMS_STEPS, Thunderbolts, TOWER_STEPS, TwoTeams, ValentinaStrategy, Watchtower } from './c14/Team14'
import { ALLIES_STEPS, BOB_STEPS, ESCAPE_STEPS, EscapingTogether, MISSION_STEPS, NoReturnMission, PROJECT_STEPS, ProjectSentry, RedGuardianBucky, WhoIsBob } from './c14/Vault14'
import { INSIDE_STEPS, InsideTheVoid, NewYorkReturns, NewYorkShadows, NY_STEPS, RETURN_STEPS, TOGETHER_STEPS, TogetherAgainstDark, YB_STEPS, YelenaAndBob } from './c14/Void14'

/* ═══════════════════════════════════════════════════════════════
   ACTO III · CAPÍTULO 14 — LOS NUEVOS AVENGERS
   Thunderbolts* (2025), con lo necesario de Black Widow, Hawkeye,
   The Falcon and the Winter Soldier y Ant-Man and the Wasp.
   Cierra el Acto III y conecta con la llegada de los Cuatro
   Fantásticos. Negro, gris industrial y amarillo; dorado (Sentry),
   oscuridad (The Void), azul y plateado (New Avengers).
   Piezas reutilizables nuevas: shared/sentry/ (SentryFacets),
   shared/city/ShadowCity y acto-1/c02/cityMap (mapa de Manhattan).
   Conexiones: LocalStorage doomsday:c14.
   ═══════════════════════════════════════════════════════════════ */

const THEME = 'music/acto-3/c14-tema.mp3'

const c14: Chapter = {
  id: 'c14',
  title: 'Los nuevos Avengers',
  subtitle: 'Thunderbolts*',
  music: THEME,
  scenes: [
    {
      id: 'heroes-sin-proposito',
      label: 'Héroes sin propósito',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'electric', palette: PAL14.ops, intensity: 0.22 },
      blocks: [{ type: 'component', component: HeroesWithoutPurpose, steps: PURPOSE_STEPS }],
      notes: `0 · Expedientes de los Avengers originales.
ESPACIO 1 → Puestos vacantes.
ESPACIO 2 → Archivos clasificados con identidades ocultas: personajes que no encajan en la imagen clásica de un héroe.
ESPACIO 3 → "No todos los héroes tienen un pasado heroico."`,
    },
    {
      id: 'yelena',
      label: 'Yelena Belova',
      layout: 'free',
      transition: 'slide',
      atmosphere: { mode: 'electric', palette: PAL14.ops, intensity: 0.2 },
      blocks: [{ type: 'component', component: YelenaBelova, steps: YELENA_STEPS }],
      notes: `Línea temporal emocional, un hito por ESPACIO: la Habitación Roja, Natasha, la pérdida (Hawkeye), trabajos para Valentina y su sensación de vacío.
ESPACIO 5 → Su historia será clave para entender su conexión con Bob.`,
    },
    {
      id: 'expedientes-clasificados',
      label: 'Los expedientes clasificados',
      layout: 'free',
      transition: 'zoom',
      atmosphere: { mode: 'electric', palette: PAL14.ops, intensity: 0.2 },
      blocks: [{ type: 'component', component: ClassifiedFiles, steps: FILES_STEPS }],
      notes: `INTERACCIÓN: expedientes de Yelena, Bucky, Red Guardian, U.S. Agent, Ghost y Taskmaster (y modo comparar). Se guardan los abiertos.
ESPACIO 1 → El origen de Ghost (Ant-Man and the Wasp).
ESPACIO 2 → Taskmaster no estará en la formación final.`,
    },
    {
      id: 'valentina',
      label: 'Valentina Allegra de Fontaine',
      layout: 'free',
      transition: 'slide',
      atmosphere: { mode: 'electric', palette: PAL14.ops, intensity: 0.2 },
      blocks: [{ type: 'component', component: ValentinaFile, steps: VAL_STEPS }],
      notes: `0 · Valentina (directora de la CIA) y Mel, su asistente.
ESPACIO 1 → INTERACCIÓN: tablero de conexiones (Walker, Yelena, Ghost, Taskmaster, Proyecto Sentry). Toca cada nodo.
ESPACIO 2 → Las investigaciones políticas que amenazan su posición.
ESPACIO 3 → PROYECTO SENTRY · ACCESO RESTRINGIDO.`,
    },
    {
      id: 'mision-sin-retorno',
      label: 'Una misión sin retorno',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'embers', palette: PAL14.vault, intensity: 0.2 },
      blocks: [{ type: 'component', component: NoReturnMission, steps: MISSION_STEPS }],
      notes: `0 · Cuatro agentes, cuatro misiones, un mismo destino.
ESPACIO 1 → El plan de Valentina: borrar pruebas y deshacerse de ellos.
ESPACIO 2 → Descubren que han sido utilizados.
ESPACIO 3 → Ghost mata a Taskmaster (estado actualizado). Sin dramatizarlo ni convertirlo en juego.
ESPACIO 4 → Compuertas y alarmas: la instalación se sella.`,
    },
    {
      id: 'quien-es-bob',
      label: '¿Quién es Bob?',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'embers', palette: PAL14.ops, intensity: 0.12 },
      blocks: [{ type: 'component', component: WhoIsBob, steps: BOB_STEPS }],
      notes: `Expediente incompleto que se va desbloqueando.
0 · Un hombre corriente y desorientado.
ESPACIO 1 → Nombre y situación.
ESPACIO 2 → El Proyecto Sentry.
ESPACIO 3 → Sus problemas personales y su soledad. Sus capacidades siguen clasificadas.`,
    },
    {
      id: 'escapando-juntos',
      label: 'Escapando juntos',
      layout: 'free',
      transition: 'slide',
      atmosphere: { mode: 'embers', palette: PAL14.vault, intensity: 0.2 },
      blocks: [{ type: 'component', component: EscapingTogether, steps: ESCAPE_STEPS }],
      notes: `ESPACIO 1 → INTERACCIÓN: relacionar cada habilidad con quien la aporta (tocar para cambiar) y "Comprobar".
ESPACIO 2 → Nadie puede resolverlo todo solo.`,
    },
    {
      id: 'red-guardian-bucky',
      label: 'Red Guardian y Bucky',
      layout: 'free',
      transition: 'slide',
      atmosphere: { mode: 'electric', palette: PAL14.ops, intensity: 0.2 },
      blocks: [{ type: 'component', component: RedGuardianBucky, steps: ALLIES_STEPS }],
      notes: `0 · Alexei intenta ayudar a Yelena.
ESPACIO 1 → Bucky, congresista, investiga a Valentina.
ESPACIO 2 → Deciden ir contra ella.
ESPACIO 3 → Los expedientes se ordenan hasta formar un equipo.`,
    },
    {
      id: 'proyecto-sentry',
      label: 'El Proyecto Sentry',
      layout: 'free',
      transition: 'zoom',
      atmosphere: { mode: 'embers', palette: PAL14.sentry, intensity: 0.18 },
      blocks: [{ type: 'component', component: ProjectSentry, steps: PROJECT_STEPS }],
      notes: `Interfaz de investigación ficticia (sin fórmulas ni mediciones).
ESPACIO 1 → El objetivo del proyecto.
ESPACIO 2 → Bob fue uno de los sujetos.
ESPACIO 3 → Valentina quiere usar sus poderes para reforzar su posición.`,
    },
    {
      id: 'nacimiento-sentry',
      label: 'El nacimiento de Sentry',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'embers', palette: PAL14.ops, intensity: 0.12 },
      blocks: [{ type: 'component', component: SentryBirth, steps: BIRTH_STEPS }],
      notes: `0 · Bob, un hombre corriente.
ESPACIO 1–3 → Luz dorada, partículas, flota, el traje.
ESPACIO 4 → "ROBERT REYNOLDS. SENTRY."
ESPACIO 5 → Lo que demuestra: fuerza, vuelo y resistencia. "Un millón de soles" es una descripción de los cómics, no una medida del MCU.`,
    },
    {
      id: 'poder-extraordinario',
      label: 'Un poder extraordinario',
      layout: 'free',
      transition: 'slide',
      atmosphere: { mode: 'embers', palette: PAL14.sentry, intensity: 0.25 },
      blocks: [{ type: 'component', component: ExtraordinaryPower, steps: POWER_STEPS }],
      notes: `0 · Sentry se impone al grupo.
ESPACIO 1 → INTERACCIÓN: comparación Sentry frente a cada integrante (pestañas).
ESPACIO 2 → Sin rankings ni cifras. Tener poder no es saber usarlo con responsabilidad.`,
    },
    {
      id: 'valentina-pierde-control',
      label: 'Valentina pierde el control',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'embers', palette: PAL14.sentry, intensity: 0.25 },
      blocks: [{ type: 'component', component: ValentinaLosesControl, steps: CONTROL_STEPS }],
      notes: `0 · Bob cuestiona el control de Valentina.
ESPACIO 1 → El mecanismo de seguridad.
ESPACIO 2 → Consecuencias inesperadas.
ESPACIO 3 → La luz dorada se apaga.
ESPACIO 4 → THE VOID.`,
    },
    {
      id: 'the-void',
      label: 'The Void',
      layout: 'free',
      transition: 'fade',
      music: null,
      atmosphere: { mode: 'embers', palette: PAL14.void, intensity: 0.06 },
      blocks: [{ type: 'component', component: TheVoid, steps: VOID_STEPS }],
      notes: `Una de las escenas más fuertes. Sin música.
0 · Los colores desaparecen. ESPACIO 1 → sombras. ESPACIO 2 → silueta oscura. ESPACIO 3 → distorsión. ESPACIO 4 → Nueva York se apaga.
ESPACIO 5 → Qué es The Void y la aclaración: es ficción sobrenatural; los problemas de salud mental reales no hacen peligrosa a ninguna persona.`,
    },
    {
      id: 'tres-facetas',
      label: 'Bob, Sentry y The Void',
      layout: 'free',
      transition: 'zoom',
      music: THEME,
      atmosphere: { mode: 'embers', palette: PAL14.ops, intensity: 0.15 },
      blocks: [{ type: 'component', component: BobFacets, steps: FACETS_STEPS }],
      notes: `INTERACCIÓN: los tres botones cambian luz, paleta, partículas, composición y expediente. Se guardan las facetas consultadas.
ESPACIO 1 → Son facetas del mismo individuo, no variantes ni tres seres distintos.`,
    },
    {
      id: 'nueva-york-sombras',
      label: 'Nueva York desaparece entre las sombras',
      layout: 'free',
      transition: 'fade',
      music: null,
      atmosphere: { mode: 'embers', palette: PAL14.void, intensity: 0.08 },
      blocks: [{ type: 'component', component: NewYorkShadows, steps: NY_STEPS }],
      notes: `El mapa de Manhattan del Capítulo 02. Las sombras avanzan con cada ESPACIO; las luces se apagan.
ESPACIO 1 → Personas convertidas en sombras, atrapadas en sus recuerdos dolorosos.
ESPACIO 2 → No es el chasquido de Thanos.
ESPACIO 3 → No se presentan como eliminadas para siempre.`,
    },
    {
      id: 'dentro-del-vacio',
      label: 'Dentro del Vacío',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'embers', palette: PAL14.void, intensity: 0.06 },
      blocks: [{ type: 'component', component: InsideTheVoid, steps: INSIDE_STEPS }],
      notes: `0 · Yelena entra en la oscuridad.
ESPACIO 1 → INTERACCIÓN: habitaciones conectadas (solo lo que muestra la película).
ESPACIO 2 → The Void frente al Vacío de Loki y Deadpool & Wolverine.`,
    },
    {
      id: 'yelena-y-bob',
      label: 'Yelena y Bob',
      layout: 'free',
      transition: 'fade',
      music: null,
      atmosphere: { mode: 'embers', palette: PAL14.void, intensity: 0.06 },
      blocks: [{ type: 'component', component: YelenaAndBob, steps: YB_STEPS }],
      notes: `La escena emocional del capítulo: interfaz mínima, sin música. Habla despacio.
0 · Yelena reconoce el sufrimiento de Bob.
ESPACIO 1–4 → Soledad, falta de propósito, culpa, necesidad de conexión.
ESPACIO 5 → Decide quedarse a su lado. Aclaración: el apoyo ayuda, pero no es una cura instantánea.`,
    },
    {
      id: 'juntos-contra-oscuridad',
      label: 'Juntos contra la oscuridad',
      layout: 'free',
      transition: 'fade',
      music: THEME,
      atmosphere: { mode: 'embers', palette: PAL14.void, intensity: 0.08 },
      blocks: [{ type: 'component', component: TogetherAgainstDark, steps: TOGETHER_STEPS }],
      notes: `0 · Bob en el centro.
ESPACIO 1 → Intenta enfrentarse solo a su faceta oscura.
ESPACIO 2 → El equipo entra y permanece a su lado.
ESPACIO 3 → La oscuridad retrocede; luz cálida.
ESPACIO 4 → No es una victoria física: es apoyo mutuo.`,
    },
    {
      id: 'nueva-york-vuelve',
      label: 'Nueva York vuelve a la normalidad',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'electric', palette: PAL14.newAv, intensity: 0.2 },
      blocks: [{ type: 'component', component: NewYorkReturns, steps: RETURN_STEPS }],
      notes: `0 · Manhattan en sombras.
ESPACIO 1 → Las sombras retroceden y la gente regresa.
ESPACIO 2 → Han actuado como un equipo.
ESPACIO 3 → Comparación visual con los Avengers de 2012 (Capítulo 02).`,
    },
    {
      id: 'thunderbolts',
      label: 'Los Thunderbolts',
      layout: 'free',
      transition: 'zoom',
      atmosphere: { mode: 'electric', palette: PAL14.ops, intensity: 0.22 },
      blocks: [{ type: 'component', component: Thunderbolts, steps: BOLTS_STEPS }],
      notes: `0 · El nombre viene del equipo de fútbol infantil de Yelena (la nota amarilla es humor original de la presentación).
ESPACIO 1 → INTERACCIÓN: foto de equipo; toca a cada integrante.
ESPACIO 2 → Cómo contribuyó cada uno.`,
    },
    {
      id: 'estrategia-valentina',
      label: 'La estrategia de Valentina',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'electric', palette: PAL14.ops, intensity: 0.22 },
      blocks: [{ type: 'component', component: ValentinaStrategy, steps: PRESS_STEPS }],
      notes: `0 · El equipo intenta enfrentarse a Valentina.
ESPACIO 1 → Rueda de prensa: flashes moderados y titulares ficticios.
ESPACIO 2 → THUNDERBOLTS*
ESPACIO 3 → … se transforma en THE NEW AVENGERS.
ESPACIO 4 → El significado del asterisco. Valentina no queda redimida.`,
    },
    {
      id: 'nuevos-avengers',
      label: 'Los Nuevos Avengers',
      layout: 'free',
      transition: 'zoom',
      atmosphere: { mode: 'electric', palette: PAL14.newAv, intensity: 0.3 },
      blocks: [{ type: 'component', component: NewAvengers, steps: NEWAV_STEPS }],
      notes: `0 · Presentación del equipo (como la revelación de 2012, pero con su propia identidad).
ESPACIO 1 → INTERACCIÓN: expedientes de los seis integrantes.
ESPACIO 2 → Bob evita usar sus poderes. Taskmaster no forma parte del equipo.`,
    },
    {
      id: 'watchtower',
      label: 'Catorce meses después',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'electric', palette: PAL14.newAv, intensity: 0.22 },
      blocks: [{ type: 'component', component: Watchtower, steps: TOWER_STEPS }],
      notes: `Escena final de créditos.
0 · 14 MESES DESPUÉS.
ESPACIO 1 → INTERACCIÓN: la Watchtower (antes Torre Stark y Torre de los Avengers). Toca cada zona.
ESPACIO 2 → Instalaciones conceptuales, no un plano oficial.`,
    },
    {
      id: 'dos-equipos',
      label: 'Dos equipos, un mismo nombre',
      layout: 'free',
      transition: 'slide',
      atmosphere: { mode: 'electric', palette: PAL14.newAv, intensity: 0.22 },
      blocks: [{ type: 'component', component: TwoTeams, steps: TEAMS_STEPS }],
      notes: `0 · La disputa por el nombre Avengers.
ESPACIO 1 → INTERACCIÓN: comparación de origen y liderazgo.
ESPACIO 2 → INTERACCIÓN: opinión personal de Fio (se guarda; no es una decisión oficial). No inventamos la formación de Sam.`,
    },
    {
      id: 'senal-extradimensional',
      label: 'Una señal extradimensional',
      layout: 'free',
      transition: 'zoom',
      atmosphere: { mode: 'cosmic', palette: PAL14.space, intensity: 0.2 },
      blocks: [{ type: 'component', component: ExtradimensionalSignal, steps: SIGNAL_STEPS }],
      notes: `La conexión con Doomsday. Control manual, un paso por ESPACIO:
1 → Alerta: OBJETO NO IDENTIFICADO · PROCEDENCIA EXTRADIMENSIONAL (se guarda).
2 → Seguimiento. 3 → Aproximación. 4 → Ampliación. 5 → El símbolo «4».
No mostramos ocupantes ni inventamos el motivo. Si existe el vídeo oficial, aparece "Ver la escena".`,
    },
    {
      id: 'archivo-conexiones',
      label: 'Archivo de conexiones',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'electric', palette: PAL14.newAv, intensity: 0.2 },
      blocks: [{ type: 'component', component: ActThreeConnections, steps: LINKS_STEPS }],
      notes: `0 · Ocho acontecimientos del Acto III, cada uno por separado.
ESPACIO 1 → No son parte de un mismo plan de Doctor Doom.`,
    },
    {
      id: 'evaluacion',
      label: 'Evaluación del capítulo',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'electric', palette: PAL14.ops, intensity: 0.2 },
      blocks: [{ type: 'component', component: Exam14 }],
      notes: `Nueve actividades. ESPACIO sin respuesta = omitir. Al terminar: logro "Miembro honoraria de los Nuevos Avengers" (c14-thunderbolts).`,
    },
    {
      id: 'evaluacion-acto-iii',
      label: 'Evaluación final del Acto III',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'electric', palette: PAL14.newAv, intensity: 0.2 },
      blocks: [{ type: 'component', component: ActThreeExam }],
      notes: `Once actividades sobre los Capítulos 12 a 14. Se guarda como c14-acto3 y permite repasar las explicaciones.`,
    },
    {
      id: 'acto-iii-completado',
      label: 'Acto III completado',
      layout: 'free',
      transition: 'zoom',
      atmosphere: { mode: 'electric', palette: PAL14.newAv, intensity: 0.45, energy: 0.3 },
      blocks: [{ type: 'component', component: ActThreeComplete, steps: ACT3_STEPS }],
      notes: `Pantalla especial con datos REALES de este navegador. El capítulo queda completado al entrar.
ESPACIO 1 → Estadísticas y reflexiones guardadas.
ESPACIO 2 → Logro "Defensora de Tierra-616".
ESPACIO 3 → Mensaje para Fio y botones: descanso o menú.`,
    },
    {
      id: 'mas-alla-616',
      label: 'Más allá de Tierra-616',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'cosmic', palette: PAL14.cosmic, intensity: 0.3 },
      blocks: [{ type: 'component', component: BeyondEarth616, steps: BEYOND_STEPS }],
      notes: `0 · El árbol multiversal; la cámara se aleja de Tierra-616.
ESPACIO 1 → El símbolo «4» de la nave.
ESPACIO 2 → Expediente de Tierra-10005 (Capítulo 11).
ESPACIO 3 → Una X luminosa: "En otros universos… existen héroes con historias muy diferentes."
ESPACIO 4 → Acto IV — Más allá del universo principal · Capítulo 15 — El universo de los X-Men (no desarrollado).`,
    },
  ],
}

export default c14
