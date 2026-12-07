# Notas narrativas de recursos por capítulo

Texto que `npm run assets:report` copia en ASSETS.md (sección «Notas por capítulo»). Edítalo aquí: ASSETS.md se regenera.
Cada sección empieza por `## cNN · Título`. Las tablas de recursos ya no van aquí: salen del catálogo (src/data/assetLibrary.ts).

## c01 · El comienzo de todo

Los ocho retratos (`AssetSlot`) eran los únicos marcadores visibles de la presentación: ahora, sin archivo, se muestra una silueta (sin rutas técnicas). Las fichas de la escena 7 son muy verticales (≈1:2) y Nick Fury es cuadrado: el recorte usa el punto focal del catálogo (rostro en el tercio superior, `50% 25%`).

## c02 · Nacen los Avengers

Casi todo es SVG, Canvas y Three.js (Teseracto, portal, Helicarrier, Manhattan, misil, emblemas, cetro). Única excepción: escena 6 («Los Avengers finalmente unidos»), retratos opcionales de los seis originales en sus tarjetas (`images/acto-1/c02/cast/<iron-man|cap|thor|hulk|widow|hawkeye>.jpg` → `tony-stark`, `steve-rogers`, `thor` de 2012, `hulk`, `natasha-romanoff`, `clint-barton`), con velo del color del héroe y degradado oscuro bajo los nombres; sin foto, la tarjeta con el emblema grande.

## c03 · Las Gemas del Infinito

Sin marcadores visibles: cada recurso sustituye o enriquece una versión vectorial que ya funciona.

Retratos de los Guardianes: se muestran al 70 % de opacidad detrás del nombre; conviene que el rostro quede en la mitad superior.

## c04 · La caída de los Avengers

Sin marcadores visibles: retratos y fotos sustituyen a monogramas vectoriales; los fondos son invisibles si faltan.

Las tarjetas del tablero de Zemo (escena 9) son apaisadas y en blanco y negro: los retratos compartidos se recortan con el punto focal del catálogo para no cortar el rostro.

No necesita videos ni modelos 3D: el aeropuerto, Sokovia, Vision y los emblemas se dibujan en SVG.

Escena 9 («El plan de Zemo»): tarjetas en blanco y negro; la de Viena usa `viena--ciudad` (vista de la ciudad), no `viena` (la sala, reservada al fondo de la escena 8). La carta de Siberia queda boca abajo a propósito hasta la escena 13.

Escena 7 («Una nueva formación»): los seis originales usan la misma carpeta que el plantel (`images/acto-1/c04/heroes/<iron-man|cap|thor|hulk|widow|hawkeye>.jpg`); `thor` y `hulk` son alias solo de esta escena (Thor de 2012 y Hulk clásico). Sin foto: emblema grande.

## c05 · Thanos gana

Sin marcadores visibles. Reutiliza recursos del Capítulo 03: el guantelete (`images/acto-1/c03/guantelete.png`), las gemas (`gema-<id>.png`) y la silueta de Vormir (`vormir-silueta.jpg`, escena 7). Si se añaden allí, también aparecen aquí.

El chasquido es silencioso a propósito: no hace falta ningún efecto de sonido.

## c06 · El final de una era

Reutiliza sin cambios los recursos de capítulos anteriores: retratos de `images/acto-1/c05/cast/` (escenas 4, 8, 14, 15, 17), guantelete y gemas de `images/acto-1/c03/` (escenas 3, 14, 19). Aquí solo se listan los **nuevos**. Ningún recurso es imprescindible.

## c07 · El mundo después de Endgame

Todo el capítulo funciona sin archivos: Westview, el Hex, el Darkhold, los trajes y los escudos se dibujan con SVG/CSS/Canvas. Los símbolos de las runas y del Darkhold son **decorativos** (no hay que sustituirlos por páginas reales). Las escenas 13 y 23 están pensadas en silencio.

## c08 · Entendiendo el multiverso (Loki, temporada 1)

Todo el capítulo funciona sin archivos: la TVA, las puertas temporales, las líneas temporales (Canvas 2D), Lamentis-1, el Vacío, Alioth (partículas Canvas), la Ciudadela y el certificado se dibujan con SVG/CSS/Canvas. El emblema de la TVA es **propio de la presentación** (no es el logotipo oficial) y las siluetas son genéricas. Los objetos del Vacío y la estatua final son **representaciones conceptuales**. Las escenas 13 y 21 están pensadas en silencio.

## c09 · Las primeras consecuencias (No Way Home · Multiverse of Madness)

Todo el capítulo funciona sin archivos: portales, círculos místicos (símbolos **decorativos**), el viaje multiversal (Canvas), las incursiones (Three.js), Kamar-Taj, Wundagore y el universo de Sinister Strange se dibujan con SVG/Canvas/WebGL. Las noticias y redes sociales de la escena 1 son **ficticias**. El duelo musical (escena 23) es visual y **sin música**: no se debe usar la banda sonora de la película sin derechos. Las escenas 6 y 27 están pensadas en silencio.

