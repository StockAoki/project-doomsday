export function isFullscreen(): boolean {
  return Boolean(document.fullscreenElement)
}

export async function toggleFullscreen(): Promise<void> {
  try {
    if (document.fullscreenElement) await document.exitFullscreen()
    else await document.documentElement.requestFullscreen({ navigationUI: 'hide' })
  } catch {
    /* el navegador puede rechazarlo fuera de un gesto del usuario */
  }
}
