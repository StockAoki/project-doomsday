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
import { useSteps } from '../../acto-1/c06/useSteps'
import { type Activity, Evaluation } from '../../shared/Evaluation'
import { MultiverseTree } from '../../shared/loki/MultiverseTree'
import { createTreeCtl } from '../../shared/loki/treeModel'
import { ThreatArchive } from '../../shared/multiverse/ThreatArchive'
import { conceptsById } from '../../shared/multiverse/threats'
import { TvaHead } from '../../shared/tva/TvaKit'
import { tvaFile } from '../c08/data08'
import { c10 } from '../c10/data10'
import { ACT2, act2Characters, act2Decisions, act2Scores, act2Variants } from './act2'
import { c11, DP_RED, markOnce11, PAL11, WV_YELLOW } from './data11'
import { DpNote } from './kit11'

/* ═══════════════════════════════════════════════════════════════
   Escenas 27–31 del Capítulo 11: archivo de amenazas, evaluación
   multiversal, evaluación final del Acto II, Acto II completado y
   el futuro de los Avengers (transición al Acto III).
   ═══════════════════════════════════════════════════════════════ */

/* ───────────── Escena 27 · Archivo de amenazas multiversales ───────────── */

const ARCHIVE = conceptsById(['branch', 'prune', 'incursion', 'anchor', 'ripper', 'loom', 'tree'])

export function ThreatArchive11() {
  return (
    <div className="relative h-full w-full overflow-hidden">
      <TvaHead code="Archivo actualizado · Capítulo 11" title="Archivo de amenazas multiversales" color="#FFB43A" />
      <ThreatArchive concepts={ARCHIVE} className="absolute inset-x-[5cqw] top-[20cqh] h-[66cqh]" />
    </div>
  )
}

/* ───────────── Escena 28 · Evaluación multiversal ───────────── */

