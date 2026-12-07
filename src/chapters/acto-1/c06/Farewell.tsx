import { useEffect, useRef, useState } from 'react'
import { setAtmosphere } from '../../../engine/atmosphere'
import { audio } from '../../../engine/audio'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { GemIcon } from '../c03/GemIcon'
import { GEMS } from '../c03/gemData'
import { StarkGauntlet } from './Endgame'
import { Narration, Vitals } from './kit06'
import { useSteps } from './useSteps'

/* ═══════════════════════════════════════════════════════════════
   Escenas 19–23 del Capítulo 06: "Yo soy Iron Man", el legado de Tony,
   la última misión de Steve, el archivo de estado y las preguntas abiertas.
   ═══════════════════════════════════════════════════════════════ */

const GOLD = '#E0A42B'
const RED = '#B3261E'

/* ───────────── Escena 19 · Yo soy Iron Man ───────────── */

export const IRON_STEPS = 8

function MarkI({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 320" className={className} aria-hidden>
      <rect x="62" y="10" width="76" height="70" rx="6" fill="#5a5a5a" stroke="#8a8a8a" strokeWidth="3" />
      <rect x="78" y="34" width="44" height="8" fill="#1a1a1a" />
      <rect x="40" y="86" width="120" height="110" rx="8" fill="#4a4a4a" stroke="#7a7a7a" strokeWidth="3" />
      <circle cx="100" cy="130" r="14" fill="#9FD3FF" opacity="0.7" />
      <rect x="10" y="90" width="28" height="110" rx="6" fill="#4a4a4a" />
      <rect x="162" y="90" width="28" height="110" rx="6" fill="#4a4a4a" />
      <rect x="52" y="200" width="40" height="112" rx="6" fill="#4a4a4a" />
      <rect x="108" y="200" width="40" height="112" rx="6" fill="#4a4a4a" />
      {[100, 140, 180].map((y) => (
        <line key={y} x1="44" x2="156" y1={y} y2={y} stroke="#2a2a2a" strokeWidth="2" />
      ))}
    </svg>
  )
}

function Mark85({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 320" className={className} aria-hidden>
      <path d="M70 14 Q100 0 130 14 L134 66 Q100 82 66 66 Z" fill={RED} stroke={GOLD} strokeWidth="2" />
      <path d="M80 30 L120 30 L116 52 Q100 60 84 52 Z" fill={GOLD} />
      <rect x="82" y="38" width="14" height="4" fill="#dff4ff" />
      <rect x="104" y="38" width="14" height="4" fill="#dff4ff" />
      <path d="M44 86 Q100 74 156 86 L150 196 Q100 210 50 196 Z" fill={RED} stroke={GOLD} strokeWidth="2" />
      <circle className="js-reactor" cx="100" cy="122" r="13" fill="#dff4ff" style={{ filter: 'drop-shadow(0 0 8px #9FD3FF)' }} />
      <path d="M18 92 Q28 84 40 90 L36 196 L18 196 Z" fill={RED} />
      <path d="M182 92 Q172 84 160 90 L164 196 L182 196 Z" fill={RED} />
      <path d="M56 204 L92 204 L88 312 L60 312 Z" fill={RED} stroke={GOLD} strokeWidth="1.5" />
      <path d="M108 204 L144 204 L140 312 L112 312 Z" fill={RED} stroke={GOLD} strokeWidth="1.5" />
    </svg>
  )
}

