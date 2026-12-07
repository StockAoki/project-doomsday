import { gsap } from 'gsap'
import { useEffect, useRef, useState } from 'react'
import { setAtmosphere } from '../../../engine/atmosphere'
import { audio } from '../../../engine/audio'
import { useStore } from '../../../lib/createStore'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { useSteps } from '../../acto-1/c06/useSteps'
import { createStability, setStability } from '../../shared/anchor/stability'
import { StabilitySimulator } from '../../shared/anchor/StabilitySimulator'
import { RIPPER_BLUE, RIPPER_ORANGE } from '../../shared/anchor/ripperTheme'
import { TimeRipper } from '../../shared/anchor/TimeRipper'
import { Folder, Portrait, Source, TimeDoor, TvaHead, TvaOffice, TvaStamp } from '../../shared/tva/TvaKit'
import { TVA } from '../../shared/tva/tvaTheme'
import { addSeen, btn11, c11, CAST, CAST_DIR, DP_RED, EVIDENCE, PAL11, sfx11 } from './data11'
import { DpNote } from './kit11'

/* ═══════════════════════════════════════════════════════════════
   Escenas 8–11 del Capítulo 11: la TVA recluta a Deadpool, los seres
   ancla, Mr. Paradox y el Time Ripper.
   ═══════════════════════════════════════════════════════════════ */

/* ───────────── Escena 8 · La TVA recluta a Deadpool ───────────── */

const HEROES_616 = [
  { n: 'Spider-Man', m: 'SM', c: '#E33B3B' },
  { n: 'Capitán América', m: 'CA', c: '#4F86FF' },
  { n: 'Thor', m: 'TH', c: '#9FD3FF' },
  { n: 'Hulk', m: 'HK', c: '#7CFF4F' },
  { n: 'Doctor Strange', m: 'DS', c: '#C8A0FF' },
]

export const RECRUIT_STEPS = 4

