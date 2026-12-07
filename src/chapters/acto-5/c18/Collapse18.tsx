import { gsap } from 'gsap'
import { useMemo, useRef, useState } from 'react'
import { audio } from '../../../engine/audio'
import { useStore } from '../../../lib/createStore'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { AssetOr } from '../../acto-1/c03/GemIcon'
import { CAST as CAST10, CAST_DIR as CAST_DIR10 } from '../../acto-2/c10/data10'
import { CAST } from '../../acto-3/c12/data12'
import { Face } from '../../acto-3/c12/kit12'
import { useBeats } from '../../acto-3/c12/useBeats'
import { DoomMask } from '../../shared/doom/DoomFigure'
import { OriginTag } from '../../shared/doom/OriginTag'
import { MultiverseTree } from '../../shared/loki/MultiverseTree'
import { createTreeCtl } from '../../shared/loki/treeModel'
import { createIncursionCtl } from '../../shared/multiverse/incursion'
import { IncursionView } from '../../shared/multiverse/IncursionView'
import { MultiverseCollapseSimulator } from '../../shared/multiverse/MultiverseCollapseSimulator'
import { Portrait, TvaScreen, TvaStamp } from '../../shared/tva/TvaKit'
import { BOARD, CONCEPTS } from './content18'
import { addTo18, ALERT, c18, countRun18, DOOM_GREEN, GAMMA18, markOnce18, MEDIA18, PAL18, sfx18, TEMPORAL, TEMPORAL_BG, TVA_ORANGE } from './data18'
import { Head18, Panel18 } from './kit18'

/* ═══════════════════════════════════════════════════════════════
   Escenas 14–18 del Capítulo 18: la TVA observa el colapso
   (MultiverseTree con alertas + simulador de incursiones del c09),
   la reacción en cadena (MultiverseCollapseSimulator), Doom y Bruce
   Banner (conexión confirmada, motivación desconocida), el tablero
   multiversal (sin hilos causales) y el análisis de la teoría
   «¿Steve provocó una incursión?».
   ═══════════════════════════════════════════════════════════════ */

/* ───────────── Escena 14 · La TVA detecta una catástrofe ───────────── */

export const TVA18_STEPS = 5

/** Alertas sobre ramas SIN identidad (no se nombran universos concretos). */
const ALERTS = [
  [22, 30],
  [68, 22],
  [40, 18],
  [78, 46],
  [16, 54],
  [56, 36],
  [30, 42],
  [84, 30],
]

