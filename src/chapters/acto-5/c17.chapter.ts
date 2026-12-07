import type { Chapter, SceneAtmosphere } from '../../types/presentation'
import { PAL17 } from './c17/data17'
import { ARCHIVE17_STEPS, ENDING17_STEPS, Exam17, ImperialArchive, StoryNotOver } from './c17/Finale17'
import { DowneyReturns, ExtraordinaryPower, FRANKLIN17_STEPS, FranklinScene, POWER17_STEPS, RDJ_STEPS, VARIANT_STEPS, VariantFile } from './c17/Mcu17'
import { Latveria, LATVERIA_STEPS, NewThreat, THREAT_STEPS, WHO_STEPS, WhoIsDoom } from './c17/Opening17'
import { BIRTH17_STEPS, CHILD_STEPS, Childhood, CynthiaMephisto, DoomBirth, Experiment, EXPERIMENT_STEPS, Genius, GENIUS_STEPS, MEPHISTO_STEPS, VERSUS_STEPS, VictorVsReed } from './c17/Origin17'
import { ARCANE_STEPS, Armor, ARMOR_STEPS, BOTS_STEPS, Doombots, DoomAndStrange, Ruler, RULER_STEPS, ScienceMagic, STRANGE_STEPS, TIME17_STEPS, TimeTech } from './c17/Power17'
import { DoomOnFilm, DoomPhilosophy, FAMILY17_STEPS, FILMS17_STEPS, Obsession, OBSESSION_STEPS, PHILOSOPHY_STEPS, RichardsFamily, ThreeVillains, VILLAINS_STEPS } from './c17/Rivals17'

/* ═══════════════════════════════════════════════════════════════
   ACTO V · CAPÍTULO 17 — DOCTOR DOOM
   Presenta a Victor von Doom desde cero. La mayor parte procede de
   los CÓMICS (Fantastic Four #5, 1962; Fantastic Four Annual #2,
   1964; Triumph and Torment, 1989) y cada bloque lo indica con
   OriginTag: MCU confirmado · historia de los cómics · adaptaciones
   anteriores · interpretación · teoría no confirmada.
   Nada de los cómics se traslada al Doom de Avengers: Doomsday.
   Identidad: esmeralda, verde oscuro, plateado y negro; castillo,
   armaduras, símbolos místicos e interfaces imperiales.
   Piezas reutilizables nuevas (shared/doom): DoomArmorInspector,
   DoomArchive (+ doomFile.ts), DoomFigure / DoomMask, OriginTag.
   Conexiones: LocalStorage doomsday:c17.
   ═══════════════════════════════════════════════════════════════ */

const THEME = 'music/acto-5/c17-tema.mp3'
const MYSTIC = 'music/acto-5/c17-mistico.mp3'

const doom = (palette: SceneAtmosphere['palette'], intensity = 0.2): SceneAtmosphere => ({ mode: 'doom', palette, intensity })

