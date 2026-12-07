# Auditoría de recursos audiovisuales · PROJECT DOOMSDAY

_Fase 2 · Ambientación audiovisual, revisión y pulido · auditoría del 03/12/2026_

Este documento es solo un análisis: **no se ha descargado ningún archivo, no se ha modificado el código ni se ha implementado la biblioteca compartida.** Las cifras se han calculado desde ASSETS.md fila a fila (expandiendo los `(N)`) y se han cruzado con todas las rutas que construye el código (`src/**`).

---

## 1. Inventario real actual

### 1.1 Totales verificados

| Tipo | Archivos | Alta | Media | Baja |
|---|---|---|---|---|
| Imágenes | 380 | — | — | — |
| Audio (34 música + 73 efectos de capítulo + 12 efectos globales) | 119 | — | — | — |
| Vídeos | 30 | — | — | — |
| Modelos 3D | 1 | — | — | — |
| **Total** | **530** | **23** | **325** | **182** |

**Tus cuentas son correctas** (530 · 380/119/30/1 · 23/325/182). En `public/assets/` hay **0 recursos** (solo `README.md`): nada está incorporado todavía.

Desglose de las 380 imágenes: **303 huecos de retrato** de personajes y **77 imágenes de otro tipo** (fondos, fotogramas, pósteres, cómics, miniaturas, objetos).

### 1.2 Errores del resumen de ASSETS.md

La tabla «Resumen» cuenta **filas** en lugar de **archivos** en c19 y c20, así que suma 485 en vez de 530 (23/319/143 en vez de 23/325/182).

| Capítulo | Resumen actual (A/M/B) | Real (A/M/B) | Real por tipo |
|---|---|---|---|
| 19 | 0 / 4 / 6 (10) | **0 / 4 / 36 (40)** | 28 imágenes · 12 audio |
| 20 | 1 / 2 / 6 (9) | **1 / 8 / 15 (24)** | 8 imágenes · 8 vídeos · 8 audio |

El resto de los capítulos cuadra. Recuento real por capítulo:

| Cap. | Alta | Media | Baja | Total | Imágenes | Vídeos | Audio | Modelos |
|---|---|---|---|---|---|---|---|---|
| 01 | 8 | 3 | 1 | 12 | 11 | 0 | 1 | 0 |
| 02 | 0 | 0 | 1 | 1 | 0 | 0 | 1 | 0 |
| 03 | 0 | 6 | 15 | 21 | 18 | 1 | 1 | 1 |
| 04 | 0 | 15 | 11 | 26 | 24 | 0 | 2 | 0 |
| 05 | 0 | 27 | 5 | 32 | 29 | 0 | 3 | 0 |
| 06 | 0 | 6 | 1 | 7 | 3 | 1 | 3 | 0 |
| 07 | 0 | 30 | 1 | 31 | 30 | 0 | 1 | 0 |
| 08 | 1 | 14 | 1 | 16 | 14 | 1 | 1 | 0 |
| 09 | 0 | 28 | 1 | 29 | 28 | 0 | 1 | 0 |
| 10 | 1 | 12 | 1 | 14 | 12 | 1 | 1 | 0 |
| 11 | 1 | 27 | 6 | 34 | 27 | 2 | 5 | 0 |
| 12 | 0 | 50 | 8 | 58 | 46 | 4 | 8 | 0 |
| 13 | 0 | 26 | 10 | 36 | 26 | 3 | 7 | 0 |
| 14 | 1 | 10 | 7 | 18 | 9 | 2 | 7 | 0 |
| 15 | 1 | 26 | 12 | 39 | 28 | 1 | 10 | 0 |
| 16 | 1 | 15 | 15 | 31 | 15 | 1 | 15 | 0 |
| 17 | 2 | 9 | 14 | 25 | 13 | 1 | 11 | 0 |
| 18 | 6 | 9 | 9 | 24 | 11 | 4 | 9 | 0 |
| 19 | 0 | 4 | 36 | 40 | 28 | 0 | 12 | 0 |
| 20 | 1 | 8 | 15 | 24 | 8 | 8 | 8 | 0 |
| Global | 0 | 0 | 12 | 12 | 0 | 0 | 12 | 0 |
| **Total** | **23** | **325** | **182** | **530** | **380** | **30** | **119** | **1** |

### 1.3 Cruce con el código

Todo recurso pasa por un único punto: `asset()` / `hasAsset()` en [src/lib/asset.ts](src/lib/asset.ts), alimentado por el manifiesto virtual de `vite.config.ts`. No hay rutas a `public/assets` que lo esquiven (ni `url()` en CSS, ni texturas de Three.js, ni `drawImage` con archivos). Los 41 expedientes de `rosterData.ts` (c20) apuntan a retratos que sí están inventariados.

Discrepancias encontradas:

| # | Problema | Dónde | Efecto |
|---|---|---|---|
| 1 | **Nombre de archivo distinto.** ASSETS.md pide `cynthia-von-doom.jpg` y `werner-von-doom.jpg`, pero el código busca `cynthia.jpg` y `werner.jpg` (`PARENTS` en `content17.ts` → `Keepsake` en `Origin17.tsx`). | c17 escena 4 | Un archivo copiado según ASSETS.md **no aparecería**. |
| 2 | **Retrato sin inventariar.** c18 (`Mission18.tsx`) muestra a Bucky con `Face` del kit de c12 → busca `images/acto-3/c12/cast/bucky-barnes.jpg`, que no figura en ASSETS.md. | c18 escena 4 | Funciona en cuanto exista el archivo, pero nadie sabría que hay que ponerlo. |
| 3 | **Retratos buscados pero no inventariados (opcionales):** `images/acto-2/c09/cast/fio.jpg` y `fio-117.jpg` (ejemplo inventado de c09) y `images/acto-2/c10/cast/alioth.jpg`. `images/acto-5/c18/cast/amenaza.jpg` es un «?» intencionado: no conviene llenarlo. | c09, c10, c18 | Sin efecto; `fio.jpg` podría ser una foto personal de Fio si te apetece. |
| 4 | **Efecto duplicado con dos rutas.** `sfx/c16/doom.mp3` y `sfx/c17/doom.mp3` son el mismo sonido de Doom (c18, c19 y c20 ya reutilizan el de c17). | c16 / c17 | Habría que conseguir el mismo archivo dos veces. |
| 5 | **Música de bienvenida y menú sin inventariar.** `AUDIO_LIBRARY.music` (`intro`, `menu`, `chapter`) está a `null` y ASSETS.md no la menciona. | `src/data/audio.ts` | La portada y el menú solo tienen el dron sintetizado. |

### 1.4 Recursos reservados que requieren cambios de código para funcionar

