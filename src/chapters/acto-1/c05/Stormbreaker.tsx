import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { useRef, useState } from 'react'
import { setAtmosphere } from '../../../engine/atmosphere'
import { audio } from '../../../engine/audio'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { usePrevStep } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { Dossier, Frame, type Fact } from '../c04/kit04'

/* ═══════════════════════════════════════════════════════════════
   Escena 8 · La forja de Stormbreaker (Nidavellir)
   Hechos por pasos + forja interactiva en cinco etapas (botones en
   orden). En el último paso, si faltan etapas, se completan solas y
   llega la revelación: rayos, luz y Stormbreaker.
   ═══════════════════════════════════════════════════════════════ */

const FACTS: Fact[] = [
  { tag: 'Eitri', text: 'El último enano de Nidavellir: un herrero gigantesco.' },
  { tag: 'El guantelete', text: 'Thanos obligó a los enanos a forjar su Guantelete del Infinito.' },
  { tag: 'Los enanos', text: 'Después los mató a todos y destrozó las manos de Eitri. La forja quedó apagada.' },
  { tag: 'El arma', text: 'Thor necesita un arma capaz de matar a Thanos: Stormbreaker.' },
  { tag: 'El precio', text: 'Thor soporta el fuego de una estrella para reactivar la forja, y Groot convierte su brazo en el mango.', highlight: true },
]

export const FORGE_STEPS = FACTS.length + 1

const STAGES = ['Reactivar la estrella', 'Calentar el metal', 'Formar Stormbreaker', 'Completar el mango', 'Activar la energía']
const BOLTS = ['M300 40 L280 120 L300 126 L270 210', 'M120 60 L150 130 L134 136 L170 220', 'M480 70 L450 140 L468 146 L430 230']

