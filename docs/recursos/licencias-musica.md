# Música ambiental (lote 08) · origen y licencias

> Registro de los archivos originales entregados por el autor el 04/12/2026 (`recursos-pendientes/LOTE-08/`, fuera de Git). Los MP3 **no traían etiquetas ni archivos de licencia**: la fuente y la licencia de cada pista están **pendientes de que el autor las indique**. Requisito del catálogo: licencia libre o adquirida, nunca bandas sonoras de las películas.

| N.º | Archivo original | Pista del catálogo | Duración original | Formato original | MD5 del original | Fuente | Licencia |
|---|---|---|---|---|---|---|---|
| 01 | `1.mp3` | `heroica.mp3` | 2:44 | MP3 256 kbps · 48.0 kHz | `6e28f24a40fa5ab6872e0518c220784d` | _pendiente_ | _pendiente_ |
| 02 | `2.mp3` | `epica.mp3` | 1:49 | MP3 256 kbps · 44.1 kHz | `c3ff0b671f53743d672137d49648eb08` | _pendiente_ | _pendiente_ |
| 03 | `3.mp3` | `emocional-perdida.mp3` | 2:40 | MP3 256 kbps · 44.1 kHz | `6bec6b3fb61c4d50037811f2c5c0ed1d` | _pendiente_ | _pendiente_ |
| 04 | `4.mp3` | `emocional-nostalgia.mp3` | 2:08 | MP3 256 kbps · 44.1 kHz | `e6107c20861e0a3a3d69023c5bba57b4` | _pendiente_ | _pendiente_ |
| 05 | `5.mp3` | `misteriosa.mp3` | 1:54 | MP3 256 kbps · 44.1 kHz | `1b43e48c1ffd26dcf81a813a95e2a201` | _pendiente_ | _pendiente_ |
| 06 | `6.mp3` | `temporal.mp3` | 1:26 | MP3 256 kbps · 44.1 kHz | `255fd7aedf0e5bd5204526ef8885aa47` | _pendiente_ | _pendiente_ |
| 07 | `7.mp3` | `cosmica.mp3` | 2:12 | MP3 256 kbps · 48.0 kHz | `07d822a3faab73f2c34647b66220e0a7` | _pendiente_ | _pendiente_ |
| 08 | `8.mp3` | `amenazante.mp3` | 2:34 | MP3 256 kbps · 44.1 kHz | `204183b91a660c0ee39236695b4d5726` | _pendiente_ | _pendiente_ |
| 09 | `9.mp3` | `imperial.mp3` | 2:29 | MP3 256 kbps · 44.1 kHz | `bf79e36feefd602cca458977416c229e` | _pendiente_ | _pendiente_ |
| 10 | `10.mp3` | `retrofuturista.mp3` | 2:51 | MP3 256 kbps · 48.0 kHz | `01faea37dbbf5d6732e07b8605e6303d` | _pendiente_ | _pendiente_ |

**Procesamiento** (`public/assets/shared/music/`): recorte de silencios iniciales/finales (−50 dB), normalización lineal a −18 LUFS integrados con pico real ≤ −1 dBTP (ffmpeg `loudnorm`, dos pasadas, `linear=true`), MP3 256 kbps CBR a la frecuencia original, sin metadatos salvo el título. Los originales se conservan sin cambios.