const EXAM: Activity[] = [
  { kind: 'mc', title: '¿De qué universo es Deadpool?', options: ['Tierra-616', 'Tierra-10005', 'Tierra-838', 'El Vacío'], answer: 1, why: 'Wade Wilson vive en Tierra-10005, la realidad relacionada con las películas de los X-Men de Fox.' },
  {
    kind: 'assign',
    title: '¿Qué Wolverine es?',
    help: 'Toca cada frase para elegir.',
    options: ['Logan (2029)', 'Deadpool & Wolverine'],
    items: [
      { id: 'a', label: 'Muere protegiendo a Laura', answer: 'Logan (2029)' },
      { id: 'b', label: 'Viene de otra realidad', answer: 'Deadpool & Wolverine' },
      { id: 'c', label: 'Era el ser ancla de Tierra-10005, según Paradox', answer: 'Logan (2029)' },
      { id: 'd', label: 'Se siente el peor Wolverine', answer: 'Deadpool & Wolverine' },
    ],
    why: 'El Logan de 2029 murió y era el ser ancla de Tierra-10005. El del traje amarillo es una variante de otra realidad.',
  },
  { kind: 'mc', title: '¿Qué es un ser ancla, según Paradox?', options: ['Alguien fundamental para la estabilidad de su realidad', 'Un agente de la TVA', 'Una máquina que sostiene universos', 'Una variante de Loki'], answer: 0, why: 'Si un ser ancla muere, su realidad se deteriora poco a poco. No conocemos los seres ancla de otras realidades.' },
  { kind: 'mc', title: '¿Qué quiere hacer Paradox?', options: ['Reclutar a Wade para los Avengers', 'Acelerar la destrucción de Tierra-10005 sin autorización', 'Proteger el árbol de Loki', 'Capturar a Cassandra Nova'], answer: 1, why: 'Paradox no quiere esperar: prepara una operación no autorizada con el Time Ripper.' },
  {
    kind: 'order',
    title: 'Ordena la historia del Time Ripper',
    items: [
      { id: 'a', label: 'Tierra-10005 pierde a su ser ancla' },
      { id: 'b', label: 'La realidad empieza a deteriorarse poco a poco' },
      { id: 'c', label: 'Paradox prepara el Time Ripper para acelerarlo' },
      { id: 'd', label: 'Deadpool y Wolverine destruyen la máquina' },
      { id: 'e', label: 'La TVA comprueba que la línea ya no se deteriora' },
    ],
    shuffled: ['c', 'e', 'a', 'd', 'b'],
    why: 'Pérdida del ser ancla → deterioro lento → el Ripper lo acelera → los dos héroes lo destruyen → la línea se preserva.',
  },
  { kind: 'mc', title: '¿Quién es Cassandra Nova?', options: ['La hermana gemela de Charles Xavier, una telépata muy poderosa', 'Una agente de la TVA', 'Una variante de Wanda', 'La creadora del Vacío'], answer: 0, why: 'Cassandra domina el Vacío con su telepatía y su relación con Alioth.' },
  {
    kind: 'assign',
    title: 'La resistencia: ¿quién hace qué?',
    help: 'Toca cada habilidad para elegir a su dueño.',
    options: ['Blade', 'Elektra', 'Gambito', 'Laura'],
    items: [
      { id: 'a', label: 'Caza vampiros', answer: 'Blade' },
      { id: 'b', label: 'Combate con sais', answer: 'Elektra' },
      { id: 'c', label: 'Carga objetos con energía cinética', answer: 'Gambito' },
      { id: 'd', label: 'Garras y regeneración, como Logan', answer: 'Laura' },
    ],
    why: 'Blade caza vampiros, Elektra lucha con sais, Gambito carga objetos con energía y Laura comparte los poderes de Logan.',
  },
  {
    kind: 'assign',
    title: '¿Incursión o pérdida de un ser ancla?',
    help: 'Toca cada frase para elegir.',
    options: ['Incursión', 'Ser ancla'],
    items: [
      { id: 'a', label: 'Dos universos chocan', answer: 'Incursión' },
      { id: 'b', label: 'Una realidad se apaga poco a poco', answer: 'Ser ancla' },
      { id: 'c', label: 'Lo explica Paradox', answer: 'Ser ancla' },
      { id: 'd', label: 'La advertencia de Clea (Capítulo 09)', answer: 'Incursión' },
    ],
    why: 'Una incursión es un choque entre universos. La pérdida de un ser ancla es un deterioro lento de una sola realidad.',
  },
  { kind: 'mc', title: '¿Cómo se salva Tierra-10005?', options: ['Loki la poda', 'Deadpool y Wolverine destruyen juntos el Time Ripper', 'Cassandra apaga la máquina', 'Paradox se arrepiente'], answer: 1, why: 'Juntos completan el circuito, destruyen la máquina y la TVA confirma que la línea está preservada.' },
]

export function VoidExam(props: SceneComponentProps) {
  return <Evaluation {...props} activities={EXAM} scoreId="c11-vacio" kicker="Evaluación multiversal" accent={DP_RED} verdicts={['Perfecto. Superviviente del Vacío.', 'Muy bien. Ni Cassandra te lee la mente.', 'Lo importante es entenderlo: repasa abajo lo que faltó.']} onDone={() => unlockAchievement('superviviente-vacio', { replay: true })} />
}

/* ───────────── Escena 29 · Evaluación final del Acto II ───────────── */

