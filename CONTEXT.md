# PROJECT DOOMSDAY — FIO EDITION · Contexto del proyecto

Presentación audiovisual e interactiva (en español) para explicarle a Fio toda la historia de Marvel necesaria para entender *Avengers: Doomsday*. Estética cinematográfica tipo Marvel Studios / interfaz de videojuego AAA. Pensada para laptop a pantalla completa, 16:9, sin scroll.

Manual técnico de referencia: consultar solo la sección necesaria. Reglas y convenciones en [CLAUDE.md](CLAUDE.md); capítulos hechos, pendientes y conexiones en [PROJECT_STATUS.md](PROJECT_STATUS.md); inventario de recursos en [ASSETS.md](ASSETS.md).

## Stack

React 19 + TypeScript 7 · Vite 8 (`base: './'`) · Tailwind CSS v4 (`@tailwindcss/vite`, tokens en `src/index.css`) · GSAP + `@gsap/react` · Three.js (solo la atmósfera) · Howler.js.

Comandos: `npm run dev` · `npm run build` · `npm run lint`.
Atajo de desarrollo: `http://localhost:5173/?saltar` omite la intro.

## Paleta

| Uso | Color |
|---|---|
| Negro Doom | `#080C09` |
| Verde oscuro | `#122A1C` |
| Esmeralda | `#27834D` |
| Plateado | `#C4CDC7` |

Cada acto define `primary / secondary / accent / glow / base` en `src/data/acts.ts`. El motor los publica como variables CSS `--act-*`, que usa toda la UI.

| Acto | Identidad | Atmósfera 3D |
|---|---|---|
| I · La Saga del Infinito (6 cap., c01–c06) | rojo, negro, dorado | `embers` (brasas) |
| II · La Saga del Multiverso (5 cap., c07–c11) | naranja/ámbar TVA | `tva` (polvo + scanlines) |
| III · La nueva generación de héroes (3 cap., c12–c14) | azul eléctrico, plateado | `electric` |
| IV · Más allá del universo principal (2 cap., c15–c16) | azul cósmico, amarillo | `cosmic` |
| V · La llegada de Doomsday (4 cap., c17–c20) | esmeralda, negro | `doom` |

Tipografías (Google Fonts): Anton (impacto), Cinzel (inscripción/regia), Rajdhani (HUD), Barlow (texto).

## Estructura

```
src/
  App.tsx                 pantallas: intro → menú → capítulo
  types/presentation.ts   modelo: Act, Chapter, Scene, Block (fuente de verdad)
  data/acts.ts            actos, paletas, metadatos de capítulos (ids c01…c20, demo)
  data/audio.ts           biblioteca de música/efectos (null = sintetizado)
  chapters/
    registry.ts           autodetecta **/<id>.chapter.ts (carga diferida)
    demo/demo.chapter.ts  capítulo de referencia con TODOS los bloques
    acto-1/c01.chapter.ts + c01/   Capítulo 01 y sus escenas a medida
    acto-1/c02.chapter.ts + c02/   Capítulo 02 (heroData/battleData = datos compartidos)
    acto-2 … acto-5/      aquí van los capítulos reales
  engine/
    PresentationEngine.tsx  navegación, teclado, HUD, overlays, guardado
    settings.ts  progress.ts  atmosphere.ts  audio.ts  fullscreen.ts  achievements.ts
  scenes/
    SceneView.tsx         layouts + revelación por pasos
    kit/                  utilidades para escenas a medida
    sceneUtils.ts
    blocks/               Text, Title, Quote, List, Stat, Timeline, Image, Video, Audio, Quiz…
  animations/presets.ts   presets GSAP (respetan prefers-reduced-motion)
  components/
    intro/  menu/  hud/  fx/ (Atmosphere Three.js + capas CSS)  ui/
public/assets/{images,videos,music,sfx,models}/   recursos (servidos tal cual)
.github/workflows/deploy.yml                      GitHub Pages
```

## Escenas a medida (componentes)

Para escenas interactivas que no encajan en los bloques estándar:

```ts
import { MiEscena, MI_ESCENA_STEPS } from './c01/MiEscena'
{ id: 'x', layout: 'free', blocks: [{ type: 'component', component: MiEscena, steps: MI_ESCENA_STEPS }] }
```

- El componente recibe `{ step, active }`; `step` es local (0…steps-1), negativo si aún no apareció. Cada ESPACIO lo incrementa.
- Kit en `src/scenes/kit/`:
  - `useStepReveal(ref, step)`: revela elementos con `data-at="n"`, `data-fx`, `data-delay` y clase `reveal-block`.
  - `usePrevStep()`: ref del paso anterior, reiniciada al desmontar (declararla antes de `useGSAP`; nombre terminado en `Ref` por el linter).
  - `deferAtmosphere(patch)`: cambia la atmósfera desde la escena sin que la pise el motor.
  - `Split` (palabras/letras), `AssetSlot` (imagen o silueta de respaldo; `focus` opcional), `Corners`.
- Para capturar teclas antes que el motor (p. ej. ESPACIO en un cuestionario), usar `window.addEventListener('keydown', fn, { capture: true })` y `e.stopPropagation()`.
- `background-clip: text` NO atraviesa hijos transformados: para texto metálico animado letra a letra usar `<Split by="char" itemClassName="text-act-metal" />`.

- Los archivos `.tsx` solo deben exportar componentes (y constantes numéricas como `X_STEPS`); los datos compartidos (objetos) van en `.ts` aparte por Fast Refresh (ver `c02/heroData.ts`).
- Para volver a una escena desde la siguiente (entra con todos los pasos ya revelados), los componentes de c02 hacen `if (from < 0 && step > 0) tl.progress(1)` para mostrar el estado final sin esperar.

### Piezas reutilizables de c03 (`acto-1/c03/`)

- `gemData.ts`: las 6 gemas (`GEMS`, `GEM_BY_ID`: colores, recipiente, poder).
- `GemIcon.tsx`: `GemIcon` (gema facetada SVG; usa `images/acto-1/c03/gema-<id>.png` si existe) y `AssetOr` (imagen/video si existe en `public/assets`, si no un respaldo vectorial).
- `GemField.tsx`: las 6 gemas en Three.js (`ring` interactivo / `drift`), controladas por un objeto mutable.
- `StoneFile.tsx`: plantilla de expediente (columna de hechos por pasos + `SimFrame` para la simulación).
- `canvasLoop.ts`: `useCanvasLoop` (Canvas 2D con DPR ≤ 1.25, pausa global, ticker de GSAP) y `makeGlow` (halos pre-renderizados).
- Canvas 2D: restablecer siempre `globalAlpha = 1` y `globalCompositeOperation` tras cada capa.
- Guardar los logros en cuanto se cumplen (no al final de una animación): si el presentador avanza, el componente se desmonta y la línea de tiempo muere.
### Piezas reutilizables de c04 (`acto-1/c04/`)

- `decisions.ts`: store persistente de las decisiones (`decisions`, `accordsSide`, colores/etiquetas de bando).
- `roster.ts`: plantel de Civil War (12 héroes con bando, habilidades, historia, motivación).
- `kit04.tsx`: `Dossier` (hechos por pasos, columna izquierda o derecha), `Portrait` (retrato opcional o monograma), `Frame`, `HydraMark`, `AvengersMark` (dos mitades animables `.js-half-a/.js-half-b`).
- Una escena puede silenciar la música (`music: null`) y la siguiente restaurarla con la ruta del tema del capítulo (la música se hereda: sin restaurarla, el silencio dura hasta el final, como pasaba en c06 y c11); `audio.playClip` reproduce una pieza opcional solo si existe. `musicLevel` (0–1, por defecto 1) en la escena que declara `music` baja esa atmósfera (× `MUSIC_LEVEL`); las escenas que la heredan conservan el nivel y, si una escena cambia solo el nivel de la misma pista, hay fundido sin reiniciarla. `sceneUtils.musicSceneAt(chapter, i)` devuelve `{ music, level }` (lo usa el motor al avanzar, retroceder y reanudar); `musicAt` sigue disponible.
- Los controles interactivos deben quedar por encima de ~10cqh del borde inferior: la barra del HUD intercepta los clics.
- Para pasar por `transform` en GSAP, usar píxeles calculados (no `cqw/cqh`).

### Piezas reutilizables de c05 (`acto-1/c05/`)

