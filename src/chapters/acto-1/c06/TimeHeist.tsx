import { gsap } from 'gsap'
import { useRef, useState, type PointerEvent as ReactPointerEvent, type RefObject } from 'react'
import { audio } from '../../../engine/audio'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { Corners } from '../../../scenes/kit/Kit'
import { useStepReveal } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { useCanvasLoop } from '../c03/canvasLoop'
import { GemIcon } from '../c03/GemIcon'
import { GEM_BY_ID, type GemId } from '../c03/gemData'
import { Dossier, Frame, type Fact } from '../c04/kit04'
import { CAST_BY_ID } from '../c05/cast'
import { CastCard } from '../c05/kit05'
import { HeistCounter, Narration } from './kit06'
import { useSteps } from './useSteps'

/* ═══════════════════════════════════════════════════════════════
   Escenas 5–8 del Capítulo 06.
   ═══════════════════════════════════════════════════════════════ */

/* ───────────── Escena 5 · El regreso de Ant-Man ───────────── */

const ANT_FACTS: Fact[] = [
  { tag: 'Hope', text: 'Hope van Dyne, hija de Hank Pym. Con su propio traje es The Wasp, compañera de Scott.' },
  { tag: 'Hank Pym', text: 'El científico que inventó las partículas Pym y el primer traje de Ant-Man.' },
  { tag: 'Janet', text: 'Janet van Dyne, esposa de Hank, pasó treinta años atrapada en el reino cuántico. La rescatan en Ant-Man and the Wasp.' },
  { tag: 'Reino cuántico', text: 'Una dimensión subatómica donde el tiempo y el espacio funcionan de otra manera.' },
  { tag: 'El chasquido', text: 'Scott estaba dentro cuando Hank, Hope y Janet se desintegraron. Nadie pudo sacarlo.' },
  { tag: 'Una rata', text: 'Cinco años después, una rata pisa los controles de la furgoneta… y Scott sale por accidente.', highlight: true },
]
export const ANT_STEPS = ANT_FACTS.length + 1

function Clock({ angle, label, value, color, spin = false }: { angle: number; label: string; value: string; color: string; spin?: boolean }) {
  return (
    <div className="flex flex-col items-center">
      <svg viewBox="0 0 100 100" className="size-[13cqw]" aria-hidden>
        <circle cx="50" cy="50" r="44" fill="rgb(0 0 0 / 0.5)" stroke={color} strokeWidth="2" />
        {Array.from({ length: 12 }, (_, i) => (
          <line key={i} x1="50" y1="9" x2="50" y2="15" stroke={color} strokeOpacity="0.7" strokeWidth="2" transform={`rotate(${i * 30} 50 50)`} />
        ))}
        <line x1="50" y1="50" x2="50" y2={spin ? 12 : 22} stroke="#ffffff" strokeWidth="3" strokeLinecap="round" transform={`rotate(${angle} 50 50)`} />
        <circle cx="50" cy="50" r="3" fill={color} />
      </svg>
      <p className="mt-[1cqh] font-hud text-[0.75cqw] font-bold uppercase tracking-[0.3em]" style={{ color }}>
        {label}
      </p>
      <p className="mt-[0.4cqh] font-display text-[2.2cqw] leading-none text-white">{value}</p>
    </div>
  )
}

