import { createStore } from '../../../lib/createStore'
import { readJSON, writeJSON } from '../../../lib/storage'

/* ═══════════════════════════════════════════════════════════════
   DoomsdayCountdown · configuración (LocalStorage doomsday:countdown).
   Fecha local inicial: 17/12/2026 (Cinépolis Costa Rica, consultado
   el 03/12/2026). Zona horaria: America/Costa_Rica (UTC−6, sin
   horario de verano). La hora de la función es opcional: sin ella se
   cuenta hasta el inicio del día del estreno.
   La diferencia se calcula con fechas absolutas en cada tic.
   ═══════════════════════════════════════════════════════════════ */

export const CR_OFFSET_HOURS = -6
export const DEFAULT_DATE = '2026-12-17'
export const US_DATE_LABEL = '18 de diciembre de 2026 (Estados Unidos · guía oficial de Disney+)'
export const CR_SOURCE = 'Cinépolis Costa Rica (consultado el 03/12/2026)'

export interface CountdownConfig {
  /** AAAA-MM-DD en hora de Costa Rica. */
  date: string
  /** HH:MM de nuestra función, o null si aún no la hemos elegido. */
  time: string | null
  updatedAt: number | null
}

const EMPTY: CountdownConfig = { date: DEFAULT_DATE, time: null, updatedAt: null }
export const countdownCfg = createStore<CountdownConfig>({ ...EMPTY, ...readJSON<Partial<CountdownConfig>>('countdown', EMPTY) })
countdownCfg.subscribe(() => writeJSON('countdown', countdownCfg.get()))

export const setCountdown = (date: string, time: string | null) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return
  countdownCfg.set({ date, time: time && /^\d{2}:\d{2}$/.test(time) ? time : null, updatedAt: Date.now() })
}
export const resetCountdown = () => countdownCfg.set({ ...EMPTY })

/** Instante absoluto (ms UTC) del objetivo, interpretado en hora de Costa Rica. */
export function targetMs(cfg: CountdownConfig): number {
  const [y, m, d] = cfg.date.split('-').map(Number)
  const [h, mi] = (cfg.time ?? '00:00').split(':').map(Number)
  return Date.UTC(y, m - 1, d, h - CR_OFFSET_HOURS, mi)
}

/** Días, horas, minutos y segundos restantes (nunca negativos). */
export function remaining(target: number, now: number) {
  const ms = Math.max(0, target - now)
  const s = Math.floor(ms / 1000)
  return { done: ms === 0, days: Math.floor(s / 86400), hours: Math.floor((s % 86400) / 3600), minutes: Math.floor((s % 3600) / 60), seconds: s % 60 }
}

export function formatTarget(cfg: CountdownConfig): string {
  const [y, m, d] = cfg.date.split('-').map(Number)
  const date = new Date(Date.UTC(y, m - 1, d, 12)).toLocaleDateString('es-CR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
  return cfg.time ? `${date} · ${cfg.time} (hora de Costa Rica)` : `${date} · hora de la función sin elegir`
}