- `cast.ts`: elenco con su destino narrativo tras el chasquido (`vanished` / `survivor` / `dead-before`), `GEM_ORDER` (orden en que Thanos consigue las gemas) y `gemsUpTo(n)`.
- `kit05.tsx`: `ThanosGauntlet` (guantelete con `gems` y `fresh` para animar la gema nueva), `CastCard`, `Beat`.
- La geometría del guantelete vive en `c03/gauntletData.ts`; `c03/Gauntlet.tsx` exporta `GoldDefs`, `LightDefs` y `GauntletArt`.
- Escenas lentas (Vormir, derrota, poscréditos, transición): cada paso completa (`progress(1)`) la línea de tiempo del paso anterior para que no se superpongan si el presentador avanza rápido.
- Un componente con `className` posicional (`absolute…`) no debe añadir además `relative` en su raíz: Tailwind resuelve el conflicto a favor de `relative` y el elemento se descoloca.

### Piezas reutilizables de c06 (`acto-1/c06/`)

- `useSteps.ts`: `useSteps(root, step, build)` — una línea de tiempo por paso con `reached(n)`, completa la anterior si se avanza rápido y salta al final al volver a la escena. Ambos saltos van dentro de `audio.quietly` (sin efectos de sonido), así que no hace falta comprobar `instant` antes de un `sfxXX()`. Sustituye el patrón manual de c05.
- `kit06.tsx`: `Narration` (texto por pasos, tono normal o íntimo), `HeistCounter` (gemas recuperadas x/6), `VideoSlot` (botón «Ver la escena»: copia local o reproductor oficial de YouTube con id verificado del catálogo; no aparece si no hay ninguno), `Vitals` (línea de constantes vitales).
- `story.ts`: store `doomsday:c06` (`markLokiBranch()`), `HEIST` (gemas por misión), `NOT_RESTORED`, y estadísticas reales del Acto I: `collectScores`, `discoveredCharacters`, `earnedAchievements`.
- `Endgame.tsx` exporta `StarkGauntlet` (el mismo guantelete de c03 tintado plata/rojo).
- `engine/progress.ts`: `saveScore(id, score, max)` guarda la mejor puntuación de cada evaluación en `progress.scores` (c03, c05 y c06 lo usan).

### Piezas reutilizables de c07 (`acto-2/c07/`)

- `chapters/shared/Evaluation.tsx`: motor de evaluación por actividades (ordenar / asignar / test) compartido por c06 y c07; props `activities`, `scoreId`, `kicker`, `accent`, `onDone`.
- `theme07.ts`: colores y paletas del Acto II (`AMBER`, `SCARLET`, `CAP`, `HAWK`, `PAL.*`).
- `kit07.tsx`: `Interference` (barras de interferencia temporal al entrar a la escena), `Face` (retrato opcional `images/acto-2/c07/cast/<id>.jpg` o monograma), `Crt` (televisión antigua con líneas CRT y relación de aspecto variable), `Tag` (Hecho del MCU / Simulación educativa), `Head`.
- `data07.ts`: `PEOPLE`, `NEW_GEN` (expedientes de la escena 21) y el store `refs` (`doomsday:c07`: `noWayHome`, `theMarvels`, `madness`, `thunderbolts`, `newHeroes`).
- `Wanda.tsx` exporta `Living`, `Couple`, `Noise` (decorado de comedia); `Westview.tsx` exporta `Glyph` (símbolos decorativos deterministas); `Shield.tsx` exporta `ShieldArt`.
- Fuentes de época en Tailwind v4: `font-[family-name:Georgia]` (con el prefijo `family-name:`; sin él, Tailwind lo interpreta como peso).

### Identidad TVA reutilizable (`chapters/shared/tva/`) y piezas de c08

- `tvaTheme.ts`: colores `TVA` (naranja, ámbar, marrón, papel, rojo de poda…), colores de personajes (`LOKI_GREEN`, `SYLVIE`, `MOBIUS`, `HWR`, `ALIOTH`), paletas `TVA_PAL.*` y `SOURCE_LABEL`.
- `TvaKit.tsx`: `TvaScreen` (monitor CRT de plástico marrón), `TvaHead` (código monoespaciado + título), `Source` (Hecho de la serie · Relato de un personaje · Versión oficial de la TVA · Simulación educativa), `TvaStamp`, `TypeText` (terminal letra a letra), `Gauge` (aguja con umbral rojo), `Readout`, `TimeDoor` (puerta naranja), `Portrait` (retrato opcional `images/acto-2/c08/cast/<id>.jpg`), `Folder` (expediente en papel), `TvaEmblem` (emblema propio, no el oficial), `TvaOffice` (fondo de oficina), `MissMinutesSlot` (reloj provisional → `images/acto-2/c08/miss-minutes.png`) y `TimeFlow` (lienzo de líneas temporales).
- `timeline.ts`: motor Canvas 2D de líneas temporales con modelo mutable (`createFlow`, `sprout`, `prune`, `setFlow`, `clearFlow`, `pickBranch`): Sagrada Línea trenzada, ramas que crecen, variantes, podas con chispas, brotes automáticos podados y cursor. Probado con 380 ramas a ~58 FPS.
- Fuente monoespaciada: IBM Plex Mono (`font-mono`), cargada en `index.html`. Animaciones CSS `tva-flicker`, `tva-door`, `tva-scan`, `tva-fade` en `index.css`.
- `acto-2/c08/data08.ts`: store `tvaFile` (`doomsday:c08`: `decision`, `aliothSavedAt`, `sim`, `certifiedAt`, `examScore`, `season2At`), `CAST`, `IDENTITIES`, `VOID_LOKIS`, `MEMORIES`, `CASE_FILES`. `kit08.tsx`: siluetas SVG (`HornedFigure`, `Minuteman`, `Person`) y `Sphere`.
- `Evaluation` ahora llama a `onDone(score, max)` con la puntuación real del intento (c08 la usa para el certificado).
- **GSAP + SVG:** al escalar elementos SVG con `transformOrigin`/`svgOrigin`, añadir `smoothOrigin: false`; si no, GSAP puede dejar una traslación residual (las esferas aparecían desplazadas). Para halos circulares es más seguro animar `attr: { r }`.

### Multiverso reutilizable (`chapters/shared/multiverse/`)

- `mvTheme.ts`: colores `MV` y paletas `MV_PAL` (spider, mystic, cosmic, scarlet, e838, incursion, star, dark).
- `Portals.tsx`: `MysticCircle` (círculo de hechizo con `instability` 0–1), `SparkPortal` (portal dorado), `StarPortal` (portal estrella) y `PortalWipe` (transición de entrada por portal; `star` para la variante estrella).
- `RealityTravel.tsx` + `realms.ts`: viaje entre realidades en Canvas 2D con velocidad manual (`MOM_REALMS`). Acepta otras realidades.
- `incursion.ts`: modelo educativo (`IncursionCtl`, `PHASES`, `phaseOf`, `stabilityOf`; números ficticios). `IncursionView.tsx`: escena Three.js con renderer propio (DPR ≤ 1.25, se libera al desmontar; ~57 FPS). `IncursionSimulator.tsx`: simulador completo listo para Secret Wars.
- `threats.ts` + `ThreatArchive.tsx`: archivo de amenazas multiversales; en capítulos posteriores basta con `<ThreatArchive />` y añadir conceptos a `CONCEPTS`.
- `tvaTheme.ts` añade las etiquetas `film` (Hecho de la película) y `theory` (Hipótesis · no confirmado).
- `acto-2/c09/data09.ts`: store `c09` (`nwhEnd`, `cleaAt`, `archiveAt`, `labDone`), `CAST` (retratos en `images/acto-2/c09/cast/`), `SAGAS`, `VILLAINS`, `PETERS`, `ILLUMINATI`.
### Loki reutilizable (`chapters/shared/loki/`) y piezas de c10

