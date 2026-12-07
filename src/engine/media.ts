import { audio } from './audio'

/* ═══════════════════════════════════════════════════════════════
   Sesión de vídeo única.
   Un reproductor (VideoSlot, TrailerPlayer…) llama a claimMedia() al
   empezar: se detiene el reproductor anterior (nunca hay dos a la vez)
   y la música de la presentación se atenúa. La función devuelta libera
   la sesión (idempotente) y, al quedar ninguna, el audio se restablece.
   ═══════════════════════════════════════════════════════════════ */

let active: { token: symbol; stop: () => void } | null = null

export function claimMedia(stop: () => void): () => void {
  const prev = active
  const token = Symbol('media')
  active = { token, stop }
  audio.duck(true)
  prev?.stop()
  let released = false
  return () => {
    if (released) return
    released = true
    if (active?.token === token) active = null
    audio.duck(false)
  }
}
