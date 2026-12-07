import { useEffect, useMemo, useRef } from 'react'
import { unlockAchievement } from '../../../engine/achievements'
import { markCompleted, progress } from '../../../engine/progress'
import { useStore } from '../../../lib/createStore'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { CAST } from '../../acto-3/c12/data12'
import { Face, ShieldIcon } from '../../acto-3/c12/kit12'
import { useBeats } from '../../acto-3/c12/useBeats'
import { DoomFigure } from '../../shared/doom/DoomFigure'
import { OriginTag } from '../../shared/doom/OriginTag'
import { CompareBoard } from '../../shared/heroes/CompareBoard'
import { MultiverseTree } from '../../shared/loki/MultiverseTree'
import { createTreeCtl } from '../../shared/loki/treeModel'
import { createCollapse, triggerChain } from '../../shared/multiverse/collapseModel'
import { MultiverseCollapseSimulator } from '../../shared/multiverse/MultiverseCollapseSimulator'
import { TvaStamp } from '../../shared/tva/TvaKit'
import { type Activity, Evaluation } from '../../shared/Evaluation'
import { END_LINES, LEGACY, LEGACY_ROWS } from './content18'
import { c18, CAP_BLUE, markOnce18, PAL18, SAM_BLUE, sfx18, TEMPORAL, WARM } from './data18'
import { Head18 } from './kit18'

/* ═══════════════════════════════════════════════════════════════
   Escenas 19–21 del Capítulo 18: dos generaciones del Capitán
   América (CompareBoard; expedientes preparados para c20), la
   evaluación temporal y el final de los universos (MultiverseTree +
   MultiverseCollapseSimulator) que prepara el Capítulo 19 — Secret
   Wars, sin desarrollar sus acontecimientos.
   ═══════════════════════════════════════════════════════════════ */

export const C18_TOTAL = 21

/* ───────────── Escena 19 · Dos generaciones del Capitán América ───────────── */

export const LEGACY18_STEPS = 4

export function TwoCaptains({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const { legacyFilesAt } = useStore(c18)
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL18.battle, mode: 'cosmic', intensity: 0.14 })
      tl.fromTo(q('.js-shield'), { autoAlpha: 0, scale: 0.7 }, { autoAlpha: 1, scale: 1, duration: reduced ? 0.3 : 1.2 }, 0.2)
    }
    if (reached(3)) tl.add(() => markOnce18('legacyFilesAt'), 0)
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden bg-[#03050c]">
      <Head18 kicker="Escena 19 · Legado" title="Dos generaciones del Capitán América" tag="mcu" tone="cool" />
      <div className="absolute left-[5cqw] top-[21cqh] flex w-[22cqw] flex-col items-center gap-[1.4cqh]">
        <div className="flex items-end gap-[1cqw]">
          <Face p={CAST.steve} className="h-[20cqh] w-[9.5cqw]" style={{ boxShadow: `0 0 1.6cqw ${CAP_BLUE}66` }} />
          <Face p={CAST.sam} className="h-[20cqh] w-[9.5cqw]" style={{ boxShadow: `0 0 1.6cqw ${SAM_BLUE}66` }} />
        </div>
        <ShieldIcon className="js-shield invisible h-[16cqh] w-[9cqw]" />
        <p className="js-s2 invisible text-center font-regal text-[1.5cqw] font-bold uppercase leading-tight" style={{ color: WARM }}>
          Dos etapas de un mismo legado
        </p>
        <div className="js-s2 invisible">
          <OriginTag kind="interp" />
        </div>
      </div>
      <CompareBoard className="js-s1 invisible absolute bottom-[22cqh] left-[30cqw] right-[5cqw] top-[21cqh]" items={LEGACY} rows={LEGACY_ROWS} cols={2} accent="#8FB8FF" />
      <div className="js-s3 invisible absolute bottom-[12cqh] left-[30cqw] right-[5cqw] flex items-center gap-[1.2cqw] border border-white/15 bg-black/65 px-[1cqw] py-[0.8cqh]">
        <p className="flex-1 font-body text-[0.86cqw] leading-snug text-white/85">No se afirma que Steve vaya a recuperar el escudo de Sam ni que haya un conflicto entre ambos.</p>
        <TvaStamp color="#8FB8FF" rotate={-2}>
          {legacyFilesAt ? 'Expedientes listos · capítulo final' : 'Guardando…'}
        </TvaStamp>
      </div>
    </div>
  )
}

