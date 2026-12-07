import { useEffect, useRef, useState, type RefObject } from 'react'
import { setAtmosphere } from '../../../engine/atmosphere'
import { audio } from '../../../engine/audio'
import type { SceneComponentProps } from '../../../types/presentation'
import { makeGlow, useCanvasLoop } from './canvasLoop'
import { AssetOr } from './GemIcon'
import { GEM_BY_ID } from './gemData'
import { SimFrame, StoneFile, type Fact } from './StoneFile'

/* ═══════════════════════════════════════════════════════════════
   Escena 6 · Gema del Poder (el Orbe) — Guardianes de la Galaxia
   0  Cabecera   1  Los Guardianes   2  Gamora, hija adoptiva de Thanos
   3  Ronan   4  Victoria compartida   5  Nova Corps en Xandar
   Simulación de energía (Canvas 2D):
   · Mantener pulsado "Liberar energía": el nivel sube hasta lo destructivo
     (vibración, grietas, onda expansiva al 100 %).
   · Desde el paso 4, "Contener entre los cinco": cinco luces sostienen
     la energía juntas y la estabilizan, como hicieron los Guardianes.
   ═══════════════════════════════════════════════════════════════ */

const GEM = GEM_BY_ID.poder

const FACTS: Fact[] = [
  { tag: 'Guardianes', text: 'Un grupo de inadaptados se une casi por accidente: los Guardianes de la Galaxia.' },
  { tag: 'Gamora', text: 'Hija adoptiva de Thanos. Lo traiciona para que el Orbe no llegue a sus manos.', highlight: true },
  { tag: 'Ronan', text: 'Fanático Kree: buscaba el Orbe para Thanos a cambio de destruir Xandar… y acabó quedándoselo.' },
  { tag: 'Victoria', text: 'Nadie podía sostener la gema solo. Juntos, los Guardianes la volvieron contra Ronan.' },
  { tag: 'Xandar', text: 'La gema quedó bajo la protección de los Nova Corps, en Xandar.' },
]

export const POWER_STEPS = FACTS.length + 1

const GUARDIANS = [
  { id: 'star-lord', name: 'Star-Lord', role: 'El líder', color: '#E0703A' },
  { id: 'gamora', name: 'Gamora', role: 'Hija adoptiva de Thanos', color: '#4FD18B' },
  { id: 'drax', name: 'Drax', role: 'El Destructor', color: '#C8483F' },
  { id: 'rocket', name: 'Rocket', role: 'Experto en armas', color: '#C79A5A' },
  { id: 'groot', name: 'Groot', role: '«Yo soy Groot»', color: '#7FB55A' },
] as const

type GuardianId = (typeof GUARDIANS)[number]['id']

/** Emblemas vectoriales simplificados (sin logotipos oficiales). */
function GuardianGlyph({ id, color }: { id: GuardianId; color: string }) {
  const c = { fill: 'none', stroke: color, strokeWidth: 3, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }
  return (
    <svg viewBox="0 0 48 48" className="size-[3.4cqw]" aria-hidden>
      {id === 'star-lord' && (
        <>
          <path d="M10 22 Q24 4 38 22 L38 30 Q24 38 10 30 Z" {...c} />
          <path d="M14 24 L22 24 M26 24 L34 24" {...c} stroke="#ff6a4a" strokeWidth={4} />
        </>
      )}
      {id === 'gamora' && (
        <>
          <path d="M14 38 L34 10" {...c} />
          <path d="M30 10 L36 10 L36 16" {...c} />
          <path d="M12 32 L18 38" {...c} />
        </>
      )}
      {id === 'drax' && (
        <>
          <path d="M12 38 L24 12 M36 38 L24 12" {...c} />
          <path d="M8 30 L18 30 M30 30 L40 30" {...c} />
        </>
      )}
      {id === 'rocket' && (
        <>
          <path d="M8 28 L30 28 L36 22 L40 22 L40 32 L30 32 L28 36 L18 36 L16 32 L8 32 Z" {...c} />
          <path d="M18 28 L20 22 L26 22" {...c} />
        </>
      )}
      {id === 'groot' && (
        <>
          <path d="M24 40 L24 18" {...c} />
          <path d="M24 26 Q14 24 12 14 Q22 14 24 22" {...c} />
          <path d="M24 22 Q32 18 36 8 Q38 18 26 26" {...c} />
        </>
      )}
    </svg>
  )
}

interface PowerState {
  level: number
  charging: boolean
  contain: number
  wave: number
  bucket: number
}

