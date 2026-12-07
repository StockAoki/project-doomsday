import { gsap } from 'gsap'
import { useEffect, useRef, useState } from 'react'
import { ACHIEVEMENTS, unlockAchievement } from '../../../engine/achievements'
import { setAtmosphere } from '../../../engine/atmosphere'
import { audio } from '../../../engine/audio'
import { markCompleted, progress } from '../../../engine/progress'
import { setPaused } from '../../../engine/settings'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { useStore } from '../../../lib/createStore'
import { Corners } from '../../../scenes/kit/Kit'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { earnedAchievements } from '../../acto-1/c06/story'
import { VideoSlot } from '../../acto-1/c06/kit06'
import { type Activity, Evaluation } from '../../shared/Evaluation'
import { MultiverseTree } from '../../shared/loki/MultiverseTree'
import { createTreeCtl } from '../../shared/loki/treeModel'
import { Source, TvaStamp } from '../../shared/tva/TvaKit'
import { c12 } from '../c12/data12'
import { Caveat, Head12, Panel } from '../c12/kit12'
import { useBeats } from '../c12/useBeats'
import { c13 } from '../c13/data13'
import { ACT3, act3Characters, act3Decisions, act3Scores } from './act3'
import { ACT3_EVENTS } from './content14'
import { c14, FF_BLUE, markOnce14, MEDIA14, NEW_BLUE, NEW_SILVER, PAL14, sfx14, YELLOW } from './data14'
import { FourMark } from './kit14'

/* ═══════════════════════════════════════════════════════════════
   Escenas 25–30 del Capítulo 14: la señal extradimensional (nave con
   el símbolo «4»), el archivo de conexiones del Acto III, las
   evaluaciones, Acto III completado y el paso al Acto IV.
   ═══════════════════════════════════════════════════════════════ */

/* ───────────── Escena 25 · Una señal extradimensional ───────────── */

export const SIGNAL_STEPS = 6

