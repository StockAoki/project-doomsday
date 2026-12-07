import { useMemo, useRef, useState } from 'react'
import { ACTS } from '../../../data/acts'
import { nav } from '../../../engine/navigation'
import { progress } from '../../../engine/progress'
import { asset, hasAsset } from '../../../lib/asset'
import { useStore } from '../../../lib/createStore'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { useBeats } from '../../acto-3/c12/useBeats'
import { DoomsdayCommandCenter } from '../../shared/doomsday/DoomsdayCommandCenter'
import { Emblem } from '../../shared/doomsday/Emblem'
import { EMBLEMS, OPENING_EMBLEMS } from '../../shared/doomsday/emblems'
import { CHAPTER_TITLE, chapterTag } from '../../shared/doomsday/rosterView'
import { chapterStats } from '../../shared/doomsday/stats'
import { MultiverseTree } from '../../shared/loki/MultiverseTree'
import { createTreeCtl } from '../../shared/loki/treeModel'
import { ACT_SUMMARY, PLACE_KIND, PLACE_MARKERS, PLACES } from './content20'
import { DOOM20, FINAL_BG, MEDIA20, PAL20, see20, sfx20, SILVER20 } from './data20'
import { Head20, Panel20, Scan20 } from './kit20'

/* ═════════════ Escena 1 · Informe final ═════════════ */

export const BRIEF_STEPS = 6

export function FinalBriefing({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const video = hasAsset(MEDIA20.opening)
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL20.final, mode: 'doom', intensity: 0.04 })
    if (reached(1)) {
      tl.fromTo(q('.js-emb'), { autoAlpha: 0, scale: reduced ? 1 : 0.4, filter: 'blur(8px)' }, { autoAlpha: 1, scale: 1, filter: 'blur(0px)', duration: reduced ? 0.2 : 0.7, stagger: reduced ? 0.05 : 0.28, ease: 'power3.out' }, 0)
        .to(q('.js-emb'), { autoAlpha: 0.35, duration: 0.8 }, '+=0.4')
        .add(() => deferAtmosphere({ palette: PAL20.final, mode: 'doom', intensity: 0.1 }), 0)
    }
    if (reached(5)) {
      tl.add(() => sfx20('access'), 0).to(q('.js-emb'), { autoAlpha: 0.9, duration: 0.8 }, 0).fromTo(q('.js-ok'), { scaleX: 0 }, { scaleX: 1, duration: 0.9, ease: 'power2.out' }, 0.2)
    }
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden bg-black">
      {video && <video src={asset(MEDIA20.opening)} className="absolute inset-0 h-full w-full object-cover opacity-30" autoPlay muted loop playsInline />}
      <Scan20 className="opacity-60" />
      <p className="js-s0 invisible absolute left-[5cqw] top-[5cqh] font-mono text-[0.66cqw] uppercase tracking-[0.4em] text-[#7FD8A6]">Transmisión segura · Capítulo 20 · Escena 1</p>
      <div className="absolute inset-x-[6cqw] top-[16cqh] flex justify-between">
        {OPENING_EMBLEMS.map((id) => (
          <div key={id} className="js-emb invisible flex w-[7cqw] flex-col items-center gap-[0.6cqh]">
            <Emblem id={id} className="size-[5.2cqw]" />
            <span className="text-center font-mono text-[0.48cqw] uppercase tracking-[0.12em] text-white/55">{EMBLEMS[id].label}</span>
          </div>
        ))}
      </div>
      <div className="absolute inset-x-0 top-[40cqh] flex flex-col items-center gap-[1.6cqh] text-center">
        <p className="js-s2 invisible font-display text-[4.4cqw] uppercase leading-none tracking-[0.12em] text-white" style={{ textShadow: `0 0 2cqw ${DOOM20}88` }}>
          Proyecto Doomsday
        </p>
        <p className="js-s3 invisible font-hud text-[2cqw] font-bold uppercase tracking-[0.6em]" style={{ color: SILVER20 }}>
          Agente Fio
        </p>
        <p className="js-s4 invisible font-mono text-[1.2cqw] uppercase tracking-[0.8em] text-[#7FD8A6]">Fase final</p>
        <div className="js-s5 invisible mt-[2cqh] flex flex-col items-center">
          <span className="border-2 px-[2cqw] py-[0.8cqh] font-hud text-[1.4cqw] font-bold uppercase tracking-[0.5em] text-[#050805]" style={{ background: DOOM20, borderColor: DOOM20, boxShadow: `0 0 2.4cqw ${DOOM20}` }}>
            Acceso autorizado
          </span>
          <span className="js-ok mt-[1cqh] block h-[0.25cqh] w-[24cqw] origin-left" style={{ background: `linear-gradient(90deg, transparent, ${DOOM20}, transparent)` }} />
        </div>
      </div>
      <p className="js-s5 invisible absolute bottom-[11cqh] inset-x-0 text-center font-mono text-[0.55cqw] uppercase tracking-[0.2em] text-white/35">Composición original de la presentación · preparada para música y fragmentos oficiales autorizados</p>
    </div>
  )
}