function EnergySim({ stateRef, onBlast }: { stateRef: RefObject<PowerState>; onBlast: () => void }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const assets = useRef<{ glow: HTMLCanvasElement; white: HTMLCanvasElement; gold: HTMLCanvasElement } | null>(null)
  const parts = useRef<{ a: number; r: number; s: number }[]>([])

  useCanvasLoop(canvas, (ctx, w, h, dt, time) => {
    const st = stateRef.current
    assets.current ??= { glow: makeGlow(GEM.rgb, 256, 1), white: makeGlow('255,240,255', 128, 1), gold: makeGlow('255,200,110', 64, 1) }
    if (parts.current.length === 0) parts.current = Array.from({ length: 160 }, () => ({ a: Math.random() * Math.PI * 2, r: 0.2 + Math.random(), s: 0.3 + Math.random() }))
    const A = assets.current

    // Dinámica del nivel
    if (st.charging) st.level = Math.min(1, st.level + dt * (0.16 + st.level * 0.2))
    else st.level = Math.max(0, st.level - dt * 0.12)
    if (st.contain > 0) st.level = Math.max(0, st.level - dt * 0.45 * st.contain)
    if (st.level >= 1) {
      st.level = 0.35
      st.wave = 1
      onBlast()
    }
    st.wave = Math.max(0, st.wave - dt * 0.7)
    const L = st.level

    const cx = w / 2
    const cy = h * 0.48
    ctx.clearRect(0, 0, w, h)
    ctx.save()
    const shake = L > 0.5 ? (L - 0.5) * 2 * 7 : 0
    ctx.translate((Math.random() - 0.5) * shake, (Math.random() - 0.5) * shake)
    ctx.globalCompositeOperation = 'lighter'

    // Partículas atraídas/expulsadas
    const R = Math.min(w, h) * 0.42
    ctx.fillStyle = GEM.light
    for (const p of parts.current) {
      p.a += dt * p.s * (0.4 + L * 3)
      const r = R * p.r * (0.55 + L * 0.6) * (1 + Math.sin(time * 2 + p.a) * 0.05)
      ctx.globalAlpha = 0.3 + L * 0.6
      const sz = 1.2 + L * 2
      ctx.fillRect(cx + Math.cos(p.a) * r, cy + Math.sin(p.a) * r * 0.6, sz, sz)
    }

    // Rayos de plasma
    const bolts = Math.floor(2 + L * 12)
    ctx.lineWidth = 1 + L * 2.2
    for (let b = 0; b < bolts; b++) {
      const a = Math.random() * Math.PI * 2
      const len = R * (0.35 + L * 0.9) * (0.6 + Math.random() * 0.4)
      ctx.globalAlpha = 0.25 + L * 0.65
      ctx.strokeStyle = b % 3 ? GEM.color : GEM.light
      ctx.beginPath()
      ctx.moveTo(cx, cy)
      let x = cx
      let y = cy
      for (let k = 1; k <= 7; k++) {
        const d = (len * k) / 7
        x = cx + Math.cos(a) * d + (Math.random() - 0.5) * 18
        y = cy + Math.sin(a) * d * 0.7 + (Math.random() - 0.5) * 18
        ctx.lineTo(x, y)
      }
      ctx.stroke()
    }

    // Orbe / gema
    const core = Math.min(w, h) * (0.09 + L * 0.13) * (1 + Math.sin(time * (4 + L * 14)) * 0.06)
    ctx.globalAlpha = 1
    ctx.drawImage(A.glow, cx - core * 3, cy - core * 3, core * 6, core * 6)
    ctx.drawImage(A.white, cx - core, cy - core, core * 2, core * 2)

    // Anillos
    ctx.strokeStyle = GEM.color
    for (let k = 0; k < 3; k++) {
      ctx.globalAlpha = 0.3 + L * 0.4
      ctx.lineWidth = 1.2
      ctx.beginPath()
      ctx.ellipse(cx, cy, core * (1.8 + k * 0.7), core * (0.6 + k * 0.25), time * (0.6 + k * 0.3) * (k % 2 ? -1 : 1), 0, Math.PI * 2)
      ctx.stroke()
    }

    // Contención: cinco luces en pentágono, unidas
    if (st.contain > 0) {
      const pr = R * 0.62
      const pts = Array.from({ length: 5 }, (_, i) => {
        const a = -Math.PI / 2 + (i / 5) * Math.PI * 2
        return [cx + Math.cos(a) * pr, cy + Math.sin(a) * pr * 0.72]
      })
      ctx.globalAlpha = st.contain * 0.85
      ctx.strokeStyle = '#ffd38a'
      ctx.lineWidth = 2
      ctx.beginPath()
      pts.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)))
      ctx.closePath()
      ctx.stroke()
      pts.forEach(([x, y]) => {
        ctx.drawImage(A.gold, x - 22, y - 22, 44, 44)
        ctx.strokeStyle = GEM.light
        ctx.lineWidth = 1
        ctx.beginPath()
        ctx.moveTo(cx, cy)
        ctx.lineTo(x + (Math.random() - 0.5) * 6, y + (Math.random() - 0.5) * 6)
        ctx.stroke()
      })
    }

    // Onda expansiva
    if (st.wave > 0) {
      const p = 1 - st.wave
      ctx.globalAlpha = st.wave
      ctx.strokeStyle = '#ffffff'
      ctx.lineWidth = 6 * st.wave
      ctx.beginPath()
      ctx.ellipse(cx, cy, p * w * 0.8, p * w * 0.5, 0, 0, Math.PI * 2)
      ctx.stroke()
      ctx.globalCompositeOperation = 'source-over'
      ctx.globalAlpha = st.wave * st.wave * 0.8
      ctx.fillStyle = '#f3e6ff'
      ctx.fillRect(-20, -20, w + 40, h + 40)
    }

    // Grietas en nivel destructivo
    if (L > 0.8) {
      ctx.globalCompositeOperation = 'source-over'
      ctx.globalAlpha = (L - 0.8) * 5 * 0.7
      ctx.strokeStyle = '#ffb3f0'
      ctx.lineWidth = 1.5
      for (const [sx, sy, dx, dy] of [
        [0, 0, 1, 1],
        [w, 0, -1, 1],
        [0, h, 1, -1],
        [w, h, -1, -1],
      ]) {
        ctx.beginPath()
        ctx.moveTo(sx, sy)
        let x = sx
        let y = sy
        for (let k = 0; k < 5; k++) {
          x += dx * (20 + ((k * 37) % 23))
          y += dy * (14 + ((k * 53) % 19))
          ctx.lineTo(x, y)
        }
        ctx.stroke()
      }
    }
    ctx.restore()
    ctx.globalAlpha = 1
    ctx.globalCompositeOperation = 'source-over'
  })

  return <canvas ref={canvas} className="absolute inset-0 h-full w-full" />
}

