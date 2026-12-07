import type { Chapter } from '../../types/presentation'
import { ASGARD_STEPS, AsgardFalls } from './c05/AsgardFalls'
import { VIOLET_GOLD } from './c05/cast'
import { DEFEAT_STEPS, Defeat } from './c05/Defeat'
import { FIRSTGEMS_STEPS, FirstGems } from './c05/FirstGems'
import { FULL_STEPS, FullGauntlet } from './c05/FullGauntlet'
import { FUTURES_STEPS, Futures } from './c05/Futures'
import { GUARDIANS_STEPS, GuardiansMeetThor } from './c05/GuardiansMeetThor'
import { InfinityQuiz } from './c05/InfinityQuiz'
import { HOPE_STEPS, LastHope } from './c05/LastHope'
import { MadTitan, TITAN_STEPS } from './c05/MadTitan'
import { REALITY_STEPS, RealityIllusion } from './c05/RealityIllusion'
import { SNAP_STEPS, TheSnap } from './c05/TheSnap'
import { SOUL_STEPS, SoulPrice } from './c05/SoulPrice'
import { FORGE_STEPS, Stormbreaker } from './c05/Stormbreaker'
import { TITAN_STEPS as TITAN_BATTLE_STEPS, TitanBattle } from './c05/TitanBattle'
import { ENDGAME_STEPS, ToEndgame } from './c05/ToEndgame'
import { WAKANDA_BATTLE_STEPS, WakandaBattle } from './c05/WakandaBattle'
import { WAKANDA_STEPS, WakandaHope } from './c05/WakandaHope'
import { WANDA_STEPS, WandaSacrifice } from './c05/WandaSacrifice'
import { WARNING_STEPS, Warning } from './c05/Warning'

/* ═══════════════════════════════════════════════════════════════
   ACTO I · CAPÍTULO 05 — THANOS GANA
   Avengers: Infinity War (2018), con el contexto de Thor: Ragnarok y
   Black Panther. Reutiliza las gemas y el guantelete del Capítulo 03
   y los expedientes del Capítulo 04. Sin recursos obligatorios.
   Los estados de los personajes tras el chasquido son NARRATIVOS:
   no se modifica el progreso ni los logros guardados.
   ═══════════════════════════════════════════════════════════════ */

const THEME = 'music/acto-1/c05-tema.mp3'
const SPACE_DARK = { primary: '#2a1a40', secondary: '#0a0612', accent: '#E8D9FF', glow: '#7A3FD1', base: '#030208' }
const ASH = { primary: '#3a3430', secondary: '#0c0a09', accent: '#C9C1B8', glow: '#8a7a6a', base: '#050404' }