export function TvaCatastrophe({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const ctl = useMemo(() => createTreeCtl({ growth: 1, zoom: 24, throne: 1, glow: 1 }), [])
  const inc = useMemo(() => createIncursionCtl({ proximity: 0.2, intensity: 0.3, colorA: '#4FE0B4', colorB: '#FF8A2A' }), [])
  const [view, setView] = useState<'tree' | 'incursion'>('tree')
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL18.tva, mode: 'tva', intensity: 0.18 })
    if (reached(2)) {
      deferAtmosphere({ palette: PAL18.incursion, mode: 'tva', intensity: 0.26 })
      tl.to(ctl, { danger: 0.85, duration: reduced ? 0.2 : 3, ease: 'power1.in' }, 0)
        .fromTo(q('.js-alert'), { autoAlpha: 0, scale: 0.4 }, { autoAlpha: 1, scale: 1, duration: 0.3, stagger: reduced ? 0 : 0.22 }, 0.4)
        .add(() => sfx18('alert'), 0.4)
    }
  })
  const showIncursion = () => {
    const next = view === 'tree' ? 'incursion' : 'tree'
    setView(next)
    audio.sfx('select')
    gsap.killTweensOf(inc)
    if (next === 'incursion') {
      gsap.set(inc, { proximity: 0.2, collapse: 0 })
      gsap.to(inc, { proximity: 1, intensity: 1, duration: 6, ease: 'power1.in' })
      gsap.to(inc, { collapse: 1, duration: 2, delay: 5.5 })
    }
  }
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden bg-[#0a0603]">
      <AssetOr src={MEDIA18.encoreTva} alt="La TVA en el adelanto de Doomsday (Endgame: Encore)" className="absolute inset-0 h-full w-full opacity-20" fallback={<span />} />
      <Head18 kicker="Escena 14 · Material adicional de Encore" title="La TVA detecta una catástrofe" tag="promo" tone="tva" />
      <TvaScreen className="js-s0 invisible absolute bottom-[12cqh] left-[5cqw] top-[19cqh] w-[56cqw]" label={view === 'tree' ? 'Árbol multiversal · alertas' : 'Simulador de incursiones · Capítulo 09'} tone={TVA_ORANGE}>
        <div className="absolute inset-0">
          {view === 'tree' ? <MultiverseTree ctl={ctl} className="absolute inset-0" /> : <IncursionView ctl={inc} className="absolute inset-0" />}
          {view === 'tree' &&
            ALERTS.map(([x, y], i) => (
              <span key={i} className="js-alert invisible absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-[0.3cqw]" style={{ left: `${x}%`, top: `${y}%` }}>
                <span className="c17-pulse block size-[1cqw] rotate-45 border-2" style={{ borderColor: ALERT, background: `${ALERT}55` }} />
                <span className="font-mono text-[0.5cqw] uppercase tracking-[0.1em] text-[#FFB0A0]">Rama sin identificar</span>
              </span>
            ))}
        </div>
      </TvaScreen>
      <button type="button" onClick={(e) => (showIncursion(), e.currentTarget.blur())} className="js-s4 invisible absolute bottom-[13cqh] left-[6cqw] border border-[#FF8A2A]/70 bg-black/70 px-[0.9cqw] py-[0.5cqh] font-hud text-[0.74cqw] font-bold uppercase tracking-[0.15em] text-white hover:bg-[#FF8A2A]/20">
        {view === 'tree' ? '◉ Ver una incursión · Capítulo 09' : '↺ Volver al árbol'}
      </button>
      <div className="absolute right-[5cqw] top-[8cqh] flex w-[30cqw] flex-col gap-[1cqh]">
        <div className="js-s1 invisible flex gap-[0.6cqw]">
          {[CAST10.mobius, CAST10.casey, CAST10.ob].map((p) => (
            <Portrait key={p.id} p={p} dir={CAST_DIR10} className="h-[13cqh] flex-1" />
          ))}
        </div>
        <Panel18 className="js-s1 invisible" tone="tva" title="Mobius · Casey · OB" tag="promo">
          <p className="font-body text-[0.88cqw] leading-snug text-white/90">Según Disney, en una escena ambientada en la TVA observan cómo el multiverso colapsa por una cadena de incursiones simultáneas.</p>
        </Panel18>
        <Panel18 className="js-s3 invisible" tone="tva" title="Joe Russo" tag="directors">
          <p className="font-body text-[0.86cqw] italic leading-snug text-white/85">El único trabajo de la TVA es evitar que las líneas temporales colapsen, y ahora colapsan todas a la vez. Solo en ese metraje se ve el final de miles de universos en segundos.</p>
          <p className="mt-[0.4cqh] font-mono text-[0.55cqw] uppercase tracking-[0.15em] text-white/45">Traducción · Disney y D23, 29/09/2026</p>
        </Panel18>
        <Panel18 className="js-s4 invisible" tone="tva" title="Lo que no se afirma" tag="interp">
          <p className="font-body text-[0.8cqw] leading-snug text-white/80">Las ramas en alerta no representan universos concretos. No se muestra Tierra-616, 828 ni 10005 como destruidas.</p>
        </Panel18>
      </div>
    </div>
  )
}

/* ───────────── Escena 15 · Una reacción en cadena ───────────── */

export const CHAIN18_STEPS = 3

