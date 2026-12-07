import { useLayoutEffect, useRef, useState } from 'react'
import { audio } from '../../../engine/audio'
import { useStore } from '../../../lib/createStore'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { useCanvasLoop } from '../../acto-1/c03/canvasLoop'
import { VideoSlot } from '../../acto-1/c06/kit06'
import { Poster } from '../../acto-2/c11/kit11'
import { c10 } from '../../acto-2/c10/data10'
import { CompareBoard } from '../../shared/heroes/CompareBoard'
import { Source } from '../../shared/tva/TvaKit'
import { KANG_COMPARE, KANG_ROWS } from './content12'
import { btn12, CAST, KANG, KANG_GREEN, markOnce12, MEDIA, PAL12, POSTERS, QUANTUM, QUANTUM_TEAL, sfx12 } from './data12'
import { Caveat, Face, Fact, Head12, Panel, RecruitTicker } from './kit12'
import { useBeats } from './useBeats'

/* ═══════════════════════════════════════════════════════════════
   Escenas 11–14 del Capítulo 12: regreso al reino cuántico,
   Kang el Conquistador, la tormenta de probabilidades y el Consejo
   de Kangs (Ant-Man and the Wasp: Quantumania).
   Colores microscópicos y cósmicos; violeta y verde para Kang.
   ═══════════════════════════════════════════════════════════════ */

/* ───────────── Escena 11 · Regreso al reino cuántico ───────────── */

export const QUANTUM_STEPS = 5

const SCALES = [
  { l: 'Escala humana', c: '#C8D2E0' },
  { l: 'Insectos', c: '#E8A040' },
  { l: 'Células', c: '#5BD49A' },
  { l: 'Moléculas', c: QUANTUM_TEAL },
  { l: 'Átomos', c: '#7FA8FF' },
  { l: 'Reino cuántico (ficción)', c: QUANTUM },
]

function ScaleLayer({ i }: { i: number }) {
  const c = SCALES[i].c
  return (
    <svg viewBox="-100 -100 200 200" className="h-full w-full" aria-hidden>
      {i === 0 && <path d="M-6 -40 a10 10 0 1 0 12 0 a10 10 0 1 0 -12 0 M-20 -22 Q0 -30 20 -22 L22 30 L10 30 L8 70 L-8 70 L-10 30 L-22 30 Z" fill={c} opacity="0.8" />}
      {i === 1 && Array.from({ length: 6 }, (_, k) => <ellipse key={k} cx={Math.cos(k) * 50} cy={Math.sin(k * 1.7) * 40} rx="10" ry="5" fill={c} opacity="0.7" />)}
      {i === 2 && Array.from({ length: 9 }, (_, k) => <circle key={k} cx={((k % 3) - 1) * 55} cy={(Math.floor(k / 3) - 1) * 55} r="24" fill="none" stroke={c} strokeWidth="2" opacity="0.8" />)}
      {i === 3 && Array.from({ length: 7 }, (_, k) => <g key={k} opacity="0.85"><circle cx={Math.cos(k * 0.9) * 60} cy={Math.sin(k * 0.9) * 50} r="7" fill={c} /><line x1="0" y1="0" x2={Math.cos(k * 0.9) * 60} y2={Math.sin(k * 0.9) * 50} stroke={c} strokeWidth="1.5" /></g>)}
      {i === 4 && [30, 55, 80].map((r, k) => <ellipse key={r} rx={r} ry={r * 0.35} fill="none" stroke={c} strokeWidth="1.5" transform={`rotate(${k * 60})`} />)}
      {i === 5 && Array.from({ length: 12 }, (_, k) => <polygon key={k} points="0,-14 12,7 -12,7" fill="none" stroke={k % 2 ? QUANTUM : QUANTUM_TEAL} strokeWidth="1.5" transform={`translate(${Math.cos(k * 0.52) * (30 + k * 5)} ${Math.sin(k * 0.52) * (30 + k * 5)}) rotate(${k * 30}) scale(${1 + (k % 3) * 0.4})`} />)}
    </svg>
  )
}

