/* ═══════════════════════════════════════════════════════════════
   Navegación accesible desde las escenas (menús finales, galerías
   de logros…). El PresentationEngine activo registra sus acciones;
   sin motor montado, las llamadas no hacen nada.
   ═══════════════════════════════════════════════════════════════ */

export interface SceneNavigator {
  /** Ir a una escena del capítulo actual (`revealAll` = mostrar su estado final). */
  goToScene: (index: number, revealAll?: boolean) => void
  /** Abrir otro capítulo (sin perder el progreso guardado). */
  openChapter: (chapterId: string, scene?: number) => void
  /** Volver al menú principal. */
  exit: () => void
}

let current: SceneNavigator | null = null

export function registerNavigator(n: SceneNavigator): () => void {
  current = n
  return () => {
    if (current === n) current = null
  }
}

export const nav: SceneNavigator = {
  goToScene: (i, revealAll) => current?.goToScene(i, revealAll),
  openChapter: (id, scene) => current?.openChapter(id, scene),
  exit: () => current?.exit(),
}
