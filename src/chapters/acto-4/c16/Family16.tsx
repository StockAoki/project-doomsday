import { useMemo, useRef, useState } from 'react'
import { audio } from '../../../engine/audio'
import { useStore } from '../../../lib/createStore'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { makeGlow, useCanvasLoop } from '../../acto-1/c03/canvasLoop'
import { c11 } from '../../acto-2/c11/data11'
import { Caveat } from '../../acto-3/c12/kit12'
import { useBeats } from '../../acto-3/c12/useBeats'
import { Source } from '../../shared/tva/TvaKit'
import { BEN_FACTS, BONDS, type Fact16, JOHNNY_FACTS, LAB_TOOLS, REED_FACTS, SUE_FACTS, SUE_MODES, VS_AVENGERS } from './content16'
import { addTo16, BEN, BLUEPRINT_BG, btn16, c16, CAST16, CREAM, FOUR, FOUR_COLOR, JOHNNY, ORANGE, PAL16, REED, sfx16, SKY, SUE } from './data16'
import { Face16, Figure16, Head16, RetroPanel } from './kit16'

/* ═══════════════════════════════════════════════════════════════
   Escenas 3–7 del Capítulo 16: Reed, Sue, Johnny, Ben y una familia,
   no solamente un equipo. Las demostraciones son simulaciones
   educativas; las figuras son siluetas originales.
   ═══════════════════════════════════════════════════════════════ */

function Facts({ items, color, className = '' }: { items: Fact16[]; color: string; className?: string }) {
  return (
    <div className={`space-y-[1cqh] ${className}`}>
      {items.map((f) => (
        <div key={f.t} className="border-l-[0.22cqw] pl-[0.9cqw]" style={{ borderColor: color }}>
          <div className="flex items-center gap-[0.7cqw]">
            <p className="font-hud text-[1cqw] font-bold uppercase leading-tight tracking-[0.06em] text-white">{f.t}</p>
            <Source kind={f.src} />
          </div>
          <p className="mt-[0.2cqh] font-body text-[0.92cqw] leading-snug text-white/78">{f.d}</p>
        </div>
      ))}
    </div>
  )
}

/* ───────────── Escena 3 · Reed Richards ───────────── */

export const REED_STEPS = 4

function ElasticLab({ tool, onTool }: { tool: string | null; onTool: (id: string) => void }) {
  const box = useRef<HTMLDivElement>(null)
  const [tip, setTip] = useState<[number, number]>([62, 40])
  const raf = useRef(0)
  const move = (e: React.PointerEvent) => {
    const r = box.current?.getBoundingClientRect()
    if (!r) return
    const x = ((e.clientX - r.left) / r.width) * 100
    const y = ((e.clientY - r.top) / r.height) * 100
    cancelAnimationFrame(raf.current)
    raf.current = requestAnimationFrame(() => setTip([Math.max(20, Math.min(96, x)), Math.max(8, Math.min(92, y))]))
  }
  const sx = 16
  const sy = 50
  const mx = (sx + tip[0]) / 2
  const my = Math.min(sy, tip[1]) - 18
  const len = Math.hypot(tip[0] - sx, tip[1] - sy)
  return (
    <div ref={box} onPointerMove={move} className="absolute inset-0 cursor-crosshair overflow-hidden rounded-[1cqw] border-2 border-[#7EC8E8]/40" style={BLUEPRINT_BG}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
        <g fill="none" stroke={SKY} strokeOpacity="0.45" strokeWidth="0.3">
          <rect x="60" y="12" width="30" height="20" />
          <circle cx="75" cy="22" r="6" />
          <path d="M60 22 L90 22 M75 12 L75 32" strokeDasharray="1 1" />
          <rect x="66" y="62" width="22" height="22" rx="3" />
          <path d="M70 80 Q77 64 84 80" />
        </g>
        <path d={`M${sx} ${sy} Q${mx} ${my} ${tip[0]} ${tip[1]}`} fill="none" stroke={REED} strokeOpacity="0.45" strokeWidth={Math.max(1.2, 4 - len / 30)} strokeLinecap="round" />
        <path d={`M${sx} ${sy} Q${mx} ${my} ${tip[0]} ${tip[1]}`} fill="none" stroke="#0A1A24" strokeWidth={Math.max(0.8, 3 - len / 30)} strokeLinecap="round" />
        <circle cx={tip[0]} cy={tip[1]} r="1.8" fill="#0A1A24" stroke={REED} strokeWidth="0.4" />
      </svg>
      <Figure16 color={REED} className="absolute bottom-[8%] left-[6%] h-[70%]" />
      <div className="absolute bottom-[3%] right-[3%] flex flex-wrap justify-end gap-[0.3cqw]">
        {LAB_TOOLS.map((t) => (
          <button key={t.id} type="button" onClick={(e) => (onTool(t.id), e.currentTarget.blur())} className="rounded-full border bg-[#0B2433]/90 px-[0.7cqw] py-[0.3cqh] font-hud text-[0.66cqw] font-bold uppercase tracking-[0.12em] text-white" style={{ borderColor: tool === t.id ? ORANGE : `${SKY}55` }}>
            {t.name}
          </button>
        ))}
      </div>
      <p className="absolute left-[2%] top-[3%] font-mono text-[0.55cqw] uppercase tracking-[0.2em] text-[#BFE4F0]">Mueve el puntero: el brazo de Reed se estira · simulación</p>
      <p className="absolute right-[3%] top-[3%] font-mono text-[0.5cqw] uppercase tracking-[0.15em] text-white/40">Laboratorio ficticio</p>
    </div>
  )
}

