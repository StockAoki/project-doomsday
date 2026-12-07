import { useEffect, useRef } from 'react'
import { unlockAchievement } from '../../../engine/achievements'
import { setAtmosphere } from '../../../engine/atmosphere'
import { audio } from '../../../engine/audio'
import { markCompleted, progress } from '../../../engine/progress'
import { useStore } from '../../../lib/createStore'
import type { SceneComponentProps } from '../../../types/presentation'
import { AssetOr } from '../../acto-1/c03/GemIcon'
import { VideoSlot } from '../../acto-1/c06/kit06'
import { c09 } from '../../acto-2/c09/data09'
import { type Activity, Evaluation } from '../../shared/Evaluation'
import { HeroArchive } from '../../shared/heroes/HeroArchive'
import { Source } from '../../shared/tva/TvaKit'
import { HERO_FILES } from './content12'
import { BLUE, btn12, c12, CAP_RED, CAST, CAST_DIR, clearTeam, GAMMA, GOLD, ICE, markOnce12, MEDIA, PAL12, RECRUITS, sfx12, SILVER, TEAM_MAX, toggleTeam, WAKANDA } from './data12'
import { Caveat, Face, Fact, Head12, Panel, RecruitTicker } from './kit12'
import { useBeats } from './useBeats'

/* ═══════════════════════════════════════════════════════════════
   Escenas 22–26 del Capítulo 12: reconstruir a los Avengers (equipo
   ideal de Fio), la advertencia de The Leader, el archivo de héroes,
   la evaluación (logro «Reclutadora de los Avengers») y la
   transición hacia Wakanda (Capítulo 13).
   ═══════════════════════════════════════════════════════════════ */

/* ───────────── Escena 22 · Reconstruir a los Avengers ───────────── */

export const REBUILD_STEPS = 2