const ACT_EXAM: Activity[] = [
  { kind: 'mc', title: 'WandaVision: ¿qué hace Wanda en Westview?', options: ['Reescribe la realidad del pueblo por su dolor', 'Abre un portal a otro universo', 'Crea una rama temporal', 'Provoca una incursión'], answer: 0, why: 'Westview es una parte de nuestro universo que Wanda reescribió (Capítulo 07).' },
  { kind: 'mc', title: '¿Quién recibe el legado del Capitán América?', options: ['Bucky Barnes', 'Sam Wilson', 'Peter Parker', 'Clint Barton'], answer: 1, why: 'Steve entrega el escudo a Sam Wilson, que acaba asumiendo el papel (Capítulo 07).' },
  { kind: 'mc', title: '¿Qué es una variante?', options: ['Otra versión de la misma persona, de otra línea temporal o universo', 'Un clon de laboratorio', 'Un robot de la TVA', 'Un viajero del tiempo'], answer: 0, why: 'Loki, Sylvie o los tres Peter Parker son variantes (Capítulos 08 y 09).' },
  {
    kind: 'assign',
    title: 'La TVA: ¿evento Nexus o poda?',
    help: 'Toca cada frase para elegir.',
    options: ['Evento Nexus', 'Poda'],
    items: [
      { id: 'a', label: 'Una desviación que crea una rama', answer: 'Evento Nexus' },
      { id: 'b', label: 'La TVA elimina esa rama', answer: 'Poda' },
      { id: 'c', label: 'La fuga del Loki de 2012', answer: 'Evento Nexus' },
      { id: 'd', label: 'Acabar en el Vacío', answer: 'Poda' },
    ],
    why: 'Un evento Nexus crea la rama; la poda es la respuesta de la TVA (Capítulo 08).',
  },
  { kind: 'mc', title: '¿Por qué aparecen tres Spider-Man en No Way Home?', options: ['Un hechizo fallido atrae a personas de otros universos', 'Son clones', 'La TVA los envía', 'Es un sueño de Peter'], answer: 0, why: 'El hechizo de Strange atrae a quienes saben que Peter Parker es Spider-Man… en otros universos (Capítulo 09).' },
  {
    kind: 'assign',
    title: '¿América Chávez o Dreamwalking?',
    help: 'Toca cada frase para elegir.',
    options: ['América Chávez', 'Dreamwalking'],
    items: [
      { id: 'a', label: 'Viaja físicamente entre universos', answer: 'América Chávez' },
      { id: 'b', label: 'La conciencia controla a una variante de uno mismo', answer: 'Dreamwalking' },
      { id: 'c', label: 'Abre portales con forma de estrella', answer: 'América Chávez' },
      { id: 'd', label: 'El cuerpo original no se mueve', answer: 'Dreamwalking' },
    ],
    why: 'América viaja de verdad; en el Dreamwalking solo viaja la conciencia (Capítulo 09).',
  },
  { kind: 'mc', title: '¿Qué es una incursión?', options: ['Un choque entre dos universos que puede destruir uno o ambos', 'Una rama nueva', 'Un viaje en el tiempo', 'Una poda de la TVA'], answer: 0, why: 'Es la amenaza multiversal más grave que hemos visto (Capítulo 09).' },
  { kind: 'mc', title: '¿Cuál era la verdadera función del Telar Temporal?', options: ['Un mecanismo de seguridad que eliminaba las ramas y dejaba solo la Sagrada Línea', 'Un generador de energía', 'Un archivo de recuerdos', 'Una prisión'], answer: 0, why: 'Aquel que Permanece lo diseñó así (Capítulo 10).' },
  { kind: 'mc', title: '¿Qué hace Loki al final de la temporada 2?', options: ['Sostiene él mismo las líneas temporales, que forman un árbol', 'Vuelve a Asgard', 'Se une a Paradox', 'Destruye el Vacío'], answer: 0, why: 'Destruye el Telar y sostiene las ramas desde un trono al final del tiempo (Capítulo 10).' },
  {
    kind: 'assign',
    title: 'Seres ancla y Tierra-10005',
    help: 'Toca cada frase: ¿verdadero o falso?',
    options: ['Verdadero', 'Falso'],
    items: [
      { id: 'a', label: 'El Logan de 2029 era el ser ancla de Tierra-10005, según Paradox', answer: 'Verdadero' },
      { id: 'b', label: 'Tony Stark es un ser ancla confirmado', answer: 'Falso' },
      { id: 'c', label: 'Tierra-10005 se relaciona con las películas de X-Men de Fox', answer: 'Verdadero' },
      { id: 'd', label: 'Cassandra destruye el árbol de Loki', answer: 'Falso' },
    ],
    why: 'Solo sabemos lo que explica Paradox sobre Tierra-10005. No hay más seres ancla confirmados y el árbol de Loki sigue en pie (Capítulo 11).',
  },
]

export function ActTwoExam(props: SceneComponentProps) {
  return <Evaluation {...props} activities={ACT_EXAM} scoreId="c11-acto2" kicker="Evaluación final del Acto II" accent={WV_YELLOW} verdicts={['Perfecto. Dominas la Saga del Multiverso.', 'Muy bien. El multiverso tiene pocos secretos para ti.', 'Lo importante es entenderlo: repasa abajo lo que faltó.']} />
}

