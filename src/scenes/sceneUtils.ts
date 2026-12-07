import type { Block, Chapter, Scene } from '../types/presentation'

export const blockStep = (b: Block) => b.step ?? 0

/** Último paso que ocupa un bloque (los componentes pueden consumir varios). */
const lastStep = (b: Block) => blockStep(b) + (b.type === 'component' ? Math.max(1, b.steps ?? 1) - 1 : 0)

/** Número de pasos de revelación de una escena. */
export function sceneStepCount(scene: Scene): number {
  return scene.blocks.reduce((max, b) => Math.max(max, lastStep(b)), 0) + 1
}

/** Etiqueta legible de una escena para el índice y el HUD. */
export function sceneLabel(scene: Scene, i: number): string {
  if (scene.label) return scene.label
  const title = scene.blocks.find((b) => b.type === 'title')
  return title?.type === 'title' ? title.text : `Escena ${i + 1}`
}

/**
 * Música vigente en una escena: la última que define alguna escena hasta ella
 * (o la del capítulo). Así suena lo mismo al avanzar, retroceder, saltar o
 * reanudar. `null` = silencio narrativo; `'chapter'` = ambiente sintetizado.
 */
export function musicAt(chapter: Chapter, index: number): string | null {
  return musicSceneAt(chapter, index).music
}

/** Como `musicAt`, con el nivel (`musicLevel`) de la escena que define la música. */
export function musicSceneAt(chapter: Chapter, index: number): { music: string | null; level: number } {
  for (let i = Math.min(index, chapter.scenes.length - 1); i >= 0; i--) {
    const s = chapter.scenes[i]
    if (s.music !== undefined) return { music: s.music, level: s.musicLevel ?? 1 }
  }
  return { music: chapter.music ?? 'chapter', level: 1 }
}