export function QuantumReturn({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(1)) {
      tl.to(q('.js-recall'), { autoAlpha: 0, duration: 0.4 }, 0).add(() => sfx12('shrink'), 0.2)
      const layers = q('.js-layer')
      const labels = q('.js-scale-l')
      layers.forEach((el, k) => {
        const at = 0.3 + k * (reduced ? 0.2 : 0.9)
        tl.fromTo(el, { autoAlpha: 0, scale: 0.3 }, { autoAlpha: 1, scale: 1, duration: reduced ? 0.2 : 0.6 }, at).fromTo(labels[k], { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, at)
        if (k < layers.length - 1) tl.to(el, { autoAlpha: 0, scale: reduced ? 1 : 6, duration: reduced ? 0.2 : 0.7 }, at + (reduced ? 0.15 : 0.6)).to(labels[k], { autoAlpha: 0.35, duration: 0.3 }, at + 0.6)
      })
      tl.add(() => deferAtmosphere({ palette: PAL12.quantum, mode: 'cosmic', intensity: 0.32 }))
    }
    if (reached(2)) tl.to(q('.js-zoom'), { autoAlpha: 0.18, duration: 0.6 }, 0)
  })
  const cast = [
    { p: CAST.scott, t: 'Ant-Man. Fue clave en Endgame.' },
    { p: CAST.hope, t: 'Wasp. Hija de Hank y Janet.' },
    { p: CAST.cassie, t: 'La hija de Scott, ya adolescente.' },
    { p: CAST.hank, t: 'El creador de las partículas Pym.' },
    { p: CAST.janet, t: 'Pasó décadas atrapada en el reino cuántico.' },
  ]
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <RecruitTicker add={['scott', 'hope']} on={step >= 2} />
      <Head12 kicker="Escena 11 · Ant-Man and the Wasp: Quantumania (2023)" title="Regreso al reino cuántico" color={QUANTUM_TEAL} />
      <div className="js-recall absolute inset-x-[5cqw] top-[24cqh]">
        <p className="js-s0 invisible font-hud text-[0.9cqw] font-bold uppercase tracking-[0.3em] text-white/60">Lo que aprendimos en Endgame (Capítulo 06)</p>
        <div className="mt-[2cqh] grid grid-cols-3 gap-[1.6cqw]">
          <Fact className="js-s0 invisible" t="Partículas Pym" d="Permiten encoger y crecer." color={QUANTUM_TEAL} src={null} />
          <Fact className="js-s0 invisible" t="El reino cuántico" d="Un lugar diminuto donde el tiempo no funciona como aquí." color={QUANTUM} src={null} />
          <Fact className="js-s0 invisible" t="El viaje en el tiempo" d="Los Avengers lo atravesaron para viajar al pasado." color="#7FA8FF" src={null} />
        </div>
      </div>
      <div className="js-zoom pointer-events-none absolute left-1/2 top-[52cqh] size-[60cqh] -translate-x-1/2 -translate-y-1/2">
        {SCALES.map((s, i) => (
          <div key={s.l} className="js-layer invisible absolute inset-0">
            <ScaleLayer i={i} />
          </div>
        ))}
      </div>
      <div className="js-zoom absolute bottom-[12cqh] left-1/2 flex -translate-x-1/2 gap-[1.2cqw]">
        {SCALES.map((s) => (
          <span key={s.l} className="js-scale-l invisible font-mono text-[0.7cqw] uppercase tracking-[0.15em]" style={{ color: s.c }}>
            {s.l}
          </span>
        ))}
      </div>
      <div className="absolute inset-x-[5cqw] top-[22cqh]">
        <div className="grid grid-cols-5 gap-[1cqw]">
          {cast.map((c) => (
            <div key={c.p.id} className="js-s2 invisible">
              <Face p={c.p} className="h-[26cqh] w-full" />
              <p className="mt-[0.6cqh] font-body text-[0.9cqw] leading-snug text-white/80">{c.t}</p>
            </div>
          ))}
        </div>
        <div className="mt-[3cqh] grid grid-cols-[1fr_1fr_10cqw] gap-[2cqw]">
          <Fact className="js-s3 invisible" t="El dispositivo de Cassie" d="Cassie ha construido un aparato para enviar una señal al reino cuántico. Al descubrirlo, Janet pide apagarlo… pero el dispositivo los arrastra a todos al interior." color={QUANTUM} />
          <div className="js-s4 invisible">
            <Caveat color={QUANTUM_TEAL}>El reino cuántico de Marvel es una construcción de ficción: un mundo con ciudades, criaturas y habitantes. No es una explicación de la física real.</Caveat>
          </div>
          <Poster src={POSTERS.quantumania} title="Quantumania" year="2023" color={QUANTUM} className="js-s3 invisible h-[18cqh] w-full" />
        </div>
      </div>
    </div>
  )
}