/* ═════════════ Escena 2 · Todo comenzó con Iron Man ═════════════ */

export const RETRO_STEPS = 2

export function Retrospective({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const p = useStore(progress)
  const st = chapterStats(p)
  const [sel, setSel] = useState<string>(ACTS[0].id)
  useBeats(root, step, ({ reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL20.final, mode: 'doom', intensity: 0.12 })
  })
  const act = ACTS.find((a) => a.id === sel)!
  const sum = ACT_SUMMARY[act.id]
  const ast = st.acts.find((a) => a.id === act.id)!
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={FINAL_BG}>
      <Head20 kicker="Escena 2 · Retrospectiva de la misión" title="Todo comenzó con Iron Man" sub="Cinco actos, diecinueve capítulos recorridos y este informe final. Toca cada acto para recordar lo esencial." className="js-s0 invisible" />
      <div className="js-s0 invisible absolute inset-x-[5cqw] top-[24cqh] grid grid-cols-5 gap-[0.8cqw]">
        {ACTS.map((a) => {
          const s = st.acts.find((x) => x.id === a.id)!
          const c = ACT_SUMMARY[a.id].color
          const on = a.id === sel
          return (
            <button
              key={a.id}
              type="button"
              onClick={(e) => {
                setSel(a.id)
                see20('acts', a.id)
                e.currentTarget.blur()
              }}
              className="relative flex h-[22cqh] flex-col justify-between border bg-black/65 px-[0.9cqw] py-[1cqh] text-left transition-transform"
              style={{ borderColor: on ? c : 'rgb(255 255 255 / 0.12)', boxShadow: on ? `0 0 1.6cqw ${c}55` : undefined, transform: on ? 'translateY(-0.6cqh)' : undefined }}
            >
              <span className="font-display text-[3cqw] leading-none" style={{ color: c }}>
                {a.numeral}
              </span>
              <span className="font-hud text-[0.9cqw] font-bold uppercase leading-tight tracking-[0.06em] text-white">{a.title}</span>
              <span className="flex gap-[0.3cqw]">
                {ACT_SUMMARY[a.id].emblems.slice(0, 4).map((id) => (
                  <Emblem key={id} id={id} className="size-[1.6cqw]" glow={false} />
                ))}
              </span>
              <span className="block h-[0.5cqh] w-full bg-white/10">
                <span className="block h-full" style={{ width: `${(s.done / s.total) * 100}%`, background: c }} />
              </span>
              <span className="font-mono text-[0.55cqw] uppercase tracking-[0.12em] text-white/55">
                {s.done} / {s.total} capítulos completados
              </span>
            </button>
          )
        })}
      </div>
      <Panel20 className="js-s0 invisible absolute left-[5cqw] right-[5cqw] top-[50cqh]" title={`Acto ${act.numeral} · ${act.title}`} color={sum.color} tag="mcu">
        <p className="font-body text-[1.05cqw] leading-snug text-white/88">{sum.summary}</p>
        <div className="mt-[1cqh] flex flex-wrap gap-[0.5cqw]">
          {act.chapters.map((c) => {
            const done = p.chapters[c.id]?.completed
            return (
              <span key={c.id} className="border px-[0.5cqw] py-[0.2cqh] font-mono text-[0.58cqw] uppercase tracking-[0.08em]" style={{ borderColor: done ? `${sum.color}99` : 'rgb(255 255 255 / 0.15)', color: done ? '#fff' : 'rgb(255 255 255 / 0.5)' }}>
                {done ? '✓' : '·'} {chapterTag(c.id)} · {c.title}
              </span>
            )
          })}
        </div>
        <p className="mt-[0.8cqh] font-mono text-[0.55cqw] uppercase tracking-[0.12em] text-white/45">
          Progreso real del acto: {ast.done} de {ast.total} capítulos
        </p>
      </Panel20>
      <div className="js-s1 invisible absolute bottom-[12cqh] left-[5cqw] right-[5cqw] flex items-center gap-[1.2cqw]">
        <span className="font-hud text-[0.8cqw] font-bold uppercase tracking-[0.25em] text-white/70">Progreso de Fio</span>
        <span className="relative block h-[0.8cqh] flex-1 bg-white/10">
          <span className="absolute inset-y-0 left-0" style={{ width: `${st.ratio * 100}%`, background: `linear-gradient(90deg, #E8523A, #FF8A2A, #4A9AE8, #FFD23A, ${DOOM20})` }} />
        </span>
        <span className="font-display text-[1.4cqw] text-white">
          {st.completed} / {st.total}
        </span>
        <span className="font-mono text-[0.58cqw] uppercase tracking-[0.12em] text-white/50">capítulos completados (datos guardados)</span>
      </div>
    </div>
  )
}

/* ═════════════ Escena 3 · La situación actual del multiverso ═════════════ */

export const NOW_STEPS = 2