/* ───────────── Escena 30 · Acto II completado ───────────── */

export const ACT2_STEPS = 4
export const C11_TOTAL = 31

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

export function ActTwoComplete({ step, active }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const p = useStore(progress)
  const f08 = useStore(tvaFile)
  const s10 = useStore(c10)
  const s11 = useStore(c11)
  useEffect(() => {
    if (!active) return
    if (!progress.get().chapters.c11?.completed) markCompleted('c11', C11_TOTAL)
    markOnce11('actDoneAt')
  }, [active])
  useSteps(root, step, ({ tl, q, reached, instant }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: { primary: '#B8620F', secondary: '#1A0E04', accent: '#FFD84A', glow: '#FF8A00', base: '#070402' }, mode: 'tva', intensity: 0.45, energy: 0.3 })
      tl.fromTo(q('.js-agent'), { autoAlpha: 0, letterSpacing: '0.9em' }, { autoAlpha: 1, letterSpacing: '0.45em', duration: 1.6 }).fromTo(q('.js-done'), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 1.2 }, '<0.6')
    }
    if (reached(1)) tl.to(q('.js-head'), { y: () => -(root.current?.clientHeight ?? 900) * 0.14, scale: 0.7, duration: 1 }).fromTo(q('.js-stat'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.08 }, '<0.4')
    if (reached(2)) {
      tl.add(() => {
        unlockAchievement('guardiana-multiverso')
        if (!instant) audio.sfx('unlock')
      }).fromTo(q('.js-ach'), { autoAlpha: 0, scale: 0.9 }, { autoAlpha: 1, scale: 1, duration: 0.4, stagger: 0.05 })
    }
    if (reached(3)) tl.to(q('.js-stats, .js-achs'), { autoAlpha: 0, duration: 0.8 }).fromTo(q('.js-msg > *'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 1.6, stagger: 0.9 })
  })
  const completed = ACT2.filter((c) => p.chapters[c]?.completed).length
  const scores = act2Scores(p)
  const sum = scores.reduce((s, x) => s + x.score, 0)
  const sumMax = scores.reduce((s, x) => s + x.max, 0)
  const variants = act2Variants(p, s11)
  const achs = earnedAchievements(p)
  const decisions = act2Decisions(f08, s10, s11)
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <div className="js-head absolute inset-x-0 top-[26cqh] text-center">
        <p className="js-agent invisible font-hud text-[1.2cqw] font-bold uppercase text-[#FFB43A]">Agente Fio</p>
        <p className="js-done invisible mt-[1.6cqh] font-display text-[4.8cqw] uppercase leading-none text-white" style={{ textShadow: '0 0 2.4cqw #FF8A00' }}>
          Saga del Multiverso completada
        </p>
      </div>
      <div className="js-stats absolute inset-x-[6cqw] top-[24cqh] grid grid-cols-[1fr_1fr] gap-[2cqw]">
        <div className="grid grid-cols-2 content-start gap-[1cqw]">
          <div className="js-stat invisible">
            <Stat k="Capítulos completados" v={`${completed} / ${ACT2.length}`} sub="Acto II · Saga del Multiverso" />
          </div>
          <div className="js-stat invisible">
            <Stat k="Personajes descubiertos" v={String(act2Characters(p))} sub="Presentados en los capítulos completados" />
          </div>
          <div className="js-stat invisible">
            <Stat k="Variantes identificadas" v={String(variants.total)} sub={`${variants.opened} abiertas por ti en el Capítulo 11 · ${variants.presented} presentadas en capítulos completados`} />
          </div>
          <div className="js-stat invisible">
            <Stat k="Puntuación acumulada" v={scores.length ? `${sum} / ${sumMax}` : '—'} sub={scores.length ? `${scores.length} evaluaciones registradas` : 'Ninguna evaluación registrada'} />
          </div>
          <div className="js-stat invisible relative col-span-2 border border-white/10 bg-black/60 px-[1.2cqw] py-[1.3cqh]">
            <p className="font-hud text-[0.68cqw] font-bold uppercase tracking-[0.25em] text-white/50">Decisiones tomadas</p>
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
                    <span className="block h-full" style={{ width: `${(s.score / Math.max(1, s.max)) * 100}%`, background: '#FFB43A' }} />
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
      {step === 2 && (
        <div className="js-achs absolute inset-x-[6cqw] bottom-[11cqh]">
          <p className="font-hud text-[0.75cqw] font-bold uppercase tracking-[0.35em] text-white/55">Logros obtenidos · {achs.length}</p>
          <div className="mt-[1cqh] flex flex-wrap gap-[0.6cqw]">
            {achs.map((a) => {
              const me = a.id === 'guardiana-multiverso'
              return (
                <span key={a.id} className="js-ach border px-[0.8cqw] py-[0.5cqh] font-hud text-[0.75cqw] font-bold uppercase tracking-[0.12em]" style={{ borderColor: me ? '#FFB43A' : 'rgb(255 255 255 / 0.2)', color: me ? '#FFB43A' : 'rgb(255 255 255 / 0.8)', background: me ? 'rgb(255 180 58 / 0.12)' : 'rgb(0 0 0 / 0.5)' }}>
                  ★ {a.title}
                </span>
              )
            })}
            {!achs.some((a) => a.id === 'guardiana-multiverso') && ACHIEVEMENTS['guardiana-multiverso'] && <span className="font-hud text-[0.8cqw] text-white/40">Desbloqueando…</span>}
          </div>
        </div>
      )}
      <div className="js-msg absolute inset-x-[10cqw] top-[40cqh] text-center">
        <p className="invisible font-regal text-[2.1cqw] italic leading-snug text-white">Mi princesa, ya descubriste que existen infinitas historias y realidades.</p>
        <p className="invisible mt-[2cqh] font-regal text-[2.1cqw] italic leading-snug text-[#FFD27A]">Ahora conoceremos a los héroes que tendrán que protegerlas.</p>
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