export function TvaRecruits({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useSteps(root, step, ({ tl, q, reached, reduced, instant }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL11.tva, mode: 'tva', intensity: 0.3 })
      tl.fromTo(q('.js-office'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1 }).fromTo(q('.js-meet > *'), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.2 })
    }
    if (reached(1)) tl.to(q('.js-meet'), { autoAlpha: 0.35, duration: 0.5 }).fromTo(q('.js-transfer'), { autoAlpha: 0, scale: 0.96 }, { autoAlpha: 1, scale: 1, duration: 0.6 }).fromTo(q('.js-bar'), { width: '0%' }, { width: '64%', duration: reduced ? 0.3 : 2.4, ease: 'power1.inOut' })
    if (reached(2)) tl.fromTo(q('.js-hero'), { autoAlpha: 0, y: 20, rotation: () => gsap.utils.random(-6, 6) }, { autoAlpha: 1, y: 0, rotation: 0, duration: 0.45, stagger: 0.1 })
    if (reached(3)) {
      tl.add(() => {
        if (!instant) audio.sfx('alarm')
        setAtmosphere({ palette: PAL11.dp, mode: 'embers', intensity: 0.3 })
      })
        .to(q('.js-bar'), { backgroundColor: '#E5482E', duration: 0.3 })
        .fromTo(q('.js-alert'), { autoAlpha: 0, scale: 1.2 }, { autoAlpha: 1, scale: 1, duration: 0.4, ease: 'back.out(2)' })
        .fromTo(q('.js-joke'), { autoAlpha: 0, rotation: 6 }, { autoAlpha: 1, rotation: -2, duration: 0.4 }, '+=0.4')
    }
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <div className="js-office invisible absolute inset-0">
        <TvaOffice className="absolute inset-0" />
        <TimeDoor open className="absolute right-[18cqw] top-[22cqh] h-[50cqh] w-[12cqw]" />
      </div>
      <TvaHead code="TVA · Tierra-10005" title="La TVA recluta a Deadpool" />
      <div className="js-meet absolute left-[5cqw] top-[24cqh] flex items-end gap-[1.5cqw]">
        <Portrait p={CAST.wade} dir={CAST_DIR} className="invisible h-[24cqh] w-[10cqw]" />
        <p className="invisible w-[18cqw] border-l-[0.25cqw] border-[#FFB43A] bg-black/70 px-[1cqw] py-[1cqh] font-body text-[1.05cqw] leading-snug text-white/90">En plena fiesta de cumpleaños, agentes de la TVA se llevan a Wade ante Mr. Paradox.</p>
        <Portrait p={CAST.paradox} dir={CAST_DIR} className="invisible h-[24cqh] w-[10cqw]" />
      </div>
      <div className="js-transfer invisible absolute right-[5cqw] top-[18cqh] w-[44cqw] border border-[#FFB43A]/50 bg-[#120a04]/90 px-[1.4cqw] py-[1.4cqh]">
        <div className="flex items-center justify-between">
          <p className="font-mono text-[0.75cqw] uppercase tracking-[0.25em] text-[#FFB43A]">Transferencia dimensional</p>
          <Source kind="film" />
        </div>
        <div className="mt-[1.2cqh] flex items-center justify-between font-display text-[1.8cqw] uppercase text-white">
          <span>Tierra-10005</span>
          <span className="text-[#FFB43A]">→</span>
          <span>Tierra-616</span>
        </div>
        <div className="mt-[1cqh] h-[1cqh] w-full bg-white/10">
          <div className="js-bar h-full" style={{ width: '0%', background: TVA.amber }} />
        </div>
        <p className="mt-[0.8cqh] font-body text-[1cqw] text-white/80">La oferta de Paradox: dejar su realidad y empezar una vida nueva en el universo principal, el de los Avengers.</p>
        <div className="mt-[1.4cqh] grid grid-cols-6 gap-[0.5cqw]">
          {HEROES_616.map((h) => (
            <div key={h.n} className="js-hero invisible border bg-black/60 px-[0.3cqw] py-[0.8cqh] text-center" style={{ borderColor: `${h.c}88` }}>
              <p className="font-display text-[1.4cqw] leading-none" style={{ color: h.c }}>
                {h.m}
              </p>
              <p className="mt-[0.4cqh] font-mono text-[0.5cqw] uppercase leading-tight text-white/70">{h.n}</p>
            </div>
          ))}
          <div className="js-hero invisible border-2 bg-black/60 px-[0.3cqw] py-[0.8cqh] text-center" style={{ borderColor: DP_RED }}>
            <p className="font-display text-[1.4cqw] leading-none text-white">DP</p>
            <p className="mt-[0.4cqh] font-mono text-[0.5cqw] uppercase leading-tight text-[#FF8A7A]">Candidato</p>
          </div>
        </div>
        <p className="mt-[0.6cqh] font-mono text-[0.55cqw] uppercase tracking-[0.15em] text-white/40">Expedientes de héroes del universo principal (selección ilustrativa)</p>
      </div>
      <div className="js-alert invisible absolute right-[5cqw] top-[64cqh] w-[44cqw] border-2 border-[#E5482E] bg-black/85 px-[1.2cqw] py-[1cqh]">
        <p className="animate-pulse font-mono text-[0.8cqw] uppercase tracking-[0.25em] text-[#FF6A5A]">⚠ Tierra-10005 · estado: deterioro</p>
        <p className="mt-[0.4cqh] font-body text-[1.05cqw] leading-snug text-white/90">Wade descubre que su propia realidad está en peligro. Sus amigos y Vanessa siguen allí.</p>
      </div>
      <DpNote className="js-joke invisible absolute left-[6cqw] top-[66cqh] w-[34cqw]" tilt={-2}>
        Letra pequeña del contrato: «tu universo desaparece». Siempre hay letra pequeña.
      </DpNote>
    </div>
  )
}