/* ───────────── Escena 12 · Kang el Conquistador ───────────── */

export const KANG_STEPS = 4

export function KangConqueror({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ tl, q, reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL12.kang, mode: 'cosmic', intensity: 0.3 })
    if (reached(1)) tl.fromTo(q('.js-kang'), { autoAlpha: 0, scale: 1.2, filter: 'blur(10px)' }, { autoAlpha: 1, scale: 1, filter: 'blur(0px)', duration: 1 }, 0)
    if (reached(3)) tl.to(q('.js-story'), { autoAlpha: 0, duration: 0.5 }, 0)
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Head12 kicker="Escena 12 · Otra variante" title="Kang el Conquistador" color={KANG} />
      <div className="js-story absolute inset-x-[5cqw] top-[22cqh] flex gap-[2.4cqw]">
        <div className="flex shrink-0 gap-[0.8cqw]">
          <div className="js-s0 invisible w-[9cqw]">
            <Face p={CAST.hwr} className="h-[20cqh] w-full" dim />
            <p className="mt-[0.5cqh] font-mono text-[0.55cqw] uppercase tracking-[0.15em] text-white/50">Capítulo 08</p>
          </div>
          <div className="js-s0 invisible w-[9cqw]">
            <Face p={CAST.timely} className="h-[20cqh] w-full" dim />
            <p className="mt-[0.5cqh] font-mono text-[0.55cqw] uppercase tracking-[0.15em] text-white/50">Capítulo 10</p>
          </div>
          <div className="js-kang invisible w-[14cqw]">
            <Face p={CAST.kang} className="h-[34cqh] w-full" style={{ boxShadow: `0 0 2cqw ${KANG}88` }} />
          </div>
        </div>
        <div className="flex-1 space-y-[1.3cqh]">
          <p className="js-s0 invisible font-body text-[1.1cqw] leading-snug text-white/85">Ya conocemos a dos variantes del mismo hombre. Quantumania presenta a otra: Kang el Conquistador.</p>
          <Fact className="js-s1 invisible" t="Un experto en el tiempo y el multiverso" d="Conoce los viajes temporales y multiversales, y construyó una nave capaz de recorrerlos." color={KANG} />
          <Fact className="js-s1 invisible" t="Su exilio" d="Está atrapado en el reino cuántico. Según él, sus propias variantes lo desterraron allí." color={KANG} src="story" />
          <Fact className="js-s2 invisible" t="Janet" d="Durante sus años atrapada, Janet lo conoció y lo ayudó a reparar la nave. Al descubrir lo peligroso que era, inutilizó el núcleo de energía para que no pudiera escapar." color="#E8D27A" />
          <Fact className="js-s2 invisible" t="El conflicto con los Lang y los Pym" d="Kang quiere recuperar el núcleo para huir. Obliga a Scott a conseguirlo amenazando a Cassie, y la familia acaba enfrentándose a él." color={QUANTUM} />
        </div>
      </div>
      <div className="js-s3 invisible absolute inset-x-[5cqw] top-[19cqh] h-[58cqh]">
        <CompareBoard items={KANG_COMPARE} rows={KANG_ROWS} cols={3} accent={KANG_GREEN} className="h-full" compact />
      </div>
      <div className="js-s3 invisible absolute bottom-[11cqh] left-[5cqw] right-[5cqw]">
        <Caveat color={KANG}>Son variantes de la misma persona, pero con motivaciones y comportamientos distintos. Kang no es Doctor Doom, y no lo presentamos como el villano confirmado de Doomsday.</Caveat>
      </div>
    </div>
  )
}

