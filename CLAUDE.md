# PROJECT DOOMSDAY — Fio Edition · Guía para Claude

Presentación audiovisual interactiva (en español) que explica la historia de Marvel necesaria para entender *Avengers: Doomsday*. 5 actos, 20 capítulos (c01–c20), un capítulo por sesión. Laptop a pantalla completa, 16:9, sin scroll. El presentador avanza manualmente.

**Leer al empezar:** este archivo + [PROJECT_STATUS.md](PROJECT_STATUS.md). Consultar [CONTEXT.md](CONTEXT.md) (manual técnico detallado: API de cada pieza reutilizable, stores, controles) **solo la sección que haga falta**. No recorrer los capítulos anteriores salvo para reutilizar una pieza concreta.

## Reglas innegociables

- **No inventar historia de Marvel** ni detalles de películas/series: seguir solo el guion que aporta el autor. Si algo es dudoso, redactarlo de forma neutra y avisarlo en el informe final.
- **No inventar multimedia** ni usar URLs sin verificar: todo recurso es opcional, con marcador provisional o respaldo vectorial/sintetizado.
- **No hacer commits, push ni deploy** sin que el autor lo pida.
- **No desarrollar capítulos sin guion** ni conexiones con Doomsday que el guion no indique.
- Etiquetar el origen de la información con `Source` (hecho de la película/serie, relato de personaje, hipótesis, simulación educativa). Números de simuladores = ficticios y marcados como tales.
- Humor o intervenciones originales se etiquetan como tales; nunca como citas atribuidas.
- No romper capítulos anteriores. Al terminar un capítulo, actualizar el catálogo de recursos (ASSETS.md se regenera con `npm run assets:report`) y **PROJECT_STATUS.md** (y CONTEXT.md si se crean piezas reutilizables, stores o puntuaciones nuevas).

## Stack

React 19 · TypeScript 7 · Vite 8 (`base: './'`) · Tailwind CSS v4 (tokens en `src/index.css`) · GSAP + `@gsap/react` · Three.js · Howler.js. Lint: oxlint.
Comandos: `npm run dev` (puerto 5173; el autor suele tenerlo abierto: reutilizarlo) · `npm run build` (tsc + vite; incluye recursos; es el que publica GitHub Pages) · `npm run build:public` (sin recursos, opcional) · `npm run assets:check-dist` · `npm run present` · `npm run lint` · `npm run assets:report`. `?saltar` en la URL omite la intro.

## Arquitectura

```
src/App.tsx                 intro → menú → capítulo
src/types/presentation.ts   modelo Act/Chapter/Scene/Block (fuente de verdad)
src/data/acts.ts            actos, paletas, títulos de capítulos
src/engine/                 PresentationEngine (navegación, HUD, guardado), progress, achievements, audio, atmosphere, settings
src/scenes/                 SceneView, bloques estándar, kit (useStepReveal, Split, AssetSlot…)
src/chapters/registry.ts    autodetecta **/<id>.chapter.ts (carga diferida)
src/chapters/acto-N/cXX.chapter.ts + cXX/   un capítulo: definición + escenas a medida
src/chapters/shared/        piezas reutilizables entre capítulos
src/lib/                    asset.ts (asset/hasAsset con alias), assetResolve.ts (resolución pura), createStore.ts, storage.ts
src/data/assetLibrary.ts    catálogo de la biblioteca audiovisual compartida (fuente única)
public/assets/shared/{characters,locations,stills,posters,comics,objects,music,sfx,videos/clips,videos/trailers}/   biblioteca compartida
public/assets/{images,videos,music,sfx,models}/   rutas originales de los capítulos (anulaciones)
scripts/                    assets-report.ts (informe + genera ASSETS.md y ASSET_ACQUISITION.md), check-public-dist.mjs
```

## Componentes reutilizables (dónde están)