/* ───────────── Escena 9 · Los seres ancla ───────────── */

const ANCHOR_POINTS = [
  'Algunas realidades tienen individuos fundamentales para su estabilidad.',
  'Si uno de ellos muere, su línea temporal se deteriora poco a poco.',
  'El Wolverine que murió en Logan era el ser ancla de Tierra-10005.',
  'Sin él, ese universo podría ir desapareciendo lentamente.',
]

export const ANCHOR_STEPS = 4

export function AnchorBeings({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [ctl] = useState(() => createStability())
  useEffect(() => {
    if (step < 2) setStability(ctl, { anchor: true, ripper: false, preserved: false, stability: 1, years: 0, speed: 1 })
    else if (step === 2) setStability(ctl, { anchor: false, speed: 1.5 })
  }, [step, ctl])
  useSteps(root, step, ({ tl, q, reached }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL11.tva, mode: 'tva', intensity: 0.25 })
      tl.fromTo(q('.js-def > *'), { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.15 }).fromTo(q('.js-sim'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8 }, '<0.3')
    }
    if (reached(1)) tl.fromTo(q('.js-pt'), { autoAlpha: 0, x: -16 }, { autoAlpha: 1, x: 0, duration: 0.5, stagger: 0.3 })
    if (reached(2)) tl.fromTo(q('.js-lost'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6 })
    if (reached(3)) tl.fromTo(q('.js-caveat'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.12 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <TvaHead code="Concepto · Deadpool & Wolverine" title="Los seres ancla" />
      <div className="js-def absolute left-[5cqw] top-[20cqh] w-[36cqw]">
        <div className="invisible flex items-center gap-[0.6cqw]">
          <Source kind="story" />
          <span className="font-mono text-[0.65cqw] uppercase tracking-[0.15em] text-white/55">Según Mr. Paradox</span>
        </div>
        <p className="invisible mt-[1cqh] font-body text-[1.25cqw] leading-snug text-white/90">
          Un <b className="text-[#FFD84A]">ser ancla</b> (<i>anchor being</i>) es alguien tan importante para su realidad que, sin él, esa realidad empieza a apagarse.
        </p>
        <ul className="mt-[2cqh] space-y-[1cqh]">
          {ANCHOR_POINTS.map((p, i) => (
            <li key={i} className="js-pt invisible flex gap-[0.8cqw] font-body text-[1.05cqw] leading-snug text-white/85">
              <span className="mt-[0.6cqh] size-[0.6cqw] shrink-0 rounded-full bg-[#FFD84A]" />
              {p}
            </li>
          ))}
        </ul>
      </div>
      <div className="js-sim invisible absolute right-[5cqw] top-[18cqh] h-[48cqh] w-[50cqw]">
        <StabilitySimulator ctl={ctl} controls={step >= 3} allowRipper={false} reality="Tierra-10005 (representación)" anchorName="Ser ancla · Logan" className="absolute inset-0" />
      </div>
      <p className="js-lost invisible absolute right-[5cqw] top-[12cqh] font-mono text-[0.72cqw] uppercase tracking-[0.2em] text-[#FF8A7A]">Se pierde el ser ancla · la línea se deshilacha desde el futuro</p>
      <div className="absolute inset-x-[5cqw] top-[70cqh] grid grid-cols-3 gap-[1cqw]">
        {[
          'No conocemos todos los seres ancla del multiverso.',
          'Tony Stark, Steve Rogers, Spider-Man o Loki NO están confirmados como seres ancla.',
          'No es un hecho que la muerte de Tony Stark vaya a destruir Tierra-616.',
        ].map((t) => (
          <p key={t} className="js-caveat invisible border-l-[0.25cqw] border-[#5AC8FF] bg-black/75 px-[1cqw] py-[1cqh] font-body text-[0.95cqw] leading-snug text-white/85">
            {t}
          </p>
        ))}
      </div>
    </div>
  )
}

/* ───────────── Escena 10 · Mr. Paradox ───────────── */

export const PARADOX_STEPS = 3

export function MrParadox({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const st = useStore(c11)
  const found = st.evidence
  const all = EVIDENCE.every((e) => found.includes(e.id))
  useSteps(root, step, ({ tl, q, reached }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL11.tva, mode: 'tva', intensity: 0.25 })
      tl.fromTo(q('.js-prof > *'), { autoAlpha: 0, x: -20 }, { autoAlpha: 1, x: 0, duration: 0.6, stagger: 0.15 })
    }
    if (reached(1)) tl.fromTo(q('.js-case'), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.4, stagger: 0.08 })
    if (reached(2)) tl.fromTo(q('.js-note'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.6 })
  })
  const open = (id: string) => {
    if (found.includes(id)) return
    addSeen('evidence', id)
    sfx11('tempad')
    if (EVIDENCE.filter((e) => !found.includes(e.id)).length === 1) setTimeout(() => audio.sfx('impact'), 300)
  }
  const revealAll = () => {
    EVIDENCE.forEach((e) => addSeen('evidence', e.id))
    audio.sfx('select')
  }
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <TvaHead code="Investigación interna" title="Mr. Paradox" />
      <div className="js-prof absolute left-[5cqw] top-[20cqh] w-[28cqw]">
        <Portrait p={CAST.paradox} dir={CAST_DIR} className="invisible h-[24cqh] w-[12cqw]" />
        <ul className="invisible mt-[1.6cqh] space-y-[0.8cqh] font-body text-[1.02cqw] leading-snug text-white/85">
          <li>· Trabaja para la TVA.</li>
          <li>· No comparte del todo la nueva filosofía de la organización.</li>
          <li>· Cree innecesario esperar a que ciertas líneas temporales desaparezcan solas.</li>
          <li>· Prepara una operación no autorizada para acelerar el final de Tierra-10005.</li>
        </ul>
      </div>
      <div className="absolute left-[36cqw] right-[5cqw] top-[18cqh]">
        <div className="flex items-center justify-between">
          <p className="font-mono text-[0.75cqw] uppercase tracking-[0.25em] text-[#FFB43A]">{step >= 1 ? 'Abre los expedientes para investigar' : ''}</p>
          {step >= 1 && (
            <p className="font-display text-[1.4cqw] uppercase text-white">
              Irregularidades: {found.length} / {EVIDENCE.length}
            </p>
          )}
        </div>
        <div className="mt-[1.4cqh] grid grid-cols-3 gap-[1.2cqw]">
          {EVIDENCE.map((e, i) => {
            const on = found.includes(e.id)
            return (
              <button key={e.id} type="button" onClick={(ev) => (open(e.id), ev.currentTarget.blur())} className="js-case invisible text-left" disabled={on}>
                <Folder tab={`Prueba ${String(i + 1).padStart(2, '0')}`} title={on ? e.t : 'Sin abrir'} className="min-h-[16cqh]" style={on ? undefined : { background: 'linear-gradient(170deg, #CDB688, #A8925E)' }}>
                  {on ? e.d : 'Toca para revisar el documento.'}
                </Folder>
              </button>
            )
          })}
        </div>
        {all && (
          <div className="mt-[1.6cqh] flex items-center gap-[1.4cqw]">
            <TvaStamp color={TVA.red} rotate={-5}>
              Operación no autorizada
            </TvaStamp>
            <p className="font-body text-[1cqw] text-white/80">Conecta con la temporada 2 de Loki: la nueva TVA ya no poda por norma. Paradox actúa por su cuenta.</p>
          </div>
        )}
      </div>
      {step >= 1 && !all && (
        <button type="button" className={`absolute bottom-[12cqh] right-[5cqw] ${btn11}`} style={{ borderColor: '#FFB43A' }} onClick={(e) => (revealAll(), e.currentTarget.blur())}>
          Revelar todo
        </button>
      )}
      <div className="js-note invisible absolute left-[5cqw] top-[72cqh] w-[28cqw] border-l-[0.3cqw] border-[#5AC8FF] bg-black/80 px-[1cqw] py-[1cqh]">
        <Source kind="film" />
        <p className="mt-[0.5cqh] font-body text-[0.98cqw] leading-snug text-white/85">La conducta de Paradox no representa necesariamente las decisiones oficiales de toda la TVA.</p>
      </div>
    </div>
  )
}

