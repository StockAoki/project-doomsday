import { DOOM_PALETTE } from '../data/acts'
import { createStore } from '../lib/createStore'
import type { ActPalette, AtmosphereMode } from '../types/presentation'

/**
 * Estado objetivo de la atmósfera global (partículas 3D, niebla y capas CSS).
 * El lienzo interpola suavemente hacia estos valores en cada fotograma.
 */
export interface AtmosphereState {
  mode: AtmosphereMode
  palette: ActPalette
  /** 0 = apagada (pantalla negra), 1 = plena. */
  intensity: number
  /** Densidad de niebla 0–1. */
  fog: number
  /** Energía extra 0–1 (p. ej. el medidor gamma): acelera partículas e intensifica la luz. */
  energy: number
}

export const atmosphere = createStore<AtmosphereState>({
  mode: 'doom',
  palette: DOOM_PALETTE,
  intensity: 0,
  fog: 0.8,
  energy: 0,
})

/** Aplica la paleta como variables CSS para que toda la UI la herede. */
export function applyPaletteVars(palette: ActPalette, el: HTMLElement = document.documentElement) {
  el.style.setProperty('--act-primary', palette.primary)
  el.style.setProperty('--act-secondary', palette.secondary)
  el.style.setProperty('--act-accent', palette.accent)
  el.style.setProperty('--act-glow', palette.glow)
  el.style.setProperty('--act-base', palette.base)
}

export function setAtmosphere(patch: Partial<AtmosphereState>) {
  atmosphere.set(patch)
  if (patch.palette) applyPaletteVars(patch.palette)
}
