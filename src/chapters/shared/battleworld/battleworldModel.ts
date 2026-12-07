/* ═══════════════════════════════════════════════════════════════
   Modelo de BattleworldExplorer (shared/battleworld).
   Dominios REALES de Battleworld en Secret Wars (2015), con datos
   tomados de las fuentes consultadas (Wikipedia: «Secret Wars
   (2015 comic book)» y «Secret Wars», 2026-12-03).
   LA DISPOSICIÓN ES UN MAPA CONCEPTUAL SIMPLIFICADO: no reproduce
   el mapa oficial publicado en los cómics. Solo se respeta una idea
   documentada: el Escudo es un muro fronterizo que separa las
   Tierras Muertas (y otras amenazas) del resto del planeta.
   El mapa de regiones se calcula una vez (equirrectangular) y lo
   comparten la vista 3D (textura) y la alternativa SVG.
   ═══════════════════════════════════════════════════════════════ */

export type DomainKind = 'capital' | 'domain' | 'border' | 'outside'

export interface Domain {
  id: string
  name: string
  kind: DomainKind
  /** Centro conceptual (grados). */
  lon: number
  lat: number
  color: string
  /** Patrón visual del fragmento (representación propia). */
  pattern: 'city' | 'grid' | 'wild' | 'ice' | 'ruin' | 'arcane' | 'plain' | 'wall'
  /** Qué es, según los cómics. */
  what: string
  /** Quién lo gobierna o lo habita (solo lo documentado). */
  who: string
  /** Relevancia en la historia. */
  role: string
}

export const DOMAINS: Domain[] = [
  {
    id: 'doomstadt',
    name: 'Doomstadt',
    kind: 'capital',
    lon: 0,
    lat: 8,
    color: '#E8C25A',
    pattern: 'city',
    what: 'Capital de Battleworld. Allí está el Castillo Doom, desde donde Doom gobierna sentado en un trono sobre el Árbol del Mundo.',
    who: 'God Emperor Doom y el sheriff Strange.',
    role: 'Centro del poder imperial. Bajo este lugar se oculta la fuente de ese poder (escena 31).',
  },
  {
    id: 'manhattan',
    name: 'Manhattan',
    kind: 'domain',
    lon: 52,
    lat: 22,
    color: '#7FA8E8',
    pattern: 'grid',
    what: 'Battleworld conserva varios dominios basados en Manhattan, procedentes de realidades distintas.',
    who: 'Cada dominio tiene su propio barón.',
    role: 'Muestra que Battleworld está hecho con restos de muchos universos: una misma ciudad puede existir varias veces.',
  },
  {
    id: 'technopolis',
    name: 'Technopolis',
    kind: 'domain',
    lon: 100,
    lat: -6,
    color: '#5FD8E8',
    pattern: 'grid',
    what: 'Un lugar futurista con altos niveles de ciencia y tecnología.',
    who: 'Gobernado por un barón (Kiri Oshiro, según las fuentes consultadas).',
    role: 'Fragmento de una realidad tecnológica integrada en el planeta.',
  },
  {
    id: 'bar-sinister',
    name: 'Bar Sinister',
    kind: 'domain',
    lon: -55,
    lat: 24,
    color: '#D8506A',
    pattern: 'ruin',
    what: 'Dominio dominado por un ejército de clones de Mister Sinister (Nathaniel Essex).',
    who: 'Barón: Mister Sinister.',
    role: 'Durante la historia, Sinister es acusado de aliarse con otro barón: las intrigas entre dominios forman parte del orden de Doom.',
  },
  {
    id: 'greenland',
    name: 'Greenland',
    kind: 'domain',
    lon: -105,
    lat: -4,
    color: '#5FC46A',
    pattern: 'wild',
    what: 'Dominio formado con los restos de una realidad alternativa.',
    who: 'Sin gobierno, según las fuentes consultadas.',
    role: 'Ejemplo de territorio que conserva su origen aunque esté dentro del planeta de Doom.',
  },
  {
    id: 'weirdworld',
    name: 'Weirdworld',
    kind: 'domain',
    lon: 150,
    lat: 30,
    color: '#B07AF0',
    pattern: 'arcane',
    what: 'Una isla flotante donde conviven la hechicería y una ciencia extraña.',
    who: 'Sin datos de gobierno en las fuentes consultadas.',
    role: 'Uno de los dominios más extraños: muestra la variedad de realidades reunidas.',
  },
  {
    id: 'doomgard',
    name: 'Doomgard',
    kind: 'domain',
    lon: -20,
    lat: 48,
    color: '#9FC8F2',
    pattern: 'ice',
    what: 'Hogar del Cuerpo de Thors, la fuerza policial de Battleworld.',
    who: 'Los Thors: variantes que pueden levantar Mjolnir.',
    role: 'Desde aquí se mantiene el orden de Doom (escena 25).',
  },
  {
    id: 'agamotto',
    name: 'Isla de Agamotto',
    kind: 'domain',
    lon: 34,
    lat: -22,
    color: '#4FD8B0',
    pattern: 'arcane',
    what: 'Hogar del sheriff Strange, que la conserva como recuerdo de la Tierra-616 de los cómics.',
    who: 'Doctor Strange.',
    role: 'Allí guarda objetos que más tarde usarán Black Panther y Namor (escena 32).',
  },
  {
    id: 'shield',
    name: 'El Escudo',
    kind: 'border',
    lon: 0,
    lat: -51,
    color: '#E8ECF2',
    pattern: 'wall',
    what: 'No es un dominio: es un muro gigantesco que protege el reino de Doom de los horrores exteriores (zombis, drones de Ultron, la Ola de Aniquilación).',
    who: 'Quienes cruzan las fronteras sin permiso son enviados a trabajar en el Escudo.',
    role: 'Frontera y castigo a la vez. Su caída forma parte de la rebelión (escena 30).',
  },
  {
    id: 'deadlands',
    name: 'The Deadlands',
    kind: 'outside',
    lon: 0,
    lat: -72,
    color: '#7A6A6A',
    pattern: 'ruin',
    what: 'Las Tierras Muertas: un territorio infestado de versiones zombi de personajes de Marvel.',
    who: 'Fuera de la jurisdicción de Doom, al otro lado del Escudo.',
    role: 'La amenaza que el Escudo contiene. Black Panther llega a convencer a los zombis de unirse a los rebeldes.',
  },
]

