import type { Chapter } from '../../types/presentation'
import { ACCORDS_STEPS, Accords } from './c04/Accords'
import { AIRPORT_STEPS, AirportBattle } from './c04/AirportBattle'
import { BROKEN_STEPS, Broken } from './c04/Broken'
import { FinalDecision } from './c04/FinalDecision'
import { INSIDE_STEPS, InsideEnemy } from './c04/InsideEnemy'
import { FORMATION_STEPS, NewFormation } from './c04/NewFormation'
import { HEROES_STEPS, NewHeroes } from './c04/NewHeroes'
import { PARENTS_STEPS, ParentsTruth } from './c04/ParentsTruth'
import { SOKOVIA_STEPS, Sokovia } from './c04/Sokovia'
import { TEAM_STEPS, TeamSelect } from './c04/TeamSelect'
import { INFINITY_STEPS, ToInfinity } from './c04/ToInfinity'
import { TONY_STEPS, TonyObsession } from './c04/TonyObsession'
import { ULTRON_STEPS, UltronTakeover } from './c04/UltronTakeover'
import { VISION_STEPS, VisionBirth } from './c04/VisionBirth'
import { BUCKY_STEPS, WinterSoldier } from './c04/WinterSoldier'
import { ZEMO_STEPS, ZemoBoard } from './c04/ZemoBoard'

/* ═══════════════════════════════════════════════════════════════
   ACTO I · CAPÍTULO 04 — LA CAÍDA DE LOS AVENGERS
   El Soldado de Invierno (2014) · La era de Ultrón (2015) · Civil War (2016)
   Sin recursos obligatorios (SVG, Canvas 2D y CSS). Los fondos y
   retratos son opcionales: ver ASSETS.md.
   Decisiones de Fio: LocalStorage "doomsday:c04" (c04/decisions.ts).
   ═══════════════════════════════════════════════════════════════ */

const SHIELD = { primary: '#1D4E8F', secondary: '#06101F', accent: '#BFE2FF', glow: '#4FA8FF', base: '#02060D' }
const STEEL = { primary: '#2B3A52', secondary: '#0E141E', accent: '#D8E1EA', glow: '#8FB8FF', base: '#05070B' }
const CIVIL = { primary: '#3a2440', secondary: '#0d0810', accent: '#F2C14E', glow: '#B06BFF', base: '#060408' }