| Pieza | Ubicación |
|---|---|
| `useSteps(root, step, build)` — timeline por paso, completa el anterior, salta al final al volver | `acto-1/c06/useSteps.ts` |
| `Narration`, `VideoSlot` (local → YouTube verificado → nada), `HeistCounter` | `acto-1/c06/kit06.tsx` |
| `Evaluation` (ordenar/asignar/test; `scoreId`, `onDone`) | `shared/Evaluation.tsx` |
| `AssetOr` (imagen/vídeo si existe, si no respaldo) | `acto-1/c03/GemIcon.tsx` |
| `useCanvasLoop`, `makeGlow` (Canvas 2D) | `acto-1/c03/canvasLoop.ts` |
| Kit TVA: `TvaScreen`, `Source`, `TypeText`, `Gauge`, `Portrait`, `Folder`, `TimeFlow`… | `shared/tva/` |
| Multiverso: portales, `RealityTravel`, incursiones, `ThreatArchive` + `threats.ts` | `shared/multiverse/` |
| `MultiverseTree` (Three.js, `TreeCtl` con `danger`), `TemporalLoom`, `TimeSlipping` | `shared/loki/` |
| `StabilitySimulator` (ser ancla), `TimeRipper` | `shared/anchor/` |
| Interferencia, `Crt`, `Face`, `Tag` (Acto II) | `acto-2/c07/kit07.tsx` |
| Diez anillos 3D (`TenRings`, `RingsCtl`), radar de la señal (`SignalRadar`) | `shared/rings/` |
| `CompareBoard` (comparación interactiva), `HeroArchive` (expedientes de héroes) | `shared/heroes/` |
| Océano: `OceanCity` (Three.js), `WaterLayer`, `Sonar` | `shared/ocean/` |
| `LoreArchive` (fichas genéricas: civilizaciones, recursos…) | `shared/heroes/` |
| `SentryFacets` (Bob / Sentry / The Void), `ShadowCity` (Manhattan en sombras) | `shared/sentry/`, `shared/city/` |
| Mapa de Manhattan (`drawCity`) | `acto-1/c02/cityMap.ts` |
| `useBeats` (revela `.js-s<n>` por paso), kit Acto III: `Head12`, `Face`, `Panel`, `Fact`, `Caveat`, `RecruitTicker` | `acto-3/c12/` |
| `CerebroScanner` (cámara esférica de Cerebro: escáner o selector de mutantes, `revealAll`) | `shared/cerebro/` |
| Kit X-Men: `XMark`, `Helix`, `Confirmed`, `XPanel`, `FactList`; simulaciones `BeamLab`, `MorphCanvas`, `TeleportStage`, `PhoenixBird` | `acto-4/c15/kit15.tsx`, `sims15.tsx` |
| `PlanetaryBridgeSimulator` (red de puentes en globo Canvas 2D; modelo mutable `BridgeCtl`) | `shared/bridges/` |
| `RealityArchive` / `RealityMap` (realidades 616/828/10005/838/The Marvels, conexiones confirmadas o pendientes) + `realityData.ts` | `shared/multiverse/` |
| Kit retro Cuatro Fantásticos: `Head16`, `RetroPanel`, `RetroTv`, `Figure16`, `Colossus`, `MetalMask`, `RetroCity`, `Official`… | `acto-4/c16/kit16.tsx` |
| `DoomArmorInspector`, `DoomArchive` (+ `doomFile.ts`, expediente cómics/MCU para c19–c20), `DoomFigure`/`DoomMask`, `OriginTag` (MCU · cómics · cine anterior · interpretación · teoría · promo oficial · directores · guionistas · hipótesis · simulación) | `shared/doom/` |
| Kit imperial Doom: `Head17`, `Imperial`, `Note17`, `Castle`, `Sigil`, `ComicFrame`, `TimePlatform`, `Motes` | `acto-5/c17/kit17.tsx` |
| `InfinityStoneReturnMap` (destinos de la última misión, sin orden), `SteveTimelineComparison` (interpretaciones A/B del final de Endgame) | `shared/legacy/` |
| `MultiverseCollapseSimulator` + `collapseModel.ts` (red de universos, incursión aislada / en cadena) | `shared/multiverse/` |
| Kit nostálgico/TVA de Steve: `Head18`, `Panel18`, `Photo`, `Grain`, `Clock`, `House`, `QuantumPad`, `Briefcase`, `Bench` | `acto-5/c18/kit18.tsx` |
| `BattleworldExplorer` (planeta 3D por dominios, construcción progresiva, alternativa SVG) + `battleworldModel.ts` | `shared/battleworld/` |
| `MultiverseReconstruction` (renacimiento del multiverso por etapas, Canvas 2D) + `reconstructionModel.ts` | `shared/cosmos/` |
| Kit Secret Wars: `Head19`, `Panel19` (etapas clásico/colapso/Battleworld/renacimiento), `Burst`, `CosmicPresence`, `Monoliths`, `MoleculeField`, `Throne`, `Hammer`, `Raft`, `Cracks` | `acto-5/c19/kit19.tsx` |
| Informe final: `DoomsdayCommandCenter`, `DoomsdayRoster` (+ `rosterData.ts`, fuente única de personajes), `DoomsdayConnectionBoard`, `OfficialTrailerGallery`/`TrailerPlayer`, `DoomsdayThreatArchive`, `DoomsdayCertificate`, `DoomsdayCountdown`, `Emblem`, `stats.ts` (estadísticas reales globales) | `shared/doomsday/` |
| Biblioteca audiovisual: catálogo `assetLibrary.ts`, resolución con alias (`asset`, `hasAsset`, `resolveAsset`, `assetEntry`, `assetFocus`) | `src/data/`, `src/lib/asset.ts`, `src/lib/assetResolve.ts` |
| `YouTubeEmbed` / `YouTubeLink` (reproductor oficial bajo demanda), `claimMedia` (un vídeo a la vez + música atenuada) | `shared/media/`, `engine/media.ts` |
| Navegación desde escenas (`nav.goToScene`, `nav.openChapter`, `nav.exit`); HUD mínimo con `chrome: 'minimal'` | `engine/navigation.ts` |
| Kit c20: `Head20`, `Panel20`, `Scan20` | `acto-5/c20/kit20.tsx` |
| Estadísticas reales de acto: Acto I `c06/story.ts`, Acto II `c11/act2.ts`, Acto III `c14/act3.ts`, Acto IV `c16/act4.ts` | — |

