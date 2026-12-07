import { useRef, useState } from 'react'
import { useStore } from '../../../lib/createStore'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { AssetOr } from '../../acto-1/c03/GemIcon'
import { CompareBoard } from '../../shared/heroes/CompareBoard'
import { Source } from '../../shared/tva/TvaKit'
import { METAL_COMPARE, METAL_ROWS } from '../c12/content12'
import { Caveat, Fact, Head12, Panel } from '../c12/kit12'
import { useBeats } from '../c12/useBeats'
import { TCHALLA_TIMELINE, WAKANDA_POINTS } from './content13'
import { addTo13, c13, CAST13, GOLD13, MEDIA13, MOURN, PAL13, sfx13, VIOLET, VIOLET_SOFT } from './data13'
import { Face13, Holo, PantherMark } from './kit13'

/* ═══════════════════════════════════════════════════════════════
   Escenas 1–4 del Capítulo 13: el legado de T'Challa, Wakanda está
   de luto, el mundo quiere vibranium y el mapa conceptual de Wakanda.
   Violeta, negro y dorado; blanco y dorado para el duelo.
   ═══════════════════════════════════════════════════════════════ */

/* ───────────── Escena 1 · El legado de T'Challa ───────────── */

export const LEGACY_STEPS = 6

export function TChallaLegacy({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) tl.fromTo(q('.js-mark'), { autoAlpha: 0, scale: 0.8 }, { autoAlpha: 1, scale: 1, duration: reduced ? 0.3 : 1.6 }, 0)
    for (let n = 1; n <= 4; n++) if (reached(n)) tl.to(q('.js-bar'), { scaleX: n / 4, duration: 0.8 }, 0)
    if (reached(5)) tl.to(q('.js-line'), { autoAlpha: 0.3, duration: 0.6 }, 0)
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Head12 kicker="Escena 1 · Recuperado de los Capítulos 04 a 06" title="El legado de T’Challa" color={VIOLET_SOFT} />
      <PantherMark className="js-mark invisible absolute right-[6cqw] top-[6cqh] size-[18cqh]" />
      <p className="js-s0 invisible absolute left-[5cqw] top-[20cqh] max-w-[56cqw] font-body text-[1.1cqw] leading-snug text-white/80">Antes de hablar de lo que vino después, recordemos quién fue T’Challa para Wakanda y para los Avengers.</p>
      <div className="js-line absolute inset-x-[5cqw] top-[30cqh]">
        <div className="relative h-[0.5cqh] bg-white/10">
          <div className="js-bar absolute inset-0 origin-left" style={{ transform: 'scaleX(0)', background: `linear-gradient(90deg, ${VIOLET}, ${GOLD13})`, boxShadow: `0 0 1cqw ${VIOLET}` }} />
        </div>
        <div className="mt-[2cqh] grid grid-cols-4 gap-[1.6cqw]">
          {TCHALLA_TIMELINE.map((e, i) => (
            <div key={e.t} className={`js-s${i + 1} invisible`}>
              <p className="font-mono text-[0.85cqw] tracking-[0.2em]" style={{ color: GOLD13 }}>
                {e.y}
              </p>
              <p className="mt-[0.4cqh] font-display text-[1.5cqw] uppercase leading-none text-white">{e.t}</p>
              <p className="mt-[0.8cqh] font-body text-[0.95cqw] leading-snug text-white/75">{e.d}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="js-s5 invisible absolute inset-x-[5cqw] top-[60cqh] flex items-center gap-[2cqw]">
        <Face13 p={CAST13.tchalla} className="h-[22cqh] w-[10cqw] shrink-0" />
        <div className="flex-1">
          <div className="flex gap-[1cqw]">
            {['Rey de Wakanda', 'Protector: Black Panther', 'Aliado de los Avengers'].map((r) => (
              <span key={r} className="border px-[0.8cqw] py-[0.4cqh] font-hud text-[0.85cqw] font-bold uppercase tracking-[0.15em] text-white" style={{ borderColor: `${GOLD13}88` }}>
                {r}
              </span>
            ))}
          </div>
          <p className="mt-[1.4cqh] font-regal text-[1.5cqw] italic leading-snug text-white">Su gran decisión: que Wakanda dejara de esconderse y compartiera sus conocimientos con el resto del mundo.</p>
        </div>
      </div>
    </div>
  )
}

/* ───────────── Escena 2 · Wakanda está de luto ───────────── */

export const MOURN_STEPS = 6

export function WakandaMourns({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(
    root,
    step,
    ({ tl, q, reached, reduced }) => {
      if (reached(0)) deferAtmosphere({ palette: PAL13.mourn, mode: 'embers', intensity: 0.18 })
      if (reached(1)) tl.to(q('.js-facts'), { autoAlpha: 0, duration: 1 }, 0).fromTo(q('.js-light'), { autoAlpha: 0 }, { autoAlpha: 1, duration: reduced ? 0.3 : 2.4 }, 0.4).fromTo(q('.js-walk'), { autoAlpha: 0, x: -30 }, { autoAlpha: 0.9, x: 0, duration: 3, stagger: 0.12, ease: 'sine.out' }, 0.8)
    },
    { y: 6 },
  )
  const words = ['Un rey.', 'Un héroe.', 'Un hermano.', 'Un legado.']
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <div className="js-light invisible pointer-events-none absolute inset-0" style={{ background: `radial-gradient(ellipse at 50% 0%, ${MOURN}40, transparent 60%), linear-gradient(180deg, #1a160e, #050403)` }}>
        <AssetOr src={MEDIA13.funeral} alt="Funeral" className="absolute inset-0 h-full w-full opacity-40" fallback={null} />
        {[20, 38, 56, 74].map((x) => (
          <div key={x} className="absolute top-0 h-full w-[8cqw]" style={{ left: `${x}%`, background: `linear-gradient(180deg, ${MOURN}22, transparent 80%)`, transform: 'skewX(-8deg)' }} />
        ))}
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-[14cqh] flex items-end justify-center gap-[1.6cqw]">
        {Array.from({ length: 13 }, (_, i) => (
          <svg key={i} viewBox="0 0 40 100" className="js-walk invisible h-[16cqh]" style={{ marginBottom: `${(i % 3) * 0.8}cqh` }} aria-hidden>
            <circle cx="20" cy="12" r="8" fill={MOURN} />
            <path d="M6 30 Q20 22 34 30 L38 100 L2 100 Z" fill={MOURN} />
          </svg>
        ))}
      </div>
      <div className="js-facts absolute left-[5cqw] top-[18cqh] w-[60cqw] space-y-[2cqh]">
        <p className="js-s0 invisible font-hud text-[0.9cqw] font-bold uppercase tracking-[0.35em] text-[#F2D8A0]">Black Panther: Wakanda Forever (2022)</p>
        <Fact className="js-s0 invisible" t="T’Challa está enfermo" d="La película no detalla la enfermedad. Su estado empeora rápidamente." color={MOURN} />
        <Fact className="js-s0 invisible" t="Shuri intenta salvarlo" d="Trata de crear una versión sintética de la hierba en forma de corazón, que Killmonger había destruido en Black Panther. No lo consigue a tiempo." color={GOLD13} />
      </div>
      <p className="js-s1 invisible absolute inset-x-0 top-[22cqh] text-center font-regal text-[1.6cqw] italic text-[#F4EEDF]">T’Challa fallece. Wakanda lo despide vestida de blanco.</p>
      <div className="absolute inset-x-0 top-[34cqh] text-center">
        {words.map((w, i) => (
          <p key={w} className={`js-s${i + 2} invisible font-display text-[4cqw] uppercase leading-[1.15]`} style={{ color: i === 3 ? GOLD13 : MOURN, textShadow: `0 0 2cqw ${GOLD13}55` }}>
            {w}
          </p>
        ))}
      </div>
      <p className="js-s1 invisible absolute inset-x-[10cqw] bottom-[10.5cqh] text-center font-mono text-[0.6cqw] uppercase leading-relaxed tracking-[0.15em] text-white/45">
        La muerte de T’Challa es parte de la historia de la película. El actor Chadwick Boseman falleció en 2020, y Wakanda Forever también es un homenaje a él.
      </p>
    </div>
  )
}

/* ───────────── Escena 3 · El mundo quiere vibranium ───────────── */

export const PRESSURE_STEPS = 4

const NODES = [
  { id: 'un', t: 'Naciones en la ONU', x: 18, y: 22 },
  { id: 'merc', t: 'Mercenarios', x: 16, y: 74 },
  { id: 'intel', t: 'Agencias de inteligencia', x: 82, y: 24 },
  { id: 'search', t: 'Búsquedas de vibranium fuera de Wakanda', x: 84, y: 76 },
]

export function WorldWantsVibranium({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL13.intel, mode: 'electric', intensity: 0.25 })
    if (reached(1)) tl.fromTo(q('.js-link'), { strokeDashoffset: 100 }, { strokeDashoffset: 0, duration: reduced ? 0.3 : 1.2, stagger: 0.15 }, 0.2)
    if (reached(3)) tl.to(q('.js-net, .js-side'), { autoAlpha: 0, duration: 0.5 }, 0)
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Head12 kicker="Escena 3 · Inteligencia internacional" title="El mundo quiere vibranium" color={VIOLET_SOFT} />
      <div className="js-net js-s0 invisible absolute left-[4cqw] top-[20cqh] h-[62cqh] w-[54cqw]">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
          {NODES.map((n) => (
            <line key={n.id} className="js-link" x1={n.x} y1={n.y} x2="50" y2="50" stroke="#FF6A6A" strokeWidth="0.4" strokeDasharray="100" strokeDashoffset="100" pathLength={100} vectorEffect="non-scaling-stroke" style={{ strokeWidth: 1.5 }} />
          ))}
        </svg>
        <div className="absolute left-1/2 top-1/2 grid size-[16cqh] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2" style={{ borderColor: VIOLET, background: `radial-gradient(circle, ${VIOLET}55, transparent 70%)` }}>
          <span className="font-display text-[1.4cqw] uppercase text-white">Wakanda</span>
        </div>
        {NODES.map((n) => (
          <span key={n.id} className="absolute w-[12cqw] -translate-x-1/2 -translate-y-1/2 border border-[#FF6A6A]/50 bg-black/70 px-[0.5cqw] py-[0.4cqh] text-center font-hud text-[0.78cqw] font-bold uppercase tracking-[0.08em] text-white/85" style={{ left: `${n.x}%`, top: `${n.y}%` }}>
            {n.t}
          </span>
        ))}
        <p className="absolute bottom-0 left-0 font-mono text-[0.55cqw] uppercase tracking-[0.15em] text-white/40">Red conceptual de la presentación</p>
      </div>
      <div className="js-side absolute right-[4cqw] top-[20cqh] w-[34cqw] space-y-[1.6cqh]">
        <div className="js-s0 invisible flex items-center gap-[1.2cqw]">
          <Face13 p={CAST13.ramonda} className="h-[18cqh] w-[8.5cqw] shrink-0" />
          <p className="font-body text-[1cqw] leading-snug text-white/85">
            <b className="font-hud uppercase tracking-[0.1em] text-white">La reina Ramonda</b>, madre de T’Challa y Shuri, gobierna Wakanda tras la muerte de su hijo.
          </p>
        </div>
        <Fact className="js-s1 invisible" t="Un recurso estratégico" d="El vibranium es muy valioso: tecnología, armas y energía. Sin Black Panther, otros países ven a Wakanda más vulnerable." color={VIOLET_SOFT} />
        <Fact className="js-s1 invisible" t="Intentos de conseguirlo" d="Ante la ONU se exige que Wakanda lo comparta, y unos mercenarios intentan robarlo de una instalación wakandiana." color="#FF8A8A" />
        <Fact className="js-s2 invisible" t="La posición de Wakanda" d="Ramonda se niega a entregarlo: considera que en las manos equivocadas sería demasiado peligroso." color={GOLD13} />
        <Fact className="js-s2 invisible" t="Las Dora Milaje" d="Las guerreras de élite de Wakanda detienen a los mercenarios. Ramonda muestra a los capturados ante la ONU." color="#E8403A" />
      </div>
      <div className="js-s3 invisible absolute inset-x-[4cqw] top-[18cqh] grid grid-cols-[1fr_26cqw] gap-[2cqw]">
        <CompareBoard items={METAL_COMPARE} rows={METAL_ROWS} cols={2} accent={VIOLET} className="h-[52cqh]" />
        <Panel className="px-[1.2cqw] py-[1.4cqh]" color={VIOLET}>
          <p className="font-mono text-[0.62cqw] uppercase tracking-[0.3em] text-[#C8A8FF]">Recuperado del Capítulo 12</p>
          <p className="mt-[0.8cqh] font-body text-[1cqw] leading-snug text-white/85">El vibranium no es el único material codiciado: en Brave New World el adamantium también provoca tensiones internacionales.</p>
          <Source kind="film" className="mt-[1cqh]" />
        </Panel>
      </div>
    </div>
  )
}