export function RebuildAvengers({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const { team, files } = useStore(c12)
  useBeats(root, step, ({ tl, q, reached }) => {
    if (reached(0)) setAtmosphere({ palette: PAL12.hero, mode: 'electric', intensity: 0.3 })
    if (reached(1)) tl.to(q('.js-end'), { autoAlpha: 0, duration: 0.5 }, 0).add(() => audio.sfx('boot'), 0.3)
  })
  const ends = [
    { t: 'Se descubre la conspiración', d: 'Sale a la luz el plan de Samuel Sterns.', c: GAMMA },
    { t: 'Isaiah Bradley, libre', d: 'Su nombre queda limpio y recupera la libertad.', c: '#E8B86A' },
    { t: 'Ross, encarcelado', d: 'Acepta las consecuencias de lo ocurrido y termina en prisión.', c: SILVER },
    { t: 'Joaquin se recupera', d: 'Se recupera de las heridas sufridas durante la crisis.', c: ICE },
    { t: 'Los Avengers deben volver', d: 'Sam reafirma que el mundo necesita reconstruir a los Avengers.', c: CAP_RED },
  ]
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Head12 kicker="Escena 22 · El final de Brave New World" title="Reconstruir a los Avengers" color={BLUE} />
      <div className="js-end absolute inset-x-[5cqw] top-[24cqh] grid grid-cols-5 gap-[1.2cqw]">
        {ends.map((e) => (
          <Fact key={e.t} className="js-s0 invisible" t={e.t} d={e.d} color={e.c} src={null} />
        ))}
        <Source kind="film" className="js-s0 invisible" />
      </div>
      <div className="js-s1 invisible absolute inset-x-[4cqw] top-[18cqh]">
        <div className="flex items-end justify-between">
          <div>
            <p className="font-mono text-[0.7cqw] uppercase tracking-[0.35em] text-[#9FD0FF]">Pantalla de reclutamiento · elige hasta {TEAM_MAX}</p>
            <p className="mt-[0.4cqh] font-display text-[2cqw] uppercase leading-none text-white">Tu equipo ideal · {team.length}/{TEAM_MAX}</p>
          </div>
          <div className="flex items-center gap-[1cqw]">
            {team.length > 0 && (
              <button type="button" onClick={(e) => (clearTeam(), audio.sfx('select'), e.currentTarget.blur())} className={btn12} style={{ borderColor: 'rgb(255 255 255 / 0.3)' }}>
                Empezar de nuevo
              </button>
            )}
            <span className="font-hud text-[0.8cqw] font-bold uppercase tracking-[0.2em]" style={{ color: team.length ? '#34D399' : 'rgb(255 255 255 / 0.4)' }}>
              {team.length ? '✓ Guardado automáticamente' : 'Toca un expediente'}
            </span>
          </div>
        </div>
        <div className="mt-[2cqh] grid grid-cols-9 gap-[0.7cqw]">
          {RECRUITS.map((r) => {
            const on = team.includes(r.id)
            const full = !on && team.length >= TEAM_MAX
            return (
              <button key={r.id} type="button" disabled={full} onClick={(e) => (toggleTeam(r.id), sfx12(on ? 'rings' : 'recruit'), e.currentTarget.blur())} className="self-start text-left transition-transform hover:-translate-y-[0.4cqh] disabled:opacity-35">
                <div className="relative">
                  <Face p={r.who} className="h-[26cqh] w-full" label={false} style={{ outline: on ? `0.25cqw solid ${r.who.color}` : undefined, boxShadow: on ? `0 0 1.6cqw ${r.who.color}` : undefined }} />
                  {on && <span className="absolute right-[0.3cqw] top-[0.3cqh] bg-black/70 px-[0.3cqw] font-hud text-[0.8cqw] font-bold text-[#34D399]">✓</span>}
                </div>
                <p className="mt-[0.6cqh] font-hud text-[0.78cqw] font-bold uppercase leading-tight tracking-[0.05em] text-white">{r.who.name.split(' / ')[0]}</p>
                <p className="font-mono text-[0.55cqw] uppercase tracking-[0.1em] text-white/50">{r.role}</p>
                {!files.includes(r.id) && <p className="font-mono text-[0.5cqw] uppercase tracking-[0.1em] text-white/30">Expediente aún no visto</p>}
              </button>
            )
          })}
        </div>
        <div className="mt-[3cqh] flex items-start gap-[2cqw]">
          <div className="flex min-h-[8cqh] flex-1 flex-wrap items-center gap-[0.5cqw] border border-dashed border-white/20 px-[1cqw] py-[1cqh]">
            {team.length ? team.map((id) => {
              const r = RECRUITS.find((x) => x.id === id)!
              return (
                <span key={id} className="border px-[0.8cqw] py-[0.5cqh] font-hud text-[0.85cqw] font-bold uppercase tracking-[0.1em] text-white" style={{ borderColor: r.who.color, background: `${r.who.color}22` }}>
                  {r.who.name.split(' / ')[0]}
                </span>
              )
            }) : <span className="font-body text-[1cqw] text-white/45">Todavía no has elegido a nadie.</span>}
          </div>
          <Caveat className="w-[34cqw] shrink-0" color={GOLD}>
            Selección educativa: es el equipo ideal de Fio, no la formación oficial confirmada de los Avengers ni el reparto de Doomsday.
          </Caveat>
        </div>
      </div>
    </div>
  )
}

/* ───────────── Escena 23 · La advertencia de The Leader ───────────── */

export const LEADER_STEPS = 5

