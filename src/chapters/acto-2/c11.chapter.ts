import type { Chapter } from '../../types/presentation'
import { CORPS_STEPS, DeadpoolCorps, EarthSaved, FAMILY_STEPS, NewFamily, SAVED_STEPS, TWO_STEPS, TwoHeroes } from './c11/Climax'
import { ACT2_STEPS, ActTwoComplete, ActTwoExam, AvengersFuture, FUTURE_STEPS, ThreatArchive11, VoidExam } from './c11/Finale11'
import { DeadpoolVariants, DPV_STEPS, MultiverseThreat, Resistance, RESIST_STEPS, STORY_STEPS, THREAT_STEPS, WolverineStory } from './c11/Heart'
import { HUNT_STEPS, WolverineHunt, WRONG_STEPS, WrongWolverine } from './c11/Hunt'
import { LEGACY_STEPS, Logan2029, LOGAN_STEPS, WolverineLegacy, XMEN_STEPS, XMenUniverse } from './c11/Mutants'
import { AVENGER_STEPS, D2_STEPS, Deadpool2, Interrupted, INTERRUPT_STEPS, WADE_STEPS, WannabeAvenger, WhoIsDeadpool } from './c11/Opening11'
import { ANCHOR_STEPS, AnchorBeings, MrParadox, PARADOX_STEPS, RECRUIT_STEPS, RIPPER_STEPS, TimeRipperScene, TvaRecruits } from './c11/Paradox'
import { PAL11 } from './c11/data11'
import { BackToVoid, CASSANDRA_STEPS, CassandraNova, DWELLERS_STEPS, ForgottenHeroes, HEROES_STEPS, JOHNNY_STEPS, JohnnyStorm, VOID_STEPS, VoidDwellers } from './c11/Void11'

/* ═══════════════════════════════════════════════════════════════
   ACTO II · CAPÍTULO 11 — OTROS UNIVERSOS ESTÁN EN PELIGRO
   Deadpool & Wolverine y Logan (con el contexto de Deadpool y
   Deadpool 2). Cierra la Saga del Multiverso.
   Rojo y negro (Deadpool), amarillo y azul (Wolverine), ámbar (TVA),
   tonos desérticos (Vacío) y azul/naranja (Time Ripper).
   Las "intervenciones" de Deadpool son humor ORIGINAL de la
   presentación, nunca citas atribuidas al personaje.
   Componentes nuevos reutilizables: shared/anchor/ (estabilidad
   temporal y Time Ripper). Conexiones: LocalStorage doomsday:c11.
   ═══════════════════════════════════════════════════════════════ */

const THEME = 'music/acto-2/c11-tema.mp3'

