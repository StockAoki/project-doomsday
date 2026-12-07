import { useEffect, useRef, useState } from 'react'
import { setAtmosphere } from '../../../engine/atmosphere'
import { audio } from '../../../engine/audio'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { AssetOr } from '../../acto-1/c03/GemIcon'
import { Narration } from '../../acto-1/c06/kit06'
import { useSteps } from '../../acto-1/c06/useSteps'
import { createStability, setStability } from '../../shared/anchor/stability'
import { StabilitySimulator } from '../../shared/anchor/StabilitySimulator'
import { RIPPER_BLUE, RIPPER_ORANGE } from '../../shared/anchor/ripperTheme'
import { TimeRipper } from '../../shared/anchor/TimeRipper'
import { Portrait, Source, TimeDoor, TvaStamp } from '../../shared/tva/TvaKit'
import { TVA } from '../../shared/tva/tvaTheme'
import { CAST, CAST_DIR, DP_RED, markOnce11, MEDIA, PAL11, POSTERS, sfx11, WV_YELLOW } from './data11'
import { DpMask, DpNote, Head11, Poster, WolverineMask } from './kit11'

/* ═══════════════════════════════════════════════════════════════
   Escenas 23–26 del Capítulo 11: el Deadpool Corps, dos héroes
   imperfectos, Tierra-10005 a salvo y una nueva familia.
   ═══════════════════════════════════════════════════════════════ */

/* ───────────── Escena 23 · El Deadpool Corps ───────────── */

const HORDE = Array.from({ length: 48 }, (_, i) => ({ x: (i * 37) % 96, y: 18 + ((i * 53) % 66), s: 2.2 + (i % 4) * 0.8, r: ((i * 29) % 40) - 20 }))

export const CORPS_STEPS = 3

export function DeadpoolCorps({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useSteps(root, step, ({ tl, q, reached, reduced, instant }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL11.dp, mode: 'embers', intensity: 0.4, energy: 0.6 })
      tl.fromTo(q('.js-mob'), { autoAlpha: 0, x: (i) => (i % 2 ? 900 : -900), rotation: (i) => (i % 2 ? 180 : -180) }, { autoAlpha: 1, x: 0, rotation: (i) => HORDE[i].r, duration: reduced ? 0.2 : 0.7, stagger: 0.015, ease: 'power3.out' })
        .fromTo(q('.js-title'), { autoAlpha: 0, scale: 3 }, { autoAlpha: 1, scale: 1, duration: 0.35, ease: 'power4.in' }, '-=0.3')
        .add(() => !instant && audio.sfx('impact'))
    }
    if (reached(1)) {
      tl.to(q('.js-mob'), { autoAlpha: 0.25, duration: 0.3 })
        .fromTo(q('.js-panel'), { autoAlpha: 0, x: (i) => (i - 1) * 200, rotation: (i) => (i - 1) * 6 }, { autoAlpha: 1, x: 0, rotation: (i) => (i - 1) * 2, duration: 0.35, stagger: 0.25, ease: 'back.out(2)' })
        .fromTo(q('.js-regen'), { width: '100%' }, { keyframes: [{ width: '18%' }, { width: '100%' }, { width: '30%' }, { width: '100%' }], duration: reduced ? 0.4 : 2.4 }, '<')
    }
    if (reached(2)) tl.to(q('.js-panel, .js-title'), { autoAlpha: 0.2, duration: 0.4 }).fromTo(q('.js-peter'), { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.6, ease: 'back.out(1.6)' })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={{ background: 'radial-gradient(ellipse at 50% 60%, #3a0810, #070203 70%)' }}>
      {HORDE.map((h, i) => (
        <div key={i} className="js-mob invisible absolute" style={{ left: `${h.x}%`, top: `${h.y}%`, width: `${h.s}cqw` }}>
          <DpMask className="w-full" eyes={i % 3 === 0 ? 'squint' : i % 3 === 1 ? 'wide' : 'normal'} />
        </div>
      ))}
      <p className="js-title invisible absolute inset-x-0 top-[8cqh] text-center font-display text-[6cqw] uppercase leading-none text-white" style={{ textShadow: '0.4cqw 0.4cqw 0 #000' }}>
        El Deadpool Corps
      </p>
      <div className="absolute inset-x-[6cqw] top-[26cqh] grid grid-cols-3 gap-[1.6cqw]">
        {[
          ['¡CHAS!', 'Decenas de variantes contra Wade y Logan.'],
          ['¡PLAF!', 'Golpe va, golpe viene… y todos se regeneran.'],
          ['¡ZING!', 'Una pelea sin final posible: nadie se queda en el suelo.'],
        ].map(([o, d], i) => (
          <div key={o} className="js-panel invisible border-[0.25cqw] border-black px-[1.2cqw] py-[1.6cqh] shadow-[0.5cqw_0.5cqw_0_#000]" style={{ background: i === 1 ? WV_YELLOW : '#F4EDE0' }}>
            <p className="font-display text-[3.4cqw] uppercase leading-none" style={{ color: i === 1 ? '#000' : DP_RED }}>
              {o}
            </p>
            <p className="mt-[0.8cqh] font-body text-[1.05cqw] font-semibold leading-snug text-black">{d}</p>
          </div>
        ))}
      </div>
      <div className="absolute left-[6cqw] top-[56cqh] w-[30cqw]">
        <p className="font-mono text-[0.65cqw] uppercase tracking-[0.2em] text-white/60">Regeneración (ilustrativo)</p>
        <div className="mt-[0.5cqh] h-[1cqh] w-full bg-white/10">
          <div className="js-regen h-full w-full" style={{ background: DP_RED }} />
        </div>
      </div>
      <div className="js-peter invisible absolute right-[6cqw] top-[52cqh] flex w-[50cqw] items-center gap-[1.4cqw] border-l-[0.3cqw] bg-black/85 px-[1.2cqw] py-[1.2cqh]" style={{ borderColor: WV_YELLOW }}>
        <Portrait p={CAST.peter} dir={CAST_DIR} className="h-[18cqh] w-[9cqw] shrink-0" />
        <div>
          <Source kind="film" />
          <p className="mt-[0.5cqh] font-body text-[1.1cqw] leading-snug text-white/90">Peter, el amigo de Wade, resulta clave para detener el enfrentamiento con las variantes.</p>
          <DpNote className="mt-[1.4cqh]" tilt={-1}>
            Peter. El héroe que nadie vio venir. Ni siquiera yo.
          </DpNote>
        </div>
      </div>
    </div>
  )
}

