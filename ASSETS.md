# Inventario de recursos audiovisuales · PROJECT DOOMSDAY

> **Archivo generado** por `npm run assets:report` desde el catálogo [src/data/assetLibrary.ts](src/data/assetLibrary.ts) y las notas de [docs/recursos/notas-capitulos.md](docs/recursos/notas-capitulos.md). No lo edites a mano: cambia el catálogo o las notas y vuelve a ejecutar el comando. El registro histórico de la auditoría es [ASSET_AUDIT.md](ASSET_AUDIT.md) y la lista de trabajo es [ASSET_ACQUISITION.md](ASSET_ACQUISITION.md).

**Ningún recurso es obligatorio.** Cada capítulo funciona completo sin archivos (SVG, Canvas 2D, Three.js y sonido sintetizado). Basta con copiar un archivo con el **nombre exacto** en su carpeta de `public/assets/shared/`: el manifiesto automático lo detecta y aparece en todas las escenas que lo usan, sin tocar código.

## Cómo se resuelve cada recurso

Los capítulos siguen pidiendo sus rutas originales (`images/acto-…`, `music/…`, `sfx/…`, `videos/…`). `asset()` y `hasAsset()` ([src/lib/asset.ts](src/lib/asset.ts)) aplican siempre el mismo orden:

1. **Archivo en la ruta original** → se usa (anulación propia de un capítulo).
2. **Archivo compartido** del alias (`shared/…`) → se usa. Admite otra extensión de la misma familia (`.jpg`/`.png`/`.webp`, `.mp3`/`.ogg`, `.mp4`/`.webm`).
3. **Nada** → respaldo vectorial, sintetizado o visual existente. Nunca se pide un archivo inexistente (sin 404).

| Cómo se usa | Si falta |
|---|---|
| `AssetSlot` (retratos de c01) | Silueta de retrato, sin rutas técnicas (en desarrollo, un punto discreto con la ruta en su `title`; `?recursos` en la URL la muestra) |
| `AssetOr` (retratos, fondos, objetos de casi todos los capítulos) | Versión vectorial (monograma, silueta, dibujo) |
| `background` de una escena | Invisible: solo se ve la atmósfera 3D |
| `VideoSlot` (escenas oficiales) | Con id de YouTube verificado: botón con el **reproductor oficial** bajo demanda. Sin él: no aparece el botón |
| `TrailerPlayer` (c20) | Reproductor oficial de YouTube bajo demanda o marcador |
| Música | Dron sintetizado (las piezas de una vez, silencio). Los silencios narrativos no cambian |
| Efectos | Efecto sintetizado equivalente |

Los recortes usan un **punto focal** (`object-position`) cuando la imagen llega de la biblioteca: retratos `50% 25%` (rostro en el tercio superior) salvo que el catálogo indique otro.

## Publicación y derechos

- **Decisión del autor (07/12/2026): los recursos de `public/assets` se suben a GitHub y se publican en GitHub Pages** con la presentación completa. `.gitignore` solo excluye `recursos-pendientes/` (originales sin procesar), `node_modules`, `dist` y archivos sensibles.
- `.github/workflows/deploy.yml` publica con `npm run build` (incluye todos los recursos). Ver `docs/despliegue.md`.
- `npm run build:public` (sin recursos) + `npm run assets:check-dist` se conservan por si alguna vez hay que publicar una versión sin material audiovisual.
- Límites de GitHub: archivos < 100 MB (aviso a partir de 50 MB), sitio de Pages ≤ 1 GB. Comprimir los vídeos nuevos antes de añadirlos.
- Presentación local: `npm run present` (build + vista previa en `http://localhost:4173`), o `npm run dev`.

## Resumen

| | Total | Alta | Media | Baja | Incorporados | Pendientes |
|---|---|---|---|---|---|---|
| Retratos | 217 | 53 | 56 | 108 | 118 | 99 |
| Escenarios | 32 | 0 | 8 | 24 | 22 | 10 |
| Fotogramas | 19 | 5 | 7 | 7 | 9 | 5 |
| Pósteres | 15 | 1 | 14 | 0 | 15 | 0 |
| Cómics | 7 | 0 | 2 | 5 | 3 | 4 |
| Objetos | 10 | 0 | 0 | 10 | 0 | 10 |
| Escenas en vídeo | 21 | 7 | 6 | 8 | 13 | 8 |
| Avances | 8 | 3 | 3 | 2 | 0 | 3 |
| Música | 10 | 0 | 10 | 0 | 10 | 0 |
| Efectos | 27 | 0 | 3 | 24 | 6 | 21 |
| **Total** | **366** | **69** | **109** | **188** | **196** | **160** |

- Rutas originales cubiertas por alias: **489**. Efectos de capítulo que siguen sintetizados: **50**.
- No disponibles públicamente (no se buscan): 4. Condicionales (solo si Marvel los publica): 3. Avances con YouTube verificado (no necesitan archivo): 3.
- Núcleo prioritario (ASSET_ACQUISITION.md): **178** recursos. Archivos en `public/assets`: 196 (152.23 MB).
- Alias inválidos: 0. Anulaciones por ruta original: 0. Archivos no reconocidos: 0.

### Recursos por capítulo

| Capítulo | Recursos | Alta | Media | Baja | Incorporados |
|---|---|---|---|---|---|
| c01 | 12 | 8 | 3 | 1 | 11 |
| c02 | 8 | 6 | 1 | 1 | 8 |
| c03 | 20 | 0 | 7 | 13 | 7 |
| c04 | 27 | 9 | 11 | 7 | 25 |
| c05 | 44 | 10 | 21 | 13 | 34 |
| c06 | 43 | 11 | 21 | 11 | 34 |
| c07 | 32 | 12 | 5 | 15 | 20 |
| c08 | 19 | 4 | 5 | 10 | 11 |
| c09 | 29 | 4 | 9 | 16 | 13 |
| c10 | 16 | 6 | 5 | 5 | 12 |
| c11 | 33 | 4 | 13 | 16 | 18 |
| c12 | 54 | 14 | 22 | 18 | 36 |
| c13 | 32 | 10 | 10 | 12 | 22 |
| c14 | 14 | 7 | 2 | 5 | 10 |
| c15 | 32 | 11 | 10 | 11 | 27 |
| c16 | 20 | 7 | 8 | 5 | 16 |
| c17 | 22 | 4 | 6 | 12 | 11 |
| c18 | 37 | 16 | 11 | 10 | 24 |
| c19 | 44 | 1 | 10 | 33 | 12 |
| c20 | 64 | 48 | 7 | 9 | 47 |
| global | 12 | 0 | 0 | 12 | 0 |

Un recurso compartido cuenta en cada capítulo que lo usa.

## Catálogo

### Retratos (217) · `shared/characters/`