export function ChainReaction({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const { collapseRuns } = useStore(c18)
  useBeats(root, step, ({ reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL18.incursion, mode: 'tva', intensity: 0.18 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={TEMPORAL_BG}>
      <Head18 kicker="Escena 15 · MultiverseCollapseSimulator" title="Una reacción en cadena" tag="sim" tone="doom" />
      <MultiverseCollapseSimulator className="js-s0 invisible absolute bottom-[12cqh] left-[5cqw] right-[5cqw] top-[22cqh]" onRun={() => countRun18()} />
      <p className="js-s0 invisible absolute left-[5cqw] top-[18cqh] font-mono text-[0.58cqw] uppercase tracking-[0.2em] text-white/45">Simulaciones ejecutadas: {collapseRuns}</p>
      <div className="absolute right-[5cqw] top-[5cqh] flex w-[46cqw] gap-[0.8cqw]">
        <Panel18 className="js-s1 invisible flex-1" tone="tva" title="Lo que dijeron los directores" tag="directors">
          <p className="font-body text-[0.8cqw] leading-snug text-white/85">Joe Russo: en el metraje se ve el final de miles de universos en cuestión de segundos (Disney, 29/09/2026).</p>
        </Panel18>
        <Panel18 className="js-s2 invisible flex-1" tone="doom" title="Lo que no sabemos" tag="theory">
          <p className="font-body text-[0.8cqw] leading-snug text-white/85">El mecanismo exacto de la reacción en cadena. Disney: quién o qué lo causó «seguirá siendo un misterio, por ahora».</p>
        </Panel18>
      </div>
    </div>
  )
}

/* ───────────── Escena 16 · Doctor Doom y Bruce Banner ───────────── */

export const DOOMBRUCE_STEPS = 5

export function DoomAndBanner({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const { doomBruceAt } = useStore(c18)
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL18.doom, mode: 'doom', intensity: 0.2 })
    if (reached(3)) tl.fromTo(q('.js-link'), { scaleX: 0 }, { scaleX: 1, transformOrigin: 'left center', duration: reduced ? 0.2 : 1.2 }, 0).add(() => sfx18('doom'), 0.2)
    if (reached(4)) tl.add(() => markOnce18('doomBruceAt'), 0)
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden bg-[#020604]">
      <Head18 kicker="Escena 16 · Material adicional de Encore" title="Doctor Doom y Bruce Banner" tag="promo" tone="doom" />
      <AssetOr src={MEDIA18.encoreDoomBanner} alt="Doom y Bruce Banner en el adelanto de Doomsday" className="absolute inset-0 h-full w-full opacity-30" fallback={<span />} />
      {/* Doom */}
      <div className="js-s1 invisible absolute left-[5cqw] top-[22cqh] w-[28cqw] border border-[#2FBF6A]/55 bg-black/70 p-[1cqw]">
        <div className="flex items-center gap-[0.5cqw]">
          <p className="font-display text-[1.5cqw] uppercase leading-none text-white">Doctor Doom</p>
          <OriginTag kind="mcu" short />
        </div>
        <div className="mt-[1cqh] flex gap-[1cqw]">
          <div className="h-[16cqh] w-[7cqw] shrink-0">
            <DoomMask className="h-full w-full" />
          </div>
          <p className="font-body text-[0.86cqw] leading-snug text-white/85">Interpretado por Robert Downey Jr. Apareció junto a Franklin en First Steps (Capítulos 16 y 17).</p>
        </div>
      </div>
      {/* Bruce */}
      <div className="js-s2 invisible absolute right-[5cqw] top-[22cqh] w-[28cqw] border border-[#6ACB4A]/55 bg-black/70 p-[1cqw]">
        <div className="flex items-center gap-[0.5cqw]">
          <p className="font-display text-[1.5cqw] uppercase leading-none text-white">Bruce Banner</p>
          <OriginTag kind="mcu" short />
        </div>
        <div className="mt-[1cqh] flex gap-[1cqw]">
          <Face p={CAST.bruce} className="h-[16cqh] w-[7cqw] shrink-0" />
          <p className="font-body text-[0.86cqw] leading-snug text-white/85">Hulk. Une su inteligencia con la fuerza de Hulk desde Endgame; en She-Hulk ayuda a su prima Jennifer (Capítulo 12).</p>
        </div>
      </div>
      {/* Conexión */}
      <div className="absolute left-[34cqw] right-[34cqw] top-[33cqh]">
        <div className="js-s3 invisible">
          <div className="js-link h-[0.4cqh]" style={{ background: `linear-gradient(90deg, ${DOOM_GREEN}, ${GAMMA18})` }} />
          <p className="mt-[1cqh] text-center font-display text-[1.4cqw] uppercase leading-none" style={{ color: TEMPORAL }}>
            Conexión confirmada
          </p>
          <div className="mt-[0.6cqh] flex justify-center">
            <OriginTag kind="promo" />
          </div>
        </div>
      </div>
      <Panel18 className="js-s3 invisible absolute left-[5cqw] top-[52cqh] w-[42cqw]" tone="doom" title="Lo que dice la fuente" tag="promo">
        <p className="font-body text-[0.92cqw] leading-snug text-white/90">Según Disney, otra escena del adelanto mostró a Doctor Doom recogiendo a Bruce Banner («collecting») por razones desconocidas.</p>
      </Panel18>
      <div className="js-s4 invisible absolute right-[5cqw] top-[52cqh] w-[42cqw]">
        <p className="font-display text-[2.4cqw] uppercase leading-none text-[#F87171]">Motivación: desconocida</p>
        <p className="mt-[1cqh] font-body text-[0.86cqw] leading-snug text-white/80">No se afirma que lo secuestre, que necesite su radiación gamma, que Bruce sea un ser ancla ni que Doom quiera convertirlo en un arma.</p>
      </div>
      <div className="js-s4 invisible absolute bottom-[12cqh] right-[5cqw]">
        <TvaStamp color={DOOM_GREEN} rotate={-3}>
          {doomBruceAt ? 'Conexión guardada para el capítulo 20' : 'Guardando…'}
        </TvaStamp>
      </div>
    </div>
  )
}

/* ───────────── Escena 17 · Todas las piezas comienzan a conectarse ───────────── */

export const BOARD18_STEPS = 2

export function PiecesBoard({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const { boardSeen } = useStore(c18)
  const [sel, setSel] = useState<string | null>(null)
  const e = BOARD.find((x) => x.id === sel) ?? null
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL18.green, mode: 'tva', intensity: 0.18 })
      tl.fromTo(q('.js-pin'), { autoAlpha: 0, scale: 0.6 }, { autoAlpha: 1, scale: 1, duration: 0.4, stagger: reduced ? 0 : 0.1 }, 0.2)
    }
  })
  const pick = (id: string) => {
    setSel(id)
    addTo18('boardSeen', id)
    audio.sfx('select')
  }
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={TEMPORAL_BG}>
      <Head18 kicker="Escena 17 · Tablero multiversal" title="Todas las piezas comienzan a conectarse" tone="doom" />
      <div className="absolute bottom-[12cqh] left-[5cqw] top-[19cqh] w-[58cqw] border border-white/12 bg-black/50">
        {BOARD.map((b) => {
          const on = sel === b.id
          const seen = boardSeen.includes(b.id)
          return (
            <button key={b.id} type="button" onClick={(ev) => (pick(b.id), ev.currentTarget.blur())} className="js-pin invisible absolute w-[10.5cqw] -translate-x-1/2 -translate-y-1/2 border px-[0.6cqw] py-[0.6cqh] text-left transition-transform hover:scale-105" style={{ left: `${b.x}%`, top: `${b.y}%`, borderColor: on ? '#fff' : `${b.color}99`, background: on ? `${b.color}33` : 'rgb(0 0 0 / 0.7)', zIndex: on ? 5 : 1 }}>
              <span className="absolute -top-[0.6cqh] left-1/2 size-[0.9cqw] -translate-x-1/2 rounded-full" style={{ background: b.color, boxShadow: `0 0 0.6cqw ${b.color}` }} />
              <span className="block font-hud text-[0.74cqw] font-bold uppercase leading-tight text-white">{b.t}</span>
              <span className="mt-[0.3cqh] block font-mono text-[0.5cqw] uppercase tracking-[0.1em] text-white/50">
                {b.ch} {seen ? '· ✓' : ''}
              </span>
            </button>
          )
        })}
        <p className="absolute bottom-[1cqh] left-[1cqw] right-[1cqw] font-mono text-[0.55cqw] uppercase tracking-[0.12em] text-white/45">Sin hilos: no está confirmado que estos acontecimientos estén causalmente conectados</p>
      </div>
      <div className="absolute bottom-[12cqh] right-[5cqw] top-[19cqh] flex w-[30cqw] flex-col gap-[1cqh]">
        {e ? (
          <div key={e.id} className="flex flex-1 flex-col border bg-black/70 px-[1cqw] py-[1cqh]" style={{ borderColor: `${e.color}88` }}>
            <OriginTag kind={e.kind} />
            <p className="mt-[0.6cqh] font-display text-[1.5cqw] uppercase leading-none text-white">{e.t}</p>
            <p className="mt-[0.5cqh] font-mono text-[0.62cqw] leading-snug text-white/55">{e.src}</p>
            <p className="mt-[1.2cqh] font-hud text-[0.66cqw] font-bold uppercase tracking-[0.18em]" style={{ color: TEMPORAL }}>
              Lo que se sabe
            </p>
            <p className="font-body text-[0.92cqw] leading-snug text-white/90">{e.known}</p>
            <p className="mt-[1.2cqh] font-hud text-[0.66cqw] font-bold uppercase tracking-[0.18em] text-[#F87171]">Pregunta pendiente</p>
            <p className="font-body text-[0.92cqw] leading-snug text-white/85">{e.open}</p>
          </div>
        ) : (
          <div className="flex flex-1 flex-col justify-center border border-white/10 bg-black/60 px-[1.2cqw]">
            <p className="font-hud text-[0.9cqw] font-bold uppercase tracking-[0.2em] text-white/70">Selecciona un acontecimiento</p>
            <p className="mt-[1cqh] font-body text-[0.9cqw] leading-snug text-white/70">Cada pieza muestra su película, serie o fuente oficial, lo que se sabe y lo que sigue pendiente.</p>
          </div>
        )}
        <p className="js-s1 invisible font-body text-[0.86cqw] leading-snug text-white/75">Que aparezcan juntos en este tablero no significa que uno haya provocado otro.</p>
      </div>
      <p className="absolute right-[5cqw] top-[8cqh] font-mono text-[0.6cqw] uppercase tracking-[0.2em] text-white/45">
        Piezas consultadas: {boardSeen.length}/{BOARD.length}
      </p>
    </div>
  )
}

