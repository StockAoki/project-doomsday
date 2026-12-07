import { gsap } from 'gsap'
import { useMemo, useRef, useState } from 'react'
import { audio } from '../../../engine/audio'
import { useStore } from '../../../lib/createStore'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { CAST13, CAST_DIR13 } from '../../acto-3/c13/data13'
import { Face } from '../../acto-3/c12/kit12'
import { useBeats } from '../../acto-3/c12/useBeats'
import { OriginTag } from '../../shared/doom/OriginTag'
import { MultiverseTree } from '../../shared/loki/MultiverseTree'
import { createTreeCtl } from '../../shared/loki/treeModel'
import { createIncursionCtl } from '../../shared/multiverse/incursion'
import { IncursionView } from '../../shared/multiverse/IncursionView'
import { CAP_SEAT, CAST19, CABAL, COMIC_RULES, DILEMMA_OPTIONS, ILLUMINATI, OUTCOMES, PERSPECTIVES, type Seat } from './content19'
import { c19, CAST_DIR19, type Dilemma, EARTH616, PAL19, RIFT_BG, RIFT_RED, RIFT_VIOLET, see19, setDilemma19, sfx19, ULTIMATE } from './data19'
import { Head19, Panel19 } from './kit19'

/* ═══════════════════════════════════════════════════════════════
   Escenas 8–12 del Capítulo 19 · ETAPA 2 — el colapso (I).
   El multiverso de los cómics (616 / 1610), las reglas de las
   incursiones en Avengers / New Avengers de Jonathan Hickman, los
   Illuminati, el dilema y la Cábala de Namor.
   Todo es HISTORIA DE LOS CÓMICS; las diferencias con el MCU se
   marcan siempre de forma visible.
   ═══════════════════════════════════════════════════════════════ */

/* ───────────── Escena 8 · El multiverso de los cómics ───────────── */

export const COMICVERSE_STEPS = 4

const COMIC_MARKERS = [
  { label: 'Tierra-616 · cómics', text: 'El universo principal de las historietas de Marvel.' },
  { label: 'Tierra-1610 · cómics', text: 'El universo Ultimate, con sus propias versiones de muchos personajes.' },
]

