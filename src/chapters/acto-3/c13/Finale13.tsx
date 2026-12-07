import { useEffect, useRef } from 'react'
import { unlockAchievement } from '../../../engine/achievements'
import { setAtmosphere } from '../../../engine/atmosphere'
import { markCompleted, progress } from '../../../engine/progress'
import { useStore } from '../../../lib/createStore'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { VideoSlot } from '../../acto-1/c06/kit06'
import { type Activity, Evaluation } from '../../shared/Evaluation'
import { LoreArchive } from '../../shared/heroes/LoreArchive'
import { TvaStamp } from '../../shared/tva/TvaKit'
import { RECRUITS } from '../c12/data12'
import { Caveat, Face, Fact, Head12, Panel } from '../c12/kit12'
import { useBeats } from '../c12/useBeats'
import { LORE, TALOKAN_ZONES, TCHALLA_TIMELINE, WAKANDA_POINTS } from './content13'
import { c13, CAST_DIR13, CAST13, GOLD13, GRAY_Y, markOnce13, MEDIA13, MOURN, PAL13, RIRI, TEAL, VIOLET, VIOLET_SOFT } from './data13'
import { Face13 } from './kit13'

/* ═══════════════════════════════════════════════════════════════
   Escenas 22–27 del Capítulo 13: Wakanda y Talokan, el futuro de
   Wakanda, el hijo de T'Challa, el archivo de civilizaciones, la
   evaluación (logro «Guardiana de los dos reinos») y la transición
   al Capítulo 14 (gris, negro y amarillo).
   ═══════════════════════════════════════════════════════════════ */

/* ───────────── Escena 22 · Wakanda y Talokan ───────────── */

export const REALMS_STEPS = 4