/* ───────────── Escena 20 · Evaluación temporal ───────────── */

const EXAM: Activity[] = [
  {
    kind: 'mc',
    title: '¿Cuál fue la última misión de Steve en Endgame?',
    options: ['Devolver las Gemas del Infinito (y Mjolnir) a los momentos de donde se tomaron', 'Destruir las Gemas del Infinito', 'Buscar a Loki en 2012', 'Llevar el escudo a Wakanda'],
    answer: 0,
    why: 'Steve viaja para devolver cada gema al momento exacto en que se tomó; también lleva Mjolnir.',
  },
  {
    kind: 'assign',
    title: 'Relaciona cada gema con su destino',
    help: 'Toca cada gema para cambiar su destino.',
    options: ['2012 · Nueva York', '2013 · Asgard', '2014 · Morag', '2014 · Vormir', '1970 · Lehigh'],
    items: [
      { id: 'mente', label: 'Gema de la Mente', answer: '2012 · Nueva York', gem: 'mente' },
      { id: 'tiempo', label: 'Gema del Tiempo', answer: '2012 · Nueva York', gem: 'tiempo' },
      { id: 'realidad', label: 'Gema de la Realidad', answer: '2013 · Asgard', gem: 'realidad' },
      { id: 'poder', label: 'Gema del Poder', answer: '2014 · Morag', gem: 'poder' },
      { id: 'alma', label: 'Gema del Alma', answer: '2014 · Vormir', gem: 'alma' },
      { id: 'espacio', label: 'Gema del Espacio', answer: '1970 · Lehigh', gem: 'espacio' },
    ],
    why: 'Mente y Tiempo: Nueva York 2012. Realidad (y Mjolnir): Asgard 2013. Poder: Morag 2014. Alma: Vormir 2014. Espacio: Campamento Lehigh 1970.',
  },
  {
    kind: 'mc',
    title: '¿Qué decide Steve al final de Endgame?',
    options: ['Quedarse en el pasado para vivir su vida con Peggy', 'Volver a la TVA', 'Quedarse en Asgard', 'Seguir siendo el Capitán América para siempre'],
    answer: 0,
    why: 'Por primera vez, Steve elige su propia vida: se queda con Peggy.',
  },
  {
    kind: 'mc',
    title: '¿A quién transmite el legado del Capitán América?',
    options: ['Sam Wilson', 'Bucky Barnes', 'Bruce Banner', 'John Walker'],
    answer: 0,
    why: 'Steve entrega el escudo a Sam, que termina aceptando la responsabilidad en The Falcon and the Winter Soldier.',
  },
  {
    kind: 'assign',
    title: '¿Quién propuso cada explicación?',
    help: 'Toca cada afirmación para asignarla.',
    options: ['Directores', 'Guionistas'],
    items: [
      { id: 'rama', label: 'Steve crea una realidad ramificada', answer: 'Directores' },
      { id: 'nueva', label: 'Quedarse no crea una línea temporal nueva', answer: 'Guionistas' },
      { id: 'dos', label: 'Desde el 48 hay dos Steve Rogers en la misma historia', answer: 'Guionistas' },
      { id: 'vuelta', label: 'Cómo vuelve al banco es «una historia para otro momento»', answer: 'Directores' },
    ],
    why: 'Joe Russo (directores) habló de una realidad ramificada; Markus y McFeely (guionistas) defendieron la misma línea temporal. No son dos hechos confirmados a la vez.',
  },
  {
    kind: 'mc',
    title: '¿Qué confirma el avance «Steve Rogers Will Return»?',
    options: ['Que Steve Rogers regresará en Avengers: Doomsday', 'El nombre y los poderes del bebé', 'Que Steve recuperará el escudo', 'Que Steve provocó las incursiones'],
    answer: 0,
    why: 'El avance muestra a Steve en una casa con un bebé y su traje, y anuncia su regreso. No revela nada más sobre el bebé.',
  },
  {
    kind: 'mc',
    title: 'Según Disney, ¿quién llega cuando Steve y Peggy tenían su final feliz?',
    options: ['Loki', 'Doctor Doom', 'Kang', 'Mobius'],
    answer: 0,
    why: 'El material adicional de Endgame: Encore mostró lo rápido que cambian las cosas cuando Loki «llamó a la puerta».',
  },
  {
    kind: 'mc',
    title: '¿Qué observa la TVA en el adelanto de Encore?',
    options: ['El colapso del multiverso por una cadena de incursiones simultáneas', 'El nacimiento de una nueva Sagrada Línea Temporal', 'A Steve viajando a 1945', 'La destrucción confirmada de Tierra-616'],
    answer: 0,
    why: 'Mobius, Casey y OB observan el colapso del multiverso. Joe Russo habló de miles de universos que terminan en segundos.',
  },
  {
    kind: 'assign',
    title: 'Confirmado o teoría',
    help: 'Toca cada afirmación para clasificarla.',
    options: ['Confirmado', 'Teoría'],
    items: [
      { id: 'bruce', label: 'Doom recoge a Bruce Banner', answer: 'Confirmado' },
      { id: 'gamma', label: 'Doom necesita la radiación gamma de Bruce', answer: 'Teoría' },
      { id: 'loki', label: 'Loki aparece con Steve y Peggy en Encore', answer: 'Confirmado' },
      { id: 'culpa', label: 'Steve provocó el colapso del multiverso', answer: 'Teoría' },
      { id: 'tva', label: 'Mobius, Casey y OB observan incursiones', answer: 'Confirmado' },
      { id: 'bebe', label: 'El bebé será un héroe concreto de los cómics', answer: 'Teoría' },
    ],
    why: 'Lo confirmado procede de Disney (29/09/2026) y del avance oficial. Lo demás son teorías sin fuente oficial.',
  },
  {
    kind: 'mc',
    title: '¿Por qué una ramificación no equivale necesariamente a una incursión?',
    options: ['Porque una rama es una nueva línea temporal; una incursión es la colisión de dos universos', 'Porque las ramas solo existen en los cómics', 'Porque las incursiones solo afectan a la TVA', 'Porque una rama siempre destruye el universo principal'],
    answer: 0,
    why: 'Viajar al pasado, crear una rama y provocar una incursión son conceptos diferentes (Capítulos 06, 08 y 09).',
  },
]

