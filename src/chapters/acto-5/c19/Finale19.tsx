import { useEffect, useMemo, useRef, useState } from 'react'
import { unlockAchievement } from '../../../engine/achievements'
import { audio } from '../../../engine/audio'
import { markCompleted, progress } from '../../../engine/progress'
import { useStore } from '../../../lib/createStore'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { useBeats } from '../../acto-3/c12/useBeats'
import { OriginTag } from '../../shared/doom/OriginTag'
import { MultiverseTree } from '../../shared/loki/MultiverseTree'
import { createTreeCtl } from '../../shared/loki/treeModel'
import { type Activity, Evaluation } from '../../shared/Evaluation'
import { LEGACY_ICONS, MYSTERIES, PARALLEL_A, PARALLEL_B, PARALLEL_LINKS } from './content19'
import { c19, COSMIC, COSMOS_BG, DOOM19, markOnce19, PAL19, see19, sfx19 } from './data19'
import { Head19, Panel19 } from './kit19'

/* ═══════════════════════════════════════════════════════════════
   Escenas 38–41 del Capítulo 19: paralelismos cómics ↔ MCU (solo
   temáticos), lo que todavía desconocemos (respuestas solo con
   material oficial verificable), la evaluación y el cierre «Todas
   las historias conducen aquí» → Capítulo 20.
   ═══════════════════════════════════════════════════════════════ */

/* ───────────── Escena 38 · Paralelismos con el MCU ───────────── */

export const PARALLEL_STEPS = 3

export function Parallels({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [sel, setSel] = useState<string | null>(null)
  const links = PARALLEL_LINKS.filter((l) => l.a === sel || l.b === sel)
  useBeats(root, step, ({ reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL19.rebirth, mode: 'cosmic', intensity: 0.12 })
  })
  const yA = (id: string) => 8 + PARALLEL_A.findIndex((x) => x.id === id) * 12
  const yB = (id: string) => 8 + PARALLEL_B.findIndex((x) => x.id === id) * 12
  const pick = (id: string) => {
    setSel(id)
    see19('s38', id)
    audio.sfx('select')
  }
  const item = (id: string, label: string, side: 'a' | 'b') => {
    const on = sel === id || links.some((l) => (side === 'a' ? l.a : l.b) === id)
    return (
      <button key={id} type="button" onClick={(e) => (pick(id), e.currentTarget.blur())} className="h-[5.6cqh] w-full border px-[0.8cqw] text-left font-hud text-[0.8cqw] font-bold uppercase tracking-[0.08em] transition-colors" style={{ borderColor: on ? (side === 'a' ? '#F2B53A' : '#5BE3C8') : 'rgb(255 255 255 / 0.15)', background: on ? (side === 'a' ? 'rgb(242 181 58 / 0.16)' : 'rgb(91 227 200 / 0.14)') : 'rgb(0 0 0 / 0.55)', color: on ? '#fff' : 'rgb(255 255 255 / 0.7)' }}>
        {label}
      </button>
    )
  }
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={COSMOS_BG}>
      <Head19 stage="rebirth" kicker="Escena 38 · Cómics y MCU" title="Los paralelismos con el MCU" tag="parallel" className="js-s0 invisible" />
      <div className="js-s0 invisible absolute bottom-[12cqh] left-[5cqw] top-[18cqh] w-[60cqw]">
        <div className="absolute left-0 top-0 flex w-[34%] flex-col gap-[0.9cqh]">
          <div className="flex items-center gap-[0.4cqw]">
            <span className="font-display text-[1.2cqw] uppercase text-white">A · Cómics</span>
            <OriginTag kind="comic" short />
          </div>
          {PARALLEL_A.map((x) => item(x.id, x.label, 'a'))}
        </div>
        <div className="absolute right-0 top-0 flex w-[34%] flex-col gap-[0.9cqh]">
          <div className="flex items-center gap-[0.4cqw]">
            <span className="font-display text-[1.2cqw] uppercase text-white">B · MCU</span>
            <OriginTag kind="mcu" short />
          </div>
          {PARALLEL_B.map((x) => item(x.id, x.label, 'b'))}
        </div>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="pointer-events-none absolute inset-y-0 left-[34%] h-full w-[32%]" aria-hidden>
          {links.map((l) => (
            <path key={`${l.a}-${l.b}`} d={`M0 ${yA(l.a) + 3} C 50 ${yA(l.a) + 3}, 50 ${yB(l.b) + 3}, 100 ${yB(l.b) + 3}`} fill="none" stroke="#FF9AD5" strokeWidth="0.6" strokeDasharray="2 1.5" vectorEffect="non-scaling-stroke" />
          ))}
        </svg>
      </div>
      <div className="absolute right-[5cqw] top-[18cqh] flex w-[24cqw] flex-col gap-[1cqh]">
        <Panel19 stage="rebirth" className="js-s1 invisible min-h-[24cqh]" title="Paralelismo temático" tag="parallel">
          {links.length ? (
            <ul className="flex flex-col gap-[0.6cqh]">
              {links.map((l) => (
                <li key={`${l.a}-${l.b}`} className="font-body text-[0.8cqw] leading-snug text-white/88">
                  · {l.text}
                </li>
              ))}
            </ul>
          ) : (
            <p className="font-body text-[0.82cqw] leading-snug text-white/75">{sel ? 'Sin paralelismo directo en este tablero.' : 'Toca un elemento de cualquiera de las dos columnas para ver sus conexiones.'}</p>
          )}
        </Panel19>
        <Panel19 stage="rebirth" className="js-s2 invisible" title="Importante" tag="theory">
          <p className="font-body text-[0.8cqw] leading-snug text-white/85">Las semejanzas no confirman que las películas vayan a seguir el argumento de los cómics.</p>
        </Panel19>
      </div>
    </div>
  )
}