- `MultiverseTree.tsx` + `treeModel.ts`: **árbol multiversal** Three.js (pieza visual principal para el resto de la presentación). Control mutable `TreeCtl` (`growth`, `zoom`, `glow`, `throne`, `autoRotate`; `createTreeCtl`, `setTree`), tronco trenzado, copa recursiva, raíces, trono con Loki, polvo cósmico, marcadores educativos (`markers`, `selected`, `onSelect`, raycast), giro arrastrando, zoom con rueda/botones (6–42), "Restablecer cámara". Alternativa Canvas 2D si no hay WebGL. Renderer propio (DPR ≤ 1.25), se pausa con `settings.paused`, `document.hidden` o fuera de vista (IntersectionObserver) y libera todo al desmontar. ~58 FPS.
- `TemporalLoom.tsx` + `loomModel.ts`: Telar Temporal Three.js (`LoomCtl`: `load`, `threads`, `mode` normal/failsafe/dying/green, `burst`, `spin`), alternativa SVG. El modelo incluye la simulación educativa de capacidad (`createSim`, `stepSim`, `generate`, `expand`, `installMultiplier`; números ficticios). `LoomSimulator.tsx`: simulador completo con gráfica y alertas.
- `TimeSlipping.tsx` + `eras.ts`: deslizamiento temporal entre pasado/presente/futuro del mismo pasillo de la TVA.
- `webgl.ts`: `webglAvailable()` (cacheado).
- `Citadel.tsx` de c08 exporta `CitadelArt`; `threats.ts` añade `CONCEPTS_LOKI2` (deslizamiento, Telar, árbol) para `ThreatArchive`.
- `acto-2/c10/data10.ts`: store `c10` (`reflection`, `reflectAt`, `treeAt`, `quantumAt`, `wadeAt`; `markOnce`), `EMERALD`, `GOLD`, paletas `PAL10.*`, `CAST` (retratos en `images/acto-2/c10/cast/`), `LIVES`, `EVOLUTION`.

### Estabilidad temporal y Time Ripper (`chapters/shared/anchor/`) y piezas de c11

- `stability.ts` + `StabilitySimulator.tsx`: modelo educativo de ser ancla (`StabilityCtl`: `stability`, `anchor`, `ripper`, `preserved`, `years`, `speed`; `createStability`, `setStability`, `stepStability`, `phaseOf`; números ficticios) y simulador Canvas 2D (línea trenzada que se deshilacha; `ctl` opcional para guiarlo por pasos, `controls`, `allowRipper`). No compartir un mismo `ctl` entre dos simuladores (cada uno avanza el modelo).
- `TimeRipper.tsx` + `ripperTheme.ts`: máquina por capas en CSS 3D (`power`, `exploded`, `mode` idle/active/overload/broken; se inclina con el puntero). Diseño conceptual propio.
- `MultiverseTree` acepta `danger` 0–1 en `TreeCtl` (ramas que tiemblan y viran al rojo; también en la alternativa 2D).
- `threats.ts` añade `CONCEPTS_C11` (poda, ser ancla, Time Ripper) y `conceptsById(ids)` para componer archivos a medida.
- `Source` (TvaKit) ya no se parte en dos líneas dentro de contenedores flex.
- `acto-2/c11/data11.ts`: store `c11` (`johnnyAt`, `wolverinesSeen`, `wolverinePick`, `dwellersSeen`, `resistanceSeen`, `deadpoolsSeen`, `evidence`, `preservedAt`, `actDoneAt`), paletas `PAL11.*`, `CAST` (retratos en `images/acto-2/c11/cast/`), `POSTERS`, `MEDIA`, `sfx11()` (efectos opcionales en `sfx/c11/` con respaldo sintetizado). `kit11.tsx`: `DpNote` (intervención de Deadpool con etiqueta "humor original"), `DpMask`, `WolverineMask`, `Claws`, `Poster`, `Letterbox`, `Head11`.
- `acto-2/c11/act2.ts`: estadísticas reales del Acto II (capítulos, personajes, variantes, puntuaciones, decisiones).

- Al generar código con Python/sed, cuidado con `\b`: puede acabar como un carácter de retroceso invisible dentro de una expresión regular.

- Verificación en navegador: el Chrome headless con SwiftShader va a ~3 FPS y GSAP parece congelado; lanzar con `--enable-gpu --ignore-gpu-blocklist --use-angle=d3d11`.

### Anillos, señal y héroes reutilizables (`chapters/shared/rings/`, `chapters/shared/heroes/`) y piezas de c12

- `rings/ringsModel.ts`: control mutable `RingsCtl` (`mode` arms/orbit/defense/offense, `spin`, `orbit`, `warm` 0 azul → 1 dorado, `power`, `pulse` = contador de ondas; `createRingsCtl`, `setRings`), `RING_MODES` (textos), `ringTarget(i, mode, t, orbit)` y `ringColor(warm)`. También `RadarCtl`/`createRadarCtl` (`range` 0–1, `boost`). Las formaciones son simulación educativa, no modos oficiales.
- `rings/TenRings.tsx`: diez anillos metálicos en Three.js (renderer propio DPR ≤ 1.25, pausa fuera de vista / P / pestaña oculta, libera todo al desmontar; arrastrar = girar; silueta opcional del portador con `bearer`). Alternativa Canvas 2D sin WebGL. ~59 FPS.
- `rings/SignalRadar.tsx`: radar Canvas 2D de la señal de los anillos (barrido, pulsos hacia un destino **desconocido** marcado con «?»). Nunca identifica el destino.
- `heroes/compare.ts` + `CompareBoard.tsx`: comparación interactiva genérica (`items: CompareItem[]`, `rows`, `cols`; con más elementos que columnas aparecen pestañas y el nuevo sustituye al más antiguo; tocar una fila la resalta; `compact`).
- `heroes/HeroArchive.tsx`: archivo de expedientes (`HeroFile`: identidad, poderes, equipamiento, historia, última situación, misterios) con retratos opcionales `<dir>/<id>.jpg`, modo «Comparar» y `badge(id)` para marcar expedientes.
- `acto-3/c12/useBeats.ts`: `useBeats(root, step, extra?)` sobre `useSteps`: en cada paso `n` revela los elementos `.js-s<n>` (que empiezan `invisible`). **No** poner `js-s<n>` en elementos posicionados con `translate` (Tailwind `-translate-x-1/2`) ni en `<g>` SVG con `transform`: GSAP sobrescribe la traslación. Envolverlos.
- `acto-3/c12/data12.ts`: store `c12` (`doomsday:c12`: `files` expedientes de reclutamiento, `ringModes`, `signalAt`, `councilAt`, `links` del tablero, `team`/`teamAt` equipo ideal de Fio (máx. 6), `leaderAt`, `doneAt`; helpers `addTo12`, `markOnce12`, `toggleTeam`, `clearTeam`), colores y paletas `PAL12.*`, `CAST` (retratos en `images/acto-3/c12/cast/`), `RECRUITS` (9 candidatos), `POSTERS`, `MEDIA`, `sfx12()` (efectos opcionales en `sfx/c12/`).
- `acto-3/c12/kit12.tsx`: `Head12`, `Face` (retrato con marco plateado), `Panel`, `Fact` (hecho + `Source`), `Caveat` (aclaración), `RecruitTicker` (indicador de la interfaz de reclutamiento; con `add` añade expedientes al store), `RingsSvg`, `ShieldIcon` (icono propio), `Figure`. `content12.ts`: comparaciones (`MJOLNIR_*`, `KANG_*`, `WINGS_*`, `METAL_*`, `HULK_*`) y `HERO_FILES`. `board12.ts`: tablero de la conspiración.
- CSS: `c12-spin`, `c12-pulse` (desactivadas con movimiento reducido).

### Océano reutilizable (`chapters/shared/ocean/`), `LoreArchive` y piezas de c13

- `ocean/oceanModel.ts`: controles mutables `OceanCtl` (`zone`, `reveal` 0–1 descenso desde la superficie, `light`; `createOceanCtl`, `setOcean`, `OCEAN_ZONES` conceptuales), `SonarCtl` (`contacts`, `unknown`) y `WaterCtl` (`light`, `sink`, `figures`).
- `ocean/OceanCity.tsx`: ciudad submarina Three.js (arquitectura escalonada de inspiración mesoamericana, rayos de luz, partículas, bancos de peces con `InstancedMesh`, cristales de vibranium, niebla). Renderer propio DPR ≤ 1.25, pausa fuera de vista / P / pestaña oculta, libera todo al desmontar; alternativa 2D con `WaterLayer`. ~58 FPS.
- `ocean/WaterLayer.tsx` (Canvas 2D: degradado de profundidad, rayos, partículas, peces y siluetas) y `ocean/Sonar.tsx` (barrido con contactos desconocidos).
- `heroes/LoreArchive.tsx` + `LoreEntry` en `compare.ts`: archivo de fichas genéricas agrupadas por categoría, con campo `highlight` para conexiones entre capítulos.
- `acto-3/c12/kit12.tsx`: `Face` acepta `dir` (carpeta de retratos). `Caveat` ya aplica su `className` (antes lo ignoraba).
- `acto-3/c13/data13.ts`: store `c13` (`doomsday:c13`: `wakandaSeen`, `talokanSeen`, `namorMutantAt`, `ririAt`, `agree`, `labDone`, `choice`/`choiceAt`, `classifiedAt`, `doneAt`), paletas `PAL13.*`, `CAST13` (retratos en `images/acto-3/c13/cast/`), `MEDIA13`, `sfx13()`. `kit13.tsx`: `Face13`, `PantherMark` (icono propio), `Holo`, `Stance` (postura de reflexión sin puntos). `content13.ts`: líneas temporales, puntos de Wakanda, zonas de Talokan, comparaciones, expedientes y `LORE`.
- Tailwind v4: `scale-x-0` y `-translate-*` usan las propiedades CSS `scale`/`translate`, que se suman al `transform` de GSAP. Para animar escala con GSAP, poner el estado inicial en `style={{ transform: 'scaleX(0)' }}`, no en una clase.