/* ───────────── Escena 13 · La tormenta de probabilidades ───────────── */

export const STORM_STEPS = 3

interface StormState {
  count: number
  converge: boolean
}

function StormCanvas({ state }: { state: StormState }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const stRef = useRef(state)
  useLayoutEffect(() => {
    stRef.current = state
  })
  const figsRef = useRef<{ a: number; r: number; x: number; y: number; gx: number; gy: number; s: number; hue: number; born: number }[] | null>(null)
  const fig = useRef<Path2D | null>(null)
  useCanvasLoop(ref, (ctx, w, h, dt, time) => {
    ctx.clearRect(0, 0, w, h)
    if (!fig.current) fig.current = new Path2D('M0 -12 a4 4 0 1 0 0.01 0 Z M-5 -6 Q0 -8 5 -6 L6 6 L3 6 L3 16 L-3 16 L-3 6 L-6 6 Z')
    const st = stRef.current
    figsRef.current ??= Array.from({ length: 160 }, (_, i) => {
      const a = (i * 2.399) % (Math.PI * 2)
      const r = 0.12 + ((i * 37) % 100) / 300
      const row = Math.floor(Math.sqrt(i))
      return { a, r, x: 0.5, y: 0.56, gx: 0.5 + (i - row * row - row) * 0.012, gy: 0.3 + row * 0.035, s: 0.8 + ((i * 13) % 10) / 25, hue: i % 3, born: 0 }
    })
    const figs = figsRef.current
    const goalX = w * 0.5
    const goalY = h * 0.18
    // Objetivo común
    const glow = st.converge ? 1 : 0.4
    ctx.fillStyle = `rgba(224,74,255,${0.25 * glow})`
    ctx.beginPath()
    ctx.arc(goalX, goalY, 26 + Math.sin(time * 3) * 4, 0, Math.PI * 2)
    ctx.fill()
    ctx.strokeStyle = `rgba(200,255,246,${0.8 * glow})`
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.arc(goalX, goalY, 14, 0, Math.PI * 2)
    ctx.stroke()
    // Remolino de probabilidad
    ctx.strokeStyle = 'rgba(47,224,208,0.12)'
    for (let k = 0; k < 5; k++) {
      ctx.beginPath()
      ctx.ellipse(w * 0.5, h * 0.56, w * (0.12 + k * 0.07), h * (0.06 + k * 0.04), time * 0.2 * (k % 2 ? 1 : -1), 0, Math.PI * 2)
      ctx.stroke()
    }
    figs.forEach((f, i) => {
      const on = i < st.count
      f.born += ((on ? 1 : 0) - f.born) * Math.min(1, dt * 3)
      if (f.born < 0.02) return
      const a = f.a + time * (0.25 + f.r)
      const tx = st.converge ? f.gx : 0.5 + Math.cos(a) * f.r * 1.3 * (i === 0 ? 0 : 1)
      const ty = st.converge ? f.gy : 0.56 + Math.sin(a) * f.r * 0.8 * (i === 0 ? 0 : 1)
      const k = Math.min(1, dt * (st.converge ? 2.2 : 3))
      f.x += (tx - f.x) * k
      f.y += (ty - f.y) * k
      const sc = (Math.min(w, h) / 420) * f.s * (i === 0 ? 1.6 : 1)
      ctx.save()
      ctx.translate(f.x * w, f.y * h)
      ctx.scale(sc, sc)
      ctx.globalAlpha = f.born * (i === 0 ? 1 : 0.85)
      ctx.fillStyle = i === 0 ? '#FF4A4A' : f.hue === 0 ? '#E8323A' : f.hue === 1 ? '#C8D2E0' : '#FF7A7A'
      ctx.fill(fig.current!)
      ctx.restore()
    })
    ctx.globalAlpha = 1
  })
  return <canvas ref={ref} className="absolute inset-0 h-full w-full" />
}

