import { useMemo, useRef, useState } from 'react'
import { audio } from '../../../engine/audio'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { Face } from '../../acto-3/c12/kit12'
import { useBeats } from '../../acto-3/c12/useBeats'
import { DoomMask } from '../../shared/doom/DoomFigure'
import { OriginTag } from '../../shared/doom/OriginTag'
import { createCollapse, triggerChain, triggerSingle } from '../../shared/multiverse/collapseModel'
import { createIncursionCtl } from '../../shared/multiverse/incursion'
import { IncursionView } from '../../shared/multiverse/IncursionView'
import { MultiverseCollapseSimulator } from '../../shared/multiverse/MultiverseCollapseSimulator'
import { AFFECTED_REALITIES, CAUSE_EDGES, CAUSE_NODES, CAST19, MILES_FACT, OWEN_FILE, RAFTS } from './content19'
import { CAST_DIR19, DOOM19, EARTH616, OWEN, PAL19, RIFT_BG, RIFT_RED, RIFT_VIOLET, see19, sfx19, STRANGE19, ULTIMATE, VOID19 } from './data19'
import { Cracks, Head19, type MoleculeShape, MoleculeField, Monoliths, Panel19, Raft } from './kit19'

/* ═══════════════════════════════════════════════════════════════
   Escenas 13–20 del Capítulo 19 · ETAPA 2 — el colapso (II).
   Beyonders, Molecule Man, el origen del colapso (diagrama basado
   SOLO en los cómics: New Avengers #33 y Secret Wars #5), Doom y
   Strange, Time Runs Out, la última incursión (616 / 1610), las
   naves de supervivencia y el final del multiverso.
   Ningún estado de universos del MCU cambia en estas escenas.
   ═══════════════════════════════════════════════════════════════ */

/* ───────────── Escena 13 · Los Beyonders ───────────── */

export const BEYONDERS_STEPS = 4

export function Beyonders15({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL19.silver, mode: 'cosmic', intensity: 0.14 })
      tl.fromTo(q('.js-mono'), { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: reduced ? 0.3 : 1.6, stagger: 0.2 }, 0).add(() => sfx19('cosmic'), 0.2)
    }
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={{ ...RIFT_BG, backgroundColor: '#04030A' }}>
      <Head19 stage="collapse" kicker="Escena 13 · Secret Wars (2015)" title="Los Beyonders" tag="comic" className="js-s0 invisible" />
      <div className="absolute bottom-[10cqh] left-[4cqw] top-[18cqh] w-[40cqw]">
        <div className="absolute inset-[10%] rounded-full" style={{ background: 'radial-gradient(circle, rgb(244 239 226 / 0.18), transparent 65%)' }} />
        <Monoliths className="absolute inset-0 h-full w-full" />
        <span className="absolute bottom-0 left-0 font-mono text-[0.55cqw] uppercase tracking-[0.15em] text-white/45">Representación abstracta</span>
      </div>
      <div className="absolute right-[5cqw] top-[18cqh] flex w-[44cqw] flex-col gap-[1.2cqh]">
        <Panel19 stage="collapse" className="js-s1 invisible" title="Desde fuera del multiverso" tag="comic">
          <p className="font-body text-[0.88cqw] leading-snug text-white/90">Entidades de fuera del multiverso convencional. En esta historia fueron los originadores de la realidad… y se convirtieron en sus destructores.</p>
        </Panel19>
        <Panel19 stage="collapse" className="js-s2 invisible" title="En el centro del plan" tag="comic">
          <p className="font-body text-[0.88cqw] leading-snug text-white/90">Su plan amenaza la existencia de todo el multiverso. En el primer número de Secret Wars se les presenta como los responsables de su destrucción.</p>
        </Panel19>
        <div className="js-s3 invisible grid grid-cols-2 gap-[0.6cqw]">
          <div className="border border-[#FFD23A]/50 bg-black/60 px-[0.8cqw] py-[0.6cqh]">
            <p className="font-display text-[1.1cqw] uppercase text-[#FFD23A]">El Beyonder · 1984</p>
            <p className="font-body text-[0.78cqw] leading-snug text-white/85">Un solo ser. Reúne a héroes y villanos para enfrentarlos.</p>
          </div>
          <div className="border border-[#F4EFE2]/50 bg-black/60 px-[0.8cqw] py-[0.6cqh]">
            <p className="font-display text-[1.1cqw] uppercase text-[#F4EFE2]">Los Beyonders · 2015</p>
            <p className="font-body text-[0.78cqw] leading-snug text-white/85">Una raza de entidades. Quieren terminar con el multiverso.</p>
          </div>
          <p className="col-span-2 font-body text-[0.74cqw] leading-snug text-white/60">Historias posteriores presentaron al Beyonder como un «hijo» de los Beyonders: están relacionados, pero no son la misma entidad.</p>
        </div>
        <Panel19 stage="collapse" className="js-s3 invisible" tag="theory" title="¿En el cine?">
          <p className="font-body text-[0.8cqw] leading-snug text-white/80">No están confirmados para Avengers: Doomsday.</p>
        </Panel19>
      </div>
    </div>
  )
}