const c05: Chapter = {
  id: 'c05',
  title: 'Thanos gana',
  subtitle: 'Infinity War',
  music: THEME,
  scenes: [
    /* 1 ─────────────────────────────────────────────────────────── */
    {
      id: 'titan-loco',
      label: 'El Titán Loco',
      layout: 'free',
      transition: 'fade',
      background: { image: 'images/acto-1/c05/fondo-titan.jpg', dim: 0.85 },
      atmosphere: { mode: 'cosmic', palette: VIOLET_GOLD, intensity: 0.35, fog: 0.5 },
      blocks: [{ type: 'component', component: MadTitan, steps: TITAN_STEPS }],
      notes: `Arranca con calma y tono grave: por fin conocemos al villano que estaba detrás de todo desde el Capítulo 02.

ESPACIO 1 → Titán, su planeta natal, era próspero.
ESPACIO 2 → Su población crecía más deprisa que sus recursos.
ESPACIO 3 → Thanos propuso eliminar AL AZAR a la mitad de la población, sin distinguir ricos ni pobres. Lo tomaron por loco.
ESPACIO 4 → Titán acabó en ruinas. Para él, eso demostró que tenía razón.
ESPACIO 5 → Desde entonces recorre la galaxia imponiendo su "equilibrio". Así conoció a Gamora: arrasó la mitad de su planeta y se la llevó de niña.
ESPACIO 6 → Gamora y Nebula, sus hijas adoptivas. Las enfrentaba entre sí; cada vez que Nebula perdía, le sustituía una parte del cuerpo por una pieza mecánica. Gamora era su favorita.
ESPACIO 7 → Matiz importante: es SU justificación. No es ciencia ni es moralmente aceptable.

INTERACCIÓN (la simulación): "Avanzar el tiempo" hace crecer la población hasta que supera a los recursos. "Plan de Thanos" elimina a la mitad… pero si dejas correr el tiempo, la población vuelve a crecer y el problema regresa. "Repartir e innovar" aumenta los recursos: hay alternativas. Pregúntale a Fio qué haría ella.`,
    },

    /* 2 ─────────────────────────────────────────────────────────── */
    {
      id: 'caida-asgard',
      label: 'La caída de Asgard',
      layout: 'free',
      transition: 'slide',
      atmosphere: { mode: 'embers', palette: { primary: '#7a2a12', secondary: '#160805', accent: '#FFB88A', glow: '#FF7A3A', base: '#080302' }, intensity: 0.45 },
      blocks: [{ type: 'component', component: AsgardFalls, steps: ASGARD_STEPS }],
      notes: `Resumen de Thor: Ragnarok (2017). Película divertida, pero con consecuencias serias. Una viñeta por ESPACIO:

1 · Hela, diosa de la muerte y hermana mayor de Thor (Odín la había encerrado), regresa para quedarse con Asgard.
2 · Destroza el Mjolnir con una mano.
3 · Thor acaba en Sakaar, un planeta-basurero, obligado a luchar como gladiador… contra Hulk, que llevaba allí desde La era de Ultrón.
4 · Para vencer a Hela provocan el Ragnarok: Asgard es destruida. "Asgard no es un lugar, es su pueblo."
5 · Los supervivientes huyen en una nave, con Thor como nuevo rey.
6 · Loki se lleva el Teseracto antes del final (¡la Gema del Espacio!).
7 · La nave viaja hacia la Tierra… y una sombra enorme le cierra el paso. Es la nave de Thanos. Así empieza Infinity War.`,
    },

    /* 3 ─────────────────────────────────────────────────────────── */
    {
      id: 'primeras-gemas',
      label: 'Las primeras gemas',
      layout: 'free',
      transition: 'zoom',
      atmosphere: { mode: 'cosmic', palette: SPACE_DARK, intensity: 0.3, fog: 0.4 },
      blocks: [{ type: 'component', component: FirstGems, steps: FIRSTGEMS_STEPS }],
      notes: `El guantelete de la derecha es el mismo del Capítulo 03, pero ahora es el REAL de Thanos dentro de la historia.

0 · La Gema del Poder ya está en el guantelete: Thanos arrasó Xandar fuera de cámara (la de los Nova Corps, Capítulo 03).
ESPACIO 1 → Thanos derrota a Hulk a puñetazos. Es la primera vez que vemos a Hulk perder así.
ESPACIO 2 → Heimdall usa sus últimas fuerzas para enviar a Hulk a la Tierra con el Bifrost.
ESPACIO 3 → Loki entrega el Teseracto para salvar a Thor. Thanos lo aplasta y saca la Gema del Espacio. Guantelete: 2/6.
ESPACIO 4 → Mueren Heimdall y Loki. (Ojo: mueren ANTES del chasquido.)
ESPACIO 5 → Thor queda a la deriva en el espacio.
ESPACIO 6 → La Orden Negra: Ebony Maw, Cull Obsidian, Proxima Midnight y Corvus Glaive. Thanos los llama sus hijos.`,
    },

    /* 4 ─────────────────────────────────────────────────────────── */
    {
      id: 'advertencia',
      label: 'La advertencia',
      layout: 'free',
      transition: 'slide',
      background: { image: 'images/acto-1/c05/fondo-sanctum.jpg', dim: 0.85 },
      atmosphere: { mode: 'doom', palette: { primary: '#0F6A3A', secondary: '#06180E', accent: '#C8FFD9', glow: '#2FE07A', base: '#030A06' }, intensity: 0.35 },
      blocks: [{ type: 'component', component: Warning, steps: WARNING_STEPS }],
      notes: `Mapa de acontecimientos simultáneos: cada carril es un lugar. Observa con Fio cómo las fichas se separan.

0 · Bruce cae en el Sanctum Sanctorum de Nueva York y avisa a Strange y a Wong: "Thanos viene". (Hulk se niega a salir desde la derrota.)
ESPACIO 1 → Strange busca a Tony. Bruce y Tony se reencuentran después de años. Bruce le pide que llame a Steve: Tony saca el teléfono que Steve le envió en el Capítulo 04… y no llama. Siguen divididos.
ESPACIO 2 → Ebony Maw y Cull Obsidian aterrizan en Nueva York. Peter Parker baja del autobús escolar para ayudar.
ESPACIO 3 → Maw secuestra a Strange y la Gema del Tiempo en su nave (solo Strange puede quitarla del collar). Tony y Peter se cuelan a bordo. Wong vuelve a proteger el Sanctum.
ESPACIO 4 → En Escocia, Proxima y Corvus atacan a Wanda y Vision. Steve, Natasha y Sam los rescatan. Bruce, por fin, usa el teléfono de Steve.
ESPACIO 5 → Ya hay tres frentes: espacio, Tierra y los Guardianes (siguiente escena).

Clic en una ficha muestra quién es.`,
    },

    /* 5 ─────────────────────────────────────────────────────────── */
    {
      id: 'guardianes-thor',
      label: 'Los Guardianes encuentran a Thor',
      layout: 'free',
      transition: 'zoom',
      atmosphere: { mode: 'cosmic', palette: { primary: '#5a2a12', secondary: '#120804', accent: '#FFD0A0', glow: '#E0703A', base: '#050302' }, intensity: 0.3 },
      blocks: [{ type: 'component', component: GuardiansMeetThor, steps: GUARDIANS_STEPS }],
      notes: `Momento con humor: Thor se estrella contra el parabrisas de la nave de los Guardianes (Capítulo 03).

ESPACIO 1 → Mantis, la nueva Guardiana: siente y calma las emociones al tocar a alguien.
ESPACIO 2 → GRUPO 1: Thor, Rocket y Groot (ahora adolescente) van a Nidavellir a por un arma capaz de matar a Thanos.
ESPACIO 3 → GRUPO 2: Star-Lord, Gamora, Drax y Mantis van a Knowhere para impedir que Thanos consiga la Gema de la Realidad.
ESPACIO 4 → Gamora guarda un secreto que Thanos busca y le pide a Quill: "Si me atrapa, mátame". Él lo promete. Recuérdalo: importa en la siguiente escena.

INTERACCIÓN: clic en cada grupo acerca la cámara a su ruta.`,
    },

    /* 6 ─────────────────────────────────────────────────────────── */
    {
      id: 'gema-realidad',
      label: 'La Gema de la Realidad',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'embers', palette: { primary: '#8A0F18', secondary: '#1A0406', accent: '#FFC2C2', glow: '#FF2E3A', base: '#0A0203' }, intensity: 0.35 },
      blocks: [{ type: 'component', component: RealityIllusion, steps: REALITY_STEPS }],
      notes: `INTERACCIÓN: anima a Fio a pasar el ratón por la escena desde el principio. Es una lente: donde apunta se ve la REALIDAD bajo la ilusión.

0 · Knowhere arde y Thanos interroga al Coleccionista.
ESPACIO 1 → Gamora lo apuñala y él cae. Ella llora: era su padre.
ESPACIO 2 → La ilusión se disuelve: Thanos ya tenía la Gema de la Realidad (la del Éter, Capítulo 03) y les mostró lo que quería. Guantelete: 3/6.
ESPACIO 3 → Quill cumple su promesa y dispara a Gamora… pero Thanos convierte el disparo en burbujas.
ESPACIO 4 → Thanos se lleva a Gamora por un portal (Gema del Espacio).`,
    },

    /* 7 ─────────────────────────────────────────────────────────── */
    {
      id: 'precio-alma',
      label: 'El precio del alma',
      layout: 'free',
      transition: 'fade',
      music: null,
      background: { image: 'images/acto-1/c03/vormir-silueta.jpg', dim: 0.8 },
      atmosphere: { mode: 'embers', palette: { primary: '#8A3A00', secondary: '#1A0A02', accent: '#FFD9AE', glow: '#FF8A1F', base: '#0A0502' }, intensity: 0.08, fog: 0.8 },
      blocks: [{ type: 'component', component: SoulPrice, steps: SOUL_STEPS }],
      notes: `MOMENTO MUY EMOCIONAL. La música se apaga. Habla despacio y deja silencios. No hay interacción: es solo narración.

0 · Vormir, el planeta de la silueta del Capítulo 03. Gamora reveló el lugar para salvar a Nebula, a quien Thanos torturaba.
ESPACIO 1 → El guardián es Red Skull, el villano del Capítulo 01. Al final de "El primer vengador" el Teseracto lo transportó lejos: acabó aquí, condenado a guiar a quienes buscan la gema.
ESPACIO 2 → El precio: perder lo que amas. "Un alma por un alma."
ESPACIO 3 → Gamora se ríe: cree que Thanos no ama nada. Pero él llora. A su manera, la quería.
ESPACIO 4 → Thanos sacrifica a Gamora. (No describas más: deja que la imagen hable.)
ESPACIO 5 → Despierta con la Gema del Alma. Guantelete: 4/6.

Por eso el expediente del Alma estaba clasificado en el Capítulo 03.`,
    },

    /* 8 ─────────────────────────────────────────────────────────── */
    {
      id: 'stormbreaker',
      label: 'La forja de Stormbreaker',
      layout: 'free',
      transition: 'fade',
      music: THEME,
      atmosphere: { mode: 'electric', palette: { primary: '#1B4FBF', secondary: '#06122E', accent: '#BFE2FF', glow: '#9FD3FF', base: '#020611' }, intensity: 0.4 },
      blocks: [{ type: 'component', component: Stormbreaker, steps: FORGE_STEPS }],
      notes: `Vuelve la música. Nidavellir: una forja construida alrededor de una estrella.

ESPACIO 1 → Eitri, el último enano (Peter Dinklage, gigante en la película).
ESPACIO 2 → Thanos obligó a los enanos a forjar su Guantelete del Infinito…
ESPACIO 3 → …y después los mató a todos y le destrozó las manos a Eitri.
ESPACIO 4 → Thor necesita Stormbreaker, un hacha capaz de matar a Thanos y de invocar el Bifrost.
ESPACIO 5 → Thor sujeta el mecanismo y recibe el fuego de la estrella para reactivar la forja; Groot hace crecer su brazo como mango.

INTERACCIÓN: Fio pulsa las cinco etapas en orden (reactivar la estrella, calentar el metal, formar Stormbreaker, completar el mango, activar la energía). Si en el último paso faltan etapas, se completan solas con la revelación final.`,
    },

    /* 9 ─────────────────────────────────────────────────────────── */
    {
      id: 'wakanda-esperanza',
      label: 'Wakanda, la última esperanza',
      layout: 'free',
      transition: 'slide',
      background: { image: 'images/acto-1/c05/fondo-wakanda.jpg', dim: 0.85 },
      atmosphere: { mode: 'electric', palette: { primary: '#3a1f6a', secondary: '#0c0618', accent: '#E4D2FF', glow: '#9B6BFF', base: '#04020a' }, intensity: 0.4 },
      blocks: [{ type: 'component', component: WakandaHope, steps: WAKANDA_STEPS }],
      notes: `Contexto de Black Panther (2018) y por qué todos van a Wakanda.

ESPACIO 1 → Wakanda: país africano que fingía ser pobre para ocultar su tecnología.
ESPACIO 2 → Un meteorito de vibranium (el metal del escudo del Capitán) cayó allí hace milenios.
ESPACIO 3 → T'Challa es rey tras la muerte de su padre en el Capítulo 04.
ESPACIO 4 → Shuri, su hermana: la mente científica más brillante del planeta.
ESPACIO 5 → Shuri liberó a Bucky del control mental de HYDRA y tiene un nuevo brazo.
ESPACIO 6 → El plan: separar la Gema de la Mente sin matar a Vision; después, Wanda la destruiría.
ESPACIO 7 → Wanda y Vision se quieren. Él está dispuesto a morir; ella se niega.

INTERACCIÓN: Fio desconecta las conexiones de la gema (clic en cada nodo). La extracción avanza… hasta que salta la alarma: el ejército de Thanos ha llegado.`,
    },

    /* 10 ────────────────────────────────────────────────────────── */
    {
      id: 'batalla-titan',
      label: 'La batalla de Titán',
      layout: 'free',
      transition: 'zoom',
      atmosphere: { mode: 'embers', palette: { primary: '#6a3a1a', secondary: '#140a04', accent: '#F2C98A', glow: '#E0B44A', base: '#080402' }, intensity: 0.4 },
      blocks: [{ type: 'component', component: TitanBattle, steps: TITAN_BATTLE_STEPS }],
      notes: `Tony y Peter matan a Ebony Maw (lo expulsan al espacio) y rescatan a Strange. La nave los lleva a Titán.

0 · Se encuentran con Star-Lord, Drax y Mantis. Tras desconfiar, se unen.
ESPACIO 1 → El plan: inmovilizarlo y quitarle el guantelete.
ESPACIO 2 → La emboscada: portales de Strange, telarañas, ataques coordinados. Nebula llega buscando venganza.
ESPACIO 3 → Mantis lo duerme y Tony y Peter casi le arrancan el guantelete (mira la barra).
ESPACIO 4 → Quill descubre que Thanos mató a Gamora. Pierde el control, lo golpea… y Thanos despierta.
ESPACIO 5 → Thanos recupera el guantelete y los derrota uno a uno; incluso les lanza una luna.

Importante: no culpes solo a Quill. El plan era frágil, Thanos ya tenía cuatro gemas y su reacción fue humana.`,
    },

    /* 11 ────────────────────────────────────────────────────────── */
    {
      id: 'futuros',
      label: '14.000.605 futuros',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'doom', palette: { primary: '#0F6A3A', secondary: '#06180E', accent: '#C8FFD9', glow: '#2FE07A', base: '#030A06' }, intensity: 0.15, fog: 0.3 },
      blocks: [{ type: 'component', component: Futures, steps: FUTURES_STEPS }],
      notes: `Una de las escenas más espectaculares. Antes de la batalla, Strange usó la Gema del Tiempo para mirar el futuro.

0 · Las ramas se extienden y el contador acelera hasta 14.000.605.
ESPACIO 1 → INTERACCIÓN: Fio mueve el puntero sobre las ramas y ve "futuros" concretos: casi todos son derrotas. (Hay una sola victoria escondida; es casi imposible encontrarla.)
ESPACIO 2 → "¿En cuántos ganamos?" — "En uno." Todo se apaga menos un camino dorado.
ESPACIO 3 → Thanos está a punto de matar a Tony y Strange le entrega la Gema del Tiempo para salvarlo: "Era la única forma". Guantelete: 5/6.

NO expliques por qué lo hizo: se entiende en el capítulo siguiente. Si Fio pregunta, responde: "Ya lo descubriremos".`,
    },

    /* 12 ────────────────────────────────────────────────────────── */
    {
      id: 'batalla-wakanda',
      label: 'La batalla de Wakanda',
      layout: 'free',
      transition: 'zoom',
      enterSfx: 'boot',
      atmosphere: { mode: 'electric', palette: { primary: '#3a1f6a', secondary: '#0c0618', accent: '#E4D2FF', glow: '#9B6BFF', base: '#04020a' }, intensity: 0.5 },
      blocks: [{ type: 'component', component: WakandaBattle, steps: WAKANDA_BATTLE_STEPS }],
      notes: `Batalla por capas. Los héroes de la Tierra luchan juntos por primera vez desde Civil War.

0 · El escudo protege la ciudad mientras Shuri trabaja en Vision.
ESPACIO 1 → Los Outriders (criaturas de Thanos) se lanzan contra el escudo aunque mueran.
ESPACIO 2 → T'Challa abre una brecha para que entren por un solo punto. "¡Wakanda por siempre!"
ESPACIO 3 → Son demasiados.
ESPACIO 4 → ¡El Bifrost! Thor llega con Rocket, Groot y Stormbreaker. Es el momento épico: déjalo respirar.
ESPACIO 5 → Todos los presentes: Black Panther y su ejército, Capitán América, Bucky, Natasha, Falcon, War Machine, Bruce en la armadura Hulkbuster (Hulk sigue negándose a salir), Wanda y Vision.

Clic en cada ficha muestra su papel.`,
    },

    /* 13 ────────────────────────────────────────────────────────── */
    {
      id: 'sacrificio-wanda',
      label: 'El sacrificio de Wanda',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'cosmic', palette: { primary: '#6a5000', secondary: '#141000', accent: '#FFF4BF', glow: '#FFD23F', base: '#070500' }, intensity: 0.25 },
      blocks: [{ type: 'component', component: WandaSacrifice, steps: WANDA_STEPS }],
      notes: `Momento desgarrador. Habla bajo.

0 · Thanos llega por un portal. Nadie consigue frenarlo.
ESPACIO 1 → Wanda contiene a Thanos con una mano y destruye la gema con la otra. Vision le dice que la quiere. La gema estalla y Vision muere.
ESPACIO 2 → Thanos usa la Gema del Tiempo: la MISMA animación se reproduce al revés. La gema se recompone y Vision vuelve.
ESPACIO 3 → Thanos le arranca la gema de la frente. Vision muere de nuevo. Guantelete: 6/6.

Fíjate en la cara de Fio en el paso 2: es el momento más cruel de la película.`,
    },

    /* 14 ────────────────────────────────────────────────────────── */
    {
      id: 'guantelete-completo',
      label: 'El Guantelete del Infinito',
      layout: 'free',
      transition: 'zoom',
      music: null,
      atmosphere: { mode: 'cosmic', palette: VIOLET_GOLD, intensity: 0.4, energy: 0.2 },
      blocks: [{ type: 'component', component: FullGauntlet, steps: FULL_STEPS }],
      notes: `La música se apaga: a partir de aquí, casi silencio.

0 · Las seis gemas en el guantelete. Repasa con Fio lo que aprendió en el Capítulo 03: cada etiqueta recuerda el poder de una gema.
ESPACIO 1 → La energía de las seis gemas se acumula.
ESPACIO 2 → Thor llega y clava Stormbreaker en el pecho de Thanos.
ESPACIO 3 → Thanos, herido: "Debiste apuntar a la cabeza." No suena nada. La pantalla se funde en blanco: Thanos chasquea los dedos.

Después de este paso, espera unos segundos en silencio antes de pulsar ESPACIO.`,
    },

    /* 15 ────────────────────────────────────────────────────────── */
    {
      id: 'chasquido',
      label: 'El chasquido',
      layout: 'free',
      transition: 'flash',
      music: null,
      atmosphere: { mode: 'tva', palette: ASH, intensity: 0, fog: 0.2 },
      blocks: [{ type: 'component', component: TheSnap, steps: SNAP_STEPS }],
      notes: `LA ESCENA PRINCIPAL. Pantalla blanca y silencio absoluto.

0 · Aparece "Thanos chasquea los dedos" y un botón. Explícale a Fio que va a REPRODUCIR lo que pasa en la película: no es una decisión suya. Deja que lo pulse ella (si no, ESPACIO lo reproduce).
   Las fichas de los desaparecidos se convierten en polvo, una a una (unos 15 segundos). No hables. Deja que mire.
ESPACIO 1 → Al terminar la desintegración aparecen las categorías: supervivientes, desaparecidos… y, aparte, quienes ya habían muerto ANTES del chasquido (Loki, Heimdall, Gamora y Vision). Ellos no son víctimas del chasquido.
ESPACIO 2 → "El 50 % de la vida del universo ha desaparecido."

Desaparecidos: Spider-Man, Doctor Strange, Black Panther, Wanda, Bucky, Falcon, Star-Lord, Drax, Mantis, Groot, Nick Fury y Maria Hill.
Supervivientes: Iron Man, Capitán América, Thor, Hulk, Black Widow, Hawkeye, War Machine, Rocket, Nebula y Ant-Man.
(Hawkeye y Ant-Man no estaban en la batalla: estaban bajo arresto domiciliario por Civil War.)

Nada de esto borra el progreso ni las fichas: es solo el estado de la historia en este punto.`,
    },

    /* 16 ────────────────────────────────────────────────────────── */
    {
      id: 'derrota',
      label: 'La derrota',
      layout: 'free',
      transition: 'fade',
      music: null,
      atmosphere: { mode: 'tva', palette: ASH, intensity: 0.05, fog: 0.4 },
      blocks: [{ type: 'component', component: Defeat, steps: DEFEAT_STEPS }],
      notes: `Silencio. Muy despacio.

0 · Thanos, en un planeta lejano, contempla el amanecer. Ha cumplido su propósito.
ESPACIO 1 → El símbolo de los Avengers se apaga como una luz que falla.
ESPACIO 2 → "No todos los héroes ganan."
ESPACIO 3 → "Esta vez, el villano ganó."

Fue la primera vez que una película de Marvel terminó así. En los cines, el público salió en silencio.`,
    },

    /* 17 ────────────────────────────────────────────────────────── */
    {
      id: 'ultima-esperanza',
      label: 'La última esperanza',
      layout: 'free',
      transition: 'fade',
      music: 'music/acto-1/c05-esperanza.mp3',
      atmosphere: { mode: 'cosmic', palette: { primary: '#1d3a7a', secondary: '#060a18', accent: '#F2C14E', glow: '#E0B44A', base: '#03040a' }, intensity: 0.1 },
      blocks: [{ type: 'component', component: LastHope, steps: HOPE_STEPS }],
      notes: `La escena poscréditos de Infinity War.

0 · Nueva York. Fury y Maria Hill ven accidentes y gente que desaparece.
ESPACIO 1 → Maria Hill se desvanece.
ESPACIO 2 → Fury saca un viejo localizador de los años 90, pulsa un botón… y desaparece.
ESPACIO 3 → El aparato cae al suelo: "Enviando…".
ESPACIO 4 → En la pantalla aparece un símbolo: el de Captain Marvel.

NO expliques quién es: lo descubriremos en el capítulo siguiente. Solo: "Fury guardaba un último recurso".`,
    },

    /* 18 ────────────────────────────────────────────────────────── */
    {
      id: 'cuestionario-infinity',
      label: 'Cuestionario',
      layout: 'free',
      transition: 'fade',
      enterSfx: 'boot',
      music: THEME,
      atmosphere: { mode: 'tva', palette: ASH, intensity: 0.3 },
      blocks: [{ type: 'component', component: InfinityQuiz }],
      notes: `Estética apagada, acorde con la derrota. Mientras no termine, ESPACIO avanza dentro de la escena (comprobar → siguiente).

1 · Ordenar las gemas: Poder → Espacio → Realidad → Alma → Tiempo → Mente. ("Deshacer" quita la última.)
2 · Lugares (clic alterna Titán → Wakanda → Nidavellir): Titán = Iron Man, Strange, Spider-Man, Star-Lord · Nidavellir = Thor, Rocket, Groot · Wakanda = Capitán América, Black Panther, Wanda, Bucky, Black Widow.
3 · Precio de la Gema del Alma: sacrificar a alguien amado.
4 · Futuros: 14.000.605.
5 · Destinos: Spider-Man, Bucky y Nick Fury desaparecieron · Thor, Rocket y Nebula sobrevivieron · Gamora, Vision y Loki murieron ANTES del chasquido.

Al final: puntuación sobre 29 y el logro "Superviviente de Infinity War".`,
    },

    /* 19 ────────────────────────────────────────────────────────── */
    {
      id: 'hacia-endgame',
      label: 'Transición',
      layout: 'free',
      transition: 'fade',
      music: null,
      atmosphere: { mode: 'cosmic', palette: SPACE_DARK, intensity: 0, fog: 0.2 },
      blocks: [{ type: 'component', component: ToEndgame, steps: ENDGAME_STEPS }],
      notes: `Pantalla negra.

0 · "¿Y ahora qué?" — deja la pregunta en el aire. Puedes preguntárselo a Fio de verdad.
ESPACIO 1 → "Cinco años después…"
ESPACIO 2 → Próximo capítulo · 06 — El final de una era. Otro ESPACIO cierra el capítulo.`,
    },
  ],
}

export default c05