/* ───────────── Escena 18 · ¿Steve provocó una incursión? ───────────── */

/** Esquema visual de cada concepto (diseño de la presentación). */
function ConceptDiagram({ id, color }: { id: string; color: string }) {
  return (
    <svg viewBox="0 0 120 50" className="h-[9cqh] w-full" aria-hidden>
      {id === 'viaje' && (
        <>
          <line x1="8" y1="34" x2="112" y2="34" stroke="#fff" strokeOpacity="0.35" strokeWidth="1.5" />
          <path d="M96 30 C 80 4, 40 4, 26 28" fill="none" stroke={color} strokeWidth="2" strokeDasharray="4 3" />
          <path d="M26 28 L22 20 M26 28 L33 23" stroke={color} strokeWidth="2" />
          <circle cx="96" cy="34" r="3.5" fill={color} />
        </>
      )}
      {id === 'rama' && (
        <>
          <line x1="8" y1="34" x2="112" y2="34" stroke="#fff" strokeOpacity="0.5" strokeWidth="1.5" />
          <path d="M44 34 C 60 34, 64 12, 84 12 L112 12" fill="none" stroke={color} strokeWidth="2" />
          <circle cx="44" cy="34" r="3.5" fill={color} />
        </>
      )}
      {id === 'nexus' && (
        <>
          <line x1="8" y1="34" x2="112" y2="34" stroke="#fff" strokeOpacity="0.5" strokeWidth="1.5" />
          <path d="M60 34 L74 16" stroke={color} strokeWidth="2" strokeDasharray="3 2" />
          {[0, 1, 2, 3, 4, 5].map((k) => (
            <line key={k} x1="60" y1="34" x2={60 + Math.cos((k / 6) * Math.PI * 2) * 9} y2={34 + Math.sin((k / 6) * Math.PI * 2) * 9} stroke={color} strokeWidth="1.5" />
          ))}
        </>
      )}
      {id === 'incursion' && (
        <>
          <circle cx="48" cy="25" r="17" fill={`${color}22`} stroke="#4FE0B4" strokeWidth="1.5" />
          <circle cx="72" cy="25" r="17" fill={`${color}22`} stroke={color} strokeWidth="1.5" />
          <path d="M60 12 L57 22 L63 28 L59 38" fill="none" stroke="#fff" strokeWidth="1.5" />
        </>
      )}
    </svg>
  )
}