/* ───────────── Escena 24 · Dos héroes imperfectos ───────────── */

export const TWO_STEPS = 5

export function TwoHeroes({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useSteps(root, step, ({ tl, q, reached, reduced, instant }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL11.ripper, mode: 'electric', intensity: 0.4, energy: 0.5 })
      tl.fromTo(q('.js-ripper'), { autoAlpha: 0, scale: 0.9 }, { autoAlpha: 1, scale: 1, duration: 1 }).fromTo(q('.js-hero'), { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.2 }, '<0.4')
    }
    if (reached(1)) tl.fromTo(q('.js-will'), { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.7 })
    if (reached(2)) {
      tl.add(() => !instant && sfx11('ripper'))
        .fromTo(q('.js-ch'), { strokeDashoffset: 700 }, { strokeDashoffset: 0, duration: reduced ? 0.3 : 1.4, stagger: 0.2, ease: 'power2.out' })
        .fromTo(q('.js-spark'), { autoAlpha: 1, scale: 0.4 }, { autoAlpha: 0, scale: 1.8, duration: 0.5, repeat: reduced ? 0 : 3, stagger: 0.15 })
        .fromTo(q('.js-open'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 }, '<')
    }
    if (reached(3)) {
      tl.to(q('.js-open'), { autoAlpha: 0, duration: 0.2 })
        .fromTo(q('.js-bridge'), { strokeDashoffset: 200 }, { strokeDashoffset: 0, duration: 0.6 })
        .add(() => {
          if (!instant) audio.sfx('thunder')
          setAtmosphere({ palette: { primary: '#C86A1A', secondary: '#140804', accent: '#FFFFFF', glow: '#FFB45A', base: '#050302' }, intensity: 0.5, energy: 0.8 })
        })
        .fromTo(q('.js-flash'), { autoAlpha: 1 }, { autoAlpha: 0, duration: reduced ? 0.3 : 1.4 })
        .fromTo(q('.js-closed'), { autoAlpha: 0, scale: 1.3 }, { autoAlpha: 1, scale: 1, duration: 0.5 }, '<')
    }
    if (reached(4)) tl.fromTo(q('.js-survive'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.6 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Head11 kicker="El final" title="Dos héroes imperfectos" color={RIPPER_ORANGE} />
      <div className="js-ripper invisible absolute left-1/2 top-[22cqh] h-[46cqh] w-[30cqw] -translate-x-1/2">
        <TimeRipper power={1} mode={step >= 3 ? 'broken' : 'overload'} className="absolute inset-0" />
      </div>
      <div className="js-hero invisible absolute left-[6cqw] top-[40cqh] w-[12cqw] text-center">
        <DpMask className="w-full" />
        <p className="mt-[0.6cqh] font-display text-[1.4cqw] uppercase text-white">Deadpool</p>
      </div>
      <div className="js-hero invisible absolute right-[6cqw] top-[40cqh] w-[12cqw] text-center">
        <WolverineMask className="w-full" />
        <p className="mt-[0.6cqh] font-display text-[1.4cqw] uppercase text-white">Wolverine</p>
      </div>
      <svg viewBox="0 0 1600 900" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
        <path className="js-ch" d="M300 470 C480 470 560 520 740 500" stroke={DP_RED} strokeWidth="10" fill="none" strokeDasharray="700" strokeDashoffset="700" strokeLinecap="round" />
        <path className="js-ch" d="M1300 470 C1120 470 1040 520 860 500" stroke={WV_YELLOW} strokeWidth="10" fill="none" strokeDasharray="700" strokeDashoffset="700" strokeLinecap="round" />
        <path className="js-bridge" d="M740 500 Q800 520 860 500" stroke="#FFFFFF" strokeWidth="12" fill="none" strokeDasharray="200" strokeDashoffset="200" strokeLinecap="round" />
        {[0, 1].map((i) => (
          <circle key={i} className="js-spark" cx={i ? 860 : 740} cy="500" r="18" fill="none" stroke={i ? RIPPER_BLUE : RIPPER_ORANGE} strokeWidth="4" opacity="0" />
        ))}
      </svg>
      <p className="js-open invisible absolute left-1/2 top-[66cqh] -translate-x-1/2 font-mono text-[0.85cqw] uppercase tracking-[0.3em] text-[#FF8A7A]">Circuito abierto: por separado no basta</p>
      <p className="js-closed invisible absolute left-1/2 top-[66cqh] -translate-x-1/2 font-display text-[2.2cqw] uppercase text-white" style={{ textShadow: `0 0 1.6cqw ${RIPPER_ORANGE}` }}>
        Circuito completo
      </p>
      <div className="js-flash invisible pointer-events-none absolute inset-0 bg-white" />
      <p className="js-will invisible absolute inset-x-[20cqw] top-[16cqh] text-center font-body text-[1.2cqw] leading-snug text-white/90">Los dos están dispuestos a sacrificarse para salvar Tierra-10005.</p>
      <div className="js-survive invisible absolute inset-x-[10cqw] top-[74cqh] flex items-center gap-[1.2cqw] border border-white/15 bg-black/80 px-[1.2cqw] py-[1cqh]">
        <Source kind="film" />
        <p className="font-body text-[1.02cqw] leading-snug text-white/90">Juntos destruyen la máquina. Su regeneración y su colaboración les permiten sobrevivir. Son las reglas ficticias de la película, no un procedimiento científico real.</p>
      </div>
    </div>
  )
}

/* ───────────── Escena 25 · Tierra-10005 está a salvo ───────────── */

export const SAVED_STEPS = 5

export function EarthSaved({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [ctl] = useState(() => createStability({ anchor: false, stability: 0.42, years: 0 }))
  useEffect(() => {
    if (step < 2) setStability(ctl, { anchor: false, preserved: false, stability: 0.42, speed: 0 })
    else setStability(ctl, { preserved: true, speed: 1 })
  }, [step, ctl])
  useSteps(root, step, ({ tl, q, reached, reduced, instant }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL11.ripper, mode: 'electric', intensity: 0.2, energy: 0 })
      tl.fromTo(q('.js-wreck'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1 }).fromTo(q('.js-s0'), { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.6 })
    }
    if (reached(1)) {
      tl.add(() => setAtmosphere({ palette: PAL11.tva, mode: 'tva', intensity: 0.3 }))
        .fromTo(q('.js-b15'), { autoAlpha: 0, x: -30 }, { autoAlpha: 1, x: 0, duration: 0.7 })
        .fromTo(q('.js-arrest'), { autoAlpha: 0, scale: 2.4 }, { autoAlpha: 1, scale: 1, duration: 0.3, ease: 'power4.in' }, '+=0.4')
        .add(() => !instant && audio.sfx('impact'))
    }
    if (reached(2)) tl.to(q('.js-wreck'), { autoAlpha: 0.2, duration: 0.5 }).fromTo(q('.js-sim'), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.7 })
    if (reached(3)) {
      tl.add(() => {
        markOnce11('preservedAt')
        if (!instant) audio.sfx('unlock')
        setAtmosphere({ palette: { primary: '#1A6A3A', secondary: '#04120A', accent: '#E8FFD8', glow: '#4CC47A', base: '#020604' }, mode: 'cosmic', intensity: 0.35 })
      }).fromTo(q('.js-status > *'), { autoAlpha: 0, y: 20, letterSpacing: '0.4em' }, { autoAlpha: 1, y: 0, letterSpacing: '0.05em', duration: reduced ? 0.3 : 1, stagger: 0.3 })
    }
    if (reached(4)) tl.fromTo(q('.js-anchor'), { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.6 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <div className="js-wreck invisible absolute right-[4cqw] top-[16cqh] h-[40cqh] w-[26cqw]">
        <TimeRipper power={0} mode="broken" className="absolute inset-0" />
      </div>
      <Head11 kicker="Después de la explosión" title="Tierra-10005 está a salvo" color="#4CC47A" />
      <p className="js-s0 invisible absolute left-[5cqw] top-[20cqh] w-[40cqw] font-body text-[1.1cqw] leading-snug text-white/90">
        El Time Ripper queda destruido. Cassandra Nova, aparentemente, también: es su final en la película.
      </p>
      <div className="js-b15 invisible absolute left-[5cqw] top-[30cqh] flex items-center gap-[1cqw]">
        <TimeDoor open className="h-[22cqh] w-[6cqw]" />
        <Portrait p={CAST.b15} dir={CAST_DIR} className="h-[22cqh] w-[10cqw]" />
        <div className="relative">
          <Portrait p={CAST.paradox} dir={CAST_DIR} className="h-[22cqh] w-[10cqw]" dim />
          <div className="js-arrest invisible absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <TvaStamp color={TVA.red}>Detenido</TvaStamp>
          </div>
        </div>
        <p className="w-[16cqw] font-body text-[1cqw] leading-snug text-white/85">Llega Hunter B-15 y detiene a Paradox por su operación no autorizada.</p>
      </div>
      <div className="js-sim invisible absolute left-[5cqw] top-[56cqh] h-[28cqh] w-[44cqw]">
        <StabilitySimulator ctl={ctl} controls={false} reality="Comprobación de la TVA · Tierra-10005" anchorName="Ser ancla perdido" className="absolute inset-0" />
      </div>
      <div className="js-status absolute right-[5cqw] top-[60cqh] w-[42cqw] text-right">
        <p className="invisible font-display text-[4.2cqw] uppercase leading-none text-white">Tierra-10005</p>
        <p className="invisible mt-[0.6cqh] font-display text-[2.6cqw] uppercase leading-none text-[#4CC47A]" style={{ textShadow: '0 0 1.6cqw #4CC47A' }}>
          Estado: preservada
        </p>
      </div>
      <p className="js-anchor invisible absolute right-[5cqw] top-[80cqh] w-[42cqw] border-l-[0.3cqw] border-[#5AC8FF] bg-black/80 px-[1cqw] py-[0.8cqh] font-body text-[0.95cqw] leading-snug text-white/85">
        La línea deja de deteriorarse. La película no afirma de forma definitiva que el nuevo Wolverine se convierta en el ser ancla sustituto.
      </p>
    </div>
  )
}

/* ───────────── Escena 26 · Una nueva familia ───────────── */

const FAMILY = [
  { k: 'Después', t: 'Tierra-10005 sigue aquí', d: 'La realidad de Wade continúa. Sus amigos, también.' },
  { k: 'Logan', t: 'Una segunda oportunidad', d: 'El Wolverine que se sentía el peor de todos encuentra una nueva oportunidad en este universo.' },
  { k: 'Juntos', t: 'Una familia poco habitual', d: 'Wade, Logan, Laura y los amigos de Wade pueden seguir con sus vidas.' },
  { k: '', t: '', d: 'El valor de un héroe no depende solo de sus éxitos anteriores.' },
]

export const FAMILY_STEPS = 4

export function NewFamily({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useSteps(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL11.warm, mode: 'embers', intensity: 0.22, energy: 0 })
      tl.fromTo(q('.js-home'), { autoAlpha: 0 }, { autoAlpha: 1, duration: reduced ? 0.4 : 2.2 }).fromTo(q('.js-lamp'), { autoAlpha: 0.3 }, { autoAlpha: 1, duration: 3, ease: 'sine.inOut' }, 0)
    }
    if (reached(2)) tl.fromTo(q('.js-fam'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.25 })
    if (reached(3)) tl.to(q('.js-fam'), { autoAlpha: 0.35, duration: 1 }).fromTo(q('.js-moral'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 1.6 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden bg-[#0a0503]">
      <div className="js-home invisible absolute inset-0">
        <AssetOr
          src={MEDIA.family}
          alt=""
          className="absolute inset-0 h-full w-full opacity-60"
          fallback={
            <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
              <defs>
                <radialGradient id="lamp" cx="0.5" cy="0.35" r="0.6">
                  <stop offset="0" stopColor="#FFD8A0" stopOpacity="0.55" />
                  <stop offset="1" stopColor="#FFD8A0" stopOpacity="0" />
                </radialGradient>
              </defs>
              <rect width="1600" height="900" fill="#1a0c06" />
              <rect x="1150" y="140" width="260" height="300" fill="#0a1430" stroke="#4a2a14" strokeWidth="16" />
              <circle cx="1340" cy="200" r="20" fill="#E8E8F0" opacity="0.6" />
              <rect className="js-lamp" width="1600" height="900" fill="url(#lamp)" />
              <path d="M790 110 L810 110 L820 230 L780 230 Z" fill="#2a1408" />
              <path d="M740 230 L860 230 L830 280 L770 280 Z" fill="#FFC88A" opacity="0.9" />
              <rect x="420" y="560" width="760" height="40" rx="8" fill="#4a2410" />
              <rect x="460" y="600" width="30" height="180" fill="#2a1408" />
              <rect x="1110" y="600" width="30" height="180" fill="#2a1408" />
              {[
                [540, '#8a1a1a'],
                [680, '#C89A3A'],
                [800, '#7a5a3a'],
                [920, '#5a3a5a'],
                [1060, '#3a4a5a'],
              ].map(([x, c], i) => (
                <g key={i} transform={`translate(${x} ${i === 2 ? 470 : 440})`}>
                  <circle cx="0" cy="0" r={i === 2 ? 30 : 38} fill={c as string} />
                  <path d={`M-${i === 2 ? 40 : 52} 120 Q0 ${i === 2 ? 20 : 10} ${i === 2 ? 40 : 52} 120 Z`} fill={c as string} />
                </g>
              ))}
            </svg>
          }
        />
      </div>
      <Poster src={POSTERS.dw} title="Deadpool & Wolverine" year="2024" color={DP_RED} className="absolute right-[5cqw] top-[6cqh] h-[16cqh] w-[11cqw]" />
      <div className="absolute left-[5cqw] top-[8cqh] flex gap-[0.8cqw]">
        {[CAST.wade, CAST.wolverine, CAST.laura, CAST.vanessa, CAST.peter].map((p) => (
          <div key={p.id} className="js-fam invisible">
            <Portrait p={p} dir={CAST_DIR} className="h-[14cqh] w-[7cqw]" label={false} />
          </div>
        ))}
      </div>
      <div className="relative h-full">{step < 3 && <Narration color="#FFC88A" step={step} tone="quiet" lines={FAMILY} />}</div>
      <p className="js-moral invisible absolute inset-x-0 top-[68cqh] px-[10cqw] py-[2cqh] text-center font-regal text-[2.6cqw] leading-snug text-[#FFE6C0]" style={{ textShadow: '0 0 2cqw #000', background: 'linear-gradient(90deg, transparent, rgb(0 0 0 / 0.65) 20%, rgb(0 0 0 / 0.65) 80%, transparent)' }}>
        El valor de un héroe no depende solo de sus éxitos anteriores.
      </p>
    </div>
  )
}
