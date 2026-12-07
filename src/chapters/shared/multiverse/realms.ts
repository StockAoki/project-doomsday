/* Realidades del viaje multiversal (datos y funciones de dibujo). */

type Draw = (ctx: CanvasRenderingContext2D, w: number, h: number, t: number) => void

export interface Realm {
  id: string
  name: string
  note: string
  draw: Draw
}

const rng = (seed: number) => {
  let s = seed
  return () => ((s = (s * 9301 + 49297) % 233280) / 233280)
}

const STROKES = (() => {
  const r = rng(3)
  const pal = ['#E8734A', '#F2C14E', '#3D8BFF', '#4FD18B', '#D8203B', '#9B5CFF', '#FFF1DA']
  return Array.from({ length: 70 }, () => ({ x: r(), y: r(), a: r() * Math.PI, l: 0.08 + r() * 0.18, wd: 0.02 + r() * 0.04, c: pal[Math.floor(r() * pal.length)], v: (r() - 0.5) * 0.02 }))
})()
const SHAPES = (() => {
  const r = rng(11)
  return Array.from({ length: 14 }, () => ({ x: r(), y: 0.2 + r() * 0.6, s: 0.05 + r() * 0.08, k: Math.floor(r() * 3), ph: r() * 6 }))
})()
const TOWERS = (() => {
  const r = rng(5)
  return Array.from({ length: 26 }, (_, i) => ({ x: i / 26, w: 0.025 + r() * 0.03, h: 0.25 + r() * 0.5, layer: i % 3 }))
})()
const FLOATS = (() => {
  const r = rng(17)
  return Array.from({ length: 30 }, () => ({ x: r(), y: r(), s: 0.01 + r() * 0.03, v: 0.02 + r() * 0.05, c: r() > 0.5 ? '#7FD8FF' : '#C8B8FF' }))
})()
const STARS = (() => {
  const r = rng(29)
  return Array.from({ length: 120 }, () => ({ x: r() - 0.5, y: r() - 0.5, z: r() }))
})()

const cosmic: Draw = (ctx, w, h, t) => {
  ctx.fillStyle = '#05051a'
  ctx.fillRect(0, 0, w, h)
  for (const s of STARS) {
    const z = 1 - ((s.z + t * 0.05) % 1)
    const x = w / 2 + (s.x / (z + 0.1)) * w * 0.3
    const y = h / 2 + (s.y / (z + 0.1)) * h * 0.3
    ctx.fillStyle = `rgba(200,210,255,${0.3 + (1 - z) * 0.6})`
    ctx.fillRect(x, y, 2, 2)
  }
  for (let i = 0; i < 8; i++) {
    const k = ((i / 8 + t * 0.04) % 1)
    ctx.strokeStyle = `rgba(107,124,255,${(1 - k) * 0.5})`
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.ellipse(w / 2, h / 2, k * w * 0.6, k * h * 0.5, 0, 0, Math.PI * 2)
    ctx.stroke()
  }
}

const paint: Draw = (ctx, w, h, t) => {
  ctx.fillStyle = '#F3E6CC'
  ctx.fillRect(0, 0, w, h)
  ctx.lineCap = 'round'
  for (const s of STROKES) {
    ctx.strokeStyle = s.c
    ctx.globalAlpha = 0.75
    ctx.lineWidth = s.wd * h
    const a = s.a + Math.sin(t * 0.3 + s.x * 6) * 0.15
    const x = ((s.x + t * s.v) % 1 + 1) % 1
    ctx.beginPath()
    ctx.moveTo(x * w - Math.cos(a) * s.l * w * 0.5, s.y * h - Math.sin(a) * s.l * w * 0.5)
    ctx.quadraticCurveTo(x * w, s.y * h + Math.sin(t + s.y * 5) * 10, x * w + Math.cos(a) * s.l * w * 0.5, s.y * h + Math.sin(a) * s.l * w * 0.5)
    ctx.stroke()
  }
  ctx.globalAlpha = 1
}

