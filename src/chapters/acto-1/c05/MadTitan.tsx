import { useRef, useState } from 'react'
import { audio } from '../../../engine/audio'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import type { SceneComponentProps } from '../../../types/presentation'
import { makeGlow, useCanvasLoop } from '../c03/canvasLoop'
import { AssetOr } from '../c03/GemIcon'
import { Dossier, Frame, type Fact } from '../c04/kit04'
import { THANOS } from './cast'

/* ═══════════════════════════════════════════════════════════════
   Escena 1 · El Titán Loco
   Hechos por pasos (derecha) + simulación de población y recursos (izquierda).
   · "Avanzar el tiempo": la población crece.
   · "Plan de Thanos": la mitad desaparece al azar… y vuelve a crecer:
     el problema reaparece (no es una solución).
   · "Repartir e innovar": la capacidad de recursos aumenta (alternativa).
   ═══════════════════════════════════════════════════════════════ */

const FACTS: Fact[] = [
  { tag: 'Titán', text: 'Thanos nació en Titán, un planeta próspero y avanzado.' },
  { tag: 'Crisis', text: 'Su población crecía más deprisa que sus recursos.' },
  { tag: 'Propuesta', text: 'Thanos propuso eliminar al azar a la mitad de la población. Lo tomaron por loco.' },
  { tag: 'Colapso', text: 'Titán acabó en ruinas. Él lo vio como la prueba de que tenía razón.' },
  { tag: 'Obsesión', text: 'Desde entonces recorre la galaxia imponiendo su "equilibrio", planeta tras planeta.' },
  { tag: 'Sus hijas', text: 'Gamora y Nebula: hijas adoptivas a las que crió enfrentándolas. Gamora era su favorita.' },
  { tag: 'Ojo', text: 'Es su justificación, no una verdad: existen otras soluciones y nada justifica matar a la mitad.', highlight: true },
]

export const TITAN_STEPS = FACTS.length + 1

const THANOS_PORTRAIT = 'images/acto-1/c05/thanos.jpg'

const MAX = 700

function buildDots() {
  return Array.from({ length: MAX }, () => {
    const a = Math.random() * Math.PI * 2
    const r = Math.sqrt(Math.random())
    return { x: Math.cos(a) * r, y: Math.sin(a) * r, alive: true, fade: 0, p: Math.random() * 6 }
  })
}

