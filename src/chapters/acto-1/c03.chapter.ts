import type { Chapter } from '../../types/presentation'
import { ARCHIVE_STEPS, CosmicArchive } from './c03/CosmicArchive'
import { FINAL_STEPS, FinalTransition } from './c03/FinalTransition'
import { GAUNTLET_STEPS, Gauntlet } from './c03/Gauntlet'
import { GemMap, MAP_STEPS } from './c03/GemMap'
import { GemQuiz } from './c03/GemQuiz'
import { GENESIS_STEPS, Genesis } from './c03/Genesis'
import { MIND_STEPS, MindStone } from './c03/MindStone'
import { POWER_STEPS, PowerStone } from './c03/PowerStone'
import { REALITY_STEPS, RealityStone } from './c03/RealityStone'
import { SOUL_STEPS, SoulStone } from './c03/SoulStone'
import { SPACE_STEPS, SpaceStone } from './c03/SpaceStone'
import { TIME_STEPS, TimeStone } from './c03/TimeStone'

/* ═══════════════════════════════════════════════════════════════
   ACTO I · CAPÍTULO 03 — LAS GEMAS DEL INFINITO
   Sin recursos obligatorios: Canvas 2D, SVG y Three.js.
   Los fondos declarados en `background` son OPCIONALES: si el archivo
   existe en public/assets aparece oscurecido detrás; si no, no se ve nada.
   Inventario completo: ASSETS.md (raíz del proyecto).
   ═══════════════════════════════════════════════════════════════ */

const COSMOS = { primary: '#3B1F7A', secondary: '#0A0618', accent: '#E8D9FF', glow: '#9B7CFF', base: '#030208' }

