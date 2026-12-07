import type { ComponentType } from 'react'

/* ═══════════════════════════════════════════════════════════════
   Modelo de datos de PROJECT DOOMSDAY
   Un ACTO agrupa CAPÍTULOS; un capítulo es una lista de ESCENAS;
   una escena es una lista de BLOQUES que se revelan por PASOS.
   ═══════════════════════════════════════════════════════════════ */

export type ActId = 'infinito' | 'multiverso' | 'nueva-generacion' | 'mas-alla' | 'doomsday'

/** Modos de la atmósfera 3D (partículas + niebla). */
export type AtmosphereMode = 'embers' | 'tva' | 'electric' | 'cosmic' | 'doom'

export interface ActPalette {
  /** Color dominante del acto. */
  primary: string
  /** Color profundo de apoyo. */
  secondary: string
  /** Color de acento (tipografía destacada, líneas HUD). */
  accent: string
  /** Color de la iluminación / resplandor. */
  glow: string
  /** Fondo más oscuro. */
  base: string
}

export interface ChapterMeta {
  /** Identificador único. Debe coincidir con el nombre del archivo `<id>.chapter.ts`. */
  id: string
  /** Número global (1–20). 0 = prólogo/demostración. */
  number: number
  title: string
  subtitle?: string
}

export interface ActDefinition {
  id: ActId
  numeral: string
  title: string
  tagline: string
  palette: ActPalette
  atmosphere: AtmosphereMode
  chapters: ChapterMeta[]
}

/* ───────────────────────── Bloques ───────────────────────── */

export type BlockAnimation =
  | 'fade'
  | 'rise'
  | 'mask'
  | 'blur'
  | 'scale'
  | 'slide-left'
  | 'slide-right'
  | 'glitch'

/** Zona de la composición donde se coloca el bloque. */
export type BlockArea = 'main' | 'aside'

interface BlockBase {
  /** Paso en el que aparece (0 = al entrar a la escena). Cada barra espaciadora revela el siguiente paso. */
  step?: number
  animation?: BlockAnimation
  /** Retraso adicional en segundos dentro de su paso. */
  delay?: number
  area?: BlockArea
  /** Clases Tailwind extra para ajustes puntuales. */
  className?: string
}

export interface KickerBlock extends BlockBase {
  type: 'kicker'
  text: string
}

export interface TitleBlock extends BlockBase {
  type: 'title'
  text: string
  size?: 'xl' | 'lg' | 'md'
  /** Usa el acabado metálico del acto. */
  metallic?: boolean
  /** Tipografía: 'display' (impacto) o 'regal' (inscripción). */
  font?: 'display' | 'regal'
}

export interface TextBlock extends BlockBase {
  type: 'text'
  text: string
  size?: 'lg' | 'md' | 'sm'
}

export interface QuoteBlock extends BlockBase {
  type: 'quote'
  text: string
  author?: string
}

export interface ListBlock extends BlockBase {
  type: 'list'
  items: string[]
}

export interface StatBlock extends BlockBase {
  type: 'stat'
  value: string
  label: string
}

export interface TimelineBlock extends BlockBase {
  type: 'timeline'
  items: { label: string; detail?: string }[]
}

export interface ImageBlock extends BlockBase {
  type: 'image'
  /** Ruta dentro de public/assets, p. ej. 'images/acto-1/escena.jpg'. Sin `src` se muestra un marcador. */
  src?: string
  alt: string
  caption?: string
  fit?: 'cover' | 'contain'
}

export interface VideoBlock extends BlockBase {
  type: 'video'
  /** Ruta dentro de public/assets, p. ej. 'videos/trailer.mp4'. */
  src?: string
  poster?: string
  caption?: string
  loop?: boolean
  muted?: boolean
  /** Reproduce automáticamente al revelarse (por defecto true). */
  autoplay?: boolean
}

export interface AudioBlock extends BlockBase {
  type: 'audio'
  /** Ruta dentro de public/assets, p. ej. 'sfx/chasquido.mp3'. */
  src?: string
  /** Efecto sintetizado de respaldo si no hay archivo. */
  fallback?: SfxName
  /** Etiqueta visible (opcional). Si se omite, el bloque es invisible. */
  label?: string
}

