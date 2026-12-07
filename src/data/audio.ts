import type { SfxName } from '../types/presentation'
import { DEFAULT_AUDIO } from './assetLibrary'

/* ═══════════════════════════════════════════════════════════════
   Biblioteca de audio global.
   Las rutas por defecto apuntan a la biblioteca compartida
   (public/assets/shared/music y shared/sfx; ver src/data/assetLibrary.ts).
   Mientras el archivo no exista, hasAsset() lo detecta y el motor usa
   sonidos sintetizados con Web Audio: nunca se pide un archivo ausente.

   Para usar otro archivo, escribe aquí su ruta relativa a public/assets.
   `null` = siempre sintetizado.
   ═══════════════════════════════════════════════════════════════ */

export const AUDIO_LIBRARY: {
  music: Record<'intro' | 'menu' | 'chapter', string | null>
  sfx: Record<SfxName, string | null>
} = {
  music: {
    intro: DEFAULT_AUDIO.music.intro,
    menu: DEFAULT_AUDIO.music.menu,
    /** Capítulos sin música propia: dron sintetizado. */
    chapter: null,
  },
  sfx: { ...DEFAULT_AUDIO.sfx },
}