export function ReedRichards({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const { labSeen } = useStore(c16)
  const [tool, setTool] = useState<string | null>(null)
  useBeats(root, step, ({ tl, q, reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL16.retro, mode: 'cosmic', intensity: 0.15 })
    if (reached(2)) tl.to(q('.js-facts'), { autoAlpha: 0, duration: 0.5 }, 0)
  })
  const pickTool = (id: string) => {
    setTool(id)
    addTo16('labSeen', id)
    if (id === 'stretch') sfx16('stretch')
    else audio.sfx('select')
  }
  const t = LAB_TOOLS.find((x) => x.id === tool)
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Head16 kicker="Escena 3 · Mister Fantastic" title="Reed Richards" color={REED} />
      <div className="js-s1 invisible absolute bottom-[12cqh] left-[4cqw] top-[22cqh] w-[48cqw]">
        <ElasticLab tool={tool} onTool={pickTool} />
        <p className="absolute -bottom-[3.4cqh] left-0 font-body text-[0.9cqw] text-white/80">
          {t ? (
            <>
              <b className="text-white">{t.name}:</b> {t.d}
            </>
          ) : (
            'Toca un instrumento del laboratorio.'
          )}{' '}
          <span className="font-mono text-[0.55cqw] uppercase tracking-[0.12em] text-white/45">· {labSeen.length}/{LAB_TOOLS.length}</span>
        </p>
      </div>
      <div className="js-facts js-s0 invisible absolute right-[4cqw] top-[8cqh] w-[40cqw]">
        <div className="flex items-center gap-[1cqw]">
          <Face16 p={CAST16.reed} className="h-[16cqh] w-[9cqw]" />
          <p className="font-body text-[1cqw] leading-snug text-white/85">Científico, inventor y explorador. Le gusta resolver todo con la ciencia.</p>
        </div>
        <Facts items={REED_FACTS} color={REED} className="mt-[1.4cqh]" />
      </div>
      <div className="js-s2 invisible absolute right-[4cqw] top-[8cqh] w-[40cqw]">
        <p className="font-mono text-[0.62cqw] uppercase tracking-[0.25em] text-[#BFE4F0]">Recuperado · Capítulo 09</p>
        <div className="mt-[0.8cqh] grid grid-cols-2 gap-[0.8cqw]">
          <RetroPanel title="Reed de Tierra-828" code="First Steps" color={REED}>
            <p className="font-body text-[0.88cqw] leading-snug text-white/85">Líder de los Cuatro Fantásticos de esta película. Casado con Sue. Vive en el Edificio Baxter.</p>
            <Source kind="film" className="mt-[0.5cqh]" />
          </RetroPanel>
          <RetroPanel title="Reed de Tierra-838" code="Multiverse of Madness" color="#C9A2FF">
            <p className="font-body text-[0.88cqw] leading-snug text-white/85">Miembro de los Illuminati. Aparece en Multiverse of Madness y cae ante Wanda.</p>
            <Source kind="mcu" className="mt-[0.5cqh]" />
          </RetroPanel>
        </div>
        <Caveat className="mt-[1cqh]" color={SKY}>Mismo nombre, distinta realidad y distinta historia: no son la misma persona.</Caveat>
      </div>
      <div className="js-s3 invisible absolute bottom-[12cqh] right-[4cqw] w-[40cqw]">
        <RetroPanel color={ORANGE}>
          <div className="flex items-center gap-[0.7cqw]">
            <p className="font-hud text-[0.95cqw] font-bold uppercase tracking-[0.1em] text-white">En los cómics</p>
            <Source kind="comic" />
          </div>
          <p className="mt-[0.4cqh] font-body text-[0.92cqw] leading-snug text-white/85">Reed es una figura clave en las historias de <b className="text-white">Doctor Doom</b> y de <b className="text-white">Secret Wars</b>. Lo veremos en el Acto V; por ahora, solo es una pista.</p>
        </RetroPanel>
      </div>
    </div>
  )
}

