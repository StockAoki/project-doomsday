import type { Chapter } from '../../types/presentation'
import { ADAM_STEPS, Adamantium, BNW_STEPS, BraveNewWorld, RED_STEPS, RedHulk, STERNS_STEPS, SternsConspiracy } from './c12/Bnw12'
import { EternityLove, GUARD_STEPS, GuardiansState, LOVE_STEPS, MIGHTY_STEPS, MightyThor, THOR_STEPS, ThorAfter } from './c12/Cosmic12'
import { PAL12 } from './c12/data12'
import { Exam12, HeroArchive12, LEADER_STEPS, LeaderWarning, REBUILD_STEPS, RebuildAvengers, WAKANDA_STEPS, WakandaNext } from './c12/Finale12'
import { FALCON_STEPS, HULK_STEPS, HulkEvolution, NewFalcon, SAM_STEPS, SamCaptain } from './c12/Heroes12'
import { WORLD_STEPS, WorldNeedsHeroes } from './c12/Opening12'
import { COUNCIL_STEPS, CouncilOfKangs, KANG_STEPS, KangConqueror, ProbabilityStorm, QUANTUM_STEPS, QuantumReturn, STORM_STEPS } from './c12/Quantum12'
import { LAB_STEPS, RingsLab, SIGNAL_STEPS, UnknownSignal } from './c12/Rings12'
import { SHANG_STEPS, ShangChiIntro, TALO_STEPS, TaLo, TrueMandarin, WENWU_STEPS } from './c12/ShangChi12'

/* ═══════════════════════════════════════════════════════════════
   ACTO III · CAPÍTULO 12 — LA NUEVA GENERACIÓN DE AVENGERS
   Shang-Chi · Thor: Love and Thunder · Guardians Vol. 3 ·
   Quantumania · She-Hulk · Captain America: Brave New World.
   Azul eléctrico, negro y plateado (Acto III); rojo/blanco/azul
   (Capitán América), dorado/naranja (Shang-Chi), azul/dorado (Thor),
   colores cuánticos (Ant-Man), verde azulado militar (Brave New World).
   Piezas reutilizables nuevas: shared/rings/ (diez anillos 3D, radar
   de la señal) y shared/heroes/ (CompareBoard, HeroArchive).
   Conexiones: LocalStorage doomsday:c12.
   ═══════════════════════════════════════════════════════════════ */

const THEME = 'music/acto-3/c12-tema.mp3'

