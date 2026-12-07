import type { Chapter } from '../../types/presentation'
import { BATTLE18_STEPS, LastBattle, LIFE_STEPS, ManOutOfTime, PEGGY_STEPS, PeggyCarter } from './c18/Memories18'
import { LastMission, MISSION18_STEPS, RETURN18_STEPS, StoneReturn, VORMIR18_STEPS, VormirReturn } from './c18/Mission18'
import { CAPTAIN18_STEPS, CHOICE18_STEPS, NewCaptain, SteveChoice, TIMELINE18_STEPS, TimelineQuestion } from './c18/Choice18'
import { ENCORE18_STEPS, EncoreScene, LOKI18_STEPS, LokiArrives, TEASER18_STEPS, TeaserReturn, WHYLOKI_STEPS, WhyLoki } from './c18/Return18'
import { BOARD18_STEPS, CHAIN18_STEPS, ChainReaction, DOOMBRUCE_STEPS, DoomAndBanner, PiecesBoard, SteveIncursion, THEORY18_STEPS, TVA18_STEPS, TvaCatastrophe } from './c18/Collapse18'
import { END18_STEPS, EndOfUniverses, Exam18, LEGACY18_STEPS, TwoCaptains } from './c18/Finale18'
import { PAL18 } from './c18/data18'

/* ═══════════════════════════════════════════════════════════════
   ACTO V · CAPÍTULO 18 — EL REGRESO DE STEVE ROGERS
   Conecta el final de Avengers: Endgame (2019) con el material
   oficial de Avengers: Doomsday: el avance «Steve Rogers Will
   Return» y el adelanto mostrado en Avengers Endgame: Encore
   (Disney y D23, 29/09/2026). Sin filtraciones argumentales.
   Etiquetas visibles (OriginTag): MCU confirmado · material
   promocional oficial · declaraciones de los directores /
   guionistas · interpretación · teoría no confirmada ·
   reconstrucción hipotética · simulación educativa.
   Identidad: de la nostalgia de los años 40 (azul, rojo, blanco,
   dorado, sepia, relojes, grano) a la TVA, la energía temporal
   verde, las incursiones y el verde oscuro de Doom.
   Piezas reutilizables nuevas: InfinityStoneReturnMap y
   SteveTimelineComparison (shared/legacy), MultiverseCollapseSimulator
   (shared/multiverse). Conexiones: LocalStorage doomsday:c18.
   ═══════════════════════════════════════════════════════════════ */

const THEME = 'music/acto-5/c18-tema.mp3'
const THREAT = 'music/acto-5/c18-amenaza.mp3'

