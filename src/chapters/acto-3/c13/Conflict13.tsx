import { useRef, useState } from 'react'
import { useStore } from '../../../lib/createStore'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { Source, TvaStamp } from '../../shared/tva/TvaKit'
import { Caveat, Fact, Head12, Panel } from '../c12/kit12'
import { useBeats } from '../c12/useBeats'
import { btn13, c13, CAST13, GOLD13, markOnce13, MOURN, PAL13, RIRI, sfx13, TEAL, toggleAgree, VIOLET, VIOLET_SOFT } from './data13'
import { Face13 } from './kit13'

/* ═══════════════════════════════════════════════════════════════
   Escenas 10–13 del Capítulo 13: Riri Williams, una propuesta
   peligrosa, la guerra entre Wakanda y Talokan, y Shuri lo ha
   perdido todo. Las tragedias se tratan sin minijuegos ni puntos.
   ═══════════════════════════════════════════════════════════════ */

/* ───────────── Escena 10 · Riri Williams ───────────── */

export const RIRI_STEPS = 4

const PARTS = [
  { id: 'helmet', t: 'Casco', d: 'Protección y visión de la armadura.' },
  { id: 'core', t: 'Pecho y energía', d: 'El centro de la armadura, que alimenta el resto de piezas.' },
  { id: 'arms', t: 'Brazos', d: 'Guanteletes con los que ataca y maniobra.' },
  { id: 'jets', t: 'Propulsores', d: 'Le permiten volar.' },
  { id: 'legs', t: 'Piernas', d: 'Estructura y estabilidad para el vuelo.' },
]

function RiriArmor({ parts }: { parts: string[] }) {
  const on = (id: string) => (parts.includes(id) ? 1 : 0.08)
  const c = RIRI
  const g = '#F2C24A'
  return (
    <svg viewBox="-100 -130 200 260" className="h-full w-full" aria-hidden>
      <g style={{ opacity: on('legs'), transition: 'opacity 0.6s' }}>
        <path d="M-24 40 L-6 40 L-8 118 L-28 118 Z M24 40 L6 40 L8 118 L28 118 Z" fill={c} stroke={g} strokeWidth="2" />
      </g>
      <g style={{ opacity: on('jets'), transition: 'opacity 0.6s' }}>
        <path d="M-28 118 L-8 118 L-12 128 L-24 128 Z M28 118 L8 118 L12 128 L24 128 Z" fill={g} />
        <path d="M-40 -30 L-56 20 L-44 22 Z M40 -30 L56 20 L44 22 Z" fill={g} opacity="0.8" />
      </g>
      <g style={{ opacity: on('core'), transition: 'opacity 0.6s' }}>
        <path d="M-34 -50 Q0 -62 34 -50 L30 40 L-30 40 Z" fill={c} stroke={g} strokeWidth="2" />
        <path d="M0 -36 L14 -6 L0 22 L-14 -6 Z" fill="#FFF0C8" style={{ filter: 'drop-shadow(0 0 6px #FFD27A)' }} />
      </g>
      <g style={{ opacity: on('arms'), transition: 'opacity 0.6s' }}>
        <path d="M-34 -48 L-56 -40 L-62 30 L-46 32 L-40 -20 Z M34 -48 L56 -40 L62 30 L46 32 L40 -20 Z" fill={c} stroke={g} strokeWidth="2" />
      </g>
      <g style={{ opacity: on('helmet'), transition: 'opacity 0.6s' }}>
        <path d="M-18 -110 Q0 -122 18 -110 L20 -76 Q0 -64 -20 -76 Z" fill={c} stroke={g} strokeWidth="2" />
        <path d="M-12 -96 L12 -96 L10 -88 L-10 -88 Z" fill="#FFF0C8" />
      </g>
    </svg>
  )
}