export function Stormbreaker({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const prevRef = usePrevStep()
  const [done, setDone] = useState(0)
  const busy = useRef(false)

  const run = (n: number, instant = false) => {
    const q = gsap.utils.selector(root)
    const reduced = prefersReducedMotion() || instant
    const d = (x: number) => (reduced ? 0.01 : x)
    const tl = gsap.timeline({ onComplete: () => (busy.current = false) })
    busy.current = !instant
    if (n === 1) {
      tl.to(q('.js-iris'), { rotation: 90, svgOrigin: '300 110', duration: d(1.4), ease: 'power2.inOut' })
        .to(q('.js-iris'), { scale: 0.2, svgOrigin: '300 110', opacity: 0, duration: d(1), ease: 'power2.in' }, '<0.6')
        .fromTo(q('.js-beam'), { scaleY: 0, opacity: 0 }, { scaleY: 1, opacity: 1, svgOrigin: '300 110', duration: d(0.8) }, '<0.4')
        .add(() => !instant && (audio.sfx('thunder'), setAtmosphere({ energy: 0.6 })), '<')
    }
    if (n === 2) {
      tl.to(q('.js-metal'), { attr: { fill: '#ff7a1a' }, duration: d(1.2) }).to(q('.js-metal'), { attr: { fill: '#fff0c0' }, duration: d(1.2) }).add(() => !instant && audio.sfx('scan'), 0)
    }
    if (n === 3) {
      tl.fromTo(q('.js-head'), { y: 80, opacity: 0 }, { y: 0, opacity: 1, duration: d(1.6), ease: 'power3.out' }).to(q('.js-metal'), { opacity: 0.25, duration: d(1) }, '<').add(() => !instant && audio.sfx('impact'), '<0.8')
    }
    if (n === 4) {
      tl.fromTo(q('.js-handle'), { strokeDashoffset: 220 }, { strokeDashoffset: 0, duration: d(2), ease: 'power1.inOut' }).fromTo(q('.js-leaf'), { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, svgOrigin: '300 470', duration: d(0.6) }).add(() => !instant && audio.sfx('reveal'), 0)
    }
    if (n === 5) {
      tl.set(q('.js-bolts'), { opacity: 1 })
        .fromTo(q('.js-bolts path'), { strokeDashoffset: 300 }, { strokeDashoffset: 0, duration: d(0.35), stagger: 0.1 })
        .add(() => !instant && (audio.sfx('thunder'), audio.sfx('impact'), setAtmosphere({ energy: 1 })))
        .fromTo(q('.js-flash'), { opacity: reduced ? 0 : 0.85 }, { opacity: 0, duration: d(1.4) })
        .to(q('.js-weapon'), { filter: 'drop-shadow(0 0 18px #9FD3FF) brightness(1.3)', duration: d(1) }, '<')
        .fromTo(q('.js-title'), { autoAlpha: 0, scale: 1.4 }, { autoAlpha: 1, scale: 1, duration: d(1), ease: 'power3.out' }, '<0.3')
        .add(() => !instant && gsap.delayedCall(1.5, () => setAtmosphere({ energy: 0.2 })))
    }
    setDone((x) => Math.max(x, n))
  }

  useGSAP(
    () => {
      const from = prevRef.current
      prevRef.current = step
      if (step >= FORGE_STEPS - 1 && from < FORGE_STEPS - 1) {
        const instant = from < 0
        for (let n = done + 1; n <= 5; n++) {
          if (instant) run(n, true)
          else gsap.delayedCall((n - done - 1) * 2.2, () => run(n))
        }
      }
    },
    { scope: root, dependencies: [step] },
  )

  return (
    <div className="h-full w-full">
      <Dossier color="#9FD3FF" kicker="Nidavellir · la forja de las estrellas" title="La forja de Stormbreaker" facts={FACTS} step={step}>
        <div data-at="0" data-fx="blur" className="reveal-block h-full w-full">
          <Frame color="#FF8A1F" title="Forja de Nidavellir" hint={`Etapa ${done} / 5`}>
            <div ref={root} className="absolute inset-0">
              <svg viewBox="0 0 600 560" className="absolute inset-x-0 top-[3cqh] mx-auto h-[82%]" aria-hidden>
                <defs>
                  <radialGradient id="c05-star2">
                    <stop offset="0" stopColor="#ffffff" />
                    <stop offset="0.4" stopColor="#9FD3FF" />
                    <stop offset="1" stopColor="#3D8BFF" stopOpacity="0" />
                  </radialGradient>
                  <linearGradient id="c05-beam" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#ffffff" />
                    <stop offset="1" stopColor="#9FD3FF" stopOpacity="0.1" />
                  </linearGradient>
                </defs>
                {/* Anillo de Nidavellir alrededor de la estrella */}
                <circle cx="300" cy="110" r="46" fill="url(#c05-star2)" />
                <ellipse cx="300" cy="110" rx="200" ry="40" fill="none" stroke="#5f6670" strokeWidth="14" />
                <g className="js-iris">
                  {[0, 60, 120, 180, 240, 300].map((a) => (
                    <path key={a} d="M300 110 L300 64 A46 46 0 0 1 340 87 Z" fill="#2a2f36" stroke="#5f6670" transform={`rotate(${a} 300 110)`} />
                  ))}
                </g>
                <path className="js-beam" d="M286 150 L314 150 L330 400 L270 400 Z" fill="url(#c05-beam)" opacity="0" />
                {/* Molde y metal */}
                <path d="M190 400 L410 400 L390 450 L210 450 Z" fill="#2a1d14" stroke="#5a3a24" />
                <path className="js-metal" d="M230 408 L370 408 L360 440 L240 440 Z" fill="#6a6f78" />
                {/* El arma */}
                <g className="js-weapon">
                  <g className="js-head" opacity="0">
                    <rect x="250" y="300" width="100" height="56" rx="6" fill="#b9c3cd" stroke="#e8eef4" strokeWidth="2" />
                    <path d="M350 290 Q420 328 350 366 Z" fill="#d9e2ea" stroke="#ffffff" strokeWidth="2" />
                  </g>
                  <path className="js-handle" d="M300 356 L300 520" stroke="#7a5a32" strokeWidth="14" strokeLinecap="round" strokeDasharray="220" strokeDashoffset="220" />
                  <path className="js-leaf" d="M300 470 Q320 452 336 462 Q318 476 300 470 Z" fill="#7FB55A" opacity="0" />
                </g>
                <g className="js-bolts" opacity="0" stroke="#dff4ff" strokeWidth="4" fill="none" style={{ filter: 'drop-shadow(0 0 8px #9FD3FF)' }}>
                  {BOLTS.map((b) => (
                    <path key={b} d={b} strokeDasharray="300" />
                  ))}
                </g>
              </svg>
              <p className="js-title invisible pointer-events-none absolute inset-x-0 top-[44%] text-center font-display text-[3.4cqw] uppercase text-white" style={{ textShadow: '0 0 2cqw #9FD3FF' }}>
                Stormbreaker
              </p>
              <div className="js-flash pointer-events-none absolute inset-0 bg-white opacity-0" />
              <div className="absolute inset-x-[1.2cqw] bottom-[1.4cqh] grid grid-cols-5 gap-[0.4cqw]">
                {STAGES.map((st, i) => {
                  const n = i + 1
                  const isDone = done >= n
                  const next = done === i
                  return (
                    <button
                      key={st}
                      type="button"
                      disabled={!next}
                      onClick={(e) => {
                        if (!busy.current) run(n)
                        e.currentTarget.blur()
                      }}
                      className="border px-[0.4cqw] py-[0.8cqh] text-left transition-colors enabled:hover:bg-white/10 disabled:cursor-default"
                      style={{ borderColor: isDone ? '#9FD3FF' : next ? '#FF8A1F' : 'rgb(255 255 255 / 0.12)', background: isDone ? 'rgb(159 211 255 / 0.15)' : next ? 'rgb(255 138 31 / 0.18)' : 'rgb(0 0 0 / 0.45)', opacity: !isDone && !next ? 0.45 : 1 }}
                    >
                      <span className="block font-display text-[1.1cqw] leading-none text-white">{isDone ? '✓' : n}</span>
                      <span className="block font-hud text-[0.6cqw] font-bold uppercase leading-tight tracking-[0.08em] text-white/80">{st}</span>
                    </button>
                  )
                })}
              </div>
            </div>
          </Frame>
        </div>
      </Dossier>
    </div>
  )
}