### Sentry y ciudad en sombras (`chapters/shared/sentry/`, `shared/city/`) y piezas de c14

- `sentry/sentryModel.ts`: `Facet` (`bob` | `sentry` | `void`), `FACETS` (paleta, partículas, halo y expediente de cada faceta) y `FACET_ORDER`. Son facetas del mismo individuo, no variantes.
- `sentry/SentryFacets.tsx`: lienzo Canvas 2D controlado por `facet` (interpola fondo, halo dorado, sombras que ondulan, partículas, figura que flota o se oscurece; `figure` opcional). Reutilizable para consultar el estado de Bob más adelante.
- `acto-1/c02/cityMap.ts`: `drawCity(g, { tactical })` y `THETA`, extraídos de `BattleMap` (mismo resultado en c02).
- `city/ShadowCity.tsx`: Manhattan del c02 con una oscuridad de borde irregular (`ShadowCtl.shadow` 0–1, centro opcional): se apagan las luces y las personas quedan como sombras; al bajar `shadow`, todo vuelve. La ciudad se cachea en un lienzo auxiliar.
- `acto-3/c14/data14.ts`: store `c14` (`doomsday:c14`: `filesSeen`, `escapeAt`, `facetsSeen`, `roomsSeen`, `towerSeen`, `teamView`/`teamViewAt`, `shipAt`, `actDoneAt`), paletas `PAL14.*`, `CAST14` (retratos en `images/acto-3/c14/cast/`), `TEAM_IDS`, `MEDIA14`, `sfx14()`. `kit14.tsx`: `Face14`, `Dossier`, `Redacted`, `FourMark` (símbolo «4» propio). `content14.ts`: expedientes, habilidades, red de Valentina, comparaciones, habitaciones, Watchtower y `ACT3_EVENTS`. `act3.ts`: estadísticas reales del Acto III.
- `Stance` (kit13) se reutiliza para opiniones personales sin puntuación.

### Cerebro reutilizable (`chapters/shared/cerebro/`) y piezas de c15

- `cerebro/cerebroModel.ts`: `CerebroTarget` (`id`, `name`, `tag`, `color`, `lat`, `lon` decorativas), `spreadTargets(items, seed)` (reparto determinista por la esfera), `onSphere`, `rotate`, `angDiff`, `IDENTIFY_TIME`.
- `cerebro/CerebroScanner.tsx`: cámara esférica de Cerebro en Canvas 2D con proyección 3D propia (sin segundo WebGL): retícula, ondas de detección, partículas azules, meridiano de barrido que detecta e identifica señales, Charles en la plataforma central, contador real, Pausar/Escanear, Reiniciar, arrastrar = girar. Props: `targets`, `initial` (ids ya identificados), `revealAll` (modo selector: todas identificadas), `selected`, `onSelect`, `onDiscover`, `onReset`, `autoStart`, `operator` («Operadora Fio»), `controls`. ~60 FPS.
- `tva/tvaTheme.ts`: nuevas etiquetas de `Source`: `fox` (Continuidad Fox), `mcu` (Hecho del MCU), `comic` (Referencia de los cómics), `interp` (Interpretación · simplificación), `cast` (Confirmado oficialmente).
- `acto-4/c15/data15.ts`: store `c15` (`doomsday:c15`: `typesAt`, `charlesSeen`, `view`/`viewAt` reflexión de Fio, `roomsSeen`, `cerebroFound`, `beastLinkAt`, `mystiqueFileAt`, `gambitAt`, `othersSeen`, `sentinelsSeen`, `monicaAt`, `realitiesSeen`, `doomsdayFiles`/`doomsdayAt` (7 X-Men confirmados, para c20), `doneAt`), paletas `PAL15.*`, `CAST15` (retratos en `images/acto-4/c15/cast/`), `CONFIRMED_IDS`, `MEDIA15`, `sfx15()`, `GRID_BG`. `content15.ts`: textos con procedencia (`Fact15`), `CLASSIFY`/`KINDS` (tipos de héroe), `TRILOGY`, `SENTINELS`, `DOFP_SYNC`, `TIME_RULES15`, `RECAST`, `REALITIES`, `DOOMSDAY_XMEN`, `OTHER_XMEN`.
- `acto-4/c15/kit15.tsx`: `XMark` (símbolo X propio o `simbolo-x.png`), `Face15`, `Helix` (hélice genética), `Confirmed` (insignia de reparto confirmado), `XPanel`, `FactList` (hechos con `Source` e `itemClass` para revelar por pasos). `sims15.tsx` + `shapes15.ts`: `BeamLab` (rayos de Cíclope), `MorphCanvas` (siluetas de partículas), `TeleportStage` (Nightcrawler), `PhoenixBird` (`form` 0–1), `samplePoints` (muestrea siluetas dibujadas). `Founders15.tsx` incluye `TelepathyWaves` y `MagnetField` (locales).
- CSS: `c15-float` (cartas flotantes, usa la propiedad `translate`) y `c15-charge`; desactivadas con movimiento reducido.

### Puentes planetarios (`chapters/shared/bridges/`), archivo de realidades (`shared/multiverse/`) y piezas de c16

- `bridges/bridgeModel.ts`: modelo **mutable** de la red (`BridgeCtl`: `sites`, `run` (estado `off|charging|online|lost` + `charge`), `yaw`, `autoRotate`, `orbit` 0–1, `interference` 0–1, `transfer` 0–1, `selected`, `keep` (instalación que nunca se pierde), `chargeRate`). `BRIDGE_SITES` (8 instalaciones conceptuales), `createBridgeCtl(sites, patch, onlineIds)`, `patchBridge` (cambiar el control desde la interfaz sin mutar props), `activateSite`, `setOnline`, `loseSite`, `resetSites`, `stepBridge`, `countOf`, `networkEnergy`, `networkStability`, `phaseOf`/`PHASE_LABEL`; geometría `onSphere`, `rotate`, `slerp`, `landPoints`, `isLand`, `flatLand` (mapa plano del mismo planeta ilustrativo). Valores ficticios.
- `bridges/PlanetaryBridgeSimulator.tsx`: globo proyectado en Canvas 2D (sin segundo WebGL): arcos entre instalaciones, pulsos, banda de interferencia, anillo y destello de traslado, lista de instalaciones, medidores y botones (Activar instalación / Activar todas / Vista orbital / Simular traslado). Props: `ctl`, `interactive`, `controls`, `allowTransfer`, `onActivate`, `onSelect`, `onTransfer`, `tag`. Las escenas animan el control con GSAP (`gsap.to(ctl, { transfer: 1 })`).
- `multiverse/realityData.ts`: `RealityEntry`, `RealityLink`, `LinkStatus` (`confirmed`/`pending`), `LINK_LABEL`, `REALITY_ARCHIVE` (616, 828, 10005, 838, realidad de The Marvels; personajes, acontecimientos, conexiones con procedencia), `uniqueLinks`. (No llamarlo `realityArchive.ts`: choca con `RealityArchive.tsx` en Windows.)
- `multiverse/RealityArchive.tsx`: `RealityMap` (nodos + enlaces sólidos/discontinuos con etiqueta «Confirmada/Pendiente»; props `entries`, `selected`, `onSelect`, `seen`, `showLabels`, `focus`) y `RealityArchive` (mapa + ficha con pestañas Personajes / Acontecimientos / Conexiones). Props: `entries`, `initial`, `seen`, `onOpen`, `accent`. Para reabrir en c20.
- `acto-4/c16/data16.ts`: store `c16` (`doomsday:c16`: `labSeen`, `fieldsSeen`, `bondsSeen`, `zonesSeen`, `scaleSeen`, `legsSeen`, `bridgesOn`, `bridgeSimAt`, `bridgeFailAt`, `signalsRead`, `contribSeen`, `franklinFileAt` (expediente para c17/c19/c20), `doomAt`, `linkAt` (conexión 828/616 pendiente), `filesSeen`, `realitiesSeen`, `doneAt`, `actDoneAt`), helpers `addTo16`, `markOnce16`; colores retro (`SKY`, `CREAM`, `ORANGE`, `FF`…, `DOOM`), paletas `PAL16.*`, `CAST16` (retratos en `images/acto-4/c16/cast/`), `MEDIA16`, `sfx16()`, `BLUEPRINT_BG`. `content16.ts`: textos con procedencia (`Fact16`) y `ARCHIVE16` (fichas `LoreArchive`). `act4.ts`: estadísticas reales del Acto IV.
- `acto-4/c16/kit16.tsx`: `Head16`, `RetroPanel`, `RetroTv`, `Figure16` (siluetas genéricas con poses), `Face16`, `Colossus` (gigante abstracto por capas `.js-g-*`), `Herbie`, `MetalMask`, `Dial`, `Stars`, `RetroShip`, `RetroCity`, `SilverBoard`, `WarmFrame`, `Official` (imagen oficial si existe).
- CSS: `c16-flicker`, `c16-bob`, `c16-drift`, `c16-shake`, `c16-ping`, `c16-walk`, `c16-scan`, `c16-glowpulse`, `c16-float`; desactivadas con movimiento reducido. Bucles infinitos con CSS, no con GSAP dentro de un paso.