## c10 · Loki, el protector del multiverso (Loki, temporada 2)

Todo el capítulo funciona sin archivos: el deslizamiento temporal, el Telar Temporal (Three.js, con alternativa SVG), el simulador de capacidad, la Ciudadela, la destrucción del Telar y el árbol multiversal (Three.js, con alternativa Canvas 2D) se dibujan en tiempo real. La forma del árbol y los puntos dorados son una **interpretación visual educativa**: no representan universos concretos. Los números del simulador son **ficticios**. Las escenas 13, 23, 25 y 30 están pensadas en silencio.

## c11 · Otros universos están en peligro (Deadpool & Wolverine · Logan)

Todo el capítulo funciona sin archivos: la interrupción de Deadpool, los expedientes, el TemPad, el Time Ripper (CSS 3D por capas), el simulador de estabilidad temporal (Canvas 2D), el árbol multiversal (Three.js), el Vacío, la base de Cassandra y el desierto de Logan se dibujan en tiempo real. Las máscaras y siluetas son **iconos propios** de la presentación. Los textos de "Deadpool" son **humor original**, no citas de las películas. Los números del simulador son **ficticios** y el mapa del Vacío es **conceptual**. Las escenas 7 y 19 están pensadas en silencio.

## c12 · La nueva generación de Avengers (Shang-Chi · Thor · Quantumania · Brave New World)

Todo el capítulo funciona sin archivos: los diez anillos (Three.js con alternativa 2D), el radar de la señal, Ta Lo, la silueta cósmica de Love, el viaje de escala cuántico, la tormenta de probabilidades, la red de inteligencia, la Isla Celestial, el tablero de la conspiración, la transformación de Red Hulk y Wakanda se dibujan en tiempo real. Las siluetas, el escudo, las alas y la isla son **diseños propios** de la presentación (no los trajes ni los fotogramas reales). Las formaciones de los anillos y la tormenta de probabilidades son **simulaciones educativas**. La escena 9 está pensada en silencio.

## c13 · Wakanda y Talokan (Black Panther: Wakanda Forever)

Todo el capítulo funciona sin archivos: el mapa holográfico de Wakanda, el océano y el sonar (Canvas 2D), la ciudad submarina de Talokan (Three.js con alternativa 2D), el laboratorio de la hierba, el plano ancestral, el ensamblaje de los trajes de Riri y Shuri y el acuerdo final se dibujan en tiempo real. Mapas, ciudad, trajes y siluetas son **diseños propios** (no ubicaciones ni trajes oficiales). El laboratorio y la debilidad de Namor son **simulaciones educativas** sin cifras. Las escenas 2, 12 y 13 están pensadas en silencio.

## c14 · Los nuevos Avengers (Thunderbolts*)

Todo el capítulo funciona sin archivos: expedientes clasificados, la instalación, las facetas de Bob (Canvas 2D), Manhattan cubierta de sombras (el mapa del Capítulo 02), las habitaciones del Vacío, la rueda de prensa, la Watchtower, la nave extradimensional y el árbol multiversal se dibujan en tiempo real. Siluetas, traje de Sentry, símbolo «4» y torre son **diseños propios**; los titulares son **ficticios**; la Watchtower es **conceptual**. Las escenas 13, 15 y 17 están pensadas en silencio.

## c15 · El universo de los X-Men

Todo el capítulo funciona sin archivos: el árbol multiversal (Three.js), Cerebro (`CerebroScanner`, Canvas 2D), las ondas telepáticas, el campo magnético, los rayos de Cíclope, la transformación de Mystique, el teletransporte de Nightcrawler, las cartas de Gambito, el ave de Phoenix, los Centinelas, el futuro de 2023, la fractura de The Marvels y la realidad retrofuturista se dibujan en tiempo real. El símbolo X, los Centinelas, la Mansión X (distribución **conceptual**), las siluetas y la ciudad retrofuturista son **diseños propios**. Las escenas 5 y 27 empiezan en silencio.

## c16 · Los Cuatro Fantásticos (The Fantastic Four: First Steps)

Todo el capítulo funciona sin archivos: Tierra-828 retrofuturista, el laboratorio elástico de Reed, el campo de fuerza de Sue, el vuelo de Johnny, la transformación de Ben, el Edificio Baxter, H.E.R.B.I.E., las televisiones, la tabla de Silver Surfer, la escala de Galactus, la nave, la red de puentes (`PlanetaryBridgeSimulator`, Canvas 2D), los glifos de Shalla-Bal, la batalla, el nacimiento de Franklin, la escena de mitad de créditos y el mapa de realidades se dibujan en tiempo real. **Galactus, Silver Surfer, Ben, H.E.R.B.I.E., la máscara metálica y la figura de la capa verde son representaciones abstractas propias**, no los diseños de la película: conviene sustituirlas por imágenes oficiales cuando estén disponibles. Los glifos de la escena 21 son símbolos inventados (rotulados como tales). Las escenas 25, 27, 28 y 35 empiezan en silencio.