export function LeaderWarning({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const s09 = useStore(c09)
  const { signalAt } = useStore(c12)
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) tl.fromTo(q('.js-bars > *'), { scaleY: 0 }, { scaleY: 1, duration: 0.6, stagger: 0.04, transformOrigin: '50% 0%' }, 0)
    if (reached(2)) tl.to(q('.js-cell'), { autoAlpha: 0, duration: 0.5 }, 0)
    if (reached(4)) {
      tl.add(() => markOnce12('leaderAt'), 0)
        .to(q('.js-myst'), { autoAlpha: 0, duration: 0.6 }, 0)
        .fromTo(q('.js-final'), { autoAlpha: 0, scale: reduced ? 1 : 1.1, filter: 'blur(8px)' }, { autoAlpha: 1, scale: 1, filter: 'blur(0px)', duration: 1.6 }, 0.5)
        .add(() => audio.sfx('impact'), 0.5)
    }
  })
  const mysteries = [
    { t: 'El árbol multiversal', d: 'Loki sostiene las líneas temporales (Capítulo 10).', c: '#5BE38A', seen: true },
    { t: 'La advertencia de Clea', d: 'Una incursión que Strange debe ayudar a detener (Capítulo 09).', c: '#B04AFF', seen: !!s09.cleaAt },
    { t: 'Las incursiones', d: 'Universos que chocan entre sí (Capítulos 09 y 11).', c: '#F87171', seen: true },
    { t: 'La señal de los anillos', d: 'Enviada hacia un destino desconocido (escena 6).', c: GOLD, seen: !!signalAt },
  ]
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <RecruitTicker add="strange" on={step >= 2} />
      <Head12 kicker="Escena 23 · Escena poscréditos de Brave New World" title="La advertencia de The Leader" color={GAMMA} />
      <div className="js-cell absolute inset-x-[5cqw] top-[22cqh] grid grid-cols-[1fr_1.2fr] gap-[3cqw]">
        <div className="relative h-[56cqh] overflow-hidden border border-white/10 bg-[#04080a]">
          <div className="absolute inset-0 flex items-end justify-center gap-[3cqw] pb-[2cqh]">
            <Face p={CAST.sam} className="js-s0 invisible h-[34cqh] w-[12cqw]" />
            <Face p={CAST.sterns} className="js-s0 invisible h-[34cqh] w-[12cqw]" />
          </div>
          <div className="js-bars pointer-events-none absolute inset-0 flex justify-around">
            {Array.from({ length: 9 }, (_, k) => (
              <span key={k} className="h-full w-[0.4cqw] bg-gradient-to-b from-[#8A98AA] to-[#2A3440] opacity-70" />
            ))}
          </div>
          <p className="absolute left-[1cqw] top-[1cqh] font-mono text-[0.6cqw] uppercase tracking-[0.2em] text-white/50">Prisión de máxima seguridad</p>
        </div>
        <div className="space-y-[2cqh]">
          <Fact className="js-s0 invisible" t="Una visita" d="Sam visita a Samuel Sterns en la prisión de máxima seguridad donde está encerrado." color={CAP_RED} />
          <Panel className="js-s1 invisible px-[1.6cqw] py-[1.8cqh]" color={GAMMA}>
            <p className="font-mono text-[0.62cqw] uppercase tracking-[0.3em] text-[#9FF09F]">Lo que advierte Sterns · resumen</p>
            <p className="mt-[1cqh] font-regal text-[1.5cqw] italic leading-snug text-white">Existen otros mundos ahí fuera… y podrían ser un peligro para el nuestro.</p>
            <Source kind="story" className="mt-[1.2cqh]" />
            <p className="mt-[0.6cqh] font-mono text-[0.55cqw] uppercase tracking-[0.15em] text-white/40">Paráfrasis de la presentación, no la frase exacta</p>
          </Panel>
        </div>
      </div>
      <div className="js-myst absolute inset-x-[5cqw] top-[22cqh]">
        <p className="js-s2 invisible font-hud text-[0.9cqw] font-bold uppercase tracking-[0.3em] text-white/60">Misterios abiertos · cada uno por separado</p>
        <div className="mt-[2cqh] grid grid-cols-4 gap-[3cqw]">
          {mysteries.map((m) => (
            <div key={m.t} className="js-s2 invisible relative border-2 border-dashed px-[1.2cqw] py-[2cqh]" style={{ borderColor: `${m.c}88`, background: `${m.c}10` }}>
              <p className="font-display text-[1.6cqw] uppercase leading-none text-white">{m.t}</p>
              <p className="mt-[1cqh] font-body text-[0.95cqw] leading-snug text-white/75">{m.d}</p>
              <p className="mt-[1.2cqh] font-mono text-[0.55cqw] uppercase tracking-[0.15em]" style={{ color: m.seen ? m.c : 'rgb(255 255 255 / 0.4)' }}>
                {m.seen ? '● Registrado' : '○ Pendiente de ver'}
              </p>
            </div>
          ))}
        </div>
        <p className="js-s2 invisible mt-[2cqh] text-center font-mono text-[0.7cqw] uppercase tracking-[0.25em] text-white/45">Sin conexiones confirmadas entre ellos</p>
        <div className="js-s3 invisible mx-auto mt-[3cqh] max-w-[70cqw]">
          <Caveat color={GAMMA}>No afirmamos que todos estos misterios tengan la misma causa, ni que Sterns conozca el plan de Doctor Doom. Son preguntas abiertas que retomaremos en el Acto V.</Caveat>
        </div>
      </div>
      <p className="js-final invisible pointer-events-none absolute inset-x-[6cqw] top-[40cqh] text-center font-display text-[3.6cqw] uppercase leading-tight text-white" style={{ textShadow: `0 0 2cqw ${BLUE}` }}>
        La próxima amenaza podría no provenir de nuestro propio universo.
      </p>
      <VideoSlot src={MEDIA.leaderVideo} label="Ver la escena" />
    </div>
  )
}