export function TwoRealms({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const { wakandaSeen, talokanSeen } = useStore(c13)
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL13.intel, mode: 'cosmic', intensity: 0.25 })
      tl.fromTo(q('.js-orb'), { autoAlpha: 0, scale: 0.6 }, { autoAlpha: 1, scale: 1, duration: 1.2, stagger: 0.3 }, 0).fromTo(q('.js-bridge'), { scaleX: 0 }, { scaleX: 1, duration: reduced ? 0.3 : 1.6, transformOrigin: '0% 50%' }, 0.9)
    }
    if (reached(3)) tl.to(q('.js-info'), { autoAlpha: 0, duration: 0.5 }, 0)
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Head12 kicker="Escena 22 · Después de la batalla" title="Wakanda y Talokan" color={GOLD13} />
      <div className="absolute inset-x-[16cqw] top-[18cqh] h-[22cqh]">
        <div className="js-orb invisible absolute left-0 top-0 grid size-[20cqh] place-items-center rounded-full border-2" style={{ borderColor: VIOLET, background: `radial-gradient(circle, ${VIOLET}66, transparent 70%)`, boxShadow: `0 0 3cqw ${VIOLET}` }}>
          <span className="font-display text-[1.4cqw] uppercase text-white">Wakanda</span>
        </div>
        <div className="js-orb invisible absolute right-0 top-0 grid size-[20cqh] place-items-center rounded-full border-2" style={{ borderColor: TEAL, background: `radial-gradient(circle, ${TEAL}55, transparent 70%)`, boxShadow: `0 0 3cqw ${TEAL}` }}>
          <span className="font-display text-[1.4cqw] uppercase text-white">Talokan</span>
        </div>
        <div className="absolute left-[20cqh] right-[20cqh] top-[10cqh] h-[0.4cqh]">
          <div className="js-bridge absolute inset-0" style={{ background: `linear-gradient(90deg, ${VIOLET}, ${GOLD13}, ${TEAL})`, boxShadow: `0 0 1cqw ${GOLD13}`, transform: 'scaleX(0)' }} />
        </div>
      </div>
      <div className="js-info absolute inset-x-[5cqw] top-[44cqh] grid grid-cols-3 gap-[2cqw]">
        <div className="space-y-[1.4cqh]">
          <Fact className="js-s0 invisible" t="Un acuerdo" d="Namor acepta detener el conflicto, y las dos naciones llegan a un acuerdo." color={GOLD13} />
        </div>
        <div className="space-y-[1.4cqh]">
          <Fact className="js-s1 invisible" t="La visión de Namor" d="Cuando Attuma lo cuestiona, Namor explica que esta relación también puede beneficiar a Talokan frente a futuras amenazas de la superficie." color={TEAL} src="story" />
          <p className="js-s1 invisible font-body text-[0.9cqw] leading-snug text-white/60">No es una amistad absoluta ni una alianza militar incondicional.</p>
        </div>
        <Panel className="js-s2 invisible px-[1.2cqw] py-[1.2cqh]" color={VIOLET_SOFT}>
          <p className="font-mono text-[0.6cqw] uppercase tracking-[0.25em] text-[#C8A8FF]">Recuperado · escenas 4 y 8</p>
          <div className="mt-[0.8cqh] flex gap-[1cqw]">
            <svg viewBox="0 0 100 100" className="size-[11cqh] border border-[#8A4AFF]/40" aria-hidden>
              {WAKANDA_POINTS.map((w) => (
                <circle key={w.id} cx={w.x} cy={w.y} r="4" fill={wakandaSeen.includes(w.id) ? GOLD13 : 'none'} stroke={VIOLET_SOFT} strokeWidth="1.2" />
              ))}
            </svg>
            <svg viewBox="0 0 100 100" className="size-[11cqh] border border-[#2FD8C8]/40" aria-hidden>
              {TALOKAN_ZONES.map((t, i) => (
                <circle key={t.id} cx={20 + i * 15} cy={40 + (i % 2) * 20} r="5" fill={talokanSeen.includes(t.id) ? TEAL : 'none'} stroke={TEAL} strokeWidth="1.2" />
              ))}
            </svg>
          </div>
          <p className="mt-[0.6cqh] font-body text-[0.85cqw] text-white/70">
            Wakanda: {wakandaSeen.length}/{WAKANDA_POINTS.length} lugares · Talokan: {talokanSeen.length}/{TALOKAN_ZONES.length} zonas
          </p>
        </Panel>
      </div>
      <div className="pointer-events-none absolute inset-x-0 top-[48cqh] text-center">
        {['Dos civilizaciones.', 'Un recurso extraordinario.', 'Un acuerdo frágil.'].map((w, i) => (
          <p key={w} className="js-s3 invisible font-display text-[3.4cqw] uppercase leading-[1.2]" style={{ color: [VIOLET_SOFT, GOLD13, TEAL][i] }}>
            {w}
          </p>
        ))}
      </div>
    </div>
  )
}

/* ───────────── Escena 23 · El futuro de Wakanda ───────────── */

export const FUTURE_STEPS = 3

