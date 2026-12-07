import type { Chapter } from '../../types/presentation'
import { BackToCitadel, CHOICE_STEPS, CHOOSE_STEPS, INFINITY_STEPS, ImpossibleDecision, InfinityProblem, LoomTruth, MOBIUS_STEPS, MobiusTalk, RETURN_STEPS, RightToChoose, TRUTH_STEPS } from './c10/Citadel10'
import { MultiverseState, OTHERS_STEPS, OtherUniverses, TemporalExam } from './c10/Finale10'
import { ALONE_STEPS, DESTROY_STEPS, GLORIOUS_STEPS, GloriousPurpose, LokiAlone, LoomDestruction, NEWTVA_STEPS, NewTva, TREE_STEPS, TheTree, VillainToProtector } from './c10/Glorious'
import { LOOM_STEPS, LoomCapacity, MISSION_STEPS, NewMission, RESCUE_STEPS, RescueLoki, TheLoom } from './c10/Loom'
import { OB_STEPS, Ouroboros, Previously, RECAP_STEPS, SLIP_STEPS, TimeSlip, UNKNOWN_STEPS, UnknownTva } from './c10/Opening'
import { CENTURIES_STEPS, CONTROL_STEPS, CenturiesLater, ControllingTime, GONE_STEPS, OneMoreChance, StolenLives, TvaGone } from './c10/Threads'
import { ManualParadox, MISS_STEPS, MissAndRavonna, REPAIR_STEPS, RepairAttempt, SYLVIE_STEPS, SylvieLife, VICTOR_STEPS, VictorTimely } from './c10/Timely'
import { PAL10 } from './c10/data10'

/* ═══════════════════════════════════════════════════════════════
   ACTO II · CAPÍTULO 10 — LOKI, EL PROTECTOR DEL MULTIVERSO
   Loki, temporada 2. La identidad visual evoluciona con Loki:
   naranja/ámbar de la TVA → verde esmeralda, dorado y negro cósmico.
   Componentes reutilizables en src/chapters/shared/loki/:
   TemporalLoom, LoomSimulator, TimeSlipping, MultiverseTree.
   Conexiones: LocalStorage doomsday:c10.
   ═══════════════════════════════════════════════════════════════ */

const THEME = 'music/acto-2/c10-tema.mp3'