### Doctor Doom reutilizable (`chapters/shared/doom/`) y piezas de c17

- `doom/originTags.ts` + `doom/OriginTag.tsx`: etiquetas visibles de procedencia del Acto V (`OriginKind`: `mcu` MCU confirmado, `comic` Historia de los cómics, `films` Adaptaciones cinematográficas anteriores, `interp` Interpretación, `theory` Teoría no confirmada, `concept` Representación conceptual; desde c18 también `promo` Material promocional oficial, `directors` Declaraciones de los directores, `writers` Declaraciones de los guionistas, `hypo` Reconstrucción hipotética, `sim` Simulación educativa; desde c19 `parallel` Paralelismo narrativo). `ORIGIN_TAG[kind]` da etiqueta, forma corta y color. Usar en lugar de `Source` cuando haya que separar cómics y MCU.
- `doom/DoomFigure.tsx`: `DoomMask` (máscara metálica propia; props `heat` 0–1 para la forja, `eyes`, `glow`) y `DoomFigure` (armadura por capas, viewBox 200×400: `.js-d-sil`, `.js-d-armor`, `.js-d-gaunt`, `.js-d-cape`, `.js-d-mask`, `.js-d-energy`/`.js-d-core`, `.js-d-tech`, `.js-d-field`; props `highlight` (parte resaltada), `field` (campo defensivo), `build` (capas `invisible` para construirla con GSAP), `glow`, `cape` (colores `[arriba, abajo, capucha, trazo]`; por defecto verde; c18 usa capa blanca como referencia de los cómics)). Diseños originales, sin rostro.
- `doom/armorModel.ts`: `ARMOR_PARTS` (máscara, guanteletes, armadura, sistemas defensivos, energía, capa, tecnología integrada) con capacidades generales de los cómics y posición del marcador (`at`, en el viewBox de `DoomFigure`). Sin estadísticas.
- `doom/DoomArmorInspector.tsx`: **DoomArmorInspector** (figura + marcadores + lista + ficha). Props: `parts`, `art` (ilustración autorizada opcional vía `AssetOr`; si se usa, ajustar `parts[].at`), `onPick`, `accent`, `initial`.
- `doom/doomFile.ts` + `doom/DoomArchive.tsx`: **DoomArchive**, expediente imperial con 13 secciones (`DOOM_FILE`: `comic`, `mcu`, `films`, `open`) y conmutador CÓMICS / MCU siempre visible. Props: `entries`, `onOpen`, `onMode`, `accent`. **Reabrir en c19 (Secret Wars) y c20**; si Marvel confirma información nueva, editar solo `mcu`/`open` citando la fuente.
- `acto-5/c17/data17.ts`: store `c17` (`doomsday:c17`: `zonesSeen`, `traitsSeen`, `ruleSeen`, `partsSeen`, `fusionAt`, `botsSeen`, `techSeen`, `rivalSeen`, `view`/`viewAt` (opinión de Fio sobre libertad y seguridad: `no`/`depende`/`si`/`nose`), `filmsSeen`, `theoriesSeen`, `franklinSeen`, `doomFileAt` (expediente guardado para c19/c20), `archiveSeen`, `doneAt`), helpers `addTo17`, `markOnce17`, `setView17`; colores (`EMERALD`, `SILVER`, `MYSTIC`, `SCIENCE`, `HELL`…), paletas `PAL17.*`, `IMPERIAL_BG`, `MEDIA17`, `sfx17()`. `content17.ts`: textos (rasgos, zonas de Latveria, gobierno, Doombots, tecnologías temporales, rivalidad, Thanos/Kang/Doom, adaptaciones, teorías, análisis de Franklin).
- `acto-5/c17/kit17.tsx`: `Head17` (encabezado con etiquetas), `Imperial` (panel imperial), `Line17`, `Note17`, `Castle` (paisaje de Latveria), `Sigil` (círculo místico con glifos inventados), `ComicFrame` (viñeta con trama o imagen autorizada), `TimePlatform`, `Helm` (casco genérico), `Motes` (partículas Canvas 2D `dust`/`embers`/`snow`/`energy`), `NamePlate`.
- CSS: `c17-spin`, `c17-spin-rev`, `c17-float`, `c17-flicker`, `c17-pulse`, `c17-scan`; desactivadas con movimiento reducido.

### Legado de Steve (`chapters/shared/legacy/`), colapso multiversal y piezas de c18

- `legacy/returnMap.ts` + `legacy/InfinityStoneReturnMap.tsx`: **InfinityStoneReturnMap**, mapa temporal conceptual de los destinos de la última misión de Steve (`RETURN_DESTINATIONS`: Nueva York 2012, Asgard 2013, Morag 2014, Vormir 2014, Lehigh 1970; cada objeto con `where`/`who`/`why`/`event`). Portales CSS, ficha por objeto (gemas con `GemIcon`, Mjolnir propio) y aviso permanente: reconstruye **objetivos**, sin orden ni ruta. Props: `destinations`, `onPick(destId, objId)`, `accent`.
- `legacy/steveTimelines.ts` + `legacy/SteveTimelineComparison.tsx`: **SteveTimelineComparison**, dos interpretaciones públicas del final de Endgame (`INTERPRETATIONS`: A directores / B guionistas, con fuente), solo una activa a la vez; carriles SVG con acontecimientos inspeccionables, versiones de Steve (`STEVE_VERSIONS`) y tabla frente a las reglas de Endgame/Loki (`TIMELINE_RULES`). Props: `interpretations`, `onInterp`, `onEvent`.
- `multiverse/collapseModel.ts` + `multiverse/MultiverseCollapseSimulator.tsx`: **MultiverseCollapseSimulator**, red de universos Canvas 2D (estados `stable`/`warning`/`colliding`/`lost`, enlaces de energía, fragmentos). Modelo mutable con RNG con semilla: `createCollapse({count, seed, aspect})`, `triggerSingle`, `triggerChain(m, seeds)`, `resetCollapse`, `stepCollapse`, `statsOf`. Props: `model` (externo, para controlarlo con GSAP/pasos), `controls`, `compact`, `onRun`. Valores ficticios rotulados como simulación.
- `acto-5/c18/data18.ts`: store `c18` (`doomsday:c18`: `lifeSeen`, `memoriesSeen`, `stonesSeen`, `interpSeen`, `eventsSeen`, `questionsSeen`, `collapseRuns`, `doomBruceAt` (para c20), `boardSeen`, `conceptsSeen`, `legacyFilesAt` (expedientes Steve/Sam para c20), `doneAt`), helpers `addTo18`, `addInterp18`, `markOnce18`, `countRun18`; colores (`NAVY`, `CAP_RED`, `WARM`, `SEPIA`, `TEMPORAL`, `DOOM_GREEN`…), paletas `PAL18.*` (de los años 40 a la TVA y Doom), `FORTIES_BG`, `TEMPORAL_BG`, `MEDIA18`, `sfx18()`. `content18.ts`: textos con procedencia (vida de Steve, recuerdos de Peggy, teaser, Encore, preguntas de Loki, tablero de 10 acontecimientos sin causalidad, conceptos rama/Nexus/incursión, expedientes Steve/Sam).
- `acto-5/c18/kit18.tsx`: `Head18` (tonos `warm`/`tva`/`doom`/`cool`), `Panel18`, `Photo`/`PhotoFigure` (foto de época con respaldo sepia), `Grain` (grano de película feTurbulence), `Clock`, `House` (`.js-window`, `.js-door`), `QuantumPad` (`.js-q-ring`, `.js-q-beam`), `Briefcase` (`.js-gem`), `Bench`, `FortiesStripes`.
- CSS: `c18-hand` (agujas del reloj, `--spin`); desactivada con movimiento reducido.

