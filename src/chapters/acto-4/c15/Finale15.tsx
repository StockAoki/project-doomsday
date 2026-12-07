import { gsap } from 'gsap'
import { useEffect, useRef, useState } from 'react'
import { unlockAchievement } from '../../../engine/achievements'
import { audio } from '../../../engine/audio'
import { markCompleted, progress } from '../../../engine/progress'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { useStore } from '../../../lib/createStore'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { Caveat, Head12, Panel } from '../../acto-3/c12/kit12'
import { useBeats } from '../../acto-3/c12/useBeats'
import { c14 } from '../../acto-3/c14/data14'
import { FourMark } from '../../acto-3/c14/kit14'
import { CerebroScanner } from '../../shared/cerebro/CerebroScanner'
import { spreadTargets } from '../../shared/cerebro/cerebroModel'
import { type Activity, Evaluation } from '../../shared/Evaluation'
import { MultiverseTree, type TreeMarker } from '../../shared/loki/MultiverseTree'
import { createTreeCtl } from '../../shared/loki/treeModel'
import { Source, TvaStamp } from '../../shared/tva/TvaKit'
import { DOOMSDAY_XMEN, REALITIES } from './content15'
import { addTo15, c15, CAST15, CONFIRMED_IDS, FF_BLUE, markOnce15, PAL15, RETRO, RETRO_ORANGE, X_BLUE, X_YELLOW } from './data15'
import { Confirmed, Face15, XPanel } from './kit15'

/* ═══════════════════════════════════════════════════════════════
   Escenas 28–31 del Capítulo 15: las conexiones entre universos,
   los siete X-Men confirmados para Doomsday (CerebroScanner en
   modo de revelación), la evaluación mutante y el paso hacia el
   Capítulo 16 (sin desarrollarlo).
   ═══════════════════════════════════════════════════════════════ */

/* ───────────── Escena 28 · Las conexiones entre universos ───────────── */

export const LINKS_STEPS = 3

const MARKERS: TreeMarker[] = REALITIES.map((r) => ({ label: r.label, text: r.short }))

const CHARLES_VERSIONS = [
  { k: 'Trilogía original y Days of Future Past', v: 'Patrick Stewart · líder de los X-Men de Fox.' },
  { k: 'Versión joven (First Class → Dark Phoenix)', v: 'James McAvoy · la cronología modificada.' },
  { k: 'Logan (2029)', v: 'Patrick Stewart · anciano y enfermo; muere en esa historia.' },
  { k: 'Tierra-838 (Multiverse of Madness)', v: 'Patrick Stewart · miembro de los Illuminati; otra variante.' },
]