/* ───────────── Escena 24 · Archivo de héroes ───────────── */

export function HeroArchive12() {
  const { team } = useStore(c12)
  const badge = (id: string) => {
    const r = RECRUITS.find((x) => x.who.id === id)
    return r && team.includes(r.id) ? 'Equipo ideal de Fio' : null
  }
  return (
    <div className="relative h-full w-full overflow-hidden">
      <Head12 kicker="Escena 24 · Expedientes actualizados" title="Archivo de héroes" color={BLUE} />
      <HeroArchive files={HERO_FILES} dir={CAST_DIR} accent={ICE} badge={badge} className="absolute inset-x-[4cqw] top-[18cqh] h-[64cqh]" />
      <p className="absolute bottom-[11cqh] left-[4cqw] font-mono text-[0.6cqw] uppercase tracking-[0.15em] text-white/45">★ Equipo ideal elegido por Fio · no es el reparto confirmado de Doomsday</p>
    </div>
  )
}

/* ───────────── Escena 25 · Evaluación ───────────── */

const EXAM: Activity[] = [
  { kind: 'mc', title: '¿Quiénes son los padres de Shang-Chi?', options: ['Xu Wenwu y Ying Li', 'Trevor Slattery y Katy', 'Wong y Xialing', 'Aldrich Killian y Ying Li'], answer: 0, why: 'Shang-Chi es hijo de Xu Wenwu, líder de los Diez Anillos, y de Ying Li, que procedía de Ta Lo.' },
  {
    kind: 'assign',
    title: 'El misterio de los diez anillos',
    help: 'Toca cada frase para elegir.',
    options: ['Lo muestra la película', 'Todavía no se sabe'],
    items: [
      { id: 'a', label: 'Los anillos emiten una señal', answer: 'Lo muestra la película' },
      { id: 'b', label: 'El origen definitivo de los anillos', answer: 'Todavía no se sabe' },
      { id: 'c', label: 'A quién va dirigida la señal', answer: 'Todavía no se sabe' },
      { id: 'd', label: 'Wong, Bruce y Carol los estudian', answer: 'Lo muestra la película' },
    ],
    why: 'La escena de mitad de créditos muestra que los anillos envían una señal, pero no revela su origen ni su destino.',
  },
  { kind: 'mc', title: '¿Quién es Love?', options: ['La hija de Gorr, devuelta a la vida por Eternidad, a la que cuida Thor', 'La hija de Thor y Jane', 'Una variante de Jane Foster', 'Una agente de la TVA'], answer: 0, why: 'Gorr usó su deseo para recuperar a su hija. Antes de morir, Thor se comprometió a cuidarla.' },
  {
    kind: 'assign',
    title: 'Tres variantes del mismo hombre',
    help: 'Toca cada frase para elegir a quién corresponde.',
    options: ['Aquel que Permanece', 'Victor Timely', 'Kang'],
    items: [
      { id: 'a', label: 'Creó la TVA desde la Ciudadela', answer: 'Aquel que Permanece' },
      { id: 'b', label: 'Inventor del siglo XIX', answer: 'Victor Timely' },
      { id: 'c', label: 'Desterrado en el reino cuántico', answer: 'Kang' },
      { id: 'd', label: 'Muere al intentar reparar el Telar', answer: 'Victor Timely' },
    ],
    why: 'Son variantes de la misma persona con motivaciones distintas: el que controlaba la TVA, el inventor y el conquistador desterrado.',
  },
  { kind: 'mc', title: '¿Quién es el nuevo Falcon?', options: ['Joaquin Torres', 'Isaiah Bradley', 'Bucky Barnes', 'Thaddeus Ross'], answer: 0, why: 'Joaquin Torres, teniente de la Fuerza Aérea, hereda las alas cuando Sam se convierte en Capitán América.' },
  {
    kind: 'assign',
    title: '¿Vibranium o adamantium?',
    help: 'Toca cada frase para elegir.',
    options: ['Vibranium', 'Adamantium'],
    items: [
      { id: 'a', label: 'Absorbe la energía de los impactos', answer: 'Vibranium' },
      { id: 'b', label: 'Descubierto en la Isla Celestial', answer: 'Adamantium' },
      { id: 'c', label: 'El escudo del Capitán América', answer: 'Vibranium' },
      { id: 'd', label: 'Las garras de Wolverine en otra continuidad', answer: 'Adamantium' },
    ],
    why: 'El vibranium es el metal de Wakanda. El adamantium es extremadamente resistente y Brave New World lo relaciona con la Isla Celestial.',
  },
  { kind: 'mc', title: '¿Quién es Samuel Sterns?', options: ['Un científico expuesto a la sangre de Bruce que desarrolló una inteligencia extraordinaria', 'El hijo de Bruce Banner', 'Un general que persiguió a Hulk', 'Una variante de Kang'], answer: 0, why: 'Sterns, The Leader, quedó expuesto a la sangre de Bruce en 2008. Ross lo mantuvo encerrado durante años.' },
  {
    kind: 'order',
    title: 'Ordena la transformación de Ross',
    items: [
      { id: 'a', label: 'Ross tiene problemas de corazón' },
      { id: 'b', label: 'Toma los tratamientos de Sterns' },
      { id: 'c', label: 'Un momento de máximo estrés' },
      { id: 'd', label: 'Se transforma en Red Hulk' },
      { id: 'e', label: 'Sam apela a su humanidad' },
    ],
    shuffled: ['d', 'b', 'e', 'a', 'c'],
    why: 'Problema de corazón → tratamientos de Sterns (relacionados con la radiación gamma) → estrés → Red Hulk → Sam llega a su parte humana.',
  },
  { kind: 'mc', title: '¿Cuál es el nuevo papel de Sam Wilson?', options: ['Capitán América sin suero, decidido a reconstruir a los Avengers', 'Presidente de Estados Unidos', 'El nuevo Falcon', 'Agente de la TVA'], answer: 0, why: 'Sam es el Capitán América por quién es, no por un suero, y quiere volver a reunir a los Avengers.' },
  { kind: 'mc', title: '¿Qué advierte Sterns en la escena poscréditos?', options: ['Que existen otros mundos y que pueden ser un peligro', 'Que conoce el plan de Doctor Doom', 'Que Kang ha vuelto', 'Que los anillos le pertenecen'], answer: 0, why: 'Sterns advierte a Sam sobre otros mundos. No dice nada concreto sobre Doctor Doom.' },
]