/* ───────────── Escena 31 · El futuro de los Avengers ───────────── */

export const FUTURE_STEPS = 5

function ShieldMark() {
  return (
    <svg viewBox="0 0 200 200" className="h-full w-full" aria-hidden>
      <circle className="js-ring" cx="100" cy="100" r="94" fill="none" stroke="#C8D2E0" strokeWidth="10" strokeDasharray="600" />
      <circle className="js-ring" cx="100" cy="100" r="72" fill="none" stroke="#4DA3FF" strokeWidth="10" strokeDasharray="460" />
      <circle className="js-ring" cx="100" cy="100" r="50" fill="none" stroke="#C8D2E0" strokeWidth="10" strokeDasharray="320" />
      <path className="js-star" d="M100 66 L108 92 L136 92 L114 108 L122 134 L100 118 L78 134 L86 108 L64 92 L92 92 Z" fill="#E8EEF6" />
    </svg>
  )
}

export function AvengersFuture({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [ctl] = useState(() => createTreeCtl({ growth: 1, zoom: 20, throne: 1 }))
  useEffect(() => {
    const z = [42, 9, 9, 9, 9][Math.min(step, 4)]
    const tw = gsap.to(ctl, { zoom: z, glow: step >= 2 ? 0.3 : 1, duration: prefersReducedMotion() ? 0.3 : step === 0 ? 5 : 3, ease: 'power2.inOut' })
    return () => {
      tw.kill()
    }
  }, [step, ctl])
  useSteps(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL11.cosmic, mode: 'cosmic', intensity: 0.3 })
      tl.fromTo(q('.js-tree'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.4 }).fromTo(q('.js-many'), { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 1 }, '<1')
    }
    if (reached(1)) tl.to(q('.js-many'), { autoAlpha: 0, duration: 0.4 }).fromTo(q('.js-focus'), { autoAlpha: 0, scale: 2 }, { autoAlpha: 1, scale: 1, duration: 1.2 }, '<0.8')
    if (reached(2)) {
      tl.add(() => setAtmosphere({ palette: PAL11.hero, mode: 'electric', intensity: 0.35 }))
        .fromTo(q('.js-wade'), { autoAlpha: 0, x: 40 }, { autoAlpha: 1, x: 0, duration: 0.4, ease: 'back.out(2)' })
        .fromTo(q('.js-blue'), { autoAlpha: 0 }, { autoAlpha: 1, duration: reduced ? 0.3 : 2.2 }, '+=0.8')
        .to(q('.js-tree, .js-focus'), { autoAlpha: 0.15, duration: 1.4 }, '<')
        .to(q('.js-wade'), { autoAlpha: 0, x: 60, duration: 0.6 }, '<1')
    }
    if (reached(3)) {
      tl.fromTo(q('.js-shield'), { autoAlpha: 0, scale: 0.8 }, { autoAlpha: 1, scale: 1, duration: 0.8 })
        .fromTo(q('.js-ring'), { strokeDashoffset: 600 }, { strokeDashoffset: 0, duration: reduced ? 0.3 : 1.4, stagger: 0.15 }, '<')
        .fromTo(q('.js-star'), { autoAlpha: 0, scale: 0.4, transformOrigin: '50% 50%' }, { autoAlpha: 1, scale: 1, duration: 0.6, ease: 'back.out(2)' })
        .fromTo(q('.js-line'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 1, stagger: 1 })
    }
    if (reached(4)) tl.to(q('.js-line'), { autoAlpha: 0.35, duration: 0.6 }).fromTo(q('.js-next > *'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.5 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <MultiverseTree ctl={ctl} className="js-tree invisible absolute inset-0" />
      <p className="js-many invisible absolute inset-x-0 top-[8cqh] text-center font-display text-[2.6cqw] uppercase text-[#CFF5DA]">Infinitas realidades</p>
      <div className="js-focus invisible pointer-events-none absolute left-1/2 top-[44cqh] size-[22cqh] -translate-x-1/2 -translate-y-1/2 rounded-full border-[0.3cqw] border-[#4DA3FF]" style={{ boxShadow: '0 0 3cqw #4DA3FF' }}>
        <span className="absolute left-1/2 top-full mt-[1cqh] -translate-x-1/2 whitespace-nowrap font-mono text-[0.8cqw] uppercase tracking-[0.3em] text-[#9FC8FF]">Tierra-616 · enfoque conceptual</span>
      </div>
      <div className="js-blue invisible pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(ellipse at 50% 40%, #0e2a5a, #02050c 75%)' }}>
        <div className="absolute inset-0" style={{ backgroundImage: 'linear-gradient(rgb(160 190 230 / 0.06) 1px, transparent 1px), linear-gradient(90deg, rgb(160 190 230 / 0.06) 1px, transparent 1px)', backgroundSize: '3cqw 3cqw' }} />
      </div>
      <DpNote className="js-wade invisible absolute right-[6cqw] top-[64cqh] w-[28cqw]" tilt={-3}>
        ¿Ya me echáis? Vale. Pero volveré. Siempre vuelvo.
      </DpNote>
      <div className="js-shield invisible absolute left-1/2 top-[10cqh] size-[22cqh] -translate-x-1/2">
        <ShieldMark />
      </div>
      <div className="absolute inset-x-0 top-[36cqh] text-center">
        <p className="js-line invisible font-display text-[3cqw] uppercase leading-none text-[#E8EEF6]">El multiverso continúa existiendo.</p>
        <p className="js-line invisible mt-[1.6cqh] font-display text-[3cqw] uppercase leading-none text-[#4DA3FF]" style={{ textShadow: '0 0 1.6cqw #1E6BFF' }}>
          Pero la Tierra necesita nuevos héroes.
        </p>
      </div>
      <div className="js-next pointer-events-none absolute inset-x-0 top-[56cqh] text-center">
        <p className="invisible font-mono text-[1cqw] uppercase tracking-[0.6em] text-[#9FC8FF]">A continuación</p>
        <p className="invisible mt-[1.4cqh] font-display text-[2.4cqw] uppercase leading-none text-[#C8D2E0]">Acto III — La nueva generación de héroes</p>
        <p className="invisible mt-[1cqh] font-display text-[4cqw] uppercase leading-none text-white" style={{ textShadow: '0 0 2cqw #1E6BFF' }}>
          Capítulo 12 — La nueva generación de Avengers
        </p>
      </div>
    </div>
  )
}