export function AntManReturn({ step }: SceneComponentProps) {
  const [h, setH] = useState(0)
  const years = h
  const outside = years < 1 ? `${Math.round(years * 365)} días` : `${years.toFixed(1).replace('.', ',')} años`
  const play = () => {
    const o = { v: 0 }
    audio.sfx('scan')
    gsap.to(o, { v: 5, duration: prefersReducedMotion() ? 0.5 : 5, ease: 'none', onUpdate: () => setH(o.v), onComplete: () => audio.sfx('reveal') })
  }
  return (
    <div className="h-full w-full">
      <Dossier color="#E0503A" kicker="Ant-Man and the Wasp · Avengers: Endgame" title="Vuelve Ant‑Man" facts={ANT_FACTS} step={step}>
        <div data-at="0" data-fx="blur" className="reveal-block h-full w-full">
          <Frame color="#6AD7FF" title="Dos relojes · el mismo viaje" hint="5 horas = 5 años">
            <div className="absolute inset-x-0 top-[8cqh] flex justify-center gap-[5cqw]">
              <Clock angle={h * 30} label="Para Scott (reino cuántico)" value={`${h.toFixed(1).replace('.', ',')} h`} color="#6AD7FF" />
              <Clock angle={h * 360 * 4} label="En el mundo exterior" value={outside} color="#E0503A" spin />
            </div>
            <p className="absolute inset-x-[2cqw] top-[44cqh] text-center font-display text-[1.6cqw] uppercase text-white/85">
              Año en la Tierra: <span className="text-[#E0503A]">{2018 + Math.floor(years)}</span>
            </p>
            <div className="absolute inset-x-[1.6cqw] bottom-[2cqh] flex items-center gap-[1cqw]">
              <span className="font-hud text-[0.75cqw] font-bold uppercase tracking-[0.2em] text-white/55">Tiempo para Scott</span>
              <input
                type="range"
                min={0}
                max={5}
                step={0.05}
                value={h}
                onChange={(e) => setH(Number(e.target.value))}
                onPointerUp={(e) => e.currentTarget.blur()}
                className="flex-1 cursor-pointer"
                style={{ accentColor: '#6AD7FF' }}
                aria-label="Horas en el reino cuántico"
              />
              <button type="button" onClick={(e) => (play(), e.currentTarget.blur())} className="border border-[#6AD7FF] px-[0.9cqw] py-[0.7cqh] font-hud text-[0.75cqw] font-bold uppercase tracking-[0.2em] text-[#BFEFFF] hover:bg-white/10">
                ▶ Reproducir
              </button>
            </div>
          </Frame>
        </div>
      </Dossier>
    </div>
  )
}

/* ───────────── Escena 6 · La posibilidad de viajar en el tiempo ───────────── */

export const IDEA_STEPS = 6

function Mobius({ ctrlRef }: { ctrlRef: RefObject<{ rot: number; ok: number; drag: boolean; last: number }> }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  useCanvasLoop(canvas, (ctx, w, h, dt) => {
    const c = ctrlRef.current
    if (!c.drag) c.rot += dt * 0.4
    ctx.clearRect(0, 0, w, h)
    const R = Math.min(w, h) * 0.28
    const cx = w / 2
    const cy = h * 0.46
    const tilt = 0.9
    const proj = (u: number, v: number): [number, number, number] => {
      const flip = c.ok > 0 ? -1 : 1
      const x = (1 + (v / 2) * Math.cos(u / 2)) * Math.cos(u)
      const y = (1 + (v / 2) * Math.cos(u / 2)) * Math.sin(u)
      const z = (v / 2) * Math.sin(u / 2) * flip
      const xr = x * Math.cos(c.rot) - y * Math.sin(c.rot)
      const yr = x * Math.sin(c.rot) + y * Math.cos(c.rot)
      const yt = yr * Math.cos(tilt) - z * Math.sin(tilt)
      const zt = yr * Math.sin(tilt) + z * Math.cos(tilt)
      return [cx + xr * R, cy + yt * R, zt]
    }
    ctx.lineWidth = 1
    const col = (a: number) => (c.ok > 0 ? `rgba(242,193,78,${a})` : `rgba(110,190,255,${a})`)
    for (let vi = -4; vi <= 4; vi++) {
      ctx.strokeStyle = col(0.35 + c.ok * 0.4)
      ctx.beginPath()
      for (let k = 0; k <= 120; k++) {
        const [x, y] = proj((k / 120) * Math.PI * 2, vi / 4)
        if (k === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      }
      ctx.stroke()
    }
    for (let k = 0; k < 48; k++) {
      const u = (k / 48) * Math.PI * 2
      const [x1, y1, z1] = proj(u, -1)
      const [x2, y2] = proj(u, 1)
      ctx.strokeStyle = col(z1 > 0 ? 0.6 : 0.2)
      ctx.beginPath()
      ctx.moveTo(x1, y1)
      ctx.lineTo(x2, y2)
      ctx.stroke()
    }
  })
  const down = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    ctrlRef.current.drag = true
    ctrlRef.current.last = e.clientX
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  const move = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    const c = ctrlRef.current
    if (!c.drag) return
    c.rot += (e.clientX - c.last) * 0.01
    c.last = e.clientX
  }
  return <canvas ref={canvas} onPointerDown={down} onPointerMove={move} onPointerUp={() => (ctrlRef.current.drag = false)} className="absolute inset-0 h-full w-full cursor-grab touch-none" />
}