export function ComicMultiverse({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const tree = useMemo(() => createTreeCtl({ growth: 1, zoom: 22, throne: 0, glow: 1 }), [])
  const [sel, setSel] = useState<number | null>(null)
  useBeats(root, step, ({ reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL19.violet, mode: 'cosmic', intensity: 0.14 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={RIFT_BG}>
      <Head19 stage="collapse" kicker="Escena 8 · Modo cómics" title="El multiverso de los cómics" tag="comic" className="js-s0 invisible" />
      <div className="js-s0 invisible absolute bottom-[12cqh] left-[4cqw] top-[18cqh] w-[52cqw] overflow-hidden border border-[#9A4AFF]/40" style={{ filter: 'hue-rotate(250deg) saturate(1.3)' }}>
        <MultiverseTree ctl={tree} className="absolute inset-0" interactive markers={COMIC_MARKERS} selected={sel} onSelect={(i) => (setSel(i), see19('s8', String(i)), audio.sfx('select'))} />
      </div>
      <p className="js-s0 invisible absolute bottom-[8.5cqh] left-[4cqw] font-mono text-[0.56cqw] uppercase tracking-[0.15em] text-white/50">Árbol multiversal (Capítulo 10) en modo cómics · sin Loki ni la TVA · toca los marcadores</p>
      <div className="absolute right-[5cqw] top-[18cqh] flex w-[34cqw] flex-col gap-[1.2cqh]">
        <Panel19 stage="collapse" className="js-s1 invisible" title="Tierra-616 de los cómics" tag="comic" style={{ borderColor: `${EARTH616}88` }}>
          <p className="font-body text-[0.88cqw] leading-snug text-white/90">El universo principal de las historietas de Marvel: allí viven las versiones «clásicas» de los personajes.</p>
        </Panel19>
        <Panel19 stage="collapse" className="js-s2 invisible" title="Tierra-1610 de los cómics" tag="comic" style={{ borderColor: `${ULTIMATE}88` }}>
          <p className="font-body text-[0.88cqw] leading-snug text-white/90">El universo Ultimate: versiones distintas de muchos de los mismos personajes (otro Reed Richards, otro Spider-Man…).</p>
        </Panel19>
        <Panel19 stage="collapse" className="js-s3 invisible" title="Mismo número, otra historia" tag={['comic', 'mcu']}>
          <p className="font-body text-[0.84cqw] leading-snug text-white/88">La Tierra-616 de los cómics y la Tierra-616 del MCU comparten nombre, pero son continuidades narrativas diferentes.</p>
          <p className="mt-[0.5cqh] font-body text-[0.8cqw] leading-snug text-white/70">Tierra-828 y Tierra-10005 (Capítulos 11 y 16) no participan en este evento de los cómics.</p>
        </Panel19>
      </div>
    </div>
  )
}

/* ───────────── Escena 9 · Las incursiones de los cómics ───────────── */

export const RULES19_STEPS = 5

/** Diagrama de un desenlace (dos Tierras). */
function OutcomeDiagram({ id, color }: { id: string; color: string }) {
  return (
    <svg viewBox="0 0 120 50" className="h-[6cqh] w-full" aria-hidden>
      {id === 'choque' && (
        <>
          <circle cx="52" cy="25" r="14" fill={EARTH616} opacity="0.35" />
          <circle cx="68" cy="25" r="14" fill={ULTIMATE} opacity="0.35" />
          <path d="M60 6 L56 18 L64 26 L57 44" stroke={color} strokeWidth="2" fill="none" />
        </>
      )}
      {id === 'una' && (
        <>
          <circle cx="36" cy="25" r="14" fill={EARTH616} />
          <circle cx="84" cy="25" r="14" fill="none" stroke={color} strokeDasharray="3 3" />
          <path d="M76 18 L92 32 M92 18 L76 32" stroke={color} strokeWidth="2" />
        </>
      )}
      {id === 'busqueda' && (
        <>
          <circle cx="36" cy="25" r="14" fill={EARTH616} opacity="0.8" />
          <circle cx="84" cy="25" r="14" fill={ULTIMATE} opacity="0.8" />
          <text x="60" y="30" textAnchor="middle" fontSize="16" fill={color}>
            ?
          </text>
        </>
      )}
    </svg>
  )
}

export function ComicIncursions({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const inc = useMemo(() => createIncursionCtl({ proximity: 0.1, intensity: 0.2, colorA: EARTH616, colorB: ULTIMATE }), [])
  const [out, setOut] = useState<string | null>(null)
  useBeats(root, step, ({ tl, reached, reduced }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL19.collapse, mode: 'cosmic', intensity: 0.16 })
    if (reached(1)) tl.to(inc, { proximity: 0.55, intensity: 0.5, duration: reduced ? 0.2 : 3 }, 0)
    if (reached(2)) tl.to(inc, { proximity: 0.85, intensity: 0.9, duration: reduced ? 0.2 : 2.5 }, 0).add(() => sfx19('alarm'), 0.3)
  })
  const choose = (id: string) => {
    setOut(id)
    see19('s9', id)
    audio.sfx('select')
    gsap.killTweensOf(inc)
    if (id === 'choque') gsap.to(inc, { proximity: 1, intensity: 1, collapse: 1, duration: 3, ease: 'power2.in' })
    else gsap.to(inc, { proximity: 0.7, intensity: 0.6, collapse: 0, duration: 1.2 })
  }
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={RIFT_BG}>
      <Head19 stage="collapse" kicker="Escena 9 · Avengers / New Avengers (Jonathan Hickman)" title="Las incursiones de los cómics" tag={['comic', 'sim']} className="js-s0 invisible" />
      <div className="js-s0 invisible absolute bottom-[12cqh] left-[4cqw] top-[20cqh] w-[46cqw] overflow-hidden border border-[#FF3A4A]/35 bg-black/40">
        <IncursionView ctl={inc} className="absolute inset-0" />
        <span className="absolute left-[3%] top-[3%] font-hud text-[0.7cqw] font-bold uppercase tracking-[0.14em]" style={{ color: EARTH616 }}>
          Tierra A
        </span>
        <span className="absolute right-[3%] top-[3%] font-hud text-[0.7cqw] font-bold uppercase tracking-[0.14em]" style={{ color: ULTIMATE }}>
          Tierra B
        </span>
        <span className="absolute bottom-[2%] left-[3%] font-mono text-[0.52cqw] uppercase tracking-[0.15em] text-white/45">Simulador del Capítulo 09 · variante cómics · simulación educativa</span>
      </div>
      <div className="absolute right-[5cqw] top-[20cqh] flex w-[40cqw] flex-col gap-[1cqh]">
        {COMIC_RULES.map((r) => (
          <div key={r.n} className={`js-s${r.n === 4 ? 3 : r.n <= 2 ? 1 : 2} invisible flex items-start gap-[0.7cqw] border border-[#FF3A4A]/30 bg-black/60 px-[0.9cqw] py-[0.6cqh]`}>
            <span className="font-display text-[1.4cqw] leading-none" style={{ color: r.n === 4 ? RIFT_VIOLET : RIFT_RED }}>
              {r.n}
            </span>
            <p className="font-body text-[0.86cqw] leading-snug text-white/90">{r.t}</p>
          </div>
        ))}
        <div className="js-s4 invisible grid grid-cols-3 gap-[0.5cqw]">
          {OUTCOMES.map((o) => (
            <button key={o.id} type="button" onClick={(e) => (choose(o.id), e.currentTarget.blur())} className="border bg-black/60 px-[0.5cqw] py-[0.5cqh] text-left" style={{ borderColor: out === o.id ? o.color : 'rgb(255 255 255 / 0.15)' }}>
              <OutcomeDiagram id={o.id} color={o.color} />
              <p className="font-hud text-[0.68cqw] font-bold uppercase tracking-[0.08em] text-white">{o.name}</p>
              <p className="font-body text-[0.68cqw] leading-snug text-white/70">{o.result}</p>
            </button>
          ))}
        </div>
        <Panel19 stage="collapse" className="js-s4 invisible" title="En el MCU" tag="mcu">
          <p className="font-body text-[0.8cqw] leading-snug text-white/85">Multiverse of Madness mostró las consecuencias de una incursión (Capítulo 09). El MCU no ha establecido que destruir una Tierra detenga una incursión: esa regla es de los cómics.</p>
        </Panel19>
      </div>
    </div>
  )
}

/* ───────────── Escena 10 · Los Illuminati ───────────── */

export const ILLUMINATI_STEPS = 4

export function Illuminati({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [sel, setSel] = useState<Seat | null>(null)
  useBeats(root, step, ({ tl, q, reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL19.violet, mode: 'cosmic', intensity: 0.12 })
    if (reached(2)) tl.fromTo(q('.js-cap'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6 }, 0).to(q('.js-cap'), { filter: 'grayscale(1) brightness(0.5)', duration: 1.2 }, 1.2)
  })
  const seats = [...ILLUMINATI, CAP_SEAT]
  const pick = (s: Seat) => {
    setSel(s)
    see19('s10', s.id)
    audio.sfx('select')
  }
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={RIFT_BG}>
      <Head19 stage="collapse" kicker="Escena 10 · New Avengers (2013–2015)" title="Los Illuminati" tag="comic" sub="Un grupo secreto de personajes influyentes que se reúne para afrontar amenazas extraordinarias." className="js-s0 invisible" />
      {/* Sala de reuniones */}
      <div className="js-s1 invisible absolute bottom-[12cqh] left-[5cqw] top-[26cqh] w-[46cqw]">
        <div className="absolute left-1/2 top-1/2 h-[46%] w-[54%] -translate-x-1/2 -translate-y-1/2 rounded-[50%] border-2 border-[#9A4AFF]/50" style={{ background: 'radial-gradient(ellipse, rgb(154 74 255 / 0.25), rgb(10 4 20 / 0.9) 70%)' }}>
          <span className="absolute inset-0 grid place-items-center font-mono text-[0.6cqw] uppercase tracking-[0.3em] text-white/40">Sala de reuniones</span>
        </div>
        {seats.map((s, i) => {
          const a = (i / seats.length) * Math.PI * 2 - Math.PI / 2
          const cap = s.id === 'steve'
          return (
            <button key={s.id} type="button" onClick={(e) => (pick(s), e.currentTarget.blur())} className={`${cap ? 'js-cap invisible' : ''} absolute -translate-x-1/2 -translate-y-1/2`} style={{ left: `${50 + Math.cos(a) * 40}%`, top: `${50 + Math.sin(a) * 40}%` }}>
              <Face p={CAST19[s.id]} dir={CAST_DIR19} className="h-[11cqh] w-[6.4cqw]" style={{ outline: sel?.id === s.id ? '2px solid #fff' : undefined }} />
            </button>
          )
        })}
      </div>
      <div className="absolute right-[5cqw] top-[26cqh] flex w-[36cqw] flex-col gap-[1.2cqh]">
        <Panel19 stage="collapse" className="js-s1 invisible min-h-[16cqh]" title={sel ? `${CAST19[sel.id].name} · ${sel.role}` : 'Toca un asiento'} tag="comic">
          <p className="font-body text-[0.86cqw] leading-snug text-white/88">{sel ? sel.text : 'Reed Richards, Tony Stark, Doctor Strange, Black Panther, Namor, Black Bolt y Beast forman el grupo en esta etapa.'}</p>
        </Panel19>
        <Panel19 stage="collapse" className="js-s2 invisible" title="El papel de Steve Rogers" tag="comic">
          <p className="font-body text-[0.84cqw] leading-snug text-white/88">{CAP_SEAT.text}</p>
        </Panel19>
        <Panel19 stage="collapse" className="js-s3 invisible" title="No son los Illuminati del cine" tag={['comic', 'mcu']}>
          <p className="font-body text-[0.82cqw] leading-snug text-white/85">Los Illuminati de Tierra-838 que aparecen en Multiverse of Madness (Capítulo 09) son otro grupo, con otros miembros.</p>
        </Panel19>
      </div>
    </div>
  )
}