export const DOMAIN_BY_ID: Record<string, Domain> = Object.fromEntries(DOMAINS.map((d) => [d.id, d]))

/** Dominios que se reparten por Voronoi (el Escudo y las Tierras Muertas son bandas). */
const VORONOI = DOMAINS.filter((d) => d.kind === 'capital' || d.kind === 'domain')

export const MAP_W = 1024
export const MAP_H = 512
const SHIELD_TOP = -47
const SHIELD_BOTTOM = -55

const rad = Math.PI / 180

/** Vector unitario de una posición (mismo convenio que las UV de THREE.SphereGeometry). */
export function dirOf(lon: number, lat: number): [number, number, number] {
  const a = ((lon + 180) / 360) * Math.PI * 2
  const c = Math.cos(lat * rad)
  return [-Math.cos(a) * c, Math.sin(lat * rad), Math.sin(a) * c]
}

let cachedMap: Uint8Array | null = null

/** Índice de dominio de cada píxel del mapa equirrectangular (se calcula una vez). */
export function regionMap(): Uint8Array {
  if (cachedMap) return cachedMap
  const map = new Uint8Array(MAP_W * MAP_H)
  const centers = VORONOI.map((d) => dirOf(d.lon, d.lat))
  const idx = VORONOI.map((d) => DOMAINS.indexOf(d))
  const shield = DOMAINS.findIndex((d) => d.id === 'shield')
  const dead = DOMAINS.findIndex((d) => d.id === 'deadlands')
  for (let y = 0; y < MAP_H; y++) {
    const lat0 = 90 - (y / MAP_H) * 180
    for (let x = 0; x < MAP_W; x++) {
      const lon0 = (x / MAP_W) * 360 - 180
      // Frontera irregular (deformación suave y determinista).
      const wob = Math.sin(lon0 * rad * 5) * 1.6 + Math.sin(lon0 * rad * 11 + 1.3) * 0.8
      if (lat0 < SHIELD_BOTTOM + wob) {
        map[y * MAP_W + x] = dead
        continue
      }
      if (lat0 < SHIELD_TOP + wob) {
        map[y * MAP_W + x] = shield
        continue
      }
      const lon = lon0 + Math.sin(lat0 * rad * 6) * 7 + Math.sin(lat0 * rad * 15 + lon0 * rad * 3) * 2.5
      const lat = lat0 + Math.sin(lon0 * rad * 4) * 5 + Math.sin(lon0 * rad * 13) * 1.8
      const [px, py, pz] = dirOf(lon, lat)
      let best = -2
      let bi = 0
      for (let i = 0; i < centers.length; i++) {
        const c = centers[i]
        const d = px * c[0] + py * c[1] + pz * c[2]
        if (d > best) {
          best = d
          bi = i
        }
      }
      map[y * MAP_W + x] = idx[bi]
    }
  }
  cachedMap = map
  return map
}

