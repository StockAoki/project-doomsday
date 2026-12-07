# Efectos de sonido (lote 09) · origen y licencias

> Registro de los archivos originales entregados por el autor el 04/12/2026 (`recursos-pendientes/LOTE-09/`, fuera de Git; se conservan sin cambios). Los MP3 **no traían etiquetas ni archivos de licencia**: la fuente y la licencia de cada efecto están **pendientes de que el autor las indique**. Requisito del catálogo: CC0, CC-BY (con atribución) o licencia adquirida; nunca audio extraído de las películas.

| N.º | Archivo original | Efecto del catálogo | Duración original | Formato original | MD5 del original | Fuente | Licencia |
|---|---|---|---|---|---|---|---|
| 01 | `doom.mp3` | `doom.mp3` | 8,36 s | MP3 256 kbps · 44,1 kHz · estéreo | `88d7891701313fefccced95ed55d726b` | _pendiente_ | _pendiente_ |
| 02 | `llamada-puerta.mp3` | `llamada-puerta.mp3` | 2,06 s | MP3 256 kbps · 44,1 kHz · estéreo | `9bb405a446ac50368ad1e4ff987dcc8f` | _pendiente_ | _pendiente_ |
| 03 | `garras.mp3` | `garras.mp3` | 1,75 s | MP3 160 kbps · 24 kHz · estéreo | `489932bb088cffe47165e3459795517d` | _pendiente_ | _pendiente_ |
| 04 | `reloj.mp3` | `reloj.mp3` | 8,10 s | MP3 256 kbps · 44,1 kHz · estéreo | `0525cbbeed6f0143feb4f42d0ed04696` | _pendiente_ | _pendiente_ |
| 05 | `tocadiscos.mp3` | `tocadiscos.mp3` | 9,82 s | MP3 160 kbps · 24 kHz · estéreo | `5fa10fa9dd347b23a06bec18f6b90f37` | _pendiente_ | _pendiente_ |
| 06 | `latido.mp3` | `latido.mp3` | 6,84 s | MP3 256 kbps · 48 kHz · estéreo | `579400547f591f65da4963f1653062a8` | _pendiente_ | _pendiente_ |

**Procesamiento** (`public/assets/shared/sfx/`, ffmpeg): recorte de silencios en los extremos (−50 dB) con un fundido corto donde se corta, ganancia **lineal** hasta un objetivo por tipo de efecto, pico real ≤ −1 dBTP, MP3 CBR a la frecuencia original y sin metadatos.

| Efecto | Recorte | Ganancia | Resultado | Tamaño |
|---|---|---|---|---|
| `doom` | cola de silencio (8,36 → 7,10 s, fundido 0,25 s) | −4,0 dB | −16,3 LUFS · pico −4,8 dBTP · 192 kbps | 168 KB |
| `llamada-puerta` | cola (2,06 → 1,86 s, fundido 0,06 s) | −1,6 dB (el original saturaba: +0,1 dBFS) | −16,5 LUFS · −2,1 dBTP · 160 kbps | 38 KB |
| `garras` | — | +6,6 dB | −17,0 LUFS · −1,8 dBTP · 160 kbps | 36 KB |
| `reloj` | — (el silencio final mantiene el ritmo de un tic por segundo) | −1,0 dB | −22,4 LUFS · −1,6 dBTP · 160 kbps | 159 KB |
| `tocadiscos` | fundido final 0,3 s | +10,6 dB + limitador (−1,5 dB) sobre los chasquidos | −29,1 LUFS · −1,2 dBTP · 160 kbps | 193 KB |
| `latido` | silencio inicial (0,34 s) para que el primer latido coincida con la animación | +2,2 dB | −18,4 LUFS · −3,0 dBTP · 160 kbps | 128 KB |

**Niveles:** la música suena a 0,7 de pistas a −18 LUFS (≈ −21 LUFS efectivos). Los golpes (Doom, puerta, garras) quedan ≈ 4–5 dB por encima; el latido, a la par; el tictac y el vinilo, por debajo, como fondo. Los efectos se reproducen a volumen 1 (`SFX_LEVEL` en `engine/audio.ts`).

**Respaldo:** si un archivo falta o no carga, suena el efecto sintetizado indicado en el catálogo (thunder, impact, scan o reveal); no se ha eliminado ninguno.