const cartoon: Draw = (ctx, w, h, t) => {
  ctx.fillStyle = '#7FD0FF'
  ctx.fillRect(0, 0, w, h)
  ctx.lineWidth = 5
  ctx.strokeStyle = '#111'
  ctx.fillStyle = '#FFD84A'
  ctx.beginPath()
  ctx.arc(w * 0.8, h * 0.22, h * 0.08, 0, Math.PI * 2)
  ctx.fill()
  ctx.stroke()
  for (let i = 0; i < 3; i++) {
    const cx = ((i * 0.37 + t * 0.02) % 1.3) * w - w * 0.15
    ctx.fillStyle = '#fff'
    ctx.beginPath()
    ctx.ellipse(cx, h * (0.18 + i * 0.07), w * 0.07, h * 0.04, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.stroke()
  }
  ctx.fillStyle = '#5FD068'
  ctx.beginPath()
  ctx.moveTo(0, h)
  ctx.quadraticCurveTo(w * 0.25, h * 0.55, w * 0.5, h * 0.75)
  ctx.quadraticCurveTo(w * 0.75, h * 0.5, w, h * 0.7)
  ctx.lineTo(w, h)
  ctx.closePath()
  ctx.fill()
  ctx.stroke()
  for (const s of SHAPES) {
    const y = s.y * h + Math.sin(t * 1.5 + s.ph) * 8
    ctx.fillStyle = ['#FF6A8A', '#FFD84A', '#B98AF2'][s.k]
    ctx.beginPath()
    if (s.k === 0) ctx.arc(s.x * w, y, s.s * h * 0.5, 0, Math.PI * 2)
    else if (s.k === 1) ctx.rect(s.x * w - s.s * h * 0.4, y - s.s * h * 0.4, s.s * h * 0.8, s.s * h * 0.8)
    else {
      ctx.moveTo(s.x * w, y - s.s * h * 0.5)
      ctx.lineTo(s.x * w + s.s * h * 0.5, y + s.s * h * 0.4)
      ctx.lineTo(s.x * w - s.s * h * 0.5, y + s.s * h * 0.4)
      ctx.closePath()
    }
    ctx.fill()
    ctx.stroke()
  }
}

const abstract: Draw = (ctx, w, h, t) => {
  ctx.fillStyle = '#0c0c10'
  ctx.fillRect(0, 0, w, h)
  const V = [-1, 1].flatMap((x) => [-1, 1].flatMap((y) => [-1, 1].map((z) => [x, y, z])))
  const E = [[0, 1], [0, 2], [0, 4], [1, 3], [1, 5], [2, 3], [2, 6], [3, 7], [4, 5], [4, 6], [5, 7], [6, 7]]
  for (let k = 0; k < 7; k++) {
    const cx = w * (0.15 + (k % 4) * 0.24)
    const cy = h * (0.3 + Math.floor(k / 4) * 0.4)
    const sz = h * (0.07 + (k % 3) * 0.03)
    const a = t * (0.2 + k * 0.05)
    const b = t * 0.15 + k
    const P = V.map(([x, y, z]) => {
      const x1 = x * Math.cos(a) - z * Math.sin(a)
      const z1 = x * Math.sin(a) + z * Math.cos(a)
      const y1 = y * Math.cos(b) - z1 * Math.sin(b)
      return [cx + x1 * sz, cy + y1 * sz]
    })
    ctx.strokeStyle = k % 2 ? 'rgba(232,232,232,0.85)' : 'rgba(255,154,46,0.85)'
    ctx.lineWidth = 1.5
    ctx.beginPath()
    for (const [i, j] of E) {
      ctx.moveTo(P[i][0], P[i][1])
      ctx.lineTo(P[j][0], P[j][1])
    }
    ctx.stroke()
  }
}

const city: Draw = (ctx, w, h, t) => {
  const g = ctx.createLinearGradient(0, 0, 0, h)
  g.addColorStop(0, '#0a0420')
  g.addColorStop(1, '#2a0a3a')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, w, h)
  for (let layer = 2; layer >= 0; layer--) {
    for (const tw of TOWERS.filter((x) => x.layer === layer)) {
      const x = (((tw.x - t * 0.01 * (3 - layer)) % 1) + 1) % 1
      const th = tw.h * h * (0.6 + layer * 0.2)
      ctx.fillStyle = ['#140a2a', '#1c0e3a', '#24124a'][layer]
      ctx.fillRect(x * w, h * 0.72 - th, tw.w * w, th)
      ctx.fillStyle = layer === 0 ? 'rgba(90,200,255,0.8)' : 'rgba(255,90,200,0.5)'
      ctx.fillRect(x * w, h * 0.72 - th, tw.w * w, 2)
    }
  }
  ctx.strokeStyle = 'rgba(255,90,200,0.45)'
  ctx.lineWidth = 1
  for (let i = 0; i < 12; i++) {
    const y = h * 0.72 + Math.pow(((i / 12 + t * 0.05) % 1), 2) * h * 0.28
    ctx.beginPath()
    ctx.moveTo(0, y)
    ctx.lineTo(w, y)
    ctx.stroke()
  }
  for (let i = -6; i <= 6; i++) {
    ctx.beginPath()
    ctx.moveTo(w / 2 + i * w * 0.02, h * 0.72)
    ctx.lineTo(w / 2 + i * w * 0.18, h)
    ctx.stroke()
  }
}

