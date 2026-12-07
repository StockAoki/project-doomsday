import { gsap } from 'gsap'
import { useRef, useState } from 'react'
import { setAtmosphere } from '../../../engine/atmosphere'
import { audio } from '../../../engine/audio'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { useSteps } from '../../acto-1/c06/useSteps'
import { Interference } from '../c07/kit07'
import { createLoomCtl } from '../../shared/loki/loomModel'
import { TemporalLoom } from '../../shared/loki/TemporalLoom'
import { MissMinutesSlot, Portrait, Readout, Source, TvaHead, TvaScreen, TvaStamp } from '../../shared/tva/TvaKit'
import { TVA } from '../../shared/tva/tvaTheme'
import { CAST, CAST_DIR, PAL10 } from './data10'

/* ═══════════════════════════════════════════════════════════════
   Escenas 9–13 del Capítulo 10: Sylvie en 1982, Victor Timely, la
   paradoja del manual, Miss Minutes y Ravonna, y el intento fallido
   de reparar el Telar.
   ═══════════════════════════════════════════════════════════════ */

/* ───────────── Escena 9 · La vida que Sylvie eligió ───────────── */

export const SYLVIE_STEPS = 3

export function SylvieLife({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useSteps(root, step, ({ tl, q, reached }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL10.warm, mode: 'embers', intensity: 0.3 })
      tl.fromTo(q('.js-town'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.4 }).fromTo(q('.js-tag'), { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.6 })
    }
    if (reached(1)) tl.fromTo(q('.js-why'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.8 })
    if (reached(2)) tl.to(q('.js-why'), { autoAlpha: 0, duration: 0.5 }).fromTo(q('.js-vs > *'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.25 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="js-town invisible absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <linearGradient id="okla" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#F2A35A" />
            <stop offset="0.6" stopColor="#E8C28A" />
            <stop offset="1" stopColor="#8A5A2A" />
          </linearGradient>
        </defs>
        <rect width="1600" height="900" fill="url(#okla)" />
        <circle cx="1280" cy="260" r="90" fill="#FFE0A0" opacity="0.85" />
        <rect y="640" width="1600" height="260" fill="#6a4a26" />
        <rect x="260" y="400" width="520" height="240" fill="#E8D2A8" />
        <rect x="260" y="380" width="520" height="30" fill="#C8302E" />
        {[300, 420, 540, 660].map((x) => (
          <rect key={x} x={x} y="450" width="90" height="90" fill="#9AD0E8" opacity="0.8" />
        ))}
        <rect x="900" y="470" width="14" height="170" fill="#3a2a1a" />
        <rect x="860" y="430" width="94" height="44" fill="#F2C14E" />
        <path d="M1100 640 L1160 560 L1220 640 Z" fill="#4a7a3a" />
        <path d="M1180 640 L1250 540 L1320 640 Z" fill="#3a6a2a" />
      </svg>
      <div className="js-tag invisible absolute left-[5cqw] top-[7cqh]">
        <p className="font-hud text-[0.9cqw] font-bold uppercase tracking-[0.4em] text-[#5a2a0a]">Una rama temporal · Oklahoma, 1982</p>
        <h2 className="mt-[0.4cqh] font-display text-[3.2cqw] uppercase leading-none text-[#2a1408]">La vida que Sylvie eligió</h2>
      </div>
      <p className="js-why invisible absolute left-[5cqw] top-[26cqh] w-[40cqw] rounded-sm bg-[#2a1408]/80 px-[1.4cqw] py-[1.4cqh] font-body text-[1.2cqw] leading-snug text-[#FFF1DA]">
        Después de pasar casi toda su vida huyendo de la TVA, Sylvie se queda en una ramificación de 1982. Trabaja, escucha música, tiene tiempo propio. Solo quiere una vida normal.
      </p>
      <div className="js-vs absolute inset-x-[5cqw] top-[24cqh] grid grid-cols-2 gap-[2cqw]">
        {[
          { p: CAST.loki, t: 'Loki', d: 'Intenta salvar la TVA y las líneas temporales. Siente que tiene una responsabilidad.' },
          { p: CAST.sylvie, t: 'Sylvie', d: 'Defiende la libertad de cada persona para vivir su propia vida, sin que nadie la vigile.' },
        ].map((x) => (
          <div key={x.t} className="invisible flex gap-[1.2cqw] rounded-sm bg-[#2a1408]/85 px-[1.2cqw] py-[1.4cqh]">
            <Portrait p={x.p} dir={CAST_DIR} className="h-[20cqh] w-[9cqw] shrink-0" label={false} />
            <div>
              <p className="font-display text-[2cqw] uppercase leading-none" style={{ color: x.p.color }}>
                {x.t}
              </p>
              <p className="mt-[0.8cqh] font-body text-[1.12cqw] leading-snug text-[#FFF1DA]/90">{x.d}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ───────────── Escena 10 · Victor Timely ───────────── */

const VICTOR = [
  { k: 'Una nueva variante', d: 'Victor Timely es otra variante de Aquel que Permanece: un inventor del siglo XIX.' },
  { k: 'Una intervención', d: 'Ravonna Renslayer y Miss Minutes se interesan por él y deciden intervenir en su vida.' },
  { k: 'El manual', d: 'Cuando era niño, Miss Minutes le entrega el manual de la TVA.' },
  { k: 'El inventor', d: 'Con lo que aprende de ese manual se convierte en inventor.' },
  { k: 'Chicago, 1893', d: 'En la Exposición Mundial de Chicago lo buscan a la vez la TVA, Sylvie, Ravonna y Miss Minutes.' },
  { k: 'Por qué importa', d: 'Como variante de Aquel que Permanece, su aura temporal podría permitirle acercarse al Telar.' },
]
export const VICTOR_STEPS = VICTOR.length + 1

export function VictorTimely({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const i = Math.max(0, Math.min(step, VICTOR.length - 1))
  useSteps(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL10.tva, mode: 'tva', intensity: 0.25 })
      tl.fromTo(q('.js-tva'), { autoAlpha: 1 }, { autoAlpha: 0, duration: reduced ? 0.3 : 1.4, delay: 0.6 })
        .add(() => setAtmosphere({ palette: PAL10.victorian, mode: 'embers' }), '<')
        .fromTo(q('.js-gears'), { autoAlpha: 0, rotation: -40 }, { autoAlpha: 1, rotation: 0, duration: reduced ? 0.3 : 1.6, stagger: 0.15 }, '<')
        .fromTo(q('.js-vic'), { autoAlpha: 0, x: -20 }, { autoAlpha: 1, x: 0, duration: 0.8 })
    }
    if (reached(VICTOR.length)) tl.fromTo(q('.js-cmp'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.7 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 60% 40%, #3a2a16, #120c06 70%)' }} />
      <svg viewBox="0 0 1600 900" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
        {[
          [1300, 220, 120],
          [1460, 380, 80],
          [1180, 420, 60],
          [120, 760, 100],
        ].map(([x, y, r], k) => (
          <g key={k} className="js-gears" style={{ transformOrigin: `${x}px ${y}px` }}>
            <circle cx={x} cy={y} r={r} fill="none" stroke="#C89A4A" strokeWidth="10" strokeDasharray="14 10" opacity="0.5" />
            <circle cx={x} cy={y} r={r * 0.4} fill="none" stroke="#C89A4A" strokeWidth="6" opacity="0.5" />
          </g>
        ))}
      </svg>
      <div className="js-tva absolute inset-0 grid place-items-center bg-[#120a04]">
        <p className="font-mono text-[1.2cqw] uppercase tracking-[0.4em] text-[#FFB43A]">TVA → siglo XIX</p>
      </div>
      <TvaHead code="Una nueva variante de Aquel que Permanece" title="Victor Timely" color="#E8D2A8" />
      <div className="js-vic invisible absolute left-[5cqw] top-[24cqh] flex gap-[2cqw]">
        <Portrait p={CAST.victor} dir={CAST_DIR} className="h-[40cqh] w-[18cqw]" />
        <div className="w-[36cqw]">
          <div className="flex gap-[0.4cqw]">
            {VICTOR.map((v, k) => (
              <span key={v.k} className="h-[0.5cqh] flex-1" style={{ background: k <= i ? '#C89A4A' : 'rgb(255 255 255 / 0.15)' }} />
            ))}
          </div>
          <p key={i} className="mt-[2cqh] font-mono text-[0.8cqw] uppercase tracking-[0.3em] text-[#E8D2A8]">
            {i + 1} · {VICTOR[i].k}
          </p>
          <p className="mt-[1cqh] font-[family-name:Georgia] text-[1.6cqw] leading-snug text-[#FFF1DA]">{VICTOR[i].d}</p>
        </div>
      </div>
      <div className="js-cmp invisible absolute inset-x-[5cqw] bottom-[11cqh] grid grid-cols-[1fr_1fr_1.2fr] gap-[1.4cqw]">
        {[
          { t: 'Aquel que Permanece', c: '#B98AF2', l: ['Seguro de sí mismo', 'Lo controla todo desde la Ciudadela', 'Aislado al final del tiempo'] },
          { t: 'Victor Timely', c: '#C89A4A', l: ['Inseguro y tímido', 'Inventor del siglo XIX', 'Cree que su tecnología puede ayudar'] },
        ].map((x) => (
          <div key={x.t} className="border-t-[0.3cqw] bg-black/75 px-[1.2cqw] py-[1.2cqh]" style={{ borderColor: x.c }}>
            <p className="font-display text-[1.5cqw] uppercase leading-none" style={{ color: x.c }}>
              {x.t}
            </p>
            <ul className="mt-[0.8cqh] space-y-[0.4cqh] font-body text-[1cqw] text-white/85">
              {x.l.map((t) => (
                <li key={t}>· {t}</li>
              ))}
            </ul>
          </div>
        ))}
        <p className="self-center border border-white/15 bg-black/75 px-[1.2cqw] py-[1.2cqh] font-body text-[1cqw] leading-snug text-white/80">Mismo origen, personalidades muy distintas. No todas las variantes asociadas a Kang son iguales (Capítulo 08).</p>
      </div>
    </div>
  )
}

/* ───────────── Escena 11 · La paradoja del manual ───────────── */

const LOOP = [
  { t: 'El manual de la TVA', d: 'O.B. es su autor.' },
  { t: 'Llega a Victor niño', d: 'Miss Minutes se lo entrega en el siglo XIX.' },
  { t: 'Victor aprende', d: 'Sus inventos nacen de ese conocimiento.' },
  { t: 'Su trabajo influye', d: 'O.B. reconoce en su propio saber la huella del trabajo de Victor.' },
]

export function ManualParadox() {
  const [at, setAt] = useState(0)
  const [laps, setLaps] = useState(0)
  const next = () => {
    audio.sfx('select')
    setAt((a) => {
      const n = (a + 1) % LOOP.length
      if (n === 0) setLaps((l) => l + 1)
      return n
    })
    requestAnimationFrame(() => gsap.fromTo('.js-pulse', { scale: 0.6, autoAlpha: 1 }, { scale: 1.6, autoAlpha: 0, duration: 0.8 }))
  }
  const pos = (k: number) => {
    const a = (k / LOOP.length) * Math.PI * 2 - Math.PI / 2
    return { x: 50 + Math.cos(a) * 34, y: 50 + Math.sin(a) * 34 }
  }
  return (
    <div className="relative h-full w-full overflow-hidden">
      <Interference color="#C89A4A" />
      <TvaHead code="Ciencia ficción" title="La paradoja del manual" color="#E8D2A8" sub="Una paradoja de origen (o bootstrap): algo que existe porque se causa a sí mismo." />
      <div className="absolute left-[8cqw] top-[24cqh] size-[62cqh]">
        <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden>
          <circle cx="50" cy="50" r="34" fill="none" stroke="#C89A4A" strokeOpacity="0.4" strokeWidth="0.6" strokeDasharray="2 2" />
          {LOOP.map((_, k) => {
            const a = pos(k)
            const b = pos((k + 1) % LOOP.length)
            return <path key={k} d={`M${a.x} ${a.y} Q50 50 ${b.x} ${b.y}`} fill="none" stroke={k === (at + LOOP.length - 1) % LOOP.length ? '#FFD48A' : '#5a4a2a'} strokeWidth="0.8" />
          })}
        </svg>
        {LOOP.map((n, k) => {
          const p = pos(k)
          const on = k === at
          return (
            <div key={n.t} className="absolute w-[14cqw] -translate-x-1/2 -translate-y-1/2 border px-[0.8cqw] py-[0.8cqh] text-center transition-colors" style={{ left: `${p.x}%`, top: `${p.y}%`, borderColor: on ? '#FFD48A' : '#5a4a2a', background: on ? 'rgb(58 42 22 / 0.95)' : 'rgb(0 0 0 / 0.7)' }}>
              {on && <span className="js-pulse pointer-events-none absolute inset-0 border-2 border-[#FFD48A]" />}
              <p className="font-display text-[1.1cqw] uppercase leading-none text-white">{n.t}</p>
              <p className="mt-[0.4cqh] font-body text-[0.82cqw] leading-snug text-white/75">{n.d}</p>
            </div>
          )
        })}
      </div>
      <div className="absolute right-[5cqw] top-[28cqh] w-[34cqw]">
        <button type="button" onClick={(e) => (next(), e.currentTarget.blur())} className="border-2 border-[#C89A4A] px-[1.2cqw] py-[0.8cqh] font-mono text-[0.85cqw] uppercase tracking-[0.2em] text-[#FFE6C0] hover:bg-[#3a2a16]">
          ↻ Seguir la conexión
        </button>
        <p className="mt-[2cqh] font-body text-[1.15cqw] leading-snug text-white/90">
          {laps === 0 ? 'Sigue el círculo e intenta encontrar dónde empezó todo.' : `Has dado ${laps} ${laps === 1 ? 'vuelta' : 'vueltas'}. ¿Quién inventó primero? El manual enseña a Victor, y el trabajo de Victor está detrás del manual. No hay un primer paso claro.`}
        </p>
        <div className="mt-[2cqh]">
          <Source kind="theory" />
          <p className="mt-[0.5cqh] font-body text-[0.85cqw] italic text-white/50">Es un recurso narrativo de ciencia ficción, no algo que ocurra en la realidad.</p>
        </div>
      </div>
    </div>
  )
}

/* ───────────── Escena 12 · Miss Minutes y Ravonna ───────────── */

export const MISS_STEPS = 4

export function MissAndRavonna({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useSteps(root, step, ({ tl, q, reached, instant }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL10.tva, mode: 'tva', intensity: 0.3 })
      tl.fromTo(q('.js-pair > *'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.2 })
    }
    if (reached(1)) tl.fromTo(q('.js-past'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.7 })
    if (reached(2)) {
      tl.to(q('.js-pair, .js-past'), { autoAlpha: 0, duration: 0.5 })
        .add(() => {
          if (!instant) audio.sfx('alarm')
          setAtmosphere({ palette: PAL10.alarm })
        })
        .fromTo(q('.js-sec'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5 })
        .to(q('.js-sys'), { keyframes: [{ x: -6 }, { x: 4 }, { x: 0 }], duration: 0.3, stagger: 0.15 })
        .to(q('.js-state'), { autoAlpha: 1, duration: 0.2, stagger: 0.3 }, '<')
    }
    if (reached(3)) tl.fromTo(q('.js-note'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.6 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Interference color={TVA.red} />
      <TvaHead code="Sistemas internos" title="Miss Minutes y Ravonna" />
      <div className="js-pair absolute inset-x-[5cqw] top-[22cqh] grid grid-cols-2 gap-[2cqw]">
        <div className="invisible flex gap-[1.2cqw] border-l-[0.3cqw] border-[#FF7A1A] bg-black/70 px-[1.2cqw] py-[1.4cqh]">
          <MissMinutesSlot className="h-[20cqh] w-[9cqw] shrink-0" />
          <div>
            <p className="font-display text-[1.8cqw] uppercase leading-none text-white">Miss Minutes</p>
            <p className="mt-[0.8cqh] font-body text-[1.05cqw] leading-snug text-white/85">La inteligencia artificial de la TVA. Quiere conservar el poder del sistema de Aquel que Permanece y tiene acceso a casi todo.</p>
          </div>
        </div>
        <div className="invisible flex gap-[1.2cqw] border-l-[0.3cqw] border-[#C98A5A] bg-black/70 px-[1.2cqw] py-[1.4cqh]">
          <Portrait p={CAST.ravonna} dir={CAST_DIR} className="h-[20cqh] w-[9cqw] shrink-0" label={false} />
          <div>
            <p className="font-display text-[1.8cqw] uppercase leading-none text-white">Ravonna Renslayer</p>
            <p className="mt-[0.8cqh] font-body text-[1.05cqw] leading-snug text-white/85">Antigua jueza de la TVA. Busca recuperar poder e influencia en la organización.</p>
          </div>
        </div>
      </div>
      <p className="js-past invisible absolute inset-x-[5cqw] top-[52cqh] border-l-[0.3cqw] border-[#B98AF2] bg-black/75 px-[1.4cqw] py-[1.2cqh] font-body text-[1.12cqw] leading-snug text-white/90">
        Se revela que Ravonna compartió un pasado con Aquel que Permanece antes de trabajar en la TVA. Las dos intentan controlar la situación a su favor.
      </p>
      <TvaScreen className="js-sec invisible absolute inset-x-[10cqw] top-[22cqh] h-[50cqh]" label="Consola de seguridad · TVA" tone={TVA.red}>
        <div className="absolute inset-[2cqw] grid grid-cols-2 gap-[1.2cqw]">
          {['Puertas temporales', 'Archivos clasificados', 'Comunicaciones', 'Control del Telar', 'Cámaras', 'Registro de variantes'].map((s, k) => (
            <div key={s} className="js-sys flex items-center justify-between border border-[#5a3a1e] bg-black/60 px-[1cqw] py-[1.2cqh]">
              <span className="font-mono text-[0.85cqw] uppercase tracking-[0.15em] text-[#FFE6C0]">{s}</span>
              <span className="js-state invisible font-mono text-[0.75cqw] uppercase tracking-[0.15em] text-[#FFB49A]">{k % 2 ? '⚠ Comprometido' : '⚠ Acceso: Miss Minutes'}</span>
            </div>
          ))}
        </div>
        <div className="pointer-events-none absolute inset-0" style={{ background: 'repeating-linear-gradient(0deg, transparent 0 22px, rgb(229 72 46 / 0.12) 22px 24px)' }} />
      </TvaScreen>
      <div className="js-note invisible absolute inset-x-[10cqw] bottom-[11cqh] flex items-center justify-between border border-white/15 bg-black/80 px-[1.4cqw] py-[1cqh]">
        <p className="font-body text-[1.05cqw] text-white/85">Miss Minutes usa su acceso a los sistemas de la TVA para manipular lo que ocurre dentro de la organización.</p>
        <TvaStamp className="text-[0.85cqw]">Efecto visual</TvaStamp>
      </div>
    </div>
  )
}

/* ───────────── Escena 13 · El intento de reparar el Telar ───────────── */

export const REPAIR_STEPS = 6

export function RepairAttempt({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [ctl] = useState(() => createLoomCtl({ load: 1.2, threads: 150 }))
  useSteps(
    root,
    step,
    ({ tl, q, reached, reduced, instant }) => {
      const d = reduced ? 0.3 : 1
      if (reached(0)) {
        deferAtmosphere({ palette: PAL10.alarm, mode: 'tva', intensity: 0.25 })
        tl.fromTo(q('.js-prep > *'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.15 })
      }
      if (reached(1)) tl.to(q('.js-door-l'), { xPercent: -100, duration: 1.4 * d }).to(q('.js-door-r'), { xPercent: 100, duration: 1.4 * d }, '<').add(() => !instant && audio.sfx('reveal'), '<')
      if (reached(2)) tl.fromTo(q('.js-read'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4, stagger: 0.2 })
      if (reached(3)) tl.to(q('.js-walker'), { x: 360, duration: 3 * d, ease: 'none' }).to(q('.js-walker'), { autoAlpha: 0, filter: 'blur(6px)', duration: 1.6 * d }, '-=0.8').fromTo(q('.js-strands > *'), { autoAlpha: 0.9, y: 0 }, { autoAlpha: 0, y: () => gsap.utils.random(-80, 80), x: () => gsap.utils.random(20, 140), duration: 1.6 * d, stagger: 0.02 }, '<')
      if (reached(4)) {
        tl.to(q('.js-bay'), { autoAlpha: 0, duration: 0.5 })
          .fromTo(q('.js-loom'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5 })
          .add(() => !instant && audio.sfx('thunder'))
          .to(ctl, { burst: 1, duration: 3 * d, ease: 'power2.in' })
      }
      if (reached(5)) tl.to(q('.js-black'), { autoAlpha: 1, duration: reduced ? 0.3 : 2.4 }).add(() => setAtmosphere({ intensity: 0 }), '<')
    },
    { delay: 0.6 },
  )
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <TvaHead code="Multiplicador de rendimiento temporal" title="El intento de reparar el Telar" />
      <div className="js-bay absolute inset-x-[5cqw] top-[22cqh] bottom-[11cqh]">
        <div className="js-prep grid grid-cols-4 gap-[1cqw]">
          {['Traje protector', 'Compuertas', 'Instrumentos', 'Multiplicador'].map((t, k) => (
            <div key={t} className="invisible border border-[#FFB43A]/40 bg-black/70 px-[0.8cqw] py-[0.8cqh]">
              <p className="font-mono text-[0.6cqw] uppercase tracking-[0.2em] text-[#FFB43A]">Paso {k + 1}</p>
              <p className="font-display text-[1.2cqw] uppercase text-white">{t}</p>
            </div>
          ))}
        </div>
        <div className="relative mt-[2cqh] h-[34cqh] overflow-hidden border border-[#5a3a1e] bg-[#0c0703]">
          <div className="absolute inset-0 grid place-items-center" style={{ background: 'radial-gradient(circle at 80% 50%, #FF8A3A55, transparent 60%)' }}>
            <svg viewBox="0 0 800 300" className="h-full w-full" aria-hidden>
              <rect x="0" y="200" width="800" height="12" fill="#5a3a1e" />
              <g className="js-walker">
                <rect x="120" y="120" width="34" height="80" rx="10" fill="#E9D6AE" />
                <circle cx="137" cy="105" r="18" fill="#E9D6AE" stroke="#8a6a3a" strokeWidth="3" />
              </g>
              <g className="js-strands">
                {Array.from({ length: 24 }, (_, k) => (
                  <line key={k} x1={470} y1={110 + k * 3.5} x2={500} y2={110 + k * 3.5} stroke="#FFD48A" strokeWidth="1.5" opacity="0" />
                ))}
              </g>
              <circle cx="720" cy="150" r="60" fill="#FF8A3A" opacity="0.35" />
            </svg>
          </div>
          <div className="js-door-l absolute inset-y-0 left-0 w-1/2 border-r-2 border-[#FFB43A]/60 bg-[#2a1a0c]" />
          <div className="js-door-r absolute inset-y-0 right-0 w-1/2 border-l-2 border-[#FFB43A]/60 bg-[#2a1a0c]" />
        </div>
        <div className="mt-[1.6cqh] grid grid-cols-3 gap-[1cqw]">
          {[
            ['Radiación temporal', 'EXTREMA'],
            ['Estado del Telar', 'INESTABLE'],
            ['Multiplicador', 'LISTO'],
          ].map(([a, b]) => (
            <div key={a} className="js-read invisible">
              <Readout label={a} value={b} color={b === 'LISTO' ? TVA.stable : TVA.red} />
            </div>
          ))}
        </div>
      </div>
      <div className="js-loom invisible absolute inset-0">
        <TemporalLoom ctl={ctl} className="absolute inset-0" />
      </div>
      <p className="pointer-events-none absolute inset-x-[5cqw] top-[16cqh] font-body text-[1.05cqw] text-white/80">
        {
          [
            'Plan: ampliar la capacidad del Telar con un multiplicador. Victor Timely se prepara para llevarlo al exterior.',
            'Se abren las compuertas hacia la zona del Telar.',
            'Las lecturas muestran una radiación temporal enorme.',
            'Victor sale… pero la radiación temporal lo destruye antes de completar la misión.',
            'Sin el multiplicador, el Telar colapsa.',
            '',
          ][Math.max(0, Math.min(step, 5))]
        }
      </p>
      <div className="pointer-events-none absolute right-[5cqw] top-[8cqh]">
        <Source kind="canon" />
      </div>
      <div className="js-black pointer-events-none invisible absolute inset-0 z-20 bg-black" />
    </div>
  )
}