export function ExtradimensionalSignal({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL14.space, mode: 'cosmic', intensity: 0.2 })
    if (reached(1)) tl.add(() => {
      sfx14('alarm')
      markOnce14('shipAt')
    }, 0).fromTo(q('.js-alert'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2, repeat: reduced ? 0 : 3, yoyo: true }, 0).set(q('.js-alert'), { autoAlpha: 1 })
    if (reached(2)) tl.add(() => sfx14('ping'), 0).fromTo(q('.js-reticle'), { autoAlpha: 0, scale: 2 }, { autoAlpha: 1, scale: 1, duration: 0.6 }, 0)
    if (reached(3)) tl.to(q('.js-ship'), { x: () => -(root.current?.clientWidth ?? 1600) * 0.14, y: () => (root.current?.clientHeight ?? 900) * 0.1, duration: reduced ? 0.3 : 3, ease: 'power1.inOut' }, 0)
    if (reached(4)) tl.to(q('.js-space'), { scale: 2.2, duration: reduced ? 0.3 : 2, ease: 'power2.inOut' }, 0).to(q('.js-earth'), { autoAlpha: 0.3, duration: 1 }, 0)
    if (reached(5)) tl.fromTo(q('.js-four'), { autoAlpha: 0, scale: 0.4, rotate: -30 }, { autoAlpha: 1, scale: 1, rotate: 0, duration: reduced ? 0.3 : 1.4, ease: 'back.out(1.6)' }, 0)
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden bg-[#010208]">
      <div className="js-space absolute inset-0 origin-[66%_38%]">
        {Array.from({ length: 80 }, (_, i) => (
          <span key={i} className="absolute size-[0.15cqw] rounded-full bg-white" style={{ left: `${(i * 37) % 100}%`, top: `${(i * 53) % 100}%`, opacity: 0.2 + ((i * 7) % 10) / 15 }} />
        ))}
        <div className="js-earth absolute left-[16cqw] top-[30cqh] size-[56cqh] rounded-full" style={{ background: 'radial-gradient(circle at 35% 30%, #7FC0FF, #1A5AA8 40%, #062040 70%, #01040c)', boxShadow: '0 0 4cqw #3A8BFF66' }} />
        <div className="js-ship absolute left-[64cqw] top-[34cqh]">
          <svg viewBox="0 0 60 30" className="js-s1 invisible h-[3cqh]" aria-hidden>
            <path d="M2 15 L20 6 L54 12 L58 15 L54 18 L20 24 Z" fill="#C8D2E0" />
            <circle cx="40" cy="15" r="3" fill={FF_BLUE} />
          </svg>
          <div className="js-reticle invisible absolute -left-[1.5cqw] -top-[2cqh] size-[6cqw] border-2 border-[#FF5A4A]" style={{ boxShadow: '0 0 1cqw #FF5A4A' }} />
          <FourMark className="js-four invisible absolute -left-[0.6cqw] -top-[1.6cqh] size-[5cqh]" color={FF_BLUE} style={{ filter: `drop-shadow(0 0 0.8cqw ${FF_BLUE})` }} />
        </div>
      </div>
      <Head12 kicker="Escena 25 · Centro de operaciones de la Watchtower" title="Una señal extradimensional" color={NEW_SILVER} />
      <div className="js-alert invisible absolute right-[4cqw] top-[8cqh] border-2 border-[#FF5A4A] bg-black/80 px-[1.2cqw] py-[1cqh] text-right">
        <p className="font-display text-[1.6cqw] uppercase leading-none text-[#FF8A7A]">Objeto no identificado</p>
        <p className="mt-[0.4cqh] font-mono text-[0.75cqw] uppercase tracking-[0.25em] text-white">Procedencia extradimensional</p>
      </div>
      <div className="absolute bottom-[11cqh] left-[4cqw] w-[34cqw] space-y-[0.6cqh]">
        {['1 · Detección de la anomalía', '2 · Seguimiento del objeto', '3 · Aproximación de la nave', '4 · Ampliación de la imagen', '5 · Revelación del símbolo'].map((t, i) => (
          <p key={t} className={`js-s${i + 1} invisible font-mono text-[0.7cqw] uppercase tracking-[0.2em] text-[#9FD0FF]`}>
            {t}
          </p>
        ))}
      </div>
      <div className="js-s5 invisible absolute bottom-[11cqh] right-[4cqw] w-[36cqw] space-y-[1cqh]">
        <Panel className="px-[1.2cqw] py-[1cqh]" color={FF_BLUE}>
          <p className="font-body text-[1.02cqw] leading-snug text-white/90">El símbolo de los Cuatro Fantásticos. No sabemos todavía quién viaja dentro ni por qué llega.</p>
        </Panel>
        <Source kind="film" />
      </div>
      <VideoSlot src={MEDIA14.shipVideo} label="Ver la escena" />
    </div>
  )
}

/* ───────────── Escena 26 · Archivo de conexiones ───────────── */

export const LINKS_STEPS = 2

export function ActThreeConnections({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, undefined, { stagger: 0.08 })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Head12 kicker="Escena 26 · Acto III" title="Archivo de conexiones" color={NEW_SILVER} />
      <div className="absolute inset-x-[5cqw] top-[20cqh] grid grid-cols-4 gap-[1.4cqw]">
        {ACT3_EVENTS.map((e) => (
          <div key={e.id} className="js-s0 invisible relative border-2 border-dashed px-[1cqw] py-[1.6cqh]" style={{ borderColor: `${e.c}88`, background: `${e.c}12` }}>
            <p className="font-mono text-[0.6cqw] uppercase tracking-[0.25em]" style={{ color: e.c }}>
              {e.ch}
            </p>
            <p className="mt-[0.6cqh] font-hud text-[1.1cqw] font-bold uppercase leading-tight tracking-[0.04em] text-white">{e.t}</p>
          </div>
        ))}
      </div>
      <div className="js-s1 invisible absolute inset-x-[10cqw] top-[66cqh]">
        <Caveat color={YELLOW}>Son acontecimientos y misterios independientes. No afirmamos que todos formen parte de un mismo plan de Doctor Doom.</Caveat>
      </div>
    </div>
  )
}