Antes de crear una pieza nueva, comprobar si existe aquí. Las piezas nuevas que sirvan a otros capítulos van en `src/chapters/shared/<tema>/`.

## Convenciones de desarrollo

- Escenas a medida: `{ type: 'component', component, steps }`; el componente recibe `{ step, active }` (paso local; ESPACIO lo incrementa). Animar con `useSteps` y `reached(n)`; al volver desde la escena siguiente debe mostrarse el estado final.
- Los `.tsx` solo exportan componentes (y constantes `X_STEPS`); datos/colores/stores van en `.ts` aparte.
- Datos de cada capítulo en `cXX/dataXX.ts`; kit visual en `cXX/kitXX.tsx`; escenas agrupadas en varios archivos por bloque narrativo.
- Stores persistentes: `createStore` + `readJSON`/`writeJSON` con clave `doomsday:<id>`; mutar solo con helpers `setX`. Sin `setState` síncrono dentro de efectos.
- Layout en unidades `cqw/cqh` (escenario 16:9 con `container-type: size`). En GSAP usar píxeles calculados, nunca `cq*`.
- Un `className` posicional (`absolute…`) no debe combinarse con `relative` en la raíz.
- GSAP: no animar `xPercent`/transform sobre elementos con `transform` inline (usar `invisible` + `autoAlpha`); en SVG escalado, `smoothOrigin: false`.
- Canvas 2D: restablecer `globalAlpha` y `globalCompositeOperation` tras cada capa.
- Scripts Python que escriben archivos: `PYTHONUTF8=1`; cuidado con `\b` en regex generadas.

## Navegación, animaciones y progreso