const STATUS = [
  { min: 0.8, label: 'Nivel destructivo', color: '#FF5A8A' },
  { min: 0.5, label: 'Inestable', color: '#FFB84A' },
  { min: 0.15, label: 'Cargando', color: GEM.light },
  { min: 0, label: 'En reposo', color: 'rgb(255 255 255 / 0.55)' },
]

export function PowerStone({ step }: SceneComponentProps) {
  const state = useRef<PowerState>({ level: 0, charging: false, contain: 0, wave: 0, bucket: 0 })
  const meter = useRef<HTMLDivElement>(null)
  const pct = useRef<HTMLSpanElement>(null)
  const [status, setStatus] = useState(STATUS[3])
  const [blasts, setBlasts] = useState(0)
  const [contain, setContain] = useState(false)
  const canContain = step >= 4

  // Medidor: se actualiza fuera de React (cada fotograma) y solo re-renderiza al cambiar de estado
  useEffect(() => {
    let raf = 0
    const loop = () => {
      const st = state.current
      st.contain += ((contain && canContain ? 1 : 0) - st.contain) * 0.08
      if (meter.current) meter.current.style.transform = `scaleX(${st.level})`
      if (pct.current) pct.current.textContent = `${Math.round(st.level * 100)}`
      const next = STATUS.find((s) => st.level >= s.min) ?? STATUS[3]
      setStatus((prev) => (prev === next ? prev : next))
      const bucket = Math.round(st.level * 5)
      if (bucket !== st.bucket) {
        st.bucket = bucket
        setAtmosphere({ energy: Math.min(1, st.level * 0.9) })
        if (bucket >= 4 && st.charging) audio.sfx('alarm')
      }
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      setAtmosphere({ energy: 0 })
    }
  }, [contain, canContain])

  const charge = (on: boolean) => {
    state.current.charging = on
    if (on) audio.sfx('boot')
  }

  return (
    <StoneFile gem={GEM} number={4} facts={FACTS} step={step}>
      <div className="flex h-full flex-col gap-[1.6cqh]">
        {/* Guardianes */}
        <div data-at="1" data-fx="rise" className="reveal-block grid grid-cols-5 gap-[0.8cqw]">
          {GUARDIANS.map((g) => {
            const hl = g.id === 'gamora' && step >= 2
            return (
              <div
                key={g.id}
                className="relative flex h-[17cqh] flex-col items-center justify-end overflow-hidden border pb-[1cqh] transition-all duration-700"
                style={{
                  borderColor: hl ? GEM.color : 'rgb(255 255 255 / 0.14)',
                  background: `linear-gradient(to top, rgb(0 0 0 / 0.7), ${g.color}1f)`,
                  boxShadow: hl ? `0 0 1.6cqw ${GEM.color}88, inset 0 0 1.2cqw ${GEM.color}55` : undefined,
                  transform: hl ? 'translateY(-0.8cqh)' : undefined,
                }}
              >
                <AssetOr
                  src={`images/acto-1/c03/guardianes-${g.id}.jpg`}
                  alt={g.name}
                  className="absolute inset-0 h-full w-full opacity-70"
                  fallback={
                    <div className="absolute inset-x-0 top-[2cqh] flex justify-center">
                      <GuardianGlyph id={g.id} color={g.color} />
                    </div>
                  }
                />
                <p className="relative font-display text-[1.25cqw] uppercase leading-none text-white">{g.name}</p>
                <p className="relative mt-[0.5cqh] px-[0.3cqw] text-center font-hud text-[0.62cqw] font-bold uppercase leading-tight tracking-[0.12em]" style={{ color: hl ? GEM.light : 'rgb(255 255 255 / 0.55)' }}>
                  {g.role}
                </p>
              </div>
            )
          })}
        </div>

        {/* Energía */}
        <div data-at="0" data-fx="blur" className="reveal-block min-h-0 flex-1">
          <SimFrame gem={GEM} title="Simulación de energía cósmica" hint={`Ondas expansivas · ${blasts}`}>
            <EnergySim stateRef={state} onBlast={() => {
              setBlasts((b) => b + 1)
              audio.sfx('thunder')
              audio.sfx('impact')
            }} />
            <div className="absolute inset-x-[1.2cqw] bottom-[1.6cqh] flex items-end gap-[1.4cqw]">
              <button
                type="button"
                onPointerDown={(e) => {
                  e.currentTarget.setPointerCapture(e.pointerId)
                  charge(true)
                }}
                onPointerUp={(e) => {
                  charge(false)
                  e.currentTarget.blur()
                }}
                onPointerCancel={() => charge(false)}
                className="touch-none select-none border px-[1.2cqw] py-[1.1cqh] font-hud text-[0.9cqw] font-bold uppercase tracking-[0.22em] text-white transition-colors active:bg-white/20"
                style={{ borderColor: GEM.color, background: `${GEM.color}2e` }}
              >
                Mantener · liberar energía
              </button>
              {canContain && (
                <button
                  type="button"
                  onClick={(e) => {
                    setContain((c) => !c)
                    audio.sfx(contain ? 'select' : 'unlock')
                    e.currentTarget.blur()
                  }}
                  className="border px-[1.1cqw] py-[1.1cqh] font-hud text-[0.85cqw] font-bold uppercase tracking-[0.2em] transition-colors"
                  style={{ borderColor: '#FFD38A', background: contain ? 'rgb(255 211 138 / 0.25)' : 'rgb(0 0 0 / 0.45)', color: '#FFE2B0' }}
                >
                  {contain ? 'Contención activa' : 'Contener entre los cinco'}
                </button>
              )}
              <div className="ml-auto w-[13cqw]">
                <p className="flex items-baseline justify-between font-hud text-[0.72cqw] font-bold uppercase tracking-[0.25em]" style={{ color: status.color }}>
                  <span>{status.label}</span>
                  <span>
                    <span ref={pct} className="font-display text-[1.5cqw] tracking-normal">
                      0
                    </span>
                    %
                  </span>
                </p>
                <div className="mt-[0.6cqh] h-[0.8cqh] w-full overflow-hidden bg-white/10">
                  <div ref={meter} className="h-full w-full origin-left" style={{ transform: 'scaleX(0)', background: `linear-gradient(90deg, ${GEM.color}, #FF5A8A)` }} />
                </div>
              </div>
            </div>
          </SimFrame>
        </div>
      </div>
    </StoneFile>
  )
}
