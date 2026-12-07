import type { Chapter } from '../../types/presentation'
import { TVA_PAL } from '../shared/tva/tvaTheme'
import { GOBI_STEPS, Gobi, TVA_STEPS, WelcomeTva } from './c08/Arrival'
import { ALIOTH_STEPS, Alioth, TheVoid, VOID_STEPS, VoidLokis } from './c08/Void'
import { CITADEL_STEPS, Citadel, DECISION_STEPS, ImpossibleChoice, KANG_STEPS, KangVariants, MultiversalWar, WAR_STEPS } from './c08/Citadel'
import { DEATH_STEPS, DifferentTva, HwrDeath, OTHER_TVA_STEPS, OUT_STEPS, OutOfControl, TvaExam } from './c08/Ending'
import { DESTINY_STEPS, Destiny, FUGITIVE_STEPS, FugitiveVariant, GEMS_STEPS, UselessGems } from './c08/Inside'
import { MULTI_STEPS, SACRED_STEPS, SacredTimeline, VARIANT_STEPS, WhatIsMultiverse, WhatIsVariant } from './c08/Multiverse'
import { NEXUS_STEPS, NexusEvents, SIM_STEPS, TvaSimulator } from './c08/Nexus'
import { LAMENTIS_STEPS, LIE_STEPS, Lamentis, SYLVIE_STEPS, SylvieFile, TvaLie } from './c08/Sylvie'

/* ═══════════════════════════════════════════════════════════════
   ACTO II · CAPÍTULO 08 — ENTENDIENDO EL MULTIVERSO
   Loki, temporada 1. Simulador cinematográfico de la TVA.
   Identidad visual reutilizable en src/chapters/shared/tva/
   (naranja/ámbar, marrón, CRT, expedientes, puertas temporales).
   Expediente de agente temporal de Fio: LocalStorage doomsday:c08.
   Etiquetas en pantalla: Hecho de la serie · Relato de un personaje ·
   Versión oficial de la TVA · Simulación educativa.
   ═══════════════════════════════════════════════════════════════ */

const THEME = 'music/acto-2/c08-tema.mp3'