| Recurso | Qué falta | Recomendación |
|---|---|---|
| `models/gema.glb` (c03) | No hay `GLTFLoader` en el proyecto; habría que sustituir la geometría de `GemField.tsx`. (El comentario de `Gauntlet.tsx` menciona además un `guantelete.glb` que no está inventariado.) | **Descartar.** La gema procedural ya es buena. |
| 12 efectos globales (`impact`, `thunder`…) | El manifiesto no los detecta: hay que escribir su ruta en `AUDIO_LIBRARY` (`src/data/audio.ts`). | Dar rutas por defecto en el catálogo compartido (ver §5). |
| Música `intro` / `menu` / `chapter` | Igual: ruta a mano en `AUDIO_LIBRARY`. | Asignarles la pieza «heroica» compartida. |
| `cynthia-von-doom.jpg`, `werner-von-doom.jpg` (c17) | Discrepancia de nombre (§1.3 #1). | Lo resuelve un alias o renombrar los ids. |
| Avances de c20 `official-trailer`, `special-look`, `the-return` | No tienen id de YouTube verificado en `trailers.ts`: sin copia local solo muestran un marcador. | Añadir ids **verificados** cuando se confirmen. |
| Vídeos de c18 (`steve-rogers-will-return`, `endgame-encore-trailer`) | `VideoSlot` solo reproduce archivos locales; no sabe abrir el reproductor oficial de YouTube, aunque los ids (`UiMg566PREA`, `L2NAh3CIdig`) ya están en las notas. | Dar a `VideoSlot` el mismo respaldo de YouTube que tiene `TrailerPlayer`. |
| `guantelete.png` (c03), `armadura.png` (c17) | Funcionan solos, pero los engastes y los marcadores están colocados sobre el dibujo vectorial (`armorModel.ts`, prop `parts`). | Probablemente haya que ajustar posiciones al incorporar el arte. Prioridad baja. |
| Retratos de c01 (`AssetSlot`) | Son los **únicos marcadores visibles** («Imagen pendiente» + ruta) de toda la presentación. | Conseguirlos los primeros, o dar a `AssetSlot` un respaldo con silueta, como `AssetOr`. |

---

## 2. Duplicados

### 2.1 Retratos: 303 huecos → 209 retratos únicos

- **55 personajes** ocupan **149 huecos** (2 a 7 cada uno). Unificarlos ahorra **94 archivos**.
- **Criterio aplicado:** se unifica el mismo personaje del mismo universo cuando sus apariciones no se contrastan dentro de la historia. Se separan universos, actores, edades y etapas que el guion compara o que cambian quién es el personaje (Falcon → Capitán América, Hulk → Profesor Hulk, Wanda → Bruja Escarlata, Bucky 1943 → Soldado del Invierno → Nuevos Avengers).
- La tabla completa está en el §9.

Personajes que pediste revisar:

| Personaje | Huecos actuales | Resultado | Archivo(s) único(s) |
|---|---|---|---|
| Tony Stark | c01 expediente, c04 héroes + tablero, c05, c07, c12 (6) | **1** (el Doom de Downey y el Tony de los cómics van aparte) | `tony-stark` |
| Steve Rogers | c01, c04 ×2, c05, c07, c12 (6) (+ c18 y c20 por reutilización) | **1** + la pareja Steve y Peggy de c18 | `steve-rogers`, `steve-rogers--peggy-carter` |
| Thor | c01, c05, c07, c12 (4) | **1** (ver «por confirmar») | `thor` |
| Bruce Banner | c01 Hulk, c05 Hulk, c07, c12 (4) | **2:** Hulk clásico / Profesor Hulk | `hulk`, `bruce-banner` |
| Natasha Romanoff | c01, c04, c05, c07, c12 (5) | **1** | `natasha-romanoff` |
| Clint Barton | c01, c04, c05, c07, c12 (5) | **1** | `clint-barton` |
| Sam Wilson | c04, c05, c07, c12 (4) | **2:** Falcon / Capitán América | `sam-wilson--falcon`, `sam-wilson` |
| Bucky Barnes | c04 ×4, c05, c07, c13, c14 (8) + c18 sin inventariar | **3:** 1943 / Soldado del Invierno / actual | `bucky-barnes--1943`, `bucky-barnes--soldado-invierno`, `bucky-barnes` |
| Loki | c05, c08 ×7, c10 (9) | **7:** principal (Infinity War) / variante 2012 (Loki T1–T2) / 5 variantes | `loki--universo-principal`, `loki--variante-2012`, `loki--clasico`… |
| Mobius | c08, c10 | **1** | `mobius` |
| Sylvie | c08, c10 | **1** | `sylvie` |
| Yelena Belova | c07, c13, c14 | **1** | `yelena-belova` |
| Namor | c13, c15 (+ c19 escena 12) · c19 cómics | **2:** MCU / cómics | `namor`, `namor--comics` |
| Doctor Strange | c05, c09, c12 · variantes de c09 · c19 | **5:** 616 / siniestro / defensor / 838 / cómics | `doctor-strange`… |
| Wong | c09, c12 | **1** | `wong` |
| Peggy Carter | c01, c17, c18 (3 rutas para la misma foto de los años 40) | **1** (la Capitana Carter de Tierra-838 va aparte) | `peggy-carter` |
| Carol Danvers | c05/c06, c12, c15 | **1** | `carol-danvers` |
| Nuevos Avengers | Yelena, Bucky, Red Guardian y U.S. Agent (c07/c13/c14), Ghost (c13/c14), Bob (c14) | **6 retratos para 15 huecos**. Taskmaster, Valentina y Mel van aparte (no son miembros). | `yelena-belova`, `bucky-barnes`, `alexei-shostakov`, `john-walker`, `ghost`, `bob-reynolds` |

Otros duplicados exactos: Nick Fury (c01/c05), T'Challa (5 huecos), Peter Parker de Holland (4), Scott Lang (3), Vision (3), Wanda (3), War Machine, Star-Lord, Gamora, Drax, Rocket (3), Groot, Valkyrie, Hope, Monica Rambeau (c07/c15), Hunter B-15 (c08/c10/c11), Casey, Ravonna, Aquel que Permanece (c08/c10/c12), Victor Timely, Miss Minutes (PNG de c08 + retrato de c10), Isaiah Bradley, Happy Hogan, Zemo, Valentina, Taskmaster, Laura (c11/c15), Gambito (c11 `gambito` = c15 `remy-lebeau`), Galactus (retrato + imagen vertical de c16), Shalla-Bal (retrato + `silver-surfer.jpg`), Doom del MCU (c16 `doctor-doom` + c17 `downey-doomsday`) y Valeria Richards de los cómics (c17 + c19).

### 2.2 Colisiones de nombre que la biblioteca debe evitar

Hay archivos con el mismo nombre en carpetas distintas que **no** son el mismo personaje. En una carpeta única necesitan sufijo de versión:

| Nombre actual | Versiones distintas |
|---|---|
| `johnny-storm` | Chris Evans en el Vacío (c11) ≠ Joseph Quinn en Tierra-828 (c16) |
| `reed-richards` | Krasinski en Tierra-838 (c09) ≠ Pascal en Tierra-828 (c16) ≠ cómics (c19) |
| `charles-xavier` | Tierra-838 (c09) ≠ Logan 2029 (c11) ≠ películas de X-Men (c15), las tres con Patrick Stewart |
| `peter` | Peter Parker (c07) ≠ Peter, el amigo de Wade (c11) |
| `logan` | Logan 2029 (c11 `logan-2029`) ≠ trilogía (c15 `logan`) ≠ traje amarillo (c11 `wolverine`) |
| `namor`, `doctor-strange`, `tony-stark`, `steve-rogers`, `jane-foster`, `sue-storm`, `franklin-richards`, `black-bolt` | MCU / Tierra-838 / Tierra-828 ≠ versión de los cómics (c19) |

### 2.3 Fondos, fotogramas y otras imágenes: 77 → 72

| Recurso compartido | Rutas actuales que lo usarían |
|---|---|
| `shared/locations/wakanda.jpg` (16:9) | `images/acto-1/c05/fondo-wakanda.jpg`, `images/acto-3/c12/wakanda.jpg`, `images/acto-3/c13/cast/wakanda.jpg` (ficha 3:4, recorte) |
| `shared/locations/vormir.jpg` (16:9, sin personajes) | `images/acto-1/c03/vormir-silueta.jpg` (ya reutilizado por c05 y c06), `images/acto-5/c18/vormir.jpg` |
| `shared/locations/viena.jpg` (16:9) | `images/acto-1/c04/fondo-viena.jpg`, `images/acto-1/c04/tablero-viena.jpg` (4:3 en blanco y negro, recorte) |
| `shared/stills/steve-rogers-will-return.jpg` (16:9) | `images/acto-5/c18/steve-rogers-will-return.jpg`, `images/acto-5/c20/avances/steve-rogers-will-return.jpg` |

Ya se reutilizan bien por ruta directa: el guantelete y las gemas de c03 (c05, c06, c18, c19), el fotograma y el vídeo de mitad de créditos de First Steps (c16 → c17) y los fotogramas de Encore (c18 → c20).

### 2.4 Vídeos: 30 → 29

`videos/acto-5/c18/steve-rogers-will-return.mp4` y `videos/acto-5/c20/steve-rogers-will-return.mp4` son el mismo avance. Además, `endgame-encore-trailer` (c18, el tráiler del reestreno) y `encore-look` (c20, el adelanto exclusivo de Doomsday proyectado en cines) **no** son lo mismo: van separados.

### 2.5 Audio

- **Música:** 34 piezas, una o varias por capítulo, con atmósferas que se repiten (§4).
- **Efectos:** `doom` (c16 = c17) es un duplicado exacto. `energia-cosmica` (c17 y c19), las alarmas (`c14/alarma`, `c18/alerta-tva`, `c19/incursion`, `c15/centinela`, `c16/fallo`, `c11/interferencia`) y los escaneos (`c12/senal`, `c13/holograma`, `c14/deteccion`, `c15/cerebro`, `c20/modulo`…) son variaciones del mismo efecto global.

---

## 3. Personajes únicos y variantes que se mantienen separadas

**209 retratos únicos:** 183 de cine y series y 26 de cómics (23 de c19, los padres de Doom y Valeria).

Variantes que **no** se unifican, porque la narración las distingue:

| Personaje | Versiones separadas |
|---|---|
| Steve Rogers | MCU · Steve y Peggy (c18) · cómics |
| Bucky Barnes | 1943 · Soldado del Invierno · actual |
| Sam Wilson | Falcon · Capitán América |
| Bruce Banner | Hulk · Profesor Hulk |
| Wanda Maximoff | Wanda · Bruja Escarlata (c09) |
| Vision | Vision · White Vision |
| Loki | universo principal · variante 2012 · clásico · niño · fanfarrón · caimán · presidente |
| Peter Parker | Holland · Maguire · Garfield (≠ Peter Wilson) |
| Doctor Strange | 616 · siniestro · defensor · Tierra-838 · cómics |
| Reed Richards | Tierra-838 · Tierra-828 · cómics |
| Charles Xavier | Tierra-838 · Logan · X-Men |
| Logan / Wolverine | Logan 2029 · traje amarillo (D&W) · trilogía |
| Johnny Storm | Chris Evans (el Vacío) · Joseph Quinn (Tierra-828) |
| Maria Rambeau | Capitana Marvel de Tierra-838 · Binary (The Marvels) |
| Peggy Carter | Peggy (616) · Capitana Carter (838) |
| Kang | Aquel que Permanece · Victor Timely · Kang el Conquistador |
| Gamora | original · variante de 2014 |
| Doctor Doom | MCU (Downey) · McMahon 2005 · McMahon 2007 · Kebbell 2015 · cómics · God Emperor Doom |
| Billy y Tommy | WandaVision · Tierra-838 |
| Black Bolt, Bestia, Cíclope, Jane Foster, Namor, T'Challa, Tony, Sue, Franklin | MCU / Fox / Tierra-838 / Tierra-828 ≠ cómics |

**Por confirmar con el autor** (unificaciones que he hecho y que podrías preferir separar):

1. **Thor:** un solo retrato para c01 (2012), c05 (Infinity War), c07 y c12 (Love and Thunder). Su aspecto cambia mucho entre películas; si prefieres, `thor--love-and-thunder` para c12/c20 (+1 archivo).
2. **Doom del MCU:** `doctor-doom--mcu` sirve a c16 (figura de First Steps), c17 (escena 20, «Downey en Doomsday») y c20. Si en c17 quieres la foto del actor y no al personaje con máscara, son 2 archivos.
3. **Laura:** un retrato para la niña de Logan y la adulta de Deadpool & Wolverine.
4. **Steve en Infinity War** (con barba) usa el retrato general.
5. **McMahon 2005 y 2007:** se mantienen separados (la ficha es «un retrato por adaptación»), aunque son la misma continuidad.

---

## 4. Música y efectos de sonido

### 4.1 Música: 34 piezas → 10 atmósferas compartidas

La música por escena (`music`) y las piezas que suenan una vez (`audio.playClip`) siguen funcionando igual: solo cambia el archivo al que apunta cada ruta. **Los silencios no se tocan:** las 42 escenas con `music: null` (c04–c18) y los silencios que gestionan c19 y c20 se quedan como están.

| Pieza compartida | Atmósfera | Sustituye a | Uso |
|---|---|---|---|
| `shared/music/heroica.mp3` | Heroica | `intro`, `menu` (hoy sin archivo), c01, c02, c11, c12, c15 | Bucle |
| `shared/music/epica.mp3` | Épica | c05-tema, c06-tema, c09-tema, c13-tema, c20-final | Bucle |
| `shared/music/emocional-perdida.mp3` | Emocional (piano o cuerdas, 1–2 min) | c04-siberia, c05-vormir, c06-vormir | Suena una vez |
| `shared/music/emocional-nostalgia.mp3` | Emocional y cálida (años 40) | c06-iron-man, c18-tema, c20-personal | Una vez / bucle |
| `shared/music/misteriosa.mp3` | Misteriosa | c07-tema, c17-mistico | Bucle |
| `shared/music/temporal.mp3` | Temporal (TVA, retro, relojes) | c08-tema, c10-tema | Bucle |
| `shared/music/cosmica.mp3` | Cósmica | c03-tema, c05-esperanza, c19-renacimiento | Bucle |
| `shared/music/amenazante.mp3` | Amenazante | c04-tema, c14-tema, c16-galactus, c18-amenaza, c19-colapso, c20-informe, c20-operaciones | Bucle |
| `shared/music/imperial.mp3` | Imperial | c17-tema, c19-battleworld | Bucle |
| `shared/music/retrofuturista.mp3` | Retrofuturista | c16-tema, c19-clasico | Bucle |

Notas:

- c11 («gamberro») y c13 (solemne, africano y mesoamericano) pierden identidad propia. Si se nota, se pueden añadir después `c11` y `c13` como piezas propias (+2) sin tocar nada más.
- Solo música con licencia libre o adquirida: nada de bandas sonoras de las películas (lo deja claro la nota de c09).
- **Detalle técnico:** `playMusic` compara la ruta original para decidir si cambia de pista. Con alias, c20 escena 4 (`informe` → `operaciones`, misma pieza) volvería a arrancar el tema desde el principio. Hay que comparar la ruta ya resuelta (1–2 líneas en `audio.ts`).

### 4.2 Efectos: 85 → 17 archivos recomendados

Cada uno de los 73 efectos de capítulo ya tiene un respaldo sintetizado (uno de los 12 globales). **Basta con el sintetizado** cuando el sonido es de interfaz o ciencia ficción, porque ahí la síntesis encaja:

- `scan`: `senal`, `holograma`, `sonar`, `deteccion`, `cerebro`, `puente`, `television`, `doombot`, `modulo`
- `boot`: `nanotecnologia`, `tecnologia`, `herbie`, `acceso`
- `alarm`: `interferencia`, `alarma`, `centinela`, `fallo`, `alerta-tva`, `incursion`
- `unlock`: `reclutamiento`, `medalla`, `creacion`
- `whoosh`: `tempad`, `anillos`, `encoger`, `teletransporte`, `intercambio`, `estirar`, `plataforma-temporal`, `portal-cuantico`, `silver-surfer`, `llamarada`, `grimorio`, `silencio`
- `reveal` / `select`: `hierba`, `sentry`, `carta-cargada`, `transformacion`, `campo-fuerza`, `runa`, `revelacion`, `flash`
- Los 12 globales (`hover`, `select`, `correct`, `wrong`…).

**Hace falta un archivo** cuando el sonido es físico o característico y el sintetizado no lo evoca (o directamente no hay respaldo):

| Archivo compartido | Sustituye a | Por qué | Prioridad |
|---|---|---|---|
| `shared/sfx/doom.mp3` | `sfx/c16/doom`, `sfx/c17/doom` (c16–c20) | Sello sonoro del villano; hoy es un trueno genérico | Media |
| `shared/sfx/llamada-puerta.mp3` | `sfx/c18/llamada-puerta` | Loki llama a la puerta de Steve; hoy suena un `impact` | Media |
| `shared/sfx/garras.mp3` | `sfx/c11/garras` | Sonido icónico; el `impact` no lo evoca | Media |
| `shared/sfx/reloj.mp3` | `sfx/c18/reloj` | El tictac no se parece al `scan` | Baja |
| `shared/sfx/tocadiscos.mp3` | `sfx/c18/tocadiscos` | Ambiente de época | Baja |
| `shared/sfx/latido.mp3` | `sfx/c16/latido` | Un latido no se puede sustituir por `reveal` | Baja |
| `shared/sfx/proyector.mp3` | `sfx/c18/proyector` | Ambiente de época | Baja |
| `shared/sfx/habitacion-ambiente.mp3` | `sfx/c16/habitacion-ambiente` | **No tiene respaldo:** sin archivo, silencio | Baja |
| `shared/sfx/trueno.mp3` | global `thunder`, `sfx/c12/trueno-thor`, `sfx/c19/martillo` | Peso cinematográfico | Baja |
| `shared/sfx/impacto.mp3` | global `impact`, `sfx/c19/golpe-comic`, `sfx/c17/explosion`, `sfx/c17/forja` | Golpe cinematográfico | Baja |
| `shared/sfx/agua.mp3` | `sfx/c13/agua` | Orgánico | Baja |
| `shared/sfx/the-void.mp3` | `sfx/c14/the-void` | Textura propia | Baja |
| `shared/sfx/galactus.mp3` | `sfx/c16/galactus` | Escala | Baja |
| `shared/sfx/energia-cosmica.mp3` | `sfx/c17/energia-cosmica`, `sfx/c19/energia-cosmica` | Duplicado | Baja |
| `shared/sfx/rugido.mp3` | `sfx/c12/red-hulk` | Orgánico | Baja |
| `shared/sfx/phoenix.mp3` | `sfx/c15/phoenix` | Textura propia | Baja |
| `shared/sfx/compuerta.mp3` | `sfx/c14/compuerta`, `sfx/c13/choque` | Golpe metálico | Baja |

Todos los demás se quedan sintetizados: **no recomiendo sustituirlos.** No he podido escuchar la síntesis; la clasificación se basa en qué respaldo tiene asignado cada efecto en el código. Conviene una prueba de oído rápida en las escenas de c18 y c16.

---

## 5. Vídeos

### 5.1 Fragmentos de mayor impacto narrativo

| Momento | Archivo actual | Tipo | Cómo reproducirlo | Prioridad |
|---|---|---|---|---|
| «Avengers… assemble» | `videos/acto-1/c06/avengers-assemble.mp4` | Escena de película | Copia local autorizada | **Alta** |
| Sacrificio de Loki (propósito glorioso) | `videos/acto-2/c10/proposito-glorioso.mp4` | Escena de serie | Copia local autorizada | **Alta** |
| Doom en la mitad de créditos de First Steps | `videos/acto-4/c16/first-steps-mitad-creditos.mp4` (c16 y c17) | Escena de créditos | Copia local autorizada | **Alta** |
| Anuncio de Robert Downey Jr. (SDCC 2024) | `videos/acto-5/c17/sdcc-2024-anuncio.mp4` | Evento | Local; comprobar si Marvel lo publicó oficialmente | **Alta** |
| «Steve Rogers Will Return» | c18 + c20 → `shared/videos/trailers/steve-rogers-will-return.mp4` | Avance público | **YouTube oficial `UiMg566PREA`** (ya en `trailers.ts`) | **Alta** |
| Tráiler final de Doomsday | `videos/acto-5/c20/final-trailer.mp4` | Avance público | **YouTube oficial `hGaXQ8L_Z28`** (ya en `trailers.ts`) | **Alta** |
| Tráiler de Endgame: Encore | `videos/acto-5/c18/endgame-encore-trailer.mp4` | Avance público | YouTube `L2NAh3CIdig` (en las notas de c18; hace falta que `VideoSlot` acepte YouTube) | **Alta** |
| Official Trailer · Special Look · The Return | `videos/acto-5/c20/{official-trailer,special-look,the-return}.mp4` | Avances públicos | Falta verificar sus ids oficiales | Media |
| Nave extradimensional (poscréditos de Thunderbolts*) | `videos/acto-3/c14/nave-extradimensional.mp4` | Escena de créditos | Copia local autorizada | Alta |
| Bestia en la mitad de créditos de The Marvels | `videos/acto-4/c15/the-marvels-mitad-creditos.mp4` | Escena de créditos | Copia local autorizada | Alta |
| El traje amarillo | `videos/acto-2/c11/traje-amarillo.mp4` | Escena de película | Copia local autorizada | Alta |
| Créditos de Shang-Chi, Consejo de Kangs, advertencia de The Leader | `videos/acto-3/c12/…` (3) | Escenas de créditos | Copia local autorizada | Media |
| Hijo de T'Challa (mitad de créditos) | `videos/acto-3/c13/escena-creditos.mp4` | Escena de créditos | Copia local autorizada | Media |
| Baile final y escudo de Sam (Endgame) | `videos/acto-5/c18/endgame-baile.mp4`, `endgame-escudo-sam.mp4` | Escenas de película | Copia local autorizada | Media |

### 5.2 Clasificación de los 29 vídeos únicos

| Categoría | Vídeos | Copia local |
|---|---|---|
| **Públicos con id oficial verificado** | `steve-rogers-will-return`, `final-trailer`, `endgame-encore-trailer` | **Innecesaria** (reproductor oficial bajo demanda). Solo conviene si se presenta sin conexión. |
| **Públicos sin id verificado** | `official-trailer`, `special-look`, `the-return` | Innecesaria en cuanto se verifiquen los ids. |
| **Escenas de películas o series** | `avengers-assemble`, `orientacion-miss-minutes`, `proposito-glorioso`, `traje-amarillo`, `entrevista-happy`, 4 de c12, 3 de c13, 2 de c14, c15, c16, `endgame-baile`, `endgame-escudo-sam` (19) | Solo copia **autorizada** o un clip oficial publicado por Marvel (habría que verificarlo uno a uno). No se descarga nada protegido. |
| **Evento** | `sdcc-2024-anuncio` | Comprobar si hay publicación oficial. |
| **Exclusivos, no disponibles** | `sdcc-2026` (Hall H), `encore-look` (solo en cines) | No existen públicamente: el marcador actual ya lo explica. **Excluir** (con sus 2 miniaturas). |
| **Montajes de fondo** | `apertura` (c20), `origen-universo` (c03) | Prioridad baja: la atmósfera Three.js y el Canvas ya cumplen. |

Los únicos ids de YouTube verificados que hay en el código son `UiMg566PREA`, `hGaXQ8L_Z28` y `L2NAh3CIdig`. **No he añadido ni comprobado ningún enlace nuevo.**

---

## 6. Propuesta de arquitectura: biblioteca compartida

### 6.1 Viabilidad: sí, **conservando todas las rutas actuales**

Todos los componentes resuelven sus rutas con `asset()` / `hasAsset()` ([src/lib/asset.ts](src/lib/asset.ts)). Basta con un alias en ese punto para que cada ruta actual apunte a un archivo único, **sin tocar ninguno de los 20 capítulos ni los más de 40 componentes** que muestran recursos.

```
public/assets/
  shared/
    characters/   <personaje>[--<versión>].jpg   3:4
    locations/    <lugar>.jpg                    16:9
    stills/       <obra>-<momento>.jpg           16:9  (fotogramas de revelaciones)
    posters/      <título>.jpg                   2:3
    comics/       <serie>-<número>-<año>.jpg     3:4
    objects/      <objeto>.png                   transparente (gemas, guantelete, armadura, símbolo X)
    music/        <atmósfera>.mp3
    sfx/          <efecto>.mp3
    videos/
      clips/      <obra>-<momento>.mp4
      trailers/   <id>.mp4
  images/ videos/ music/ sfx/ models/    ← rutas actuales: siguen funcionando como anulación por capítulo
src/data/assetLibrary.ts                ← catálogo: una entrada por recurso compartido
```

Formato del catálogo (una entrada por **archivo**, con las rutas antiguas a las que sirve, para que sea fácil de auditar):

```ts
{ file: 'shared/characters/peggy-carter.jpg', kind: 'character', name: 'Peggy Carter', version: 'MCU · años 40',
  serves: ['images/acto-1/c01/peggy-carter.jpg', 'images/acto-5/c17/peggy-carter.jpg', 'images/acto-5/c18/cast/peggy-carter.jpg'] }
```

Orden de resolución dentro de `asset()` / `hasAsset()`:

1. Si existe el archivo en la **ruta original** → se usa (permite una versión propia de un capítulo concreto).
2. Si no, y la ruta tiene alias con su archivo compartido presente → se usa el compartido.
3. Si no → no disponible: respaldo vectorial o sintetizado, como ahora (sin 404).

El alias puede **cambiar la extensión**: `Face` siempre pide `.jpg`, pero el compartido puede ser `.webp` o `.png` (Miss Minutes).

### 6.2 Alternativas descartadas

| Opción | Motivo |
|---|---|
| Copiar el archivo a cada carpeta | Es justo lo que se quiere evitar. |
| Enlaces simbólicos | En Windows exigen modo desarrollador; Git en Windows los guarda como texto (`core.symlinks=false`); comportamiento incierto en el artefacto de GitHub Pages. |
| Copiar en el build (plugin de Vite) | El repositorio quedaría limpio, pero `dist/` se duplicaría (más MB que desplegar) y el servidor de desarrollo necesitaría reescrituras. Viable, pero más pesado que el alias. |
| Reescrituras en el servidor | GitHub Pages es estático: no las admite. |

### 6.3 Efecto en las piezas existentes

| Pieza | Cambio necesario |
|---|---|
| Manifiesto automático (`vite.config.ts`) | **Ninguno:** ya recorre `public/assets` de forma recursiva, así que incluye `shared/`. Opcional: avisar en el build de alias rotos o de archivos que duplican uno compartido. |
| `asset()` / `hasAsset()` | **El único cambio esencial:** resolver alias con la precedencia del §6.1. |
| `AssetOr`, `Poster`, `GemIcon`, `Face`/`Portrait` de cada kit, `MediaBlocks`, fondos de `SceneView`, `TrailerPlayer`, `Opening20`, `DoomArmorInspector` | Ninguno. |
| `AssetSlot` (c01) | Funciona igual, pero su marcador muestra `assets/<ruta original>`: conviene que muestre la ruta compartida donde hay que dejar el archivo (1 línea). |
| `VideoSlot` (c06, c08, c10–c18) | Ninguno para archivos locales. Opcional: aceptar un id de YouTube con el mismo patrón que `TrailerPlayer` (necesario para el avance y el tráiler de Encore de c18 sin copia local). |
| `audio.ts` (música, efectos, `playClip`) | Resolución: ninguno. Comparar la pista ya resuelta en `playMusic` (§4.1). |
| `AUDIO_LIBRARY` | Dar rutas por defecto a los 12 globales y a `intro`/`menu` (seguro: `hasAsset` evita peticiones a archivos que no existen). |
| Ids de c17 | El alias absorbe la discrepancia `cynthia`/`werner` sin tocar el capítulo. |
| ASSETS.md | Reestructurarlo por recurso compartido, idealmente **generado desde el catálogo** con un script `npm run assets:report`, para que los totales no vuelvan a desincronizarse como en c19 y c20. |

---

## 7. Dependencias técnicas

1. **Alias en `src/lib/asset.ts`** + catálogo `src/data/assetLibrary.ts`. Sin esto, cada personaje repetido habría que copiarlo varias veces.
2. Ajustes pequeños: marcador de `AssetSlot`, comparación de pista en `playMusic`, rutas por defecto de `AUDIO_LIBRARY`.
3. Opcional: id de YouTube en `VideoSlot`; ids verificados de los tres avances pendientes en `trailers.ts`.
4. Opcional: punto focal (`focus`) en el catálogo, aplicado como `object-position` en `AssetOr` y `AssetSlot`, para los recortes extremos (fichas 1:2 de c01, `nick-fury` 1:1, tablero 4:3 de c04, ficha 3:4 de Wakanda).
5. Verificación: `tsc -b`, `lint`, `build` y capturas con Chrome con GPU de las escenas que usan recursos compartidos (c01, c04, c05, c06, c12, c13, c18, c20).
6. Documentación: ASSETS.md (reestructurado), CONTEXT.md («Recursos y manifiesto»), tabla de piezas de CLAUDE.md.
7. Preparación de archivos: retratos 3:4 con el rostro en el tercio superior y centrado; JPG de calidad ~80 o WebP; 1200×1600 para los de prioridad alta y 900×1200 para el resto; fondos de 1920×1080; MP4 H.264 a 1080p o menos.

---

## 8. Cantidad estimada de archivos tras optimizar

| Etapa | Imágenes | Vídeos | Audio | Modelos | **Total** |
|---|---|---|---|---|---|
| Inventario actual | 380 | 30 | 119 | 1 | **530** |
| Solo duplicados exactos (retratos −94, imágenes −5, vídeo −1, `doom` −1) | 281 | 29 | 118 | 1 | **429** |
| + consolidación de música (34 → 10) y efectos (85 → 17) y modelo descartado | 281 | 29 | 27 | 0 | **337** |
| Excluyendo lo que no existe públicamente (2 exclusivos + 2 miniaturas) | 279 | 27 | 27 | 0 | **333** |
| **Núcleo de alto impacto (objetivo inicial)** | **139** | **13** | **16** | **0** | **≈ 168** |

- **Núcleo de ≈ 168 archivos:** 102 retratos (52 de prioridad alta + 50 media) + 37 imágenes clave + 13 escenas en local + 10 pistas de música + 6 efectos. Además, 6 avances se reproducen por YouTube **sin archivo**.
- Los **≈ 165 restantes** son opcionales: sin ellos la presentación está completa, porque cada uno tiene ya su respaldo (monograma, SVG, Canvas o síntesis).
- **No he forzado la reducción:** los 209 retratos únicos se mantienen en el catálogo, ninguna variante narrativa se pierde y todo hueco existente queda cubierto.

---

## 9. Retratos que hay que conseguir

**Ruta base:** `public/assets/shared/characters/`. Los **actores son solo una referencia para buscar la imagen** y hay que verificarlos; `—` indica que no lo he consignado por no estar seguro o porque no aplica (personajes animados o de cómic). Los capítulos incluyen los que reutilizan el retrato desde otra carpeta (c06 ← c05; c18 ← c10, c12; c19 escena 12 ← c13; c20 ← `rosterData.ts`).

| # | Personaje | Versión / etapa narrativa | Actor | Archivo propuesto | Ruta propuesta | Proporción | Resolución | Capítulos | Rutas actuales que sustituye | Prioridad |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Alexei Shostakov / Red Guardian | MCU · Tierra-616 | David Harbour | `alexei-shostakov.jpg` | `shared/characters/` | 3:4 | 1200×1600 | c07, c13, c14, c20 | `images/acto-2/c07/cast/alexei.jpg`<br>`images/acto-3/c13/cast/red-guardian.jpg`<br>`images/acto-3/c14/cast/red-guardian.jpg` | Alta |
| 2 | Attuma | MCU · Talokan | Alex Livinalli | `attuma.jpg` | `shared/characters/` | 3:4 | 1200×1600 | c13, c20 | `images/acto-3/c13/cast/attuma.jpg` | Alta |
| 3 | Ben Grimm / La Cosa | Tierra-828 (First Steps) | Ebon Moss-Bachrach | `ben-grimm--828.jpg` | `shared/characters/` | 3:4 | 1200×1600 | c16, c20 | `images/acto-4/c16/cast/ben-grimm.jpg` | Alta |
| 4 | Bob Reynolds / Sentry | MCU · Thunderbolts* | Lewis Pullman | `bob-reynolds.jpg` | `shared/characters/` | 3:4 | 1200×1600 | c14, c20 | `images/acto-3/c14/cast/bob.jpg` | Alta |
| 5 | Bruce Banner (Profesor Hulk) | MCU · después de Endgame | Mark Ruffalo | `bruce-banner.jpg` | `shared/characters/` | 3:4 | 1200×1600 | c07, c12, c18, c20 | `images/acto-2/c07/cast/bruce.jpg`<br>`images/acto-3/c12/cast/bruce-banner.jpg` | Alta |
| 6 | Bucky Barnes | MCU · actual (Nuevos Avengers) | Sebastian Stan | `bucky-barnes.jpg` | `shared/characters/` | 3:4 | 1200×1600 | c04, c05, c06, c07, c12, c13, c14, c18, c20 | `images/acto-1/c04/heroes/bucky.jpg`<br>`images/acto-1/c04/tablero-bucky.jpg`<br>`images/acto-1/c05/cast/bucky.jpg`<br>`images/acto-2/c07/cast/bucky.jpg`<br>`images/acto-3/c13/cast/bucky.jpg`<br>`images/acto-3/c14/cast/bucky.jpg`<br>`images/acto-3/c12/cast/bucky-barnes.jpg` (falta en ASSETS.md) | Alta |
| 7 | Carol Danvers / Capitana Marvel | MCU · Tierra-616 | Brie Larson | `carol-danvers.jpg` | `shared/characters/` | 3:4 | 1200×1600 | c05, c06, c12, c15 | `images/acto-1/c05/cast/carol.jpg`<br>`images/acto-3/c12/cast/carol-danvers.jpg`<br>`images/acto-4/c15/cast/carol-danvers.jpg` | Alta |
| 8 | Casey | MCU · TVA | Eugene Cordero | `casey.jpg` | `shared/characters/` | 3:4 | 1200×1600 | c08, c10, c18, c20 | `images/acto-2/c08/cast/casey.jpg`<br>`images/acto-2/c10/cast/casey.jpg` | Alta |
| 9 | Cassie Lang | MCU · Quantumania | Kathryn Newton | `cassie-lang.jpg` | `shared/characters/` | 3:4 | 1200×1600 | c12, c20 | `images/acto-3/c12/cast/cassie-lang.jpg` | Alta |
| 10 | Charles Xavier / Profesor X | Películas de X-Men (Fox) | Patrick Stewart | `charles-xavier--x-men.jpg` | `shared/characters/` | 3:4 | 1200×1600 | c15, c20 | `images/acto-4/c15/cast/charles-xavier.jpg` | Alta |
| 11 | Clint Barton / Hawkeye | MCU · Tierra-616 | Jeremy Renner | `clint-barton.jpg` | `shared/characters/` | 3:4 | 1200×1600 | c01, c04, c05, c06, c07, c12 | `images/acto-1/c01/expediente-hawkeye.jpg`<br>`images/acto-1/c04/heroes/hawkeye.jpg`<br>`images/acto-1/c05/cast/hawkeye.jpg`<br>`images/acto-2/c07/cast/clint.jpg`<br>`images/acto-3/c12/cast/clint-barton.jpg` | Alta |
| 12 | Victor von Doom / Doctor Doom | MCU · First Steps → Doomsday (material oficial) | Robert Downey Jr. | `doctor-doom--mcu.jpg` | `shared/characters/` | 3:4 | 1200×1600 | c16, c17, c20 | `images/acto-4/c16/cast/doctor-doom.jpg`<br>`images/acto-5/c17/cine/downey-doomsday.jpg` | Alta |
| 13 | Stephen Strange / Doctor Strange | MCU · Tierra-616 | Benedict Cumberbatch | `doctor-strange.jpg` | `shared/characters/` | 3:4 | 1200×1600 | c05, c06, c09, c12, c20 | `images/acto-1/c05/cast/strange.jpg`<br>`images/acto-2/c09/cast/strange.jpg`<br>`images/acto-3/c12/cast/doctor-strange.jpg` | Alta |
| 14 | Erik Lehnsherr / Magneto | Películas de X-Men (Fox) | Ian McKellen | `erik-lehnsherr.jpg` | `shared/characters/` | 3:4 | 1200×1600 | c15, c20 | `images/acto-4/c15/cast/erik-lehnsherr.jpg` | Alta |
| 15 | Franklin Richards | Tierra-828 (First Steps) | — | `franklin-richards--828.jpg` | `shared/characters/` | 3:4 | 1200×1600 | c16, c20 | `images/acto-4/c16/cast/franklin-richards.jpg` | Alta |
| 16 | Ava Starr / Ghost | MCU · Tierra-616 | Hannah John-Kamen | `ghost.jpg` | `shared/characters/` | 3:4 | 1200×1600 | c13, c14, c20 | `images/acto-3/c13/cast/ghost.jpg`<br>`images/acto-3/c14/cast/ghost.jpg` | Alta |
| 17 | Hank McCoy / Bestia | Películas de X-Men · The Marvels | Kelsey Grammer | `hank-mccoy.jpg` | `shared/characters/` | 3:4 | 1200×1600 | c15, c20 | `images/acto-4/c15/cast/hank-mccoy.jpg` | Alta |
| 18 | Bruce Banner / Hulk | MCU · Saga del Infinito (Hulk clásico) | Mark Ruffalo | `hulk.jpg` | `shared/characters/` | 3:4 | 1200×1600 | c01, c05, c06 | `images/acto-1/c01/expediente-hulk.jpg`<br>`images/acto-1/c05/cast/hulk.jpg` | Alta |
| 19 | Joaquin Torres / Falcon | MCU · Brave New World | Danny Ramirez | `joaquin-torres.jpg` | `shared/characters/` | 3:4 | 1200×1600 | c12, c20 | `images/acto-3/c12/cast/joaquin-torres.jpg` | Alta |
| 20 | John Walker / U.S. Agent | MCU · Tierra-616 | Wyatt Russell | `john-walker.jpg` | `shared/characters/` | 3:4 | 1200×1600 | c07, c13, c14, c20 | `images/acto-2/c07/cast/walker.jpg`<br>`images/acto-3/c13/cast/us-agent.jpg`<br>`images/acto-3/c14/cast/us-agent.jpg` | Alta |
| 21 | Johnny Storm / Antorcha Humana | Tierra-828 (First Steps) | Joseph Quinn | `johnny-storm--828.jpg` | `shared/characters/` | 3:4 | 1200×1600 | c16, c20 | `images/acto-4/c16/cast/johnny-storm.jpg` | Alta |
| 22 | Johnny Storm (el Vacío) | Variante de Deadpool & Wolverine | Chris Evans | `johnny-storm--evans.jpg` | `shared/characters/` | 3:4 | 1200×1600 | c11 | `images/acto-2/c11/cast/johnny-storm.jpg` | Alta |
| 23 | Kurt Wagner / Nightcrawler | Películas de X-Men (Fox) | Alan Cumming | `kurt-wagner.jpg` | `shared/characters/` | 3:4 | 1200×1600 | c15, c20 | `images/acto-4/c15/cast/kurt-wagner.jpg` | Alta |
| 24 | Loki (variante de 2012) | MCU · Loki T1–T2 (TVA → final del tiempo) | Tom Hiddleston | `loki--variante-2012.jpg` | `shared/characters/` | 3:4 | 1200×1600 | c08, c10, c18, c20 | `images/acto-2/c08/cast/loki.jpg`<br>`images/acto-2/c10/cast/loki.jpg` | Alta |
| 25 | M'Baku | MCU · Wakanda Forever | Winston Duke | `mbaku.jpg` | `shared/characters/` | 3:4 | 1200×1600 | c13, c20 | `images/acto-3/c13/cast/mbaku.jpg` | Alta |
| 26 | Miss Minutes | MCU · TVA (PNG con transparencia) | Tara Strong (voz) | `miss-minutes.png` | `shared/characters/` | 3:4 | 1200×1600 | c08, c10 | `images/acto-2/c08/miss-minutes.png`<br>`images/acto-2/c10/cast/miss-minutes.jpg` | Alta |
| 27 | Mobius | MCU · TVA | Owen Wilson | `mobius.jpg` | `shared/characters/` | 3:4 | 1200×1600 | c08, c10, c18, c20 | `images/acto-2/c08/cast/mobius.jpg`<br>`images/acto-2/c10/cast/mobius.jpg` | Alta |
| 28 | Monica Rambeau | MCU · WandaVision → The Marvels | Teyonah Parris | `monica-rambeau.jpg` | `shared/characters/` | 3:4 | 1200×1600 | c07, c15, c20 | `images/acto-2/c07/cast/monica.jpg`<br>`images/acto-4/c15/cast/monica-rambeau.jpg` | Alta |
| 29 | Namor | MCU · Talokan (Tierra-616) | Tenoch Huerta Mejía | `namor.jpg` | `shared/characters/` | 3:4 | 1200×1600 | c13, c15, c19, c20 | `images/acto-3/c13/cast/namor.jpg`<br>`images/acto-4/c15/cast/namor.jpg` | Alta |
| 30 | Namora | MCU · Talokan | Mabel Cadena | `namora.jpg` | `shared/characters/` | 3:4 | 1200×1600 | c13, c20 | `images/acto-3/c13/cast/namora.jpg` | Alta |
| 31 | Natasha Romanoff / Black Widow | MCU · Tierra-616 | Scarlett Johansson | `natasha-romanoff.jpg` | `shared/characters/` | 3:4 | 1200×1600 | c01, c04, c05, c06, c07, c12 | `images/acto-1/c01/expediente-black-widow.jpg`<br>`images/acto-1/c04/heroes/widow.jpg`<br>`images/acto-1/c05/cast/widow.jpg`<br>`images/acto-2/c07/cast/natasha.jpg`<br>`images/acto-3/c12/cast/natasha-romanoff.jpg` | Alta |
| 32 | Nick Fury | MCU · Tierra-616 | Samuel L. Jackson | `nick-fury.jpg` | `shared/characters/` | 3:4 | 1200×1600 | c01, c05, c06 | `images/acto-1/c01/nick-fury.jpg`<br>`images/acto-1/c05/cast/fury.jpg` | Alta |
| 33 | Ouroboros (OB) | MCU · TVA | Ke Huy Quan | `ouroboros.jpg` | `shared/characters/` | 3:4 | 1200×1600 | c10, c18, c20 | `images/acto-2/c10/cast/ouroboros.jpg` | Alta |
| 34 | Peggy Carter | MCU · años 40 (Tierra-616) | Hayley Atwell | `peggy-carter.jpg` | `shared/characters/` | 3:4 | 1200×1600 | c01, c17, c18, c20 | `images/acto-1/c01/peggy-carter.jpg`<br>`images/acto-5/c17/peggy-carter.jpg`<br>`images/acto-5/c18/cast/peggy-carter.jpg` | Alta |
| 35 | Peter Parker (otra realidad) | No Way Home | Andrew Garfield | `peter-parker--garfield.jpg` | `shared/characters/` | 3:4 | 1200×1600 | c09 | `images/acto-2/c09/cast/peter-3.jpg` | Alta |
| 36 | Peter Parker / Spider-Man | MCU · Tierra-616 | Tom Holland | `peter-parker--holland.jpg` | `shared/characters/` | 3:4 | 1200×1600 | c04, c05, c06, c07, c09, c20 | `images/acto-1/c04/heroes/spider.jpg`<br>`images/acto-1/c05/cast/spider.jpg`<br>`images/acto-2/c07/cast/peter.jpg`<br>`images/acto-2/c09/cast/peter-1.jpg` | Alta |
| 37 | Peter Parker (otra realidad) | No Way Home | Tobey Maguire | `peter-parker--maguire.jpg` | `shared/characters/` | 3:4 | 1200×1600 | c09 | `images/acto-2/c09/cast/peter-2.jpg` | Alta |
| 38 | Raven Darkhölme / Mystique | Películas de X-Men (Fox) | Rebecca Romijn | `raven-darkholme.jpg` | `shared/characters/` | 3:4 | 1200×1600 | c15, c20 | `images/acto-4/c15/cast/raven-darkholme.jpg` | Alta |
| 39 | Reed Richards / Mister Fantástico | Tierra-828 (First Steps) | Pedro Pascal | `reed-richards--828.jpg` | `shared/characters/` | 3:4 | 1200×1600 | c16, c20 | `images/acto-4/c16/cast/reed-richards.jpg` | Alta |
| 40 | Remy LeBeau / Gambito | El Vacío (Deadpool & Wolverine) | Channing Tatum | `remy-lebeau.jpg` | `shared/characters/` | 3:4 | 1200×1600 | c11, c15, c20 | `images/acto-2/c11/cast/gambito.jpg`<br>`images/acto-4/c15/cast/remy-lebeau.jpg` | Alta |
| 41 | Sam Wilson / Capitán América | MCU · desde Falcon and the Winter Soldier | Anthony Mackie | `sam-wilson.jpg` | `shared/characters/` | 3:4 | 1200×1600 | c07, c12, c18, c20 | `images/acto-2/c07/cast/sam.jpg`<br>`images/acto-3/c12/cast/sam-wilson.jpg` | Alta |
| 42 | Scott Lang / Ant-Man | MCU · Tierra-616 | Paul Rudd | `scott-lang.jpg` | `shared/characters/` | 3:4 | 1200×1600 | c04, c05, c06, c12, c20 | `images/acto-1/c04/heroes/ant-man.jpg`<br>`images/acto-1/c05/cast/ant-man.jpg`<br>`images/acto-3/c12/cast/scott-lang.jpg` | Alta |
| 43 | Scott Summers / Cíclope | Películas de X-Men (Fox) | James Marsden | `scott-summers.jpg` | `shared/characters/` | 3:4 | 1200×1600 | c15, c20 | `images/acto-4/c15/cast/scott-summers.jpg` | Alta |
| 44 | Shang-Chi | MCU · Tierra-616 | Simu Liu | `shang-chi.jpg` | `shared/characters/` | 3:4 | 1200×1600 | c12, c20 | `images/acto-3/c12/cast/shang-chi.jpg` | Alta |
| 45 | Shuri / Black Panther | MCU · Wakanda Forever | Letitia Wright | `shuri.jpg` | `shared/characters/` | 3:4 | 1200×1600 | c13, c20 | `images/acto-3/c13/cast/shuri.jpg` | Alta |
| 46 | Steve Rogers / Capitán América | MCU · Tierra-616 (2011–2023) | Chris Evans | `steve-rogers.jpg` | `shared/characters/` | 3:4 | 1200×1600 | c01, c04, c05, c06, c07, c12, c18, c20 | `images/acto-1/c01/expediente-capitan-america.jpg`<br>`images/acto-1/c04/heroes/cap.jpg`<br>`images/acto-1/c04/tablero-steve.jpg`<br>`images/acto-1/c05/cast/cap.jpg`<br>`images/acto-2/c07/cast/steve.jpg`<br>`images/acto-3/c12/cast/steve-rogers.jpg` | Alta |
| 47 | Steve Rogers y Peggy Carter | MCU · su «final feliz» (Endgame) | Chris Evans · Hayley Atwell | `steve-rogers--peggy-carter.jpg` | `shared/characters/` | 3:4 | 1200×1600 | c18 | `images/acto-5/c18/cast/steve-peggy.jpg` | Alta |
| 48 | Sue Storm / Mujer Invisible | Tierra-828 (First Steps) | Vanessa Kirby | `sue-storm--828.jpg` | `shared/characters/` | 3:4 | 1200×1600 | c16, c20 | `images/acto-4/c16/cast/sue-storm.jpg` | Alta |
| 49 | Thor | MCU · Tierra-616 | Chris Hemsworth | `thor.jpg` | `shared/characters/` | 3:4 | 1200×1600 | c01, c05, c06, c07, c12, c20 | `images/acto-1/c01/expediente-thor.jpg`<br>`images/acto-1/c05/cast/thor.jpg`<br>`images/acto-2/c07/cast/thor.jpg`<br>`images/acto-3/c12/cast/thor.jpg` | Alta |
| 50 | Tony Stark / Iron Man | MCU · Saga del Infinito (Tierra-616) | Robert Downey Jr. | `tony-stark.jpg` | `shared/characters/` | 3:4 | 1200×1600 | c01, c04, c05, c06, c07, c12 | `images/acto-1/c01/expediente-iron-man.jpg`<br>`images/acto-1/c04/heroes/iron-man.jpg`<br>`images/acto-1/c04/tablero-tony.jpg`<br>`images/acto-1/c05/cast/iron-man.jpg`<br>`images/acto-2/c07/cast/tony.jpg`<br>`images/acto-3/c12/cast/tony-stark.jpg` | Alta |
| 51 | Wolverine (traje amarillo) | Variante (Deadpool & Wolverine) | Hugh Jackman | `wolverine--deadpool-wolverine.jpg` | `shared/characters/` | 3:4 | 1200×1600 | c11, c20 | `images/acto-2/c11/cast/wolverine.jpg` | Alta |
| 52 | Yelena Belova | MCU · Tierra-616 | Florence Pugh | `yelena-belova.jpg` | `shared/characters/` | 3:4 | 1200×1600 | c07, c13, c14, c20 | `images/acto-2/c07/cast/yelena.jpg`<br>`images/acto-3/c13/cast/yelena.jpg`<br>`images/acto-3/c14/cast/yelena.jpg` | Alta |
| 53 | America Chavez | MCU · Multiverse of Madness | Xochitl Gomez | `america-chavez.jpg` | `shared/characters/` | 3:4 | 900×1200 | c09 | `images/acto-2/c09/cast/america.jpg` | Media |
| 54 | Aquel que Permanece | MCU · Loki (Ciudadela) | Jonathan Majors | `aquel-que-permanece.jpg` | `shared/characters/` | 3:4 | 900×1200 | c08, c10, c12 | `images/acto-2/c08/cast/he-who-remains.jpg`<br>`images/acto-2/c10/cast/he-who-remains.jpg`<br>`images/acto-3/c12/cast/aquel-que-permanece.jpg` | Media |
| 55 | Bucky Barnes | MCU · 1943 (se muestra en sepia) | Sebastian Stan | `bucky-barnes--1943.jpg` | `shared/characters/` | 3:4 | 900×1200 | c04 | `images/acto-1/c04/bucky-1943.jpg` | Media |
| 56 | El Soldado del Invierno | MCU · máscara y brazo metálico | Sebastian Stan | `bucky-barnes--soldado-invierno.jpg` | `shared/characters/` | 3:4 | 900×1200 | c04 | `images/acto-1/c04/soldado-invierno.jpg` | Media |
| 57 | Capitana Carter | Tierra-838 (Illuminati) | Hayley Atwell | `captain-carter--838.jpg` | `shared/characters/` | 3:4 | 900×1200 | c09 | `images/acto-2/c09/cast/captain-carter.jpg` | Media |
| 58 | Cassandra Nova | El Vacío (Deadpool & Wolverine) | Emma Corrin | `cassandra-nova.jpg` | `shared/characters/` | 3:4 | 900×1200 | c11 | `images/acto-2/c11/cast/cassandra-nova.jpg` | Media |
| 59 | Charles Xavier | Tierra-838 (Illuminati) | Patrick Stewart | `charles-xavier--838.jpg` | `shared/characters/` | 3:4 | 900×1200 | c09 | `images/acto-2/c09/cast/charles-xavier.jpg` | Media |
| 60 | Clea | MCU · Multiverse of Madness (poscréditos) | Charlize Theron | `clea.jpg` | `shared/characters/` | 3:4 | 900×1200 | c09 | `images/acto-2/c09/cast/clea.jpg` | Media |
| 61 | Doctor Doom | Cómics · Secret Wars (arte autorizado) | — | `doctor-doom--comics.jpg` | `shared/characters/` | 3:4 | 900×1200 | c19 | `images/acto-5/c19/cast/doctor-doom.jpg` | Media |
| 62 | Strange siniestro | Variante (Multiverse of Madness) | Benedict Cumberbatch | `doctor-strange--siniestro.jpg` | `shared/characters/` | 3:4 | 900×1200 | c09 | `images/acto-2/c09/cast/sinister-strange.jpg` | Media |
| 63 | Drax | MCU · Guardianes | Dave Bautista | `drax.jpg` | `shared/characters/` | 3:4 | 900×1200 | c03, c05, c06 | `images/acto-1/c03/guardianes-drax.jpg`<br>`images/acto-1/c05/cast/drax.jpg` | Media |
| 64 | Galactus | Tierra-828 (First Steps) | Ralph Ineson | `galactus.jpg` | `shared/characters/` | 3:4 | 900×1200 | c16 | `images/acto-4/c16/cast/galactus.jpg`<br>`images/acto-4/c16/galactus.jpg` | Media |
| 65 | Gamora | MCU · Guardianes / Infinity War | Zoe Saldaña | `gamora.jpg` | `shared/characters/` | 3:4 | 900×1200 | c03, c05, c06 | `images/acto-1/c03/guardianes-gamora.jpg`<br>`images/acto-1/c05/cast/gamora.jpg` | Media |
| 66 | God Emperor Doom | Cómics · Secret Wars (arte autorizado) | — | `god-emperor-doom--comics.jpg` | `shared/characters/` | 3:4 | 900×1200 | c19 | `images/acto-5/c19/cast/god-emperor-doom.jpg` | Media |
| 67 | Groot | MCU · Guardianes | Vin Diesel (voz) | `groot.jpg` | `shared/characters/` | 3:4 | 900×1200 | c03, c05, c06 | `images/acto-1/c03/guardianes-groot.jpg`<br>`images/acto-1/c05/cast/groot.jpg` | Media |
| 68 | Hope van Dyne / Wasp | MCU · Tierra-616 | Evangeline Lilly | `hope-van-dyne.jpg` | `shared/characters/` | 3:4 | 900×1200 | c05, c06, c12 | `images/acto-1/c05/cast/wasp.jpg`<br>`images/acto-3/c12/cast/hope-van-dyne.jpg` | Media |
| 69 | Cazadora B-15 | MCU · TVA | Wunmi Mosaku | `hunter-b15.jpg` | `shared/characters/` | 3:4 | 900×1200 | c08, c10, c11 | `images/acto-2/c08/cast/hunter-b15.jpg`<br>`images/acto-2/c10/cast/hunter-b15.jpg`<br>`images/acto-2/c11/cast/hunter-b15.jpg` | Media |
| 70 | James Rhodes / War Machine | MCU · Tierra-616 | Don Cheadle | `james-rhodes.jpg` | `shared/characters/` | 3:4 | 900×1200 | c04, c05, c06 | `images/acto-1/c04/heroes/war-machine.jpg`<br>`images/acto-1/c05/cast/war-machine.jpg` | Media |
| 71 | Jane Foster / Mighty Thor | MCU · Love and Thunder | Natalie Portman | `jane-foster.jpg` | `shared/characters/` | 3:4 | 900×1200 | c12 | `images/acto-3/c12/cast/jane-foster.jpg` | Media |
| 72 | Jean Grey | Trilogía de X-Men (Fox) | Famke Janssen | `jean-grey.jpg` | `shared/characters/` | 3:4 | 900×1200 | c15 | `images/acto-4/c15/cast/jean-grey.jpg` | Media |
| 73 | Jennifer Walters / She-Hulk | MCU · She-Hulk | Tatiana Maslany | `jennifer-walters.jpg` | `shared/characters/` | 3:4 | 900×1200 | c12 | `images/acto-3/c12/cast/jennifer-walters.jpg` | Media |
| 74 | Kamala Khan / Ms. Marvel | MCU · Ms. Marvel · The Marvels | Iman Vellani | `kamala-khan.jpg` | `shared/characters/` | 3:4 | 900×1200 | c15 | `images/acto-4/c15/cast/kamala-khan.jpg` | Media |
| 75 | Kang el Conquistador | MCU · Quantumania (variante) | Jonathan Majors | `kang.jpg` | `shared/characters/` | 3:4 | 900×1200 | c12 | `images/acto-3/c12/cast/kang.jpg` | Media |
| 76 | Laura / X-23 | Logan · Deadpool & Wolverine | Dafne Keen | `laura.jpg` | `shared/characters/` | 3:4 | 900×1200 | c11, c15 | `images/acto-2/c11/cast/laura.jpg`<br>`images/acto-4/c15/cast/laura.jpg` | Media |
| 77 | Logan (2029) | Logan (2017) | Hugh Jackman | `logan--2029.jpg` | `shared/characters/` | 3:4 | 900×1200 | c11 | `images/acto-2/c11/cast/logan-2029.jpg` | Media |
| 78 | Logan / Wolverine | Trilogía de X-Men (Fox) | Hugh Jackman | `logan--x-men.jpg` | `shared/characters/` | 3:4 | 900×1200 | c15 | `images/acto-4/c15/cast/logan.jpg` | Media |
| 79 | Loki (universo principal) | MCU · muere en Infinity War | Tom Hiddleston | `loki--universo-principal.jpg` | `shared/characters/` | 3:4 | 900×1200 | c05, c06, c08 | `images/acto-1/c05/cast/loki.jpg`<br>`images/acto-2/c08/cast/loki-principal.jpg` | Media |
| 80 | Maria Rambeau / Binary | Realidad alternativa (The Marvels) | Lashana Lynch | `maria-rambeau--binary.jpg` | `shared/characters/` | 3:4 | 900×1200 | c15 | `images/acto-4/c15/cast/maria-binary.jpg` | Media |
| 81 | Okoye | MCU · Wakanda Forever | Danai Gurira | `okoye.jpg` | `shared/characters/` | 3:4 | 900×1200 | c13 | `images/acto-3/c13/cast/okoye.jpg` | Media |
| 82 | Owen Reece / Molecule Man | Cómics · Secret Wars (arte autorizado) | — | `owen-reece--comics.jpg` | `shared/characters/` | 3:4 | 900×1200 | c19 | `images/acto-5/c19/cast/owen-reece.jpg` | Media |
| 83 | Reina Ramonda | MCU · Wakanda Forever | Angela Bassett | `ramonda.jpg` | `shared/characters/` | 3:4 | 900×1200 | c13 | `images/acto-3/c13/cast/ramonda.jpg` | Media |
| 84 | Reed Richards | Tierra-838 (Illuminati) | John Krasinski | `reed-richards--838.jpg` | `shared/characters/` | 3:4 | 900×1200 | c09 | `images/acto-2/c09/cast/reed-richards.jpg` | Media |
| 85 | Reed Richards | Cómics · Secret Wars (arte autorizado) | — | `reed-richards--comics.jpg` | `shared/characters/` | 3:4 | 900×1200 | c19 | `images/acto-5/c19/cast/reed-richards.jpg` | Media |
| 86 | Riri Williams | MCU · Wakanda Forever | Dominique Thorne | `riri-williams.jpg` | `shared/characters/` | 3:4 | 900×1200 | c13 | `images/acto-3/c13/cast/riri-williams.jpg` | Media |
| 87 | Rocket | MCU · Guardianes | Bradley Cooper (voz) | `rocket.jpg` | `shared/characters/` | 3:4 | 900×1200 | c03, c05, c06, c12 | `images/acto-1/c03/guardianes-rocket.jpg`<br>`images/acto-1/c05/cast/rocket.jpg`<br>`images/acto-3/c12/cast/rocket.jpg` | Media |
| 88 | Sam Wilson / Falcon | MCU · Saga del Infinito | Anthony Mackie | `sam-wilson--falcon.jpg` | `shared/characters/` | 3:4 | 900×1200 | c04, c05, c06 | `images/acto-1/c04/heroes/falcon.jpg`<br>`images/acto-1/c05/cast/falcon.jpg` | Media |
| 89 | Shalla-Bal / Silver Surfer | Tierra-828 (First Steps) | Julia Garner | `shalla-bal.jpg` | `shared/characters/` | 3:4 | 900×1200 | c16 | `images/acto-4/c16/cast/shalla-bal.jpg`<br>`images/acto-4/c16/silver-surfer.jpg` | Media |
| 90 | Peter Quill / Star-Lord | MCU · Guardianes | Chris Pratt | `star-lord.jpg` | `shared/characters/` | 3:4 | 900×1200 | c03, c05, c06 | `images/acto-1/c03/guardianes-star-lord.jpg`<br>`images/acto-1/c05/cast/star-lord.jpg` | Media |
| 91 | Tormenta | Trilogía de X-Men (Fox) | Halle Berry | `storm.jpg` | `shared/characters/` | 3:4 | 900×1200 | c15 | `images/acto-4/c15/cast/storm.jpg` | Media |
| 92 | Sylvie | MCU · Loki | Sophia Di Martino | `sylvie.jpg` | `shared/characters/` | 3:4 | 900×1200 | c08, c10 | `images/acto-2/c08/cast/sylvie.jpg`<br>`images/acto-2/c10/cast/sylvie.jpg` | Media |
| 93 | T'Challa / Black Panther | MCU · Tierra-616 | Chadwick Boseman | `tchalla.jpg` | `shared/characters/` | 3:4 | 900×1200 | c04, c05, c06, c12, c13 | `images/acto-1/c04/heroes/panther.jpg`<br>`images/acto-1/c04/tablero-tchalla.jpg`<br>`images/acto-1/c05/cast/panther.jpg`<br>`images/acto-3/c12/cast/tchalla.jpg`<br>`images/acto-3/c13/cast/tchalla.jpg` | Media |
| 94 | Thaddeus Ross / Red Hulk | MCU · Brave New World | Harrison Ford | `thaddeus-ross.jpg` | `shared/characters/` | 3:4 | 900×1200 | c12 | `images/acto-3/c12/cast/thaddeus-ross.jpg` | Media |
| 95 | Toussaint (hijo de T'Challa) | MCU · Wakanda Forever | — | `toussaint.jpg` | `shared/characters/` | 3:4 | 900×1200 | c13 | `images/acto-3/c13/cast/toussaint.jpg` | Media |
| 96 | Valentina Allegra de Fontaine | MCU · Tierra-616 | Julia Louis-Dreyfus | `valentina.jpg` | `shared/characters/` | 3:4 | 900×1200 | c07, c13, c14 | `images/acto-2/c07/cast/valentina.jpg`<br>`images/acto-3/c13/cast/valentina.jpg`<br>`images/acto-3/c14/cast/valentina.jpg` | Media |
| 97 | Valkyrie | MCU · Tierra-616 | Tessa Thompson | `valkyrie.jpg` | `shared/characters/` | 3:4 | 900×1200 | c05, c06, c12 | `images/acto-1/c05/cast/valkyrie.jpg`<br>`images/acto-3/c12/cast/valkyrie.jpg` | Media |
| 98 | Vision | MCU · Tierra-616 | Paul Bettany | `vision.jpg` | `shared/characters/` | 3:4 | 900×1200 | c04, c05, c06, c07 | `images/acto-1/c04/heroes/vision.jpg`<br>`images/acto-1/c05/cast/vision.jpg`<br>`images/acto-2/c07/cast/vision.jpg` | Media |
| 99 | Wade Wilson / Deadpool | Tierra-10005 | Ryan Reynolds | `wade-wilson.jpg` | `shared/characters/` | 3:4 | 900×1200 | c11 | `images/acto-2/c11/cast/wade-wilson.jpg` | Media |
| 100 | Wanda Maximoff | MCU · hasta WandaVision | Elizabeth Olsen | `wanda-maximoff.jpg` | `shared/characters/` | 3:4 | 900×1200 | c04, c05, c06, c07 | `images/acto-1/c04/heroes/wanda.jpg`<br>`images/acto-1/c05/cast/wanda.jpg`<br>`images/acto-2/c07/cast/wanda.jpg` | Media |
| 101 | Wanda / Bruja Escarlata | MCU · Multiverse of Madness | Elizabeth Olsen | `wanda-maximoff--bruja-escarlata.jpg` | `shared/characters/` | 3:4 | 900×1200 | c09 | `images/acto-2/c09/cast/wanda.jpg` | Media |
| 102 | Wong | MCU · Tierra-616 | Benedict Wong | `wong.jpg` | `shared/characters/` | 3:4 | 900×1200 | c09, c12 | `images/acto-2/c09/cast/wong.jpg`<br>`images/acto-3/c12/cast/wong.jpg` | Media |
| 103 | Agatha Harkness | MCU · WandaVision | Kathryn Hahn | `agatha-harkness.jpg` | `shared/characters/` | 3:4 | 900×1200 | c07 | `images/acto-2/c07/cast/agatha.jpg` | Baja |
| 104 | Aneka | MCU · Wakanda Forever | Michaela Coel | `aneka.jpg` | `shared/characters/` | 3:4 | 900×1200 | c13 | `images/acto-3/c13/cast/aneka.jpg` | Baja |
| 105 | Ayo | MCU · Wakanda Forever | Florence Kasumba | `ayo.jpg` | `shared/characters/` | 3:4 | 900×1200 | c13 | `images/acto-3/c13/cast/ayo.jpg` | Baja |
| 106 | Bestia | Cómics · Secret Wars (arte autorizado) | — | `beast--comics.jpg` | `shared/characters/` | 3:4 | 900×1200 | c19 | `images/acto-5/c19/cast/beast.jpg` | Baja |
| 107 | Betty Ross | MCU · Brave New World | Liv Tyler | `betty-ross.jpg` | `shared/characters/` | 3:4 | 900×1200 | c12 | `images/acto-3/c12/cast/betty-ross.jpg` | Baja |
| 108 | Billy (hijo de Wanda) | MCU · WandaVision | — | `billy-maximoff.jpg` | `shared/characters/` | 3:4 | 900×1200 | c07 | `images/acto-2/c07/cast/billy.jpg` | Baja |
| 109 | Billy y Tommy de Tierra-838 | Tierra-838 | — | `billy-tommy--838.jpg` | `shared/characters/` | 3:4 | 900×1200 | c09 | `images/acto-2/c09/cast/boys-838.jpg` | Baja |
| 110 | Black Bolt | Tierra-838 (Illuminati) | Anson Mount | `black-bolt--838.jpg` | `shared/characters/` | 3:4 | 900×1200 | c09 | `images/acto-2/c09/cast/black-bolt.jpg` | Baja |
| 111 | Black Bolt | Cómics · Secret Wars (arte autorizado) | — | `black-bolt--comics.jpg` | `shared/characters/` | 3:4 | 900×1200 | c19 | `images/acto-5/c19/cast/black-bolt.jpg` | Baja |
| 112 | Black Panther | Cómics · Secret Wars (arte autorizado) | — | `black-panther--comics.jpg` | `shared/characters/` | 3:4 | 900×1200 | c19 | `images/acto-5/c19/cast/black-panther.jpg` | Baja |
| 113 | Black Swan | Cómics · Secret Wars (arte autorizado) | — | `black-swan--comics.jpg` | `shared/characters/` | 3:4 | 900×1200 | c19 | `images/acto-5/c19/cast/black-swan.jpg` | Baja |
| 114 | Blade | El Vacío (Deadpool & Wolverine) | Wesley Snipes | `blade.jpg` | `shared/characters/` | 3:4 | 900×1200 | c11 | `images/acto-2/c11/cast/blade.jpg` | Baja |
| 115 | Bolivar Trask | Days of Future Past | Peter Dinklage | `bolivar-trask.jpg` | `shared/characters/` | 3:4 | 900×1200 | c15 | `images/acto-4/c15/cast/bolivar-trask.jpg` | Baja |
| 116 | Cable | Tierra-10005 | Josh Brolin | `cable.jpg` | `shared/characters/` | 3:4 | 900×1200 | c11 | `images/acto-2/c11/cast/cable.jpg` | Baja |
| 117 | Charles Xavier (2029) | Logan (2017) | Patrick Stewart | `charles-xavier--logan.jpg` | `shared/characters/` | 3:4 | 900×1200 | c11 | `images/acto-2/c11/cast/charles-xavier.jpg` | Baja |
| 118 | Christine Palmer | MCU · Multiverse of Madness | Rachel McAdams | `christine-palmer.jpg` | `shared/characters/` | 3:4 | 900×1200 | c09 | `images/acto-2/c09/cast/christine.jpg` | Baja |
| 119 | Colossus | Trilogía de X-Men (Fox) | Daniel Cudmore | `colossus.jpg` | `shared/characters/` | 3:4 | 900×1200 | c15 | `images/acto-4/c15/cast/colossus.jpg` | Baja |
| 120 | Corvus Glaive | Cómics · Secret Wars (arte autorizado) | — | `corvus-glaive--comics.jpg` | `shared/characters/` | 3:4 | 900×1200 | c19 | `images/acto-5/c19/cast/corvus-glaive.jpg` | Baja |
| 121 | Cíclope | Cómics · Secret Wars (arte autorizado) | — | `cyclops--comics.jpg` | `shared/characters/` | 3:4 | 900×1200 | c19 | `images/acto-5/c19/cast/cyclops.jpg` | Baja |
| 122 | Cynthia von Doom | Cómics (ilustración autorizada) | — | `cynthia-von-doom--comics.jpg` | `shared/characters/` | 3:4 | 900×1200 | c17 | `images/acto-5/c17/cast/cynthia-von-doom.jpg` | Baja |
| 123 | Dar-Benn | MCU · The Marvels | Zawe Ashton | `dar-benn.jpg` | `shared/characters/` | 3:4 | 900×1200 | c15 | `images/acto-4/c15/cast/dar-benn.jpg` | Baja |
| 124 | Dientes de Sable | El Vacío (Deadpool & Wolverine) | Tyler Mane | `dientes-de-sable.jpg` | `shared/characters/` | 3:4 | 900×1200 | c11 | `images/acto-2/c11/cast/dientes-de-sable.jpg` | Baja |
| 125 | Doctor Doom | Fantastic Four (2015) | Toby Kebbell | `doctor-doom--kebbell-2015.jpg` | `shared/characters/` | 3:4 | 900×1200 | c17 | `images/acto-5/c17/cine/kebbell-2015.jpg` | Baja |
| 126 | Doctor Doom | Fantastic Four (2005) | Julian McMahon | `doctor-doom--mcmahon-2005.jpg` | `shared/characters/` | 3:4 | 900×1200 | c17 | `images/acto-5/c17/cine/mcmahon-2005.jpg` | Baja |
| 127 | Doctor Doom | Rise of the Silver Surfer (2007) | Julian McMahon | `doctor-doom--mcmahon-2007.jpg` | `shared/characters/` | 3:4 | 900×1200 | c17 | `images/acto-5/c17/cine/mcmahon-2007.jpg` | Baja |
| 128 | Doctor Octopus | Universo de Maguire (No Way Home) | Alfred Molina | `doctor-octopus.jpg` | `shared/characters/` | 3:4 | 900×1200 | c09 | `images/acto-2/c09/cast/doctor-octopus.jpg` | Baja |
| 129 | Strange de Tierra-838 | Tierra-838 | Benedict Cumberbatch | `doctor-strange--838.jpg` | `shared/characters/` | 3:4 | 900×1200 | c09 | `images/acto-2/c09/cast/strange-838.jpg` | Baja |
| 130 | Doctor Strange | Cómics · Secret Wars (arte autorizado) | — | `doctor-strange--comics.jpg` | `shared/characters/` | 3:4 | 900×1200 | c19 | `images/acto-5/c19/cast/doctor-strange.jpg` | Baja |
| 131 | Strange defensor | Variante (Multiverse of Madness) | Benedict Cumberbatch | `doctor-strange--defensor.jpg` | `shared/characters/` | 3:4 | 900×1200 | c09 | `images/acto-2/c09/cast/defender-strange.jpg` | Baja |
| 132 | Domino | Tierra-10005 | Zazie Beetz | `domino.jpg` | `shared/characters/` | 3:4 | 900×1200 | c11 | `images/acto-2/c11/cast/domino.jpg` | Baja |
| 133 | General Dox | MCU · TVA | Kate Dickie | `dox.jpg` | `shared/characters/` | 3:4 | 900×1200 | c10 | `images/acto-2/c10/cast/dox.jpg` | Baja |
| 134 | Dreykov | MCU · Black Widow | Ray Winstone | `dreykov.jpg` | `shared/characters/` | 3:4 | 900×1200 | c07 | `images/acto-2/c07/cast/dreykov.jpg` | Baja |
| 135 | Electro | Universo de Garfield (No Way Home) | Jamie Foxx | `electro.jpg` | `shared/characters/` | 3:4 | 900×1200 | c09 | `images/acto-2/c09/cast/electro.jpg` | Baja |
| 136 | Elektra | El Vacío (Deadpool & Wolverine) | Jennifer Garner | `elektra.jpg` | `shared/characters/` | 3:4 | 900×1200 | c11 | `images/acto-2/c11/cast/elektra.jpg` | Baja |
| 137 | Everett Ross | MCU · Wakanda Forever | Martin Freeman | `everett-ross.jpg` | `shared/characters/` | 3:4 | 900×1200 | c13 | `images/acto-3/c13/cast/everett-ross.jpg` | Baja |
| 138 | Franklin Richards | Cómics · Secret Wars (arte autorizado) | — | `franklin-richards--comics.jpg` | `shared/characters/` | 3:4 | 900×1200 | c19 | `images/acto-5/c19/cast/franklin-richards.jpg` | Baja |
| 139 | Gamora (variante de 2014) | MCU · Guardianes Vol. 3 | Zoe Saldaña | `gamora--2014.jpg` | `shared/characters/` | 3:4 | 900×1200 | c12 | `images/acto-3/c12/cast/gamora-2014.jpg` | Baja |
| 140 | Gorr | MCU · Love and Thunder | Christian Bale | `gorr.jpg` | `shared/characters/` | 3:4 | 900×1200 | c12 | `images/acto-3/c12/cast/gorr.jpg` | Baja |
| 141 | Duende Verde | Universo de Maguire (No Way Home) | Willem Dafoe | `green-goblin.jpg` | `shared/characters/` | 3:4 | 900×1200 | c09 | `images/acto-2/c09/cast/green-goblin.jpg` | Baja |
| 142 | Hank Pym | MCU · Quantumania | Michael Douglas | `hank-pym.jpg` | `shared/characters/` | 3:4 | 900×1200 | c12 | `images/acto-3/c12/cast/hank-pym.jpg` | Baja |
| 143 | Happy Hogan | MCU · Tierra-616 | Jon Favreau | `happy-hogan.jpg` | `shared/characters/` | 3:4 | 900×1200 | c09, c11 | `images/acto-2/c09/cast/happy.jpg`<br>`images/acto-2/c11/cast/happy-hogan.jpg` | Baja |
| 144 | Heimdall | MCU · Tierra-616 | Idris Elba | `heimdall.jpg` | `shared/characters/` | 3:4 | 900×1200 | c05, c06 | `images/acto-1/c05/cast/heimdall.jpg` | Baja |
| 145 | Helmut Zemo | MCU · Tierra-616 | Daniel Brühl | `helmut-zemo.jpg` | `shared/characters/` | 3:4 | 900×1200 | c04, c07 | `images/acto-1/c04/tablero-zemo.jpg`<br>`images/acto-2/c07/cast/zemo.jpg` | Baja |
| 146 | H.E.R.B.I.E. | Tierra-828 (First Steps) | — | `herbie.jpg` | `shared/characters/` | 3:4 | 900×1200 | c16 | `images/acto-4/c16/cast/herbie.jpg` | Baja |
| 147 | Iceman | Trilogía de X-Men (Fox) | Shawn Ashmore | `iceman.jpg` | `shared/characters/` | 3:4 | 900×1200 | c15 | `images/acto-4/c15/cast/iceman.jpg` | Baja |
| 148 | Isaiah Bradley | MCU · Tierra-616 | Carl Lumbly | `isaiah-bradley.jpg` | `shared/characters/` | 3:4 | 900×1200 | c07, c12 | `images/acto-2/c07/cast/isaiah.jpg`<br>`images/acto-3/c12/cast/isaiah-bradley.jpg` | Baja |
| 149 | Jane Foster | Cómics · Secret Wars (arte autorizado) | — | `jane-foster--comics.jpg` | `shared/characters/` | 3:4 | 900×1200 | c19 | `images/acto-5/c19/cast/jane-foster.jpg` | Baja |
| 150 | Janet van Dyne | MCU · Quantumania | Michelle Pfeiffer | `janet-van-dyne.jpg` | `shared/characters/` | 3:4 | 900×1200 | c12 | `images/acto-3/c12/cast/janet-van-dyne.jpg` | Baja |
| 151 | Juggernaut | El Vacío (Deadpool & Wolverine) | — | `juggernaut.jpg` | `shared/characters/` | 3:4 | 900×1200 | c11 | `images/acto-2/c11/cast/juggernaut.jpg` | Baja |
| 152 | Karli Morgenthau | MCU · Falcon and the Winter Soldier | Erin Kellyman | `karli-morgenthau.jpg` | `shared/characters/` | 3:4 | 900×1200 | c07 | `images/acto-2/c07/cast/karli.jpg` | Baja |
| 153 | Kate Bishop | MCU · Hawkeye | Hailee Steinfeld | `kate-bishop.jpg` | `shared/characters/` | 3:4 | 900×1200 | c07 | `images/acto-2/c07/cast/kate.jpg` | Baja |
| 154 | Katy | MCU · Shang-Chi | Awkwafina | `katy.jpg` | `shared/characters/` | 3:4 | 900×1200 | c12 | `images/acto-3/c12/cast/katy.jpg` | Baja |
| 155 | Erik Killmonger | MCU · plano ancestral | Michael B. Jordan | `killmonger.jpg` | `shared/characters/` | 3:4 | 900×1200 | c13 | `images/acto-3/c13/cast/killmonger.jpg` | Baja |
| 156 | Wilson Fisk / Kingpin | MCU · Hawkeye | Vincent D'Onofrio | `kingpin.jpg` | `shared/characters/` | 3:4 | 900×1200 | c07 | `images/acto-2/c07/cast/kingpin.jpg` | Baja |
| 157 | Kitty Pryde | Trilogía de X-Men (Fox) | Elliot Page | `kitty-pryde.jpg` | `shared/characters/` | 3:4 | 900×1200 | c15 | `images/acto-4/c15/cast/kitty-pryde.jpg` | Baja |
| 158 | Lemar Hoskins | MCU · Falcon and the Winter Soldier | Clé Bennett | `lemar-hoskins.jpg` | `shared/characters/` | 3:4 | 900×1200 | c07 | `images/acto-2/c07/cast/lemar.jpg` | Baja |
| 159 | Lagarto | Universo de Garfield (No Way Home) | Rhys Ifans | `lizard.jpg` | `shared/characters/` | 3:4 | 900×1200 | c09 | `images/acto-2/c09/cast/lizard.jpg` | Baja |
| 160 | Loki caimán | MCU · Loki T1 (variante) | — | `loki--caiman.jpg` | `shared/characters/` | 3:4 | 900×1200 | c08 | `images/acto-2/c08/cast/alligator-loki.jpg` | Baja |
| 161 | Loki clásico | MCU · Loki T1 (variante) | Richard E. Grant | `loki--clasico.jpg` | `shared/characters/` | 3:4 | 900×1200 | c08 | `images/acto-2/c08/cast/classic-loki.jpg` | Baja |
| 162 | Loki fanfarrón | MCU · Loki T1 (variante) | DeObia Oparei | `loki--fanfarron.jpg` | `shared/characters/` | 3:4 | 900×1200 | c08 | `images/acto-2/c08/cast/boastful-loki.jpg` | Baja |
| 163 | Kid Loki | MCU · Loki T1 (variante) | Jack Veal | `loki--nino.jpg` | `shared/characters/` | 3:4 | 900×1200 | c08 | `images/acto-2/c08/cast/kid-loki.jpg` | Baja |
| 164 | Presidente Loki | MCU · Loki T1 (variante) | — | `loki--presidente.jpg` | `shared/characters/` | 3:4 | 900×1200 | c08 | `images/acto-2/c08/cast/president-loki.jpg` | Baja |
| 165 | Love (hija de Gorr) | MCU · Love and Thunder | — | `love.jpg` | `shared/characters/` | 3:4 | 900×1200 | c12 | `images/acto-3/c12/cast/love.jpg` | Baja |
| 166 | Mantis | MCU · Saga del Infinito | Pom Klementieff | `mantis.jpg` | `shared/characters/` | 3:4 | 900×1200 | c05, c06 | `images/acto-1/c05/cast/mantis.jpg` | Baja |
| 167 | Maria Hill | MCU · Tierra-616 | Cobie Smulders | `maria-hill.jpg` | `shared/characters/` | 3:4 | 900×1200 | c05, c06 | `images/acto-1/c05/cast/hill.jpg` | Baja |
| 168 | Maria Rambeau / Capitana Marvel | Tierra-838 (Illuminati) | Lashana Lynch | `maria-rambeau--838.jpg` | `shared/characters/` | 3:4 | 900×1200 | c09 | `images/acto-2/c09/cast/maria-rambeau.jpg` | Baja |
| 169 | Maximus | Cómics · Secret Wars (arte autorizado) | — | `maximus--comics.jpg` | `shared/characters/` | 3:4 | 900×1200 | c19 | `images/acto-5/c19/cast/maximus.jpg` | Baja |
| 170 | May Parker | MCU · No Way Home | Marisa Tomei | `may-parker.jpg` | `shared/characters/` | 3:4 | 900×1200 | c09 | `images/acto-2/c09/cast/may.jpg` | Baja |
| 171 | Mel | MCU · Thunderbolts* | Geraldine Viswanathan | `mel.jpg` | `shared/characters/` | 3:4 | 900×1200 | c14 | `images/acto-3/c14/cast/mel.jpg` | Baja |
| 172 | Melina Vostokoff | MCU · Black Widow | Rachel Weisz | `melina-vostokoff.jpg` | `shared/characters/` | 3:4 | 900×1200 | c07 | `images/acto-2/c07/cast/melina.jpg` | Baja |
| 173 | Miles Morales | Cómics · Secret Wars (arte autorizado) | — | `miles-morales--comics.jpg` | `shared/characters/` | 3:4 | 900×1200 | c19 | `images/acto-5/c19/cast/miles-morales.jpg` | Baja |
| 174 | MJ | MCU · No Way Home | Zendaya | `mj.jpg` | `shared/characters/` | 3:4 | 900×1200 | c09 | `images/acto-2/c09/cast/mj.jpg` | Baja |
| 175 | Hombre Topo | Tierra-828 (First Steps) | Paul Walter Hauser | `mole-man.jpg` | `shared/characters/` | 3:4 | 900×1200 | c16 | `images/acto-4/c16/cast/mole-man.jpg` | Baja |
| 176 | Karl Mordo | Tierra-838 | Chiwetel Ejiofor | `mordo--838.jpg` | `shared/characters/` | 3:4 | 900×1200 | c09 | `images/acto-2/c09/cast/mordo.jpg` | Baja |
| 177 | Quentin Beck / Mysterio | MCU · Lejos de casa | Jake Gyllenhaal | `mysterio.jpg` | `shared/characters/` | 3:4 | 900×1200 | c07 | `images/acto-2/c07/cast/beck.jpg` | Baja |
| 178 | Nakia | MCU · Wakanda Forever | Lupita Nyong'o | `nakia.jpg` | `shared/characters/` | 3:4 | 900×1200 | c13 | `images/acto-3/c13/cast/nakia.jpg` | Baja |
| 179 | Namor | Cómics · Secret Wars (arte autorizado) | — | `namor--comics.jpg` | `shared/characters/` | 3:4 | 900×1200 | c19 | `images/acto-5/c19/cast/namor.jpg` | Baja |
| 180 | Nebula | MCU · Saga del Infinito | Karen Gillan | `nebula.jpg` | `shared/characters/` | 3:4 | 900×1200 | c05, c06 | `images/acto-1/c05/cast/nebula.jpg` | Baja |
| 181 | Ned Leeds | MCU · No Way Home | Jacob Batalon | `ned-leeds.jpg` | `shared/characters/` | 3:4 | 900×1200 | c09 | `images/acto-2/c09/cast/ned.jpg` | Baja |
| 182 | Paradox | TVA (Deadpool & Wolverine) | Matthew Macfadyen | `paradox.jpg` | `shared/characters/` | 3:4 | 900×1200 | c11 | `images/acto-2/c11/cast/paradox.jpg` | Baja |
| 183 | Peter (amigo de Wade) | Tierra-10005 | Rob Delaney | `peter-wilson.jpg` | `shared/characters/` | 3:4 | 900×1200 | c11 | `images/acto-2/c11/cast/peter.jpg` | Baja |
| 184 | Proxima Midnight | Cómics · Secret Wars (arte autorizado) | — | `proxima-midnight--comics.jpg` | `shared/characters/` | 3:4 | 900×1200 | c19 | `images/acto-5/c19/cast/proxima-midnight.jpg` | Baja |
| 185 | Pyro | El Vacío (Deadpool & Wolverine) | Aaron Stanford | `pyro.jpg` | `shared/characters/` | 3:4 | 900×1200 | c11 | `images/acto-2/c11/cast/pyro.jpg` | Baja |
| 186 | Ravonna Renslayer | MCU · TVA | Gugu Mbatha-Raw | `ravonna-renslayer.jpg` | `shared/characters/` | 3:4 | 900×1200 | c08, c10 | `images/acto-2/c08/cast/ravonna.jpg`<br>`images/acto-2/c10/cast/ravonna.jpg` | Baja |
| 187 | Pícara | Trilogía de X-Men (Fox) | Anna Paquin | `rogue.jpg` | `shared/characters/` | 3:4 | 900×1200 | c15 | `images/acto-4/c15/cast/rogue.jpg` | Baja |
| 188 | Samuel Sterns / The Leader | MCU · Brave New World | Tim Blake Nelson | `samuel-sterns.jpg` | `shared/characters/` | 3:4 | 900×1200 | c12 | `images/acto-3/c12/cast/samuel-sterns.jpg` | Baja |
| 189 | Sandman | Universo de Maguire (No Way Home) | Thomas Haden Church | `sandman.jpg` | `shared/characters/` | 3:4 | 900×1200 | c09 | `images/acto-2/c09/cast/sandman.jpg` | Baja |
| 190 | Sapo | El Vacío (Deadpool & Wolverine) | — | `sapo.jpg` | `shared/characters/` | 3:4 | 900×1200 | c11 | `images/acto-2/c11/cast/sapo.jpg` | Baja |
| 191 | Sebastian Shaw | X-Men: First Class | Kevin Bacon | `sebastian-shaw.jpg` | `shared/characters/` | 3:4 | 900×1200 | c15 | `images/acto-4/c15/cast/sebastian-shaw.jpg` | Baja |
| 192 | Skaar | MCU · She-Hulk | — | `skaar.jpg` | `shared/characters/` | 3:4 | 900×1200 | c12 | `images/acto-3/c12/cast/skaar.jpg` | Baja |
| 193 | Steve Rogers | Cómics · Secret Wars (arte autorizado) | — | `steve-rogers--comics.jpg` | `shared/characters/` | 3:4 | 900×1200 | c19 | `images/acto-5/c19/cast/steve-rogers.jpg` | Baja |
| 194 | Sue Storm | Cómics · Secret Wars (arte autorizado) | — | `sue-storm--comics.jpg` | `shared/characters/` | 3:4 | 900×1200 | c19 | `images/acto-5/c19/cast/sue-storm.jpg` | Baja |
| 195 | Antonia Dreykov / Taskmaster | MCU · Tierra-616 | Olga Kurylenko | `taskmaster.jpg` | `shared/characters/` | 3:4 | 900×1200 | c07, c13, c14 | `images/acto-2/c07/cast/taskmaster.jpg`<br>`images/acto-3/c13/cast/taskmaster.jpg`<br>`images/acto-3/c14/cast/taskmaster.jpg` | Baja |
| 196 | T'Chaka | MCU · Civil War | John Kani | `tchaka.jpg` | `shared/characters/` | 3:4 | 900×1200 | c04 | `images/acto-1/c04/tablero-tchaka.jpg` | Baja |
| 197 | Terrax | Cómics · Secret Wars (arte autorizado) | — | `terrax--comics.jpg` | `shared/characters/` | 3:4 | 900×1200 | c19 | `images/acto-5/c19/cast/terrax.jpg` | Baja |
| 198 | Thanos | Cómics · Secret Wars (arte autorizado) | — | `thanos--comics.jpg` | `shared/characters/` | 3:4 | 900×1200 | c19 | `images/acto-5/c19/cast/thanos.jpg` | Baja |
| 199 | The Maker | Cómics · Secret Wars (arte autorizado) | — | `the-maker--comics.jpg` | `shared/characters/` | 3:4 | 900×1200 | c19 | `images/acto-5/c19/cast/the-maker.jpg` | Baja |
| 200 | Tommy (hijo de Wanda) | MCU · WandaVision | — | `tommy-maximoff.jpg` | `shared/characters/` | 3:4 | 900×1200 | c07 | `images/acto-2/c07/cast/tommy.jpg` | Baja |
| 201 | Tony Stark | Cómics · Secret Wars (arte autorizado) | — | `tony-stark--comics.jpg` | `shared/characters/` | 3:4 | 900×1200 | c19 | `images/acto-5/c19/cast/tony-stark.jpg` | Baja |
| 202 | Trevor Slattery | MCU · Shang-Chi | Ben Kingsley | `trevor-slattery.jpg` | `shared/characters/` | 3:4 | 900×1200 | c12 | `images/acto-3/c12/cast/trevor-slattery.jpg` | Baja |
| 203 | Valeria Richards | Cómics (ilustración autorizada) | — | `valeria-richards--comics.jpg` | `shared/characters/` | 3:4 | 900×1200 | c17, c19 | `images/acto-5/c17/cast/valeria-richards.jpg`<br>`images/acto-5/c19/cast/valeria-richards.jpg` | Baja |
| 204 | Vanessa | Tierra-10005 | Morena Baccarin | `vanessa.jpg` | `shared/characters/` | 3:4 | 900×1200 | c11 | `images/acto-2/c11/cast/vanessa.jpg` | Baja |
| 205 | Victor Timely | MCU · Loki T2 (variante) | Jonathan Majors | `victor-timely.jpg` | `shared/characters/` | 3:4 | 900×1200 | c10, c12 | `images/acto-2/c10/cast/victor-timely.jpg`<br>`images/acto-3/c12/cast/victor-timely.jpg` | Baja |
| 206 | White Vision | MCU · WandaVision | Paul Bettany | `vision--blanco.jpg` | `shared/characters/` | 3:4 | 900×1200 | c07 | `images/acto-2/c07/cast/white.jpg` | Baja |
| 207 | Wenwu | MCU · Shang-Chi | Tony Leung | `wenwu.jpg` | `shared/characters/` | 3:4 | 900×1200 | c12 | `images/acto-3/c12/cast/wenwu.jpg` | Baja |
| 208 | Werner von Doom | Cómics (ilustración autorizada) | — | `werner-von-doom--comics.jpg` | `shared/characters/` | 3:4 | 900×1200 | c17 | `images/acto-5/c17/cast/werner-von-doom.jpg` | Baja |
| 209 | Xialing | MCU · Shang-Chi | Meng'er Zhang | `xialing.jpg` | `shared/characters/` | 3:4 | 900×1200 | c12 | `images/acto-3/c12/cast/xialing.jpg` | Baja |

Resumen: **52 de prioridad alta · 50 media · 107 baja = 209 retratos.**

---

## 10. Imprescindibles para mejorar la experiencia (núcleo)

**Retratos (102):** los 52 de prioridad alta y los 50 de prioridad media de la tabla del §9. Empezando por los **8 de c01**, los únicos que hoy muestran el marcador «Imagen pendiente»: Tony, Steve, Thor, Hulk, Natasha, Clint, Nick Fury y Peggy. Después, los 36 personajes confirmados para Doomsday según `rosterData.ts`.

**Fotogramas de revelaciones (12):** `proposito-glorioso`, `tumba-logan`, `doom-mitad-creditos`, `steve-rogers-will-return`, `encore-loki`*, `encore-tva`*, `encore-doom-banner`* (*solo si Marvel los publica), `endgame-baile`, `endgame-banco`, `endgame-plataforma`, `funeral`, `sdcc-2024`.

**Escenarios (8):** `wakanda`, `vormir`, `tierra-828`, `edificio-baxter`, `ta-lo`, `fondo-siberia`, `asgard-fondo`, `iron-man-fondo`.

**Pósteres (15):** los 4 de c11, los 6 de c12, los 3 de X-Men de c15, `endgame-encore-poster` y `poster-final`.

**Cómics (2):** `fantastic-four-5-1962` (debut de Doom) y `secret-wars-1984-1`.

**Escenas en local (13):** `avengers-assemble`, `proposito-glorioso`, `traje-amarillo`, `anillos-escena-creditos`, `consejo-de-kangs`, `advertencia-leader`, `escena-creditos` (c13), `nave-extradimensional`, `the-marvels-mitad-creditos`, `first-steps-mitad-creditos`, `sdcc-2024-anuncio`, `endgame-baile`, `endgame-escudo-sam`.

**Música (10):** las 10 atmósferas del §4.1.

**Efectos (6):** `doom`, `llamada-puerta`, `garras`, `reloj`, `tocadiscos`, `latido`.

## 11. Opcionales

- **107 retratos de prioridad baja:** secundarios que aparecen una sola vez y la galería de cómics de c19, salvo Doom, God Emperor Doom, Reed y Owen Reece, que tienen prioridad media.
- **Resto de cómics:** `fantastic-four-annual-2-1964`, `triumph-and-torment-1989`, `secret-wars-1984-8`, `reed-vs-doom`, `battleworld-mapa` (`BattleworldExplorer` ya es muy bueno).
- **Objetos con buena versión vectorial o 3D:** las 6 gemas, `guantelete.png`, `armadura.png`, `simbolo-x.png`, `mansion-x.jpg`.
- **Fondos secundarios:** los 5 de c03, Triskelion y Viena (c04), Titán y Sanctum (c05), `hulk-fondo`, `isla-celestial`, `familia`.
- **Fichas de c13:** `talokan`, `vibranium`.
- **Miniaturas de c20:** 4 públicas (la de «Steve Rogers Will Return» es el fotograma compartido); las 2 de exclusivos no existen.
- **Vídeos secundarios:** `orientacion-miss-minutes`, `entrevista-happy`, `red-hulk`, `expedicion`, `enfrentamiento-final`, `rueda-de-prensa`, `apertura`, `origen-universo` y las copias locales de los avances (solo para presentar sin conexión).
- **11 efectos de prioridad baja** del §4.2. El resto sigue sintetizado.
- **Descartar:** `models/gema.glb`.

---

## 12. Orden recomendado de incorporación

1. **(Requiere autorización) Biblioteca compartida:** alias en `asset.ts`, catálogo y ajustes pequeños (§7.1–2). Sin ella, conseguir archivos obliga a copiarlos varias veces.
2. **Los 8 retratos de c01:** eliminan el único marcador visible.
3. **Avances y revelaciones de Doomsday:** los 3 avances con YouTube verificado (falta habilitarlo en `VideoSlot` para c18), el póster final, `sdcc-2024`, `doom-mitad-creditos` y los fotogramas de Encore si existen.
4. **Retratos de prioridad alta restantes:** confirmados para Doomsday y comparaciones de variantes (Peter ×3, Johnny ×2, Loki, Xavier).
5. **Escenas clave en local:** «Avengers… assemble», propósito glorioso y las escenas de créditos.
6. **Las 10 pistas de música** (cambian la sensación global con pocos archivos).
7. **Retratos de prioridad media, pósteres y escenarios.**
8. **Los 6 efectos esenciales**; después, el resto de efectos que valga la pena.
9. **Opcionales** según el tiempo disponible.

Después de cada bloque: capturas de las escenas afectadas y actualización del catálogo y de ASSETS.md.

---

## 13. Riesgos técnicos

| Riesgo | Detalle | Mitigación |
|---|---|---|
| **Derechos y publicación** | El flujo `deploy.yml` publicaría en GitHub Pages (público) todo `public/assets`, incluidos fotogramas, pósteres, cómics y escenas oficiales. Eso es redistribución, aunque la presentación sea privada. Hoy `.gitignore` **no** excluye los recursos. | Mantener el material oficial fuera de Git (`.gitignore` de `public/assets/shared/**` salvo lo propio) y presentar desde el build local, o desplegar en un sitio privado. **Decisión del autor.** |
| Tamaño | Límites de GitHub: 100 MB por archivo y ~1 GB por sitio de Pages. 13–20 escenas en MP4 pueden pasar de 300 MB. | Vídeos solo en local; 1080p o menos; recortar a la escena justa. |
| Sin conexión | Los avances por YouTube necesitan internet; algunos vídeos tienen la inserción desactivada (`TrailerPlayer` ya ofrece abrir el enlace). | Copia local autorizada de los 2–3 avances clave si se presenta sin red. |
| Recortes | Un mismo retrato 3:4 se usa en huecos de 1:2, 1:1 y 4:3 (`object-cover` centrado): en el tablero 4:3 de c04 la cara podría quedar cortada. | Rostro en el tercio superior y centrado; punto focal opcional (§7.4). |
| Anulaciones silenciosas | Un archivo en la ruta antigua tiene prioridad sobre el compartido y puede pasar desapercibido. | Informe en el build (`assets:report`) que liste anulaciones y alias rotos. |
| La música se reinicia | Rutas distintas que apuntan a la misma pista (c20). | Comparar la ruta resuelta en `playMusic`. |
| Colisiones de nombre | §2.2 | Sufijo `--<versión>` obligatorio en `shared/characters/`. |
| Coherencia visual | Un retrato único puede no reflejar la época de un capítulo (Thor, Steve en Infinity War). | Decisiones pendientes del §3; añadir una variante solo cuesta una entrada del catálogo. |
| Desfase entre documentación y código | Ya ocurrió: totales de c19/c20, `cynthia`/`werner`, Bucky en c18. | Catálogo como fuente única y ASSETS.md generado a partir de él. |
| Disponibilidad | Las imágenes de Encore solo existirán si Marvel las publica; los exclusivos no existen. | Ya tienen respaldo; no bloquean nada. |
| Licencia de la música | Las bandas sonoras oficiales no se pueden usar. | Música libre o con licencia. |
| Rendimiento | 41 retratos de 1200×1600 en el archivo de personajes de c20. | WebP o 900×1200 en las cuadrículas; `loading="lazy"` si hiciera falta. |