export function UniverseLinks({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [ctl] = useState(() => createTreeCtl({ growth: 1, zoom: 22, throne: 1 }))
  const [sel, setSel] = useState<number | null>(0)
  const { realitiesSeen } = useStore(c15)
  useBeats(root, step, ({ tl, q, reached }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL15.cosmic, mode: 'cosmic', intensity: 0.25 })
      tl.fromTo(q('.js-tree'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.2 }, 0)
    }
  })
  const pick = (i: number) => {
    setSel(i)
    addTo15('realitiesSeen', REALITIES[i].id)
    audio.sfx('select')
  }
  const r = sel === null ? null : REALITIES[sel]
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <MultiverseTree ctl={ctl} interactive markers={MARKERS} selected={sel} onSelect={pick} className="js-tree invisible absolute bottom-[11cqh] left-0 top-[16cqh] w-[52%]" />
      <Head12 kicker="Escena 28 · Mapa conceptual" title="Las conexiones entre universos" color={X_YELLOW} sub="Toca los puntos del árbol o los botones." />
      <div className="js-s0 invisible absolute right-[4cqw] top-[18cqh] w-[44cqw]">
        <div className="flex flex-wrap gap-[0.4cqw]">
          {REALITIES.map((x, i) => (
            <button key={x.id} type="button" onClick={(e) => (pick(i), e.currentTarget.blur())} className="border px-[0.7cqw] py-[0.45cqh] font-mono text-[0.68cqw] uppercase tracking-[0.12em] text-white" style={{ borderColor: sel === i ? X_YELLOW : 'rgb(255 255 255 / 0.25)', background: sel === i ? 'rgb(255 199 44 / 0.15)' : 'rgb(0 0 0 / 0.6)' }}>
              {realitiesSeen.includes(x.id) ? '✓ ' : ''}
              {x.label}
            </button>
          ))}
        </div>
        {r && (
          <XPanel key={r.id} className="mt-[1.2cqh]" title={r.label} code={r.short} color={X_BLUE}>
            <p className="font-body text-[0.95cqw] leading-snug text-white/85">{r.d}</p>
            <p className="mt-[0.8cqh] font-body text-[0.9cqw] leading-snug text-[#BFD4FF]">
              <b className="font-hud uppercase tracking-[0.08em] text-white">Charles Xavier:</b> {r.charles}
            </p>
            <Source kind={r.src} className="mt-[0.6cqh]" />
          </XPanel>
        )}
      </div>
      <div className="js-s1 invisible absolute right-[4cqw] top-[58cqh] w-[44cqw]">
        <p className="font-mono text-[0.62cqw] uppercase tracking-[0.25em] text-[#9FD0FF]">Las versiones de Charles Xavier</p>
        <div className="mt-[0.6cqh] space-y-[0.4cqh]">
          {CHARLES_VERSIONS.map((c) => (
            <p key={c.k} className="font-body text-[0.82cqw] leading-snug text-white/80">
              <b className="text-white">{c.k}:</b> {c.v}
            </p>
          ))}
        </div>
      </div>
      <p className="js-s2 invisible absolute bottom-[11cqh] right-[4cqw] w-[44cqw] font-mono text-[0.58cqw] uppercase leading-relaxed tracking-[0.12em] text-white/50">Las posiciones del árbol son conceptuales. El Profesor X de Tierra-838 no es «el» Charles de todas las películas.</p>
    </div>
  )
}

/* ───────────── Escena 29 · Los X-Men confirmados para Doomsday ───────────── */

export const CONFIRMED_STEPS = 3

const TARGETS = spreadTargets(
  DOOMSDAY_XMEN.map((x) => ({ id: x.id as string, name: x.name.split(' / ')[1] ?? x.name, tag: x.actor, color: x.color })),
  1,
)