export function WakandaFuture({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ tl, q, reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL13.wakanda, mode: 'electric', intensity: 0.25 })
    if (reached(1)) tl.to(q('.js-roles'), { autoAlpha: 0, duration: 0.5 }, 0)
  })
  const states = [
    { p: CAST13.shuri, s: 'Black Panther.' },
    { p: CAST13.mbaku, s: 'Se presenta para reclamar el trono.' },
    { p: CAST13.namor, s: 'Acuerdo con Wakanda.' },
    { p: CAST13.okoye, s: 'Midnight Angel.' },
    { p: CAST13.nakia, s: 'En Haití.' },
    { p: CAST13.ramonda, s: 'Fallecida.' },
    { p: CAST13.riri, s: 'Regresa a Estados Unidos.' },
    { p: CAST13.everett, s: 'Detenido por Valentina, su superiora, por ayudar a Wakanda.' },
  ]
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Head12 kicker="Escena 23 · Wakanda Forever" title="El futuro de Wakanda" color={VIOLET_SOFT} />
      <div className="js-roles absolute inset-x-[5cqw] top-[22cqh]">
        <Fact className="js-s0 invisible" t="M’Baku reclama el trono" d="Durante la ceremonia, M’Baku se presenta para reclamar el trono de Wakanda." color={CAST13.mbaku.color} />
        <div className="mt-[3cqh] grid grid-cols-2 gap-[2cqw]">
          <Panel className="js-s0 invisible px-[1.6cqw] py-[1.8cqh]" color={GOLD13}>
            <p className="font-display text-[2cqw] uppercase leading-none text-white">Gobernante de Wakanda</p>
            <p className="mt-[1cqh] font-body text-[1.05cqw] leading-snug text-white/85">Quien ocupa el trono y dirige la nación.</p>
          </Panel>
          <Panel className="js-s0 invisible px-[1.6cqw] py-[1.8cqh]" color={VIOLET}>
            <p className="font-display text-[2cqw] uppercase leading-none text-white">Black Panther</p>
            <p className="mt-[1cqh] font-body text-[1.05cqw] leading-snug text-white/85">La protectora de Wakanda. T’Challa era ambas cosas; la película no muestra que Shuri ocupe los dos cargos.</p>
          </Panel>
        </div>
      </div>
      <div className="js-s1 invisible absolute inset-x-[5cqw] top-[20cqh] grid grid-cols-4 gap-[1.2cqw]">
        {states.map((x) => (
          <div key={x.p.id} className="flex gap-[0.8cqw]">
            <Face13 p={x.p} className="h-[15cqh] w-[7cqw] shrink-0" label={false} dim={x.p.id === 'ramonda'} />
            <div>
              <p className="font-hud text-[0.9cqw] font-bold uppercase leading-tight tracking-[0.06em] text-white">{x.p.name}</p>
              <p className="mt-[0.4cqh] font-body text-[0.88cqw] leading-snug text-white/75">{x.s}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="js-s2 invisible absolute bottom-[12cqh] left-[5cqw] right-[5cqw]">
        <Caveat color={RIRI}>La historia de Riri continúa en la serie Ironheart, que no desarrollamos en este capítulo.</Caveat>
      </div>
    </div>
  )
}

/* ───────────── Escena 24 · El hijo de T'Challa ───────────── */

export const SON_STEPS = 5

export function TChallaSon({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL13.mourn, mode: 'embers', intensity: 0.2 })
    if (reached(2)) tl.to(q('.js-story'), { autoAlpha: 0, duration: 0.5 }, 0).fromTo(q('.js-tl > *'), { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.25 }, 0.4)
    if (reached(3)) tl.to(q('.js-tl'), { autoAlpha: 0.3, duration: 0.6 }, 0).fromTo(q('.js-legacy'), { autoAlpha: 0, letterSpacing: '0.8em' }, { autoAlpha: 1, letterSpacing: '0.15em', duration: reduced ? 0.3 : 2 }, 0.4)
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <div className="pointer-events-none absolute inset-0" style={{ background: 'linear-gradient(180deg, #3a1e28 0%, #E8905A 52%, #1a2a3a 53%, #050a10 100%)', opacity: 0.55 }} />
      <Head12 kicker="Escena 24 · Escena de mitad de créditos" title="El hijo de T’Challa" color={GOLD13} />
      <div className="js-story absolute inset-x-[5cqw] top-[24cqh] flex gap-[3cqw]">
        <div className="js-s0 invisible flex shrink-0 gap-[0.8cqw]">
          <Face13 p={CAST13.shuri} className="h-[30cqh] w-[13cqw]" />
          <Face13 p={CAST13.nakia} className="h-[30cqh] w-[13cqw]" />
        </div>
        <div className="flex-1 space-y-[1.6cqh]">
          <Fact className="js-s0 invisible" t="Haití" d="Shuri visita a Nakia, que vive en Haití." color={MOURN} />
          <Fact className="js-s1 invisible" t="Toussaint" d="Nakia le presenta a su hijo, Toussaint. Es hijo de T’Challa, y su nombre wakandiano es T’Challa." color={GOLD13} />
          <div className="js-s1 invisible">
            <Face13 p={CAST13.toussaint} className="h-[20cqh] w-[10cqw]" />
          </div>
        </div>
      </div>
      <div className="js-tl absolute inset-x-[5cqw] top-[30cqh] grid grid-cols-5 gap-[1cqw]">
        {TCHALLA_TIMELINE.map((e) => (
          <div key={e.t} className="invisible border-t-[0.3cqw] pt-[0.8cqh]" style={{ borderColor: VIOLET }}>
            <p className="font-mono text-[0.75cqw] text-[#F2D27A]">{e.y}</p>
            <p className="font-display text-[1.2cqw] uppercase leading-none text-white">{e.t}</p>
          </div>
        ))}
        <div className="invisible border-t-[0.3cqw] pt-[0.8cqh]" style={{ borderColor: GOLD13 }}>
          <p className="font-mono text-[0.75cqw] text-[#F2D27A]">2022</p>
          <p className="font-display text-[1.2cqw] uppercase leading-none text-white">Toussaint · T’Challa</p>
        </div>
      </div>
      <p className="js-legacy invisible pointer-events-none absolute inset-x-0 top-[48cqh] text-center font-display text-[5cqw] uppercase text-white" style={{ textShadow: `0 0 2cqw ${GOLD13}` }}>
        El legado continúa
      </p>
      <div className="js-s4 invisible absolute bottom-[12cqh] left-[20cqw] right-[20cqw]">
        <Caveat color={GOLD13}>No sabemos si el niño será Black Panther ni si tendrá algún papel en Doomsday.</Caveat>
      </div>
      <VideoSlot src={MEDIA13.creditsVideo} label="Ver la escena" />
    </div>
  )
}