const c04: Chapter = {
  id: 'c04',
  title: 'La caída de los Avengers',
  subtitle: 'Un equipo dividido',
  music: 'music/acto-1/c04-tema.mp3',
  scenes: [
    /* 1 ─────────────────────────────────────────────────────────── */
    {
      id: 'enemigo-dentro',
      label: 'El enemigo estaba dentro',
      layout: 'free',
      transition: 'fade',
      enterSfx: 'boot',
      background: { image: 'images/acto-1/c04/fondo-triskelion.jpg', dim: 0.85 },
      atmosphere: { mode: 'electric', palette: SHIELD, intensity: 0.4, fog: 0.4 },
      blocks: [{ type: 'component', component: InsideEnemy, steps: INSIDE_STEPS }],
      notes: `Película: Capitán América: El Soldado de Invierno (2014). Empieza tranquila: parece una interfaz normal de S.H.I.E.L.D.

ESPACIO 1 → Steve, tras despertar del hielo, trabaja para S.H.I.E.L.D. en misiones especiales.
ESPACIO 2 → El Proyecto Insight: tres helicarriers enlazados a satélites que podían eliminar a cualquiera considerado una amenaza… antes de que hiciera nada.
ESPACIO 3 → Fury, Natasha y Steve descubren que algo no encaja. Fury es atacado y los tres pasan a ser perseguidos por su propia organización.
INTERACCIÓN: antes del paso 4, deja que Fio abra los cuatro archivos clasificados. Cada uno esconde una anomalía y la interfaz se va corrompiendo. Si abre los cuatro, HYDRA se revela antes.
ESPACIO 4 → HYDRA, la organización nazi del Capítulo 01, nunca desapareció: llevaba décadas escondida dentro de S.H.I.E.L.D. El algoritmo de Zola decidía a quién eliminar.
ESPACIO 5 → Derriban los helicarriers y publican todos los secretos en internet. S.H.I.E.L.D. queda desmantelada.

Idea clave: Steve aprende a desconfiar de las grandes organizaciones. Esto explicará su postura en Civil War.`,
    },

    /* 2 ─────────────────────────────────────────────────────────── */
    {
      id: 'soldado-invierno',
      label: 'El Soldado del Invierno',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'tva', palette: { primary: '#4a3a28', secondary: '#120c06', accent: '#E8C99A', glow: '#C9A26A', base: '#070503' }, intensity: 0.35, fog: 0.6 },
      blocks: [{ type: 'component', component: WinterSoldier, steps: BUCKY_STEPS }],
      notes: `Las tarjetas alternan RECUERDOS (sepia) y EXPEDIENTES de HYDRA (rojo). Cada ESPACIO muestra una. Fio puede volver a cualquiera desde la tira inferior y arrastrar el comparador de la derecha (1943 ↔ Soldado del Invierno).

1 · Brooklyn: Bucky era el amigo que defendía al pequeño Steve antes del suero.
2 · En la guerra (Capítulo 01) Bucky cae de un tren en los Alpes. Steve lo creyó muerto durante 70 años.
3 · Sobrevivió. HYDRA lo encontró y experimentó con él.
4 · Le pusieron un brazo de metal.
5 · Le borraban la memoria y lo congelaban entre misiones. Fue un asesino durante décadas, sin voluntad propia.
6 · En plena pelea en Washington se le cae la máscara. Steve: "¿Bucky?". Él: "¿Quién demonios es Bucky?".
7 · Steve se niega a pelear contra él: "Estoy contigo hasta el final". Bucky lo saca del río y desaparece.

MUY IMPORTANTE: esta amistad es la clave de todo Civil War. Steve nunca abandonará a Bucky.`,
    },

    /* 3 ─────────────────────────────────────────────────────────── */
    {
      id: 'obsesion-tony',
      label: 'La obsesión de Tony Stark',
      layout: 'free',
      transition: 'slide',
      atmosphere: { mode: 'electric', palette: STEEL, intensity: 0.45, fog: 0.5 },
      blocks: [{ type: 'component', component: TonyObsession, steps: TONY_STEPS }],
      notes: `Película: Avengers: La era de Ultrón (2015).

0 · Recuerda el final del Capítulo 02: Tony cruzó el portal con el misil y vio el ejército que esperaba en el espacio. Desde entonces vive con miedo a la próxima invasión.
ESPACIO 1 → Los Avengers recuperan el cetro de Loki. Tony y Bruce descubren dentro una inteligencia extraordinaria: la Gema de la Mente (Capítulo 03).
ESPACIO 2 → Quieren usarla para crear Ultrón, un programa de defensa global. La red azul cubre el planeta.
ESPACIO 3 → "Una armadura alrededor del mundo": robots que protejan la Tierra para que nadie tenga que arriesgar la vida.
ESPACIO 4 → La red se vuelve roja e inestable. Ultrón despierta… y no es lo que Tony esperaba.

INTERACCIÓN: Fio puede arrastrar el globo para girarlo y mover "Integración del cetro". Por encima del 90 % la red empieza a fallar: una pista de lo que viene.
Mensaje: Tony actuó con buena intención, pero sin consultar a nadie. Esa culpa lo perseguirá.`,
    },

    /* 4 ─────────────────────────────────────────────────────────── */
    {
      id: 'ultron',
      label: 'Ultrón toma el control',
      layout: 'free',
      transition: 'flash',
      atmosphere: { mode: 'doom', palette: STEEL, intensity: 0.5, fog: 0.5 },
      blocks: [{ type: 'component', component: UltronTakeover, steps: ULTRON_STEPS }],
      notes: `Advierte a Fio, con humor, que la presentación va a "fallar". Todo es un efecto dentro de la escena: nada le pasa al ordenador.

ESPACIO 1 → Ultrón "secuestra" la presentación. Analiza la historia humana y concluye que la humanidad es una amenaza para sí misma. El botón "Restaurar presentación" no funciona: Ultrón lo bloquea (déjala probar).
ESPACIO 2 → Construye un ejército de robots y se copia en todos ellos.
ESPACIO 3 → Recluta a los gemelos Maximoff, de Sokovia, que nacieron de los experimentos de HYDRA con el cetro (Capítulo 03). Clic en cada uno: Wanda (telequinesis y manipulación mental: hace que los Avengers vean sus peores miedos) y Pietro (supervelocidad).
ESPACIO 4 → Por qué odiaban a Tony: de niños, un ataque destruyó su casa y mató a sus padres. Quedaron atrapados dos días junto a una bomba sin explotar con el nombre STARK.
ESPACIO 5 → El verdadero plan de Ultrón: una extinción masiva.
ESPACIO 6 → Wanda lee la mente de Ultrón, ve su plan y los gemelos se pasan al lado de los Avengers. La presentación se restaura.`,
    },

    /* 5 ─────────────────────────────────────────────────────────── */
    {
      id: 'vision',
      label: 'El nacimiento de Vision',
      layout: 'free',
      transition: 'zoom',
      atmosphere: { mode: 'cosmic', palette: { primary: '#6a5000', secondary: '#141000', accent: '#FFF4BF', glow: '#FFD23F', base: '#070500' }, intensity: 0.4, fog: 0.5 },
      blocks: [{ type: 'component', component: VisionBirth, steps: VISION_STEPS }],
      notes: `Conecta con el Capítulo 03: la Gema de la Mente, la amarilla, la que iba dentro del cetro.

ESPACIO 1 → Ultrón construía un cuerpo sintético perfecto para trasladarse a él (las piezas se ensamblan).
ESPACIO 2 → Los Avengers lo recuperan antes de que Ultrón lo ocupe.
ESPACIO 3 → Tony y Bruce le cargan lo que quedaba de J.A.R.V.I.S., la inteligencia artificial que ayudaba a Tony desde la primera película (la voz de su armadura).
ESPACIO 4 → Thor completa la activación con un rayo.
ESPACIO 5 → Aparece la Gema de la Mente. INTERACCIÓN: Fio la toca y la gema vuela hasta la frente. (Si no la toca, se coloca sola en el siguiente paso.)
ESPACIO 6 → Vision es tan noble que levanta el martillo de Thor: es digno. Y entre él y Wanda nacerá un vínculo muy especial. No adelantes más: será importante en Infinity War.`,
    },

    /* 6 ─────────────────────────────────────────────────────────── */
    {
      id: 'sokovia',
      background: { image: 'images/acto-1/c04/fondo-sokovia.jpg', dim: 0.45 },
      label: 'La tragedia de Sokovia',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'embers', palette: { primary: '#6a3a1a', secondary: '#140a04', accent: '#F2C98A', glow: '#E0A42B', base: '#080402' }, intensity: 0.45, fog: 0.6 },
      blocks: [{ type: 'component', component: Sokovia, steps: SOKOVIA_STEPS }],
      notes: `Tono serio: es una tragedia, no un espectáculo. Los botones 1–4 permiten repetir cada etapa.

0 · Sokovia, el país natal de Wanda y Pietro.
ESPACIO 1 · Elevación → Ultrón levanta la ciudad con un núcleo de vibranium. Quiere dejarla caer como un meteorito.
ESPACIO 2 · Evacuación → Lo primero son los civiles. Nick Fury regresa con un helicarrier de la vieja S.H.I.E.L.D.
ESPACIO 3 · Enfrentamiento → Todos los Avengers rodean el núcleo: si un robot lo activa, la ciudad cae.
ESPACIO 4 · Destrucción → Con la gente a salvo, Thor y Iron Man destruyen la ciudad en el aire.
ESPACIO 5 → Momento de silencio. Pietro se interpone entre los disparos y Hawkeye, que protegía a un niño. Los salva y muere.
ESPACIO 6 → Consecuencias: ganaron, pero hubo víctimas civiles y un país destruido. Esta herida provocará los Acuerdos de Sokovia y el plan de Zemo.`,
    },

    /* 7 ─────────────────────────────────────────────────────────── */
    {
      id: 'nueva-formacion',
      background: { image: 'images/acto-1/c04/fondo-complejo-avengers.jpg', dim: 0.82 },
      label: 'Una nueva formación',
      layout: 'free',
      transition: 'slide',
      atmosphere: { mode: 'embers', intensity: 0.5 },
      blocks: [{ type: 'component', component: NewFormation, steps: FORMATION_STEPS }],
      notes: `0 · Los seis originales (Capítulo 02).
ESPACIO 1 → Cuatro se alejan: Tony da un paso atrás, Thor se va a investigar las Gemas (vio demasiadas juntas), Hulk desaparece en un quinjet y Hawkeye se retira con su familia (descubrimos que tenía esposa e hijos).
ESPACIO 2 → Llegan cuatro nuevos: War Machine (Rhodey), Vision, Wanda y Falcon (Sam Wilson, el aliado de Steve en El Soldado de Invierno).
ESPACIO 3 → Steve y Natasha quedan al frente del entrenamiento en la nueva base.

INTERACCIÓN: clic en cualquier tarjeta muestra una línea de contexto arriba a la derecha.`,
    },

    /* 8 ─────────────────────────────────────────────────────────── */
    {
      id: 'acuerdos',
      label: 'Los Acuerdos de Sokovia',
      layout: 'free',
      transition: 'fade',
      background: { image: 'images/acto-1/c04/fondo-viena.jpg', dim: 0.85 },
      atmosphere: { mode: 'doom', palette: CIVIL, intensity: 0.45, fog: 0.5 },
      blocks: [{ type: 'component', component: Accords, steps: ACCORDS_STEPS }],
      notes: `Película: Capitán América: Civil War (2016). Escena de DECISIÓN: no influyas en Fio.

ESPACIO 1 → Cada batalla dejó destrucción y víctimas.
ESPACIO 2 → En Lagos, al detener a Crossbones (un agente de HYDRA) que intentaba robar un arma biológica, una explosión que Wanda desvía mata a varios inocentes.
ESPACIO 3 → 117 países firman los Acuerdos de Sokovia.
ESPACIO 4 → Los Avengers solo actuarían cuando un panel de la ONU lo autorizara.
ESPACIO 5 → Las dos posiciones. Tony: se siente responsable de Ultrón; una madre le reprochó la muerte de su hijo en Sokovia. Steve: vio a HYDRA dentro de S.H.I.E.L.D. y teme que la política decida cuándo se puede ayudar.
ESPACIO 6 → INTERACCIÓN: Fio firma dibujando su firma con el ratón (y pulsando "Firmar") o elige "No firmar". La decisión se guarda y personaliza la selección de equipos (escena 11). Puede cambiarla con "Cambiar decisión".

Recalca: ninguna opción es la correcta.`,
    },

    /* 9 ─────────────────────────────────────────────────────────── */
    {
      id: 'zemo',
      label: 'El plan de Zemo',
      layout: 'free',
      transition: 'slide',
      atmosphere: { mode: 'tva', palette: { primary: '#5a4020', secondary: '#120c06', accent: '#E8C99A', glow: '#C9A24A', base: '#070503' }, intensity: 0.35, fog: 0.6 },
      blocks: [{ type: 'component', component: ZemoBoard, steps: ZEMO_STEPS }],
      notes: `Tablero de investigación: cada ESPACIO clava una pista y tensa los hilos. Fio puede tocar cualquier tarjeta para leer la nota.

0 · Helmut Zemo, coronel sokoviano. Perdió a su esposa, a su padre y a su hijo en la caída de Sokovia. Sabe que no puede vencer a los Avengers… así que quiere que se destruyan entre ellos.
ESPACIO 1 → Viena: una bomba estalla durante la reunión para firmar los Acuerdos.
ESPACIO 2 → Muere el rey T'Chaka de Wakanda.
ESPACIO 3 → Zemo, disfrazado, hace que las cámaras "vean" a Bucky. Todo el mundo lo cree culpable.
ESPACIO 4 → T'Challa, hijo de T'Chaka, jura vengar a su padre.
ESPACIO 5 → Zemo usa unas palabras clave de HYDRA que reactivan al Soldado del Invierno. Steve protege a Bucky; Tony debe detenerlos. El hilo entre Tony y Steve late en rojo.
ESPACIO 6 → La última carta de Zemo sigue oculta: Siberia. NO la reveles todavía (escena 13).`,
    },

    /* 10 ────────────────────────────────────────────────────────── */
    {
      id: 'nuevos-heroes',
      label: 'Llegan nuevos héroes',
      layout: 'free',
      transition: 'zoom',
      atmosphere: { mode: 'electric', palette: STEEL, intensity: 0.5 },
      blocks: [{ type: 'component', component: NewHeroes, steps: HEROES_STEPS }],
      notes: `Tres paneles, cada uno con su interacción:

ESPACIO 1 → Spider-Man: Peter Parker, un adolescente de Queens que ocultaba sus poderes. Tony va a su casa, lo recluta y le da un traje nuevo. Fuerza, agilidad, sentido arácnido y lanzarredes que él mismo inventó. (Clic en el panel: lanza telarañas.)
ESPACIO 2 → Black Panther: T'Challa, príncipe de Wakanda, un país africano oculto y el más avanzado del mundo gracias al vibranium (el metal del escudo del Capitán). Su traje absorbe la energía de los golpes. Busca al asesino de su padre. (Clic cinco veces: el traje libera la energía acumulada.)
ESPACIO 3 → Ant-Man: Scott Lang, exladrón reformado. Las partículas Pym, creadas por el científico Hank Pym, le permiten encogerse… o crecer. Falcon lo recluta para el equipo de Steve. (Control deslizante de tamaño.)
ESPACIO 4 → Los tres tendrán un papel enorme en lo que viene. No adelantes nada más.`,
    },

    /* 11 ────────────────────────────────────────────────────────── */
    {
      id: 'equipos',
      label: 'Team Iron Man vs. Team Cap',
      layout: 'free',
      transition: 'flash',
      enterSfx: 'boot',
      atmosphere: { mode: 'doom', palette: CIVIL, intensity: 0.55 },
      blocks: [{ type: 'component', component: TeamSelect, steps: TEAM_STEPS }],
      notes: `Pantalla de selección estilo videojuego de lucha.

· Si Fio firmó los Acuerdos, su equipo es Team Iron Man; si no, Team Cap. Ese lado aparece marcado como "Tu equipo" y las teclas 1–6 recorren sus personajes.
· Clic en cualquier personaje: habilidades, historia y motivación. El personaje elegido se guarda para el resumen final.
· "¡Al aeropuerto!" (o ESPACIO) lanza la transición VS hacia el aeropuerto de Leipzig. Otro ESPACIO pasa a la batalla.

Pregúntale con quién iría ella y por qué.`,
    },

    /* 12 ────────────────────────────────────────────────────────── */
    {
      id: 'aeropuerto',
      label: 'La batalla del aeropuerto',
      layout: 'free',
      transition: 'zoom',
      atmosphere: { mode: 'electric', palette: STEEL, intensity: 0.5 },
      blocks: [{ type: 'component', component: AirportBattle, steps: AIRPORT_STEPS }],
      notes: `Mapa táctico desde arriba: azul = Team Cap, rojo = Team Iron Man. Los momentos se pueden repetir desde la lista de la derecha.

0 · Los dos equipos frente a frente. Ninguno quiere matar a nadie.
ESPACIO 1 → Spider-Man: le quita el escudo a Steve con una telaraña y no para de hablar. Es su primera gran pelea.
ESPACIO 2 → Ant-Man se convierte en Giant-Man. Nadie lo esperaba (Spider-Man lo derriba atándole las piernas, como en Star Wars).
ESPACIO 3 → Natasha cambia de decisión: paraliza a Black Panther para que Steve y Bucky escapen en el quinjet.
ESPACIO 4 → Vision dispara a Falcon, falla y alcanza a War Machine. Rhodey cae desde muy alto; Tony no llega a tiempo. Sufre una lesión grave en la columna. A partir de aquí ya no es un juego.`,
    },

    /* 13 ────────────────────────────────────────────────────────── */
    {
      id: 'verdad',
      label: 'La verdad sobre los padres de Tony',
      layout: 'free',
      transition: 'fade',
      music: null,
      background: { image: 'images/acto-1/c04/fondo-siberia.jpg', dim: 0.9 },
      atmosphere: { mode: 'tva', palette: { primary: '#1a1f26', secondary: '#05070a', accent: '#C9D1DA', glow: '#6a7a8a', base: '#020304' }, intensity: 0.03, fog: 0.2 },
      blocks: [{ type: 'component', component: ParentsTruth, steps: PARENTS_STEPS }],
      notes: `LA ESCENA MÁS EMOCIONAL. La música se apaga. Habla despacio, con pausas largas. Deja que cada frase respire.

0 · Siberia. Steve y Bucky siguen a Zemo. Tony llega para ayudarlos: ya sabe que Bucky fue incriminado.
ESPACIO 1 → Zemo les muestra una grabación del 16 de diciembre de 1991. Bajo el control de HYDRA, el Soldado del Invierno mató a Howard y Maria Stark, los padres de Tony. (No describas la violencia: basta con la carretera y la fecha.)
ESPACIO 2 → Tony pregunta a Steve: "¿Lo sabías?". Steve sabía que HYDRA estaba detrás de su muerte y nunca se lo contó.
ESPACIO 3 → Las dos verdades. Tony: acaba de ver morir a sus padres y su amigo se lo ocultó. Steve: Bucky no era dueño de sus actos y es su única familia.
ESPACIO 4 → Pelean dos contra uno. Tony destruye el brazo de Bucky. Steve inutiliza la armadura de Tony.
ESPACIO 5 → Tony: "Ese escudo no te pertenece. Lo hizo mi padre." Steve lo deja caer y se marcha con Bucky.
ESPACIO 6 → Sin veredicto. Pregunta a Fio qué habría hecho ella en el lugar de cada uno.

Zemo ganó: no necesitó luchar. Los Avengers se rompieron solos.`,
    },

    /* 14 ────────────────────────────────────────────────────────── */
    {
      id: 'rotos',
      label: 'Los Avengers están rotos',
      layout: 'free',
      transition: 'fade',
      music: 'music/acto-1/c04-tema.mp3',
      atmosphere: { mode: 'cosmic', palette: CIVIL, intensity: 0.2, fog: 0.4 },
      blocks: [{ type: 'component', component: Broken, steps: BROKEN_STEPS }],
      notes: `0 · El símbolo de los Avengers, todavía entero.
ESPACIO 1 → Se parte en dos: Steve a un lado, Tony al otro.
ESPACIO 2 → Steve rescata a sus aliados de la Balsa, una prisión de máxima seguridad. Se convierten en fugitivos.
ESPACIO 3 → Tony sigue vinculado a los Avengers, con un equipo casi vacío.
ESPACIO 4 → Rhodey empieza a caminar de nuevo con unas prótesis que le diseña Tony.
ESPACIO 5 → Bucky recibe refugio en Wakanda y decide volver a congelarse hasta que puedan curar su mente.
ESPACIO 6 → Steve envía a Tony un teléfono y una carta: si alguna vez lo necesita, estará allí. Fio puede abrir la carta. Ese teléfono volverá a aparecer.
ESPACIO 7 → "El mayor peligro no vino del espacio. Vino desde el interior del equipo." Y cuando llegue Thanos, los Avengers estarán divididos.`,
    },

    /* 15 ────────────────────────────────────────────────────────── */
    {
      id: 'decision-final',
      label: 'Cuestionario y decisión final',
      layout: 'free',
      transition: 'flash',
      enterSfx: 'boot',
      atmosphere: { mode: 'doom', palette: CIVIL, intensity: 0.4 },
      blocks: [{ type: 'component', component: FinalDecision }],
      notes: `Mientras no termine, ESPACIO avanza dentro de la escena (no cambia de escena).

FASE 1 · Cinco preguntas (teclas 1–4): HYDRA · Bucky Barnes · provocar una extinción · Pietro Maximoff · que los Avengers se destruyeran entre ellos.
FASE 2 · Clasificar a los 12 personajes: cada clic alterna Team Iron Man → Team Cap → sin asignar. "Comprobar" corrige.
  Team Iron Man: Iron Man, War Machine, Black Widow, Vision, Black Panther, Spider-Man.
  Team Cap: Capitán América, Soldado del Invierno, Falcon, Scarlet Witch, Hawkeye, Ant-Man.
FASE 3 · "¿Sigues estando del mismo lado?" No hay respuesta correcta. Puede mantenerse o cambiar.
FASE 4 · Resumen: Acuerdos, héroe elegido, lado final, si cambió de opinión y puntuaciones. Se guarda y desbloquea el logro "Testigo de la Guerra Civil". "Cambiar de opinión" y "Repetir todo" siguen disponibles.`,
    },

    /* 16 ────────────────────────────────────────────────────────── */
    {
      id: 'hacia-infinity-war',
      label: 'Transición',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'cosmic', palette: CIVIL, intensity: 0.05, fog: 0.2 },
      blocks: [{ type: 'component', component: ToInfinity, steps: INFINITY_STEPS }],
      notes: `0 · El símbolo fracturado entre luz azul (Steve) y roja (Tony).
ESPACIO 1 → La luz se vuelve violeta y dorada: los colores de Thanos.
ESPACIO 2 → Seis destellos: las Gemas del Infinito (Capítulo 03).
ESPACIO 3 → "Mientras los héroes luchaban entre ellos…"
ESPACIO 4 → "…Thanos se preparaba para reunir las seis gemas."
ESPACIO 5 → Próximo capítulo · 05 — Thanos gana. Otro ESPACIO cierra el capítulo.

No cuentes nada de Infinity War todavía.`,
    },
  ],
}

export default c04
