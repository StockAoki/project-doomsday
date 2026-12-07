import { useRef, useState } from 'react'
import { audio } from '../../../engine/audio'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { useStore } from '../../../lib/createStore'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { localPoint, makeGlow, useCanvasLoop } from '../../acto-1/c03/canvasLoop'
import { Caveat, Head12, Panel } from '../../acto-3/c12/kit12'
import { useBeats } from '../../acto-3/c12/useBeats'
import { Stance } from '../../acto-3/c13/kit13'
import { Source } from '../../shared/tva/TvaKit'
import { CHARLES_SKILLS, ERIK_LIFE, FIRST_CLASS, IDEALS } from './content15'
import { addTo15, btn15, c15, CAST15, CEREBRO, type IdealView, MAG, MAG_PURPLE, PAL15, setView15, sfx15, X_YELLOW } from './data15'
import { Confirmed, Face15, FactList, XPanel } from './kit15'

/* ═══════════════════════════════════════════════════════════════
   Escenas 4–6 del Capítulo 15: Charles Xavier, Erik Lehnsherr y
   «Dos amigos, dos ideales» (X-Men: First Class).
   ═══════════════════════════════════════════════════════════════ */

/* ───────────── Ondas telepáticas (Canvas 2D) ───────────── */

interface Mind {
  x: number
  y: number
  far: boolean
}