/* ───────────── Escena 4 · Sue Storm ───────────── */

export const SUE_STEPS = 3

type SueMode = 'barrier' | 'invisible' | 'protect' | 'push'

function ForceFieldLab({ mode }: { mode: SueMode }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const ptr = useRef<[number, number]>([0.6, 0.5])
  const glow = useMemo(() => makeGlow('159,216,255', 96), [])
  const parts = useRef<{ x: number; y: number; vx: number; vy: number; hit: number }[]>([])
  const fade = useRef(1)
  const field = useRef(0)
  useCanvasLoop(canvasRef, (g, w, h, dt, time) => {
    g.clearRect(0, 0, w, h)
    const P = parts.current
    if (P.length < 26 && Math.random() < dt * 9) P.push({ x: w + 10, y: h * (0.15 + Math.random() * 0.7), vx: -(140 + Math.random() * 120), vy: (Math.random() - 0.5) * 40, hit: 0 })
    fade.current += ((mode === 'invisible' ? 0.12 : 1) - fade.current) * Math.min(1, dt * 3)
    field.current += (1 - field.current) * Math.min(1, dt * 4)
    const sueX = w * 0.18
    const sueY = h * 0.55
    const shield = (() => {
      if (mode === 'barrier') return { kind: 'wall' as const, x: w * 0.42 }
      if (mode === 'protect') return { kind: 'circle' as const, x: w * 0.36, y: h * 0.55, r: h * 0.34 }
      if (mode === 'push') return { kind: 'circle' as const, x: ptr.current[0] * w, y: ptr.current[1] * h, r: h * 0.16 }
      return null
    })()
    // personas protegidas
    g.fillStyle = '#0A1A24'
    g.strokeStyle = 'rgba(242,230,200,0.7)'
    for (let i = 0; i < 3; i++) {
      const x = w * (0.3 + i * 0.05)
      const y = h * (0.5 + (i % 2) * 0.12)
      g.beginPath()
      g.arc(x, y - h * 0.07, h * 0.028, 0, Math.PI * 2)
      g.fill()
      g.stroke()
      g.fillRect(x - h * 0.02, y - h * 0.04, h * 0.04, h * 0.1)
    }
    // Sue
    g.globalAlpha = fade.current
    g.fillStyle = '#0A1A24'
    g.strokeStyle = SUE
    g.lineWidth = 1.5
    g.beginPath()
    g.arc(sueX, sueY - h * 0.16, h * 0.045, 0, Math.PI * 2)
    g.fill()
    g.stroke()
    g.beginPath()
    g.moveTo(sueX - h * 0.04, sueY - h * 0.1)
    g.lineTo(sueX + h * 0.04, sueY - h * 0.1)
    g.lineTo(sueX + h * 0.03, sueY + h * 0.06)
    g.lineTo(sueX - h * 0.03, sueY + h * 0.06)
    g.closePath()
    g.fill()
    g.stroke()
    g.globalAlpha = 1
    // campo
    if (shield) {
      g.globalCompositeOperation = 'lighter'
      g.strokeStyle = `rgba(159,216,255,${(0.55 + Math.sin(time * 4) * 0.15) * field.current})`
      g.fillStyle = 'rgba(159,216,255,0.08)'
      g.lineWidth = 3
      g.beginPath()
      if (shield.kind === 'wall') {
        g.ellipse(shield.x, h * 0.5, w * 0.03, h * 0.42, 0, 0, Math.PI * 2)
      } else g.arc(shield.x, shield.y, shield.r, 0, Math.PI * 2)
      g.fill()
      g.stroke()
      g.globalCompositeOperation = 'source-over'
    }
    // escombros
    for (let i = P.length - 1; i >= 0; i--) {
      const p = P[i]
      p.x += p.vx * dt
      p.y += p.vy * dt
      if (shield) {
        if (shield.kind === 'wall' && p.vx < 0 && Math.abs(p.x - shield.x) < 12) {
          p.vx = Math.abs(p.vx) * 0.8
          p.hit = 1
        }
        if (shield.kind === 'circle') {
          const dx = p.x - shield.x
          const dy = p.y - shield.y
          const d = Math.hypot(dx, dy)
          if (d < shield.r + 6 && d > shield.r - 20) {
            const nx = dx / d
            const ny = dy / d
            const dot = p.vx * nx + p.vy * ny
            if (dot < 0) {
              p.vx -= 2 * dot * nx
              p.vy -= 2 * dot * ny
              p.hit = 1
            }
          }
        }
      }
      p.hit = Math.max(0, p.hit - dt * 2)
      if (p.hit > 0) {
        g.globalCompositeOperation = 'lighter'
        g.drawImage(glow, p.x - 16, p.y - 16, 32, 32)
        g.globalCompositeOperation = 'source-over'
      }
      g.fillStyle = '#C8B48A'
      g.fillRect(p.x - 3, p.y - 3, 6, 6)
      if (p.x < -20 || p.x > w + 30 || p.y < -20 || p.y > h + 20) P.splice(i, 1)
    }
  })
  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 h-full w-full"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        ptr.current = [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]
      }}
    />
  )
}