export function TimeIdea({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const ctrl = useRef({ rot: 0, ok: 0, drag: false, last: 0 })
  const [runs, setRuns] = useState<boolean[]>([])
  const solved = step >= 3 || runs.includes(true)
  const run = () => {
    const ok = runs.length >= 3 || step >= 3
    setRuns((r) => [...r, ok].slice(-6))
    audio.sfx(ok ? 'unlock' : 'wrong')
    if (ok) gsap.to(ctrl.current, { ok: 1, duration: 1.2 })
  }
  useSteps(root, step, ({ reached }) => {
    if (reached(3)) gsap.to(ctrl.current, { ok: 1, duration: 1.4 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <div className="absolute left-[5cqw] top-[9cqh]">
        <p className="font-hud text-[0.85cqw] font-bold uppercase tracking-[0.45em] text-[#6AD7FF]">Laboratorio Stark · 2023</p>
        <h2 className="mt-[0.6cqh] font-display text-[3.6cqw] uppercase leading-none text-white">¿Viajar en el tiempo?</h2>
      </div>
      <div className="absolute bottom-[10cqh] right-[5cqw] top-[10cqh] w-[46cqw]">
        <Frame color={solved ? '#F2C14E' : '#6AD7FF'} title="Navegación temporal · simulación" hint="Arrastra para girar">
          <Mobius ctrlRef={ctrl} />
          <div className="absolute inset-x-[1.4cqw] bottom-[1.6cqh] flex items-end justify-between gap-[1cqw]">
            <div className="flex flex-col gap-[0.4cqh]">
              {runs.map((ok, i) => (
                <p key={i} className="font-hud text-[0.72cqw] font-bold uppercase tracking-[0.2em]" style={{ color: ok ? '#F2C14E' : '#F87171' }}>
                  Simulación {i + 1} · {ok ? 'éxito: inversión de Möbius' : 'fallida'}
                </p>
              ))}
            </div>
            <button type="button" onClick={(e) => (run(), e.currentTarget.blur())} className="shrink-0 border border-[#6AD7FF] bg-black/60 px-[1cqw] py-[0.8cqh] font-hud text-[0.8cqw] font-bold uppercase tracking-[0.2em] text-[#BFEFFF] hover:bg-white/10">
              Ejecutar simulación
            </button>
          </div>
          {solved && <p className="absolute inset-x-0 top-[5cqh] text-center font-display text-[2cqw] uppercase text-[#F2C14E]" style={{ textShadow: '0 0 1.4cqw rgb(242 193 78 / 0.6)' }}>«Lo conseguí»</p>}
        </Frame>
      </div>
      <Narration
        color="#6AD7FF"
        step={step}
        lines={[
          { k: 'Scott', t: '«¿Y si viajamos en el tiempo?»', d: 'Scott llega a la base de los Avengers: si el tiempo funciona distinto en el reino cuántico, quizá se pueda usar para volver al pasado.' },
          { k: 'Tony', t: 'Un "no"', d: 'Van a verlo a su cabaña. Tony se niega: tiene a Pepper y a Morgan. No puede arriesgar lo que ha construido.' },
          { k: 'Esa noche', t: 'Simulaciones', d: 'Aun así, no puede dejar de pensarlo. Prueba un modelo tras otro…' },
          { k: 'El hallazgo', t: 'La banda de Möbius', d: 'Invierte una figura llamada banda de Möbius y la simulación funciona. "Lo conseguí."' },
          { k: 'Una condición', t: 'Tony se une', d: 'Ayudará… siempre que no pierda lo que tiene ahora.' },
          { k: 'Importante', t: 'Ciencia ficción', d: 'Así funciona en la película. No es una explicación científica real de cómo viajar en el tiempo.' },
        ]}
      />
    </div>
  )
}

/* ───────────── Escena 7 · Las reglas de los viajes temporales ───────────── */

const RULES = [
  { tag: 'Regla 1', text: 'Viajar al pasado no cambia tu presente: ese pasado pasa a ser tu futuro.' },
  { tag: 'Regla 2', text: 'Lo que cambies allí crea una historia diferente: una rama nueva.' },
  { tag: 'Regla 3', text: 'Eliminar al Thanos del pasado no devolvería a nadie en el presente.' },
  { tag: 'Regla 4', text: 'La solución: traer las gemas de otros momentos y usarlas en 2023.' },
  { tag: 'Regla 5', text: 'Después hay que devolverlas a su momento, para no dejar realidades sin ellas.' },
]
export const RULES_STEPS = RULES.length + 2

const CHANGES = [
  { id: 'thanos', label: 'Eliminar al Thanos de 2014', x: 300, result: 'En esa rama no habría chasquido… pero en nuestro 2023 la mitad sigue desaparecida.' },
  { id: 'gem', label: 'Llevarse una gema en 2013', x: 220, result: 'Esa realidad se queda sin su gema y se vuelve vulnerable. Por eso hay que devolverla.' },
  { id: 'talk', label: 'Hablar con alguien del pasado', x: 140, result: 'Puede que esa persona actúe distinto a partir de entonces. Nuestro presente no cambia.' },
]

export function TimeRules({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useStepReveal(root, step)
  const [ch, setCh] = useState<(typeof CHANGES)[number] | null>(null)
  const pick = (c: (typeof CHANGES)[number]) => {
    setCh(c)
    audio.sfx('whoosh')
    requestAnimationFrame(() => {
      gsap.fromTo('.js-travel', { strokeDashoffset: 600 }, { strokeDashoffset: 0, duration: 1, ease: 'power2.inOut' })
      gsap.fromTo('.js-branch', { strokeDashoffset: 600 }, { strokeDashoffset: 0, duration: 1.2, delay: 0.9, ease: 'power2.out' })
      gsap.fromTo('.js-result', { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.7, delay: 1.6 })
    })
  }
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <div className="absolute left-[5cqw] top-[9cqh] w-[36cqw]">
        <p data-at="0" data-fx="fade" className="reveal-block font-hud text-[0.85cqw] font-bold uppercase tracking-[0.45em] text-[#6AD7FF]">
          Laboratorio temporal · según Endgame
        </p>
        <h2 data-at="0" data-fx="mask" className="reveal-block mt-[0.8cqh] font-display text-[3.4cqw] uppercase leading-none text-white">
          Las reglas del viaje
        </h2>
        <ol className="mt-[2.6cqh] flex flex-col gap-[1.4cqh]">
          {RULES.map((r, i) => (
            <li key={r.tag} data-at={i + 1} data-fx="slide-left" className="reveal-block flex gap-[1cqw]">
              <span className="w-[5cqw] shrink-0 pt-[0.3cqh] text-right font-hud text-[0.8cqw] font-bold uppercase tracking-[0.15em] text-[#6AD7FF]">{r.tag}</span>
              <span className="font-body text-[1.15cqw] font-light leading-snug text-white/85">{r.text}</span>
            </li>
          ))}
        </ol>
        <div data-at={RULES.length + 1} data-fx="rise" className="reveal-block mt-[2.4cqh] border border-[#E8731A]/50 bg-[#E8731A]/10 px-[1.2cqw] py-[1.2cqh]">
          <p className="font-hud text-[0.75cqw] font-bold uppercase tracking-[0.3em] text-[#FFB43A]">Más adelante · la serie Loki</p>
          <p className="mt-[0.6cqh] font-body text-[1.05cqw] leading-snug text-white/80">
            La serie Loki añadirá nuevas ideas sobre quién vigila la línea temporal. Lo veremos en el Acto II. Y existen distintas interpretaciones: esto es lo que explica la película.
          </p>
        </div>
      </div>

      <div data-at="0" data-fx="blur" className="reveal-block absolute bottom-[10cqh] right-[4cqw] top-[10cqh] w-[52cqw]">
        <Frame color="#6AD7FF" title="Simulador · cambia el pasado" hint="Elige un cambio">
          <svg viewBox="0 0 560 360" className="absolute inset-x-0 top-[5cqh] h-[62%] w-full" aria-hidden>
            <line x1="40" y1="120" x2="520" y2="120" stroke="#6AD7FF" strokeWidth="4" />
            {[
              [60, '1970'],
              [140, '2012'],
              [220, '2013'],
              [300, '2014'],
              [480, '2023'],
            ].map(([x, y]) => (
              <g key={y}>
                <line x1={x} y1="112" x2={x} y2="128" stroke="#BFEFFF" strokeWidth="2" />
                <text x={x} y="100" textAnchor="middle" fill="#BFEFFF" fontSize="14" className="font-hud">
                  {y}
                </text>
              </g>
            ))}
            <circle cx="480" cy="120" r="9" fill="#F2C14E" />
            <text x="480" y="150" textAnchor="middle" fill="#F2C14E" fontSize="13" className="font-hud">
              TU PRESENTE
            </text>
            {ch && (
              <g>
                <path className="js-travel" d={`M480 120 Q${(480 + ch.x) / 2} 30 ${ch.x} 120`} fill="none" stroke="#ffffff" strokeWidth="2" strokeDasharray="600" strokeDashoffset="600" />
                <path className="js-branch" d={`M${ch.x} 120 Q${ch.x + 40} 200 520 240`} fill="none" stroke="#E8731A" strokeWidth="4" strokeDasharray="600" strokeDashoffset="600" />
                <text x="510" y="270" textAnchor="end" fill="#FFB43A" fontSize="14" className="font-hud">
                  HISTORIA ALTERNATIVA
                </text>
              </g>
            )}
          </svg>
          <div className="absolute inset-x-[1.4cqw] bottom-[1.6cqh]">
            {ch && (
              <p className="js-result mb-[1.4cqh] font-body text-[1.1cqw] leading-snug text-white/90">
                <b className="text-[#FFB43A]">{ch.label}: </b>
                {ch.result} <span className="text-[#F2C14E]">Tu presente sigue igual.</span>
              </p>
            )}
            <div className="flex flex-wrap gap-[0.6cqw]">
              {CHANGES.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={(e) => {
                    pick(c)
                    e.currentTarget.blur()
                  }}
                  className="border px-[0.9cqw] py-[0.8cqh] font-hud text-[0.75cqw] font-bold uppercase tracking-[0.15em] text-white transition-colors hover:bg-white/10"
                  style={{ borderColor: ch?.id === c.id ? '#E8731A' : 'rgb(255 255 255 / 0.25)' }}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>
        </Frame>
      </div>
    </div>
  )
}

/* ───────────── Escena 8 · El atraco temporal ───────────── */

export const HEIST_STEPS = 3

interface Mission {
  id: string
  place: string
  year: string
  team: string[]
  gems: GemId[]
  color: string
  x: number
  y: number
  note: string
}

const MISSIONS: Mission[] = [
  { id: 'ny', place: 'Nueva York', year: '2012', team: ['iron-man', 'cap', 'hulk', 'ant-man'], gems: ['espacio', 'mente', 'tiempo'], color: '#3D8BFF', x: 26, y: 30, note: 'La batalla del Capítulo 02. Allí estaban a la vez el Teseracto, el cetro y la Gema del Tiempo.' },
  { id: 'asgard', place: 'Asgard', year: '2013', team: ['thor', 'rocket'], gems: ['realidad'], color: '#FF2E3A', x: 46, y: 64, note: 'Durante Thor: The Dark World: el Éter estaba dentro de Jane Foster.' },
  { id: 'morag', place: 'Morag', year: '2014', team: ['nebula', 'war-machine'], gems: ['poder'], color: '#A23BFF', x: 66, y: 28, note: 'Justo antes de que Star-Lord robe el Orbe (Capítulo 03).' },
  { id: 'vormir', place: 'Vormir', year: '2014', team: ['widow', 'hawkeye'], gems: ['alma'], color: '#FF8A1F', x: 72, y: 70, note: 'Nebula les dice dónde está la gema, pero no saben el precio que exige.' },
]

export function HeistPlan({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [sel, setSel] = useState<Mission>(MISSIONS[0])
  useSteps(root, step, ({ tl, q, reached }) => {
    if (reached(0)) tl.fromTo(q('.js-head > *'), { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.1 }).fromTo(q('.js-origin'), { autoAlpha: 0, scale: 0 }, { autoAlpha: 1, scale: 1, duration: 0.8 })
    if (reached(1)) tl.fromTo(q('.js-route'), { strokeDashoffset: 800 }, { strokeDashoffset: 0, duration: 1.2, stagger: 0.25 }).fromTo(q('.js-portal'), { autoAlpha: 0, scale: 0.3 }, { autoAlpha: 1, scale: 1, duration: 0.7, stagger: 0.25, ease: 'back.out(2)' }, '<0.4')
    if (reached(2)) tl.fromTo(q('.js-rule'), { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.9 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <div className="js-head absolute left-[5cqw] top-[8cqh]">
        <p className="invisible font-hud text-[0.85cqw] font-bold uppercase tracking-[0.45em] text-[#F2C14E]">Operación · un solo intento</p>
        <h2 className="invisible mt-[0.6cqh] font-display text-[3.6cqw] uppercase leading-none text-white">El atraco temporal</h2>
      </div>
      <HeistCounter gems={[]} className="absolute right-[5cqw] top-[9cqh]" />

      <div className="absolute bottom-[12cqh] left-[5cqw] top-[24cqh] w-[54cqw]">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
          {MISSIONS.map((m) => (
            <path key={m.id} className="js-route" d={`M92 50 Q${(92 + m.x) / 2} ${m.y < 50 ? 10 : 90} ${m.x} ${m.y}`} fill="none" stroke={m.color} strokeWidth="0.5" strokeDasharray="800" strokeDashoffset={step >= 1 ? 0 : 800} vectorEffect="non-scaling-stroke" style={{ strokeWidth: 2 }} />
          ))}
        </svg>
        <div className="js-origin invisible absolute left-[92%] top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
          <span className="mx-auto block size-[3cqw] rounded-full border-2 border-white" style={{ boxShadow: '0 0 1.6cqw #6AD7FF' }} />
          <span className="mt-[0.6cqh] block font-hud text-[0.7cqw] font-bold uppercase tracking-[0.2em] text-white/70">2023 · túnel cuántico</span>
        </div>
        {MISSIONS.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={(e) => {
              setSel(m)
              audio.sfx('select')
              e.currentTarget.blur()
            }}
            className="js-portal invisible absolute -translate-x-1/2 -translate-y-1/2 text-center"
            style={{ left: `${m.x}%`, top: `${m.y}%` }}
          >
            <span className="mx-auto grid size-[5.4cqw] place-items-center rounded-full border-[0.3cqw] border-dotted" style={{ borderColor: '#FFB43A', boxShadow: sel.id === m.id ? `0 0 2cqw ${m.color}` : '0 0 1cqw rgb(255 180 58 / 0.4)', animation: 'spin-slow 6s linear infinite' }}>
              <span className="size-[2cqw] rounded-full" style={{ background: m.color }} />
            </span>
            <span className="mt-[0.6cqh] block font-display text-[1.2cqw] uppercase leading-none text-white">{m.place}</span>
            <span className="block font-hud text-[0.75cqw] font-bold tracking-[0.2em]" style={{ color: m.color }}>
              {m.year}
            </span>
          </button>
        ))}
      </div>

      <div className="absolute bottom-[12cqh] right-[5cqw] top-[20cqh] w-[30cqw]">
        <div key={sel.id} className="relative h-full border bg-black/60 px-[1.4cqw] py-[2cqh]" style={{ borderColor: `${sel.color}66` }}>
          <p className="font-hud text-[0.75cqw] font-bold uppercase tracking-[0.35em]" style={{ color: sel.color }}>
            Misión · {sel.year}
          </p>
          <p className="mt-[0.6cqh] font-display text-[2.4cqw] uppercase leading-none text-white">{sel.place}</p>
          <p className="mt-[2cqh] font-hud text-[0.7cqw] font-bold uppercase tracking-[0.3em] text-white/50">Equipo</p>
          <div className="mt-[0.8cqh] grid grid-cols-4 gap-[0.5cqw]">
            {sel.team.map((id) => (
              <CastCard key={id} c={CAST_BY_ID[id]} className="aspect-[3/4]" />
            ))}
          </div>
          <p className="mt-[2cqh] font-hud text-[0.7cqw] font-bold uppercase tracking-[0.3em] text-white/50">Objetivo</p>
          <div className="mt-[0.8cqh] flex gap-[1cqw]">
            {sel.gems.map((g) => (
              <span key={g} className="flex items-center gap-[0.4cqw]">
                <GemIcon gem={GEM_BY_ID[g]} className="size-[2.4cqw]" />
                <span className="font-hud text-[0.8cqw] font-bold uppercase text-white/80">{GEM_BY_ID[g].name}</span>
              </span>
            ))}
          </div>
          <p className="mt-[2cqh] font-body text-[1.05cqw] leading-snug text-white/75">{sel.note}</p>
          <Corners size="0.8cqw" className="border-white/30" />
        </div>
      </div>

      <p className="js-rule invisible pointer-events-none absolute inset-x-0 bottom-[6cqh] text-center font-body text-[1.2cqw] italic text-[#F2C14E]">
        Solo tienen partículas Pym para un viaje de ida y vuelta por persona. No hay segunda oportunidad.
      </p>
    </div>
  )
}