const c08: Chapter = {
  id: 'c08',
  title: 'Entendiendo el multiverso',
  subtitle: 'Loki · temporada 1',
  music: THEME,
  scenes: [
    /* 1 ─────────────────────────────────────────────────────────── */
    {
      id: 'anomalia-2012',
      label: 'La anomalía de 2012',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'electric', palette: { primary: '#1a3a6a', secondary: '#060a14', accent: '#CFE0FF', glow: '#6ab4ff', base: '#03050a' }, intensity: 0.2 },
      blocks: [{ type: 'component', component: Gobi, steps: GOBI_STEPS }],
      notes: `Arranque del capítulo: retomamos exactamente donde lo dejamos en el Capítulo 06 (y en la anomalía del final del 07).

0 · Repetición en un monitor: el Teseracto resbala hasta Loki y desaparece (si Fio vio esa escena, abajo aparece la fecha guardada en su expediente).
ESPACIO 1 → Desierto de Gobi (Mongolia). Loki aterriza y se presenta ante los habitantes con su frase sobre su "glorioso propósito".
ESPACIO 2 → Se abren puertas naranjas: agentes de la TVA. Le quitan el Teseracto y lo arrestan por "crímenes contra la Sagrada Línea Temporal".
ESPACIO 3 → Comparación visual: tronco común (Thor 2011, Nueva York 2012) y dos caminos. Verde: el Loki que conocemos (Frigga, Ragnarok, muere en Infinity War). Naranja: la variante de 2012.
ESPACIO 4 → Fichas de identidad de los dos Loki.
ESPACIO 5 → Idea clave: NO es el Loki que murió. Hasta 2012 son idénticos; después, dos historias.

Ejemplo sencillo: dos copias del mismo diario hasta una página; a partir de ahí cada copia se escribe distinta.`,
    },

    /* 2 ─────────────────────────────────────────────────────────── */
    {
      id: 'bienvenida-tva',
      background: { image: 'images/acto-2/c08/fondo-tva.jpg', dim: 0.8 },
      label: 'Bienvenida a la TVA',
      layout: 'free',
      transition: 'flash',
      atmosphere: { mode: 'tva', palette: TVA_PAL.office, intensity: 0.1 },
      blocks: [{ type: 'component', component: WelcomeTva, steps: TVA_STEPS }],
      notes: `Toda la interfaz se transforma: a partir de aquí, Fio es una agente en formación.

0 · Terminal personal: "AGENTE FIO · ACCESO AUTORIZADO · DEPARTAMENTO DE VARIACIONES TEMPORALES" (se escribe sola; espera unos segundos).
ESPACIO 1 → La Autoridad de Variación Temporal: existe fuera del tiempo. Cazadores y Minutemen (B-15), analistas (Mobius), jueces (Renslayer). El emblema es propio de la presentación, no el logotipo oficial.
ESPACIO 2 → Miss Minutes (recurso provisional: reloj genérico hasta tener la imagen real). Presenta el vídeo de orientación. Cada tarjeta lleva la etiqueta "Versión oficial de la TVA":
  · 1 · Hubo una guerra multiversal.
ESPACIO 3 → 2 · Los Guardianes del Tiempo la terminaron y organizaron las realidades.
ESPACIO 4 → 3 · La TVA protege la Sagrada Línea Temporal.
ESPACIO 5 → 4 · Las desviaciones (variantes) son amenazas.
ESPACIO 6 → Sello "VERSIÓN INCOMPLETA": esta explicación institucional oculta parte de la verdad. No digas todavía qué; lo descubriremos en Lamentis (12), la mentira de la TVA (13) y la guerra multiversal (18).

Si existe videos/acto-2/c08/orientacion-miss-minutes.mp4 aparece un botón para reproducirlo.`,
    },

    /* 3 ─────────────────────────────────────────────────────────── */
    {
      id: 'que-es-multiverso',
      label: '¿Qué es el multiverso?',
      layout: 'free',
      transition: 'zoom',
      atmosphere: { mode: 'cosmic', palette: TVA_PAL.multiverse, intensity: 0.35 },
      blocks: [{ type: 'component', component: WhatIsMultiverse, steps: MULTI_STEPS }],
      notes: `Lenguaje muy sencillo. TODOS los ejemplos son inventados (etiqueta "Simulación educativa"): no son acontecimientos del MCU.

0 · Una esfera = un universo: una realidad completa con su espacio, su historia y sus habitantes.
ESPACIO 1 → Muchas esferas: el multiverso.
ESPACIO 2 → El punto blanco: versiones alternativas de una misma persona (usamos a Fio como ejemplo: en la Realidad 117 estudió música).
ESPACIO 3 → Cada realidad puede tener acontecimientos y características distintas (dinosaurios, una Luna con anillos…).

INTERACCIÓN: toca cualquier esfera para ver "lo que se parece" y "lo que cambia".
No menciones todavía X-Men ni Cuatro Fantásticos.`,
    },

    /* 4 ─────────────────────────────────────────────────────────── */
    {
      id: 'sagrada-linea',
      label: 'La Sagrada Línea Temporal',
      layout: 'free',
      transition: 'slide',
      atmosphere: { mode: 'tva', palette: TVA_PAL.office, intensity: 0.25 },
      blocks: [{ type: 'component', component: SacredTimeline, steps: SACRED_STEPS }],
      notes: `Monitor temporal. La línea trenzada fluye de izquierda (pasado) a derecha (futuro).

0 · La línea aparece en el monitor.
ESPACIO 1 → Empiezan a brotar pequeñas ramas naranjas y la TVA las corta enseguida: contador de "ramificaciones podadas". Es la idea de control.
ESPACIO 2 → Aparecen los acontecimientos del Acto I (1943, 1995, 2008, 2012, 2015, 2016, 2018, 2023). Usa ◀ ▶ o toca los puntos para mover el cursor.
  · En 2012 nace una rama naranja con una variante que se poda: la fuga de Loki. Según la TVA, el viaje de los Avengers "tenía que ocurrir"; la fuga de Loki, no.
ESPACIO 3 → Matiz importante: la Sagrada Línea Temporal NO es necesariamente un único universo aislado. Es una estructura temporal controlada: la TVA decide qué ramas crecen, para impedir que surjan ciertas variantes peligrosas.`,
    },

    /* 5 ─────────────────────────────────────────────────────────── */
    {
      id: 'que-es-variante',
      label: '¿Qué es una variante?',
      layout: 'free',
      transition: 'zoom',
      atmosphere: { mode: 'tva', palette: TVA_PAL.office, intensity: 0.3 },
      blocks: [{ type: 'component', component: WhatIsVariant, steps: VARIANT_STEPS }],
      notes: `Definición: una variante es otra versión de la misma persona, nacida en otra línea temporal o en otra rama.

0 · Definición.
ESPACIO 1 → Fichas de identidad temporal: Loki del universo principal, Loki de 2012, Sylvie (se presenta a fondo en la escena 11) y un expediente sellado (otras variantes, escena 15).
INTERACCIÓN: toca dos fichas para compararlas (apariencia, personalidad, historia, decisiones, destino/procedencia).
ESPACIO 2 → Las variantes no tienen por qué parecerse físicamente: otro género, otra edad… o incluso otra especie (anticipa al caimán sin explicarlo).`,
    },

    /* 6 ─────────────────────────────────────────────────────────── */
    {
      id: 'nexus',
      label: 'Acontecimientos Nexus',
      layout: 'free',
      transition: 'slide',
      atmosphere: { mode: 'tva', palette: TVA_PAL.office, intensity: 0.25 },
      blocks: [{ type: 'component', component: NexusEvents, steps: NEXUS_STEPS }],
      notes: `SIMULACIÓN EDUCATIVA con acontecimientos hipotéticos.

0 · Qué es un Nexus en Loki: una desviación que crea una rama que se separa de la línea vigilada; la TVA lo detecta como alerta.
ESPACIO 1 → Simulador. Tres decisiones con dos opciones ("Previsto" / "Diferente"):
  · La inventora y el rey → la opción diferente crea una rama real (animada). Pulsar otra vez crea sub-ramas.
  · Té o café → variación mínima: un anillo verde y ninguna rama.
  · "Dejar evolucionar": las ramas generan sub-ramas solas. Indicadores: ramas, alertas y divergencia (gráfica con umbral). Al superar el 60%: "ALERTA NEXUS · la TVA intervendría".
  · "Restablecer" lo deja como al principio.
ESPACIO 2 → Matiz: no toda decisión es un Nexus ni obliga a intervenir.`,
    },

    /* 7 ─────────────────────────────────────────────────────────── */
    {
      id: 'simulador-tva',
      label: 'Simulador de la TVA',
      layout: 'free',
      transition: 'zoom',
      atmosphere: { mode: 'tva', palette: TVA_PAL.office, intensity: 0.25 },
      blocks: [{ type: 'component', component: TvaSimulator, steps: SIM_STEPS }],
      notes: `Interacción principal del capítulo. Deja a Fio manejarla con calma. Es una SIMULACIÓN EDUCATIVA (etiqueta arriba a la derecha).

Consola:
· Generar ramificación: desde la línea principal o, si hay una seleccionada, desde ella.
· Toca una línea en el monitor para seleccionarla (se ve blanca). Toca un hueco para deseleccionar.
· Inspeccionar: año de nacimiento, divergencia, habitantes (estimación ficticia), variantes, profundidad.
· Detectar variantes: barrido rojo; algunas ramas quedan marcadas (anillo rojo). Suma anomalías.
· Simular poda: poda la seleccionada (y sus sub-ramas) o, sin selección, todas las marcadas. La rama se encoge en rojo.
· Restablecer.
Contadores reales (líneas activas, anomalías, podas) y aguja de "carga temporal": al pasar el umbral aparece "UMBRAL DE RAMIFICACIÓN SUPERADO". El récord se guarda en doomsday:c08.

ESPACIO 1 → Reflexión: cada línea podada era una realidad con personas. La TVA no es necesariamente moralmente correcta. Buena pregunta para Fio: "¿te sentiste cómoda pulsando 'podar'?"`,
    },

    /* 8 ─────────────────────────────────────────────────────────── */
    {
      id: 'gemas-inutiles',
      label: 'Las Gemas no funcionan aquí',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'embers', palette: { primary: '#B3121B', secondary: '#1A0607', accent: '#D9A72B', glow: '#FF4A2B', base: '#0A0505' }, intensity: 0.4 },
      blocks: [{ type: 'component', component: UselessGems, steps: GEMS_STEPS }],
      notes: `Contraste con el Acto I.

0 · Las seis gemas del Acto I, brillando: lo más poderoso que habíamos visto.
ESPACIO 1 → En la TVA, Loki abre el cajón de un empleado (Casey) y está lleno de Gemas del Infinito. Algunos las usan como pisapapeles.
ESPACIO 2 → INTERACCIÓN: toca una gema (o "Introducir todas") para meterla en la TVA: pierde brillo y su barra de energía cae casi a cero.
ESPACIO 3 → Loki intenta escapar con el Teseracto y usar sus trucos: sin efecto. Así lo muestra la serie DENTRO de la TVA; no es una regla sobre cómo funcionan las gemas en todos los universos.`,
    },

    /* 9 ─────────────────────────────────────────────────────────── */
    {
      id: 'destino-loki',
      label: 'Loki descubre su destino',
      layout: 'free',
      transition: 'slide',
      atmosphere: { mode: 'tva', palette: TVA_PAL.office, intensity: 0.3 },
      blocks: [{ type: 'component', component: Destiny, steps: DESTINY_STEPS }],
      notes: `0 · Mobius M. Mobius: analista de la TVA, investiga variantes peligrosas. Quiere que Loki le ayude a atrapar a una variante que ataca a la TVA (que también es un Loki). Le encantan las motos de agua.
ESPACIO 1 → Sala de proyección: archivos temporales del futuro que este Loki no vivió. Se reproduce el primero; toca cualquiera para reproducirlo:
  · La muerte de Frigga (The Dark World): Loki le indicó el camino a un atacante que acabó matándola.
  · Su relación con Thor.
  · La reconciliación (Ragnarok).
  · La muerte a manos de Thanos (Infinity War).
ESPACIO 2 → "2012 · este Loki está aquí": todo eso es futuro para él. Lo ve como espectador.
ESPACIO 3 → Cómo le cambia: dolor, comprensión de sí mismo, ganas de cambiar. Admite que gran parte de su crueldad era una máscara y acepta ayudar a Mobius. (Las barras son una interpretación visual.)`,
    },

    /* 10 ────────────────────────────────────────────────────────── */
    {
      id: 'variante-fugitiva',
      label: 'La variante fugitiva',
      layout: 'free',
      transition: 'zoom',
      atmosphere: { mode: 'tva', palette: TVA_PAL.office, intensity: 0.3 },
      blocks: [{ type: 'component', component: FugitiveVariant, steps: FUGITIVE_STEPS }],
      notes: `0 · Tablero del caso: una variante ataca a Minutemen, roba cargas de reinicio y desaparece sin rastro.
ESPACIO 1 → La pista de Loki. Simulación conceptual: una línea temporal normal…
ESPACIO 2 → …que termina en un apocalipsis (todo se destruye).
ESPACIO 3 → Una pequeña alteración justo antes del final no cambia el resultado general: no hay rama y la TVA no ve nada.
  INTERACCIÓN: compara "Justo antes del final" con "Mucho antes del apocalipsis" (ahí sí nace una rama y salta la alerta).
ESPACIO 4 → Pompeya (79 d.C.): Loki y Mobius prueban la teoría con un gran alboroto antes de la erupción; ninguna rama. Alabama, 2050: un huracán devastador; en un supermercado, la variante les tiende una trampa.
ESPACIO 5 → La variante activa las cargas robadas en muchos puntos de la historia (lluvia de ramas), cruza una puerta y Loki la sigue. Su nombre se revela en la siguiente escena.`,
    },

    /* 11 ────────────────────────────────────────────────────────── */
    {
      id: 'sylvie',
      label: 'Sylvie',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'tva', palette: { primary: '#8A6A1A', secondary: '#1a1206', accent: '#FFE6A0', glow: '#E8B23A', base: '#070502' }, intensity: 0.3 },
      blocks: [{ type: 'component', component: SylvieFile, steps: SYLVIE_STEPS }],
      notes: `Expedientes paralelos Loki / Sylvie, una fila por ESPACIO:
1 · Ella fue detenida por la TVA siendo niña (él, de adulto en 2012).
2 · Consiguió escapar.
3 · Pasó gran parte de su vida huyendo, escondida en apocalipsis.
4 · Quiere destruir el sistema que le arrebató su vida.
ESPACIO 5 → Pestañas: Similitudes · Diferencias · Su relación.
  · Él: ilusiones y duplicados. Ella: encantamiento (tocar a alguien y controlar su mente).
  · Ella rechaza el nombre "Loki".
  · Relación: desconfianza → alianza obligada → conexión. Motivaciones distintas (pesará al final).
Insiste: Sylvie no es una copia del Loki principal.`,
    },

    /* 12 ────────────────────────────────────────────────────────── */
    {
      id: 'lamentis',
      label: 'Lamentis-1',
      layout: 'free',
      transition: 'zoom',
      atmosphere: { mode: 'embers', palette: TVA_PAL.lamentis, intensity: 0.35 },
      blocks: [{ type: 'component', component: Lamentis, steps: LAMENTIS_STEPS }],
      notes: `Entorno espacial: el planeta Lamentis se fragmenta en el cielo y caen meteoritos (Canvas). Sin destellos fuertes.

0 · Lamentis-1, 2077: una luna a punto de ser destruida por su planeta. Un apocalipsis.
ESPACIO 1 → La TemPad se queda sin batería. Su única salida: el Arca, una nave de evacuación.
ESPACIO 2 → El Arca es destruida ante sus ojos.
ESPACIO 3 → Esperando el final, entre Loki y Sylvie nace una conexión emocional. Dos variantes de Loki conectando así crean una anomalía enorme: alerta Nexus en la TVA y se abre una puerta naranja.
ESPACIO 4 → La gran revelación (Sylvie se lo cuenta a Loki durante la huida): TODOS los que trabajan en la TVA son variantes arrancadas de sus líneas temporales. El emblema se agrieta: la TVA ya no parece lo que decía ser.`,
    },

    /* 13 ────────────────────────────────────────────────────────── */
    {
      id: 'mentira-tva',
      label: 'La mentira de la TVA',
      layout: 'free',
      transition: 'slide',
      music: null,
      atmosphere: { mode: 'tva', palette: TVA_PAL.office, intensity: 0.3 },
      blocks: [{ type: 'component', component: TvaLie, steps: LIE_STEPS }],
      notes: `Investigación interactiva en silencio. Cada expediente muestra la versión oficial y una parte cifrada.

0 · INTERACCIÓN: abre un expediente y pulsa "Descifrar". La terminal se corrompe a medida que se descubre la verdad:
  · Personal: todos son variantes; sus recuerdos fueron borrados o suprimidos.
  · Mobius: empieza a dudar cuando Loki se lo cuenta; Renslayer lo poda.
  · Hunter B-15: Sylvie le muestra un recuerdo de su vida anterior y decide ayudarla.
  · Guardianes del Tiempo: son androides.
  · Ravonna Renslayer: protege el sistema a toda costa.
ESPACIO 1 → Se descifra todo lo que falte (por si Fio no tocó todos).
ESPACIO 2 → "¿QUIÉN CONTROLA REALMENTE EL TIEMPO?" Déjalo en el aire.`,
    },

    /* 14 ────────────────────────────────────────────────────────── */
    {
      id: 'vacio',
      label: 'El Vacío',
      layout: 'free',
      transition: 'fade',
      music: THEME,
      atmosphere: { mode: 'tva', palette: TVA_PAL.office, intensity: 0.25 },
      blocks: [{ type: 'component', component: TheVoid, steps: VOID_STEPS }],
      notes: `0 · Renslayer poda a Loki: anillo rojo y se deshace en partículas. Parece su final… pero no.
ESPACIO 1 → Loki despierta en el Vacío. INTERACCIÓN: toca los puntos para explorar (estructuras, restos tecnológicos, objetos fuera de contexto, restos de ciudades, la tormenta del horizonte). Es una representación conceptual: no reproduce objetos concretos de la serie.
ESPACIO 2 → El Vacío está al final del tiempo. Lo que la TVA poda (personas y objetos) puede terminar aquí. Loki no está solo.`,
    },

    /* 15 ────────────────────────────────────────────────────────── */
    {
      id: 'variantes-loki',
      label: 'Las variantes de Loki',
      layout: 'free',
      transition: 'zoom',
      atmosphere: { mode: 'cosmic', palette: TVA_PAL.memory, intensity: 0.3 },
      blocks: [{ type: 'component', component: VoidLokis }],
      notes: `Selector de variantes, cada una con su identidad visual. Toca cada tarjeta:
· Classic Loki: el veterano; engañó a Thanos con una ilusión y vivió solo muchos años; lo podaron al intentar volver con Thor.
· Kid Loki: el "rey" del Vacío; dice que mató a su Thor.
· Boastful Loki: presume de victorias que no vemos; traiciona al grupo.
· Alligator Loki: un caimán. Según Kid Loki, lo podaron por comerse el gato equivocado. Nadie explica cómo es un Loki.
· President Loki: dirige un ejército de Lokis… que lo traiciona a él.
Cada ficha separa "Lo que sabemos" de "Lo que la serie no cuenta". Las barras de perfil son interpretación.
Idea clave: la misma persona puede acabar con personalidades, capacidades y objetivos muy distintos.`,
    },

    /* 16 ────────────────────────────────────────────────────────── */
    {
      id: 'alioth',
      label: 'Alioth',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'cosmic', palette: TVA_PAL.void, intensity: 0.2 },
      blocks: [{ type: 'component', component: Alioth, steps: ALIOTH_STEPS }],
      notes: `Escena cinematográfica de humo y partículas (Canvas). Los relámpagos son suaves y localizados.

0 · Alioth: tormenta viva que devora materia, energía… y tiempo.
ESPACIO 1 → Classic Loki crea una ilusión gigante de Asgard (dorada). Alioth se desplaza hacia ella. Él se sacrifica con un "glorioso propósito".
ESPACIO 2 → Loki y Sylvie combinan su magia (rayos verde y dorado) y encantan a Alioth: la nube se tiñe de oro.
ESPACIO 3 → Las nubes se abren y revelan la Ciudadela al Final del Tiempo.
ESPACIO 4 → Expediente de Alioth archivado (doomsday:c08) para el capítulo de Deadpool & Wolverine.`,
    },

    /* 17 ────────────────────────────────────────────────────────── */
    {
      id: 'ciudadela',
      label: 'La Ciudadela al Final del Tiempo',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'cosmic', palette: TVA_PAL.citadel, intensity: 0.3 },
      blocks: [{ type: 'component', component: Citadel, steps: CITADEL_STEPS }],
      notes: `Ritmo lento y misterioso. No reveles sus motivaciones todavía.

0 · Aproximación lenta a la Ciudadela, rodeada de hebras de tiempo.
ESPACIO 1 → Miss Minutes los recibe y les ofrece un trato de parte de su jefe. Lo rechazan.
ESPACIO 2 → Aquel que Permanece (He Who Remains): tranquilo, sonriente; motivaciones y origen tachados.
ESPACIO 3 → Registro de predicciones: los sucesos aparecen ANTES de que el cursor llegue a ellos y se confirman "✓ Previsto". Botón "Repetir predicción". Parece saberlo todo de antemano.`,
    },

    /* 18 ────────────────────────────────────────────────────────── */
    {
      id: 'guerra-multiversal',
      label: 'La guerra multiversal',
      layout: 'free',
      transition: 'zoom',
      atmosphere: { mode: 'cosmic', palette: TVA_PAL.citadel, intensity: 0.25 },
      blocks: [{ type: 'component', component: MultiversalWar, steps: WAR_STEPS }],
      notes: `Escena fundamental para la Saga del Multiverso. Todo lleva la etiqueta "Relato de un personaje".

0 · Advertencia: es la historia tal como la cuenta él.
1 · Siglo XXXI: una variante suya (un científico) descubre otros universos.
2 · Otras versiones de él descubren lo mismo.
3 · Al principio, conexiones pacíficas: intercambian conocimiento (pulsos blancos).
4 · Algunas variantes quieren conquistar (coronas rojas, conexiones rojas).
5 · Guerra multiversal: fracturas y temblor.
6 · Él usa a Alioth para acabar con el conflicto.
7 · Crea el sistema que administra la TVA: una sola línea vigilada.
8 · Importante: no hay una reconstrucción independiente y verificada; es su relato y tiene sus intereses.`,
    },

    /* 19 ────────────────────────────────────────────────────────── */
    {
      id: 'kang-variantes',
      label: 'Kang y sus variantes',
      layout: 'free',
      transition: 'slide',
      atmosphere: { mode: 'cosmic', palette: TVA_PAL.citadel, intensity: 0.25 },
      blocks: [{ type: 'component', component: KangVariants, steps: KANG_STEPS }],
      notes: `0 · Expediente de Aquel que Permanece: vive en la Ciudadela, creó la TVA y avisa de que, si él muere, volverán sus variantes (algunas muy peligrosas).
ESPACIO 1 → Un mismo origen y tres caminos según su relato: compartir, conquistar, controlar. No todas las variantes son iguales: tecnologías, personalidades y objetivos distintos. Marvel presenta a estas variantes con el nombre de Kang.
ESPACIO 2 → Expedientes sellados: la variante de la estatua (escena 22), otras variantes y Quantumania (sección posterior).

NO digas que Kang y Doctor Doom son el mismo personaje ni que Kang tenga relación con Avengers: Doomsday.`,
    },

    /* 20 ────────────────────────────────────────────────────────── */
    {
      id: 'decision-imposible',
      label: 'La decisión imposible',
      layout: 'free',
      transition: 'zoom',
      atmosphere: { mode: 'cosmic', palette: TVA_PAL.citadel, intensity: 0.3 },
      blocks: [{ type: 'component', component: ImpossibleChoice, steps: DECISION_STEPS }],
      notes: `Pregunta a Fio: ¿qué habrías hecho tú? No hay respuesta correcta.
· Opción A: matarlo y liberar las ramas (riesgo: sus variantes, otra guerra).
· Opción B: ocupar su lugar y seguir administrando el tiempo (riesgo: seguir podando realidades).
INTERACCIÓN: pulsa "Yo habría elegido…". Se guarda en su expediente (doomsday:c08) y aparecerá en su certificado. Puede cambiarla cuando quiera.
ESPACIO 1 → Qué postura defiende cada uno (Sylvie, A; Loki quiere, al menos, pensarlo).
La elección de Fio no cambia lo que pasa en la serie.`,
    },

    /* 21 ────────────────────────────────────────────────────────── */
    {
      id: 'muerte-aquel-que-permanece',
      label: 'La muerte de Aquel que Permanece',
      layout: 'free',
      transition: 'fade',
      music: null,
      atmosphere: { mode: 'cosmic', palette: TVA_PAL.citadel, intensity: 0.3 },
      blocks: [{ type: 'component', component: HwrDeath, steps: DEATH_STEPS }],
      notes: `En silencio.
0 · El desacuerdo: Loki quiere analizar las consecuencias; Sylvie quiere acabar con todo.
ESPACIO 1 → Pelean, se besan y Sylvie empuja a Loki por una puerta temporal de vuelta a la TVA.
ESPACIO 2 → Pantalla oscura: Sylvie mata a Aquel que Permanece. Antes de morir, él le dice que se verán pronto.
ESPACIO 3 → El monitor: la línea empieza a ramificarse cada vez más rápido hasta cientos de ramas (contador real).
ESPACIO 4 → "EL CONTROL TEMPORAL HA TERMINADO." Matiz: el multiverso no nace aquí; lo que acaba es el control que podaba las ramas.`,
    },

    /* 22 ────────────────────────────────────────────────────────── */
    {
      id: 'tva-diferente',
      label: 'Una TVA diferente',
      layout: 'free',
      transition: 'slide',
      music: THEME,
      atmosphere: { mode: 'tva', palette: TVA_PAL.office, intensity: 0.3 },
      blocks: [{ type: 'component', component: DifferentTva, steps: OTHER_TVA_STEPS }],
      notes: `Mantén el misterio. NO digas que Loki llegó a otro universo.
0 · Loki vuelve a la TVA y corre a avisar a sus amigos.
ESPACIO 1 → Mobius y Hunter B-15 no lo reconocen.
ESPACIO 2 → En el vestíbulo, la estatua de los Guardianes del Tiempo ha sido sustituida por la de una variante de Aquel que Permanece (silueta ilustrativa).
ESPACIO 3 → Preguntas abiertas. La temporada 2 lo explicará (referencia guardada en doomsday:c08). No expliques el Telar Temporal ni el sacrificio de Loki.`,
    },

    /* 23 ────────────────────────────────────────────────────────── */
    {
      id: 'examen-agente',
      label: 'Examen de agente temporal',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'tva', palette: TVA_PAL.office, intensity: 0.25 },
      blocks: [{ type: 'component', component: TvaExam }],
      notes: `Diez actividades (asignar, test y ordenar). ESPACIO omite si no hay respuesta, comprueba si la hay y luego pasa a la siguiente. Teclas 1–4 en las preguntas de opción.
Respuestas:
1 · Universo: realidad completa / su propia versión de Fio. Línea temporal: el camino de los acontecimientos / puede ramificarse.
2 · Variante: otra versión de la misma persona.
3 · Nexus: Loki 2012, la inventora. No Nexus: té, cambio antes de un apocalipsis.
4 · Desviación → rama → alerta Nexus → agentes → poda.
5 · Proteger la Sagrada Línea Temporal.
6 · La rama se elimina; lo podado puede acabar en el Vacío.
7 · Alioth: entidad del Vacío que consume materia y energía.
8 · Aquel que Permanece: creó la TVA y controla el tiempo desde la Ciudadela.
9 · Oficial: los Guardianes crearon la TVA, las variantes son siempre amenazas. Verdad: androides, agentes variantes, Aquel que Permanece.
10 · Las ramificaciones dejan de estar sometidas al mismo control.
Al final: repaso de fallos, resultado guardado (progress.scores['c08-tva'] y doomsday:c08), logro "Agente temporal certificada" y certificado personalizado (botón "Ver certificado").`,
    },

    /* 24 ────────────────────────────────────────────────────────── */
    {
      id: 'multiverso-sin-control',
      label: 'El multiverso ya no está bajo control',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'cosmic', palette: TVA_PAL.multiverse, intensity: 0.35 },
      blocks: [{ type: 'component', component: OutOfControl, steps: OUT_STEPS }],
      notes: `Cierre cinematográfico: realidades que se acercan desde el fondo y portales naranjas.
0 · "El multiverso ya no está bajo control."
ESPACIO 1–3 → Tres preguntas, una por ESPACIO. NO las respondas:
  · ¿Qué ocurre cuando personas de diferentes universos se encuentran?
  · ¿Qué sucede cuando alguien intenta alterar otra realidad?
  · ¿Pueden dos universos destruirse entre sí?
ESPACIO 4 → Capítulo 09 — Las primeras consecuencias (No Way Home y Multiverse of Madness). No adelantes nada de sus historias.`,
    },
  ],
}

export default c08
