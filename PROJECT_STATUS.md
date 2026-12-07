# Estado del proyecto · PROJECT DOOMSDAY

_Última actualización: 2026-12-07 (despliegue en GitHub Pages preparado con la presentación completa y todos los recursos; pendiente del commit, el push y activar Pages; capítulos 01–20 implementados)_

## Resumen

**Los cinco actos están implementados (capítulos 01–20).** El **Capítulo 17** («Doctor Doom», 27 escenas) presenta a Victor von Doom con etiquetas de procedencia (`OriginTag`). El **Capítulo 18** («El regreso de Steve Rogers», 21 escenas) recorre la vida de Steve desde 1943, el final de Endgame, las dos explicaciones públicas de ese final (directores / guionistas), el avance «Steve Rogers Will Return» y lo que Disney contó del adelanto de Doomsday mostrado en *Avengers: Endgame – Encore* (Loki llega a casa de Steve, la TVA ve colapsar el multiverso, Doom «recoge» a Bruce Banner por razones desconocidas). Cada bloque distingue MCU confirmado · material promocional oficial · declaraciones de directores/guionistas · interpretación · teoría. El **Capítulo 19** («Secret Wars», 41 escenas) explica la historia de los cómics: *Secret Wars* de 1984 y, sobre todo, *Secret Wars* de 2015 (Hickman / Ribić), con Doom, Reed, Molecule Man y Franklin como ejes. Cuatro etapas visuales (cómic clásico → colapso → Battleworld → renacimiento) y etiquetas permanentes: historia de los cómics · MCU confirmado · paralelismo narrativo · simulación educativa · teoría no confirmada. **Nunca se presenta como el argumento de Doomsday ni de Avengers: Secret Wars, y no modifica ningún estado narrativo del MCU.** El **Capítulo 20** («Estamos listos para Doomsday», 33 escenas) es el informe final de la misión: apertura con emblemas, retrospectiva con el progreso real, el multiverso actual, centro de mando, expedientes de cada equipo (Avengers, Nuevos Avengers, Wakanda, Talokan, X-Men, Cuatro Fantásticos, Loki y la TVA, Steve y Peggy, Doctor Doom), archivo de personajes con filtros, amenazas, tablero de conexiones, informe de Encore, galería de avances verificados, tráiler final, clasificación confirmado/pendiente/teoría, comparación con Secret Wars, equipo de Fio, biblioteca de conceptos, evaluación final (completa, rápida o repaso), resultados reales, galería de logros, certificado, cuenta regresiva, cierre, mensaje «Para mi princesa», gran final y pantalla final con accesos directos. Información oficial con fecha de corte 03/12/2026; sin filtraciones ni rumores.

**Fase actual: FASE 2 — AMBIENTACIÓN AUDIOVISUAL, REVISIÓN Y PULIDO** (incorporar recursos de ASSETS.md, revisar textos con el autor, pulir ritmo y transiciones).

### Fase 2 · Infraestructura audiovisual (03/12/2026) — implementada

Arquitectura aprobada en ASSET_AUDIT.md §6. La adquisición por lotes según [ASSET_ACQUISITION.md](ASSET_ACQUISITION.md) está en curso (ver «Adquisición de recursos» más abajo).

- **Biblioteca compartida** `public/assets/shared/{characters,locations,stills,posters,comics,objects,music,sfx,videos/clips,videos/trailers}/` + catálogo único `src/data/assetLibrary.ts` (id, nombre, tipo, archivo, versión, actor, rutas originales que sirve, prioridad, proporción, resolución, capítulos, punto focal, YouTube verificado, lote).
- **Resolución con alias** (`src/lib/assetResolve.ts`, pura; la usan la app y el informe): ruta original → archivo compartido (misma familia de extensión) → respaldo. Un solo salto, sin ciclos, sin 404 (solo archivos del manifiesto). Colisiones y alias inválidos se detectan y se informan. Ningún capítulo se modificó para cambiar rutas.
- **Cifras reales:** 353 recursos únicos (349 activos · 4 no disponibles públicamente) que cubren 469 rutas originales; núcleo prioritario 176 (lotes 01–09); alta 69 · media 107 · baja 173. Retratos 215 · escenarios 21 · fotogramas 19 · pósteres 15 · cómics 7 · objetos 10 · escenas 21 · avances 8 · música 10 · efectos 27 (17 + 10 de interfaz). 50 efectos de capítulo siguen sintetizados; 9 rutas reservadas (fotos personales de Fio, «amenaza desconocida» como incógnita, `gema.glb` descartado, demos).
- **Variantes:** Thor clásica / `--infinity-war` / `--love-and-thunder`; Steve `steve-rogers` / `--infinity-war` (Steve y Peggy aparte); Laura `--logan` / `--deadpool-wolverine`; Doom `doctor-doom--mcu` (personaje) separado de `robert-downey-jr--doom-anuncio` (actor en el anuncio).
- **Discrepancias corregidas en el catálogo:** Cynthia/Werner (rutas reales de c17), Bucky de c18, efecto de Doom c16 = c17, música de intro/menú, totales de c19/c20 (ASSETS.md ahora se genera).
- **Música:** 34 rutas → 10 atmósferas; `playMusic` compara el archivo resuelto (escenas con la misma pista no la reinician); los silencios narrativos se mantienen; respaldo sintetizado.
- **Vídeo:** `VideoSlot` → local → YouTube verificado (bajo demanda, `youtube-nocookie`, enlace «Abrir en YouTube») → nada. `claimMedia`: un vídeo a la vez y música atenuada/pausada mientras suena (se restaura al cerrar).
- **AssetSlot:** silueta de respaldo sin rutas técnicas en la presentación; punto focal (`object-position`) por recurso; en desarrollo, `?recursos` muestra la ruta.
- **Informe:** `npm run assets:report` regenera ASSETS.md (catálogo + notas de `docs/recursos/notas-capitulos.md`) y ASSET_ACQUISITION.md (lotes 01–09). Pendiente ≠ alias inválido; un recurso ausente nunca rompe el build.
- **Publicación (cambiado el 07/12/2026):** `public/assets` ya no está en `.gitignore` y GitHub Pages publica la presentación completa con `npm run build`. `npm run build:public` (sin recursos) + `npm run assets:check-dist` se conservan como opción. Ver «Despliegue en GitHub Pages».
- **Verificado:** `tsc -b`, lint, `build`, `build:public` + `assets:check-dist`; 29 pruebas del resolutor (original, compartido, ambos, ninguno, otra extensión, rutas desconocidas, colisiones, música compartida, silencios, efectos sintetizados); recorrido de los 20 capítulos (503 escenas) en Chrome con GPU y archivos de prueba sintéticos (eliminados al terminar): 0 errores de consola, 0 respuestas ≥400, 0 rutas pedidas fuera del catálogo, sin reinicios de música compartida, silencios comprobados, YouTube + atenuación comprobados. Se corrigió un fallo: al cerrar el vídeo la música volvía con volumen 0 (fundido lanzado antes de que `play()` arrancara).

- **Thanos y Ultrón (añadidos después):** el autor copió `shared/characters/thanos.jpg` y `ultron.jpg`, pero ninguna escena tenía hueco para esos retratos. Se catalogaron (`thanos`: Infinity War, Josh Brolin; `ultron`: La era de Ultrón, James Spader; lote 04, prioridad media) y se añadieron dos huecos opcionales: c04 escena 4 (retrato sobre «Un guardián perfecto», antes del secuestro; ruta `images/acto-1/c04/ultron.jpg`) y c05 escena 1 (fondo oscurecido tras el expediente de «El Titán Loco»; ruta `images/acto-1/c05/thanos.jpg`). Sin archivo, ambas escenas quedan como antes. `thanos--comics` (c19) sigue siendo un recurso aparte.

- **Escenarios añadidos después (11 archivos no reconocidos → 0):** `comics/battleworld-mapa.jpg` se renombró a `battleworld-mapa-2015.jpg` (nombre del catálogo; c19 escena 24, con punto focal en el globo). El pie del panel cambia con la imagen: «Mapa oficial de Battleworld — Secret Wars (2015)» con el mapa y «Trono sobre el Árbol del Mundo · diseño propio» con el dibujo alternativo. Se catalogaron 10 escenarios nuevos con un hueco opcional cada uno: torre-stark (c02 esc. 4), sokovia (c04 esc. 6; el cielo SVG pasa a semitransparente si hay foto), complejo-avengers (c04 esc. 7), westview (c07 esc. 5; el fondo negro solo sin foto), tva (c08 esc. 2), ciudadela-fin-del-tiempo (c08 esc. 17; sustituye a la ilustración), arbol-multiversal (c10 esc. 27), el-vacio (c11 esc. 17; la escena 14 no sirve porque su ilustración interactiva cubre el escenario), cerebro (c15 esc. 8), latveria (c17 esc. 3; sustituye al castillo dibujado). Todos son `background` de escena o `AssetOr` con la ilustración como respaldo: sin archivo, cada escena queda como antes.