export function Exam12(props: SceneComponentProps) {
  return <Evaluation {...props} activities={EXAM} scoreId="c12-avengers" kicker="Evaluación · La nueva generación" accent={ICE} verdicts={['Perfecto. Reclutadora de los Avengers.', 'Muy bien. Los nuevos héroes no tienen secretos para ti.', 'Lo importante es entenderlo: repasa abajo lo que faltó.']} onDone={() => unlockAchievement('reclutadora-avengers', { replay: true })} />
}

/* ───────────── Escena 26 · Wakanda necesita un nuevo protector ───────────── */

export const WAKANDA_STEPS = 4
export const C12_TOTAL = 26

function WakandaSkyline() {
  return (
    <svg viewBox="0 0 400 160" preserveAspectRatio="xMidYMax slice" className="h-full w-full" aria-hidden>
      <path d="M0 120 L40 80 L70 100 L110 60 L150 96 L190 70 L230 100 L270 64 L310 92 L350 72 L400 100 L400 160 L0 160 Z" fill="#1a0e2a" />
      {[[120, 40], [140, 64], [160, 30], [180, 56], [200, 22], [220, 50], [240, 36], [262, 60], [282, 44]].map(([x, h], k) => (
        <g key={k}>
          <path d={`M${x} 160 L${x + 3} ${100 - h} Q${x + 7} ${92 - h} ${x + 11} ${100 - h} L${x + 14} 160 Z`} fill="#2a1640" />
          <rect x={x + 6} y={104 - h} width="2" height={h * 0.6} fill="#F2D27A" opacity="0.25" />
        </g>
      ))}
      <path d="M0 140 Q200 124 400 140 L400 160 L0 160 Z" fill="#0a0612" />
    </svg>
  )
}

