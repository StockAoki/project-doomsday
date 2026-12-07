import { useSyncExternalStore } from 'react'
import { atmosphere } from '../../engine/atmosphere'

const scanlinesOn = () => {
  const s = atmosphere.get()
  return s.mode === 'tva' && s.intensity > 0
}

/** Capas CSS sobre el lienzo 3D: viñeta, grano de película y efectos por acto. */
export function AtmosphereOverlays() {
  // Selector booleano: no se re-renderiza con cambios de energía/paleta.
  const scanlines = useSyncExternalStore(atmosphere.subscribe, scanlinesOn, () => false)
  return (
    <>
      <div className="fx-vignette" aria-hidden />
      <div className="fx-scanlines" aria-hidden style={{ opacity: scanlines ? 0.55 : 0 }} />
      <div className="fx-grain" aria-hidden />
    </>
  )
}
