/* ═══════════════════════════════════════════════════════════════
   Modelo educativo de una incursión (SIMULACIÓN EDUCATIVA).
   Los números (estabilidad, fases, umbrales) NO son mediciones
   oficiales de Marvel: sirven para visualizar la idea que explica
   Multiverse of Madness. Reutilizable en el capítulo de Secret Wars.
   ═══════════════════════════════════════════════════════════════ */

/** Objeto mutable que lee la escena 3D en cada fotograma. */
export interface IncursionCtl {
  /** Cercanía entre las dos realidades (0 = lejos, 1 = superpuestas). */
  proximity: number
  /** Intensidad visual de la erosión (0–1): partículas, distorsión, grietas. */
  intensity: number
  /** Fase de colisión (0–1): la frontera se rompe y los planetas chocan. */
  collapse: number
  /** Color de cada realidad (hex). */
  colorA: string
  colorB: string
}

export const createIncursionCtl = (patch: Partial<IncursionCtl> = {}): IncursionCtl => ({
  proximity: 0.1,
  intensity: 0.2,
  collapse: 0,
  colorA: '#3D8BFF',
  colorB: '#9B5CFF',
  ...patch,
})

export interface Phase {
  id: string
  /** Umbral de cercanía a partir del que empieza la fase. */
  from: number
  title: string
  text: string
  color: string
}

export const PHASES: Phase[] = [
  { id: 'apart', from: 0, title: 'Realidades separadas', text: 'Cada universo sigue su propia historia. Una frontera dimensional los mantiene aparte.', color: '#34D399' },
  { id: 'near', from: 0.3, title: 'Aproximación', text: 'Las realidades se acercan. En la película, las acciones peligrosas entre universos pueden aumentar ese riesgo.', color: '#7FC8FF' },
  { id: 'erode', from: 0.55, title: 'Erosión de la frontera', text: 'La barrera que separa ambos universos se debilita: aparecen distorsiones y grietas.', color: '#FFB43A' },
  { id: 'contact', from: 0.8, title: 'Contacto', text: 'Las dos realidades empiezan a tocarse. Ya no hay una frontera estable entre ellas.', color: '#FF7A1A' },
  { id: 'collision', from: 0.95, title: 'Colisión', text: 'La incursión: los universos chocan y uno de ellos, o ambos, pueden ser destruidos.', color: '#E5482E' },
]

export function phaseOf(proximity: number): Phase {
  let p = PHASES[0]
  for (const x of PHASES) if (proximity >= x.from) p = x
  return p
}

/** Estabilidad ficticia (0–100) para el indicador de la simulación. */
export function stabilityOf(proximity: number, collapse = 0): number {
  const s = 100 - Math.pow(Math.min(1, proximity), 1.6) * 92 - collapse * 8
  return Math.max(0, Math.round(s))
}