/* ───────────── Escena 39 · Lo que todavía desconocemos ───────────── */

export const MYSTERY_STEPS = 2

export function StillUnknown({ step, active }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const { seen } = useStore(c19)
  const open = seen['s39'] ?? []
  useEffect(() => {
    if (active) markOnce19('mysteriesAt')
  }, [active])
  useBeats(root, step, ({ reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL19.doom, mode: 'doom', intensity: 0.12 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={{ ...COSMOS_BG, backgroundColor: '#020604' }}>
      <Head19 stage="rebirth" kicker="Escena 39 · Expediente de misterios" title="Lo que todavía desconocemos" tag="theory" className="js-s0 invisible" />
      <div className="js-s0 invisible absolute bottom-[14cqh] left-[5cqw] right-[5cqw] top-[18cqh] grid grid-cols-4 grid-rows-2 gap-[0.8cqw]">
        {MYSTERIES.map((m) => {
          const on = open.includes(m.id)
          return (
            <button key={m.id} type="button" onClick={(e) => (see19('s39', m.id), audio.sfx('reveal'), e.currentTarget.blur())} className="flex flex-col border bg-black/60 p-[0.9cqw] text-left" style={{ borderColor: on ? (m.official ? '#FFB43A88' : `${DOOM19}88`) : 'rgb(255 255 255 / 0.15)' }}>
              <p className="font-display text-[1.1cqw] uppercase leading-tight text-white">{m.q}</p>
              {on ? (
                m.official ? (
                  <>
                    <span className="mt-[0.8cqh]">
                      <OriginTag kind={m.src ?? 'promo'} short />
                    </span>
                    <p className="mt-[0.4cqh] font-body text-[0.76cqw] leading-snug text-white/85">{m.official}</p>
                  </>
                ) : (
                  <p className="mt-auto font-hud text-[0.74cqw] font-bold uppercase tracking-[0.14em]" style={{ color: DOOM19 }}>
                    Pregunta abierta · sin información oficial
                  </p>
                )
              ) : (
                <p className="mt-auto font-mono text-[0.58cqw] uppercase tracking-[0.15em] text-white/45">Toca para consultar</p>
              )}
            </button>
          )
        })}
      </div>
      <p className="js-s1 invisible absolute bottom-[9cqh] left-[5cqw] font-body text-[0.8cqw] text-white/65">Solo se muestra material oficial verificable. Sin filtraciones. Expediente guardado para el Capítulo 20.</p>
    </div>
  )
}

/* ───────────── Escena 40 · Evaluación ───────────── */

const EXAM: Activity[] = [
  {
    kind: 'assign',
    title: '¿A qué Secret Wars pertenece cada elemento?',
    help: 'Toca cada elemento para cambiar el año.',
    options: ['1984', '2015'],
    items: [
      { id: 'beyonder', label: 'Un solo Beyonder reúne a héroes y villanos', answer: '1984' },
      { id: 'traje', label: 'Spider-Man consigue el traje negro', answer: '1984' },
      { id: 'incursion', label: 'La incursión final entre 616 y 1610', answer: '2015' },
      { id: 'god', label: 'God Emperor Doom', answer: '2015' },
    ],
    why: '1984: el Beyonder y su campo de batalla (y el traje negro). 2015: el colapso del multiverso y God Emperor Doom.',
  },
  {
    kind: 'mc',
    title: '¿Cuál es la diferencia entre el Beyonder y los Beyonders?',
    options: ['El Beyonder (1984) es un solo ser; los Beyonders (2015) son entidades de fuera del multiverso que quieren destruirlo', 'Son exactamente la misma entidad', 'Los Beyonders son héroes de Battleworld', 'El Beyonder es un Molecule Man'],
    answer: 0,
    why: 'Historias posteriores los relacionaron, pero no son la misma entidad.',
  },
  {
    kind: 'mc',
    title: 'En los cómics de Hickman, ¿qué podía evitar temporalmente que una incursión destruyera ambos universos?',
    options: ['Destruir una de las dos Tierras antes del choque', 'Usar la Gema del Tiempo', 'Llamar a la TVA', 'Nada: siempre sobreviven los dos'],
    answer: 0,
    why: 'Es la regla de los cómics que provoca el dilema. El MCU no la ha establecido.',
  },
  {
    kind: 'assign',
    title: '¿Formaba parte de los Illuminati de New Avengers?',
    help: 'Toca cada personaje.',
    options: ['Sí', 'No'],
    items: [
      { id: 'reed', label: 'Reed Richards', answer: 'Sí' },
      { id: 'tchalla', label: 'Black Panther', answer: 'Sí' },
      { id: 'namor', label: 'Namor', answer: 'Sí' },
      { id: 'thanos', label: 'Thanos', answer: 'No' },
    ],
    why: 'Reed, Tony, Strange, Black Panther, Namor, Black Bolt y Beast. Thanos formó parte de la Cábala de Namor.',
  },
  {
    kind: 'mc',
    title: '¿Quién es Molecule Man?',
    options: ['Owen Reece, capaz de manipular la materia y la realidad', 'El Reed Richards del universo Ultimate', 'Un miembro del Cuerpo de Thors', 'El sheriff de Battleworld'],
    answer: 0,
    why: 'Owen Reece. En 2015, los Beyonders lo crearon (a él y a sus versiones) como arma.',
  },
  {
    kind: 'order',
    title: 'Ordena cómo consigue Doom su poder en 2015',
    items: [
      { id: 'plan', label: 'Doom, Strange y Owen descubren el plan de los Beyonders' },
      { id: 'bomba', label: 'Detonan una bomba de Molecule Men contra los Beyonders' },
      { id: 'canal', label: 'Owen absorbe el poder y lo canaliza hacia Doom' },
      { id: 'bw', label: 'Doom crea Battleworld' },
    ],
    shuffled: ['canal', 'bw', 'plan', 'bomba'],
    why: 'Sin Owen, el poder no llega a Doom ni se mantiene.',
  },
  {
    kind: 'mc',
    title: '¿Qué es Battleworld en Secret Wars (2015)?',
    options: ['Un planeta hecho con fragmentos de realidades destruidas, gobernado por Doom', 'El planeta natal de los Beyonders', 'La sede de la TVA', 'Una versión de Tierra-616 sin cambios'],
    answer: 0,
    why: 'Cada dominio procede de una realidad destruida; el Escudo es su frontera.',
  },
  {
    kind: 'mc',
    title: '¿Qué papel tiene Doctor Strange en Battleworld?',
    options: ['Es el sheriff, mano derecha de Doom, y conoce la verdad sobre el origen del mundo', 'Es el enemigo principal de Doom desde el principio', 'Es un barón de las Tierras Muertas', 'No aparece en la historia'],
    answer: 0,
    why: 'Sirve a Doom, pero protege a los supervivientes y Doom acaba con él.',
  },
  {
    kind: 'mc',
    title: '¿Cómo termina el enfrentamiento entre Reed y Doom?',
    options: ['Doom admite que Reed lo habría hecho mejor y Molecule Man transfiere el poder a Reed', 'Reed derrota a Doom solo con fuerza física', 'Doom conserva su poder para siempre', 'Black Panther se queda con el poder'],
    answer: 0,
    why: 'No se resuelve solo con fuerza: es el orgullo de Victor frente a la capacidad de Reed de reconocer sus límites.',
  },
  {
    kind: 'mc',
    title: '¿Quiénes reconstruyen el multiverso al final?',
    options: ['Reed, Sue, Franklin, Valeria, la Fundación Futuro y Molecule Man', 'Loki y la TVA', 'Thanos con las Gemas', 'Los Beyonders'],
    answer: 0,
    why: 'Restauran las realidades una tras otra. Loki no participa en esta historia de los cómics.',
  },
  {
    kind: 'assign',
    title: '¿Cómics o MCU confirmado?',
    help: 'Toca cada afirmación.',
    options: ['Cómics', 'MCU confirmado'],
    items: [
      { id: 'god', label: 'Doom gobierna Battleworld como dios', answer: 'Cómics' },
      { id: 'rdj', label: 'Robert Downey Jr. interpreta a Doom', answer: 'MCU confirmado' },
      { id: 'molecule', label: 'Molecule Man canaliza el poder de los Beyonders', answer: 'Cómics' },
      { id: 'mom', label: 'Multiverse of Madness muestra las consecuencias de una incursión', answer: 'MCU confirmado' },
    ],
    why: 'Secret Wars (2015) es una historia de los cómics; no es el argumento confirmado de las películas.',
  },
]

export function Exam19(props: SceneComponentProps) {
  return (
    <Evaluation
      {...props}
      activities={EXAM}
      scoreId="c19-secret-wars"
      kicker="Evaluación · Secret Wars"
      accent={COSMIC}
      verdicts={['Perfecto. Superviviente de Secret Wars.', 'Muy bien. Sobreviviste a la incursión final.', 'Lo importante es separar cómics y MCU: repasa abajo lo que faltó.']}
      onDone={() => unlockAchievement('superviviente-secret-wars', { replay: true })}
    />
  )
}

/* ───────────── Escena 41 · Todas las historias conducen aquí ───────────── */

export const ALL19_STEPS = 8
export const C19_TOTAL = 41

export function AllStories({ step, active }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const tree = useMemo(() => createTreeCtl({ growth: 1, zoom: 24, throne: 1, glow: 1, danger: 0 }), [])
  useEffect(() => {
    if (!active) return
    if (!progress.get().chapters.c19?.completed) markCompleted('c19', C19_TOTAL)
    markOnce19('doneAt')
  }, [active])
  const third = Math.ceil(LEGACY_ICONS.length / 3)
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL19.rebirth, mode: 'cosmic', intensity: 0.18 })
    if (reached(1) || reached(2) || reached(3)) {
      const k = reached(1) ? 1 : reached(2) ? 2 : 3
      tl.fromTo(q(`.js-icon${k}`), { autoAlpha: 0, scale: 0.4 }, { autoAlpha: 1, scale: 1, duration: reduced ? 0.2 : 0.6, stagger: 0.1, ease: 'back.out(1.8)' }, 0).fromTo(q(`.js-link${k}`), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8, stagger: 0.1 }, 0.2)
    }
    if (reached(4)) {
      deferAtmosphere({ palette: PAL19.doom, mode: 'doom', intensity: 0.16 })
      tl.to(q('.js-icons, .js-legend'), { autoAlpha: 0.15, duration: 1.2 }, 0)
    }
    if (reached(7)) {
      tl.to(q('.js-lines, .js-icons, .js-tree'), { autoAlpha: 0, duration: 1.2 }, 0)
        .fromTo(q('.js-next > *'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 1.2, stagger: 0.6 }, 0.8)
        .add(() => sfx19('doom'), 0.8)
    }
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden bg-[#010206]">
      <div className="js-tree absolute inset-0">
        <MultiverseTree ctl={tree} className="absolute inset-0" />
      </div>
      <p className="js-s0 invisible absolute left-[5cqw] top-[5cqh] font-mono text-[0.68cqw] uppercase tracking-[0.35em] text-[#BFD4FF]">Escena 41 · Todas las historias conducen aquí</p>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
        {LEGACY_ICONS.map((x, i) => (
          <line key={x.id} className={`js-link${Math.floor(i / third) + 1} invisible`} x1="50" y1="50" x2={x.x} y2={x.y} stroke={x.confirmed ? '#5BE3C8' : '#F2B53A'} strokeOpacity="0.35" strokeWidth="0.3" strokeDasharray={x.confirmed ? undefined : '1 1'} vectorEffect="non-scaling-stroke" />
        ))}
      </svg>
      <div className="js-icons absolute inset-0">
        {LEGACY_ICONS.map((x, i) => (
          <div key={x.id} className={`js-icon${Math.floor(i / third) + 1} invisible absolute flex w-[9cqw] -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-[0.3cqh]`} style={{ left: `${x.x}%`, top: `${x.y}%` }}>
            <span className="grid size-[3.4cqw] place-items-center rounded-full border-2 font-display text-[1.1cqw] uppercase text-white" style={{ borderColor: x.color, background: `radial-gradient(circle at 35% 30%, ${x.color}66, #050508 75%)`, boxShadow: `0 0 1cqw ${x.color}55`, outline: x.confirmed ? '2px solid #5BE3C8' : undefined, outlineOffset: '2px' }}>
              {x.label.replace(/^(Los |Las |La )/, '').slice(0, 2)}
            </span>
            <span className="whitespace-nowrap text-center font-hud text-[0.66cqw] font-bold uppercase tracking-[0.08em] text-white" style={{ textShadow: '0 0 0.6cqw #000' }}>
              {x.label}
            </span>
            <span className="font-mono text-[0.5cqw] uppercase tracking-[0.1em] text-white/50">{x.chapter}</span>
          </div>
        ))}
      </div>
      <div className="js-legend js-s1 invisible absolute bottom-[11cqh] left-1/2 flex -translate-x-1/2 items-center gap-[1.4cqw] border border-white/15 bg-black/70 px-[1cqw] py-[0.5cqh]">
        <span className="flex items-center gap-[0.4cqw] font-body text-[0.72cqw] text-white/85">
          <span className="block size-[0.8cqw] rounded-full border-2 border-[#5BE3C8]" /> Confirmado para Doomsday (anuncio oficial o material promocional)
        </span>
        <span className="flex items-center gap-[0.4cqw] font-body text-[0.72cqw] text-white/85">
          <span className="block size-[0.8cqw] rounded-full border-2 border-dashed border-[#F2B53A]" /> Importante para comprender la historia
        </span>
      </div>
      <div className="js-lines pointer-events-none absolute inset-x-0 top-[38cqh] flex flex-col items-center gap-[1.6cqh] text-center">
        <p className="js-s4 invisible font-display text-[3.2cqw] uppercase leading-none text-white" style={{ textShadow: '0 0 2cqw #000' }}>
          Diecinueve capítulos.
        </p>
        <p className="js-s5 invisible font-display text-[3.2cqw] uppercase leading-none" style={{ color: COSMIC, textShadow: '0 0 2cqw #000' }}>
          Múltiples universos.
        </p>
        <p className="js-s6 invisible font-display text-[3.2cqw] uppercase leading-none" style={{ color: DOOM19, textShadow: '0 0 2cqw #000' }}>
          Una nueva amenaza.
        </p>
      </div>
      <div className="js-next pointer-events-none absolute inset-x-0 top-[40cqh] text-center">
        <p className="invisible font-mono text-[1cqw] uppercase tracking-[0.6em] text-[#BFD4FF]">A continuación</p>
        <p className="invisible mt-[1.4cqh] font-display text-[3.8cqw] uppercase leading-none text-white">Capítulo 20 — Estamos listos para Doomsday</p>
      </div>
    </div>
  )
}
