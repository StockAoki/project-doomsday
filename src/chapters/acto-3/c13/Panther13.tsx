import { useRef, useState } from 'react'
import { audio } from '../../../engine/audio'
import { useStore } from '../../../lib/createStore'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { useCanvasLoop } from '../../acto-1/c03/canvasLoop'
import { CompareBoard } from '../../shared/heroes/CompareBoard'
import type { CompareItem, CompareRow } from '../../shared/heroes/compare'
import { Source } from '../../shared/tva/TvaKit'
import { Caveat, Fact, Head12, Panel } from '../c12/kit12'
import { useBeats } from '../c12/useBeats'
import { btn13, c13, CAST13, FIRE, GOLD13, markOnce13, PAL13, sfx13, VIOLET, VIOLET_SOFT } from './data13'
import { Face13, Holo } from './kit13'

/* ═══════════════════════════════════════════════════════════════
   Escenas 14–16 del Capítulo 13: la hierba en forma de corazón
   (laboratorio de ciencia ficción), el plano ancestral y la nueva
   Black Panther (ensamblaje del traje por nanotecnología).
   ═══════════════════════════════════════════════════════════════ */

/* ───────────── Escena 14 · La hierba en forma de corazón ───────────── */

export const HERB_STEPS = 3

const STAGES = [
  { t: 'Análisis de materiales', d: 'Shuri estudia la planta del brazalete que le entregó Namor.' },
  { t: 'Simulación genética', d: 'Una simulación ficticia reconstruye la planta original.' },
  { t: 'Energía de vibranium', d: 'La planta se expone a la energía del vibranium.' },
  { t: 'Crecimiento', d: 'La hierba en forma de corazón vuelve a crecer.' },
  { t: 'Activación', d: 'El compuesto está listo.' },
]

function HerbArt({ stage }: { stage: number }) {
  const grow = Math.max(0, stage - 2) / 2
  return (
    <svg viewBox="-100 -120 200 240" className="h-full w-full" aria-hidden>
      <ellipse cx="0" cy="100" rx="60" ry="10" fill="#1a0a2a" />
      <path d="M-50 100 L-40 20 L40 20 L50 100 Z" fill="none" stroke="#C8A8FF" strokeOpacity="0.5" strokeWidth="2" />
      {stage >= 1 && Array.from({ length: 6 }, (_, k) => <circle key={k} cx={-30 + k * 12} cy={40 + ((k * 13) % 30)} r="2" fill="#9AE8FF" opacity="0.8" />)}
      {stage >= 2 && <ellipse cx="0" cy="60" rx="38" ry="30" fill={VIOLET} opacity="0.25" style={{ filter: 'blur(4px)' }} />}
      <g style={{ transform: `scale(${0.2 + grow * 0.8})`, transformOrigin: '0px 60px', transition: 'transform 1.2s cubic-bezier(.2,.8,.2,1)', opacity: stage >= 3 ? 1 : 0.2 }}>
        <path d="M0 60 L0 -20" stroke="#5BC88A" strokeWidth="3" />
        {[-1, 1].map((s) => (
          <path key={s} d={`M0 ${-10} C ${s * 12} -40, ${s * 40} -20, 0 ${20}`} fill={stage >= 4 ? '#B88AFF' : '#5BC88A'} opacity="0.9" style={{ filter: stage >= 4 ? 'drop-shadow(0 0 6px #B88AFF)' : undefined }} />
        ))}
      </g>
    </svg>
  )
}

