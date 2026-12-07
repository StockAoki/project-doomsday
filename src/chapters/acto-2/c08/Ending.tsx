import { gsap } from 'gsap'
import { useEffect, useRef, useState } from 'react'
import { unlockAchievement } from '../../../engine/achievements'
import { setAtmosphere } from '../../../engine/atmosphere'
import { audio } from '../../../engine/audio'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { useStore } from '../../../lib/createStore'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { makeGlow, useCanvasLoop } from '../../acto-1/c03/canvasLoop'
import { Narration } from '../../acto-1/c06/kit06'
import { useSteps } from '../../acto-1/c06/useSteps'
import { type Activity, Evaluation } from '../../shared/Evaluation'
import { Interference } from '../c07/kit07'
import { createFlow, RGB, sprout } from '../../shared/tva/timeline'
import { Portrait, TimeDoor, TimeFlow, TvaEmblem, TvaOffice, TvaStamp } from '../../shared/tva/TvaKit'
import { HWR, LOKI_GREEN, SYLVIE, TVA, TVA_PAL } from '../../shared/tva/tvaTheme'
import { CAST, fmtDate, saveSeason2, tvaFile } from './data08'
import { HornedFigure } from './kit08'

/* ═══════════════════════════════════════════════════════════════
   Escenas 21–24 del Capítulo 08: la muerte de Aquel que Permanece,
   una TVA diferente, el examen de agente temporal y el multiverso
   fuera de control.
   ═══════════════════════════════════════════════════════════════ */

/* ───────────── Escena 21 · La muerte de Aquel que Permanece ───────────── */

const CHAOS_MAX = 380
const CHAOS_RGB = [RGB.amber, RGB.gold, RGB.orange, RGB.cold, RGB.violet, RGB.white]
export const DEATH_STEPS = 5