export function ConfirmedXMen({ step, active }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [sel, setSel] = useState<string | null>(null)
  const { doomsdayFiles } = useStore(c15)
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL15.cerebro, mode: 'electric', intensity: 0.3, energy: 0.2 })
      tl.fromTo(q('.js-intro > *'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: reduced ? 0.3 : 1, stagger: 0.5 }, 0)
    }
    if (reached(1)) tl.to(q('.js-intro'), { autoAlpha: 0, duration: 0.6 }, 0)
    if (reached(2)) tl.add(() => {
      CONFIRMED_IDS.forEach((id) => addTo15('doomsdayFiles', id))
      markOnce15('doomsdayAt')
    }, 0)
  })
  const f = DOOMSDAY_XMEN.find((x) => x.id === sel)
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <div className="js-intro pointer-events-none absolute inset-x-0 top-[34cqh] text-center">
        <p className="invisible font-mono text-[1cqw] uppercase tracking-[0.6em] text-[#9FD0FF]">Escena 29 · Guía oficial del reparto</p>
        <p className="invisible mt-[1.4cqh] font-display text-[4cqw] uppercase leading-none text-white" style={{ textShadow: `0 0 2cqw ${X_BLUE}` }}>
          Los X-Men confirmados
        </p>
        <p className="invisible mt-[1cqh] font-display text-[2.4cqw] uppercase leading-none" style={{ color: X_YELLOW }}>
          para Avengers: Doomsday
        </p>
      </div>
      <div className="js-s1 invisible absolute left-[4cqw] top-[7cqh] h-[72cqh] w-[50cqw]">
        {active && step >= 1 && <CerebroScanner targets={TARGETS} initial={doomsdayFiles} selected={sel} onSelect={setSel} onDiscover={(id) => addTo15('doomsdayFiles', id)} className="h-full w-full" />}
      </div>
      <div className="js-s1 invisible absolute right-[4cqw] top-[7cqh] w-[40cqw]">
        <p className="font-mono text-[0.62cqw] uppercase tracking-[0.25em] text-[#9FD0FF]">Expedientes · toca una señal identificada</p>
        <div className="mt-[0.8cqh] grid grid-cols-7 gap-[0.3cqw]">
          {DOOMSDAY_XMEN.map((x) => (
            <button key={x.id} type="button" onClick={(e) => (doomsdayFiles.includes(x.id) && (setSel(x.id), audio.sfx('select')), e.currentTarget.blur())} className="h-[1cqh]" style={{ background: doomsdayFiles.includes(x.id) ? x.color : 'rgb(255 255 255 / 0.1)' }} aria-label={x.name} />
          ))}
        </div>
        {f ? (
          <XPanel key={f.id} className="mt-[1.2cqh]" title={f.name} code="Expediente" color={f.color}>
            <div className="flex gap-[1cqw]">
              <Face15 p={CAST15[f.id]} className="h-[20cqh] w-[11cqw] shrink-0" label={false} />
              <div className="space-y-[0.6cqh] font-body text-[0.9cqw] leading-snug text-white/85">
                <p>
                  <span className="font-mono text-[0.58cqw] uppercase tracking-[0.15em] text-white/50">Habilidad · </span>
                  {f.power}
                </p>
                <p>
                  <span className="font-mono text-[0.58cqw] uppercase tracking-[0.15em] text-white/50">Películas anteriores · </span>
                  {f.films}
                </p>
              </div>
            </div>
            <Confirmed className="mt-[1cqh]" actor={f.actor} />
          </XPanel>
        ) : (
          <p className="mt-[1.2cqh] font-body text-[1cqw] text-white/55">Cerebro está rastreando las siete señales…</p>
        )}
      </div>
      <div className="js-s2 invisible absolute right-[4cqw] top-[66cqh] w-[40cqw] space-y-[0.8cqh]">
        <Caveat color={X_YELLOW}>Confirmar al personaje y al actor no revela qué variante es, de qué realidad viene ni qué papel tendrá en la historia. No damos teorías por hechos.</Caveat>
        <div className="flex items-center gap-[0.8cqw]">
          <TvaStamp color="#5BE3C8" rotate={-3}>
            Guardado para el Capítulo 20
          </TvaStamp>
          <span className="font-mono text-[0.6cqw] uppercase tracking-[0.15em] text-white/50">{doomsdayFiles.length}/7 expedientes</span>
        </div>
      </div>
    </div>
  )
}

/* ───────────── Escena 30 · Evaluación mutante ───────────── */