export function ProbabilityStorm({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [count, setCount] = useState(1)
  const [converge, setConverge] = useState(false)
  useBeats(root, step)
  const decide = (n: number) => {
    setCount(Math.max(1, Math.min(160, n)))
    setConverge(false)
    audio.sfx('select')
  }
  const kinds = [
    { t: 'Variantes de otros universos', d: 'Personas de otras realidades, como los Wolverines del Capítulo 11.' },
    { t: 'Ramificaciones temporales', d: 'Una línea temporal que se divide en otra (Capítulos 08 y 10).' },
    { t: 'Deslizamiento temporal', d: 'Loki saltando sin control entre pasado, presente y futuro (Capítulo 10).' },
    { t: 'Incursiones', d: 'Dos universos que chocan (Capítulo 09).' },
  ]
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Head12 kicker="Escena 13 · Quantumania" title="La tormenta de probabilidades" color={QUANTUM} />
      <div className="absolute left-[4cqw] top-[16cqh] h-[70cqh] w-[54cqw]">
        <StormCanvas state={{ count, converge }} />
        <p className="pointer-events-none absolute right-[1cqw] top-[1cqh] font-mono text-[0.6cqw] uppercase tracking-[0.2em] text-white/40">{count} {count === 1 ? 'Scott' : 'posibilidades de Scott'}</p>
      </div>
      <div className="absolute right-[4cqw] top-[8cqh] w-[36cqw]">
        <Source kind="sim" />
        <p className="js-s0 invisible mt-[1cqh] font-body text-[1.05cqw] leading-snug text-white/85">Para conseguir el núcleo, Scott entra en una tormenta de probabilidades. Allí aparecen muchísimas versiones de él: una por cada cosa que podría hacer en cada momento.</p>
        <Panel className="js-s1 invisible mt-[1.6cqh] px-[1.2cqw] py-[1.2cqh]" color={QUANTUM}>
          <p className="font-hud text-[0.75cqw] font-bold uppercase tracking-[0.2em] text-[#F0B0FF]">Explora la simulación</p>
          <div className="mt-[0.8cqh] flex flex-wrap gap-[0.4cqw]">
            <button type="button" onClick={(e) => (decide(count * 2 + 1), e.currentTarget.blur())} className={btn12} style={{ borderColor: QUANTUM }}>
              + Más decisiones
            </button>
            <button type="button" onClick={(e) => (setConverge(true), audio.sfx('reveal'), e.currentTarget.blur())} className={btn12} style={{ borderColor: QUANTUM_TEAL, background: converge ? `${QUANTUM_TEAL}30` : undefined }}>
              ⇡ Converger
            </button>
            <button type="button" onClick={(e) => (decide(1), e.currentTarget.blur())} className={btn12} style={{ borderColor: 'rgb(255 255 255 / 0.3)' }}>
              ⟲ Reiniciar
            </button>
          </div>
          <p className="mt-[1cqh] font-body text-[0.95cqw] leading-snug text-white/80">{converge ? 'En la película, las versiones de Scott colaboran para alcanzar un objetivo común: el núcleo.' : 'Cada decisión multiplica las posibilidades.'}</p>
        </Panel>
        <div className="js-s2 invisible mt-[1.6cqh]">
          <p className="font-hud text-[0.78cqw] font-bold uppercase tracking-[0.2em] text-white/70">No es lo mismo que…</p>
          <div className="mt-[0.6cqh] grid grid-cols-2 gap-[0.5cqw]">
            {kinds.map((k) => (
              <div key={k.t} className="border border-white/12 bg-black/50 px-[0.7cqw] py-[0.6cqh]">
                <p className="font-hud text-[0.78cqw] font-bold uppercase tracking-[0.08em] text-white">{k.t}</p>
                <p className="mt-[0.2cqh] font-body text-[0.78cqw] leading-snug text-white/65">{k.d}</p>
              </div>
            ))}
          </div>
          <p className="mt-[1cqh] font-body text-[0.85cqw] leading-snug text-[#F0B0FF]">La película no explica más reglas sobre estas versiones: no añadimos ninguna.</p>
        </div>
      </div>
    </div>
  )
}