const c12: Chapter = {
  id: 'c12',
  title: 'La nueva generación de Avengers',
  subtitle: 'Shang-Chi · Thor · Quantumania · Brave New World',
  music: THEME,
  scenes: [
    {
      id: 'mundo-necesita-heroes',
      label: 'El mundo necesita héroes',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'cosmic', palette: { primary: '#0E4A2A', secondary: '#020806', accent: '#F2D27A', glow: '#5BE38A', base: '#010302' }, intensity: 0.3 },
      blocks: [{ type: 'component', component: WorldNeedsHeroes, steps: WORLD_STEPS }],
      notes: `0 · Partimos del árbol multiversal del Capítulo 10 y la cámara viaja hasta Tierra-616 (azul eléctrico: empieza el Acto III).
ESPACIO 1 → Expedientes de los Avengers originales después de Endgame: Tony y Natasha fallecidos, Steve retirado, Thor en el espacio, Bruce herido, Clint con su familia.
ESPACIO 2 → Sellos de PUESTO VACANTE.
ESPACIO 3 → "Los héroes cambiaron. Las amenazas también. ¿Quién protegerá ahora la Tierra?" Léelo despacio.
ESPACIO 4 → La interfaz de reclutamiento: nueve expedientes que se irán completando solos durante el capítulo (indicador arriba a la derecha en cada héroe). Es una selección educativa, no la formación oficial.`,
    },
    {
      id: 'shang-chi',
      label: 'Shang-Chi y los diez anillos',
      layout: 'free',
      transition: 'zoom',
      atmosphere: { mode: 'embers', palette: PAL12.rings, intensity: 0.3 },
      blocks: [{ type: 'component', component: ShangChiIntro, steps: SHANG_STEPS }],
      notes: `0 · Círculos de energía y diez anillos flotantes: Xu Shang-Chi. Se añade su expediente al reclutamiento.
ESPACIO 1 → Hijo de Xu Wenwu y entrenado desde niño en artes marciales.
ESPACIO 2 → Abandonó la organización de su padre y empezó una nueva vida en San Francisco (se hace llamar Shaun, aparcacoches).
ESPACIO 3 → El pasado lo alcanza: el ataque en el autobús y el colgante de su madre.
ESPACIO 4 → Katy (su mejor amiga) y Xialing (su hermana, que creó su propio club de lucha en Macao).`,
    },
    {
      id: 'verdadero-mandarin',
      label: 'El verdadero Mandarín',
      layout: 'free',
      transition: 'slide',
      atmosphere: { mode: 'electric', palette: PAL12.ringsBlue, intensity: 0.25 },
      blocks: [{ type: 'component', component: TrueMandarin, steps: WENWU_STEPS }],
      notes: `0 · Xu Wenwu, con los anillos en los antebrazos (azul).
ESPACIO 1 → Encontró los anillos hace siglos: poder y longevidad. Aviso: la película NO revela su origen definitivo.
ESPACIO 2 → Fundó la organización de los Diez Anillos.
ESPACIO 3 → Conoció a Ying Li, formaron una familia y dejó los anillos; al perderla, volvió a su antigua vida.
ESPACIO 4 → Conexiones: el secuestro de Tony en Iron Man (2008) y el falso Mandarín de Iron Man 3 (Trevor Slattery, un actor contratado por Killian).`,
    },
    {
      id: 'ta-lo',
      label: 'Ta Lo',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'embers', palette: PAL12.talo, intensity: 0.3 },
      blocks: [{ type: 'component', component: TaLo, steps: TALO_STEPS }],
      notes: `0 · Ta Lo: una realidad mística a la que se llega por un paso oculto (el bosque que se mueve). Partículas doradas y hojas.
ESPACIO 1 → El origen familiar: Ying Li venía de Ta Lo.
ESPACIO 2 → La voz que Wenwu cree que es de su esposa (relato de un personaje).
ESPACIO 3 → En realidad es el Morador de la Oscuridad.
ESPACIO 4 → La Gran Protectora, el dragón guardián.
ESPACIO 5 → El enfrentamiento final.
ESPACIO 6 → El sacrificio de Wenwu: los diez anillos pasan de él a Shang-Chi y cambian de azul a dorado.`,
    },
    {
      id: 'diez-anillos',
      label: 'Los diez anillos interactivos',
      layout: 'free',
      transition: 'zoom',
      atmosphere: { mode: 'embers', palette: PAL12.rings, intensity: 0.22 },
      blocks: [{ type: 'component', component: RingsLab, steps: LAB_STEPS }],
      notes: `SIMULACIÓN EDUCATIVA en 3D (arrastrar para girar). Las formaciones NO son modos oficiales de Marvel.
0 · Los anillos se ensamblan y orbitan.
ESPACIO 1 → INTERACCIÓN: formaciones (reposo, órbita, defensiva, ofensiva), rotación individual, movimiento orbital, onda de energía y luz de azul a dorado.
ESPACIO 2 → Lo que muestra la película: proyectiles, defensa, energía y movimiento (cada tarjeta activa su formación).
Las configuraciones exploradas se guardan.`,
    },
    {
      id: 'senal-desconocida',
      label: 'La señal desconocida',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'cosmic', palette: PAL12.rings, intensity: 0.25 },
      blocks: [{ type: 'component', component: UnknownSignal, steps: SIGNAL_STEPS }],
      notes: `Escena de mitad de créditos de Shang-Chi.
0 · Wong, Bruce Banner y Carol Danvers (holograma) estudian los anillos. Se añade el expediente de Carol.
ESPACIO 1 → Origen desconocido, características sin explicar y una señal.
ESPACIO 2 → INTERACCIÓN: radar cósmico. "Rastrear la señal" la sigue más lejos, pero el destino sigue siendo DESCONOCIDO. No afirmes que es Kang, Doom ni los Celestiales.
ESPACIO 3 → Misterio registrado para el Acto V (se guarda).
ESPACIO 4 → Escena poscréditos: Xialing asume el control de los Diez Anillos.
Si existe el vídeo, aparece "Ver la escena".`,
    },
    {
      id: 'thor-despues-endgame',
      label: 'Thor después de Endgame',
      layout: 'free',
      transition: 'flash',
      atmosphere: { mode: 'electric', palette: PAL12.thor, intensity: 0.32 },
      blocks: [{ type: 'component', component: ThorAfter, steps: THOR_STEPS }],
      notes: `0 · Relámpagos. Recuerda el final de Endgame: Thor deja a Valkyrie al frente de Nueva Asgard y se va con los Guardianes. Se añade su expediente.
ESPACIO 1 → Love and Thunder en resumen: alguien mata dioses y se lleva a los niños de Nueva Asgard.
ESPACIO 2 → Thor, Jane, Valkyrie, Gorr, Mjolnir y Stormbreaker.
ESPACIO 3 → Gorr, el Carnicero de Dioses, y la Necroespada.
ESPACIO 4 → Todo lo que Thor ha perdido: busca un nuevo propósito.`,
    },
    {
      id: 'mighty-thor',
      label: 'Mighty Thor',
      layout: 'free',
      transition: 'slide',
      atmosphere: { mode: 'electric', palette: PAL12.thor, intensity: 0.26 },
      blocks: [{ type: 'component', component: MightyThor, steps: MIGHTY_STEPS }],
      notes: `Trata la enfermedad de Jane con calma y delicadeza.
0 · Jane Foster padece cáncer y está en tratamiento.
ESPACIO 1 → Mjolnir responde a ella: Mighty Thor.
ESPACIO 2 → El precio: el martillo interfiere con su tratamiento y debilita su cuerpo. Aun así, decide ayudar a Thor.
ESPACIO 3 → INTERACCIÓN: comparación Thor / Mighty Thor / Mjolnir / Stormbreaker (pestañas; tocar una fila la resalta) y el recordatorio de la dignidad (Capítulos 01, 04 y 06).`,
    },
    {
      id: 'eternidad-love',
      label: 'Eternidad y el nacimiento de Love',
      layout: 'free',
      transition: 'fade',
      music: null,
      atmosphere: { mode: 'cosmic', palette: PAL12.eternity, intensity: 0.3 },
      blocks: [{ type: 'component', component: EternityLove, steps: LOVE_STEPS }],
      notes: `Escena emocional y sin música. Habla despacio.
0 · Eternidad: quien llega hasta ella puede pedir un deseo.
ESPACIO 1 → Gorr quiere desear el fin de los dioses.
ESPACIO 2 → Thor consigue que lo reconsidere.
ESPACIO 3 → Gorr pide recuperar a su hija.
ESPACIO 4 → Jane fallece junto a Thor (y es recibida en Valhalla en la escena poscréditos). Deja un silencio.
ESPACIO 5 → Gorr muere y Thor promete cuidar de la niña.
ESPACIO 6 → La energía cósmica forma la silueta de Thor y de una niña: Love. No sabemos el alcance de sus poderes ni su papel futuro.`,
    },
    {
      id: 'guardianes',
      label: 'El estado de los Guardianes',
      layout: 'free',
      transition: 'slide',
      music: THEME,
      atmosphere: { mode: 'cosmic', palette: PAL12.guardians, intensity: 0.28 },
      blocks: [{ type: 'component', component: GuardiansState, steps: GUARD_STEPS }],
      notes: `Guardians of the Galaxy Vol. 3, solo lo esencial.
0 · El pasado de Rocket.
ESPACIO 1 → El Alto Evolucionador.
ESPACIO 2 → Todo el equipo colabora para salvar a Rocket.
ESPACIO 3 → Dos Gamoras: la que murió en Vormir (Infinity War) y la de 2014, que llegó con el viaje temporal de Endgame y no comparte los recuerdos de Quill.
ESPACIO 4 → Quill vuelve a la Tierra y Rocket lidera unos nuevos Guardianes. INTERACCIÓN: "Formación anterior" / "Nueva formación".`,
    },
    {
      id: 'reino-cuantico',
      label: 'Regreso al reino cuántico',
      layout: 'free',
      transition: 'zoom',
      atmosphere: { mode: 'cosmic', palette: PAL12.quantum, intensity: 0.25 },
      blocks: [{ type: 'component', component: QuantumReturn, steps: QUANTUM_STEPS }],
      notes: `0 · Lo que aprendimos en Endgame: partículas Pym, reino cuántico, viaje en el tiempo.
ESPACIO 1 → Viaje de escala: humano → insectos → células → moléculas → átomos → reino cuántico.
ESPACIO 2 → Scott, Hope, Cassie, Hank y Janet. Se añaden los expedientes de Scott y Hope.
ESPACIO 3 → El dispositivo de Cassie los arrastra a todos al reino cuántico.
ESPACIO 4 → Aclaración: el reino cuántico de Marvel es ficción, no física real.`,
    },
    {
      id: 'kang',
      label: 'Kang el Conquistador',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'cosmic', palette: PAL12.kang, intensity: 0.3 },
      blocks: [{ type: 'component', component: KangConqueror, steps: KANG_STEPS }],
      notes: `0 · Recuperamos a Aquel que Permanece (Capítulo 08) y a Victor Timely (Capítulo 10).
ESPACIO 1 → Kang: experto en viajes temporales y multiversales, desterrado en el reino cuántico (según él, por sus variantes).
ESPACIO 2 → Janet lo conoció, lo ayudó y luego inutilizó el núcleo; Kang quiere recuperarlo y se enfrenta a Scott y su familia.
ESPACIO 3 → INTERACCIÓN: comparación de las tres variantes. Kang NO es Doctor Doom ni el villano confirmado de Doomsday.`,
    },
    {
      id: 'tormenta-probabilidades',
      label: 'La tormenta de probabilidades',
      layout: 'free',
      transition: 'zoom',
      atmosphere: { mode: 'cosmic', palette: PAL12.quantum, intensity: 0.3 },
      blocks: [{ type: 'component', component: ProbabilityStorm, steps: STORM_STEPS }],
      notes: `SIMULACIÓN EDUCATIVA.
0 · Una sola silueta de Scott en la tormenta.
ESPACIO 1 → INTERACCIÓN: "Más decisiones" multiplica las posibilidades; "Converger" las reúne hacia el objetivo común (el núcleo).
ESPACIO 2 → Diferencia con variantes de otros universos, ramificaciones, deslizamiento temporal e incursiones. No añadimos reglas que la película no explica.`,
    },
    {
      id: 'consejo-kangs',
      label: 'El Consejo de Kangs',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'cosmic', palette: PAL12.kang, intensity: 0.35 },
      blocks: [{ type: 'component', component: CouncilOfKangs, steps: COUNCIL_STEPS }],
      notes: `0 · La derrota de Kang en el reino cuántico. No es seguro que sea definitiva.
ESPACIO 1 → Escena de mitad de créditos: una multitud de variantes de Kang se reúne.
ESPACIO 2 → Introduce una posible amenaza multiversal más amplia.
ESPACIO 3 → Recuperamos el aviso del Capítulo 10 (variante de Aquel que Permanece en un reino adyacente a Tierra-616). Se guarda la referencia.
ESPACIO 4 → Establecido frente a no confirmado: no hables de planes futuros como si fueran hechos.`,
    },
    {
      id: 'hulk',
      label: '¿Qué ocurrió con Hulk?',
      layout: 'free',
      transition: 'slide',
      atmosphere: { mode: 'electric', palette: PAL12.gamma, intensity: 0.26 },
      blocks: [{ type: 'component', component: HulkEvolution, steps: HULK_STEPS }],
      notes: `0 · The Incredible Hulk, Los Avengers y Age of Ultron.
ESPACIO 1 → Ragnarok, Infinity War y Endgame.
ESPACIO 2 → Bruce une inteligencia y fuerza. Se añade su expediente.
ESPACIO 3 → She-Hulk, lo esencial: Jennifer Walters, su sangre, sus capacidades, la vida familiar de Bruce y Skaar. Sin asumir que aparecerán en Doomsday.`,
    },
    {
      id: 'sam-capitan',
      label: 'Sam Wilson: un Capitán América diferente',
      layout: 'free',
      transition: 'zoom',
      atmosphere: { mode: 'electric', palette: PAL12.cap, intensity: 0.28 },
      blocks: [{ type: 'component', component: SamCaptain, steps: SAM_STEPS }],
      notes: `Recuperamos el Capítulo 07. Se añade el expediente de Sam.
0 · De Falcon a Capitán América. Sam NO tiene el suero.
ESPACIO 1 → Experiencia militar, liderazgo, empatía, entrenamiento y equipamiento de Wakanda.
ESPACIO 2 → INTERACCIÓN: inspección del traje, las alas y el escudo (toca cada parte). Su valor no depende de su fuerza.`,
    },
    {
      id: 'nuevo-falcon',
      label: 'El nuevo Falcon',
      layout: 'free',
      transition: 'slide',
      atmosphere: { mode: 'electric', palette: PAL12.hero, intensity: 0.28 },
      blocks: [{ type: 'component', component: NewFalcon, steps: FALCON_STEPS }],
      notes: `0 · Joaquin Torres: teniente de la Fuerza Aérea, hereda las alas, nuevo Falcon. Se añade su expediente.
ESPACIO 1 → INTERACCIÓN: interfaz de vuelo (Capitán América / Falcon, plegar o desplegar alas) y comparación. Diseño provisional, no los trajes reales.
ESPACIO 2 → Sam transmite lo que sabe a Joaquin, como Steve hizo con él.`,
    },
    {
      id: 'brave-new-world',
      label: 'Brave New World',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'electric', palette: PAL12.intel, intensity: 0.25 },
      blocks: [{ type: 'component', component: BraveNewWorld, steps: BNW_STEPS }],
      notes: `Interfaz de inteligencia. INTERACCIÓN: toca cada expediente de la red.
0 · Ross presidente, Sam, Joaquin e Isaiah.
ESPACIO 1 → Conexiones con The Incredible Hulk (2008): Ross persiguió a Bruce; Sterns quedó expuesto a su sangre.
ESPACIO 2 → Ross propone a Sam reconstruir a los Avengers.
ESPACIO 3 → Póster (si existe) y recordatorio de la interacción.`,
    },
    {
      id: 'adamantium',
      label: 'El adamantium',
      layout: 'free',
      transition: 'zoom',
      atmosphere: { mode: 'electric', palette: PAL12.ocean, intensity: 0.22 },
      blocks: [{ type: 'component', component: Adamantium, steps: ADAM_STEPS }],
      notes: `0 · La Isla Celestial (ilustración o imagen opcional).
ESPACIO 1 → Contexto mínimo de Eternals: Tiamut emergía, los Eternos lo detuvieron, sus restos quedaron expuestos.
ESPACIO 2 → Brave New World: allí se descubre adamantium.
ESPACIO 3 → INTERACCIÓN: vibranium frente a adamantium. Wolverine en otras continuidades; no afirmamos que todo el adamantium tenga el mismo origen.`,
    },
    {
      id: 'conspiracion-sterns',
      label: 'La conspiración de Samuel Sterns',
      layout: 'free',
      transition: 'slide',
      atmosphere: { mode: 'electric', palette: PAL12.gamma, intensity: 0.22 },
      blocks: [{ type: 'component', component: SternsConspiracy, steps: STERNS_STEPS }],
      notes: `0 · Sterns: la sangre de Bruce, su inteligencia, su confinamiento por Ross y su plan de venganza.
ESPACIO 1 → INTERACCIÓN: tablero de investigación. Toca dos pistas para comprobar si están conectadas (7 conexiones). "Revelar todo" si hay prisa. Lo descubierto se guarda.
ESPACIO 2 → Sam busca la verdad para limpiar el nombre de Isaiah.`,
    },
    {
      id: 'red-hulk',
      label: 'Red Hulk',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'embers', palette: PAL12.red, intensity: 0.28 },
      blocks: [{ type: 'component', component: RedHulk, steps: RED_STEPS }],
      notes: `0 · Por qué ocurre: problema de corazón, tratamientos de Sterns, radiación gamma.
ESPACIO 1 → La transformación (energía roja y temblor de pantalla).
ESPACIO 2 → INTERACCIÓN: Hulk frente a Red Hulk, solo lo mostrado en las películas.
ESPACIO 3 → Sam no gana solo con fuerza: apela a la humanidad de Ross y a su relación con Betty.
ESPACIO 4 → Frase final (original de la presentación).`,
    },
    {
      id: 'reconstruir-avengers',
      label: 'Reconstruir a los Avengers',
      layout: 'free',
      transition: 'zoom',
      atmosphere: { mode: 'electric', palette: PAL12.hero, intensity: 0.3 },
      blocks: [{ type: 'component', component: RebuildAvengers, steps: REBUILD_STEPS }],
      notes: `0 · Consecuencias: conspiración descubierta, Isaiah libre, Ross encarcelado, Joaquin recuperado y Sam decidido a reconstruir a los Avengers.
ESPACIO 1 → INTERACCIÓN: pantalla de reclutamiento. Fio elige hasta 6 héroes; se guarda solo y aparecerá en el archivo. Es una selección educativa, NO la formación oficial ni el reparto de Doomsday.`,
    },
    {
      id: 'advertencia-leader',
      label: 'La advertencia de The Leader',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'electric', palette: PAL12.gamma, intensity: 0.2 },
      blocks: [{ type: 'component', component: LeaderWarning, steps: LEADER_STEPS }],
      notes: `Escena poscréditos de Brave New World.
0 · Sam visita a Sterns en la prisión.
ESPACIO 1 → La advertencia (resumen, no la frase exacta): existen otros mundos y pueden ser un peligro.
ESPACIO 2 → Cuatro misterios SEPARADOS: árbol multiversal, advertencia de Clea, incursiones y señal de los anillos. Se añade el expediente de Strange.
ESPACIO 3 → No tienen por qué tener la misma causa, y Sterns no conoce el plan de Doom.
ESPACIO 4 → "La próxima amenaza podría no provenir de nuestro propio universo." Se guarda para el Acto V.`,
    },
    {
      id: 'archivo-heroes',
      label: 'Archivo de héroes',
      layout: 'free',
      transition: 'slide',
      atmosphere: { mode: 'electric', palette: PAL12.hero, intensity: 0.22 },
      blocks: [{ type: 'component', component: HeroArchive12 }],
      notes: `INTERACCIÓN: catorce expedientes (identidad, poderes, equipamiento, historia, última situación y misterios). "Comparar personajes" los pone lado a lado.
La estrella marca el equipo ideal de Fio: no es el reparto confirmado de Doomsday.`,
    },
    {
      id: 'evaluacion',
      label: 'Evaluación',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'electric', palette: PAL12.hero, intensity: 0.2 },
      blocks: [{ type: 'component', component: Exam12 }],
      notes: `Diez actividades: familia de Shang-Chi, misterio de los anillos, Love, las tres variantes, el nuevo Falcon, vibranium y adamantium, Sterns, la transformación de Ross, el papel de Sam y la advertencia poscréditos.
ESPACIO sin respuesta = omitir. Al terminar se desbloquea "Reclutadora de los Avengers" y se guarda la puntuación (c12-avengers).`,
    },
    {
      id: 'wakanda',
      label: 'Wakanda necesita un nuevo protector',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'electric', palette: PAL12.hero, intensity: 0.3 },
      blocks: [{ type: 'component', component: WakandaNext, steps: WAKANDA_STEPS }],
      notes: `0 · La interfaz de reclutamiento se disuelve en Wakanda (violeta y dorado). El capítulo queda completado.
ESPACIO 1 → Expediente de T'Challa (Capítulos 04 a 06). Su situación actual se verá en el Capítulo 13.
ESPACIO 2 → "Mientras los Avengers intentaban reconstruirse… Wakanda también debía encontrar un nuevo protector."
ESPACIO 3 → A continuación: Capítulo 13 — Wakanda y Talokan (todavía no desarrollado).`,
    },
  ],
}

export default c12
