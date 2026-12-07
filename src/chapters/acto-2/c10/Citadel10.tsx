import { useEffect, useRef, useState } from 'react'
import { setAtmosphere } from '../../../engine/atmosphere'
import { audio } from '../../../engine/audio'
import { useStore } from '../../../lib/createStore'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { Narration } from '../../acto-1/c06/kit06'
import { useSteps } from '../../acto-1/c06/useSteps'
import { Interference } from '../c07/kit07'
import { CitadelArt } from '../c08/Citadel'
import { tvaFile } from '../c08/data08'
import { createLoomCtl, setLoom } from '../../shared/loki/loomModel'
import { LoomSimulator } from '../../shared/loki/LoomSimulator'
import { TemporalLoom } from '../../shared/loki/TemporalLoom'
import { Portrait, Source, TvaHead, TvaStamp } from '../../shared/tva/TvaKit'
import { HWR, TVA } from '../../shared/tva/tvaTheme'
import { c10, CAST, CAST_DIR, EMERALD, GOLD, PAL10 } from './data10'

/* ═══════════════════════════════════════════════════════════════
   Escenas 19–24 del Capítulo 10: el problema del infinito, la
   Ciudadela, la verdadera función del Telar, la decisión, Mobius y
   el derecho a elegir.
   ═══════════════════════════════════════════════════════════════ */

/* ───────────── Escena 19 · El problema del infinito ───────────── */

export const INFINITY_STEPS = 3

export function InfinityProblem({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useSteps(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL10.tva, mode: 'tva', intensity: 0.25 })
      tl.fromTo(q('.js-sim'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.7 })
    }
    if (reached(1)) {
      tl.to(q('.js-sim'), { autoAlpha: 0, duration: 0.5 })
        .fromTo(q('.js-chart'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5 })
        .fromTo(q('.js-cap'), { strokeDashoffset: 1200 }, { strokeDashoffset: 0, duration: reduced ? 0.3 : 2.4, ease: 'none' })
        .fromTo(q('.js-br'), { strokeDashoffset: 1600 }, { strokeDashoffset: 0, duration: reduced ? 0.3 : 3.4, ease: 'power1.in' }, '<')
        .fromTo(q('.js-cross'), { autoAlpha: 0, scale: 0 }, { autoAlpha: 1, scale: 1, duration: 0.4, transformOrigin: '50% 50%', smoothOrigin: false })
    }
    if (reached(2)) tl.to(q('.js-chart'), { autoAlpha: 0.15, duration: 0.6 }).fromTo(q('.js-big > *'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.8 })
  })
  const capPath = 'M40 300 L380 300 L380 120 L1160 120'
  const brPath = `M40 330 ${Array.from({ length: 40 }, (_, i) => {
    const x = 40 + i * 28
    const y = 330 - Math.min(310, Math.pow(1.13, i) * 2)
    return `L${x} ${y}`
  }).join(' ')}`
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Interference />
      <div className="absolute left-[4cqw] top-[5cqh]">
        <p className="font-mono text-[0.8cqw] uppercase tracking-[0.3em] text-[#FFB43A]">El multiplicador funciona… ¿y después?</p>
        <h2 className="mt-[0.4cqh] font-display text-[2.6cqw] uppercase leading-none text-[#FFF1DA]">El problema del infinito</h2>
      </div>
      <div className="js-sim invisible absolute inset-x-[4cqw] bottom-[11cqh] top-[16cqh]">
        <LoomSimulator allowMultiplier className="absolute inset-0" />
      </div>
      <div className="js-chart invisible absolute inset-x-[6cqw] top-[18cqh] bottom-[12cqh]">
        <svg viewBox="0 0 1200 360" className="h-full w-full" aria-hidden>
          <line x1="40" y1="340" x2="1180" y2="340" stroke="#5a3a1e" strokeWidth="2" />
          <line x1="40" y1="20" x2="40" y2="340" stroke="#5a3a1e" strokeWidth="2" />
          <path className="js-cap" d={capPath} fill="none" stroke="#7FC8FF" strokeWidth="5" strokeDasharray="1200" />
          <path className="js-br" d={brPath} fill="none" stroke={TVA.red} strokeWidth="5" strokeDasharray="1600" />
          <circle className="js-cross" cx="985" cy="120" r="16" fill="none" stroke="#fff" strokeWidth="3" />
          <text x="400" y="110" fill="#7FC8FF" fontSize="18" className="font-mono">
            CAPACIDAD (con multiplicador)
          </text>
          <text x="1170" y="40" textAnchor="end" fill="#FF9A7A" fontSize="18" className="font-mono">
            RAMIFICACIONES
          </text>
          <text x="390" y="290" fill="#7FC8FF" fillOpacity="0.6" fontSize="14" className="font-mono">
            ← multiplicador instalado
          </text>
        </svg>
        <div className="absolute bottom-0 left-[3cqw]">
          <Source kind="sim" />
          <span className="ml-[0.8cqw] font-body text-[0.8cqw] italic text-white/45">Curvas ilustrativas: no es una tasa ni una medición oficial de Marvel.</span>
        </div>
      </div>
      <div className="js-big pointer-events-none absolute inset-x-[10cqw] top-[34cqh] text-center">
        <p className="invisible font-display text-[2.6cqw] uppercase leading-none text-white/80">No importa cuánto aumente su capacidad.</p>
        <p className="invisible mt-[2.4cqh] font-display text-[4cqw] uppercase leading-none text-white" style={{ textShadow: `0 0 2cqw ${TVA.orange}` }}>
          El infinito no cabe en una máquina finita.
        </p>
      </div>
    </div>
  )
}