export interface QuizBlock extends BlockBase {
  type: 'quiz'
  /** Id estable para guardar la respuesta. */
  id: string
  question: string
  options: string[]
  /** Índice de la respuesta correcta. */
  answer: number
  explanation?: string
}

export interface DividerBlock extends BlockBase {
  type: 'divider'
}

/** Props que recibe todo componente de escena personalizado. */
export interface SceneComponentProps {
  /**
   * Paso local del componente: 0 cuando el bloque aparece, y sube con cada
   * barra espaciadora hasta `steps - 1`. Negativo mientras el bloque no ha aparecido.
   */
  step: number
  /** El bloque ya fue revelado. */
  active: boolean
}

/**
 * Componente interactivo a medida (HUD, 3D, medidores…).
 * Los capítulos lo importan directamente: `{ type: 'component', component: MiEscena, steps: 4 }`.
 */
export interface ComponentBlock extends BlockBase {
  type: 'component'
  component: ComponentType<SceneComponentProps>
  /** Cuántos pasos de revelación consume el componente (por defecto 1). */
  steps?: number
}

export type Block =
  | KickerBlock
  | TitleBlock
  | TextBlock
  | QuoteBlock
  | ListBlock
  | StatBlock
  | TimelineBlock
  | ImageBlock
  | VideoBlock
  | AudioBlock
  | QuizBlock
  | DividerBlock
  | ComponentBlock

/* ───────────────────────── Escenas ───────────────────────── */

export type SceneLayout =
  /** Gran título centrado. */
  | 'title'
  /** Columna central. */
  | 'center'
  /** Texto (main) a la izquierda, multimedia (aside) a la derecha. */
  | 'split'
  /** Multimedia (aside) a la izquierda, texto (main) a la derecha. */
  | 'split-reverse'
  /** Multimedia a pantalla completa con texto superpuesto abajo a la izquierda. */
  | 'media'
  /** Lienzo libre: cada bloque ocupa todo el escenario (para componentes a medida). */
  | 'free'

export type SceneTransition = 'fade' | 'zoom' | 'slide' | 'flash'

export interface SceneBackground {
  /** Ruta dentro de public/assets. */
  image?: string
  video?: string
  /** Oscurecimiento 0–1 (por defecto 0.6). */
  dim?: number
  position?: string
}

/** Ajustes de atmósfera propios de una escena (se mezclan con los del acto). */
export interface SceneAtmosphere {
  mode?: AtmosphereMode
  palette?: Partial<ActPalette>
  /** 0 = negro, 1 = plena. */
  intensity?: number
  fog?: number
  /** Energía extra 0–1: acelera y agranda partículas, intensifica la luz. */
  energy?: number
}

export interface Scene {
  id: string
  layout?: SceneLayout
  /** Título corto para el índice de escenas. */
  label?: string
  background?: SceneBackground
  blocks: Block[]
  /** Notas del presentador (tecla N). */
  notes?: string
  /** Música de la escena (ruta en public/assets o clave de AUDIO_LIBRARY.music). `null` = silencio. */
  music?: string | null
  /**
   * Nivel de esa música respecto al normal (0–1; por defecto 1). Solo cuenta en
   * la escena que declara `music`; las siguientes que la heredan lo conservan.
   * Cambiarlo sin cambiar de pista hace un fundido, sin reiniciarla.
   */
  musicLevel?: number
  enterSfx?: SfxName
  transition?: SceneTransition
  atmosphere?: SceneAtmosphere
  /** `minimal`: el HUD no aparece al mover el ratón (solo en pausa). Para escenas íntimas. */
  chrome?: 'minimal'
}

export interface Chapter {
  id: string
  title: string
  subtitle?: string
  /** Música de fondo del capítulo (ruta en public/assets). Sin archivo → ambiente sintetizado. */
  music?: string
  scenes: Scene[]
}

/** Efectos de sonido disponibles (con respaldo sintetizado). */
export type SfxName =
  | 'hover'
  | 'select'
  | 'whoosh'
  | 'impact'
  | 'reveal'
  | 'correct'
  | 'wrong'
  | 'boot'
  | 'thunder'
  | 'scan'
  | 'unlock'
  | 'alarm'