export function MadTitan({ step }: SceneComponentProps) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const sim = useRef({ pop: 160, cap: 260, running: false, innovate: false, dots: null as ReturnType<typeof buildDots> | null, glow: null as HTMLCanvasElement | null, halvings: 0 })
  const [read, setRead] = useState({ pop: 160, cap: 260, halvings: 0 })
  const [ui, setUi] = useState({ running: false, innovate: false })
  const lastUi = useRef(0)

  useCanvasLoop(canvas, (ctx, w, h, dt, time) => {
    const s = sim.current
    s.dots ??= buildDots()
    s.glow ??= makeGlow('224,180,74', 64, 1)
    if (s.running) s.pop = Math.min(MAX, s.pop + s.pop * 0.09 * dt)
    if (s.innovate) s.cap = Math.min(MAX, s.cap + 14 * dt)
    const n = Math.round(s.pop)
    // Sincroniza puntos vivos con la población
    let alive = 0
    for (const d of s.dots) if (d.alive) alive++
    for (let i = 0; i < s.dots.length && alive < n; i++) {
      if (!s.dots[i].alive && s.dots[i].fade <= 0) {
        s.dots[i].alive = true
        alive++
      }
    }
    ctx.clearRect(0, 0, w, h)
    const cx = w * 0.42
    const cy = h * 0.5
    const R = Math.min(w, h) * 0.36
    const scarce = s.pop > s.cap
    // Planeta
    const g = ctx.createRadialGradient(cx - R * 0.3, cy - R * 0.3, R * 0.1, cx, cy, R * 1.05)
    g.addColorStop(0, scarce ? '#4a2a1a' : '#3a2a52')
    g.addColorStop(1, '#0a0612')
    ctx.fillStyle = g
    ctx.beginPath()
    ctx.arc(cx, cy, R * 1.05, 0, Math.PI * 2)
    ctx.fill()
    // Habitantes
    ctx.globalCompositeOperation = 'lighter'
    for (const d of s.dots) {
      if (!d.alive && d.fade <= 0) continue
      if (!d.alive) d.fade -= dt * 0.8
      const x = cx + d.x * R
      const y = cy + d.y * R + (d.alive ? 0 : -(1 - d.fade) * 30)
      ctx.globalAlpha = d.alive ? 0.85 : Math.max(0, d.fade) * 0.6
      ctx.fillStyle = d.alive ? (scarce ? '#ff9a6a' : '#f1dca0') : '#8a7a6a'
      ctx.fillRect(x - 1.2, y - 1.2, 2.4, 2.4)
    }
    ctx.globalAlpha = 1
    ctx.globalCompositeOperation = 'source-over'
    // Barras de población y recursos
    const bx = w * 0.84
    const bh = h * 0.62
    const by = h * 0.18
    ctx.fillStyle = 'rgba(255,255,255,0.08)'
    ctx.fillRect(bx, by, 14, bh)
    ctx.fillRect(bx + 26, by, 14, bh)
    ctx.fillStyle = scarce ? '#FF7A5C' : '#f1dca0'
    const ph = (s.pop / MAX) * bh
    ctx.fillRect(bx, by + bh - ph, 14, ph)
    ctx.fillStyle = '#4FD18B'
    const rh = (s.cap / MAX) * bh
    ctx.fillRect(bx + 26, by + bh - rh, 14, rh)
    ctx.font = `700 ${Math.max(9, w * 0.012)}px Rajdhani, sans-serif`
    ctx.textAlign = 'center'
    ctx.fillStyle = 'rgba(255,255,255,0.6)'
    ctx.fillText('POBL.', bx + 7, by + bh + 16)
    ctx.fillText('RECUR.', bx + 33, by + bh + 16)
    // Pulso de escasez
    if (scarce) {
      ctx.globalAlpha = 0.25 + 0.15 * Math.sin(time * 5)
      ctx.strokeStyle = '#FF7A5C'
      ctx.lineWidth = 3
      ctx.beginPath()
      ctx.arc(cx, cy, R * 1.08, 0, Math.PI * 2)
      ctx.stroke()
      ctx.globalAlpha = 1
    }
    if (time - lastUi.current > 0.25) {
      lastUi.current = time
      setRead({ pop: s.pop, cap: s.cap, halvings: s.halvings })
    }
  })

  const toggleRun = () => {
    sim.current.running = !sim.current.running
    setUi((u) => ({ ...u, running: sim.current.running }))
    audio.sfx('select')
  }
  const halve = () => {
    const s = sim.current
    if (!s.dots) return
    const alive = s.dots.filter((d) => d.alive)
    alive.forEach((d) => {
      if (Math.random() < 0.5) {
        d.alive = false
        d.fade = prefersReducedMotion() ? 0.01 : 1
      }
    })
    s.pop = s.pop / 2
    s.halvings++
    s.running = true
    setUi((u) => ({ ...u, running: true }))
    audio.sfx('impact')
  }
  const innovate = () => {
    sim.current.innovate = !sim.current.innovate
    setUi((u) => ({ ...u, innovate: sim.current.innovate }))
    audio.sfx(sim.current.innovate ? 'unlock' : 'select')
  }

  const s = read
  const scarce = s.pop > s.cap
  const status = scarce ? 'Escasez' : 'Suficiente'
  const btn = 'border px-[0.9cqw] py-[0.8cqh] font-hud text-[0.78cqw] font-bold uppercase tracking-[0.18em] transition-colors hover:bg-white/10'

  return (
    <div className="relative h-full w-full">
      {/* Retrato opcional (biblioteca: shared/characters/thanos.jpg) tras la columna del expediente; sin archivo, no se muestra nada. */}
      <div className="pointer-events-none absolute inset-y-0 right-0 w-[46cqw] overflow-hidden" style={{ maskImage: 'linear-gradient(90deg, transparent, #000 40%)', WebkitMaskImage: 'linear-gradient(90deg, transparent, #000 40%)' }}>
        <AssetOr src={THANOS_PORTRAIT} alt="" className="absolute inset-0 h-full w-full opacity-35" fallback={null} />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgb(7 4 12 / 0.45), rgb(7 4 12 / 0.8))' }} />
      </div>
      <Dossier color={THANOS.gold} kicker="Avengers: Infinity War · 2018" title="El Titán Loco" facts={FACTS} step={step} side="right">
        <div data-at="0" data-fx="blur" className="reveal-block h-full w-full">
          <Frame color={THANOS.violet} title="Simulación · población y recursos" hint={`Estado: ${status}`}>
            <canvas ref={canvas} className="absolute inset-0 h-full w-full" />
            <div className="absolute left-[1.4cqw] top-[5cqh] font-hud text-[0.8cqw] font-bold uppercase tracking-[0.2em] text-white/70">
              Población <span className="font-display text-[1.5cqw] tracking-normal text-white">{Math.round(s.pop)}</span> · Recursos{' '}
              <span className="font-display text-[1.5cqw] tracking-normal text-[#4FD18B]">{Math.round(s.cap)}</span>
            </div>
            {s.halvings > 0 && (
              <p className="absolute right-[1.4cqw] top-[5cqh] max-w-[16cqw] text-right font-body text-[0.95cqw] italic leading-snug text-[#FF9A6A]">
                La población vuelve a crecer: el problema reaparece.
              </p>
            )}
            <div className="absolute inset-x-[1.4cqw] bottom-[1.6cqh] flex flex-wrap gap-[0.6cqw]">
              <button type="button" onClick={(e) => (toggleRun(), e.currentTarget.blur())} className={btn} style={{ borderColor: '#f1dca0', background: ui.running ? 'rgb(241 220 160 / 0.2)' : 'rgb(0 0 0 / 0.5)', color: '#f1dca0' }}>
                {ui.running ? 'Detener el tiempo' : 'Avanzar el tiempo'}
              </button>
              <button type="button" onClick={(e) => (halve(), e.currentTarget.blur())} className={btn} style={{ borderColor: THANOS.violet, background: 'rgb(0 0 0 / 0.5)', color: '#C9A2FF' }}>
                Plan de Thanos
              </button>
              <button type="button" onClick={(e) => (innovate(), e.currentTarget.blur())} className={btn} style={{ borderColor: '#4FD18B', background: ui.innovate ? 'rgb(79 209 139 / 0.2)' : 'rgb(0 0 0 / 0.5)', color: '#A8F0C6' }}>
                {ui.innovate ? 'Innovando…' : 'Repartir e innovar'}
              </button>
            </div>
          </Frame>
        </div>
      </Dossier>
    </div>
  )
}