function TelepathyWaves({ mode, className = '' }: { mode: number; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const reduced = prefersReducedMotion()
  const st = useRef<{ minds: Mind[]; glow: HTMLCanvasElement | null; t: number }>({ minds: [], glow: null, t: 0 })
  useCanvasLoop(ref, (g, w, h, dt) => {
    const s = st.current
    if (!s.glow) {
      s.glow = makeGlow('90,184,255', 96, 1)
      s.minds = Array.from({ length: 26 }, (_, i) => {
        const a = (i / 26) * Math.PI * 2 + (i % 3) * 0.3
        const r = 0.18 + ((i * 37) % 100) / 100 * 0.32
        return { x: 0.5 + Math.cos(a) * r, y: 0.5 + Math.sin(a) * r * 0.85, far: r > 0.38 }
      })
    }
    s.t += dt * (reduced ? 0.4 : 1)
    const cx = w / 2
    const cy = h / 2
    g.clearRect(0, 0, w, h)
    const R = Math.min(w, h) * 0.6
    // ondas
    const count = mode === 3 ? 6 : 4
    for (let k = 0; k < count; k++) {
      const r = ((s.t * (mode === 3 ? 0.35 : 0.25) + k / count) % 1)
      g.globalAlpha = (1 - r) * (mode === 2 ? 0.25 : 0.55)
      g.strokeStyle = CEREBRO
      g.lineWidth = mode === 3 ? 2.5 : 1.5
      g.beginPath()
      g.ellipse(cx, cy, r * R * (mode === 3 ? 1.3 : 0.9), r * R * 0.75 * (mode === 3 ? 1.3 : 0.9), 0, 0, Math.PI * 2)
      g.stroke()
    }
    g.globalAlpha = 1
    // mentes
    for (const [i, m] of s.minds.entries()) {
      const x = m.x * w
      const y = m.y * h
      const linked = mode === 3 || (mode === 0 && !m.far) || (mode === 1 && i % 4 === 0) || mode === 2
      if (linked) {
        g.globalAlpha = 0.25 + 0.25 * Math.sin(s.t * 3 + i)
        g.strokeStyle = mode === 2 ? '#FFFFFF' : '#9FD8FF'
        g.lineWidth = 1
        g.beginPath()
        g.moveTo(cx, cy)
        if (mode === 1) g.quadraticCurveTo((cx + x) / 2, Math.min(cy, y) - h * 0.15, x, y)
        else g.lineTo(x, y)
        g.stroke()
      }
      g.globalAlpha = 1
      g.globalCompositeOperation = 'lighter'
      const sz = (linked ? 26 : 14) * (mode === 2 && linked ? 1 + 0.1 * Math.sin(s.t * 8) : 1)
      g.drawImage(s.glow, x - sz / 2, y - sz / 2, sz, sz)
      g.globalCompositeOperation = 'source-over'
      g.fillStyle = mode === 2 && linked ? '#FFFFFF' : '#CFE8FF'
      g.beginPath()
      g.arc(x, y, 2.6, 0, Math.PI * 2)
      g.fill()
    }
    // Charles en el centro
    g.globalCompositeOperation = 'lighter'
    g.drawImage(s.glow, cx - 60, cy - 60, 120, 120)
    g.globalCompositeOperation = 'source-over'
    g.fillStyle = '#E8F4FF'
    g.beginPath()
    g.arc(cx, cy - 8, 10, 0, Math.PI * 2)
    g.fill()
    g.beginPath()
    g.moveTo(cx - 16, cy + 22)
    g.quadraticCurveTo(cx, cy - 4, cx + 16, cy + 22)
    g.fill()
  })
  return <canvas ref={ref} className={className} aria-hidden />
}

/* ───────────── Escena 4 · Charles Xavier ───────────── */

export const CHARLES_STEPS = 3

export function CharlesXavier({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [sel, setSel] = useState(CHARLES_SKILLS[0].id)
  const { charlesSeen } = useStore(c15)
  useBeats(root, step, ({ reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL15.cerebro, mode: 'electric', intensity: 0.22 })
  })
  const sk = CHARLES_SKILLS.find((s) => s.id === sel)!
  const open = (id: string) => {
    setSel(id)
    addTo15('charlesSeen', id)
    audio.sfx('scan')
  }
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Head12 kicker="Escena 4 · Profesor X" title="Charles Xavier" color={CEREBRO} sub="El telépata que fundó los X-Men." />
      <div className="js-s0 invisible absolute left-[4cqw] top-[30cqh] h-[56cqh] w-[48cqw] border border-[#5AB8FF]/25 bg-[#020814]/70">
        <TelepathyWaves mode={step >= 1 ? sk.wave : 0} className="absolute inset-0 h-full w-full" />
        <p className="absolute bottom-[1cqh] left-[1cqw] font-mono text-[0.58cqw] uppercase tracking-[0.2em] text-[#9FD0FF]">Ondas telepáticas · representación visual</p>
        <Source kind="sim" className="absolute bottom-[1cqh] right-[1cqw]" />
      </div>
      <div className="absolute right-[4cqw] top-[18cqh] w-[40cqw]">
        <div className="js-s0 invisible flex gap-[1cqw]">
          <Face15 p={CAST15.charles} className="h-[20cqh] w-[11cqw] shrink-0" />
          <div className="space-y-[0.6cqh] font-body text-[0.92cqw] leading-snug text-white/80">
            <p>
              <b className="text-white">Trilogía original, Logan:</b> Patrick Stewart.
            </p>
            <p>
              <b className="text-white">Versión joven (First Class → Dark Phoenix):</b> James McAvoy.
            </p>
            <p>Usa silla de ruedas desde First Class. Dirige la escuela para jóvenes mutantes.</p>
          </div>
        </div>
        <XPanel className="js-s1 invisible mt-[1.6cqh]" title="Expediente · habilidades" code={`Consultadas ${charlesSeen.length}/${CHARLES_SKILLS.length}`} color={CEREBRO}>
          <div className="flex flex-wrap gap-[0.4cqw]">
            {CHARLES_SKILLS.map((s) => (
              <button key={s.id} type="button" onClick={(e) => (open(s.id), e.currentTarget.blur())} className="border px-[0.6cqw] py-[0.4cqh] font-hud text-[0.72cqw] font-bold uppercase tracking-[0.1em] text-white" style={{ borderColor: sel === s.id ? X_YELLOW : 'rgb(90 184 255 / 0.4)', background: sel === s.id ? 'rgb(255 199 44 / 0.15)' : 'transparent' }}>
                {charlesSeen.includes(s.id) ? '✓ ' : ''}
                {s.tab}
              </button>
            ))}
          </div>
          <div key={sk.id} className="mt-[1.2cqh] min-h-[11cqh]">
            <div className="flex items-center gap-[0.8cqw]">
              <p className="font-display text-[1.6cqw] uppercase leading-none text-white">{sk.t}</p>
              <Source kind={sk.src} />
            </div>
            <p className="mt-[0.8cqh] font-body text-[1cqw] leading-snug text-white/85">{sk.d}</p>
          </div>
        </XPanel>
        <Confirmed className="js-s2 invisible mt-[1.6cqh]" actor="Patrick Stewart" />
      </div>
    </div>
  )
}

