# Inventario de recursos · Acto I · Capítulo 01 — El comienzo de todo

El capítulo ya funciona completo sin ningún archivo. Cada recurso de esta lista **mejora** una escena: en cuanto copies el archivo con la ruta exacta indicada, la app lo detecta (manifiesto automático) y sustituye el marcador provisional. No hace falta tocar código.

Todas las rutas son relativas a `public/assets/`.

## Imágenes con marcador visible (prioridad alta)

Hoy aparece un recuadro rayado con el texto "pendiente" en su lugar.

| Archivo | Escena | Formato recomendado | Contenido |
|---|---|---|---|
| `images/acto-1/c01/peggy-carter.jpg` | 3 · Capitán América (hito "Peggy Carter") | Vertical 3:4, ~900×1200 | Retrato de Peggy Carter |
| `images/acto-1/c01/nick-fury.jpg` | 7 · Iniciativa Avengers (cabecera) | Cuadrado 1:1, ~600×600 | Retrato de Nick Fury |
| `images/acto-1/c01/expediente-iron-man.jpg` | 7 · ficha | Vertical alta ~1:2, ~700×1400 | Tony Stark / Iron Man |
| `images/acto-1/c01/expediente-capitan-america.jpg` | 7 · ficha | Vertical alta ~1:2, ~700×1400 | Steve Rogers / Capitán América |
| `images/acto-1/c01/expediente-thor.jpg` | 7 · ficha | Vertical alta ~1:2, ~700×1400 | Thor |
| `images/acto-1/c01/expediente-hulk.jpg` | 7 · ficha | Vertical alta ~1:2, ~700×1400 | Bruce Banner / Hulk |
| `images/acto-1/c01/expediente-black-widow.jpg` | 7 · ficha | Vertical alta ~1:2, ~700×1400 | Natasha Romanoff |
| `images/acto-1/c01/expediente-hawkeye.jpg` | 7 · ficha | Vertical alta ~1:2, ~700×1400 | Clint Barton |

Las fichas recortan la imagen al centro (`object-cover`): conviene que el rostro quede en el tercio superior-central.

## Fondos opcionales (invisibles si faltan)

Si no existen, la escena usa solo la atmósfera 3D. Si existen, se muestran oscurecidos detrás del contenido.

| Archivo | Escena | Formato | Sugerencia |
|---|---|---|---|
| `images/acto-1/c01/iron-man-fondo.jpg` | 2 · Iron Man | 16:9, 1920×1080 | Taller / armadura, tonos oscuros |
| `images/acto-1/c01/hulk-fondo.jpg` | 4 · Hulk | 16:9, 1920×1080 | Laboratorio o silueta verde |
| `images/acto-1/c01/asgard-fondo.jpg` | 5 · Thor y Loki | 16:9, 1920×1080 | Asgard / cosmos |

## Audio opcional

| Archivo | Uso | Notas |
|---|---|---|
| `music/acto-1/c01-tema.mp3` | Música de fondo de todo el capítulo | En bucle. Sin archivo suena el ambiente sintetizado. |

Efectos con versión sintetizada ya funcionando (se pueden sustituir en `src/data/audio.ts`, p. ej. `thunder: 'sfx/trueno.mp3'`):

| Clave | Dónde suena |
|---|---|
| `boot` | Arranque del HUD de Iron Man, inicio de la evaluación |
| `scan` | Cada registro del HUD, carga del medidor gamma |
| `impact` | "I AM IRON MAN", Hulk al 100 %, misión completada |
| `thunder` | Destierro de Thor, Hulk al 100 %, "Una amenaza" |
| `unlock` | Desbloqueo de expedientes de S.H.I.E.L.D. |
| `whoosh` / `reveal` / `correct` / `wrong` | Transiciones y cuestionario |

## Checklist rápido

- [ ] 2 retratos (Peggy, Nick Fury)
- [ ] 6 fotos de expediente
- [ ] 3 fondos (opcionales)
- [ ] 1 tema musical (opcional)
