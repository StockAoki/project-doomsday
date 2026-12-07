import type { Chapter } from '../../types/presentation'
import { BLIP_STEPS, PETER_STEPS, PeterLegacy, WHO_STEPS, WhoProtects, WorldChanged } from './c07/Aftermath'
import { ANOM_STEPS, Anomaly, BW_STEPS, HK_STEPS, HawkeyeLegacy, NatashaFamily, NewGeneration, Quiz07 } from './c07/Legacy'
import { CAPL_STEPS, CapLegacy, JW_STEPS, JohnWalker, SAM_STEPS, SS_STEPS, SamAccepts, Supersoldiers } from './c07/Shield'
import { PAL } from './c07/theme07'
import { DecadesTV, HEX_STEPS, Hex, LOST_STEPS, TV_STEPS, WEST_STEPS, WandaLost, Westview } from './c07/Wanda'
import { AG_STEPS, Agatha, FAM_STEPS, Family, MON_STEPS, Monica } from './c07/Westview'
import { BYE_STEPS, DARK_STEPS, Darkhold, Goodbye, SW_STEPS, ScarletWitch, TwoVisions, VIS_STEPS } from './c07/Witch'

/* ═══════════════════════════════════════════════════════════════
   ACTO II · CAPÍTULO 07 — EL MUNDO DESPUÉS DE ENDGAME
   WandaVision, The Falcon and the Winter Soldier y Hawkeye, con
   Spider-Man: Far From Home y Black Widow. Identidad visual del
   Acto II: negro y ámbar, escarlata (Wanda), TV retro (Westview),
   azul/blanco/rojo (escudo) y morado (Hawkeye). La estética de la
   TVA se reserva para el Capítulo 08 (solo un anticipo al final).
   Referencias para capítulos futuros: LocalStorage doomsday:c07.
   ═══════════════════════════════════════════════════════════════ */

const THEME = 'music/acto-2/c07-tema.mp3'