| Estado | Recurso | Versión | Archivo compartido | Sustituye a | Prioridad | Proporción | Resolución | Capítulos | Notas |
|---|---|---|---|---|---|---|---|---|---|
| Pendiente | **Agatha Harkness** | MCU · WandaVision · Actor: Kathryn Hahn | `agatha-harkness.jpg` | `images/acto-2/c07/cast/agatha.jpg` | Baja | 3:4 | 900×1200 | c07 | — |
| Incorporado | **Alexei Shostakov / Red Guardian** | MCU · Tierra-616 · Actor: David Harbour | `alexei-shostakov.jpg` | `images/acto-2/c07/cast/alexei.jpg`<br>`images/acto-3/c13/cast/red-guardian.jpg`<br>`images/acto-3/c14/cast/red-guardian.jpg` | Alta | 3:4 | 1200×1600 | c07, c13, c14, c20 | — |
| Pendiente | **Alioth** | MCU · Loki (el Vacío) | `alioth.jpg` | `images/acto-2/c10/cast/alioth.jpg` | Baja | 3:4 | 900×1200 | c08, c10 | — |
| Incorporado | **America Chavez** | MCU · Multiverse of Madness · Actor: Xochitl Gomez | `america-chavez.jpg` | `images/acto-2/c09/cast/america.jpg` | Media | 3:4 | 900×1200 | c09 | — |
| Pendiente | **Aneka** | MCU · Wakanda Forever · Actor: Michaela Coel | `aneka.jpg` | `images/acto-3/c13/cast/aneka.jpg` | Baja | 3:4 | 900×1200 | c13 | — |
| Incorporado | **Aquel que Permanece** | MCU · Loki (Ciudadela) · Actor: Jonathan Majors | `aquel-que-permanece.jpg` | `images/acto-2/c08/cast/he-who-remains.jpg`<br>`images/acto-2/c10/cast/he-who-remains.jpg`<br>`images/acto-3/c12/cast/aquel-que-permanece.jpg` | Media | 3:4 | 900×1200 | c08, c10, c12 | — |
| Incorporado | **Attuma** | MCU · Talokan · Actor: Alex Livinalli | `attuma.jpg` | `images/acto-3/c13/cast/attuma.jpg` | Alta | 3:4 | 1200×1600 | c13, c20 | — |
| Pendiente | **Ayo** | MCU · Wakanda Forever · Actor: Florence Kasumba | `ayo.jpg` | `images/acto-3/c13/cast/ayo.jpg` | Baja | 3:4 | 900×1200 | c13 | — |
| Pendiente | **Bestia** | Cómics · Secret Wars (arte autorizado) | `beast--comics.jpg` | `images/acto-5/c19/cast/beast.jpg` | Baja | 3:4 | 900×1200 | c19 | — |
| Incorporado | **Ben Grimm / La Cosa** | Tierra-828 (First Steps) · Actor: Ebon Moss-Bachrach | `ben-grimm--828.jpg` | `images/acto-4/c16/cast/ben-grimm.jpg` | Alta | 3:4 | 1200×1600 | c16, c20 | — |
| Pendiente | **Betty Ross** | MCU · Brave New World · Actor: Liv Tyler | `betty-ross.jpg` | `images/acto-3/c12/cast/betty-ross.jpg` | Baja | 3:4 | 900×1200 | c12 | — |
| Pendiente | **Billy (hijo de Wanda)** | MCU · WandaVision | `billy-maximoff.jpg` | `images/acto-2/c07/cast/billy.jpg` | Baja | 3:4 | 900×1200 | c07 | — |
| Pendiente | **Billy y Tommy de Tierra-838** | Tierra-838 | `billy-tommy--838.jpg` | `images/acto-2/c09/cast/boys-838.jpg` | Baja | 3:4 | 900×1200 | c09 | — |
| Pendiente | **Black Bolt** | Tierra-838 (Illuminati) · Actor: Anson Mount | `black-bolt--838.jpg` | `images/acto-2/c09/cast/black-bolt.jpg` | Baja | 3:4 | 900×1200 | c09 | — |
| Pendiente | **Black Bolt** | Cómics · Secret Wars (arte autorizado) | `black-bolt--comics.jpg` | `images/acto-5/c19/cast/black-bolt.jpg` | Baja | 3:4 | 900×1200 | c19 | — |
| Pendiente | **Black Panther** | Cómics · Secret Wars (arte autorizado) | `black-panther--comics.jpg` | `images/acto-5/c19/cast/black-panther.jpg` | Baja | 3:4 | 900×1200 | c19 | — |
| Pendiente | **Black Swan** | Cómics · Secret Wars (arte autorizado) | `black-swan--comics.jpg` | `images/acto-5/c19/cast/black-swan.jpg` | Baja | 3:4 | 900×1200 | c19 | — |
| Pendiente | **Blade** | El Vacío (Deadpool & Wolverine) · Actor: Wesley Snipes | `blade.jpg` | `images/acto-2/c11/cast/blade.jpg` | Baja | 3:4 | 900×1200 | c11 | — |
| Incorporado | **Bob Reynolds / Sentry** | MCU · Thunderbolts* · Actor: Lewis Pullman | `bob-reynolds.jpg` | `images/acto-3/c14/cast/bob.jpg` | Alta | 3:4 | 1200×1600 | c14, c20 | — |
| Pendiente | **Bolivar Trask** | Days of Future Past · Actor: Peter Dinklage | `bolivar-trask.jpg` | `images/acto-4/c15/cast/bolivar-trask.jpg` | Baja | 3:4 | 900×1200 | c15 | — |
| Incorporado | **Bruce Banner (Profesor Hulk)** | MCU · después de Endgame · Actor: Mark Ruffalo | `bruce-banner.jpg` | `images/acto-2/c07/cast/bruce.jpg`<br>`images/acto-3/c12/cast/bruce-banner.jpg` | Alta | 3:4 | 1200×1600 | c07, c12, c18, c20 | — |
| Incorporado | **Bucky Barnes** | MCU · actual (Nuevos Avengers) · Actor: Sebastian Stan | `bucky-barnes.jpg` | `images/acto-1/c04/heroes/bucky.jpg`<br>`images/acto-1/c04/tablero-bucky.jpg`<br>`images/acto-1/c05/cast/bucky.jpg`<br>`images/acto-2/c07/cast/bucky.jpg`<br>`images/acto-3/c13/cast/bucky.jpg`<br>`images/acto-3/c14/cast/bucky.jpg`<br>`images/acto-3/c12/cast/bucky-barnes.jpg` | Alta | 3:4 | 1200×1600 | c04, c05, c06, c07, c12, c13, c14, c18, c20 | — |
| Incorporado | **Bucky Barnes** | MCU · 1943 (se muestra en sepia) · Actor: Sebastian Stan | `bucky-barnes--1943.jpg` | `images/acto-1/c04/bucky-1943.jpg` | Media | 3:4 | 900×1200 | c04 | — |
| Incorporado | **El Soldado del Invierno** | MCU · máscara y brazo metálico · Actor: Sebastian Stan | `bucky-barnes--soldado-invierno.jpg` | `images/acto-1/c04/soldado-invierno.jpg` | Media | 3:4 | 900×1200 | c04 | — |
| Pendiente | **Cable** | Tierra-10005 · Actor: Josh Brolin | `cable.jpg` | `images/acto-2/c11/cast/cable.jpg` | Baja | 3:4 | 900×1200 | c11 | — |
| Incorporado | **Capitana Carter** | Tierra-838 (Illuminati) · Actor: Hayley Atwell | `captain-carter--838.jpg` | `images/acto-2/c09/cast/captain-carter.jpg` | Media | 3:4 | 900×1200 | c09 | — |
| Incorporado | **Carol Danvers / Capitana Marvel** | MCU · Tierra-616 · Actor: Brie Larson | `carol-danvers.jpg` | `images/acto-1/c05/cast/carol.jpg`<br>`images/acto-3/c12/cast/carol-danvers.jpg`<br>`images/acto-4/c15/cast/carol-danvers.jpg` | Alta | 3:4 | 1200×1600 | c05, c06, c12, c15 | — |
| Incorporado | **Casey** | MCU · TVA · Actor: Eugene Cordero | `casey.jpg` | `images/acto-2/c08/cast/casey.jpg`<br>`images/acto-2/c10/cast/casey.jpg` | Alta | 3:4 | 1200×1600 | c08, c10, c18, c20 | — |
| Incorporado | **Cassandra Nova** | El Vacío (Deadpool & Wolverine) · Actor: Emma Corrin | `cassandra-nova.jpg` | `images/acto-2/c11/cast/cassandra-nova.jpg` | Media | 3:4 | 900×1200 | c11 | — |
| Incorporado | **Cassie Lang** | MCU · Quantumania · Actor: Kathryn Newton | `cassie-lang.jpg` | `images/acto-3/c12/cast/cassie-lang.jpg` | Alta | 3:4 | 1200×1600 | c12, c20 | — |
| Incorporado | **Charles Xavier** | Tierra-838 (Illuminati) · Actor: Patrick Stewart | `charles-xavier--838.jpg` | `images/acto-2/c09/cast/charles-xavier.jpg` | Media | 3:4 | 900×1200 | c09 | — |
| Pendiente | **Charles Xavier (2029)** | Logan (2017) · Actor: Patrick Stewart | `charles-xavier--logan.jpg` | `images/acto-2/c11/cast/charles-xavier.jpg` | Baja | 3:4 | 900×1200 | c11 | — |
| Incorporado | **Charles Xavier / Profesor X** | Películas de X-Men (Fox) · Actor: Patrick Stewart | `charles-xavier--x-men.jpg` | `images/acto-4/c15/cast/charles-xavier.jpg` | Alta | 3:4 | 1200×1600 | c15, c20 | — |
| Pendiente | **Christine Palmer** | MCU · Multiverse of Madness · Actor: Rachel McAdams | `christine-palmer.jpg` | `images/acto-2/c09/cast/christine.jpg` | Baja | 3:4 | 900×1200 | c09 | — |
| Incorporado | **Clea** | MCU · Multiverse of Madness (poscréditos) · Actor: Charlize Theron | `clea.jpg` | `images/acto-2/c09/cast/clea.jpg` | Media | 3:4 | 900×1200 | c09 | — |
| Incorporado | **Clint Barton / Hawkeye** | MCU · Tierra-616 · Actor: Jeremy Renner | `clint-barton.jpg` | `images/acto-1/c02/cast/hawkeye.jpg`<br>`images/acto-1/c01/expediente-hawkeye.jpg`<br>`images/acto-1/c04/heroes/hawkeye.jpg`<br>`images/acto-1/c05/cast/hawkeye.jpg`<br>`images/acto-2/c07/cast/clint.jpg`<br>`images/acto-3/c12/cast/clint-barton.jpg` | Alta | 3:4 | 1200×1600 | c01, c02, c04, c05, c06, c07, c12 | — |
| Incorporado | **Colossus** | Trilogía de X-Men (Fox) · Actor: Daniel Cudmore | `colossus.jpg` | `images/acto-4/c15/cast/colossus.jpg` | Baja | 3:4 | 900×1200 | c15 | — |
| Pendiente | **Corvus Glaive** | Cómics · Secret Wars (arte autorizado) | `corvus-glaive--comics.jpg` | `images/acto-5/c19/cast/corvus-glaive.jpg` | Baja | 3:4 | 900×1200 | c19 | — |
| Pendiente | **Cíclope** | Cómics · Secret Wars (arte autorizado) | `cyclops--comics.jpg` | `images/acto-5/c19/cast/cyclops.jpg` | Baja | 3:4 | 900×1200 | c19 | — |
| Pendiente | **Cynthia von Doom** | Cómics (ilustración autorizada) | `cynthia-von-doom--comics.jpg` | `images/acto-5/c17/cast/cynthia.jpg` | Baja | 3:4 | 900×1200 | c17 | — |
| Pendiente | **Dar-Benn** | MCU · The Marvels · Actor: Zawe Ashton | `dar-benn.jpg` | `images/acto-4/c15/cast/dar-benn.jpg` | Baja | 3:4 | 900×1200 | c15 | — |
| Pendiente | **Dientes de Sable** | El Vacío (Deadpool & Wolverine) · Actor: Tyler Mane | `dientes-de-sable.jpg` | `images/acto-2/c11/cast/dientes-de-sable.jpg` | Baja | 3:4 | 900×1200 | c11 | — |
| Incorporado | **Doctor Doom** | Cómics · Secret Wars (arte autorizado) | `doctor-doom--comics.jpg` | `images/acto-5/c19/cast/doctor-doom.jpg` | Media | 3:4 | 900×1200 | c19 | — |
| Pendiente | **Doctor Doom** | Fantastic Four (2015) · Actor: Toby Kebbell | `doctor-doom--kebbell-2015.jpg` | `images/acto-5/c17/cine/kebbell-2015.jpg` | Baja | 3:4 | 900×1200 | c17 | — |
| Pendiente | **Doctor Doom** | Fantastic Four (2005) · Actor: Julian McMahon | `doctor-doom--mcmahon-2005.jpg` | `images/acto-5/c17/cine/mcmahon-2005.jpg` | Baja | 3:4 | 900×1200 | c17 | — |
| Pendiente | **Doctor Doom** | Rise of the Silver Surfer (2007) · Actor: Julian McMahon | `doctor-doom--mcmahon-2007.jpg` | `images/acto-5/c17/cine/mcmahon-2007.jpg` | Baja | 3:4 | 900×1200 | c17 | — |
| Incorporado | **Victor von Doom / Doctor Doom** | Personaje · MCU (First Steps → Doomsday, material oficial con máscara) · Actor: Robert Downey Jr. | `doctor-doom--mcu.jpg` | `images/acto-4/c16/cast/doctor-doom.jpg` | Alta | 3:4 | 1200×1600 | c16, c20 | — |
| Pendiente | **Doctor Octopus** | Universo de Maguire (No Way Home) · Actor: Alfred Molina | `doctor-octopus.jpg` | `images/acto-2/c09/cast/doctor-octopus.jpg` | Baja | 3:4 | 900×1200 | c09 | — |
| Incorporado | **Stephen Strange / Doctor Strange** | MCU · Tierra-616 · Actor: Benedict Cumberbatch | `doctor-strange.jpg` | `images/acto-1/c05/cast/strange.jpg`<br>`images/acto-2/c09/cast/strange.jpg`<br>`images/acto-3/c12/cast/doctor-strange.jpg` | Alta | 3:4 | 1200×1600 | c05, c06, c09, c12, c20 | — |
| Pendiente | **Strange de Tierra-838** | Tierra-838 · Actor: Benedict Cumberbatch | `doctor-strange--838.jpg` | `images/acto-2/c09/cast/strange-838.jpg` | Baja | 3:4 | 900×1200 | c09 | — |
| Pendiente | **Doctor Strange** | Cómics · Secret Wars (arte autorizado) | `doctor-strange--comics.jpg` | `images/acto-5/c19/cast/doctor-strange.jpg` | Baja | 3:4 | 900×1200 | c19 | — |
| Pendiente | **Strange defensor** | Variante (Multiverse of Madness) · Actor: Benedict Cumberbatch | `doctor-strange--defensor.jpg` | `images/acto-2/c09/cast/defender-strange.jpg` | Baja | 3:4 | 900×1200 | c09 | — |
| Incorporado | **Strange siniestro** | Variante (Multiverse of Madness) · Actor: Benedict Cumberbatch | `doctor-strange--siniestro.jpg` | `images/acto-2/c09/cast/sinister-strange.jpg` | Media | 3:4 | 900×1200 | c09 | — |
| Pendiente | **Domino** | Tierra-10005 · Actor: Zazie Beetz | `domino.jpg` | `images/acto-2/c11/cast/domino.jpg` | Baja | 3:4 | 900×1200 | c11 | — |
| Pendiente | **General Dox** | MCU · TVA · Actor: Kate Dickie | `dox.jpg` | `images/acto-2/c10/cast/dox.jpg` | Baja | 3:4 | 900×1200 | c10 | — |
| Incorporado | **Drax** | MCU · Guardianes · Actor: Dave Bautista | `drax.jpg` | `images/acto-1/c03/guardianes-drax.jpg`<br>`images/acto-1/c05/cast/drax.jpg` | Media | 3:4 | 900×1200 | c03, c05, c06 | — |
| Pendiente | **Dreykov** | MCU · Black Widow · Actor: Ray Winstone | `dreykov.jpg` | `images/acto-2/c07/cast/dreykov.jpg` | Baja | 3:4 | 900×1200 | c07 | — |
| Pendiente | **Electro** | Universo de Garfield (No Way Home) · Actor: Jamie Foxx | `electro.jpg` | `images/acto-2/c09/cast/electro.jpg` | Baja | 3:4 | 900×1200 | c09 | — |
| Pendiente | **Elektra** | El Vacío (Deadpool & Wolverine) · Actor: Jennifer Garner | `elektra.jpg` | `images/acto-2/c11/cast/elektra.jpg` | Baja | 3:4 | 900×1200 | c11 | — |
| Incorporado | **Erik Lehnsherr / Magneto** | Películas de X-Men (Fox) · Actor: Ian McKellen | `erik-lehnsherr.jpg` | `images/acto-4/c15/cast/erik-lehnsherr.jpg` | Alta | 3:4 | 1200×1600 | c15, c20 | — |
| Pendiente | **Everett Ross** | MCU · Wakanda Forever · Actor: Martin Freeman | `everett-ross.jpg` | `images/acto-3/c13/cast/everett-ross.jpg` | Baja | 3:4 | 900×1200 | c13 | — |
| Incorporado | **Franklin Richards** | Tierra-828 (First Steps) | `franklin-richards--828.jpg` | `images/acto-4/c16/cast/franklin-richards.jpg` | Alta | 3:4 | 1200×1600 | c16, c20 | — |
| Pendiente | **Franklin Richards** | Cómics · Secret Wars (arte autorizado) | `franklin-richards--comics.jpg` | `images/acto-5/c19/cast/franklin-richards.jpg` | Baja | 3:4 | 900×1200 | c19 | — |
| Incorporado | **Galactus** | Tierra-828 (First Steps) · Actor: Ralph Ineson | `galactus.jpg` | `images/acto-4/c16/cast/galactus.jpg`<br>`images/acto-4/c16/galactus.jpg` | Media | 3:4 | 900×1200 | c16 | — |
| Incorporado | **Gamora** | MCU · Guardianes / Infinity War · Actor: Zoe Saldaña | `gamora.jpg` | `images/acto-1/c03/guardianes-gamora.jpg`<br>`images/acto-1/c05/cast/gamora.jpg` | Media | 3:4 | 900×1200 | c03, c05, c06 | — |
| Pendiente | **Gamora (variante de 2014)** | MCU · Guardianes Vol. 3 · Actor: Zoe Saldaña | `gamora--2014.jpg` | `images/acto-3/c12/cast/gamora-2014.jpg` | Baja | 3:4 | 900×1200 | c12 | — |
| Incorporado | **Ava Starr / Ghost** | MCU · Tierra-616 · Actor: Hannah John-Kamen | `ghost.jpg` | `images/acto-3/c13/cast/ghost.jpg`<br>`images/acto-3/c14/cast/ghost.jpg` | Alta | 3:4 | 1200×1600 | c13, c14, c20 | — |
| Incorporado | **God Emperor Doom** | Cómics · Secret Wars (arte autorizado) | `god-emperor-doom--comics.jpg` | `images/acto-5/c19/cast/god-emperor-doom.jpg` | Media | 3:4 | 900×1200 | c19 | — |
| Pendiente | **Gorr** | MCU · Love and Thunder · Actor: Christian Bale | `gorr.jpg` | `images/acto-3/c12/cast/gorr.jpg` | Baja | 3:4 | 900×1200 | c12 | — |
| Pendiente | **Duende Verde** | Universo de Maguire (No Way Home) · Actor: Willem Dafoe | `green-goblin.jpg` | `images/acto-2/c09/cast/green-goblin.jpg` | Baja | 3:4 | 900×1200 | c09 | — |
| Incorporado | **Groot** | MCU · Guardianes · Actor: Vin Diesel (voz) | `groot.jpg` | `images/acto-1/c03/guardianes-groot.jpg`<br>`images/acto-1/c05/cast/groot.jpg` | Media | 3:4 | 900×1200 | c03, c05, c06 | — |
| Incorporado | **Hank McCoy / Bestia** | Películas de X-Men · The Marvels · Actor: Kelsey Grammer | `hank-mccoy.jpg` | `images/acto-4/c15/cast/hank-mccoy.jpg` | Alta | 3:4 | 1200×1600 | c15, c20 | — |
| Pendiente | **Hank Pym** | MCU · Quantumania · Actor: Michael Douglas | `hank-pym.jpg` | `images/acto-3/c12/cast/hank-pym.jpg` | Baja | 3:4 | 900×1200 | c12 | — |
| Pendiente | **Happy Hogan** | MCU · Tierra-616 · Actor: Jon Favreau | `happy-hogan.jpg` | `images/acto-2/c09/cast/happy.jpg`<br>`images/acto-2/c11/cast/happy-hogan.jpg` | Baja | 3:4 | 900×1200 | c09, c11 | — |
| Pendiente | **Heimdall** | MCU · Tierra-616 · Actor: Idris Elba | `heimdall.jpg` | `images/acto-1/c05/cast/heimdall.jpg` | Baja | 3:4 | 900×1200 | c05, c06 | — |
| Incorporado | **Helmut Zemo** | MCU · Tierra-616 · Actor: Daniel Brühl | `helmut-zemo.jpg` | `images/acto-1/c04/tablero-zemo.jpg`<br>`images/acto-2/c07/cast/zemo.jpg` | Baja | 3:4 | 900×1200 | c04, c07 | Punto focal 40% 26%. Civil War (gafas, chaqueta oscura). 651×651, baja resolución. Corrección C04 (04/12/2026). |
| Pendiente | **H.E.R.B.I.E.** | Tierra-828 (First Steps) | `herbie.jpg` | `images/acto-4/c16/cast/herbie.jpg` | Baja | 3:4 | 900×1200 | c16 | — |
| Incorporado | **Hope van Dyne / Wasp** | MCU · Tierra-616 · Actor: Evangeline Lilly | `hope-van-dyne.jpg` | `images/acto-1/c05/cast/wasp.jpg`<br>`images/acto-3/c12/cast/hope-van-dyne.jpg` | Media | 3:4 | 900×1200 | c05, c06, c12 | — |
| Incorporado | **Bruce Banner / Hulk** | MCU · Saga del Infinito (Hulk clásico) · Actor: Mark Ruffalo | `hulk.jpg` | `images/acto-1/c04/heroes/hulk.jpg`<br>`images/acto-1/c02/cast/hulk.jpg`<br>`images/acto-1/c01/expediente-hulk.jpg`<br>`images/acto-1/c05/cast/hulk.jpg` | Alta | 3:4 | 1200×1600 | c01, c02, c04, c05, c06 | — |
| Incorporado | **Cazadora B-15** | MCU · TVA · Actor: Wunmi Mosaku | `hunter-b15.jpg` | `images/acto-2/c08/cast/hunter-b15.jpg`<br>`images/acto-2/c10/cast/hunter-b15.jpg`<br>`images/acto-2/c11/cast/hunter-b15.jpg` | Media | 3:4 | 900×1200 | c08, c10, c11 | — |
| Incorporado | **Iceman** | Trilogía de X-Men (Fox) · Actor: Shawn Ashmore | `iceman.jpg` | `images/acto-4/c15/cast/iceman.jpg` | Baja | 3:4 | 900×1200 | c15 | — |
| Pendiente | **Isaiah Bradley** | MCU · Tierra-616 · Actor: Carl Lumbly | `isaiah-bradley.jpg` | `images/acto-2/c07/cast/isaiah.jpg`<br>`images/acto-3/c12/cast/isaiah-bradley.jpg` | Baja | 3:4 | 900×1200 | c07, c12 | — |
| Incorporado | **James Rhodes / War Machine** | MCU · Tierra-616 · Actor: Don Cheadle | `james-rhodes.jpg` | `images/acto-1/c04/heroes/war-machine.jpg`<br>`images/acto-1/c05/cast/war-machine.jpg` | Media | 3:4 | 900×1200 | c04, c05, c06 | — |
| Incorporado | **Jane Foster / Mighty Thor** | MCU · Love and Thunder · Actor: Natalie Portman | `jane-foster.jpg` | `images/acto-3/c12/cast/jane-foster.jpg` | Media | 3:4 | 900×1200 | c12 | — |
| Pendiente | **Jane Foster** | Cómics · Secret Wars (arte autorizado) | `jane-foster--comics.jpg` | `images/acto-5/c19/cast/jane-foster.jpg` | Baja | 3:4 | 900×1200 | c19 | — |
| Pendiente | **Janet van Dyne** | MCU · Quantumania · Actor: Michelle Pfeiffer | `janet-van-dyne.jpg` | `images/acto-3/c12/cast/janet-van-dyne.jpg` | Baja | 3:4 | 900×1200 | c12 | — |
| Incorporado | **Jean Grey** | Trilogía de X-Men (Fox) · Actor: Famke Janssen | `jean-grey.jpg` | `images/acto-4/c15/cast/jean-grey.jpg` | Media | 3:4 | 900×1200 | c15 | — |
| Incorporado | **Jennifer Walters / She-Hulk** | MCU · She-Hulk · Actor: Tatiana Maslany | `jennifer-walters.jpg` | `images/acto-3/c12/cast/jennifer-walters.jpg` | Media | 3:4 | 900×1200 | c12 | — |
| Incorporado | **Joaquin Torres / Falcon** | MCU · Brave New World · Actor: Danny Ramirez | `joaquin-torres.jpg` | `images/acto-3/c12/cast/joaquin-torres.jpg` | Alta | 3:4 | 1200×1600 | c12, c20 | — |
| Incorporado | **John Walker / U.S. Agent** | MCU · Tierra-616 · Actor: Wyatt Russell | `john-walker.jpg` | `images/acto-2/c07/cast/walker.jpg`<br>`images/acto-3/c13/cast/us-agent.jpg`<br>`images/acto-3/c14/cast/us-agent.jpg` | Alta | 3:4 | 1200×1600 | c07, c13, c14, c20 | — |
| Incorporado | **Johnny Storm / Antorcha Humana** | Tierra-828 (First Steps) · Actor: Joseph Quinn | `johnny-storm--828.jpg` | `images/acto-4/c16/cast/johnny-storm.jpg` | Alta | 3:4 | 1200×1600 | c16, c20 | — |
| Incorporado | **Johnny Storm (el Vacío)** | Variante de Deadpool & Wolverine · Actor: Chris Evans | `johnny-storm--evans.jpg` | `images/acto-2/c11/cast/johnny-storm.jpg` | Alta | 3:4 | 1200×1600 | c11 | — |
| Pendiente | **Juggernaut** | El Vacío (Deadpool & Wolverine) | `juggernaut.jpg` | `images/acto-2/c11/cast/juggernaut.jpg` | Baja | 3:4 | 900×1200 | c11 | — |
| Incorporado | **Kamala Khan / Ms. Marvel** | MCU · Ms. Marvel · The Marvels · Actor: Iman Vellani | `kamala-khan.jpg` | `images/acto-4/c15/cast/kamala-khan.jpg` | Media | 3:4 | 900×1200 | c15 | — |
| Incorporado | **Kang el Conquistador** | MCU · Quantumania (variante) · Actor: Jonathan Majors | `kang.jpg` | `images/acto-3/c12/cast/kang.jpg` | Media | 3:4 | 900×1200 | c12 | — |
| Pendiente | **Karli Morgenthau** | MCU · Falcon and the Winter Soldier · Actor: Erin Kellyman | `karli-morgenthau.jpg` | `images/acto-2/c07/cast/karli.jpg` | Baja | 3:4 | 900×1200 | c07 | — |
| Pendiente | **Kate Bishop** | MCU · Hawkeye · Actor: Hailee Steinfeld | `kate-bishop.jpg` | `images/acto-2/c07/cast/kate.jpg` | Baja | 3:4 | 900×1200 | c07 | — |
| Pendiente | **Katy** | MCU · Shang-Chi · Actor: Awkwafina | `katy.jpg` | `images/acto-3/c12/cast/katy.jpg` | Baja | 3:4 | 900×1200 | c12 | — |
| Pendiente | **Erik Killmonger** | MCU · plano ancestral · Actor: Michael B. Jordan | `killmonger.jpg` | `images/acto-3/c13/cast/killmonger.jpg` | Baja | 3:4 | 900×1200 | c13 | — |
| Pendiente | **Wilson Fisk / Kingpin** | MCU · Hawkeye · Actor: Vincent D'Onofrio | `kingpin.jpg` | `images/acto-2/c07/cast/kingpin.jpg` | Baja | 3:4 | 900×1200 | c07 | — |
| Incorporado | **Kitty Pryde** | Trilogía de X-Men (Fox) · Actor: Elliot Page | `kitty-pryde.jpg` | `images/acto-4/c15/cast/kitty-pryde.jpg` | Baja | 3:4 | 900×1200 | c15 | — |
| Incorporado | **Kurt Wagner / Nightcrawler** | Películas de X-Men (Fox) · Actor: Alan Cumming | `kurt-wagner.jpg` | `images/acto-4/c15/cast/kurt-wagner.jpg` | Alta | 3:4 | 1200×1600 | c15, c20 | — |
| Incorporado | **Laura / X-23** | Deadpool & Wolverine · adulta, en el Vacío · Actor: Dafne Keen | `laura--deadpool-wolverine.jpg` | `images/acto-2/c11/cast/laura.jpg` | Media | 3:4 | 900×1200 | c11 | — |
| Incorporado | **Laura / X-23** | Logan (2017) · niña, 2029 · Actor: Dafne Keen | `laura--logan.jpg` | `images/acto-4/c15/cast/laura.jpg` | Media | 3:4 | 900×1200 | c15 | — |
| Pendiente | **Lemar Hoskins** | MCU · Falcon and the Winter Soldier · Actor: Clé Bennett | `lemar-hoskins.jpg` | `images/acto-2/c07/cast/lemar.jpg` | Baja | 3:4 | 900×1200 | c07 | — |
| Pendiente | **Lagarto** | Universo de Garfield (No Way Home) · Actor: Rhys Ifans | `lizard.jpg` | `images/acto-2/c09/cast/lizard.jpg` | Baja | 3:4 | 900×1200 | c09 | — |
| Incorporado | **Logan (2029)** | Logan (2017) · Actor: Hugh Jackman | `logan--2029.jpg` | `images/acto-2/c11/cast/logan-2029.jpg` | Media | 3:4 | 900×1200 | c11 | — |
| Incorporado | **Logan / Wolverine** | Trilogía de X-Men (Fox) · Actor: Hugh Jackman | `logan--x-men.jpg` | `images/acto-4/c15/cast/logan.jpg` | Media | 3:4 | 900×1200 | c15 | — |
| Pendiente | **Loki caimán** | MCU · Loki T1 (variante) | `loki--caiman.jpg` | `images/acto-2/c08/cast/alligator-loki.jpg` | Baja | 3:4 | 900×1200 | c08 | — |
| Pendiente | **Loki clásico** | MCU · Loki T1 (variante) · Actor: Richard E. Grant | `loki--clasico.jpg` | `images/acto-2/c08/cast/classic-loki.jpg` | Baja | 3:4 | 900×1200 | c08 | — |
| Pendiente | **Loki fanfarrón** | MCU · Loki T1 (variante) · Actor: DeObia Oparei | `loki--fanfarron.jpg` | `images/acto-2/c08/cast/boastful-loki.jpg` | Baja | 3:4 | 900×1200 | c08 | — |
| Pendiente | **Kid Loki** | MCU · Loki T1 (variante) · Actor: Jack Veal | `loki--nino.jpg` | `images/acto-2/c08/cast/kid-loki.jpg` | Baja | 3:4 | 900×1200 | c08 | — |
| Pendiente | **Presidente Loki** | MCU · Loki T1 (variante) | `loki--presidente.jpg` | `images/acto-2/c08/cast/president-loki.jpg` | Baja | 3:4 | 900×1200 | c08 | — |
| Incorporado | **Loki (universo principal)** | MCU · muere en Infinity War · Actor: Tom Hiddleston | `loki--universo-principal.jpg` | `images/acto-1/c05/cast/loki.jpg`<br>`images/acto-2/c08/cast/loki-principal.jpg` | Media | 3:4 | 900×1200 | c05, c06, c08 | — |
| Incorporado | **Loki (variante de 2012)** | MCU · Loki T1–T2 (TVA → final del tiempo) · Actor: Tom Hiddleston | `loki--variante-2012.jpg` | `images/acto-2/c08/cast/loki.jpg`<br>`images/acto-2/c10/cast/loki.jpg` | Alta | 3:4 | 1200×1600 | c08, c10, c18, c20 | — |
| Pendiente | **Love (hija de Gorr)** | MCU · Love and Thunder | `love.jpg` | `images/acto-3/c12/cast/love.jpg` | Baja | 3:4 | 900×1200 | c12 | — |
| Incorporado | **Mantis** | MCU · Saga del Infinito · Actor: Pom Klementieff | `mantis.jpg` | `images/acto-1/c05/cast/mantis.jpg` | Baja | 3:4 | 900×1200 | c05, c06 | — |
| Pendiente | **Maria Hill** | MCU · Tierra-616 · Actor: Cobie Smulders | `maria-hill.jpg` | `images/acto-1/c05/cast/hill.jpg` | Baja | 3:4 | 900×1200 | c05, c06 | — |
| Pendiente | **Maria Rambeau / Capitana Marvel** | Tierra-838 (Illuminati) · Actor: Lashana Lynch | `maria-rambeau--838.jpg` | `images/acto-2/c09/cast/maria-rambeau.jpg` | Baja | 3:4 | 900×1200 | c09 | — |
| Incorporado | **Maria Rambeau / Binary** | Realidad alternativa (The Marvels) · Actor: Lashana Lynch | `maria-rambeau--binary.jpg` | `images/acto-4/c15/cast/maria-binary.jpg` | Media | 3:4 | 900×1200 | c15 | — |
| Pendiente | **Maximus** | Cómics · Secret Wars (arte autorizado) | `maximus--comics.jpg` | `images/acto-5/c19/cast/maximus.jpg` | Baja | 3:4 | 900×1200 | c19 | — |
| Pendiente | **May Parker** | MCU · No Way Home · Actor: Marisa Tomei | `may-parker.jpg` | `images/acto-2/c09/cast/may.jpg` | Baja | 3:4 | 900×1200 | c09 | — |
| Incorporado | **M'Baku** | MCU · Wakanda Forever · Actor: Winston Duke | `mbaku.jpg` | `images/acto-3/c13/cast/mbaku.jpg` | Alta | 3:4 | 1200×1600 | c13, c20 | — |
| Pendiente | **Mel** | MCU · Thunderbolts* · Actor: Geraldine Viswanathan | `mel.jpg` | `images/acto-3/c14/cast/mel.jpg` | Baja | 3:4 | 900×1200 | c14 | — |
| Pendiente | **Melina Vostokoff** | MCU · Black Widow · Actor: Rachel Weisz | `melina-vostokoff.jpg` | `images/acto-2/c07/cast/melina.jpg` | Baja | 3:4 | 900×1200 | c07 | — |
| Pendiente | **Miles Morales** | Cómics · Secret Wars (arte autorizado) | `miles-morales--comics.jpg` | `images/acto-5/c19/cast/miles-morales.jpg` | Baja | 3:4 | 900×1200 | c19 | — |
| Incorporado | **Miss Minutes** | MCU · TVA (PNG con transparencia) · Actor: Tara Strong (voz) | `miss-minutes.png` | `images/acto-2/c08/miss-minutes.png`<br>`images/acto-2/c10/cast/miss-minutes.jpg` | Alta | 3:4 | 1200×1600 | c08, c10 | — |
| Pendiente | **MJ** | MCU · No Way Home · Actor: Zendaya | `mj.jpg` | `images/acto-2/c09/cast/mj.jpg` | Baja | 3:4 | 900×1200 | c09 | — |
| Incorporado | **Mobius** | MCU · TVA · Actor: Owen Wilson | `mobius.jpg` | `images/acto-2/c08/cast/mobius.jpg`<br>`images/acto-2/c10/cast/mobius.jpg` | Alta | 3:4 | 1200×1600 | c08, c10, c18, c20 | — |
| Pendiente | **Hombre Topo** | Tierra-828 (First Steps) · Actor: Paul Walter Hauser | `mole-man.jpg` | `images/acto-4/c16/cast/mole-man.jpg` | Baja | 3:4 | 900×1200 | c16 | — |
| Incorporado | **Monica Rambeau** | MCU · WandaVision → The Marvels · Actor: Teyonah Parris | `monica-rambeau.jpg` | `images/acto-2/c07/cast/monica.jpg`<br>`images/acto-4/c15/cast/monica-rambeau.jpg` | Alta | 3:4 | 1200×1600 | c07, c15, c20 | — |
| Pendiente | **Karl Mordo** | Tierra-838 · Actor: Chiwetel Ejiofor | `mordo--838.jpg` | `images/acto-2/c09/cast/mordo.jpg` | Baja | 3:4 | 900×1200 | c09 | — |
| Pendiente | **Quentin Beck / Mysterio** | MCU · Lejos de casa · Actor: Jake Gyllenhaal | `mysterio.jpg` | `images/acto-2/c07/cast/beck.jpg` | Baja | 3:4 | 900×1200 | c07 | — |
| Pendiente | **Nakia** | MCU · Wakanda Forever · Actor: Lupita Nyong'o | `nakia.jpg` | `images/acto-3/c13/cast/nakia.jpg` | Baja | 3:4 | 900×1200 | c13 | — |
| Incorporado | **Namor** | MCU · Talokan (Tierra-616) · Actor: Tenoch Huerta Mejía | `namor.jpg` | `images/acto-3/c13/cast/namor.jpg`<br>`images/acto-4/c15/cast/namor.jpg` | Alta | 3:4 | 1200×1600 | c13, c15, c19, c20 | — |
| Pendiente | **Namor** | Cómics · Secret Wars (arte autorizado) | `namor--comics.jpg` | `images/acto-5/c19/cast/namor.jpg` | Baja | 3:4 | 900×1200 | c19 | — |
| Incorporado | **Namora** | MCU · Talokan · Actor: Mabel Cadena | `namora.jpg` | `images/acto-3/c13/cast/namora.jpg` | Alta | 3:4 | 1200×1600 | c13, c20 | — |
| Incorporado | **Natasha Romanoff / Black Widow** | MCU · Tierra-616 · Actor: Scarlett Johansson | `natasha-romanoff.jpg` | `images/acto-1/c02/cast/widow.jpg`<br>`images/acto-1/c01/expediente-black-widow.jpg`<br>`images/acto-1/c04/heroes/widow.jpg`<br>`images/acto-1/c05/cast/widow.jpg`<br>`images/acto-2/c07/cast/natasha.jpg`<br>`images/acto-3/c12/cast/natasha-romanoff.jpg` | Alta | 3:4 | 1200×1600 | c01, c02, c04, c05, c06, c07, c12 | — |
| Incorporado | **Nebula** | MCU · Saga del Infinito · Actor: Karen Gillan | `nebula.jpg` | `images/acto-1/c05/cast/nebula.jpg` | Baja | 3:4 | 900×1200 | c05, c06 | — |
| Pendiente | **Ned Leeds** | MCU · No Way Home · Actor: Jacob Batalon | `ned-leeds.jpg` | `images/acto-2/c09/cast/ned.jpg` | Baja | 3:4 | 900×1200 | c09 | — |
| Incorporado | **Nick Fury** | MCU · Tierra-616 · Actor: Samuel L. Jackson | `nick-fury.jpg` | `images/acto-1/c01/nick-fury.jpg`<br>`images/acto-1/c05/cast/fury.jpg` | Alta | 3:4 | 1200×1600 | c01, c05, c06 | — |
| Incorporado | **Okoye** | MCU · Wakanda Forever · Actor: Danai Gurira | `okoye.jpg` | `images/acto-3/c13/cast/okoye.jpg` | Media | 3:4 | 900×1200 | c13 | — |
| Incorporado | **Ouroboros (OB)** | MCU · TVA · Actor: Ke Huy Quan | `ouroboros.jpg` | `images/acto-2/c10/cast/ouroboros.jpg` | Alta | 3:4 | 1200×1600 | c10, c18, c20 | — |
| Incorporado | **Owen Reece / Molecule Man** | Cómics · Secret Wars (arte autorizado) | `owen-reece--comics.jpg` | `images/acto-5/c19/cast/owen-reece.jpg` | Media | 3:4 | 900×1200 | c19 | — |
| Pendiente | **Paradox** | TVA (Deadpool & Wolverine) · Actor: Matthew Macfadyen | `paradox.jpg` | `images/acto-2/c11/cast/paradox.jpg` | Baja | 3:4 | 900×1200 | c11 | — |
| Incorporado | **Peggy Carter** | MCU · años 40 (Tierra-616) · Actor: Hayley Atwell | `peggy-carter.jpg` | `images/acto-1/c01/peggy-carter.jpg`<br>`images/acto-5/c17/peggy-carter.jpg`<br>`images/acto-5/c18/cast/peggy-carter.jpg` | Alta | 3:4 | 1200×1600 | c01, c17, c18, c20 | — |
| Incorporado | **Peter Parker (otra realidad)** | No Way Home · Actor: Andrew Garfield | `peter-parker--garfield.jpg` | `images/acto-2/c09/cast/peter-3.jpg` | Alta | 3:4 | 1200×1600 | c09 | — |
| Incorporado | **Peter Parker / Spider-Man** | MCU · Tierra-616 · Actor: Tom Holland | `peter-parker--holland.jpg` | `images/acto-1/c04/heroes/spider.jpg`<br>`images/acto-1/c05/cast/spider.jpg`<br>`images/acto-2/c07/cast/peter.jpg`<br>`images/acto-2/c09/cast/peter-1.jpg` | Alta | 3:4 | 1200×1600 | c04, c05, c06, c07, c09, c20 | — |
| Incorporado | **Peter Parker (otra realidad)** | No Way Home · Actor: Tobey Maguire | `peter-parker--maguire.jpg` | `images/acto-2/c09/cast/peter-2.jpg` | Alta | 3:4 | 1200×1600 | c09 | — |
| Pendiente | **Peter (amigo de Wade)** | Tierra-10005 · Actor: Rob Delaney | `peter-wilson.jpg` | `images/acto-2/c11/cast/peter.jpg` | Baja | 3:4 | 900×1200 | c11 | — |
| Pendiente | **Proxima Midnight** | Cómics · Secret Wars (arte autorizado) | `proxima-midnight--comics.jpg` | `images/acto-5/c19/cast/proxima-midnight.jpg` | Baja | 3:4 | 900×1200 | c19 | — |
| Pendiente | **Pyro** | El Vacío (Deadpool & Wolverine) · Actor: Aaron Stanford | `pyro.jpg` | `images/acto-2/c11/cast/pyro.jpg` | Baja | 3:4 | 900×1200 | c11 | — |
| Incorporado | **Reina Ramonda** | MCU · Wakanda Forever · Actor: Angela Bassett | `ramonda.jpg` | `images/acto-3/c13/cast/ramonda.jpg` | Media | 3:4 | 900×1200 | c13 | — |
| Incorporado | **Raven Darkhölme / Mystique** | Películas de X-Men (Fox) · Actor: Rebecca Romijn | `raven-darkholme.jpg` | `images/acto-4/c15/cast/raven-darkholme.jpg` | Alta | 3:4 | 1200×1600 | c15, c20 | — |
| Pendiente | **Ravonna Renslayer** | MCU · TVA · Actor: Gugu Mbatha-Raw | `ravonna-renslayer.jpg` | `images/acto-2/c08/cast/ravonna.jpg`<br>`images/acto-2/c10/cast/ravonna.jpg` | Baja | 3:4 | 900×1200 | c08, c10 | — |
| Incorporado | **Reed Richards / Mister Fantástico** | Tierra-828 (First Steps) · Actor: Pedro Pascal | `reed-richards--828.jpg` | `images/acto-4/c16/cast/reed-richards.jpg` | Alta | 3:4 | 1200×1600 | c16, c20 | — |
| Incorporado | **Reed Richards** | Tierra-838 (Illuminati) · Actor: John Krasinski | `reed-richards--838.jpg` | `images/acto-2/c09/cast/reed-richards.jpg` | Media | 3:4 | 900×1200 | c09 | — |
| Incorporado | **Reed Richards** | Cómics · Secret Wars (arte autorizado) | `reed-richards--comics.jpg` | `images/acto-5/c19/cast/reed-richards.jpg` | Media | 3:4 | 900×1200 | c19 | Punto focal 50% 12%. Arte vertical 2:3 con el rostro arriba: c19 escenas 10, 11 (tarjeta muy apaisada), 28 y 35. |
| Incorporado | **Remy LeBeau / Gambito** | El Vacío (Deadpool & Wolverine) · Actor: Channing Tatum | `remy-lebeau.jpg` | `images/acto-2/c11/cast/gambito.jpg`<br>`images/acto-4/c15/cast/remy-lebeau.jpg` | Alta | 3:4 | 1200×1600 | c11, c15, c20 | — |
| Incorporado | **Riri Williams** | MCU · Wakanda Forever · Actor: Dominique Thorne | `riri-williams.jpg` | `images/acto-3/c13/cast/riri-williams.jpg` | Media | 3:4 | 900×1200 | c13 | — |
| Incorporado | **Robert Downey Jr.** | Actor durante el anuncio (SDCC 2024) · no es un fotograma del personaje · Actor: Robert Downey Jr. | `robert-downey-jr--doom-anuncio.jpg` | `images/acto-5/c17/cine/downey-doomsday.jpg` | Media | 3:4 | 900×1200 | c17 | — |
| Incorporado | **Rocket** | MCU · Guardianes · Actor: Bradley Cooper (voz) | `rocket.jpg` | `images/acto-1/c03/guardianes-rocket.jpg`<br>`images/acto-1/c05/cast/rocket.jpg`<br>`images/acto-3/c12/cast/rocket.jpg` | Media | 3:4 | 900×1200 | c03, c05, c06, c12 | — |
| Incorporado | **Pícara** | Trilogía de X-Men (Fox) · Actor: Anna Paquin | `rogue.jpg` | `images/acto-4/c15/cast/rogue.jpg` | Baja | 3:4 | 900×1200 | c15 | — |
| Incorporado | **Sam Wilson / Capitán América** | MCU · desde Falcon and the Winter Soldier · Actor: Anthony Mackie | `sam-wilson.jpg` | `images/acto-2/c07/cast/sam.jpg`<br>`images/acto-3/c12/cast/sam-wilson.jpg` | Alta | 3:4 | 1200×1600 | c07, c12, c18, c20 | — |
| Incorporado | **Sam Wilson / Falcon** | MCU · Saga del Infinito · Actor: Anthony Mackie | `sam-wilson--falcon.jpg` | `images/acto-1/c04/heroes/falcon.jpg`<br>`images/acto-1/c05/cast/falcon.jpg` | Media | 3:4 | 900×1200 | c04, c05, c06 | — |
| Pendiente | **Samuel Sterns / The Leader** | MCU · Brave New World · Actor: Tim Blake Nelson | `samuel-sterns.jpg` | `images/acto-3/c12/cast/samuel-sterns.jpg` | Baja | 3:4 | 900×1200 | c12 | — |
| Pendiente | **Sandman** | Universo de Maguire (No Way Home) · Actor: Thomas Haden Church | `sandman.jpg` | `images/acto-2/c09/cast/sandman.jpg` | Baja | 3:4 | 900×1200 | c09 | — |
| Pendiente | **Sapo** | El Vacío (Deadpool & Wolverine) | `sapo.jpg` | `images/acto-2/c11/cast/sapo.jpg` | Baja | 3:4 | 900×1200 | c11 | — |
| Incorporado | **Scott Lang / Ant-Man** | MCU · Tierra-616 · Actor: Paul Rudd | `scott-lang.jpg` | `images/acto-1/c04/heroes/ant-man.jpg`<br>`images/acto-1/c05/cast/ant-man.jpg`<br>`images/acto-3/c12/cast/scott-lang.jpg` | Alta | 3:4 | 1200×1600 | c04, c05, c06, c12, c20 | — |
| Incorporado | **Scott Summers / Cíclope** | Películas de X-Men (Fox) · Actor: James Marsden | `scott-summers.jpg` | `images/acto-4/c15/cast/scott-summers.jpg` | Alta | 3:4 | 1200×1600 | c15, c20 | — |
| Pendiente | **Sebastian Shaw** | X-Men: First Class · Actor: Kevin Bacon | `sebastian-shaw.jpg` | `images/acto-4/c15/cast/sebastian-shaw.jpg` | Baja | 3:4 | 900×1200 | c15 | — |
| Incorporado | **Shalla-Bal / Silver Surfer** | Tierra-828 (First Steps) · Actor: Julia Garner | `shalla-bal.jpg` | `images/acto-4/c16/cast/shalla-bal.jpg`<br>`images/acto-4/c16/silver-surfer.jpg` | Media | 3:4 | 900×1200 | c16 | — |
| Incorporado | **Shang-Chi** | MCU · Tierra-616 · Actor: Simu Liu | `shang-chi.jpg` | `images/acto-3/c12/cast/shang-chi.jpg` | Alta | 3:4 | 1200×1600 | c12, c20 | — |
| Incorporado | **Shuri / Black Panther** | MCU · Wakanda Forever · Actor: Letitia Wright | `shuri.jpg` | `images/acto-3/c13/cast/shuri.jpg` | Alta | 3:4 | 1200×1600 | c13, c20 | — |
| Pendiente | **Skaar** | MCU · She-Hulk | `skaar.jpg` | `images/acto-3/c12/cast/skaar.jpg` | Baja | 3:4 | 900×1200 | c12 | — |
| Incorporado | **Peter Quill / Star-Lord** | MCU · Guardianes · Actor: Chris Pratt | `star-lord.jpg` | `images/acto-1/c03/guardianes-star-lord.jpg`<br>`images/acto-1/c05/cast/star-lord.jpg` | Media | 3:4 | 900×1200 | c03, c05, c06 | — |
| Incorporado | **Steve Rogers / Capitán América** | MCU · Tierra-616 (uniforme clásico, 2011–2019) · Actor: Chris Evans | `steve-rogers.jpg` | `images/acto-1/c02/cast/cap.jpg`<br>`images/acto-1/c01/expediente-capitan-america.jpg`<br>`images/acto-1/c04/heroes/cap.jpg`<br>`images/acto-1/c04/tablero-steve.jpg`<br>`images/acto-2/c07/cast/steve.jpg`<br>`images/acto-3/c12/cast/steve-rogers.jpg` | Alta | 3:4 | 1200×1600 | c01, c02, c04, c07, c12, c18, c20 | — |
| Pendiente | **Steve Rogers** | Cómics · Secret Wars (arte autorizado) | `steve-rogers--comics.jpg` | `images/acto-5/c19/cast/steve-rogers.jpg` | Baja | 3:4 | 900×1200 | c19 | — |
| Incorporado | **Steve Rogers** | Infinity War (con barba) · Actor: Chris Evans | `steve-rogers--infinity-war.jpg` | `images/acto-1/c05/cast/cap.jpg` | Media | 3:4 | 900×1200 | c05, c06 | — |
| Incorporado | **Steve Rogers y Peggy Carter** | MCU · su «final feliz» (Endgame) · Actor: Chris Evans · Hayley Atwell | `steve-rogers--peggy-carter.jpg` | `images/acto-5/c18/cast/steve-peggy.jpg` | Alta | 3:4 | 1200×1600 | c18 | — |
| Incorporado | **Tormenta** | Trilogía de X-Men (Fox) · Actor: Halle Berry | `storm.jpg` | `images/acto-4/c15/cast/storm.jpg` | Media | 3:4 | 900×1200 | c15 | — |
| Incorporado | **Sue Storm / Mujer Invisible** | Tierra-828 (First Steps) · Actor: Vanessa Kirby | `sue-storm--828.jpg` | `images/acto-4/c16/cast/sue-storm.jpg` | Alta | 3:4 | 1200×1600 | c16, c20 | — |
| Pendiente | **Sue Storm** | Cómics · Secret Wars (arte autorizado) | `sue-storm--comics.jpg` | `images/acto-5/c19/cast/sue-storm.jpg` | Baja | 3:4 | 900×1200 | c19 | — |
| Incorporado | **Sylvie** | MCU · Loki · Actor: Sophia Di Martino | `sylvie.jpg` | `images/acto-2/c08/cast/sylvie.jpg`<br>`images/acto-2/c10/cast/sylvie.jpg` | Media | 3:4 | 900×1200 | c08, c10 | — |
| Incorporado | **Antonia Dreykov / Taskmaster** | MCU · Tierra-616 · Actor: Olga Kurylenko | `taskmaster.jpg` | `images/acto-2/c07/cast/taskmaster.jpg`<br>`images/acto-3/c13/cast/taskmaster.jpg`<br>`images/acto-3/c14/cast/taskmaster.jpg` | Baja | 3:4 | 900×1200 | c07, c13, c14 | — |
| Incorporado | **T'Chaka** | MCU · Civil War · Actor: John Kani | `tchaka.jpg` | `images/acto-1/c04/tablero-tchaka.jpg` | Baja | 3:4 | 900×1200 | c04 | Punto focal 50% 30%. En la conferencia de Viena. 640×536, baja resolución. Corrección C04 (04/12/2026). |
| Incorporado | **T'Challa / Black Panther** | MCU · Tierra-616 · Actor: Chadwick Boseman | `tchalla.jpg` | `images/acto-1/c04/heroes/panther.jpg`<br>`images/acto-1/c04/tablero-tchalla.jpg`<br>`images/acto-1/c05/cast/panther.jpg`<br>`images/acto-3/c12/cast/tchalla.jpg`<br>`images/acto-3/c13/cast/tchalla.jpg` | Media | 3:4 | 900×1200 | c04, c05, c06, c12, c13 | — |
| Pendiente | **Terrax** | Cómics · Secret Wars (arte autorizado) | `terrax--comics.jpg` | `images/acto-5/c19/cast/terrax.jpg` | Baja | 3:4 | 900×1200 | c19 | — |
| Incorporado | **Thaddeus Ross / Red Hulk** | MCU · Brave New World · Actor: Harrison Ford | `thaddeus-ross.jpg` | `images/acto-3/c12/cast/thaddeus-ross.jpg` | Media | 3:4 | 900×1200 | c12 | — |
| Incorporado | **Thanos** | Avengers: Infinity War (2018) · Actor: Josh Brolin | `thanos.jpg` | `images/acto-1/c05/thanos.jpg` | Media | 3:4 | 900×1200 | c05 | Punto focal 50% 30%. c05 escena 1 («El Titán Loco»): fondo oscurecido tras la columna del expediente. |
| Incorporado | **Ultrón** | Avengers: La era de Ultrón (2015) · Actor: James Spader | `ultron.jpg` | `images/acto-1/c04/ultron.jpg` | Media | 3:4 | 900×1200 | c04 | Punto focal 45% 30%. c04 escena 4 («Ultrón toma el control»): retrato en la diapositiva inicial, antes del secuestro. |
| Pendiente | **Thanos** | Cómics · Secret Wars (arte autorizado) | `thanos--comics.jpg` | `images/acto-5/c19/cast/thanos.jpg` | Baja | 3:4 | 900×1200 | c19 | — |
| Pendiente | **The Maker** | Cómics · Secret Wars (arte autorizado) | `the-maker--comics.jpg` | `images/acto-5/c19/cast/the-maker.jpg` | Baja | 3:4 | 900×1200 | c19 | — |
| Incorporado | **Thor** | Clásica · Saga del Infinito temprana (The Avengers, 2012) · Actor: Chris Hemsworth | `thor.jpg` | `images/acto-1/c04/heroes/thor.jpg`<br>`images/acto-1/c02/cast/thor.jpg`<br>`images/acto-1/c01/expediente-thor.jpg` | Alta | 3:4 | 1200×1600 | c01, c02, c04 | — |
| Incorporado | **Thor** | Infinity War · Endgame (Saga del Infinito final) · Actor: Chris Hemsworth | `thor--infinity-war.jpg` | `images/acto-1/c05/cast/thor.jpg`<br>`images/acto-2/c07/cast/thor.jpg` | Media | 3:4 | 900×1200 | c05, c06, c07 | — |
| Incorporado | **Thor** | Love and Thunder (cuida de Love) · Actor: Chris Hemsworth | `thor--love-and-thunder.jpg` | `images/acto-3/c12/cast/thor.jpg` | Alta | 3:4 | 1200×1600 | c12, c20 | — |
| Pendiente | **Tommy (hijo de Wanda)** | MCU · WandaVision | `tommy-maximoff.jpg` | `images/acto-2/c07/cast/tommy.jpg` | Baja | 3:4 | 900×1200 | c07 | — |
| Incorporado | **Tony Stark / Iron Man** | MCU · Saga del Infinito (Tierra-616) · Actor: Robert Downey Jr. | `tony-stark.jpg` | `images/acto-1/c02/cast/iron-man.jpg`<br>`images/acto-1/c01/expediente-iron-man.jpg`<br>`images/acto-1/c04/heroes/iron-man.jpg`<br>`images/acto-1/c04/tablero-tony.jpg`<br>`images/acto-1/c05/cast/iron-man.jpg`<br>`images/acto-2/c07/cast/tony.jpg`<br>`images/acto-3/c12/cast/tony-stark.jpg` | Alta | 3:4 | 1200×1600 | c01, c02, c04, c05, c06, c07, c12 | — |
| Pendiente | **Tony Stark** | Cómics · Secret Wars (arte autorizado) | `tony-stark--comics.jpg` | `images/acto-5/c19/cast/tony-stark.jpg` | Baja | 3:4 | 900×1200 | c19 | — |
| Incorporado | **Toussaint (hijo de T'Challa)** | MCU · Wakanda Forever | `toussaint.jpg` | `images/acto-3/c13/cast/toussaint.jpg` | Media | 3:4 | 900×1200 | c13 | — |
| Pendiente | **Trevor Slattery** | MCU · Shang-Chi · Actor: Ben Kingsley | `trevor-slattery.jpg` | `images/acto-3/c12/cast/trevor-slattery.jpg` | Baja | 3:4 | 900×1200 | c12 | — |
| Incorporado | **Valentina Allegra de Fontaine** | MCU · Tierra-616 · Actor: Julia Louis-Dreyfus | `valentina.jpg` | `images/acto-2/c07/cast/valentina.jpg`<br>`images/acto-3/c13/cast/valentina.jpg`<br>`images/acto-3/c14/cast/valentina.jpg` | Media | 3:4 | 900×1200 | c07, c13, c14 | — |
| Pendiente | **Valeria Richards** | Cómics (ilustración autorizada) | `valeria-richards--comics.jpg` | `images/acto-5/c17/cast/valeria-richards.jpg`<br>`images/acto-5/c19/cast/valeria-richards.jpg` | Baja | 3:4 | 900×1200 | c17, c19 | — |
| Incorporado | **Valkyrie** | MCU · Tierra-616 · Actor: Tessa Thompson | `valkyrie.jpg` | `images/acto-1/c05/cast/valkyrie.jpg`<br>`images/acto-3/c12/cast/valkyrie.jpg` | Media | 3:4 | 900×1200 | c05, c06, c12 | — |
| Pendiente | **Vanessa** | Tierra-10005 · Actor: Morena Baccarin | `vanessa.jpg` | `images/acto-2/c11/cast/vanessa.jpg` | Baja | 3:4 | 900×1200 | c11 | — |
| Pendiente | **Victor Timely** | MCU · Loki T2 (variante) · Actor: Jonathan Majors | `victor-timely.jpg` | `images/acto-2/c10/cast/victor-timely.jpg`<br>`images/acto-3/c12/cast/victor-timely.jpg` | Baja | 3:4 | 900×1200 | c10, c12 | — |
| Incorporado | **Vision** | MCU · Tierra-616 · Actor: Paul Bettany | `vision.jpg` | `images/acto-1/c04/heroes/vision.jpg`<br>`images/acto-1/c05/cast/vision.jpg`<br>`images/acto-2/c07/cast/vision.jpg` | Media | 3:4 | 900×1200 | c04, c05, c06, c07 | — |
| Pendiente | **White Vision** | MCU · WandaVision · Actor: Paul Bettany | `vision--blanco.jpg` | `images/acto-2/c07/cast/white.jpg` | Baja | 3:4 | 900×1200 | c07 | — |
| Incorporado | **Wade Wilson / Deadpool** | Tierra-10005 · Actor: Ryan Reynolds | `wade-wilson.jpg` | `images/acto-2/c11/cast/wade-wilson.jpg` | Media | 3:4 | 900×1200 | c11 | — |
| Incorporado | **Wanda Maximoff** | MCU · hasta WandaVision · Actor: Elizabeth Olsen | `wanda-maximoff.jpg` | `images/acto-1/c04/heroes/wanda.jpg`<br>`images/acto-1/c05/cast/wanda.jpg`<br>`images/acto-2/c07/cast/wanda.jpg` | Media | 3:4 | 900×1200 | c04, c05, c06, c07 | — |
| Incorporado | **Wanda / Bruja Escarlata** | MCU · Multiverse of Madness · Actor: Elizabeth Olsen | `wanda-maximoff--bruja-escarlata.jpg` | `images/acto-2/c09/cast/wanda.jpg` | Media | 3:4 | 900×1200 | c09 | — |
| Pendiente | **Wenwu** | MCU · Shang-Chi · Actor: Tony Leung | `wenwu.jpg` | `images/acto-3/c12/cast/wenwu.jpg` | Baja | 3:4 | 900×1200 | c12 | — |
| Pendiente | **Werner von Doom** | Cómics (ilustración autorizada) | `werner-von-doom--comics.jpg` | `images/acto-5/c17/cast/werner.jpg` | Baja | 3:4 | 900×1200 | c17 | — |
| Incorporado | **Wolverine (traje amarillo)** | Variante (Deadpool & Wolverine) · Actor: Hugh Jackman | `wolverine--deadpool-wolverine.jpg` | `images/acto-2/c11/cast/wolverine.jpg` | Alta | 3:4 | 1200×1600 | c11, c20 | — |
| Incorporado | **Wong** | MCU · Tierra-616 · Actor: Benedict Wong | `wong.jpg` | `images/acto-2/c09/cast/wong.jpg`<br>`images/acto-3/c12/cast/wong.jpg` | Media | 3:4 | 900×1200 | c09, c12 | — |
| Pendiente | **Xialing** | MCU · Shang-Chi · Actor: Meng'er Zhang | `xialing.jpg` | `images/acto-3/c12/cast/xialing.jpg` | Baja | 3:4 | 900×1200 | c12 | — |
| Incorporado | **Yelena Belova** | MCU · Tierra-616 · Actor: Florence Pugh | `yelena-belova.jpg` | `images/acto-2/c07/cast/yelena.jpg`<br>`images/acto-3/c13/cast/yelena.jpg`<br>`images/acto-3/c14/cast/yelena.jpg` | Alta | 3:4 | 1200×1600 | c07, c13, c14, c20 | — |

### Escenarios (32) · `shared/locations/`

| Estado | Recurso | Versión | Archivo compartido | Sustituye a | Prioridad | Proporción | Resolución | Capítulos | Notas |
|---|---|---|---|---|---|---|---|---|---|
| Incorporado | **Wakanda** | Ciudad de Wakanda (tonos violeta y dorado) | `wakanda.jpg` | `images/acto-1/c05/fondo-wakanda.jpg`<br>`images/acto-3/c12/wakanda.jpg`<br>`images/acto-3/c13/cast/wakanda.jpg` | Media | 16:9 | 1920×1080 | c05, c06, c12, c13 | Fondo de c05 escena 9, horizonte de c12 escena 26 y ficha 3:4 del archivo de civilizaciones de c13 (recorte central): conviene la ciudad en el centro del encuadre. |
| Incorporado | **Vormir** | — | `vormir.jpg` | `images/acto-1/c03/vormir-silueta.jpg`<br>`images/acto-5/c18/vormir.jpg` | Media | 16:9 | 1920×1080 | c03, c05, c06, c18 | Silueta entre niebla naranja, muy oscura y SIN personajes (c03 escena 8; reutilizada en c05–c06; fondo al 60 % en c18 escena 6). |
| Incorporado | **Tierra-828 · ciudad retrofuturista** | The Fantastic Four: First Steps | `tierra-828.jpg` | `images/acto-4/c16/tierra-828.jpg` | Media | 16:9 | 1920×1080 | c16 | c16 escena 1: sustituye a la ciudad dibujada. |
| Incorporado | **Edificio Baxter** | Tierra-828 | `edificio-baxter.jpg` | `images/acto-4/c16/edificio-baxter.jpg` | Media | 16:10 | 1920×1080 | c16 | c16 escena 8: bajo las zonas interactivas. |
| Incorporado | **Ta Lo** | Shang-Chi | `ta-lo.jpg` | `images/acto-3/c12/ta-lo.jpg` | Media | 16:9 | 1920×1080 | c12 | c12 escena 4: de fondo bajo las partículas doradas. |
| Incorporado | **Búnker de Siberia** | Capitán América: Civil War | `siberia.jpg` | `images/acto-1/c04/fondo-siberia.jpg` | Media | 16:9 | 1920×1080 | c04 | c04 escena 13: búnker nevado, casi negro. |
| Incorporado | **Asgard / cosmos** | — | `asgard.jpg` | `images/acto-1/c01/asgard-fondo.jpg` | Media | 16:9 | 1920×1080 | c01 | c01 escena 5 (Thor y Loki). |
| Incorporado | **Taller de Tony Stark** | — | `taller-stark.jpg` | `images/acto-1/c01/iron-man-fondo.jpg` | Media | 16:9 | 1920×1080 | c01 | c01 escena 2: taller o armadura en tonos oscuros. |
| Pendiente | **Laboratorio de Bruce Banner** | — | `laboratorio-hulk.jpg` | `images/acto-1/c01/hulk-fondo.jpg` | Baja | 16:9 | 1920×1080 | c01 | c01 escena 4: laboratorio o silueta verde. |
| Pendiente | **El Teseracto** | — | `teseracto.jpg` | `images/acto-1/c03/fondo-teseracto.jpg` | Baja | 16:9 | 1920×1080 | c03 | c03 escena 3: energía azul, oscuro. |
| Pendiente | **Cetro de Loki** | — | `cetro-loki.jpg` | `images/acto-1/c03/fondo-cetro.jpg` | Baja | 16:9 | 1920×1080 | c03 | c03 escena 4: cetro o energía amarilla. |
| Pendiente | **El Éter / Londres** | — | `eter-londres.jpg` | `images/acto-1/c03/fondo-eter.jpg` | Baja | 16:9 | 1920×1080 | c03 | c03 escena 5. |
| Pendiente | **Xandar / el Orbe** | — | `xandar.jpg` | `images/acto-1/c03/fondo-xandar.jpg` | Baja | 16:9 | 1920×1080 | c03 | c03 escena 6. |
| Pendiente | **Kamar-Taj** | — | `kamar-taj.jpg` | `images/acto-1/c03/fondo-kamar-taj.jpg` | Baja | 16:9 | 1920×1080 | c03 | c03 escena 7: Kamar-Taj o mandalas verdes. |
| Pendiente | **Triskelion (S.H.I.E.L.D., Washington)** | — | `triskelion.jpg` | `images/acto-1/c04/fondo-triskelion.jpg` | Baja | 16:9 | 1920×1080 | c04 | c04 escena 1: muy oscuro. |
| Pendiente | **Sala de conferencias de Viena** | — | `viena.jpg` | `images/acto-1/c04/fondo-viena.jpg` | Baja | 16:9 | 1920×1080 | c04 | Punto focal 50% 40%. Fondo de c04 escena 8 (la sala donde se iban a firmar los Acuerdos). La tarjeta del tablero usa `viena--ciudad`. |
| Incorporado | **Viena (vista de la ciudad)** | — | `viena--ciudad.jpg` | `images/acto-1/c04/tablero-viena.jpg` | Baja | 16:9 | 1920×1080 | c04 | Tarjeta «Viena» del tablero de Zemo (c04 escena 9, en blanco y negro): panorámica con la cúpula de San Carlos Borromeo y la catedral de San Esteban. No es la sala de conferencias: por eso no sirve de fondo a la escena 8. Corrección C04 (04/12/2026), 3840×2558 reducida a 1920×1280. |
| Incorporado | **Titán en ruinas** | — | `titan.jpg` | `images/acto-1/c05/fondo-titan.jpg` | Baja | 16:9 | 1920×1080 | c05 | c05 escena 1: cielo violeta y dorado. |
| Pendiente | **Sanctum Sanctorum de Nueva York** | — | `sanctum.jpg` | `images/acto-1/c05/fondo-sanctum.jpg` | Baja | 16:9 | 1920×1080 | c05 | c05 escena 4. |
| Pendiente | **Isla Celestial (restos de Tiamut)** | — | `isla-celestial.jpg` | `images/acto-3/c12/isla-celestial.jpg` | Baja | 16:9 | 1920×1080 | c12 | c12 escena 19: sustituye a la ilustración. |
| Incorporado | **Mansión X** | — | `mansion-x.jpg` | `images/acto-4/c15/mansion-x.jpg` | Baja | 16:10 | 1920×1080 | c15 | c15 escena 7: se muestra al 60 % bajo las zonas interactivas (distribución conceptual). |
| Incorporado | **Torre Stark (Nueva York)** | The Avengers (2012) | `torre-stark.jpg` | `images/acto-1/c02/fondo-torre-stark.jpg` | Baja | 16:9 | 1920×1080 | c02 | c02 escena 4: fondo atenuado alrededor del mapa de Manhattan. |
| Incorporado | **Sokovia elevada** | Avengers: La era de Ultrón | `sokovia.jpg` | `images/acto-1/c04/fondo-sokovia.jpg` | Baja | 16:9 | 1920×1080 | c04 | c04 escena 6: fondo bajo la composición SVG (el cielo dibujado se vuelve semitransparente). |
| Incorporado | **Complejo de los Avengers** | Vista aérea (La era de Ultrón / Civil War) | `complejo-avengers.jpg` | `images/acto-1/c04/fondo-complejo-avengers.jpg` | Baja | 16:9 | 1920×1080 | c04 | c04 escena 7: la nueva base de los Avengers. |
| Incorporado | **Westview** | WandaVision | `westview.jpg` | `images/acto-2/c07/fondo-westview.jpg` | Baja | 16:9 | 1920×1080 | c07 | c07 escena 5: fondo muy atenuado tras el televisor (sin archivo, fondo negro). |
| Incorporado | **Sede de la TVA** | Loki (temporada 1) | `tva.jpg` | `images/acto-2/c08/fondo-tva.jpg` | Baja | 16:9 | 1920×1080 | c08 | c08 escena 2: fondo atenuado tras la terminal de Fio. |
| Incorporado | **La Ciudadela al Final del Tiempo** | Loki (temporada 1) | `ciudadela-fin-del-tiempo.jpg` | `images/acto-2/c08/ciudadela.jpg` | Baja | 16:9 | 1920×1080 | c08 | Punto focal 50% 35%. c08 escena 17: sustituye a la ilustración de la Ciudadela (misma animación de entrada). |
| Incorporado | **El árbol multiversal (Yggdrasil)** | Loki (temporada 2) | `arbol-multiversal.jpg` | `images/acto-2/c10/fondo-arbol-multiversal.jpg` | Baja | 16:9 | 1920×1080 | c10 | c10 escena 27: fondo tras el árbol 3D interactivo. |
| Incorporado | **El Vacío** | Deadpool & Wolverine | `el-vacio.jpg` | `images/acto-2/c11/fondo-vacio.jpg` | Baja | 16:9 | 1920×1080 | c11 | c11 escena 17 («Los habitantes del Vacío»): fondo atenuado. La escena 14 no lo usa porque su ilustración interactiva cubre todo el escenario. |
| Incorporado | **Cerebro** | Sala esférica (películas de X-Men) | `cerebro.jpg` | `images/acto-4/c15/fondo-cerebro.jpg` | Baja | 16:9 | 1920×1080 | c15 | c15 escena 8: fondo atenuado tras el escáner. |
| Incorporado | **Latveria** | Ilustración (castillo y pueblo) | `latveria.jpg` | `images/acto-5/c17/latveria.jpg` | Baja | 16:9 | 1920×1080 | c17 | c17 escena 3: sustituye al castillo dibujado (misma animación). |
| Incorporado | **Talokan** | — | `talokan.jpg` | `images/acto-3/c13/cast/talokan.jpg` | Baja | 3:4 | 900×1200 | c13 | Ficha del archivo de civilizaciones de c13 (escena 25). Sin archivo, monograma. |

### Fotogramas (19) · `shared/stills/`

| Estado | Recurso | Versión | Archivo compartido | Sustituye a | Prioridad | Proporción | Resolución | Capítulos | Notas |
|---|---|---|---|---|---|---|---|---|---|
| Incorporado | **Avance «Steve Rogers Will Return»** | Material promocional oficial (Marvel Entertainment) | `steve-rogers-will-return.jpg` | `images/acto-5/c18/steve-rogers-will-return.jpg`<br>`images/acto-5/c20/avances/steve-rogers-will-return.jpg` | Alta | 16:9 | 1920×1080 | c18, c20 | c18 escena 10 (sustituye a la casa y la moto provisionales) y miniatura del avance en c20. |
| Incorporado | **Anuncio de Robert Downey Jr. en la SDCC 2024** | Fotografía oficial del panel (27/07/2024) | `sdcc-2024-anuncio.jpg` | `images/acto-5/c17/sdcc-2024.jpg` | Alta | 16:9 | 1920×1080 | c17 | c17 escena 21: sustituye a la recreación provisional. |
| Condicional (solo si Marvel lo publica) | **Adelanto de Encore · Loki en casa de Steve** | — | `encore-loki.jpg` | `images/acto-5/c18/encore-loki.jpg` | Alta | 16:9 | 1920×1080 | c18, c20 | Solo si Marvel publica la imagen oficial (Loki · Steve · Peggy). Cubre la escena 12 de c18; c20 escena 17 la reutiliza. |
| Condicional (solo si Marvel lo publica) | **Adelanto de Encore · la TVA** | — | `encore-tva.jpg` | `images/acto-5/c18/encore-tva.jpg` | Alta | 16:9 | 1920×1080 | c18, c20 | Solo si se publica (Mobius, Casey, OB). Fondo al 20 % en c18 escena 14. |
| Condicional (solo si Marvel lo publica) | **Adelanto de Encore · Doom y Bruce Banner** | — | `encore-doom-banner.jpg` | `images/acto-5/c18/encore-doom-banner.jpg` | Alta | 16:9 | 1920×1080 | c18, c20 | Solo si se publica. Fondo al 30 % en c18 escena 16. |
| Incorporado | **Loki ante el Telar Temporal** | Loki T2 · final | `loki-proposito-glorioso.jpg` | `images/acto-2/c10/proposito-glorioso.jpg` | Media | 16:9 | 1920×1080 | c10 | c10 escena 25: oscuro; si falta se ve la versión dibujada. |
| Incorporado | **La tumba de Logan** | Logan (2017) | `logan-tumba.jpg` | `images/acto-2/c11/tumba-logan.jpg` | Media | 16:9 | 1920×1080 | c11 | c11 escena 7: la cruz girada en forma de X; sustituye al dibujo animado. |
| Incorporado | **Doom en la mitad de créditos de First Steps** | — | `first-steps-doom-mitad-creditos.jpg` | `images/acto-4/c16/doom-mitad-creditos.jpg` | Media | 16:9 | 1920×1080 | c16, c17 | c16 escena 28 y c17 escena 23: sustituye a la figura y la máscara propias. |
| Incorporado | **Endgame · el baile final** | — | `endgame-baile.jpg` | `images/acto-5/c18/endgame-baile.jpg` | Media | 16:9 | 1920×1080 | c18 | c18 escena 7. |
| Incorporado | **Endgame · Steve en el banco junto al lago** | — | `endgame-banco.jpg` | `images/acto-5/c18/endgame-banco.jpg` | Media | 16:9 | 1920×1080 | c18 | c18 escena 8. |
| Incorporado | **Endgame · la plataforma cuántica** | — | `endgame-plataforma.jpg` | `images/acto-5/c18/endgame-plataforma.jpg` | Media | 16:9 | 1920×1080 | c18 | c18 escena 4: fondo al 25 %. |
| Incorporado | **Wakanda Forever · el funeral** | — | `wakanda-forever-funeral.jpg` | `images/acto-3/c13/funeral.jpg` | Media | 16:9 | 1920×1080 | c13 | c13 escena 2: fotograma respetuoso, tonos blancos, baja opacidad. |
| Pendiente | **Deadpool & Wolverine · la familia en casa** | — | `deadpool-wolverine-familia.jpg` | `images/acto-2/c11/familia.jpg` | Baja | 16:9 | 1920×1080 | c11 | c11 escena 26: sustituye al comedor dibujado (cálido). |
| Pendiente | **Miniatura · Avengers: Doomsday Official Trailer** | — | `avance-official-trailer.jpg` | `images/acto-5/c20/avances/official-trailer.jpg` | Baja | 16:9 | 1920×1080 | c20 | Miniatura del avance en c20 (escenas 18–19). |
| Pendiente | **Miniatura · Avengers: Doomsday Special Look** | — | `avance-special-look.jpg` | `images/acto-5/c20/avances/special-look.jpg` | Baja | 16:9 | 1920×1080 | c20 | — |
| Pendiente | **Miniatura · Avengers: Doomsday The Return** | — | `avance-the-return.jpg` | `images/acto-5/c20/avances/the-return.jpg` | Baja | 16:9 | 1920×1080 | c20 | — |
| Pendiente | **Miniatura · Avengers: Doomsday Final Trailer** | — | `avance-final-trailer.jpg` | `images/acto-5/c20/avances/final-trailer.jpg` | Baja | 16:9 | 1920×1080 | c20 | — |
| No disponible públicamente | **Miniatura · adelanto exclusivo de Comic-Con 2026** | — | `avance-sdcc-2026.jpg` | `images/acto-5/c20/avances/sdcc-2026.jpg` | Baja | 16:9 | 1920×1080 | c20 | Exclusivo del Hall H: no hay imagen pública. No buscar. |
| No disponible públicamente | **Miniatura · adelanto exclusivo de Encore** | — | `avance-encore-look.jpg` | `images/acto-5/c20/avances/encore-look.jpg` | Baja | 16:9 | 1920×1080 | c20 | Proyectado solo en cines: no hay imagen pública. No buscar. |

### Pósteres (15) · `shared/posters/`

| Estado | Recurso | Versión | Archivo compartido | Sustituye a | Prioridad | Proporción | Resolución | Capítulos | Notas |
|---|---|---|---|---|---|---|---|---|---|
| Incorporado | **Avengers: Doomsday · póster final (máscara de Doom)** | Póster oficial del 23/11/2026 | `avengers-doomsday-final.jpg` | `images/acto-5/c20/poster-final.jpg` | Alta | 2:3 | 1000×1500 | c20 | c20 escena 33: fondo al 15 %. |
| Incorporado | **Deadpool (2016)** | — | `deadpool.jpg` | `images/acto-2/c11/posters/deadpool.jpg` | Media | 2:3 | 1000×1500 | c11 | — |
| Incorporado | **Deadpool 2 (2018)** | — | `deadpool-2.jpg` | `images/acto-2/c11/posters/deadpool-2.jpg` | Media | 2:3 | 1000×1500 | c11 | — |
| Incorporado | **Logan (2017)** | — | `logan.jpg` | `images/acto-2/c11/posters/logan.jpg` | Media | 2:3 | 1000×1500 | c11 | — |
| Incorporado | **Deadpool & Wolverine (2024)** | — | `deadpool-wolverine.jpg` | `images/acto-2/c11/posters/deadpool-wolverine.jpg` | Media | 2:3 | 1000×1500 | c11 | — |
| Incorporado | **Shang-Chi y la leyenda de los diez anillos (2021)** | — | `shang-chi--poster.jpg` | `images/acto-3/c12/posters/shang-chi.jpg` | Media | 2:3 | 1000×1500 | c12 | — |
| Incorporado | **Thor: Love and Thunder (2022)** | — | `thor-love-and-thunder.jpg` | `images/acto-3/c12/posters/thor-love-and-thunder.jpg` | Media | 2:3 | 1000×1500 | c12 | — |
| Incorporado | **Guardianes de la Galaxia Vol. 3 (2023)** | — | `guardianes-vol-3.jpg` | `images/acto-3/c12/posters/guardianes-vol-3.jpg` | Media | 2:3 | 1000×1500 | c12 | — |
| Incorporado | **Ant-Man and the Wasp: Quantumania (2023)** | — | `quantumania.jpg` | `images/acto-3/c12/posters/quantumania.jpg` | Media | 2:3 | 1000×1500 | c12 | — |
| Incorporado | **She-Hulk: Attorney at Law (2022)** | — | `she-hulk.jpg` | `images/acto-3/c12/posters/she-hulk.jpg` | Media | 2:3 | 1000×1500 | c12 | — |
| Incorporado | **Captain America: Brave New World (2025)** | — | `brave-new-world.jpg` | `images/acto-3/c12/posters/brave-new-world.jpg` | Media | 2:3 | 1000×1500 | c12 | — |
| Incorporado | **X-Men (2000)** | — | `x-men-2000.jpg` | `images/acto-4/c15/posters/x1.jpg` | Media | 2:3 | 1000×1500 | c15 | — |
| Incorporado | **X2 (2003)** | — | `x2-2003.jpg` | `images/acto-4/c15/posters/x2.jpg` | Media | 2:3 | 1000×1500 | c15 | — |
| Incorporado | **X-Men: The Last Stand (2006)** | — | `x-men-the-last-stand-2006.jpg` | `images/acto-4/c15/posters/x3.jpg` | Media | 2:3 | 1000×1500 | c15 | — |
| Incorporado | **Avengers: Endgame – Encore** | — | `avengers-endgame-encore.jpg` | `images/acto-5/c18/endgame-encore-poster.jpg` | Media | 2:3 | 1000×1500 | c18 | c18 escena 11: esquina superior derecha. |

### Cómics (7) · `shared/comics/`

| Estado | Recurso | Versión | Archivo compartido | Sustituye a | Prioridad | Proporción | Resolución | Capítulos | Notas |
|---|---|---|---|---|---|---|---|---|---|
| Incorporado | **Fantastic Four #5 (1962) · debut de Doctor Doom** | — | `fantastic-four-5-1962.jpg` | `images/acto-5/c17/comics/fantastic-four-5-1962.jpg` | Media | 3:4 | 1200×1600 (portada completa) | c17 | c17 escena 2: se recorta en una viñeta 3:5. |
| Incorporado | **Marvel Super Heroes Secret Wars #1 (1984)** | — | `secret-wars-1984-1.jpg` | `images/acto-5/c19/secret-wars-1984-1.jpg` | Media | 3:4 | 1200×1600 (portada completa) | c19 | c19 escena 2: sustituye a la composición propia. |
| Pendiente | **Fantastic Four Annual #2 (1964)** | — | `fantastic-four-annual-2-1964.jpg` | `images/acto-5/c17/comics/fantastic-four-annual-2-1964.jpg` | Baja | 3:4 | 1200×1600 (portada completa) | c17 | c17 escena 2: portada o viñeta. |
| Pendiente | **Doctor Strange and Doctor Doom: Triumph and Torment (1989)** | — | `triumph-and-torment-1989.jpg` | `images/acto-5/c17/comics/triumph-and-torment-1989.jpg` | Baja | 3:4 | 1200×1600 (portada completa) | c17 | c17 escena 13. |
| Pendiente | **Secret Wars #8 (1984) · el traje negro** | — | `secret-wars-1984-8.jpg` | `images/acto-5/c19/secret-wars-1984-8.jpg` | Baja | 3:4 | 1200×1600 (portada completa) | c19 | c19 escena 6. |
| Pendiente | **Secret Wars #9 (2015) · Reed contra Doom** | — | `secret-wars-2015-reed-vs-doom.jpg` | `images/acto-5/c19/reed-vs-doom.jpg` | Baja | 16:9 | 1920×1080 | c19 | c19 escena 33: viñeta autorizada, fondo atenuado. |
| Incorporado | **Mapa de Battleworld (Secret Wars, 2015)** | — | `battleworld-mapa-2015.jpg` | `images/acto-5/c19/battleworld-mapa.jpg` | Baja | 16:9 | 1920×1080 | c19 | Punto focal 78% 55%. c19 escena 24: panel vertical al 70 % (sustituye al trono); el punto focal centra el globo. BattleworldExplorer ya cubre el mapa conceptual. |

### Objetos (10) · `shared/objects/`

| Estado | Recurso | Versión | Archivo compartido | Sustituye a | Prioridad | Proporción | Resolución | Capítulos | Notas |
|---|---|---|---|---|---|---|---|---|---|
| Pendiente | **Guantelete del Infinito** | — | `guantelete-infinito.png` | `images/acto-1/c03/guantelete.png` | Baja | 400:560 | 800×1120 PNG transparente | c03, c05, c06, c18, c19 | Vista del dorso. Los engastes se superponen encima: deben coincidir con el dibujo vectorial (puede requerir ajustar posiciones). |
| Pendiente | **Gema del Espacio** | — | `gema-espacio.png` | `images/acto-1/c03/gema-espacio.png` | Baja | 1:1 | 512×512 PNG transparente | c03, c05, c06, c18, c19 | La gema procedural (GemIcon) ya es el respaldo. |
| Pendiente | **Gema de la Mente** | — | `gema-mente.png` | `images/acto-1/c03/gema-mente.png` | Baja | 1:1 | 512×512 PNG transparente | c03, c05, c06, c18, c19 | La gema procedural (GemIcon) ya es el respaldo. |
| Pendiente | **Gema de la Realidad** | — | `gema-realidad.png` | `images/acto-1/c03/gema-realidad.png` | Baja | 1:1 | 512×512 PNG transparente | c03, c05, c06, c18, c19 | La gema procedural (GemIcon) ya es el respaldo. |
| Pendiente | **Gema del Poder** | — | `gema-poder.png` | `images/acto-1/c03/gema-poder.png` | Baja | 1:1 | 512×512 PNG transparente | c03, c05, c06, c18, c19 | La gema procedural (GemIcon) ya es el respaldo. |
| Pendiente | **Gema del Tiempo** | — | `gema-tiempo.png` | `images/acto-1/c03/gema-tiempo.png` | Baja | 1:1 | 512×512 PNG transparente | c03, c05, c06, c18, c19 | La gema procedural (GemIcon) ya es el respaldo. |
| Pendiente | **Gema del Alma** | — | `gema-alma.png` | `images/acto-1/c03/gema-alma.png` | Baja | 1:1 | 512×512 PNG transparente | c03, c05, c06, c18, c19 | La gema procedural (GemIcon) ya es el respaldo. |
| Pendiente | **Armadura de Doctor Doom** | — | `armadura-doom.png` | `images/acto-5/c17/armadura.png` | Baja | 1:2 | 600×1200 PNG transparente | c17 | Ilustración autorizada. Los marcadores usan armorModel.ts (prop `parts`): habrá que ajustar posiciones. |
| Pendiente | **Símbolo de los X-Men** | — | `simbolo-x.png` | `images/acto-4/c15/simbolo-x.png` | Baja | 1:1 | 800×800 PNG transparente | c15 | c15 escenas 1 y 27. Sin archivo, símbolo propio. |
| Pendiente | **Vibranium** | — | `vibranium.jpg` | `images/acto-3/c13/cast/vibranium.jpg` | Baja | 3:4 | 900×1200 | c13 | Ficha del archivo de civilizaciones de c13. Sin archivo, monograma. |

### Escenas en vídeo (21) · `shared/videos/clips/`

| Estado | Recurso | Versión | Archivo compartido | Sustituye a | Prioridad | Proporción | Resolución | Capítulos | Notas |
|---|---|---|---|---|---|---|---|---|---|
| Incorporado | **Endgame · «Avengers… assemble»** | — | `avengers-assemble.mp4` | `videos/acto-1/c06/avengers-assemble.mp4` | Alta | 16:9 | MP4 H.264 ≤1080p, recortado a la escena | c06 | c06 escena 17: botón «Ver la escena». |
| Incorporado | **Loki T2 · propósito glorioso** | — | `loki-proposito-glorioso--escena.mp4` | `videos/acto-2/c10/proposito-glorioso.mp4` | Alta | 16:9 | MP4 H.264 ≤1080p, recortado a la escena | c10 | c10 escena 25: Loki camina hacia el Telar. |
| Incorporado | **Deadpool & Wolverine · el traje amarillo** | — | `deadpool-wolverine-traje-amarillo.mp4` | `videos/acto-2/c11/traje-amarillo.mp4` | Alta | 16:9 | MP4 H.264 ≤1080p, recortado a la escena | c11 | c11 escena 13: botón «Ver la revelación». |
| Incorporado | **Thunderbolts* · la nave extradimensional (poscréditos)** | — | `thunderbolts-nave-extradimensional.mp4` | `videos/acto-3/c14/nave-extradimensional.mp4` | Alta | 16:9 | MP4 H.264 ≤1080p, recortado a la escena | c14 | c14 escena 25. |
| Incorporado | **The Marvels · Bestia (mitad de créditos)** | — | `the-marvels-mitad-creditos.mp4` | `videos/acto-4/c15/the-marvels-mitad-creditos.mp4` | Alta | 16:9 | MP4 H.264 ≤1080p, recortado a la escena | c15 | c15 escena 27. |
| Incorporado | **First Steps · Doom (mitad de créditos)** | — | `first-steps-mitad-creditos.mp4` | `videos/acto-4/c16/first-steps-mitad-creditos.mp4` | Alta | 16:9 | MP4 H.264 ≤1080p, recortado a la escena | c16, c17 | c16 escena 28 y c17 escena 23. |
| Incorporado | **Anuncio de Robert Downey Jr. (SDCC 2024)** | — | `sdcc-2024-anuncio--video.mp4` | `videos/acto-5/c17/sdcc-2024-anuncio.mp4` | Alta | 16:9 | MP4 H.264 ≤1080p, recortado a la escena | c17 | c17 escena 21: comprobar si Marvel lo publicó oficialmente. |
| Incorporado | **Shang-Chi · la señal de los anillos (mitad de créditos)** | — | `shang-chi-escena-creditos.mp4` | `videos/acto-3/c12/anillos-escena-creditos.mp4` | Media | 16:9 | MP4 H.264 ≤1080p, recortado a la escena | c12 | c12 escena 6. |
| Incorporado | **Quantumania · el Consejo de Kangs** | — | `quantumania-consejo-de-kangs.mp4` | `videos/acto-3/c12/consejo-de-kangs.mp4` | Media | 16:9 | MP4 H.264 ≤1080p, recortado a la escena | c12 | c12 escena 14. |
| Incorporado | **Brave New World · la advertencia de The Leader** | — | `brave-new-world-advertencia-leader.mp4` | `videos/acto-3/c12/advertencia-leader.mp4` | Media | 16:9 | MP4 H.264 ≤1080p, recortado a la escena | c12 | c12 escena 23 (poscréditos). |
| Incorporado | **Wakanda Forever · el hijo de T'Challa** | — | `wakanda-forever-escena-creditos.mp4` | `videos/acto-3/c13/escena-creditos.mp4` | Media | 16:9 | MP4 H.264 ≤1080p, recortado a la escena | c13 | c13 escena 24 (mitad de créditos). |
| Incorporado | **Endgame · el baile final** | — | `endgame-baile--escena.mp4` | `videos/acto-5/c18/endgame-baile.mp4` | Media | 16:9 | MP4 H.264 ≤1080p, recortado a la escena | c18 | c18 escena 7: botón «Ver el baile». |
| Incorporado | **Endgame · Steve entrega el escudo a Sam** | — | `endgame-escudo-sam.mp4` | `videos/acto-5/c18/endgame-escudo-sam.mp4` | Media | 16:9 | MP4 H.264 ≤1080p, recortado a la escena | c18 | c18 escena 8: botón «Ver la escena del escudo». |
| Pendiente | **Loki T1 · vídeo de orientación de Miss Minutes** | — | `loki-orientacion-miss-minutes.mp4` | `videos/acto-2/c08/orientacion-miss-minutes.mp4` | Baja | 16:9 | MP4 H.264 ≤1080p, recortado a la escena | c08 | c08 escena 2. |
| Pendiente | **Deadpool & Wolverine · entrevista con Happy Hogan** | — | `deadpool-wolverine-entrevista-happy.mp4` | `videos/acto-2/c11/entrevista-happy.mp4` | Baja | 16:9 | MP4 H.264 ≤1080p, recortado a la escena | c11 | c11 escena 4. |
| Pendiente | **Brave New World · Red Hulk** | — | `brave-new-world-red-hulk.mp4` | `videos/acto-3/c12/red-hulk.mp4` | Baja | 16:9 | MP4 H.264 ≤1080p, recortado a la escena | c12 | c12 escena 21. |
| Pendiente | **Wakanda Forever · la expedición atacada** | — | `wakanda-forever-expedicion.mp4` | `videos/acto-3/c13/expedicion.mp4` | Baja | 16:9 | MP4 H.264 ≤1080p, recortado a la escena | c13 | c13 escena 5. |
| Pendiente | **Wakanda Forever · Shuri contra Namor** | — | `wakanda-forever-enfrentamiento-final.mp4` | `videos/acto-3/c13/enfrentamiento-final.mp4` | Baja | 16:9 | MP4 H.264 ≤1080p, recortado a la escena | c13 | c13 escena 20. |
| Pendiente | **Thunderbolts* · la rueda de prensa** | — | `thunderbolts-rueda-de-prensa.mp4` | `videos/acto-3/c14/rueda-de-prensa.mp4` | Baja | 16:9 | MP4 H.264 ≤1080p, recortado a la escena | c14 | c14 escena 21. |
| Pendiente | **Montaje de fondo · nacimiento del universo** | — | `origen-universo.mp4` | `videos/acto-1/c03/origen-universo.mp4` | Baja | 16:9 | MP4 H.264 sin audio, 10–20 s en bucle, oscuro | c03 | c03 escena 1. La atmósfera Three.js ya cumple. |
| Pendiente | **Montaje de fondo · apertura del informe final** | — | `doomsday-apertura.mp4` | `videos/acto-5/c20/apertura.mp4` | Baja | 16:9 | MP4 H.264 sin audio (fragmentos autorizados) | c20 | c20 escena 1: al 30 %. |

### Avances (8) · `shared/videos/trailers/`

| Estado | Recurso | Versión | Archivo compartido | Sustituye a | Prioridad | Proporción | Resolución | Capítulos | Notas |
|---|---|---|---|---|---|---|---|---|---|
| Sin archivo · reproductor oficial de YouTube | **Steve Rogers Will Return \| Avengers: Doomsday** | — | `steve-rogers-will-return--avance.mp4` | `videos/acto-5/c18/steve-rogers-will-return.mp4`<br>`videos/acto-5/c20/steve-rogers-will-return.mp4` | Alta | 16:9 | MP4 H.264 ≤1080p (solo para presentar sin conexión) | c18, c20 | YouTube verificado `UiMg566PREA`. c18 escena 10 y galería de c20. |
| Sin archivo · reproductor oficial de YouTube | **Avengers: Doomsday \| Final Trailer** | — | `avengers-doomsday-final-trailer.mp4` | `videos/acto-5/c20/final-trailer.mp4` | Alta | 16:9 | MP4 H.264 ≤1080p (solo para presentar sin conexión) | c20 | YouTube verificado `hGaXQ8L_Z28`. Título de la versión del Reino Unido («In UK Cinemas December 16»). c20 escenas 18–19. |
| Sin archivo · reproductor oficial de YouTube | **Avengers Endgame: Encore \| Official Trailer** | — | `avengers-endgame-encore-trailer.mp4` | `videos/acto-5/c18/endgame-encore-trailer.mp4` | Alta | 16:9 | MP4 H.264 ≤1080p (solo para presentar sin conexión) | c18 | YouTube verificado `L2NAh3CIdig`. c18 escena 11. |
| Pendiente | **Avengers: Doomsday \| Official Trailer** | — | `avengers-doomsday-official-trailer.mp4` | `videos/acto-5/c20/official-trailer.mp4` | Media | 16:9 | MP4 H.264 ≤1080p (solo para presentar sin conexión) | c20 | Id de YouTube sin verificar: añadirlo aquí y en trailers.ts cuando se confirme. |
| Pendiente | **Avengers: Doomsday \| Special Look** | — | `avengers-doomsday-special-look.mp4` | `videos/acto-5/c20/special-look.mp4` | Media | 16:9 | MP4 H.264 ≤1080p (solo para presentar sin conexión) | c20 | Id de YouTube sin verificar. |
| Pendiente | **Avengers: Doomsday \| The Return** | — | `avengers-doomsday-the-return.mp4` | `videos/acto-5/c20/the-return.mp4` | Media | 16:9 | MP4 H.264 ≤1080p (solo para presentar sin conexión) | c20 | Id de YouTube sin verificar. |
| No disponible públicamente | **Adelanto exclusivo de Comic-Con 2026 (Hall H)** | — | `avengers-doomsday-sdcc-2026.mp4` | `videos/acto-5/c20/sdcc-2026.mp4` | Baja | 16:9 | MP4 H.264 ≤1080p (solo para presentar sin conexión) | c20 | Exclusivo del panel: no existe públicamente. No sustituir por filtraciones. |
| No disponible públicamente | **Adelanto ampliado exclusivo de Encore** | — | `avengers-doomsday-encore-look.mp4` | `videos/acto-5/c20/encore-look.mp4` | Baja | 16:9 | MP4 H.264 ≤1080p (solo para presentar sin conexión) | c20 | Proyectado solo en cines: no existe públicamente. No sustituir por filtraciones. |

### Música (10) · `shared/music/`

| Estado | Recurso | Versión | Archivo compartido | Sustituye a | Prioridad | Reproducción | Resolución | Capítulos | Notas |
|---|---|---|---|---|---|---|---|---|---|
| Incorporado | **Atmósfera heroica** | — | `heroica.mp3` | `music/acto-1/c01-tema.mp3`<br>`music/acto-1/c02-tema.mp3`<br>`music/acto-2/c11-tema.mp3`<br>`music/acto-3/c12-tema.mp3`<br>`music/acto-4/c15-tema.mp3` | Media | bucle | MP3 192–256 kbps, licencia libre o adquirida | intro, menu, c01, c02, c11, c12, c15 | También la música de bienvenida y del menú (AUDIO_LIBRARY.music.intro / menu apuntan directamente a este archivo). |
| Incorporado | **Atmósfera épica** | — | `epica.mp3` | `music/acto-1/c05-tema.mp3`<br>`music/acto-1/c06-tema.mp3`<br>`music/acto-2/c09-tema.mp3`<br>`music/acto-3/c13-tema.mp3`<br>`music/acto-5/c20-final.mp3` | Media | bucle | MP3 192–256 kbps, licencia libre o adquirida | c05, c06, c09, c13, c20 | — |
| Incorporado | **Atmósfera emocional · pérdida** | — | `emocional-perdida.mp3` | `music/acto-1/c04-siberia.mp3`<br>`music/acto-1/c05-vormir.mp3`<br>`music/acto-1/c06-vormir.mp3` | Media | una vez | MP3 192–256 kbps, licencia libre o adquirida | c04, c05, c06 | Piano o cuerdas, 1–2 min. Suena una vez; la escena silencia la música general. |
| Incorporado | **Atmósfera emocional · nostalgia (años 40)** | — | `emocional-nostalgia.mp3` | `music/acto-1/c06-iron-man.mp3`<br>`music/acto-5/c18-tema.mp3`<br>`music/acto-5/c20-personal.mp3` | Media | bucle y una vez | MP3 192–256 kbps, licencia libre o adquirida | c06, c18, c20 | Una vez en c06 escena 19 («Yo soy Iron Man», muy baja); en bucle y baja (musicLevel 0,5) en c06 escena 20 «El legado»; en bucle en c18 y c20. |
| Incorporado | **Atmósfera misteriosa** | — | `misteriosa.mp3` | `music/acto-2/c07-tema.mp3`<br>`music/acto-5/c17-mistico.mp3` | Media | bucle | MP3 192–256 kbps, licencia libre o adquirida | c07, c17 | — |
| Incorporado | **Atmósfera temporal (TVA, retro, relojes)** | — | `temporal.mp3` | `music/acto-2/c08-tema.mp3`<br>`music/acto-2/c10-tema.mp3` | Media | bucle | MP3 192–256 kbps, licencia libre o adquirida | c06, c08, c10, c11 | También c06 escena 26 (gancho al Acto II, ruta de c08) y c11 escenas 8–11 (TVA, ruta de c10). |
| Incorporado | **Atmósfera cósmica** | — | `cosmica.mp3` | `music/acto-1/c03-tema.mp3`<br>`music/acto-1/c05-esperanza.mp3`<br>`music/acto-5/c19-renacimiento.mp3` | Media | bucle | MP3 192–256 kbps, licencia libre o adquirida | c03, c05, c19 | — |
| Incorporado | **Atmósfera amenazante** | — | `amenazante.mp3` | `music/acto-1/c04-tema.mp3`<br>`music/acto-3/c14-tema.mp3`<br>`music/acto-4/c16-galactus.mp3`<br>`music/acto-5/c18-amenaza.mp3`<br>`music/acto-5/c19-colapso.mp3`<br>`music/acto-5/c20-informe.mp3`<br>`music/acto-5/c20-operaciones.mp3` | Media | bucle | MP3 192–256 kbps, licencia libre o adquirida | c04, c14, c16, c18, c19, c20 | c20 escenas 1–21 (informe → operaciones) no se reinician: playMusic compara la ruta resuelta. |
| Incorporado | **Atmósfera imperial** | — | `imperial.mp3` | `music/acto-5/c17-tema.mp3`<br>`music/acto-5/c19-battleworld.mp3` | Media | bucle | MP3 192–256 kbps, licencia libre o adquirida | c17, c19 | — |
| Incorporado | **Atmósfera retrofuturista** | — | `retrofuturista.mp3` | `music/acto-4/c16-tema.mp3`<br>`music/acto-5/c19-clasico.mp3` | Media | bucle | MP3 192–256 kbps, licencia libre o adquirida | c16, c19 | — |

### Efectos (27) · `shared/sfx/`

| Estado | Recurso | Versión | Archivo compartido | Sustituye a | Prioridad | Reproducción | Resolución | Capítulos | Notas |
|---|---|---|---|---|---|---|---|---|---|
| Incorporado | **Sello sonoro de Doctor Doom** | — | `doom.mp3` | `sfx/c16/doom.mp3`<br>`sfx/c17/doom.mp3` | Media | una vez | MP3 o OGG corto, normalizado | c16, c17, c18, c19, c20 | Unifica el duplicado c16 / c17 (c18–c20 reutilizan el de c17). 7,1 s, golpe a 0,1 s y cola grave; −16 LUFS. Respaldo: thunder. |
| Incorporado | **Llamada a la puerta** | — | `llamada-puerta.mp3` | `sfx/c18/llamada-puerta.mp3` | Media | una vez | MP3 o OGG corto, normalizado | c18 | Loki llama a la puerta de Steve. Cinco golpes en 1,6 s; −16 LUFS. Respaldo: impact. |
| Incorporado | **Garras de Wolverine** | — | `garras.mp3` | `sfx/c11/garras.mp3` | Media | una vez | MP3 o OGG corto, normalizado | c11 | 1,75 s, ataque a 0,1 s; −17 LUFS. Respaldo: impact. |
| Incorporado | **Tictac de reloj de época** | — | `reloj.mp3` | `sfx/c18/reloj.mp3` | Baja | una vez | MP3 o OGG corto, normalizado | c18 | Ocho tics (uno por segundo, 8,1 s); −22 LUFS, de fondo. Respaldo: scan. |
| Incorporado | **Tocadiscos** | — | `tocadiscos.mp3` | `sfx/c18/tocadiscos.mp3` | Baja | una vez | MP3 o OGG corto, normalizado | c18 | Crepitar de vinilo, 9,8 s; −29 LUFS con limitador, de fondo. Respaldo: reveal. |
| Incorporado | **Latido** | — | `latido.mp3` | `sfx/c16/latido.mp3` | Baja | una vez | MP3 o OGG corto, normalizado | c16 | Cuatro latidos dobles (6,5 s, el primero al instante); −18 LUFS. Respaldo: reveal. |
| Pendiente | **Proyector de cine** | — | `proyector.mp3` | `sfx/c18/proyector.mp3` | Baja | una vez | MP3 o OGG corto, normalizado | c18 | Respaldo: whoosh. |
| Pendiente | **Ambiente de habitación tranquila** | — | `habitacion-ambiente.mp3` | `sfx/c16/habitacion-ambiente.mp3` | Baja | una vez | MP3 o OGG corto, normalizado | c16 | c16 escena 27. SIN respaldo: sin archivo, silencio. |
| Pendiente | **Trueno cinematográfico** | — | `trueno.mp3` | `sfx/c12/trueno-thor.mp3`<br>`sfx/c19/martillo.mp3` | Baja | una vez | MP3 o OGG corto, normalizado | global, c12, c19 | También el efecto global `thunder` (AUDIO_LIBRARY.sfx.thunder). |
| Pendiente | **Impacto cinematográfico** | — | `impacto.mp3` | `sfx/c19/golpe-comic.mp3`<br>`sfx/c17/explosion.mp3`<br>`sfx/c17/forja.mp3` | Baja | una vez | MP3 o OGG corto, normalizado | global, c17, c19 | También el efecto global `impact`. |
| Pendiente | **Agua** | — | `agua.mp3` | `sfx/c13/agua.mp3` | Baja | una vez | MP3 o OGG corto, normalizado | c13 | Respaldo: whoosh. |
| Pendiente | **The Void** | — | `the-void.mp3` | `sfx/c14/the-void.mp3` | Baja | una vez | MP3 o OGG corto, normalizado | c14 | Respaldo: thunder. |
| Pendiente | **Galactus** | — | `galactus--sonido.mp3` | `sfx/c16/galactus.mp3` | Baja | una vez | MP3 o OGG corto, normalizado | c16 | Respaldo: thunder. |
| Pendiente | **Energía cósmica** | — | `energia-cosmica.mp3` | `sfx/c17/energia-cosmica.mp3`<br>`sfx/c19/energia-cosmica.mp3` | Baja | una vez | MP3 o OGG corto, normalizado | c17, c19 | Unifica el duplicado c17 / c19. |
| Pendiente | **Rugido (Red Hulk)** | — | `rugido.mp3` | `sfx/c12/red-hulk.mp3` | Baja | una vez | MP3 o OGG corto, normalizado | c12 | Respaldo: impact. |
| Pendiente | **Phoenix** | — | `phoenix.mp3` | `sfx/c15/phoenix.mp3` | Baja | una vez | MP3 o OGG corto, normalizado | c15 | Respaldo: thunder. |
| Pendiente | **Compuerta / golpe metálico** | — | `compuerta.mp3` | `sfx/c14/compuerta.mp3`<br>`sfx/c13/choque.mp3` | Baja | una vez | MP3 o OGG corto, normalizado | c13, c14 | Respaldo: impact. |
| Pendiente | **Interfaz · paso del cursor** | — | `hover.mp3` | — (ruta directa) | Baja | una vez | MP3 o OGG corto, normalizado | global | Efecto global de AUDIO_LIBRARY (ruta directa, sin alias). La síntesis actual encaja: archivo opcional. |
| Pendiente | **Interfaz · selección** | — | `select.mp3` | — (ruta directa) | Baja | una vez | MP3 o OGG corto, normalizado | global | Efecto global de AUDIO_LIBRARY (ruta directa, sin alias). La síntesis actual encaja: archivo opcional. |
| Pendiente | **Transición** | — | `whoosh.mp3` | — (ruta directa) | Baja | una vez | MP3 o OGG corto, normalizado | global | Efecto global de AUDIO_LIBRARY (ruta directa, sin alias). La síntesis actual encaja: archivo opcional. |
| Pendiente | **Revelación** | — | `reveal.mp3` | — (ruta directa) | Baja | una vez | MP3 o OGG corto, normalizado | global | Efecto global de AUDIO_LIBRARY (ruta directa, sin alias). La síntesis actual encaja: archivo opcional. |
| Pendiente | **Respuesta correcta** | — | `correcto.mp3` | — (ruta directa) | Baja | una vez | MP3 o OGG corto, normalizado | global | Efecto global de AUDIO_LIBRARY (ruta directa, sin alias). La síntesis actual encaja: archivo opcional. |
| Pendiente | **Respuesta incorrecta** | — | `error.mp3` | — (ruta directa) | Baja | una vez | MP3 o OGG corto, normalizado | global | Efecto global de AUDIO_LIBRARY (ruta directa, sin alias). La síntesis actual encaja: archivo opcional. |
| Pendiente | **Arranque de HUD y simulaciones** | — | `arranque.mp3` | — (ruta directa) | Baja | una vez | MP3 o OGG corto, normalizado | global | Efecto global de AUDIO_LIBRARY (ruta directa, sin alias). La síntesis actual encaja: archivo opcional. |
| Pendiente | **Escaneo de interfaz** | — | `escaneo.mp3` | — (ruta directa) | Baja | una vez | MP3 o OGG corto, normalizado | global | Efecto global de AUDIO_LIBRARY (ruta directa, sin alias). La síntesis actual encaja: archivo opcional. |
| Pendiente | **Desbloqueo / logro** | — | `desbloqueo.mp3` | — (ruta directa) | Baja | una vez | MP3 o OGG corto, normalizado | global | Efecto global de AUDIO_LIBRARY (ruta directa, sin alias). La síntesis actual encaja: archivo opcional. |
| Pendiente | **Alarma** | — | `alarma.mp3` | — (ruta directa) | Baja | una vez | MP3 o OGG corto, normalizado | global | Efecto global de AUDIO_LIBRARY (ruta directa, sin alias). La síntesis actual encaja: archivo opcional. |

## Efectos que siguen sintetizados (50)

No tienen archivo compartido: la síntesis encaja (interfaz, ciencia ficción). Un archivo en la ruta original sigue funcionando como anulación.

| Ruta original | Respaldo sintetizado |
|---|---|
| `sfx/c11/interferencia.mp3` | `alarm` |
| `sfx/c11/tempad.mp3` | `whoosh` |
| `sfx/c11/time-ripper.mp3` | `thunder` |
| `sfx/c12/anillos.mp3` | `whoosh` |
| `sfx/c12/encoger.mp3` | `whoosh` |
| `sfx/c12/onda-anillos.mp3` | `thunder` |
| `sfx/c12/reclutamiento.mp3` | `unlock` |
| `sfx/c12/senal.mp3` | `scan` |
| `sfx/c13/hierba.mp3` | `reveal` |
| `sfx/c13/holograma.mp3` | `scan` |
| `sfx/c13/nanotecnologia.mp3` | `boot` |
| `sfx/c13/sonar.mp3` | `scan` |
| `sfx/c14/alarma.mp3` | `alarm` |
| `sfx/c14/deteccion.mp3` | `scan` |
| `sfx/c14/flash.mp3` | `select` |
| `sfx/c14/sentry.mp3` | `reveal` |
| `sfx/c15/carta-cargada.mp3` | `reveal` |
| `sfx/c15/centinela.mp3` | `alarm` |
| `sfx/c15/cerebro.mp3` | `scan` |
| `sfx/c15/intercambio.mp3` | `whoosh` |
| `sfx/c15/magnetismo.mp3` | `thunder` |
| `sfx/c15/rayo-optico.mp3` | `impact` |
| `sfx/c15/teletransporte.mp3` | `whoosh` |
| `sfx/c15/transformacion.mp3` | `reveal` |
| `sfx/c16/campo-fuerza.mp3` | `reveal` |
| `sfx/c16/estirar.mp3` | `whoosh` |
| `sfx/c16/fallo.mp3` | `alarm` |
| `sfx/c16/herbie.mp3` | `boot` |
| `sfx/c16/llamarada.mp3` | `whoosh` |
| `sfx/c16/puente.mp3` | `scan` |
| `sfx/c16/roca.mp3` | `impact` |
| `sfx/c16/silver-surfer.mp3` | `whoosh` |
| `sfx/c16/television.mp3` | `scan` |
| `sfx/c17/doombot.mp3` | `scan` |
| `sfx/c17/grimorio.mp3` | `whoosh` |
| `sfx/c17/plataforma-temporal.mp3` | `whoosh` |
| `sfx/c17/runa.mp3` | `reveal` |
| `sfx/c17/tecnologia.mp3` | `boot` |
| `sfx/c18/alerta-tva.mp3` | `alarm` |
| `sfx/c18/colapso.mp3` | `thunder` |
| `sfx/c18/portal-cuantico.mp3` | `whoosh` |
| `sfx/c19/creacion.mp3` | `unlock` |
| `sfx/c19/fractura.mp3` | `thunder` |
| `sfx/c19/incursion.mp3` | `alarm` |
| `sfx/c19/silencio.mp3` | `whoosh` |
| `sfx/c19/trono.mp3` | `impact` |
| `sfx/c20/acceso.mp3` | `boot` |
| `sfx/c20/medalla.mp3` | `unlock` |
| `sfx/c20/modulo.mp3` | `scan` |
| `sfx/c20/revelacion.mp3` | `reveal` |

## Rutas reservadas (no se buscan)

| Ruta | Motivo | Nota |
|---|---|---|
| `images/acto-2/c09/cast/fio.jpg` | personal | Fio en el ejemplo multiversal de c09. Opcional: solo si el autor decide añadir una foto personal; nunca automáticamente. |
| `images/acto-2/c09/cast/fio-117.jpg` | personal | Variante inventada de Fio (c09). Opcional y personal. |
| `images/acto-5/c18/cast/amenaza.jpg` | incognita | Expediente «?» intencionado (amenaza desconocida): debe seguir siendo una incógnita. No llenar. |
| `models/gema.glb` | descartado | Descartado del inventario activo: no hay GLTFLoader; se conserva la gema procedural de GemField.tsx. |
| `models/guantelete.glb` | descartado | Solo mencionado en un comentario de Gauntlet.tsx; se conserva el guantelete vectorial. |
| `images/acto-1/portada.jpg` | demo | Capítulo de prueba del motor (demo). |
| `images/acto-1/escena.jpg` | demo | Capítulo de prueba del motor (demo). |
| `videos/trailer.mp4` | demo | Capítulo de prueba del motor (demo). |
| `sfx/chasquido.mp3` | demo | Ejemplo en un comentario de src/types/presentation.ts. |

## Notas por capítulo

### c01 · El comienzo de todo

Los ocho retratos (`AssetSlot`) eran los únicos marcadores visibles de la presentación: ahora, sin archivo, se muestra una silueta (sin rutas técnicas). Las fichas de la escena 7 son muy verticales (≈1:2) y Nick Fury es cuadrado: el recorte usa el punto focal del catálogo (rostro en el tercio superior, `50% 25%`).

Recursos (12): `clint-barton`, `hulk`, `natasha-romanoff`, `nick-fury`, `peggy-carter`, `steve-rogers`, `thor`, `tony-stark`, `asgard`, `taller-stark`, `laboratorio-hulk`, `heroica`.

### c02 · Nacen los Avengers

Casi todo es SVG, Canvas y Three.js (Teseracto, portal, Helicarrier, Manhattan, misil, emblemas, cetro). Única excepción: escena 6 («Los Avengers finalmente unidos»), retratos opcionales de los seis originales en sus tarjetas (`images/acto-1/c02/cast/<iron-man|cap|thor|hulk|widow|hawkeye>.jpg` → `tony-stark`, `steve-rogers`, `thor` de 2012, `hulk`, `natasha-romanoff`, `clint-barton`), con velo del color del héroe y degradado oscuro bajo los nombres; sin foto, la tarjeta con el emblema grande.

Recursos (8): `clint-barton`, `hulk`, `natasha-romanoff`, `steve-rogers`, `thor`, `tony-stark`, `torre-stark`, `heroica`.

### c03 · Las Gemas del Infinito

Sin marcadores visibles: cada recurso sustituye o enriquece una versión vectorial que ya funciona.

Retratos de los Guardianes: se muestran al 70 % de opacidad detrás del nombre; conviene que el rostro quede en la mitad superior.

Recursos (20): `drax`, `gamora`, `groot`, `rocket`, `star-lord`, `vormir`, `teseracto`, `cetro-loki`, `eter-londres`, `xandar`, `kamar-taj`, `guantelete-infinito`, `gema-espacio`, `gema-mente`, `gema-realidad`, `gema-poder`, `gema-tiempo`, `gema-alma`, `origen-universo`, `cosmica`.

### c04 · La caída de los Avengers

Sin marcadores visibles: retratos y fotos sustituyen a monogramas vectoriales; los fondos son invisibles si faltan.

Las tarjetas del tablero de Zemo (escena 9) son apaisadas y en blanco y negro: los retratos compartidos se recortan con el punto focal del catálogo para no cortar el rostro.

No necesita videos ni modelos 3D: el aeropuerto, Sokovia, Vision y los emblemas se dibujan en SVG.

Escena 9 («El plan de Zemo»): tarjetas en blanco y negro; la de Viena usa `viena--ciudad` (vista de la ciudad), no `viena` (la sala, reservada al fondo de la escena 8). La carta de Siberia queda boca abajo a propósito hasta la escena 13.

Escena 7 («Una nueva formación»): los seis originales usan la misma carpeta que el plantel (`images/acto-1/c04/heroes/<iron-man|cap|thor|hulk|widow|hawkeye>.jpg`); `thor` y `hulk` son alias solo de esta escena (Thor de 2012 y Hulk clásico). Sin foto: emblema grande.

Recursos (27): `bucky-barnes`, `bucky-barnes--1943`, `bucky-barnes--soldado-invierno`, `clint-barton`, `helmut-zemo`, `hulk`, `james-rhodes`, `natasha-romanoff`, `peter-parker--holland`, `sam-wilson--falcon`, `scott-lang`, `steve-rogers`, `tchaka`, `tchalla`, `ultron`, `thor`, `tony-stark`, `vision`, `wanda-maximoff`, `siberia`, `triskelion`, `viena`, `viena--ciudad`, `sokovia`, `complejo-avengers`, `emocional-perdida`, `amenazante`.

### c05 · Thanos gana

Sin marcadores visibles. Reutiliza recursos del Capítulo 03: el guantelete (`images/acto-1/c03/guantelete.png`), las gemas (`gema-<id>.png`) y la silueta de Vormir (`vormir-silueta.jpg`, escena 7). Si se añaden allí, también aparecen aquí.

El chasquido es silencioso a propósito: no hace falta ningún efecto de sonido.

Recursos (44): `bucky-barnes`, `carol-danvers`, `clint-barton`, `doctor-strange`, `drax`, `gamora`, `groot`, `heimdall`, `hope-van-dyne`, `hulk`, `james-rhodes`, `loki--universo-principal`, `mantis`, `maria-hill`, `natasha-romanoff`, `nebula`, `nick-fury`, `peter-parker--holland`, `rocket`, `sam-wilson--falcon`, `scott-lang`, `star-lord`, `steve-rogers--infinity-war`, `tchalla`, `thanos`, `thor--infinity-war`, `tony-stark`, `valkyrie`, `vision`, `wanda-maximoff`, `wakanda`, `vormir`, `titan`, `sanctum`, `guantelete-infinito`, `gema-espacio`, `gema-mente`, `gema-realidad`, `gema-poder`, `gema-tiempo`, `gema-alma`, `epica`, `emocional-perdida`, `cosmica`.

### c06 · El final de una era

Reutiliza sin cambios los recursos de capítulos anteriores: retratos de `images/acto-1/c05/cast/` (escenas 4, 8, 14, 15, 17), guantelete y gemas de `images/acto-1/c03/` (escenas 3, 14, 19). Aquí solo se listan los **nuevos**. Ningún recurso es imprescindible.

Recursos (43): `bucky-barnes`, `carol-danvers`, `clint-barton`, `doctor-strange`, `drax`, `gamora`, `groot`, `heimdall`, `hope-van-dyne`, `hulk`, `james-rhodes`, `loki--universo-principal`, `mantis`, `maria-hill`, `natasha-romanoff`, `nebula`, `nick-fury`, `peter-parker--holland`, `rocket`, `sam-wilson--falcon`, `scott-lang`, `star-lord`, `steve-rogers--infinity-war`, `tchalla`, `thor--infinity-war`, `tony-stark`, `valkyrie`, `vision`, `wanda-maximoff`, `wakanda`, `vormir`, `guantelete-infinito`, `gema-espacio`, `gema-mente`, `gema-realidad`, `gema-poder`, `gema-tiempo`, `gema-alma`, `avengers-assemble`, `epica`, `emocional-perdida`, `emocional-nostalgia`, `temporal`.

### c07 · El mundo después de Endgame

Todo el capítulo funciona sin archivos: Westview, el Hex, el Darkhold, los trajes y los escudos se dibujan con SVG/CSS/Canvas. Los símbolos de las runas y del Darkhold son **decorativos** (no hay que sustituirlos por páginas reales). Las escenas 13 y 23 están pensadas en silencio.

Recursos (32): `agatha-harkness`, `alexei-shostakov`, `billy-maximoff`, `bruce-banner`, `bucky-barnes`, `clint-barton`, `dreykov`, `helmut-zemo`, `isaiah-bradley`, `john-walker`, `karli-morgenthau`, `kate-bishop`, `kingpin`, `lemar-hoskins`, `melina-vostokoff`, `monica-rambeau`, `mysterio`, `natasha-romanoff`, `peter-parker--holland`, `sam-wilson`, `steve-rogers`, `taskmaster`, `thor--infinity-war`, `tommy-maximoff`, `tony-stark`, `valentina`, `vision`, `vision--blanco`, `wanda-maximoff`, `yelena-belova`, `westview`, `misteriosa`.

### c08 · Entendiendo el multiverso (Loki, temporada 1)

Todo el capítulo funciona sin archivos: la TVA, las puertas temporales, las líneas temporales (Canvas 2D), Lamentis-1, el Vacío, Alioth (partículas Canvas), la Ciudadela y el certificado se dibujan con SVG/CSS/Canvas. El emblema de la TVA es **propio de la presentación** (no es el logotipo oficial) y las siluetas son genéricas. Los objetos del Vacío y la estatua final son **representaciones conceptuales**. Las escenas 13 y 21 están pensadas en silencio.

Recursos (19): `alioth`, `aquel-que-permanece`, `casey`, `hunter-b15`, `loki--caiman`, `loki--clasico`, `loki--fanfarron`, `loki--nino`, `loki--presidente`, `loki--universo-principal`, `loki--variante-2012`, `miss-minutes`, `mobius`, `ravonna-renslayer`, `sylvie`, `tva`, `ciudadela-fin-del-tiempo`, `loki-orientacion-miss-minutes`, `temporal`.

### c09 · Las primeras consecuencias (No Way Home · Multiverse of Madness)

Todo el capítulo funciona sin archivos: portales, círculos místicos (símbolos **decorativos**), el viaje multiversal (Canvas), las incursiones (Three.js), Kamar-Taj, Wundagore y el universo de Sinister Strange se dibujan con SVG/Canvas/WebGL. Las noticias y redes sociales de la escena 1 son **ficticias**. El duelo musical (escena 23) es visual y **sin música**: no se debe usar la banda sonora de la película sin derechos. Las escenas 6 y 27 están pensadas en silencio.

Recursos (29): `america-chavez`, `billy-tommy--838`, `black-bolt--838`, `captain-carter--838`, `charles-xavier--838`, `christine-palmer`, `clea`, `doctor-octopus`, `doctor-strange`, `doctor-strange--838`, `doctor-strange--defensor`, `doctor-strange--siniestro`, `electro`, `green-goblin`, `happy-hogan`, `lizard`, `maria-rambeau--838`, `may-parker`, `mj`, `mordo--838`, `ned-leeds`, `peter-parker--garfield`, `peter-parker--holland`, `peter-parker--maguire`, `reed-richards--838`, `sandman`, `wanda-maximoff--bruja-escarlata`, `wong`, `epica`.

### c10 · Loki, el protector del multiverso (Loki, temporada 2)

Todo el capítulo funciona sin archivos: el deslizamiento temporal, el Telar Temporal (Three.js, con alternativa SVG), el simulador de capacidad, la Ciudadela, la destrucción del Telar y el árbol multiversal (Three.js, con alternativa Canvas 2D) se dibujan en tiempo real. La forma del árbol y los puntos dorados son una **interpretación visual educativa**: no representan universos concretos. Los números del simulador son **ficticios**. Las escenas 13, 23, 25 y 30 están pensadas en silencio.

Recursos (16): `alioth`, `aquel-que-permanece`, `casey`, `dox`, `hunter-b15`, `loki--variante-2012`, `miss-minutes`, `mobius`, `ouroboros`, `ravonna-renslayer`, `sylvie`, `victor-timely`, `arbol-multiversal`, `loki-proposito-glorioso`, `loki-proposito-glorioso--escena`, `temporal`.

### c11 · Otros universos están en peligro (Deadpool & Wolverine · Logan)

Todo el capítulo funciona sin archivos: la interrupción de Deadpool, los expedientes, el TemPad, el Time Ripper (CSS 3D por capas), el simulador de estabilidad temporal (Canvas 2D), el árbol multiversal (Three.js), el Vacío, la base de Cassandra y el desierto de Logan se dibujan en tiempo real. Las máscaras y siluetas son **iconos propios** de la presentación. Los textos de "Deadpool" son **humor original**, no citas de las películas. Los números del simulador son **ficticios** y el mapa del Vacío es **conceptual**. Las escenas 7 y 19 están pensadas en silencio.

Recursos (33): `blade`, `cable`, `cassandra-nova`, `charles-xavier--logan`, `dientes-de-sable`, `domino`, `elektra`, `happy-hogan`, `hunter-b15`, `johnny-storm--evans`, `juggernaut`, `laura--deadpool-wolverine`, `logan--2029`, `paradox`, `peter-wilson`, `pyro`, `remy-lebeau`, `sapo`, `vanessa`, `wade-wilson`, `wolverine--deadpool-wolverine`, `el-vacio`, `logan-tumba`, `deadpool-wolverine-familia`, `deadpool`, `deadpool-2`, `logan`, `deadpool-wolverine`, `deadpool-wolverine-traje-amarillo`, `deadpool-wolverine-entrevista-happy`, `heroica`, `temporal`, `garras`.

### c12 · La nueva generación de Avengers (Shang-Chi · Thor · Quantumania · Brave New World)

Todo el capítulo funciona sin archivos: los diez anillos (Three.js con alternativa 2D), el radar de la señal, Ta Lo, la silueta cósmica de Love, el viaje de escala cuántico, la tormenta de probabilidades, la red de inteligencia, la Isla Celestial, el tablero de la conspiración, la transformación de Red Hulk y Wakanda se dibujan en tiempo real. Las siluetas, el escudo, las alas y la isla son **diseños propios** de la presentación (no los trajes ni los fotogramas reales). Las formaciones de los anillos y la tormenta de probabilidades son **simulaciones educativas**. La escena 9 está pensada en silencio.

Recursos (54): `aquel-que-permanece`, `betty-ross`, `bruce-banner`, `bucky-barnes`, `carol-danvers`, `cassie-lang`, `clint-barton`, `doctor-strange`, `gamora--2014`, `gorr`, `hank-pym`, `hope-van-dyne`, `isaiah-bradley`, `jane-foster`, `janet-van-dyne`, `jennifer-walters`, `joaquin-torres`, `kang`, `katy`, `love`, `natasha-romanoff`, `rocket`, `sam-wilson`, `samuel-sterns`, `scott-lang`, `shang-chi`, `skaar`, `steve-rogers`, `tchalla`, `thaddeus-ross`, `thor--love-and-thunder`, `tony-stark`, `trevor-slattery`, `valkyrie`, `victor-timely`, `wenwu`, `wong`, `xialing`, `wakanda`, `ta-lo`, `isla-celestial`, `shang-chi--poster`, `thor-love-and-thunder`, `guardianes-vol-3`, `quantumania`, `she-hulk`, `brave-new-world`, `shang-chi-escena-creditos`, `quantumania-consejo-de-kangs`, `brave-new-world-advertencia-leader`, `brave-new-world-red-hulk`, `heroica`, `trueno`, `rugido`.

### c13 · Wakanda y Talokan (Black Panther: Wakanda Forever)

Todo el capítulo funciona sin archivos: el mapa holográfico de Wakanda, el océano y el sonar (Canvas 2D), la ciudad submarina de Talokan (Three.js con alternativa 2D), el laboratorio de la hierba, el plano ancestral, el ensamblaje de los trajes de Riri y Shuri y el acuerdo final se dibujan en tiempo real. Mapas, ciudad, trajes y siluetas son **diseños propios** (no ubicaciones ni trajes oficiales). El laboratorio y la debilidad de Namor son **simulaciones educativas** sin cifras. Las escenas 2, 12 y 13 están pensadas en silencio.

Recursos (32): `alexei-shostakov`, `aneka`, `attuma`, `ayo`, `bucky-barnes`, `everett-ross`, `ghost`, `john-walker`, `killmonger`, `mbaku`, `nakia`, `namor`, `namora`, `okoye`, `ramonda`, `riri-williams`, `shuri`, `taskmaster`, `tchalla`, `toussaint`, `valentina`, `yelena-belova`, `wakanda`, `talokan`, `wakanda-forever-funeral`, `vibranium`, `wakanda-forever-escena-creditos`, `wakanda-forever-expedicion`, `wakanda-forever-enfrentamiento-final`, `epica`, `agua`, `compuerta`.

### c14 · Los nuevos Avengers (Thunderbolts*)

Todo el capítulo funciona sin archivos: expedientes clasificados, la instalación, las facetas de Bob (Canvas 2D), Manhattan cubierta de sombras (el mapa del Capítulo 02), las habitaciones del Vacío, la rueda de prensa, la Watchtower, la nave extradimensional y el árbol multiversal se dibujan en tiempo real. Siluetas, traje de Sentry, símbolo «4» y torre son **diseños propios**; los titulares son **ficticios**; la Watchtower es **conceptual**. Las escenas 13, 15 y 17 están pensadas en silencio.

Recursos (14): `alexei-shostakov`, `bob-reynolds`, `bucky-barnes`, `ghost`, `john-walker`, `mel`, `taskmaster`, `valentina`, `yelena-belova`, `thunderbolts-nave-extradimensional`, `thunderbolts-rueda-de-prensa`, `amenazante`, `the-void`, `compuerta`.

### c15 · El universo de los X-Men

Todo el capítulo funciona sin archivos: el árbol multiversal (Three.js), Cerebro (`CerebroScanner`, Canvas 2D), las ondas telepáticas, el campo magnético, los rayos de Cíclope, la transformación de Mystique, el teletransporte de Nightcrawler, las cartas de Gambito, el ave de Phoenix, los Centinelas, el futuro de 2023, la fractura de The Marvels y la realidad retrofuturista se dibujan en tiempo real. El símbolo X, los Centinelas, la Mansión X (distribución **conceptual**), las siluetas y la ciudad retrofuturista son **diseños propios**. Las escenas 5 y 27 empiezan en silencio.

Recursos (32): `bolivar-trask`, `carol-danvers`, `charles-xavier--x-men`, `colossus`, `dar-benn`, `erik-lehnsherr`, `hank-mccoy`, `iceman`, `jean-grey`, `kamala-khan`, `kitty-pryde`, `kurt-wagner`, `laura--logan`, `logan--x-men`, `maria-rambeau--binary`, `monica-rambeau`, `namor`, `raven-darkholme`, `remy-lebeau`, `rogue`, `scott-summers`, `sebastian-shaw`, `storm`, `mansion-x`, `cerebro`, `x-men-2000`, `x2-2003`, `x-men-the-last-stand-2006`, `simbolo-x`, `the-marvels-mitad-creditos`, `heroica`, `phoenix`.

### c16 · Los Cuatro Fantásticos (The Fantastic Four: First Steps)

Todo el capítulo funciona sin archivos: Tierra-828 retrofuturista, el laboratorio elástico de Reed, el campo de fuerza de Sue, el vuelo de Johnny, la transformación de Ben, el Edificio Baxter, H.E.R.B.I.E., las televisiones, la tabla de Silver Surfer, la escala de Galactus, la nave, la red de puentes (`PlanetaryBridgeSimulator`, Canvas 2D), los glifos de Shalla-Bal, la batalla, el nacimiento de Franklin, la escena de mitad de créditos y el mapa de realidades se dibujan en tiempo real. **Galactus, Silver Surfer, Ben, H.E.R.B.I.E., la máscara metálica y la figura de la capa verde son representaciones abstractas propias**, no los diseños de la película: conviene sustituirlas por imágenes oficiales cuando estén disponibles. Los glifos de la escena 21 son símbolos inventados (rotulados como tales). Las escenas 25, 27, 28 y 35 empiezan en silencio.

Recursos (20): `ben-grimm--828`, `doctor-doom--mcu`, `franklin-richards--828`, `galactus`, `herbie`, `johnny-storm--828`, `mole-man`, `reed-richards--828`, `shalla-bal`, `sue-storm--828`, `tierra-828`, `edificio-baxter`, `first-steps-doom-mitad-creditos`, `first-steps-mitad-creditos`, `amenazante`, `retrofuturista`, `doom`, `latido`, `habitacion-ambiente`, `galactus--sonido`.

### c17 · Doctor Doom

Todo el capítulo funciona sin archivos: la máscara, la armadura por capas (`DoomFigure`), el castillo y el paisaje de Latveria, el mapa conceptual, el grimorio, los sellos místicos (glifos inventados), la máquina del experimento, la forja, la plataforma temporal, los Doombots, la ciudad bajo la cúpula, la energía cósmica (Canvas 2D) y las viñetas con trama se dibujan en tiempo real. **La máscara, la armadura, los Doombots y el casco metálico de la escena 21 son diseños originales de la presentación**, no los de los cómics ni los de la película. Las viñetas de la escena 2 y la portada de la escena 13 son marcadores con trama hasta que se añadan imágenes autorizadas. El mapa de Latveria es conceptual (rotulado: no es cartografía oficial). La escena 23 reutiliza el fotograma y el vídeo de mitad de créditos de c16 (`images/acto-4/c16/`, `videos/acto-4/c16/`). Las escenas 1, 18, 23 y 27 empiezan en silencio.

Recursos (22): `cynthia-von-doom--comics`, `doctor-doom--kebbell-2015`, `doctor-doom--mcmahon-2005`, `doctor-doom--mcmahon-2007`, `peggy-carter`, `robert-downey-jr--doom-anuncio`, `valeria-richards--comics`, `werner-von-doom--comics`, `latveria`, `sdcc-2024-anuncio`, `first-steps-doom-mitad-creditos`, `fantastic-four-5-1962`, `fantastic-four-annual-2-1964`, `triumph-and-torment-1989`, `armadura-doom`, `first-steps-mitad-creditos`, `sdcc-2024-anuncio--video`, `misteriosa`, `imperial`, `doom`, `impacto`, `energia-cosmica`.

### c18 · El regreso de Steve Rogers

Todo el capítulo funciona sin archivos: el reloj de época, el grano de película, las fotografías con marco (respaldo sepia), la casa de mediados del siglo XX, la plataforma cuántica, el maletín con las gemas (`GemIcon`), el lago y el banco, Vormir, la silueta de Loki, el árbol multiversal (`MultiverseTree`), la red de universos (`MultiverseCollapseSimulator`, Canvas 2D) y la silueta de Doom con capa blanca se dibujan en tiempo real. **La casa, la plataforma, el traje y las siluetas son representaciones de la presentación**, no fotogramas de las películas. Reutiliza retratos ya inventariados: Steve, Sam y Bruce (`images/acto-3/c12/cast/`), Loki, Mobius, Casey y OB (`images/acto-2/c10/cast/`) y la foto de Peggy de c17 (`images/acto-5/c17/peggy-carter.jpg`). Las escenas 7, 10 y 12 empiezan sin música. **Prioridad alta: el avance oficial «Steve Rogers Will Return» y el material de Avengers Endgame: Encore.**

Recursos (37): `bruce-banner`, `bucky-barnes`, `casey`, `loki--variante-2012`, `mobius`, `ouroboros`, `peggy-carter`, `sam-wilson`, `steve-rogers`, `steve-rogers--peggy-carter`, `vormir`, `steve-rogers-will-return`, `encore-loki`, `encore-tva`, `encore-doom-banner`, `endgame-baile`, `endgame-banco`, `endgame-plataforma`, `avengers-endgame-encore`, `guantelete-infinito`, `gema-espacio`, `gema-mente`, `gema-realidad`, `gema-poder`, `gema-tiempo`, `gema-alma`, `endgame-baile--escena`, `endgame-escudo-sam`, `steve-rogers-will-return--avance`, `avengers-endgame-encore-trailer`, `emocional-nostalgia`, `amenazante`, `doom`, `llamada-puerta`, `reloj`, `tocadiscos`, `proyector`.

### c19 · Secret Wars (cómics de 1984 y 2015)

Todo el capítulo funciona sin archivos: las composiciones de cómic clásico, la presencia del Beyonder, los monolitos de los Beyonders, las moléculas de Owen Reece, los dos planetas de la incursión (`IncursionView`), la red de universos (`MultiverseCollapseSimulator`), el árbol multiversal (`MultiverseTree`), Doom con armadura verde o capa blanca (`DoomFigure`), el planeta Battleworld (`BattleworldExplorer`, Three.js con alternativa SVG), el trono, los martillos del Cuerpo de Thors, las gemas (`GemIcon`) y la reconstrucción (`MultiverseReconstruction`, Canvas 2D) se dibujan en tiempo real. **Son representaciones de la presentación**, no viñetas de los cómics; el mapa de Battleworld es **conceptual**. Las portadas y el arte de los cómics solo deben añadirse como copias autorizadas. Reutiliza los retratos de Namor y la Cábala ya inventariados para c13 (`images/acto-3/c13/cast/`) en la escena 12. La escena 20 no tiene música (silencio controlado por el presentador).

Recursos (44): `beast--comics`, `black-bolt--comics`, `black-panther--comics`, `black-swan--comics`, `corvus-glaive--comics`, `cyclops--comics`, `doctor-doom--comics`, `doctor-strange--comics`, `franklin-richards--comics`, `god-emperor-doom--comics`, `jane-foster--comics`, `maximus--comics`, `miles-morales--comics`, `namor`, `namor--comics`, `owen-reece--comics`, `proxima-midnight--comics`, `reed-richards--comics`, `steve-rogers--comics`, `sue-storm--comics`, `terrax--comics`, `thanos--comics`, `the-maker--comics`, `tony-stark--comics`, `valeria-richards--comics`, `secret-wars-1984-1`, `secret-wars-1984-8`, `secret-wars-2015-reed-vs-doom`, `battleworld-mapa-2015`, `guantelete-infinito`, `gema-espacio`, `gema-mente`, `gema-realidad`, `gema-poder`, `gema-tiempo`, `gema-alma`, `cosmica`, `amenazante`, `imperial`, `retrofuturista`, `doom`, `trueno`, `impacto`, `energia-cosmica`.

### c20 · Estamos listos para Doomsday (informe final)

Todo el capítulo funciona sin archivos: los emblemas son SVG originales (`shared/doomsday/Emblem`), el árbol multiversal (`MultiverseTree`), Cerebro (`CerebroScanner`), las facetas de Bob (`SentryFacets`), la armadura de Doom (`DoomArmorInspector`), el simulador de colapso, Battleworld, la reconstrucción, el certificado (Canvas 2D, exportable a PNG) y la cuenta regresiva se generan en tiempo real. **No se descargó ningún recurso.** Los retratos del archivo de personajes reutilizan las carpetas de reparto ya inventariadas (`images/acto-1/…`, `acto-2/…`, `acto-3/c12|c13/cast/`, `acto-4/c15|c16/…`, etc.; sin archivo se muestran iniciales). Los fotogramas de Encore de la escena 17 reutilizan los de c18 (`encore-loki.jpg`, `encore-tva.jpg`, `encore-doom-banner.jpg` en `images/acto-5/c18/`). Los avances sin copia local se abren bajo demanda en YouTube (`youtube-nocookie`), nunca automáticamente; los exclusivos de eventos o de cines no tienen vídeo público. El texto de la escena 31 se edita en `src/data/carta.ts`.

Recursos (64): `alexei-shostakov`, `attuma`, `ben-grimm--828`, `bob-reynolds`, `bruce-banner`, `bucky-barnes`, `casey`, `cassie-lang`, `charles-xavier--x-men`, `doctor-doom--mcu`, `doctor-strange`, `erik-lehnsherr`, `franklin-richards--828`, `ghost`, `hank-mccoy`, `joaquin-torres`, `john-walker`, `johnny-storm--828`, `kurt-wagner`, `loki--variante-2012`, `mbaku`, `mobius`, `monica-rambeau`, `namor`, `namora`, `ouroboros`, `peggy-carter`, `peter-parker--holland`, `raven-darkholme`, `reed-richards--828`, `remy-lebeau`, `sam-wilson`, `scott-lang`, `scott-summers`, `shang-chi`, `shuri`, `steve-rogers`, `sue-storm--828`, `thor--love-and-thunder`, `wolverine--deadpool-wolverine`, `yelena-belova`, `steve-rogers-will-return`, `encore-loki`, `encore-tva`, `encore-doom-banner`, `avance-official-trailer`, `avance-special-look`, `avance-the-return`, `avance-final-trailer`, `avance-sdcc-2026`, `avance-encore-look`, `avengers-doomsday-final`, `doomsday-apertura`, `steve-rogers-will-return--avance`, `avengers-doomsday-final-trailer`, `avengers-doomsday-official-trailer`, `avengers-doomsday-special-look`, `avengers-doomsday-the-return`, `avengers-doomsday-sdcc-2026`, `avengers-doomsday-encore-look`, `epica`, `emocional-nostalgia`, `amenazante`, `doom`.