export function HeartHerb({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const { labDone } = useStore(c13)
  const [stage, setStage] = useState(() => (labDone ? STAGES.length : 0))
  useBeats(root, step, ({ reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL13.wakanda, mode: 'electric', intensity: 0.25 })
  })
  const next = () => {
    const n = Math.min(STAGES.length, stage + 1)
    setStage(n)
    sfx13('herb')
    if (n === STAGES.length) markOnce13('labDone')
  }
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Head12 kicker="Escena 14 · El laboratorio de Shuri" title="La hierba en forma de corazón" color={VIOLET_SOFT} />
      <div className="absolute left-[5cqw] top-[22cqh] w-[40cqw] space-y-[1.6cqh]">
        <Fact className="js-s0 invisible" t="Ciencia y una pista de Talokan" d="Shuri combina sus conocimientos con material vegetal del brazalete que le entregó Namor para sintetizar una nueva versión de la hierba." color={VIOLET_SOFT} />
        <Caveat className="js-s0 invisible" color={GOLD13}>
          Esto es ciencia ficción: el laboratorio de esta escena es una simulación educativa, no un procedimiento real.
        </Caveat>
        <Fact className="js-s2 invisible" t="Shuri toma la hierba" d="Al consumirla adquiere las capacidades asociadas a Black Panther y viaja al plano ancestral." color={GOLD13} />
      </div>
      <Holo className="js-s1 invisible absolute right-[5cqw] top-[18cqh] h-[64cqh] w-[46cqw] px-[1.6cqw] py-[1.6cqh]">
        <div className="relative flex h-full gap-[1.4cqw]">
          <div className="w-[18cqw] shrink-0">
            <p className="font-mono text-[0.62cqw] uppercase tracking-[0.3em] text-[#F2D27A]">Simulación educativa · {stage}/{STAGES.length}</p>
            <ol className="mt-[1cqh] space-y-[0.8cqh]">
              {STAGES.map((s, i) => (
                <li key={s.t} className="border-l-[0.2cqw] pl-[0.6cqw]" style={{ borderColor: i < stage ? GOLD13 : 'rgb(255 255 255 / 0.2)', opacity: i <= stage ? 1 : 0.45 }}>
                  <p className="font-hud text-[0.85cqw] font-bold uppercase tracking-[0.08em] text-white">{s.t}</p>
                  {i < stage && <p className="font-body text-[0.8cqw] leading-snug text-white/70">{s.d}</p>}
                </li>
              ))}
            </ol>
            <button type="button" disabled={stage >= STAGES.length} onClick={(e) => (next(), e.currentTarget.blur())} className={`${btn13} mt-[1.6cqh] disabled:opacity-40`} style={{ borderColor: GOLD13 }}>
              {stage >= STAGES.length ? '✓ Compuesto activado' : `▶ ${STAGES[stage].t}`}
            </button>
          </div>
          <div className="relative min-w-0 flex-1">
            <HerbArt stage={stage} />
          </div>
        </div>
      </Holo>
    </div>
  )
}

/* ───────────── Escena 15 · El plano ancestral ───────────── */

export const PLANE_STEPS = 5