export function WakandaNext({ step, active }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!active) return
    if (!progress.get().chapters.c12?.completed) markCompleted('c12', C12_TOTAL)
    markOnce12('doneAt')
  }, [active])
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) {
      tl.fromTo(q('.js-ui'), { autoAlpha: 1 }, { autoAlpha: 0, duration: reduced ? 0.3 : 1.6, delay: 0.6 }, 0)
        .fromTo(q('.js-ui-slot'), { scale: 1 }, { scale: 0.6, duration: 1.6, stagger: 0.05 }, 0.6)
        .add(() => setAtmosphere({ palette: PAL12.wakanda, mode: 'cosmic', intensity: 0.35 }), 1.2)
        .fromTo(q('.js-wak'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 2 }, 1.2)
    }
    if (reached(2)) tl.to(q('.js-tc'), { autoAlpha: 0, duration: 0.6 }, 0).fromTo(q('.js-line'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 1.2, stagger: 1.2 }, 0.4)
    if (reached(3)) tl.to(q('.js-line'), { autoAlpha: 0.3, duration: 0.6 }, 0).fromTo(q('.js-next > *'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.5 }, 0.4)
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <div className="js-ui absolute inset-x-[6cqw] top-[20cqh] grid grid-cols-9 gap-[0.7cqw]">
        {RECRUITS.map((r) => (
          <div key={r.id} className="js-ui-slot h-[24cqh] border border-[#9FD0FF]/30 bg-[#0a1430]/70" />
        ))}
      </div>
      <div className="js-wak invisible absolute inset-0">
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 50% 30%, #3a1a6a, #12061e 55%, #050208)' }} />
        <AssetOr src={MEDIA.wakanda} alt="Wakanda" className="absolute inset-0 h-full w-full object-cover opacity-60" fallback={<div className="absolute inset-x-0 bottom-0 h-[55cqh]"><WakandaSkyline /></div>} />
        <div className="absolute inset-0" style={{ background: `linear-gradient(180deg, transparent 40%, ${WAKANDA}22)` }} />
      </div>
      <div className="js-tc absolute left-[6cqw] top-[16cqh] flex gap-[2cqw]">
        <Face p={CAST.tchalla} className="js-s1 invisible h-[44cqh] w-[17cqw]" />
        <div className="js-s1 invisible w-[38cqw]">
          <p className="font-mono text-[0.7cqw] uppercase tracking-[0.35em] text-[#F2D27A]">Expediente recuperado · Capítulos 04 a 06</p>
          <p className="mt-[0.6cqh] font-display text-[2.6cqw] uppercase leading-none text-white">T'Challa · Black Panther</p>
          <ul className="mt-[1.6cqh] space-y-[0.8cqh] font-body text-[1.05cqw] leading-snug text-white/85">
            <li>Rey de Wakanda, el país más avanzado del mundo gracias al vibranium.</li>
            <li>Su traje absorbe la energía de los golpes (Civil War, Capítulo 04).</li>
            <li>Defendió Wakanda contra el ejército de Thanos (Capítulo 05) y regresó en la batalla final (Capítulo 06).</li>
          </ul>
          <p className="mt-[1.6cqh] font-hud text-[0.85cqw] font-bold uppercase tracking-[0.2em] text-[#C8A0FF]">Situación actual: la descubriremos en el Capítulo 13</p>
        </div>
      </div>
      <div className="pointer-events-none absolute inset-x-0 top-[34cqh] text-center">
        <p className="js-line invisible font-display text-[3.2cqw] uppercase leading-none text-[#E8DCFF]">Mientras los Avengers intentaban reconstruirse…</p>
        <p className="js-line invisible mt-[2cqh] font-display text-[3.6cqw] uppercase leading-none" style={{ color: '#F2D27A', textShadow: `0 0 2cqw ${WAKANDA}` }}>
          Wakanda también debía encontrar un nuevo protector.
        </p>
      </div>
      <div className="js-next pointer-events-none absolute inset-x-0 top-[58cqh] text-center">
        <p className="invisible font-mono text-[1cqw] uppercase tracking-[0.6em] text-[#C8A0FF]">A continuación</p>
        <p className="invisible mt-[1.4cqh] font-display text-[4cqw] uppercase leading-none text-white" style={{ textShadow: `0 0 2cqw ${WAKANDA}` }}>
          Capítulo 13 — Wakanda y Talokan
        </p>
      </div>
    </div>
  )
}