export function Exam18(props: SceneComponentProps) {
  return (
    <Evaluation
      {...props}
      activities={EXAM}
      scoreId="c18-legado"
      kicker="Evaluación temporal · El regreso de Steve Rogers"
      accent="#8FB8FF"
      verdicts={['Perfecto. Guardiana del legado del Capitán América.', 'Muy bien. El escudo está en buenas manos.', 'Lo importante es separar hechos y teorías: repasa abajo lo que faltó.']}
      onDone={() => unlockAchievement('guardiana-legado-capitan-america', { replay: true })}
    />
  )
}

/* ───────────── Escena 21 · El final de los universos ───────────── */

export const END18_STEPS = 8

const SHARDS = [
  [12, 20, 3, 18],
  [84, 16, 4, -22],
  [70, 64, 2.6, 40],
  [22, 70, 3.4, -12],
  [48, 12, 2.2, 60],
  [90, 52, 2.8, -40],
  [6, 46, 2.4, 25],
]

export function EndOfUniverses({ step, active }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const tree = useMemo(() => createTreeCtl({ growth: 1, zoom: 26, throne: 1, glow: 1, danger: 0.4 }), [])
  const model = useMemo(() => createCollapse({ count: 46, seed: 21 }), [])
  useEffect(() => {
    if (!active) return
    if (!progress.get().chapters.c18?.completed) markCompleted('c18', C18_TOTAL)
    markOnce18('doneAt')
  }, [active])
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL18.incursion, mode: 'tva', intensity: 0.2 })
      tl.fromTo(q('.js-tree'), { autoAlpha: 0 }, { autoAlpha: 1, duration: reduced ? 0.3 : 2 }, 0).to(tree, { danger: 0.9, duration: reduced ? 0.2 : 4 }, 0)
    }
    if (reached(1)) {
      tl.fromTo(q('.js-net'), { autoAlpha: 0 }, { autoAlpha: 0.9, duration: 1 }, 0).add(() => {
        triggerChain(model, 4)
        sfx18('alert')
      }, 0.3)
    }
    if (reached(2)) {
      deferAtmosphere({ palette: PAL18.void, mode: 'cosmic', intensity: 0.12 })
      tl.to(model, { dim: 0.75, duration: reduced ? 0.2 : 5 }, 0)
        .to(tree, { glow: 0.2, duration: reduced ? 0.2 : 5 }, 0)
        .to(q('.js-tree'), { autoAlpha: 0.35, duration: reduced ? 0.2 : 5 }, 0)
        .fromTo(q('.js-shard'), { autoAlpha: 0, scale: 0.4 }, { autoAlpha: 0.8, scale: 1, duration: 1.4, stagger: 0.2 }, 0.5)
        .add(() => sfx18('collapse'), 0.2)
      if (!reduced) tl.to(q('.js-shard'), { y: '-=14', rotate: '+=12', duration: 6, ease: 'sine.inOut' }, 1)
    }
    if (reached(3)) tl.to(q('.js-net, .js-tree'), { autoAlpha: 0.12, duration: 1.6 }, 0)
    if (reached(4)) {
      deferAtmosphere({ palette: PAL18.void, mode: 'doom', intensity: 0.14 })
      tl.to(q('.js-q'), { autoAlpha: 0, duration: 0.8 }, 0).fromTo(q('.js-doom'), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: reduced ? 0.3 : 3, ease: 'power2.out' }, 0.4).add(() => sfx18('doom'), 0.6)
    }
    if (reached(5)) tl.to(q('.js-doom'), { autoAlpha: 0.25, duration: 1.4 }, 0)
    if (reached(7)) tl.to(q('.js-lines, .js-shards, .js-doom, .js-doomtag'), { autoAlpha: 0, duration: 1 }, 0).fromTo(q('.js-next > *'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 1.2, stagger: 0.6 }, 0.6)
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden bg-[#010103]">
      <div className="js-tree invisible absolute inset-0">
        <MultiverseTree ctl={tree} className="absolute inset-0" />
      </div>
      <div className="js-net invisible absolute inset-[8%_4%_14%_4%]">
        <MultiverseCollapseSimulator model={model} controls={false} className="absolute inset-0" />
      </div>
      <div className="js-shards pointer-events-none absolute inset-0">
        {SHARDS.map(([x, y, s, r]) => (
          <svg key={`${x}-${y}`} viewBox="0 0 40 40" className="js-shard invisible absolute" style={{ left: `${x}cqw`, top: `${y}cqh`, width: `${s}cqw`, height: `${s}cqw`, rotate: `${r}deg` }} aria-hidden>
            <path d="M4 30 L18 4 L36 14 L28 36 Z" fill="#1a1a2a" stroke="#9A9AC8" strokeOpacity="0.6" />
            <path d="M18 4 L22 22 L28 36 M22 22 L4 30" stroke="#9A9AC8" strokeOpacity="0.35" fill="none" />
          </svg>
        ))}
      </div>
      <p className="js-q js-s3 invisible pointer-events-none absolute inset-x-[8cqw] top-[40cqh] text-center font-display text-[3.4cqw] uppercase leading-tight text-white" style={{ textShadow: '0 0 2cqw #000' }}>
        {END_LINES[0]}
      </p>
      <div className="js-doom invisible pointer-events-none absolute left-1/2 top-[14cqh] h-[56cqh] w-[14cqw] -translate-x-1/2">
        <DoomFigure className="h-full w-full" cape={['#F2F2EE', '#8A9098', '#E8E8E2', '#6A7078']} glow="#E8E8F2" style={{ filter: 'drop-shadow(0 0 2cqw rgb(232 232 242 / 0.35))' }} />
      </div>
      <div className="js-doomtag js-s4 invisible absolute bottom-[12cqh] left-1/2 flex -translate-x-1/2 flex-col items-center gap-[0.5cqh]">
        <OriginTag kind="comic" />
        <p className="font-mono text-[0.6cqw] uppercase tracking-[0.15em] text-white/60">Referencia a los cómics · no es un diseño confirmado para Avengers: Doomsday</p>
      </div>
      <div className="js-lines pointer-events-none absolute inset-x-0 top-[72cqh] text-center">
        <p className="js-s5 invisible font-display text-[2.2cqw] uppercase leading-none text-white/85">{END_LINES[1]}</p>
        <p className="js-s6 invisible mt-[1.4cqh] font-display text-[2.2cqw] uppercase leading-none" style={{ color: TEMPORAL }}>
          {END_LINES[2]}
        </p>
      </div>
      <div className="js-next pointer-events-none absolute inset-x-0 top-[40cqh] text-center">
        <p className="invisible font-mono text-[1cqw] uppercase tracking-[0.6em] text-[#BFD4FF]">A continuación</p>
        <p className="invisible mt-[1.4cqh] font-display text-[3.8cqw] uppercase leading-none text-white">Capítulo 19 — Secret Wars</p>
      </div>
    </div>
  )
}