export function SueStorm({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [mode, setMode] = useState<SueMode>('barrier')
  const { fieldsSeen } = useStore(c16)
  useBeats(root, step, ({ reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL16.retro, mode: 'cosmic', intensity: 0.15 })
  })
  const m = SUE_MODES.find((x) => x.id === mode)
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Head16 kicker="Escena 4 · Invisible Woman" title="Sue Storm" color={SUE} />
      <div className="js-s0 invisible absolute right-[4cqw] top-[8cqh] w-[38cqw]">
        <div className="flex items-center gap-[1cqw]">
          <Face16 p={CAST16.sue} className="h-[16cqh] w-[9cqw]" />
          <p className="font-body text-[1cqw] leading-snug text-white/85">Protectora, líder y la voz de la familia ante el mundo.</p>
        </div>
        <Facts items={SUE_FACTS} color={SUE} className="mt-[1.4cqh]" />
      </div>
      <div className="js-s1 invisible absolute bottom-[12cqh] left-[4cqw] top-[22cqh] w-[50cqw]">
        <div className="absolute inset-0 overflow-hidden rounded-[1cqw] border-2 border-[#9FD8FF]/40 bg-[#06141C]">
          <ForceFieldLab mode={mode} />
        </div>
        <div className="absolute -bottom-[0.4cqh] left-[1cqw] right-[1cqw] flex translate-y-full flex-wrap items-center gap-[0.4cqw] pt-[0.6cqh]">
          {SUE_MODES.map((x) => (
            <button key={x.id} type="button" onClick={(e) => (setMode(x.id as SueMode), addTo16('fieldsSeen', x.id), sfx16('field'), e.currentTarget.blur())} className={btn16} style={{ borderColor: mode === x.id ? SUE : 'rgb(255 255 255 / 0.25)', background: mode === x.id ? 'rgb(159 216 255 / 0.15)' : 'transparent' }}>
              {fieldsSeen.includes(x.id) ? '✓ ' : ''}
              {x.name}
            </button>
          ))}
        </div>
        <p className="absolute left-[1cqw] top-[1cqh] font-mono text-[0.55cqw] uppercase tracking-[0.2em] text-[#BFE4F0]">
          {m?.d} {mode === 'push' ? '· mueve el puntero' : ''}
        </p>
        <p className="absolute right-[1cqw] top-[1cqh] font-mono text-[0.55cqw] uppercase tracking-[0.15em] text-[#7FC8FF]">Simulación educativa</p>
      </div>
      <div className="js-s2 invisible absolute bottom-[12cqh] right-[4cqw] w-[38cqw]">
        <RetroPanel color={SUE}>
          <p className="font-display text-[1.6cqw] uppercase italic leading-tight text-white">No es «la acompañante de Reed».</p>
          <p className="mt-[0.6cqh] font-body text-[0.98cqw] leading-snug text-white/85">Sue es una de las integrantes más importantes del equipo: protege, lidera, negocia y mantiene unida a la familia. Es hermana de Johnny y esposa de Reed, y su papel será decisivo en esta historia.</p>
        </RetroPanel>
      </div>
    </div>
  )
}

