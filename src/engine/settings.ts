import { gsap } from 'gsap'
import { createStore } from '../lib/createStore'
import { readJSON, writeJSON } from '../lib/storage'

export interface Settings {
  /** Volumen maestro 0–1. */
  volume: number
  muted: boolean
  /** Animaciones congeladas (tecla P). No se persiste. */
  paused: boolean
  /** Panel de notas del presentador visible. */
  notes: boolean
}

const persisted = readJSON('settings', { volume: 0.7, muted: false, notes: false })

export const settings = createStore<Settings>({ ...persisted, paused: false })

settings.subscribe(() => {
  const { volume, muted, notes } = settings.get()
  writeJSON('settings', { volume, muted, notes })
})

export function setVolume(volume: number) {
  settings.set({ volume: Math.min(1, Math.max(0, Math.round(volume * 100) / 100)), muted: false })
}

export function toggleMute() {
  settings.set((s) => ({ muted: !s.muted }))
}

/** Pausa/reanuda TODAS las animaciones GSAP, la atmósfera 3D y los videos. */
export function setPaused(paused: boolean) {
  if (paused) gsap.globalTimeline.pause()
  else gsap.globalTimeline.resume()
  settings.set({ paused })
}

export function togglePaused() {
  setPaused(!settings.get().paused)
}

export function toggleNotes() {
  settings.set((s) => ({ notes: !s.notes }))
}