/* ───────────── Escena 20 · El regreso a la Ciudadela ───────────── */

export const RETURN_STEPS = 4

export function BackToCitadel({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useSteps(
    root,
    step,
    ({ tl, q, reached, reduced }) => {
      if (reached(0)) {
        deferAtmosphere({ palette: { primary: '#5A3A8A', secondary: '#0C0818', accent: '#E8DCFF', glow: '#B98AF2', base: '#040309' }, mode: 'cosmic', intensity: 0.3 })
        tl.fromTo(q('.js-cit'), { autoAlpha: 0, scale: 0.9 }, { autoAlpha: 1, scale: 1, duration: reduced ? 0.4 : 3 })
      }
      if (reached(1)) tl.to(q('.js-cit'), { autoAlpha: 0.25, duration: 0.6 }).fromTo(q('.js-try'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.4, stagger: 0.25 })
      if (reached(2)) tl.to(q('.js-tries'), { autoAlpha: 0.15, duration: 0.5 }).fromTo(q('.js-hwr'), { autoAlpha: 0, x: 20 }, { autoAlpha: 1, x: 0, duration: 0.8 })
      if (reached(3)) tl.fromTo(q('.js-deep'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.8 })
    },
    { delay: 0.6 },
  )
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <div className="js-cit invisible absolute inset-0">
        <CitadelArt className="absolute inset-0 h-full w-full" />
      </div>
      <TvaHead code="Recuerda · Capítulo 08" title="El regreso a la Ciudadela" color="#E8DCFF" sub="Loki vuelve al momento justo antes de que Sylvie mate a Aquel que Permanece." />
      <div className="js-tries absolute inset-x-[6cqw] top-[34cqh]">
        <p className="font-mono text-[0.75cqw] uppercase tracking-[0.25em] text-[#C9A2FF]">Intenta impedir que Sylvie lo mate</p>
        <div className="mt-[1.4cqh] flex gap-[0.8cqw]">
          {['Intento', 'Otro intento', 'Otro más', 'Y otro'].map((t) => (
            <div key={t} className="js-try invisible flex-1 border border-white/15 bg-black/70 px-[0.9cqw] py-[1cqh]">
              <p className="font-display text-[1.2cqw] uppercase text-white">{t}</p>
              <TvaStamp color="#E5482E" rotate={-6} className="mt-[0.6cqh] text-[0.8cqw]">
                Fallido
              </TvaStamp>
            </div>
          ))}
        </div>
      </div>
      <div className="js-hwr invisible absolute right-[6cqw] top-[30cqh] flex w-[44cqw] gap-[1.2cqw] border-l-[0.3cqw] bg-black/80 px-[1.2cqw] py-[1.4cqh]" style={{ borderColor: HWR }}>
        <Portrait p={CAST.hwr} dir={CAST_DIR} className="h-[22cqh] w-[10cqw] shrink-0" />
        <p className="self-center font-body text-[1.15cqw] leading-snug text-white/90">Aquel que Permanece revela que sabe perfectamente lo que Loki está haciendo con sus saltos en el tiempo.</p>
      </div>
      <p className="js-deep invisible absolute inset-x-[10cqw] bottom-[12cqh] border border-[#B98AF2]/60 bg-black/85 px-[1.4cqw] py-[1.2cqh] text-center font-body text-[1.15cqw] text-white/90">
        El problema es mucho más profundo de lo que Loki imaginaba: tiene que ver con lo que el Telar hace de verdad.
      </p>
    </div>
  )
}

