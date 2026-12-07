import type { Chapter } from '../../types/presentation'
import { MV_PAL } from '../shared/multiverse/mvTheme'
import { AMERICA_STEPS, AmericaChavez, DREAM_STEPS, Dreams, Earth616vs838, KAMAR_STEPS, KamarTaj, MultiverseJourney, WANDA_STEPS, WandaReturns } from './c09/Madness'
import { AmericaControl, CLEA_STEPS, COLLAPSE_STEPS, CONTROL_STEPS, CleaWarning, FALL_STEPS, MultiverseExam, ScarletFall, ThreatFile, TimeCollapsing } from './c09/Finale09'
import { DANGER_STEPS, DREAMWALK_STEPS, Dreamwalking, ILLU_STEPS, Illuminati, StrangeDanger, VS_STEPS, WandaVsIlluminati } from './c09/Illuminati'
import { CrossingLimits, DEFENDER_STEPS, DestroyedUniverse, INCURSION_STEPS, IncursionLab, SINISTER_STEPS, WhatIsIncursion } from './c09/Incursions'
import { LIBERTY_STEPS, MAY_STEPS, MayLoss, MultiverseIsReal, PeterSacrifice, REAL_STEPS, SACRIFICE_STEPS, SecondChance, THREE_STEPS, ThreeSpiders } from './c09/Sacrifice'
import { CURE_STEPS, DifferentFate, ID_STEPS, SPELL_STEPS, SpiderIdentity, TheSpell, ThreePeters, Visitors } from './c09/Spider'

/* ═══════════════════════════════════════════════════════════════
   ACTO II · CAPÍTULO 09 — LAS PRIMERAS CONSECUENCIAS
   Spider-Man: No Way Home y Doctor Strange in the Multiverse of
   Madness. Objetivo principal: entender qué es una incursión, por qué
   es peligrosa y en qué se diferencia de otros fenómenos multiversales.
   Componentes reutilizables en src/chapters/shared/multiverse/.
   Conexiones pendientes: LocalStorage doomsday:c09.
   ═══════════════════════════════════════════════════════════════ */

const THEME = 'music/acto-2/c09-tema.mp3'