- Avance manual (ESPACIO/flechas); nada avanza solo. Las interacciones nunca bloquean el avance (ESPACIO sin respuesta = saltar).
- Notas del presentador en español en cada escena (`notes`, tecla N), describiendo qué revela cada paso.
- Para capturar teclas antes que el motor: `keydown` con `{ capture: true }` + `stopPropagation()`.
- Controles interactivos por encima de ~10cqh del borde inferior (el HUD intercepta clics).
- Logros: añadir en `engine/achievements.ts` y desbloquear en cuanto se cumplen (no al final de una animación).
- Puntuaciones: `saveScore(id, score, max)` en `progress.scores`; ids `cXX-<nombre>`.
- Al completar un capítulo: `markCompleted('cXX', escenas)`.
- Música por escena (`music: ruta | null`); `audio.playClip(ruta, sfxRespaldo)` para sonidos opcionales.
- Respetar `prefers-reduced-motion` (presets y `useSteps` ya lo hacen).

## Requisitos visuales y de rendimiento

- Estética cinematográfica Marvel Studios / interfaz AAA. Cada acto tiene paleta en `acts.ts` (variables `--act-*`); cada capítulo define su paleta en su `dataXX.ts`. Tipografías: Anton, Cinzel, Rajdhani, Barlow, IBM Plex Mono.
- Acto III: azul eléctrico y plateado, atmósfera `electric`. IV: azul cósmico/amarillo. V: esmeralda/negro.
- Un único WebGL de atmósfera persistente. Escenas Three.js propias: DPR ≤ 1.25, pausa fuera de vista/en pausa, liberar todo al desmontar, alternativa 2D sin WebGL. Objetivo ~60 FPS.
- Multimedia siempre opcional vía `hasAsset` (manifiesto virtual, sin 404): añadir fotos, pósteres, vídeos o sonidos después no debe requerir reconstruir escenas.
- **Biblioteca compartida:** un recurso = un archivo en `public/assets/shared/<tipo>/` + una entrada en `src/data/assetLibrary.ts` cuyo `serves` lista las rutas originales que sustituye. No copiar archivos entre capítulos ni cambiar rutas de capítulos. Variantes con sufijo `--<versión>`. Ids de YouTube solo verificados. Tras tocar el catálogo: `npm run assets:report` (regenera ASSETS.md y ASSET_ACQUISITION.md; **no editarlos a mano**; ASSET_AUDIT.md es histórico).
- **Publicación:** GitHub Pages publica la presentación completa con `npm run build` (`deploy.yml`, en cada push a `main`); `public/assets` está en Git. `recursos-pendientes/` nunca se sube. Archivos < 50 MB (límite duro de GitHub: 100 MB). Ver `docs/despliegue.md`.

## Cómo incorporar un capítulo nuevo

1. Leer el guion del autor y PROJECT_STATUS.md (conexiones guardadas que el capítulo debe recuperar).
2. Crear `src/chapters/acto-N/cXX.chapter.ts` + carpeta `cXX/` (`dataXX.ts`, `kitXX.tsx`, escenas). Se registra solo.
3. Título/subtítulo en `src/data/acts.ts`.
4. Reutilizar piezas de `shared/`; crear las nuevas ahí si son reutilizables.
5. Logros, puntuaciones y store `doomsday:cXX` si el guion lo pide.
6. Verificar: `npx tsc -b`, `npm run lint`, `npm run build`; capturar todas las escenas en Chrome headless **con GPU real** (`--enable-gpu --ignore-gpu-blocklist --use-angle=d3d11`; SwiftShader va a ~3 FPS), sin errores de consola; probar avanzar, retroceder y reentrar.
7. Recursos del capítulo: añadir entradas o rutas `serves` al catálogo, notas narrativas en `docs/recursos/notas-capitulos.md` y `npm run assets:report` (ASSETS.md se genera). Actualizar **PROJECT_STATUS.md** y, si procede, CONTEXT.md.
8. Informe final en español al autor, señalando puntos del guion que convenga confirmar. Sin commit.
