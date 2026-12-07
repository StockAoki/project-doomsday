/* ═══════════════════════════════════════════════════════════════
   Modelo educativo de la red de puentes planetarios (Capítulo 16).
   SIMULACIÓN CONCEPTUAL: instalaciones, energía, estabilidad y
   traslado son valores FICTICIOS. No describe cómo funciona la
   tecnología de la película ni la confunde con los viajes
   multiversales de America Chavez.
   El control es mutable: la vista lo lee en cada fotograma y las
   escenas lo modifican con los helpers (activar, perder, trasladar).
   ═══════════════════════════════════════════════════════════════ */

export type SiteState = 'off' | 'charging' | 'online' | 'lost'

export interface BridgeSite {
  id: string
  name: string
  region: string
  /** Latitud y longitud en grados (posición CONCEPTUAL). */
  lat: number
  lon: number
}

export interface SiteRuntime {
  state: SiteState
  /** Carga 0–1 (ficticia). */
  charge: number
}

export interface BridgeCtl {
  sites: BridgeSite[]
  run: Record<string, SiteRuntime>
  /** Giro horizontal de la cámara (radianes). */
  yaw: number
  autoRotate: boolean
  /** 0 = vista cercana · 1 = vista orbital. */
  orbit: number
  /** Interferencia 0–1 (onda roja que barre el planeta). */
  interference: number
  /** Traslado conceptual 0–1 (resultado hipotético de la simulación). */
  transfer: number
  selected: string | null
  /** Instalación que nunca se pierde (el «último puente»). */
  keep: string | null
  /** Velocidad de carga por segundo. */
  chargeRate: number
}

/** Instalaciones conceptuales (nombres y posiciones propios de la presentación). */
export const BRIDGE_SITES: BridgeSite[] = [
  { id: 'n-america', name: 'Instalación 01', region: 'Norteamérica', lat: 41, lon: -74 },
  { id: 's-america', name: 'Instalación 02', region: 'Sudamérica', lat: -16, lon: -62 },
  { id: 'europe', name: 'Instalación 03', region: 'Europa', lat: 48, lon: 8 },
  { id: 'africa', name: 'Instalación 04', region: 'África', lat: 2, lon: 22 },
  { id: 'asia', name: 'Instalación 05', region: 'Asia', lat: 38, lon: 96 },
  { id: 'oceania', name: 'Instalación 06', region: 'Oceanía', lat: -26, lon: 136 },
  { id: 'arctic', name: 'Instalación 07', region: 'Ártico', lat: 76, lon: -40 },
  { id: 'pacific', name: 'Instalación 08', region: 'Pacífico', lat: 6, lon: -150 },
]

export function createBridgeCtl(sites: BridgeSite[] = BRIDGE_SITES, patch: Partial<BridgeCtl> = {}, online: string[] = []): BridgeCtl {
  const run: Record<string, SiteRuntime> = {}
  for (const s of sites) run[s.id] = online.includes(s.id) ? { state: 'online', charge: 1 } : { state: 'off', charge: 0 }
  return { sites, run, yaw: -1.1, autoRotate: true, orbit: 0, interference: 0, transfer: 0, selected: null, keep: null, chargeRate: 0.5, ...patch }
}

/** Cambia valores del control (cámara, selección…) desde la interfaz. */
export function patchBridge(ctl: BridgeCtl, patch: Partial<BridgeCtl>) {
  Object.assign(ctl, patch)
}

export function activateSite(ctl: BridgeCtl, id: string): boolean {
  const r = ctl.run[id]
  if (!r || r.state !== 'off') return false
  r.state = 'charging'
  return true
}

export function setOnline(ctl: BridgeCtl, ids: string[] = ctl.sites.map((s) => s.id)) {
  for (const id of ids) if (ctl.run[id]) ctl.run[id] = { state: 'online', charge: 1 }
}

/** Una instalación pierde su conexión (salvo la que se conserva). */
export function loseSite(ctl: BridgeCtl, id: string): boolean {
  const r = ctl.run[id]
  if (!r || id === ctl.keep || r.state === 'lost') return false
  r.state = 'lost'
  return true
}

export function resetSites(ctl: BridgeCtl) {
  for (const s of ctl.sites) ctl.run[s.id] = { state: 'off', charge: 0 }
  ctl.transfer = 0
  ctl.interference = 0
}