export const THEORY18_STEPS = 4

export function SteveIncursion({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const { conceptsSeen } = useStore(c18)
  const [sel, setSel] = useState<string | null>(null)
  useBeats(root, step, ({ reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL18.tva, mode: 'tva', intensity: 0.14 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={TEMPORAL_BG}>
      <Head18 kicker="Escena 18 · Análisis de teorías" title="¿Steve provocó una incursión?" tag="theory" tone="tva" />
      <div className="absolute left-[5cqw] right-[5cqw] top-[22cqh] flex items-stretch gap-[0.6cqw]">
        {CONCEPTS.map((c, i) => {
          const on = sel === c.id
          return (
            <div key={c.id} className="flex flex-1 items-stretch gap-[0.6cqw]">
              <button type="button" onClick={(e) => (setSel(c.id), addTo18('conceptsSeen', c.id), audio.sfx('select'), e.currentTarget.blur())} className="js-s1 invisible flex-1 border px-[0.9cqw] py-[0.8cqh] text-left transition-colors" style={{ borderColor: on ? c.color : `${c.color}66`, background: on ? `${c.color}22` : 'rgb(0 0 0 / 0.65)' }}>
                <p className="font-display text-[1.3cqw] uppercase leading-none" style={{ color: c.color }}>
                  {c.t} {conceptsSeen.includes(c.id) ? '·' : ''}
                </p>
                <ConceptDiagram id={c.id} color={c.color} />
                <p className="mt-[0.6cqh] font-body text-[0.84cqw] leading-snug text-white/85">{c.d}</p>
                <p className="mt-[0.6cqh] font-mono text-[0.52cqw] uppercase tracking-[0.12em] text-white/45">{c.from}</p>
              </button>
              {i < CONCEPTS.length - 1 && <span className="js-s2 invisible grid place-items-center font-display text-[2.2cqw] text-[#F87171]">≠</span>}
            </div>
          )
        })}
      </div>
      <p className="js-s2 invisible absolute left-[5cqw] right-[5cqw] top-[56cqh] text-center font-display text-[1.6cqw] uppercase leading-tight text-white">
        Viajar al pasado o crear una ramificación no significa automáticamente provocar una incursión.
      </p>
      <div className="absolute bottom-[12cqh] left-[5cqw] right-[5cqw] flex gap-[1cqw]">
        <Panel18 className="js-s3 invisible flex-1" tone="tva" title="La teoría" tag="theory">
          <p className="font-body text-[0.9cqw] leading-snug text-white/85">Algunas personas relacionan la decisión de Steve de vivir en el pasado con posibles alteraciones temporales. Es una hipótesis: ninguna fuente oficial lo ha establecido.</p>
        </Panel18>
        <Panel18 className="js-s3 invisible flex-1" tone="doom" title="Lo que no se afirma" tag="interp">
          <p className="font-body text-[0.9cqw] leading-snug text-white/85">No se afirma que Steve sea responsable de la destrucción del multiverso ni que la TVA pretenda castigarlo por quedarse con Peggy.</p>
        </Panel18>
      </div>
    </div>
  )
}
