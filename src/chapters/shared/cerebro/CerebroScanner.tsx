import { useLayoutEffect, useRef, useState } from 'react'
import { audio } from '../../../engine/audio'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { localPoint, makeGlow, useCanvasLoop } from '../../acto-1/c03/canvasLoop'
import { angDiff, type CerebroTarget, IDENTIFY_TIME, onSphere, rotate, type V3 } from './cerebroModel'

/* ═══════════════════════════════════════════════════════════════
   CerebroScanner (Capítulo 15 · reutilizable · SIMULACIÓN EDUCATIVA).
   Cámara esférica de Cerebro en Canvas 2D con proyección 3D propia
   (más ligera que un segundo contexto WebGL en una laptop):
   · retícula esférica, ondas de detección, partículas azules;
   · barrido que detecta señales y las identifica poco a poco;
   · señales identificadas seleccionables (onSelect);
   · contador real de señales identificadas, pausa y reinicio;
   · arrastrar = girar la cámara (y giro lento automático).
   `revealAll` lo convierte en selector (todas las señales ya
   identificadas), para reutilizarlo como selector de los X-Men.
   DPR ≤ 1.25, se congela con la pausa global (P).
   ═══════════════════════════════════════════════════════════════ */

export interface CerebroScannerProps {
  targets: CerebroTarget[]
  /** Señales ya identificadas al montar (p. ej., desde LocalStorage). */
  initial?: string[]
  /** Modo selector: todas las señales aparecen identificadas. */
  revealAll?: boolean
  selected?: string | null
  onSelect?: (id: string) => void
  onDiscover?: (id: string) => void
  onReset?: () => void
  autoStart?: boolean
  operator?: string
  className?: string
  /** Muestra los botones de escaneo / reinicio. */
  controls?: boolean
}

interface Mote {
  p: V3
  v: number
  life: number
}

const LAT_RINGS = 11
const LON_POINTS = 44

