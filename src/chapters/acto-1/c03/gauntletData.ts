import type { GemId } from './gemData'

/* Geometría del guantelete (compartida por el Capítulo 03 y el Capítulo 05). */

export const W = 400
export const H = 560

export const SOCKETS: Record<GemId, { x: number; y: number; r: number; spot: string }> = {
  mente: { x: 132, y: 236, r: 14, spot: 'índice' },
  espacio: { x: 178, y: 231, r: 14, spot: 'corazón' },
  realidad: { x: 224, y: 233, r: 14, spot: 'anular' },
  tiempo: { x: 267, y: 241, r: 13, spot: 'meñique' },
  alma: { x: 87, y: 318, r: 13, spot: 'pulgar' },
  poder: { x: 200, y: 318, r: 22, spot: 'dorso' },
}

export const VEINS: Record<GemId, string[]> = {
  mente: ['M132 252 Q146 290 184 306'],
  espacio: ['M178 247 Q184 280 194 298'],
  realidad: ['M224 249 Q218 280 206 298'],
  tiempo: ['M266 256 Q254 292 216 306'],
  alma: ['M100 322 Q140 334 178 322'],
  poder: ['M200 342 L200 420 L200 552', 'M200 402 Q156 440 150 552', 'M200 402 Q244 440 250 552'],
}

export const FINGERS = [
  { x: 132, w: 36, l: 150, a: -7 },
  { x: 178, w: 38, l: 168, a: -2 },
  { x: 224, w: 36, l: 152, a: 3 },
  { x: 268, w: 30, l: 120, a: 9 },
]