const c03: Chapter = {
  id: 'c03',
  title: 'Las Gemas del Infinito',
  subtitle: 'Seis singularidades',
  music: 'music/acto-1/c03-tema.mp3',
  scenes: [
    /* 1 ─────────────────────────────────────────────────────────── */
    {
      id: 'origen-gemas',
      label: 'El origen de las gemas',
      layout: 'free',
      transition: 'fade',
      background: { video: 'videos/acto-1/c03/origen-universo.mp4', dim: 0.55 },
      atmosphere: { mode: 'cosmic', palette: COSMOS, intensity: 0.03, fog: 0.2 },
      blocks: [{ type: 'component', component: Genesis, steps: GENESIS_STEPS }],
      notes: `Oscuridad total. Habla despacio, como quien cuenta una leyenda.

0 · Un punto de luz. "Antes de la creación…"
ESPACIO 1 → "…existían seis singularidades." Seis chispas giran alrededor del punto. Es lo que cuenta el Coleccionista en Guardianes de la Galaxia.
ESPACIO 2 → BIG BANG. Deja que la explosión respire unos segundos: ondas, nebulosas, millones de partículas.
ESPACIO 3 → "Sus restos se forjaron en seis gemas." Aparecen una a una con su color: Espacio (azul), Mente (amarillo), Realidad (rojo), Poder (morado), Tiempo (verde) y Alma (naranja).
ESPACIO 4 → Título del capítulo y la idea clave: cada gema controla un aspecto de la existencia.

Idea para Fio: "Quien tenga una, tiene muchísimo poder. Quien tenga las seis… puede hacer lo que quiera con el universo." No digas todavía quién quiere reunirlas.`,
    },

    /* 2 ─────────────────────────────────────────────────────────── */
    {
      id: 'archivo-cosmico',
      label: 'El archivo cósmico',
      layout: 'free',
      transition: 'zoom',
      enterSfx: 'boot',
      atmosphere: { mode: 'cosmic', palette: { ...COSMOS, accent: '#F2C14E' }, intensity: 0.12, fog: 0.3 },
      blocks: [{ type: 'component', component: CosmicArchive, steps: ARCHIVE_STEPS }],
      notes: `Seis gemas giran en 3D. Al pasar el puntero, la gema se acelera y brilla.

INTERACCIÓN: deja que Fio haga clic en cualquier gema (o en las fichas de abajo, o teclas 1–6). La cámara viaja hasta ella y se abre su expediente resumido: recipiente, poder y en qué escena se cuenta su historia.
Esc o ESPACIO cierran el expediente. Con el expediente cerrado, ESPACIO pasa a la siguiente escena.

Sugerencia: pídele que elija su favorita "a ciegas", solo por el color, y después cuéntale qué hace.
Clave: casi todas las gemas viajan escondidas dentro de un "recipiente" (un cubo, un cetro, un orbe…). Por eso los personajes tardaron en darse cuenta de que eran lo mismo.`,
    },

    /* 3 ─────────────────────────────────────────────────────────── */
    {
      id: 'gema-espacio',
      label: 'Gema del Espacio',
      layout: 'free',
      transition: 'slide',
      background: { image: 'images/acto-1/c03/fondo-teseracto.jpg', dim: 0.8 },
      atmosphere: { mode: 'cosmic', palette: { primary: '#1B4FBF', secondary: '#06122E', accent: '#BFE2FF', glow: '#3D8BFF', base: '#020611' }, intensity: 0.45, fog: 0.5 },
      blocks: [{ type: 'component', component: SpaceStone, steps: SPACE_STEPS }],
      notes: `Expediente 01 · Azul · Recipiente: el Teseracto.
Poder: manipular el espacio. Abre portales entre dos puntos del universo.

ESPACIO 1 → 1942: en plena Segunda Guerra Mundial, Red Skull lo encuentra y HYDRA fabrica armas con su energía (Capitán América: El primer vengador).
ESPACIO 2 → 1945: tras la caída del Capitán, Howard Stark (el padre de Tony) lo rescata del océano.
ESPACIO 3 → 2012: Loki lo roba y abre el portal sobre Nueva York (Capítulo 02).
ESPACIO 4 → Thor se lleva el Teseracto a Asgard, junto con Loki prisionero.
ESPACIO 5 → REVELACIÓN: el cubo se abre y aparece la gema azul. "El cubo de los capítulos 01 y 02 era solo el recipiente."

INTERACCIÓN (simulador de la derecha): Fio hace clic en un punto (portal de entrada) y en otro (portal de salida). Los viajeros que entran por uno salen por el otro, y la rejilla del espacio se curva. Un tercer clic empieza de nuevo. Explícale: "así cruzaron los Chitauri hasta Nueva York".`,
    },

    /* 4 ─────────────────────────────────────────────────────────── */
    {
      id: 'gema-mente',
      label: 'Gema de la Mente',
      layout: 'free',
      transition: 'slide',
      background: { image: 'images/acto-1/c03/fondo-cetro.jpg', dim: 0.8 },
      atmosphere: { mode: 'electric', palette: { primary: '#8A6A00', secondary: '#1A1400', accent: '#FFE58A', glow: '#FFD23F', base: '#0A0800' }, intensity: 0.4, fog: 0.5 },
      blocks: [{ type: 'component', component: MindStone, steps: MIND_STEPS }],
      notes: `Expediente 02 · Amarillo · Recipiente inicial: el cetro de Loki (el que vimos en el Capítulo 02).
Poder: controla y potencia las mentes.

ESPACIO 1 → Con el cetro, Loki controló a Hawkeye y al Dr. Selvig: en la red aparecen sus nodos, ya "tomados" en amarillo.
ESPACIO 2 → Tras la batalla, el cetro acabó en manos de HYDRA, que experimentó con su energía (se ve en la escena post-créditos de Capitán América: El Soldado de Invierno).
ESPACIO 3 → Esos experimentos despertaron los poderes de los gemelos Maximoff: Wanda (poderes mentales y telequinesis) y Pietro (supervelocidad).
ESPACIO 4 → Más tarde, la gema terminó en la frente de Vision. El nodo central se convierte en "VISION".

IMPORTANTE: NO cuentes todavía cómo nació Vision ni quién es Ultrón: eso es el Capítulo 04. Si pregunta: "lo vemos en el próximo capítulo".

INTERACCIÓN: mover el puntero excita las neuronas cercanas; un clic provoca una descarga. El botón "Control mental" hace que la gema emita ondas que sincronizan toda la red en amarillo: eso es lo que sentía la víctima del cetro.`,
    },

    /* 5 ─────────────────────────────────────────────────────────── */
    {
      id: 'gema-realidad',
      label: 'Gema de la Realidad',
      layout: 'free',
      transition: 'slide',
      background: { image: 'images/acto-1/c03/fondo-eter.jpg', dim: 0.8 },
      atmosphere: { mode: 'embers', palette: { primary: '#8A0F18', secondary: '#1A0406', accent: '#FFC2C2', glow: '#FF2E3A', base: '#0A0203' }, intensity: 0.45, fog: 0.6 },
      blocks: [{ type: 'component', component: RealityStone, steps: REALITY_STEPS }],
      notes: `Expediente 03 · Rojo · Forma conocida: el Éter. No es una piedra sólida: es un fluido rojo, oscuro, casi vivo.
Poder: altera la materia y la propia realidad. Película: Thor: The Dark World (2013).

ESPACIO 1 → Jane Foster, astrofísica y el gran amor de Thor (la conocimos en el Capítulo 01). En Londres, por accidente, el Éter entra en su cuerpo y empieza a enfermarla.
ESPACIO 2 → Malekith, líder de los Elfos Oscuros, seres anteriores al universo. Quiere el Éter para devolverlo todo a la oscuridad.
ESPACIO 3 → Durante la Convergencia (cuando los Nueve Reinos se alinean), Thor lo derrota en Greenwich, Londres. Malekith había sacado el Éter del cuerpo de Jane.
ESPACIO 4 → Asgard entrega el Éter al Coleccionista, en Knowhere: "no es prudente guardar dos gemas juntas" (el Teseracto ya estaba en Asgard).

INTERACCIÓN: el simulador permite a Fio "reescribir la realidad":
· Apariencia: los mismos objetos pasan a piedra, cristal, líquido o Éter.
· Gravedad: desde normal hasta invertida (los objetos caen hacia arriba).
· Fragmentar / Recomponer: la materia se rompe en pedazos y se vuelve a unir.
· Clic sobre un objeto: cambia su forma. Arrastrar: el Éter lo deforma y lo hace girar.`,
    },

    /* 6 ─────────────────────────────────────────────────────────── */
    {
      id: 'gema-poder',
      label: 'Gema del Poder',
      layout: 'free',
      transition: 'slide',
      background: { image: 'images/acto-1/c03/fondo-xandar.jpg', dim: 0.8 },
      atmosphere: { mode: 'cosmic', palette: { primary: '#5B1F9A', secondary: '#14062A', accent: '#E4C7FF', glow: '#A23BFF', base: '#06020D' }, intensity: 0.45, fog: 0.5 },
      blocks: [{ type: 'component', component: PowerStone, steps: POWER_STEPS }],
      notes: `Expediente 04 · Morado · Recipiente: el Orbe. Película: Guardianes de la Galaxia (2014).
Poder: energía pura, capaz de arrasar planetas enteros. Una persona normal que la toca se desintegra.

ESPACIO 1 → Los Guardianes de la Galaxia: Star-Lord (Peter Quill, humano secuestrado de niño), Gamora, Drax (busca venganza contra Ronan), Rocket (un mapache genéticamente modificado, experto en armas) y Groot (un árbol que solo dice "Yo soy Groot").
ESPACIO 2 → DESTACA ESTO: Gamora es hija adoptiva de Thanos. Lo traiciona para que el Orbe no llegue a sus manos. Será muy importante más adelante.
ESPACIO 3 → Ronan, un fanático Kree, buscaba el Orbe para Thanos a cambio de que le ayudara a destruir Xandar. Al descubrir el poder de la gema, decide quedársela.
ESPACIO 4 → Ninguno podía sostener la gema solo. Juntos, tomados de la mano, los Guardianes la controlaron y la volvieron contra Ronan.
ESPACIO 5 → La gema queda protegida por los Nova Corps, la policía galáctica de Xandar.

INTERACCIÓN: Fio mantiene pulsado "Liberar energía". La energía crece, la imagen tiembla, aparecen grietas y al 100 % hay una onda expansiva. Desde el paso 4 aparece "Contener entre los cinco": cinco luces sostienen la energía y la estabilizan, igual que hicieron los Guardianes.`,
    },

    /* 7 ─────────────────────────────────────────────────────────── */
    {
      id: 'gema-tiempo',
      label: 'Gema del Tiempo',
      layout: 'free',
      transition: 'slide',
      background: { image: 'images/acto-1/c03/fondo-kamar-taj.jpg', dim: 0.8 },
      atmosphere: { mode: 'doom', palette: { primary: '#0F6A3A', secondary: '#06180E', accent: '#C8FFD9', glow: '#2FE07A', base: '#030A06' }, intensity: 0.45, fog: 0.5 },
      blocks: [{ type: 'component', component: TimeStone, steps: TIME_STEPS }],
      notes: `Expediente 05 · Verde · Recipiente: el Ojo de Agamotto, el amuleto que Strange lleva al cuello. Película: Doctor Strange (2016).
Poder: adelantar, detener o retroceder el tiempo.

ESPACIO 1 → Stephen Strange era un neurocirujano brillante… y muy arrogante.
ESPACIO 2 → Un accidente de coche le destrozó los nervios de las manos: ya no podía operar.
ESPACIO 3 → Buscando una cura viajó a Nepal, a Kamar-Taj, donde la Anciana le enseñó las artes místicas.
ESPACIO 4 → Dormammu, un ser de la Dimensión Oscura, quería devorar la Tierra. Strange no podía vencerlo… así que lo atrapó en un bucle de tiempo: cada vez que Dormammu lo mataba, el tiempo volvía a empezar. "Dormammu, he venido a negociar." Al final Dormammu se rindió y se fue.

INTERACCIÓN: la secuencia de la manzana, la vela y el reloj es una línea de tiempo real. Fio puede retroceder, detener, avanzar, adelantar ×3 o arrastrar la barra. (En la película, Strange prueba el Ojo con una manzana en la biblioteca de Kamar-Taj.)
Desde el paso 4 aparece "Bucle temporal": la secuencia se repite sin fin y cuenta los bucles, como hizo Strange con Dormammu.`,
    },

    /* 8 ─────────────────────────────────────────────────────────── */
    {
      id: 'gema-alma',
      label: 'Gema del Alma',
      layout: 'free',
      transition: 'fade',
      background: { image: 'images/acto-1/c03/vormir-silueta.jpg', dim: 0.7 },
      atmosphere: { mode: 'embers', palette: { primary: '#8A3A00', secondary: '#1A0A02', accent: '#FFD9AE', glow: '#FF8A1F', base: '#0A0502' }, intensity: 0.12, fog: 0.8 },
      blocks: [{ type: 'component', component: SoulStone, steps: SOUL_STEPS }],
      notes: `Atmósfera de misterio. Baja la voz.

0 · Niebla, brasas y la silueta de un planeta remoto. (Es Vormir, pero NO lo nombres todavía.)
ESPACIO 1 → "Una gema que nadie había visto." Antes de Infinity War, los héroes no sabían dónde estaba ni cómo funcionaba.
ESPACIO 2 → El expediente aparece con todo censurado.
INTERACCIÓN: Fio pulsa "Desclasificar". Solo se desbloquea lo básico (color naranja, la esencia de la vida, ubicación desconocida, recipiente desconocido). "Cómo obtenerla", "Guardián" e "Historia" quedan en ACCESO DENEGADO.
ESPACIO 3 → "Su secreto se revelará más adelante."

IMPORTANTE: no reveles el sacrificio de Gamora ni qué hay en ese planeta. Ese momento está reservado para el capítulo de Infinity War.`,
    },

    /* 9 ─────────────────────────────────────────────────────────── */
    {
      id: 'guantelete',
      label: 'El Guantelete del Infinito',
      layout: 'free',
      transition: 'zoom',
      enterSfx: 'boot',
      atmosphere: { mode: 'embers', palette: { primary: '#7A5A12', secondary: '#1A1206', accent: '#F2C14E', glow: '#FFB43A', base: '#080503' }, intensity: 0.35, fog: 0.5 },
      blocks: [{ type: 'component', component: Gauntlet, steps: GAUNTLET_STEPS }],
      notes: `Actividad de colección. Aclárale a Fio que es un juego: en este punto de la historia NADIE ha reunido las seis gemas.

INTERACCIÓN: elige una gema en el panel de la derecha y toca su engaste en el guantelete (cada engaste tiene un leve tono de su color). Si se equivoca, el engaste tiembla y le dice a qué gema pertenece.
Atajo del presentador: teclas 1–6 colocan directamente cada gema.

Cada gema: vuela hasta su sitio, ilumina el metal, enciende sus venas de energía y suma al contador.
Con las seis: secuencia de energía multicolor y "Seis gemas. Poder sobre la existencia. Una amenaza inimaginable." Se guarda el logro "Colección del Infinito completa" (aparece en el menú principal). "Reiniciar colección" permite repetirlo.

Nota: la colocación de cada gema en el guantelete es didáctica.`,
    },

    /* 10 ────────────────────────────────────────────────────────── */
    {
      id: 'mapa-gemas',
      label: '¿Quién tiene cada gema?',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'cosmic', palette: { ...COSMOS, accent: '#F2C14E', glow: '#7C6BFF' }, intensity: 0.25, fog: 0.4 },
      blocks: [{ type: 'component', component: GemMap, steps: MAP_STEPS }],
      notes: `Mapa de la situación JUSTO ANTES de Avengers: Infinity War (2018). Fio puede hacer clic en cada lugar, en la línea temporal de abajo o usar las teclas 1–6.

· Espacio → Asgard, en la bóveda de Odín (desde 2012). Allí estuvo hasta la destrucción de Asgard. No cuentes todavía qué pasó con él.
· Mente → Tierra, en la frente de Vision (desde 2015).
· Realidad → Knowhere, con el Coleccionista (desde 2013). Knowhere es una colonia minera construida dentro de la cabeza de un ser gigantesco.
· Poder → Xandar, con los Nova Corps (desde 2014).
· Tiempo → Tierra, con Doctor Strange en el Sanctum Sanctorum de Nueva York (desde 2016).
· Alma → ubicación desconocida para casi todos.

Detalle a remarcar: hay DOS gemas en la Tierra. Y algunas de estas ubicaciones cambiarán muy pronto.`,
    },

    /* 11 ────────────────────────────────────────────────────────── */
    {
      id: 'cuestionario-gemas',
      label: 'Cuestionario',
      layout: 'free',
      transition: 'flash',
      enterSfx: 'boot',
      atmosphere: { mode: 'cosmic', palette: { ...COSMOS, accent: '#F2C14E' }, intensity: 0.3, fog: 0.4 },
      blocks: [{ type: 'component', component: GemQuiz }],
      notes: `Dos fases. Mientras no termine, ESPACIO no cambia de escena.

FASE 1 · Emparejamiento: clic en una gema y después en su poder (o al revés). Las parejas correctas se unen con una línea de su color. Solo puntúa si acierta a la primera (★). Teclas 1–6 seleccionan gemas.
Respuestas: Espacio–portales · Mente–mentes · Realidad–materia · Poder–energía destructiva · Tiempo–tiempo · Alma–misterio.

FASE 2 · Seis preguntas de tres tipos:
1) Elegir la gema: ¿dentro del Teseracto? → Espacio
2) Opción múltiple: primer recipiente de la Mente → el cetro de Loki
3) Elegir la gema: el Éter → Realidad
4) Opción múltiple: ¿quién custodiaba el Poder? → Nova Corps, en Xandar
5) Verdadero/falso: Strange y el bucle de Dormammu → Verdadero
6) Elegir la gema: sin ubicación conocida → Alma

Puntuación sobre 12 y rango (12 Guardiana suprema · 9–11 Guardiana del Infinito · 6–8 Custodia en formación · 0–5 Aprendiz cósmica). Al terminar se desbloquea el logro "Guardiana de las Gemas del Infinito". "Repetir" lo reinicia.`,
    },

    /* 12 ────────────────────────────────────────────────────────── */
    {
      id: 'transicion-c04',
      label: 'Transición',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'cosmic', palette: { primary: '#1A1430', secondary: '#05030A', accent: '#C9C2E8', glow: '#5A4C9A', base: '#020104' }, intensity: 0.02, fog: 0.2 },
      blocks: [{ type: 'component', component: FinalTransition, steps: FINAL_STEPS }],
      notes: `Las seis gemas flotan en la oscuridad.

ESPACIO 1 → La atmósfera se tiñe de violeta y dorado (los colores de Thanos, aunque no lo nombres): "Mientras los héroes protegían las gemas, alguien planeaba reunirlas."
ESPACIO 2 → Una grieta divide la pantalla en dos bandos, uno frío y otro cálido: "Pero antes de enfrentarse a esa amenaza, los Avengers tendrían que enfrentarse entre ellos."
ESPACIO 3 → Próximo capítulo · 04 — La caída de los Avengers. Otro ESPACIO cierra el capítulo.

No adelantes nada de Ultrón ni de la guerra civil: solo la sensación de que el equipo está a punto de romperse.`,
    },
  ],
}

export default c03
