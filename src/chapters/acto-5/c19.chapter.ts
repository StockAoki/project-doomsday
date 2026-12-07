import type { Chapter, Scene, SceneComponentProps } from '../../types/presentation'
import type { ComponentType } from 'react'
import { Beyonder84, BEYONDER_STEPS, BlackSuit, DECADES_STEPS, DoomSteals, END19_STEPS, FirstBattleworld, STEAL_STEPS, SUIT_STEPS, ThreeDecades, Wars1984, WARS84_STEPS, WhenAllEnds, WORLD84_STEPS } from './c19/Classic19'
import { CABAL_STEPS, ComicIncursions, ComicMultiverse, COMICVERSE_STEPS, DILEMMA_STEPS, Illuminati, ILLUMINATI_STEPS, ImpossibleDilemma, NamorCabal, RULES19_STEPS } from './c19/Hickman19'
import { BEYONDERS_STEPS, Beyonders15, CAUSE_STEPS, DoomStrange, LAST_STEPS, LastIncursion, LifeRafts, MoleculeMan, MultiverseVanishes, OWEN_STEPS, RAFTS_STEPS, RESEARCH_STEPS, TIME_STEPS, TimeRunsOut, TrueOrigin, VANISH_STEPS } from './c19/Collapse19'
import { BattleworldBirth, BattleworldScene, BIRTH_STEPS, DoomFamily, EmperorOrder, EXPLORER_STEPS, FAMILY_STEPS, GOD_STEPS, GodEmperor, ORDER_STEPS, SHERIFF_STEPS, SheriffStrange, ThorCorps, THORS_STEPS } from './c19/Emperor19'
import { DoomFall, DUEL_STEPS, FALL_STEPS, GAUNTLET_STEPS, HIDDEN_STEPS, HiddenPower, PantherGauntlet, REBEL_STEPS, Rebellion, ReedVsDoom, STRANGE_STEPS, StrangeDecision, SURVIVORS_STEPS, SurvivorsReturn } from './c19/Rebellion19'
import { NEWSTART_STEPS, NewBeginning, RECON_STEPS, Reconstruction, Versus8415, VERSUS_STEPS } from './c19/Rebirth19'
import { ALL19_STEPS, AllStories, Exam19, MYSTERY_STEPS, PARALLEL_STEPS, Parallels, StillUnknown } from './c19/Finale19'
import { PAL19 } from './c19/data19'

/* ═══════════════════════════════════════════════════════════════
   ACTO V · CAPÍTULO 19 — SECRET WARS
   HISTORIA DE LOS CÓMICS (spoilers de las historietas, no
   filtraciones de las películas): Marvel Super Heroes Secret Wars
   (1984–85) y, sobre todo, Secret Wars (2015–16) de Jonathan
   Hickman y Esad Ribić, con Avengers / New Avengers y «Time Runs
   Out». Nunca se presenta como el argumento de Avengers: Doomsday
   ni de Avengers: Secret Wars.
   Etiquetas visibles (OriginTag): historia de los cómics · MCU
   confirmado · paralelismo narrativo · simulación educativa ·
   teoría no confirmada · interpretación · representación conceptual.
   Cuatro etapas visuales: 1984 (cómic clásico) → colapso (negro,
   rojo, violeta) → Battleworld (blanco, dorado, plateado) →
   renacimiento (azul, blanco, energía cósmica).
   Piezas reutilizables nuevas: BattleworldExplorer (shared/
   battleworld) y MultiverseReconstruction (shared/cosmos).
   No modifica ningún estado narrativo del MCU de capítulos
   anteriores. Conexiones: LocalStorage doomsday:c19.
   ═══════════════════════════════════════════════════════════════ */

const CLASSIC = 'music/acto-5/c19-clasico.mp3'
const COLLAPSE = 'music/acto-5/c19-colapso.mp3'
const BATTLE = 'music/acto-5/c19-battleworld.mp3'
const REBIRTH = 'music/acto-5/c19-renacimiento.mp3'

type Atmo = NonNullable<Scene['atmosphere']>
const scene = (id: string, label: string, component: ComponentType<SceneComponentProps>, steps: number | undefined, atmosphere: Atmo, notes: string, music?: string | null): Scene => ({
  id,
  label,
  layout: 'free',
  transition: 'fade',
  ...(music !== undefined ? { music } : {}),
  atmosphere,
  blocks: [steps === undefined ? { type: 'component', component } : { type: 'component', component, steps }],
  notes,
})