/* ───────────── Escena 14 · Molecule Man ───────────── */

export const OWEN_STEPS = 4

export function MoleculeMan({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [tab, setTab] = useState<(typeof OWEN_FILE)[number]['id']>('quien')
  const f = OWEN_FILE.find((x) => x.id === tab)!
  useBeats(root, step, ({ reached }) => {
    if (reached(0)) deferAtmosphere({ palette: { ...PAL19.violet, glow: OWEN }, mode: 'cosmic', intensity: 0.14 })
  })
  const pick = (id: typeof tab) => {
    setTab(id)
    see19('s14', id)
    audio.sfx('select')
  }
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={{ ...RIFT_BG, backgroundColor: '#020608' }}>
      <Head19 stage="collapse" kicker="Escena 14 · Expediente" title="Molecule Man" tag="comic" sub="Owen Reece." className="js-s0 invisible" />
      <div className="js-s0 invisible absolute bottom-[12cqh] left-[4cqw] top-[24cqh] w-[42cqw] border border-[#5FE0C8]/30 bg-black/50">
        <MoleculeField shape={f.shape as MoleculeShape} className="absolute inset-0 h-full w-full" />
        <span className="absolute bottom-[2%] left-[2%] font-mono text-[0.52cqw] uppercase tracking-[0.15em] text-white/45">Materia y realidad que se reorganizan · ilustración de ciencia ficción</span>
      </div>
      <div className="absolute right-[5cqw] top-[24cqh] flex w-[42cqw] flex-col gap-[1cqh]">
        <div className="js-s1 invisible flex items-center gap-[1cqw]">
          <Face p={CAST19.owen} dir={CAST_DIR19} className="h-[14cqh] w-[8cqw] shrink-0" />
          <div className="flex flex-wrap gap-[0.4cqw]">
            {OWEN_FILE.map((x) => (
              <button key={x.id} type="button" onClick={(e) => (pick(x.id), e.currentTarget.blur())} className="border px-[0.7cqw] py-[0.4cqh] font-hud text-[0.72cqw] font-bold uppercase tracking-[0.12em] text-white" style={{ borderColor: tab === x.id ? OWEN : 'rgb(255 255 255 / 0.2)', background: tab === x.id ? `${OWEN}22` : 'rgb(0 0 0 / 0.5)' }}>
                {x.title}
              </button>
            ))}
          </div>
        </div>
        <Panel19 stage="collapse" className="js-s1 invisible min-h-[14cqh]" title={f.title} tag="comic">
          <p className="font-body text-[0.9cqw] leading-snug text-white/90">{f.text}</p>
        </Panel19>
        <Panel19 stage="collapse" className="js-s2 invisible" title="Uno en cada universo" tag="comic">
          <p className="font-body text-[0.84cqw] leading-snug text-white/88">Cada Molecule Man es un fragmento de una única entidad interdimensional.</p>
        </Panel19>
        <Panel19 stage="collapse" className="js-s3 invisible" title="Un arma de los Beyonders" tag="comic">
          <p className="font-body text-[0.84cqw] leading-snug text-white/88">Los Beyonders crearon a Owen y a sus versiones como parte de un experimento para destruir el multiverso.</p>
        </Panel19>
      </div>
    </div>
  )
}

