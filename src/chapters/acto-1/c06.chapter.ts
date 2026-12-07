import type { Chapter } from '../../types/presentation'
import { VIOLET_GOLD } from './c05/cast'
import { ASSEMBLE_STEPS, Assemble, BATTLE_STEPS, CapWorthy, FinalBattle, HULK_STEPS, HulkSnap, RETURN_STEPS, ThanosReturns, WORTHY_STEPS } from './c06/Endgame'
import { ARCHIVE_STEPS, IAmIronMan, IRON_STEPS, LEGACY_STEPS, Legacy, OPEN_STEPS, OpenQuestions, STEVE_STEPS, StatusArchive, StevesLastMission } from './c06/Farewell'
import { FinalEval } from './c06/FinalEval'
import { ACT_STEPS, ActComplete, MULTI_STEPS, MultiverseBegins } from './c06/Finale'
import { ASGARD13_STEPS, Asgard2013, LEHIGH_STEPS, Lehigh1970, MORAG_STEPS, Morag2014, NAT_STEPS, NatashaSacrifice, NY_STEPS, NewYork2012 } from './c06/Missions'
import { AFTER_STEPS, Aftermath, CM_STEPS, CaptainMarvel, FIVE_STEPS, FiveYears, GONE_STEPS, GemsGone } from './c06/Opening'
import { ANT_STEPS, AntManReturn, HEIST_STEPS, HeistPlan, IDEA_STEPS, RULES_STEPS, TimeIdea, TimeRules } from './c06/TimeHeist'

/* ═══════════════════════════════════════════════════════════════
   ACTO I · CAPÍTULO 06 — EL FINAL DE UNA ERA
   Avengers: Endgame (2019), con el contexto de Captain Marvel y
   Ant-Man and the Wasp. Cierra la Saga del Infinito.
   Reutiliza gemas (c03), expedientes (c04) y fichas/guantelete (c05).
   Sin recursos obligatorios: todo tiene versión dibujada.
   Estados de personajes = NARRATIVOS (no tocan progreso ni logros).
   LocalStorage propio: doomsday:c06 (referencia a la fuga de Loki).
   ═══════════════════════════════════════════════════════════════ */

const THEME = 'music/acto-1/c06-tema.mp3'
const ASH = { primary: '#3a3430', secondary: '#0c0a09', accent: '#C9C1B8', glow: '#8a7a6a', base: '#050404' }
const CAROL = { primary: '#8a5a10', secondary: '#120c04', accent: '#FFE0A0', glow: '#F2B33D', base: '#060402' }
const QUANTUM = { primary: '#1a3a7a', secondary: '#060a1a', accent: '#CFE0FF', glow: '#5A8AFF', base: '#03040a' }
const STARK = { primary: '#7a1a14', secondary: '#140504', accent: '#FFD27A', glow: '#E0A42B', base: '#060202' }
const BATTLE = { primary: '#5a2a12', secondary: '#120804', accent: '#FFD0A0', glow: '#E0703A', base: '#050302' }
const AMBER = { primary: '#B8620F', secondary: '#2A1607', accent: '#FFB43A', glow: '#FF8A00', base: '#0D0804' }