const c19: Chapter = {
  id: 'c19',
  title: 'Secret Wars',
  subtitle: 'El fin del multiverso en los cómics',
  music: CLASSIC,
  scenes: [
    /* ═════ ETAPA 1 — SECRET WARS 1984 ═════ */
    scene('cuando-todo-termina', 'Cuando todo termina', WhenAllEnds, END19_STEPS, { mode: 'cosmic', palette: PAL19.violet, intensity: 0.14 }, `Recupera el final del Capítulo 18 (MultiverseTree + MultiverseCollapseSimulator). Representación conceptual, no universos concretos.
0 · Árbol multiversal completo: universos que coexisten.
ESPACIO 1 → Incursiones en cadena: el árbol tiembla y vira al rojo; aparece la red de universos colisionando.
ESPACIO 2 → Fracturas y desaparición progresiva de realidades (se apagan).
ESPACIO 3 → "¿QUÉ OCURRE CUANDO EL MULTIVERSO ENTERO LLEGA A SU FIN?"
ESPACIO 4 → Título SECRET WARS (estética de cómic clásico) + aviso: "Empezaremos explorando una historia publicada originalmente en los cómics" (HISTORIA DE LOS CÓMICS).
Aclarar a Fio: este capítulo tiene spoilers de los cómics, no filtraciones de las películas.`, COLLAPSE),
    scene('secret-wars-1984', 'Secret Wars de 1984', Wars1984, WARS84_STEPS, { mode: 'embers', palette: PAL19.classic, intensity: 0.12 }, `Marvel Super Heroes Secret Wars #1–12 (mayo de 1984 – abril de 1985). Guion: Jim Shooter; dibujo: Mike Zeck y Bob Layton. Composición inspirada en las portadas clásicas (diseño propio; la portada oficial es opcional, ver ASSETS.md).
0 · Cabecera y portada.
ESPACIO 1 → Héroes: Captain America, Spider-Man, Hulk, Thor, el resto de los Avengers, los X-Men y los Cuatro Fantásticos (Mister Fantastic, Human Torch, Thing).
ESPACIO 2 → Villanos (Doctor Doom, Ultron, Enchantress, Absorbing Man, Doctor Octopus, Lizard, Kang, Klaw, Molecule Man, Wrecking Crew) y los que no encajan en ningún bando: Magneto y Galactus.
ESPACIO 3 → Aviso: son las versiones de los cómics, no las del cine.
Fio puede tocar las fichas (se registran en doomsday:c19).`, CLASSIC),
    scene('el-beyonder', 'El Beyonder', Beyonder84, BEYONDER_STEPS, { mode: 'cosmic', palette: PAL19.classic, intensity: 0.16 }, `El Beyonder de 1984 (representación abstracta: presencia luminosa y energía cósmica).
0 · Aparece la presencia.
ESPACIO 1 → Quién es: un ser de poder extraordinario fascinado por los superhéroes; crea un planeta, lo llena de armas y tecnología y lleva allí a héroes y villanos contra su voluntad.
ESPACIO 2 → Figuras transportadas hacia un planeta desconocido.
ESPACIO 3 → No confundir con los Beyonders de 2015 (historias posteriores los relacionaron, pero no son la misma entidad). No se afirma que aparezca en las películas (TEORÍA NO CONFIRMADA).`),
    scene('primer-battleworld', 'El primer Battleworld', FirstBattleworld, WORLD84_STEPS, { mode: 'embers', palette: PAL19.classic, intensity: 0.12 }, `Representación CONCEPTUAL del planeta de 1984: hecho con fragmentos de muchos mundos para servir de escenario.
0 · Planeta-mosaico y explicación. Fio puede tocar cada zona.
ESPACIO 1 → Grupos y territorios: campamento de los héroes, fortaleza de los villanos, la amenaza de Galactus, el barrio de Denver (que Molecule Man devuelve a la Tierra al final).
ESPACIO 2 → Conflictos entre héroes y villanos (y dentro de cada bando).
ESPACIO 3 → La ambición de Doom: quiere el poder de quien los reunió.`),
    scene('doom-roba-poder', 'Doom roba el poder del Beyonder', DoomSteals, STEAL_STEPS, { mode: 'doom', palette: PAL19.doom, intensity: 0.14 }, `Secuencia de energía cósmica entrando en la armadura (diseño propio de Doom, Capítulo 17).
0 · Doom.
ESPACIO 1 → El plan: usa el cuerpo de Klaw para construir una máquina que absorbe el poder de Galactus.
ESPACIO 2 → Con ese poder roba el del Beyonder (rayos y aura).
ESPACIO 3 → Precedente (INTERPRETACIÓN): Doom no se conforma con derrotar a sus rivales; busca controlar poderes superiores.
ESPACIO 4 → Lo pierde: sus poderes se descontrolan cuando Klaw lo convence de volver a usarlos; el Beyonder, que había poseído a Klaw, recupera su poder. No confundir con God Emperor Doom (2015).`),
    scene('traje-negro', 'El traje negro de Spider-Man', BlackSuit, SUIT_STEPS, { mode: 'embers', palette: PAL19.classic, intensity: 0.1 }, `Breve: no desarrollar la historia de Venom. Silueta propia, no el traje real; la portada de Secret Wars #8 es opcional.
0 · Viñeta.
ESPACIO 1 → Hulk y Thor muestran un dispositivo alienígena; Peter encuentra una sustancia negra que se convierte en traje (la silueta cambia de color).
ESPACIO 2 → Después se descubre que es un simbionte: origen de la historia de Venom (cómics).
ESPACIO 3 → Las películas cuentan ese origen de otra manera.`),
    scene('tres-decadas', 'Tres décadas después', ThreeDecades, DECADES_STEPS, { mode: 'embers', palette: PAL19.classic, intensity: 0.1 }, `Transición de la estética clásica a la moderna (etapa 2).
0 · 1984.
ESPACIO 1 → 2015 (la mitad clásica se apaga).
ESPACIO 2 → Jonathan Hickman: Avengers y New Avengers → Time Runs Out → Secret Wars (2015–2016), nueve números dibujados por Esad Ribić.
ESPACIO 3 → La diferencia: 1984 = campo de batalla; 2015 = supervivencia y reconstrucción tras el colapso del multiverso.`, COLLAPSE),

    /* ═════ ETAPA 2 — COLAPSO MULTIVERSAL ═════ */
    scene('multiverso-comics', 'El multiverso de los cómics', ComicMultiverse, COMICVERSE_STEPS, { mode: 'cosmic', palette: PAL19.violet, intensity: 0.14 }, `MultiverseTree en "modo cómics" (tono violeta, sin TVA ni Loki) con dos marcadores interactivos.
0 · Árbol.
ESPACIO 1 → Tierra-616 de los cómics: universo principal de las historietas.
ESPACIO 2 → Tierra-1610: universo Ultimate, con sus propias versiones de muchos personajes.
ESPACIO 3 → La Tierra-616 de los cómics y la del MCU comparten nombre, pero son continuidades distintas. Tierra-828 y Tierra-10005 no participan en este evento.`),
    scene('incursiones-comics', 'Las incursiones de los cómics', ComicIncursions, RULES19_STEPS, { mode: 'cosmic', palette: PAL19.collapse, intensity: 0.16 }, `Simulador del Capítulo 09 (IncursionView) en variante cómics. SIMULACIÓN EDUCATIVA.
0 · Dos Tierras.
ESPACIO 1 → Reglas 1–2: dos universos conectados a través de sus Tierras; se aproximan.
ESPACIO 2 → Regla 3: si chocan, se destruyen los dos universos.
ESPACIO 3 → Regla 4: en esta historia, destruir una Tierra antes del choque evita temporalmente la destrucción de ambos.
ESPACIO 4 → Tres desenlaces que Fio puede tocar (el choque se ve en el simulador) + diferencia con el MCU: el cine no ha establecido que destruir una Tierra detenga una incursión.`),
    scene('illuminati', 'Los Illuminati', Illuminati, ILLUMINATI_STEPS, { mode: 'cosmic', palette: PAL19.violet, intensity: 0.12 }, `Sala de reuniones interactiva (New Avengers de Hickman, 2013–2015). Retratos opcionales en images/acto-5/c19/cast.
0 · Qué son.
ESPACIO 1 → La mesa: Reed Richards, Tony Stark, Doctor Strange, Black Panther, Namor, Black Bolt y Beast. Fio toca cada asiento.
ESPACIO 2 → Steve Rogers: participa al principio, se opone a un arma capaz de destruir planetas y Strange borra sus recuerdos (New Avengers #3). Su asiento se apaga.
ESPACIO 3 → No son los Illuminati de Tierra-838 de Multiverse of Madness (Capítulo 09).`),
    scene('dilema', 'El dilema imposible', ImpossibleDilemma, DILEMMA_STEPS, { mode: 'cosmic', palette: PAL19.collapse, intensity: 0.14 }, `Conflicto moral. NO es un minijuego: no se destruye nada interactivamente.
0 · "¿Es aceptable destruir una Tierra para salvar otra realidad?"
ESPACIO 1 → Perspectivas: Steve (nunca), Black Panther (lo intenta y se echa atrás), Namor (lo hace), Reed y los demás (buscan alternativas).
ESPACIO 2 → La confianza se rompe: Steve apartado y sin recuerdos; Namor expulsado.
ESPACIO 3 → Reflexión opcional de Fio (sin respuesta correcta; se guarda como opinión personal en doomsday:c19.dilemma).`),
    scene('namor-cabala', 'Namor y la Cábala', NamorCabal, CABAL_STEPS, { mode: 'cosmic', palette: PAL19.collapse, intensity: 0.14 }, `Recupera el expediente de Namor del Capítulo 13 (MCU) y lo separa del Namor de los cómics.
0 · Expediente del MCU: el Namor de Wakanda Forever no ha hecho nada de lo que sigue.
ESPACIO 1 → El Namor de los cómics: dispuesto a decisiones extremas.
ESPACIO 2 → La nueva Cábala: Thanos, Maximus, Terrax, Black Swan, Corvus Glaive, Proxima Midnight, entre otros.
ESPACIO 3 → La Cábala destruye Tierras implicadas en incursiones.`),
    scene('los-beyonders', 'Los Beyonders', Beyonders15, BEYONDERS_STEPS, { mode: 'cosmic', palette: PAL19.silver, intensity: 0.14 }, `Estructuras cósmicas abstractas (monolitos de marfil).
0 · Aparecen.
ESPACIO 1 → Entidades de fuera del multiverso; fueron los originadores de la realidad y se convirtieron en sus destructores.
ESPACIO 2 → Papel central en el plan que amenaza al multiverso.
ESPACIO 3 → Beyonder (1984, un ser) ≠ Beyonders (2015, entidades). Historias posteriores presentaron al Beyonder como "hijo" de los Beyonders. No confirmados para Doomsday.`),
    scene('molecule-man', 'Molecule Man', MoleculeMan, OWEN_STEPS, { mode: 'cosmic', palette: PAL19.violet, intensity: 0.14 }, `Expediente interactivo de Owen Reece: las pestañas reorganizan las moléculas (dispersas → red → esfera → hélice). Ciencia ficción, sin estadísticas de poder.
0 · Expediente.
ESPACIO 1 → Pestañas: quién es (también estuvo en 1984), su capacidad, versiones, el experimento.
ESPACIO 2 → Un Molecule Man en cada universo: fragmentos de una única entidad.
ESPACIO 3 → Los Beyonders los crearon como armas para destruir el multiverso.`),
    scene('origen-colapso', 'El verdadero origen del colapso', TrueOrigin, CAUSE_STEPS, { mode: 'cosmic', palette: PAL19.collapse, intensity: 0.14 }, `Diagrama de causalidad SOLO de los cómics (New Avengers #33 y Secret Wars #5, según las fuentes consultadas). Fio toca cada nodo.
ESPACIO 1 → Beyonders → Molecule Men (armas) → el multiverso muere (Strange: los Beyonders estaban detrás de los choques).
ESPACIO 2 → Doom, Strange y Owen investigan → bomba de Molecule Men: detener la catástrofe exige un método con consecuencias enormes.
ESPACIO 3 → Las incursiones continúan hasta la incursión final; el poder acaba en Doom. Aviso: el MCU no ha explicado qué causa sus incursiones.
PUNTO A CONFIRMAR: el guion pide explicar que las acciones de Doom y Molecule Man precipitan las incursiones; las fuentes consultadas solo atribuyen la causa a los Beyonders, por eso el diagrama no afirma esa relación de forma directa.`),
    scene('doom-strange', 'Doctor Doom y Doctor Strange', DoomStrange, RESEARCH_STEPS, { mode: 'cosmic', palette: PAL19.violet, intensity: 0.14 }, `Interfaz de investigación cósmica.
0 · Objetivo: los Beyonders.
ESPACIO 1 → Doom, Strange y Owen: colaboran pese a sus diferencias.
ESPACIO 2 → Rabum Alal: identidad de Doom en la historia previa (no se pudo verificar en las fuentes consultadas; formulación mínima).
ESPACIO 3 → Nada indica que colaboren así en las películas.`),
    scene('time-runs-out', 'Time Runs Out', TimeRunsOut, TIME_STEPS, { mode: 'cosmic', palette: PAL19.collapse, intensity: 0.16 }, `MultiverseCollapseSimulator controlado por pasos. Contadores = parámetros ilustrativos.
0 · Muchos universos.
ESPACIO 1 → Incursiones sucesivas (dos aisladas). Realidades afectadas en los cómics: Ultimate, 2099, Age of Apocalypse, 1602, House of M.
ESPACIO 2 → Reacción en cadena: cada vez menos realidades.
ESPACIO 3 → Sin alternativas (la red se apaga).
ESPACIO 4 → "EL TIEMPO SE ESTÁ AGOTANDO".`),
    scene('ultima-incursion', 'La última incursión', LastIncursion, LAST_STEPS, { mode: 'cosmic', palette: PAL19.collapse, intensity: 0.16 }, `Escena visual principal: dos planetas 3D (IncursionView) — Tierra-616 de los cómics (azul) y Tierra-1610 Ultimate (naranja).
0 · Los dos mundos.
ESPACIO 1 → Se aproximan; cielo rojo.
ESPACIO 2 → Fracturas dimensionales y distorsión.
ESPACIO 3 → Los héroes luchan por su realidad; Reed y The Maker preparan sus naves.
ESPACIO 4 → No es un acontecimiento del cine; los universos del MCU no cambian.`),
    scene('naves', 'Las naves de supervivencia', LifeRafts, RAFTS_STEPS, { mode: 'cosmic', palette: PAL19.collapse, intensity: 0.14 }, `Life rafts. Solo datos de las fuentes consultadas (sin inventar integrantes).
0 · Las dos Tierras.
ESPACIO 1 → Trayectorias. Fio toca cada nave: la de Reed (selecciona héroes y científicos; Manifold teletransporta a varios; Cyclops con la Fuerza Fénix; Reed y Black Panther pilotan; una brecha separa a Sue, Ben y la mayoría de la Fundación Futuro, que no sobreviven) y la del Maker (Reed Richards Ultimate, con la Cábala y Thanos).
ESPACIO 2 → Miles Morales se cuela en una de las naves.
ESPACIO 3 → Supervivientes de ambas realidades (volverán en la escena 28).`),
    scene('multiverso-desaparece', 'El multiverso desaparece', MultiverseVanishes, VANISH_STEPS, { mode: 'cosmic', palette: PAL19.void, intensity: 0.05 }, `Escena sin música. Silencio bajo control del presentador.
0 · Las Tierras se tocan.
ESPACIO 1 → Pierden su estructura (colisión).
ESPACIO 2 → La interfaz se reduce y desaparece.
ESPACIO 3 → Pantalla negra. Mantener unos segundos de silencio (opcional) antes de seguir.
ESPACIO 4 → "TODO LO QUE CONOCÍAMOS…"
ESPACIO 5 → "…HA DEJADO DE EXISTIR." + aviso: historia de los cómics; los universos del MCU de capítulos anteriores no cambian.`, null),

    /* ═════ ETAPA 3 — BATTLEWORLD ═════ */
    scene('god-emperor-doom', 'Doom consigue el poder de los Beyonders', GodEmperor, GOD_STEPS, { mode: 'doom', palette: PAL19.doom, intensity: 0.12 }, `Secuencia de transformación (Secret Wars #5). HISTORIA DE LOS CÓMICS de forma permanente.
0 · Owen y Doom (armadura verde, Capítulo 17).
ESPACIO 1 → La bomba de Molecule Men: los Beyonders mueren (destello).
ESPACIO 2 → Owen absorbe el poder y lo canaliza hacia Doom (haz de energía). Owen es la pieza fundamental.
ESPACIO 3 → La armadura pierde sus verdes; aparece la capa blanca y plateada.
ESPACIO 4 → "GOD EMPEROR DOOM · DIOS EMPERADOR DOOM".
ESPACIO 5 → Etiqueta: apariencia de los cómics, no un diseño cinematográfico confirmado.`, BATTLE),
    scene('nace-battleworld', 'El nacimiento de Battleworld', BattleworldBirth, BIRTH_STEPS, { mode: 'cosmic', palette: PAL19.silver, intensity: 0.14 }, `Secuencia cinematográfica principal (BattleworldExplorer sin controles, construido por pasos).
0 · Fragmentos de realidades flotando.
ESPACIO 1 → El poder de Doom los atrae y los une.
ESPACIO 2 → Aparece el planeta con los primeros dominios.
ESPACIO 3 → Más dominios: un mundo hecho de mundos.
ESPACIO 4 → Planeta completo, con el Escudo y las Tierras Muertas.
ESPACIO 5 → Doom no evitó la desaparición del multiverso: preservó fragmentos y creó un mundo nuevo (INTERPRETACIÓN).`),
    scene('battleworld-explorer', 'Battleworld interactivo', BattleworldScene, EXPLORER_STEPS, { mode: 'embers', palette: PAL19.battle, intensity: 0.14 }, `BattleworldExplorer completo: arrastrar = girar, rueda o botones = zoom, clic = región, "Restablecer", "Vista plana (ligera)" (alternativa SVG para equipos lentos o sin WebGL).
Dominios reales de los cómics: Doomstadt, Manhattan, Technopolis, Bar Sinister, Greenland, Weirdworld, Doomgard, Isla de Agamotto; el Escudo (estructura fronteriza, NO un dominio) y las Tierras Muertas al otro lado. MAPA CONCEPTUAL SIMPLIFICADO (no reproduce el mapa oficial).
"Construir desde el vacío" + "Añadir fragmento": Fio construye el planeta (contador en doomsday:c19).
ESPACIO 1 → No se afirma que aparezcan en Avengers: Secret Wars.`),
    scene('orden-imperial', 'El orden de God Emperor Doom', EmperorOrder, ORDER_STEPS, { mode: 'embers', palette: PAL19.battle, intensity: 0.14 }, `Interfaz imperial blanca y dorada (trono sobre el Árbol del Mundo, diseño propio; si se añade el mapa oficial, aparece en su lugar).
0 · Doom gobierna como dios.
ESPACIO 1 → Dios / dominios (cada uno es el punto de incursión de una realidad destruida).
ESPACIO 2 → Barones.
ESPACIO 3 → Leyes y fronteras (quien cruza sin permiso trabaja en el Escudo) y castigos (exilio al otro lado del Escudo).
ESPACIO 4 → Preservar no es liberar (INTERPRETACIÓN).`),
    scene('thor-corps', 'El Cuerpo de Thors', ThorCorps, THORS_STEPS, { mode: 'electric', palette: PAL19.silver, intensity: 0.16 }, `Galería ilustrativa (martillos y siluetas propios; solo Jane Foster está documentada como miembro en las fuentes consultadas).
ESPACIO 1 → Aparecen los Thors (relámpago). Policía de Battleworld bajo el sheriff Strange; para entrar hay que levantar Mjolnir; su hogar es Doomgard.
ESPACIO 2 → Concepto de variante (Capítulo 08).
ESPACIO 3 → No son versiones cinematográficas.`),
    scene('sheriff-strange', 'Doctor Strange, el sheriff', SheriffStrange, SHERIFF_STEPS, { mode: 'embers', palette: PAL19.battle, intensity: 0.12 }, `0 · Sheriff Strange, mano derecha de Doom.
ESPACIO 1 → Conoce la verdad: él y Doom acabaron con los Beyonders y tomaron su poder.
ESPACIO 2 → Responsabilidades: dirige a los Thors, vive en la Isla de Agamotto.
ESPACIO 3 → Comparación Strange del MCU / Strange de Secret Wars 2015 (continuidades distintas; no mezclar).`),
    scene('familia-doom', 'La familia de Doom', DoomFamily, FAMILY_STEPS, { mode: 'embers', palette: PAL19.battle, intensity: 0.14 }, `Revelación clave para la rivalidad con Reed. Composición: trono, Doom de capa blanca y la familia.
ESPACIO 1 → En Battleworld, Sue es la esposa de Doom y Franklin y Valeria son sus hijos.
ESPACIO 2 → Apropiación simbólica de la vida de Reed (INTERPRETACIÓN).
ESPACIO 3 → Son las versiones de Battleworld, donde Doom reescribió la historia: la familia de Reed no lo abandonó. Valeria empieza a sospechar. No se afirma que ocurra en las películas.`),
    scene('supervivientes', 'Los supervivientes regresan', SurvivorsReturn, SURVIVORS_STEPS, { mode: 'embers', palette: PAL19.battle, intensity: 0.12 }, `0 · La nave de Reed se abre tras ocho años en suspensión; Strange los encuentra; la nave del Maker y la Cábala también llega.
ESPACIO 1 → Descubren que Doom gobierna lo que queda.
ESPACIO 2 → Contraste: habitantes (Doom es su dios) / supervivientes (recuerdan el multiverso).
ESPACIO 3 → Expedientes de quienes conservan los recuerdos (lista PARCIAL, solo personajes que sitúan las fuentes consultadas): Reed, Black Panther, Cyclops, Miles, The Maker, Namor, Thanos, Proxima Midnight, Corvus Glaive, Maximus.`),
    scene('decision-strange', 'La decisión de Doctor Strange', StrangeDecision, STRANGE_STEPS, { mode: 'embers', palette: PAL19.battle, intensity: 0.1 }, `Secuencia emocional SIN violencia gráfica (Secret Wars #4).
0 · Doom descubre a los supervivientes.
ESPACIO 1 → Strange los dispersa por Battleworld (chispas).
ESPACIO 2 → Doom acaba con su vida: la luz del Ojo se apaga.
ESPACIO 3 → Strange no compartía incondicionalmente la autoridad de Doom (INTERPRETACIÓN).
ESPACIO 4 → Estado actualizado SOLO en los cómics; el Strange del MCU no cambia.`),
    scene('rebelion', 'La rebelión contra Doom', Rebellion, REBEL_STEPS, { mode: 'embers', palette: PAL19.battle, intensity: 0.14 }, `Mapa de alianzas dinámico; Fio toca cada grupo. Sin desarrollar las series derivadas.
0 · Doom y los barones leales.
ESPACIO 1 → Supervivientes que investigan el origen del poder de Doom.
ESPACIO 2 → El Profeta (Maximus) y los reinos rebeldes.
ESPACIO 3 → Black Panther y Namor, el Cuerpo de Thors con Jane Foster, los zombis de las Tierras Muertas y Thanos, que convence al Escudo (un Ben Grimm gigante) de rechazar a Doom: el muro cae.`),
    scene('poder-oculto', 'El poder oculto', HiddenPower, HIDDEN_STEPS, { mode: 'cosmic', palette: PAL19.battle, intensity: 0.14 }, `Cadena Beyonders → Molecule Man → Doctor Doom → Battleworld (solo cómics); Fio toca cada eslabón. Recupera el expediente de Molecule Man.
ESPACIO 1 → La cadena.
ESPACIO 2 → Owen, oculto bajo Doomstadt. Reed y otros supervivientes investigan.
ESPACIO 3 → Miles Morales y The Maker participan en el descubrimiento (PUNTO A CONFIRMAR: tomado del guion del autor, no verificado en las fuentes consultadas).`),
    scene('black-panther-gemas', 'Black Panther y las Gemas del Infinito', PantherGauntlet, GAUNTLET_STEPS, { mode: 'embers', palette: PAL19.battle, intensity: 0.14 }, `Recupera las gemas del Acto I (GemIcon).
0 · Los objetos de Strange en la Isla de Agamotto: un Guantelete del Infinito que solo funciona en Doomstadt.
ESPACIO 1 → Black Panther, con Namor, se enfrenta a Doom con el guantelete.
ESPACIO 2 → Estrategia: mantener ocupado a Doom mientras Reed llega a Molecule Man. Después usa la Gema de la Realidad para volver a Wakanda.
ESPACIO 3 → Reglas propias de esta historia; no se afirma que las gemas del cine vuelvan para resolver Doomsday.`),
    scene('reed-contra-doom', 'Reed Richards contra Victor von Doom', ReedVsDoom, DUEL_STEPS, { mode: 'embers', palette: PAL19.battle, intensity: 0.16 }, `ESCENA CENTRAL del capítulo. Narración original, sin citas literales.
0 · Reed frente a Victor.
ESPACIO 1 → La rivalidad del Capítulo 17: historia compartida, inteligencia, orgullo, obsesión.
ESPACIO 2 → Molecule Man retira a Doom casi todo su poder para que el duelo sea justo.
ESPACIO 3 → No se decide con fuerza: Reed le recuerda que lo primero que hizo con el poder fue quedarse con su vida y su familia.
ESPACIO 4 → Doom admite que Reed lo habría hecho mejor.
ESPACIO 5 → Molecule Man transfiere el poder a Reed (haz de energía).
Idea para Fio: el orgullo de Victor frente a la capacidad de Reed de reconocer sus límites.`),
    scene('caida-doom', 'La caída de God Emperor Doom', DoomFall, FALL_STEPS, { mode: 'embers', palette: PAL19.battle, intensity: 0.12 }, `0 · Doom pierde su poder (la figura se apaga).
ESPACIO 1 → Battleworld se deshace dominio a dominio.
ESPACIO 2 → La estética blanca y dorada se convierte en espacio cósmico oscuro.
ESPACIO 3 → Una nueva etapa. No es un desenlace confirmado de Avengers: Secret Wars.`),

    /* ═════ ETAPA 4 — RENACIMIENTO ═════ */
    scene('reconstruccion', 'Reconstruyendo el multiverso', Reconstruction, RECON_STEPS, { mode: 'cosmic', palette: PAL19.rebirth, intensity: 0.2 }, `MultiverseReconstruction: Fio pulsa "Activar la etapa siguiente" (partículas → materia → estrellas → planetas → galaxias → nuevos universos). Representación educativa de los cómics; la etapa más avanzada se guarda.
0 · Equipo: Reed, Franklin, Molecule Man, Sue, Valeria y la Fundación Futuro.
ESPACIO 1 → Quién hace qué (Reed, Franklin, Owen).
ESPACIO 2 → El árbol multiversal vuelve a crecer (no representa una participación de Loki en esta historia).`, REBIRTH),
    scene('nuevo-comienzo', 'Un nuevo comienzo', NewBeginning, NEWSTART_STEPS, { mode: 'cosmic', palette: PAL19.rebirth, intensity: 0.16 }, `Pantalla comparativa ANTES / DESPUÉS (botones).
ESPACIO 1 → Multiverso, Miles (Tierra-616, con su madre de vuelta), Reed y Sue (reconstruyen realidades), Doom (rostro restaurado; ríe de alegría).
ESPACIO 2 → No es un reinicio absoluto: no todas las continuidades se eliminaron para siempre.`),
    scene('1984-vs-2015', 'Secret Wars 1984 vs. 2015', Versus8415, VERSUS_STEPS, { mode: 'cosmic', palette: PAL19.rebirth, intensity: 0.12 }, `Comparación interactiva: Fio elige el aspecto (entidad, Battleworld, Doom, fuente del poder, amenaza, motivación, desenlace, consecuencias) y alterna 1984 / ambas / 2015.
ESPACIO 1 → Ninguna de las dos es el argumento confirmado de las películas.`),
    scene('paralelismos', 'Los paralelismos con el MCU', Parallels, PARALLEL_STEPS, { mode: 'cosmic', palette: PAL19.rebirth, intensity: 0.12 }, `Tablero de dos columnas: A cómics / B MCU. Las conexiones aparecen al tocar un elemento y son solo PARALELISMOS TEMÁTICOS.
ESPACIO 1 → Panel de conexiones.
ESPACIO 2 → Las semejanzas no confirman que la película siga el argumento de los cómics.`),
    scene('lo-que-desconocemos', 'Lo que todavía desconocemos', StillUnknown, MYSTERY_STEPS, { mode: 'doom', palette: PAL19.doom, intensity: 0.12 }, `Expediente de misterios (guardado para el Capítulo 20). Respuestas SOLO con material oficial verificable:
- ¿Qué provocará las incursiones? → Disney (29/09/2026): un misterio "por ahora".
- ¿Objetivo de Doom? → Disney: recoge a Bruce Banner por razones desconocidas.
- ¿Franklin? → First Steps (Capítulo 16): Doom junto a Franklin; papel desconocido.
- ¿Loki? → Encore: llama a la puerta de Steve; nada sobre reconstrucción.
El resto quedan como preguntas abiertas. Sin filtraciones.`),
    scene('evaluacion-secret-wars', 'Evaluación de Secret Wars', Exam19, undefined, { mode: 'cosmic', palette: PAL19.rebirth, intensity: 0.12 }, `Once actividades (Evaluation): 1984 vs 2015, Beyonder/Beyonders, incursiones de los cómics, Illuminati, Molecule Man, cómo consigue Doom el poder (ordenar), Battleworld, Strange, Reed contra Doom, reconstrucción, cómics vs MCU confirmado.
ESPACIO sin responder = saltar actividad. Resultado real en progress.scores (c19-secret-wars). Al terminar: logro SUPERVIVIENTE DE SECRET WARS.`),
    scene('todas-las-historias', 'Todas las historias conducen aquí', AllStories, ALL19_STEPS, { mode: 'cosmic', palette: PAL19.rebirth, intensity: 0.18 }, `Cierre del capítulo (lo marca como completado). No desarrolla el Capítulo 20.
0 · Árbol multiversal iluminado.
ESPACIO 1–3 → Símbolos de los capítulos anteriores en tres oleadas. Contorno verde = confirmado para Doomsday (anuncio oficial o material promocional: Capitán América, Avengers, Loki, TVA, X-Men, Wakanda, Talokan, Nuevos Avengers, Cuatro Fantásticos, Doom). Borde dorado discontinuo = importante para comprender la historia (Iron Man, Gemas, Thanos, Spider-Man, Strange, Wanda, Wolverine, Franklin).
ESPACIO 4 → "DIECINUEVE CAPÍTULOS."
ESPACIO 5 → "MÚLTIPLES UNIVERSOS."
ESPACIO 6 → "UNA NUEVA AMENAZA."
ESPACIO 7 → "CAPÍTULO 20 — ESTAMOS LISTOS PARA DOOMSDAY".`),
  ],
}

export default c19