/* ───────────── Escena 11 · El dilema imposible ───────────── */

export const DILEMMA_STEPS = 4

export function ImpossibleDilemma({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const { dilemma } = useStore(c19)
  useBeats(root, step, ({ reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL19.collapse, mode: 'cosmic', intensity: 0.14 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={RIFT_BG}>
      <Head19 stage="collapse" kicker="Escena 11 · New Avengers" title="El dilema imposible" tag="comic" className="js-s0 invisible" />
      <p className="js-s0 invisible absolute inset-x-[5cqw] top-[17cqh] font-display text-[2.2cqw] uppercase leading-tight text-white">¿Es aceptable destruir una Tierra para salvar otra realidad?</p>
      <div className="js-s1 invisible absolute left-[5cqw] right-[5cqw] top-[29cqh] grid grid-cols-4 gap-[0.8cqw]">
        {PERSPECTIVES.map((p) => (
          <div key={p.id} className="flex flex-col gap-[0.6cqh] border bg-black/60 p-[0.8cqw]" style={{ borderColor: `${p.color}66` }}>
            <Face p={CAST19[p.id]} dir={CAST_DIR19} className="h-[12cqh] w-full" />
            <p className="font-display text-[1.2cqw] uppercase leading-none" style={{ color: p.color }}>
              {p.stance}
            </p>
            <p className="font-body text-[0.8cqw] leading-snug text-white/85">{p.text}</p>
          </div>
        ))}
      </div>
      <div className="absolute bottom-[12cqh] left-[5cqw] right-[5cqw] flex gap-[1cqw]">
        <Panel19 stage="collapse" className="js-s2 invisible flex-1" title="La confianza se rompe" tag="comic">
          <p className="font-body text-[0.84cqw] leading-snug text-white/88">El desacuerdo deteriora el grupo: Steve es apartado y Strange borra sus recuerdos de las reuniones. Namor, tras destruir una Tierra, es expulsado.</p>
        </Panel19>
        <div className="js-s3 invisible flex-[1.1] border border-white/15 bg-black/60 px-[1cqw] py-[0.8cqh]">
          <div className="flex items-center gap-[0.6cqw]">
            <span className="font-hud text-[0.78cqw] font-bold uppercase tracking-[0.16em] text-white">Reflexión opcional</span>
            <OriginTag kind="interp" short />
          </div>
          <p className="mt-[0.3cqh] font-body text-[0.76cqw] text-white/65">No hay respuesta correcta. Se guarda como opinión personal.</p>
          <div className="mt-[0.6cqh] grid grid-cols-2 gap-[0.4cqw]">
            {DILEMMA_OPTIONS.map((o) => (
              <button key={o.id} type="button" onClick={(e) => (setDilemma19(o.id as Dilemma), audio.sfx('select'), e.currentTarget.blur())} className="border px-[0.6cqw] py-[0.4cqh] font-body text-[0.76cqw] text-white" style={{ borderColor: dilemma === o.id ? COSMIC_BORDER : 'rgb(255 255 255 / 0.2)', background: dilemma === o.id ? 'rgb(143 200 255 / 0.15)' : 'transparent' }}>
                {o.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
const COSMIC_BORDER = '#8FC8FF'

/* ───────────── Escena 12 · Namor y la Cábala ───────────── */

export const CABAL_STEPS = 4

export function NamorCabal({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ tl, q, reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL19.collapse, mode: 'cosmic', intensity: 0.14 })
    if (reached(3)) tl.fromTo(q('.js-earth'), { autoAlpha: 1 }, { autoAlpha: 0.15, duration: 1.2, stagger: 0.25 }, 0.2).add(() => sfx19('rift'), 0.3)
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={RIFT_BG}>
      <Head19 stage="collapse" kicker="Escena 12 · New Avengers" title="Namor y la Cábala" tag="comic" className="js-s0 invisible" />
      {/* Expediente de Namor (Capítulo 13) */}
      <div className="js-s0 invisible absolute left-[5cqw] top-[20cqh] flex w-[30cqw] gap-[1cqw] border border-[#3AC8C8]/40 bg-black/60 p-[0.8cqw]">
        <Face p={CAST13.namor} dir={CAST_DIR13} className="h-[20cqh] w-[11cqw] shrink-0" />
        <div className="flex flex-col gap-[0.5cqh]">
          <OriginTag kind="mcu" />
          <p className="font-body text-[0.78cqw] leading-snug text-white/80">Expediente del Capítulo 13: el Namor del MCU, rey de Talokan (Wakanda Forever).</p>
          <p className="mt-auto font-hud text-[0.7cqw] font-bold uppercase tracking-[0.12em] text-[#3AC8C8]">No ha hecho nada de lo que sigue.</p>
        </div>
      </div>
      <Panel19 stage="collapse" className="js-s1 invisible absolute left-[5cqw] top-[48cqh] w-[30cqw]" title="El Namor de los cómics" tag="comic">
        <p className="font-body text-[0.86cqw] leading-snug text-white/90">En esta historia, Namor está dispuesto a tomar decisiones extremas para que su universo no desaparezca.</p>
      </Panel19>
      <div className="js-s2 invisible absolute right-[5cqw] top-[20cqh] w-[52cqw]">
        <p className="font-hud text-[0.82cqw] font-bold uppercase tracking-[0.18em] text-white">Una nueva Cábala, con antagonistas como…</p>
        <div className="mt-[0.8cqh] grid grid-cols-6 gap-[0.5cqw]">
          {CABAL.map((id) => (
            <Face key={id} p={CAST19[id]} dir={CAST_DIR19} className="h-[13cqh] w-full" />
          ))}
        </div>
        <p className="mt-[0.6cqh] font-body text-[0.76cqw] text-white/60">Thanos, Maximus, Terrax, Black Swan, Corvus Glaive y Proxima Midnight, entre otros.</p>
      </div>
      <div className="js-s3 invisible absolute bottom-[12cqh] right-[5cqw] flex w-[52cqw] items-center gap-[1cqw] border border-[#FF3A4A]/40 bg-black/65 px-[1cqw] py-[0.8cqh]">
        <div className="flex gap-[0.4cqw]">
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className="js-earth block size-[2.4cqw] rounded-full" style={{ background: `radial-gradient(circle at 35% 30%, ${i % 2 ? ULTIMATE : EARTH616}, #050508 75%)` }} />
          ))}
        </div>
        <p className="flex-1 font-body text-[0.84cqw] leading-snug text-white/88">La Cábala empieza a destruir las Tierras implicadas en incursiones para que su propio universo sobreviva.</p>
        <OriginTag kind="comic" short />
      </div>
    </div>
  )
}