/* ───────────── Escena 25 · Archivo de civilizaciones ───────────── */

export function CivArchive() {
  return (
    <div className="relative h-full w-full overflow-hidden">
      <Head12 kicker="Escena 25 · Wakanda y Talokan" title="Archivo de civilizaciones" color={GOLD13} />
      <LoreArchive entries={LORE} dir={CAST_DIR13} accent="#9FE8A0" className="absolute inset-x-[4cqw] top-[18cqh] h-[64cqh]" />
    </div>
  )
}

/* ───────────── Escena 26 · Evaluación ───────────── */

const EXAM: Activity[] = [
  { kind: 'mc', title: '¿Qué recurso comparten Wakanda y Talokan?', options: ['El vibranium', 'El adamantium', 'La Gema del Alma', 'Las partículas Pym'], answer: 0, why: 'Los dos reinos tienen vibranium: Wakanda en su territorio y Talokan bajo el océano.' },
  {
    kind: 'order',
    title: 'Ordena el origen de Talokan',
    items: [
      { id: 'a', label: 'Enfermedades y colonización' },
      { id: 'b', label: 'El chamán bebe la planta' },
      { id: 'c', label: 'El pueblo vive bajo el mar' },
      { id: 'd', label: 'Nace Namor' },
    ],
    shuffled: ['c', 'a', 'd', 'b'],
    why: 'Un pueblo maya sufre enfermedades y colonización → la planta relacionada con el vibranium los transforma → se van a vivir al mar → nace Namor.',
  },
  {
    kind: 'assign',
    title: '¿Es una habilidad de Namor?',
    help: 'Toca cada frase para elegir.',
    options: ['Sí', 'No'],
    items: [
      { id: 'a', label: 'Respira dentro y fuera del agua', answer: 'Sí' },
      { id: 'b', label: 'Vuela con las alas de sus tobillos', answer: 'Sí' },
      { id: 'c', label: 'Controla el tiempo', answer: 'No' },
      { id: 'd', label: 'Vive muchísimo tiempo', answer: 'Sí' },
    ],
    why: 'Namor respira en ambos medios, vuela, tiene fuerza sobrehumana y una longevidad extraordinaria. No controla el tiempo.',
  },
  { kind: 'mc', title: '¿Quién es Riri Williams?', options: ['Una joven inventora del MIT que creó un detector de vibranium', 'La hija de Tony Stark', 'Una guerrera de Talokan', 'Una Dora Milaje'], answer: 0, why: 'Riri construyó el detector que puso en peligro a Talokan y su propia armadura.' },
  { kind: 'mc', title: '¿Cómo consigue Shuri sus poderes?', options: ['Sintetiza la hierba en forma de corazón y la toma', 'Se los da Namor', 'Los hereda al nacer', 'Usa una Gema del Infinito'], answer: 0, why: 'Con su ciencia y la planta del brazalete de Namor recrea la hierba y, al tomarla, obtiene las capacidades de Black Panther.' },
  {
    kind: 'assign',
    title: '¿De qué reino son?',
    help: 'Toca cada personaje para elegir.',
    options: ['Wakanda', 'Talokan'],
    items: [
      { id: 'a', label: 'Okoye', answer: 'Wakanda' },
      { id: 'b', label: 'Namora', answer: 'Talokan' },
      { id: 'c', label: 'M’Baku', answer: 'Wakanda' },
      { id: 'd', label: 'Attuma', answer: 'Talokan' },
    ],
    why: 'Okoye y M’Baku son de Wakanda; Namora y Attuma son guerreros de Talokan.',
  },
  { kind: 'mc', title: '¿Qué quiere Namor por encima de todo?', options: ['Proteger a su pueblo y su secreto', 'Gobernar Wakanda', 'Ser un Avenger', 'Destruir el vibranium'], answer: 0, why: 'Teme que, si el mundo descubre Talokan, su pueblo vuelva a sufrir como en la colonización.' },
  { kind: 'mc', title: '¿Qué decide Shuri al final?', options: ['Perdonar a Namor y preservar la paz', 'Vengarse de Namor', 'Abandonar Wakanda', 'Unirse a Talokan contra el mundo'], answer: 0, why: 'Tiene la oportunidad de matarlo, pero elige la paz y evita que la guerra continúe.' },
  { kind: 'mc', title: '¿Cómo se llama el hijo de T’Challa?', options: ['Toussaint, cuyo nombre wakandiano es T’Challa', 'N’Jadaka', 'T’Chaka', 'M’Baku'], answer: 0, why: 'En la escena de mitad de créditos, Nakia presenta a Shuri a su hijo Toussaint, cuyo nombre wakandiano es T’Challa.' },
]

