/* ═══════════════════════════════════════════════════════════════
   Siluetas del Capítulo 15 para simulaciones de partículas
   (transformación de Mystique y ave de Phoenix). Se dibujan en un
   lienzo auxiliar y se muestrean como puntos normalizados (0–1).
   Siluetas genéricas propias: no representan a personas reales.
   ═══════════════════════════════════════════════════════════════ */

export type Pt = [number, number]

type Draw = (g: CanvasRenderingContext2D, s: number) => void

function figure(g: CanvasRenderingContext2D, s: number, o: { shoulders?: number; hips?: number; head?: number; hat?: boolean; hair?: boolean; helmet?: boolean; coat?: boolean }) {
  const cx = s / 2
  const sh = (o.shoulders ?? 0.17) * s
  const hp = (o.hips ?? 0.12) * s
  const hr = (o.head ?? 0.075) * s
  g.beginPath()
  g.arc(cx, s * 0.16, hr, 0, Math.PI * 2)
  g.fill()
  if (o.hat) {
    g.fillRect(cx - hr * 1.6, s * 0.16 - hr * 0.9, hr * 3.2, hr * 0.35)
    g.fillRect(cx - hr * 0.95, s * 0.16 - hr * 1.9, hr * 1.9, hr * 1.05)
  }
  if (o.helmet) {
    g.beginPath()
    g.arc(cx, s * 0.15, hr * 1.25, Math.PI, 0)
    g.fill()
  }
  if (o.hair) {
    g.beginPath()
    g.moveTo(cx - hr * 1.1, s * 0.14)
    g.quadraticCurveTo(cx - hr * 1.5, s * 0.3, cx - hr * 1.2, s * 0.36)
    g.lineTo(cx + hr * 1.2, s * 0.36)
    g.quadraticCurveTo(cx + hr * 1.5, s * 0.3, cx + hr * 1.1, s * 0.14)
    g.fill()
  }
  g.beginPath()
  g.moveTo(cx - sh, s * 0.27)
  g.lineTo(cx + sh, s * 0.27)
  g.lineTo(cx + hp, s * 0.56)
  g.lineTo(cx - hp, s * 0.56)
  g.fill()
  // brazos
  g.fillRect(cx - sh - s * 0.045, s * 0.28, s * 0.045, s * 0.3)
  g.fillRect(cx + sh, s * 0.28, s * 0.045, s * 0.3)
  if (o.coat) {
    g.beginPath()
    g.moveTo(cx - hp, s * 0.5)
    g.lineTo(cx + hp, s * 0.5)
    g.lineTo(cx + hp * 1.5, s * 0.8)
    g.lineTo(cx - hp * 1.5, s * 0.8)
    g.fill()
  }
  // piernas
  g.fillRect(cx - hp, s * 0.55, hp * 0.85, s * 0.4)
  g.fillRect(cx + hp * 0.15, s * 0.55, hp * 0.85, s * 0.4)
}

export const MORPHS: { id: string; label: string; color: string; draw: Draw }[] = [
  { id: 'raven', label: 'Forma natural', color: '#2E62D8', draw: (g, s) => figure(g, s, { shoulders: 0.14, hips: 0.11 }) },
  { id: 'agent', label: 'Un agente', color: '#C8C8D0', draw: (g, s) => figure(g, s, { shoulders: 0.18, hips: 0.12, hat: true, coat: true }) },
  { id: 'scientist', label: 'Una científica', color: '#E8E2D0', draw: (g, s) => figure(g, s, { shoulders: 0.15, hips: 0.12, hair: true, coat: true }) },
  { id: 'soldier', label: 'Un soldado', color: '#8A9A6A', draw: (g, s) => figure(g, s, { shoulders: 0.21, hips: 0.13, head: 0.07, helmet: true }) },
]

/** Ave de energía con las alas abiertas (Phoenix). */
export const drawBird: Draw = (g, s) => {
  const c = s / 2
  g.beginPath()
  g.moveTo(c, s * 0.28)
  g.bezierCurveTo(c - s * 0.12, s * 0.12, c - s * 0.32, s * 0.08, c - s * 0.48, s * 0.18)
  g.bezierCurveTo(c - s * 0.36, s * 0.24, c - s * 0.3, s * 0.34, c - s * 0.36, s * 0.44)
  g.bezierCurveTo(c - s * 0.22, s * 0.4, c - s * 0.12, s * 0.46, c - s * 0.06, s * 0.58)
  g.lineTo(c - s * 0.14, s * 0.9)
  g.lineTo(c, s * 0.74)
  g.lineTo(c + s * 0.14, s * 0.9)
  g.lineTo(c + s * 0.06, s * 0.58)
  g.bezierCurveTo(c + s * 0.12, s * 0.46, c + s * 0.22, s * 0.4, c + s * 0.36, s * 0.44)
  g.bezierCurveTo(c + s * 0.3, s * 0.34, c + s * 0.36, s * 0.24, c + s * 0.48, s * 0.18)
  g.bezierCurveTo(c + s * 0.32, s * 0.08, c + s * 0.12, s * 0.12, c, s * 0.28)
  g.fill()
  g.beginPath()
  g.arc(c, s * 0.24, s * 0.04, 0, Math.PI * 2)
  g.fill()
}

const cache = new Map<string, Pt[]>()

/** Muestrea n puntos dentro de una silueta (deterministas, en caché). */
export function samplePoints(id: string, draw: Draw, n: number): Pt[] {
  const key = `${id}:${n}`
  const hit = cache.get(key)
  if (hit) return hit
  const S = 160
  const c = document.createElement('canvas')
  c.width = c.height = S
  const g = c.getContext('2d')!
  g.fillStyle = '#fff'
  draw(g, S)
  const data = g.getImageData(0, 0, S, S).data
  const inside: Pt[] = []
  for (let y = 0; y < S; y += 2) for (let x = 0; x < S; x += 2) if (data[(y * S + x) * 4 + 3] > 128) inside.push([x / S, y / S])
  let seed = 11
  const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280)
  const out: Pt[] = Array.from({ length: n }, () => {
    const p = inside[Math.floor(rnd() * inside.length)] ?? [0.5, 0.5]
    return [p[0] + (rnd() - 0.5) * 0.012, p[1] + (rnd() - 0.5) * 0.012]
  })
  cache.set(key, out)
  return out
}

/** Puntos del escenario de Nightcrawler (coordenadas normalizadas). */
export const STAGE_POINTS: Pt[] = [
  [0.12, 0.78],
  [0.3, 0.42],
  [0.5, 0.7],
  [0.66, 0.3],
  [0.84, 0.62],
  [0.9, 0.22],
]
