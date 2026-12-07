import { gsap } from 'gsap'
import { useEffect, useRef, useState } from 'react'
import { ACHIEVEMENTS, unlockAchievement } from '../../../engine/achievements'
import { audio } from '../../../engine/audio'
import { markCompleted, progress } from '../../../engine/progress'
import { setPaused } from '../../../engine/settings'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { useStore } from '../../../lib/createStore'
import { Corners } from '../../../scenes/kit/Kit'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { earnedAchievements } from '../../acto-1/c06/story'
import { useBeats } from '../../acto-3/c12/useBeats'
import { c15 } from '../c15/data15'
import { type Activity, Evaluation } from '../../shared/Evaluation'
import { LoreArchive } from '../../shared/heroes/LoreArchive'
import { MultiverseTree } from '../../shared/loki/MultiverseTree'
import { createTreeCtl } from '../../shared/loki/treeModel'
import { REALITY_ARCHIVE } from '../../shared/multiverse/realityData'
import { RealityArchive, RealityMap } from '../../shared/multiverse/RealityArchive'
import { Caveat } from '../../acto-3/c12/kit12'
import { ACT4, act4Characters, act4Realities, act4Scores, act4View } from './act4'
import { ARCHIVE16 } from './content16'
import { addTo16, c16, CAST_DIR16, CREAM, DOOM, FF, markOnce16, ORANGE, PAL16, sfx16, SKY } from './data16'
import { Head16, MetalMask } from './kit16'

/* ═══════════════════════════════════════════════════════════════
   Escenas 30–35 del Capítulo 16: archivo de personajes, archivo de
   realidades (reutilizable en el Capítulo 20), evaluación del
   capítulo, evaluación final del Acto IV, Acto IV completado y
   «Ha llegado Doom» (paso al Acto V sin desarrollarlo).
   ═══════════════════════════════════════════════════════════════ */

/* ───────────── Escena 30 · Archivo de personajes ───────────── */

export const ARCHIVE16_STEPS = 2