export function MultiverseNow({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const tree = useMemo(() => createTreeCtl({ growth: 1, zoom: 20, glow: 0.9, throne: 0.6, danger: 0.1 }), [])
  const [sel, setSel] = useState<number | null>(null)
  useBeats(root, step, ({ reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL20.final, mode: 'tva', intensity: 0.1 })
  })
  const p = sel !== null ? PLACES[sel] : null
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden bg-[#010403]">
      <div className="absolute inset-y-0 left-0 w-[58cqw]">
        <MultiverseTree ctl={tree} interactive markers={PLACE_MARKERS} selected={sel} onSelect={(i) => (setSel(i), see20('places', PLACES[i].id))} className="absolute inset-0" />
      </div>
      <Head20 kicker="Escena 3 · Exploración final del multiverso" title="La situación actual del multiverso" tag="concept" className="js-s0 invisible" />
      <div className="js-s0 invisible absolute left-[5cqw] top-[17cqh] flex max-w-[50cqw] flex-wrap gap-[0.4cqw]">
        {PLACES.map((pl, i) => (
          <button
            key={pl.id}
            type="button"
            onClick={(e) => {
              setSel(i)
              see20('places', pl.id)
              e.currentTarget.blur()
            }}
            className="border bg-black/70 px-[0.6cqw] py-[0.3cqh] font-hud text-[0.66cqw] font-bold uppercase tracking-[0.06em] text-white"
            style={{ borderColor: sel === i ? pl.color : 'rgb(255 255 255 / 0.15)', borderStyle: pl.kind === 'universe' ? 'solid' : 'dashed' }}
          >
            {pl.label}
          </button>
        ))}
      </div>
      <div className="absolute right-[4cqw] top-[6cqh] w-[36cqw]">
        {p ? (
          <Panel20 key={p.id} className="js-s0" title={p.label} color={p.color} tag={p.kind === 'universe' ? 'mcu' : 'concept'}>
            <p className="font-mono text-[0.58cqw] uppercase tracking-[0.14em]" style={{ color: p.color }}>
              {PLACE_KIND[p.kind]}
            </p>
            <p className="mt-[0.8cqh] font-hud text-[0.66cqw] font-bold uppercase tracking-[0.14em] text-white/50">Personajes</p>
            <p className="font-body text-[0.82cqw] leading-snug text-white/85">{p.characters.join(' · ')}</p>
            <p className="mt-[0.7cqh] font-hud text-[0.66cqw] font-bold uppercase tracking-[0.14em] text-white/50">Acontecimientos</p>
            <ul className="list-disc pl-[1cqw] font-body text-[0.8cqw] leading-snug text-white/80">
              {p.events.map((e) => (
                <li key={e}>{e}</li>
              ))}
            </ul>
            {p.links.length > 0 && (
              <>
                <p className="mt-[0.7cqh] font-hud text-[0.66cqw] font-bold uppercase tracking-[0.14em] text-white/50">Conexiones conocidas</p>
                <ul className="font-body text-[0.78cqw] leading-snug text-white/75">
                  {p.links.map((l) => (
                    <li key={l}>— {l}</li>
                  ))}
                </ul>
              </>
            )}
            {p.note && <p className="mt-[0.7cqh] border-l-[0.2cqw] border-[#F2B53A] pl-[0.6cqw] font-body text-[0.76cqw] text-[#F2D27A]">{p.note}</p>}
            <p className="mt-[0.7cqh] font-mono text-[0.55cqw] uppercase tracking-[0.12em] text-white/45">
              {chapterTag(p.chapter)} · {CHAPTER_TITLE(p.chapter)}
            </p>
          </Panel20>
        ) : (
          <Panel20 className="js-s0 invisible" title="Ubicaciones conceptuales">
            <p className="font-body text-[0.9cqw] leading-snug text-white/75">Toca una rama del árbol o un nombre para explorar cada ubicación. Borde continuo: universo o realidad. Borde discontinuo: organización o espacio que no es un universo convencional.</p>
          </Panel20>
        )}
      </div>
      <p className="js-s1 invisible absolute bottom-[11cqh] left-[5cqw] max-w-[50cqw] border-l-[0.2cqw] border-[#F2B53A] bg-black/70 px-[0.8cqw] py-[0.5cqh] font-body text-[0.8cqw] leading-snug text-white/80">
        La disposición del árbol es una representación de la presentación, no una cartografía oficial. La realidad de Monica Rambeau no se identifica con Tierra-10005.
      </p>
    </div>
  )
}

/* ═════════════ Escena 4 · Centro de operaciones ═════════════ */

export const COMMAND_STEPS = 1

export function CommandCenter({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL20.final, mode: 'doom', intensity: 0.08 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={FINAL_BG}>
      <Scan20 />
      <Head20 kicker="Escena 4 · DoomsdayCommandCenter" title="Centro de operaciones" className="js-s0 invisible" />
      <DoomsdayCommandCenter className="js-s0 invisible absolute bottom-[12cqh] left-[5cqw] right-[5cqw] top-[15cqh]" onModule={(m) => (see20('modules', m), sfx20('module'))} onEvaluate={() => nav.goToScene(23)} />
    </div>
  )
}
