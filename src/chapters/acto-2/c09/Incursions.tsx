import { gsap } from 'gsap'
import { useEffect, useRef, useState } from 'react'
import { setAtmosphere } from '../../../engine/atmosphere'
import { audio } from '../../../engine/audio'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { useSteps } from '../../acto-1/c06/useSteps'
import { Interference } from '../c07/kit07'
import { createIncursionCtl, phaseOf, stabilityOf } from '../../shared/multiverse/incursion'
import { IncursionSimulator } from '../../shared/multiverse/IncursionSimulator'
import { IncursionView } from '../../shared/multiverse/IncursionView'
import { MV, MV_PAL } from '../../shared/multiverse/mvTheme'
import { PortalWipe } from '../../shared/multiverse/Portals'
import { Portrait, Source, TvaHead } from '../../shared/tva/TvaKit'
import { CAST, CAST_DIR } from './data09'

/* ═══════════════════════════════════════════════════════════════
   Escenas 21–24 del Capítulo 09: qué es una incursión (Three.js),
   el simulador, el universo de Sinister Strange y Defender Strange.
   ═══════════════════════════════════════════════════════════════ */

/* ───────────── Escena 21 · ¿Qué es una incursión? ───────────── */

const STAGES = [
  { p: 0.12, c: 0, k: 'Dos universos', d: 'Cada universo es una realidad completa. Una frontera dimensional los mantiene separados.' },
  { p: 0.5, c: 0, k: 'Se acercan', d: 'En la película, actuar de forma peligrosa dentro de otras realidades (como el Strange de 838 con el Darkhold) puede aumentar el riesgo. No todo viaje entre universos provoca una incursión.' },
  { p: 0.74, c: 0, k: 'La frontera se erosiona', d: 'La barrera entre ambas realidades se debilita: aparecen distorsiones y grietas.' },
  { p: 1, c: 1, k: 'La incursión', d: 'Los dos universos colisionan. Uno de ellos, o ambos, pueden quedar destruidos.' },
]
export const INCURSION_STEPS = STAGES.length + 1