const c17: Chapter = {
  id: 'c17',
  title: 'Doctor Doom',
  subtitle: 'Los archivos secretos de Latveria',
  music: THEME,
  scenes: [
    {
      id: 'nueva-amenaza',
      label: 'Una nueva amenaza',
      layout: 'free',
      transition: 'fade',
      music: null,
      atmosphere: { mode: 'cosmic', palette: PAL17.retro, intensity: 0.12 },
      blocks: [{ type: 'component', component: NewThreat, steps: THREAT_STEPS }],
      notes: `Recupera el final del Capítulo 16. Sin música al principio.
0 · Televisor retro: la figura encapuchada junto a Franklin (escena de mitad de créditos de First Steps · MCU confirmado).
ESPACIO 1 → La estética retro se apaga; una máscara metálica flota en la oscuridad (diseño original).
ESPACIO 2 → "VICTOR VON DOOM".
ESPACIO 3 → "DOCTOR DOOM".
ESPACIO 4 → Transición a la atmósfera imperial: castillo, sello místico, marco "Archivo imperial · Acceso: Agente Fio".
ESPACIO 5 → Título del capítulo y LEYENDA DE ETIQUETAS: MCU confirmado, cómics, adaptaciones anteriores, interpretación, teoría. Explicar que la mayor parte del capítulo viene de los cómics.
No se revela su rostro.`,
    },
    {
      id: 'quien-es-doom',
      label: '¿Quién es Doctor Doom?',
      layout: 'free',
      transition: 'slide',
      atmosphere: doom(PAL17.castle),
      blocks: [{ type: 'component', component: WhoIsDoom, steps: WHO_STEPS }],
      notes: `HISTORIA DE LOS CÓMICS.
0 · Viñetas (marcadores; imágenes autorizadas opcionales) y primera aparición: Fantastic Four #5 (1962), Stan Lee y Jack Kirby; origen en Fantastic Four Annual #2 (1964).
ESPACIO 1 → Siete rasgos: científico, inventor, hechicero, estratega, gobernante de Latveria, enemigo de los Cuatro Fantásticos, gran antagonista de Marvel.
ESPACIO 2 → Transición de las viñetas a la representación original.
ESPACIO 3 → Su relación histórica con Reed Richards.`,
    },
    {
      id: 'latveria',
      label: 'Latveria',
      layout: 'free',
      transition: 'zoom',
      music: MYSTIC,
      atmosphere: doom(PAL17.castle, 0.25),
      blocks: [{ type: 'component', component: Latveria, steps: LATVERIA_STEPS }],
      notes: `0 · Paisaje cinematográfico: montañas, pueblos, castillo, robots de vigilancia (diseño propio).
ESPACIO 1 → INTERACCIÓN: mapa CONCEPTUAL (no es cartografía oficial ni un lugar real). Cinco zonas: Castillo Doom, laboratorios, capital (Doomstadt en los cómics), instalaciones defensivas y biblioteca de artes místicas (esta última es invención de la presentación, etiquetada "Representación conceptual").
ESPACIO 2 → Por qué Latveria es fundamental para entender a Victor.`,
    },
    {
      id: 'infancia',
      label: 'La infancia de Victor',
      layout: 'free',
      transition: 'fade',
      atmosphere: doom(PAL17.snow, 0.1),
      blocks: [{ type: 'component', component: Childhood, steps: CHILD_STEPS }],
      notes: `Tono sereno y respetuoso. Sin interacción.
0 · Victor nace en una comunidad romaní de Latveria (cómics).
ESPACIO 1 → Sus padres: Cynthia (artes místicas) y Werner (curandero). Retratos opcionales en images/acto-5/c17/cast/.
ESPACIO 2 → Persecución, pobreza y pérdida de sus padres.
ESPACIO 3 → Cómo esas pérdidas marcan su personalidad (etiqueta "Interpretación") y nota de respeto sobre la persecución.`,
    },
    {
      id: 'cynthia-mephisto',
      label: 'Cynthia y Mephisto',
      layout: 'free',
      transition: 'fade',
      atmosphere: doom(PAL17.mystic, 0.2),
      blocks: [{ type: 'component', component: CynthiaMephisto, steps: MEPHISTO_STEPS }],
      notes: `0 · El grimorio: Cynthia practicaba las artes místicas.
ESPACIO 1 → Sello místico. Mephisto: entidad sobrenatural de Marvel que, en los cómics, gobierna su reino infernal.
ESPACIO 2 → La dimensión sobrenatural: su relación con Mephisto termina con el alma de Cynthia atrapada.
ESPACIO 3 → Victor estudia magia para liberarla.
ESPACIO 4 → Aclaración: NO es el origen confirmado del Doom cinematográfico.`,
    },
    {
      id: 'genio',
      label: 'Un genio extraordinario',
      layout: 'free',
      transition: 'slide',
      atmosphere: doom(PAL17.science, 0.18),
      blocks: [{ type: 'component', component: Genius, steps: GENIUS_STEPS }],
      notes: `0 · Bocetos que se dibujan: sus capacidades científicas.
ESPACIO 1 → Llega a Estados Unidos a estudiar (Empire State University en los cómics) y conoce a Reed.
ESPACIO 2 → Dos estaciones de investigación: misma inteligencia extraordinaria, personalidades y motivaciones distintas.
ESPACIO 3 → Sin coeficientes intelectuales ni rankings oficiales.`,
    },
    {
      id: 'victor-reed',
      label: 'Victor von Doom y Reed Richards',
      layout: 'free',
      transition: 'zoom',
      atmosphere: doom(PAL17.emerald),
      blocks: [{ type: 'component', component: VictorVsReed, steps: VERSUS_STEPS }],
      notes: `0 · INTERACCIÓN: rasgos de Reed (exploración, investigación, colaboración, familia, soluciones científicas) y de Victor (investigación, independencia, ambición, orgullo, control). Los botones centrales comparan cinco aspectos.
ESPACIO 1 → Expediente recuperado de Reed (Tierra-828, Capítulo 16).
ESPACIO 2 → La rivalidad pertenece inicialmente a los cómics; en el MCU está por establecer.`,
    },
    {
      id: 'experimento',
      label: 'El experimento que cambió su vida',
      layout: 'free',
      transition: 'fade',
      atmosphere: doom(PAL17.mystic, 0.2),
      blocks: [{ type: 'component', component: Experiment, steps: EXPERIMENT_STEPS }],
      notes: `0 · La máquina para comunicarse con el mundo espiritual (para llegar a su madre).
ESPACIO 1 → Reed detecta un error en los cálculos y le advierte (sin cita inventada).
ESPACIO 2 → Victor continúa: la máquina se carga.
ESPACIO 3 → Explosión (destello y vibración; con movimiento reducido, sin vibración).
ESPACIO 4 → Lesiones en el rostro; Victor culpa a Reed.
ESPACIO 5 → Las versiones varían sobre la gravedad de las heridas; nada confirmado sobre el rostro del Doom del MCU.`,
    },
    {
      id: 'nacimiento-doom',
      label: 'El nacimiento de Doctor Doom',
      layout: 'free',
      transition: 'fade',
      atmosphere: doom(PAL17.snow, 0.12),
      blocks: [{ type: 'component', component: DoomBirth, steps: BIRTH17_STEPS }],
      notes: `Secuencia cinematográfica (origen tradicional de los cómics).
0 · Abandona su vida anterior: montañas nevadas.
ESPACIO 1 → Los monjes del Tíbet lo acogen.
ESPACIO 2 → La forja.
ESPACIO 3 → Guanteletes. ESPACIO 4 → Protección metálica. ESPACIO 5 → Capa verde.
ESPACIO 6 → La máscara, todavía caliente (versión de su origen en los cómics, etiquetada).
ESPACIO 7 → Silueta completa: "VICTOR VON DOOM · DOCTOR DOOM".`,
    },
    {
      id: 'gobernante',
      label: 'El gobernante de Latveria',
      layout: 'free',
      transition: 'slide',
      atmosphere: doom(PAL17.castle),
      blocks: [{ type: 'component', component: Ruler, steps: RULER_STEPS }],
      notes: `0 · Doom regresa, derroca al gobernante y se proclama monarca (cómics).
ESPACIO 1 → INTERACCIÓN: cinco aspectos (protección, tecnología, estabilidad, decisiones, imagen) con "beneficio aparente" frente a "consecuencia" (etiqueta "Interpretación").
ESPACIO 2 → Lo que Doom cree (su dirección es indispensable) y aviso: gobierno autoritario, sin libertad política; no se idealiza.`,
    },
    {
      id: 'armadura',
      label: 'La armadura de Doctor Doom',
      layout: 'free',
      transition: 'zoom',
      atmosphere: doom(PAL17.emerald, 0.22),
      blocks: [{ type: 'component', component: Armor, steps: ARMOR_STEPS }],
      notes: `0 · INTERACCIÓN: DoomArmorInspector (componente reutilizable). Siete partes: máscara, guanteletes, armadura, sistemas defensivos, sistemas de energía, capa y tecnología integrada. Capacidades generales de los cómics, sin estadísticas.
ESPACIO 1 → Diseño provisional preparado para arte autorizado (images/acto-5/c17/armadura.png).`,
    },
    {
      id: 'ciencia-magia',
      label: 'Ciencia y magia',
      layout: 'free',
      transition: 'fade',
      music: MYSTIC,
      atmosphere: doom(PAL17.castle),
      blocks: [{ type: 'component', component: ScienceMagic, steps: ARCANE_STEPS }],
      notes: `Una de las interacciones principales.
0 · Presentación de los dos sistemas.
ESPACIO 1 → INTERACCIÓN: activar CIENCIA (robótica, IA ficticia, armaduras, viajes temporales, tecnología) y MAGIA (hechicería, invocaciones, protección mística, energías sobrenaturales) por separado; al activar ambos la escena se transforma (máscara en el centro de los dos sistemas).
ESPACIO 2 → Doom no es "Iron Man con una capa".`,
    },
    {
      id: 'doom-strange',
      label: 'Doctor Doom y Doctor Strange',
      layout: 'free',
      transition: 'slide',
      atmosphere: doom(PAL17.mystic, 0.25),
      blocks: [{ type: 'component', component: DoomAndStrange, steps: STRANGE_STEPS }],
      notes: `0 · Doom también es hechicero; relación con Strange en los cómics.
ESPACIO 1 → Triumph and Torment (1989), Roger Stern y Mike Mignola (portada opcional).
ESPACIO 2 → La misión contra Mephisto por el alma de Cynthia y las dos motivaciones (Interpretación).
ESPACIO 3 → Doom colabora con héroes si los objetivos coinciden. No ocurrió en el MCU; no se afirma colaboración en Doomsday.`,
    },
    {
      id: 'doombots',
      label: 'Los Doombots',
      layout: 'free',
      transition: 'zoom',
      atmosphere: doom(PAL17.science),
      blocks: [{ type: 'component', component: Doombots, steps: BOTS_STEPS }],
      notes: `0 · INTERACCIÓN: cuatro modelos (diseños de la presentación) con características tecnológicas FICTICIAS; el escáner nunca es concluyente (incertidumbre sobre el verdadero Doom). Usos según los cómics.
ESPACIO 1 → Una derrota no significa automáticamente que fuera un Doombot; no confirmados para Doomsday.`,
    },
    {
      id: 'tecnologia-temporal',
      label: 'La tecnología temporal',
      layout: 'free',
      transition: 'fade',
      atmosphere: doom(PAL17.emerald, 0.3),
      blocks: [{ type: 'component', component: TimeTech, steps: TIME17_STEPS }],
      notes: `0 · Plataforma temporal conceptual (en los cómics, desde Fantastic Four #5).
ESPACIO 1 → INTERACCIÓN: comparar plataforma de Doom (cómics), tecnología cuántica de Endgame, TemPad de la TVA, deslizamiento temporal de Loki y tecnología de Kang (MCU), con continuidad, mecanismo y quién la usa.
ESPACIO 2 → Continuidades distintas; no se afirma que Doom use tecnología de Kang, de la TVA o cuántica.`,
    },
    {
      id: 'obsesion-reed',
      label: 'La obsesión con Reed Richards',
      layout: 'free',
      transition: 'slide',
      atmosphere: doom(PAL17.emerald),
      blocks: [{ type: 'component', component: Obsession, steps: OBSESSION_STEPS }],
      notes: `0 · INTERACCIÓN: línea temporal de la rivalidad (universidad, aviso, accidente, 1962, décadas, Secret Wars).
ESPACIO 1 → Dos filosofías: Reed busca comprender y solucionar aunque se equivoque; Doom se cree el más adecuado para imponer soluciones.
ESPACIO 2 → Clave para Secret Wars; sin acontecimientos inventados entre el Reed de Pedro Pascal y el Doom de Robert Downey Jr.`,
    },
    {
      id: 'familia-richards',
      label: 'La familia Richards',
      layout: 'free',
      transition: 'fade',
      atmosphere: doom(PAL17.retro, 0.15),
      blocks: [{ type: 'component', component: RichardsFamily, steps: FAMILY17_STEPS }],
      notes: `0 · Expedientes recuperados del Capítulo 16: Reed, Sue y Franklin (MCU).
ESPACIO 1 → Valeria Richards (cómics): hija de Reed y Sue; Doom es su padrino en algunas historias. No está introducida en el MCU.
ESPACIO 2 → Una relación narrativa compleja con la familia.
ESPACIO 3 → First Steps: Doom junto a Franklin. No se concluye cuáles son sus intenciones.`,
    },
    {
      id: 'filosofia-doom',
      label: 'La filosofía de Doom',
      layout: 'free',
      transition: 'fade',
      music: null,
      atmosphere: doom(PAL17.castle, 0.15),
      blocks: [{ type: 'component', component: DoomPhilosophy, steps: PHILOSOPHY_STEPS }],
      notes: `Escena de reflexión, sin música.
0 · Ciudad protegida por tecnología bajo un poder central (conceptual).
ESPACIO 1 → La visión de Victor (cómics).
ESPACIO 2 → La pregunta: ¿es suficiente salvar un mundo si se elimina la libertad de quienes viven en él?
ESPACIO 3 → Fio elige su opinión (se guarda como opinión personal; no hay respuesta correcta). No justifica el autoritarismo.`,
    },
    {
      id: 'thanos-kang-doom',
      label: 'Thanos, Kang y Doom',
      layout: 'free',
      transition: 'zoom',
      atmosphere: doom(PAL17.emerald),
      blocks: [{ type: 'component', component: ThreeVillains, steps: VILLAINS_STEPS }],
      notes: `0 · INTERACCIÓN: tabla comparativa (CompareBoard). Tocar el nombre de una fila para resaltarla. Thanos y Kang: MCU; Doom: antecedentes de los cómics.
ESPACIO 1 → Sin clasificación oficial de poder: nadie es "absolutamente más poderoso".`,
    },
    {
      id: 'doom-cine',
      label: 'Doom en el cine',
      layout: 'free',
      transition: 'slide',
      atmosphere: doom(PAL17.castle),
      blocks: [{ type: 'component', component: DoomOnFilm, steps: FILMS17_STEPS }],
      notes: `0 · INTERACCIÓN: galería — Julian McMahon (2005 y 2007), Toby Kebbell (2015), Robert Downey Jr. (Avengers: Doomsday). Retratos opcionales en images/acto-5/c17/cine/.
ESPACIO 1 → Orígenes distintos; no son variantes conectadas; no se afirma que aparezcan en Doomsday.`,
    },
    {
      id: 'downey-regresa',
      label: 'Robert Downey Jr. regresa a Marvel',
      layout: 'free',
      transition: 'fade',
      atmosphere: { mode: 'embers', palette: PAL17.stark, intensity: 0.15 },
      blocks: [{ type: 'component', component: DowneyReturns, steps: RDJ_STEPS }],
      notes: `0 · Recuperado del Acto I: la trayectoria de Tony Stark (2008–2019) y un casco genérico.
ESPACIO 1 → Transición del casco a la máscara de Doom.
ESPACIO 2 → San Diego Comic-Con, 27 de julio de 2024 (recreación provisional; sdcc-2024.jpg / vídeo opcional).
ESPACIO 3 → "MISMO ACTOR." ESPACIO 4 → "UN PERSONAJE DIFERENTE."
ESPACIO 5 → Lo confirmado y lo que NO confirma (que sea Tony, una variante malvada, que tenga sus recuerdos o que sea el Tony de Endgame).`,
    },
    {
      id: 'variante-tony',
      label: '¿Es Doom una variante de Tony Stark?',
      layout: 'free',
      transition: 'slide',
      atmosphere: doom(PAL17.emerald),
      blocks: [{ type: 'component', component: VariantFile, steps: VARIANT_STEPS }],
      notes: `0 · CONFIRMADO: regreso de Robert Downey Jr. como Doom (SDCC 2024); Doomsday de los Russo, estreno anunciado el 18/12/2026.
ESPACIO 1 → TEORÍAS (tocar cada una para ver por qué no es un hecho) y SIN CONFIRMACIÓN.
ESPACIO 2 → Compartir actor no establece una conexión; revisión de fuentes del 03/12/2026.`,
    },
    {
      id: 'aparicion-franklin',
      label: 'La aparición junto a Franklin',
      layout: 'free',
      transition: 'fade',
      music: null,
      atmosphere: doom(PAL17.castle, 0.1),
      blocks: [{ type: 'component', component: FranklinScene, steps: FRANKLIN17_STEPS }],
      notes: `0 · Representación con los elementos conocidos: Franklin, figura encapuchada, capa verde, máscara metálica, reacción de Sue.
ESPACIO 1 → INTERACCIÓN: LO QUE VIMOS / LO QUE SABEMOS / LO QUE TODAVÍA NO SABEMOS.
ESPACIO 2 → Preguntas sin resolver (¿llevárselo?, ¿voluntad propia?, ¿sus poderes?).
ESPACIO 3 → Nada de eso está confirmado. Botón "Ver la escena oficial" si existe el vídeo de c16.`,
    },
    {
      id: 'poder-extraordinario',
      label: 'Cuando Doom consigue un poder extraordinario',
      layout: 'free',
      transition: 'zoom',
      atmosphere: { mode: 'cosmic', palette: PAL17.cosmic, intensity: 0.2 },
      blocks: [{ type: 'component', component: ExtraordinaryPower, steps: POWER17_STEPS }],
      notes: `0 · La armadura en la oscuridad.
ESPACIO 1 → Secret Wars (1984) y (2015), entidades de poder extraordinario, capacidades más allá de lo humano (sin detalles: reservados para el Capítulo 19).
ESPACIO 2 → La energía cósmica se concentra alrededor de la armadura.
ESPACIO 3 → "¿Qué sucedería si alguien como Doom consiguiera el poder necesario para reconstruir la realidad?"`,
    },
    {
      id: 'archivo-imperial',
      label: 'El archivo imperial',
      layout: 'free',
      transition: 'slide',
      atmosphere: doom(PAL17.castle),
      blocks: [{ type: 'component', component: ImperialArchive, steps: ARCHIVE17_STEPS }],
      notes: `0 · INTERACCIÓN: DoomArchive (reutilizable). Trece secciones; conmutador CÓMICS / MCU siempre visible. Las adaptaciones anteriores y las preguntas pendientes se muestran con su propia etiqueta.
ESPACIO 1 → Expediente guardado para Secret Wars (c19) y el capítulo final (c20).`,
    },
    {
      id: 'evaluacion-c17',
      label: 'Evaluación del capítulo',
      layout: 'free',
      transition: 'fade',
      atmosphere: doom(PAL17.emerald),
      blocks: [{ type: 'component', component: Exam17 }],
      notes: `Diez actividades (test, ordenar, asignar). ESPACIO sin respuesta = omitir. Se guarda la puntuación (c17-doom) y se desbloquea "Especialista en Doctor Doom".`,
    },
    {
      id: 'historia-no-termina',
      label: 'Una historia que parecía haber terminado',
      layout: 'free',
      transition: 'fade',
      music: null,
      atmosphere: doom(PAL17.emerald, 0.15),
      blocks: [{ type: 'component', component: StoryNotOver, steps: ENDING17_STEPS }],
      notes: `El capítulo queda completado al entrar. Sin música.
0 · La máscara de Doom desaparece lentamente.
ESPACIO 1 → Recuperado de Endgame (Capítulo 06): el escudo del Capitán América.
ESPACIO 2 → La plataforma cuántica y las Gemas del Infinito.
ESPACIO 3 → Una fotografía de Peggy Carter (opcional: images/acto-5/c17/peggy-carter.jpg) y la silueta de Steve Rogers.
ESPACIO 4 → "ALGUNAS HISTORIAS PARECÍAN HABER TERMINADO."
ESPACIO 5 → "PERO NO TODAS."
ESPACIO 6 → "Capítulo 18 — El regreso de Steve Rogers". No se explica su regreso ni sus causas.`,
    },
  ],
}

export default c17