export function HwrDeath({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [model] = useState(() => createFlow({ mainY: 0.5, flow: 1.4, mainAlpha: 1 }))
  const [count, setCount] = useState(0)
  const chaos = step >= 3
  useSteps(
    root,
    step,
    ({ tl, q, reached, reduced, instant }) => {
      if (reached(0)) {
        deferAtmosphere({ palette: TVA_PAL.citadel, mode: 'cosmic', intensity: 0.3 })
        tl.fromTo(q('.js-side'), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.3 })
      }
      if (reached(1)) {
        tl.to(q('.js-side'), { autoAlpha: 0, duration: 0.5 })
          .fromTo(q('.js-push'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6 })
          .fromTo(q('.js-push-loki'), { x: 0 }, { x: 260, duration: reduced ? 0.3 : 1.6, ease: 'power2.in' }, '+=1.6')
          .to(q('.js-push-loki'), { autoAlpha: 0, duration: 0.3 })
      }
      if (reached(2)) {
        tl.to(q('.js-push'), { autoAlpha: 0, duration: 0.8 })
          .add(() => setAtmosphere({ intensity: 0.05 }))
          .fromTo(q('.js-dark > *'), { autoAlpha: 0 }, { autoAlpha: 1, duration: reduced ? 0.4 : 2, stagger: 1.4 })
      }
      if (reached(3)) {
        tl.to(q('.js-dark'), { autoAlpha: 0, duration: 0.8 })
          .add(() => {
            if (!instant) audio.sfx('thunder')
            setAtmosphere({ palette: TVA_PAL.multiverse, mode: 'cosmic', intensity: 0.35 })
          })
          .fromTo(q('.js-chaos'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1 })
      }
      if (reached(4)) tl.fromTo(q('.js-end > *'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.8 })
    },
    { delay: 0.6 },
  )
  // Ramificación progresiva: cada vez más ramas, más profundas y más rápidas.
  useEffect(() => {
    if (!chaos) return
    const reduced = prefersReducedMotion()
    const cap = reduced ? 120 : CHAOS_MAX
    let tick = 0
    const id = window.setInterval(() => {
      tick++
      const n = Math.min(1 + Math.floor(tick / 12), reduced ? 2 : 6)
      for (let k = 0; k < n && model.branches.length < cap; k++) {
        const pool = model.branches.filter((b) => b.g > 0.4 && b.depth < 5)
        const useMain = !pool.length || Math.random() < 0.18
        const parent = useMain ? null : pool[Math.floor(Math.random() * pool.length)]
        sprout(model, {
          parent: parent ? parent.id : null,
          t: parent ? 0.15 + Math.random() * 0.75 : 0.04 + Math.random() * 0.9,
          rgb: CHAOS_RGB[Math.floor(Math.random() * CHAOS_RGB.length)],
          speed: 0.35 + Math.random() * 0.5,
          dy: (Math.random() - 0.5) * (parent ? 0.5 : 0.9),
          status: 'free',
        })
      }
      setCount(model.branches.length)
      if (model.branches.length >= cap) window.clearInterval(id)
    }, 140)
    return () => window.clearInterval(id)
  }, [chaos, model])
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Interference k={step} color={step >= 3 ? TVA.cold : HWR} />
      <div className="absolute inset-x-[5cqw] top-[12cqh] grid grid-cols-2 gap-[3cqw]">
        {[
          { p: CAST.loki, c: LOKI_GREEN, k: 'Loki', t: 'Antes hay que pensar', d: 'No confía en Aquel que Permanece, pero teme lo que pueda pasar si lo matan. Quiere detenerse a analizar las consecuencias.' },
          { p: CAST.sylvie, c: SYLVIE, k: 'Sylvie', t: 'Hay que acabar con esto', d: 'Toda su vida ha huido por culpa de este sistema. No piensa dejar que nadie más ocupe ese trono.' },
        ].map((x) => (
          <div key={x.k} className="js-side invisible flex gap-[1.4cqw] border-l-[0.3cqw] bg-black/70 px-[1.4cqw] py-[1.6cqh]" style={{ borderColor: x.c }}>
            <Portrait p={x.p} className="h-[22cqh] w-[10cqw] shrink-0" label={false} />
            <div>
              <p className="font-mono text-[0.75cqw] uppercase tracking-[0.3em]" style={{ color: x.c }}>
                {x.k}
              </p>
              <p className="mt-[0.4cqh] font-display text-[2cqw] uppercase leading-none text-white">{x.t}</p>
              <p className="mt-[1cqh] font-body text-[1.1cqw] leading-snug text-white/85">{x.d}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="js-push invisible absolute inset-0">
        <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
          <rect width="1600" height="900" fill="#0c0818" />
          <path d="M0 720 L1600 720" stroke={HWR} strokeOpacity="0.3" strokeWidth="2" />
          <g className="js-push-loki">
            <HornedFigure x={760} y={720} s={1} fill="#0e1a10" />
          </g>
          <HornedFigure x={620} y={720} s={0.95} fill="#1a140a" />
        </svg>
        <TimeDoor open={step === 1} delay={1} className="pointer-events-none absolute left-[60cqw] top-[40cqh] h-[40cqh] w-[6cqw] mix-blend-screen" />
        <Narration color={SYLVIE} step={0} lines={[{ k: 'La separación', t: 'Una puerta a la TVA', d: 'Pelean. Se besan. Y Sylvie empuja a Loki a través de una puerta temporal que lo devuelve a la TVA, lejos de la Ciudadela.' }]} />
      </div>
      <div className="js-dark pointer-events-none absolute inset-x-[16cqw] top-[34cqh] text-center">
        <p className="invisible font-regal text-[2.2cqw] italic leading-snug text-white/85">Sylvie mata a Aquel que Permanece.</p>
        <p className="invisible mt-[3cqh] font-body text-[1.3cqw] font-light italic leading-snug" style={{ color: HWR }}>
          Antes de morir, él le dice que se verán pronto.
        </p>
      </div>
      <div className="js-chaos invisible absolute inset-0">
        <TimeFlow model={model} className="absolute inset-0 h-full w-full" particles={40} />
        <div className="absolute right-[5cqw] top-[7cqh] text-right font-mono uppercase">
          <p className="text-[0.65cqw] tracking-[0.3em] text-white/50">Ramificaciones sin control</p>
          <p className="text-[2.4cqw] leading-none tabular-nums text-[#FFD48A]">{count}</p>
        </div>
        <p className="absolute left-[5cqw] top-[7cqh] font-mono text-[0.8cqw] uppercase tracking-[0.3em] text-[#CFE0FF]">Monitor de la Sagrada Línea Temporal</p>
      </div>
      <div className="js-end pointer-events-none absolute inset-x-[10cqw] top-[30cqh] text-center">
        <p className="invisible font-display text-[5.2cqw] uppercase leading-[1] text-[#FFF1DA]" style={{ textShadow: '0 0 2.4cqw #000, 0 0 3cqw #FF8A00' }}>
          El control temporal
          <br />
          ha terminado.
        </p>
        <p className="invisible mx-auto mt-[4cqh] max-w-[60cqw] border border-[#7FC8FF]/50 bg-black/85 px-[1.4cqw] py-[1.2cqh] font-body text-[1.1cqw] leading-snug text-white/90">
          El multiverso no nace en este instante. Lo que cambia es que las ramificaciones dejan de estar sometidas al mismo sistema de control: ya nadie las poda.
        </p>
      </div>
    </div>
  )
}

/* ───────────── Escena 22 · Una TVA diferente ───────────── */

export const OTHER_TVA_STEPS = 4

export function DifferentTva({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useSteps(root, step, ({ tl, q, reached, reduced, instant }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: TVA_PAL.office, mode: 'tva', intensity: 0.3 })
      tl.fromTo(q('.js-office'), { autoAlpha: 0 }, { autoAlpha: 0.35, duration: 1 }).fromTo(q('.js-arrive'), { autoAlpha: 0, x: -30 }, { autoAlpha: 1, x: 0, duration: 0.8 }, '+=0.8')
    }
    if (reached(1)) tl.fromTo(q('.js-who'), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.25 }).fromTo(q('.js-q'), { autoAlpha: 0, scale: 1.4 }, { autoAlpha: 1, scale: 1, duration: 0.4, stagger: 0.2 })
    if (reached(2)) {
      tl.to(q('.js-who'), { autoAlpha: 0.15, duration: 0.5 })
        .fromTo(q('.js-statue'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8 })
        .to(q('.js-keepers'), { autoAlpha: 0, duration: reduced ? 0.3 : 1.6 }, '+=0.6')
        .fromTo(q('.js-new'), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: reduced ? 0.3 : 1.8 }, '<0.4')
        .add(() => !instant && audio.sfx('impact'))
    }
    if (reached(3)) {
      tl.add(() => saveSeason2())
        .to(q('.js-statue'), { autoAlpha: 0.2, duration: 0.6 })
        .fromTo(q('.js-myst > *'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.4 })
    }
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Interference k={step >= 2 ? 'statue' : 'arrive'} />
      <TvaOffice className="js-office invisible absolute inset-0 h-full w-full opacity-35" />
      <div className="js-arrive invisible absolute left-[5cqw] top-[7cqh] w-[40cqw]">
        <p className="font-mono text-[0.8cqw] uppercase tracking-[0.3em] text-[#FFB43A]">De vuelta en la TVA</p>
        <h2 className="mt-[0.5cqh] font-display text-[3cqw] uppercase leading-none text-[#FFF1DA]">Una TVA diferente</h2>
        <p className="mt-[1.4cqh] font-body text-[1.15cqw] leading-snug text-white/85">Loki cruza la puerta y corre a avisar a sus amigos de lo que acaba de pasar en la Ciudadela.</p>
      </div>
      <div className="absolute left-[5cqw] top-[40cqh] flex gap-[2cqw]">
        {[CAST.mobius, CAST.b15].map((p) => (
          <div key={p.id} className="js-who invisible relative">
            <Portrait p={p} className="h-[30cqh] w-[14cqw]" />
            <span className="js-q invisible absolute -right-[1cqw] -top-[2cqh] grid size-[4cqw] place-items-center rounded-full bg-[#E5482E] font-display text-[2.4cqw] text-black">?</span>
          </div>
        ))}
        <div className="js-who invisible w-[18cqw] self-center">
          <p className="font-display text-[1.8cqw] uppercase leading-none text-white">No lo reconocen</p>
          <p className="mt-[1cqh] font-body text-[1.05cqw] leading-snug text-white/80">Mobius y Hunter B-15 lo miran como a un desconocido. Para ellos, Loki no es nadie.</p>
        </div>
      </div>
      <div className="js-statue invisible absolute right-[6cqw] top-[12cqh] h-[72cqh] w-[34cqw]">
        <svg viewBox="0 0 400 700" className="absolute inset-0 h-full w-full" aria-hidden>
          <defs>
            <linearGradient id="stone" x1="0" x2="1">
              <stop offset="0" stopColor="#4a4038" />
              <stop offset="0.45" stopColor="#8a7c6a" />
              <stop offset="1" stopColor="#3a322c" />
            </linearGradient>
          </defs>
          <rect x="90" y="590" width="220" height="70" fill="#3a2412" stroke="#6a4a2a" strokeWidth="2" />
          <rect x="70" y="660" width="260" height="22" fill="#2a1a0c" />
          <g className="js-keepers" fill="url(#stone)" stroke="#2a1a0c" strokeWidth="2">
            {[130, 200, 270].map((x) => (
              <g key={x}>
                <path d={`M${x - 30} 590 L${x - 22} 340 Q${x} 300 ${x + 22} 340 L${x + 30} 590 Z`} />
                <circle cx={x} cy="315" r="22" />
              </g>
            ))}
          </g>
          <g className="js-new invisible" fill="url(#stone)" stroke="#2a1a0c" strokeWidth="2">
            <path d="M150 590 L162 330 Q200 300 238 330 L250 590 Z" />
            <path d="M162 340 Q200 380 238 340 L232 420 Q200 440 168 420 Z" fill="#5a4e42" />
            <circle cx="200" cy="270" r="40" />
            <path d="M180 590 L196 440 L204 440 L220 590 Z" fill="#4a4038" />
          </g>
        </svg>
        <div className="absolute inset-x-0 bottom-0 bg-black/75 px-[1cqw] py-[1cqh]">
          <p className="font-mono text-[0.7cqw] uppercase tracking-[0.25em] text-[#FFB43A]">La estatua del vestíbulo</p>
          <p className="mt-[0.4cqh] font-body text-[1cqw] leading-snug text-white/85">Donde antes estaban los Guardianes del Tiempo, ahora hay una estatua de una variante de Aquel que Permanece.</p>
          <p className="mt-[0.4cqh] font-body text-[0.8cqw] italic text-white/45">Silueta ilustrativa: no reproduce el diseño de la serie.</p>
        </div>
      </div>
      <div className="js-myst pointer-events-none absolute left-[5cqw] top-[38cqh] w-[46cqw]">
        <p className="invisible font-display text-[3.4cqw] uppercase leading-none text-[#FFF1DA]">¿Qué le ha pasado a Loki?</p>
        <div className="invisible mt-[2cqh] flex flex-wrap gap-[0.8cqw]">
          {['¿Es otra TVA?', '¿Ha cambiado la historia?', '¿Ha llegado a otro momento?'].map((t) => (
            <span key={t} className="border border-[#FFB43A]/50 bg-black/70 px-[1cqw] py-[0.8cqh] font-mono text-[0.85cqw] uppercase tracking-[0.15em] text-[#FFD48A]">
              {t}
            </span>
          ))}
        </div>
        <p className="invisible mt-[2cqh] font-body text-[1.15cqw] leading-snug text-white/85">La temporada 1 termina aquí, con el misterio abierto. La temporada 2 explicará qué ocurrió. Expediente guardado para más adelante.</p>
      </div>
    </div>
  )
}