const c18: Chapter = {
  id: 'c18',
  title: 'El regreso de Steve Rogers',
  subtitle: 'De Endgame a Doomsday',
  music: THEME,
  scenes: [
    {
      id: 'fuera-de-su-tiempo',
      label: 'El hombre fuera de su tiempo',
      layout: 'free',
      transition: 'fade',
      music: THEME,
      atmosphere: { mode: 'embers', palette: PAL18.sepia, intensity: 0.1 },
      blocks: [{ type: 'component', component: ManOutOfTime, steps: LIFE_STEPS }],
      notes: `Recupera el final del Capítulo 17 (máscara de Doom que se desvanece → escudo, plataforma, gemas, foto de Peggy, silueta de Steve). Estética nostálgica: sepia, reloj, grano de película.
0 · Título, reloj de época y retrato de Steve.
ESPACIO 1 → Primera mitad de la línea temporal (años 40): antes del suero, 1943, la guerra, Peggy, el sacrificio, el hielo.
ESPACIO 2 → Segunda mitad (mundo moderno): despertar en 2011, Avengers, Civil War, Infinity War, Endgame.
Fio puede tocar cada momento para abrir su ficha (todo es MCU confirmado; referencia a los Capítulos 01–06).
ESPACIO 3 → "SALVÓ AL MUNDO."
ESPACIO 4 → "PERO PERDIÓ LA VIDA QUE QUERÍA VIVIR." (etiqueta INTERPRETACIÓN: frase original de la presentación).`,
    },
    {
      id: 'peggy-carter',
      label: 'Peggy Carter',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'embers', palette: PAL18.sepia, intensity: 0.08 },
      blocks: [{ type: 'component', component: PeggyCarter, steps: PEGGY_STEPS }],
      notes: `Composición de fotografías y recuerdos de época (MCU confirmado). No es una explicación de Agent Carter.
0 · Retrato de Peggy (foto opcional: images/acto-5/c17/peggy-carter.jpg).
ESPACIO 1 → Caen seis fotografías: primer encuentro (1943), la guerra, el baile pendiente, la desaparición, la vida de Peggy, el reencuentro (2014; fallece en 2016).
ESPACIO 2 → Panel de recuerdos: tocar una fotografía la abre.
ESPACIO 3 → "Un baile prometido en 1945 que, durante décadas, pareció imposible."
El baile no se cita con diálogos.`,
    },
    {
      id: 'ultima-batalla',
      label: 'La última batalla',
      layout: 'free',
      transition: 'flash',
      atmosphere: { mode: 'cosmic', palette: PAL18.battle, intensity: 0.22 },
      blocks: [{ type: 'component', component: LastBattle, steps: BATTLE18_STEPS }],
      notes: `Recupera el Capítulo 06 (Avengers: Endgame · MCU confirmado).
ESPACIO 1 → Mjolnir: Steve es digno.
ESPACIO 2 → El escudo dañado por Thanos.
ESPACIO 3 → Los portales: regresan los héroes.
ESPACIO 4 → La derrota de Thanos (guantelete con las seis gemas).
ESPACIO 5 → El sacrificio de Tony + "Steve todavía tenía una última responsabilidad: devolver las gemas".`,
    },
    {
      id: 'ultima-mision',
      label: 'La última misión',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'cosmic', palette: PAL18.quantum, intensity: 0.18 },
      blocks: [{ type: 'component', component: LastMission, steps: MISSION18_STEPS }],
      notes: `La plataforma cuántica (diseño conceptual; foto opcional images/acto-5/c18/endgame-plataforma.jpg).
ESPACIO 1 → Steve, Bruce (opera la plataforma), Sam y Bucky. La misión: devolver cada gema al momento exacto del que se tomó.
ESPACIO 2 → También lleva Mjolnir.
ESPACIO 3 → Preparación del traje cuántico (líneas que se encienden; lista: traje, partículas Pym, navegador temporal). Representación conceptual.
ESPACIO 4 → El maletín con las seis gemas: Fio puede tocar cada gema para recordar su poder (datos del Capítulo 03).
ESPACIO 5 → La plataforma se activa: "Steve parte."`,
    },
    {
      id: 'devolver-gemas',
      label: 'Devolver las Gemas del Infinito',
      layout: 'free',
      transition: 'zoom',
      atmosphere: { mode: 'cosmic', palette: PAL18.quantum, intensity: 0.16 },
      blocks: [{ type: 'component', component: StoneReturn, steps: RETURN18_STEPS }],
      notes: `InfinityStoneReturnMap (componente reutilizable). Mapa temporal CONCEPTUAL, sin orden ni ruta.
0 · Destinos: 2012 Nueva York (Mente, Tiempo) · 2013 Asgard (Realidad, Mjolnir) · 2014 Morag (Poder) · 2014 Vormir (Alma) · 1970 Campamento Lehigh (Espacio).
Fio toca un destino: se abre un portal y la ficha muestra dónde se obtuvo cada objeto, quién lo recuperó en Endgame, por qué debe devolverse y qué ocurrió entonces.
Aviso permanente (RECONSTRUCCIÓN HIPOTÉTICA): reconstruye los objetivos conocidos de la misión; la película no muestra el recorrido ni el orden de las devoluciones.
ESPACIO 1 → Sello "Orden de las devoluciones · no mostrado".`,
    },
    {
      id: 'regreso-vormir',
      label: 'El regreso a Vormir',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'embers', palette: PAL18.vormir, intensity: 0.12 },
      blocks: [{ type: 'component', component: VormirReturn, steps: VORMIR18_STEPS }],
      notes: `Escena breve sobre la Gema del Alma.
0 · Vormir (representación conceptual; imagen opcional images/acto-5/c18/vormir.jpg).
ESPACIO 1 → Recuperados: Red Skull como guardián, el sacrificio de Natasha, la obtención de la gema; la misión incluía devolverla, pero no se muestra cómo.
ESPACIO 2 → Silueta de Steve frente a Vormir: RECONSTRUCCIÓN HIPOTÉTICA.
ESPACIO 3 → Lo que NO se afirma: encuentro o conversación con Red Skull, ni que devolver la gema recupere a Natasha. Declaración de los guionistas (Fandango, 2019): qué ocurre al devolverla es una pregunta "para otro momento".`,
    },
    {
      id: 'decision-steve',
      label: 'La decisión de Steve',
      layout: 'free',
      transition: 'fade',
      music: null,
      atmosphere: { mode: 'cosmic', palette: PAL18.quantum, intensity: 0.14 },
      blocks: [{ type: 'component', component: SteveChoice, steps: CHOICE18_STEPS }],
      notes: `Escena emocional SIN música del capítulo (espacio para el fragmento oficial: videos/acto-5/c18/endgame-baile.mp4, botón "Ver el baile" si existe).
0 · La plataforma cuántica.
ESPACIO 1 → Transición a una casa de mediados del siglo XX: luz cálida, cámara lenta.
ESPACIO 2 → Steve y Peggy bailan (siluetas). Panel: el baile prometido en 1945 (MCU confirmado).
ESPACIO 3 → "POR PRIMERA VEZ…"
ESPACIO 4 → "STEVE ELIGIÓ VIVIR SU PROPIA VIDA." Etiqueta INTERPRETACIÓN: texto narrativo original.`,
    },
    {
      id: 'nuevo-capitan',
      label: 'El nuevo Capitán América',
      layout: 'free',
      transition: 'fade',
      music: THEME,
      atmosphere: { mode: 'cosmic', palette: PAL18.lake, intensity: 0.08 },
      blocks: [{ type: 'component', component: NewCaptain, steps: CAPTAIN18_STEPS }],
      notes: `El banco junto al lago (MCU confirmado; vídeo opcional videos/acto-5/c18/endgame-escudo-sam.mp4).
ESPACIO 1 → Steve anciano en el banco: ha vivido durante décadas.
ESPACIO 2 → El escudo pasa a Sam: decide transmitir el legado.
ESPACIO 3 → Expediente de Sam (Capítulos 07 y 12): en The Falcon and the Winter Soldier acepta la responsabilidad.
ESPACIO 4 → Lo que NO se afirma: que Steve muriera después (no está mostrado) ni que su regreso sustituya a Sam.`,
    },
    {
      id: 'linea-temporal',
      label: '¿Qué ocurrió con la línea temporal?',
      layout: 'free',
      transition: 'slide',
      atmosphere: { mode: 'tva', palette: PAL18.quantum, intensity: 0.14 },
      blocks: [{ type: 'component', component: TimelineQuestion, steps: TIMELINE18_STEPS }],
      notes: `SteveTimelineComparison (componente reutilizable). Solo una interpretación activa a la vez.
A · LÍNEA TEMPORAL ALTERNATIVA (DECLARACIONES DE LOS DIRECTORES): Joe Russo (Fox 5, 2019, recogido por /Film): Steve crea una realidad ramificada; existiría allí junto a un segundo Capitán América congelado; cómo vuelve al banco sería "una historia para otro momento".
B · MISMA LÍNEA TEMPORAL (DECLARACIONES DE LOS GUIONISTAS): Markus y McFeely (Fandango, 03/05/2019): quedarse no crea una línea nueva; desde el 48 hay dos Steve Rogers, uno congelado.
Fio alterna, toca acontecimientos (versiones de Steve: congelado, con Peggy, viajero, anciano) y compara con las reglas de Endgame (la Ancestral) y Loki (eventos Nexus).
ESPACIO 1 → Aclaración: diferencias públicas entre los realizadores; no son dos hechos confirmados a la vez.
ESPACIO 2 → Sello: sin resolución oficial en el material revisado (03/12/2026).`,
    },
    {
      id: 'regreso-anunciado',
      label: 'El regreso anunciado',
      layout: 'free',
      transition: 'fade',
      music: null,
      atmosphere: { mode: 'embers', palette: PAL18.forties, intensity: 0.08 },
      blocks: [{ type: 'component', component: TeaserReturn, steps: TEASER18_STEPS }],
      notes: `Avance oficial "Steve Rogers Will Return | Avengers: Doomsday in Theaters December 18, 2026" (Marvel Entertainment, YouTube UiMg566PREA). PRIORIDAD ALTA en ASSETS.md: videos/acto-5/c18/steve-rogers-will-return.mp4 (botón "Ver el avance oficial" si existe).
0 · Pantalla de cine preparada para el avance.
ESPACIO 1 → Lo que muestra (MATERIAL PROMOCIONAL OFICIAL, descripción de ABC7 del 23/12/2025): llega en moto a una casa, entra, saca su traje del Capitán América, sostiene a un bebé; rótulo final. Sin diálogos.
ESPACIO 2 → Sin confirmar: nombre del bebé, poderes, importancia, quién es su madre (no aparece en la descripción) y por qué saca el traje. No se dice que sea un héroe de los cómics.
ESPACIO 3 → "STEVE ROGERS WILL RETURN."
ESPACIO 4 → "AVENGERS: DOOMSDAY" · 18/12/2026.`,
    },
    {
      id: 'endgame-encore',
      label: 'Avengers Endgame: Encore',
      layout: 'free',
      transition: 'slide',
      music: THEME,
      atmosphere: { mode: 'cosmic', palette: PAL18.battle, intensity: 0.14 },
      blocks: [{ type: 'component', component: EncoreScene, steps: ENCORE18_STEPS }],
      notes: `Fuente: Disney y D23, 29/09/2026. Tráiler oficial de Encore (YouTube L2NAh3CIdig, "In Theaters Sep 25"): videos/acto-5/c18/endgame-encore-trailer.mp4.
ESPACIO 1 → 2019: el final original de Endgame (MCU confirmado).
ESPACIO 2 → 2026: reestreno el 25/09/2026 en IMAX e Infinity Vision; adelanto extendido y exclusivo de Doomsday; ~86 M$ en su estreno mundial. Aclarar: el adelanto es material de Doomsday y no implica cambios en el montaje de Endgame.
ESPACIO 3 → Declaraciones de Anthony Russo (paráfrasis): Endgame era un final de historias; para continuar había que retomar la historia donde se dejó.`,
    },
    {
      id: 'loki-casa-steve',
      label: 'Loki llega a la casa de Steve',
      layout: 'free',
      transition: 'fade',
      music: null,
      atmosphere: { mode: 'embers', palette: PAL18.home, intensity: 0.1 },
      blocks: [{ type: 'component', component: LokiArrives, steps: LOKI18_STEPS }],
      notes: `Revelación central. Fuente principal: Disney (29/09/2026): Endgame dio a Steve y Peggy "un final feliz un siglo después" y Encore mostró lo rápido que cambian las cosas cuando Loki "came knocking" (llamó a la puerta).
0 · Casa de época, luz cálida.
ESPACIO 1 → Ambiente familiar (siluetas de Steve y Peggy, reloj). Panel: el final feliz (MCU).
ESPACIO 2 → Interrupción: llamada a la puerta. Panel con la frase de Disney (MATERIAL PROMOCIONAL OFICIAL).
ESPACIO 3 → Silueta de Loki y la luz vira al verde.
ESPACIO 4 → Expediente de Loki (Capítulos 08 y 10).
ESPACIO 5 → Lo que NO se afirma: diálogos, mecanismo de llegada, que haya abandonado el trono o que culpe a Steve.
Nota: la casa es una representación conceptual; el artículo no la describe. Espacio para imágenes oficiales (images/acto-5/c18/encore-loki.jpg).`,
    },
    {
      id: 'por-que-loki',
      label: '¿Por qué Loki busca a Steve?',
      layout: 'free',
      transition: 'slide',
      music: THREAT,
      atmosphere: { mode: 'tva', palette: PAL18.green, intensity: 0.16 },
      blocks: [{ type: 'component', component: WhyLoki, steps: WHYLOKI_STEPS }],
      notes: `Pantalla de investigación (empieza la música de amenaza).
ESPACIO 1 → CONFIRMADO: Loki aparece en el material adicional de Encore en relación con Steve y Peggy (Disney/D23).
ESPACIO 2 → CONTEXTO CONOCIDO: Loki sostiene las líneas temporales al final de su temporada 2 (Capítulo 10).
ESPACIO 3 → PREGUNTAS PENDIENTES: ¿por qué busca a Steve?, ¿qué amenaza?, ¿qué papel tendrá su vida con Peggy?, ¿relación con Doomsday? Al tocar una: "sin respuesta oficial". No responder con teorías.`,
    },
    {
      id: 'tva-catastrofe',
      label: 'La TVA detecta una catástrofe',
      layout: 'free',
      transition: 'flash',
      atmosphere: { mode: 'tva', palette: PAL18.tva, intensity: 0.18 },
      blocks: [{ type: 'component', component: TvaCatastrophe, steps: TVA18_STEPS }],
      notes: `Fuente: Disney/D23: Mobius (Owen Wilson), Casey (Eugene Cordero) y OB (Ke Huy Quan) observan el colapso del multiverso mediante una cadena de incursiones simultáneas.
0 · Monitor de la TVA con el árbol multiversal (MultiverseTree).
ESPACIO 1 → Mobius, Casey y OB (expedientes del Capítulo 10).
ESPACIO 2 → El árbol se vuelve inestable y aparecen alertas en ramas SIN identificar.
ESPACIO 3 → Joe Russo (traducción): la TVA existe para evitar que las líneas colapsen y ahora colapsan todas a la vez; en ese metraje se ve el final de miles de universos en segundos.
ESPACIO 4 → Botón para ver una incursión con el simulador del Capítulo 09 (alterna con el árbol). No se nombran universos destruidos; no se muestra Tierra-616, 828 ni 10005 como destruidas.`,
    },
    {
      id: 'reaccion-cadena',
      label: 'Una reacción en cadena',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'tva', palette: PAL18.incursion, intensity: 0.18 },
      blocks: [{ type: 'component', component: ChainReaction, steps: CHAIN18_STEPS }],
      notes: `MultiverseCollapseSimulator (componente reutilizable · SIMULACIÓN EDUCATIVA, parámetros ficticios).
0 · Red de universos estables. Fio puede: "Una incursión aislada" (un par colisiona y la red sigue estable), "Múltiples incursiones" (cada colisión desestabiliza a los vecinos: reacción en cadena), "Reiniciar". Contadores y alertas ficticios.
ESPACIO 1 → Lo que dijeron los directores: miles de universos en segundos (Disney).
ESPACIO 2 → Lo que no sabemos: el mecanismo exacto. Disney: quién o qué lo causó seguirá siendo un misterio, por ahora.`,
    },
    {
      id: 'doom-banner',
      label: 'Doctor Doom y Bruce Banner',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'doom', palette: PAL18.doom, intensity: 0.2 },
      blocks: [{ type: 'component', component: DoomAndBanner, steps: DOOMBRUCE_STEPS }],
      notes: `Fuente: Disney (29/09/2026): "Dr. Doom … collecting Bruce Banner … for reasons unknown" (recogiendo a Bruce por razones desconocidas).
ESPACIO 1 → Expediente de Doom (Capítulo 17).
ESPACIO 2 → Expediente de Bruce (Capítulo 12).
ESPACIO 3 → CONEXIÓN CONFIRMADA (material promocional oficial) y la frase de la fuente.
ESPACIO 4 → MOTIVACIÓN: DESCONOCIDA. No se afirma secuestro, radiación gamma, ser ancla ni arma. La conexión se guarda para el Capítulo 20 (doomsday:c18.doomBruceAt).`,
    },
    {
      id: 'piezas-conectan',
      label: 'Todas las piezas comienzan a conectarse',
      layout: 'free',
      transition: 'slide',
      atmosphere: { mode: 'tva', palette: PAL18.green, intensity: 0.18 },
      blocks: [{ type: 'component', component: PiecesBoard, steps: BOARD18_STEPS }],
      notes: `Tablero multiversal SIN hilos causales. Diez piezas: advertencia de Clea, incursiones (MoM), sacrificio de Loki, advertencia de Samuel Sterns, Monica atrapada, nave de los Cuatro Fantásticos, Doom junto a Franklin, Loki visita a Steve y Peggy, Doom va a por Bruce, la TVA observa el colapso.
Al tocar una pieza: película/serie o fuente, lo que se sabe y la pregunta pendiente (etiqueta MCU o material promocional).
ESPACIO 1 → "Que aparezcan juntos no significa que uno haya provocado otro."`,
    },
    {
      id: 'steve-incursion',
      label: '¿Steve provocó una incursión?',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'tva', palette: PAL18.tva, intensity: 0.14 },
      blocks: [{ type: 'component', component: SteveIncursion, steps: THEORY18_STEPS }],
      notes: `Análisis de teorías (TEORÍA NO CONFIRMADA).
ESPACIO 1 → Cuatro conceptos: viaje temporal, ramificación, evento Nexus, incursión (Capítulos 06, 08, 09). Fio puede tocarlos.
ESPACIO 2 → "≠" entre ellos: viajar al pasado o crear una rama no significa automáticamente provocar una incursión.
ESPACIO 3 → La teoría (algunas personas la relacionan con la decisión de Steve) como hipótesis, y lo que NO se afirma: que Steve sea responsable ni que la TVA quiera castigarlo.`,
    },
    {
      id: 'dos-capitanes',
      label: 'Dos generaciones del Capitán América',
      layout: 'free',
      transition: 'slide',
      music: THEME,
      atmosphere: { mode: 'cosmic', palette: PAL18.battle, intensity: 0.14 },
      blocks: [{ type: 'component', component: TwoCaptains, steps: LEGACY18_STEPS }],
      notes: `Comparación Steve / Sam (CompareBoard).
0 · Retratos y el escudo.
ESPACIO 1 → Comparación: origen, capacidades, Avengers, escudo, última situación (Steve: regreso anunciado; Sam: Capitán América actual que quiere reconstruir a los Avengers).
ESPACIO 2 → "Dos etapas de un mismo legado" (interpretación).
ESPACIO 3 → No se afirma que Steve recupere el escudo ni un conflicto entre ambos. Expedientes preparados para el capítulo final (doomsday:c18.legacyFilesAt).`,
    },
    {
      id: 'evaluacion-temporal',
      label: 'Evaluación temporal',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'cosmic', palette: PAL18.quantum, intensity: 0.12 },
      blocks: [{ type: 'component', component: Exam18 }],
      notes: `Diez actividades (Evaluation): última misión, gemas y destinos, decisión de Steve, legado a Sam, interpretaciones (directores/guionistas), qué confirma el avance, Loki en Encore, qué observa la TVA, confirmado o teoría, rama ≠ incursión.
ESPACIO sin responder = saltar actividad. Resultado real en progress.scores (c18-legado). Al terminar: logro GUARDIANA DEL LEGADO DEL CAPITÁN AMÉRICA.`,
    },
    {
      id: 'final-universos',
      label: 'El final de los universos',
      layout: 'free',
      transition: 'fade',
      music: THREAT,
      atmosphere: { mode: 'tva', palette: PAL18.incursion, intensity: 0.2 },
      blocks: [{ type: 'component', component: EndOfUniverses, steps: END18_STEPS }],
      notes: `Transición hacia Secret Wars (sin desarrollar sus acontecimientos). Marca el capítulo como completado.
0 · El árbol multiversal se vuelve inestable.
ESPACIO 1 → Red de universos (MultiverseCollapseSimulator): incursiones múltiples.
ESPACIO 2 → Las señales se apagan; fragmentos de mundos y distorsiones.
ESPACIO 3 → "¿QUÉ OCURRE CUANDO YA NO QUEDAN UNIVERSOS QUE SALVAR?"
ESPACIO 4 → Silueta de Doctor Doom con capa blanca: REFERENCIA A LOS CÓMICS, no un diseño confirmado para Doomsday.
ESPACIO 5 → "PARA COMPRENDER LO QUE PODRÍA VENIR…"
ESPACIO 6 → "…DEBEMOS CONOCER UNA DE LAS HISTORIAS MÁS IMPORTANTES DE MARVEL."
ESPACIO 7 → "CAPÍTULO 19 — SECRET WARS".`,
    },
  ],
}

export default c18