export function RiriWilliams({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [parts, setParts] = useState<string[]>([])
  const [focus, setFocus] = useState<string | null>(null)
  useBeats(root, step, ({ tl, q, reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL13.riri, mode: 'electric', intensity: 0.25 })
    if (reached(2)) tl.to(q('.js-bio'), { autoAlpha: 0, duration: 0.5 }, 0)
    if (reached(3)) tl.add(() => markOnce13('ririAt'), 0)
  })
  const add = (id: string) => {
    setParts((p) => (p.includes(id) ? p : [...p, id]))
    setFocus(id)
    sfx13('nano')
  }
  const f = PARTS.find((x) => x.id === focus)
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Head12 kicker="Escena 10 · Ironheart" title="Riri Williams" color={RIRI} />
      <div className="js-bio absolute inset-x-[5cqw] top-[24cqh] flex gap-[3cqw]">
        <Face13 p={CAST13.riri} className="js-s0 invisible h-[50cqh] w-[20cqw] shrink-0" />
        <div className="flex-1 space-y-[2cqh]">
          <Fact className="js-s0 invisible" t="Una joven inventora" d="Riri es una estudiante muy joven del MIT, capaz de construir tecnología muy avanzada por su cuenta." color={RIRI} />
          <Fact className="js-s1 invisible" t="El detector de vibranium" d="Diseñó la máquina capaz de detectar vibranium que usó la expedición en el océano." color={GOLD13} />
          <Fact className="js-s1 invisible" t="Una amenaza para Talokan" d="Por eso Namor la considera un peligro para su pueblo y quiere encontrarla." color={TEAL} />
        </div>
      </div>
      <div className="js-s2 invisible absolute inset-x-[5cqw] top-[20cqh] grid grid-cols-[1fr_1.1fr] gap-[3cqw]">
        <div className="relative h-[62cqh] border border-white/10" style={{ background: 'radial-gradient(circle at 50% 40%, #3a0e0e, #060202 70%)' }}>
          <RiriArmor parts={parts} />
          <p className="absolute bottom-[1cqh] left-[1cqw] font-mono text-[0.55cqw] uppercase tracking-[0.15em] text-white/40">Esquema de la presentación · no es la armadura real</p>
        </div>
        <div>
          <p className="font-mono text-[0.65cqw] uppercase tracking-[0.3em] text-[#FF9A8A]">Ensamblaje de armadura · {parts.length}/{PARTS.length}</p>
          <div className="mt-[1cqh] flex flex-wrap gap-[0.4cqw]">
            {PARTS.map((p) => (
              <button key={p.id} type="button" onClick={(e) => (add(p.id), e.currentTarget.blur())} className={btn13} style={{ borderColor: parts.includes(p.id) ? RIRI : 'rgb(255 255 255 / 0.25)', background: parts.includes(p.id) ? `${RIRI}30` : undefined }}>
                {p.t}
              </button>
            ))}
            <button type="button" onClick={(e) => (setParts(PARTS.map((p) => p.id)), sfx13('nano'), e.currentTarget.blur())} className={btn13} style={{ borderColor: GOLD13 }}>
              Ensamblar todo
            </button>
          </div>
          <p className="mt-[1cqh] min-h-[3cqh] font-body text-[1cqw] text-white/75">{f ? `${f.t}: ${f.d}` : 'Toca cada pieza para montarla.'}</p>
          <div className="mt-[1.4cqh] grid grid-cols-2 gap-[1cqw]">
            <Panel className="px-[1cqw] py-[1.2cqh]" color="#E8523A">
              <p className="font-hud text-[0.85cqw] font-bold uppercase tracking-[0.2em] text-[#FFB0A0]">Tony Stark</p>
              <p className="mt-[0.6cqh] font-body text-[0.92cqw] leading-snug text-white/80">Un empresario adulto con enormes recursos y décadas de experiencia (Capítulos 01 a 06).</p>
            </Panel>
            <Panel className="px-[1cqw] py-[1.2cqh]" color={RIRI}>
              <p className="font-hud text-[0.85cqw] font-bold uppercase tracking-[0.2em] text-[#FFB0A0]">Riri Williams</p>
              <p className="mt-[0.6cqh] font-body text-[0.92cqw] leading-snug text-white/80">Una estudiante que construye su propia armadura con sus propios diseños.</p>
            </Panel>
          </div>
        </div>
      </div>
      <div className="js-s3 invisible absolute bottom-[11cqh] left-[5cqw] right-[5cqw] flex items-center gap-[1.4cqw]">
        <TvaStamp color={RIRI} rotate={-3}>
          Expediente registrado
        </TvaStamp>
        <Caveat className="flex-1" color={RIRI}>
          Riri no es la sucesora oficial de Tony Stark ni una integrante confirmada de los Avengers. Su tecnología es suya.
        </Caveat>
      </div>
    </div>
  )
}