/* ───────────── Simulación magnética (Canvas 2D) ───────────── */

type MagMode = 'attract' | 'repel' | 'levitate'

interface Piece {
  x: number
  y: number
  vx: number
  vy: number
  kind: 0 | 1 | 2
  a: number
  va: number
}

function MagnetField({ mode, power, className = '' }: { mode: MagMode; power: number; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const st = useRef<{ pieces: Piece[]; fx: number; fy: number; t: number; w: number; h: number }>({ pieces: [], fx: 0.5, fy: 0.5, t: 0, w: 1, h: 1 })
  useCanvasLoop(ref, (g, w, h, dt) => {
    const s = st.current
    s.w = w
    s.h = h
    if (!s.pieces.length) s.pieces = Array.from({ length: 34 }, (_, i) => ({ x: ((i * 61) % 100) / 100 * w, y: h * 0.86 + ((i * 13) % 10), vx: 0, vy: 0, kind: (i % 3) as 0 | 1 | 2, a: i, va: 0 }))
    s.t += dt
    const cx = s.fx * w
    const cy = s.fy * h
    g.clearRect(0, 0, w, h)
    // líneas de campo
    g.strokeStyle = MAG_PURPLE
    for (let k = 1; k <= 5; k++) {
      g.globalAlpha = 0.12 + power * 0.18
      g.lineWidth = 1
      g.setLineDash([4, 6])
      g.lineDashOffset = (mode === 'repel' ? 1 : -1) * s.t * 30 * power
      g.beginPath()
      g.ellipse(cx, cy, k * 28 * (0.6 + power), k * 18 * (0.6 + power), 0, 0, Math.PI * 2)
      g.stroke()
    }
    g.setLineDash([])
    g.globalAlpha = 1
    // piezas
    s.pieces.forEach((p, i) => {
      const dx = cx - p.x
      const dy = cy - p.y
      const d = Math.max(20, Math.hypot(dx, dy))
      const f = power * 900
      if (mode === 'attract') {
        const want = 40 + (i % 6) * 8
        const k = (d - want) / d
        p.vx += (dx * k * f) / (d * 40) * dt
        p.vy += (dy * k * f) / (d * 40) * dt
      } else if (mode === 'repel') {
        p.vx -= (dx / d) * (f / Math.max(60, d)) * dt * 6
        p.vy -= (dy / d) * (f / Math.max(60, d)) * dt * 6
        p.vy += 300 * dt * (1 - power)
      } else {
        const ang = (i / s.pieces.length) * Math.PI * 2 + s.t * 0.8
        const tx = cx + Math.cos(ang) * (60 + (i % 3) * 30) * (0.6 + power)
        const ty = cy + Math.sin(ang) * (36 + (i % 3) * 18) * (0.6 + power)
        p.vx += (tx - p.x) * 6 * dt
        p.vy += (ty - p.y) * 6 * dt
      }
      if (power < 0.05) p.vy += 600 * dt
      p.vx *= 0.92
      p.vy *= 0.92
      p.x = Math.max(6, Math.min(w - 6, p.x + p.vx * dt * 10))
      p.y = Math.max(6, Math.min(h - 8, p.y + p.vy * dt * 10))
      p.va = p.va * 0.95 + (p.vx * 0.002)
      p.a += p.va
      g.save()
      g.translate(p.x, p.y)
      g.rotate(p.a)
      const grad = g.createLinearGradient(-8, -8, 8, 8)
      grad.addColorStop(0, '#F2F4F8')
      grad.addColorStop(0.5, '#8A929E')
      grad.addColorStop(1, '#C8D0DA')
      g.fillStyle = grad
      if (p.kind === 0) g.fillRect(-10, -3, 20, 6)
      else if (p.kind === 1) {
        g.beginPath()
        g.arc(0, 0, 6, 0, Math.PI * 2)
        g.fill()
      } else {
        g.fillRect(-4, -9, 8, 18)
        g.fillRect(-7, -9, 14, 4)
      }
      g.restore()
    })
    // foco del campo
    g.globalAlpha = 0.5 + 0.3 * Math.sin(s.t * 4)
    g.strokeStyle = MAG
    g.lineWidth = 2
    g.beginPath()
    g.arc(cx, cy, 10, 0, Math.PI * 2)
    g.stroke()
    g.globalAlpha = 1
  })
  const move = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const p = localPoint(e.currentTarget, e)
    st.current.fx = Math.max(0.05, Math.min(0.95, p.x / p.w))
    st.current.fy = Math.max(0.1, Math.min(0.9, p.y / p.h))
  }
  return <canvas ref={ref} className={`touch-none ${className}`} onPointerMove={move} onPointerDown={move} aria-label="Simulación: objetos metálicos y un campo magnético (mueve el puntero)" />
}