function Embers() {
  const ref = useRef<HTMLCanvasElement>(null)
  const pts = useRef<{ x: number; y: number; v: number; s: number }[] | null>(null)
  useCanvasLoop(ref, (ctx, w, h, dt, time) => {
    pts.current ??= Array.from({ length: 150 }, (_, i) => ({ x: ((i * 61) % 100) / 100, y: ((i * 37) % 100) / 100, v: 0.03 + ((i * 7) % 10) / 120, s: 0.8 + ((i * 13) % 10) / 6 }))
    ctx.clearRect(0, 0, w, h)
    ctx.globalCompositeOperation = 'lighter'
    for (const p of pts.current) {
      p.y -= p.v * dt
      p.x += Math.sin(time + p.s * 4) * dt * 0.01
      if (p.y < -0.02) p.y = 1.02
      ctx.fillStyle = `rgba(255,${120 + Math.round(p.s * 30)},60,${0.3 + 0.5 * Math.abs(Math.sin(time * 2 + p.s))})`
      ctx.beginPath()
      ctx.arc(p.x * w, p.y * h, p.s, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.globalCompositeOperation = 'source-over'
  })
  return <canvas ref={ref} className="pointer-events-none absolute inset-0 h-full w-full" />
}

export function AncestralPlane({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ tl, q, reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL13.fire, mode: 'embers', intensity: 0.35 })
    if (reached(0)) tl.fromTo(q('.js-erik'), { autoAlpha: 0, filter: 'blur(14px)' }, { autoAlpha: 1, filter: 'blur(0px)', duration: 2 }, 0.6)
    if (reached(2)) tl.to(q('.js-recall'), { autoAlpha: 0, duration: 0.5 }, 0)
    if (reached(4)) tl.to(q('.js-ideas'), { autoAlpha: 0, duration: 0.6 }, 0)
  })
  const ideas = [
    { t: 'Venganza', d: 'Responder al dolor haciendo daño a quien lo causó.', c: FIRE },
    { t: 'Justicia', d: 'Que quien hizo daño responda por ello, sin destruirlo todo.', c: GOLD13 },
    { t: 'Responsabilidad', d: 'Pensar en las consecuencias para los demás.', c: VIOLET_SOFT },
    { t: 'Proteger Wakanda', d: 'Que su pueblo esté a salvo, ahora y en el futuro.', c: VIOLET },
  ]
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <div className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(ellipse at 70% 60%, #4a1606, #0a0302 65%, #000)' }} />
      <Embers />
      <Head12 kicker="Escena 15 · La experiencia ancestral" title="El plano ancestral" color={FIRE} />
      <Face13 p={CAST13.killmonger} className="js-erik invisible absolute right-[6cqw] top-[20cqh] h-[50cqh] w-[20cqw]" />
      <div className="js-recall absolute left-[5cqw] top-[22cqh] w-[52cqw] space-y-[1.6cqh]">
        <Fact className="js-s0 invisible" t="Un encuentro inesperado" d="Shuri esperaba ver a su madre. En su lugar aparece Erik Killmonger." color={FIRE} />
        <Fact className="js-s1 invisible" t="Quién era Killmonger" d="En Black Panther, el primo de T’Challa creció lejos de Wakanda. Desafió a T’Challa, se quedó con el trono y destruyó la hierba en forma de corazón. Fue derrotado y murió." color={GOLD13} />
      </div>
      <div className="js-ideas absolute left-[5cqw] top-[22cqh] w-[60cqw]">
        <div className="grid grid-cols-2 gap-[1.2cqw]">
          {ideas.map((i) => (
            <Panel key={i.t} className="js-s2 invisible px-[1.2cqw] py-[1.4cqh]" color={i.c}>
              <p className="font-display text-[1.8cqw] uppercase leading-none" style={{ color: i.c }}>
                {i.t}
              </p>
              <p className="mt-[0.8cqh] font-body text-[1cqw] leading-snug text-white/85">{i.d}</p>
            </Panel>
          ))}
        </div>
        <div className="js-s3 invisible mt-[2cqh] flex items-center gap-[1cqw]">
          <p className="font-body text-[1.05cqw] leading-snug text-white/85">Killmonger la empuja hacia la venganza y le dice que se parecen más de lo que cree.</p>
          <Source kind="story" />
        </div>
      </div>
      <p className="js-s4 invisible absolute left-[5cqw] right-[30cqw] top-[40cqh] text-center font-regal text-[2.6cqw] italic leading-snug text-white" style={{ textShadow: `0 0 2cqw ${FIRE}` }}>
        ¿Qué clase de protectora quiere ser Shuri?
      </p>
    </div>
  )
}

/* ───────────── Escena 16 · La nueva Black Panther ───────────── */

export const SUIT_STEPS = 4

type Part = 'mask' | 'claws' | 'armor' | 'energy' | 'symbol'
const SUIT: Record<Part, { t: string; d: string }> = {
  mask: { t: 'Máscara', d: 'La máscara de Black Panther, con un diseño propio para Shuri.' },
  claws: { t: 'Garras', d: 'Garras de vibranium para el combate cuerpo a cuerpo.' },
  armor: { t: 'Armadura', d: 'Un traje de nanotecnología que aparece y desaparece cuando ella lo necesita.' },
  energy: { t: 'Energía', d: 'Como los trajes que diseñó para su hermano, se asocia a la energía del vibranium.' },
  symbol: { t: 'Símbolo', d: 'El legado de Black Panther, ahora en manos de una científica.' },
}

