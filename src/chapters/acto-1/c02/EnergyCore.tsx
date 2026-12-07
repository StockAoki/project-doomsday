import { useEffect, useRef, type MutableRefObject } from 'react'
import { gsap } from 'gsap'
import { settings } from '../../../engine/settings'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'

/* ═══════════════════════════════════════════════════════════════
   Núcleo de energía del Teseracto + portal dimensional (Canvas 2D).
   Se controla con una ref de valores 0–1 que anima GSAP:
     power   energía del cubo (brillo, giro, arcos eléctricos)
     portal  apertura del portal (0 cerrado → 1 abierto)
     present presencia del cubo (0 = robado)
     alert   pedestal en rojo de emergencia
   ═══════════════════════════════════════════════════════════════ */

export interface CoreState {
  power: number
  portal: number
  present: number
  alert: number
}

const CUBE: [number, number, number][] = []
for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) CUBE.push([x, y, z])
const EDGES: [number, number][] = []
for (let i = 0; i < 8; i++)
  for (let j = i + 1; j < 8; j++) {
    const d = CUBE[i].reduce((acc, v, k) => acc + (v !== CUBE[j][k] ? 1 : 0), 0)
    if (d === 1) EDGES.push([i, j])
  }

interface Swirl {
  a: number
  r: number
  speed: number
  len: number
}