/* ───────────── Escena 15 · El verdadero origen del colapso ───────────── */

export const CAUSE_STEPS = 4

export function TrueOrigin({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [sel, setSel] = useState<string | null>(null)
  const node = CAUSE_NODES.find((n) => n.id === sel)
  const at = (id: string) => CAUSE_NODES.find((n) => n.id === id)!
  const wave = (id: string) => (['beyonders', 'molecules', 'muerte'].includes(id) ? 1 : id === 'trio' || id === 'bomba' ? 2 : 3)
  useBeats(root, step, ({ reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL19.collapse, mode: 'cosmic', intensity: 0.14 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={RIFT_BG}>
      <Head19 stage="collapse" kicker="Escena 15 · New Avengers #33 · Secret Wars #5" title="El verdadero origen del colapso" tag="comic" className="js-s0 invisible" />
      <div className="js-s0 invisible absolute bottom-[24cqh] left-[4cqw] right-[4cqw] top-[18cqh] border border-[#FF3A4A]/25 bg-black/45">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
          <defs>
            <marker id="arr19" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto">
              <path d="M0 0 L10 5 L0 10 Z" fill="#FFB0B8" />
            </marker>
          </defs>
          {CAUSE_EDGES.map(([a, b]) => {
            const A = at(a)
            const B = at(b)
            return <line key={`${a}-${b}`} className={`js-s${Math.max(wave(a), wave(b))} invisible`} x1={A.x + 6} y1={A.y} x2={B.x - 6} y2={B.y} stroke="#FFB0B8" strokeOpacity="0.55" strokeWidth="0.35" vectorEffect="non-scaling-stroke" markerEnd="url(#arr19)" />
          })}
        </svg>
        {CAUSE_NODES.map((n) => (
          <button key={n.id} type="button" onClick={(e) => (setSel(n.id), see19('s15', n.id), audio.sfx('select'), e.currentTarget.blur())} className={`js-s${wave(n.id)} invisible absolute w-[15cqw] -translate-x-1/2 -translate-y-1/2 border bg-black/80 px-[0.7cqw] py-[0.6cqh] text-left`} style={{ left: `${n.x}%`, top: `${n.y}%`, borderColor: sel === n.id ? '#fff' : `${n.color}99`, boxShadow: `0 0 1cqw ${n.color}33` }}>
            <span className="block font-display text-[1.05cqw] uppercase leading-none" style={{ color: n.color }}>
              {n.label}
            </span>
          </button>
        ))}
        <span className="absolute bottom-[2%] left-[1.5%] font-mono text-[0.52cqw] uppercase tracking-[0.15em] text-white/45">Diagrama simplificado basado solo en los cómics · toca cada nodo</span>
      </div>
      <div className="absolute bottom-[11cqh] left-[4cqw] right-[4cqw] flex gap-[1cqw]">
        <Panel19 stage="collapse" className="js-s1 invisible flex-[1.4]" title={node ? node.label : 'Cómo se relacionan'} tag="comic">
          <p className="font-body text-[0.84cqw] leading-snug text-white/88">{node ? node.text : 'Los Beyonders crearon a los Molecule Men como armas. Cuando el multiverso empieza a morir, Doom, Strange y Owen intentan intervenir.'}</p>
        </Panel19>
        <Panel19 stage="collapse" className="js-s3 invisible flex-1" title="No es el MCU" tag="mcu">
          <p className="font-body text-[0.8cqw] leading-snug text-white/85">Este mecanismo es de los cómics. El MCU no ha explicado qué causa sus incursiones.</p>
        </Panel19>
      </div>
    </div>
  )
}

/* ───────────── Escena 16 · Doctor Doom y Doctor Strange ───────────── */

export const RESEARCH_STEPS = 4

export function DoomStrange({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL19.violet, mode: 'cosmic', intensity: 0.14 })
  })
  const files = [
    { p: CAST19.doom, c: DOOM19, t: 'Lidera la investigación y busca una forma de enfrentarse a los Beyonders.' },
    { p: CAST19.strange, c: STRANGE19, t: 'Aporta la magia. Colabora con Doom pese a todo lo que los separa.' },
    { p: CAST19.owen, c: OWEN, t: 'El Molecule Man de Tierra-616: la clave para entender el plan de los Beyonders.' },
  ]
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={RIFT_BG}>
      <Head19 stage="collapse" kicker="Escena 16 · Interfaz de investigación cósmica" title="Doctor Doom y Doctor Strange" tag="comic" className="js-s0 invisible" />
      <div className="js-s0 invisible absolute left-1/2 top-[22cqh] size-[30cqh] -translate-x-1/2 rounded-full border border-[#9A4AFF]/40" style={{ background: 'radial-gradient(circle, rgb(154 74 255 / 0.25), transparent 70%)' }}>
        <svg viewBox="0 0 100 100" className="c17-spin absolute inset-0 h-full w-full" aria-hidden>
          <circle cx="50" cy="50" r="46" fill="none" stroke="#E0C8FF" strokeOpacity="0.4" strokeDasharray="2 5" />
          <circle cx="50" cy="50" r="34" fill="none" stroke={RIFT_RED} strokeOpacity="0.4" strokeDasharray="12 8" />
        </svg>
        <span className="absolute inset-0 grid place-items-center text-center font-hud text-[0.8cqw] font-bold uppercase tracking-[0.2em] text-white">
          Objetivo:
          <br />
          los Beyonders
        </span>
      </div>
      <div className="js-s1 invisible absolute left-[5cqw] right-[5cqw] top-[54cqh] grid grid-cols-3 gap-[1cqw]">
        {files.map((f) => (
          <div key={f.p.id} className="flex gap-[0.8cqw] border bg-black/65 p-[0.7cqw]" style={{ borderColor: `${f.c}66` }}>
            <Face p={f.p} dir={CAST_DIR19} className="h-[13cqh] w-[7cqw] shrink-0" />
            <p className="font-body text-[0.82cqw] leading-snug text-white/88">{f.t}</p>
          </div>
        ))}
      </div>
      <Panel19 stage="collapse" className="js-s2 invisible absolute left-[5cqw] top-[24cqh] w-[26cqw]" title="Rabum Alal" tag="comic">
        <div className="flex items-start gap-[0.8cqw]">
          <DoomMask className="h-[8cqh] w-[4cqw] shrink-0" />
          <p className="font-body text-[0.84cqw] leading-snug text-white/88">En la historia previa al evento, Doom actúa bajo la identidad de Rabum Alal.</p>
        </div>
      </Panel19>
      <Panel19 stage="collapse" className="js-s3 invisible absolute right-[5cqw] top-[24cqh] w-[26cqw]" title="Solo en los cómics" tag="theory">
        <p className="font-body text-[0.82cqw] leading-snug text-white/85">Nada indica que Doom y Strange vayan a colaborar así en las películas.</p>
      </Panel19>
    </div>
  )
}