/* ───────────── Escena 21 · La verdadera función del Telar ───────────── */

export const TRUTH_STEPS = 4

export function LoomTruth({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [ctl] = useState(() => createLoomCtl({ load: 1.1, threads: 120 }))
  useEffect(() => {
    if (step >= 2) {
      setLoom(ctl, { mode: 'failsafe' })
      audio.sfx('alarm')
    } else setLoom(ctl, { mode: 'normal' })
  }, [step, ctl])
  useSteps(root, step, ({ tl, q, reached }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL10.tva, mode: 'tva', intensity: 0.25 })
      tl.fromTo(q('[data-d="a"]'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.7 })
    }
    if (reached(1)) tl.fromTo(q('[data-d="b"]'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.7 })
    if (reached(2)) tl.add(() => setAtmosphere({ palette: PAL10.alarm })).to(q('.js-diag'), { autoAlpha: 0, duration: 0.5 }).fromTo(q('.js-loom'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8 })
    if (reached(3)) tl.fromTo(q('.js-why'), { autoAlpha: 0, x: 20 }, { autoAlpha: 1, x: 0, duration: 0.7 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Interference color={TVA.red} />
      <TvaHead code="La revelación" title="La verdadera función del Telar" />
      <div className="js-diag absolute inset-x-[5cqw] top-[24cqh] grid grid-cols-2 gap-[2cqw]">
        {[
          { id: 'a', t: 'Diagrama A · Lo que parecía', c: TVA.amber, l: ['Entra tiempo en bruto', 'El Telar lo procesa', 'Salen líneas temporales'] },
          { id: 'b', t: 'Diagrama B · Lo que es', c: TVA.red, l: ['Las ramas superan la capacidad', 'Se activa un mecanismo de seguridad', 'Se eliminan las líneas alternativas', 'Solo queda la Sagrada Línea Temporal'] },
        ].map((d) => (
          <div key={d.id} data-d={d.id} className="invisible border-t-[0.35cqw] bg-black/80 px-[1.4cqw] py-[1.6cqh]" style={{ borderColor: d.c }}>
            <p className="font-display text-[1.8cqw] uppercase leading-none" style={{ color: d.c }}>
              {d.t}
            </p>
            <div className="mt-[1.6cqh] flex flex-col gap-[0.6cqh]">
              {d.l.map((t, k) => (
                <div key={t}>
                  <p className="border border-white/15 bg-black/60 px-[0.9cqw] py-[0.8cqh] font-body text-[1.05cqw] text-white/90">{t}</p>
                  {k < d.l.length - 1 && <p className="text-center font-mono text-[0.9cqw]" style={{ color: d.c }}>↓</p>}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="js-loom invisible absolute inset-y-0 left-0 w-[60cqw]">
        <TemporalLoom ctl={ctl} className="absolute inset-0" />
        <p className="absolute inset-x-0 bottom-[12cqh] text-center font-mono text-[0.8cqw] uppercase tracking-[0.2em] text-[#FFB49A]">Mecanismo de seguridad: solo sobrevive la línea dorada</p>
      </div>
      <div className="js-why invisible absolute right-[5cqw] top-[24cqh] w-[34cqw] border-l-[0.3cqw] bg-black/80 px-[1.4cqw] py-[1.4cqh]" style={{ borderColor: HWR }}>
        <Source kind="story" />
        <p className="mt-[0.8cqh] font-body text-[1.1cqw] leading-snug text-white/90">Aquel que Permanece lo diseñó así por miedo a una nueva guerra multiversal (Capítulo 08): si las ramas se descontrolan, el sistema vuelve a dejar una sola línea.</p>
        <p className="mt-[1.2cqh] font-body text-[0.95cqw] italic leading-snug text-white/60">Él afirma saber cómo terminará todo, pero eso es su predicción, no una garantía de que el futuro vaya a ser así.</p>
      </div>
    </div>
  )
}

/* ───────────── Escena 22 · Una decisión imposible ───────────── */

const OPTIONS = [
  { id: 'keep', t: 'Mantener el sistema', c: TVA.amber, pro: 'Evitaría, según Aquel que Permanece, una guerra multiversal.', risk: 'El Telar borraría todas las ramas: miles de millones de vidas.' },
  { id: 'stop', t: 'Detener a Sylvie a cualquier precio', c: HWR, pro: 'Aquel que Permanece seguiría vivo y al mando.', risk: 'Incluso sacrificar a Sylvie, y repetir el mismo sistema de control.' },
  { id: 'loom', t: 'Destruir el Telar y buscar otra forma', c: EMERALD, pro: 'Las ramas tendrían una oportunidad de vivir.', risk: 'Nadie sabe cómo sostenerlas sin el Telar. Exige un sacrificio enorme.' },
]
export const CHOICE_STEPS = 2

export function ImpossibleDecision({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const prev = useStore(tvaFile).decision
  const mine = useStore(c10)
  const reflect = (r: 'keep' | 'change') => {
    c10.set({ reflection: r, reflectAt: Date.now() })
    audio.sfx('unlock')
  }
  useSteps(root, step, ({ tl, q, reached }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: { primary: '#3A4A2A', secondary: '#080C06', accent: '#E8DCB0', glow: '#B8C84A', base: '#030402' }, mode: 'cosmic', intensity: 0.3 })
      tl.fromTo(q('.js-opt'), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.2 })
    }
    if (reached(1)) tl.fromTo(q('.js-reflect'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.7 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Interference color={GOLD} />
      <TvaHead code="Lo que Loki considera" title="Una decisión imposible" color="#E8DCB0" />
      <div className="absolute inset-x-[5cqw] top-[22cqh] grid grid-cols-3 gap-[1.4cqw]">
        {OPTIONS.map((o) => (
          <div key={o.id} className="js-opt invisible border-t-[0.35cqw] bg-black/75 px-[1.2cqw] py-[1.4cqh]" style={{ borderColor: o.c }}>
            <p className="font-display text-[1.6cqw] uppercase leading-none" style={{ color: o.c }}>
              {o.t}
            </p>
            <p className="mt-[1cqh] font-mono text-[0.6cqw] uppercase tracking-[0.2em] text-[#9BE38A]">Posible ventaja</p>
            <p className="font-body text-[1cqw] leading-snug text-white/85">{o.pro}</p>
            <p className="mt-[0.8cqh] font-mono text-[0.6cqw] uppercase tracking-[0.2em] text-[#FFB49A]">Riesgo</p>
            <p className="font-body text-[1cqw] leading-snug text-white/85">{o.risk}</p>
          </div>
        ))}
      </div>
      <div className="js-reflect invisible absolute inset-x-[5cqw] top-[62cqh] border border-white/15 bg-black/80 px-[1.6cqw] py-[1.4cqh]">
        <p className="font-body text-[1.1cqw] leading-snug text-white/90">
          En el Capítulo 08 elegiste: <b className="text-[#FFD48A]">{prev === 'A' ? 'Opción A · matar a Aquel que Permanece y liberar las ramas' : prev === 'B' ? 'Opción B · ocupar su lugar y administrar el tiempo' : 'todavía no habías registrado una decisión'}</b>. Sabiendo ahora lo que hace el Telar, ¿cambiarías tu postura?
        </p>
        <div className="mt-[1.2cqh] flex items-center gap-[1cqw]">
          {(
            [
              ['keep', 'Mantengo mi postura'],
              ['change', 'Ahora cambiaría'],
            ] as const
          ).map(([k, l]) => (
            <button key={k} type="button" onClick={(e) => (reflect(k), e.currentTarget.blur())} className="border-2 px-[1.2cqw] py-[0.6cqh] font-mono text-[0.8cqw] uppercase tracking-[0.2em] text-white hover:bg-white/10" style={{ borderColor: mine.reflection === k ? EMERALD : 'rgb(255 255 255 / 0.3)' }}>
              {mine.reflection === k ? '◆ ' : ''}
              {l}
            </button>
          ))}
          <p className="font-body text-[0.85cqw] italic text-white/50">Se guarda en tu expediente. No cambia lo que ocurre en la serie.</p>
        </div>
      </div>
    </div>
  )
}

/* ───────────── Escena 23 · La conversación con Mobius ───────────── */

export const MOBIUS_STEPS = 4

export function MobiusTalk({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useSteps(
    root,
    step,
    ({ tl, q, reached, reduced }) => {
      if (reached(0)) {
        deferAtmosphere({ palette: { primary: '#5a4a3a', secondary: '#100c08', accent: '#F0E0C8', glow: '#C9A27A', base: '#050403' }, mode: 'embers', intensity: 0.15, fog: 0.8 })
        tl.fromTo(q('.js-room'), { autoAlpha: 0 }, { autoAlpha: 1, duration: reduced ? 0.4 : 2 })
      }
    },
    { delay: 0.8 },
  )
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="js-room invisible absolute inset-0 h-full w-full" aria-hidden>
        <rect width="1600" height="900" fill="#0c0a08" />
        <circle cx="800" cy="300" r="460" fill="#C9A27A" opacity="0.07" />
        <rect x="560" y="560" width="480" height="20" fill="#2a1e14" />
        <path d="M600 560 L612 420 Q640 396 668 420 L680 560 Z" fill="#1e1610" />
        <circle cx="640" cy="390" r="24" fill="#1e1610" />
        <path d="M920 560 L932 420 Q960 396 988 420 L1000 560 Z" fill="#1e1610" />
        <circle cx="960" cy="390" r="24" fill="#1e1610" />
      </svg>
      <Narration
        color="#C9A27A"
        step={step}
        tone="quiet"
        place="top-center"
        lines={[
          { k: 'Recuerda · Capítulo 08', t: 'La primera conversación', d: 'Loki regresa al día en que conoció a Mobius, cuando aún era un prisionero lleno de orgullo.' },
          { t: 'El propósito', d: 'Hablan de qué significa tener un propósito, y de por qué uno no siempre puede elegirlo.' },
          { t: 'La responsabilidad', d: 'Mobius le ayuda a ver que hacer lo correcto a veces exige renunciar a lo que uno desea para sí mismo.' },
          { t: 'Lo que Loki comprende', d: 'Asumir una responsabilidad puede significar no volver a tener lo que más quiere: sus amigos, su vida.' },
        ]}
      />
    </div>
  )
}

/* ───────────── Escena 24 · El derecho a elegir ───────────── */

export const CHOOSE_STEPS = 4

export function RightToChoose({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useSteps(root, step, ({ tl, q, reached }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: { primary: '#6a5a2a', secondary: '#100c06', accent: '#FFE6A0', glow: '#E8B23A', base: '#050402' }, mode: 'embers', intensity: 0.2 })
      tl.fromTo(q('.js-pair > *'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.3 })
    }
    if (reached(1)) tl.fromTo(q('.js-says'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.8 })
    if (reached(2)) tl.fromTo(q('.js-lives > *'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.15 })
    if (reached(3)) tl.add(() => setAtmosphere({ palette: PAL10.shift })).fromTo(q('.js-other'), { autoAlpha: 0, scale: 0.96 }, { autoAlpha: 1, scale: 1, duration: 0.8 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <TvaHead code="Antes de decidir" title="El derecho a elegir" color="#FFE6A0" />
      <div className="js-pair absolute inset-x-[16cqw] top-[22cqh] flex items-center justify-center gap-[4cqw]">
        <Portrait p={CAST.loki} dir={CAST_DIR} className="invisible h-[24cqh] w-[11cqw]" />
        <span className="invisible font-regal text-[2cqw] text-white/40">·</span>
        <Portrait p={CAST.sylvie} dir={CAST_DIR} className="invisible h-[24cqh] w-[11cqw]" />
      </div>
      <p className="js-says invisible absolute inset-x-[14cqw] top-[52cqh] text-center font-regal text-[1.7cqw] leading-snug text-white/90">Sylvie se niega a destruir vidas para mantener un sistema que solo parece seguro. Las personas merecen decidir su propio destino.</p>
      <div className="js-lives absolute inset-x-[20cqw] top-[64cqh] flex justify-center gap-[1.2cqw]">
        {[CAST.mobius, CAST.ob, CAST.casey, CAST.b15].map((p) => (
          <div key={p.id} className="invisible text-center">
            <Portrait p={p} dir={CAST_DIR} className="h-[11cqh] w-[5.5cqw]" label={false} />
            <p className="mt-[0.4cqh] font-mono text-[0.55cqw] uppercase tracking-[0.15em] text-white/60">{p.name}</p>
          </div>
        ))}
        <p className="invisible self-center font-body text-[1cqw] text-white/75">Las vidas que vimos en la escena 15.</p>
      </div>
      <p className="js-other invisible absolute inset-x-[18cqw] bottom-[11cqh] border border-[#9BE38A]/60 bg-black/85 px-[1.4cqw] py-[1cqh] text-center font-body text-[1.15cqw] text-white/90">
        Loki comprende que necesita otra solución: una que no obligue a nadie a perder su vida.
      </p>
    </div>
  )
}