const EXAM: Activity[] = [
  {
    kind: 'assign',
    title: '¿Mutante u otro origen?',
    help: 'Toca cada personaje para elegir.',
    options: ['Mutante', 'Otro origen'],
    items: [
      { id: 'a', label: 'Storm', answer: 'Mutante' },
      { id: 'b', label: 'Steve Rogers', answer: 'Otro origen' },
      { id: 'c', label: 'Namor', answer: 'Mutante' },
      { id: 'd', label: 'Doctor Strange', answer: 'Otro origen' },
    ],
    why: 'Storm nace con su mutación y Namor se describe como mutante. Steve es un supersoldado y Strange aprendió magia.',
  },
  {
    kind: 'assign',
    title: '¿Charles o Erik?',
    help: 'Toca cada idea para elegir.',
    options: ['Charles', 'Erik'],
    items: [
      { id: 'a', label: 'Convivencia pacífica', answer: 'Charles' },
      { id: 'b', label: 'Proteger a los mutantes a cualquier precio', answer: 'Erik' },
      { id: 'c', label: 'Fundar una escuela', answer: 'Charles' },
      { id: 'd', label: 'Desconfiar de que la humanidad cambie', answer: 'Erik' },
    ],
    why: 'Los dos quieren proteger a los mutantes; discrepan en el método.',
  },
  {
    kind: 'assign',
    title: 'Cada mutante, su habilidad',
    help: 'Toca cada nombre para elegir.',
    options: ['Teletransportación', 'Cambio de forma', 'Rayos ópticos', 'Energía cinética'],
    items: [
      { id: 'a', label: 'Nightcrawler', answer: 'Teletransportación' },
      { id: 'b', label: 'Mystique', answer: 'Cambio de forma' },
      { id: 'c', label: 'Cíclope', answer: 'Rayos ópticos' },
      { id: 'd', label: 'Gambito', answer: 'Energía cinética' },
    ],
    why: 'Kurt se teletransporta, Raven cambia de forma, Scott emite rayos de fuerza y Remy carga objetos de energía.',
  },
  { kind: 'mc', title: '¿Para qué sirve Cerebro?', options: ['Amplifica la telepatía de Charles para localizar personas, sobre todo mutantes', 'Es el avión de los X-Men', 'Cura las mutaciones', 'Controla a los Centinelas'], answer: 0, why: 'Es un amplificador telepático; en First Class lo construye Hank.' },
  { kind: 'mc', title: '¿Por qué son tan peligrosos los Centinelas del futuro?', options: ['Detectan mutantes y se adaptan a sus poderes', 'Son mutantes muy poderosos', 'Viajan en el tiempo', 'Controlan el magnetismo'], answer: 0, why: 'En Days of Future Past pueden modificar su cuerpo para contrarrestar casi cualquier poder.' },
  {
    kind: 'order',
    title: 'Ordena Days of Future Past',
    items: [
      { id: 'a', label: 'Kitty envía la conciencia de Logan a 1973' },
      { id: 'b', label: 'Logan encuentra al joven Charles' },
      { id: 'c', label: 'Liberan a Erik' },
      { id: 'd', label: 'Raven decide no disparar a Trask' },
      { id: 'e', label: 'Logan despierta en un futuro diferente' },
    ],
    shuffled: ['c', 'e', 'a', 'd', 'b'],
    why: 'La conciencia viaja → Charles → Erik → la decisión de Raven → el futuro cambia.',
  },
  {
    kind: 'assign',
    title: '¿Qué Wolverine?',
    help: 'Toca cada frase para elegir.',
    options: ['Logan (2029)', 'La variante de Deadpool & Wolverine'],
    items: [
      { id: 'a', label: 'Muere protegiendo a Laura', answer: 'Logan (2029)' },
      { id: 'b', label: 'Era el ser ancla de Tierra-10005', answer: 'Logan (2029)' },
      { id: 'c', label: 'Wade lo recluta en otro universo', answer: 'La variante de Deadpool & Wolverine' },
    ],
    why: 'El Logan de 2029 murió y era el ser ancla; Wade trajo después a otra variante.',
  },
  { kind: 'mc', title: '¿Quién es Gambito?', options: ['Remy LeBeau, que carga objetos con energía cinética', 'Kurt Wagner, el teletransportador', 'Hank McCoy, el científico', 'Un Centinela'], answer: 0, why: 'Remy LeBeau; Channing Tatum lo interpreta en Deadpool & Wolverine y en Doomsday.' },
  { kind: 'mc', title: '¿Por qué Monica queda atrapada en otra realidad?', options: ['Cierra la ruptura desde el otro lado y la conexión se cierra con ella dentro', 'Dar-Benn la encierra', 'Viaja a Tierra-10005 a propósito', 'Es una incursión'], answer: 0, why: 'Usa sus poderes para cerrar la ruptura; lo consigue, pero queda en una realidad alternativa.' },
  {
    kind: 'assign',
    title: '¿Confirmado para Doomsday?',
    help: 'Según la guía oficial del reparto.',
    options: ['Confirmado', 'No figura'],
    items: [
      { id: 'a', label: 'Cíclope (James Marsden)', answer: 'Confirmado' },
      { id: 'b', label: 'Jean Grey', answer: 'No figura' },
      { id: 'c', label: 'Nightcrawler (Alan Cumming)', answer: 'Confirmado' },
      { id: 'd', label: 'Wolverine', answer: 'No figura' },
      { id: 'e', label: 'Mystique (Rebecca Romijn)', answer: 'Confirmado' },
      { id: 'f', label: 'Storm', answer: 'No figura' },
    ],
    why: 'Los siete confirmados: Charles, Magneto, Cíclope, Bestia, Mystique, Nightcrawler y Gambito.',
  },
]

