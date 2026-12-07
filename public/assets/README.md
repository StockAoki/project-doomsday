# Recursos multimedia

**Esta carpeta se sube a Git y se publica en GitHub Pages** (decisión del autor, 07/12/2026; ver `docs/despliegue.md`). Los originales sin procesar van en `recursos-pendientes/`, que nunca se sube. Mantén cada archivo por debajo de 50 MB.

## Biblioteca compartida (lo habitual)

Copia cada archivo con su **nombre exacto** en `shared/<tipo>/`. Aparece solo en todas las escenas que lo usan. La lista completa está en `ASSET_ACQUISITION.md` (núcleo) y `ASSETS.md` (catálogo), generadas desde `src/data/assetLibrary.ts`.

| Carpeta | Contenido |
|---|---|
| `shared/characters/` | retratos 3:4 (`<personaje>[--<versión>].jpg`) |
| `shared/locations/` | escenarios 16:9 |
| `shared/stills/` | fotogramas de revelaciones 16:9 |
| `shared/posters/` | pósteres 2:3 |
| `shared/comics/` | portadas y viñetas autorizadas |
| `shared/objects/` | objetos con transparencia (PNG) |
| `shared/music/` | las 10 atmósferas |
| `shared/sfx/` | efectos |
| `shared/videos/clips/` | escenas autorizadas |
| `shared/videos/trailers/` | avances (opcional: hay reproductor oficial de YouTube) |

Se admite otra extensión de la misma familia (`.jpg`/`.png`/`.webp`, `.mp3`/`.ogg`, `.mp4`/`.webm`).

## Rutas originales (anulaciones)

`images/`, `videos/`, `music/`, `sfx/` y `models/` conservan las rutas de cada capítulo. Un archivo ahí tiene prioridad sobre el compartido solo para esa ruta. Después de añadir archivos: `npm run assets:report`.