export function WhatIsIncursion({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [ctl] = useState(() => createIncursionCtl({ intensity: 0.6 }))
  const [intensity, setIntensity] = useState(60)
  const s = STAGES[Math.max(0, Math.min(step, STAGES.length - 1))]
  useEffect(() => {
    const tw = gsap.to(ctl, { proximity: s.p, collapse: s.c, duration: prefersReducedMotion() ? 0.4 : s.c ? 3.2 : 1.8, ease: 'power2.inOut' })
    if (s.c) audio.sfx('impact')
    return () => {
      tw.kill()
    }
  }, [s, ctl])
  useEffect(() => {
    gsap.to(ctl, { intensity: intensity / 100, duration: 0.4 })
  }, [intensity, ctl])
  useSteps(root, step, ({ tl, q, reached }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: MV_PAL.incursion, mode: 'cosmic', intensity: 0.25 })
      tl.fromTo(q('.js-panel'), { autoAlpha: 0, x: 20 }, { autoAlpha: 1, x: 0, duration: 0.8 })
    }
    if (reached(STAGES.length)) tl.fromTo(q('.js-vs'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.7 })
  })
  const st = stabilityOf(s.p, s.c)
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <PortalWipe color={MV.violet} />
      <IncursionView ctl={ctl} className="absolute inset-y-0 left-0 w-[64cqw]" />
      <TvaHead code="La escena clave del capítulo" title="¿Qué es una incursión?" color="#C8B8FF" />
      <div className="js-panel invisible absolute right-[4cqw] top-[10cqh] w-[30cqw]">
        <div className="border-l-[0.3cqw] border-[#8E5CFF] bg-black/75 px-[1.4cqw] py-[1.6cqh]">
          <p className="font-mono text-[0.7cqw] uppercase tracking-[0.25em] text-[#C8B8FF]">
            Fase {Math.min(step, STAGES.length - 1) + 1} · {phaseOf(s.p).title}
          </p>
          <p className="mt-[0.5cqh] font-display text-[2.2cqw] uppercase leading-none text-white">{s.k}</p>
          <p className="mt-[1.2cqh] font-body text-[1.12cqw] leading-snug text-white/90">{s.d}</p>
        </div>
        <div className="mt-[1.4cqh] border border-white/15 bg-black/70 px-[1.2cqw] py-[1.2cqh]">
          <div className="flex items-center justify-between">
            <p className="font-mono text-[0.6cqw] uppercase tracking-[0.2em] text-white/50">Estabilidad (ficticia)</p>
            <Source kind="sim" />
          </div>
          <p className="font-mono text-[2.2cqw] leading-none tabular-nums" style={{ color: st > 60 ? '#34D399' : st > 30 ? MV.gold : MV.danger }}>
            {st}
          </p>
          <p className="mt-[1.2cqh] font-mono text-[0.6cqw] uppercase tracking-[0.2em] text-white/50">Intensidad visual de la erosión</p>
          <input type="range" min={0} max={100} value={intensity} onChange={(e) => setIntensity(Number(e.target.value))} className="mt-[0.4cqh] w-full accent-[#8E5CFF]" aria-label="Intensidad" />
          <p className="mt-[0.6cqh] font-body text-[0.82cqw] italic leading-snug text-white/50">Los números y controles son de la simulación, no mediciones oficiales del MCU.</p>
        </div>
      </div>
      <div className="js-vs invisible absolute inset-x-[4cqw] bottom-[11cqh] grid grid-cols-2 gap-[1.4cqw]">
        {[
          { t: 'Ramificación', c: '#FF7A1A', d: 'Una línea temporal se divide en dos que se separan. (Loki)', path: 'M10 40 L120 40 M60 40 Q100 40 140 10' },
          { t: 'Incursión', c: MV.violet, d: 'Dos universos que ya existían se acercan hasta chocar. (Multiverse of Madness)', path: 'M10 40 L60 40 M140 40 L90 40' },
        ].map((x) => (
          <div key={x.t} className="flex items-center gap-[1.2cqw] border border-white/15 bg-black/85 px-[1.2cqw] py-[1cqh]">
            <svg viewBox="0 0 150 60" className="h-[7cqh] w-[9cqw] shrink-0" aria-hidden>
              <path d={x.path} stroke={x.c} strokeWidth="5" fill="none" strokeLinecap="round" />
              {x.t === 'Incursión' && <path d="M68 30 L82 50 M82 30 L68 50" stroke="#fff" strokeWidth="3" />}
            </svg>
            <div>
              <p className="font-display text-[1.5cqw] uppercase leading-none" style={{ color: x.c }}>
                {x.t}
              </p>
              <p className="mt-[0.4cqh] font-body text-[0.98cqw] leading-snug text-white/85">{x.d}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ───────────── Escena 22 · Simulador de incursiones ───────────── */

export function IncursionLab() {
  return (
    <div className="relative h-full w-full overflow-hidden">
      <PortalWipe color={MV.violet} />
      <div className="absolute left-[4cqw] top-[5cqh]">
        <p className="font-mono text-[0.8cqw] uppercase tracking-[0.3em] text-[#C8B8FF]">Laboratorio multiversal</p>
        <h2 className="mt-[0.4cqh] font-display text-[2.6cqw] uppercase leading-none text-white">Simulador de incursiones</h2>
      </div>
      <p className="absolute right-[4cqw] top-[6cqh] max-w-[40cqw] text-right font-body text-[0.95cqw] text-white/60">Mueve la proximidad, toca cada fase o lanza la colisión. Nada de esto son reglas físicas oficiales de Marvel.</p>
      <IncursionSimulator className="absolute inset-x-[4cqw] bottom-[11cqh] top-[16cqh] overflow-hidden rounded-[0.6cqw] border border-[#8E5CFF]/40 bg-black/40" nameA="Realidad A (simulada)" nameB="Realidad B (simulada)" onCollision={() => setAtmosphere({ palette: MV_PAL.incursion, energy: 0.4 })} />
    </div>
  )
}

/* ───────────── Escena 23 · Un universo destruido ───────────── */

const NOTES = Array.from({ length: 10 }, (_, i) => i)
export const SINISTER_STEPS = 4

export function DestroyedUniverse({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [volley, setVolley] = useState(0)
  useEffect(() => {
    if (!volley) return
    const r = prefersReducedMotion()
    gsap.fromTo('.js-note-a', { x: 0, y: 0, autoAlpha: 1, rotation: 0 }, { x: 520, y: () => gsap.utils.random(-120, 120), rotation: 200, autoAlpha: 0, duration: r ? 0.4 : 1.6, stagger: 0.08, ease: 'power1.out' })
    gsap.fromTo('.js-note-b', { x: 0, y: 0, autoAlpha: 1, rotation: 0 }, { x: -520, y: () => gsap.utils.random(-120, 120), rotation: -200, autoAlpha: 0, duration: r ? 0.4 : 1.6, stagger: 0.08, ease: 'power1.out', delay: 0.2 })
  }, [volley])
  useSteps(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: MV_PAL.incursion, mode: 'cosmic', intensity: 0.3 })
      tl.fromTo(q('.js-ruin'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.4 })
      if (!reduced) q('.js-float').forEach((el, i) => gsap.to(el, { y: i % 2 ? 18 : -18, rotation: i % 2 ? 6 : -6, duration: 3 + i * 0.5, yoyo: true, repeat: -1, ease: 'sine.inOut', transformOrigin: '50% 50%', smoothOrigin: false }))
    }
    if (reached(1)) tl.fromTo(q('.js-sin'), { autoAlpha: 0, x: 20 }, { autoAlpha: 1, x: 0, duration: 0.8 })
    if (reached(2)) tl.to(q('.js-sin'), { autoAlpha: 0, duration: 0.5 }).fromTo(q('.js-duel'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6 }).add(() => setVolley((v) => v + 1))
    if (reached(3)) tl.to(q('.js-duel'), { autoAlpha: 0, duration: 0.5 }).fromTo(q('.js-lesson'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.7 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <PortalWipe color={MV.violet} />
      <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="js-ruin invisible absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <linearGradient id="sin-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2a0a3a" />
            <stop offset="1" stopColor="#5a1a2a" />
          </linearGradient>
        </defs>
        <rect width="1600" height="900" fill="url(#sin-sky)" />
        <circle cx="1200" cy="200" r="160" fill="#8E5CFF" opacity="0.25" />
        <path d="M0 760 L200 720 L260 780 L420 700 L600 760 L800 740 L1000 790 L1200 730 L1400 770 L1600 720 L1600 900 L0 900 Z" fill="#12061a" />
        {[
          [140, 420, 120, 260, -8],
          [420, 300, 90, 200, 14],
          [1060, 360, 110, 240, -18],
          [1320, 460, 140, 180, 10],
          [700, 180, 60, 120, 30],
        ].map(([x, y, w, h, r], i) => (
          <g key={i} className="js-float" transform={`rotate(${r} ${x + w / 2} ${y + h / 2})`}>
            <rect x={x} y={y} width={w} height={h} fill="#1e0e2a" stroke="#8E5CFF" strokeOpacity="0.5" />
            {Array.from({ length: 6 }, (_, k) => (
              <rect key={k} x={x + 12 + (k % 2) * (w / 2)} y={y + 16 + Math.floor(k / 2) * (h / 4)} width={w / 4} height={h / 8} fill="#5a2a6a" opacity="0.6" />
            ))}
            <path d={`M${x} ${y + h} l${w * 0.3} ${h * 0.15} l${w * 0.4} -${h * 0.1} l${w * 0.3} ${h * 0.12}`} fill="none" stroke="#8E5CFF" strokeOpacity="0.4" />
          </g>
        ))}
        {[300, 620, 900, 1450].map((x, i) => (
          <circle key={x} className="js-float" cx={x} cy={140 + i * 60} r={10 + i * 4} fill="#3a1a4a" />
        ))}
        <path d="M760 900 L800 500 L840 900" stroke="#C8B8FF" strokeOpacity="0.15" strokeWidth="40" />
      </svg>
      <div className="absolute left-[5cqw] top-[7cqh]">
        <p className="font-mono text-[0.8cqw] uppercase tracking-[0.3em] text-[#C8B8FF]">Una realidad tras una incursión</p>
        <h2 className="mt-[0.4cqh] font-display text-[3cqw] uppercase leading-none text-white">Un universo destruido</h2>
      </div>
      <div className="js-sin invisible absolute right-[5cqw] top-[20cqh] flex w-[44cqw] gap-[1.2cqw] border-l-[0.3cqw] border-[#8E2AC8] bg-black/75 px-[1.2cqw] py-[1.4cqh]">
        <Portrait p={CAST.sinister} dir={CAST_DIR} className="h-[24cqh] w-[11cqw] shrink-0" />
        <div>
          <p className="font-display text-[2cqw] uppercase leading-none text-white">Sinister Strange</p>
          <ul className="mt-[1cqh] space-y-[0.6cqh] font-body text-[1.05cqw] leading-snug text-white/85">
            <li>· Otra variante de Strange, con un tercer ojo en la frente.</li>
            <li>· Usó el Darkhold.</li>
            <li>· Su universo quedó arrasado por una incursión.</li>
          </ul>
        </div>
      </div>
      <div className="js-duel invisible absolute inset-0">
        <svg viewBox="0 0 1600 900" className="absolute inset-0 h-full w-full" aria-hidden>
          <g>
            <circle cx="420" cy="520" r="40" fill={MV.mystic} opacity="0.85" />
            <circle cx="1180" cy="520" r="40" fill="#8E2AC8" opacity="0.85" />
          </g>
          {NOTES.map((n) => (
            <g key={`a${n}`} className="js-note-a" transform={`translate(470 ${440 + (n % 5) * 40})`} opacity="0">
              <ellipse cx="0" cy="18" rx="12" ry="9" fill={MV.mystic} transform="rotate(-20 0 18)" />
              <rect x="10" y="-22" width="3" height="40" fill={MV.mystic} />
            </g>
          ))}
          {NOTES.map((n) => (
            <g key={`b${n}`} className="js-note-b" transform={`translate(1130 ${440 + (n % 5) * 40})`} opacity="0">
              <ellipse cx="0" cy="18" rx="12" ry="9" fill="#C88AFF" transform="rotate(-20 0 18)" />
              <rect x="10" y="-22" width="3" height="40" fill="#C88AFF" />
            </g>
          ))}
        </svg>
        <div className="absolute inset-x-[16cqw] top-[18cqh] text-center">
          <p className="font-display text-[2.4cqw] uppercase leading-none text-white">Un duelo de música</p>
          <p className="mt-[1cqh] font-body text-[1.1cqw] leading-snug text-white/85">Los dos Strange se enfrentan lanzándose notas musicales con magia. Nuestro Strange gana.</p>
          <button type="button" onClick={(e) => (setVolley((v) => v + 1), audio.sfx('whoosh'), e.currentTarget.blur())} className="pointer-events-auto mt-[1.6cqh] border border-[#C8B8FF]/60 px-[1.2cqw] py-[0.7cqh] font-mono text-[0.75cqw] uppercase tracking-[0.2em] text-[#E8DCFF] hover:bg-white/10">
            ♪ Repetir el duelo
          </button>
          <p className="mt-[1cqh] font-body text-[0.8cqw] italic text-white/45">Representación visual original y sin música: no reproduce la banda sonora de la película.</p>
        </div>
      </div>
      <div className="js-lesson invisible absolute inset-x-[5cqw] bottom-[11cqh] border border-[#8E5CFF]/60 bg-black/85 px-[1.4cqw] py-[1.2cqh]">
        <p className="font-body text-[1.15cqw] leading-snug text-white/90">
          Edificios partidos, objetos flotando, un cielo que no parece un cielo: así queda una realidad tras una incursión. Es la prueba visible de lo grave que puede ser una amenaza multiversal. <Source kind="film" className="ml-[0.6cqw]" />
        </p>
      </div>
    </div>
  )
}

/* ───────────── Escena 24 · El Doctor Strange que cruza los límites ───────────── */

export const DEFENDER_STEPS = 5

export function CrossingLimits({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useSteps(root, step, ({ tl, q, reached, reduced, instant }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: MV_PAL.dark, mode: 'cosmic', intensity: 0.25 })
      tl.fromTo(q('.js-link > *'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.3 }).fromTo(q('.js-beam'), { strokeDashoffset: 700 }, { strokeDashoffset: 0, duration: reduced ? 0.3 : 1.6 })
    }
    if (reached(1)) {
      tl.add(() => !instant && audio.sfx('alarm'))
        .fromTo(q('.js-soul'), { autoAlpha: 0, y: 40 }, { autoAlpha: 0.75, y: 0, duration: 1, stagger: 0.12 })
      if (!reduced) q('.js-soul').forEach((el, i) => gsap.to(el, { x: i % 2 ? 20 : -20, duration: 2 + i * 0.2, yoyo: true, repeat: -1, ease: 'sine.inOut', delay: 1 }))
    }
    if (reached(2)) tl.to(q('.js-soul'), { autoAlpha: 0.95, scale: 1.1, duration: 0.8, transformOrigin: '50% 50%', smoothOrigin: false }).fromTo(q('.js-wings'), { autoAlpha: 0, scaleX: 0.2 }, { autoAlpha: 1, scaleX: 1, duration: 1, transformOrigin: '50% 50%', smoothOrigin: false })
    if (reached(3)) tl.fromTo(q('.js-christine'), { autoAlpha: 0, x: -20 }, { autoAlpha: 1, x: 0, duration: 0.7 })
    if (reached(4)) tl.add(() => setAtmosphere({ palette: MV_PAL.dark, intensity: 0.35 })).fromTo(q('.js-cost'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.8 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Interference color="#B04AFF" />
      <TvaHead code="Magia prohibida" title="El Strange que cruza los límites" color="#D8A8FF" />
      <div className="js-link absolute inset-x-[5cqw] top-[22cqh] grid grid-cols-[1fr_1.2fr_1fr] items-center gap-[2cqw]">
        <div className="invisible text-center">
          <Portrait p={CAST.strange} dir={CAST_DIR} className="mx-auto h-[24cqh] w-[11cqw]" />
          <p className="mt-[0.6cqh] font-mono text-[0.62cqw] uppercase tracking-[0.2em] text-white/60">En el universo destruido · con el Darkhold de Sinister</p>
        </div>
        <svg viewBox="0 0 500 200" className="invisible h-[22cqh] w-full" aria-hidden>
          <path className="js-beam" d="M10 100 C 160 10, 340 190, 490 100" stroke="#B04AFF" strokeWidth="6" fill="none" strokeDasharray="700" style={{ filter: 'drop-shadow(0 0 10px #B04AFF)' }} />
          <text x="250" y="190" textAnchor="middle" fill="#E8C8FF" fontSize="16" className="font-mono" letterSpacing="3">
            DREAMWALKING
          </text>
        </svg>
        <div className="invisible relative text-center">
          <svg viewBox="0 0 300 300" className="js-wings invisible absolute left-1/2 top-0 h-[26cqh] w-[24cqw] -translate-x-1/2" aria-hidden>
            <path d="M150 150 C 60 40, 10 120, 20 220 C 70 180, 110 190, 150 170 Z M150 150 C 240 40, 290 120, 280 220 C 230 180, 190 190, 150 170 Z" fill="#C8B8FF" opacity="0.25" />
          </svg>
          <Portrait p={CAST.defender} dir={CAST_DIR} className="relative mx-auto h-[24cqh] w-[11cqw]" />
          <p className="mt-[0.6cqh] font-mono text-[0.62cqw] uppercase tracking-[0.2em] text-white/60">El cuerpo sin vida de Defender Strange · Tierra-616</p>
        </div>
      </div>
      <svg viewBox="0 0 1600 900" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
        {Array.from({ length: 12 }, (_, i) => (
          <path key={i} className="js-soul" opacity="0" d={`M${1020 + (i % 6) * 80} ${640 + Math.floor(i / 6) * 90} q20 -50 40 0 q-10 30 -20 60 q-10 -30 -20 -60 z`} fill="#C8B8FF" style={{ filter: 'blur(1.5px)' }} />
        ))}
      </svg>
      <p className="absolute inset-x-[5cqw] top-[62cqh] border-l-[0.3cqw] border-[#B04AFF] bg-black/75 px-[1.2cqw] py-[1cqh] font-body text-[1.1cqw] leading-snug text-white/90">
        {
          [
            'Para volver a la batalla, Strange usa el Darkhold y practica Dreamwalking… sobre el cuerpo sin vida de Defender Strange, que él mismo había enterrado.',
            'Aparecen las almas de los condenados: intentan impedir que alguien use así el Darkhold.',
            'Strange consigue dominarlas y usarlas a su favor, como unas alas, para ir a ayudar a América Chávez.',
            'Mientras tanto, la Christine Palmer de Tierra-838 protege su cuerpo real.',
            'Incluso un héroe puede recurrir a poderes peligrosos. Y esas decisiones tienen consecuencias.',
          ][Math.max(0, Math.min(step, 4))]
        }
      </p>
      <div className="js-christine invisible absolute left-[5cqw] top-[73cqh] flex items-center gap-[1cqw]">
        <Portrait p={CAST.christine} dir={CAST_DIR} className="h-[10cqh] w-[5cqw]" label={false} />
        <span className="font-mono text-[0.7cqw] uppercase tracking-[0.2em] text-[#9AC8E8]">Christine Palmer · Tierra-838</span>
      </div>
      <p className="js-cost invisible absolute left-[5cqw] top-[84.5cqh] max-w-[50cqw] font-body text-[1cqw] italic text-[#E8C8FF]">Recuerda Sinister Strange y el Strange de 838: el Darkhold siempre cobra un precio. Volveremos a esto en la escena 27.</p>
    </div>
  )
}