/* ───────────── Escena 5 · Erik Lehnsherr ───────────── */

export const ERIK_STEPS = 3

export function ErikLehnsherr({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [mode, setMode] = useState<MagMode>('attract')
  const [power, setPower] = useState(0.6)
  useBeats(root, step, ({ reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL15.magneto, mode: 'electric', intensity: 0.12 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Head12 kicker="Escena 5 · Magneto" title="Erik Lehnsherr" color="#FF8A9A" />
      <div className="absolute left-[5cqw] top-[20cqh] w-[42cqw]">
        <div className="js-s0 invisible flex items-center gap-[1cqw]">
          <Face15 p={CAST15.erik} className="h-[14cqh] w-[8cqw] shrink-0" label={false} />
          <p className="font-body text-[0.9cqw] leading-snug text-white/75">
            <b className="text-white">Trilogía original:</b> Ian McKellen · <b className="text-white">versión joven:</b> Michael Fassbender.
          </p>
        </div>
        <FactList items={ERIK_LIFE} color={MAG} className="mt-[1.6cqh]" itemClass={(i) => `invisible js-s${i < 3 ? 0 : i === 3 ? 1 : 2}`} />
      </div>
      <div className="js-s1 invisible absolute right-[4cqw] top-[18cqh] w-[42cqw]">
        <XPanel title="Simulación · campo magnético" code="Mueve el puntero" color={MAG}>
          <MagnetField mode={mode} power={power} className="h-[38cqh] w-full bg-[#07030a]" />
          <div className="mt-[1cqh] flex flex-wrap items-center gap-[0.5cqw]">
            {(
              [
                ['attract', 'Atraer'],
                ['repel', 'Repeler'],
                ['levitate', 'Levitar'],
              ] as [MagMode, string][]
            ).map(([m, l]) => (
              <button key={m} type="button" onClick={(e) => (setMode(m), sfx15('metal'), e.currentTarget.blur())} className={btn15} style={{ borderColor: mode === m ? MAG : 'rgb(255 255 255 / 0.25)', background: mode === m ? `${MAG}33` : undefined }}>
                {l}
              </button>
            ))}
            <label className="ml-[0.6cqw] flex items-center gap-[0.5cqw] font-mono text-[0.62cqw] uppercase tracking-[0.15em] text-white/60">
              Intensidad
              <input type="range" min={0} max={1} step={0.05} value={power} onChange={(e) => setPower(Number(e.target.value))} className="w-[8cqw] accent-[#C8304A]" />
            </label>
          </div>
          <div className="mt-[0.8cqh] flex items-center gap-[0.8cqw]">
            <Source kind="sim" />
            <p className="font-body text-[0.78cqw] text-white/55">Representa su poder, no su historia. Sin cifras reales.</p>
          </div>
        </XPanel>
      </div>
      <div className="js-s2 invisible absolute right-[4cqw] top-[78cqh] w-[42cqw]">
        <Caveat color="#FF8A9A">El Holocausto fue un genocidio real que costó millones de vidas. Las películas lo usan como origen de Erik; aquí se cuenta con respeto y sin ninguna interacción.</Caveat>
      </div>
    </div>
  )
}

/* ───────────── Escena 6 · Dos amigos, dos ideales ───────────── */

export const FC_STEPS = 6

export function TwoFriends({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const { view } = useStore(c15)
  useBeats(root, step, ({ reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL15.xmen, mode: 'electric', intensity: 0.18 })
  })
  const beatStep = (i: number) => (i < 2 ? 1 : i < 5 ? 2 : 3)
  const opts: { id: IdealView; t: string; c: string; d: string }[] = [
    { id: 'coexist', t: 'Convivencia', c: CEREBRO, d: 'Se protege a los mutantes demostrando que pueden vivir en paz con los demás.' },
    { id: 'protect', t: 'Enfrentarse', c: MAG, d: 'Hay que plantar cara a quienes los amenazan.' },
    { id: 'both', t: 'Un poco de cada', c: X_YELLOW, d: 'Ninguno de los dos tiene toda la razón.' },
  ]
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Head12 kicker="Escena 6 · X-Men: First Class (2011)" title="Dos amigos, dos ideales" color={X_YELLOW} />
      <div className="absolute left-[5cqw] top-[21cqh] w-[43cqw] space-y-[1cqh]">
        {FIRST_CLASS.map((e, i) => (
          <div key={e.t} className={`js-s${beatStep(i)} invisible flex gap-[1cqw] border-l-[0.22cqw] pl-[0.9cqw]`} style={{ borderColor: e.who === 'erik' ? MAG : e.who === 'shaw' ? '#C8A050' : CEREBRO }}>
            <div>
              <p className="font-hud text-[0.98cqw] font-bold uppercase leading-tight text-white">
                {e.year && <span className="mr-[0.6cqw] text-[#FFD84A]">{e.year}</span>}
                {e.t}
              </p>
              <p className="font-body text-[0.86cqw] leading-snug text-white/75">{e.d}</p>
            </div>
          </div>
        ))}
        <Source kind="fox" className="js-s1 invisible" />
      </div>
      <div className="absolute right-[4cqw] top-[18cqh] w-[44cqw]">
        <div className="js-s0 invisible flex items-center justify-center gap-[1.4cqw]">
          <Face15 p={CAST15.charles} className="h-[18cqh] w-[10cqw]" />
          <div className="text-center">
            <p className="font-display text-[2.2cqw] leading-none text-white">&</p>
            <p className="mt-[0.4cqh] font-mono text-[0.58cqw] uppercase tracking-[0.2em] text-white/50">Amigos</p>
          </div>
          <Face15 p={CAST15.erik} className="h-[18cqh] w-[10cqw]" />
          <Face15 p={CAST15.shaw} className="ml-[1cqw] h-[13cqh] w-[7cqw] self-end" />
        </div>
        <div className="js-s4 invisible mt-[2cqh] grid grid-cols-2 gap-[0.8cqw]">
          {[IDEALS.charles, IDEALS.erik].map((x) => (
            <Panel key={x.t} className="px-[1cqw] py-[0.9cqh]" color={x.color}>
              <p className="font-display text-[1.5cqw] uppercase leading-none" style={{ color: x.color }}>
                {x.t}
              </p>
              <p className="mt-[0.6cqh] font-body text-[0.88cqw] leading-snug text-white/85">{x.d}</p>
            </Panel>
          ))}
          <p className="col-span-2 text-center font-regal text-[1.1cqw] italic text-[#E8EEF6]">{IDEALS.shared} No es una historia de héroe contra villano.</p>
        </div>
        <div className="js-s5 invisible mt-[1.6cqh]">
          <p className="font-hud text-[0.95cqw] font-bold uppercase tracking-[0.08em] text-white">¿Se protege mejor a los mutantes con convivencia, o hay que enfrentarse a quienes los amenazan?</p>
          <div className="mt-[1cqh] grid grid-cols-3 gap-[0.6cqw]">
            {opts.map((o) => (
              <Stance key={o.id} title={o.t} color={o.c} on={view === o.id} onClick={() => setView15(o.id)} className="!px-[0.8cqw] !py-[1cqh]">
                <span className="text-[0.82cqw]">{o.d}</span>
              </Stance>
            ))}
          </div>
          <p className="mt-[0.8cqh] font-mono text-[0.58cqw] uppercase tracking-[0.15em] text-white/45">Reflexión personal de Fio · no forma parte de la historia oficial</p>
        </div>
      </div>
    </div>
  )
}