/* ───────────── Escena 27 · Evaluación del capítulo ───────────── */

const EXAM: Activity[] = [
  {
    kind: 'assign',
    title: '¿Forma parte de los Thunderbolts?',
    help: 'Toca cada nombre para elegir.',
    options: ['Sí', 'No'],
    items: [
      { id: 'a', label: 'Yelena Belova', answer: 'Sí' },
      { id: 'b', label: 'Ghost', answer: 'Sí' },
      { id: 'c', label: 'Valentina', answer: 'No' },
      { id: 'd', label: 'Bob Reynolds', answer: 'Sí' },
    ],
    why: 'Yelena, Bucky, Red Guardian, U.S. Agent, Ghost y Bob forman el grupo. Valentina es quien los manipula y después los presenta.',
  },
  {
    kind: 'assign',
    title: '¿Qué aporta cada uno?',
    help: 'Toca cada habilidad para elegir.',
    options: ['Yelena', 'Ghost', 'Bucky', 'John Walker'],
    items: [
      { id: 'a', label: 'Intangibilidad', answer: 'Ghost' },
      { id: 'b', label: 'Brazo de vibranium', answer: 'Bucky' },
      { id: 'c', label: 'Espionaje y entrenamiento de Black Widow', answer: 'Yelena' },
      { id: 'd', label: 'Supersoldado con escudo', answer: 'John Walker' },
    ],
    why: 'Cada integrante aporta algo distinto; juntos consiguen lo que ninguno lograría por separado.',
  },
  { kind: 'mc', title: '¿Qué buscaba el Proyecto Sentry?', options: ['Crear a alguien con capacidades extraordinarias', 'Viajar en el tiempo', 'Encontrar vibranium', 'Controlar el multiverso'], answer: 0, why: 'Bob fue sujeto del proyecto; Valentina quería usar sus poderes para reforzar su posición.' },
  {
    kind: 'assign',
    title: 'Bob, Sentry o The Void',
    help: 'Toca cada frase para elegir.',
    options: ['Bob', 'Sentry', 'The Void'],
    items: [
      { id: 'a', label: 'Una persona que se siente sola y sin rumbo', answer: 'Bob' },
      { id: 'b', label: 'Luz dorada, vuelo y fuerza extraordinaria', answer: 'Sentry' },
      { id: 'c', label: 'Una oscuridad que cubre Nueva York', answer: 'The Void' },
    ],
    why: 'Son tres facetas del mismo individuo, no tres personas distintas ni variantes de otros universos.',
  },
  { kind: 'mc', title: '¿Cómo se contiene la amenaza de The Void?', options: ['El equipo acompaña a Bob y no lo deja solo', 'Lo derrotan a golpes', 'La TVA lo poda', 'Valentina lo apaga'], answer: 0, why: 'Yelena y los demás entran en la oscuridad y permanecen a su lado: no es una victoria física.' },
  {
    kind: 'assign',
    title: '¿Qué «Vacío» es?',
    help: 'Toca cada frase para elegir.',
    options: ['The Void', 'El Vacío (TVA)'],
    items: [
      { id: 'a', label: 'Cubre Nueva York de sombras', answer: 'The Void' },
      { id: 'b', label: 'Está al final del tiempo', answer: 'El Vacío (TVA)' },
      { id: 'c', label: 'Allí viven Alioth y Cassandra Nova', answer: 'El Vacío (TVA)' },
      { id: 'd', label: 'Nace de la faceta oscura de Bob', answer: 'The Void' },
    ],
    why: 'Comparten nombre, pero son conceptos distintos: uno es la oscuridad de Bob y el otro, el desierto al final del tiempo de Loki y Deadpool & Wolverine.',
  },
  { kind: 'mc', title: '¿Quién NO forma parte de los New Avengers?', options: ['Taskmaster', 'Yelena', 'Bucky', 'Ghost'], answer: 0, why: 'Taskmaster muere al comienzo de la historia y no forma parte de la formación final.' },
  { kind: 'mc', title: '¿Qué hace Valentina al final?', options: ['Presenta al grupo ante la prensa como los nuevos Avengers', 'Se une al equipo como heroína', 'Se entrega a la justicia', 'Disuelve al equipo'], answer: 0, why: 'Aprovecha la situación en su propio beneficio; no se presenta como una figura redimida.' },
  { kind: 'mc', title: '¿Por qué es importante la nave extradimensional?', options: ['Llega a Tierra-616 con el símbolo de los Cuatro Fantásticos', 'Es la nave de Kang', 'Trae a Doctor Doom', 'Es una nave de Talokan'], answer: 0, why: 'Muestra el símbolo «4». No sabemos todavía quién viaja dentro ni por qué.' },
]