/* ───────────── Escena 5 · Johnny Storm ───────────── */

export const JOHNNY_STEPS = 3

function FlameFlight() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const target = useRef<[number, number]>([0.5, 0.5])
  const pos = useRef<[number, number]>([0.5, 0.5])
  const burst = useRef(0)
  const parts = useRef<{ x: number; y: number; vx: number; vy: number; life: number }[]>([])
  const glow = useMemo(() => ({ fire: makeGlow('255,138,58', 64), core: makeGlow('255,226,160', 128, 1) }), [])
  useCanvasLoop(canvasRef, (g, w, h, dt) => {
    g.clearRect(0, 0, w, h)
    const p = pos.current
    const k = Math.min(1, dt * 3)
    p[0] += (target.current[0] - p[0]) * k
    p[1] += (target.current[1] - p[1]) * k
    const x = p[0] * w
    const y = p[1] * h
    const P = parts.current
    const n = burst.current > 0 ? 18 : 4
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2
      const s = burst.current > 0 ? 120 + Math.random() * 160 : 10 + Math.random() * 30
      P.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 20, life: 1 })
    }
    burst.current = Math.max(0, burst.current - dt)
    if (P.length > 500) P.splice(0, P.length - 500)
    g.globalCompositeOperation = 'lighter'
    for (let i = P.length - 1; i >= 0; i--) {
      const q = P[i]
      q.x += q.vx * dt
      q.y += q.vy * dt
      q.vy -= 30 * dt
      q.life -= dt * 1.4
      if (q.life <= 0) {
        P.splice(i, 1)
        continue
      }
      const s = 6 + q.life * 16
      g.globalAlpha = q.life * 0.7
      g.drawImage(glow.fire, q.x - s, q.y - s, s * 2, s * 2)
    }
    g.globalAlpha = 1
    g.drawImage(glow.core, x - 34, y - 34, 68, 68)
    g.globalCompositeOperation = 'source-over'
    g.globalAlpha = 1
  })
  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 h-full w-full cursor-crosshair"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        target.current = [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]
      }}
      onPointerDown={() => {
        burst.current = 0.25
        sfx16('flame')
      }}
    />
  )
}