## c17 · Doctor Doom

Todo el capítulo funciona sin archivos: la máscara, la armadura por capas (`DoomFigure`), el castillo y el paisaje de Latveria, el mapa conceptual, el grimorio, los sellos místicos (glifos inventados), la máquina del experimento, la forja, la plataforma temporal, los Doombots, la ciudad bajo la cúpula, la energía cósmica (Canvas 2D) y las viñetas con trama se dibujan en tiempo real. **La máscara, la armadura, los Doombots y el casco metálico de la escena 21 son diseños originales de la presentación**, no los de los cómics ni los de la película. Las viñetas de la escena 2 y la portada de la escena 13 son marcadores con trama hasta que se añadan imágenes autorizadas. El mapa de Latveria es conceptual (rotulado: no es cartografía oficial). La escena 23 reutiliza el fotograma y el vídeo de mitad de créditos de c16 (`images/acto-4/c16/`, `videos/acto-4/c16/`). Las escenas 1, 18, 23 y 27 empiezan en silencio.

## c18 · El regreso de Steve Rogers

Todo el capítulo funciona sin archivos: el reloj de época, el grano de película, las fotografías con marco (respaldo sepia), la casa de mediados del siglo XX, la plataforma cuántica, el maletín con las gemas (`GemIcon`), el lago y el banco, Vormir, la silueta de Loki, el árbol multiversal (`MultiverseTree`), la red de universos (`MultiverseCollapseSimulator`, Canvas 2D) y la silueta de Doom con capa blanca se dibujan en tiempo real. **La casa, la plataforma, el traje y las siluetas son representaciones de la presentación**, no fotogramas de las películas. Reutiliza retratos ya inventariados: Steve, Sam y Bruce (`images/acto-3/c12/cast/`), Loki, Mobius, Casey y OB (`images/acto-2/c10/cast/`) y la foto de Peggy de c17 (`images/acto-5/c17/peggy-carter.jpg`). Las escenas 7, 10 y 12 empiezan sin música. **Prioridad alta: el avance oficial «Steve Rogers Will Return» y el material de Avengers Endgame: Encore.**

## c19 · Secret Wars (cómics de 1984 y 2015)

Todo el capítulo funciona sin archivos: las composiciones de cómic clásico, la presencia del Beyonder, los monolitos de los Beyonders, las moléculas de Owen Reece, los dos planetas de la incursión (`IncursionView`), la red de universos (`MultiverseCollapseSimulator`), el árbol multiversal (`MultiverseTree`), Doom con armadura verde o capa blanca (`DoomFigure`), el planeta Battleworld (`BattleworldExplorer`, Three.js con alternativa SVG), el trono, los martillos del Cuerpo de Thors, las gemas (`GemIcon`) y la reconstrucción (`MultiverseReconstruction`, Canvas 2D) se dibujan en tiempo real. **Son representaciones de la presentación**, no viñetas de los cómics; el mapa de Battleworld es **conceptual**. Las portadas y el arte de los cómics solo deben añadirse como copias autorizadas. Reutiliza los retratos de Namor y la Cábala ya inventariados para c13 (`images/acto-3/c13/cast/`) en la escena 12. La escena 20 no tiene música (silencio controlado por el presentador).

## c20 · Estamos listos para Doomsday (informe final)

Todo el capítulo funciona sin archivos: los emblemas son SVG originales (`shared/doomsday/Emblem`), el árbol multiversal (`MultiverseTree`), Cerebro (`CerebroScanner`), las facetas de Bob (`SentryFacets`), la armadura de Doom (`DoomArmorInspector`), el simulador de colapso, Battleworld, la reconstrucción, el certificado (Canvas 2D, exportable a PNG) y la cuenta regresiva se generan en tiempo real. **No se descargó ningún recurso.** Los retratos del archivo de personajes reutilizan las carpetas de reparto ya inventariadas (`images/acto-1/…`, `acto-2/…`, `acto-3/c12|c13/cast/`, `acto-4/c15|c16/…`, etc.; sin archivo se muestran iniciales). Los fotogramas de Encore de la escena 17 reutilizan los de c18 (`encore-loki.jpg`, `encore-tva.jpg`, `encore-doom-banner.jpg` en `images/acto-5/c18/`). Los avances sin copia local se abren bajo demanda en YouTube (`youtube-nocookie`), nunca automáticamente; los exclusivos de eventos o de cines no tienen vídeo público. El texto de la escena 31 se edita en `src/data/carta.ts`.