const c10: Chapter = {
  id: 'c10',
  title: 'Loki, el protector del multiverso',
  subtitle: 'Loki · temporada 2',
  music: THEME,
  scenes: [
    {
      id: 'anteriormente',
      label: 'Anteriormente en Loki',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'tva', palette: PAL10.tva, intensity: 0.3 },
      blocks: [{ type: 'component', component: Previously, steps: RECAP_STEPS }],
      notes: `Resumen del Capítulo 08, una tarjeta por ESPACIO: la fuga de 2012 · el arresto · Mobius · Sylvie · Alioth · Aquel que Permanece · su muerte.
ESPACIO 7 → Las ramificaciones se multiplican en el monitor.
ESPACIO 8 → Alarma de la TVA: empieza la temporada 2.`,
    },
    {
      id: 'tva-desconocida',
      label: 'Una TVA desconocida',
      layout: 'free',
      transition: 'zoom',
      atmosphere: { mode: 'tva', palette: PAL10.tva, intensity: 0.3 },
      blocks: [{ type: 'component', component: UnknownTva, steps: UNKNOWN_STEPS }],
      notes: `0 · Recuerda el final de la temporada 1: Mobius y B-15 no reconocen a Loki.
ESPACIO 1 → Loki descubre que salta sin querer entre momentos de la TVA.
ESPACIO 2 → Aclaración clave: NO es la TVA de otro universo, es la misma TVA en otra época (el punto verde salta por la línea).
ESPACIO 3 → TVA del pasado frente a TVA del presente.`,
    },
    {
      id: 'deslizamiento',
      label: 'Deslizamiento temporal',
      layout: 'free',
      transition: 'slide',
      atmosphere: { mode: 'tva', palette: PAL10.tva, intensity: 0.25 },
      blocks: [{ type: 'component', component: TimeSlip, steps: SLIP_STEPS }],
      notes: `INTERACCIÓN: botones Pasado / Presente / Futuro. Cada salto cambia de verdad el pasillo (mobiliario, monitores, ruinas) y el estado de Mobius y B-15. Efecto de franjas, siluetas desplazadas y partículas.
Recalca: al principio Loki NO controla cuándo ocurre.
ESPACIO 1 → Diferencia con el viaje temporal de Endgame (reino cuántico, trajes, voluntario).`,
    },
    {
      id: 'ouroboros',
      label: 'Ouroboros',
      layout: 'free',
      transition: 'zoom',
      atmosphere: { mode: 'tva', palette: PAL10.tva, intensity: 0.3 },
      blocks: [{ type: 'component', component: Ouroboros, steps: OB_STEPS }],
      notes: `0 · O.B.: Reparaciones y Mejoras, conoce la tecnología, escribió el manual, ayuda a entender el deslizamiento.
ESPACIO 1 → INTERACCIÓN: su mesa de trabajo (manual, planos, herramientas, el Telar).
ESPACIO 2 → Dos ventanas sincronizadas: Loki habla con el O.B. del pasado y el O.B. del presente pasa a recordarlo. Pulsa el botón.`,
    },
    {
      id: 'telar-temporal',
      label: 'El Telar Temporal',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'tva', palette: PAL10.tva, intensity: 0.25 },
      blocks: [{ type: 'component', component: TheLoom, steps: LOOM_STEPS }],
      notes: `Telar en Three.js. Una fase por ESPACIO: la máquina · entrada de tiempo bruto · procesamiento · salida de líneas · más ramas · sobrecarga (rojo).
Es tecnología FICTICIA. NO reveles aún su verdadera función (escena 21).`,
    },
    {
      id: 'capacidad-insuficiente',
      label: 'Una capacidad insuficiente',
      layout: 'free',
      transition: 'zoom',
      atmosphere: { mode: 'tva', palette: PAL10.tva, intensity: 0.25 },
      blocks: [{ type: 'component', component: LoomCapacity }],
      notes: `SIMULADOR: generar ramas, ampliar capacidad (máximo 3 veces), alertas, gráfica capacidad/ramas y reinicio.
Deja que Fio amplíe la capacidad: la línea roja vuelve a superar a la azul. Todos los números son ficticios.`,
    },
    {
      id: 'rescate-loki',
      label: 'Rescatando a Loki',
      layout: 'free',
      transition: 'slide',
      atmosphere: { mode: 'tva', palette: PAL10.tva, intensity: 0.3 },
      blocks: [{ type: 'component', component: RescueLoki, steps: RESCUE_STEPS }],
      notes: `0 · El plan de O.B. ESPACIO 1 → Extractor de aura temporal. ESPACIO 2 → El traje de Mobius.
ESPACIO 3 → Secuencia sincronizada: pulsa "Reproducir" (no es una prueba de reflejos). Mobius avanza por la pasarela y Loki debe ser podado en el instante justo (línea blanca).
ESPACIO 4 → Loki se estabiliza.`,
    },
    {
      id: 'nueva-mision',
      label: 'La nueva misión de la TVA',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'tva', palette: PAL10.tva, intensity: 0.3 },
      blocks: [{ type: 'component', component: NewMission, steps: MISSION_STEPS }],
      notes: `0 · Dos bandos: seguir podando / dejar vivir. ESPACIO 1 → B-15 cuestiona las viejas prácticas.
ESPACIO 2 → La general Dox. ESPACIO 3 → Las señales de las ramas se apagan una a una (sin interacción: no es un juego).
ESPACIO 4 → "Cada señal que se apaga era un mundo." Deja un silencio.`,
    },
    {
      id: 'vida-sylvie',
      label: 'La vida que Sylvie eligió',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'embers', palette: PAL10.warm, intensity: 0.3 },
      blocks: [{ type: 'component', component: SylvieLife, steps: SYLVIE_STEPS }],
      notes: `Composición cálida: Oklahoma, 1982. Sylvie quiere una vida normal tras huir toda la vida.
ESPACIO 2 → Loki (salvar la TVA y las líneas) frente a Sylvie (libertad de cada persona).`,
    },
    {
      id: 'victor-timely',
      label: 'Victor Timely',
      layout: 'free',
      transition: 'zoom',
      atmosphere: { mode: 'embers', palette: PAL10.victorian, intensity: 0.3 },
      blocks: [{ type: 'component', component: VictorTimely, steps: VICTOR_STEPS }],
      notes: `Transición de la TVA al siglo XIX (engranajes, sepia). Un dato por ESPACIO: nueva variante · Ravonna y Miss Minutes intervienen · el manual de niño · inventor · Chicago 1893 · su aura temporal y el Telar.
Último ESPACIO → Comparación con Aquel que Permanece. No todas las variantes asociadas a Kang son iguales.`,
    },
    {
      id: 'paradoja-manual',
      label: 'La paradoja del manual',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'embers', palette: PAL10.victorian, intensity: 0.25 },
      blocks: [{ type: 'component', component: ManualParadox }],
      notes: `INTERACCIÓN: "Seguir la conexión" recorre el círculo: manual (O.B.) → Victor niño → Victor inventor → influencia en O.B. → …
Pregunta a Fio: ¿dónde empezó? Es una paradoja de origen (bootstrap), un recurso de ciencia ficción.`,
    },
    {
      id: 'miss-minutes-ravonna',
      label: 'Miss Minutes y Ravonna',
      layout: 'free',
      transition: 'slide',
      atmosphere: { mode: 'tva', palette: PAL10.tva, intensity: 0.3 },
      blocks: [{ type: 'component', component: MissAndRavonna, steps: MISS_STEPS }],
      notes: `0 · Sus motivaciones: poder e influencia en la TVA. ESPACIO 1 → El pasado compartido de Ravonna y Aquel que Permanece.
ESPACIO 2 → Consola de seguridad comprometida (solo efectos visuales). ESPACIO 3 → Miss Minutes usa su acceso a los sistemas.`,
    },
    {
      id: 'reparar-telar',
      label: 'El intento de reparar el Telar',
      layout: 'free',
      transition: 'zoom',
      music: null,
      atmosphere: { mode: 'tva', palette: PAL10.alarm, intensity: 0.25 },
      blocks: [{ type: 'component', component: RepairAttempt, steps: REPAIR_STEPS }],
      notes: `En silencio. 0 · Preparativos (traje, compuertas, instrumentos, multiplicador).
ESPACIO 1 → Se abren las compuertas. ESPACIO 2 → Lecturas. ESPACIO 3 → Victor sale y la radiación temporal lo destruye (se deshace en luz, sin violencia gráfica).
ESPACIO 4 → El Telar colapsa. ESPACIO 5 → Pantalla negra.`,
    },
    {
      id: 'tva-desaparecida',
      label: 'La TVA ha desaparecido',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'embers', palette: { primary: '#3a3a3a', secondary: '#0a0a0a', accent: '#D8D8D8', glow: '#8a8a8a', base: '#040404' }, intensity: 0.15 },
      blocks: [{ type: 'component', component: TvaGone, steps: GONE_STEPS }],
      notes: `0 · Una TVA vacía. ESPACIO 1 → Los objetos se deshacen en hilos. ESPACIO 2 → El deslizamiento de Loki vuelve.
ESPACIO 3 → Diferencia con el chasquido de Thanos (polvo, gemas) frente a deshacerse en hilos (colapso del Telar).`,
    },
    {
      id: 'vidas-arrebatadas',
      label: 'Las vidas que les arrebataron',
      layout: 'free',
      transition: 'slide',
      music: THEME,
      atmosphere: { mode: 'embers', palette: PAL10.warm, intensity: 0.3 },
      blocks: [{ type: 'component', component: StolenLives }],
      notes: `INTERACCIÓN: expedientes dobles. Toca cada uno para alternar TVA / su vida: Mobius (Don, motos de agua, padre), B-15 (médica), Casey (preso fugitivo), O.B. (A.D. Doug, científico y escritor de ciencia ficción), Sylvie.
Idea clave: las líneas temporales son personas, familias e historias.`,
    },
    {
      id: 'controlar-tiempo',
      label: 'Controlando el tiempo',
      layout: 'free',
      transition: 'zoom',
      atmosphere: { mode: 'cosmic', palette: PAL10.shift, intensity: 0.3 },
      blocks: [{ type: 'component', component: ControllingTime, steps: CONTROL_STEPS }],
      notes: `0 · Los saltos llevan a Loki hacia las personas que busca. ESPACIO 1 → Las realidades se deshilachan.
ESPACIO 2 → "YA NO SE TRATA DE CUÁNDO. SE TRATA DE QUIÉN." (frases de la presentación, no citas). INTERACCIÓN: elige a quién busca Loki.`,
    },
    {
      id: 'una-oportunidad-mas',
      label: 'Una oportunidad más',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'cosmic', palette: PAL10.shift, intensity: 0.3 },
      blocks: [{ type: 'component', component: OneMoreChance }],
      notes: `INTERACCIÓN: "Ver el primer intento"; al fallar, "Rebobinar" hace retroceder la línea de tiempo de verdad y lanza el siguiente intento automáticamente. Cinco intentos, cada uno con una mejora. No hace falta verlos todos.`,
    },
    {
      id: 'siglos-despues',
      label: 'Siglos después',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'embers', palette: PAL10.shift, intensity: 0.2 },
      blocks: [{ type: 'component', component: CenturiesLater, steps: CENTURIES_STEPS }],
      notes: `Un rótulo por ESPACIO: INTENTO 01 · NUEVOS INTENTOS · AÑOS DE APRENDIZAJE · SIGLOS DESPUÉS, con libros, planos, relojes y cálculos acumulándose.
Último ESPACIO → Éxito técnico: Loki instala el multiplicador. No hay cifra oficial de años ni de intentos.`,
    },
    {
      id: 'problema-infinito',
      label: 'El problema del infinito',
      layout: 'free',
      transition: 'zoom',
      atmosphere: { mode: 'tva', palette: PAL10.tva, intensity: 0.25 },
      blocks: [{ type: 'component', component: InfinityProblem, steps: INFINITY_STEPS }],
      notes: `0 · SIMULADOR con el multiplicador: instálalo y espera; la línea roja vuelve a ganar.
ESPACIO 1 → Gráfica: capacidad finita (escalón) frente a crecimiento sin límite. Curvas ilustrativas.
ESPACIO 2 → "NO IMPORTA CUÁNTO AUMENTE SU CAPACIDAD. EL INFINITO NO CABE EN UNA MÁQUINA FINITA."`,
    },
    {
      id: 'regreso-ciudadela',
      label: 'El regreso a la Ciudadela',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'cosmic', palette: { primary: '#5A3A8A', secondary: '#0C0818', accent: '#E8DCFF', glow: '#B98AF2', base: '#040309' }, intensity: 0.3 },
      blocks: [{ type: 'component', component: BackToCitadel, steps: RETURN_STEPS }],
      notes: `Escenario del Capítulo 08. 0 · Loki vuelve antes de la muerte de Aquel que Permanece.
ESPACIO 1 → Varios intentos de detener a Sylvie, fallidos. ESPACIO 2 → Aquel que Permanece sabe lo que Loki hace.
ESPACIO 3 → El problema es más profundo.`,
    },
    {
      id: 'funcion-telar',
      label: 'La verdadera función del Telar',
      layout: 'free',
      transition: 'zoom',
      atmosphere: { mode: 'tva', palette: PAL10.tva, intensity: 0.25 },
      blocks: [{ type: 'component', component: LoomTruth, steps: TRUTH_STEPS }],
      notes: `UNA DE LAS REVELACIONES CLAVE.
0 · Diagrama A: lo que parecía (procesador). ESPACIO 1 → Diagrama B: mecanismo de seguridad.
ESPACIO 2 → El Telar 3D en modo seguridad: las ramas se retiran y solo queda la línea dorada.
ESPACIO 3 → Su miedo a otra guerra multiversal. Es su relato: no garantiza que el futuro sea así.`,
    },
    {
      id: 'decision-imposible',
      label: 'Una decisión imposible',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'cosmic', palette: { primary: '#3A4A2A', secondary: '#080C06', accent: '#E8DCB0', glow: '#B8C84A', base: '#030402' }, intensity: 0.3 },
      blocks: [{ type: 'component', component: ImpossibleDecision, steps: CHOICE_STEPS }],
      notes: `0 · Tres caminos con ventajas y riesgos: mantener el sistema · detener a Sylvie a cualquier precio · destruir el Telar.
ESPACIO 1 → Recuperamos la decisión de Fio en el Capítulo 08. INTERACCIÓN: ¿la mantiene o la cambiaría? Se guarda en doomsday:c10. No cambia la historia oficial.`,
    },
    {
      id: 'conversacion-mobius',
      label: 'La conversación con Mobius',
      layout: 'free',
      transition: 'fade',
      music: null,
      atmosphere: { mode: 'embers', palette: { primary: '#5a4a3a', secondary: '#100c08', accent: '#F0E0C8', glow: '#C9A27A', base: '#050403' }, intensity: 0.15, fog: 0.8 },
      blocks: [{ type: 'component', component: MobiusTalk, steps: MOBIUS_STEPS }],
      notes: `Escena tranquila, casi sin interfaz y en silencio. Un pensamiento por ESPACIO: la primera conversación · el propósito · la responsabilidad · lo que Loki comprende (renunciar a lo que desea).
Son paráfrasis, no citas literales.`,
    },
    {
      id: 'derecho-elegir',
      label: 'El derecho a elegir',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'embers', palette: { primary: '#6a5a2a', secondary: '#100c06', accent: '#FFE6A0', glow: '#E8B23A', base: '#050402' }, intensity: 0.2 },
      blocks: [{ type: 'component', component: RightToChoose, steps: CHOOSE_STEPS }],
      notes: `0 · Loki y Sylvie. ESPACIO 1 → Ella rechaza destruir vidas por un sistema "seguro".
ESPACIO 2 → Conexión con las vidas de Mobius, O.B., Casey y B-15. ESPACIO 3 → Loki necesita otra solución.`,
    },
    {
      id: 'proposito-glorioso',
      label: 'Un propósito glorioso',
      layout: 'free',
      transition: 'fade',
      music: null,
      atmosphere: { mode: 'tva', palette: PAL10.tva, intensity: 0.08 },
      blocks: [{ type: 'component', component: GloriousPurpose, steps: GLORIOUS_STEPS }],
      notes: `LA SECUENCIA CINEMATOGRÁFICA DEL CAPÍTULO. Empieza en silencio. Tú controlas cada revelación:
0 · El pasillo naranja.
ESPACIO 1 → Loki aparece; la compuerta se abre.
ESPACIO 2 → El traje protector desaparece: va sin él.
ESPACIO 3 → Avanza hacia el Telar; la luz pasa de naranja a verde.
ESPACIO 4 → Su silueta cambia: capa, otro atuendo.
ESPACIO 5 → Aparecen los cuernos dorados y partículas verdes y doradas.
ESPACIO 6 → Aura completa y "Un propósito glorioso".
Huecos preparados: imagen images/acto-2/c10/proposito-glorioso.jpg y vídeo videos/acto-2/c10/proposito-glorioso.mp4 (botón solo si existe).`,
    },
    {
      id: 'destruccion-telar',
      label: 'La destrucción del Telar',
      layout: 'free',
      transition: 'fade',
      music: THEME,
      atmosphere: { mode: 'embers', palette: PAL10.shift, intensity: 0.2 },
      blocks: [{ type: 'component', component: LoomDestruction, steps: DESTROY_STEPS }],
      notes: `Telar 3D con transformaciones reales: 0 · Loki llega. ESPACIO 1 → El Telar estalla. ESPACIO 2 → Los hilos pierden su energía (grises) y la maquinaria da paso al espacio abierto.
ESPACIO 3 → Loki toma las líneas con sus manos y su magia las vuelve verdes. ESPACIO 4 → Ya no hace falta una máquina.`,
    },
    {
      id: 'arbol-multiversal',
      background: { image: 'images/acto-2/c10/fondo-arbol-multiversal.jpg', dim: 0.6 },
      label: 'El árbol multiversal',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'cosmic', palette: PAL10.cosmic, intensity: 0.35 },
      blocks: [{ type: 'component', component: TheTree, steps: TREE_STEPS }],
      notes: `LA ESCENA VISUAL MÁS ESPECTACULAR. MultiverseTree en Three.js (alternativa 2D sin WebGL).
0 · Pocos hilos. ESPACIO 1 → El tronco. ESPACIO 2 → Las ramas. ESPACIO 3 → Estructura completa y Loki en el trono.
ESPACIO 4 → MODO EXPLORACIÓN: arrastra para girar, rueda o botones para zoom, "Restablecer cámara", toca los puntos dorados (ramas de ejemplo, NO universos concretos). No asignes posiciones a X-Men ni Cuatro Fantásticos.`,
    },
    {
      id: 'villano-protector',
      label: 'De villano a protector',
      layout: 'free',
      transition: 'slide',
      atmosphere: { mode: 'cosmic', palette: PAL10.emerald, intensity: 0.3 },
      blocks: [{ type: 'component', component: VillainToProtector }],
      notes: `INTERACCIÓN: toca cada hito. La gráfica (interpretación) muestra el deseo de poder bajando y la preocupación por los demás subiendo.
Diferencia: el Loki del universo principal murió en Infinity War; el de la serie es la variante de 2012 (línea discontinua).
"Dios de las Historias" es un título de los cómics que usan los fans: la serie no lo hace omnipotente.`,
    },
    {
      id: 'nueva-tva',
      label: 'La nueva TVA',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'tva', palette: PAL10.emerald, intensity: 0.25 },
      blocks: [{ type: 'component', component: NewTva, steps: NEWTVA_STEPS }],
      notes: `Una tarjeta por ESPACIO: nuevo propósito · vigilar variantes de Aquel que Permanece · B-15 · O.B. · Mobius conoce desde fuera su otra vida · Sylvie libre.
Último ESPACIO → Informe: variante de Aquel que Permanece en un reino adyacente a la Tierra-616 (enlace con Quantumania, guardado en doomsday:c10). Las amenazas no han desaparecido.`,
    },
    {
      id: 'loki-solo',
      label: 'Loki está solo',
      layout: 'free',
      transition: 'fade',
      music: null,
      atmosphere: { mode: 'cosmic', palette: PAL10.cosmic, intensity: 0.25 },
      blocks: [{ type: 'component', component: LokiAlone, steps: ALONE_STEPS }],
      notes: `Sin música, casi sin interfaz. La cámara se acerca despacio al trono.
ESPACIO 1 → Las vidas que continúan. ESPACIO 2 → "ANTES QUERÍA UN TRONO." ESPACIO 3 → "AHORA LO OCUPA PARA QUE OTROS PUEDAN SER LIBRES."
Narración propia, no citas. Quédate aquí todo lo que haga falta.`,
    },
    {
      id: 'estado-multiverso',
      label: 'El estado del multiverso',
      layout: 'free',
      transition: 'fade',
      music: THEME,
      atmosphere: { mode: 'cosmic', palette: PAL10.emerald, intensity: 0.25 },
      blocks: [{ type: 'component', component: MultiverseState }],
      notes: `INTERACCIÓN: alterna "Antes de la temporada 2" / "Después" para diez conceptos.
Preservar las líneas no protege de todas las amenazas ni de las incursiones. Nada confirma el papel de Loki en Doomsday.
Los nuevos conceptos (deslizamiento, Telar, árbol) están en shared/multiverse/threats.ts (CONCEPTS_LOKI2) para el archivo de capítulos posteriores.`,
    },
    {
      id: 'evaluacion-temporal',
      label: 'Evaluación temporal avanzada',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'cosmic', palette: PAL10.emerald, intensity: 0.25 },
      blocks: [{ type: 'component', component: TemporalExam }],
      notes: `Diez actividades (asignar, test, ordenar). ESPACIO omite / comprueba / avanza; teclas 1–4.
Respuestas: 1 · Endgame: trajes, destino elegido; Loki: involuntario, se deshilacha · 2 · Técnico, autor del manual · 3 · Convertir tiempo en líneas · 4 · Mecanismo de seguridad · 5 · Variante, inventor del siglo XIX · 6 · Finito frente a ilimitado · 7 · Fracaso → intentos → siglos → no basta → destruye el Telar · 8 · Sostener él mismo las líneas · 9 · Árbol multiversal · 10 · Antes: podar, Guardianes; Ahora: vigilar variantes, dejar existir.
Puntuación guardada (c10-telar) y logro "Protectora de las líneas temporales".`,
    },
    {
      id: 'otros-universos',
      label: 'Otros universos existen',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'cosmic', palette: PAL10.cosmic, intensity: 0.3 },
      blocks: [{ type: 'component', component: OtherUniverses, steps: OTHERS_STEPS }],
      notes: `0 · El árbol. ESPACIO 1 → La cámara se aleja y aparecen ventanas a otras realidades (sin identificadores oficiales).
ESPACIO 2 → "MIENTRAS LOKI PROTEGE LAS LÍNEAS TEMPORALES… OTRAS REALIDADES CONTINÚAN SUS PROPIAS HISTORIAS."
ESPACIO 3 → Luz roja y amarilla: expediente con una anomalía relacionada con Wade Wilson (guardado en doomsday:c10). NO cuentes nada de Deadpool & Wolverine.
ESPACIO 4 → CAPÍTULO 11 — OTROS UNIVERSOS ESTÁN EN PELIGRO.`,
    },
  ],
}

export default c10
