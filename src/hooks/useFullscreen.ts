import { useSyncExternalStore } from 'react'
import { isFullscreen } from '../engine/fullscreen'

function subscribe(cb: () => void) {
  document.addEventListener('fullscreenchange', cb)
  return () => document.removeEventListener('fullscreenchange', cb)
}

export function useFullscreen(): boolean {
  return useSyncExternalStore(subscribe, isFullscreen, () => false)
}