/* ───────────── Escena 4 · Explora Wakanda ───────────── */

export const EXPLORE_W_STEPS = 2

export function ExploreWakanda({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [sel, setSel] = useState<string | null>(null)
  const { wakandaSeen } = useStore(c13)
  useBeats(root, step, ({ reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL13.wakanda, mode: 'electric', intensity: 0.3 })
  })
  const p = WAKANDA_POINTS.find((x) => x.id === sel)
  const pick = (id: string) => {
    setSel(id)
    addTo13('wakandaSeen', id)
    sfx13('holo')
  }
  const cam = p ? `translate(${(50 - p.x) * 0.6}%, ${(50 - p.y) * 0.6}%) scale(1.5)` : 'none'
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Head12 kicker="Escena 4 · Mapa holográfico conceptual" title="Explora Wakanda" color={VIOLET_SOFT} />
      <div className="js-s0 invisible absolute left-[4cqw] top-[18cqh] h-[66cqh] w-[58cqw] overflow-hidden border border-[#8A4AFF]/40 bg-[#06030c]">
        <div className="absolute inset-0" style={{ transform: cam, transition: 'transform 1.2s cubic-bezier(.2,.8,.2,1)', transformOrigin: '50% 50%' }}>
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
            <defs>
              <radialGradient id="c13-land" cx="50%" cy="50%" r="60%">
                <stop offset="0" stopColor="#2a1650" />
                <stop offset="1" stopColor="#07030f" />
              </radialGradient>
            </defs>
            <rect width="100" height="100" fill="url(#c13-land)" />
            {Array.from({ length: 12 }, (_, k) => (
              <path key={k} d={`M0 ${8 + k * 8} Q30 ${4 + k * 8} 55 ${10 + k * 8} T100 ${6 + k * 8}`} fill="none" stroke="#8A4AFF" strokeOpacity="0.18" strokeWidth="0.3" />
            ))}
            <path d="M8 30 L18 8 L26 24 L32 12 L40 30 Z" fill="#3a2a5a" opacity="0.8" />
            <path d="M0 80 Q30 60 50 70 T100 58" fill="none" stroke="#6AA8FF" strokeOpacity="0.6" strokeWidth="1.2" />
            <circle cx="50" cy="52" r="9" fill="#F2C24A" fillOpacity="0.08" stroke="#F2C24A" strokeOpacity="0.4" strokeWidth="0.3" />
          </svg>
          {WAKANDA_POINTS.map((w) => {
            const on = w.id === sel
            const seen = wakandaSeen.includes(w.id)
            return (
              <button key={w.id} type="button" onClick={(e) => (pick(w.id), e.currentTarget.blur())} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${w.x}%`, top: `${w.y}%` }}>
                <span className="c12-pulse block size-[1.4cqw] rounded-full border-2" style={{ borderColor: on ? GOLD13 : VIOLET_SOFT, background: on ? `${GOLD13}66` : seen ? `${VIOLET}66` : 'transparent', boxShadow: `0 0 1cqw ${on ? GOLD13 : VIOLET}` }} />
                <span className="absolute left-1/2 top-full mt-[0.4cqh] -translate-x-1/2 whitespace-nowrap bg-black/70 px-[0.4cqw] font-hud text-[0.7cqw] font-bold uppercase tracking-[0.08em] text-white/90">{w.name}</span>
              </button>
            )
          })}
        </div>
        <div className="pointer-events-none absolute inset-0" style={{ background: 'repeating-linear-gradient(to bottom, rgb(200 168 255 / 0.05) 0 1px, transparent 1px 4px)' }} />
        {sel && (
          <button type="button" onClick={(e) => (setSel(null), e.currentTarget.blur())} className="absolute bottom-[1cqh] right-[1cqw] border border-white/30 bg-black/70 px-[0.8cqw] py-[0.4cqh] font-hud text-[0.7cqw] font-bold uppercase tracking-[0.2em] text-white">
            ⟲ Vista general
          </button>
        )}
      </div>
      <div className="absolute right-[4cqw] top-[18cqh] w-[32cqw]">
        <Holo className="js-s0 invisible min-h-[28cqh] px-[1.4cqw] py-[1.6cqh]">
          {p ? (
            <div key={p.id} className="relative">
              <p className="font-mono text-[0.62cqw] uppercase tracking-[0.3em] text-[#F2D27A]">Ubicación conceptual</p>
              <p className="mt-[0.6cqh] font-display text-[2cqw] uppercase leading-none text-white">{p.name}</p>
              <p className="mt-[1.2cqh] font-body text-[1.05cqw] leading-snug text-white/85">{p.t}</p>
            </div>
          ) : (
            <p className="relative font-body text-[1.05cqw] text-white/65">Toca un punto del mapa para viajar hasta él.</p>
          )}
        </Holo>
        <p className="js-s0 invisible mt-[1.4cqh] font-hud text-[0.85cqw] font-bold uppercase tracking-[0.2em] text-white/60">
          Lugares consultados: {wakandaSeen.length}/{WAKANDA_POINTS.length}
        </p>
        <div className="js-s1 invisible mt-[2cqh]">
          <Caveat color={VIOLET_SOFT}>Mapa conceptual de la presentación: las posiciones no son una cartografía oficial de Marvel.</Caveat>
        </div>
      </div>
    </div>
  )
}