export function Exam14(props: SceneComponentProps) {
  return <Evaluation {...props} activities={EXAM} scoreId="c14-thunderbolts" kicker="Evaluación · Los nuevos Avengers" accent={YELLOW} verdicts={['Perfecto. Miembro honoraria de los Nuevos Avengers.', 'Muy bien. Valentina no podría engañarte.', 'Lo importante es entenderlo: repasa abajo lo que faltó.']} onDone={() => unlockAchievement('miembro-nuevos-avengers', { replay: true })} />
}

/* ───────────── Escena 28 · Evaluación final del Acto III ───────────── */

const ACT_EXAM: Activity[] = [
  { kind: 'mc', title: '¿De dónde vienen los poderes de Shang-Chi en la película?', options: ['Hereda los diez anillos de su padre, Wenwu', 'De una Gema del Infinito', 'Del suero del supersoldado', 'De la hierba en forma de corazón'], answer: 0, why: 'Antes de morir, Wenwu le entrega los diez anillos (Capítulo 12).' },
  { kind: 'mc', title: '¿Qué sabemos de la señal de los diez anillos?', options: ['Que existe, pero no adónde va ni quién la recibe', 'Que la envía Doctor Doom', 'Que llama a Kang', 'Que viene de Talokan'], answer: 0, why: 'Es un misterio abierto; no afirmamos su destino.' },
  { kind: 'mc', title: '¿Quién es Love?', options: ['La hija de Gorr, que Thor cuida como padre adoptivo', 'La hija de Jane', 'Una variante de Thor', 'Una Dora Milaje'], answer: 0, why: 'Gorr usó su deseo para recuperarla y Thor la cuida (Capítulo 12).' },
  { kind: 'mc', title: '¿Dónde estaba desterrado Kang?', options: ['En el reino cuántico', 'En Talokan', 'En el Vacío', 'En Wakanda'], answer: 0, why: 'Kang el Conquistador estaba exiliado en el reino cuántico (Quantumania).' },
  { kind: 'mc', title: '¿Qué hace especial a Sam Wilson como Capitán América?', options: ['Su liderazgo y su humanidad, sin suero', 'El suero del supersoldado', 'Un martillo encantado', 'Los diez anillos'], answer: 0, why: 'Sam no tiene el suero; su valor está en quién es.' },
  {
    kind: 'order',
    title: 'Ordena la transformación de Ross',
    items: [
      { id: 'a', label: 'Problemas de corazón' },
      { id: 'b', label: 'Tratamientos de Sterns' },
      { id: 'c', label: 'Red Hulk' },
      { id: 'd', label: 'Sam apela a su humanidad' },
    ],
    shuffled: ['c', 'a', 'd', 'b'],
    why: 'Su condición médica → los tratamientos de Sterns → la transformación → Sam llega a su parte humana.',
  },
  {
    kind: 'assign',
    title: '¿Vibranium o adamantium?',
    help: 'Toca cada frase para elegir.',
    options: ['Vibranium', 'Adamantium'],
    items: [
      { id: 'a', label: 'Wakanda y Talokan', answer: 'Vibranium' },
      { id: 'b', label: 'La Isla Celestial', answer: 'Adamantium' },
    ],
    why: 'El vibranium está en Wakanda y bajo el océano; el adamantium se relaciona con la Isla Celestial.',
  },
  { kind: 'mc', title: '¿Cómo se convierte Shuri en Black Panther?', options: ['Sintetiza la hierba en forma de corazón', 'Hereda el traje de T’Challa sin más', 'Gracias a Namor', 'Con un anillo'], answer: 0, why: 'Usa su ciencia para recrear la hierba (Capítulo 13).' },
  {
    kind: 'assign',
    title: 'Dos reinos',
    help: 'Toca cada personaje para elegir.',
    options: ['Wakanda', 'Talokan'],
    items: [
      { id: 'a', label: 'Namor', answer: 'Talokan' },
      { id: 'b', label: 'Okoye', answer: 'Wakanda' },
      { id: 'c', label: 'Namora', answer: 'Talokan' },
      { id: 'd', label: 'M’Baku', answer: 'Wakanda' },
    ],
    why: 'Namor y Namora son de Talokan; Okoye y M’Baku, de Wakanda.',
  },
  { kind: 'mc', title: '¿Qué son Bob, Sentry y The Void?', options: ['Tres facetas de la misma persona', 'Tres variantes de otros universos', 'Tres hermanos', 'Tres agentes de la TVA'], answer: 0, why: 'Son facetas de Robert Reynolds (Capítulo 14).' },
  { kind: 'mc', title: '¿Quiénes son los New Avengers?', options: ['El grupo de Yelena que Valentina presenta a la prensa', 'El equipo de Sam Wilson', 'Los Avengers de 2012', 'Los Guardianes de la Galaxia'], answer: 0, why: 'Yelena, Bucky, Red Guardian, U.S. Agent, Ghost y Bob. El equipo de Sam es otro proyecto.' },
]