function PantherSuit({ hot, onPart }: { hot: Part | null; onPart?: (p: Part) => void }) {
  const glow = (p: Part) => (hot === p ? `drop-shadow(0 0 8px ${GOLD13})` : undefined)
  const g = (p: Part, cls: string) => ({ className: `${cls} invisible`, onClick: onPart ? () => onPart(p) : undefined, style: { cursor: onPart ? 'pointer' : undefined, filter: glow(p) } })
  return (
    <svg viewBox="-100 -130 200 260" className="h-full w-full" aria-hidden>
      <g {...g('armor', 'js-armor')}>
        <path d="M-32 -56 Q0 -66 32 -56 L36 30 L22 34 L20 120 L4 120 L0 50 L-4 120 L-20 120 L-22 34 L-36 30 Z" fill="#0c0a14" stroke="#C8C8D8" strokeWidth="1.5" />
        <path d="M-32 -56 L-54 -46 L-60 26 L-46 28 L-40 -20 Z M32 -56 L54 -46 L60 26 L46 28 L40 -20 Z" fill="#0c0a14" stroke="#C8C8D8" strokeWidth="1.5" />
      </g>
      <g {...g('energy', 'js-energy')}>
        <path d="M0 -50 L0 40 M-20 -40 L-14 30 M20 -40 L14 30 M-50 -30 L-54 20 M50 -30 L54 20" stroke={VIOLET} strokeWidth="2" style={{ filter: `drop-shadow(0 0 4px ${VIOLET})` }} />
      </g>
      <g {...g('symbol', 'js-symbol')}>
        <path d="M-14 -40 L0 -26 L14 -40 L10 -10 L0 0 L-10 -10 Z" fill="none" stroke={GOLD13} strokeWidth="2.5" />
      </g>
      <g {...g('claws', 'js-claws')}>
        {[-1, 1].map((s) => (
          <g key={s} transform={`translate(${s * 53} 28)`}>
            {[-4, 0, 4].map((dx) => (
              <path key={dx} d={`M${dx} 0 L${dx + s * 2} 14`} stroke="#E8E8F0" strokeWidth="1.5" />
            ))}
          </g>
        ))}
      </g>
      <g {...g('mask', 'js-mask')}>
        <path d="M-20 -112 L-12 -124 L-6 -110 Q0 -114 6 -110 L12 -124 L20 -112 L20 -78 Q0 -64 -20 -78 Z" fill="#0c0a14" stroke="#C8C8D8" strokeWidth="1.5" />
        <path d="M-14 -96 L-4 -92 L-6 -88 L-14 -90 Z M14 -96 L4 -92 L6 -88 L14 -90 Z" fill="#E8E8F0" />
      </g>
    </svg>
  )
}

const PANTHER_ROWS: CompareRow[] = [
  { key: 'path', label: 'Formación' },
  { key: 'know', label: 'Conocimientos' },
  { key: 'style', label: 'Estilo de combate' },
  { key: 'herb', label: 'Cómo obtuvo los poderes' },
]
const PANTHERS: CompareItem[] = [
  { id: 'tchalla', name: 'T’Challa', sub: 'Black Panther (2016–2019)', color: VIOLET, src: 'film', values: { path: 'Preparado desde joven como guerrero y futuro rey.', know: 'Liderazgo y diplomacia.', style: 'Combate cuerpo a cuerpo y sigilo, con trajes diseñados por Shuri.', herb: 'La hierba en forma de corazón original.' } },
  { id: 'shuri', name: 'Shuri', sub: 'Black Panther (2022)', color: VIOLET_SOFT, src: 'film', values: { path: 'Científica e inventora.', know: 'Ciencia y tecnología: diseñó los trajes de su hermano.', style: 'Combina el combate con su propia tecnología.', herb: 'Una hierba sintetizada por ella misma.' } },
]