### Battleworld, reconstrucción y piezas de c19

- `battleworld/battleworldModel.ts` + `battleworld/BattleworldExplorer.tsx`: **BattleworldExplorer**, planeta Battleworld. `DOMAINS` (orden de construcción: Doomstadt capital, Manhattan, Technopolis, Bar Sinister, Greenland, Weirdworld, Doomgard, Isla de Agamotto, el Escudo `kind: 'border'` y las Tierras Muertas `outside`; cada uno con `lon`/`lat`, color, patrón y textos `what`/`who`/`role`), `regionMap()` (Voronoi con distorsión, cacheado; franja del Escudo entre −55° y −47°), `domainAtUV`, `paintMap(canvas, built, selected)` y `dirOf(lon, lat)` (coincide con las UV de `SphereGeometry`). Vista 3D (Three.js: textura Canvas, atmósfera fresnel, arrastrar = órbita, rueda = zoom, clic = raycast al dominio, etiquetas proyectadas; DPR ≤ 1,25, pausa fuera de vista / en pausa / pestaña oculta, libera todo al desmontar) y alternativa SVG automática sin WebGL o con el botón «Vista plana (ligera)». Props: `built` (n.º de dominios visibles, construcción progresiva), `selected`, `onSelect`, `controls`, `panel`, `autoRotate`, `mode` (`'3d'`/`'svg'`). Rótulo permanente «Mapa conceptual simplificado».
- `cosmos/reconstructionModel.ts` + `cosmos/MultiverseReconstruction.tsx`: **MultiverseReconstruction**, Canvas 2D con 1100 partículas (500 con movimiento reducido) que pasan por `STAGES` (partículas → materia → estrellas → planetas → galaxias → nuevos universos, burbujas de colores `UNIVERSE_COLORS`). Modelo mutable: `createRecon(count, seed)`, `setStage`, `stepRecon`, `settleRecon`. Props: `stage`, `onStage`, `controls` (botones «Activar la etapa siguiente» / «Volver a empezar»), `model`. Etiquetas cómics + simulación.
- `acto-5/c19/data19.ts`: store `c19` (`doomsday:c19`: `seen` por escena, `dilemma` + `dilemmaAt` (opinión de Fio), `fragmentsBuilt`, `reconStage`, `mysteriesAt` (para c20), `doneAt`), helpers `see19`, `setDilemma19`, `addFragment19`, `setRecon19`, `markOnce19`; colores por etapa (cómic clásico `POP_*`/`PAPER`/`INK19`, colapso `RIFT_RED`/`RIFT_VIOLET`/`VOID19`, Battleworld `GOLD19`/`IVORY19`/`SILVER19`, renacimiento `COSMIC`/`STAR`), paletas `PAL19.*`, fondos `COMIC_BG`/`RIFT_BG`/`IMPERIAL19_BG`/`COSMOS_BG`, `MEDIA19`, `sfx19()`. `content19.ts`: `CAST19` (versiones de los cómics) y todos los textos con procedencia.
- `acto-5/c19/kit19.tsx`: `Head19`/`Panel19` (tonos por etapa `Stage19`), `Burst` (onomatopeya de cómic), `CosmicPresence` (Beyonder abstracto), `Monoliths` (`.js-mono`), `MoleculeField` (Canvas 2D, formas `scatter`/`lattice`/`sphere`/`helix`), `Throne`, `Hammer`, `Raft`, `Cracks` (`.js-crack`), `Mono19`.

### Informe final (`chapters/shared/doomsday/`), navegación desde escenas y piezas de c20

- `rosterData.ts`: **fuente única** de personajes (`ROSTER`, 41 entradas `RosterEntry`: `groups`, `universe`, `abilities`, `status` confirmed/important/unconfirmed, `source`, `date`, `chapter`, `situation`, `portrait {dir, file}` reutilizando las carpetas de reparto de capítulos anteriores), `ROSTER_BY_ID`, `byGroup`, etiquetas `GROUP_LABEL`/`ABILITY_LABEL`/`STATUS_LABEL`. `rosterView.ts`: `universeKey`, `chapterTag`, `CHAPTER_TITLE`.
- `DoomsdayRoster.tsx`: **DoomsdayRoster** (`entries`, `group`, `filters`, `initial`, `onOpen`, `accent`, `cols`; filtros por agrupación, universo, habilidad y estado + panel de detalle), `RosterFace`, `RosterDetail`.
- `DoomsdayCommandCenter.tsx` (+ `commandModules.ts`): ocho módulos que reutilizan el roster, `RealityArchive`, `DoomsdayThreatArchive`, `OfficialTrailerGallery`, acontecimientos y misterios (`events.ts`: `KEY_EVENTS`, `ENCORE_EVENTS`, `PENDING_MYSTERIES`); `onEvaluate` lleva a la evaluación.
- `DoomsdayConnectionBoard.tsx` (+ `connections.ts`: `BOARD_NODES`, `BOARD_LINKS`, `LINK_STYLE`): tablero SVG; `reveal` 1 = nodos, 2 = líneas continuas (confirmado), 3 = discontinuas (posible); nodos sin línea = independientes.
- `OfficialTrailerGallery.tsx` (+ `trailers.ts`: `TRAILERS`, `TRAILERS_UNVERIFIED`, `FINAL_TRAILER`, store `trailerPrefs` → `doomsday:trailers` {off, seen}): un reproductor a la vez; `TrailerPlayer` usa `videos/acto-5/c20/<id>.mp4` si existe, si no un embed `youtube-nocookie` bajo demanda o un marcador.
- `DoomsdayThreatArchive.tsx` (+ `doomsdayThreats.ts`, tipos related/context/notConfirmed; `detail(id)` inserta un panel propio, p. ej. el simulador de colapso).
- `DoomsdayCertificate.tsx` (+ `certificate.ts`: `CertificateData`, `drawCertificate` → canvas 1754×1240, `downloadCertificatePNG`, `printCertificate` en A4 apaisado); provisional si faltan capítulos.
- `DoomsdayCountdown.tsx` (+ `countdown.ts`: store `doomsday:countdown` {date, time|null}; hora de Costa Rica UTC−6; `remaining` nunca negativo; mensaje final al llegar a cero).
- `Emblem.tsx` (+ `emblems.ts`): emblemas SVG originales (ARC, escudo, Mjolnir, guantelete, Avengers, TVA, árbol, Wakanda, Talokan, X-Men, 4, Doom, New Avengers, anillos, Battleworld).
- `stats.ts`: estadísticas reales para resultados/certificado (`chapterStats`, `achievementStats`, `scoreStats`, `decisionStats`, `ACHIEVEMENT_CHAPTER`, `SCORE_LABELS`). `posRel.ts`: añade `relative` solo si la clase no posiciona ya el elemento.
- `engine/navigation.ts`: `nav.goToScene(index, revealAll?)`, `nav.openChapter(id, scene?)`, `nav.exit()`; el `PresentationEngine` activo se registra. Escenas con `chrome: 'minimal'` ocultan el HUD (salvo en pausa).
- `Evaluation`: `scoreId` opcional (sin él no se guarda puntuación), `onDetail(results, answers)`, `resume {i, answers}` y `onProgress(i, answers)` para intentos que se reanudan.
- `acto-5/c20/data20.ts`: store `c20` (`doomsday:c20`: `seen`, `team`, `session`, `attempts`, `reviews`, `classify`, marcas `classifyAt`/`letterAt`/`doneAt`/`finalAt`), helpers (`setTeam20`, `startSession20`, `progressSession20`, `endSession20`, `discardSession20`, `checkFinal20`, `finalConditions`), paletas `PAL20.*`. `questions20.ts`: banco de 47 preguntas por acto, `pickQuestions(mode)` (5 o 2 por acto), `shuffleActivity`. `content20.ts`: resúmenes de actos, lugares del multiverso, tarjetas de clasificación, comparación, funciones del equipo y 26 conceptos. Texto de la escena 31 en `src/data/carta.ts`.