const c11: Chapter = {
  id: 'c11',
  title: 'Otros universos están en peligro',
  subtitle: 'Deadpool & Wolverine · Logan',
  music: THEME,
  scenes: [
    {
      id: 'interrumpida',
      label: 'Una presentación interrumpida',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'cosmic', palette: PAL11.cosmic, intensity: 0.3 },
      blocks: [{ type: 'component', component: Interrupted, steps: INTERRUPT_STEPS }],
      notes: `0 · Empieza como si siguiéramos en el Capítulo 10: el árbol multiversal, tranquilo.
ESPACIO 1 → Anomalía: interferencia roja, el árbol tiembla.
ESPACIO 2 → "Deadpool" toma la interfaz: franjas, cursor, la máscara asoma y aparece el mensaje para Fio. Léelo en voz alta con tono indignado.
ESPACIO 3 → Notas adhesivas de humor. Aclara que la presentación NO se ha roto: es parte del espectáculo.
ESPACIO 4 → Transición roja hacia Tierra-10005.
Los textos de Deadpool son humor original de la presentación, no frases de las películas.`,
    },
    {
      id: 'quien-es-deadpool',
      label: '¿Quién es Deadpool?',
      layout: 'free',
      transition: 'slide',
      atmosphere: { mode: 'embers', palette: PAL11.dp, intensity: 0.25 },
      blocks: [{ type: 'component', component: WhoIsDeadpool, steps: WADE_STEPS }],
      notes: `INTERACCIÓN: pestañas del expediente (pasado, diagnóstico, experimentos, poderes, Vanessa, personalidad, cuarta pared).
ESPACIO 1 → Wade "retoca" su expediente: anotaciones rojas en cada pestaña (se pueden ocultar).
ESPACIO 2 → Aclaración importante: romper la cuarta pared es un recurso narrativo, NO un poder para controlar realidades.
Hecho clave: su regeneración nace de un experimento que activó un gen mutante latente cuando tenía cáncer terminal.`,
    },
    {
      id: 'deadpool-2',
      label: 'Los acontecimientos de Deadpool 2',
      layout: 'free',
      transition: 'slide',
      atmosphere: { mode: 'embers', palette: PAL11.dp, intensity: 0.25 },
      blocks: [{ type: 'component', component: Deadpool2, steps: D2_STEPS }],
      notes: `INTERACCIÓN: toca cada punto de la línea para ver el acontecimiento.
ESPACIO 1 → Aparecen los botones "Usar el dispositivo" en dos momentos (Vanessa y Peter): la línea cambia y aparece la versión alternativa.
ESPACIO 2 → Wade usa tecnología temporal ANTES de conocer la TVA.
ESPACIO 3 → Tres reglas distintas: Deadpool 2, Endgame y Loki. No intentamos resolver todas las contradicciones de las películas de Fox.`,
    },
    {
      id: 'quiere-ser-avenger',
      label: 'Deadpool quiere ser un Avenger',
      layout: 'free',
      transition: 'zoom',
      atmosphere: { mode: 'electric', palette: PAL11.hero, intensity: 0.25 },
      blocks: [{ type: 'component', component: WannabeAvenger, steps: AVENGER_STEPS }],
      notes: `0 · 2018, Tierra-616: la solicitud de Wade y Happy Hogan.
ESPACIO 1 → La entrevista (resumen, no diálogos inventados).
ESPACIO 2 → Sello RECHAZADA. Si existe el vídeo, aparece "Ver la entrevista".
ESPACIO 3 → Transición cómica: la solicitud sale volando y "Mientras tanto, en Tierra-10005…".
ESPACIO 4 → Su vida años después: vende coches, lejos de Vanessa, Deadpool retirado, sus amigos.`,
    },
    {
      id: 'universo-x-men',
      label: 'El universo de los X-Men',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'cosmic', palette: PAL11.cosmic, intensity: 0.25 },
      blocks: [{ type: 'component', component: XMenUniverse, steps: XMEN_STEPS }],
      notes: `INTERACCIÓN: árbol multiversal del Capítulo 10 (girar, zoom). Toca los dos puntos dorados o los botones: Tierra-616 / Tierra-10005.
ESPACIO 1 → Comparación entre las dos realidades.
ESPACIO 2 → Las películas de Fox cambiaron su cronología (Días del futuro pasado): no es una línea perfecta.
ESPACIO 3 → Los X-Men en detalle quedan para el Capítulo 15.
Las posiciones del árbol son conceptuales.`,
    },
    {
      id: 'legado-wolverine',
      label: 'El legado de Wolverine',
      layout: 'free',
      transition: 'slide',
      atmosphere: { mode: 'electric', palette: PAL11.wolv, intensity: 0.2 },
      blocks: [{ type: 'component', component: WolverineLegacy, steps: LEGACY_STEPS }],
      notes: `Expediente científico. Una capa por ESPACIO:
0 · Silueta: es mutante de nacimiento.
ESPACIO 1 → Un corte que se cierra: regeneración.
ESPACIO 2 → Esqueleto y adamantium.
ESPACIO 3 → Las garras.
ESPACIO 4 → X-Men y longevidad. INTERACCIÓN: botones para mostrar u ocultar cada capa.
No contamos todavía su historia completa en el cine.`,
    },
    {
      id: 'logan-2029',
      label: 'Logan, 2029',
      layout: 'free',
      transition: 'fade',
      music: null,
      atmosphere: { mode: 'embers', palette: PAL11.desert, intensity: 0.25 },
      blocks: [{ type: 'component', component: Logan2029, steps: LOGAN_STEPS }],
      notes: `Escena emocional y sin música. Habla despacio.
0 · 2029: casi no quedan mutantes.
ESPACIO 1 → Logan ha envejecido; su regeneración falla (barra ilustrativa).
ESPACIO 2 → Cuida de Charles.
ESPACIO 3 → Laura (X-23), creada con su material genético.
ESPACIO 4 → Se sacrifica para protegerla a ella y a otros jóvenes mutantes.
ESPACIO 5 → La tumba: Laura gira la cruz hasta formar una X. Deja un silencio.
ESPACIO 6 → Aclaración sobre 2029 y la TVA, que actúa fuera del tiempo convencional. No damos una explicación definitiva de las fechas.`,
    },
    {
      id: 'tva-recluta',
      label: 'La TVA recluta a Deadpool',
      layout: 'free',
      transition: 'zoom',
      // Tras el silencio de Logan: atmósfera temporal de la TVA (la del Capítulo 10).
      music: 'music/acto-2/c10-tema.mp3',
      atmosphere: { mode: 'tva', palette: PAL11.tva, intensity: 0.3 },
      blocks: [{ type: 'component', component: TvaRecruits, steps: RECRUIT_STEPS }],
      notes: `Vuelve la interfaz de la TVA (Capítulo 08).
0 · Wade ante Mr. Paradox.
ESPACIO 1 → La oferta: transferencia dimensional a Tierra-616.
ESPACIO 2 → Expedientes de héroes del universo principal (selección ilustrativa) y Wade como candidato.
ESPACIO 3 → Alerta: Tierra-10005 se deteriora. Wade descubre que su mundo está en peligro.`,
    },
    {
      id: 'seres-ancla',
      label: 'Los seres ancla',
      layout: 'free',
      transition: 'slide',
      atmosphere: { mode: 'tva', palette: PAL11.tva, intensity: 0.25 },
      blocks: [{ type: 'component', component: AnchorBeings, steps: ANCHOR_STEPS }],
      notes: `Concepto clave. Es la explicación de PARADOX (etiqueta "Relato de un personaje").
ESPACIO 1 → Los cuatro puntos de su explicación.
ESPACIO 2 → El simulador pierde al ser ancla: la línea se deshilacha poco a poco desde el futuro.
ESPACIO 3 → INTERACCIÓN: Fio puede perder o "devolver" el ser ancla, acelerar y reiniciar. Las tres advertencias: no conocemos todos los seres ancla; Tony, Steve, Spider-Man o Loki NO están confirmados; la muerte de Tony no destruye Tierra-616.
Porcentajes y años del simulador: ficticios.`,
    },
    {
      id: 'mr-paradox',
      label: 'Mr. Paradox',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'tva', palette: PAL11.tva, intensity: 0.25 },
      blocks: [{ type: 'component', component: MrParadox, steps: PARADOX_STEPS }],
      notes: `0 · Perfil de Paradox.
ESPACIO 1 → INTERACCIÓN: Fio abre cinco expedientes y descubre las irregularidades. Al completarlos aparece "Operación no autorizada". Si hay prisa, botón "Revelar todo".
ESPACIO 2 → Su conducta no representa a toda la TVA. Conecta con la temporada 2 de Loki: la nueva TVA ya no poda por norma.
Lo descubierto queda guardado.`,
    },
    {
      id: 'time-ripper',
      label: 'El Time Ripper',
      layout: 'free',
      transition: 'zoom',
      atmosphere: { mode: 'electric', palette: PAL11.ripper, intensity: 0.3 },
      blocks: [{ type: 'component', component: TimeRipperScene, steps: RIPPER_STEPS }],
      notes: `Máquina multicapa (diseño conceptual). INTERACCIÓN: "Vista por capas" separa sus partes; mover el ratón la inclina.
ESPACIO 1 → INTERACCIÓN: alterna "Deterioro natural" (lento) y "Con el Time Ripper" (casi inmediato).
ESPACIO 2 → Cuatro mecanismos que NO son lo mismo: Telar, poda, Time Ripper e incursión.
ESPACIO 3 → Resumen de humor.`,
    },
    {
      id: 'buscando-wolverine',
      label: 'Buscando otro Wolverine',
      layout: 'free',
      transition: 'slide',
      music: THEME,
      atmosphere: { mode: 'tva', palette: PAL11.tva, intensity: 0.25 },
      blocks: [{ type: 'component', component: WolverineHunt, steps: HUNT_STEPS }],
      notes: `INTERACCIÓN: el TemPad. Cada variante abre un portal y su expediente.
Las variantes breves solo se describen por lo que se ve: la película no cuenta sus historias.
ESPACIO 1 → INTERACCIÓN: "Comparar dos variantes".
ESPACIO 2 → "¿A cuál reclutarías tú?": la elección se guarda y aparece al final del Acto II.`,
    },
    {
      id: 'wolverine-equivocado',
      label: 'El Wolverine equivocado',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'electric', palette: PAL11.wolv, intensity: 0.12 },
      blocks: [{ type: 'component', component: WrongWolverine, steps: WRONG_STEPS }],
      notes: `0 · Una silueta en la oscuridad.
ESPACIO 1 → Pertenece a otra realidad.
ESPACIO 2 → Revelación del traje amarillo y azul (destello, garras).
ESPACIO 3 → Para Paradox, es de los peores Wolverines (relato de un personaje).
ESPACIO 4 → Traer una variante no garantiza sustituir al ser ancla.
ESPACIO 5 → El misterio: ¿qué le pasó? (se responde en la escena 19).`,
    },
    {
      id: 'regreso-vacio',
      label: 'De regreso al Vacío',
      layout: 'free',
      transition: 'flash',
      atmosphere: { mode: 'tva', palette: PAL11.tva, intensity: 0.25 },
      blocks: [{ type: 'component', component: BackToVoid, steps: VOID_STEPS }],
      notes: `0 · Paradox poda a Deadpool y a Wolverine (mismo efecto que en el Capítulo 08).
ESPACIO 1 → El Vacío en tonos de desierto. INTERACCIÓN: puntos para explorar (logotipo de Fox en ruinas, Ant-Man gigante, Alioth…). Mapa conceptual, no oficial.
ESPACIO 2 → Repaso: qué es el Vacío, por qué hay de todo y el papel de Alioth. Si Fio guardó el expediente de Alioth en el Capítulo 08, aparece la fecha.
ESPACIO 3 → Reseña humorística.`,
    },
    {
      id: 'johnny-storm',
      label: 'Johnny Storm',
      layout: 'free',
      transition: 'zoom',
      atmosphere: { mode: 'electric', palette: PAL11.hero, intensity: 0.2 },
      blocks: [{ type: 'component', component: JohnnyStorm, steps: JOHNNY_STEPS }],
      notes: `0 · Parece el Capitán América (mismo actor: Chris Evans). Deja que Fio lo piense.
ESPACIO 1 → ¡Llamas! Es Johnny Storm, la Antorcha Humana.
ESPACIO 2 → Fuego, vuelo y Los 4 Fantásticos (2005 y 2007).
ESPACIO 3 → No es Steve Rogers ni el Johnny de The Fantastic Four: First Steps. Se guarda la referencia para el Capítulo 16.`,
    },
    {
      id: 'cassandra-nova',
      label: 'Cassandra Nova',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'cosmic', palette: PAL11.mind, intensity: 0.3 },
      blocks: [{ type: 'component', component: CassandraNova, steps: CASSANDRA_STEPS }],
      notes: `0 · Su base: dentro de los restos de un Ant-Man gigante (distorsión visual).
ESPACIO 1 → Perfil: gemela de Charles Xavier, telepatía, domina el Vacío con sus poderes y con Alioth.
ESPACIO 2 → Distorsión mental intensa.
ESPACIO 3 → Aclaración: en los cómics su historia es mucho más larga; contamos solo la película.`,
    },
    {
      id: 'habitantes-vacio',
      background: { image: 'images/acto-2/c11/fondo-vacio.jpg', dim: 0.8 },
      label: 'Los habitantes del Vacío',
      layout: 'free',
      transition: 'slide',
      atmosphere: { mode: 'embers', palette: PAL11.void, intensity: 0.22 },
      blocks: [{ type: 'component', component: VoidDwellers, steps: DWELLERS_STEPS }],
      notes: `INTERACCIÓN: Pyro, Dientes de Sable, Juggernaut y Sapo. El mapa une a cada uno con las películas donde apareció el personaje.
ESPACIO 1 → No damos por hecho que sean exactamente las mismas versiones.`,
    },
    {
      id: 'heroes-olvidados',
      label: 'Los héroes olvidados',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'embers', palette: PAL11.void, intensity: 0.15 },
      blocks: [{ type: 'component', component: ForgottenHeroes, steps: HEROES_STEPS }],
      notes: `0 · Revelación: se iluminan uno a uno Blade, Elektra, Gambito y Laura.
ESPACIO 1 → INTERACCIÓN: pantalla de selección. Cada expediente: identidad, poderes, procedencia y papel en la historia.
Dato curioso: el Gambito de Channing Tatum aparece aquí sin haber tenido su propia película.
ESPACIO 2 → Gambito y los mutantes, a fondo en el Capítulo 15.`,
    },
    {
      id: 'historia-wolverine',
      label: 'La historia del nuevo Wolverine',
      layout: 'free',
      transition: 'fade',
      music: null,
      atmosphere: { mode: 'electric', palette: PAL11.wolv, intensity: 0.1 },
      blocks: [{ type: 'component', component: WolverineStory, steps: STORY_STEPS }],
      notes: `Escena emocional y sin música. Sin humor.
Una frase por ESPACIO: se siente un fracaso · se alejó de los X-Men · los humanos acabaron con sus compañeros mientras no estaba · reaccionó con violencia · la culpa · Laura le ayuda a replantearse su propósito.
Recuerda: NO es el Wolverine que murió en Logan.`,
    },
    {
      id: 'variantes-deadpool',
      label: 'Las variantes de Deadpool',
      layout: 'free',
      transition: 'zoom',
      // Vuelve el tema tras el silencio de «La historia del nuevo Wolverine».
      music: THEME,
      atmosphere: { mode: 'embers', palette: PAL11.dp, intensity: 0.3 },
      blocks: [{ type: 'component', component: DeadpoolVariants, steps: DPV_STEPS }],
      notes: `INTERACCIÓN: toca cada tarjeta (Nicepool, Dogpool, Ladypool, Cowboy Deadpool, Headpool, Babypool, Kidpool). Se guardan las descubiertas.
ESPACIO 1 → No inventamos de qué universo viene cada una ni quién hay bajo la máscara.`,
    },
    {
      id: 'resistencia',
      label: 'La resistencia',
      layout: 'free',
      transition: 'slide',
      atmosphere: { mode: 'embers', palette: PAL11.void, intensity: 0.3 },
      blocks: [{ type: 'component', component: Resistance, steps: RESIST_STEPS }],
      notes: `0 · Tres grupos: Deadpool y Wolverine, la resistencia, Cassandra y sus seguidores.
ESPACIO 1 → El objetivo: el casco de Juggernaut, que bloquea la telepatía.
ESPACIO 2 → Colaboración y choque.
ESPACIO 3 → El giro: ayudan a Cassandra y ella les deja volver a Tierra-10005 por un portal.`,
    },
    {
      id: 'amenaza-multiverso',
      label: 'Una amenaza para todo el multiverso',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'cosmic', palette: PAL11.mind, intensity: 0.3 },
      blocks: [{ type: 'component', component: MultiverseThreat, steps: THREAT_STEPS }],
      notes: `0 · Cassandra descubre el Time Ripper.
ESPACIO 1 → Llega a Tierra-10005.
ESPACIO 2 → Su plan: destruir las líneas temporales y que solo quede el Vacío. El árbol del Capítulo 10 tiembla en rojo (representación conceptual).
ESPACIO 3 → Cassandra NO se enfrenta a Loki ni destruye su árbol.`,
    },
    {
      id: 'deadpool-corps',
      label: 'El Deadpool Corps',
      layout: 'free',
      transition: 'flash',
      atmosphere: { mode: 'embers', palette: PAL11.dp, intensity: 0.4, energy: 0.6 },
      blocks: [{ type: 'component', component: DeadpoolCorps, steps: CORPS_STEPS }],
      notes: `Escena breve y rápida.
0 · Llega el Deadpool Corps.
ESPACIO 1 → Pelea de viñetas: todos se regeneran.
ESPACIO 2 → Peter, el amigo de Wade, es clave para detener el enfrentamiento.`,
    },
    {
      id: 'dos-heroes',
      label: 'Dos héroes imperfectos',
      layout: 'free',
      transition: 'zoom',
      atmosphere: { mode: 'electric', palette: PAL11.ripper, intensity: 0.4, energy: 0.5 },
      blocks: [{ type: 'component', component: TwoHeroes, steps: TWO_STEPS }],
      notes: `0 · Los dos frente al Time Ripper.
ESPACIO 1 → Ambos están dispuestos a sacrificarse.
ESPACIO 2 → Dos canales de energía (rojo y amarillo) que no se tocan: circuito abierto.
ESPACIO 3 → Colaboran, completan el circuito y destruyen la máquina.
ESPACIO 4 → Sobreviven por su regeneración y su colaboración. Reglas ficticias de la película, no ciencia real. No es un minijuego.`,
    },
    {
      id: 'tierra-10005-a-salvo',
      label: 'Tierra-10005 está a salvo',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'electric', palette: PAL11.ripper, intensity: 0.2 },
      blocks: [{ type: 'component', component: EarthSaved, steps: SAVED_STEPS }],
      notes: `0 · El Time Ripper destruido; el aparente final de Cassandra.
ESPACIO 1 → Hunter B-15 llega y detiene a Paradox.
ESPACIO 2 → La TVA comprueba la línea: el simulador de estabilidad se recupera.
ESPACIO 3 → TIERRA-10005 · ESTADO: PRESERVADA (se guarda).
ESPACIO 4 → No se afirma que el nuevo Wolverine sea el ser ancla sustituto.`,
    },
    {
      id: 'nueva-familia',
      label: 'Una nueva familia',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'embers', palette: PAL11.warm, intensity: 0.22 },
      blocks: [{ type: 'component', component: NewFamily, steps: FAMILY_STEPS }],
      notes: `Escena cálida, tras tanto ruido. Baja el ritmo.
0 · Tierra-10005 sigue aquí.
ESPACIO 1 → Logan encuentra una segunda oportunidad.
ESPACIO 2 → Wade, Logan, Laura y los amigos: una familia poco habitual.
ESPACIO 3 → "El valor de un héroe no depende solo de sus éxitos anteriores."`,
    },
    {
      id: 'archivo-amenazas',
      label: 'Archivo de amenazas multiversales',
      layout: 'free',
      transition: 'slide',
      atmosphere: { mode: 'tva', palette: PAL11.tva, intensity: 0.25 },
      blocks: [{ type: 'component', component: ThreatArchive11 }],
      notes: `INTERACCIÓN: siete conceptos (ramificación, poda, incursión, pérdida de un ser ancla, Time Ripper, Telar Temporal, árbol multiversal).
Toca uno para ver definición, ejemplo, personajes, consecuencias y diferencias. "Comparar dos conceptos" los pone lado a lado.
Objetivo: que Fio no los mezcle. Propón comparar incursión con ser ancla, y Telar con Time Ripper.`,
    },
    {
      id: 'evaluacion-multiversal',
      label: 'Evaluación multiversal',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'embers', palette: PAL11.dp, intensity: 0.2 },
      blocks: [{ type: 'component', component: VoidExam }],
      notes: `Nueve actividades (test, asignar y ordenar). ESPACIO comprueba; si no hay respuesta, omite. Nunca bloquea.
Al terminar: puntuación real guardada (c11-vacio) y logro "Superviviente del Vacío".`,
    },
    {
      id: 'evaluacion-acto-ii',
      label: 'Evaluación final del Acto II',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'tva', palette: PAL11.tva, intensity: 0.2 },
      blocks: [{ type: 'component', component: ActTwoExam }],
      notes: `Diez actividades breves sobre los Capítulos 07 a 11: WandaVision, el legado del Capitán América, variantes, TVA y eventos Nexus, los tres Spider-Man, América Chávez y el Dreamwalking, incursiones, el Telar, Loki y el árbol, seres ancla y Tierra-10005.
Tras cada respuesta se ve la explicación. Una puntuación baja no bloquea nada. Se guarda como c11-acto2.`,
    },
    {
      id: 'acto-ii-completado',
      label: 'Acto II completado',
      layout: 'free',
      transition: 'zoom',
      atmosphere: { mode: 'tva', intensity: 0.45, energy: 0.3 },
      blocks: [{ type: 'component', component: ActTwoComplete, steps: ACT2_STEPS }],
      notes: `Pantalla especial. Solo datos REALES guardados en este navegador.
ESPACIO 1 → Estadísticas: capítulos, personajes, variantes, puntuación acumulada y decisiones (Ciudadela, reflexión del Capítulo 10, Wolverine reclutado).
ESPACIO 2 → Logro "Guardiana del multiverso" y lista de logros.
ESPACIO 3 → Mensaje para Fio y botones: tomar un descanso o volver al menú.`,
    },
    {
      id: 'futuro-avengers',
      label: 'El futuro de los Avengers',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'cosmic', palette: PAL11.cosmic, intensity: 0.3 },
      blocks: [{ type: 'component', component: AvengersFuture, steps: FUTURE_STEPS }],
      notes: `0 · La cámara se aleja: infinitas realidades.
ESPACIO 1 → Enfoque conceptual en Tierra-616.
ESPACIO 2 → Deadpool se despide y el rojo y amarillo dan paso al azul y plateado.
ESPACIO 3 → Símbolo del Capitán América: "El multiverso continúa existiendo. Pero la Tierra necesita nuevos héroes."
ESPACIO 4 → Acto III — La nueva generación de héroes · Capítulo 12 — La nueva generación de Avengers.
El Capítulo 12 todavía no está desarrollado.`,
    },
  ],
}

export default c11