const c07: Chapter = {
  id: 'c07',
  title: 'El mundo después de Endgame',
  subtitle: 'Un nuevo legado',
  music: THEME,
  scenes: [
    /* 1 ─────────────────────────────────────────────────────────── */
    {
      id: 'mundo-cambio',
      label: 'Un mundo que cambió',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'embers', palette: PAL.amber, intensity: 0.3, fog: 0.6 },
      blocks: [{ type: 'component', component: WorldChanged, steps: BLIP_STEPS }],
      notes: `Bienvenida al Acto II. Los colores cambian: negro y ámbar. La idea central del capítulo: derrotar a Thanos no lo arregló todo.

0 · Recuerda el final de Endgame: Hulk chasqueó y la mitad del universo volvió.
ESPACIO 1 → Pero el mundo no volvió a la normalidad: gente que vuelve 5 años después, familias que cambiaron, crisis económica, desplazados, problemas de vivienda… y sin los Avengers originales.
ESPACIO 2 → "El Blip": así llaman en el MCU a esos cinco años y al regreso.
ESPACIO 3 → SIMULACIÓN (educativa, no es una escena de la serie): dos hermanos de 16 años. Mueve el deslizador o pulsa "Reproducir". El que desapareció vuelve con 16; el que se quedó ya tiene 21. Far From Home bromea con esto mismo en el instituto de Peter.
ESPACIO 4 → Diferencia clave: el chasquido de Thanos desintegró a la mitad; el de Hulk los devolvió en el mismo lugar e instante en que desaparecieron.`,
    },

    /* 2 ─────────────────────────────────────────────────────────── */
    {
      id: 'quien-protegera',
      label: '¿Quién protegerá el mundo?',
      layout: 'free',
      transition: 'zoom',
      atmosphere: { mode: 'embers', palette: PAL.amber, intensity: 0.25 },
      blocks: [{ type: 'component', component: WhoProtects, steps: WHO_STEPS }],
      notes: `Los seis Avengers originales tras Endgame:
· Tony Stark — fallecido · Natasha Romanoff — fallecida · Steve Rogers — retirado (anciano, le dio el escudo a Sam) · Thor — fuera de la Tierra, con los Guardianes · Bruce Banner — superviviente · Clint Barton — con su familia.

ESPACIO 1 → Se apagan cuatro posiciones: el símbolo queda incompleto.
ESPACIO 2 → "¿QUIÉN CONTINUARÁ SU LEGADO?" Deja la pregunta en el aire. Importante: en este capítulo NO hay un nuevo equipo oficial de Avengers.`,
    },

    /* 3 ─────────────────────────────────────────────────────────── */
    {
      id: 'peter-legado',
      label: 'Peter Parker y el legado de Iron Man',
      layout: 'free',
      transition: 'slide',
      atmosphere: { mode: 'electric', palette: PAL.spider, intensity: 0.3 },
      blocks: [{ type: 'component', component: PeterLegacy, steps: PETER_STEPS }],
      notes: `Spider-Man: Far From Home (2019), unos ocho meses después de Endgame. Un hecho por ESPACIO:
1 · Peter sigue de duelo por Tony.
2 · Todos preguntan quién será el nuevo Iron Man.
3 · Tony le dejó unas gafas con E.D.I.T.H. (una IA con acceso a satélites y drones armados).
4 · Quentin Beck, "Mysterio", antiguo empleado de Stark, se gana su confianza y Peter le da E.D.I.T.H.
5 · Sus monstruos eran hologramas y drones.
6 · Dijo venir de otra Tierra: FALSO. El multiverso sí existe en Marvel (lo veremos en el Capítulo 08), pero lo de Beck era mentira.
ÚLTIMO ESPACIO → Escena a mitad de créditos: un video manipulado de Beck culpa a Spider-Man y revela que es Peter Parker. Queda guardado como conexión con No Way Home.

INTERACCIÓN: toca el recuadro para alternar entre la ilusión y la tecnología que la produce.`,
    },

    /* 4 ─────────────────────────────────────────────────────────── */
    {
      id: 'lo-que-wanda-perdio',
      label: 'Todo lo que Wanda perdió',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'embers', palette: PAL.scarlet, intensity: 0.2, fog: 0.7 },
      blocks: [{ type: 'component', component: WandaLost, steps: LOST_STEPS }],
      notes: `Secuencia emocional, ritmo lento. Escarlata = Wanda. Cada ESPACIO trae un recuerdo (con su capítulo):
1 · Sus padres murieron en un bombardeo en Sokovia; ella y Pietro esperaron dos días junto a un proyectil de Stark sin explotar.
2 · Voluntaria en los experimentos de HYDRA con el cetro (Gema de la Mente).
3 · Pietro muere en Sokovia (La era de Ultrón).
4 · Su relación con Vision.
5 · Civil War: Lagos, el encierro, la Balsa.
6 · Infinity War: destruye la Gema de la Mente y Thanos mata a Vision igualmente.
7 · Vuelve con el chasquido de Hulk y lucha en la batalla final.
ESPACIO 8 → Vision sigue muerto.
ESPACIO 9 → "EL UNIVERSO RECUPERÓ LO QUE HABÍA PERDIDO. WANDA NO."

INTERACCIÓN: toca cualquier punto de la línea para volver a ese recuerdo.`,
    },

    /* 5 ─────────────────────────────────────────────────────────── */
    {
      id: 'westview',
      background: { image: 'images/acto-2/c07/fondo-westview.jpg', dim: 0.82 },
      label: 'Bienvenidos a Westview',
      layout: 'free',
      transition: 'flash',
      atmosphere: { mode: 'embers', palette: PAL.tv, intensity: 0.05, fog: 0.3 },
      blocks: [{ type: 'component', component: Westview, steps: WEST_STEPS }],
      notes: `La sorpresa: la presentación se convierte en una tele antigua (sin destellos fuertes; con "movimiento reducido" las transiciones son suaves).
0 · Se enciende la tele: "WESTVIEW · UNA VIDA PERFECTA."
ESPACIO 1 → Una comedia de los años 50 en blanco y negro, con risas enlatadas.
ESPACIO 2 → WandaVision (2021) empieza pocas semanas después de Endgame: Wanda ha creado una realidad donde vive con una versión de Vision.
ESPACIO 3 → Cambio de canal: color, pantalla panorámica y otras décadas. Cada episodio imita la televisión de una época.`,
    },

    /* 6 ─────────────────────────────────────────────────────────── */
    {
      id: 'tele-fuera-de-control',
      label: 'Una televisión fuera de control',
      layout: 'free',
      transition: 'zoom',
      atmosphere: { mode: 'embers', palette: PAL.amber, intensity: 0.15 },
      blocks: [{ type: 'component', component: DecadesTV, steps: TV_STEPS }],
      notes: `INTERACCIÓN libre (no obligatoria para avanzar). Selector de décadas con clic o teclas 1–6: cambian formato, color, tipografía y decorado.
Anomalías escondidas (toca el elemento que no encaja):
· 50 · un invitado se atraganta y nadie reacciona hasta que Wanda dice "Para".
· 60 · un helicóptero de juguete en color en un mundo en blanco y negro.
· 70 · Geraldine (Monica) menciona a Ultrón y a Pietro.
· 80 · los anuncios esconden su pasado (papel de cocina "Lagos").
· 90 · Vision encuentra a vecinos congelados en el límite del pueblo.
· 2000+ · los objetos de la casa cambian de época solos.
Las épocas se inspiran en comedias reales de cada década; el orden de las anomalías sigue los episodios de forma aproximada.
ESPACIO 1 → Pista: Westview se está resquebrajando.`,
    },

    /* 7 ─────────────────────────────────────────────────────────── */
    {
      id: 'hex',
      label: 'El Hex',
      layout: 'free',
      transition: 'slide',
      atmosphere: { mode: 'electric', palette: PAL.scarlet, intensity: 0.3 },
      blocks: [{ type: 'component', component: Hex, steps: HEX_STEPS }],
      notes: `Vista exterior de Westview. Botones: "Mundo exterior" / "Interior del Hex".
0 · La barrera hexagonal rodea el pueblo.
ESPACIO 1 → Dentro, Wanda altera la realidad y los vecinos viven controlados por ella.
ESPACIO 2 → Vision empieza a sospechar.
ESPACIO 3 → Fuera, S.W.O.R.D. (Monica Rambeau, Jimmy Woo, Darcy Lewis) investiga.
ESPACIO 4 → Aclaración: el Hex NO es un universo paralelo; es una parte del universo principal reescrita con magia.

INTERACCIÓN: toca los objetos de la franja inferior para que crucen la barrera: el dron se vuelve un helicóptero de juguete, el agente con traje de protección un apicultor y el uniforme de Monica ropa de comedia de los 70 (todo esto pasa en la serie).`,
    },

    /* 8 ─────────────────────────────────────────────────────────── */
    {
      id: 'monica',
      label: 'Monica Rambeau',
      layout: 'free',
      transition: 'zoom',
      atmosphere: { mode: 'electric', palette: PAL.monica, intensity: 0.3 },
      blocks: [{ type: 'component', component: Monica, steps: MON_STEPS }],
      notes: `Conecta con el Capítulo 06 (Captain Marvel): Monica era la niña, hija de Maria Rambeau, en 1995.
Un hecho por ESPACIO: agente de S.W.O.R.D. · desapareció en el chasquido · al volver, su madre había muerto · investiga Westview y queda atrapada dentro (como "Geraldine") · cruza la barrera varias veces · sus células cambian: ve y absorbe energía y puede volverse intangible.
ÚLTIMO ESPACIO → Expediente guardado para The Marvels y el capítulo de los X-Men.

INTERACCIÓN: el espectro electromagnético. Toca cada franja (radio → gamma) y activa "Visión de Monica" para ver lo que ella percibe. La ciencia de las franjas es real; la visualización es una simulación educativa.`,
    },

    /* 9 ─────────────────────────────────────────────────────────── */
    {
      id: 'familia-imposible',
      label: 'Una familia imposible',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'embers', palette: { primary: '#8A5A2A', secondary: '#1a1008', accent: '#FFE0B0', glow: '#F2A33A', base: '#080503' }, intensity: 0.35 },
      blocks: [{ type: 'component', component: Family, steps: FAM_STEPS }],
      notes: `La escena más cálida después de capítulos muy oscuros.
0 · Wanda y Vision en su casa.
ESPACIO 1 → Billy y Tommy, gemelos nacidos en un solo día, que crecen de golpe.
ESPACIO 2 → Retrato familiar: la vida que Wanda deseaba.
ESPACIO 3 → Aparece "Pietro"… con otra cara. Era Ralph Bohner, un vecino controlado por Agatha, no su hermano ni un mutante de otro universo. (El actor es el mismo que hacía de Quicksilver en las películas de X-Men de Fox: fue un guiño, no un cruce multiversal.)`,
    },

    /* 10 ────────────────────────────────────────────────────────── */
    {
      id: 'agatha',
      label: 'Agatha Harkness',
      layout: 'free',
      transition: 'slide',
      atmosphere: { mode: 'cosmic', palette: PAL.agatha, intensity: 0.25 },
      blocks: [{ type: 'component', component: Agatha, steps: AG_STEPS }],
      notes: `0 · Agnes, la vecina simpática.
ESPACIO 1 → Pistas: siempre aparece en el momento justo…
ESPACIO 2 → La tele se apaga y llega la magia oscura (morado): es Agatha Harkness. Los símbolos que giran son decorativos, no runas oficiales.
ESPACIO 3 → Bruja de siglos (traicionó a su aquelarre en Salem, 1693), gran conocedora de la magia, investiga a Wanda.
ESPACIO 4 → Descubre que Wanda usa magia del caos e intenta quedarse con su poder.`,
    },

    /* 11 ────────────────────────────────────────────────────────── */
    {
      id: 'bruja-escarlata',
      label: 'La Bruja Escarlata',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'embers', palette: PAL.scarlet, intensity: 0.2 },
      blocks: [{ type: 'component', component: ScarletWitch, steps: SW_STEPS }],
      notes: `La escena más espectacular de la primera mitad.
0 · Magia del caos: Wanda puede reescribir la realidad. La Gema de la Mente amplificó algo que ya estaba en ella.
ESPACIO 1 → INTERACCIÓN (opcional): coloca runas alrededor del círculo y pulsa "Agatha intenta usar magia". Regla mostrada en WandaVision: dentro de un espacio protegido por runas, solo puede usar magia la bruja que las creó. Wanda las grabó en secreto en el límite de Westview y así derrotó a Agatha.
ESPACIO 2 → Transformación: ondas, runas flotantes y la corona.
ESPACIO 3 → "WANDA MAXIMOFF."
ESPACIO 4 → "THE SCARLET WITCH."`,
    },

    /* 12 ────────────────────────────────────────────────────────── */
    {
      id: 'dos-vision',
      label: 'Los dos Vision',
      layout: 'free',
      transition: 'zoom',
      atmosphere: { mode: 'cosmic', palette: { primary: '#5a6a7a', secondary: '#0a0c10', accent: '#E8EEF6', glow: '#C9D1DA', base: '#040506' }, intensity: 0.25 },
      blocks: [{ type: 'component', component: TwoVisions, steps: VIS_STEPS }],
      notes: `0 · Dos expedientes: el Vision de Westview (creado por Wanda) y White Vision (el cuerpo original, reconstruido por S.W.O.R.D. y activado con energía de Wanda).
ESPACIO 1 → Se enfrentan… y acaban hablando.
ESPACIO 2 → INTERACCIÓN: la paradoja del barco de Teseo. Cambia tablas y pregunta a Fio si sigue siendo el mismo barco; con todas cambiadas, se puede construir otro barco con las viejas. NO hay respuesta correcta: es para conversar.
ESPACIO 3 → El Vision de Westview desbloquea los recuerdos de White Vision: "Yo soy Vision."
ESPACIO 4 → White Vision se marcha volando. Al terminar WandaVision su destino queda abierto.`,
    },

    /* 13 ────────────────────────────────────────────────────────── */
    {
      id: 'adios-wanda',
      label: 'El adiós de Wanda',
      layout: 'free',
      transition: 'fade',
      music: null,
      atmosphere: { mode: 'embers', palette: PAL.scarlet, intensity: 0.1, fog: 0.8 },
      blocks: [{ type: 'component', component: Goodbye, steps: BYE_STEPS }],
      notes: `Lenta, en silencio y sin interacción.
0 · Wanda siente el sufrimiento de los vecinos.
ESPACIO 1 → Decide deshacer el Hex.
ESPACIO 2 → La casa se aleja y los niños se desvanecen.
ESPACIO 3 → Despedida con Vision: "Ya nos hemos despedido antes… así que volveremos a decirnos hola." (adaptación de su diálogo).
ESPACIO 4 → La tele desaparece y vuelve la composición normal. Westview es libre; Wanda se marcha sola.`,
    },

    /* 14 ────────────────────────────────────────────────────────── */
    {
      id: 'darkhold',
      label: 'El Darkhold',
      layout: 'free',
      transition: 'zoom',
      atmosphere: { mode: 'embers', palette: PAL.scarlet, intensity: 0.15 },
      blocks: [{ type: 'component', component: Darkhold, steps: DARK_STEPS }],
      notes: `0 · El Darkhold, "el Libro de los Condenados", estaba en el sótano de Agatha.
INTERACCIÓN: "Pasar página". Los símbolos son decorativos: no son páginas ni hechizos reales del Darkhold.
ESPACIO 1 → Contiene magia oscura que corrompe a quien la usa. Wanda se lo queda.
ESPACIO 2 → Escena poscréditos: en una cabaña aislada, Wanda lo estudia (en forma astral) y oye a Billy y Tommy pedir ayuda.
ESPACIO 3 → "EXISTEN PODERES QUE TIENEN UN PRECIO." Conexión guardada con Doctor Strange in the Multiverse of Madness. No adelantes lo que pasa en esa película.`,
    },

    /* 15 ────────────────────────────────────────────────────────── */
    {
      id: 'legado-capitan',
      label: 'El legado del Capitán América',
      layout: 'free',
      transition: 'slide',
      atmosphere: { mode: 'electric', palette: PAL.cap, intensity: 0.3 },
      blocks: [{ type: 'component', component: CapLegacy, steps: CAPL_STEPS }],
      notes: `Nuevo bloque: azul, blanco y rojo. The Falcon and the Winter Soldier (2021), unos seis meses después de Endgame.
0 · Recuerda: Steve, anciano, le da el escudo a Sam.
ESPACIO 1 → Sam se lo entrega al gobierno para el museo Smithsonian.
ESPACIO 2 → Sus dudas: siente que el escudo era de Steve.
ESPACIO 3 → INTERACCIÓN: línea Steve → Sam → John Walker; toca cada nombre.
ESPACIO 4 → El gobierno presenta a John Walker como nuevo Capitán América.`,
    },

    /* 16 ────────────────────────────────────────────────────────── */
    {
      id: 'supersoldados',
      label: 'El mundo de los supersoldados',
      layout: 'free',
      transition: 'zoom',
      atmosphere: { mode: 'electric', palette: PAL.cap, intensity: 0.25 },
      blocks: [{ type: 'component', component: Supersoldiers, steps: SS_STEPS }],
      notes: `INTERACCIÓN: tablero de expedientes. Toca cada uno para ver su ficha y sus conexiones (resaltadas en ámbar).
· Flag Smashers: quieren un mundo sin fronteras, como durante el Blip.
· Karli Morgenthau: su líder; usa el nuevo suero.
· Nuevo suero del supersoldado.
· Helmut Zemo (villano de Civil War): Bucky lo saca de prisión para seguir la pista; quiere destruir el suero.
· Bucky Barnes: intenta reparar el daño de su pasado.
· Isaiah Bradley: supersoldado negro de la guerra de Corea, encarcelado y usado en experimentos durante 30 años.
ESPACIO 1 → Tensiones tras el Blip: reubicaciones y desplazados.
ESPACIO 2 → La idea clave: tener poderes no te convierte en héroe.`,
    },

    /* 17 ────────────────────────────────────────────────────────── */
    {
      id: 'john-walker',
      label: 'John Walker',
      layout: 'free',
      transition: 'slide',
      atmosphere: { mode: 'doom', palette: { primary: '#3a3e44', secondary: '#0a0b0c', accent: '#E8EEF6', glow: '#9AA3AD', base: '#040405' }, intensity: 0.25 },
      blocks: [{ type: 'component', component: JohnWalker, steps: JW_STEPS }],
      notes: `Un hecho por ESPACIO: elegido por el gobierno · el escudo le pesa · se inyecta el suero · muere su compañero Lemar Hoskins · mata en público a un Flag Smasher que no era el culpable (no hace falta entrar en detalles) · le retiran el título.
ÚLTIMO ESPACIO → U.S. Agent y Valentina Allegra de Fontaine, que lo recluta. Ambos expedientes quedan guardados para el capítulo de Thunderbolts. No adelantes nada de los "nuevos Avengers".`,
    },

    /* 18 ────────────────────────────────────────────────────────── */
    {
      id: 'sam-acepta',
      label: 'Sam Wilson acepta el escudo',
      layout: 'free',
      transition: 'zoom',
      atmosphere: { mode: 'electric', palette: PAL.cap, intensity: 0.35 },
      blocks: [{ type: 'component', component: SamAccepts, steps: SAM_STEPS }],
      notes: `0 · Entrenamiento con el escudo.
ESPACIO 1 → Isaiah le cuenta su historia; Sam entiende el peso del símbolo.
ESPACIO 2 → Bucky le devuelve el escudo y le trae un traje hecho en Wakanda.
ESPACIO 3 → Ensamblaje: traje, alas, estrella y escudo.
ESPACIO 4 → "SAM WILSON. CAPTAIN AMERICA." Destaca que NO tiene el suero.
ESPACIO 5 → INTERACCIÓN: comparación Steve / Sam por pestañas (habilidades, equipamiento, motivación, legado). No es una competición de fuerza.`,
    },

    /* 19 ────────────────────────────────────────────────────────── */
    {
      id: 'familia-natasha',
      label: 'La familia de Natasha',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'doom', palette: PAL.spy, intensity: 0.25 },
      blocks: [{ type: 'component', component: NatashaFamily, steps: BW_STEPS }],
      notes: `Black Widow (2021). OJO con el orden: casi toda la película ocurre en 2016, después de Civil War y antes de Infinity War.
0 · Línea temporal.
ESPACIO 1–6 → Expedientes (toca una carpeta para releerla): Yelena Belova · Alexei, Red Guardian · Melina Vostokoff · la Habitación Roja · Dreykov · Taskmaster (Antonia, su hija).
ESPACIO 7 → Natasha y Yelena, "hermanas" elegidas, liberan a las viudas del control químico de Dreykov.
ESPACIO 8 → Salto a la escena poscréditos, DESPUÉS de Endgame: en la tumba de Natasha, Valentina le dice a Yelena que Clint Barton es el responsable de su muerte. Conecta con Hawkeye.`,
    },

    /* 20 ────────────────────────────────────────────────────────── */
    {
      id: 'legado-hawkeye',
      label: 'El legado de Hawkeye',
      layout: 'free',
      transition: 'slide',
      atmosphere: { mode: 'cosmic', palette: PAL.hawk, intensity: 0.3 },
      blocks: [{ type: 'component', component: HawkeyeLegacy, steps: HK_STEPS }],
      notes: `Hawkeye (2021), Navidad de 2024 en Nueva York. Morado.
0 · Kate Bishop: de niña vio a Hawkeye en la batalla de Nueva York (2012); esa noche perdió a su padre.
ESPACIO 1 → Se encuentra con Clint.
ESPACIO 2 → El pasado de Clint como Ronin vuelve a por él.
ESPACIO 3 → Llega Yelena, buscándolo.
ESPACIO 4 → Momento emocional (Vormir): Clint le explica a Yelena lo que Natasha significaba y que ella eligió sacrificarse. El silbido que compartían las hermanas.
ESPACIO 5 → Kingpin (Wilson Fisk), jefe del crimen organizado: solo presentarlo.
ESPACIO 6 → Expedientes de Yelena y Kate guardados para el futuro.`,
    },

    /* 21 ────────────────────────────────────────────────────────── */
    {
      id: 'nueva-generacion',
      label: 'Una nueva generación',
      layout: 'free',
      transition: 'zoom',
      atmosphere: { mode: 'embers', palette: PAL.amber, intensity: 0.3 },
      blocks: [{ type: 'component', component: NewGeneration }],
      notes: `INTERACCIÓN: archivo de 10 expedientes (Sam, Bucky, Yelena, Red Guardian, U.S. Agent, Kate, Monica, White Vision, Scarlet Witch, Spider-Man). Cada uno: identidad, habilidades, última situación conocida EN ESTE CAPÍTULO, conexiones (las que tienen "ver ›" abren otro expediente) y producción de origen.
Recalca: no es un equipo oficial ni la lista confirmada de Avengers: Doomsday.`,
    },

    /* 22 ────────────────────────────────────────────────────────── */
    {
      id: 'cuestionario',
      label: 'Cuestionario',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'embers', palette: PAL.amber, intensity: 0.25 },
      blocks: [{ type: 'component', component: Quiz07 }],
      notes: `Ocho actividades. ESPACIO omite si no hay respuesta (nunca bloquea), comprueba si la hay y luego pasa a la siguiente. Teclas 1–4 en las preguntas de opción.
Respuestas:
1 · Chasquido: polvo y guantelete de Thanos. Regreso: mismo lugar e instante, guantelete de Stark, cinco años después.
2 · Westview: Wanda.
3 · El Hex: realidad alterada por magia dentro del universo principal.
4 · Westview Vision: creado por Wanda, desaparece con el Hex. White Vision: cuerpo original, recupera recuerdos y se va.
5 · Darkhold: libro de magia oscura.
6 · Escudo: Steve → Sam → museo → Walker → Walker pierde el título → Sam Capitán América.
7 · Sam → Capitán América · Kate → Hawkeye · Yelena → Black Widow · Peter → Iron Man.
8 · Yelena buscaba a Clint porque Valentina le dijo que él era el responsable de la muerte de Natasha.
Al final: puntuación sobre 22, repaso con explicaciones y logro "Guardiana del legado".`,
    },

    /* 23 ────────────────────────────────────────────────────────── */
    {
      id: 'anomalia',
      label: 'Una anomalía temporal',
      layout: 'free',
      transition: 'fade',
      music: null,
      atmosphere: { mode: 'embers', palette: PAL.amber, intensity: 0.15 },
      blocks: [{ type: 'component', component: Anomaly, steps: ANOM_STEPS }],
      notes: `Gancho hacia el Capítulo 08. NO expliques la TVA ni la serie Loki.
0 · La fuga del Loki de 2012 (Endgame), ahora vista desde una cámara de seguridad cenital.
ESPACIO 1 → Una interfaz desconocida empieza a analizarla; todo se vuelve naranja y ámbar.
ESPACIO 2 → "ACONTECIMIENTO NEXUS DETECTADO." · "VARIANTE IDENTIFICADA." · "LOKI LAUFEYSON."
ESPACIO 3 → "CAPÍTULO 08 — ENTENDIENDO EL MULTIVERSO."
ESPACIO 4 → Una puerta naranja se abre. Otro ESPACIO cierra el capítulo.`,
    },
  ],
}

export default c07