export function Exam13(props: SceneComponentProps) {
  return <Evaluation {...props} activities={EXAM} scoreId="c13-reinos" kicker="Evaluación · Wakanda y Talokan" accent={GOLD13} verdicts={['Perfecto. Guardiana de los dos reinos.', 'Muy bien. Wakanda y Talokan te reconocen.', 'Lo importante es entenderlo: repasa abajo lo que faltó.']} onDone={() => unlockAchievement('guardiana-dos-reinos', { replay: true })} />
}

/* ───────────── Escena 27 · Un equipo inesperado ───────────── */

export const TEAM_STEPS = 5
export const C13_TOTAL = 27

const CLASSIFIED = [
  { p: CAST13.yelena, d: 'Hermana de Natasha Romanoff (Capítulo 07).' },
  { p: CAST13.bucky, d: 'Antiguo Soldado de Invierno (Capítulo 07).' },
  { p: CAST13.alexei, d: 'El supersoldado ruso de Black Widow.' },
  { p: CAST13.walker, d: 'John Walker (Capítulo 07).' },
  { p: CAST13.ghost, d: 'Apareció en Ant-Man and the Wasp.' },
  { p: CAST13.taskmaster, d: 'Apareció en Black Widow.' },
  { p: CAST13.valentina, d: 'Contactó en secreto con John Walker y con Yelena. En Wakanda Forever detiene a Everett Ross.' },
]