### Logros

`src/engine/achievements.ts`: registro `ACHIEVEMENTS` + `unlockAchievement(id, { replay })`. Se guardan en `doomsday:progress` (`achievements: { id: fecha }`), muestran un aviso global (`components/hud/AchievementToast.tsx`, montado en `App.tsx`) y el contador aparece en el menú principal.

### Atmósfera por escena

`scene.atmosphere = { mode, palette (parcial), intensity, fog, energy }` se mezcla con la del acto al entrar a cada escena. `energy` (0–1) acelera/agranda partículas e intensifica la luz (lo usa el medidor gamma).

### Recursos y manifiesto · biblioteca compartida

Un plugin de Vite (`virtual:asset-manifest`, en `vite.config.ts`) lista los archivos reales de `public/assets` (incluida `shared/`). Sobre él, la **biblioteca compartida** evita copiar un mismo recurso en varias carpetas:

- **Catálogo** `src/data/assetLibrary.ts` (fuente única, solo datos): una entrada `LibraryAsset` por archivo de `public/assets/shared/<tipo>/` con id, nombre, tipo, ruta compartida, versión narrativa, actor de referencia, `serves` (rutas originales a las que sustituye), prioridad, proporción, resolución, capítulos, `focus` opcional, `youtube` (id **verificado**), `playback`, `status` (`condicional` / `no-disponible`), `batch` (lote de adquisición) y notas. Además `SYNTH_SFX` (efectos que siguen sintetizados), `RESERVED_PATHS` (fotos personales de Fio, el «?» de la amenaza, modelos descartados, demo) y `DEFAULT_AUDIO` (rutas por defecto de `AUDIO_LIBRARY`). Retratos con variantes: sufijo `--<versión>` obligatorio (`thor--love-and-thunder`, `laura--logan`…).
- **Resolución** `src/lib/assetResolve.ts` (pura, la comparten la app y el informe): 1) archivo en la ruta original → anulación propia del capítulo; 2) archivo compartido del alias (admite otra extensión de la misma familia: `.jpg/.png/.webp`, `.mp3/.ogg/.wav`, `.mp4/.webm`); 3) nada → respaldo. Un solo salto (orígenes nunca en `shared/`, destinos siempre en `shared/`): sin ciclos. `buildAliasTable` detecta ids/archivos duplicados, colisiones, destinos fuera de `shared/`, orígenes en `shared/` y alias entre familias incompatibles.
- **API** `src/lib/asset.ts`: `asset()` y `hasAsset()` usan la misma resolución; `resolveAsset()` (archivo real y si llega por `original` o `compartido`), `assetEntry()` (entrada del catálogo), `assetFocus()` (punto focal: solo con archivo compartido; retratos `50% 25%`), `isVideoAsset()`. En desarrollo, `window.__doomsdayAssets` expone las rutas pedidas y el resolutor (verificación con el navegador).
- `AssetOr` y `AssetSlot` aceptan `focus` (object-position); sin él aplican el del catálogo (no en encuadres `object-contain`). `AssetSlot` sin archivo muestra una silueta (retratos) o un marco neutro, sin rutas; en desarrollo, un punto con la ruta en `title` y `?recursos` en la URL la muestra.
- **Vídeo:** `VideoSlot` (c06 kit) → copia local → reproductor oficial de YouTube si el catálogo tiene `youtube` (o prop `youtube`) → nada. `shared/media/YouTubeEmbed` (`YouTubeEmbed`, `YouTubeLink`) lo comparte con `TrailerPlayer`. `engine/media.ts → claimMedia(stop)`: un solo vídeo a la vez (detiene el anterior) y `audio.duck()` atenúa música, dron y clips hasta liberar la sesión. Esc cierra el reproductor de `VideoSlot`.
- **Audio:** `playMusic` compara el **archivo resuelto** (dos rutas que comparten pista no la reinician); los silencios (`music: null`) no cambian. `AUDIO_LIBRARY` apunta por defecto a `shared/music/heroica.mp3` (bienvenida y menú) y a los 12 efectos globales en `shared/sfx/`; sin archivo, síntesis.
- **Música (lote 08):** 10 atmósferas en `shared/music/`, normalizadas a −18 LUFS (pico ≤ −1 dBTP) y sin silencios en los extremos. `engine/musicLoop.ts → MusicLoop`: bucle con **fundido cruzado de 4 s** (unos segundos antes del final arranca una copia desde el principio; nunca más de dos copias; `onend` como respaldo). En `audio.ts`: `MUSIC_LEVEL = 0.7` (respecto al volumen maestro), `MUSIC_FADE = 1400` ms entre atmósferas, `CLIP_MUSIC_LEVEL = 0.35` para la música «una vez» de `playClip` (si el clip es de `shared/music/`: streaming, fundido de entrada de 2 s y de salida de 1 s; una carga interrumpida al salir no marca el archivo como fallido). `stopMusic()` libera la pista (un vídeo cerrado después no la recupera). El audio se desbloquea con el primer gesto (también con `?saltar`) y el dron sintetizado sigue de respaldo para `'chapter'` o si falla la carga.
- **Efectos (lote 09):** 6 archivos en `shared/sfx/` (`doom`, `llamada-puerta`, `garras`, `reloj`, `tocadiscos`, `latido`), normalizados por tipo (golpes −16 LUFS, latido −18, tictac −22, vinilo −29; pico ≤ −1 dBTP), a `SFX_LEVEL = 1`. En `playClip`, los clips que no son de `shared/music/` son **efectos**: uno por archivo resuelto (mapa `effects`); un segundo disparo en menos de `RETRIGGER_MS = 250` ms se ignora y uno posterior corta el anterior y lo relanza. `audio.quietly(fn)` ejecuta `fn` sin efectos (lo usa `useSteps`). `audio.preload(ruta)` descarga y decodifica un efecto por adelantado (caché de Howler) para sincronizarlo al fotograma: lo usa c18 escena 12 (`preload18('knock')` + `knockTimes18()`, instantes de los cinco golpes medidos sobre el archivo; un solo golpe si no hay archivo). `audio.releaseEffects(fade = 600)` apaga los efectos que suenan: lo llama el motor al cambiar de escena, reiniciarla, salir y abrir otro capítulo. `duck(true)` corta los efectos (300 ms) y, mientras haya un vídeo abierto, `sfx()` y los efectos de `playClip` no suenan. Sin archivo o si falla la carga: el efecto sintetizado de respaldo (también con un solo disparo por ventana de 250 ms). Registro de originales en `docs/recursos/licencias-efectos.md`.
- **Música por escena:** `sceneUtils.musicAt(chapter, i)` = la última `music` definida hasta la escena `i` (o la del capítulo); el motor la aplica en cada escena, así que avanzar, retroceder, saltar o reanudar suenan igual. Para volver al tema tras un silencio, la escena siguiente debe declarar la ruta del tema.
- **Informe** `npm run assets:report` (`scripts/assets-report.ts`, Node con tipos): totales, prioridades, tipos, rutas cubiertas, alias inválidos (código de salida 1), archivos no reconocidos, anulaciones, rutas literales del código sin catalogar y tamaño; regenera **ASSETS.md** (con las notas de `docs/recursos/notas-capitulos.md`) y **ASSET_ACQUISITION.md**. `-- --no-write` solo imprime. ASSET_AUDIT.md es histórico: no se toca.
- Para añadir un recurso nuevo: entrada en el catálogo (con `serves`) → `npm run assets:report`. Para un capítulo nuevo: preferir rutas ya catalogadas o añadir la nueva ruta al `serves` del recurso existente.

## Cómo añadir un capítulo

1. Crear `src/chapters/acto-1/c01.chapter.ts` (el nombre de archivo = id del capítulo). Copiar `demo/demo.chapter.ts` como plantilla.
2. Actualizar título/subtítulo en `src/data/acts.ts` (función `placeholderChapters` o escribir los metadatos a mano).
3. Recursos en `public/assets/...` y referenciarlos sin prefijo: `src: 'images/acto-1/foto.jpg'`.

