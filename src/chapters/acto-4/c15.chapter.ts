import type { Chapter } from '../../types/presentation'
import { PAL15 } from './c15/data15'
import { AnotherEarth, CONFIRMED_STEPS, ConfirmedXMen, Exam15, LINKS_STEPS, NEXT_STEPS, UniverseLinks } from './c15/Finale15'
import { ApocalypseDarkPhoenix, ChangeThePast, CHRONO_STEPS, DECISION_STEPS, LATER_STEPS, MystiqueDecision, NewTimeline, PAST_STEPS, RUINED_STEPS, RuinedFuture, SENTINEL_STEPS, Sentinels } from './c15/Future15'
import { JeanPhoenix, OriginalTrilogy, PHOENIX_STEPS, TRILOGY_STEPS } from './c15/Films15'
import { CHARLES_STEPS, CharlesXavier, ERIK_STEPS, ErikLehnsherr, FC_STEPS, TwoFriends } from './c15/Founders15'
import { BeastReturns, E616_STEPS, LOGAN_STEPS, LoganAnchor, MARVELS_STEPS, MONICA_STEPS, MonicaTrapped, MutantsIn616, RETURN_STEPS, TheMarvels } from './c15/Marvels15'
import { Beast, BEAST_STEPS, Cyclops, CYCLOPS_STEPS, Gambit, GAMBIT_STEPS, KURT_STEPS, Mystique, MYSTIQUE_STEPS, Nightcrawler, OTHERS_STEPS, OtherXMen } from './c15/Mutants15'
import { DifferentUniverse, FEAR_STEPS, MUTANT_STEPS, UNIVERSE_STEPS, WhatIsMutant, WorldThatFears } from './c15/Opening15'
import { Cerebro, CEREBRO_STEPS, MANSION_STEPS, XMansion } from './c15/School15'

/* ═══════════════════════════════════════════════════════════════
   ACTO IV · CAPÍTULO 15 — EL UNIVERSO DE LOS X-MEN
   Las películas de Fox (X-Men 2000 → Dark Phoenix, Logan),
   Deadpool & Wolverine y las referencias del MCU (Wakanda Forever,
   Ms. Marvel, The Marvels, Multiverse of Madness). Prioriza a los
   siete X-Men confirmados para Avengers: Doomsday.
   Azul eléctrico, amarillo, negro y plateado; interfaces genéticas.
   Pieza reutilizable nueva: shared/cerebro/CerebroScanner.
   Conexiones: LocalStorage doomsday:c15.
   ═══════════════════════════════════════════════════════════════ */

const THEME = 'music/acto-4/c15-tema.mp3'