/* ───────────── Escena 17 · Time Runs Out ───────────── */

export const TIME_STEPS = 5

export function TimeRunsOut({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const model = useMemo(() => createCollapse({ count: 56, seed: 33 }), [])
  useBeats(root, step, ({ tl, q, reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL19.collapse, mode: 'cosmic', intensity: 0.16 })
    if (reached(1))
      tl.add(() => {
        triggerSingle(model)
        sfx19('alarm')
      }, 0.2).add(() => triggerSingle(model), 2.2)
    if (reached(2)) tl.add(() => triggerChain(model, 4), 0.2)
    if (reached(3)) tl.to(model, { dim: 0.5, duration: 3 }, 0)
    if (reached(4)) tl.fromTo(q('.js-out'), { autoAlpha: 0, scale: 1.2 }, { autoAlpha: 1, scale: 1, duration: 1, ease: 'expo.out' }, 0).add(() => sfx19('rift'), 0.2)
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={RIFT_BG}>
      <Head19 stage="collapse" kicker="Escena 17 · Avengers / New Avengers" title="Time Runs Out" tag={['comic', 'sim']} className="js-s0 invisible" />
      <div className="js-s0 invisible absolute bottom-[12cqh] left-[4cqw] right-[30cqw] top-[18cqh]">
        <MultiverseCollapseSimulator model={model} controls={false} className="absolute inset-0" />
        <span className="absolute left-[1%] top-[1%] font-mono text-[0.55cqw] uppercase tracking-[0.15em] text-white/50">Contadores y número de universos: parámetros ilustrativos</span>
      </div>
      <div className="absolute right-[5cqw] top-[18cqh] flex w-[23cqw] flex-col gap-[1cqh]">
        <Panel19 stage="collapse" className="js-s0 invisible" title="Muchos universos" tag="comic">
          <p className="font-body text-[0.82cqw] leading-snug text-white/88">La última etapa de Avengers y New Avengers antes de Secret Wars.</p>
        </Panel19>
        <Panel19 stage="collapse" className="js-s1 invisible" title="Incursiones sucesivas" tag="comic">
          <p className="font-body text-[0.8cqw] leading-snug text-white/85">Entre las realidades afectadas en los cómics: {AFFECTED_REALITIES.join(', ')}.</p>
        </Panel19>
        <Panel19 stage="collapse" className="js-s2 invisible" title="Cada vez menos realidades" tag="sim">
          <p className="font-body text-[0.8cqw] leading-snug text-white/85">La simulación acelera el proceso para que se vea el patrón.</p>
        </Panel19>
        <Panel19 stage="collapse" className="js-s3 invisible" title="Sin alternativas" tag="comic">
          <p className="font-body text-[0.8cqw] leading-snug text-white/85">Ningún plan detiene la cadena. Se acerca la incursión final.</p>
        </Panel19>
      </div>
      <p className="js-out invisible pointer-events-none absolute inset-x-0 top-[44cqh] text-center font-display text-[4.4cqw] uppercase leading-none text-white" style={{ textShadow: `0 0 2cqw ${RIFT_RED}, 0 0 1cqw #000` }}>
        El tiempo se está agotando
      </p>
    </div>
  )
}

/* ───────────── Escena 18 · La última incursión ───────────── */

export const LAST_STEPS = 5

export function LastIncursion({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const inc = useMemo(() => createIncursionCtl({ proximity: 0.15, intensity: 0.3, colorA: EARTH616, colorB: ULTIMATE }), [])
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL19.collapse, mode: 'cosmic', intensity: 0.16 })
    if (reached(1)) {
      deferAtmosphere({ palette: PAL19.collapse, mode: 'cosmic', intensity: 0.3 })
      tl.to(inc, { proximity: 0.6, intensity: 0.7, duration: reduced ? 0.2 : 4 }, 0).to(q('.js-sky'), { autoAlpha: 0.65, duration: 3 }, 0).add(() => sfx19('alarm'), 0.2)
    }
    if (reached(2)) {
      tl.to(inc, { proximity: 0.88, intensity: 1, duration: reduced ? 0.2 : 3 }, 0)
        .fromTo(q('.js-crack'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: reduced ? 0.2 : 1.6, stagger: 0.15 }, 0.2)
        .fromTo(q('.js-cracks'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, 0)
        .add(() => sfx19('rift'), 0.3)
    }
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={{ backgroundColor: VOID19 }}>
      <div className="js-s0 invisible absolute inset-0">
        <IncursionView ctl={inc} className="absolute inset-0" />
      </div>
      <div className="js-sky invisible pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(ellipse at 50% 0%, rgb(255 40 40 / 0.55), transparent 60%), radial-gradient(ellipse at 50% 100%, rgb(154 74 255 / 0.35), transparent 55%)' }} />
      <Cracks className="js-cracks invisible pointer-events-none absolute inset-0 h-full w-full" />
      <Head19 stage="collapse" kicker="Escena 18 · Secret Wars #1 (2015)" title="La última incursión" tag="comic" className="js-s0 invisible" />
      <span className="js-s0 invisible absolute left-[14cqw] top-[72cqh] font-display text-[1.4cqw] uppercase" style={{ color: EARTH616, textShadow: '0 0 1cqw #000' }}>
        Tierra-616 de los cómics
      </span>
      <span className="js-s0 invisible absolute right-[12cqw] top-[72cqh] font-display text-[1.4cqw] uppercase" style={{ color: ULTIMATE, textShadow: '0 0 1cqw #000' }}>
        Tierra-1610 · Ultimate
      </span>
      <Panel19 stage="collapse" className="js-s3 invisible absolute right-[5cqw] top-[16cqh] w-[30cqw]" title="Dos mundos, una sola salida" tag="comic">
        <p className="font-body text-[0.84cqw] leading-snug text-white/90">Los héroes de cada Tierra luchan por la supervivencia de su realidad. Reed prepara una nave; The Maker, el Reed del universo Ultimate, prepara la suya.</p>
      </Panel19>
      <div className="js-s4 invisible absolute bottom-[12cqh] left-1/2 flex -translate-x-1/2 items-center gap-[0.8cqw] border border-white/20 bg-black/70 px-[1cqw] py-[0.6cqh]">
        <OriginTag kind="comic" />
        <span className="font-body text-[0.84cqw] text-white/85">No es un acontecimiento confirmado del cine. Los universos del MCU no cambian.</span>
      </div>
    </div>
  )
}