const c06: Chapter = {
  id: 'c06',
  title: 'El final de una era',
  subtitle: 'Endgame',
  music: THEME,
  scenes: [
    /* 1 ─────────────────────────────────────────────────────────── */
    {
      id: 'consecuencias',
      label: 'Consecuencias del chasquido',
      layout: 'free',
      transition: 'fade',
      music: null,
      atmosphere: { mode: 'embers', palette: ASH, intensity: 0.05, fog: 0.9 },
      blocks: [{ type: 'component', component: Aftermath, steps: AFTER_STEPS }],
      notes: `Empieza en silencio y con calma. Es el capítulo que cierra todo lo que habéis visto juntos.

0 · Tras el chasquido, la mitad de los seres vivos desapareció. Las fichas de los desaparecidos son las mismas del Capítulo 05.
ESPACIO 1 → Ciudades medio vacías, familias rotas.
ESPACIO 2 → Clint Barton (Hawkeye): estaba en su granja enseñando a su hija a disparar con arco; al girarse, su familia había desaparecido. (Es la escena con la que empieza Endgame.)
ESPACIO 3 → El mundo tiene que seguir adelante. Deja un segundo de silencio antes de avanzar.`,
    },

    /* 2 ─────────────────────────────────────────────────────────── */
    {
      id: 'captain-marvel',
      label: 'Captain Marvel',
      layout: 'free',
      transition: 'zoom',
      // Vuelve el tema tras el silencio narrativo de la escena anterior.
      music: THEME,
      atmosphere: { mode: 'cosmic', palette: CAROL, intensity: 0.4, fog: 0.4 },
      blocks: [{ type: 'component', component: CaptainMarvel, steps: CM_STEPS }],
      notes: `¿Recuerdas el busca que Fury activó antes de desaparecer (escena post-créditos de Infinity War)? Esta es la persona a la que llamaba. Película: Captain Marvel (2019), ambientada en 1995.

Expediente, una línea por ESPACIO:
· Piloto de pruebas de la Fuerza Aérea: Carol Danvers.
· 1989: su avión, con un motor que usaba la energía del Teseracto (¡la Gema del Espacio!), se estrella. Carol absorbe esa energía.
· Los Kree la capturan, le borran la memoria y la convierten en guerrera.
· Le enseñan a odiar a los Skrulls (cambiaformas)… que en realidad eran refugiados.
· 1995: conoce a un Nick Fury joven (con los dos ojos). Recupera su identidad.
· El localizador: antes de irse al espacio le deja a Fury un busca para emergencias. Por eso Fury lo activó.
Penúltimo ESPACIO → Tony y Nebula, a la deriva en la nave Benatar, sin oxígeno. Carol los encuentra y los trae a la Tierra.
Último ESPACIO → llegada a la Tierra con energía dorada.`,
    },

    /* 3 ─────────────────────────────────────────────────────────── */
    {
      id: 'gemas-destruidas',
      label: 'Las gemas destruidas',
      layout: 'free',
      transition: 'slide',
      atmosphere: { mode: 'cosmic', palette: VIOLET_GOLD, intensity: 0.3, fog: 0.5 },
      blocks: [{ type: 'component', component: GemsGone, steps: GONE_STEPS }],
      notes: `El guantelete es el mismo del Capítulo 03/05.

0 · Tres semanas después del chasquido, Nebula y Rocket detectan que Thanos ha vuelto a usar las gemas. Está retirado en un planeta tranquilo ("el Jardín").
ESPACIO 1 → Lo emboscan. Thor le corta el brazo. El guantelete cae… vacío.
ESPACIO 2 → Thanos: usó las gemas para destruirlas, reducirlas a átomos. Las gemas se deshacen en polvo en pantalla.
ESPACIO 3 → Thor lo mata. No arregla nada.
ESPACIO 4 → "GANAR UNA BATALLA NO SIEMPRE SIGNIFICA GANAR LA GUERRA." Pregúntale a Fio qué haría ella ahora.`,
    },

    /* 4 ─────────────────────────────────────────────────────────── */
    {
      id: 'cinco-anos',
      label: 'Cinco años después',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'embers', palette: ASH, intensity: 0.15, fog: 0.7 },
      blocks: [{ type: 'component', component: FiveYears, steps: FIVE_STEPS }],
      notes: `0 · Los años pasan: 2018 → 2023. "CINCO AÑOS DESPUÉS."
ESPACIO 1 → Expedientes de los supervivientes. INTERACCIÓN: Fio puede tocar cada ficha para leer cómo está cada uno.
· Tony: vive junto a un lago con Pepper y su hija Morgan.
· Steve: dirige un grupo de apoyo para gente que ha perdido a alguien.
· Natasha: coordina desde la base a los héroes que quedan.
· Thor: depresión y culpa en Nuevo Asgard. Trátalo con cariño: es un dolor real aunque la película use humor.
· Bruce: ha unido a Banner y Hulk ("Profesor Hulk").
· Clint: se convierte en Ronin y persigue criminales. Es su forma de soportar el dolor.
ESPACIO 2 → Cierre: cada uno ha sobrevivido como ha podido.`,
    },

    /* 5 ─────────────────────────────────────────────────────────── */
    {
      id: 'vuelve-ant-man',
      label: 'Vuelve Ant-Man',
      layout: 'free',
      transition: 'zoom',
      atmosphere: { mode: 'electric', palette: QUANTUM, intensity: 0.35, fog: 0.5 },
      blocks: [{ type: 'component', component: AntManReturn, steps: ANT_STEPS }],
      notes: `Contexto de Ant-Man and the Wasp (2018). Scott apareció por última vez en Civil War (Capítulo 04).

Una línea por ESPACIO: Hope (The Wasp) · Hank Pym (partículas Pym) · Janet, rescatada del reino cuántico · qué es el reino cuántico · el chasquido le pilla DENTRO y nadie puede sacarlo · cinco años después, una rata pisa los controles de la furgoneta y Scott sale.

INTERACCIÓN (dos relojes): mueve el deslizador o pulsa "Reproducir". Para Scott pasaron 5 HORAS; fuera, 5 AÑOS. Esa diferencia es la idea que lo cambia todo.`,
    },

    /* 6 ─────────────────────────────────────────────────────────── */
    {
      id: 'idea-viaje',
      label: 'La idea del viaje en el tiempo',
      layout: 'free',
      transition: 'slide',
      atmosphere: { mode: 'electric', palette: STARK, intensity: 0.3 },
      blocks: [{ type: 'component', component: TimeIdea, steps: IDEA_STEPS }],
      notes: `Interfaz inspirada en los hologramas de Stark.

ESPACIO a ESPACIO: Scott propone usar el reino cuántico para viajar al pasado → Tony se niega (Pepper y Morgan) → esa noche, simulaciones → banda de Möbius invertida: "Lo conseguí" → Tony se une, con una condición: no perder lo que tiene → aviso: es ciencia ficción.

INTERACCIÓN: la banda de Möbius se puede girar arrastrando. "Ejecutar simulación" falla las primeras veces (como a Tony) y acaba funcionando.`,
    },

    /* 7 ─────────────────────────────────────────────────────────── */
    {
      id: 'reglas-tiempo',
      label: 'Las reglas del tiempo',
      layout: 'free',
      transition: 'zoom',
      atmosphere: { mode: 'electric', palette: QUANTUM, intensity: 0.3 },
      blocks: [{ type: 'component', component: TimeRules, steps: RULES_STEPS }],
      notes: `Laboratorio sencillo. Bruce lo explica en la película: "Si viajas al pasado, ese pasado se convierte en tu futuro".

Cinco reglas, una por ESPACIO:
1 · Viajar al pasado no cambia tu presente.
2 · Cambiar algo allí crea una rama, una historia alternativa.
3 · Matar al Thanos del pasado no devolvería a nadie.
4 · La solución: traer las gemas a 2023 y usarlas aquí.
5 · Después hay que devolverlas.
Siguiente ESPACIO → nota: la serie Loki amplía estas ideas (lo veremos en el Acto II). No entres en la TVA.
Último ESPACIO → simulador: elige un cambio en la línea 1970–2023 y verás nacer una "HISTORIA ALTERNATIVA" mientras "Tu presente sigue igual".

Ojo: son las reglas de ESTA película. Fans y creadores las interpretan de formas distintas; no son definitivas.`,
    },

    /* 8 ─────────────────────────────────────────────────────────── */
    {
      id: 'plan-atraco',
      label: 'El atraco en el tiempo',
      layout: 'free',
      transition: 'slide',
      atmosphere: { mode: 'electric', palette: QUANTUM, intensity: 0.35, energy: 0.2 },
      blocks: [{ type: 'component', component: HeistPlan, steps: HEIST_STEPS }],
      notes: `Mapa temporal interactivo: el túnel cuántico de 2023 y cuatro portales.

0 · Cabecera y origen (2023).
ESPACIO 1 → Se abren las rutas:
· Nueva York 2012 — Tony, Steve, Bruce y Scott → Espacio, Mente y Tiempo.
· Asgard 2013 — Thor y Rocket → Realidad.
· Morag 2014 — Nebula y Rhodey → Poder.
· Vormir 2014 — Natasha y Clint → Alma.
ESPACIO 2 → Regla clave: solo tienen partículas Pym para UN viaje de ida y vuelta por persona. No hay segunda oportunidad.

INTERACCIÓN: clic en cada portal muestra el equipo y su objetivo. El contador de gemas (0/6) se irá llenando en las próximas escenas.`,
    },

    /* 9 ─────────────────────────────────────────────────────────── */
    {
      id: 'nueva-york-2012',
      label: 'Nueva York, 2012',
      layout: 'free',
      transition: 'zoom',
      atmosphere: { mode: 'electric', palette: { primary: '#1a3a6a', secondary: '#060a14', accent: '#CFE0FF', glow: '#6ab4ff', base: '#03050a' }, intensity: 0.35 },
      blocks: [{ type: 'component', component: NewYork2012, steps: NY_STEPS }],
      notes: `Vuelven a la batalla del Capítulo 02, vista desde otro ángulo.

0 · Llegada a Nueva York, 2012.
ESPACIO 1 → Steve consigue el cetro (Gema de la Mente) en el ascensor, fingiendo ser de HYDRA ("Hail HYDRA"). Contador: 1/6.
ESPACIO 2 → Bruce y la Anciana (maestra de Strange). Ella explica que sin su gema esa realidad queda indefensa: crearía una rama peligrosa. Bruce promete devolverla. Contador: 2/6.
ESPACIO 3 → El robo del Teseracto sale mal: un golpe y el cubo resbala…
ESPACIO 4 → …hasta Loki, que lo coge y DESAPARECE. La imagen se congela, aparece una rama naranja y el aviso "ACONTECIMIENTO DIFERENTE DETECTADO · VARIANTE DE LOKI".
ESPACIO 5 → Aclaración: no es el Loki que murió en Infinity War; es el de 2012.

Nota interna: esta escena queda registrada (LocalStorage doomsday:c06) como referencia para el capítulo de la TVA. No expliques la TVA todavía.`,
    },

    /* 10 ────────────────────────────────────────────────────────── */
    {
      id: 'camp-lehigh',
      label: 'Camp Lehigh, 1970',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'embers', palette: { primary: '#6a4a20', secondary: '#140c04', accent: '#F2D08A', glow: '#E0A42B', base: '#060402' }, intensity: 0.25 },
      blocks: [{ type: 'component', component: Lehigh1970, steps: LEHIGH_STEPS }],
      notes: `Dos historias paralelas, una a cada lado.

0 · Sin Teseracto y sin partículas para volver, Tony y Steve viajan a 1970, a una base de S.H.I.E.L.D. en Nueva Jersey.
ESPACIO 1 → (se ilumina la izquierda) Tony habla con su padre, Howard, que está a punto de ser padre… de Tony. Howard dice que haría cualquier cosa por su hijo. Tony lo abraza. Tony nunca se llevó bien con él: es una reconciliación.
ESPACIO 2 → (se ilumina la derecha) Steve ve a Peggy tras un cristal: dirige S.H.I.E.L.D. No se atreve a hablarle.
ESPACIO 3 → Consiguen el Teseracto (Espacio, 3/6) y más partículas Pym.
ESPACIO 4 → Lo importante: lo que viven aquí influye en sus decisiones finales. Tony, padre, entiende a Howard. Steve ve la vida que no tuvo.`,
    },

    /* 11 ────────────────────────────────────────────────────────── */
    {
      id: 'asgard-2013',
      label: 'Asgard, 2013',
      layout: 'free',
      transition: 'slide',
      atmosphere: { mode: 'embers', palette: { primary: '#6a5020', secondary: '#140e04', accent: '#FFE6A0', glow: '#E0B44A', base: '#060402' }, intensity: 0.3 },
      blocks: [{ type: 'component', component: Asgard2013, steps: ASGARD13_STEPS }],
      notes: `Contexto: Thor: The Dark World (2013), Capítulo 03. El medidor de "confianza de Thor" sube con cada paso.

0 · Thor y Rocket llegan el día en que muere Frigga, la madre de Thor. Él se derrumba.
ESPACIO 1 → Frigga se da cuenta de que viene del futuro. Le dice que sea quien es, no quien se supone que debía ser.
ESPACIO 2 → Rocket saca el Éter del cuerpo de Jane mientras duerme: Gema de la Realidad, 4/6.
ESPACIO 3 → Thor llama al Mjolnir (en 2013 aún no estaba roto)… y llega a su mano. "¡Sigo siendo digno!" Recuérdalo para la escena 16.
ESPACIO 4 → Recupera la confianza, aunque el duelo no ha terminado.`,
    },

    /* 12 ────────────────────────────────────────────────────────── */
    {
      id: 'morag-2014',
      label: 'Morag, 2014',
      layout: 'free',
      transition: 'zoom',
      atmosphere: { mode: 'cosmic', palette: { primary: '#4a1a6a', secondary: '#0c0414', accent: '#E0C8FF', glow: '#A23BFF', base: '#050208' }, intensity: 0.3 },
      blocks: [{ type: 'component', component: Morag2014, steps: MORAG_STEPS }],
      notes: `Dos expedientes vinculados: AZUL = Nebula de 2023 (aliada) · VIOLETA = Nebula de 2014 (leal a Thanos). Insiste en la diferencia, es fácil liarse.

0 · Rhodey y Nebula noquean a Star-Lord mientras baila (justo antes del Capítulo 03) y consiguen la Gema del Poder: 5/6.
ESPACIO 1 → Los implantes de las dos Nebulas se conectan.
ESPACIO 2 → Thanos de 2014 ve los recuerdos de la Nebula del futuro: sabe que ganará… y que los Avengers intentan deshacerlo.
ESPACIO 3 → Captura a la Nebula de 2023; la de 2014 ocupa su lugar y viaja al presente con Rhodey.
ESPACIO 4 → Recordatorio: misma persona, dos momentos distintos.`,
    },

    /* 13 ────────────────────────────────────────────────────────── */
    {
      id: 'sacrificio-natasha',
      label: 'El sacrificio de Natasha',
      layout: 'free',
      transition: 'fade',
      music: null,
      atmosphere: { mode: 'embers', palette: { primary: '#8A3A00', secondary: '#1A0A02', accent: '#FFD9AE', glow: '#FF8A1F', base: '#0A0502' }, intensity: 0.06, fog: 0.8 },
      blocks: [{ type: 'component', component: NatashaSacrifice, steps: NAT_STEPS }],
      notes: `Escena lenta y sin interacción. Silencio (si existe music/acto-1/c06-vormir.mp3 se reproduce; si no, silencio total). Habla poco.

0 · Natasha y Clint llegan a Vormir. Red Skull (Capítulo 03/05) les recuerda el precio.
ESPACIO 1 → Un alma por un alma: uno de los dos tiene que morir.
ESPACIO 2 → Cada uno intenta sacrificarse por el otro.
ESPACIO 3 → Natasha da su vida para que Clint pueda llevarse la gema.
ESPACIO 4 → Clint despierta con la Gema del Alma: 6/6.
ESPACIO 5 → Natasha Romanoff · Fallecida. Deja una pausa antes de seguir.`,
    },

    /* 14 ────────────────────────────────────────────────────────── */
    {
      id: 'chasquido-hulk',
      label: 'El chasquido de Hulk',
      layout: 'free',
      transition: 'zoom',
      // Vuelve el tema tras el silencio narrativo de la escena anterior.
      music: THEME,
      atmosphere: { mode: 'electric', palette: { primary: '#2a6a1a', secondary: '#081404', accent: '#D8FFC8', glow: '#7CFF4F', base: '#030602' }, intensity: 0.35 },
      blocks: [{ type: 'component', component: HulkSnap, steps: HULK_STEPS }],
      notes: `0 · Las seis gemas encajan en un guantelete nuevo, de nanotecnología Stark (mismo diseño base, tonos plata y rojo).
ESPACIO 1 → ¿Por qué Bruce? La energía es sobre todo radiación gamma y Hulk es el único que la aguanta.
ESPACIO 2 → El chasquido. Bruce sobrevive, pero su brazo queda quemado.
ESPACIO 3 → Constantes vitales restauradas: Spider-Man, Strange, Black Panther, Wanda, Bucky, Falcon, Star-Lord, Fury… vuelven todos los que se desintegraron.
ESPACIO 4 → Quién NO vuelve: Natasha, Vision y el Loki de Infinity War. El chasquido devuelve a los desintegrados, no resucita a los que murieron de otra forma.
ESPACIO 5 → Y entonces el complejo empieza a temblar…`,
    },

    /* 15 ────────────────────────────────────────────────────────── */
    {
      id: 'vuelve-thanos',
      label: 'Vuelve Thanos',
      layout: 'free',
      transition: 'flash',
      atmosphere: { mode: 'doom', palette: VIOLET_GOLD, intensity: 0.35 },
      blocks: [{ type: 'component', component: ThanosReturns, steps: RETURN_STEPS }],
      notes: `0 · Un momento de calma: Clint recibe la llamada de su mujer. Su familia ha vuelto.
ESPACIO 1 → La Nebula de 2014 usa la máquina del tiempo para traer la nave de Thanos.
ESPACIO 2 → Bombardeo sorpresa: el complejo de los Avengers se derrumba.
ESPACIO 3 → MUY IMPORTANTE: dos expedientes. El Thanos de 2018 (el que ganó) está muerto. Este es el de 2014: no ha hecho el chasquido, ha visto el futuro y ahora quiere destruir el universo para crear uno nuevo.
ESPACIO 4 → Tony, Thor y Steve contra Thanos. Pierden: el escudo de Steve acaba partido.`,
    },

    /* 16 ────────────────────────────────────────────────────────── */
    {
      id: 'cap-digno',
      label: 'Cap es digno',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'electric', palette: { primary: '#1a3a6a', secondary: '#060a14', accent: '#dff4ff', glow: '#9FD3FF', base: '#03050a' }, intensity: 0.3 },
      blocks: [{ type: 'component', component: CapWorthy, steps: WORTHY_STEPS }],
      notes: `Avance manual: tómatelo con calma, es uno de los momentos favoritos de los fans.

0 · Las reglas: la inscripción de Odín (Thor, Capítulo 01) y la fiesta de La era de Ultrón (Capítulo 04), cuando Steve movió el martillo un poquito.
ESPACIO 1 → Thanos está aplastando a Thor. Mjolnir tiembla en el suelo…
ESPACIO 2 → …y vuela a la mano de Steve. Rayo. Thor: "¡Lo sabía!"
ESPACIO 3 → Steve, con escudo y martillo, hace retroceder a Thanos.`,
    },

    /* 17 ────────────────────────────────────────────────────────── */
    {
      id: 'avengers-assemble',
      label: 'Avengers… Assemble',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'embers', palette: ASH, intensity: 0.15, fog: 0.85 },
      blocks: [{ type: 'component', component: Assemble, steps: ASSEMBLE_STEPS }],
      notes: `El gran momento. Si tienes el fragmento oficial en public/assets/videos/acto-1/c06/avengers-assemble.mp4 aparece un botón "Ver la escena"; si no, la escena funciona sola.

0 · Steve, solo y con el escudo roto, frente a todo el ejército de Thanos.
ESPACIO 1 → Radio: "Cap, ¿me oyes? A tu izquierda." (Sam; es lo que Steve le decía al correr en El Soldado de Invierno.)
ESPACIO 2 → Se abren los portales dorados uno a uno: Wakanda (Black Panther), Kamar-Taj (Strange y los hechiceros), Spider-Man, los Guardianes, Falcon, Bucky, Wanda, Valkyrie y Asgard, The Wasp… y Captain Marvel llega después.
ESPACIO 3 → Nombres de cada grupo. Todo el Acto I en un solo lugar.
ESPACIO 4 → "AVENGERS…"
ESPACIO 5 → "ASSEMBLE."`,
    },

    /* 18 ────────────────────────────────────────────────────────── */
    {
      id: 'batalla-final',
      label: 'La batalla final',
      layout: 'free',
      transition: 'slide',
      atmosphere: { mode: 'embers', palette: BATTLE, intensity: 0.45, energy: 0.4 },
      blocks: [{ type: 'component', component: FinalBattle, steps: BATTLE_STEPS }],
      notes: `0 · El relevo: el guantelete pasa de mano en mano (Hawkeye → Black Panther → Spider-Man → Captain Marvel) para llevarlo a la máquina del tiempo.
ESPACIO 1 → Wanda contra Thanos: "Me lo quitaste todo." — "Ni siquiera sé quién eres." (Es el de 2014: no recuerda a Vision.)
ESPACIO 2 → Captain Marvel destruye la nave nodriza ella sola.
ESPACIO 3 → Thanos consigue el guantelete.
ESPACIO 4 → Strange levanta un dedo: de los 14.000.605 futuros del Capítulo 05, este es el único en el que ganan. Conecta con Titán: Strange entregó la Gema del Tiempo para salvar a Tony porque Tony era necesario para este momento.`,
    },

    /* 19 ────────────────────────────────────────────────────────── */
    {
      id: 'yo-soy-iron-man',
      label: 'Yo soy Iron Man',
      layout: 'free',
      transition: 'fade',
      music: null,
      atmosphere: { mode: 'embers', palette: STARK, intensity: 0.12, fog: 0.9 },
      blocks: [{ type: 'component', component: IAmIronMan, steps: IRON_STEPS }],
      notes: `SIN interacciones ni puntuaciones. Avanza despacio, deja que cada paso termine. Silencio (si existe music/acto-1/c06-iron-man.mp3 suena bajo).

0 · Thanos: "Yo soy inevitable." Chasquea… y no pasa nada.
ESPACIO 1 → Las gemas están en la mano de Tony: su armadura se las quitó en el forcejeo.
ESPACIO 2 → De la Mark I de la cueva (Capítulo 01) a su última armadura. "2008 — EL COMIENZO." "2023 — EL SACRIFICIO."
ESPACIO 3 → "I AM IRON MAN." — la misma frase con la que terminaba su primera película. Chasquido.
ESPACIO 4 → Thanos y todo su ejército se convierten en polvo.
ESPACIO 5 → Ningún humano aguanta esa energía.
ESPACIO 6 → Despedidas: Rhodey a su lado, Peter ("Lo hemos conseguido, señor Stark"), Pepper ("Vamos a estar bien. Ya puedes descansar").
ESPACIO 7 → El reactor se apaga. Silencio.`,
    },

    /* 20 ────────────────────────────────────────────────────────── */
    {
      id: 'legado',
      label: 'El legado',
      layout: 'free',
      transition: 'fade',
      // Tras el silencio de «Yo soy Iron Man»: atmósfera nostálgica, baja (≈ la mitad del nivel normal).
      music: 'music/acto-1/c06-iron-man.mp3',
      musicLevel: 0.5,
      atmosphere: { mode: 'embers', palette: STARK, intensity: 0.2, fog: 0.6 },
      blocks: [{ type: 'component', component: Legacy, steps: LEGACY_STEPS }],
      notes: `0 · Línea temporal de Tony: primera armadura (2008), nacen los Avengers y la batalla de Nueva York (2012), Ultrón (2015), Civil War (2016), Infinity War (2018), Endgame (2023). Cada hito indica su capítulo.
ESPACIO 1 → El reactor se enciende: "PROOF THAT TONY STARK HAS A HEART." Pepper lo grabó en su primer reactor (Iron Man, 2008). En el funeral, el reactor flota en el lago.
ESPACIO 2 → El funeral: todos los héroes juntos junto a la casa del lago.
ESPACIO 3 → "Te quiero tres mil": el mensaje que grabó para Morgan. Su legado: empezó haciendo armas y terminó salvando el universo.`,
    },

    /* 21 ────────────────────────────────────────────────────────── */
    {
      id: 'ultima-mision-steve',
      label: 'La última misión de Steve',
      layout: 'free',
      transition: 'fade',
      music: THEME,
      atmosphere: { mode: 'embers', palette: { primary: '#2a3a5a', secondary: '#080c14', accent: '#E8D8B8', glow: '#E8B86A', base: '#040508' }, intensity: 0.2 },
      blocks: [{ type: 'component', component: StevesLastMission, steps: STEVE_STEPS }],
      notes: `0 · Steve se ofrece a devolver cada gema y el Mjolnir al momento exacto del que salieron.
ESPACIO 1 → Cuenta atrás de 5 segundos. Steve no vuelve.
ESPACIO 2 → Sam ve a un anciano en un banco junto al lago: es Steve.
ESPACIO 3 → Se quedó en el pasado y vivió su vida con Peggy. Conecta con el Capítulo 01: le había prometido un baile antes de caer al hielo.
ESPACIO 4 → Le entrega el escudo a Sam. "Parece de otro." — "No lo es."

Si Fio pregunta "¿cómo es posible con las reglas del tiempo?": es un debate abierto incluso entre los propios creadores de la película. No hay una respuesta oficial única; no la des por cerrada.`,
    },

    /* 22 ────────────────────────────────────────────────────────── */
    {
      id: 'archivo-avengers',
      label: 'Archivo de los Avengers',
      layout: 'free',
      transition: 'slide',
      atmosphere: { mode: 'embers', palette: STARK, intensity: 0.25 },
      blocks: [{ type: 'component', component: StatusArchive, steps: ARCHIVE_STEPS }],
      notes: `Estado final de los Avengers originales y de otros personajes. Son estados DENTRO de la historia: el progreso, los logros y las fichas de Fio no cambian.

0 · Los seis originales: Iron Man (fallecido), Black Widow (fallecida), Capitán América (retirado, entregó el escudo), Thor (se va con los Guardianes), Hulk (superviviente, herido), Hawkeye (con su familia).
ESPACIO 1 → Otros expedientes: Falcon, Spider-Man, Wanda, Captain Marvel, Nebula, Gamora de 2014 (paradero desconocido), Valkyrie, Black Panther.

INTERACCIÓN: clic en una ficha para leer su nota.`,
    },

    /* 23 ────────────────────────────────────────────────────────── */
    {
      id: 'preguntas-abiertas',
      label: 'Preguntas abiertas',
      layout: 'free',
      transition: 'zoom',
      atmosphere: { mode: 'tva', palette: AMBER, intensity: 0.2 },
      blocks: [{ type: 'component', component: OpenQuestions, steps: OPEN_STEPS }],
      notes: `Expedientes sin cerrar. NO respondas: la idea es que Fio quiera saber más.

Un expediente por ESPACIO:
1 · ¿Dónde está el Loki de 2012?
2 · ¿Qué consecuencias tiene viajar en el tiempo?
3 · ¿Quién liderará a los Avengers?
4 · ¿Qué hará Wanda sin Vision?
5 · ¿Existen otras versiones de nuestros héroes?
Último ESPACIO → sello "Continuará en el Acto II".`,
    },

    /* 24 ────────────────────────────────────────────────────────── */
    {
      id: 'evaluacion-final',
      label: 'Evaluación final',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'embers', palette: STARK, intensity: 0.25 },
      blocks: [{ type: 'component', component: FinalEval }],
      notes: `Diez actividades de toda la Saga del Infinito. ESPACIO: si no hay respuesta, OMITE (nunca bloquea); si hay respuesta, COMPRUEBA y muestra la explicación; otro ESPACIO pasa a la siguiente. Teclas 1–4 en las preguntas de opción.

Respuestas:
1 · Orden: primera armadura (2008) → batalla de Nueva York (2012) → Ultrón (2015) → Civil War (2016) → chasquido de Thanos (2018) → chasquido de Hulk (2023).
2 · Gemas: por color (Espacio azul, Mente amarilla, Realidad roja, Poder morada, Tiempo verde, Alma naranja).
3 · Misiones: Tony/Steve/Bruce/Scott → Nueva York 2012 · Thor/Rocket → Asgard 2013 · Rhodey/Nebula → Morag 2014 · Natasha/Clint → Vormir 2014.
4 · Captain Marvel → busca de Fury · Howard → Camp Lehigh · Frigga → Asgard 2013 · la Anciana → Gema del Tiempo · Red Skull → Vormir.
5 · Thanos de la batalla final: el de 2014.
6 · Loki que escapa: el de 2012.
7 · Vuelven: Spider-Man, Wanda, Strange. No vuelven: Natasha, Vision, Loki (IW).
8 · Bruce chasquea por la radiación gamma.
9 · Mjolnir: Steve Rogers.
10 · Steve se queda en el pasado con Peggy.

Al final: puntuación sobre 32 y repaso de lo fallado/omitido con explicación. Se guarda la mejor puntuación (aparece en la escena siguiente).`,
    },

    /* 25 ────────────────────────────────────────────────────────── */
    {
      id: 'acto-1-completado',
      label: 'Acto I completado',
      layout: 'free',
      transition: 'zoom',
      atmosphere: { mode: 'embers', palette: STARK, intensity: 0.45, energy: 0.3 },
      blocks: [{ type: 'component', component: ActComplete, steps: ACT_STEPS }],
      notes: `Al entrar, el Capítulo 06 se registra como completado.

0 · "AGENTE FIO — SAGA DEL INFINITO COMPLETADA."
ESPACIO 1 → Estadísticas REALES de LocalStorage: capítulos completados, personajes descubiertos (de los capítulos completados), gemas catalogadas (si completó el 03), puntuación acumulada (solo evaluaciones guardadas) y sus decisiones de Civil War. Si algo no se registró, lo dice.
ESPACIO 2 → Logros + se desbloquea "Avenger honoraria".
ESPACIO 3 → "Mi princesa, ya conoces la historia que cambió este universo. Pero nuestra aventura apenas comienza." Botones: "Tomar un descanso" (pausa; P o el mismo botón del HUD para reanudar) y "Volver al menú". ESPACIO sigue a la última escena.`,
    },

    /* 26 ────────────────────────────────────────────────────────── */
    {
      id: 'empieza-multiverso',
      label: 'Empieza el multiverso',
      layout: 'free',
      transition: 'fade',
      // Gancho hacia el Acto II: atmósfera temporal (la misma de la TVA en el Capítulo 08).
      music: 'music/acto-2/c08-tema.mp3',
      atmosphere: { mode: 'tva', palette: AMBER, intensity: 0.2 },
      blocks: [{ type: 'component', component: MultiverseBegins, steps: MULTI_STEPS }],
      notes: `Un último gancho. No expliques la TVA ni el multiverso: solo la intriga.

0 · Repetición de la fuga del Loki de 2012 (si Fio la vio en la escena 9, se indica). "Nadie volvió a buscar a este Loki."
ESPACIO 1 → La línea dorada de la historia que conocemos… y una rama naranja que se separa. Los colores pasan del rojo/dorado al ámbar.
ESPACIO 2 → Mensaje de un sistema (ficticio): "RAMIFICACIÓN TEMPORAL DETECTADA." Aparecen más ramas.
ESPACIO 3 → "ACTO II · LA SAGA DEL MULTIVERSO". ¿Qué es realmente el multiverso?
ESPACIO 4 → "Fin del Acto I". Otro ESPACIO cierra el capítulo.`,
    },
  ],
}

export default c06