export function CerebroScanner({ targets, initial = [], revealAll = false, selected = null, onSelect, onDiscover, onReset, autoStart = true, operator = 'Fio', className = '', controls = true }: CerebroScannerProps) {
  const ref = useRef<HTMLCanvasElement>(null)
  const reduced = prefersReducedMotion()
  const [found, setFound] = useState<string[]>(() => (revealAll ? targets.map((t) => t.id) : initial.filter((id) => targets.some((t) => t.id === id))))
  const [scanning, setScanning] = useState(autoStart && !revealAll)
  const st = useRef({ yaw: 0.4, pitch: -0.32, sweep: 0, wave: 0, time: 0, detected: {} as Record<string, number>, drag: null as null | { x: number; y: number; moved: number }, hits: [] as { id: string; x: number; y: number; r: number }[] })
  const foundRef = useRef(found)
  const scanRef = useRef(scanning)
  const selRef = useRef(selected)
  useLayoutEffect(() => {
    foundRef.current = found
    scanRef.current = scanning
    selRef.current = selected
  })
  const cache = useRef<{ lattice: { p: V3; lon: number }[]; motes: Mote[]; glow: HTMLCanvasElement; gold: HTMLCanvasElement } | null>(null)

  useCanvasLoop(ref, (g, w, h, dt) => {
    if (!cache.current) {
      const lattice: { p: V3; lon: number }[] = []
      for (let i = 1; i < LAT_RINGS; i++) {
        const lat = -Math.PI / 2 + (i / LAT_RINGS) * Math.PI
        const n = Math.max(8, Math.round(LON_POINTS * Math.cos(lat)))
        for (let k = 0; k < n; k++) {
          const lon = (k / n) * Math.PI * 2
          lattice.push({ p: onSphere(lat, lon), lon })
        }
      }
      const motes = Array.from({ length: reduced ? 60 : 170 }, () => ({ p: onSphere((Math.random() - 0.5) * 2.6, Math.random() * Math.PI * 2), v: 0.08 + Math.random() * 0.2, life: Math.random() }))
      cache.current = { lattice, motes, glow: makeGlow('90,180,255', 64, 1), gold: makeGlow('255,214,90', 96, 1) }
    }
    const C = cache.current
    const s = st.current
    s.time += dt
    if (!s.drag) s.yaw += dt * (reduced ? 0.02 : 0.07)
    if (scanRef.current) s.sweep = (s.sweep + dt * (reduced ? 0.5 : 0.9)) % (Math.PI * 2)
    s.wave = (s.wave + dt / 2.2) % 1

    const cx = w / 2
    const cy = h * 0.5
    const R = Math.min(w, h) * 0.4
    const D = 3.2
    const proj = (p: V3) => {
      const [x, y, z] = rotate(p, s.yaw, s.pitch)
      const k = 2.6 / (D - z)
      return { x: cx + x * R * k, y: cy - y * R * k, z, k }
    }

    g.clearRect(0, 0, w, h)
    const bg = g.createRadialGradient(cx, cy, 0, cx, cy, R * 1.5)
    bg.addColorStop(0, '#0b2448')
    bg.addColorStop(0.6, '#051226')
    bg.addColorStop(1, '#01040c')
    g.fillStyle = bg
    g.fillRect(0, 0, w, h)

    // Retícula esférica (paneles de la cámara)
    for (const pt of C.lattice) {
      const q = proj(pt.p)
      const near = (q.z + 1) / 2
      const hot = scanRef.current ? Math.max(0, 1 - Math.abs(angDiff(pt.lon, s.sweep)) / 0.16) : 0
      g.globalAlpha = 0.12 + near * 0.45 + hot * 0.5
      g.fillStyle = hot > 0.2 ? '#DDF2FF' : '#4FA8FF'
      const sz = (1 + near * 1.4 + hot * 1.5) * q.k
      g.fillRect(q.x - sz / 2, q.y - sz / 2, sz, sz)
    }
    g.globalAlpha = 1

    // Ondas de detección desde el centro
    for (let k = 0; k < 3; k++) {
      const r = (s.wave + k / 3) % 1
      g.globalAlpha = (1 - r) * 0.5
      g.strokeStyle = '#7CC8FF'
      g.lineWidth = 1.5
      g.beginPath()
      g.ellipse(cx, cy, r * R * 1.1, r * R * 1.1 * 0.92, 0, 0, Math.PI * 2)
      g.stroke()
    }
    g.globalAlpha = 1

    // Pasarela y plataforma central con Charles
    g.strokeStyle = 'rgba(200,215,235,0.55)'
    g.lineWidth = Math.max(2, R * 0.03)
    g.beginPath()
    g.moveTo(cx, h)
    g.lineTo(cx, cy + R * 0.08)
    g.stroke()
    g.fillStyle = 'rgba(180,200,225,0.35)'
    g.beginPath()
    g.ellipse(cx, cy + R * 0.08, R * 0.16, R * 0.05, 0, 0, Math.PI * 2)
    g.fill()
    g.globalCompositeOperation = 'lighter'
    const pulse = 0.7 + 0.3 * Math.sin(s.time * 3)
    g.globalAlpha = scanRef.current ? pulse : 0.45
    g.drawImage(C.glow, cx - R * 0.22, cy - R * 0.3, R * 0.44, R * 0.44)
    g.globalAlpha = 1
    g.globalCompositeOperation = 'source-over'
    g.fillStyle = '#C8D6EA'
    g.beginPath()
    g.arc(cx, cy - R * 0.09, R * 0.035, 0, Math.PI * 2)
    g.fill()
    g.beginPath()
    g.moveTo(cx - R * 0.05, cy + R * 0.07)
    g.quadraticCurveTo(cx, cy - R * 0.08, cx + R * 0.05, cy + R * 0.07)
    g.fill()

    // Partículas azules
    g.globalCompositeOperation = 'lighter'
    for (const m of C.motes) {
      m.life += dt * m.v
      if (m.life > 1) {
        m.life = 0
        m.p = onSphere((Math.random() - 0.5) * 2.6, Math.random() * Math.PI * 2)
      }
      const f = 1 - m.life * 0.85
      const q = proj([m.p[0] * f, m.p[1] * f, m.p[2] * f])
      const sz = (4 + 6 * (1 - m.life)) * q.k
      g.globalAlpha = Math.sin(m.life * Math.PI) * 0.7
      g.drawImage(C.glow, q.x - sz / 2, q.y - sz / 2, sz, sz)
    }
    g.globalAlpha = 1
    g.globalCompositeOperation = 'source-over'

    // Meridiano de barrido
    if (scanRef.current) {
      g.strokeStyle = 'rgba(220,240,255,0.65)'
      g.lineWidth = 2
      g.beginPath()
      for (let i = 0; i <= 24; i++) {
        const q = proj(onSphere(-Math.PI / 2 + (i / 24) * Math.PI, s.sweep))
        if (i) g.lineTo(q.x, q.y)
        else g.moveTo(q.x, q.y)
      }
      g.stroke()
    }

    // Señales
    const hits: typeof s.hits = []
    const fz = Math.max(11, R * 0.055)
    for (const t of targets) {
      const q = proj(onSphere(t.lat, t.lon))
      const isFound = foundRef.current.includes(t.id)
      if (!isFound && scanRef.current && s.detected[t.id] === undefined && Math.abs(angDiff(t.lon, s.sweep)) < 0.09) {
        s.detected[t.id] = s.time
        audio.sfx('hover')
      }
      const det = s.detected[t.id]
      if (!isFound && det !== undefined && s.time - det > IDENTIFY_TIME) {
        const next = [...foundRef.current, t.id]
        foundRef.current = next
        setFound(next)
        onDiscover?.(t.id)
        audio.sfx('scan')
      }
      const front = 0.35 + 0.65 * ((q.z + 1) / 2)
      if (isFound) {
        const sel = selRef.current === t.id
        g.globalCompositeOperation = 'lighter'
        g.globalAlpha = front
        const gs = (sel ? 90 : 56) * q.k
        g.drawImage(C.gold, q.x - gs / 2, q.y - gs / 2, gs, gs)
        g.globalCompositeOperation = 'source-over'
        g.fillStyle = t.color
        g.beginPath()
        g.arc(q.x, q.y, (sel ? 7 : 5) * q.k, 0, Math.PI * 2)
        g.fill()
        if (sel) {
          g.strokeStyle = '#FFE27A'
          g.lineWidth = 2
          g.beginPath()
          g.arc(q.x, q.y, 14 * q.k + Math.sin(s.time * 4) * 2, 0, Math.PI * 2)
          g.stroke()
        }
        if (q.z > -0.35) {
          g.font = `700 ${fz}px Rajdhani, sans-serif`
          g.fillStyle = '#FFFFFF'
          g.textAlign = 'left'
          g.fillText(t.name.toUpperCase(), q.x + 10 * q.k, q.y - 2)
          if (t.tag) {
            g.font = `500 ${fz * 0.78}px "IBM Plex Mono", monospace`
            g.fillStyle = '#9FD0FF'
            g.fillText(t.tag, q.x + 10 * q.k, q.y + fz * 0.85)
          }
        }
        hits.push({ id: t.id, x: q.x, y: q.y, r: 22 * q.k })
        g.globalAlpha = 1
      } else if (det !== undefined) {
        const prog = Math.min(1, (s.time - det) / IDENTIFY_TIME)
        g.globalAlpha = front
        g.strokeStyle = '#FFFFFF'
        g.lineWidth = 1.5
        g.beginPath()
        g.arc(q.x, q.y, (6 + 10 * (1 - prog)) * q.k, -Math.PI / 2, -Math.PI / 2 + prog * Math.PI * 2)
        g.stroke()
        g.font = `600 ${fz * 0.75}px "IBM Plex Mono", monospace`
        g.fillStyle = '#DDF2FF'
        g.textAlign = 'left'
        g.fillText('IDENTIFICANDO…', q.x + 10 * q.k, q.y + 3)
        g.globalAlpha = 1
      } else {
        g.globalAlpha = front * (0.25 + 0.2 * Math.sin(s.time * 2 + t.lon * 5))
        g.fillStyle = '#9FD0FF'
        g.beginPath()
        g.arc(q.x, q.y, 2.5 * q.k, 0, Math.PI * 2)
        g.fill()
        g.globalAlpha = 1
      }
    }
    s.hits = hits
  })

  const down = (e: React.PointerEvent<HTMLCanvasElement>) => {
    st.current.drag = { x: e.clientX, y: e.clientY, moved: 0 }
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  const move = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const d = st.current.drag
    if (!d) return
    const dx = e.clientX - d.x
    const dy = e.clientY - d.y
    d.moved += Math.abs(dx) + Math.abs(dy)
    d.x = e.clientX
    d.y = e.clientY
    st.current.yaw += dx * 0.006
    st.current.pitch = Math.max(-1.1, Math.min(1.1, st.current.pitch + dy * 0.004))
  }
  const up = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const d = st.current.drag
    st.current.drag = null
    if (!d || d.moved > 6 || !onSelect) return
    const p = localPoint(e.currentTarget, e)
    const hit = st.current.hits.find((hh) => Math.hypot(hh.x - p.x, hh.y - p.y) < Math.max(18, hh.r))
    if (hit) {
      onSelect(hit.id)
      audio.sfx('select')
    }
  }
  const reset = () => {
    st.current.detected = {}
    st.current.sweep = 0
    st.current.yaw = 0.4
    st.current.pitch = -0.32
    const next = revealAll ? targets.map((t) => t.id) : []
    foundRef.current = next
    setFound(next)
    setScanning(!revealAll)
    onReset?.()
    audio.sfx('boot')
  }

  const btn = 'border px-[0.8cqw] py-[0.5cqh] font-hud text-[0.72cqw] font-bold uppercase tracking-[0.18em] text-white transition-colors hover:bg-white/10'
  return (
    <div className={`${/\b(absolute|fixed)\b/.test(className) ? '' : 'relative'} overflow-hidden border border-[#5AB8FF]/35 bg-[#01040c] ${className}`}>
      <canvas ref={ref} className="absolute inset-0 h-full w-full cursor-grab touch-none active:cursor-grabbing" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={() => (st.current.drag = null)} aria-label="Cámara esférica de Cerebro (arrastra para girar)" />
      <div className="pointer-events-none absolute left-[1cqw] top-[1.2cqh]">
        <p className="font-mono text-[0.62cqw] uppercase tracking-[0.3em] text-[#9FD0FF]">Operadora {operator}</p>
        <p className="font-hud text-[0.95cqw] font-bold uppercase tracking-[0.2em] text-white">
          Sistema Cerebro <span className="text-[#5BE3A0]">en línea</span>
        </p>
        <p className="mt-[0.4cqh] font-mono text-[0.58cqw] uppercase tracking-[0.2em] text-white/50">
          {revealAll ? 'Modo selector' : scanning ? 'Escaneo en curso' : 'Escaneo en pausa'} · arrastra para girar
        </p>
      </div>
      <div className="absolute right-[1cqw] top-[1.2cqh] flex flex-col items-end gap-[0.6cqh]">
        <p className="font-mono text-[0.62cqw] uppercase tracking-[0.2em] text-[#9FD0FF]">Señales identificadas</p>
        <p className="font-display text-[2cqw] leading-none text-white">
          {found.length}
          <span className="text-[1.1cqw] text-white/45"> / {targets.length}</span>
        </p>
        {controls && (
          <div className="flex gap-[0.4cqw]">
            {!revealAll && (
              <button type="button" className={btn} style={{ borderColor: '#5AB8FF88' }} onClick={(e) => (setScanning((v) => !v), audio.sfx('select'), e.currentTarget.blur())}>
                {scanning ? 'Pausar' : 'Escanear'}
              </button>
            )}
            <button type="button" className={btn} style={{ borderColor: 'rgb(255 255 255 / 0.3)' }} onClick={(e) => (reset(), e.currentTarget.blur())}>
              Reiniciar
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