/* ───────────── Escena 23 · Examen de agente temporal ───────────── */

const EXAM: Activity[] = [
  {
    kind: 'assign',
    title: '¿Universo o línea temporal?',
    help: 'Toca cada frase para elegir.',
    options: ['Universo', 'Línea temporal'],
    items: [
      { id: 'a', label: 'Una realidad completa, con su propio espacio y habitantes', answer: 'Universo' },
      { id: 'b', label: 'El camino que siguen los acontecimientos a lo largo del tiempo', answer: 'Línea temporal' },
      { id: 'c', label: 'Puede ramificarse cuando algo cambia', answer: 'Línea temporal' },
      { id: 'd', label: 'Puede tener su propia versión de Fio', answer: 'Universo' },
    ],
    why: 'Un universo es una realidad completa. Una línea temporal es la secuencia de acontecimientos en el tiempo, y puede ramificarse.',
  },
  { kind: 'mc', title: '¿Qué es una variante?', options: ['Un clon creado en un laboratorio', 'Otra versión de una misma persona, nacida en otra línea o rama', 'Un agente de la TVA', 'Un robot de los Guardianes del Tiempo'], answer: 1, why: 'Una variante es otra versión de la misma persona. No tiene por qué parecerse físicamente: Sylvie o Alligator Loki son variantes de Loki.' },
  {
    kind: 'assign',
    title: '¿Es un acontecimiento Nexus?',
    help: 'Toca cada situación para elegir.',
    options: ['Nexus', 'No es Nexus'],
    items: [
      { id: 'a', label: 'Loki escapa con el Teseracto en 2012', answer: 'Nexus' },
      { id: 'b', label: 'Alguien elige té en lugar de café', answer: 'No es Nexus' },
      { id: 'c', label: 'Una inventora cambia el mundo con su máquina', answer: 'Nexus' },
      { id: 'd', label: 'Un cambio pequeño justo antes de un apocalipsis', answer: 'No es Nexus' },
    ],
    why: 'Un Nexus crea una rama que se separa de la línea prevista. Las decisiones mínimas, o los cambios dentro de un apocalipsis, no alteran el resultado general.',
  },
  {
    kind: 'order',
    title: 'Simula una ramificación',
    items: [
      { id: 'a', label: 'Ocurre algo diferente a lo previsto' },
      { id: 'b', label: 'Nace una rama que se separa' },
      { id: 'c', label: 'La TVA detecta una alerta Nexus' },
      { id: 'd', label: 'Llegan agentes por una puerta naranja' },
      { id: 'e', label: 'La rama se poda' },
    ],
    shuffled: ['c', 'e', 'a', 'd', 'b'],
    why: 'Desviación → rama nueva → alerta Nexus → llegan los agentes → poda. Así lo vimos con el Loki de 2012 y en el simulador.',
  },
  { kind: 'mc', title: '¿Cuál era el propósito de la TVA según su versión oficial?', options: ['Conquistar otros universos', 'Proteger la Sagrada Línea Temporal', 'Coleccionar Gemas del Infinito', 'Entrenar a los Avengers'], answer: 1, why: 'Según el vídeo de orientación, la TVA protege la Sagrada Línea Temporal que habrían creado los Guardianes del Tiempo.' },
  { kind: 'mc', title: '¿Qué ocurre durante una poda?', options: ['La variante viaja al pasado', 'La rama y lo que contiene se elimina; lo podado puede acabar en el Vacío', 'La variante se convierte en agente', 'No pasa nada: es solo un informe'], answer: 1, why: 'La rama desaparece de la línea vigilada. Loki descubrió que podar no destruye: envía al Vacío, al final del tiempo.' },
  { kind: 'mc', title: '¿Quién o qué es Alioth?', options: ['Un agente de la TVA', 'Una variante de Loki', 'Una entidad del Vacío que consume materia y energía', 'La nave de Aquel que Permanece'], answer: 2, why: 'Alioth es la tormenta viva del Vacío. Classic Loki lo distrae y Loki y Sylvie lo encantan juntos.' },
  { kind: 'mc', title: '¿Quién es Aquel que Permanece?', options: ['El jefe de Mobius', 'Quien creó la TVA y controla el tiempo desde la Ciudadela', 'Un Guardián del Tiempo', 'Una variante de Thor'], answer: 1, why: 'Vive en la Ciudadela al Final del Tiempo, creó la TVA y, según su relato, terminó la guerra multiversal usando a Alioth.' },
  {
    kind: 'assign',
    title: 'Versión oficial o verdad descubierta',
    help: 'Toca cada frase para elegir.',
    options: ['Versión oficial', 'Verdad'],
    items: [
      { id: 'a', label: 'Los Guardianes del Tiempo crearon la TVA', answer: 'Versión oficial' },
      { id: 'b', label: 'Los Guardianes del Tiempo son androides', answer: 'Verdad' },
      { id: 'c', label: 'Los agentes son variantes sin recuerdos', answer: 'Verdad' },
      { id: 'd', label: 'Aquel que Permanece controla todo en secreto', answer: 'Verdad' },
      { id: 'e', label: 'Las variantes son siempre amenazas', answer: 'Versión oficial' },
    ],
    why: 'La versión oficial hablaba de Guardianes del Tiempo y variantes peligrosas. La verdad: androides, agentes que son variantes y Aquel que Permanece detrás de todo.',
  },
  { kind: 'mc', title: '¿Qué consecuencia tiene la decisión de Sylvie?', options: ['Nace el multiverso por primera vez', 'Las ramificaciones dejan de estar sometidas al mismo control', 'La TVA desaparece para siempre', 'Loki se convierte en rey'], answer: 1, why: 'El multiverso no nace en ese momento: lo que termina es el control que podaba las ramas. A partir de ahí, crecen libremente.' },
]