### Adquisición de recursos (04/12/2026)

Estado tras `npm run assets:report`: **193 archivos incorporados** de 365 recursos del catálogo (**151,81 MB**: vídeos 81 MB, música 42 MB, retratos 22 MB, pósteres 3,6 MB, escenarios 2,5 MB, fotogramas 0,9 MB, cómics 0,9 MB, efectos 0,7 MB), 0 no reconocidos, 0 alias inválidos, 0 rutas literales sin catalogar. **Núcleo prioritario: 172/178 (96,6 %)**; los 6 que faltan son 3 condicionales de Encore y 3 avances que funcionan por YouTube. Lotes: 01 8/8 · 02 36/36 · 03 33/33 · 04 32/32 · 05 17/20 · 06 17/17 · 07 13/16 · 08 10/10 · **09 6/6**.

- **c04 escena 9 · tablero de Zemo (04/12/2026, `recursos-pendientes/CORRECCIONES-C04/`, originales intactos):** dos archivos con nombre aleatorio identificados visualmente: `helmut-zemo` (Daniel Brühl en Civil War, 651×651) y `tchaka` (John Kani en la conferencia de Viena, 640×536); ambos de baja resolución, recomprimidos sin redimensionar (JPG q≈80, sin metadatos; 40 → 35 KB y 37 → 34 KB), con punto focal (Zemo `40% 26%`, T'Chaka `50% 30%`). `viena.jpg` es una **panorámica de la ciudad** (San Carlos Borromeo y San Esteban), no la sala de conferencias del catálogo: se catalogó como variante **`viena--ciudad`** (3840×2558 → 1920×1280, 1,3 MB → 369 KB) solo para la tarjeta del tablero (`tablero-viena.jpg`); `viena` (la sala) sigue pendiente para el fondo de la escena 8, que no cambia. Blanco y negro, hilos rojos, etiquetas y notas del tablero sin cambios. El «?» de Siberia es intencional (cabecera del componente y notas: «NO la reveles todavía (escena 13)»). Verificado en Chrome: 7/7 fotos del tablero cargan, nota de T'Chaka al hacer clic, vuelta desde la escena 10; 0 errores. Zemo también aparece ya en c07 (`cast/zemo.jpg`).
- **c04 escena 7 · retratos de los seis originales (04/12/2026):** las tarjetas de los originales solo dibujaban el emblema (nunca pedían foto); los nuevos usaban `Portrait` y por eso sí la mostraban. Ahora cada original pide `images/acto-1/c04/heroes/<id>.jpg` (iron-man, cap, widow y hawkeye ya eran alias del catálogo; se añadieron `thor` → `thor` de 2012 y `hulk` → `hulk`, sin copiar archivos). Foto en una capa recortada aparte (el motivo de «Se alejan» se dibuja fuera de la tarjeta), velo del color del héroe y degradado oscuro; emblema pequeño sobre el nombre. Animación de reorganización, gris de «Se alejan», marco dorado de «Entrenador», colores y fotos de los nuevos sin cambios; sin foto, el emblema grande de antes. Verificado en Chrome (pasos 0–3 y vuelta desde la escena 8; 10 fotos cargadas). Escenas 10 y 11 revisadas sin cambios: la 10 no muestra a los originales (Spider-Man con retrato; Black Panther y Ant-Man con ilustraciones interactivas por diseño) y la 11 ya mostraba los 12 retratos del plantel.
- **c02 escena 6 · retratos en las tarjetas (04/12/2026):** las seis tarjetas del arco 3D muestran los retratos ya existentes (`tony-stark`, `steve-rogers`, `thor` de 2012, `hulk`, `natasha-romanoff`, `clint-barton`) mediante rutas nuevas `images/acto-1/c02/cast/<héroe>.jpg` añadidas a `serves` (sin copiar archivos). Foto a sangre con velo del color del héroe arriba, tinte suave y degradado oscuro abajo; el emblema pasa a ser pequeño sobre el nombre (con sombra) para no tapar la cara. Animación 3D, distribución, colores, emblemas, nombres, partículas, transiciones y logro sin cambios. Sin foto (`hasAsset`), la tarjeta original con el emblema grande. Verificado en Chrome (pasos 0–3 y vuelta desde la escena 7; las 6 fotos cargan a 1200 px) y con `build:public` (sin recursos: diseño anterior intacto); 0 errores. Nota: el retrato `thor` es un póster con el logotipo «Avengers» detrás del personaje, que asoma tras el nombre.
- **Flujo:** el autor deja las descargas en `recursos-pendientes/LOTE-NN/` (en `.gitignore`; los originales se conservan ahí). Cada imagen se identifica visualmente (sin fiarse del orden), se renombra según el catálogo y se optimiza con ffmpeg: solo se reduce (nunca se amplía ni se recorta salvo indicación), JPG calidad ~80 sin metadatos; si recomprimir no ahorra, se copia el original. No se sobrescribe ningún archivo existente.
- **Lote 06 (pósteres y cómics, 17/17):** pósteres hasta 1000×1500 y cómics hasta 1200×1600, conservando proporción (Thor: Love and Thunder, Endgame Encore y Guardianes Vol. 3 quedan 4:5). `shang-chi--poster` es de baja resolución (540×810). `x-men-the-last-stand-2006` es la versión española («La batalla final»). `avengers-doomsday-final` muestra a Doom de espaldas ante un tapiz («12.18.26 IS DOOMSDAY») y no la máscara de la descripción; el autor confirmó la asignación.
- **Lote 05 (escenarios y fotogramas, 15/20):** 9 nuevos, hasta 1920×1080 y sin ampliar: `taller-stark` (sala de armaduras de Iron Man 3, 1510×860), `ta-lo`, `siberia`, `endgame-banco`, `endgame-plataforma`, `endgame-baile` (1200×675), `logan-tumba` (800×450, baja resolución), `wakanda-forever-funeral` (1200×675), `first-steps-doom-mitad-creditos`. `siberia` es el interior de la instalación de HYDRA con Bucky en la silla, no un exterior nevado; el autor confirmó la asignación y se recortaron las franjas negras (1400×584, ≈2,4:1). Después se añadieron los dos de prioridad alta (las descargas estaban en `recursos-pendientes/LOTE-06/LOTE-05/`, no en una carpeta `LOTE-05-FINAL`): `sdcc-2024-anuncio` (1529×860; Robert Downey Jr. con traje verde en el escenario de la SDCC rodeado de figuras con la máscara de Doom → c17 escena 21) y `steve-rogers-will-return` (1600×900; Steve con un bebé en brazos → c18 escena 10 y miniatura del avance en c20: galería de la escena 18 y módulo «Avances» del centro de operaciones, escena 4). Solo quedan los tres condicionales de Encore (`encore-loki`, `encore-tva`, `encore-doom-banner`), que se incorporan solo si Marvel los publica.

- **Lote 07 (vídeos, 13/16):** las descargas estaban en `recursos-pendientes/LOTE-07/` con títulos de YouTube. Todas ya eran H.264 (yuv420p) + AAC-LC ≤720p, así que se **reempaquetaron sin recodificar** (`-c copy`, `+faststart`, sin metadatos): misma calidad, audio original intacto. Recortes solo al final: `endgame-baile--escena` a 46,0 s (rótulo «Subscribe to Screen Master»), `first-steps-mitad-creditos` a 67,5 s (se conserva el rótulo oficial «The Fantastic Four will return…», se quita la pantalla «Thank you for watching»), `avengers-assemble` a 21,3 s (sin los rótulos de Encore/Doomsday/IMAX). `thunderbolts-nave-extradimensional` estaba grabado de lado: se giró 90° (recodificado H.264 CRF 18, audio copiado). Los 3 avances (`UiMg566PREA`, `hGaXQ8L_Z28`, `L2NAh3CIdig`) siguen sin archivo y con su reproductor oficial de YouTube.
  - **Material provisional que conviene sustituir** (el autor decidió incorporarlo): **grabaciones de sala de cine** con el público visible (`the-marvels-mitad-creditos`, `thunderbolts-nave-extradimensional`); **grabación del público** en la SDCC (`sdcc-2024-anuncio--video`; el botón de c17 pasó de «Ver el anuncio oficial» a «Ver el anuncio»); **cortes verticales 9:16** de Shorts: `avengers-assemble` (es un montaje del avance de Encore, no la escena de Endgame), `loki-proposito-glorioso--escena` (corte vertical oficial de Marvel), `deadpool-wolverine-traje-amarillo` (montaje de un fan), `endgame-escudo-sam` y `shang-chi-escena-creditos` (el título original dice «#hindi»: **comprobar si el audio está doblado**).
  - **Corregido al probarlos:** (1) `VideoSlot` usaba `max-h-[80%]`, que no se aplica dentro del contenedor de rejilla: los vídeos verticales medían 1024 px en una ventana de 900 y los controles quedaban fuera de la pantalla → ahora `max-h-[80cqh] max-w-[88cqw]` (`acto-1/c06/kit06.tsx`). (2) En c15 escena 27 el `VideoSlot` estaba dentro de un bloque animado con `transform`, y la capa del reproductor quedaba limitada a esa franja → se movió a la raíz de la escena (visible desde el paso 5). Queda un detalle estético: el panel inferior de esa escena se ve por encima del velo oscuro, a los lados del vídeo.
  - **Verificado** en Chrome con GPU (clic real en cada botón, 14 reproductores, c16 y c17 comparten First Steps): el vídeo carga desde `shared/videos/clips/`, arranca solo con sonido (volumen 1, sin silenciar, audio decodificado), cabe en pantalla, sigue reproduciéndose cerca del final, se cierra con «Cerrar» y con Esc, vuelve a la escena con su botón, y la música se atenúa mientras suena (`claimMedia` → `audio.duck`; el ambiente sintetizado baja a 0) y se restablece al cerrar. 0 errores de consola y 0 respuestas ≥400. `tsc -b` correcto; lint sin errores nuevos.

- **Lote 03 completo (33/33):** `reed-richards--comics` (descarga en `recursos-pendientes/LOTE-03-FINAL/`): ilustración de Reed Richards con el traje de los Cuatro Fantásticos, 856×1300 → 790×1200 (proporción conservada, 94 → 73 KB). Es arte vertical 2:3 con el rostro arriba, y la tarjeta muy apaisada de c19 escena 11 cortaba la cara: se añadió `focus: '50% 12%'` en el catálogo (sin tocar el capítulo). Comprobado en Chrome en c19 escenas 10 (Illuminati), 11 (El dilema imposible), 28 (Los supervivientes regresan) y 35 (Reconstruyendo el multiverso): carga en las cuatro, con el rostro visible y sin errores.

- **Lote 08 (música, 10/10):** las 10 pistas (`recursos-pendientes/LOTE-08/1–10.mp3`, originales intactos) eran MP3 256 kbps de 1:26 a 2:51, sin etiquetas ni licencia, con volúmenes muy dispares (−9 a −16,6 LUFS, cuatro con picos > 0 dBFS), silencios de 0,4–2,9 s en los extremos y finales a volumen alto (heroica, nostalgia, cósmica). Se recortaron los silencios y se normalizaron linealmente a −18 LUFS / ≤ −1 dBTP (256 kbps, frecuencia original); 42 MB en total. Registro de originales (MD5) en `docs/recursos/licencias-musica.md`: **fuente y licencia pendientes de que el autor las indique**.
  - **Motor de audio:** bucle con fundido cruzado de 4 s (`engine/musicLoop.ts`) en lugar del bucle nativo; música a 0,7 del volumen maestro; música «una vez» de `playClip` (c04 esc. 13, c05 esc. 7, c06 esc. 13 y 19) a 0,35 con fundidos, en streaming; `stopMusic()` ahora libera la pista (antes, abrir y cerrar un vídeo en un silencio narrativo hacía volver la música); la música de cada escena es la última definida hasta ella (`sceneUtils.musicAt`), igual al avanzar, retroceder o reanudar; desbloqueo del audio con el primer gesto (el dron sintetizado de respaldo ya suena también con `?saltar`); una carga de clip interrumpida ya no marca el archivo como fallido.
  - **Verificado en Chrome:** las 10 atmósferas suenan en sus capítulos; fundido cruzado entre atmósferas (al final, una sola pista); 5 cambios rápidos → una sola pista; vuelta del bucle sin silencio; vídeo abierto → música pausada, cerrado → vuelve a 0,7 (14 reproductores); silencio narrativo + vídeo → sin música; ↑/↓, M y P; dron de respaldo. 0 errores de consola; `tsc -b`, lint (sin errores nuevos) y `npm run build` correctos.
  - **Para confirmar:** c06 declara el tema `c06-tema` (épica) pero la escena 1 pone silencio y ninguna lo restaura: el capítulo entero queda en silencio salvo los dos clips. c11 queda en silencio desde la escena 7 (Logan, 2029) hasta el final. Según la convención de CONTEXT.md, la escena siguiente al silencio debería volver a declarar el tema. **Resuelto (04/12/2026, aprobado por el autor):** c06 → vuelve el tema (épica) en las escenas 2 (Captain Marvel), 14 (El chasquido de Hulk) y 21 (La última misión de Steve); la 20 (El legado) suena con la atmósfera emocional-nostalgia en bucle y **baja** (`musicLevel: 0.5` → 0,35, el mismo nivel que el clip de la escena 19); la 26 (Empieza el multiverso) con la atmósfera temporal (ruta de c08). c11 → atmósfera temporal (ruta de c10) en las escenas 8–11 (TVA) y tema (heroica) desde la 12 (Buscando a Wolverine) y desde la 20 (Las variantes de Deadpool). Silencios intencionales intactos: c06 escenas 1, 13 y 19; c11 escenas 7 y 19.
  - **Verificado en Chrome** (39 comprobaciones, volumen real muestreado cada 50 ms en todas las pistas vivas): pista y nivel correctos al avanzar, al retroceder (←) y al reanudar con «Continuar» (c06 esc. 17, 20 y 26; c11 esc. 7, 10, 19 y 23); ningún cambio de volumen supera 0,08 por cada 50 ms (fundidos de 1,4 s entre atmósferas y de 0,4 s al abrir un vídeo); vídeos reales de c06 esc. 17 y c11 esc. 13 (antes en silencio, ahora con música): la música se pausa con fundido y vuelve a 0,7 al cerrar; en c06 esc. 20 vuelve a 0,35, no a 0,7. 0 errores de consola, 0 respuestas ≥400.
- **Lote 09 (efectos, 6/6):** `recursos-pendientes/LOTE-09/` (originales intactos; sin etiquetas ni licencia). Niveles muy dispares (−12 a −37,6 LUFS; la llamada a la puerta saturaba a +0,1 dBFS) y silencios en los extremos (doom 1,3 s al final, latido 0,4 s al principio). Se recortaron los silencios y se aplicó ganancia lineal por tipo: golpes (`doom`, `llamada-puerta`, `garras`) −16/−17 LUFS, `latido` −18, `reloj` −22 y `tocadiscos` −29 (con limitador sobre los chasquidos); pico ≤ −1 dBTP, MP3 160–192 kbps sin metadatos, 0,7 MB en total, en `public/assets/shared/sfx/` con los nombres del catálogo (las rutas `serves` ya existían: no se tocó ningún capítulo). Registro (MD5, procesamiento) en `docs/recursos/licencias-efectos.md`: **fuente y licencia pendientes de que el autor las indique**. Los respaldos sintetizados se conservan (thunder, impact, scan, reveal).
  - **Motor de audio:** los efectos de capítulo (`playClip` de rutas que no son música) suenan **uno por archivo**: un segundo disparo en menos de 250 ms se ignora y uno posterior corta el anterior (fundido de 120 ms) y lo relanza, en vez de apilar copias (clics repetidos en tarjetas de c18). `useSteps` completa la línea de tiempo anterior y salta al final al reentrar **sin efectos** (`audio.quietly`): un efecto pendiente no suena tarde ni encima del paso nuevo, y volver atrás no dispara de golpe los de todos los pasos. Al cambiar de escena, reiniciarla, salir o abrir otro capítulo, los efectos que siguen sonando se apagan en 600 ms (`releaseEffects`); al terminar un capítulo se dejan sonar sobre la pantalla final. Con un vídeo abierto los efectos se cortan (300 ms), no se lanzan nuevos y no se reanudan al cerrarlo; la música «una vez» se pausa y se reanuda como antes.
  - **Sincronización:** todos atacan a 0,1–0,2 s, en el mismo instante que su animación (máscara o sombra de Doom en fundidos de 1,6–3,4 s, las garras 0,15 s antes de que aparezcan, el primer latido al encenderse el brillo). **c18 escena 12 (Loki llama a la puerta):** la casa da una sacudida leve (≈ 3 px a 1280 de ancho, 0,24 s, amplitud alterna 1 / 0,75) en cada uno de los cinco golpes del archivo (0,08 · 0,41 · 0,72 · 1,03 · 1,33 s, medidos con ffmpeg); el efecto se precarga al entrar en la escena (`audio.preload`) para que el primer disparo no llegue tarde. Medido en Chrome: desfase de −9 a +15 ms (menos de un fotograma) la primera vez y al repetir; al volver desde la escena siguiente no suena ni tiembla. Sin archivo, una sola sacudida (el respaldo sintetizado es un golpe). Con movimiento reducido, sin sacudidas. El tocadiscos se mantiene a su volumen (−29 LUFS).
  - **Verificado en Chrome con GPU** (25 disparos, uno por escena): cada efecto suena una vez en su paso, una sola copia; se corta al pasar de escena; al volver atrás las llamadas se silencian; doble clic = un disparo y el clic posterior relanza sin apilar; vídeo abierto → efecto cortado, nuevos efectos silenciados, al cerrar no vuelve el efecto y la música vuelve a 0,7. 0 errores de consola, 0 respuestas ≥400. `tsc -b`, lint (0 errores; los 2 avisos de siempre) y `npm run build` correctos.

**Puntos a confirmar por el autor (recursos):**
- c07: el retrato de Thor se asignó a `thor--infinity-war`.
- Laura: c11 usa una sola ruta en contexto de Logan y de Deadpool & Wolverine → se asignó `laura--deadpool-wolverine`; c15 → `laura--logan`.
- c17 escena 20 («Doom en el cine»): foto del actor en el anuncio (`robert-downey-jr--doom-anuncio`), nunca como fotograma del personaje.
- El id de YouTube del tráiler final corresponde a la versión con título británico; los avances «official trailer», «special look» y «the return» no tienen id verificado (solo archivo local o nada). SDCC 2026 y el adelanto de Encore: no disponibles públicamente.
- c11 y c13 comparten atmósfera musical y pierden su tema propio.
- Publicación: decidida por el autor el 07/12/2026: GitHub Pages con todos los recursos (ver [docs/despliegue.md](docs/despliegue.md)).
- `cerebro.jpg` es de las películas de X-Men de Fox, y `latveria.jpg` es una ilustración, no un fotograma.

### Fase 2 · Auditoría de recursos audiovisuales (03/12/2026) — realizada

Resultado completo en [ASSET_AUDIT.md](ASSET_AUDIT.md). Solo análisis: no se descargó nada, no se tocó el código y no se implementó la biblioteca compartida.

- **Inventario verificado:** 530 archivos (380 imágenes · 119 audios · 30 vídeos · 1 modelo; Alta 23 · Media 325 · Baja 182). En `public/assets/` hay 0 recursos. El resumen de ASSETS.md está mal en c19 (real 0/4/36 = 40) y c20 (real 1/8/15 = 24), porque cuenta filas en lugar de archivos (la tabla suma 485). (Corregido: ASSETS.md ahora se genera desde el catálogo.)
- **Discrepancias código / inventario:** c17 busca `cast/cynthia.jpg` y `cast/werner.jpg`, pero ASSETS.md pide `cynthia-von-doom.jpg` y `werner-von-doom.jpg`; c18 busca `images/acto-3/c12/cast/bucky-barnes.jpg` (no inventariado); `sfx/c16/doom` y `sfx/c17/doom` son duplicados; falta inventariar la música de `intro` y `menu`.
- **Duplicados:** 303 huecos de retrato → 209 retratos únicos (55 personajes repetidos, −94 archivos); 4 fondos o fotogramas compartibles; el avance «Steve Rogers Will Return» está en c18 y c20.
- **Propuesta (ya implementada):** biblioteca `public/assets/shared/` con alias resueltos en `src/lib/asset.ts` y un catálogo `src/data/assetLibrary.ts`. Se conservan todas las rutas actuales y no hay que tocar capítulos ni componentes. Música 34 → 10 atmósferas y efectos 85 → 17 archivos (el resto se queda sintetizado).
- **Estimación:** núcleo de alto impacto ≈ 168 archivos; biblioteca completa optimizada ≈ 333.
- **Decisiones pendientes del autor:** unificaciones dudosas (Thor, Doom MCU c16/c17, Laura), qué material oficial se publica en GitHub Pages (riesgo de derechos) y autorización para implementar la biblioteca compartida.

Build, `tsc` y lint limpios (solo 2 avisos antiguos de `react(refs)` en `MainMenu` y `WelcomeScreen`). Repositorio sin commits todavía.

_(La sección «Auditoría» es el registro previo; sus cifras y pendientes quedan superados por la infraestructura descrita antes.)_

## Capítulos

| Acto | Cap. | Título | Escenas | Logros |
|---|---|---|---|---|
| — | demo | Prólogo (prueba del motor) | — | — |
| I · La Saga del Infinito | 01 | El comienzo de todo | 9 | — |
| | 02 | Nacen los Avengers | 9 | `iniciativa-avengers` |
| | 03 | Las Gemas del Infinito | 12 | `guantelete-infinito`, `guardiana-gemas` |
| | 04 | La caída de los Avengers | 16 | `guerra-civil` |
| | 05 | Thanos gana | 19 | `superviviente-infinity-war` |
| | 06 | El final de una era | 26 | `avenger-honoraria` · cierra el Acto I |
| II · La Saga del Multiverso | 07 | El mundo después de Endgame | 23 | `guardiana-legado` |
| | 08 | Entendiendo el multiverso (Loki T1) | 24 | `agente-temporal` |
| | 09 | Las primeras consecuencias (NWH · MoM) | 30 | `exploradora-multiverso` |
| | 10 | Loki, el protector del multiverso (Loki T2) | 33 | `protectora-lineas` |
| | 11 | Otros universos están en peligro (Deadpool & Wolverine · Logan) | 31 | `superviviente-vacio`, `guardiana-multiverso` · cierra el Acto II |
| III · La nueva generación de héroes | 12 | La nueva generación de Avengers (Shang-Chi · Love and Thunder · Guardianes Vol. 3 · Quantumania · She-Hulk · Brave New World) | 26 | `reclutadora-avengers` |
| | 13 | Wakanda y Talokan (Black Panther: Wakanda Forever) | 27 | `guardiana-dos-reinos` |
| | 14 | Los nuevos Avengers (Thunderbolts*) | 30 | `miembro-nuevos-avengers`, `defensora-tierra-616` · cierra el Acto III |
| IV · Más allá del universo principal | 15 | El universo de los X-Men (Fox · Days of Future Past · Logan · Ms. Marvel · The Marvels) | 31 | `agente-honoraria-xmen` |
| | 16 | Los Cuatro Fantásticos (The Fantastic Four: First Steps) | 35 | `exploradora-tierra-828`, `viajera-entre-universos` · cierra el Acto IV |
| V · La llegada de Doomsday | 17 | Doctor Doom (cómics · First Steps · anuncio de Robert Downey Jr.) | 27 | `especialista-doctor-doom` |
| | 18 | El regreso de Steve Rogers (Endgame · teaser · Endgame: Encore) | 21 | `guardiana-legado-capitan-america` |
| | 19 | Secret Wars (cómics de 1984 y 2015) | 41 | `superviviente-secret-wars` |
| | 20 | Estamos listos para Doomsday (informe final de la misión) | 33 | `guardiana-multiverso-doomsday` · cierra el Acto V |

Los capítulos sin archivo muestran automáticamente una portada «en preparación».

## Funcionalidades existentes

- Bienvenida, menú de 5 actos, motor de presentación (teclado, HUD, índice, notas del presentador, pausa, pantalla completa, volumen).
- Progreso persistente en LocalStorage: escena por capítulo, completados, respuestas, logros (aviso global + contador en el menú) y mejores puntuaciones (`c03-gemas`, `c05-infinity`, `c06-final`, `c07-quiz`, `c08-tva`, `c09-multiverso`, `c10-telar`, `c11-vacio`, `c11-acto2`, `c12-avengers`, `c13-reinos`, `c14-thunderbolts`, `c14-acto3`, `c15-xmen`, `c16-ff`, `c16-acto4`, `c17-doom`, `c18-legado`, `c19-secret-wars`, `c20-clasificacion`, `c20-final-completa`, `c20-final-rapida`).
- Decisiones y conexiones guardadas por capítulo (`doomsday:c04`, `c06`, `c07`–`c20`), más `doomsday:trailers` (preferencia de ocultar avances, avances vistos) y `doomsday:countdown` (fecha y hora de la función).
- **Piezas del Capítulo 20 (`shared/doomsday/`):** `DoomsdayCommandCenter` (8 módulos), `DoomsdayRoster` (fuente única `rosterData.ts`, 41 expedientes, filtros por agrupación/universo/habilidad/estado), `DoomsdayConnectionBoard` (16 nodos, continuas = confirmado, discontinuas = posible), `OfficialTrailerGallery` / `TrailerPlayer` (`trailers.ts`, un reproductor a la vez), `DoomsdayThreatArchive`, `DoomsdayCertificate` (+ `certificate.ts`: PNG 1754×1240 e impresión A4), `DoomsdayCountdown` (+ `countdown.ts`), `Emblem` (+ `emblems.ts`), `stats.ts` (estadísticas reales: capítulos, actos, logros, puntuaciones, decisiones).
- **Navegación desde escenas** (`engine/navigation.ts` → `nav.goToScene`, `nav.openChapter`, `nav.exit`) y escenas con HUD mínimo (`chrome: 'minimal'`).
- `Evaluation` admite `onDetail`, `resume` y `onProgress` (intentos que se reanudan) y `scoreId` opcional (modo repaso sin puntuación).
- `DoomArmorInspector` y `DoomArchive` (`shared/doom/`): inspector de la armadura (capacidades generales de los cómics, preparado para arte autorizado) y expediente imperial con conmutador CÓMICS / MCU siempre visible (13 secciones, reutilizable en c19 y c20). `OriginTag` separa la procedencia en todo el Acto V.
- `InfinityStoneReturnMap` y `SteveTimelineComparison` (`shared/legacy/`): mapa temporal conceptual de los destinos de la última misión de Steve (sin orden ni ruta inventados) y comparador de las dos explicaciones públicas del final de Endgame (solo una activa a la vez, cada una con su fuente).
- `MultiverseCollapseSimulator` + `collapseModel.ts` (`shared/multiverse/`): red de universos en Canvas 2D con incursión aislada, reacción en cadena y reinicio; simulación educativa con valores ficticios, modelo mutable reutilizable en c19–c20.
- `BattleworldExplorer` (`shared/battleworld/`, modelo en `battleworldModel.ts`): planeta Battleworld en Three.js (órbita, zoom, selección de dominios, restablecer, construcción progresiva por fragmentos) con alternativa SVG ligera; mapa conceptual simplificado con dominios de los cómics, el Escudo como frontera y las Tierras Muertas.
- `MultiverseReconstruction` (`shared/cosmos/`, modelo en `reconstructionModel.ts`): reconstrucción del multiverso en Canvas 2D por etapas que activa Fio (partículas → materia → estrellas → planetas → galaxias → nuevos universos).
- `CerebroScanner` (`shared/cerebro/`): cámara esférica de Cerebro reutilizable como escáner o selector de mutantes.
- `PlanetaryBridgeSimulator` (`shared/bridges/`): red de puentes planetarios en un globo Canvas 2D (activación, interferencia, pérdida de conexiones, último puente, vista orbital, traslado conceptual); valores ficticios.
- `RealityArchive` / `RealityMap` (`shared/multiverse/`, datos en `realityData.ts`): mapa y fichas de realidades (616, 828, 10005, 838, realidad de The Marvels) con conexiones confirmadas o pendientes; preparado para reabrirse en c20.
- Pantallas de acto completado con estadísticas reales (Acto I en c06, Acto II en c11, Acto III en c14, Acto IV en c16).
- Atmósfera Three.js persistente por acto/escena; música y efectos opcionales con respaldo sintetizado.
- Multimedia opcional con manifiesto y biblioteca compartida con alias (`asset`/`hasAsset`/`resolveAsset`, catálogo `src/data/assetLibrary.ts`): los marcadores se sustituyen al copiar archivos en `public/assets/shared/` (lista en ASSET_ACQUISITION.md; catálogo en ASSETS.md, generado con `npm run assets:report`).
- Despliegue listo para GitHub Pages (`.github/workflows/deploy.yml`: en cada push a `main` o a mano; `lint` + `build` con recursos). Guía y pasos en [docs/despliegue.md](docs/despliegue.md).

## Conexiones que capítulos futuros deben recuperar

- **c20 (cierre):** `doomsday:c20` guarda expedientes consultados (`seen`), el equipo multiversal de Fio (`team`), el intento de evaluación en curso (`session`), el historial de intentos (`attempts`: modo, fecha, puntuación, respondidas, errores, resultado por acto), repasos sin puntuación (`reviews`), la clasificación (`classify`) y marcas de tiempo (`classifyAt`, `letterAt`, `doneAt`, `finalAt`). El capítulo se marca completado al llegar a la escena 26. Logro final: capítulos 1–19 completados + una evaluación final (completa o rápida) terminada. Nada se reinicia automáticamente.

- **c20 · ya preparado en la escena 41 de c19:** árbol multiversal iluminado con los símbolos de capítulos anteriores, separando «confirmado para Doomsday» (anuncio oficial o material promocional) de «importante para comprender la historia»; «Diecinueve capítulos. Múltiples universos. Una nueva amenaza.» → «Capítulo 20 — Estamos listos para Doomsday». **No se desarrolló el Capítulo 20.**
- **c20 · misterios (escena 39 de c19, `doomsday:c19.mysteriesAt`):** causa de las incursiones del MCU, objetivo de Doom, papel de Franklin y de Loki; solo se respondió con material oficial verificable (Disney 29/09/2026, First Steps, Encore).
- **Secret Wars en c19 es solo historia de los cómics:** God Emperor Doom, Battleworld, la muerte de Strange, la familia de Doom y la reconstrucción **no cambian** ningún estado del MCU de capítulos anteriores (616, 828 y 10005 siguen como estaban). Los paralelismos de la escena 38 son temáticos.
- **Opinión/actividad de c19:** reflexión de Fio sobre el dilema de los Illuminati (`doomsday:c19.dilemma`: `nunca`/`depende`/`nose`/`prefiero-no`, opinión personal), fichas consultadas (`seen`), fragmentos de Battleworld añadidos (`fragmentsBuilt`), etapa de reconstrucción alcanzada (`reconStage`).

- **c19 (Secret Wars) · ya preparado en la escena 21 de c18:** el árbol multiversal y el simulador de colapso se apagan, quedan fragmentos, aparece la silueta de Doom **con capa blanca rotulada como referencia de los cómics** y la pregunta «¿Qué ocurre cuando ya no quedan universos que salvar?» → «Capítulo 19 — Secret Wars». **No se desarrolló ningún acontecimiento de Secret Wars.**
- **c20 · Doom y Bruce Banner:** escena 16 de c18 (`doomsday:c18.doomBruceAt`): solo lo que dijo Disney (Doom «recoge» a Bruce «por razones desconocidas»). No se afirmó secuestro, radiación gamma, ser ancla ni arma.
- **c20 · Legado del Capitán América:** expedientes Steve / Sam (escena 19, `doomsday:c18.legacyFilesAt`). No se afirmó que Steve recupere el escudo ni conflicto entre ambos; su regreso no sustituye a Sam.
- **Loki y Steve / colapso del multiverso (c18):** solo lo confirmado por Disney (29/09/2026): Loki llama a la puerta tras el «final feliz» de Steve y Peggy; Mobius, Casey y «OB» ven colapsar el multiverso por incursiones concurrentes; la causa es «un misterio». No se mostraron diálogos, mecanismo, universos concretos destruidos (616, 828 y 10005 no aparecen destruidos) ni culpa de Steve. La escena 18 analiza «¿Steve provocó una incursión?» como teoría (Nexus ≠ rama ≠ incursión).
- **Actividad de c18:** `doomsday:c18` guarda etapas vistas, recuerdos, gemas, interpretación elegida (A/B), preguntas, ejecuciones del simulador, tablero y conceptos.

- **c18 (El regreso de Steve Rogers):** la escena 27 de c17 hace desaparecer la máscara de Doom, recupera el final de Endgame (escudo, plataforma cuántica, Gemas del Infinito, foto de Peggy Carter, silueta de Steve) y muestra «Algunas historias parecían haber terminado. Pero no todas.» → «Capítulo 18 — El regreso de Steve Rogers». **No se explicó ni se insinuó la causa de su regreso.**
- **c19 (Secret Wars) / c20:** `DoomArchive` (escena 25, `doomsday:c17.doomFileAt`) está guardado para reabrirse. La escena 24 solo mencionó Secret Wars (1984) y (2015), enfrentamientos con entidades de poder extraordinario y la pregunta «¿Qué sucedería si alguien como Doom consiguiera el poder necesario para reconstruir la realidad?». **Beyonders, Molecule Man, Battleworld y God Emperor Doom quedan reservados para c19.** La rivalidad Reed/Doom (escena 16) se presentó como «fundamental para entender Secret Wars».
- **Doom en el MCU (c17):** solo se afirmó: Robert Downey Jr. interpreta a Doctor Doom (SDCC 27/07/2024), su aparición junto a Franklin en First Steps (sin rostro) y el estreno anunciado de Doomsday (18/12/2026). No se afirmó que sea Tony Stark ni una variante suya, ni sus intenciones con Franklin, ni Doombots, Latveria, Valeria o tecnología temporal en el MCU.
- **Opinión de c17:** reflexión de Fio sobre salvar un mundo eliminando la libertad (`doomsday:c17.view`: `no`/`depende`/`si`/`nose`), guardada como opinión personal.

- **c17 (Doctor Doom) · ya recuperado en la escena 1 de c17:** la escena 35 de c16 termina con el árbol multiversal, luz verde, la máscara flotante, «No es Thanos. No es Kang. Es Doctor Doom.» y anuncia «Acto V — La llegada de Doomsday · Capítulo 17 — Doctor Doom». **No se desarrolló su origen, sus poderes ni Secret Wars.** Doom solo se mostró en la escena de mitad de créditos de First Steps (capa verde, figura frente a Franklin, máscara en las manos, reacción de Sue; sin rostro ni diálogos; `doomsday:c16.doomAt`). No se afirmó que se lleve a Franklin ni que lo controle.
- **c17 / c19 / c20 · Franklin:** expediente guardado en la escena 26 (`doomsday:c16.franklinFileAt`) con tres bloques separados: hechos del MCU, antecedentes de los cómics y preguntas sin respuesta. No se afirmó que cree Battleworld, salve el multiverso ni provoque incursiones.
- **Acto V · la nave del «4»:** escena 29 de c16 une el acontecimiento A (Doom en Tierra-828) y el B (nave detectada en Tierra-616, `doomsday:c14.shipAt`) solo como «conexión narrativa pendiente» (`doomsday:c16.linkAt`). No se afirmó simultaneidad, ni cómo/por qué llega la nave, ni que Tierra-828 esté destruida, ni que la familia huya de Doom.
- **c20 · Archivo de realidades:** `RealityArchive` (escena 31 de c16) está listo para reabrirse; `doomsday:c16.realitiesSeen` guarda las realidades consultadas.
- **Opinión/actividad de c16:** contribuciones consultadas en la batalla (`contribSeen`), puentes activados por Fio (`bridgesOn`), símbolos traducidos (`signalsRead`), expedientes (`filesSeen`).
- **c20 (Acto V):** los expedientes de los siete X-Men confirmados para Doomsday (`doomsday:c15.doomsdayFiles`: `charles`, `erik`, `scott`, `hank`, `raven`, `kurt`, `remy`; datos en `c15/content15.ts → DOOMSDAY_XMEN`). `CerebroScanner` con `revealAll` sirve de selector. Confirmar a un actor no fija su variante ni su papel.
- **Monica Rambeau** sigue atrapada en una realidad alternativa sin número oficial donde están Bestia y una Maria/Binary alternativa (`doomsday:c15.monicaAt`). No se afirmó que sea Tierra-10005 ni la realidad de los X-Men de Doomsday.
- **Opinión de c15:** reflexión de Fio sobre convivencia / enfrentarse (`doomsday:c15.view`), guardada como opinión personal.
- **c16 / Acto V:** nave extradimensional con el símbolo «4» detectada desde la Watchtower (`doomsday:c14.shipAt`); no se mostraron ocupantes ni motivo. Bob evita usar sus poderes (estado reutilizable con `shared/sentry/SentryFacets`).
- **Acto V:** puede recuperar la advertencia de Clea (`doomsday:c09.cleaAt`) y reutilizar el simulador de incursiones (Secret Wars).
- **Acto V (desde c12):** misterio de la señal de los diez anillos (`doomsday:c12.signalAt`, radar `shared/rings/SignalRadar`), Consejo de Kangs y variante del reino adyacente (`councilAt`), advertencia de The Leader sobre otros mundos (`leaderAt`). Se presentaron como misterios **independientes**: no se afirmó causa común ni relación con Doom.
- **Opinión de c14:** qué equipo prefiere Fio, el de Sam o los New Avengers (`doomsday:c14.teamView`), guardada como opinión personal.
- **Decisiones de c13:** argumentos que Fio entiende en la escena 11 (`agree`) y su reflexión venganza/paz (`choice`); Riri registrada (`ririAt`). Riri: su historia sigue en Ironheart.
- **Equipo ideal de Fio** (`doomsday:c12.team`, hasta 6 ids de `RECRUITS`): selección educativa, no el reparto oficial; puede recuperarse en capítulos posteriores.
- `doomsday:c07` guarda referencias a The Marvels, Thunderbolts y los nuevos héroes (Yelena, Kate).

## Despliegue en GitHub Pages (07/12/2026)

- **Decisión del autor:** publicar la presentación completa con todos los recursos de `public/assets` (196 archivos, ≈152 MB). `.gitignore` excluye solo `recursos-pendientes/`, `node_modules/`, `dist/`, `.gstack/` y archivos sensibles (`.env*`, `*.pem`, `*.key`, `.claude/settings.local.json`). Sin secretos en el proyecto.
- **Vite:** sin cambios de configuración: `base: './'` y `asset()` con `BASE_URL` funcionan en localhost y en `/project-doomsday/`. Sin rutas absolutas; nombres de archivo en minúsculas ASCII.
- **Workflow:** acciones actualizadas a Node 24 (`checkout@v7`, `setup-node@v7`, `configure-pages@v6`, `upload-pages-artifact@v5`, `deploy-pages@v5`; las anteriores usaban Node 20, ya retirado); Node 24; `npm ci` → `lint` → `build` (con recursos); en cada push a `main` y a mano. El lockfile incluye los binarios de Linux (rolldown, lightningcss, oxide de Tailwind, oxlint, TypeScript 7).
- **Límites:** archivo mayor 13,8 MB (`loki-proposito-glorioso--escena.mp4`); ninguno supera los 50 MB. `dist/` ≈158 MB (límite de Pages: 1 GB).
- **Remoto:** `origin` → `https://github.com/StockAoki/project-doomsday` (existe, público, vacío; Pages sin activar). URL prevista: https://stockaoki.github.io/project-doomsday/
- **Verificado:** `tsc -b`, lint (0 errores, 2 avisos antiguos), `npm run build`, `build:public` + `assets:check-dist`, `assets:report` (0 alias inválidos, 0 rutas sin catalogar). En Chrome con GPU, sirviendo `dist/` bajo `/project-doomsday/` con un servidor que imita Pages (redirección sin barra final, `Range`): c01 completo (build con y sin recursos) y c06 completo con el build final: 0 errores de consola, 0 respuestas ≥400, 0 peticiones fuera de la subruta, música a 0,7, vídeo local reproduciéndose con sonido (música pausada y restaurada al cerrar), ~60 FPS. El recorrido de los 20 capítulos se detuvo a petición del autor.
- **Pendiente:** commit, `git push -u origin main`, Settings → Pages → Source = «GitHub Actions», volver a lanzar el workflow si la primera ejecución falló por tener Pages desactivado. Pasos exactos en [docs/despliegue.md](docs/despliegue.md).
- Avisos de consola conocidos (no son errores): «GSAP target not found» en c06.

## Pendiente

- **FASE 2 — AMBIENTACIÓN AUDIOVISUAL, REVISIÓN Y PULIDO.**
- Análisis del tráiler final (personajes identificados, momentos verificables) cuando se pueda inspeccionar el vídeo.
- Adquisición de recursos reales por lotes (ASSET_ACQUISITION.md): los lotes 01–09 están completos salvo los 3 condicionales del lote 05 y los 3 avances del lote 07 (funcionan por YouTube). Fuente y licencia de la música (lote 08) y de los efectos (lote 09) pendientes del autor. Sustituir cuando se pueda los vídeos provisionales del lote 07 (grabaciones de cine/público y cortes verticales). Tras copiar archivos: `npm run assets:report`.
- Notas narrativas de recursos por capítulo en `docs/recursos/notas-capitulos.md`; ASSETS.md y ASSET_ACQUISITION.md se generan (no editar a mano).

## Fuentes del Capítulo 20 (consultadas el 2026-12-03)

- **Consultadas:** guía oficial de Disney+ (revisada el 01/12/2026: estreno en EE. UU. el 18/12/2026; Doom «monarca de Latveria», «maestro de la hechicería y la tecnología», sin conexión confirmada con Tony Stark; personajes de Cuatro Fantásticos, X-Men, Shuri, M'Baku, Namor, Namora y Peggy; actores de Thunderbolts* como «returning characters»; special look en D23 2026); ficha oficial movies.disney.com (PG-13, guion de McFeely y Waldron, 31 nombres de reparto, pies de foto con personajes, vídeos sin fecha); anuncio del reparto (26/03/2025); Comic-Con 2026 (25/07/2026, Hall H, Atwell como Peggy, adelanto exclusivo); artículo de The Walt Disney Company sobre Endgame: Encore (29/09/2026); comunicado de Disney UK del tráiler final y el póster (23/11/2026; estreno en Reino Unido el 16/12/2026); YouTube hGaXQ8L_Z28 («Final Trailer», Marvel Entertainment) y UiMg566PREA («Steve Rogers Will Return»); Cinépolis Costa Rica (17/12/2026, 2 h 30 min, preventa, sin horarios ni clasificación).
- **Bloqueadas o no verificables:** el contenido de los vídeos (no se pudieron inspeccionar: no hay marcas de tiempo ni personajes identificados en el tráiler); los avances centrados en Thor, en los X-Men y en Wakanda/Cuatro Fantásticos (no se muestran como reales); la fecha 20/07/2026 del tráiler oficial (procede del guion); la fecha exacta del special look de D23; la fecha de subida del tráiler final en YouTube.

## Puntos a confirmar por el autor (c20)

- Mark Ruffalo no figura en las listas oficiales de reparto consultadas: Bruce Banner aparece por la descripción de Encore (Doom lo «recoge»), sin afirmar quién lo interpreta en Doomsday.
- Alex Livinalli figura en el reparto (comunicado del 23/11/2026; la ficha escribe «Livanalli»), pero ninguna fuente indica su personaje: se dice que interpretó a Attuma en Wakanda Forever.
- Mobius, Casey y OB se marcan como confirmados por la descripción oficial de Encore, aunque no figuran en las listas de reparto.
- Escena 17: el guion pide decir que los directores quieren retomar historias desde el final de Endgame; no se encontró la declaración, así que se formuló como interpretación de la presentación.
- Escena 18: fechas del tráiler oficial (20/07/2026, según el guion) y del special look (D23 2026) pendientes de verificar.
- Escena 19: personajes identificados y momentos del tráiler final pendientes (vídeo no inspeccionado).
- Escena 29: la hora de la función no se asume; Fio la configura. Costa Rica: 17/12/2026 (Cinépolis); EE. UU.: 18/12/2026.
- Logro final: condición elegida = capítulos 1–19 completados + una evaluación final terminada (cualquier puntuación).

## Fuentes del Capítulo 19 (consultadas el 2026-12-03)

- **Consultadas:** página oficial de Marvel sobre *Secret Wars* (2015) en share.marvel.com (nueve números, Hickman, Ribić, Alex Ross, «la incursión final», choque de Tierra-616 con el universo Ultimate, Battleworld; no trae fechas, Beyonders ni Doom); Wikipedia (en) «Secret Wars (2015 comic book)», «Secret Wars» (1984), «Beyonder», «Beyonders», «Molecule Man», «Maker (character)», «Miles Morales», «Future Foundation», «Illuminati (comics)» y «Doctor Doom» (las dos últimas, a nivel de resumen); «Avengers: Doomsday» (reparto anunciado) para la escena 41.
- **Bloqueadas o insuficientes:** marvel.com (páginas de personajes de los Cuatro Fantásticos, Fundación Futuro y Miles Morales: HTTP 403); marvel.fandom.com (*New Avengers* #33, *Secret Wars* #1, #5 y #9: HTTP 402). Sin acceso a los cómics originales: el capítulo no cita diálogos literales y la escena 33 usa narración original.

## Puntos a confirmar por el autor (c19)

- Escena 15: el guion pide explicar que las acciones de Doom y Molecule Man «precipitan» las incursiones; las fuentes consultadas solo atribuyen la causa a los Beyonders. El diagrama lo formula de manera neutra.
- Escena 16: la identidad de Rabum Alal (Doom en la historia previa) no se pudo verificar; se menciona de forma mínima.
- Escena 9: la regla «destruir una Tierra salva a ambas realidades» procede del guion; las fuentes solo la recogen como resumen. No se usó la ventana de 8 horas.
- Escenas 10–12: miembros de los Illuminati, el borrado de memoria de Steve (New Avengers #3), Namor destruyendo una Tierra y la composición de la Cábala se basan en resúmenes secundarios.
- Escena 19: no se especifica en qué nave entra Miles (las fuentes no lo concretan); no se inventaron ocupantes.
- Escena 25: los Thors de la galería son ilustrativos; solo Jane Foster está documentada como miembro en las fuentes consultadas.
- Escena 31: que Owen esté bajo Doomstadt y que Miles y The Maker participen en el descubrimiento proceden del guion del autor.
- Escena 35: la fuente sitúa a Franklin entre quienes restauran el multiverso; su capacidad de crear universos remite al expediente de c16.
- Escenas 23–24: los datos de algunos dominios de Battleworld proceden de resúmenes; el mapa es conceptual.
- Escena 41: «confirmado para Doomsday» = anuncio oficial de reparto (Wikipedia) o material promocional (TVA y Banner por Encore, c18). Strange, Spider-Man, Wanda, Wolverine y Franklin figuran como «importantes», no confirmados.
- Escena 40: el logro se desbloquea al terminar la evaluación, sea cual sea la puntuación (como en c16–c18).

## Fuentes del Capítulo 18 (consultadas el 2026-12-03)

- **Consultadas:** Disney, «Russo Brothers… Avengers: Endgame – Encore… Doomsday» (29/09/2026; thewaltdisneycompany.com/news/russo-brothers-avengers-endgame-doomsday/): estreno de Encore el fin de semana anterior en IMAX e Infinity Vision, n.º 1 con unos 86 M$, «exclusive extended look» de Doomsday, Loki llega cuando Steve y Peggy viven su final feliz, escena de la TVA (Mobius, Casey, OB) con el multiverso colapsando por incursiones concurrentes, Doom recogiendo a Bruce Banner por razones desconocidas, declaraciones de Joe Russo («miles de universos en segundos»); artículo de D23 (mismo contenido); títulos oficiales de los vídeos de YouTube `UiMg566PREA` y `L2NAh3CIdig` (vía oEmbed); ABC7 (23/12/2025) para la descripción del teaser (moto, casa, casco, puerta, traje, bebé, sin diálogos); /Film (01/07/2019) con Joe Russo en Fox 5 (realidad ramificada, «una historia para otro momento»); Fandango (03/05/2019) con Markus y McFeely (misma línea, dos Steve desde el 48).
- **No se pudieron consultar o con información limitada:** las descripciones y fechas de los vídeos de YouTube (solo títulos); Rolling Stone (redirigido a un muro de pago, no leído); el podcast de los Russo de 2021 (solo por prensa secundaria). **No se usó ningún detalle de filtraciones ni del adelanto más allá de lo publicado por Disney/D23.**

## Puntos a confirmar por el autor (c18)

- Escena 12: Disney dice que Loki «llama a la puerta» de Steve; la casa de mediados del siglo XX es representación de la presentación (el artículo no la describe).
- Escena 10: el teaser no identifica a Peggy ni da el nombre del bebé (ABC7 no lo menciona); se presentan como preguntas abiertas.
- Escena 10: la frase de ABC7 sobre el traje («takes out his Captain America suit») se resumió como «saca su traje».
- Escena 4 / 5: por qué Steve devuelve Mjolnir se expresa de forma general (devolverlo a su momento); el mapa de devoluciones no fija orden.
- Escena 14: «OB» se muestra como lo nombra Disney (Ouroboros en la serie Loki).
- Escena 11: la cifra de unos 86 M$ de Encore procede del artículo de Disney; conviene confirmarla antes de presentarla.
- Escena 20: el logro se desbloquea al terminar la evaluación, sea cual sea la puntuación (como en c16–c17).

## Fuentes del Capítulo 17 (consultadas el 2026-12-03)

- **Consultadas:** cobertura del anuncio de la SDCC 2024 (CBC, Fox, ABC7: 27 de julio de 2024, figuras encapuchadas en el panel de Hall H, Robert Downey Jr. como Doom, los Russo dirigen Doomsday y Secret Wars); página oficial de Avengers: Doomsday en marvel.com vía resultados de búsqueda (estreno 18 de diciembre de 2026); Deadline/Variety (primer tráiler oficial en julio de 2026 con Doom: **no se usó ningún detalle de los tráileres**); Nerdist, «The History of Doctor Doom» (primera aparición en FF #5 de 1962, origen en FF Annual #2, comunidad romaní, Cynthia y Werner, Mephisto, Empire State University, advertencia de Reed, Tíbet, máscara colocada caliente, Doomstadt, Doombots, plataforma temporal en FF #5, Secret Wars 1984/2015); Wikipedia/Key Collector (FF Annual #2 publicado en 1964).
- **No se pudieron consultar:** la guía oficial «Who is Doctor Doom» de marvel.com (HTTP 403), los cómics originales (FF #5, FF Annual #2, Triumph and Torment) ni la película First Steps. Triumph and Torment (1989, Roger Stern y Mike Mignola) y el papel de padrino de Valeria se redactaron de memoria con formulación general: conviene confirmarlos.

## Puntos a confirmar por el autor (c17)

- Escena 4: Werner como «curandero de su comunidad» que muere mientras huye con Victor, y Cynthia perdida cuando Victor era muy pequeño (sin detallar cómo).
- Escena 5: «su relación con Mephisto termina con su alma atrapada» (redacción neutra; algunas fuentes dicen que Mephisto la mató).
- Escena 9: la máscara caliente se presenta como «una versión de su origen en los cómics».
- Escena 10: «derroca a su gobernante» (en los cómics, el Barón). Los cinco aspectos de gobierno (beneficio aparente / consecuencia) son interpretación de la presentación.
- Escena 13: en Triumph and Torment se dice solo que «Doom consigue que Strange lo ayude»; las motivaciones de ambos son interpretación.
- Escena 14: los cuatro modelos de Doombot y sus características son ficticios (rotulados).
- Escena 17: Valeria hija de Reed y Sue y Doom como su padrino «en determinadas historias».
- Escena 20: resúmenes de 2005 (empresario que adquiere poderes en el mismo accidente cósmico), 2007 (busca el poder de Silver Surfer) y 2015 (otro origen ligado al viaje a otra dimensión).
- Escena 21: la trayectoria de Tony usa cinco hitos (2008, 2012, 2016, 2018, 2019) y el casco es genérico.
- Escena 22: existen tráileres oficiales de 2026 (no revisados en detalle). Si muestran información oficial sobre la identidad de Doom, actualizar `CONFIRMED22`/`THEORIES` en `content17.ts` y `DOOM_FILE` en `shared/doom/doomFile.ts`.
- Escena 26: el logro se desbloquea al terminar la evaluación (como en c16), sea cual sea la puntuación.

## Puntos a confirmar por el autor (c16)

- Fuentes: solo se pudo leer la página de D23; EW bloqueó el acceso y GamesRadar llegó truncada. El contenido sigue el guion del autor; conviene repasar los detalles de trama marcados como «hecho de la película».
- Escena 3: Reed de Tierra-838 descrito como miembro de los Illuminati que «cae ante Wanda» (Multiverse of Madness); referencia a Doom/Secret Wars marcada como cómics.
- Escena 5: el Johnny del Vacío (Deadpool & Wolverine) presentado como versión distinta, no la misma persona.
- Escena 9: el papel de Mole Man redactado de forma neutra (sin detallar el conflicto).
- Escenas 17–18: el nacimiento durante el regreso del espacio y el discurso de Sue a la población, tomados del guion (sin citas).
- Escena 19: la red de puentes y su traslado son simulación conceptual (rotulada); las 8 instalaciones y sus regiones son propias de la presentación. Escena 20: el «último puente» se ubica de forma conceptual en Norteamérica.
- Escena 21: Johnny descifra las señales de Shalla-Bal (Zenn-La) según el guion; los glifos son inventados y rotulados.
- Escena 24: no se afirma que Galactus muera ni el destino final de Shalla-Bal.
- Escena 25: Franklin devuelve la vida a Sue (MCU) separado de las referencias de cómics; sin niveles de poder ni omnipotencia.
- Escena 30: no se incluyeron nombres de actores ni se afirma la participación de ningún personaje en Doomsday.
- Galactus, Silver Surfer, Ben, H.E.R.B.I.E., la máscara y la figura de Doom son representaciones propias (pendientes de imágenes oficiales; ver ASSETS.md).

## Puntos a confirmar por el autor (c15)

- Reparto de Doomsday verificado el 2026-12-03 en la guía oficial de Disney+ (es-mx): los siete X-Men del guion figuran; Wolverine, Jean Grey, Storm, Rogue, Monica, Kamala y Carol **no** figuran en esa guía (se dice «no figura», no «no participa»).
- Escena 27: el símbolo X en la escena de mitad de créditos de The Marvels se usa como recurso de la presentación (etiquetado «interpretación»); no se afirma que el símbolo aparezca así en la película. Confirmar la redacción de lo que hace Bestia en la escena.
- Escena 13: Gambito de Channing Tatum descrito solo como uno de los héroes olvidados del Vacío; Gambito de Taylor Kitsch, solo como la pista de Logan para encontrar la instalación de Stryker.
- Escena 9: «En los cómics, las lentes son de cuarzo rubí» y «energía de fuerza de impacto» marcados como referencia de los cómics.
- Escena 18: lista de supervivientes del futuro de 2023 (Bishop, Blink, Sunspot, Warpath incluidos); el refugio se describe sin ubicar.
- Escena 19: la línea doble resume DOFP en seis momentos; «un joven mutante muy veloz» sin nombrarlo (Quicksilver).
- Escena 24: el final de Ms. Marvel (familia conoce su secreto; mutación mencionada). No se explica cómo se relaciona con el brazalete.
- Escena 25: lugares de partida del intercambio (habitación de Kamala, estación S.A.B.E.R., espacio) son una simplificación.
- Escena 17: las adaptaciones de los Centinelas a fuego/hielo/acero/portales son ilustrativas (sin especificaciones oficiales).

## Puntos a confirmar por el autor (c14)

- Escena 4: Valentina como directora de la CIA y su relación con Yelena (le señaló a Clint en Hawkeye).
- Escena 5: el orden exacto de la trampa en la instalación está resumido; la muerte de Taskmaster a manos de Ghost se tomó del guion.
- Escena 12: el «mecanismo de seguridad» de Valentina se describe sin detallar cómo funciona.
- Escena 16: las habitaciones se describen de forma general (no se inventan recuerdos concretos); el recuerdo de Yelena se menciona sin detalles.
- Escena 20: el equipo de fútbol infantil de Yelena; la nota amarilla es humor original.
- Escena 21: la explicación del asterisco del título.
- Escena 23: historia de la torre (Torre Stark en The Avengers, Torre de los Avengers en Age of Ultron, ahora Watchtower).

## Puntos a confirmar por el autor (c13)

- Escena 3: los mercenarios atacan una instalación wakandiana y Ramonda muestra a los capturados en la ONU (redactado sin nombrar países).
- Escena 7: el apodo «el niño sin amor» como origen del nombre Namor.
- Escena 15: Killmonger le dice a Shuri que se parecen (marcado como relato de un personaje).
- Escena 18: Namora y Attuma descritos solo como guerreros de confianza; no se afirman parentescos.
- Escena 23: Everett Ross detenido por Valentina (dato de la película que enlaza con el Capítulo 14).
- Escena 27: breves descripciones de los archivos clasificados (Ghost: Ant-Man and the Wasp; Taskmaster y Red Guardian: Black Widow).

## Puntos a confirmar por el autor (c12)

- Escena 10: nueva formación de los Guardianes (Rocket, Groot, Kraglin, Cosmo, Adam Warlock y Phyla). Se listó de memoria; conviene confirmarla o recortarla.
- Escena 14: nombres de las tres variantes que hablan en el Consejo de Kangs (Immortus, Rama-Tut y Centurión) y la redacción «comentan la derrota del Kang desterrado».
- Escena 20: el papel exacto del control mental en la crisis del adamantium se redactó de forma neutra («la manipulación de Sterns también alimenta el conflicto»).
- Escena 21: que Sam apela a Ross mencionando a Betty (tomado del guion; redactado sin cita).
- Escena 23: la advertencia de Sterns es una paráfrasis («existen otros mundos… y podrían ser un peligro»), no la frase exacta.
- Escena 9: se menciona que Jane es recibida en Valhalla en la escena poscréditos (dato de la película, añadido con delicadeza); quitar si se prefiere no mencionarlo.
- Escenas 16–17: los trajes de Sam y Joaquin son esquemas propios; sus colores no reproducen los reales.

## Puntos a confirmar por el autor (c11)

- Escena 23: Peter como clave para frenar al Deadpool Corps (tomado del guion).
- Escena 22: orden en que Cassandra descubre el Time Ripper y cruza a Tierra-10005 (redactado de forma neutra).
- Escena 12: variantes breves de Wolverine descritas solo por su aspecto.

## Problemas conocidos

- Corregido en c16: c15 no cargaba (`CEREBRO_SIGNALS` usaba el id `kitty-pryde` en vez de la clave `kitty` de `CAST15`; `Record<string, Person>` no lo detecta en `tsc`). Al usar claves de un `Record<string, …>`, comprobar que existen.
- 2 avisos de lint antiguos (`MainMenu.tsx`, `WelcomeScreen.tsx`), sin efecto funcional.
- Chrome headless con SwiftShader va a ~3 FPS: verificar siempre con GPU real.
- En Chrome headless la música no suena sin gesto del usuario: para probar audio usar `--autoplay-policy=no-user-gesture-required`. Tras editar un módulo con HMR, `import('/src/...')` desde la consola puede dar una instancia distinta a la de la app.
- Un `npm run dev` abierto antes de crear archivos nuevos puede no generar algunas clases arbitrarias de Tailwind (se vio con `w-[50%]` y `size-[8cqh]` en c15: elementos con ancho 0 o sin tamaño). Guardar `src/index.css` (o reiniciar el servidor) lo resuelve; el build no se ve afectado.
- Windows no distingue mayúsculas en nombres de archivo: no pueden convivir `realityArchive.ts` y `RealityArchive.tsx` en la misma carpeta (TS1149); por eso los datos están en `realityData.ts`.
- Al reabrir un capítulo ya completado, el motor empieza en la escena 1 (comportamiento previsto); para capturas automáticas, marcar `completed: false`.
- `vector-effect: non-scaling-stroke` junto a `pathLength` + `strokeDasharray` dibuja trazos discontinuos: para trazos que se «dibujan» con `strokeDashoffset`, no usar `non-scaling-stroke`.