/* ───────────── Escena 19 · Las naves de supervivencia ───────────── */

export const RAFTS_STEPS = 4

export function LifeRafts({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [sel, setSel] = useState<string>('raft-616')
  const r = RAFTS.find((x) => x.id === sel)!
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL19.collapse, mode: 'cosmic', intensity: 0.14 })
    if (reached(1)) tl.fromTo(q('.js-path'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: reduced ? 0.2 : 2, stagger: 0.4 }, 0)
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={RIFT_BG}>
      <Head19 stage="collapse" kicker="Escena 19 · Secret Wars #1" title="Las naves de supervivencia" tag="comic" sub="Las «life rafts»: naves para que algunos sobrevivan a la destrucción." className="js-s0 invisible" />
      <div className="js-s0 invisible absolute bottom-[12cqh] left-[4cqw] top-[26cqh] w-[46cqw] border border-white/10 bg-black/40">
        <svg viewBox="0 0 100 80" className="absolute inset-0 h-full w-full" aria-hidden>
          <circle cx="40" cy="66" r="16" fill={EARTH616} opacity="0.35" />
          <circle cx="60" cy="66" r="16" fill={ULTIMATE} opacity="0.35" />
          <path d="M50 50 L47 62 L53 70 L49 80" stroke={RIFT_RED} strokeWidth="0.8" fill="none" />
          {RAFTS.map((x) => (
            <path key={x.id} className="js-path" d={x.path} fill="none" stroke={x.color} strokeWidth={sel === x.id ? 0.9 : 0.5} strokeDasharray="1" strokeDashoffset="1" pathLength={1} />
          ))}
        </svg>
        {RAFTS.map((x) => {
          const end = x.id === 'raft-616' ? { l: '80%', t: '18%' } : { l: '88%', t: '40%' }
          return (
            <button key={x.id} type="button" onClick={(e) => (setSel(x.id), see19('s19', x.id), audio.sfx('select'), e.currentTarget.blur())} className="js-s1 invisible absolute -translate-x-1/2 -translate-y-1/2" style={{ left: end.l, top: end.t }}>
              <Raft color={x.color} className="h-[5cqh] w-[6cqw]" style={{ filter: sel === x.id ? `drop-shadow(0 0 0.6cqw ${x.color})` : undefined }} />
            </button>
          )
        })}
        <span className="absolute bottom-[2%] left-[2%] font-mono text-[0.52cqw] uppercase tracking-[0.15em] text-white/45">Trayectorias conceptuales · toca cada nave</span>
      </div>
      <div className="absolute right-[5cqw] top-[26cqh] flex w-[40cqw] flex-col gap-[1cqh]">
        <Panel19 stage="collapse" className="js-s1 invisible" title={r.name} tag="comic" style={{ borderColor: `${r.color}88` }}>
          <ul className="flex flex-col gap-[0.4cqh]">
            {r.facts.map((t) => (
              <li key={t} className="font-body text-[0.82cqw] leading-snug text-white/88">
                · {t}
              </li>
            ))}
          </ul>
        </Panel19>
        <div className="js-s2 invisible flex items-center gap-[0.8cqw] border border-[#E8403A]/50 bg-black/65 p-[0.7cqw]">
          <Face p={CAST19.miles} dir={CAST_DIR19} className="h-[11cqh] w-[6cqw] shrink-0" />
          <p className="font-body text-[0.84cqw] leading-snug text-white/88">{MILES_FACT}</p>
        </div>
        <Panel19 stage="collapse" className="js-s3 invisible" title="Supervivientes de ambas realidades" tag="comic">
          <p className="font-body text-[0.8cqw] leading-snug text-white/85">Hay supervivientes de la Tierra-616 y del universo Ultimate. Volveremos a verlos (escena 28).</p>
        </Panel19>
      </div>
    </div>
  )
}