export function NewPanther({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [hot, setHot] = useState<Part | null>(null)
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL13.wakanda, mode: 'electric', intensity: 0.4, energy: 0.3 })
      tl.add(() => sfx13('nano'), 0)
        .fromTo(q('.js-dot'), { autoAlpha: 0, x: (i: number) => Math.cos(i * 1.3) * 300, y: (i: number) => Math.sin(i * 1.7) * 200 }, { autoAlpha: 1, x: 0, y: 0, duration: reduced ? 0.3 : 1.4, stagger: 0.01, ease: 'power3.in' }, 0)
        .to(q('.js-dot'), { autoAlpha: 0, duration: 0.3 }, reduced ? 0.4 : 1.6)
        .fromTo(q('.js-mask'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5 }, reduced ? 0.4 : 1.7)
        .fromTo(q('.js-claws'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5 }, '>0.2')
        .fromTo(q('.js-armor'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8 }, '>0.2')
    }
    if (reached(1)) {
      tl.fromTo(q('.js-energy'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8, onStart: () => audio.sfx('thunder') }, 0)
        .fromTo(q('.js-symbol'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6 }, 0.6)
        .fromTo(q('.js-title > *'), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.7 }, 1)
    }
    if (reached(2)) tl.to(q('.js-title'), { autoAlpha: 0, duration: 0.4 }, 0)
    if (reached(3)) tl.to(q('.js-inspect'), { autoAlpha: 0, duration: 0.4 }, 0)
  })
  const pick = (p: Part) => {
    setHot(p)
    sfx13('holo')
  }
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <div className="pointer-events-none absolute inset-0" style={{ background: `radial-gradient(ellipse at 35% 50%, ${VIOLET}33, #030108 65%)` }} />
      <div className="absolute left-[6cqw] top-[10cqh] h-[76cqh] w-[34cqw]">
        {Array.from({ length: 60 }, (_, i) => (
          <span key={i} className="js-dot invisible absolute size-[0.35cqw] rounded-full" style={{ left: `${30 + ((i * 37) % 40)}%`, top: `${12 + ((i * 53) % 70)}%`, background: i % 3 ? VIOLET_SOFT : GOLD13, boxShadow: `0 0 0.5cqw ${VIOLET}` }} />
        ))}
        <PantherSuit hot={hot} onPart={step >= 2 ? pick : undefined} />
      </div>
      <div className="js-title pointer-events-none absolute left-[44cqw] top-[34cqh]">
        <p className="invisible font-display text-[6cqw] uppercase leading-none text-white" style={{ textShadow: `0 0 2cqw ${VIOLET}` }}>
          Shuri.
        </p>
        <p className="invisible mt-[1cqh] font-display text-[6cqw] uppercase leading-none" style={{ color: VIOLET_SOFT, textShadow: `0 0 2.4cqw ${VIOLET}` }}>
          Black Panther.
        </p>
      </div>
      <div className="js-inspect js-s2 invisible absolute left-[44cqw] right-[5cqw] top-[14cqh]">
        <p className="font-mono text-[0.65cqw] uppercase tracking-[0.3em] text-[#F2D27A]">Inspección del traje · toca cada parte o elige aquí</p>
        <div className="mt-[1cqh] flex flex-wrap gap-[0.4cqw]">
          {(Object.keys(SUIT) as Part[]).map((p) => (
            <button key={p} type="button" onClick={(e) => (pick(p), e.currentTarget.blur())} className={btn13} style={{ borderColor: hot === p ? GOLD13 : 'rgb(255 255 255 / 0.25)', background: hot === p ? `${GOLD13}26` : undefined }}>
              {SUIT[p].t}
            </button>
          ))}
        </div>
        <Holo className="mt-[1.6cqh] min-h-[18cqh] px-[1.4cqw] py-[1.4cqh]">
          {hot ? (
            <div key={hot} className="relative">
              <p className="font-display text-[2cqw] uppercase leading-none text-white">{SUIT[hot].t}</p>
              <p className="mt-[1cqh] font-body text-[1.05cqw] leading-snug text-white/85">{SUIT[hot].d}</p>
            </div>
          ) : (
            <p className="relative font-body text-[1.05cqw] text-white/60">Elige una parte del traje.</p>
          )}
        </Holo>
        <p className="mt-[1.4cqh] font-mono text-[0.58cqw] uppercase tracking-[0.15em] text-white/40">Esquema de la presentación · no es el diseño real del traje</p>
      </div>
      <div className="js-s3 invisible absolute left-[44cqw] right-[5cqw] top-[14cqh]">
        <div className="flex items-center gap-[1cqw]">
          <Face13 p={CAST13.tchalla} className="h-[12cqh] w-[6cqw]" label={false} />
          <Face13 p={CAST13.shuri} className="h-[12cqh] w-[6cqw]" label={false} />
          <p className="font-body text-[1.05cqw] leading-snug text-white/85">Shuri combina sus conocimientos científicos con el legado de Black Panther.</p>
        </div>
        <CompareBoard items={PANTHERS} rows={PANTHER_ROWS} cols={2} accent={VIOLET_SOFT} compact className="mt-[1.6cqh] h-[46cqh]" />
      </div>
    </div>
  )
}