export function ActThreeExam(props: SceneComponentProps) {
  return <Evaluation {...props} activities={ACT_EXAM} scoreId="c14-acto3" kicker="Evaluación final del Acto III" accent={NEW_BLUE} verdicts={['Perfecto. Conoces a la nueva generación de héroes.', 'Muy bien. Tierra-616 está en buenas manos.', 'Lo importante es entenderlo: repasa abajo lo que faltó.']} />
}

/* ───────────── Escena 29 · Acto III completado ───────────── */

export const ACT3_STEPS = 4
export const C14_TOTAL = 30

function Stat({ k, v, sub }: { k: string; v: string; sub?: string }) {
  return (
    <div className="relative border border-white/10 bg-black/60 px-[1.2cqw] py-[1.3cqh]">
      <p className="font-hud text-[0.68cqw] font-bold uppercase tracking-[0.25em] text-white/50">{k}</p>
      <p className="mt-[0.5cqh] font-display text-[2.1cqw] leading-none text-white">{v}</p>
      {sub && <p className="mt-[0.4cqh] font-body text-[0.8cqw] leading-tight text-white/55">{sub}</p>}
      <Corners size="0.5cqw" className="border-white/20" />
    </div>
  )
}

export function ActThreeComplete({ step, active }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const p = useStore(progress)
  const s12 = useStore(c12)
  const s13 = useStore(c13)
  const s14 = useStore(c14)
  useEffect(() => {
    if (!active) return
    if (!progress.get().chapters.c14?.completed) markCompleted('c14', C14_TOTAL)
    markOnce14('actDoneAt')
  }, [active])
  useBeats(root, step, ({ tl, q, reached, instant }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL14.newAv, mode: 'electric', intensity: 0.45, energy: 0.3 })
      tl.fromTo(q('.js-agent'), { autoAlpha: 0, letterSpacing: '0.9em' }, { autoAlpha: 1, letterSpacing: '0.45em', duration: 1.6 }, 0).fromTo(q('.js-done'), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 1.2 }, 0.6)
    }
    if (reached(1)) tl.to(q('.js-head'), { y: () => -(root.current?.clientHeight ?? 900) * 0.14, scale: 0.7, duration: 1 }, 0).fromTo(q('.js-stat'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.08 }, 0.4)
    if (reached(2)) tl.add(() => {
      unlockAchievement('defensora-tierra-616')
      if (!instant) audio.sfx('unlock')
    }, 0).fromTo(q('.js-ach'), { autoAlpha: 0, scale: 0.9 }, { autoAlpha: 1, scale: 1, duration: 0.4, stagger: 0.05 }, 0)
    if (reached(3)) tl.to(q('.js-stats, .js-achs'), { autoAlpha: 0, duration: 0.8 }, 0).fromTo(q('.js-msg > *'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 1.6, stagger: 0.9 }, 0.6)
  })
  const completed = ACT3.filter((c) => p.chapters[c]?.completed).length
  const scores = act3Scores(p)
  const sum = scores.reduce((s, x) => s + x.score, 0)
  const sumMax = scores.reduce((s, x) => s + x.max, 0)
  const achs = earnedAchievements(p)
  const decisions = act3Decisions(s12, s13, s14)
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <div className="js-head absolute inset-x-0 top-[26cqh] text-center">
        <p className="js-agent invisible font-hud text-[1.2cqw] font-bold uppercase text-[#9FC8FF]">Agente Fio</p>
        <p className="js-done invisible mt-[1.6cqh] font-display text-[4.4cqw] uppercase leading-none text-white" style={{ textShadow: `0 0 2.4cqw ${NEW_BLUE}` }}>
          La nueva generación de héroes completada
        </p>
      </div>
      <div className="js-stats absolute inset-x-[6cqw] top-[24cqh] grid grid-cols-[1fr_1fr] gap-[2cqw]">
        <div className="grid grid-cols-2 content-start gap-[1cqw]">
          <div className="js-stat invisible">
            <Stat k="Capítulos completados" v={`${completed} / ${ACT3.length}`} sub="Acto III · La nueva generación de héroes" />
          </div>
          <div className="js-stat invisible">
            <Stat k="Personajes descubiertos" v={String(act3Characters(p))} sub="Presentados en los capítulos completados" />
          </div>
          <div className="js-stat invisible">
            <Stat k="Expedientes de reclutamiento" v={`${s12.files.length} / 9`} sub="Capítulo 12" />
          </div>
          <div className="js-stat invisible">
            <Stat k="Puntuación acumulada" v={scores.length ? `${sum} / ${sumMax}` : '—'} sub={scores.length ? `${scores.length} evaluaciones registradas` : 'Ninguna evaluación registrada'} />
          </div>
          <div className="js-stat invisible relative col-span-2 border border-white/10 bg-black/60 px-[1.2cqw] py-[1.3cqh]">
            <p className="font-hud text-[0.68cqw] font-bold uppercase tracking-[0.25em] text-white/50">Tus reflexiones (opiniones personales)</p>
            <ul className="mt-[0.6cqh] space-y-[0.4cqh] font-body text-[0.95cqw] text-white/85">
              {decisions.map((d) => (
                <li key={d.k}>
                  <span className="text-white/55">{d.k}:</span> {d.v ?? <i className="text-white/40">sin registrar</i>}
                </li>
              ))}
            </ul>
            <Corners size="0.5cqw" className="border-white/20" />
          </div>
        </div>
        <div className="js-stat invisible relative border border-white/10 bg-black/60 px-[1.2cqw] py-[1.3cqh]">
          <p className="font-hud text-[0.68cqw] font-bold uppercase tracking-[0.25em] text-white/50">Evaluaciones guardadas</p>
          {scores.length ? (
            <ul className="mt-[1cqh] space-y-[0.7cqh]">
              {scores.map((s) => (
                <li key={s.label} className="flex items-center gap-[1cqw] font-body text-[0.95cqw] text-white/80">
                  <span className="flex-1">{s.label}</span>
                  <span className="h-[0.5cqh] w-[7cqw] bg-white/10">
                    <span className="block h-full" style={{ width: `${(s.score / Math.max(1, s.max)) * 100}%`, background: NEW_BLUE }} />
                  </span>
                  <span className="w-[4cqw] text-right font-hud font-bold text-white">
                    {s.score}/{s.max}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-[1cqh] font-body text-[1cqw] text-white/60">Todavía no hay resultados guardados.</p>
          )}
          <Corners size="0.5cqw" className="border-white/20" />
        </div>
      </div>
      {step >= 2 && (
        <div className="js-achs absolute inset-x-[6cqw] bottom-[11cqh]">
          <p className="font-hud text-[0.75cqw] font-bold uppercase tracking-[0.35em] text-white/55">Logros obtenidos · {achs.length}</p>
          <div className="mt-[1cqh] flex flex-wrap gap-[0.6cqw]">
            {achs.map((a) => {
              const me = a.id === 'defensora-tierra-616'
              return (
                <span key={a.id} className="js-ach border px-[0.8cqw] py-[0.5cqh] font-hud text-[0.75cqw] font-bold uppercase tracking-[0.12em]" style={{ borderColor: me ? NEW_BLUE : 'rgb(255 255 255 / 0.2)', color: me ? '#9FC8FF' : 'rgb(255 255 255 / 0.8)', background: me ? 'rgb(77 139 255 / 0.15)' : 'rgb(0 0 0 / 0.5)' }}>
                  ★ {a.title}
                </span>
              )
            })}
            {!achs.some((a) => a.id === 'defensora-tierra-616') && ACHIEVEMENTS['defensora-tierra-616'] && <span className="font-hud text-[0.8cqw] text-white/40">Desbloqueando…</span>}
          </div>
        </div>
      )}
      <div className="js-msg absolute inset-x-[10cqw] top-[38cqh] text-center">
        <p className="invisible font-regal text-[2cqw] italic leading-snug text-white">Mi princesa, ya conoces a los héroes que protegen nuestro universo.</p>
        <p className="invisible mt-[2cqh] font-regal text-[2cqw] italic leading-snug text-[#9FC8FF]">Pero ellos no serán los únicos protagonistas de esta historia.</p>
        <div className="invisible mt-[5cqh] flex items-center justify-center gap-[2cqw]">
          <button type="button" onClick={(e) => (setPaused(true), e.currentTarget.blur())} className="border-2 border-white/50 px-[1.4cqw] py-[0.8cqh] font-hud text-[0.85cqw] font-bold uppercase tracking-[0.3em] text-white hover:bg-white/10">
            Tomar un descanso
          </button>
          <button type="button" onClick={(e) => (e.currentTarget.blur(), window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' })))} className="border-2 border-white/25 px-[1.4cqw] py-[0.8cqh] font-hud text-[0.85cqw] font-bold uppercase tracking-[0.3em] text-white/75 hover:bg-white/10">
            Volver al menú
          </button>
          <span className="font-hud text-[0.8cqw] font-bold uppercase tracking-[0.3em] text-white/40">Espacio · seguir</span>
        </div>
      </div>
    </div>
  )
}

/* ───────────── Escena 30 · Más allá de Tierra-616 ───────────── */

export const BEYOND_STEPS = 5

export function BeyondEarth616({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [ctl] = useState(() => createTreeCtl({ growth: 1, zoom: 9, throne: 1 }))
  useEffect(() => {
    const z = [9, 34, 34, 34, 34][Math.min(step, 4)]
    const tw = gsap.to(ctl, { zoom: z, duration: prefersReducedMotion() ? 0.3 : 5, ease: 'power2.inOut' })
    return () => {
      tw.kill()
    }
  }, [step, ctl])
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) {
      setAtmosphere({ palette: PAL14.cosmic, mode: 'cosmic', intensity: 0.3 })
      tl.fromTo(q('.js-tree'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.4 }, 0)
    }
    if (reached(1)) tl.fromTo(q('.js-four'), { autoAlpha: 0, scale: 0.6 }, { autoAlpha: 0.9, scale: 1, duration: 1 }, 0.6)
    if (reached(2)) tl.to(q('.js-four'), { autoAlpha: 0.15, duration: 0.6 }, 0)
    if (reached(3)) tl.to(q('.js-file'), { autoAlpha: 0.2, duration: 0.6 }, 0).fromTo(q('.js-x'), { autoAlpha: 0, scale: 0.4 }, { autoAlpha: 1, scale: 1, duration: reduced ? 0.3 : 2 }, 0.2).fromTo(q('.js-line'), { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.9 }, 1)
    if (reached(4)) tl.to(q('.js-line, .js-x'), { autoAlpha: 0.25, duration: 0.6 }, 0).fromTo(q('.js-next > *'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.5 }, 0.4)
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <MultiverseTree ctl={ctl} className="js-tree invisible absolute inset-0" />
      <p className="js-s0 invisible absolute inset-x-0 top-[8cqh] text-center font-mono text-[0.9cqw] uppercase tracking-[0.5em] text-[#CFF5DA]">Alejándonos de Tierra-616</p>
      <FourMark className="js-four invisible absolute right-[8cqw] top-[18cqh] size-[16cqh]" color={FF_BLUE} style={{ filter: `drop-shadow(0 0 1cqw ${FF_BLUE})` }} />
      <div className="js-file js-s2 invisible absolute left-[6cqw] top-[22cqh] w-[30cqw]">
        <Panel className="px-[1.4cqw] py-[1.4cqh]" color="#FFC72C">
          <p className="font-mono text-[0.62cqw] uppercase tracking-[0.3em] text-[#FFD84A]">Expediente recuperado · Capítulo 11</p>
          <p className="mt-[0.6cqh] font-display text-[2.2cqw] uppercase leading-none text-white">Tierra-10005</p>
          <p className="mt-[1cqh] font-body text-[1cqw] leading-snug text-white/85">La realidad de Deadpool y de los X-Men de las películas de Fox. Allí, los mutantes forman parte de la historia del mundo.</p>
          <TvaStamp color="#FFC72C" rotate={-3} className="mt-[1cqh]">
            Preservada
          </TvaStamp>
        </Panel>
      </div>
      <svg viewBox="0 0 100 100" className="js-x invisible pointer-events-none absolute left-1/2 top-[20cqh] size-[30cqh] -translate-x-1/2" aria-hidden style={{ filter: 'drop-shadow(0 0 1.6cqw #FFD84A)' }}>
        <path d="M18 14 L82 86 M82 14 L18 86" stroke="#FFE8A0" strokeWidth="9" strokeLinecap="round" />
      </svg>
      <div className="pointer-events-none absolute inset-x-0 top-[54cqh] text-center">
        <p className="js-line invisible font-display text-[3cqw] uppercase leading-none text-[#E8EEF6]">En otros universos…</p>
        <p className="js-line invisible mt-[1.4cqh] font-display text-[3cqw] uppercase leading-none text-[#FFD84A]">existen héroes con historias muy diferentes.</p>
      </div>
      <div className="js-next pointer-events-none absolute inset-x-0 top-[72cqh] text-center">
        <p className="invisible font-mono text-[1cqw] uppercase tracking-[0.6em] text-[#9FC8FF]">A continuación</p>
        <p className="invisible mt-[1cqh] font-display text-[2.2cqw] uppercase leading-none text-[#C8D2E0]">Acto IV — Más allá del universo principal</p>
        <p className="invisible mt-[0.8cqh] font-display text-[3.4cqw] uppercase leading-none text-white">Capítulo 15 — El universo de los X-Men</p>
      </div>
    </div>
  )
}