export function UnexpectedTeam({ step, active }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!active) return
    if (!progress.get().chapters.c13?.completed) markCompleted('c13', C13_TOTAL)
    markOnce13('doneAt')
  }, [active])
  useBeats(root, step, ({ tl, q, reached }) => {
    if (reached(1)) tl.add(() => {
      setAtmosphere({ palette: PAL13.gray, mode: 'electric', intensity: 0.25 })
      markOnce13('classifiedAt')
    }, 0).to(q('.js-heroes'), { autoAlpha: 0.15, duration: 0.6 }, 0).fromTo(q('.js-file'), { autoAlpha: 0, rotateY: 70 }, { autoAlpha: 1, rotateY: 0, duration: 0.5, stagger: 0.15 }, 0.3)
    if (reached(3)) tl.to(q('.js-files, .js-heroes'), { autoAlpha: 0, duration: 0.6 }, 0)
    if (reached(4)) tl.to(q('.js-line'), { autoAlpha: 0.3, duration: 0.5 }, 0)
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <div className="pointer-events-none absolute inset-0" style={{ background: 'repeating-linear-gradient(135deg, rgb(232 194 26 / 0.04) 0 2cqw, transparent 2cqw 4cqw)' }} />
      <Head12 kicker="Escena 27 · Archivos de Tierra-616" title="Un equipo inesperado" color={GRAY_Y} />
      <div className="js-heroes absolute inset-x-[5cqw] top-[20cqh]">
        <p className="js-s0 invisible font-mono text-[0.65cqw] uppercase tracking-[0.3em] text-white/55">Héroes disponibles en Tierra-616 (selección del Capítulo 12)</p>
        <div className="mt-[1cqh] flex gap-[0.6cqw]">
          {RECRUITS.map((r) => (
            <Face key={r.id} p={r.who} className="js-s0 invisible h-[13cqh] w-[6.5cqw]" label={false} />
          ))}
        </div>
      </div>
      <div className="js-files absolute inset-x-[5cqw] top-[40cqh] grid grid-cols-4 gap-[1cqw]" style={{ perspective: '60cqw' }}>
        {CLASSIFIED.map((c) => (
          <div key={c.p.id} className="js-file invisible relative flex gap-[0.8cqw] border border-[#E8C21A]/40 bg-black/70 px-[0.8cqw] py-[1cqh]">
            <Face13 p={c.p} className="h-[12cqh] w-[6cqw] shrink-0" label={false} style={{ filter: 'grayscale(1)' }} />
            <div className="min-w-0">
              <p className="truncate font-hud text-[0.9cqw] font-bold uppercase tracking-[0.06em] text-white">{c.p.name}</p>
              <p className="mt-[0.3cqh] font-body text-[0.8cqw] leading-snug text-white/70">{c.d}</p>
              <span className="mt-[0.4cqh] inline-block bg-[#E8C21A] px-[0.4cqw] font-mono text-[0.55cqw] font-bold uppercase tracking-[0.2em] text-black">Clasificado</span>
            </div>
          </div>
        ))}
        <div className="js-s2 invisible relative overflow-hidden border-2 border-dashed border-[#E8C21A] bg-black/80 px-[0.8cqw] py-[1cqh]">
          <p className="font-display text-[1.6cqw] uppercase leading-none text-[#E8C21A]">Proyecto Sentry</p>
          <div className="mt-[0.8cqh] space-y-[0.4cqh]">
            {[80, 60, 70].map((w) => (
              <span key={w} className="block h-[1cqh] bg-white/20" style={{ width: `${w}%` }} />
            ))}
          </div>
          <p className="mt-[0.8cqh] font-mono text-[0.65cqw] font-bold uppercase tracking-[0.25em] text-white">Estado: clasificado</p>
        </div>
      </div>
      <p className="js-line js-s3 invisible pointer-events-none absolute inset-x-[6cqw] top-[40cqh] text-center font-display text-[3.6cqw] uppercase leading-tight text-white" style={{ textShadow: `0 0 2cqw ${GRAY_Y}88` }}>
        No todos los héroes comienzan siendo héroes.
      </p>
      <div className="js-s4 invisible pointer-events-none absolute inset-x-0 top-[62cqh] text-center">
        <p className="font-mono text-[1cqw] uppercase tracking-[0.6em] text-[#E8C21A]">A continuación</p>
        <p className="mt-[1.4cqh] font-display text-[4cqw] uppercase leading-none text-white">Capítulo 14 — Los nuevos Avengers</p>
      </div>
      <div className="js-s1 invisible absolute bottom-[11cqh] left-[5cqw] flex items-center gap-[1cqw]">
        <TvaStamp color={GRAY_Y} rotate={-3}>
          Archivos clasificados
        </TvaStamp>
        <p className="font-mono text-[0.6cqw] uppercase tracking-[0.15em] text-white/45">Adelanto: sus historias se contarán en el Capítulo 14</p>
      </div>
    </div>
  )
}