/** Dominio bajo una coordenada UV del mapa (0–1). */
export function domainAtUV(u: number, v: number): Domain {
  const map = regionMap()
  const x = Math.min(MAP_W - 1, Math.max(0, Math.floor(u * MAP_W)))
  const y = Math.min(MAP_H - 1, Math.max(0, Math.floor(v * MAP_H)))
  return DOMAINS[map[y * MAP_W + x]]
}

const hexRgb = (h: string) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)]

/**
 * Pinta el mapa en un canvas: dominios construidos (en el orden de DOMAINS),
 * vacío para los que aún no existen, fronteras doradas y el dominio
 * seleccionado resaltado. Devuelve el mismo canvas.
 */
export function paintMap(canvas: HTMLCanvasElement, built: number, selected: string | null): HTMLCanvasElement {
  canvas.width = MAP_W
  canvas.height = MAP_H
  const g = canvas.getContext('2d')!
  const img = g.createImageData(MAP_W, MAP_H)
  const px = img.data
  const map = regionMap()
  const cols = DOMAINS.map((d) => hexRgb(d.color))
  const sel = selected ? DOMAINS.findIndex((d) => d.id === selected) : -1
  for (let y = 0; y < MAP_H; y++) {
    for (let x = 0; x < MAP_W; x++) {
      const i = y * MAP_W + x
      const r = map[i]
      const o = i * 4
      const h = ((x * 73856093) ^ (y * 19349663)) & 255
      if (r >= built) {
        // Aún no existe: vacío con polvo.
        const s = h > 250 ? 120 : 6 + (h & 7)
        px[o] = s
        px[o + 1] = s
        px[o + 2] = s + 8
        px[o + 3] = 255
        continue
      }
      const d = DOMAINS[r]
      const c = cols[r]
      let k = 0.52 + (h / 255) * 0.14
      switch (d.pattern) {
        case 'city':
          if (x % 6 === 0 || y % 6 === 0) k += 0.28
          break
        case 'grid':
          if (x % 9 === 0 || y % 9 === 0) k -= 0.22
          break
        case 'wild':
          k += Math.sin(x * 0.09) * Math.cos(y * 0.11) * 0.14
          break
        case 'ice':
          k += ((x + y) % 14 < 2 ? 0.2 : 0)
          break
        case 'ruin':
          k -= h > 200 ? 0.25 : 0
          break
        case 'arcane':
          k += Math.sin((x + y) * 0.2) * 0.1
          break
        case 'wall':
          k = 0.85 + (x % 16 === 0 ? -0.3 : 0)
          break
      }
      if (r === sel) k += 0.35
      // Frontera: el vecino de la derecha o de abajo pertenece a otro dominio.
      const right = x < MAP_W - 1 ? map[i + 1] : r
      const down = y < MAP_H - 1 ? map[i + MAP_W] : r
      const edge = (right !== r && right < built) || (down !== r && down < built)
      if (edge) {
        px[o] = 255
        px[o + 1] = 226
        px[o + 2] = 150
      } else {
        px[o] = Math.min(255, c[0] * k)
        px[o + 1] = Math.min(255, c[1] * k)
        px[o + 2] = Math.min(255, c[2] * k)
      }
      px[o + 3] = 255
    }
  }
  g.putImageData(img, 0, 0)
  return canvas
}
