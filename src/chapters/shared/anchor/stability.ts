/* ═══════════════════════════════════════════════════════════════
   Modelo educativo de estabilidad temporal (Capítulo 11).
   Representa la explicación de Mr. Paradox en Deadpool & Wolverine:
   una realidad que pierde a su ser ancla se deteriora poco a poco;
   el Time Ripper acelera ese final.
   TODOS los números (porcentajes, años, velocidades) son FICTICIOS:
   solo sirven para comparar situaciones, no miden nada real.
   ═══════════════════════════════════════════════════════════════ */

export interface StabilityCtl {
  /** Estabilidad 0–1. */
  stability: number
  /** ¿La realidad conserva a su ser ancla? */
  anchor: boolean
  /** Time Ripper activo. */
  ripper: boolean
  /** La TVA confirma que la línea ha dejado de deteriorarse (escena 25). */
  preserved: boolean
  /** Años simulados desde la pérdida del ser ancla (ficticio). */
  years: number
  /** Multiplicador de velocidad de la simulación. */
  speed: number
}

export const createStability = (patch: Partial<StabilityCtl> = {}): StabilityCtl => ({ stability: 1, anchor: true, ripper: false, preserved: false, years: 0, speed: 1, ...patch })

export function setStability(ctl: StabilityCtl, patch: Partial<StabilityCtl>) {
  Object.assign(ctl, patch)
}

/** Parámetros ficticios de la simulación. */
export const SIM = {
  /** Años simulados por segundo real. */
  yearsPerSecond: 6,
  /** Pérdida natural por año simulado sin ser ancla. */
  naturalPerYear: 0.0032,
  /** Pérdida por segundo real con el Time Ripper activo. */
  ripperPerSecond: 0.16,
}

export function stepStability(ctl: StabilityCtl, dt: number) {
  const d = dt * ctl.speed
  if (ctl.preserved) {
    ctl.stability += (1 - ctl.stability) * Math.min(1, d * 0.9)
    return
  }
  if (ctl.ripper) {
    ctl.stability = Math.max(0, ctl.stability - SIM.ripperPerSecond * d)
    ctl.years += d * 0.2
    return
  }
  if (!ctl.anchor) {
    const y = d * SIM.yearsPerSecond
    ctl.years += y
    // Deterioro lento que se acelera un poco a medida que la línea se debilita.
    ctl.stability = Math.max(0, ctl.stability - SIM.naturalPerYear * y * (1.6 - ctl.stability * 0.6))
    return
  }
  ctl.stability += (1 - ctl.stability) * Math.min(1, d * 0.05)
}

export interface Phase {
  id: string
  label: string
  color: string
}

export function phaseOf(s: number, preserved = false): Phase {
  if (preserved && s > 0.9) return { id: 'saved', label: 'Preservada', color: '#4CC47A' }
  if (s > 0.85) return { id: 'stable', label: 'Estable', color: '#5AC8FF' }
  if (s > 0.6) return { id: 'early', label: 'Deterioro inicial', color: '#F2C14E' }
  if (s > 0.3) return { id: 'advanced', label: 'Deterioro avanzado', color: '#FF8A3A' }
  if (s > 0.03) return { id: 'collapse', label: 'Colapso', color: '#FF3A2E' }
  return { id: 'gone', label: 'Desaparecida', color: '#6a6a6a' }
}