/* ───────────── Escena 11 · El Time Ripper ───────────── */

const MECHANISMS = [
  { id: 'loom', t: 'Telar Temporal', c: '#FFB43A', d: 'Tejía el tiempo en líneas temporales y protegía la Sagrada Línea. Destruido por Loki.', icon: 'loom' },
  { id: 'prune', t: 'Poda de la TVA', c: '#E5482E', d: 'Elimina una rama o retira algo concreto, que puede acabar en el Vacío.', icon: 'prune' },
  { id: 'ripper', t: 'Time Ripper', c: RIPPER_BLUE, d: 'Acelera hasta el extremo el final de una realidad entera. Operación no autorizada.', icon: 'ripper' },
  { id: 'incursion', t: 'Incursión', c: '#8E5CFF', d: 'Dos universos chocan. No hace falta ninguna máquina (Capítulo 09).', icon: 'incursion' },
]

function MechIcon({ k, c }: { k: string; c: string }) {
  return (
    <svg viewBox="0 0 60 40" className="h-[4cqh] w-[5cqw]" aria-hidden>
      {k === 'loom' && (
        <g stroke={c} strokeWidth="2.5" fill="none">
          <rect x="22" y="6" width="16" height="28" />
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M38 ${12 + i * 8} Q50 ${8 + i * 10} 58 ${4 + i * 14}`} />
          ))}
        </g>
      )}
      {k === 'prune' && (
        <g stroke={c} strokeWidth="2.5" fill="none">
          <path d="M2 30 L58 30 M30 30 Q40 20 50 8" />
          <path d="M42 10 L52 20 M52 10 L42 20" />
        </g>
      )}
      {k === 'ripper' && (
        <g fill="none" strokeWidth="3">
          <circle cx="30" cy="20" r="14" stroke={RIPPER_BLUE} />
          <circle cx="30" cy="20" r="8" stroke={RIPPER_ORANGE} />
        </g>
      )}
      {k === 'incursion' && (
        <g fill="none" stroke={c} strokeWidth="2.5">
          <circle cx="20" cy="20" r="14" />
          <circle cx="40" cy="20" r="14" />
        </g>
      )}
    </svg>
  )
}

export const RIPPER_STEPS = 4

export function TimeRipperScene({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [exploded, setExploded] = useState(false)
  const [mode, setMode] = useState<'natural' | 'ripper'>('natural')
  const [ctl] = useState(() => createStability({ anchor: false }))
  const choose = (m: 'natural' | 'ripper') => {
    setMode(m)
    setStability(ctl, { anchor: false, ripper: m === 'ripper', stability: 1, years: 0, preserved: false, speed: m === 'natural' ? 2 : 1 })
    if (m === 'ripper') sfx11('ripper')
    else audio.sfx('select')
  }
  useEffect(() => {
    if (step === 1) setStability(ctl, { anchor: false, ripper: false, stability: 1, years: 0, speed: 2 })
  }, [step, ctl])
  useSteps(root, step, ({ tl, q, reached, instant }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL11.ripper, mode: 'electric', intensity: 0.3 })
      tl.fromTo(q('.js-machine'), { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 1.2 })
    }
    if (reached(1)) tl.add(() => !instant && sfx11('ripper')).fromTo(q('.js-compare'), { autoAlpha: 0, x: 30 }, { autoAlpha: 1, x: 0, duration: 0.7 })
    if (reached(2)) tl.fromTo(q('.js-mech'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.45, stagger: 0.12 })
    if (reached(3)) tl.fromTo(q('.js-joke'), { autoAlpha: 0, scale: 1.3 }, { autoAlpha: 1, scale: 1, duration: 0.4, ease: 'back.out(2)' })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <TvaHead code="Tecnología no autorizada" title="El Time Ripper" color={RIPPER_ORANGE} sub="Diseñado para acelerar la eliminación de una línea temporal." />
      <div className="js-machine invisible absolute left-[4cqw] top-[26cqh] h-[50cqh] w-[38cqw]">
        <TimeRipper power={step >= 1 ? (mode === 'ripper' ? 1 : 0.5) : 0.3} exploded={exploded} mode={step >= 1 && mode === 'ripper' ? 'overload' : 'active'} className="absolute inset-0" />
        <button type="button" onClick={(e) => (setExploded((v) => !v), audio.sfx('select'), e.currentTarget.blur())} className="absolute bottom-0 left-0 border px-[0.8cqw] py-[0.5cqh] font-mono text-[0.68cqw] uppercase tracking-[0.15em] text-white hover:bg-white/10" style={{ borderColor: RIPPER_BLUE }}>
          {exploded ? 'Vista compacta' : 'Vista por capas'}
        </button>
        <p className="absolute bottom-0 right-0 font-mono text-[0.55cqw] uppercase tracking-[0.15em] text-white/40">Diseño conceptual · mueve el ratón</p>
      </div>
      <div className="js-compare invisible absolute right-[5cqw] top-[14cqh] w-[50cqw]">
        <div className="mb-[0.8cqh] flex gap-[0.5cqw]">
          {(
            [
              ['natural', 'Deterioro natural'],
              ['ripper', 'Con el Time Ripper'],
            ] as const
          ).map(([k, l]) => (
            <button key={k} type="button" onClick={(e) => (choose(k), e.currentTarget.blur())} className="border px-[0.9cqw] py-[0.5cqh] font-mono text-[0.72cqw] uppercase tracking-[0.15em] text-white" style={{ borderColor: k === 'ripper' ? RIPPER_ORANGE : '#FFD84A', background: mode === k ? (k === 'ripper' ? `${RIPPER_ORANGE}33` : '#FFD84A22') : 'rgb(0 0 0 / 0.6)' }}>
              {l}
            </button>
          ))}
        </div>
        <StabilitySimulator ctl={ctl} controls={false} reality={mode === 'ripper' ? 'Tierra-10005 · Time Ripper activo' : 'Tierra-10005 · sin ser ancla'} anchorName="Ser ancla perdido" className="h-[34cqh]" />
      </div>
      <div className="absolute right-[5cqw] top-[56cqh] grid w-[50cqw] grid-cols-2 gap-[0.8cqw]">
        {MECHANISMS.map((m) => (
          <div key={m.id} className="js-mech invisible flex gap-[0.8cqw] border-l-[0.3cqw] bg-black/75 px-[0.9cqw] py-[0.9cqh]" style={{ borderColor: m.c }}>
            <MechIcon k={m.icon} c={m.c} />
            <div>
              <p className="font-display text-[1.2cqw] uppercase leading-none text-white">{m.t}</p>
              <p className="mt-[0.4cqh] font-body text-[0.85cqw] leading-snug text-white/80">{m.d}</p>
            </div>
          </div>
        ))}
      </div>
      <DpNote className="js-joke invisible absolute left-[5cqw] top-[80cqh] w-[40cqw]" tilt={-1}>
        Resumen: el Telar tejía, la poda recorta, la incursión choca y el Ripper rasga. Yo solo opino.
      </DpNote>
      {step >= 1 && <p className="absolute right-[5cqw] top-[52cqh] font-mono text-[0.55cqw] uppercase tracking-[0.15em] text-white/40">Velocidades ficticias: solo sirven para comparar</p>}
    </div>
  )
}
