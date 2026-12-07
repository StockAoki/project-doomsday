import { useEffect, useMemo, useRef, useState } from 'react'
import { audio } from '../../../engine/audio'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { makeGlow, useCanvasLoop } from '../../acto-1/c03/canvasLoop'
import { activateSite, patchBridge, type BridgeCtl, countOf, landPoints, networkEnergy, networkStability, onSphere, PHASE_LABEL, phaseOf, rotate, type SiteState, slerp, stepBridge, type V3 } from './bridgeModel'

/* ═══════════════════════════════════════════════════════════════
   PlanetaryBridgeSimulator · red de puentes de teletransportación
   alrededor de una Tierra en 3D (Canvas 2D con proyección propia:
   no abre un segundo contexto WebGL). Reutilizable.
   · ctl (BridgeCtl): lo pueden modificar las escenas por pasos.
   · interactive: tocar instalaciones, arrastrar para girar.
   · controls: botones Activar / Activar todas / Vista orbital /
     Simular traslado (si allowTransfer).
   · Todos los valores son FICTICIOS (simulación educativa).
   ═══════════════════════════════════════════════════════════════ */

const TILT = 0.38
const COL: Record<SiteState, string> = { off: '#6A7A86', charging: '#FFB84A', online: '#5AD8FF', lost: '#FF5A4A' }

export interface BridgeSimProps {
  ctl: BridgeCtl
  className?: string
  interactive?: boolean
  controls?: boolean
  allowTransfer?: boolean
  onActivate?: (id: string) => void
  onSelect?: (id: string) => void
  onTransfer?: () => void
  /** Texto del sello inferior. */
  tag?: string
}

interface Snap {
  energy: number
  stability: number
  online: number
  lost: number
  phase: ReturnType<typeof phaseOf>
  charges: Record<string, { state: SiteState; charge: number }>
  orbit: number
  transfer: number
}

const snapOf = (c: BridgeCtl): Snap => ({
  energy: networkEnergy(c),
  stability: networkStability(c),
  online: countOf(c, 'online'),
  lost: countOf(c, 'lost'),
  phase: phaseOf(c),
  charges: Object.fromEntries(c.sites.map((s) => [s.id, { ...c.run[s.id] }])),
  orbit: c.orbit,
  transfer: c.transfer,
})

