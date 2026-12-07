# Inventario de recursos · Acto I · Capítulo 02 — Nacen los Avengers

Este capítulo **no necesita ningún archivo**: todas las escenas se dibujan con SVG, Canvas 2D y Three.js (Teseracto, portal, Helicarrier, mapa de Manhattan, misil, emblemas de los héroes, cetro). No hay marcadores provisionales visibles.

Todas las rutas son relativas a `public/assets/`.

## Audio opcional

| Archivo | Uso | Notas |
|---|---|---|
| `music/acto-1/c02-tema.mp3` | Música de fondo de todo el capítulo | En bucle. Sin archivo suena el ambiente sintetizado. |

Efectos con versión sintetizada ya funcionando (se pueden sustituir en `src/data/audio.ts`):

| Clave | Dónde suena |
|---|---|
| `alarm` (nueva) | Alerta de seguridad (escena 1), lanzamiento del misil (escena 5), ataque al Helicarrier (escena 3) |
| `thunder` | Apertura del portal, rayos de Thor, revelación de Thanos |
| `impact` | Teseracto robado, intercepción del misil, "Los Avengers", rango final |
| `unlock` | Reclutamientos, logro desbloqueado, insignias del informe |
| `scan` / `boot` / `whoosh` / `reveal` / `select` / `hover` / `correct` / `wrong` | Interfaz, transiciones y cuestionario |

## Checklist rápido

- [ ] 1 tema musical (opcional)
- [ ] Sustituir efectos sintetizados por archivos propios (opcional)