/* ───────────── Escena 20 · El multiverso desaparece ───────────── */

export const VANISH_STEPS = 6

export function MultiverseVanishes({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const inc = useMemo(() => createIncursionCtl({ proximity: 0.9, intensity: 1, colorA: EARTH616, colorB: ULTIMATE }), [])
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL19.collapse, mode: 'cosmic', intensity: 0.2 })
    if (reached(1)) {
      tl.to(inc, { proximity: 1, collapse: 1, duration: reduced ? 0.2 : 4, ease: 'power2.in' }, 0).add(() => sfx19('rift'), 0.4)
    }
    if (reached(2)) {
      deferAtmosphere({ palette: PAL19.void, mode: 'cosmic', intensity: 0.05 })
      tl.to(q('.js-ui'), { autoAlpha: 0, scale: 0.92, duration: reduced ? 0.2 : 1.6, stagger: 0.15 }, 0).to(q('.js-view'), { autoAlpha: 0.3, duration: 2 }, 0)
    }
    if (reached(3)) {
      deferAtmosphere({ palette: PAL19.void, mode: 'cosmic', intensity: 0 })
      tl.to(q('.js-view'), { autoAlpha: 0, duration: reduced ? 0.2 : 2.5 }, 0).add(() => sfx19('silence'), 0.1)
    }
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden bg-black">
      <div className="js-view absolute inset-0">
        <IncursionView ctl={inc} className="absolute inset-0" />
      </div>
      <div className="js-ui">
        <Head19 stage="collapse" kicker="Escena 20 · Secret Wars #1" title="El multiverso desaparece" tag="comic" />
      </div>
      <div className="js-ui absolute bottom-[12cqh] left-[5cqw] flex gap-[1cqw]">
        <Panel19 stage="collapse" className="w-[30cqw]" title="El desenlace" tag="comic">
          <p className="font-body text-[0.84cqw] leading-snug text-white/88">Las dos Tierras chocan y pierden su estructura. Con ellas desaparece lo que quedaba del multiverso.</p>
        </Panel19>
      </div>
      <div className="js-ui absolute right-[5cqw] top-[6cqh] font-mono text-[0.6cqw] uppercase tracking-[0.2em]" style={{ color: RIFT_VIOLET }}>
        Realidades restantes: 2 → 0 · ilustrativo
      </div>
      <p className="js-s4 invisible absolute inset-x-0 top-[40cqh] text-center font-display text-[3.2cqw] uppercase leading-none text-white/90">Todo lo que conocíamos…</p>
      <p className="js-s5 invisible absolute inset-x-0 top-[50cqh] text-center font-display text-[3.2cqw] uppercase leading-none text-white">Ha dejado de existir.</p>
      <p className="js-s5 invisible absolute inset-x-0 bottom-[12cqh] text-center font-mono text-[0.6cqw] uppercase tracking-[0.2em] text-white/40">Historia de los cómics · los universos del MCU de capítulos anteriores no cambian</p>
    </div>
  )
}