export function TvaExam(props: SceneComponentProps) {
  const file = useStore(tvaFile)
  const [cert, setCert] = useState(false)
  const [res, setRes] = useState<{ score: number; max: number; at: number } | null>(null)
  const done = (score: number, max: number) => {
    const at = Date.now()
    tvaFile.set({ certifiedAt: at, examScore: { score, max } })
    unlockAchievement('agente-temporal', { replay: true })
    setRes({ score, max, at })
    window.setTimeout(() => setCert(true), 900)
  }
  useEffect(() => {
    if (!cert) return
    gsap.fromTo('.js-cert', { autoAlpha: 0, scale: 0.94, rotation: -1 }, { autoAlpha: 1, scale: 1, rotation: 0, duration: 0.8, ease: 'back.out(1.4)' })
  }, [cert])
  const r = res ?? file.examScore
  return (
    <div className="relative h-full w-full overflow-hidden">
      <Evaluation {...props} activities={EXAM} scoreId="c08-tva" kicker="Examen de agente temporal" accent={TVA.amber} verdicts={['Perfecto. Acceso multiversal autorizado.', 'Muy bien. La TVA estaría orgullosa… o preocupada.', 'Lo importante es entenderlo: repasa abajo lo que faltó.']} onDone={done} />
      {res && !cert && (
        <button type="button" onClick={(e) => (setCert(true), e.currentTarget.blur())} className="absolute bottom-[11cqh] left-[6cqw] border-2 border-[#FFB43A] bg-[#1a0f04] px-[1.2cqw] py-[0.8cqh] font-mono text-[0.8cqw] uppercase tracking-[0.25em] text-[#FFD48A] hover:bg-[#3a2412]">
          ◆ Ver certificado
        </button>
      )}
      {cert && r && (
        <div className="absolute inset-0 z-20 grid place-items-center bg-black/80">
          <div className="js-cert invisible relative w-[62cqw] border-[0.4cqw] border-double border-[#B8620F] px-[4cqw] py-[4cqh] text-center" style={{ background: 'radial-gradient(ellipse at 50% 30%, #F3E3C3, #DCC394 70%, #C9A86E)' }}>
            <TvaEmblem className="mx-auto size-[7cqw] opacity-80 [&_*]:stroke-[#7a3a0a]" />
            <p className="mt-[1.4cqh] font-mono text-[0.85cqw] uppercase tracking-[0.5em] text-[#7a3a0a]">Autoridad de Variación Temporal</p>
            <p className="mt-[0.6cqh] font-mono text-[0.7cqw] uppercase tracking-[0.35em] text-[#7a3a0a]/70">Departamento de Variaciones Temporales · certificado de formación</p>
            <p className="mt-[3cqh] font-display text-[7cqw] leading-none tracking-[0.12em] text-[#2a1a0c]">FIO</p>
            <p className="mt-[1.4cqh] font-display text-[1.8cqw] uppercase tracking-[0.1em] text-[#B8620F]">Agente temporal certificada</p>
            <p className="mt-[2cqh] inline-block border-y-2 border-[#7a3a0a] px-[2cqw] py-[0.6cqh] font-mono text-[1.1cqw] uppercase tracking-[0.35em] text-[#2a1a0c]">Acceso multiversal autorizado</p>
            <div className="mt-[3cqh] grid grid-cols-3 gap-[2cqw] font-mono text-[0.75cqw] uppercase tracking-[0.15em] text-[#3a2412]">
              <div>
                <p className="text-[#7a3a0a]/70">Resultado</p>
                <p className="mt-[0.3cqh] text-[1.3cqw]">
                  {r.score} / {r.max}
                </p>
              </div>
              <div>
                <p className="text-[#7a3a0a]/70">Fecha</p>
                <p className="mt-[0.3cqh] text-[1cqw]">{fmtDate(res?.at ?? file.certifiedAt ?? 0)}</p>
              </div>
              <div>
                <p className="text-[#7a3a0a]/70">Decisión en la Ciudadela</p>
                <p className="mt-[0.3cqh] text-[1cqw]">{file.decision === 'A' ? 'Opción A · liberar' : file.decision === 'B' ? 'Opción B · administrar' : 'Sin registrar'}</p>
              </div>
            </div>
            <div className="absolute left-[3cqw] top-[4cqh]">
              <TvaStamp color="#B3261E" rotate={-14} className="text-[1.2cqw]">
                Aprobado por la TVA
              </TvaStamp>
            </div>
            <button type="button" onClick={(e) => (setCert(false), e.currentTarget.blur())} className="absolute right-[1.4cqw] top-[1.2cqh] font-mono text-[0.75cqw] uppercase tracking-[0.2em] text-[#7a3a0a] hover:text-black">
              Cerrar ✕
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

/* ───────────── Escena 24 · El multiverso ya no está bajo control ───────────── */

interface Orb {
  x: number
  y: number
  z: number
  c: number
  portal: boolean
  ph: number
}

const ORB_RGB = ['255,180,58', '127,200,255', '185,138,242', '155,227,138', '255,138,106', '232,232,232']

function RealityField({ speed }: { speed: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const st = useRef<{ orbs: Orb[]; glows: HTMLCanvasElement[] }>({ orbs: [], glows: [] })
  useCanvasLoop(canvasRef, (ctx, w, h, dt, time) => {
    const s = st.current
    if (!s.glows.length) {
      s.glows = ORB_RGB.map((c) => makeGlow(c, 96, 0.95))
      const n = prefersReducedMotion() ? 40 : 90
      for (let i = 0; i < n; i++) s.orbs.push({ x: (Math.random() - 0.5) * 2.4, y: (Math.random() - 0.5) * 1.4, z: Math.random() * 3 + 0.2, c: i % ORB_RGB.length, portal: i % 7 === 0, ph: Math.random() * 6 })
    }
    ctx.clearRect(0, 0, w, h)
    const f = Math.min(w, h) * 0.9
    s.orbs.sort((a, b) => b.z - a.z)
    ctx.globalCompositeOperation = 'lighter'
    for (const o of s.orbs) {
      o.z -= dt * 0.12 * speed
      if (o.z < 0.15) {
        o.z = 3.2
        o.x = (Math.random() - 0.5) * 2.4
        o.y = (Math.random() - 0.5) * 1.4
      }
      const px = w / 2 + (o.x / o.z) * f * 0.5
      const py = h / 2 + (o.y / o.z) * f * 0.5
      const r = Math.min(90, 26 / o.z)
      const a = Math.min(1, (3.2 - o.z) / 1.2) * Math.min(1, o.z * 2)
      ctx.globalAlpha = a
      ctx.drawImage(s.glows[o.c], px - r * 1.6, py - r * 1.6, r * 3.2, r * 3.2)
      if (o.portal) {
        ctx.strokeStyle = `rgba(255,122,26,${0.7 * a})`
        ctx.lineWidth = Math.max(1, 3 / o.z)
        ctx.beginPath()
        ctx.ellipse(px, py, r * 1.9, r * 0.6, Math.sin(time * 0.3 + o.ph) * 0.6, 0, Math.PI * 2)
        ctx.stroke()
      }
    }
    ctx.globalAlpha = 1
    ctx.globalCompositeOperation = 'source-over'
  })
  return <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 h-full w-full" />
}

const QUESTIONS = ['¿Qué ocurre cuando personas de diferentes universos se encuentran?', '¿Qué sucede cuando alguien intenta alterar otra realidad?', '¿Pueden dos universos destruirse entre sí?']
export const OUT_STEPS = QUESTIONS.length + 2

export function OutOfControl({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useSteps(
    root,
    step,
    ({ tl, q, reached }) => {
      if (reached(0)) {
        deferAtmosphere({ palette: TVA_PAL.multiverse, mode: 'cosmic', intensity: 0.35 })
        tl.fromTo(q('.js-field'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 2 }).fromTo(q('.js-t0 > *'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.5 }, '-=1')
      }
      for (let i = 0; i < QUESTIONS.length; i++)
        if (reached(i + 1)) {
          if (i === 0) tl.to(q('.js-t0'), { autoAlpha: 0, duration: 0.6 })
          tl.fromTo(q(`[data-q="${i}"]`), { autoAlpha: 0, y: 20, filter: 'blur(6px)' }, { autoAlpha: 1, y: 0, filter: 'blur(0px)', duration: 1.2 })
          if (i > 0) tl.to(q(`[data-q="${i - 1}"]`), { autoAlpha: 0.35, duration: 0.6 }, '<')
        }
      if (reached(QUESTIONS.length + 1)) {
        tl.to(q('.js-qs'), { autoAlpha: 0, duration: 0.8 })
          .add(() => setAtmosphere({ palette: TVA_PAL.office, mode: 'tva', intensity: 0.25 }))
          .fromTo(q('.js-next > *'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.5 })
      }
    },
    { delay: 0.6 },
  )
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <div className="js-field invisible absolute inset-0">
        <RealityField speed={step >= QUESTIONS.length + 1 ? 0.4 : 1} />
      </div>
      <div className="js-t0 pointer-events-none absolute inset-x-[12cqw] top-[34cqh] text-center">
        <p className="invisible font-mono text-[0.9cqw] uppercase tracking-[0.5em] text-[#7FC8FF]">Sin nadie que las pode</p>
        <p className="invisible mt-[2cqh] font-display text-[4.6cqw] uppercase leading-none text-white" style={{ textShadow: '0 0 2cqw #000' }}>
          El multiverso ya no está bajo control
        </p>
      </div>
      <div className="js-qs pointer-events-none absolute inset-x-[10cqw] top-[24cqh] space-y-[5cqh] text-center">
        {QUESTIONS.map((t, i) => (
          <p key={t} data-q={i} className="invisible font-display text-[2.6cqw] uppercase leading-tight text-[#FFF1DA]" style={{ textShadow: '0 0 1.6cqw #000, 0 0 2cqw #FF8A0066' }}>
            {t}
          </p>
        ))}
      </div>
      <div className="js-next pointer-events-none absolute inset-x-0 top-[28cqh] text-center">
        <p className="invisible font-mono text-[1cqw] uppercase tracking-[0.6em] text-[#FFB43A]">A continuación</p>
        <p className="invisible mt-[2cqh] font-display text-[2.4cqw] uppercase leading-none text-white/70">Capítulo 09</p>
        <p className="invisible mt-[1cqh] font-display text-[5.4cqw] uppercase leading-none text-white" style={{ textShadow: '0 0 2.4cqw #FF8A00' }}>
          Las primeras consecuencias
        </p>
        <div className="invisible mt-[3cqh] flex justify-center gap-[1.2cqw]">
          {['Spider-Man: No Way Home', 'Doctor Strange in the Multiverse of Madness'].map((t) => (
            <span key={t} className="border border-white/25 bg-black/60 px-[1cqw] py-[0.6cqh] font-mono text-[0.8cqw] uppercase tracking-[0.15em] text-white/75">
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