export function Exam15(props: SceneComponentProps) {
  return <Evaluation {...props} activities={EXAM} scoreId="c15-xmen" kicker="Evaluación mutante" accent={X_YELLOW} verdicts={['Perfecto. Agente honoraria de los X-Men.', 'Muy bien. Charles estaría orgulloso.', 'Lo importante es entenderlo: repasa abajo lo que faltó.']} onDone={() => unlockAchievement('agente-honoraria-xmen', { replay: true })} />
}

/* ───────────── Escena 31 · Otra Tierra, otra familia ───────────── */

export const NEXT_STEPS = 6
export const C15_TOTAL = 31

function RetroCity({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 90" preserveAspectRatio="xMidYMax slice" className={className} aria-hidden>
      <defs>
        <linearGradient id="c15-retro-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#061a2a" />
          <stop offset="0.65" stopColor="#1a5a6a" />
          <stop offset="1" stopColor="#F2B070" />
        </linearGradient>
      </defs>
      <rect width="160" height="90" fill="url(#c15-retro-sky)" />
      {/* torres de inspiración años 60 (diseño propio) */}
      <g fill="#0c2a34" stroke={RETRO} strokeOpacity="0.6" strokeWidth="0.4">
        <rect x="18" y="40" width="3" height="50" />
        <ellipse cx="19.5" cy="40" rx="9" ry="2.6" />
        <rect x="52" y="28" width="5" height="62" />
        <ellipse cx="54.5" cy="30" rx="12" ry="3.2" />
        <path d="M74 90 L80 46 L86 90 Z" />
        <rect x="100" y="50" width="22" height="40" rx="6" />
        <path d="M96 52 Q111 38 126 52" fill="none" />
        <rect x="138" y="36" width="4" height="54" />
        <circle cx="140" cy="34" r="4" />
      </g>
      <path d="M0 78 Q40 70 80 76 T160 72 L160 90 L0 90 Z" fill="#081820" />
    </svg>
  )
}