/* ───────────── Escena 14 · El Consejo de Kangs ───────────── */

export const COUNCIL_STEPS = 5

export function CouncilOfKangs({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const s10 = useStore(c10)
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(1)) {
      tl.to(q('.js-defeat'), { autoAlpha: 0, duration: 0.5 }, 0).fromTo(q('.js-kv'), { autoAlpha: 0 }, { autoAlpha: 0.9, duration: 0.3, stagger: { each: reduced ? 0 : 0.008, from: 'random' } }, 0.4)
    }
    if (reached(3)) tl.add(() => markOnce12('councilAt'), 0).to(q('.js-arena'), { autoAlpha: 0.15, duration: 0.6 }, 0)
    if (reached(4)) tl.to(q('.js-lokiref, .js-arena, .js-cap'), { autoAlpha: 0, duration: 0.5 }, 0)
  })
  const rows = [14, 18, 22, 26, 30]
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Head12 kicker="Escena 14 · Escena de mitad de créditos de Quantumania" title="El Consejo de Kangs" color={KANG} />
      <div className="js-defeat absolute inset-x-[5cqw] top-[24cqh] grid grid-cols-2 gap-[3cqw]">
        <Fact className="js-s0 invisible" t="La derrota de Kang" d="Con la ayuda de su familia y de los habitantes del reino cuántico, Scott y Hope consiguen vencer a Kang, que cae en el núcleo de energía de su nave." color={KANG} />
        <div className="js-s0 invisible">
          <Caveat color={KANG}>La película no confirma que Kang haya sido destruido para siempre. Al final, Scott también se lo pregunta.</Caveat>
        </div>
      </div>
      <div className="js-arena pointer-events-none absolute inset-x-0 top-[20cqh] h-[56cqh]">
        <svg viewBox="0 0 400 160" className="h-full w-full" aria-hidden>
          <ellipse cx="200" cy="150" rx="190" ry="26" fill={`${KANG}22`} />
          {rows.map((n, r) =>
            Array.from({ length: n }, (_, k) => {
              const x = 200 + (k - (n - 1) / 2) * (300 / n) * (1 + r * 0.12)
              const y = 132 - r * 22
              const s = 1 - r * 0.12
              return (
                <g key={`${r}-${k}`} className="js-kv invisible" transform={`translate(${x} ${y}) scale(${s})`}>
                  <circle cx="0" cy="-12" r="3.4" fill={r === 0 ? '#C8B0FF' : '#7A5ACF'} />
                  <path d="M-4 -8 Q0 -10 4 -8 L5 6 L-5 6 Z" fill={r === 0 ? '#9A7AF0' : '#4A3A8A'} />
                </g>
              )
            }),
          )}
          {[-30, 0, 30].map((dx) => (
            <g key={dx} className="js-kv invisible" transform={`translate(${200 + dx} 152) scale(1.8)`}>
              <circle cx="0" cy="-12" r="3.4" fill="#E8DCFF" />
              <path d="M-4 -8 Q0 -10 4 -8 L5 6 L-5 6 Z" fill={KANG_GREEN} opacity="0.9" />
            </g>
          ))}
        </svg>
      </div>
      <div className="js-cap js-s1 invisible absolute left-[5cqw] right-[5cqw] top-[76cqh] flex items-start justify-between gap-[3cqw]">
        <p className="max-w-[46cqw] font-body text-[1.05cqw] leading-snug text-white/85">Una multitud de variantes de Kang se reúne. Al frente, tres de ellas (Immortus, Rama-Tut y Centurión) comentan la derrota del Kang desterrado.</p>
        <Source kind="film" />
      </div>
      <p className="js-s2 invisible absolute inset-x-0 top-[17cqh] text-center font-display text-[2.2cqw] uppercase leading-tight text-white" style={{ textShadow: `0 0 1.6cqw ${KANG}` }}>
        Una posible amenaza multiversal mucho más amplia
      </p>
      <Panel className="js-lokiref js-s3 invisible absolute left-[18cqw] right-[18cqw] top-[30cqh] px-[2cqw] py-[2cqh]" color={KANG_GREEN}>
        <p className="font-mono text-[0.7cqw] uppercase tracking-[0.35em] text-[#9FF0C8]">Recuperado del Capítulo 10 · Loki, temporada 2</p>
        <p className="mt-[1cqh] font-body text-[1.2cqw] leading-snug text-white/90">La nueva TVA detectó una variante de Aquel que Permanece en un reino adyacente a la Tierra-616. Ahora sabemos de quién se trataba: Kang, desterrado en el reino cuántico.</p>
        <p className="mt-[1.2cqh] font-hud text-[0.8cqw] font-bold uppercase tracking-[0.2em]" style={{ color: s10.quantumAt ? KANG_GREEN : 'rgb(255 255 255 / 0.45)' }}>
          {s10.quantumAt ? '✓ Aviso registrado por Fio en el Capítulo 10' : 'Aviso del Capítulo 10'}
        </p>
      </Panel>
      <div className="js-s4 invisible absolute inset-x-[5cqw] top-[24cqh] grid grid-cols-2 gap-[2cqw]">
        <Panel className="px-[1.6cqw] py-[1.6cqh]" color="#34D399">
          <p className="font-hud text-[0.85cqw] font-bold uppercase tracking-[0.25em] text-[#34D399]">Establecido en las historias</p>
          <ul className="mt-[1.2cqh] list-disc space-y-[0.8cqh] pl-[1.2cqw] font-body text-[1cqw] leading-snug text-white/85">
            <li>Existen muchas variantes del mismo hombre.</li>
            <li>Aquel que Permanece advirtió sobre la guerra entre sus variantes (Capítulo 08).</li>
            <li>Kang fue desterrado y derrotado en el reino cuántico.</li>
            <li>Un consejo de variantes de Kang se ha reunido.</li>
          </ul>
        </Panel>
        <Panel className="px-[1.6cqw] py-[1.6cqh]" color="#F87171">
          <p className="font-hud text-[0.85cqw] font-bold uppercase tracking-[0.25em] text-[#F87171]">No confirmado</p>
          <ul className="mt-[1.2cqh] list-disc space-y-[0.8cqh] pl-[1.2cqw] font-body text-[1cqw] leading-snug text-white/85">
            <li>Qué hará el Consejo de Kangs.</li>
            <li>Si Kang volverá.</li>
            <li>Cualquier relación con Doomsday.</li>
            <li>Los planes futuros que no se han mostrado en pantalla.</li>
          </ul>
        </Panel>
      </div>
      <VideoSlot src={MEDIA.councilVideo} label="Ver la escena" />
    </div>
  )
}
