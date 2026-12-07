import { TOWER, WORLD } from './battleData'

/* ═══════════════════════════════════════════════════════════════
   Mapa de Manhattan (coordenadas de mundo 1312×1000), compartido por
   la batalla de Nueva York (c02) y las escenas de The Void (c14).
   `tactical: false` omite la retícula y los anillos de la torre.
   ═══════════════════════════════════════════════════════════════ */

export const THETA = (29 * Math.PI) / 180

/** Calles, manzanas y ríos (se dibuja una vez por tamaño). */
export function drawCity(g: CanvasRenderingContext2D, { tactical = true }: { tactical?: boolean } = {}) {
  g.fillStyle = '#040A12'
  g.fillRect(0, 0, WORLD.w, WORLD.h)
  // Textura de agua
  g.strokeStyle = 'rgba(60,120,200,0.05)'
  g.lineWidth = 1
  for (let y = 0; y < WORLD.h; y += 9) {
    g.beginPath()
    g.moveTo(0, y)
    g.lineTo(WORLD.w, y + 40)
    g.stroke()
  }

  g.save()
  g.translate(TOWER.x, TOWER.y)
  g.rotate(THETA)
  const west = (y: number) => -340 + 22 * Math.sin(y / 150)
  const east = (y: number) => 330 + 26 * Math.sin(y / 180 + 1)
  // Isla
  g.beginPath()
  for (let y = -1300; y <= 1300; y += 20) g.lineTo(west(y), y)
  for (let y = 1300; y >= -1300; y -= 20) g.lineTo(east(y), y)
  g.closePath()
  g.fillStyle = '#0A1420'
  g.fill()
  g.strokeStyle = 'rgba(143,184,255,0.35)'
  g.lineWidth = 2
  g.stroke()

  // Manzanas
  const AVE = 78
  const ST = 27
  for (let x = -340; x < 340; x += AVE) {
    for (let y = -1300; y < 1300; y += ST) {
      const x0 = x + 6
      const x1 = x + AVE - 6
      if (x0 < west(y) + 6 || x1 > east(y) - 6) continue
      const park = x0 > -170 && x1 < 90 && y < -560
      if (park) continue
      const hash = Math.abs(Math.sin(x * 12.9898 + y * 78.233) * 43758.5453) % 1
      g.fillStyle = hash > 0.9 ? 'rgba(143,184,255,0.16)' : hash > 0.6 ? 'rgba(143,184,255,0.09)' : 'rgba(143,184,255,0.055)'
      g.fillRect(x0, y + 4, x1 - x0, ST - 8)
    }
  }
  // Central Park
  g.fillStyle = 'rgba(60,160,110,0.12)'
  g.strokeStyle = 'rgba(80,200,140,0.35)'
  g.lineWidth = 1.5
  g.fillRect(-164, -1300, 248, 740)
  g.strokeRect(-164, -1300, 248, 740)
  // Broadway
  g.strokeStyle = 'rgba(143,184,255,0.22)'
  g.lineWidth = 5
  g.beginPath()
  g.moveTo(-280, 1200)
  g.lineTo(-40, 0)
  g.lineTo(60, -560)
  g.stroke()
  // Rótulos
  g.fillStyle = 'rgba(143,184,255,0.35)'
  g.font = '700 22px Rajdhani, sans-serif'
  g.textAlign = 'center'
  const label = (text: string, x: number, y: number, rot = -Math.PI / 2) => {
    g.save()
    g.translate(x, y)
    g.rotate(rot)
    g.fillText(text, 0, 0)
    g.restore()
  }
  g.font = '700 20px Rajdhani, sans-serif'
  g.fillStyle = 'rgba(100,150,220,0.45)'
  label('R Í O   H U D S O N', -430, 120)
  label('E A S T   R I V E R', 420, -60)
  g.fillStyle = 'rgba(80,200,140,0.5)'
  label('C E N T R A L   P A R K', -40, -700)
  g.fillStyle = 'rgba(143,184,255,0.3)'
  label('B R O A D W A Y', -150, 520, -Math.PI / 2 + 0.2)
  g.restore()

  if (!tactical) return
  // Retícula táctica
  g.strokeStyle = 'rgba(143,184,255,0.06)'
  g.lineWidth = 1
  for (let x = 0; x <= WORLD.w; x += 82) {
    g.beginPath()
    g.moveTo(x, 0)
    g.lineTo(x, WORLD.h)
    g.stroke()
  }
  for (let y = 0; y <= WORLD.h; y += 82) {
    g.beginPath()
    g.moveTo(0, y)
    g.lineTo(WORLD.w, y)
    g.stroke()
  }
  g.strokeStyle = 'rgba(255,90,80,0.25)'
  g.setLineDash([4, 10])
  for (const r of [150, 300, 450]) {
    g.beginPath()
    g.arc(TOWER.x, TOWER.y, r, 0, Math.PI * 2)
    g.stroke()
  }
  g.setLineDash([])
}