/** Avanza el modelo (carga de las instalaciones y deriva de las perdidas). */
export function stepBridge(ctl: BridgeCtl, dt: number) {
  for (const s of ctl.sites) {
    const r = ctl.run[s.id]
    if (r.state === 'charging') {
      r.charge = Math.min(1, r.charge + dt * ctl.chargeRate)
      if (r.charge >= 1) r.state = 'online'
    } else if (r.state === 'lost') r.charge = Math.max(0, r.charge - dt * 0.6)
  }
  if (ctl.autoRotate) ctl.yaw += dt * 0.12
}

export const countOf = (ctl: BridgeCtl, st: SiteState) => ctl.sites.filter((s) => ctl.run[s.id].state === st).length

/** Energía de la red 0–1 (ficticia): media de las cargas. */
export const networkEnergy = (ctl: BridgeCtl) => ctl.sites.reduce((a, s) => a + ctl.run[s.id].charge, 0) / Math.max(1, ctl.sites.length)

/** Estabilidad 0–1 (ficticia): proporción de conexiones vivas, penalizada por la interferencia. */
export function networkStability(ctl: BridgeCtl) {
  const on = countOf(ctl, 'online')
  return Math.max(0, (on / Math.max(1, ctl.sites.length)) * (1 - ctl.interference * 0.5))
}

export type NetPhase = 'idle' | 'charging' | 'ready' | 'transfer' | 'failing' | 'last'

export function phaseOf(ctl: BridgeCtl): NetPhase {
  const lost = countOf(ctl, 'lost')
  const on = countOf(ctl, 'online')
  if (lost && on <= 1) return 'last'
  if (lost) return 'failing'
  if (ctl.transfer > 0) return 'transfer'
  if (on === ctl.sites.length) return 'ready'
  if (countOf(ctl, 'charging') || on) return 'charging'
  return 'idle'
}

export const PHASE_LABEL: Record<NetPhase, string> = {
  idle: 'Red en espera',
  charging: 'Activación progresiva',
  ready: 'Red completa',
  transfer: 'Traslado conceptual en curso',
  failing: 'Interferencia · conexiones perdidas',
  last: 'Solo queda un puente',
}

/* ───────────── Geometría ───────────── */

export type V3 = [number, number, number]

export function onSphere(lat: number, lon: number): V3 {
  const la = (lat * Math.PI) / 180
  const lo = (lon * Math.PI) / 180
  return [Math.cos(la) * Math.sin(lo), Math.sin(la), Math.cos(la) * Math.cos(lo)]
}

export function rotate([x, y, z]: V3, yaw: number, tilt: number): V3 {
  const cy = Math.cos(yaw)
  const sy = Math.sin(yaw)
  const x1 = x * cy + z * sy
  const z1 = -x * sy + z * cy
  const ct = Math.cos(tilt)
  const st = Math.sin(tilt)
  return [x1, y * ct - z1 * st, y * st + z1 * ct]
}

/** Interpolación esférica entre dos puntos de la esfera unidad. */
export function slerp(a: V3, b: V3, t: number): V3 {
  const d = Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]))
  const o = Math.acos(d)
  if (o < 1e-4) return a
  const s = Math.sin(o)
  const k1 = Math.sin((1 - t) * o) / s
  const k2 = Math.sin(t * o) / s
  return [a[0] * k1 + b[0] * k2, a[1] * k1 + b[1] * k2, a[2] * k1 + b[2] * k2]
}

/** Puntos de «tierra firme» ILUSTRATIVOS (ruido determinista, no un mapa real). */
export function landPoints(n = 1500): V3[] {
  const out: V3[] = []
  const g = Math.PI * (3 - Math.sqrt(5))
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2
    const r = Math.sqrt(1 - y * y)
    const th = g * i
    const p: V3 = [Math.cos(th) * r, y, Math.sin(th) * r]
    if (isLand(p)) out.push(p)
  }
  return out
}

/** ¿Este punto de la esfera es «tierra» en el mapa ilustrativo? */
export function isLand(p: V3) {
  const v = Math.sin(p[0] * 3.1 + 1.2) * Math.cos(p[2] * 2.7 - 0.4) + Math.sin(p[1] * 4.3 + p[0] * 1.7) * 0.6 + Math.cos(p[2] * 5.1 + p[1] * 2.2) * 0.35
  return v > 0.32 && Math.abs(p[1]) < 0.9
}

/** Mapa plano (equirectangular) del mismo planeta ilustrativo: celdas de tierra. */
export function flatLand(cols = 72, rows = 32): [number, number][] {
  const out: [number, number][] = []
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++) {
      const lat = 80 - (r / (rows - 1)) * 160
      const lon = -180 + (c / cols) * 360
      if (isLand(onSphere(lat, lon))) out.push([c / cols, r / (rows - 1)])
    }
  return out
}