export function AnotherEarth({ step, active }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [ctl] = useState(() => createTreeCtl({ growth: 1, zoom: 12, throne: 1 }))
  const { shipAt } = useStore(c14)
  useEffect(() => {
    if (!active) return
    if (!progress.get().chapters.c15?.completed) markCompleted('c15', C15_TOTAL)
    markOnce15('doneAt')
  }, [active])
  useEffect(() => {
    const tw = gsap.to(ctl, { zoom: step >= 0 ? 34 : 12, duration: prefersReducedMotion() ? 0.3 : 5, ease: 'power2.inOut' })
    return () => {
      tw.kill()
    }
  }, [step, ctl])
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL15.cosmic, mode: 'cosmic', intensity: 0.3 })
      tl.fromTo(q('.js-tree'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.4 }, 0)
    }
    if (reached(1)) {
      deferAtmosphere({ palette: PAL15.retro, mode: 'cosmic', intensity: 0.25 })
      tl.to(q('.js-tree'), { autoAlpha: 0.15, duration: 1.2 }, 0).fromTo(q('.js-retro'), { autoAlpha: 0, scale: 1.15 }, { autoAlpha: 1, scale: 1, duration: reduced ? 0.3 : 2.4 }, 0.2)
      if (!reduced) tl.fromTo(q('.js-ship'), { x: () => -(root.current?.clientWidth ?? 1600) * 0.3 }, { x: 0, duration: 3.4, ease: 'power2.out' }, 0.6)
    }
    if (reached(2)) tl.fromTo(q('.js-sig'), { autoAlpha: 0, scale: 0.2 }, { autoAlpha: 1, scale: 1, duration: 0.6, stagger: 0.35, ease: 'back.out(2)' }, 0).add(() => audio.sfx('scan'), 0)
    if (reached(4)) tl.to(q('.js-recall, .js-sigs, .js-siglabel'), { autoAlpha: 0, duration: 0.6 }, 0).to(q('.js-retro'), { autoAlpha: 0.3, duration: 1 }, 0).fromTo(q('.js-four'), { autoAlpha: 0, scale: 0.4, rotate: -30 }, { autoAlpha: 1, scale: 1, rotate: 0, duration: reduced ? 0.3 : 1.6, ease: 'back.out(1.6)' }, 0.2).fromTo(q('.js-line'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.9 }, 1)
    if (reached(5)) tl.to(q('.js-line'), { autoAlpha: 0, duration: 0.6 }, 0).to(q('.js-four'), { autoAlpha: 0.35, duration: 0.6 }, 0).fromTo(q('.js-next > *'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.5 }, 0.4)
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <MultiverseTree ctl={ctl} className="js-tree invisible absolute inset-0" />
      <div className="js-retro invisible absolute inset-0">
        <RetroCity className="absolute inset-0 h-full w-full opacity-80" />
        <svg viewBox="0 0 80 30" className="js-ship absolute left-[56cqw] top-[18cqh] h-[6cqh]" aria-hidden>
          <ellipse cx="40" cy="18" rx="36" ry="7" fill="#C8D2E0" />
          <ellipse cx="40" cy="13" rx="14" ry="7" fill={RETRO} opacity="0.85" />
          <circle cx="40" cy="20" r="2.4" fill={FF_BLUE} />
        </svg>
      </div>
      <p className="js-s0 invisible absolute inset-x-0 top-[7cqh] text-center font-mono text-[0.9cqw] uppercase tracking-[0.5em] text-[#BFD4FF]">Alejándonos de la realidad de los X-Men</p>
      <div className="js-sigs absolute left-[30cqw] top-[40cqh] flex gap-[4cqw]">
        {[X_BLUE, FF_BLUE, RETRO, RETRO_ORANGE].map((c, i) => (
          <span key={i} className="js-sig invisible block size-[2.2cqw] rounded-full" style={{ background: '#E8F4FF', boxShadow: `0 0 1.6cqw ${c}, 0 0 3.2cqw ${c}` }} />
        ))}
      </div>
      <p className="js-siglabel js-s2 invisible absolute left-[30cqw] top-[47cqh] font-mono text-[0.7cqw] uppercase tracking-[0.25em] text-white/70">Cuatro señales de energía · origen desconocido</p>
      <div className="js-recall js-s3 invisible absolute right-[5cqw] top-[56cqh] w-[30cqw]">
        <Panel className="flex items-center gap-[1cqw] px-[1.2cqw] py-[1cqh]" color={FF_BLUE}>
          <FourMark className="size-[8cqh] shrink-0" color={FF_BLUE} />
          <div>
            <p className="font-mono text-[0.6cqw] uppercase tracking-[0.25em] text-[#9FC8FF]">Recuperado · Capítulo 14</p>
            <p className="mt-[0.4cqh] font-body text-[0.92cqw] leading-snug text-white/85">El símbolo que detectó la Watchtower en la nave extradimensional{shipAt ? ' (registrado en esta presentación)' : ''}.</p>
          </div>
        </Panel>
      </div>
      <FourMark className="js-four invisible absolute left-1/2 top-[12cqh] size-[24cqh] -translate-x-1/2" color={FF_BLUE} style={{ filter: `drop-shadow(0 0 1.6cqw ${FF_BLUE})` }} />
      <div className="pointer-events-none absolute inset-x-0 top-[42cqh] text-center">
        <p className="js-line invisible font-display text-[3cqw] uppercase leading-none text-[#E8EEF6]">En otro universo…</p>
        <p className="js-line invisible mt-[1.4cqh] font-display text-[2.6cqw] uppercase leading-tight text-[#FFD8A0]">cuatro exploradores se convirtieron en una familia extraordinaria.</p>
      </div>
      <div className="js-next pointer-events-none absolute inset-x-0 top-[44cqh] text-center">
        <p className="invisible font-mono text-[1cqw] uppercase tracking-[0.6em] text-[#9FC8FF]">A continuación</p>
        <p className="invisible mt-[1cqh] font-display text-[3.6cqw] uppercase leading-none text-white">Capítulo 16 — Los Cuatro Fantásticos</p>
      </div>
    </div>
  )
}