Sin archivo, el capítulo muestra automáticamente una portada "en preparación".

### Escena

```ts
{
  id: 'unico-en-el-capitulo',
  label: 'Nombre en el índice',
  layout: 'title' | 'center' | 'split' | 'split-reverse' | 'media' | 'free',
  atmosphere: { mode, palette, intensity, fog, energy },  // opcional
  transition: 'fade' | 'zoom' | 'slide' | 'flash',
  background: { image: 'images/x.jpg', dim: 0.6 },   // opcional
  music: 'music/tema.mp3' | null,                     // opcional; null = silencio
  enterSfx: 'impact',                                  // opcional
  notes: 'Notas del presentador (tecla N)',
  blocks: [ ... ],
}
```

### Bloques

Comunes: `step` (paso de revelación, 0 = al entrar), `animation` (`fade | rise | mask | blur | scale | slide-left | slide-right | glitch`), `delay`, `area` (`main | aside`; en `split`/`media` el aside es la columna multimedia), `className`.

`component {component, steps}` (ver "Escenas a medida") · `kicker` · `title {size xl|lg|md, metallic, font display|regal}` · `text {size}` · `quote {author}` · `list {items}` · `stat {value,label}` · `timeline {items:[{label,detail}]}` · `image {src?,alt,caption,fit}` · `video {src?,poster,caption,loop,muted,autoplay}` · `audio {src?,fallback,label}` · `quiz {id,question,options,answer,explanation}` · `divider`.

## Controles

Espacio / PageDown / Enter: revelar o avanzar · → ←: escena · Shift+→ ←: capítulo · F: pantalla completa · P: pausa · R: reiniciar escena · N: notas · C: índice · H: ayuda · M: silencio · ↑ ↓ / + −: volumen · Esc: cerrar / menú · 1–4: responder cuestionario · 1–6: seleccionar héroe en la batalla de Nueva York (c02) · 1–6 en c03: abrir expediente (archivo), engastar gema (guantelete), consultar ubicación (mapa), responder (cuestionario) · 1–6 en c04: elegir personaje de tu equipo (selección de equipos).
Menú: ← → acto · ↑ ↓ capítulo · Enter iniciar · 1–5 acto · 0 prólogo.

## Persistencia (LocalStorage)

- `doomsday:settings` → volumen, silencio, notas visibles.
- `doomsday:progress` → último capítulo, escena por capítulo, completados, respuestas de cuestionarios, logros.
- `doomsday:c04` → decisiones de Fio en el Capítulo 04 (Acuerdos, firma, héroe, lado final, puntuaciones).
- `doomsday:c06` → referencia narrativa a la fuga del Loki de 2012 (cuándo la vio Fio y en qué escena).
- `doomsday:c07` → referencias para capítulos futuros (No Way Home, The Marvels/X-Men, Multiverse of Madness, Thunderbolts, Yelena/Kate).
- `doomsday:c09` → conexiones del Capítulo 09 (estado final de No Way Home, advertencia de Clea, archivo consultado, laboratorio completado).
- `doomsday:c11` → conexiones del Capítulo 11 (Johnny Storm para el c16, variantes vistas, Wolverine reclutado, pruebas de Paradox, Tierra-10005 preservada, Acto II completado).
- `doomsday:c10` → conexiones del Capítulo 10 (reflexión de Fio en la decisión imposible, árbol explorado, aviso de Quantumania, anomalía de Wade Wilson).
- `doomsday:c16` → conexiones del Capítulo 16 (laboratorio, campos de fuerza, vínculos, zonas del Baxter, escala, viaje, puentes activados, fracaso del plan, símbolos traducidos, aportaciones en la batalla, expediente de Franklin, aparición de Doom, conexión 828/616 pendiente, expedientes y realidades consultados, capítulo y Acto IV completados).
- `doomsday:c18` → conexiones del Capítulo 18 (etapas de la vida de Steve, recuerdos, gemas, interpretación A/B consultada, preguntas, ejecuciones del simulador de colapso, Doom y Bruce guardado para c20, tablero, conceptos, expedientes Steve/Sam para c20, capítulo completado).
- `doomsday:c19` → conexiones del Capítulo 19 (fichas consultadas por escena, opinión de Fio sobre el dilema de los Illuminati, fragmentos de Battleworld añadidos, etapa de reconstrucción alcanzada, misterios guardados para c20, capítulo completado).
- `doomsday:c20` → informe final (expedientes consultados, equipo multiversal de Fio, intento de evaluación en curso, historial de intentos con errores y resultado por acto, repasos, clasificación, carta vista, capítulo completado, pantalla final).
- `doomsday:trailers` → preferencia «evitar los avances» y avances vistos. `doomsday:countdown` → fecha y hora de la función.
- `doomsday:c17` → conexiones del Capítulo 17 (zonas de Latveria, comparaciones, gobierno, armadura, fusión ciencia/magia, Doombots, tecnologías temporales, rivalidad, opinión de Fio sobre libertad, adaptaciones, teorías, análisis de Franklin, expediente imperial guardado para c19/c20, capítulo completado).
- `doomsday:c15` → conexiones del Capítulo 15 (clasificación, habilidades de Charles, reflexión convivencia/enfrentarse, zonas de la mansión, señales de Cerebro, Bestia/The Marvels, expediente de Mystique, Gambito, Centinelas, Monica atrapada, realidades consultadas, los 7 expedientes confirmados para c20).
- `doomsday:c14` → conexiones del Capítulo 14 (expedientes, actividad de la huida, facetas de Bob, habitaciones del Vacío, Watchtower, opinión sobre los dos equipos, nave extradimensional, Acto III completado).
- `doomsday:c13` → conexiones del Capítulo 13 (lugares de Wakanda y zonas de Talokan explorados, Namor mutante para el c15, Riri, argumentos y reflexión venganza/paz, laboratorio, archivos clasificados del c14).
- `doomsday:c12` → conexiones del Capítulo 12 (expedientes de reclutamiento, configuraciones de los anillos, señal de los anillos, Consejo de Kangs, tablero de Sterns, equipo ideal de Fio, advertencia de The Leader, capítulo terminado).
- `doomsday:c08` → expediente de agente temporal de Fio (decisión en la Ciudadela, Alioth guardado, récord del simulador, certificado, referencia a la temporada 2).
- `doomsday:progress.scores` → mejor puntuación de cada evaluación guardada (`c03-gemas`, `c05-infinity`, `c06-final`, `c07-quiz`, `c08-tva`, `c09-multiverso`, `c10-telar`, `c11-vacio`, `c11-acto2`, `c12-avengers`, `c13-reinos`, `c14-thunderbolts`, `c14-acto3`, `c15-xmen`, `c16-ff`, `c16-acto4`, `c17-doom`, `c18-legado`, `c19-secret-wars`, `c20-clasificacion`, `c20-final-completa`, `c20-final-rapida`).

## Decisiones técnicas

- Un único lienzo WebGL persistente (`components/fx/Atmosphere.tsx`) que interpola entre modos; nunca se recrea el contexto. Pixel ratio máx. 1.25; 1300 partículas (450 con movimiento reducido).
- Todo el layout usa unidades `cqw/cqh` del escenario 16:9 (`.stage` con `container-type: size`). En GSAP se usan píxeles calculados (no convierte `cq*`).
- `background-clip: text` no atraviesa hijos transformados: el título de la intro usa dos capas (letras animadas → fundido a capa metálica).
- Audio: Howler para archivos; si falta el archivo o falla la carga, sonidos sintetizados con Web Audio.
- Pausa (P) congela `gsap.globalTimeline`, la atmósfera, los videos y el audio; la navegación se bloquea mientras dure.

## Publicación

Settings → Pages → Source: **GitHub Actions**. Cada push a `main` despliega. `base: './'` hace que funcione con cualquier nombre de repositorio.

**Recursos audiovisuales (decisión del autor, 07/12/2026):** `public/assets` se sube a Git y GitHub Pages publica la presentación completa: `deploy.yml` usa `npm run build` (con recursos). `recursos-pendientes/` sigue fuera de Git. Se conserva `npm run build:public` (`vite build --mode public`: manifiesto vacío y `dist/assets` sin recursos) + `npm run assets:check-dist` para una eventual versión sin material audiovisual. Ver `docs/despliegue.md`.