export function EnergyCore({ stateRef }: { stateRef: MutableRefObject<CoreState> }) {
  const host = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = host.current
    if (!el) return
    const canvas = document.createElement('canvas')
    canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block'
    el.appendChild(canvas)
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const reduced = prefersReducedMotion()
    let w = 1
    let h = 1
    let dpr = 1
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      w = el.clientWidth || 1
      h = el.clientHeight || 1
      canvas.width = w * dpr
      canvas.height = h * dpr
    }
    const ro = new ResizeObserver(resize)
    ro.observe(el)
    resize()

    const swirls: Swirl[] = Array.from({ length: reduced ? 90 : 260 }, () => ({
      a: Math.random() * Math.PI * 2,
      r: 0.15 + Math.random() * 0.95,
      speed: 0.4 + Math.random() * 0.8,
      len: 0.08 + Math.random() * 0.25,
    }))

    let time = 0
    let rotY = 0.6
    const tick = (_t: number, deltaMs: number) => {
      if (settings.get().paused) return
      const dt = Math.min(deltaMs / 1000, 0.1)
      time += dt
      const s = stateRef.current
      const m = Math.min(w, h)
      const cx = w / 2
      const cy = h / 2
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, w, h)
      ctx.globalCompositeOperation = 'lighter'

      // ── Portal ───────────────────────────────────────────
      if (s.portal > 0.001) {
        const R = s.portal * m * 0.46
        ctx.globalCompositeOperation = 'source-over'
        const hole = ctx.createRadialGradient(cx, cy, 0, cx, cy, R)
        hole.addColorStop(0, 'rgba(0,0,0,0.95)')
        hole.addColorStop(0.55, 'rgba(4,10,30,0.9)')
        hole.addColorStop(0.85, 'rgba(30,90,200,0.35)')
        hole.addColorStop(1, 'rgba(120,200,255,0)')
        ctx.fillStyle = hole
        ctx.beginPath()
        ctx.arc(cx, cy, R, 0, Math.PI * 2)
        ctx.fill()
        ctx.globalCompositeOperation = 'lighter'
        // Espiral de energía
        ctx.lineCap = 'round'
        for (const p of swirls) {
          const spd = (reduced ? 0.4 : 1) * p.speed * (1.6 / (0.3 + p.r))
          p.a += spd * dt
          const r = p.r * R
          const alpha = Math.min(1, s.portal * 1.4) * (0.25 + 0.75 * (1 - Math.abs(p.r - 0.85)))
          ctx.strokeStyle = `rgba(${140 + p.r * 90},${200 + p.r * 40},255,${alpha * 0.55})`
          ctx.lineWidth = 1 + p.r * 1.6
          ctx.beginPath()
          ctx.arc(cx, cy, r, p.a, p.a + p.len * (1.4 - p.r * 0.5))
          ctx.stroke()
        }
        // Borde
        ctx.strokeStyle = `rgba(190,235,255,${0.7 * s.portal})`
        ctx.lineWidth = 2.2
        ctx.shadowColor = '#7CC4FF'
        ctx.shadowBlur = 30
        ctx.beginPath()
        ctx.arc(cx, cy, R * 0.98, 0, Math.PI * 2)
        ctx.stroke()
        ctx.shadowBlur = 0
      }

      // ── Pedestal de contención ───────────────────────────
      const base = cy + m * 0.26
      ctx.strokeStyle = s.alert > 0.5 ? `rgba(255,80,80,${0.35 + 0.25 * Math.sin(time * 8)})` : 'rgba(140,200,255,0.35)'
      ctx.lineWidth = 1.2
      for (let i = 0; i < 3; i++) {
        ctx.beginPath()
        ctx.ellipse(cx, base, m * (0.16 + i * 0.05), m * (0.035 + i * 0.011), 0, 0, Math.PI * 2)
        ctx.stroke()
      }

      // ── Cubo ─────────────────────────────────────────────
      const pres = s.present
      if (pres > 0.001) {
        const p = s.power
        rotY += dt * (0.35 + p * 1.6) * (reduced ? 0.4 : 1)
        const rotX = 0.5 + Math.sin(time * 0.6) * 0.08
        const size = m * 0.11 * (0.85 + 0.15 * pres) * (1 + Math.sin(time * 6) * 0.015 * p)
        const project = (v: [number, number, number], k: number): [number, number] => {
          let [x, y, z] = v.map((c) => c * size * k) as [number, number, number]
          const cY = Math.cos(rotY)
          const sY = Math.sin(rotY)
          ;[x, z] = [x * cY - z * sY, x * sY + z * cY]
          const cX = Math.cos(rotX)
          const sX = Math.sin(rotX)
          ;[y, z] = [y * cX - z * sX, y * sX + z * cX]
          const f = (m * 0.9) / (m * 0.9 + z)
          return [cx + x * f, cy - m * 0.02 + y * f]
        }

        // Núcleo luminoso
        const glowR = size * (2.2 + p * 2.4)
        const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, glowR)
        g.addColorStop(0, `rgba(190,235,255,${(0.35 + p * 0.5) * pres})`)
        g.addColorStop(0.3, `rgba(60,150,255,${(0.18 + p * 0.3) * pres})`)
        g.addColorStop(1, 'rgba(0,40,120,0)')
        ctx.fillStyle = g
        ctx.beginPath()
        ctx.arc(cx, cy, glowR, 0, Math.PI * 2)
        ctx.fill()

        // Aristas (cubo exterior, interior y uniones)
        const outer = CUBE.map((v) => project(v, 1))
        const inner = CUBE.map((v) => project(v, 0.55))
        ctx.shadowColor = '#7CC4FF'
        ctx.shadowBlur = 12 + p * 22
        ctx.strokeStyle = `rgba(200,240,255,${0.85 * pres})`
        ctx.lineWidth = 1.6
        ctx.beginPath()
        for (const [a, b] of EDGES) {
          ctx.moveTo(...outer[a])
          ctx.lineTo(...outer[b])
          ctx.moveTo(...inner[a])
          ctx.lineTo(...inner[b])
        }
        ctx.stroke()
        ctx.strokeStyle = `rgba(120,190,255,${0.45 * pres})`
        ctx.lineWidth = 1
        ctx.beginPath()
        for (let i = 0; i < 8; i++) {
          ctx.moveTo(...outer[i])
          ctx.lineTo(...inner[i])
        }
        ctx.stroke()
        ctx.shadowBlur = 0

        // Arcos eléctricos con mucha energía
        if (p > 0.35 && !reduced) {
          const n = Math.floor((p - 0.3) * 6)
          ctx.strokeStyle = `rgba(180,230,255,${0.55 * pres})`
          ctx.lineWidth = 1.2
          for (let k = 0; k < n; k++) {
            if (Math.random() > 0.55) continue
            const ang = Math.random() * Math.PI * 2
            const len = size * (1.6 + Math.random() * 2.6 * p)
            let x = cx
            let y = cy
            ctx.beginPath()
            ctx.moveTo(x, y)
            const segs = 6
            for (let j = 1; j <= segs; j++) {
              const t = j / segs
              x = cx + Math.cos(ang) * len * t + (Math.random() - 0.5) * size * 0.5
              y = cy + Math.sin(ang) * len * t + (Math.random() - 0.5) * size * 0.5
              ctx.lineTo(x, y)
            }
            ctx.stroke()
          }
        }
      }

      ctx.globalCompositeOperation = 'source-over'
    }
    gsap.ticker.add(tick)
    return () => {
      gsap.ticker.remove(tick)
      ro.disconnect()
      canvas.remove()
    }
  }, [stateRef])

  return <div ref={host} className="absolute inset-0" />
}