export function CharacterArchive16({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const { filesSeen } = useStore(c16)
  useBeats(root, step, ({ reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL16.retro, mode: 'cosmic', intensity: 0.15 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Head16 kicker="Escena 30 · Expedientes de Tierra-828" title="Archivo de personajes" color={SKY} />
      <p className="absolute right-[4cqw] top-[8cqh] font-mono text-[0.6cqw] uppercase tracking-[0.2em] text-white/55">
        {filesSeen.length}/{ARCHIVE16.length} expedientes consultados
      </p>
      <div className="js-s0 invisible absolute bottom-[12cqh] left-[5cqw] right-[4cqw] top-[20cqh]">
        <LoreArchive entries={ARCHIVE16} dir={CAST_DIR16} accent={ORANGE} className="h-full" onOpen={(id) => addTo16('filesSeen', id)} />
      </div>
      <div className="js-s1 invisible absolute bottom-[5cqh] left-[5cqw] w-[24cqw]">
        <p className="font-mono text-[0.52cqw] uppercase leading-relaxed tracking-[0.12em] text-[#FFD8A0]">«En pantalla» = mostrado en la película · «En los cómics» = referencia, no confirmado. Ningún expediente afirma la participación en Doomsday.</p>
      </div>
    </div>
  )
}

/* ───────────── Escena 31 · Archivo de realidades ───────────── */

export const REALITIES16_STEPS = 2

export function RealityFiles({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [ctl] = useState(() => createTreeCtl({ growth: 1, zoom: 30, throne: 1 }))
  const { realitiesSeen } = useStore(c16)
  useBeats(root, step, ({ tl, q, reached }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL16.cosmic, mode: 'cosmic', intensity: 0.25 })
      tl.fromTo(q('.js-tree'), { autoAlpha: 0 }, { autoAlpha: 0.35, duration: 1.4 }, 0)
    }
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <MultiverseTree ctl={ctl} className="js-tree invisible absolute inset-0" />
      <Head16 kicker="Escena 31 · Mapa multiversal actualizado" title="Archivo de realidades" color={FF} />
      <div className="js-s0 invisible absolute bottom-[12cqh] left-[4cqw] right-[4cqw] top-[22cqh]">
        <RealityArchive entries={REALITY_ARCHIVE} seen={realitiesSeen} initial="828" onOpen={(id) => addTo16('realitiesSeen', id)} accent={SKY} className="h-full" />
      </div>
      <p className="js-s1 invisible absolute bottom-[6cqh] left-[4cqw] font-mono text-[0.55cqw] uppercase tracking-[0.15em] text-white/50">Posiciones conceptuales · este archivo se volverá a abrir en el Capítulo 20</p>
    </div>
  )
}

/* ───────────── Escena 32 · Evaluación del capítulo ───────────── */

const EXAM: Activity[] = [
  { kind: 'mc', title: '¿En qué realidad viven los Cuatro Fantásticos de First Steps?', options: ['Tierra-828', 'Tierra-616', 'Tierra-838', 'Tierra-10005'], answer: 0, why: 'Tierra-828: una realidad distinta de Tierra-616.' },
  {
    kind: 'assign',
    title: 'Cada integrante, su habilidad',
    help: 'Toca cada nombre para elegir.',
    options: ['Cuerpo elástico', 'Invisibilidad y campos de fuerza', 'Fuego y vuelo', 'Cuerpo de roca y fuerza'],
    items: [
      { id: 'a', label: 'Reed Richards', answer: 'Cuerpo elástico' },
      { id: 'b', label: 'Sue Storm', answer: 'Invisibilidad y campos de fuerza' },
      { id: 'c', label: 'Johnny Storm', answer: 'Fuego y vuelo' },
      { id: 'd', label: 'Ben Grimm', answer: 'Cuerpo de roca y fuerza' },
    ],
    why: 'Mister Fantastic, Invisible Woman, Human Torch y The Thing.',
  },
  { kind: 'mc', title: '¿Cómo obtuvieron sus poderes?', options: ['Expuestos a radiación cósmica durante una misión espacial', 'Nacieron con el gen X', 'Un suero de supersoldado', 'Un hechizo'], answer: 0, why: 'Fue durante una misión al espacio, años antes de la película.' },
  {
    kind: 'assign',
    title: '¿Galactus o Thanos?',
    help: 'Toca cada frase para elegir.',
    options: ['Galactus', 'Thanos'],
    items: [
      { id: 'a', label: 'Consume mundos para saciar su hambre', answer: 'Galactus' },
      { id: 'b', label: 'Busca las Gemas del Infinito', answer: 'Thanos' },
      { id: 'c', label: 'Un heraldo anuncia su llegada', answer: 'Galactus' },
    ],
    why: 'Galactus no es un conquistador: es una entidad cósmica con hambre.',
  },
  { kind: 'mc', title: '¿Quién es la Silver Surfer de esta película?', options: ['Shalla-Bal', 'Norrin Radd', 'Sue Storm', 'Monica Rambeau'], answer: 0, why: 'Shalla-Bal, de Zenn-La. No es Norrin Radd (cómics y película de 2007).' },
  { kind: 'mc', title: '¿Por qué le interesa Franklin a Galactus?', options: ['Percibe en él un poder extraordinario', 'Quiere convertirlo en su heraldo de inmediato', 'Porque es hijo de Ben', 'No le interesa'], answer: 0, why: 'Galactus percibe un poder extraordinario y propone perdonar a la Tierra a cambio del niño.' },
  {
    kind: 'order',
    title: 'Ordena el plan de Reed',
    items: [
      { id: 'a', label: 'Reed propone una red de puentes de teletransportación' },
      { id: 'b', label: 'Silver Surfer interfiere con las instalaciones' },
      { id: 'c', label: 'Trasladar toda la Tierra deja de ser viable' },
      { id: 'd', label: 'Planean atraer a Galactus hacia el último puente' },
    ],
    shuffled: ['c', 'a', 'd', 'b'],
    why: 'Plan → interferencia → la red falla → el último puente.',
  },
  { kind: 'mc', title: '¿Cómo se salva la Tierra al final?', options: ['Shalla-Bal empuja a Galactus a través del portal y desaparece con él', 'Thor derrota a Galactus', 'Galactus se rinde y se marcha', 'La Tierra se traslada a otro universo'], answer: 0, why: 'Sue lo empuja hacia el puente y Shalla-Bal termina el trabajo. Galactus es apartado; no se afirma que muera.' },
  {
    kind: 'assign',
    title: 'Franklin: ¿película o cómics?',
    help: 'Toca cada frase para elegir.',
    options: ['Confirmado en el MCU', 'Referencia de los cómics'],
    items: [
      { id: 'a', label: 'Devuelve la vida a Sue', answer: 'Confirmado en el MCU' },
      { id: 'b', label: 'Puede crear universos', answer: 'Referencia de los cómics' },
      { id: 'c', label: 'Galactus reconoce su poder', answer: 'Confirmado en el MCU' },
      { id: 'd', label: 'Manipula la realidad', answer: 'Referencia de los cómics' },
    ],
    why: 'Lo de los cómics no está confirmado en las películas.',
  },
  { kind: 'mc', title: '¿Qué ocurre en la escena de mitad de créditos?', options: ['Una figura con capa verde y una máscara metálica aparece junto a Franklin: Doctor Doom', 'Galactus vuelve a la Tierra', 'Kang visita el Edificio Baxter', 'Silver Surfer regresa'], answer: 0, why: 'Cuatro años después, Doctor Doom aparece junto a Franklin. Sin diálogos ni rostro visible.' },
]

export function Exam16(props: SceneComponentProps) {
  return <Evaluation {...props} activities={EXAM} scoreId="c16-ff" kicker="Evaluación · Los Cuatro Fantásticos" accent={ORANGE} verdicts={['Perfecto. Exploradora de Tierra-828.', 'Muy bien. Reed estaría orgulloso.', 'Lo importante es entenderlo: repasa abajo lo que faltó.']} onDone={() => unlockAchievement('exploradora-tierra-828', { replay: true })} />
}

/* ───────────── Escena 33 · Evaluación final del Acto IV ───────────── */

const ACT_EXAM: Activity[] = [
  { kind: 'mc', title: '¿Qué es un mutante?', options: ['Alguien que nace con una mutación que le da capacidades', 'Alguien que recibe un suero', 'Un robot', 'Un hechicero'], answer: 0, why: 'Los mutantes nacen con su mutación (gen X, genética de ficción).' },
  {
    kind: 'assign',
    title: '¿Profesor X o Magneto?',
    help: 'Toca cada idea para elegir.',
    options: ['Profesor X', 'Magneto'],
    items: [
      { id: 'a', label: 'Convivencia con la humanidad', answer: 'Profesor X' },
      { id: 'b', label: 'Controla el magnetismo', answer: 'Magneto' },
      { id: 'c', label: 'Telepatía', answer: 'Profesor X' },
    ],
    why: 'Charles: telepatía y convivencia. Erik: magnetismo y desconfianza.',
  },
  { kind: 'mc', title: '¿Qué hace Cerebro?', options: ['Amplifica la telepatía para localizar personas', 'Fabrica Centinelas', 'Abre portales', 'Viaja en el tiempo'], answer: 0, why: 'Amplifica la telepatía de Charles.' },
  { kind: 'mc', title: '¿Qué son los Centinelas?', options: ['Robots creados para cazar mutantes', 'Mutantes guardianes', 'Agentes de la TVA', 'Los heraldos de Galactus'], answer: 0, why: 'El programa de Bolivar Trask (Days of Future Past).' },
  {
    kind: 'assign',
    title: '¿X-Men o Cuatro Fantásticos?',
    help: 'Toca cada nombre para elegir.',
    options: ['X-Men', 'Cuatro Fantásticos'],
    items: [
      { id: 'a', label: 'Cíclope', answer: 'X-Men' },
      { id: 'b', label: 'Sue Storm', answer: 'Cuatro Fantásticos' },
      { id: 'c', label: 'Nightcrawler', answer: 'X-Men' },
      { id: 'd', label: 'Ben Grimm', answer: 'Cuatro Fantásticos' },
    ],
    why: 'Los X-Men son mutantes; los Cuatro Fantásticos obtuvieron sus poderes en el espacio.',
  },
  { kind: 'mc', title: '¿Dónde está Monica Rambeau?', options: ['Atrapada en una realidad alternativa, donde encuentra a Bestia', 'En Tierra-828', 'En la Watchtower', 'En Zenn-La'], answer: 0, why: 'Escena de mitad de créditos de The Marvels (Capítulo 15).' },
  {
    kind: 'assign',
    title: 'Cada realidad, su gente',
    help: 'Toca cada grupo para elegir su realidad.',
    options: ['Tierra-616', 'Tierra-828', 'Tierra-838', 'Tierra-10005'],
    items: [
      { id: 'a', label: 'Los New Avengers', answer: 'Tierra-616' },
      { id: 'b', label: 'Los Cuatro Fantásticos de First Steps', answer: 'Tierra-828' },
      { id: 'c', label: 'Los Illuminati', answer: 'Tierra-838' },
      { id: 'd', label: 'Deadpool', answer: 'Tierra-10005' },
    ],
    why: 'Cuatro realidades del mapa multiversal.',
  },
  { kind: 'mc', title: '¿Qué es Galactus?', options: ['Una entidad cósmica que consume mundos', 'Un mutante muy poderoso', 'Una variante de Kang', 'Un Centinela gigante'], answer: 0, why: 'Galactus tiene hambre de mundos; Silver Surfer es su heraldo.' },
  { kind: 'mc', title: '¿Qué está confirmado sobre Franklin en el MCU?', options: ['Devuelve la vida a Sue y Galactus reconoce su poder', 'Que creará Battleworld', 'Que es omnipotente', 'Que provocará incursiones'], answer: 0, why: 'Lo demás pertenece a los cómics o son preguntas abiertas.' },
  {
    kind: 'assign',
    title: '¿Conexión confirmada o pendiente?',
    help: 'Toca cada conexión para elegir.',
    options: ['Confirmada', 'Pendiente'],
    items: [
      { id: 'a', label: 'Strange y America viajan a Tierra-838', answer: 'Confirmada' },
      { id: 'b', label: 'Por qué la nave de los 4 llega a Tierra-616', answer: 'Pendiente' },
      { id: 'c', label: 'Monica cruza a otra realidad', answer: 'Confirmada' },
    ],
    why: 'No sabemos todavía cómo ni por qué llega la nave.',
  },
]

export function ActFourExam(props: SceneComponentProps) {
  return <Evaluation {...props} activities={ACT_EXAM} scoreId="c16-acto4" kicker="Evaluación final del Acto IV" accent={SKY} verdicts={['Perfecto. Conoces los universos más allá del principal.', 'Muy bien. El multiverso no tiene secretos para ti.', 'Lo importante es entenderlo: repasa abajo lo que faltó.']} />
}

/* ───────────── Escena 34 · Acto IV completado ───────────── */

export const ACT4_STEPS = 4
export const C16_TOTAL = 35

function Stat({ k, v, sub }: { k: string; v: string; sub?: string }) {
  return (
    <div className="relative rounded-[0.6cqw] border border-white/10 bg-black/60 px-[1.2cqw] py-[1.3cqh]">
      <p className="font-hud text-[0.68cqw] font-bold uppercase tracking-[0.25em] text-white/50">{k}</p>
      <p className="mt-[0.5cqh] font-display text-[2.1cqw] leading-none text-white">{v}</p>
      {sub && <p className="mt-[0.4cqh] font-body text-[0.8cqw] leading-tight text-white/55">{sub}</p>}
      <Corners size="0.5cqw" className="border-white/20" />
    </div>
  )
}

export function ActFourComplete({ step, active }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const p = useStore(progress)
  const s15 = useStore(c15)
  const s16 = useStore(c16)
  useEffect(() => {
    if (!active) return
    if (!progress.get().chapters.c16?.completed) markCompleted('c16', C16_TOTAL)
    markOnce16('doneAt')
    markOnce16('actDoneAt')
  }, [active])
  useBeats(root, step, ({ tl, q, reached, instant }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL16.cosmic, mode: 'cosmic', intensity: 0.45, energy: 0.3 })
      tl.fromTo(q('.js-agent'), { autoAlpha: 0, letterSpacing: '0.9em' }, { autoAlpha: 1, letterSpacing: '0.45em', duration: 1.6 }, 0).fromTo(q('.js-done'), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 1.2 }, 0.6)
    }
    if (reached(1)) tl.to(q('.js-head'), { y: () => -(root.current?.clientHeight ?? 900) * 0.14, scale: 0.7, duration: 1 }, 0).fromTo(q('.js-stat'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.08 }, 0.4)
    if (reached(2)) tl.add(() => {
      unlockAchievement('viajera-entre-universos')
      if (!instant) audio.sfx('unlock')
    }, 0).fromTo(q('.js-ach'), { autoAlpha: 0, scale: 0.9 }, { autoAlpha: 1, scale: 1, duration: 0.4, stagger: 0.05 }, 0)
    if (reached(3)) tl.to(q('.js-stats, .js-achs'), { autoAlpha: 0, duration: 0.8 }, 0).fromTo(q('.js-msg > *'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 1.6, stagger: 0.9 }, 0.6)
  })
  const completed = ACT4.filter((c) => p.chapters[c]?.completed).length
  const scores = act4Scores(p)
  const sum = scores.reduce((s, x) => s + x.score, 0)
  const sumMax = scores.reduce((s, x) => s + x.max, 0)
  const achs = earnedAchievements(p)
  const view = act4View(s15)
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <div className="js-head absolute inset-x-0 top-[26cqh] text-center">
        <p className="js-agent invisible font-hud text-[1.2cqw] font-bold uppercase" style={{ color: SKY }}>
          Agente Fio
        </p>
        <p className="js-done invisible mt-[1.6cqh] font-display text-[4.4cqw] uppercase leading-none text-white" style={{ textShadow: `0 0 2.4cqw ${FF}` }}>
          Exploración multiversal completada
        </p>
      </div>
      <div className="js-stats absolute inset-x-[6cqw] top-[24cqh] grid grid-cols-[1fr_1fr] gap-[2cqw]">
        <div className="grid grid-cols-2 content-start gap-[1cqw]">
          <div className="js-stat invisible">
            <Stat k="Capítulos completados" v={`${completed} / ${ACT4.length}`} sub="Acto IV · Más allá del universo principal" />
          </div>
          <div className="js-stat invisible">
            <Stat k="Personajes descubiertos" v={String(act4Characters(p))} sub="Presentados en los capítulos completados" />
          </div>
          <div className="js-stat invisible">
            <Stat k="Señales de Cerebro" v={String(s15.cerebroFound.length)} sub="Identificadas en el Capítulo 15" />
          </div>
          <div className="js-stat invisible">
            <Stat k="Realidades consultadas" v={String(act4Realities(s15, s16))} sub="Mapas de los capítulos 15 y 16" />
          </div>
          <div className="js-stat invisible">
            <Stat k="Puentes activados" v={`${s16.bridgesOn.length} / 8`} sub="Simulación del Capítulo 16" />
          </div>
          <div className="js-stat invisible">
            <Stat k="Puntuación acumulada" v={scores.length ? `${sum} / ${sumMax}` : '—'} sub={scores.length ? `${scores.length} evaluaciones registradas` : 'Ninguna evaluación registrada'} />
          </div>
          <div className="js-stat invisible relative col-span-2 rounded-[0.6cqw] border border-white/10 bg-black/60 px-[1.2cqw] py-[1.1cqh]">
            <p className="font-hud text-[0.68cqw] font-bold uppercase tracking-[0.25em] text-white/50">Tu reflexión (opinión personal)</p>
            <p className="mt-[0.4cqh] font-body text-[0.95cqw] text-white/85">
              <span className="text-white/55">Charles o Erik (Capítulo 15):</span> {view ?? <i className="text-white/40">sin registrar</i>}
            </p>
          </div>
        </div>
        <div className="js-stat invisible relative rounded-[0.6cqw] border border-white/10 bg-black/60 px-[1.2cqw] py-[1.3cqh]">
          <p className="font-hud text-[0.68cqw] font-bold uppercase tracking-[0.25em] text-white/50">Evaluaciones guardadas</p>
          {scores.length ? (
            <ul className="mt-[1cqh] space-y-[0.7cqh]">
              {scores.map((s) => (
                <li key={s.label} className="flex items-center gap-[1cqw] font-body text-[0.95cqw] text-white/80">
                  <span className="flex-1">{s.label}</span>
                  <span className="h-[0.5cqh] w-[7cqw] bg-white/10">
                    <span className="block h-full" style={{ width: `${(s.score / Math.max(1, s.max)) * 100}%`, background: SKY }} />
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
          <p className="mt-[1.4cqh] font-body text-[0.85cqw] text-white/55">Expedientes de Tierra-828 consultados: {s16.filesSeen.length}/8</p>
        </div>
      </div>
      {(
        <div className="js-achs absolute inset-x-[6cqw] bottom-[11cqh]">
          <p className="js-ach invisible font-hud text-[0.75cqw] font-bold uppercase tracking-[0.35em] text-white/55">Logros obtenidos · {achs.length}</p>
          <div className="mt-[1cqh] flex flex-wrap gap-[0.6cqw]">
            {achs.map((a) => {
              const me = a.id === 'viajera-entre-universos'
              return (
                <span key={a.id} className="js-ach invisible border px-[0.8cqw] py-[0.5cqh] font-hud text-[0.75cqw] font-bold uppercase tracking-[0.12em]" style={{ borderColor: me ? SKY : 'rgb(255 255 255 / 0.2)', color: me ? '#BFE4F0' : 'rgb(255 255 255 / 0.8)', background: me ? 'rgb(126 200 232 / 0.15)' : 'rgb(0 0 0 / 0.5)' }}>
                  ★ {a.title}
                </span>
              )
            })}
            {step >= 2 && !achs.some((a) => a.id === 'viajera-entre-universos') && ACHIEVEMENTS['viajera-entre-universos'] && <span className="font-hud text-[0.8cqw] text-white/40">Desbloqueando…</span>}
          </div>
        </div>
      )}
      <div className="js-msg absolute inset-x-[10cqw] top-[36cqh] text-center">
        <p className="invisible font-regal text-[2cqw] italic leading-snug text-white">Mi princesa, ya conoces a los héroes de diferentes universos.</p>
        <p className="invisible mt-[2cqh] font-regal text-[2cqw] italic leading-snug" style={{ color: CREAM }}>
          Ahora falta descubrir quién podría convertirse en su mayor amenaza.
        </p>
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

/* ───────────── Escena 35 · Ha llegado Doom ───────────── */

export const DOOM_ARRIVES_STEPS = 7

export function DoomHasArrived({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [ctl] = useState(() => createTreeCtl({ growth: 1, zoom: 26, throne: 1 }))
  useEffect(() => {
    const z = step >= 2 ? 40 : 26
    const tw = gsap.to(ctl, { zoom: z, glow: step >= 1 ? 0.4 : 1, duration: prefersReducedMotion() ? 0.3 : 5, ease: 'power2.inOut' })
    return () => {
      tw.kill()
    }
  }, [step, ctl])
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL16.cosmic, mode: 'cosmic', intensity: 0.25 })
      tl.fromTo(q('.js-tree'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.4 }, 0).fromTo(q('.js-map'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.2 }, 0.8)
    }
    if (reached(1)) {
      deferAtmosphere({ palette: PAL16.doom, mode: 'doom', intensity: 0.2 })
      tl.fromTo(q('.js-green'), { autoAlpha: 0 }, { autoAlpha: 1, duration: reduced ? 0.3 : 4 }, 0)
    }
    if (reached(2)) tl.to(q('.js-map, .js-ui'), { autoAlpha: 0, duration: 1.6 }, 0).to(q('.js-tree'), { autoAlpha: 0.15, duration: 2.4 }, 0).fromTo(q('.js-mask'), { autoAlpha: 0, scale: 0.8 }, { autoAlpha: 1, scale: 1, duration: reduced ? 0.3 : 3.4, ease: 'power2.out' }, 1).add(() => sfx16('doom'), 1)
    if (reached(5)) tl.to(q('.js-mask'), { scale: 1.08, duration: 2 }, 0)
    if (reached(6)) tl.to(q('.js-lines, .js-mask'), { autoAlpha: 0.12, duration: 1 }, 0).fromTo(q('.js-next > *'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 1.2, stagger: 0.7 }, 0.6)
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden bg-[#010201]">
      <MultiverseTree ctl={ctl} className="js-tree invisible absolute inset-0" />
      <RealityMap entries={REALITY_ARCHIVE} showLabels={false} className="js-map invisible absolute inset-x-[16cqw] bottom-[14cqh] top-[16cqh]" />
      <div className="js-green invisible pointer-events-none absolute inset-0" style={{ background: `radial-gradient(ellipse at 50% 45%, ${DOOM}33, rgb(2 8 4 / 0.7) 60%, #010201 90%)` }} />
      <p className="js-ui js-s0 invisible absolute inset-x-0 top-[7cqh] text-center font-mono text-[0.85cqw] uppercase tracking-[0.5em] text-[#BFD4FF]">Las realidades conocidas</p>
      <div className="js-mask invisible absolute left-1/2 top-[14cqh] h-[44cqh] w-[16cqw] -translate-x-1/2">
        <div className="c16-float h-full w-full">
          <MetalMask className="h-full w-full" style={{ filter: `drop-shadow(0 0 2cqw ${DOOM})` }} />
        </div>
      </div>
      <div className="js-lines pointer-events-none absolute inset-x-0 top-[62cqh] text-center">
        <p className="js-s3 invisible font-display text-[2.4cqw] uppercase leading-none text-white/70">No es Thanos.</p>
        <p className="js-s4 invisible mt-[1.2cqh] font-display text-[2.4cqw] uppercase leading-none text-white/70">No es Kang.</p>
        <p className="js-s5 invisible mt-[1.6cqh] font-display text-[4cqw] uppercase leading-none text-[#D8E2DC]" style={{ textShadow: `0 0 2.4cqw ${DOOM}` }}>
          Es Doctor Doom.
        </p>
      </div>
      <div className="js-next pointer-events-none absolute inset-x-0 top-[40cqh] text-center">
        <p className="invisible font-mono text-[1cqw] uppercase tracking-[0.6em] text-[#8ABF9A]">A continuación</p>
        <p className="invisible mt-[1.2cqh] font-display text-[3.4cqw] uppercase leading-none text-white">Acto V — La llegada de Doomsday</p>
        <p className="invisible mt-[1.4cqh] font-display text-[2.4cqw] uppercase leading-none" style={{ color: DOOM }}>
          Capítulo 17 — Doctor Doom
        </p>
      </div>
      <div className="js-ui absolute bottom-[5cqh] left-[4cqw] w-[30cqw]">
        <Caveat color={DOOM} className="js-s1 invisible">
          Su origen, sus poderes y Secret Wars llegarán en el Acto V.
        </Caveat>
      </div>
    </div>
  )
}
