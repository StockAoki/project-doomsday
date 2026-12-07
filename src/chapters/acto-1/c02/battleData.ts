import type { HeroId } from './heroData'

/* Coordenadas de mundo del mapa táctico de Manhattan (1312×1000). */

export const WORLD = { w: 1312, h: 1000 }
export const TOWER = { x: 640, y: 520 }

export const HERO_POS: Record<HeroId, { x: number; y: number }> = {
  'iron-man': { x: 520, y: 350 },
  cap: { x: 560, y: 650 },
  thor: { x: 790, y: 460 },
  hulk: { x: 770, y: 660 },
  widow: { x: 455, y: 570 },
  hawkeye: { x: 420, y: 400 },
}
