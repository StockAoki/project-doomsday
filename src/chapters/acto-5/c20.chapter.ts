import type { Chapter, Scene, SceneComponentProps } from '../../types/presentation'
import type { ComponentType } from 'react'
import { BRIEF_STEPS, COMMAND_STEPS, CommandCenter, FinalBriefing, MultiverseNow, NOW_STEPS, RETRO_STEPS, Retrospective } from './c20/Opening20'
import { Avengers20, Doom20, DOOM_STEPS, FantasticFour20, LokiTva20, NewAvengers20, STEVE_STEPS, StevePeggy20, Talokan20, TEAM_STEPS, Wakanda20, XMen20, XMEN_STEPS } from './c20/Teams20'
import { BOARD_STEPS, BoardScene, CLASSIFY_STEPS, ClassifyScene, COMPARE_STEPS, CompareScene, ENCORE_STEPS, EncoreScene, FINAL_TRAILER_STEPS, FinalTrailerScene, GALLERY_STEPS, GalleryScene, ROSTER_STEPS, RosterScene, THREATS_STEPS, ThreatsScene } from './c20/Archive20'
import { AchievementGallery, ACHIEVEMENTS_STEPS, CERTIFICATE_STEPS, CertificateScene, ConceptLibrary, COUNTDOWN_STEPS, CountdownScene, EXAM_INTRO_STEPS, ExamIntro, FinalExam, LIBRARY_STEPS, MissionResults, RESULTS_STEPS, TEAM_BUILDER_STEPS, TeamBuilder } from './c20/Personal20'
import { COMPLETE_STEPS, FINAL_SCREEN_STEPS, FinalScreen, GRAND_STEPS, GrandFinale, Letter, LETTER_STEPS, MissionComplete } from './c20/Finale20'
import { MUSIC20, PAL20 } from './c20/data20'

/* ═══════════════════════════════════════════════════════════════
   ACTO V · CAPÍTULO 20 — ESTAMOS LISTOS PARA DOOMSDAY
   Informe final de una misión multiversal. Reúne los diecinueve
   capítulos con la información oficial disponible a la fecha de
   corte (03/12/2026): guía de Disney+ (01/12/2026), ficha oficial
   (movies.disney.com), anuncio del reparto (26/03/2025), Comic-Con
   2026, artículo de Encore (29/09/2026), comunicado del tráiler
   final (Disney UK, 23/11/2026) y Cinépolis Costa Rica.
   Sin filtraciones ni rumores. Las fuentes bloqueadas o sin
   verificar se registran en PROJECT_STATUS.md.
   Piezas reutilizables nuevas (shared/doomsday): DoomsdayCommandCenter,
   DoomsdayRoster, DoomsdayConnectionBoard, OfficialTrailerGallery,
   DoomsdayCertificate, DoomsdayCountdown, DoomsdayThreatArchive, Emblem.
   Conexiones: LocalStorage doomsday:c20, doomsday:trailers,
   doomsday:countdown. El texto de la escena 31 vive en src/data/carta.ts.
   ═══════════════════════════════════════════════════════════════ */

type Atmo = NonNullable<Scene['atmosphere']>
const scene = (id: string, label: string, component: ComponentType<SceneComponentProps>, steps: number | undefined, atmosphere: Atmo, notes: string, extra: Partial<Scene> = {}): Scene => ({
  id,
  label,
  layout: 'free',
  transition: 'fade',
  atmosphere,
  blocks: [steps === undefined ? { type: 'component', component } : { type: 'component', component, steps }],
  notes,
  ...extra,
})

const FINAL: Atmo = { mode: 'cosmic', palette: PAL20.final, intensity: 0.1 }