export function IAmIronMan({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useEffect(() => audio.playClip('music/acto-1/c06-iron-man.mp3'), [])
  useSteps(
    root,
    step,
    ({ tl, q, reached, reduced, instant }) => {
      const d = (s: number) => (reduced ? Math.min(s, 0.6) : s)
      if (reached(0)) {
        deferAtmosphere({ intensity: 0.12, energy: 0, fog: 0.9 })
        tl.fromTo(q('.js-inev'), { autoAlpha: 0 }, { autoAlpha: 1, duration: d(2.4), ease: 'power1.inOut' }).fromTo(q('.js-silence'), { autoAlpha: 0 }, { autoAlpha: 1, duration: d(2) }, '+=1.4')
      }
      if (reached(1)) tl.to(q('.js-inev, .js-silence'), { autoAlpha: 0, duration: d(1.2) }).set(q('.js-hand'), { autoAlpha: 1 }).fromTo(q('.js-hand [data-hg]'), { autoAlpha: 0, scale: 0.2 }, { autoAlpha: 1, scale: 1, duration: d(0.9), stagger: d(0.3), ease: 'power2.out' }).fromTo(q('.js-hand-t'), { autoAlpha: 0 }, { autoAlpha: 1, duration: d(1.4) })
      if (reached(2)) {
        tl.to(q('.js-hand'), { autoAlpha: 0, duration: d(1) })
          .fromTo(q('.js-mk1'), { autoAlpha: 0 }, { autoAlpha: 1, duration: d(1.6) })
          .fromTo(q('.js-y1'), { autoAlpha: 0 }, { autoAlpha: 1, duration: d(1.2) }, '<0.4')
          .to(q('.js-mk1'), { autoAlpha: 0, duration: d(2.4) }, '+=1.6')
          .fromTo(q('.js-mk85'), { autoAlpha: 0 }, { autoAlpha: 1, duration: d(2.4) }, '<')
          .fromTo(q('.js-y2'), { autoAlpha: 0 }, { autoAlpha: 1, duration: d(1.2) }, '<0.8')
      }
      if (reached(3)) {
        tl.to(q('.js-y1, .js-y2'), { autoAlpha: 0, duration: d(1) })
          .fromTo(q('.js-iam'), { autoAlpha: 0 }, { autoAlpha: 1, duration: d(2.6), ease: 'power1.inOut' })
          .add(() => {
            if (!instant) audio.sfx('impact')
          }, '+=1.4')
          .fromTo(q('.js-flash'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.15 })
          .to(q('.js-flash'), { autoAlpha: 0, duration: d(3) })
      }
      if (reached(4)) {
        tl.to(q('.js-iam, .js-mk85'), { autoAlpha: 0, duration: d(1.2) })
          .fromTo(q('.js-thanos'), { autoAlpha: 1 }, { autoAlpha: 1, duration: 0.01 })
          .to(q('.js-thanos'), { autoAlpha: 0, duration: d(4), ease: 'power1.in' }, '+=0.6')
          .fromTo(q('.js-dust'), { autoAlpha: 0.9, x: 0, y: 0 }, { autoAlpha: 0, x: () => 80 + Math.random() * 260, y: () => -40 - Math.random() * 120, duration: d(4), stagger: 0.015, ease: 'power1.out' }, '<')
          .fromTo(q('.js-dust-t'), { autoAlpha: 0 }, { autoAlpha: 1, duration: d(1.6) })
      }
      if (reached(5)) tl.to(q('.js-dust-t'), { autoAlpha: 0, duration: d(1) }).fromTo(q('.js-vit'), { autoAlpha: 0 }, { autoAlpha: 1, duration: d(1.6) })
      if (reached(6)) tl.fromTo(q('.js-bye'), { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: d(1.8), stagger: d(2.4) })
      if (reached(7)) {
        tl.to(q('.js-bye'), { autoAlpha: 0.25, duration: d(1.6) })
          .to(q('.js-vit-line'), { autoAlpha: 0, duration: d(2.6) }, '<')
          .fromTo(q('.js-flat'), { autoAlpha: 0 }, { autoAlpha: 1, duration: d(2.6) }, '<')
          .to(q('.js-arc'), { opacity: 0, duration: d(4), ease: 'power1.in' })
          .add(() => setAtmosphere({ intensity: 0.04 }))
      }
    },
    { delay: 1 },
  )
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      {/* 0 · Inevitable */}
      <div className="js-inev invisible absolute inset-x-0 top-[18cqh] flex flex-col items-center">
        <StarkGauntlet gems={GEMS.map((g) => g.id)} className="h-[38cqh]" />
        <p className="mt-[3cqh] font-regal text-[2.6cqw] italic text-[#C9A2FF]">«Yo soy inevitable.»</p>
      </div>
      <p className="js-silence invisible absolute inset-x-0 top-[74cqh] text-center font-hud text-[1cqw] font-bold uppercase tracking-[0.6em] text-white/50">Chasquea… y no pasa nada</p>
      {/* 1 · Las gemas en la mano de Tony */}
      <div className="js-hand invisible absolute inset-x-0 top-[24cqh] flex flex-col items-center">
        <div className="flex gap-[1.2cqw] rounded-full border border-[#E0A42B]/30 bg-black/50 px-[2cqw] py-[2cqh]">
          {GEMS.map((g) => (
            <span key={g.id} data-hg className="invisible block size-[4.4cqw]">
              <GemIcon gem={g} className="size-full" />
            </span>
          ))}
        </div>
        <p className="js-hand-t invisible mt-[3cqh] max-w-[54cqw] text-center font-body text-[1.4cqw] font-light leading-snug text-white/85">En el forcejeo, la nanotecnología de la armadura de Tony ha pasado las seis gemas a su propia mano.</p>
      </div>
      {/* 2 · Mark I → armadura final */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative h-[60cqh] w-[22cqw]">
          <MarkI className="js-mk1 invisible absolute inset-0 h-full w-full" />
          <Mark85 className="js-mk85 invisible absolute inset-0 h-full w-full" />
        </div>
      </div>
      <p className="js-y1 invisible absolute left-[10cqw] top-[40cqh] font-display text-[3cqw] uppercase leading-none text-white/80">
        2008 — <span className="text-white/50">El comienzo.</span>
      </p>
      <p className="js-y2 invisible absolute right-[10cqw] top-[52cqh] text-right font-display text-[3cqw] uppercase leading-none text-[#FFD27A]">
        2023 — <span className="text-white">El sacrificio.</span>
      </p>
      {/* 3 · I am Iron Man */}
      <p className="js-iam invisible pointer-events-none absolute inset-x-0 top-[14cqh] text-center font-display text-[6.4cqw] uppercase leading-none text-white" style={{ textShadow: `0 0 3cqw ${GOLD}` }}>
        I am Iron Man.
      </p>
      {/* 4 · Polvo */}
      <div className="js-thanos invisible absolute left-1/2 top-[22cqh] -translate-x-1/2">
        <svg viewBox="0 0 300 400" className="h-[50cqh]" aria-hidden>
          <path d="M80 400 L92 170 Q104 110 150 108 Q196 110 208 170 L220 400 Z" fill="#3a2a50" />
          <ellipse cx="150" cy="76" rx="40" ry="46" fill="#3a2a50" />
        </svg>
        {Array.from({ length: 60 }, (_, i) => (
          <span key={i} className="js-dust absolute size-[0.4cqw] rounded-full bg-[#8a7a6a]" style={{ left: `${30 + ((i * 37) % 40)}%`, top: `${10 + ((i * 53) % 80)}%`, opacity: 0 }} />
        ))}
      </div>
      <p className="js-dust-t invisible absolute inset-x-0 bottom-[22cqh] text-center font-body text-[1.4cqw] font-light italic text-white/80">Thanos y todo su ejército se convierten en polvo.</p>
      {/* 5–7 · Constantes vitales y despedida */}
      <div className="js-vit invisible absolute left-1/2 top-[16cqh] flex w-[40cqw] -translate-x-1/2 flex-col items-center">
        <div className="relative size-[6cqw]">
          <div className="js-arc absolute inset-0 rounded-full" style={{ background: 'radial-gradient(circle, #ffffff, #9FD3FF 45%, transparent 70%)', boxShadow: '0 0 3cqw #9FD3FF' }} />
        </div>
        <p className="mt-[2cqh] font-hud text-[0.8cqw] font-bold uppercase tracking-[0.4em] text-white/55">Tony Stark · constantes vitales</p>
        <div className="relative mt-[1cqh] h-[6cqh] w-full">
          <div className="js-vit-line absolute inset-0">
            <Vitals alive color="#9FD3FF" className="h-full w-full" />
          </div>
          <div className="js-flat invisible absolute inset-0">
            <Vitals alive={false} className="h-full w-full" />
          </div>
        </div>
        <p className="mt-[1.4cqh] max-w-[40cqw] text-center font-body text-[1.1cqw] text-white/70">Ningún humano puede soportar la energía de las seis gemas.</p>
      </div>
      <div className="absolute inset-x-[10cqw] bottom-[14cqh] grid grid-cols-3 gap-[2cqw] text-center">
        {[
          { who: 'Rhodey', t: 'Se queda a su lado, en silencio.' },
          { who: 'Peter', t: '«Lo hemos conseguido, señor Stark.»' },
          { who: 'Pepper', t: '«Vamos a estar bien. Ya puedes descansar.»' },
        ].map((b) => (
          <div key={b.who} className="js-bye invisible">
            <p className="font-hud text-[0.8cqw] font-bold uppercase tracking-[0.4em] text-[#E0A42B]">{b.who}</p>
            <p className="mt-[0.8cqh] font-regal text-[1.35cqw] italic leading-snug text-white/85">{b.t}</p>
          </div>
        ))}
      </div>
      <div className="js-flash invisible pointer-events-none absolute inset-0 bg-white" />
    </div>
  )
}

/* ───────────── Escena 20 · El legado ───────────── */

export const LEGACY_STEPS = 4

const MILESTONES = [
  { y: '2008', t: 'La primera armadura', c: 'Capítulo 01' },
  { y: '2012', t: 'Nacen los Avengers', c: 'Capítulo 02' },
  { y: '2012', t: 'La batalla de Nueva York', c: 'Capítulo 02' },
  { y: '2015', t: 'Ultrón', c: 'Capítulo 04' },
  { y: '2016', t: 'Civil War', c: 'Capítulo 04' },
  { y: '2018', t: 'Infinity War', c: 'Capítulo 05' },
  { y: '2023', t: 'Endgame', c: 'Capítulo 06' },
]

export function Legacy({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useSteps(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) tl.fromTo(q('.js-axis'), { scaleX: 0 }, { scaleX: 1, duration: reduced ? 0.3 : 1.6, transformOrigin: 'left center' }).fromTo(q('.js-ms'), { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.28 }, '<0.3')
    if (reached(1)) {
      tl.to(q('.js-line'), { autoAlpha: 0.15, duration: 0.8 })
        .fromTo(q('.js-reactor'), { autoAlpha: 0, scale: 0.6 }, { autoAlpha: 1, scale: 1, duration: 1.4 })
        .fromTo(q('.js-core'), { opacity: 0 }, { opacity: 1, duration: reduced ? 0.3 : 2.4, ease: 'power1.inOut' })
        .fromTo(q('.js-proof'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.6 }, '-=1')
    }
    if (reached(2)) tl.to(q('.js-reactor, .js-proof'), { autoAlpha: 0, duration: 0.8 }).fromTo(q('.js-funeral'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 2 }).fromTo(q('.js-wreath'), { x: 0 }, { x: 140, duration: 12, ease: 'none' }, '<')
    if (reached(3)) tl.fromTo(q('.js-3000'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 2 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <div className="js-line absolute inset-x-[6cqw] top-[16cqh]">
        <p className="font-hud text-[0.85cqw] font-bold uppercase tracking-[0.45em] text-[#E0A42B]">Tony Stark · 2008 – 2023</p>
        <div className="relative mt-[6cqh]">
          <div className="js-axis h-[0.3cqh] w-full" style={{ background: `linear-gradient(90deg, ${RED}, ${GOLD})` }} />
          <div className="absolute inset-x-0 top-0 flex justify-between">
            {MILESTONES.map((m, i) => (
              <div key={m.t} className="js-ms invisible relative flex w-[11cqw] -translate-y-1/2 flex-col items-center text-center" style={{ marginTop: i % 2 ? '7cqh' : '-7cqh' }}>
                <span className="size-[1cqw] rounded-full border-2 border-[#E0A42B] bg-black" />
                <p className="mt-[0.6cqh] font-display text-[1.6cqw] leading-none text-white">{m.y}</p>
                <p className="mt-[0.4cqh] font-body text-[0.95cqw] leading-tight text-white/80">{m.t}</p>
                <p className="mt-[0.2cqh] font-hud text-[0.6cqw] font-bold uppercase tracking-[0.2em] text-white/40">{m.c}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="js-reactor invisible absolute left-1/2 top-[18cqh] size-[22cqw] -translate-x-1/2">
        <svg viewBox="0 0 200 200" className="h-full w-full" aria-hidden>
          <circle cx="100" cy="100" r="92" fill="#1a1a1a" stroke="#6a6a6a" strokeWidth="6" />
          {Array.from({ length: 10 }, (_, i) => (
            <rect key={i} x="94" y="18" width="12" height="30" fill="#4a4a4a" transform={`rotate(${i * 36} 100 100)`} />
          ))}
          <circle className="js-core" cx="100" cy="100" r="44" fill="#dff4ff" style={{ filter: 'drop-shadow(0 0 18px #9FD3FF)' }} />
          <circle cx="100" cy="100" r="62" fill="none" stroke="#9FD3FF" strokeWidth="3" opacity="0.6" />
        </svg>
      </div>
      <div className="js-proof invisible absolute inset-x-0 top-[66cqh] text-center">
        <p className="font-display text-[2.6cqw] uppercase tracking-[0.08em] text-white">Proof that Tony Stark has a heart.</p>
        <p className="mt-[0.8cqh] font-body text-[1.1cqw] italic text-white/60">"Prueba de que Tony Stark tiene corazón": lo grabó Pepper en su primer reactor (2008).</p>
      </div>
      <div className="js-funeral invisible absolute inset-0">
        <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
          <rect width="1600" height="900" fill="#1c2a30" />
          <rect y="560" width="1600" height="340" fill="#243a44" />
          <path d="M0 560 Q400 520 800 560 T1600 560" fill="none" stroke="#3a5a66" strokeWidth="3" />
          <g className="js-wreath">
            <circle cx="700" cy="640" r="36" fill="none" stroke="#4a7a3a" strokeWidth="14" />
            <circle cx="700" cy="640" r="12" fill="#dff4ff" style={{ filter: 'drop-shadow(0 0 10px #9FD3FF)' }} />
          </g>
          {Array.from({ length: 16 }, (_, i) => (
            <g key={i} fill="#0e1418">
              <rect x={240 + i * 72} y={460 - (i % 3) * 6} width="34" height="100" rx="6" />
              <circle cx={257 + i * 72} cy={446 - (i % 3) * 6} r="14" />
            </g>
          ))}
        </svg>
      </div>
      <div className="js-3000 invisible absolute inset-x-0 top-[12cqh] text-center">
        <p className="font-regal text-[3cqw] italic text-white" style={{ textShadow: '0 0 1.6cqw rgb(0 0 0)' }}>
          «Te quiero tres mil.»
        </p>
        <p className="mt-[1cqh] font-body text-[1.15cqw] text-white/75">El mensaje que Tony grabó para Morgan antes del viaje en el tiempo, por si no volvía.</p>
      </div>
      <Narration
        color={GOLD}
        step={step}
        lines={[
          { k: 'Quince años', t: 'Su historia', d: 'Toda la Saga del Infinito empezó con él en una cueva, construyendo una armadura con chatarra.' },
          { k: 'El reactor', t: 'Su corazón', d: 'Pepper enmarcó su primer reactor con una frase. En el funeral, flota sobre el lago.' },
          { k: 'Despedida', t: 'El funeral', d: 'Todos los héroes, juntos y en silencio, junto a la casa del lago de Tony.' },
          { k: 'Legado', t: 'El hombre que empezó todo', d: 'Empezó fabricando armas. Terminó dando la vida para salvar a la mitad del universo.' },
        ]}
      />
    </div>
  )
}

/* ───────────── Escena 21 · La última misión de Steve ───────────── */

export const STEVE_STEPS = 5

export function StevesLastMission({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [count, setCount] = useState(5)
  useSteps(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) tl.fromTo(q('.js-ret'), { autoAlpha: 0, x: -14 }, { autoAlpha: 1, x: 0, duration: 0.5, stagger: 0.18 })
    if (reached(1)) {
      tl.to(q('.js-returns'), { autoAlpha: 0, duration: 0.6 })
        .fromTo(q('.js-pad'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8 })
        .add(() => setCount(5))
      for (let i = 4; i >= 0; i--) tl.add(() => setCount(i), `+=${reduced ? 0.15 : 0.9}`)
      tl.fromTo(q('.js-missing'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8 }, '+=0.6')
    }
    if (reached(2)) tl.to(q('.js-pad, .js-missing'), { autoAlpha: 0, duration: 0.6 }).fromTo(q('.js-bench'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 2 })
    if (reached(3)) tl.to(q('.js-bench'), { autoAlpha: 0.2, duration: 1 }).fromTo(q('.js-dance'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 2.4 }).to(q('.js-couple'), { rotation: 6, duration: 2.4, yoyo: true, repeat: -1, ease: 'sine.inOut', svgOrigin: '800 700' }, '<')
    if (reached(4)) tl.to(q('.js-dance'), { autoAlpha: 0, duration: 0.8 }).set(q('.js-bench'), { autoAlpha: 1 }).fromTo(q('.js-shield'), { x: 200, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 1.4 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <div className="js-returns absolute left-[6cqw] top-[14cqh] w-[40cqw]">
        <p className="font-hud text-[0.85cqw] font-bold uppercase tracking-[0.4em] text-[#4F86FF]">Devolver lo que se tomó prestado</p>
        <ul className="mt-[1.6cqh] space-y-[0.9cqh]">
          {[
            ...GEMS.map((g) => ({ k: g.id as string, gem: g, t: `Gema ${['mente', 'realidad'].includes(g.id) ? 'de la' : 'del'} ${g.name}` })),
            { k: 'mjolnir', gem: null, t: 'Mjolnir · Asgard, 2013' },
          ].map((r) => (
            <li key={r.k} className="js-ret invisible flex items-center gap-[0.8cqw] border-l-[0.2cqw] border-[#4F86FF] bg-black/50 px-[0.8cqw] py-[0.5cqh]">
              {r.gem ? <GemIcon gem={r.gem} className="size-[1.8cqw]" /> : <span className="grid size-[1.8cqw] place-items-center font-hud text-[0.8cqw] text-[#9aa3ad]">⚒</span>}
              <span className="font-body text-[1.05cqw] text-white/85">{r.t}</span>
              <span className="ml-auto font-hud text-[0.65cqw] font-bold uppercase tracking-[0.2em] text-white/40">Al momento exacto</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="js-pad invisible absolute inset-x-0 top-[18cqh] flex flex-col items-center">
        <div className="relative grid size-[18cqw] place-items-center rounded-full border-[0.3cqw] border-dashed border-[#9FD3FF]/70" style={{ animation: 'spin-slow 10s linear infinite' }} />
        <p className="absolute top-[6.5cqw] font-display text-[6cqw] leading-none text-white">{count}</p>
        <p className="mt-[2cqh] font-hud text-[0.9cqw] font-bold uppercase tracking-[0.4em] text-[#9FD3FF]">Bruce trae a Steve de vuelta en…</p>
      </div>
      <p className="js-missing invisible absolute inset-x-0 top-[62cqh] text-center font-display text-[2.6cqw] uppercase text-white/85">Steve no aparece.</p>
      <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="js-bench invisible absolute inset-0 h-full w-full" aria-hidden>
        <rect width="1600" height="900" fill="#1a2420" />
        <rect y="680" width="1600" height="220" fill="#22301e" />
        <path d="M0 640 L1600 620" stroke="#3a5a66" strokeWidth="40" opacity="0.4" />
        <rect x="980" y="620" width="260" height="16" fill="#5a4a3a" />
        <rect x="990" y="636" width="10" height="60" fill="#4a3a2a" />
        <rect x="1220" y="636" width="10" height="60" fill="#4a3a2a" />
        <g fill="#0c100e">
          <path d="M1080 620 L1084 520 Q1090 496 1110 496 Q1130 496 1134 520 L1140 620 Z" />
          <circle cx="1110" cy="476" r="18" fill="#cfcfcf" opacity="0.5" />
        </g>
        <g className="js-shield" opacity="0">
          <circle cx="760" cy="580" r="70" fill="#B3261E" />
          <circle cx="760" cy="580" r="54" fill="#dfe6ee" />
          <circle cx="760" cy="580" r="38" fill="#B3261E" />
          <circle cx="760" cy="580" r="24" fill="#2a4a9a" />
          <path d="M760 560 L766 576 L782 576 L769 586 L774 602 L760 592 L746 602 L751 586 L738 576 L754 576 Z" fill="#fff" />
        </g>
      </svg>
      <div className="js-dance invisible absolute inset-0">
        <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
          <defs>
            <radialGradient id="c06-lamp" cx="0.5" cy="0.4" r="0.6">
              <stop offset="0" stopColor="#E8B86A" stopOpacity="0.5" />
              <stop offset="1" stopColor="#1a1208" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="1600" height="900" fill="#120c06" />
          <rect width="1600" height="900" fill="url(#c06-lamp)" />
          <g className="js-couple" fill="#0a0604">
            <path d="M760 720 L766 520 Q774 488 800 488 Q808 488 812 492 L816 720 Z" />
            <circle cx="790" cy="466" r="20" />
            <path d="M800 720 L806 530 Q814 504 834 504 Q852 504 858 530 L866 720 Z" />
            <circle cx="832" cy="482" r="17" />
          </g>
        </svg>
        <div className="absolute right-[8cqw] top-[16cqh] max-w-[34cqw] text-right">
          <p className="font-hud text-[0.8cqw] font-bold uppercase tracking-[0.4em] text-[#E8B86A]">Capítulo 01 · una promesa</p>
          <p className="mt-[1cqh] font-regal text-[2cqw] italic leading-snug text-white">En 1945, antes de estrellar el avión, Steve le prometió a Peggy un baile.</p>
          <p className="mt-[1.4cqh] font-body text-[1.15cqw] text-white/75">Por fin, se lo dio.</p>
        </div>
      </div>
      <Narration
        color="#4F86FF"
        step={step}
        lines={[
          { k: 'La última misión', t: 'Devolverlo todo', d: 'Steve se ofrece a llevar cada gema, y el Mjolnir, al momento exacto del que salieron. Así no quedan realidades en peligro.' },
          { k: 'Cinco segundos', t: 'No vuelve', d: 'Debería reaparecer al instante. Pasan los cinco segundos… y Steve no está.' },
          { k: 'Junto al lago', t: 'Un anciano', d: 'Sam ve a un hombre mayor sentado en un banco. Es Steve. Ha vivido toda una vida.' },
          { k: 'Después de devolver las gemas', t: 'Se quedó con Peggy', d: 'Decidió quedarse en el pasado y vivir la vida que se perdió en el hielo.' },
          { k: 'El escudo', t: 'Para Sam', d: '"Parece de otro." — "No lo es." Steve le entrega el escudo a Sam Wilson. (Cómo encaja esto con las reglas del viaje en el tiempo sigue siendo motivo de debate entre fans y creadores.)' },
        ]}
      />
    </div>
  )
}

/* ───────────── Escena 22 · Archivo de los Avengers ───────────── */

export const ARCHIVE_STEPS = 2

type Status = { who: string; status: string; tone: 'dead' | 'retired' | 'away' | 'alive'; note: string; color: string }

const MAIN: Status[] = [
  { who: 'Iron Man', status: 'Fallecido', tone: 'dead', note: 'Dio su vida en el chasquido final. Deja a Pepper y a Morgan.', color: GOLD },
  { who: 'Black Widow', status: 'Fallecida', tone: 'dead', note: 'Se sacrificó en Vormir por la Gema del Alma.', color: '#FF5A5F' },
  { who: 'Capitán América', status: 'Retirado', tone: 'retired', note: 'Vivió su vida con Peggy. Entregó el escudo a Sam.', color: '#4F86FF' },
  { who: 'Thor', status: 'Parte con los Guardianes', tone: 'away', note: 'Deja a Valkyrie como reina de Nuevo Asgard y se va al espacio.', color: '#9FD3FF' },
  { who: 'Hulk', status: 'Superviviente · herido', tone: 'alive', note: 'Su brazo quedó dañado por el chasquido.', color: '#7CFF4F' },
  { who: 'Hawkeye', status: 'Con su familia', tone: 'alive', note: 'Su familia volvió con el chasquido de Hulk.', color: '#B48CFF' },
]

const SECONDARY: Status[] = [
  { who: 'Falcon', status: 'Nuevo portador del escudo', tone: 'alive', note: 'Recibe el escudo de manos de Steve.', color: '#C24A3A' },
  { who: 'Spider-Man', status: 'Vuelve a clase', tone: 'alive', note: 'Ha perdido a su mentor.', color: '#E33B3B' },
  { who: 'Wanda', status: 'En duelo', tone: 'alive', note: 'Vision no ha vuelto.', color: '#E0315C' },
  { who: 'Captain Marvel', status: 'En el espacio', tone: 'away', note: 'Protege otros planetas.', color: '#F2B33D' },
  { who: 'Nebula', status: 'Con los Guardianes', tone: 'away', note: 'Su versión de 2014 murió; ella sigue con el equipo.', color: '#5A8AD4' },
  { who: 'Gamora (2014)', status: 'Paradero desconocido', tone: 'away', note: 'Llegó con Thanos de 2014 y desapareció tras la batalla.', color: '#4FD18B' },
  { who: 'Valkyrie', status: 'Reina de Nuevo Asgard', tone: 'alive', note: 'Thor le deja el trono.', color: '#E8E1D0' },
  { who: 'Black Panther', status: 'Vuelve a Wakanda', tone: 'alive', note: 'Wakanda recupera a su rey.', color: '#9B6BFF' },
]

const TONE: Record<Status['tone'], string> = { dead: '#8a8a8a', retired: '#4F86FF', away: '#F2B33D', alive: '#34D399' }

function StatusCard({ s, open, onToggle, cls }: { s: Status; open: boolean; onToggle: () => void; cls: string }) {
  return (
    <button
      type="button"
      onClick={(e) => {
        onToggle()
        audio.sfx('select')
        e.currentTarget.blur()
      }}
      className={`${cls} relative border bg-black/65 px-[1cqw] py-[1.2cqh] text-left transition-colors hover:bg-white/5`}
      style={{ borderColor: `${s.color}55`, filter: s.tone === 'dead' ? 'saturate(0.3)' : undefined }}
    >
      <p className="font-display text-[1.3cqw] uppercase leading-none text-white">{s.who}</p>
      <p className="mt-[0.6cqh] inline-block border px-[0.4cqw] font-hud text-[0.62cqw] font-bold uppercase tracking-[0.15em]" style={{ borderColor: TONE[s.tone], color: TONE[s.tone] }}>
        {s.status}
      </p>
      {open && <p className="mt-[0.8cqh] font-body text-[0.95cqw] leading-snug text-white/75">{s.note}</p>}
    </button>
  )
}

export function StatusArchive({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState<string | null>(null)
  useSteps(root, step, ({ tl, q, reached }) => {
    if (reached(0)) tl.fromTo(q('.js-main'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.15 })
    if (reached(1)) tl.fromTo(q('.js-sec'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.1 })
  })
  const toggle = (who: string) => setOpen((o) => (o === who ? null : who))
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <div className="absolute inset-x-[6cqw] top-[7cqh] flex items-end justify-between">
        <div>
          <p className="font-hud text-[0.85cqw] font-bold uppercase tracking-[0.45em] text-[#E0A42B]">Archivo de los Avengers · 2023</p>
          <h2 className="mt-[0.4cqh] font-display text-[3cqw] uppercase leading-none text-white">Estado final</h2>
        </div>
        <p className="max-w-[30cqw] text-right font-body text-[0.95cqw] text-white/55">Estado dentro de la historia. Tu progreso, tus logros y tus fichas desbloqueadas no cambian. Toca una ficha para leerla.</p>
      </div>
      <div className="absolute inset-x-[6cqw] top-[20cqh] grid grid-cols-6 gap-[1cqw]">
        {MAIN.map((s) => (
          <StatusCard key={s.who} s={s} cls="js-main invisible" open={open === s.who} onToggle={() => toggle(s.who)} />
        ))}
      </div>
      <p className={`absolute left-[6cqw] top-[44cqh] font-hud text-[0.8cqw] font-bold uppercase tracking-[0.4em] text-white/50 ${step >= 1 ? '' : 'invisible'}`}>Otros expedientes</p>
      <div className="absolute inset-x-[6cqw] top-[48cqh] grid grid-cols-4 gap-[1cqw]">
        {SECONDARY.map((s) => (
          <StatusCard key={s.who} s={s} cls="js-sec invisible" open={open === s.who} onToggle={() => toggle(s.who)} />
        ))}
      </div>
    </div>
  )
}

/* ───────────── Escena 23 · Preguntas abiertas ───────────── */

export const OPEN_STEPS = 6

const QUESTIONS = [
  { q: '¿Dónde está el Loki de 2012?', d: 'Escapó con el Teseracto en Nueva York. Nadie fue a buscarlo.' },
  { q: '¿Qué consecuencias tiene viajar en el tiempo?', d: 'Steve devolvió las gemas… pero ¿se pueden cerrar todas las ramas?' },
  { q: '¿Quién liderará a los Avengers?', d: 'Sin Tony, sin Steve, sin Natasha. Thor se ha ido.' },
  { q: '¿Qué hará Wanda sin Vision?', d: 'Ha perdido a todos. Y su poder es enorme.' },
  { q: '¿Existen otras versiones de nuestros héroes?', d: 'Hemos visto a otro Thanos, otra Nebula, otra Gamora, otro Loki…' },
]

export function OpenQuestions({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useSteps(root, step, ({ tl, q, reached }) => {
    for (let i = 0; i < QUESTIONS.length; i++) if (reached(i)) tl.fromTo(q(`[data-q="${i}"]`), { autoAlpha: 0, y: 20, rotation: i % 2 ? 1.5 : -1.5 }, { autoAlpha: 1, y: 0, rotation: i % 2 ? 0.6 : -0.6, duration: 0.8 })
    if (reached(5)) tl.fromTo(q('.js-classified'), { autoAlpha: 0, scale: 1.4 }, { autoAlpha: 1, scale: 1, duration: 0.5, ease: 'power4.out' })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <div className="absolute left-[6cqw] top-[7cqh]">
        <p className="font-hud text-[0.85cqw] font-bold uppercase tracking-[0.45em] text-[#FFB43A]">Expedientes sin cerrar</p>
        <h2 className="mt-[0.4cqh] font-display text-[3cqw] uppercase leading-none text-white">Preguntas abiertas</h2>
      </div>
      <div className="absolute inset-x-[6cqw] top-[22cqh] grid grid-cols-3 gap-[1.6cqw]">
        {QUESTIONS.map((x, i) => (
          <div key={x.q} data-q={i} className={`invisible relative border border-[#FFB43A]/40 bg-[#140d05]/85 px-[1.4cqw] py-[1.8cqh] ${i >= 3 ? 'translate-x-[50%]' : ''}`}>
            <p className="font-hud text-[0.7cqw] font-bold uppercase tracking-[0.3em] text-[#FFB43A]/70">Expediente {String(i + 1).padStart(2, '0')}</p>
            <p className="mt-[0.8cqh] font-display text-[1.6cqw] uppercase leading-tight text-white">{x.q}</p>
            <p className="mt-[1cqh] font-body text-[1.05cqw] leading-snug text-white/70">{x.d}</p>
            <p className="mt-[1.4cqh] font-hud text-[0.7cqw] font-bold uppercase tracking-[0.3em] text-white/35">Respuesta · pendiente</p>
          </div>
        ))}
      </div>
      <p className="js-classified invisible absolute bottom-[12cqh] right-[8cqw] -rotate-6 border-4 border-[#FF8A00] px-[1.4cqw] py-[0.6cqh] font-display text-[2.6cqw] uppercase tracking-[0.1em] text-[#FF8A00]">Continuará en el Acto II</p>
    </div>
  )
}