const physics: Draw = (ctx, w, h, t) => {
  const g = ctx.createLinearGradient(0, 0, 0, h)
  g.addColorStop(0, '#1a3a3a')
  g.addColorStop(1, '#06141a')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, w, h)
  ctx.fillStyle = '#0c2424'
  ctx.beginPath()
  ctx.moveTo(0, 0)
  for (let x = 0; x <= w; x += 20) ctx.lineTo(x, h * 0.16 + Math.sin(x * 0.01 + t) * 12)
  ctx.lineTo(w, 0)
  ctx.closePath()
  ctx.fill()
  for (const f of FLOATS) {
    const y = (((f.y - t * f.v) % 1) + 1) % 1
    ctx.fillStyle = f.c
    ctx.globalAlpha = 0.8
    ctx.beginPath()
    ctx.ellipse(f.x * w + Math.sin(t + f.y * 9) * 20, y * h, f.s * h, f.s * h * 1.4, 0, 0, Math.PI * 2)
    ctx.fill()
  }
  ctx.globalAlpha = 1
  for (let i = 0; i < 2; i++) {
    const a = t * 0.6 + i * Math.PI
    ctx.fillStyle = i ? '#FFB43A' : '#7FD8FF'
    ctx.beginPath()
    ctx.arc(w * 0.5 + Math.cos(a) * w * 0.12, h * 0.55 + Math.sin(a) * h * 0.08, h * 0.04, 0, Math.PI * 2)
    ctx.fill()
  }
}

const e838: Draw = (ctx, w, h, t) => {
  const g = ctx.createLinearGradient(0, 0, 0, h)
  g.addColorStop(0, '#CFE6FF')
  g.addColorStop(1, '#5AA0FF')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, w, h)
  ctx.fillStyle = 'rgba(255,255,255,0.9)'
  ctx.beginPath()
  ctx.arc(w * 0.2, h * 0.25, h * 0.07, 0, Math.PI * 2)
  ctx.fill()
  for (const tw of TOWERS) {
    const th = tw.h * h * 0.7
    ctx.fillStyle = tw.layer === 0 ? '#E8F2FF' : tw.layer === 1 ? '#B8D2F0' : '#9AB8E0'
    ctx.fillRect(tw.x * w, h * 0.8 - th, tw.w * w * 1.3, th)
  }
  ctx.fillStyle = '#ffffff'
  ctx.fillRect(0, h * 0.8, w, h * 0.2)
  ctx.fillStyle = 'rgba(90,160,255,0.25)'
  ctx.fillRect(0, h * 0.8 + Math.sin(t) * 2, w, 3)
}

export const MOM_REALMS: Realm[] = [
  { id: 'cosmic', name: 'Entre universos', note: 'El portal de estrella los arrastra a una caída a través del multiverso.', draw: cosmic },
  { id: 'paint', name: 'Una realidad de pintura', note: 'Durante un instante, sus cuerpos se convierten en pintura.', draw: paint },
  { id: 'cartoon', name: 'Una realidad animada', note: 'Otro universo con aspecto de dibujo animado.', draw: cartoon },
  { id: 'abstract', name: 'Estructuras abstractas', note: 'Formas geométricas sin un lugar reconocible.', draw: abstract },
  { id: 'city', name: 'Una ciudad futurista', note: 'Rascacielos y luces de una realidad tecnológica distinta.', draw: city },
  { id: 'physics', name: 'Física alternativa', note: 'Un mundo donde las cosas no caen como en el nuestro.', draw: physics },
  { id: 'e838', name: 'Tierra-838', note: 'Llegada: una Nueva York parecida a la nuestra… pero no igual.', draw: e838 },
]