export function PlanetaryBridgeSimulator({ ctl, className = '', interactive = true, controls = true, allowTransfer = false, onActivate, onSelect, onTransfer, tag = 'Simulación educativa · valores ficticios' }: BridgeSimProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const land = useMemo(() => landPoints(prefersReducedMotion() ? 900 : 1500), [])
  const glows = useMemo(() => ({ cyan: makeGlow('90,216,255', 96), red: makeGlow('255,90,74', 96), amber: makeGlow('255,184,74', 96), white: makeGlow('230,245,255', 160, 1) }), [])
  const proj = useRef<{ id: string; x: number; y: number; z: number }[]>([])
  const drag = useRef<{ x: number; yaw: number; moved: boolean } | null>(null)
  const orbitView = useRef(ctl.orbit)
  const [snap, setSnap] = useState<Snap>(() => snapOf(ctl))
  const [sel, setSel] = useState<string | null>(ctl.selected)

  useEffect(() => {
    const id = window.setInterval(() => setSnap(snapOf(ctl)), 150)
    return () => window.clearInterval(id)
  }, [ctl])

  useCanvasLoop(canvasRef, (g, w, h, dt, time) => {
    stepBridge(ctl, dt)
    orbitView.current += (ctl.orbit - orbitView.current) * Math.min(1, dt * 3)
    const shrink = 1 - ctl.transfer * 0.82
    const R = Math.min(w, h) * (0.36 - orbitView.current * 0.14) * shrink
    const cx = w / 2
    const cy = h / 2
    const P = (v: V3, lift = 1) => {
      const r = rotate(v, ctl.yaw, TILT)
      return { x: cx + r[0] * R * lift, y: cy - r[1] * R * lift, z: r[2] }
    }
    g.clearRect(0, 0, w, h)

    // halo y planeta
    g.globalCompositeOperation = 'lighter'
    g.globalAlpha = 0.35 + ctl.transfer * 0.6
    g.drawImage(glows.cyan, cx - R * 1.7, cy - R * 1.7, R * 3.4, R * 3.4)
    g.globalAlpha = 1
    g.globalCompositeOperation = 'source-over'
    const ocean = g.createRadialGradient(cx - R * 0.35, cy - R * 0.4, R * 0.1, cx, cy, R)
    ocean.addColorStop(0, '#3E8FC8')
    ocean.addColorStop(0.6, '#0F3E66')
    ocean.addColorStop(1, '#041426')
    g.fillStyle = ocean
    g.beginPath()
    g.arc(cx, cy, R, 0, Math.PI * 2)
    g.fill()

    // retícula
    g.strokeStyle = 'rgba(160,220,255,0.12)'
    g.lineWidth = 1
    for (let lat = -60; lat <= 60; lat += 30) {
      g.beginPath()
      let pen = false
      for (let lon = -180; lon <= 180; lon += 6) {
        const p = P(onSphere(lat, lon))
        if (p.z < 0) {
          pen = false
          continue
        }
        if (pen) g.lineTo(p.x, p.y)
        else g.moveTo(p.x, p.y)
        pen = true
      }
      g.stroke()
    }
    for (let lon = -180; lon < 180; lon += 30) {
      g.beginPath()
      let pen = false
      for (let lat = -84; lat <= 84; lat += 6) {
        const p = P(onSphere(lat, lon))
        if (p.z < 0) {
          pen = false
          continue
        }
        if (pen) g.lineTo(p.x, p.y)
        else g.moveTo(p.x, p.y)
        pen = true
      }
      g.stroke()
    }

    // tierra ilustrativa
    const dot = Math.max(1.2, R * 0.012)
    for (const v of land) {
      const p = P(v)
      if (p.z < 0.02) continue
      g.fillStyle = `rgba(${150 + p.z * 60},${200 + p.z * 40},${170},${0.25 + p.z * 0.6})`
      g.fillRect(p.x - dot / 2, p.y - dot / 2, dot, dot)
    }

    // borde atmosférico
    g.strokeStyle = 'rgba(150,220,255,0.55)'
    g.lineWidth = Math.max(1.5, R * 0.02)
    g.beginPath()
    g.arc(cx, cy, R * 1.01, 0, Math.PI * 2)
    g.stroke()

    // interferencia: banda roja que barre el planeta
    if (ctl.interference > 0.01) {
      const band = ((time * 0.45) % 1) * 2.6 - 1.3
      g.save()
      g.beginPath()
      g.arc(cx, cy, R * 1.02, 0, Math.PI * 2)
      g.clip()
      const gx = cx + band * R
      const grad = g.createLinearGradient(gx - R * 0.4, 0, gx + R * 0.4, 0)
      grad.addColorStop(0, 'rgba(255,60,40,0)')
      grad.addColorStop(0.5, `rgba(255,60,40,${0.35 * ctl.interference})`)
      grad.addColorStop(1, 'rgba(255,60,40,0)')
      g.fillStyle = grad
      g.fillRect(cx - R * 1.1, cy - R * 1.1, R * 2.2, R * 2.2)
      g.restore()
    }

    // puentes: arcos entre instalaciones consecutivas (anillo)
    const sites = ctl.sites
    const vecs = sites.map((s) => onSphere(s.lat, s.lon))
    for (let i = 0; i < sites.length; i++) {
      const a = sites[i]
      const b = sites[(i + 1) % sites.length]
      const ra = ctl.run[a.id]
      const rb = ctl.run[b.id]
      const live = ra.state === 'online' && rb.state === 'online'
      const broken = ra.state === 'lost' || rb.state === 'lost'
      if (!live && !broken && ra.state !== 'charging' && rb.state !== 'charging') continue
      const pts: { x: number; y: number; z: number }[] = []
      for (let k = 0; k <= 24; k++) {
        const t = k / 24
        pts.push(P(slerp(vecs[i], vecs[(i + 1) % sites.length], t), 1 + Math.sin(Math.PI * t) * 0.22))
      }
      g.lineWidth = live ? 2.2 : 1.2
      if (broken) {
        g.setLineDash([4, 6])
        g.strokeStyle = `rgba(255,90,74,${0.25 + Math.abs(Math.sin(time * 9 + i)) * 0.4})`
      } else g.strokeStyle = live ? 'rgba(90,216,255,0.85)' : 'rgba(255,184,74,0.35)'
      g.beginPath()
      let pen = false
      for (const p of pts) {
        if (p.z < -0.15) {
          pen = false
          continue
        }
        if (pen) g.lineTo(p.x, p.y)
        else g.moveTo(p.x, p.y)
        pen = true
      }
      g.stroke()
      g.setLineDash([])
      if (live) {
        const t = (time * 0.35 + i * 0.13) % 1
        const p = pts[Math.round(t * 24)]
        if (p.z > -0.15) {
          g.globalCompositeOperation = 'lighter'
          g.drawImage(glows.cyan, p.x - 10, p.y - 10, 20, 20)
          g.globalCompositeOperation = 'source-over'
        }
      }
    }

    // anillo de la red completa / traslado
    const on = countOf(ctl, 'online')
    if (on === sites.length || ctl.transfer > 0) {
      g.save()
      g.translate(cx, cy)
      g.scale(1, 0.32)
      g.strokeStyle = `rgba(150,235,255,${0.3 + 0.2 * Math.sin(time * 3) + ctl.transfer * 0.5})`
      g.lineWidth = 2 + ctl.transfer * 6
      g.beginPath()
      g.arc(0, 0, R * (1.45 + ctl.transfer * 0.3), 0, Math.PI * 2)
      g.stroke()
      g.restore()
    }
    if (ctl.transfer > 0.6) {
      g.globalCompositeOperation = 'lighter'
      g.globalAlpha = (ctl.transfer - 0.6) / 0.4
      g.drawImage(glows.white, cx - R * 3, cy - R * 3, R * 6, R * 6)
      g.globalAlpha = 1
      g.globalCompositeOperation = 'source-over'
    }

    // instalaciones
    const list: typeof proj.current = []
    sites.forEach((s, i) => {
      const p = P(vecs[i], 1.01)
      list.push({ id: s.id, ...p })
      const r = ctl.run[s.id]
      const front = p.z > -0.05
      g.globalAlpha = front ? 1 : 0.18
      const c = COL[r.state]
      if (front && r.state !== 'off') {
        g.globalCompositeOperation = 'lighter'
        const gl = r.state === 'lost' ? glows.red : r.state === 'charging' ? glows.amber : glows.cyan
        const s2 = 26 + (r.state === 'charging' ? Math.sin(time * 8) * 6 : 0)
        g.drawImage(gl, p.x - s2, p.y - s2, s2 * 2, s2 * 2)
        g.globalCompositeOperation = 'source-over'
      }
      g.fillStyle = c
      g.beginPath()
      g.arc(p.x, p.y, 4.5, 0, Math.PI * 2)
      g.fill()
      g.strokeStyle = c
      g.lineWidth = 1.5
      g.beginPath()
      g.arc(p.x, p.y, 8 + (r.state === 'charging' ? r.charge * 6 : 0), -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.max(0.02, r.charge))
      g.stroke()
      if (s.id === ctl.keep) {
        g.strokeStyle = '#FFD27A'
        g.lineWidth = 2
        g.beginPath()
        g.arc(p.x, p.y, 14, 0, Math.PI * 2)
        g.stroke()
      }
      if (s.id === ctl.selected && front) {
        g.strokeStyle = '#ffffff'
        g.setLineDash([3, 3])
        g.beginPath()
        g.arc(p.x, p.y, 18, 0, Math.PI * 2)
        g.stroke()
        g.setLineDash([])
      }
      if (r.state === 'lost' && front) {
        g.fillStyle = '#FFB4A0'
        for (let k = 0; k < 4; k++) {
          const a = time * 6 + k * 1.7 + i
          g.fillRect(p.x + Math.cos(a) * (6 + ((time * 20 + k * 5) % 12)), p.y + Math.sin(a) * (6 + ((time * 20 + k * 5) % 12)), 1.6, 1.6)
        }
      }
      g.globalAlpha = 1
    })
    proj.current = list
  })

  const pick = (id: string) => {
    patchBridge(ctl, { selected: id })
    setSel(id)
    onSelect?.(id)
    audio.sfx('select')
  }
  const activate = (id: string) => {
    if (activateSite(ctl, id)) {
      onActivate?.(id)
      audio.sfx('scan')
    }
  }
  const onDown = (e: React.PointerEvent) => {
    if (!interactive) return
    drag.current = { x: e.clientX, yaw: ctl.yaw, moved: false }
    patchBridge(ctl, { autoRotate: false })
  }
  const onMove = (e: React.PointerEvent) => {
    const d = drag.current
    if (!d) return
    const dx = e.clientX - d.x
    if (Math.abs(dx) > 3) d.moved = true
    patchBridge(ctl, { yaw: d.yaw + dx * 0.008 })
  }
  const onUp = (e: React.PointerEvent) => {
    const d = drag.current
    drag.current = null
    if (!d || d.moved || !canvasRef.current) return
    const rect = canvasRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    let best: string | null = null
    let bd = 24 * 24
    for (const p of proj.current) {
      if (p.z < -0.05) continue
      const dd = (p.x - x) ** 2 + (p.y - y) ** 2
      if (dd < bd) {
        bd = dd
        best = p.id
      }
    }
    if (best) pick(best)
  }

  const selSite = ctl.sites.find((s) => s.id === sel)
  const selRun = sel ? snap.charges[sel] : null
  const allOn = snap.online === ctl.sites.length
  const btn = 'rounded-full border px-[0.9cqw] py-[0.5cqh] font-hud text-[0.7cqw] font-bold uppercase tracking-[0.16em] text-white transition-colors hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-35'
  return (
    <div className={`${/\b(absolute|fixed)\b/.test(className) ? '' : 'relative'} ${className}`}>
      <canvas ref={canvasRef} className={`absolute inset-0 h-full w-full ${interactive ? 'cursor-grab active:cursor-grabbing' : ''}`} onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerLeave={() => (drag.current = null)} />
      {/* medidores */}
      <div className="pointer-events-none absolute left-[0.8cqw] top-[1cqh] w-[13cqw] space-y-[0.7cqh]">
        <p className="font-mono text-[0.58cqw] uppercase tracking-[0.2em]" style={{ color: snap.lost ? '#FF8A7A' : '#9FE8FF' }}>
          {PHASE_LABEL[snap.phase]}
        </p>
        {[
          { k: 'Energía de la red', v: snap.energy, c: '#5AD8FF' },
          { k: 'Estabilidad', v: snap.stability, c: snap.lost ? '#FF5A4A' : '#8AF0B4' },
        ].map((m) => (
          <div key={m.k}>
            <div className="flex justify-between font-mono text-[0.55cqw] uppercase tracking-[0.12em] text-white/70">
              <span>{m.k}</span>
              <span>{Math.round(m.v * 100)}%</span>
            </div>
            <div className="mt-[0.2cqh] h-[0.6cqh] bg-white/10">
              <div className="h-full transition-[width] duration-200" style={{ width: `${m.v * 100}%`, background: m.c }} />
            </div>
          </div>
        ))}
        <p className="font-mono text-[0.55cqw] uppercase tracking-[0.12em] text-white/60">
          Puentes en línea · {snap.online}/{ctl.sites.length}
          {snap.lost ? ` · perdidos ${snap.lost}` : ''}
        </p>
      </div>
      {/* lista de instalaciones */}
      <div className="absolute right-[0.8cqw] top-[1cqh] w-[12.5cqw] space-y-[0.3cqh]">
        {ctl.sites.map((s) => {
          const r = snap.charges[s.id]
          return (
            <button key={s.id} type="button" disabled={!interactive} onClick={(e) => (pick(s.id), e.currentTarget.blur())} className="flex w-full items-center gap-[0.4cqw] border bg-black/55 px-[0.4cqw] py-[0.25cqh] text-left" style={{ borderColor: sel === s.id ? '#fff' : 'rgb(255 255 255 / 0.12)' }}>
              <span className="size-[0.5cqw] shrink-0 rounded-full" style={{ background: COL[r.state] }} />
              <span className="flex-1 truncate font-mono text-[0.52cqw] uppercase tracking-[0.08em] text-white/80">
                {s.region}
                {s.id === ctl.keep ? ' ★' : ''}
              </span>
              <span className="h-[0.4cqh] w-[2.4cqw] bg-white/10">
                <span className="block h-full" style={{ width: `${r.charge * 100}%`, background: COL[r.state] }} />
              </span>
            </button>
          )
        })}
      </div>
      {selSite && selRun && (
        <div className="absolute bottom-[5.5cqh] right-[0.8cqw] w-[12.5cqw] border border-white/20 bg-black/75 px-[0.6cqw] py-[0.6cqh]">
          <p className="font-hud text-[0.72cqw] font-bold uppercase tracking-[0.1em] text-white">
            {selSite.name} · {selSite.region}
          </p>
          <p className="font-mono text-[0.52cqw] uppercase tracking-[0.1em] text-white/60">
            Estado: {{ off: 'apagada', charging: 'cargando', online: 'en línea', lost: 'conexión perdida' }[selRun.state]} · carga {Math.round(selRun.charge * 100)}%
          </p>
          <p className="font-mono text-[0.5cqw] uppercase tracking-[0.1em] text-white/40">Ubicación conceptual</p>
        </div>
      )}
      {controls && interactive && (
        <div className="absolute bottom-[1cqh] left-[0.8cqw] right-[0.8cqw] flex flex-wrap items-center gap-[0.4cqw]">
          <button type="button" className={btn} style={{ borderColor: '#FFB84A' }} disabled={!sel || selRun?.state !== 'off'} onClick={(e) => (sel && activate(sel), e.currentTarget.blur())}>
            Activar instalación
          </button>
          <button type="button" className={btn} style={{ borderColor: '#5AD8FF' }} disabled={allOn || snap.lost > 0} onClick={(e) => (ctl.sites.forEach((s) => activate(s.id)), e.currentTarget.blur())}>
            Activar todas
          </button>
          <button type="button" className={btn} style={{ borderColor: 'rgb(255 255 255 / 0.4)' }} onClick={(e) => (patchBridge(ctl, { orbit: ctl.orbit > 0.5 ? 0 : 1 }), setSnap(snapOf(ctl)), e.currentTarget.blur())}>
            {snap.orbit > 0.5 ? 'Vista cercana' : 'Vista orbital'}
          </button>
          {allowTransfer && (
            <button type="button" className={btn} style={{ borderColor: '#BFF4FF' }} disabled={!allOn || snap.transfer > 0} onClick={(e) => (onTransfer?.(), e.currentTarget.blur())}>
              Simular traslado
            </button>
          )}
          <span className="ml-auto font-mono text-[0.52cqw] uppercase tracking-[0.15em] text-[#7FC8FF]">{tag}</span>
        </div>
      )}
    </div>
  )
}