export function JohnnyStorm({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const { johnnyAt } = useStore(c11)
  useBeats(root, step, ({ reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL16.warm, mode: 'embers', intensity: 0.2 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Head16 kicker="Escena 5 · Human Torch" title="Johnny Storm" color={JOHNNY} />
      <div className="js-s0 invisible absolute right-[4cqw] top-[8cqh] w-[38cqw]">
        <div className="flex items-center gap-[1cqw]">
          <Face16 p={CAST16.johnny} className="h-[16cqh] w-[9cqw]" />
          <p className="font-body text-[1cqw] leading-snug text-white/85">El hermano pequeño de Sue: rápido, atrevido… y más curioso de lo que parece.</p>
        </div>
        <Facts items={JOHNNY_FACTS} color={JOHNNY} className="mt-[1.4cqh]" />
      </div>
      <div className="js-s1 invisible absolute bottom-[12cqh] left-[4cqw] top-[22cqh] w-[50cqw]">
        <div className="absolute inset-0 overflow-hidden rounded-[1cqw] border-2 border-[#FF8A3A]/40" style={{ background: 'linear-gradient(to bottom, #0a1420, #2a1a14)' }}>
          <FlameFlight />
        </div>
        <p className="pointer-events-none absolute left-[1cqw] top-[1cqh] font-mono text-[0.55cqw] uppercase tracking-[0.2em] text-[#FFD8A0]">Mueve el puntero para volar · toca para una llamarada</p>
        <p className="pointer-events-none absolute right-[1cqw] top-[1cqh] font-mono text-[0.55cqw] uppercase tracking-[0.15em] text-[#7FC8FF]">Simulación educativa</p>
      </div>
      <div className="js-s2 invisible absolute bottom-[12cqh] right-[4cqw] w-[38cqw]">
        <p className="font-mono text-[0.62cqw] uppercase tracking-[0.25em] text-[#FFD8A0]">Recuperado · Capítulo 11{johnnyAt ? ' · expediente registrado' : ''}</p>
        <div className="mt-[0.8cqh] grid grid-cols-2 gap-[0.8cqw]">
          <RetroPanel title="Johnny de Tierra-828" code="First Steps" color={JOHNNY}>
            <p className="font-body text-[0.86cqw] leading-snug text-white/85">Integrante de los Cuatro Fantásticos de esta película. Hermano de Sue.</p>
            <Source kind="film" className="mt-[0.5cqh]" />
          </RetroPanel>
          <RetroPanel title="Johnny del Vacío" code="Deadpool & Wolverine" color="#FFC72C">
            <p className="font-body text-[0.86cqw] leading-snug text-white/85">Interpretado por Chris Evans. Aparece en el Vacío; su encuentro con Cassandra Nova termina de forma trágica.</p>
            <Source kind="mcu" className="mt-[0.5cqh]" />
          </RetroPanel>
        </div>
        <Caveat className="mt-[1cqh]" color={JOHNNY}>Son dos versiones del personaje, no la misma persona.</Caveat>
      </div>
    </div>
  )
}

/* ───────────── Escena 6 · Ben Grimm ───────────── */

export const BEN_STEPS = 4

const ROCKS = (() => {
  const out: string[] = []
  const cell = (cx: number, cy: number, s: number, k: number) => {
    const j = (n: number) => ((Math.sin(k * 12.9898 + n * 78.233) * 43758.5453) % 1) * s * 0.3
    return `M${cx - s + j(1)} ${cy - s + j(2)} L${cx + s + j(3)} ${cy - s + j(4)} L${cx + s * 1.1 + j(5)} ${cy + s * 0.2} L${cx + s + j(6)} ${cy + s + j(7)} L${cx - s + j(8)} ${cy + s + j(9)} L${cx - s * 1.1 + j(10)} ${cy}`
  }
  let k = 1
  for (let y = 52; y < 118; y += 10) for (let x = 30; x < 72; x += 10) out.push(cell(x, y, 5, k++))
  for (let a = 0; a < 6; a++) out.push(cell(50 + Math.cos(a) * 7, 34 + Math.sin(a) * 7, 4.5, k++))
  const limb = (x1: number, y1: number, x2: number, y2: number) => {
    for (let t = 0.1; t < 1; t += 0.2) out.push(cell(x1 + (x2 - x1) * t, y1 + (y2 - y1) * t, 5, k++))
  }
  limb(26, 56, 14, 112)
  limb(74, 56, 86, 112)
  limb(38, 118, 36, 182)
  limb(62, 118, 64, 182)
  return out
})()

export function BenGrimm({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL16.warm, mode: 'cosmic', intensity: 0.12 })
    if (reached(1)) tl.add(() => sfx16('rock'), 0.3).fromTo(q('.js-rock'), { autoAlpha: 0, scale: 0.3, transformOrigin: '50% 50%' }, { autoAlpha: 1, scale: 1, duration: reduced ? 0.2 : 0.5, stagger: reduced ? 0 : 0.03, ease: 'back.out(2)', smoothOrigin: false }, 0.2)
    if (reached(2)) tl.fromTo(q('.js-heart'), { autoAlpha: 0, scale: 0.4 }, { autoAlpha: 1, scale: 1, duration: 1, ease: 'back.out(2)' }, 0)
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Head16 kicker="Escena 6 · The Thing" title="Ben Grimm" color={BEN} />
      <div className="absolute left-[10cqw] top-[22cqh] h-[64cqh] w-[22cqw]">
        <svg viewBox="0 0 100 190" className="h-full w-full" aria-hidden>
          <g stroke="#0A1A24" strokeLinecap="round" fill="none" strokeWidth="15">
            <path d="M26 56 L14 112 M74 56 L86 112 M38 118 L36 182 M62 118 L64 182" />
          </g>
          <path d="M24 50 Q50 40 76 50 L72 118 L28 118 Z" fill="#0A1A24" stroke={CREAM} strokeOpacity="0.5" />
          <circle cx="50" cy="34" r="14" fill="#0A1A24" stroke={CREAM} strokeOpacity="0.5" />
          {ROCKS.map((d, i) => (
            <path key={i} className="js-rock invisible" d={`${d} Z`} fill={i % 3 ? BEN : '#B8723A'} stroke="#2a1408" strokeWidth="1" />
          ))}
          <g className="js-heart invisible">
            <circle cx="50" cy="78" r="10" fill={ORANGE} opacity="0.35" />
            <path d="M50 84 C 40 76 42 68 47 68 C 49 68 50 70 50 71 C 50 70 51 68 53 68 C 58 68 60 76 50 84 Z" fill="#FFE2A0" />
          </g>
        </svg>
      </div>
      <p className="js-s1 invisible absolute left-[8cqw] top-[88cqh] w-[26cqw] text-center font-mono text-[0.6cqw] uppercase tracking-[0.15em] text-[#FFD8A0]">Transformación representada con fragmentos de roca</p>
      <div className="js-s0 invisible absolute right-[4cqw] top-[8cqh] w-[44cqw]">
        <div className="flex items-center gap-[1cqw]">
          <Face16 p={CAST16.ben} className="h-[16cqh] w-[9cqw]" />
          <p className="font-body text-[1cqw] leading-snug text-white/85">El mejor amigo de Reed y el corazón (de piedra) de la familia.</p>
        </div>
        <Facts items={BEN_FACTS} color={BEN} className="mt-[1.4cqh]" />
      </div>
      <div className="js-s2 invisible absolute bottom-[12cqh] left-[36cqw] w-[24cqw]">
        <RetroPanel color={ORANGE}>
          <p className="font-display text-[1.5cqw] uppercase italic leading-tight text-white">Sigue siendo Ben.</p>
          <p className="mt-[0.4cqh] font-body text-[0.92cqw] leading-snug text-white/85">Su cuerpo cambió para siempre; su humor, su lealtad y su cariño por la familia, no.</p>
        </RetroPanel>
      </div>
      <div className="js-s3 invisible absolute bottom-[12cqh] right-[4cqw] w-[30cqw]">
        <Caveat color={BEN}>Ben no es solo «el fuerte»: su historia habla de aceptar un cambio que no eligió sin dejar de ser quien es.</Caveat>
      </div>
    </div>
  )
}

/* ───────────── Escena 7 · Una familia, no solamente un equipo ───────────── */

export const FAMILY_STEPS = 4

const POS: Record<(typeof FOUR)[number], [number, number]> = { reed: [24, 40], sue: [42, 30], johnny: [60, 40], ben: [42, 62] }

export function FamilyNotTeam({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [bond, setBond] = useState<string | null>(null)
  const { bondsSeen } = useStore(c16)
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL16.warm, mode: 'cosmic', intensity: 0.2 })
      tl.fromTo(q('.js-member'), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.25 }, 0)
    }
    if (reached(3)) tl.to(q('.js-board, .js-vs'), { autoAlpha: 0.12, duration: 0.6 }, 0).fromTo(q('.js-motto'), { autoAlpha: 0, y: 16, scale: reduced ? 1 : 0.94 }, { autoAlpha: 1, y: 0, scale: 1, duration: 1, stagger: 0.8 }, 0.4)
  })
  const b = BONDS.find((x) => x.id === bond)
  const pick = (id: string) => {
    setBond(id)
    addTo16('bondsSeen', id)
    audio.sfx('select')
  }
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Head16 kicker="Escena 7 · Los Cuatro Fantásticos" title="Una familia, no solamente un equipo" color={ORANGE} />
      <div className="js-board absolute bottom-[12cqh] left-[3cqw] top-[20cqh] w-[52cqw]">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="js-s1 invisible absolute inset-0 h-full w-full" aria-hidden>
          {BONDS.filter((x) => x.id !== 'all').map((x) => (
            <line key={x.id} x1={POS[x.a][0] + 4} y1={POS[x.a][1] + 10} x2={POS[x.b][0] + 4} y2={POS[x.b][1] + 10} stroke={bond === x.id ? '#FFE2A0' : CREAM} strokeOpacity={bond === x.id ? 1 : 0.35} strokeWidth={bond === x.id ? 0.8 : 0.4} />
          ))}
          <ellipse cx="46" cy="52" rx="34" ry="30" fill="none" stroke={ORANGE} strokeOpacity={bond === 'all' ? 0.9 : 0.25} strokeWidth="0.5" strokeDasharray="2 1.5" />
        </svg>
        {FOUR.map((id) => (
          <div key={id} className="js-member invisible absolute flex h-[24cqh] w-[8cqw] flex-col items-center" style={{ left: `${POS[id][0]}%`, top: `${POS[id][1]}%` }}>
            <Figure16 pose={id === 'ben' ? 'heavy' : 'stand'} color={FOUR_COLOR[id]} glow={FOUR_COLOR[id]} className="h-[20cqh]" />
            <p className="font-hud text-[0.8cqw] font-bold uppercase tracking-[0.12em] text-white">{CAST16[id].name.split(' / ')[0].split(' ')[0]}</p>
          </div>
        ))}
        <div className="js-s1 invisible absolute bottom-0 left-0 right-0 flex flex-wrap gap-[0.4cqw]">
          {BONDS.map((x) => (
            <button key={x.id} type="button" onClick={(e) => (pick(x.id), e.currentTarget.blur())} className={btn16} style={{ borderColor: bond === x.id ? ORANGE : 'rgb(255 255 255 / 0.25)', background: bond === x.id ? 'rgb(242 166 90 / 0.15)' : 'transparent' }}>
              {bondsSeen.includes(x.id) ? '✓ ' : ''}
              {x.label}
            </button>
          ))}
        </div>
      </div>
      <div className="js-vs js-s1 invisible absolute right-[4cqw] top-[20cqh] w-[38cqw]">
        <RetroPanel title={b ? b.label : 'Relaciones'} code="Toca una relación" color={ORANGE}>
          <p className="min-h-[5cqh] font-body text-[1cqw] leading-snug text-white/90">{b ? b.d : 'Cada línea es un vínculo real entre ellos.'}</p>
          <Source kind="film" className="mt-[0.5cqh]" />
        </RetroPanel>
      </div>
      <div className="js-vs js-s2 invisible absolute right-[4cqw] top-[42cqh] w-[38cqw]">
        <p className="font-mono text-[0.62cqw] uppercase tracking-[0.25em] text-[#FFD8A0]">Comparación con los Avengers</p>
        <div className="mt-[0.6cqh] grid grid-cols-[8cqw_1fr_1fr] gap-x-[0.8cqw] gap-y-[0.6cqh] font-body text-[0.86cqw] leading-snug">
          <span />
          <span className="font-hud font-bold uppercase tracking-[0.1em]" style={{ color: SKY }}>
            Cuatro Fantásticos
          </span>
          <span className="font-hud font-bold uppercase tracking-[0.1em] text-[#FF8A7A]">Avengers</span>
          {VS_AVENGERS.map((r) => [
            <span key={`${r.k}k`} className="font-hud font-bold uppercase text-white/55">
              {r.k}
            </span>,
            <span key={`${r.k}f`} className="text-white/90">
              {r.ff}
            </span>,
            <span key={`${r.k}a`} className="text-white/70">
              {r.av}
            </span>,
          ])}
        </div>
        <p className="mt-[0.8cqh] font-body text-[0.9cqw] text-white/80">Son exploradores, científicos, héroes… y una familia.</p>
      </div>
      <div className="pointer-events-none absolute inset-x-0 top-[34cqh] text-center">
        <p className="js-motto invisible font-display text-[3.4cqw] uppercase italic leading-none text-white">Cuatro exploradores.</p>
        <p className="js-motto invisible mt-[1.6cqh] font-display text-[3.4cqw] uppercase italic leading-none" style={{ color: SKY }}>
          Cuatro poderes.
        </p>
        <p className="js-motto invisible mt-[1.6cqh] font-display text-[4.2cqw] uppercase italic leading-none" style={{ color: ORANGE, textShadow: `0 0 2cqw ${ORANGE}88` }}>
          Una familia.
        </p>
      </div>
    </div>
  )
}
