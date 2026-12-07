import { createStore } from '../../../lib/createStore'
import { readJSON, writeJSON } from '../../../lib/storage'

/* ═══════════════════════════════════════════════════════════════
   OfficialTrailerGallery · avances oficiales VERIFICADOS (03/12/2026).
   No se descarga ni se redistribuye nada: cada avance se reproduce
   desde una copia local autorizada (videos/acto-5/c20/<file>.mp4,
   ver ASSETS.md) o se abre en su enlace oficial.
   «observed» solo recoge lo que describe una fuente oficial o una
   descripción publicada; sin inspección del vídeo queda pendiente.
   ═══════════════════════════════════════════════════════════════ */

export interface Trailer {
  id: string
  title: string
  /** Fecha verificada o «pendiente de verificar». */
  date: string
  source: string
  /** Vídeo público en YouTube (id), si existe y está verificado. */
  youtube?: string
  /** Copia local autorizada (sin archivo → enlace oficial). */
  file: string
  description: string
  observed: string[]
  /** Exclusivo de un evento o de cines: no hay vídeo público. */
  exclusive?: boolean
  color: string
}

export const TRAILER_DIR = 'videos/acto-5/c20'
export const TRAILER_THUMBS = 'images/acto-5/c20/avances'

export const TRAILERS: Trailer[] = [
  {
    id: 'steve-return',
    title: 'Steve Rogers Will Return | Avengers: Doomsday in Theaters December 18, 2026',
    date: 'Diciembre de 2025 (descrito por ABC7 el 23/12/2025)',
    source: 'Marvel Entertainment · YouTube (título verificado por oEmbed)',
    youtube: 'UiMg566PREA',
    file: 'steve-rogers-will-return',
    description: 'Avance que anuncia el regreso de Steve Rogers. Es el mismo vídeo del Capítulo 18.',
    observed: ['Según ABC7: una moto, una casa, el casco, una puerta, el traje del Capitán América y un bebé. Sin diálogos.'],
    color: '#4A7AE8',
  },
  {
    id: 'sdcc-2026',
    title: 'Adelanto exclusivo de Comic-Con 2026 (Hall H)',
    date: '25/07/2026',
    source: 'The Walt Disney Company · «Marvel Studios Stuns San Diego Comic-Con…»',
    file: 'sdcc-2026',
    description: 'Disney menciona «an exclusive in-room look» para los asistentes del panel. No se publicó en línea.',
    observed: ['Disney no describe su contenido.'],
    exclusive: true,
    color: '#F2B53A',
  },
  {
    id: 'official-trailer',
    title: 'Avengers: Doomsday | Official Trailer',
    date: 'Pendiente de verificar (el guion del autor indica 20/07/2026)',
    source: 'Ficha oficial movies.disney.com (vídeo de 2:25)',
    file: 'official-trailer',
    description: 'Tráiler oficial listado en la ficha de Disney. Su fecha no aparece en las fuentes consultadas.',
    observed: ['Pendiente de análisis: el vídeo no se pudo inspeccionar.'],
    color: '#2FBF6A',
  },
  {
    id: 'special-look',
    title: 'Avengers: Doomsday | Special Look',
    date: 'D23 2026 (según la guía de Disney+; día exacto pendiente)',
    source: 'Guía oficial de Disney+ (revisada el 01/12/2026) · ficha movies.disney.com (vídeo de 2:09)',
    file: 'special-look',
    description: 'La guía de Disney+ menciona un «special look» publicado durante D23: The Ultimate Disney Fan Event 2026.',
    observed: ['Pendiente de análisis: el vídeo no se pudo inspeccionar.'],
    color: '#C8D2E0',
  },
  {
    id: 'encore-look',
    title: 'Adelanto ampliado exclusivo en Avengers: Endgame – Encore',
    date: 'Semana del estreno de Encore (artículo del 29/09/2026)',
    source: 'The Walt Disney Company · «Russo Brothers… Endgame – Encore… Doomsday»',
    file: 'encore-look',
    description: 'Un «exclusive extended look» de Doomsday proyectado con el reestreno de Endgame.',
    observed: ['Loki llama a la puerta de Steve y Peggy.', 'Doom recoge a Bruce Banner por razones desconocidas.', 'Mobius, Casey y OB ven colapsar el multiverso por incursiones simultáneas.'],
    exclusive: true,
    color: '#FF8A2A',
  },
  {
    id: 'the-return',
    title: 'Avengers: Doomsday | The Return',
    date: 'Pendiente de verificar',
    source: 'Ficha oficial movies.disney.com (vídeo de 1:30)',
    file: 'the-return',
    description: 'Vídeo listado en la ficha oficial. Su fecha y su contenido no aparecen en las fuentes consultadas.',
    observed: ['Pendiente de análisis.'],
    color: '#9FB8FF',
  },
  {
    id: 'final-trailer',
    title: 'Avengers: Doomsday | Final Trailer',
    date: '23/11/2026',
    source: 'Disney UK Press (23/11/2026) · Marvel Entertainment · YouTube',
    youtube: 'hGaXQ8L_Z28',
    file: 'final-trailer',
    description: 'Disney: «The final trailer… has arrived, offering a thrilling new look». Publicado junto al póster final de la máscara de Doom.',
    observed: ['Pendiente de análisis: el vídeo no se pudo inspeccionar.', 'Imágenes oficiales del comunicado: póster de la máscara de Doom y un fotograma de Doom atacando.'],
    color: '#2FBF6A',
  },
]

/** Avances que pidió el guion y que no se pudieron verificar (no se muestran como reales). */
export const TRAILERS_UNVERIFIED = ['Avance centrado en Thor', 'Avance centrado en los X-Men', 'Avance de Wakanda y los Cuatro Fantásticos']

export const FINAL_TRAILER = TRAILERS.find((t) => t.id === 'final-trailer')!

/* Preferencia de Fio: evitar material promocional (LocalStorage doomsday:trailers). */
export interface TrailerPrefs {
  off: boolean
  seen: string[]
}
const EMPTY: TrailerPrefs = { off: false, seen: [] }
export const trailerPrefs = createStore<TrailerPrefs>({ ...EMPTY, ...readJSON<Partial<TrailerPrefs>>('trailers', EMPTY) })
trailerPrefs.subscribe(() => writeJSON('trailers', trailerPrefs.get()))
export const setTrailersOff = (off: boolean) => trailerPrefs.set({ off })
export const seeTrailer = (id: string) => {
  const s = trailerPrefs.get().seen
  if (!s.includes(id)) trailerPrefs.set({ seen: [...s, id] })
}