const c09: Chapter = {
  id: 'c09',
  title: 'Las primeras consecuencias',
  subtitle: 'No Way Home · Multiverse of Madness',
  music: THEME,
  scenes: [
    {
      id: 'identidad-spider-man',
      label: 'La identidad de Spider-Man',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'electric', palette: MV_PAL.spider, intensity: 0.3 },
      blocks: [{ type: 'component', component: SpiderIdentity, steps: ID_STEPS }],
      notes: `Arranque: recuperamos el final de Far From Home (Capítulo 07).
0 · Pantalla de noticias ficticia: el vídeo manipulado de Mysterio culpa a Spider-Man de su muerte y revela que es Peter Parker.
ESPACIO 1 → Redes sociales ficticias: el mundo se divide.
ESPACIO 2–5 → Consecuencias: Peter (interrogado), MJ, Ned y tía May (tienen que mudarse).
ESPACIO 6 → El MIT rechaza a los tres por la polémica.
Pantallas y publicaciones son inventadas, inspiradas en la película.`,
    },
    {
      id: 'hechizo-strange',
      label: 'El hechizo de Doctor Strange',
      layout: 'free',
      transition: 'zoom',
      atmosphere: { mode: 'embers', palette: MV_PAL.mystic, intensity: 0.35 },
      blocks: [{ type: 'component', component: TheSpell, steps: SPELL_STEPS }],
      notes: `Primera transición por portal dorado. Los símbolos del círculo son decorativos.
0 · Peter pide a Strange que el mundo olvide que él es Spider-Man. Círculo estable.
ESPACIO 1 → INTERACCIÓN: que Fio añada las excepciones de Peter (MJ, Ned, May, Happy). La estabilidad cae y el círculo se agrieta y enrojece.
ESPACIO 2 → Se añaden las que falten: el hechizo se corrompe.
ESPACIO 3 → Strange lo contiene.
ESPACIO 4 → Grietas cósmicas: llegan personas de otros universos que saben quién es Spider-Man.
NO digas que esto ocurre por la muerte de Aquel que Permanece: la película no lo establece.`,
    },
    {
      id: 'visitantes',
      label: 'Visitantes de otros universos',
      layout: 'free',
      transition: 'zoom',
      atmosphere: { mode: 'cosmic', palette: MV_PAL.cosmic, intensity: 0.3 },
      blocks: [{ type: 'component', component: Visitors }],
      notes: `INTERACCIÓN: expedientes dimensionales. Toca cada villano.
Continuidades por color: Sam Raimi (2002–2007: Goblin, Doc Ock, Sandman) y Marc Webb (2012–2014: Electro, Lizard). El MCU es la de Peter 1.
Cada ficha: identidad, habilidades, película, relación con su Spider-Man, motivación y un acontecimiento de su película.
No usamos números de universo: la película no los da para estas continuidades.`,
    },
    {
      id: 'tres-historias',
      label: 'Tres historias diferentes',
      layout: 'free',
      transition: 'slide',
      atmosphere: { mode: 'electric', palette: MV_PAL.spider, intensity: 0.3 },
      blocks: [{ type: 'component', component: ThreePeters }],
      notes: `Pantalla de selección: Peter 1 (Tom Holland, MCU), Peter 2 (Tobey Maguire, Raimi), Peter 3 (Andrew Garfield, Webb). Los Peter 2 y 3 todavía no han aparecido en la historia: aquí se presentan para entender quiénes son.
Toca cada tarjeta para ver su historia. "Comparar a los tres": habilidades, telarañas (las de Peter 2 son orgánicas), experiencias y pérdidas.
Clave: mismo personaje, versiones diferentes; no tres personas con la misma vida.`,
    },
    {
      id: 'destino-diferente',
      label: 'Un destino diferente',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'electric', palette: MV_PAL.spider, intensity: 0.25 },
      blocks: [{ type: 'component', component: DifferentFate, steps: CURE_STEPS }],
      notes: `0 · El dilema: Strange quiere devolverlos ya (aunque allí mueran); Peter, animado por May, quiere curarlos.
ESPACIO 1 → Peter deja a Strange en la Dimensión Espejo y prepara tratamientos con ayuda de sus amigos y la tecnología Stark.
ESPACIO 2 → LABORATORIO: elige un visitante y toca su problema y su tratamiento. Al completarlo se guarda en doomsday:c09.
Respuestas: Goblin → personalidad dividida → suero · Doc Ock → chip roto → nuevo chip inhibidor · Sandman → cuerpo de arena → dispositivo · Electro → sobrecarga → extracción de energía · Lizard → suero de reptil → antídoto.
Los tratamientos son inventos de la película, no ciencia real.`,
    },
    {
      id: 'perdida-may',
      label: 'La pérdida de tía May',
      layout: 'free',
      transition: 'fade',
      music: null,
      atmosphere: { mode: 'embers', palette: { primary: '#5a3a3a', secondary: '#120a0a', accent: '#FFE0D0', glow: '#E8A0B0', base: '#060303' }, intensity: 0.15, fog: 0.8 },
      blocks: [{ type: 'component', component: MayLoss, steps: MAY_STEPS }],
      notes: `En silencio, sin interacción. Ritmo lento.
0 · Acogen a Norman para curarlo. ESPACIO 1 → El Goblin toma el control y hiere a May.
ESPACIO 2 → "Un gran poder conlleva una gran responsabilidad."
ESPACIO 3 → May muere. ESPACIO 4 → Peter deja de ser un chico jugando a héroe: primero rabia y deseo de venganza.`,
    },
    {
      id: 'tres-spider-man',
      label: 'Los tres Spider-Man',
      layout: 'free',
      transition: 'zoom',
      music: THEME,
      atmosphere: { mode: 'embers', palette: MV_PAL.mystic, intensity: 0.3 },
      blocks: [{ type: 'component', component: ThreeSpiders, steps: THREE_STEPS }],
      notes: `0 · Ned abre portales con el anillo de honda de Strange.
ESPACIO 1 → Aparece Peter 3. ESPACIO 2 → Aparece Peter 2.
ESPACIO 3 → Encuentran a Peter 1 y comparten sus pérdidas (tío Ben, Gwen). Lo ayudan a no rendirse.
ESPACIO 4 → Composición final: tres universos, un mismo héroe.`,
    },
    {
      id: 'segunda-oportunidad',
      label: 'Una segunda oportunidad',
      layout: 'free',
      transition: 'slide',
      atmosphere: { mode: 'electric', palette: MV_PAL.spider, intensity: 0.3 },
      blocks: [{ type: 'component', component: SecondChance, steps: LIBERTY_STEPS }],
      notes: `Batalla de la Estatua de la Libertad.
0 · Los tres colaboran. ESPACIO 1 → Los cinco visitantes curados.
ESPACIO 2 → Peter 3 salva a MJ. ESPACIO 3 → Peter 2 impide que Peter 1 mate a Norman.
INTERACCIÓN: en cada tarjeta alterna "Su película" / "No Way Home" para ver el paralelismo (Gwen; la muerte de Norman en su universo).`,
    },
    {
      id: 'sacrificio-peter',
      label: 'El sacrificio de Peter Parker',
      layout: 'free',
      transition: 'zoom',
      atmosphere: { mode: 'cosmic', palette: MV_PAL.cosmic, intensity: 0.35 },
      blocks: [{ type: 'component', component: PeterSacrifice, steps: SACRIFICE_STEPS }],
      notes: `0 · El cielo se agrieta: el multiverso empuja.
ESPACIO 1 → Peter pide un nuevo hechizo: que todos olviden quién es Peter Parker.
ESPACIO 2 → Matiz: el mundo NO olvida que Spider-Man existe.
ESPACIO 3 → Sus conexiones (MJ, Ned, Strange, Happy) se apagan una a una.
ESPACIO 4 → La cafetería: MJ y Ned no lo reconocen y él decide no decírselo.
ESPACIO 5 → Nueva vida: apartamento pequeño, traje casero. Estado guardado en doomsday:c09 para capítulos futuros.`,
    },
    {
      id: 'multiverso-real',
      label: 'El multiverso es real',
      layout: 'free',
      transition: 'zoom',
      atmosphere: { mode: 'cosmic', palette: MV_PAL.cosmic, intensity: 0.35 },
      blocks: [{ type: 'component', component: MultiverseIsReal, steps: REAL_STEPS }],
      notes: `Repaso que conecta con el Capítulo 08. Una tarjeta por ESPACIO:
Variantes (personas) · Viajes entre universos (el cuerpo cruza) · Ramificaciones temporales (una línea se divide) · Alteraciones de la realidad (dentro de un mismo universo: el Hex) · Dimensiones (planos como la Dimensión Espejo, no otros universos).
Último ESPACIO → "LO QUE ANTES ERA UNA TEORÍA… AHORA ES UNA REALIDAD."`,
    },
    {
      id: 'america-chavez',
      label: 'América Chávez',
      layout: 'free',
      transition: 'zoom',
      atmosphere: { mode: 'cosmic', palette: MV_PAL.star, intensity: 0.35 },
      blocks: [{ type: 'component', component: AmericaChavez, steps: AMERICA_STEPS }],
      notes: `Empieza Multiverse of Madness. Transición con portal de estrella.
0–4 · Un dato por ESPACIO: portales entre universos · forma de estrella · no los controla (aparecen cuando tiene miedo) · dice no haber encontrado otra versión de sí misma · Wanda quiere su poder.
ESPACIO 5 → INTERACCIÓN: abrir portales hacia cuatro realidades INVENTADAS (simulación educativa).`,
    },
    {
      id: 'suenos-variantes',
      label: 'Los sueños y las variantes',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'cosmic', palette: { primary: '#2a2a6a', secondary: '#06061a', accent: '#E0E4FF', glow: '#9AA8FF', base: '#03030a' }, intensity: 0.3 },
      blocks: [{ type: 'component', component: Dreams, steps: DREAM_STEPS }],
      notes: `En esta película, los sueños son ventanas a las vidas de otras versiones de uno mismo.
INTERACCIÓN: toca cada burbuja: el sueño de Strange (era Defender Strange), el de Wanda (Billy y Tommy de otro universo) y un ejemplo inventado con Fio (Realidad 117 del Capítulo 08).
ESPACIO 1 → Es una regla narrativa, no ciencia. Conecta con las variantes de Loki.`,
    },
    {
      id: 'regreso-wanda',
      label: 'El regreso de Wanda',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'embers', palette: MV_PAL.scarlet, intensity: 0.2 },
      blocks: [{ type: 'component', component: WandaReturns, steps: WANDA_STEPS }],
      notes: `Recupera WandaVision (Capítulo 07).
0 · Westview desaparece. ESPACIO 1 → Billy y Tommy también.
ESPACIO 2 → El Darkhold y la corrupción progresiva.
ESPACIO 3 → Su objetivo: vivir con sus hijos en otra realidad, y para eso necesita el poder de América.
ESPACIO 4 → La energía escarlata lo transforma todo: su deseo es comprensible, pero empieza a hacer daño a otros.`,
    },
    {
      id: 'kamar-taj',
      label: 'El ataque a Kamar-Taj',
      layout: 'free',
      transition: 'zoom',
      atmosphere: { mode: 'embers', palette: MV_PAL.mystic, intensity: 0.3 },
      blocks: [{ type: 'component', component: KamarTaj, steps: KAMAR_STEPS }],
      notes: `0 · Wong, Strange y los hechiceros levantan una barrera para proteger a América (integridad 100%).
ESPACIO 1–2 → Wanda ataca: grietas y la integridad cae. Los hechiceros no pueden con ella.
ESPACIO 3 → América, aterrada, abre un portal y cae con Strange a través del multiverso.
ESPACIO 4 → Contraste: artes místicas (aprendidas) frente a magia del caos (innata, reescribe la realidad).`,
    },
    {
      id: 'viaje-multiverso',
      label: 'Un viaje por el multiverso',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'cosmic', palette: MV_PAL.star, intensity: 0.3 },
      blocks: [{ type: 'component', component: MultiverseJourney }],
      notes: `La secuencia más dinámica. INTERACCIÓN: el deslizador controla la velocidad (0 = parado), "Pausa" y "Desde el inicio".
Realidades: entre universos · pintura · animada · estructuras abstractas · ciudad futurista · física alternativa · llegada a Tierra-838.
Recreación original inspirada en la película. Transiciones suaves, sin destellos. Si alguien se marea, baja la velocidad.`,
    },
    {
      id: 'tierra-616-838',
      label: 'Tierra-616 y Tierra-838',
      layout: 'free',
      transition: 'slide',
      atmosphere: { mode: 'cosmic', palette: MV_PAL.e838, intensity: 0.3 },
      blocks: [{ type: 'component', component: Earth616vs838 }],
      notes: `Dos expedientes independientes. Pestañas: Historia · Personajes · Doctor Strange · Tecnología y cultura.
616 = nombre que la película da a nuestro universo principal.
838: los Illuminati vencieron a Thanos con el Libro de Vishanti; Captain Carter; Maria Rambeau es Captain Marvel; su Strange murió; robots con aspecto de Ultrón; bolas de pizza callejeras.`,
    },
    {
      id: 'illuminati',
      label: 'Los Illuminati',
      layout: 'free',
      transition: 'zoom',
      atmosphere: { mode: 'cosmic', palette: MV_PAL.e838, intensity: 0.3 },
      blocks: [{ type: 'component', component: Illuminati, steps: ILLU_STEPS }],
      notes: `Escena importante para capítulos posteriores. Toca cada asiento: Mordo, Captain Carter, Black Bolt, Maria Rambeau (Captain Marvel), Reed Richards y Charles Xavier (marcados como "Clave").
Todos son de Tierra-838.
ESPACIO 1 → Aviso: estas versiones de Reed y Xavier no tienen por qué ser las de Doomsday. Cuatro Fantásticos y X-Men llegarán en los capítulos 15 y 16.`,
    },
    {
      id: 'peligro-strange',
      label: 'El peligro de Doctor Strange',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'cosmic', palette: MV_PAL.e838, intensity: 0.25 },
      blocks: [{ type: 'component', component: StrangeDanger, steps: DANGER_STEPS }],
      notes: `Etiqueta "Relato de un personaje": es lo que cuentan los Illuminati.
0 · Nuestro Strange (616) frente al de 838.
ESPACIO 1–5 → Buscaba vencer a Thanos · Darkhold y Dreamwalking · provocó una incursión que destruyó otro universo (dos esferas chocan) · los Illuminati vencieron a Thanos con el Libro de Vishanti · ejecutaron a su Strange.
ESPACIO 6 → Un héroe también puede ser una amenaza multiversal.`,
    },
    {
      id: 'dreamwalking',
      label: 'Dreamwalking',
      layout: 'free',
      transition: 'zoom',
      atmosphere: { mode: 'cosmic', palette: MV_PAL.dark, intensity: 0.3 },
      blocks: [{ type: 'component', component: Dreamwalking, steps: DREAMWALK_STEPS }],
      notes: `0 · SIMULACIÓN: dos versiones de una persona en dos universos. INTERACCIÓN: "Activar la conexión": la conciencia viaja, el cuerpo original se queda dormido y la variante actúa sin quererlo. Se puede cortar.
ESPACIO 1 → El ejemplo de la película: Wanda (616) controla a la Wanda de 838 para estar con sus hijos.
ESPACIO 2 → Es magia del Darkhold. No es un viaje físico.`,
    },
    {
      id: 'wanda-illuminati',
      label: 'Wanda contra los Illuminati',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'embers', palette: MV_PAL.scarlet, intensity: 0.3 },
      blocks: [{ type: 'component', component: WandaVsIlluminati, steps: VS_STEPS }],
      notes: `Narrativa, sin minijuego ni detalles gráficos. Un ESPACIO por miembro: los expedientes pasan a "Caído" en el orden de la película (Black Bolt, Reed, Captain Carter, Maria, Xavier).
Último ESPACIO → Mordo sobrevive; el nivel de poder de Wanda y el precio de su corrupción.`,
    },
    {
      id: 'que-es-incursion',
      label: '¿Qué es una incursión?',
      layout: 'free',
      transition: 'zoom',
      atmosphere: { mode: 'cosmic', palette: MV_PAL.incursion, intensity: 0.25 },
      blocks: [{ type: 'component', component: WhatIsIncursion, steps: INCURSION_STEPS }],
      notes: `LA ESCENA MÁS IMPORTANTE DEL CAPÍTULO. Three.js: dos planetas, campos de energía, una frontera dimensional, partículas y grietas.
0 · Dos universos separados por una frontera.
ESPACIO 1 → Se acercan. Las acciones peligrosas entre realidades pueden aumentar el riesgo; NO todo viaje provoca una incursión.
ESPACIO 2 → La frontera se erosiona.
ESPACIO 3 → Colisión: uno o ambos universos pueden destruirse.
ESPACIO 4 → Diferencia con una ramificación (se separa) frente a una incursión (choque).
El deslizador de intensidad cambia la erosión visual. La "estabilidad" es un número de la simulación, no un dato del MCU.`,
    },
    {
      id: 'simulador-incursiones',
      label: 'Simulador de incursiones',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'cosmic', palette: MV_PAL.incursion, intensity: 0.25 },
      blocks: [{ type: 'component', component: IncursionLab }],
      notes: `INTERACCIÓN libre: deslizador de proximidad, botones de fase (separadas → aproximación → erosión → contacto → colisión), estabilidad ficticia, barra de la frontera, "Colisión" (animación automática) y "Reiniciar".
Deja que Fio recorra las fases y lea el texto de cada una. Nada de esto son reglas físicas oficiales. Este componente se reutilizará en el capítulo de Secret Wars.`,
    },
    {
      id: 'universo-destruido',
      label: 'Un universo destruido',
      layout: 'free',
      transition: 'zoom',
      atmosphere: { mode: 'cosmic', palette: MV_PAL.incursion, intensity: 0.3 },
      blocks: [{ type: 'component', component: DestroyedUniverse, steps: SINISTER_STEPS }],
      notes: `0 · Una realidad arrasada: edificios partidos y objetos flotando.
ESPACIO 1 → Sinister Strange: tercer ojo, usó el Darkhold, su universo sufrió una incursión.
ESPACIO 2 → El duelo musical, representado con notas animadas originales y SIN música (no usamos la banda sonora). Botón "Repetir el duelo".
ESPACIO 3 → La lección: así de grave es una amenaza multiversal.`,
    },
    {
      id: 'strange-limites',
      label: 'El Strange que cruza los límites',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'cosmic', palette: MV_PAL.dark, intensity: 0.25 },
      blocks: [{ type: 'component', component: CrossingLimits, steps: DEFENDER_STEPS }],
      notes: `0 · Strange usa el Darkhold para hacer Dreamwalking sobre el cuerpo sin vida de Defender Strange.
ESPACIO 1 → Las almas de los condenados intentan impedirlo.
ESPACIO 2 → Strange las domina y las usa como alas para ayudar a América.
ESPACIO 3 → Christine (838) protege su cuerpo.
ESPACIO 4 → Incluso un héroe usa poderes peligrosos, y eso tiene consecuencias (escena 27).`,
    },
    {
      id: 'america-control',
      label: 'América controla sus poderes',
      layout: 'free',
      transition: 'zoom',
      atmosphere: { mode: 'cosmic', palette: MV_PAL.star, intensity: 0.35 },
      blocks: [{ type: 'component', component: AmericaControl, steps: CONTROL_STEPS }],
      notes: `0 · América confía en sí misma y abre portales a voluntad.
ESPACIO 1 → Lleva a Wanda ante Billy y Tommy de Tierra-838.
ESPACIO 2 → Los niños tienen miedo y se esconden tras su madre. Wanda comprende el daño.
ESPACIO 3 → Eco de WandaVision: otra despedida. Momento emocional; ve despacio.`,
    },
    {
      id: 'caida-bruja-escarlata',
      label: 'La caída de la Bruja Escarlata',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'embers', palette: MV_PAL.scarlet, intensity: 0.3 },
      blocks: [{ type: 'component', component: ScarletFall, steps: FALL_STEPS }],
      notes: `0 · Wanda derrumba el monte Wundagore.
ESPACIO 1 → Todas las copias del Darkhold desaparecen en todas las realidades.
ESPACIO 2 → La película termina su historia ahí.
ESPACIO 3 → Hecho de la película frente a hipótesis: su destino y su regreso en Doomsday NO están confirmados.`,
    },
    {
      id: 'advertencia-clea',
      label: 'La advertencia de Clea',
      layout: 'free',
      transition: 'fade',
      music: null,
      atmosphere: { mode: 'embers', palette: { primary: '#2a2a3a', secondary: '#08080c', accent: '#E0E4FF', glow: '#9AA8D8', base: '#040406' }, intensity: 0.15 },
      blocks: [{ type: 'component', component: CleaWarning, steps: CLEA_STEPS }],
      notes: `Escena a mitad de créditos, en silencio.
0 · A Strange se le abre un tercer ojo.
ESPACIO 1 → Aparece Clea. ESPACIO 2 → "HAS PROVOCADO UNA INCURSIÓN." ESPACIO 3 → "TENEMOS QUE ARREGLARLA."
ESPACIO 4 → Portal a la Dimensión Oscura; Strange la sigue. Conexión pendiente hacia el Acto V (doomsday:c09). NO inventes lo que pasa después.`,
    },
    {
      id: 'archivo-amenazas',
      label: 'Archivo de amenazas multiversales',
      layout: 'free',
      transition: 'zoom',
      music: THEME,
      atmosphere: { mode: 'cosmic', palette: MV_PAL.incursion, intensity: 0.25 },
      blocks: [{ type: 'component', component: ThreatFile }],
      notes: `INTERACCIÓN: siete conceptos (variantes, eventos Nexus, ramificaciones, viajes multiversales, alteraciones de la realidad, Dreamwalking, incursiones). Cada ficha: definición, ejemplo, personajes, consecuencias y diferencias.
"Comparar dos conceptos" los muestra lado a lado: compara Ramificaciones con Incursiones.
El componente (shared/multiverse/ThreatArchive) seguirá disponible en los capítulos posteriores.`,
    },
    {
      id: 'evaluacion-multiversal',
      label: 'Evaluación multiversal',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'cosmic', palette: MV_PAL.incursion, intensity: 0.25 },
      blocks: [{ type: 'component', component: MultiverseExam }],
      notes: `Diez actividades. ESPACIO omite si no hay respuesta, comprueba si la hay y luego pasa. Teclas 1–4 en las preguntas de opción.
Respuestas: 1 · P1 Tony / P2 Doc Ock y telarañas orgánicas / P3 Gwen, Lizard y Electro · 2 · Raimi: Goblin, Ock, Sandman; Webb: Electro, Lizard · 3 · Portales de estrella · 4 · 616: Avengers vencen a Thanos, Carol; 838: Illuminati, Captain Carter · 5 · Reed Richards · 6 · Controlar a una variante sin viajar · 7 · Rama: se divide, la TVA las podaba; Incursión: choque, destruye · 8 · Corrompe y causa daños · 9 · "Has provocado una incursión, tenemos que arreglarla" · 10 · Confirmado: incursiones, Peter olvidado; Hipótesis: Wanda y los Illuminati en Doomsday.
Al final: repaso de fallos, puntuación guardada (c09-multiverso) y logro "Exploradora del multiverso".`,
    },
    {
      id: 'tiempo-colapsando',
      label: 'El tiempo está colapsando',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'cosmic', palette: MV_PAL.cosmic, intensity: 0.35 },
      blocks: [{ type: 'component', component: TimeCollapsing, steps: COLLAPSE_STEPS }],
      notes: `Cierre y transición al Capítulo 10.
0 · Varias realidades a la vez.
ESPACIO 1 → Interferencias: todo se vuelve interfaz de la TVA (recuerda el final del Capítulo 08).
ESPACIO 2 → Las ramas crecen cada vez más (contador real).
ESPACIO 3 → Alarma: "CRECIMIENTO TEMPORAL INCONTROLADO" · "ESTABILIDAD DEL SISTEMA COMPROMETIDA".
ESPACIO 4 → "CAPÍTULO 10 — LOKI, EL PROTECTOR DEL MULTIVERSO". No adelantes nada de la temporada 2 de Loki.`,
    },
  ],
}

export default c09