const c20: Chapter = {
  id: 'c20',
  title: 'Estamos listos para Doomsday',
  subtitle: 'Informe final de la misión',
  music: MUSIC20.briefing,
  scenes: [
    /* ═════ APERTURA ═════ */
    scene('informe-final', 'Informe final', FinalBriefing, BRIEF_STEPS, FINAL, `Pantalla negra y emblemas originales (reactor ARC, escudo, Mjolnir, guantelete, Avengers, TVA, árbol, Black Panther, X-Men, Cuatro Fantásticos, máscara de Doom).
ESPACIO 1–4 → "PROYECTO DOOMSDAY" · "AGENTE FIO" · "FASE FINAL" · "ACCESO AUTORIZADO".
Preparada para música y un montaje opcional (videos/acto-5/c20/apertura.mp4).`),
    scene('retrospectiva', 'Retrospectiva de los cinco actos', Retrospective, RETRO_STEPS, FINAL, `Cinco actos seleccionables con resumen breve y el progreso REAL de Fio (capítulos completados en este navegador).
ESPACIO 1 → Barra de progreso global.`),
    scene('multiverso-actual', 'El multiverso actual', MultiverseNow, NOW_STEPS, { mode: 'cosmic', palette: PAL20.cosmos, intensity: 0.1 }, `MultiverseTree en modo exploración: 616, 828, 10005, 838, la realidad de Monica, la TVA y el Vacío. Se distinguen universos, organizaciones y espacios.
ESPACIO 1 → Aviso: la disposición no es una cartografía oficial; la realidad de Monica no se equipara con 10005.`),
    scene('centro-de-mando', 'Centro de mando', CommandCenter, COMMAND_STEPS, FINAL, `DoomsdayCommandCenter: equipos, personajes, universos, amenazas, acontecimientos, avances oficiales, misterios y evaluación final. Todo funcional; el módulo de evaluación lleva a la escena 25.`, { music: MUSIC20.operations }),

    /* ═════ EQUIPOS Y PERSONAJES ═════ */
    scene('avengers', 'Los Avengers', Avengers20, TEAM_STEPS, { mode: 'electric', palette: PAL20.avengers, intensity: 0.12 }, `Expedientes: Evans, Hemsworth, Mackie, Rudd, Liu, Ramirez, Newton y Bruce Banner (Ruffalo no figura en las listas oficiales consultadas; Disney describe que Doom «recoge» a Banner en Encore).
ESPACIO 1 → Paneles laterales. ESPACIO 2 → La agrupación es organizativa.`),
    scene('nuevos-avengers', 'Los Nuevos Avengers', NewAvengers20, TEAM_STEPS, { mode: 'electric', palette: PAL20.avengers, intensity: 0.1 }, `Pugh, Stan, Harbour, Russell, John-Kamen, Pullman ("returning Thunderbolts* characters" según Disney+). Bob / Sentry / The Void (botones) y la nave del «4».
ESPACIO 2 → El papel de Bob en Doomsday no se ha revelado.`),
    scene('wakanda', 'Wakanda', Wakanda20, TEAM_STEPS, { mode: 'electric', palette: PAL20.wakanda, intensity: 0.12 }, `Shuri (Letitia Wright) y M'Baku (Winston Duke). Mapa holográfico conceptual (puntos del Capítulo 13) y vibranium.
ESPACIO 2 → Solo se presentan como confirmados los personajes de las fuentes oficiales.`),
    scene('talokan', 'Talokan', Talokan20, TEAM_STEPS, { mode: 'electric', palette: PAL20.talokan, intensity: 0.12 }, `Namor (Huerta Mejía), Namora (Cadena) y Alex Livinalli (Attuma en Wakanda Forever; su personaje en Doomsday no se indica). Zonas de Talokan, Namor mutante, el acuerdo con Wakanda (no determina el futuro).`),
    scene('x-men', 'Los X-Men', XMen20, XMEN_STEPS, { mode: 'electric', palette: PAL20.xmen, intensity: 0.12 }, `CerebroScanner: Fio localiza las siete señales (Stewart, McKellen, Marsden, Grammer, Romijn, Cumming, Tatum) y cada una revela su expediente.
ESPACIO 1 → Revela todas. ESPACIO 2 → El regreso de los actores no fija cronología ni versión.`),
    scene('cuatro-fantasticos', 'Los Cuatro Fantásticos', FantasticFour20, TEAM_STEPS, { mode: 'cosmic', palette: PAL20.ff, intensity: 0.12 }, `Pascal, Kirby, Quinn, Moss-Bachrach (Tierra-828). Franklin como expediente narrativamente relevante, no confirmado. La nave vista en Thunderbolts*.`),
    scene('loki-tva', 'Loki y la TVA', LokiTva20, TEAM_STEPS, { mode: 'tva', palette: PAL20.tva, intensity: 0.12 }, `Hiddleston (confirmado). Mobius, Casey y OB según la descripción de Encore. El árbol, la nueva misión de la TVA y las incursiones simultáneas.
ESPACIO 2 → Loki no necesariamente puede detener las incursiones; su destino no se conoce.`),
    scene('steve-peggy', 'Steve y Peggy', StevePeggy20, STEVE_STEPS, { mode: 'embers', palette: PAL20.avengers, intensity: 0.1 }, `Evans y Atwell (confirmada en Comic-Con 2026). ESPACIO 1–4 → la decisión, la vida con Peggy, el avance del regreso, el encuentro con Loki (Encore).
ESPACIO 4 → El motivo por el que Loki busca a Steve no se ha revelado.`),
    scene('doctor-doom', 'Doctor Doom', Doom20, DOOM_STEPS, { mode: 'doom', palette: PAL20.doom, intensity: 0.04 }, `Revelación: ESPACIO 1 "ROBERT DOWNEY JR." · 2 "VICTOR VON DOOM" · 3 "DOCTOR DOOM" (silueta).
ESPACIO 4 → Expediente: DoomArmorInspector + tres columnas (confirmado MCU / cómics / desconocido). Guía de Disney+: monarca de Latveria, maestro de hechicería y tecnología; sin conexión confirmada con Tony Stark.`),

    /* ═════ ARCHIVOS Y ANÁLISIS ═════ */
    scene('archivo-personajes', 'Archivo de personajes', RosterScene, ROSTER_STEPS, FINAL, `DoomsdayRoster completo con filtros (agrupación, universo, habilidad, confirmado / importante / no confirmado). Cada ficha: actor, agrupación, fuente, fecha, capítulo y situación conocida.
ESPACIO 1 → El reparto no está necesariamente completo; una película anterior no prueba la aparición.`),
    scene('amenazas', 'Archivo de amenazas', ThreatsScene, THREATS_STEPS, { mode: 'doom', palette: PAL20.doom, intensity: 0.1 }, `Incursiones, destrucción multiversal y Doom (relacionadas oficialmente); variantes y pérdida de estabilidad (contexto); Kang, Galactus, Cassandra Nova y The Void (no confirmados). Simulador educativo para incursiones/colapso.`),
    scene('conexiones', 'Tablero de conexiones', BoardScene, BOARD_STEPS, FINAL, `DoomsdayConnectionBoard (16 nodos). ESPACIO 1 → líneas continuas (confirmado). ESPACIO 2 → discontinuas (posible). Sin línea = independiente.
ESPACIO 3 → No es una cadena causal.`),
    scene('encore', 'Informe Endgame: Encore', EncoreScene, ENCORE_STEPS, { mode: 'tva', palette: PAL20.tva, intensity: 0.08 }, `Los tres acontecimientos descritos por Disney (29/09/2026), uno por paso, con espacio para fotogramas oficiales (reutiliza los de c18).
ESPACIO 4 → Interpretación: conectan con el final de Endgame. Sin diálogos inventados.`),
    scene('avances', 'Avances oficiales', GalleryScene, GALLERY_STEPS, FINAL, `OfficialTrailerGallery: solo avances verificados, un reproductor a la vez (vídeo local o YouTube bajo demanda). Opción "Prefiero evitar los avances".`),
    scene('trailer-final', 'El tráiler final', FinalTrailerScene, FINAL_TRAILER_STEPS, { mode: 'doom', palette: PAL20.doom, intensity: 0.08 }, `Tráiler final (23/11/2026). Reproducir/pausar. Detalles verificables; personajes identificados PENDIENTE (vídeo no inspeccionado, sin marcas de tiempo inventadas).
ESPACIO 2 → El montaje promocional no prueba la cronología.`),
    scene('clasificacion', 'Confirmado, pendiente o teoría', ClassifyScene, CLASSIFY_STEPS, FINAL, `Doce tarjetas: arrastrar o seleccionar + pulsar columna. "Comprobar" muestra la explicación de cada una y guarda la puntuación (c20-clasificacion).`),
    scene('doomsday-secret-wars', 'Doomsday y Secret Wars', CompareScene, COMPARE_STEPS, { mode: 'cosmic', palette: PAL20.secret, intensity: 0.08 }, `Comparación Doomsday / Secret Wars (película) / Secret Wars (cómics). Fondo conmutable: BattleworldExplorer o MultiverseReconstruction.
ESPACIO 2 → Sin afirmaciones sobre Battleworld, God Emperor Doom ni el desenlace.`),

    /* ═════ RESULTADOS DE FIO ═════ */
    scene('equipo-fio', 'El equipo multiversal de Fio', TeamBuilder, TEAM_BUILDER_STEPS, FINAL, `Creación personal: siete funciones (liderazgo, ciencia, magia, poder cósmico, fuerza, tecnología, exploración temporal). Sin estadísticas ficticias; se guarda en LocalStorage, editable y reiniciable.`, { music: MUSIC20.personal }),
    scene('biblioteca', 'Biblioteca de conceptos', ConceptLibrary, LIBRARY_STEPS, { mode: 'cosmic', palette: PAL20.cosmos, intensity: 0.08 }, `26 conceptos con búsqueda y filtro (MCU / cómics / ambos) y enlace a su capítulo.`),
    scene('entrenamiento-completado', 'Entrenamiento completado', ExamIntro, EXAM_INTRO_STEPS, FINAL, `"AGENTE FIO" · "HAS COMPLETADO TU ENTRENAMIENTO" · "AHORA ES MOMENTO DE DEMOSTRAR TODO LO QUE HAS APRENDIDO".
ESPACIO 3 → Modos: completa (25), rápida (10), repaso sin puntuación. Continuar o descartar un intento guardado. Sin límite de tiempo.`),
    scene('evaluacion-final', 'Evaluación final', FinalExam, undefined, FINAL, `Evaluation con el banco de 47 preguntas (selección equilibrada por acto). Si no hay intento, muestra el selector de modo.
Se guarda pregunta a pregunta; al terminar: puntuación real (c20-final-completa / c20-final-rapida), errores, resultado por acto, modo e historial. El repaso no puntúa. ESPACIO sin responder = saltar.`),
    scene('resultados', 'Resultados de la misión', MissionResults, RESULTS_STEPS, FINAL, `Marca el Capítulo 20 como completado. Estadísticas reales: capítulos, actos, %, logros, expedientes consultados, puntuaciones, evaluaciones finales (completa y rápida por separado), decisiones y equipo.`),
    scene('logros', 'Galería de logros', AchievementGallery, ACHIEVEMENTS_STEPS, FINAL, `Logros reales obtenidos y pendientes, con capítulo y fecha; pulsar uno abre su capítulo (el progreso se conserva). Logro final GUARDIANA DEL MULTIVERSO — DOOMSDAY EDITION: capítulos 1–19 completados + una evaluación final terminada.`),
    scene('certificado', 'Certificado', CertificateScene, CERTIFICATE_STEPS, FINAL, `DoomsdayCertificate con datos reales; provisional si faltan capítulos. Imprimir / guardar PNG. Reconocimiento personal, no oficial de Marvel.`),
    scene('cuenta-regresiva', 'Cuenta regresiva', CountdownScene, COUNTDOWN_STEPS, { mode: 'doom', palette: PAL20.doom, intensity: 0.08 }, `DoomsdayCountdown: 17/12/2026 (Costa Rica, Cinépolis) por defecto; 18/12 en EE. UU. como dato secundario. Hora de la función configurable (no se asume). Al llegar: "EL DÍA HA LLEGADO. ESTAMOS LISTOS PARA DOOMSDAY."`),

    /* ═════ CIERRE ═════ */
    scene('mision-completada', 'Misión completada', MissionComplete, COMPLETE_STEPS, FINAL, `0 · Se iluminan los cinco actos. ESPACIO 1 → los 20 capítulos. ESPACIO 2 → se transforman en el árbol multiversal.
ESPACIO 3 → "20 CAPÍTULOS. 5 ACTOS. INNUMERABLES HISTORIAS. UNA EXPERIENCIA CREADA ESPECIALMENTE PARA TI." (estructura de la presentación).`, { music: MUSIC20.finale }),
    scene('para-mi-princesa', 'Para mi princesa', Letter, LETTER_STEPS, { mode: 'cosmic', palette: PAL20.intimate, intensity: 0.06 }, `HUD mínimo. Un párrafo por ESPACIO; nada avanza solo. Texto exacto del autor en src/data/carta.ts.`, { chrome: 'minimal' }),
    scene('gran-final', 'Gran final', GrandFinale, GRAND_STEPS, { mode: 'cosmic', palette: PAL20.cosmos, intensity: 0.12 }, `Composición original. 0 · Los símbolos de los equipos convergen. ESPACIO 1 → el árbol detrás. ESPACIO 2 → la luz se atenúa; silueta de la máscara de Doom.
ESPACIO 3 → "THE INFINITY SAGA / THE MULTIVERSE SAGA / IT ALL LEADS HERE". ESPACIO 4 → "AVENGERS: DOOMSDAY / FIO EDITION / MISIÓN COMPLETADA". Permanece hasta que se continúe.`),
    scene('pantalla-final', 'Estás lista para Doomsday', FinalScreen, FINAL_SCREEN_STEPS, FINAL, `"ESTÁS LISTA PARA DOOMSDAY". Botones: certificado, logros, personajes, universos, repetir evaluación, avances, cuenta regresiva, menú principal, repetir la experiencia. El progreso se conserva.`),
  ],
}

export default c20