/* ───────────── Escena 11 · Una propuesta peligrosa ───────────── */

export const PROPOSAL_STEPS = 4

const ARGS = [
  { id: 'n1', side: 'namor', t: 'Si el mundo descubre Talokan, intentará quitarles el vibranium.' },
  { id: 'n2', side: 'namor', t: 'Su pueblo ya sufrió la colonización: no quiere que se repita.' },
  { id: 's1', side: 'shuri', t: 'Una guerra contra todo el mundo pondría en peligro a muchísimas personas.' },
  { id: 's2', side: 'shuri', t: 'Riri es una joven que no sabía lo que provocaría su invento.' },
]

export function DangerousProposal({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const { agree } = useStore(c13)
  useBeats(root, step, ({ tl, q, reached }) => {
    if (reached(2)) tl.to(q('.js-story'), { autoAlpha: 0, duration: 0.5 }, 0)
    if (reached(3)) tl.to(q('.js-mot'), { autoAlpha: 0, duration: 0.5 }, 0)
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Head12 kicker="Escena 11 · Namor, Ramonda y Shuri" title="Una propuesta peligrosa" color={GOLD13} />
      <div className="js-story absolute inset-x-[5cqw] top-[24cqh] grid grid-cols-2 gap-[3cqw]">
        <div className="js-s0 invisible space-y-[1.6cqh]">
          <div className="flex gap-[0.8cqw]">
            <Face13 p={CAST13.namor} className="h-[20cqh] w-[9cqw]" />
            <Face13 p={CAST13.ramonda} className="h-[20cqh] w-[9cqw]" />
            <Face13 p={CAST13.shuri} className="h-[20cqh] w-[9cqw]" />
          </div>
          <Fact t="Namor entra en Wakanda" d="Supera sus defensas sin ser detectado y se presenta ante Ramonda y Shuri. Exige que le ayuden a encontrar a la científica que creó el detector… o atacará Wakanda." color={TEAL} />
        </div>
        <div className="space-y-[1.6cqh]">
          <Fact className="js-s1 invisible" t="Shuri en Talokan" d="Shuri encuentra a Riri, pero ambas acaban en manos de Talokan. Allí Namor le muestra su ciudad y le cuenta su historia." color={TEAL} />
          <Fact className="js-s1 invisible" t="La propuesta" d="Namor propone que Wakanda y Talokan se unan contra el mundo de la superficie. Si Wakanda se niega, la considerará su enemiga." color="#FF8A8A" />
          <Source kind="film" className="js-s1 invisible" />
        </div>
      </div>
      <div className="js-mot js-s2 invisible absolute inset-x-[5cqw] top-[24cqh] grid grid-cols-2 gap-[3cqw]">
        <Panel className="px-[1.8cqw] py-[2cqh]" color={TEAL}>
          <p className="font-display text-[2.6cqw] uppercase leading-none" style={{ color: TEAL }}>
            Namor
          </p>
          <p className="mt-[1.4cqh] font-body text-[1.2cqw] leading-snug text-white/90">Considera que si Talokan queda expuesto, la supervivencia de su pueblo estará en peligro.</p>
        </Panel>
        <Panel className="px-[1.8cqw] py-[2cqh]" color={VIOLET}>
          <p className="font-display text-[2.6cqw] uppercase leading-none" style={{ color: VIOLET_SOFT }}>
            Shuri
          </p>
          <p className="mt-[1.4cqh] font-body text-[1.2cqw] leading-snug text-white/90">Quiere proteger Wakanda sin provocar una guerra innecesaria.</p>
        </Panel>
      </div>
      <div className="js-s3 invisible absolute inset-x-[5cqw] top-[22cqh]">
        <p className="font-hud text-[0.95cqw] font-bold uppercase tracking-[0.25em] text-white/75">Reflexiona: ¿qué argumentos entiendes? Puedes marcar varios.</p>
        <div className="mt-[1.6cqh] grid grid-cols-2 gap-[1.4cqw]">
          {ARGS.map((a) => {
            const on = agree.includes(a.id)
            const col = a.side === 'namor' ? TEAL : VIOLET
            return (
              <button key={a.id} type="button" onClick={(e) => (toggleAgree(a.id), sfx13('holo'), e.currentTarget.blur())} className="border-2 px-[1.2cqw] py-[1.4cqh] text-left transition-colors" style={{ borderColor: on ? col : `${col}44`, background: on ? `${col}22` : 'rgb(0 0 0 / 0.5)' }}>
                <p className="font-mono text-[0.6cqw] uppercase tracking-[0.25em]" style={{ color: col }}>
                  Argumento de {a.side === 'namor' ? 'Namor' : 'Shuri'} {on && '· ✓ lo entiendo'}
                </p>
                <p className="mt-[0.6cqh] font-body text-[1.1cqw] leading-snug text-white/90">{a.t}</p>
              </button>
            )
          })}
        </div>
        <Caveat className="mt-[2cqh]" color={GOLD13}>
          No hay respuestas correctas: entender a los dos no cambia lo que ocurre en la película. Tu reflexión se guarda.
        </Caveat>
      </div>
    </div>
  )
}

/* ───────────── Escena 12 · La guerra entre Wakanda y Talokan ───────────── */

export const WAR_STEPS = 5

export function KingdomsWar({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(1)) {
      tl.add(() => {
        deferAtmosphere({ palette: PAL13.ocean, mode: 'cosmic', intensity: 0.35, energy: 0.4 })
        sfx13('clash')
      }, 0)
        .fromTo(q('.js-wave'), { autoAlpha: 1, yPercent: 100 }, { autoAlpha: 1, yPercent: 35, duration: reduced ? 0.3 : 2.4, ease: 'power2.out' }, 0)
        .fromTo(q('.js-shield'), { autoAlpha: 0, scale: 0.6 }, { autoAlpha: 1, scale: 1, duration: 1, stagger: 0.2 }, 0.6)
    }
    if (reached(3)) tl.add(() => deferAtmosphere({ palette: PAL13.mourn, mode: 'embers', intensity: 0.15, energy: 0 }), 0).to(q('.js-battle'), { autoAlpha: 0, duration: 1.4 }, 0)
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <div className="js-battle absolute inset-0">
        <div className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(ellipse at 50% 20%, #2a1650, #050208 70%)' }} />
        <div className="js-wave invisible pointer-events-none absolute inset-x-0 bottom-0 h-full" style={{ background: 'linear-gradient(180deg, transparent, #0E5A7Acc 8%, #062a3a)' }}>
          <div className="absolute inset-x-0 top-0 h-[3cqh]" style={{ background: 'linear-gradient(180deg, #BFFFF4aa, transparent)' }} />
        </div>
        {[30, 50, 70].map((x) => (
          <div key={x} className="pointer-events-none absolute top-[30cqh] h-[30cqh] w-[22cqh]" style={{ left: `calc(${x}% - 11cqh)` }}>
            <div className="js-shield invisible absolute inset-0 rounded-full border-[0.25cqw]" style={{ borderColor: VIOLET, boxShadow: `0 0 3cqw ${VIOLET}, inset 0 0 2cqw ${VIOLET}88` }} />
          </div>
        ))}
      </div>
      <Head12 kicker="Escena 12 · Wakanda Forever" title="La guerra entre Wakanda y Talokan" color={TEAL} />
      <div className="absolute left-[5cqw] top-[24cqh] w-[44cqw] space-y-[1.6cqh]">
        <Fact className="js-s0 invisible" t="La tensión aumenta" d="Nakia rescata a Shuri y a Riri de Talokan. En la huida muere un guerrero talokanil, y Namor lo considera un ataque." color={GOLD13} />
        <Fact className="js-s1 invisible" t="El ataque" d="Namor y sus fuerzas surgen del agua e inundan parte de Wakanda. Las defensas wakandianas intentan resistir." color={TEAL} />
        <Fact className="js-s2 invisible" t="Las consecuencias" d="Muchas personas resultan heridas o mueren, y una parte de la ciudad queda destruida." color={VIOLET_SOFT} />
      </div>
      <div className="js-s3 invisible absolute inset-x-[10cqw] top-[30cqh] text-center">
        <Face13 p={CAST13.ramonda} className="mx-auto h-[26cqh] w-[12cqw]" />
        <p className="mt-[2cqh] font-regal text-[1.8cqw] italic leading-snug text-[#F4EEDF]">La reina Ramonda salva a Riri cuando el agua la arrastra, y pierde la vida.</p>
      </div>
      <Panel className="js-s4 invisible absolute bottom-[12cqh] left-[30cqw] right-[30cqw] px-[1.4cqw] py-[1.2cqh] text-center" color={MOURN}>
        <p className="font-mono text-[0.62cqw] uppercase tracking-[0.3em] text-white/55">Expediente actualizado</p>
        <p className="mt-[0.5cqh] font-display text-[1.6cqw] uppercase leading-none text-white">Reina Ramonda</p>
        <p className="mt-[0.6cqh] font-body text-[0.95cqw] text-white/80">Madre de T’Challa y Shuri. Gobernó Wakanda tras la muerte de su hijo. Falleció protegiendo a Riri.</p>
      </Panel>
    </div>
  )
}

/* ───────────── Escena 13 · Shuri lo ha perdido todo ───────────── */

export const LOST_STEPS = 5

export function ShuriLost({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(
    root,
    step,
    ({ tl, q, reached }) => {
      if (reached(3)) tl.add(() => deferAtmosphere({ palette: PAL13.fire, mode: 'embers', intensity: 0.25 }), 0).to(q('.js-mem'), { filter: 'grayscale(1) blur(1px)', autoAlpha: 0.35, duration: 1.2 }, 0)
    },
    { y: 0 },
  )
  const mems = [
    { n: 0, p: CAST13.tchalla, t: 'No pudo salvar a su hermano', d: 'La hierba sintética no llegó a tiempo.' },
    { n: 1, p: CAST13.ramonda, t: 'Perdió a su madre', d: 'Ramonda murió durante el ataque de Talokan.' },
    { n: 2, p: CAST13.shuri, t: 'Frustración', d: 'Su ciencia, que siempre lo resolvía todo, no pudo salvarlos.' },
  ]
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Head12 kicker="Escena 13 · Recuerdos" title="Shuri lo ha perdido todo" color={VIOLET_SOFT} />
      <div className="absolute inset-x-[5cqw] top-[24cqh] grid grid-cols-3 gap-[2cqw]">
        {mems.map((m) => (
          <div key={m.t} className={`js-mem js-s${m.n} invisible`}>
            <Face13 p={m.p} className="h-[28cqh] w-full" label={false} />
            <p className="mt-[1cqh] font-hud text-[1.1cqw] font-bold uppercase tracking-[0.08em] text-white">{m.t}</p>
            <p className="font-body text-[0.95cqw] text-white/70">{m.d}</p>
          </div>
        ))}
      </div>
      <p className="js-s3 invisible absolute inset-x-[8cqw] top-[30cqh] text-center font-display text-[3.4cqw] uppercase leading-tight text-[#FFB08A]" style={{ textShadow: '0 0 2cqw #FF5A2A' }}>
        El dolor se convierte en deseo de venganza contra Namor.
      </p>
      <Panel className="js-s4 invisible absolute inset-x-[16cqw] top-[52cqh] px-[1.6cqw] py-[1.6cqh]" color="#E8403A">
        <p className="font-mono text-[0.62cqw] uppercase tracking-[0.3em] text-[#FF9A9A]">Paralelismo · Capítulo 07</p>
        <p className="mt-[0.8cqh] font-body text-[1.1cqw] leading-snug text-white/90">Como le ocurrió a Wanda, el duelo cambia lo que Shuri quiere hacer. No decimos que sus historias o sus poderes sean iguales: solo que el dolor puede transformar a una heroína.</p>
      </Panel>
    </div>
  )
}