const c15: Chapter = {
  id: 'c15',
  title: 'El universo de los X-Men',
  subtitle: 'De Fox a The Marvels',
  music: THEME,
  scenes: [
    {
      id: 'universo-diferente',
      label: 'Un universo diferente',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'cosmic', palette: PAL15.cosmic, intensity: 0.3 },
      blocks: [{ type: 'component', component: DifferentUniverse, steps: UNIVERSE_STEPS }],
      notes: `0 · El árbol multiversal; la cámara se aleja de Tierra-616. Aparece Tierra-10005 como representación conceptual (sin posición oficial en el árbol).
ESPACIO 1 → Recuerdo de Deadpool & Wolverine (Capítulo 11): ser ancla, Paradox, otra variante de Wolverine.
ESPACIO 2 → "En este universo…"
ESPACIO 3 → "…algunas personas nacen siendo diferentes."
ESPACIO 4 → Revelación del símbolo X (diseño propio de la presentación) y el título del capítulo.`,
    },
    {
      id: 'que-es-mutante',
      label: '¿Qué es un mutante?',
      layout: 'free',
      transition: 'slide',
      atmosphere: { mode: 'electric', palette: PAL15.xmen, intensity: 0.2 },
      blocks: [{ type: 'component', component: WhatIsMutant, steps: MUTANT_STEPS }],
      notes: `0 · El gen X en una interfaz genética. Aclara que es genética de ficción, no ciencia real.
ESPACIO 1 → Cuándo aparecen los poderes: normalmente en la adolescencia, con excepciones.
ESPACIO 2 → Cinco orígenes: mutante, supersoldado, experimento, magia, tecnología.
ESPACIO 3 → INTERACCIÓN: clasificar ocho personajes (tocar para cambiar) y "Comprobar".
ESPACIO 4 → Namor (Capítulo 13) y la mutación de Kamala (escena 24). No todos los mutantes son X-Men.`,
    },
    {
      id: 'mundo-teme',
      label: 'Un mundo que teme lo diferente',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'electric', palette: PAL15.silver, intensity: 0.15 },
      blocks: [{ type: 'component', component: WorldThatFears, steps: FEAR_STEPS }],
      notes: `0 · Miedo → discriminación → persecución → conflicto político.
ESPACIO 1 → Perspectiva de Charles: convivencia.
ESPACIO 2 → Perspectiva de Erik: protección frente a quienes los persiguen.
ESPACIO 3 → Aclaración: las películas hablan del rechazo a lo diferente; se trata con respeto. Habla con calma.`,
    },
    {
      id: 'charles-xavier',
      label: 'Charles Xavier',
      layout: 'free',
      transition: 'zoom',
      atmosphere: { mode: 'electric', palette: PAL15.cerebro, intensity: 0.22 },
      blocks: [{ type: 'component', component: CharlesXavier, steps: CHARLES_STEPS }],
      notes: `0 · Charles y las ondas telepáticas (representación).
ESPACIO 1 → INTERACCIÓN: expediente con seis pestañas (telepatía, comunicación, influencia, Cerebro, filosofía, fundador). Cada pestaña cambia las ondas. Se guardan las consultadas.
ESPACIO 2 → Confirmado para Doomsday: Patrick Stewart.`,
    },
    {
      id: 'erik-lehnsherr',
      label: 'Erik Lehnsherr',
      layout: 'free',
      transition: 'slide',
      music: null,
      atmosphere: { mode: 'electric', palette: PAL15.magneto, intensity: 0.12 },
      blocks: [{ type: 'component', component: ErikLehnsherr, steps: ERIK_STEPS }],
      notes: `Sin música. Habla con respeto: el Holocausto fue real.
0 · Su infancia, el primer despertar de su poder y la persecución (First Class). Sin interacción en esta parte.
ESPACIO 1 → El control de su poder + SIMULACIÓN del campo magnético (mover el puntero; atraer, repeler, levitar; intensidad). Es solo el poder, no la historia.
ESPACIO 2 → Su temor a que los mutantes sufran una persecución semejante y la aclaración sobre el Holocausto.`,
    },
    {
      id: 'dos-amigos',
      label: 'Dos amigos, dos ideales',
      layout: 'free',
      transition: 'fade',
      music: THEME,
      atmosphere: { mode: 'electric', palette: PAL15.xmen, intensity: 0.18 },
      blocks: [{ type: 'component', component: TwoFriends, steps: FC_STEPS }],
      notes: `X-Men: First Class (2011).
0 · Charles, Erik y Sebastian Shaw.
ESPACIO 1–3 → Línea de hechos: se conocen, Shaw, los primeros X-Men, la crisis de los misiles (dentro de la ficción), la lesión de Charles y la separación.
ESPACIO 4 → Los dos ideales: no es héroe contra villano.
ESPACIO 5 → INTERACCIÓN: reflexión de Fio (se guarda como opinión personal, no forma parte de la historia oficial).`,
    },
    {
      id: 'mansion-x',
      label: 'La Mansión X',
      layout: 'free',
      transition: 'slide',
      atmosphere: { mode: 'electric', palette: PAL15.xmen, intensity: 0.18 },
      blocks: [{ type: 'component', component: XMansion, steps: MANSION_STEPS }],
      notes: `0 · La Escuela Xavier para Jóvenes Dotados.
ESPACIO 1 → INTERACCIÓN: aulas, biblioteca, laboratorios, sala de entrenamiento, hangar y Cerebro. Distribución conceptual, no un plano oficial.
ESPACIO 2 → La escuela como hogar: aprender a controlar sus capacidades.`,
    },
    {
      id: 'cerebro',
      background: { image: 'images/acto-4/c15/fondo-cerebro.jpg', dim: 0.8 },
      label: 'Cerebro',
      layout: 'free',
      transition: 'zoom',
      atmosphere: { mode: 'electric', palette: PAL15.cerebro, intensity: 0.25 },
      blocks: [{ type: 'component', component: Cerebro, steps: CEREBRO_STEPS }],
      notes: `0 · Qué es Cerebro: amplifica la telepatía de Charles para localizar personas, sobre todo mutantes.
ESPACIO 1 → CerebroScanner: "Operadora Fio · Sistema Cerebro en línea". El barrido detecta e identifica señales; tocar una abre su expediente. Arrastrar = girar la cámara. Pausar / Reiniciar. El contador es real (se guarda).
ESPACIO 2 → Se volverá a usar en la escena 29.`,
    },
    {
      id: 'ciclope',
      label: 'Cíclope',
      layout: 'free',
      transition: 'slide',
      atmosphere: { mode: 'electric', palette: PAL15.xmen, intensity: 0.18 },
      blocks: [{ type: 'component', component: Cyclops, steps: CYCLOPS_STEPS }],
      notes: `0 · Scott Summers: rayos ópticos de fuerza (no de calor) y sin control propio.
ESPACIO 1 → SIMULACIÓN del visor: apertura, quitar/poner el visor, reconstruir los bloques. El visor y el liderazgo.
ESPACIO 2 → Jean y la rivalidad con Logan. Confirmado: James Marsden.`,
    },
    {
      id: 'bestia',
      label: 'Bestia',
      layout: 'free',
      transition: 'slide',
      atmosphere: { mode: 'electric', palette: PAL15.xmen, intensity: 0.2 },
      blocks: [{ type: 'component', component: Beast, steps: BEAST_STEPS }],
      notes: `0 · Hank McCoy: genio y su mutación.
ESPACIO 1 → INTERFAZ de laboratorio (análisis genético, diseño de Cerebro, fuerza y agilidad sin cifras).
ESPACIO 2 → Conexión guardada con la escena de mitad de créditos de The Marvels (escena 27). Confirmado: Kelsey Grammer.`,
    },
    {
      id: 'mystique',
      label: 'Mystique',
      layout: 'free',
      transition: 'slide',
      atmosphere: { mode: 'electric', palette: PAL15.xmen, intensity: 0.2 },
      blocks: [{ type: 'component', component: Mystique, steps: MYSTIQUE_STEPS }],
      notes: `0 · Cambio de forma + SIMULACIÓN de partículas (siluetas genéricas). Copiar el aspecto no da los poderes.
ESPACIO 1 → Su relación con Charles y con Erik.
ESPACIO 2 → Momentos clave y las dos versiones (Romijn / Lawrence).
ESPACIO 3 → Confirmada: Rebecca Romijn. Expediente guardado para Days of Future Past.`,
    },
    {
      id: 'nightcrawler',
      label: 'Nightcrawler',
      layout: 'free',
      transition: 'slide',
      atmosphere: { mode: 'electric', palette: PAL15.xmen, intensity: 0.15 },
      blocks: [{ type: 'component', component: Nightcrawler, steps: KURT_STEPS }],
      notes: `0 · Kurt Wagner: teletransportación y aspecto. INTERACCIÓN: tocar puntos del escenario para teletransportarlo (sin distancias numéricas).
ESPACIO 1 → X2 y su fe.
ESPACIO 2 → Su relación con los demás. Confirmado: Alan Cumming.`,
    },
    {
      id: 'gambito',
      label: 'Gambito',
      layout: 'free',
      transition: 'slide',
      atmosphere: { mode: 'electric', palette: PAL15.xmen, intensity: 0.2 },
      blocks: [{ type: 'component', component: Gambit, steps: GAMBIT_STEPS }],
      notes: `0 · Recuerdo de Deadpool & Wolverine: Gambito en el Vacío.
ESPACIO 1 → Remy LeBeau + INTERACCIÓN: tocar una carta la carga de energía violeta; tocarla otra vez la lanza.
ESPACIO 2 → Taylor Kitsch (Origins: Wolverine) frente a Channing Tatum. No inventamos la historia de la versión de Tatum.
ESPACIO 3 → Confirmado: Channing Tatum (se registra).`,
    },
    {
      id: 'demas-xmen',
      label: 'Los demás X-Men',
      layout: 'free',
      transition: 'zoom',
      atmosphere: { mode: 'electric', palette: PAL15.xmen, intensity: 0.18 },
      blocks: [{ type: 'component', component: OtherXMen, steps: OTHERS_STEPS }],
      notes: `0 · INTERACCIÓN: expedientes de Wolverine, Jean, Storm, Rogue, Iceman, Kitty y Colossus (y modo comparar).
ESPACIO 1 → Wolverine: Capítulo 11. Ninguno de estos siete figura en el reparto publicado de Doomsday.`,
    },
    {
      id: 'trilogia-original',
      label: 'La trilogía original',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'electric', palette: PAL15.xmen, intensity: 0.2 },
      blocks: [{ type: 'component', component: OriginalTrilogy, steps: TRILOGY_STEPS }],
      notes: `0 · INTERACCIÓN: selector temporal con X-Men (2000), X2 (2003) y The Last Stand (2006). Pósteres opcionales.
ESPACIO 1 → Days of Future Past cambiará esta historia.`,
    },
    {
      id: 'jean-phoenix',
      label: 'Jean Grey y Phoenix',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'electric', palette: PAL15.xmen, intensity: 0.18 },
      blocks: [{ type: 'component', component: JeanPhoenix, steps: PHOENIX_STEPS }],
      notes: `0 · Jean: telepatía y telequinesis.
ESPACIO 1 → Phoenix: energía con forma de ave (representación). En los cómics es una entidad cósmica.
ESPACIO 2 → INTERACCIÓN: The Last Stand frente a Dark Phoenix (no mezclarlas).
ESPACIO 3 → Jean no figura en el reparto publicado de Doomsday.`,
    },
    {
      id: 'centinelas',
      label: 'Los Centinelas',
      layout: 'free',
      transition: 'zoom',
      atmosphere: { mode: 'embers', palette: PAL15.sentinel, intensity: 0.15 },
      blocks: [{ type: 'component', component: Sentinels, steps: SENTINEL_STEPS }],
      notes: `Days of Future Past (2014).
0 · Bolivar Trask y su programa.
ESPACIO 1 → INTERACCIÓN: identificar a Trask, los prototipos de 1973 y los Centinelas del futuro.
ESPACIO 2 → INTERACCIÓN: adaptación a distintos poderes. Emparejamientos ilustrativos; sin especificaciones oficiales.`,
    },
    {
      id: 'futuro-destruido',
      label: 'Un futuro destruido',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'embers', palette: PAL15.future, intensity: 0.25 },
      blocks: [{ type: 'component', component: RuinedFuture, steps: RUINED_STEPS }],
      notes: `0 · 2023: ciudades devastadas y Centinelas.
ESPACIO 1 → Mutantes perseguidos y refugios.
ESPACIO 2 → Los supervivientes.
ESPACIO 3 → Charles y Erik colaboran frente a una amenaza común.`,
    },
    {
      id: 'cambiar-pasado',
      label: 'Cambiar el pasado',
      layout: 'free',
      transition: 'slide',
      atmosphere: { mode: 'electric', palette: PAL15.xmen, intensity: 0.2 },
      blocks: [{ type: 'component', component: ChangeThePast, steps: PAST_STEPS }],
      notes: `0 · Kitty envía la conciencia de Logan a su cuerpo de 1973. Misión: encontrar a Charles y Erik.
ESPACIO 1 → INTERACCIÓN: línea temporal doble sincronizada (1973 pasado / 2023 futuro); ◀ ▶ o tocar la barra.
ESPACIO 2 → Diferencias con el reino cuántico (Endgame) y el deslizamiento temporal (Loki).`,
    },
    {
      id: 'decision-mystique',
      label: 'La decisión de Mystique',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'electric', palette: PAL15.xmen, intensity: 0.18 },
      blocks: [{ type: 'component', component: MystiqueDecision, steps: DECISION_STEPS }],
      notes: `0 · Raven quiere matar a Trask (recupera el expediente de la escena 11).
ESPACIO 1 → Consecuencia: su ADN y los Centinelas adaptables.
ESPACIO 2 → Charles no la obliga: le habla. Raven baja el arma.
ESPACIO 3 → INTERACCIÓN: alterna "Futuro devastado" / "Futuro modificado". Otras ramificaciones serían hipótesis.`,
    },
    {
      id: 'nueva-cronologia',
      label: 'Una nueva cronología',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'electric', palette: PAL15.xmen, intensity: 0.2 },
      blocks: [{ type: 'component', component: NewTimeline, steps: CHRONO_STEPS }],
      notes: `0 · Cronología original: X-Men, X2, The Last Stand → futuro de 2023.
ESPACIO 1 → Punto de modificación: 1973. Cronología modificada: Apocalypse y Dark Phoenix.
ESPACIO 2 → Logan despierta en un futuro distinto. Aclaración: simplificación; las películas de Fox tienen inconsistencias.`,
    },
    {
      id: 'apocalypse-dark-phoenix',
      label: 'Apocalypse y Dark Phoenix',
      layout: 'free',
      transition: 'slide',
      atmosphere: { mode: 'electric', palette: PAL15.xmen, intensity: 0.2 },
      blocks: [{ type: 'component', component: ApocalypseDarkPhoenix, steps: LATER_STEPS }],
      notes: `0 · Resumen breve de las dos películas.
ESPACIO 1 → Cambios de reparto (trilogía original / versión joven).
ESPACIO 2 → Las versiones jóvenes no son las confirmadas para Doomsday.`,
    },
    {
      id: 'logan-10005',
      label: 'Logan y Tierra-10005',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'cosmic', palette: PAL15.xmen, intensity: 0.18 },
      blocks: [{ type: 'component', component: LoganAnchor, steps: LOGAN_STEPS }],
      notes: `0 · Logan (2029): Laura y la muerte de Logan.
ESPACIO 1 → El ser ancla.
ESPACIO 2 → SIMULADOR de estabilidad temporal (Capítulo 11): quitar el ser ancla, Time Ripper…
ESPACIO 3 → Paradox, otra variante de Wolverine y la preservación. No conocemos la correspondencia exacta entre cada película y cada universo.`,
    },
    {
      id: 'mutantes-616',
      label: 'Los mutantes dentro de Tierra-616',
      layout: 'free',
      transition: 'zoom',
      atmosphere: { mode: 'cosmic', palette: PAL15.cosmic, intensity: 0.22 },
      blocks: [{ type: 'component', component: MutantsIn616, steps: E616_STEPS }],
      notes: `0 · Namor se identifica como mutante (Capítulo 13).
ESPACIO 1 → Kamala Khan: Captain Marvel, el brazalete, la luz sólida y el final de Ms. Marvel.
ESPACIO 2 → Aclaraciones: su poder frente a la mutación; mutantes en 616 ≠ X-Men de Fox.`,
    },
    {
      id: 'the-marvels',
      label: 'The Marvels',
      layout: 'free',
      transition: 'slide',
      atmosphere: { mode: 'cosmic', palette: PAL15.marvels, intensity: 0.25 },
      blocks: [{ type: 'component', component: TheMarvels, steps: MARVELS_STEPS }],
      notes: `0 · Carol, Monica y Kamala (orígenes de los Capítulos 06 y 07).
ESPACIO 1 → Poderes entrelazados + INTERACCIÓN: "Usar sus poderes a la vez" intercambia sus posiciones.
ESPACIO 2 → Dar-Benn y los brazaletes cuánticos.
ESPACIO 3 → La ruptura entre realidades.`,
    },
    {
      id: 'monica-atrapada',
      label: 'Monica queda atrapada',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'cosmic', palette: PAL15.marvels, intensity: 0.3 },
      blocks: [{ type: 'component', component: MonicaTrapped, steps: MONICA_STEPS }],
      notes: `0 · Dos universos unidos por una fractura de luz.
ESPACIO 1 → Monica la cruza para cerrarla desde el otro lado.
ESPACIO 2 → La fractura se cierra (se guarda).
ESPACIO 3 → Estado: realidad alternativa · regreso no resuelto. No es necesariamente una incursión.`,
    },
    {
      id: 'regreso-bestia',
      label: 'El regreso de Bestia',
      layout: 'free',
      transition: 'fade',
      music: null,
      atmosphere: { mode: 'electric', palette: PAL15.silver, intensity: 0.08 },
      blocks: [{ type: 'component', component: BeastReturns, steps: RETURN_STEPS }],
      notes: `Una de las escenas más importantes. Sin música al principio; ve despacio.
0 · Monica despierta en una instalación desconocida.
ESPACIO 1 → Una Maria Rambeau alternativa, Binary.
ESPACIO 2 → No es la madre de Monica de Tierra-616.
ESPACIO 3 → Hank McCoy, Bestia (Kelsey Grammer).
ESPACIO 4 → El símbolo X (la presentación lo usa para indicar que allí existen los X-Men).
ESPACIO 5 → Sin número oficial; no sabemos si es la realidad de Doomsday. "Ver la escena" aparece si se añade el vídeo.`,
    },
    {
      id: 'conexiones-universos',
      label: 'Las conexiones entre universos',
      layout: 'free',
      transition: 'zoom',
      music: THEME,
      atmosphere: { mode: 'cosmic', palette: PAL15.cosmic, intensity: 0.25 },
      blocks: [{ type: 'component', component: UniverseLinks, steps: LINKS_STEPS }],
      notes: `0 · INTERACCIÓN: árbol multiversal con Tierra-616, Tierra-10005, Tierra-838 y la realidad de The Marvels (botones o puntos del árbol).
ESPACIO 1 → Las distintas versiones de Charles Xavier.
ESPACIO 2 → Posiciones conceptuales; el Charles de 838 no es el de todas las películas.`,
    },
    {
      id: 'xmen-doomsday',
      label: 'Los X-Men confirmados para Doomsday',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'electric', palette: PAL15.cerebro, intensity: 0.3, energy: 0.2 },
      blocks: [{ type: 'component', component: ConfirmedXMen, steps: CONFIRMED_STEPS }],
      notes: `0 · Título cinematográfico.
ESPACIO 1 → CerebroScanner revela a los siete confirmados (guía oficial del reparto de Disney+): Patrick Stewart, Ian McKellen, James Marsden, Kelsey Grammer, Rebecca Romijn, Alan Cumming y Channing Tatum. Tocar una señal abre su expediente.
ESPACIO 2 → Confirmar al actor no revela la variante ni el papel. Los siete expedientes se guardan para el Capítulo 20.`,
    },
    {
      id: 'evaluacion',
      label: 'Evaluación mutante',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'electric', palette: PAL15.xmen, intensity: 0.2 },
      blocks: [{ type: 'component', component: Exam15 }],
      notes: `Diez actividades. ESPACIO sin respuesta = omitir. Al terminar: logro "Agente honoraria de los X-Men" (c15-xmen).`,
    },
    {
      id: 'otra-tierra',
      label: 'Otra Tierra, otra familia',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'cosmic', palette: PAL15.cosmic, intensity: 0.3 },
      blocks: [{ type: 'component', component: AnotherEarth, steps: NEXT_STEPS }],
      notes: `El capítulo queda completado al entrar.
0 · El árbol; nos alejamos de la realidad de los X-Men.
ESPACIO 1 → Una realidad retrofuturista (diseño propio) y una nave.
ESPACIO 2 → Cuatro señales de energía.
ESPACIO 3 → El símbolo «4» de la Watchtower (Capítulo 14).
ESPACIO 4 → "En otro universo… cuatro exploradores se convirtieron en una familia extraordinaria."
ESPACIO 5 → Capítulo 16 — Los Cuatro Fantásticos (no desarrollado).`,
    },
  ],
}

export default c15
