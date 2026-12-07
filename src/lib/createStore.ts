import { useSyncExternalStore } from 'react'

/** Store mínimo y tipado, compatible con useSyncExternalStore. */
export interface Store<T> {
  get(): T
  set(partial: Partial<T> | ((prev: T) => Partial<T>)): void
  subscribe(listener: () => void): () => void
}

export function createStore<T extends object>(initial: T): Store<T> {
  let state = initial
  const listeners = new Set<() => void>()
  return {
    get: () => state,
    set(partial) {
      const patch = typeof partial === 'function' ? partial(state) : partial
      state = { ...state, ...patch }
      listeners.forEach((l) => l())
    },
    subscribe(listener) {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
  }
}

export function useStore<T extends object>(store: Store<T>): T {
  return useSyncExternalStore(store.subscribe, store.get, store.get)
}
