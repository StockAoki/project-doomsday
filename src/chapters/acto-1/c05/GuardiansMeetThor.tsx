import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { useRef, useState } from 'react'
import { EASE } from '../../../animations/presets'
import { audio } from '../../../engine/audio'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { Corners } from '../../../scenes/kit/Kit'
import { usePrevStep } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'

/* ═══════════════════════════════════════════════════════════════
   Escena 5 · Los Guardianes encuentran a Thor
   Mapa estelar animado. Las naves trazan su ruta:
   Grupo 1 (Thor, Rocket, Groot) → Nidavellir
   Grupo 2 (Star-Lord, Gamora, Drax, Mantis) → Knowhere
   Clic en un grupo: la cámara se acerca a su ruta.
   ═══════════════════════════════════════════════════════════════ */

export const GUARDIANS_STEPS = 5

const ORIGIN = [760, 560]
const NIDAVELLIR = [250, 250]
const KNOWHERE = [1300, 260]
const ROUTE_1 = `M${ORIGIN[0]} ${ORIGIN[1]} Q 420 560 ${NIDAVELLIR[0]} ${NIDAVELLIR[1]}`
const ROUTE_2 = `M${ORIGIN[0]} ${ORIGIN[1]} Q 1120 560 ${KNOWHERE[0]} ${KNOWHERE[1]}`

const TEXT = [
  { t: 'Una llamada de auxilio', d: 'Los Guardianes siguen una señal de socorro y Thor acaba estrellado contra el parabrisas de su nave.' },
  { t: 'Mantis', d: 'La nueva Guardiana: puede sentir y calmar las emociones de los demás con solo tocarlos.' },
  { t: 'Grupo 1 · Nidavellir', d: 'Thor necesita un arma capaz de matar a Thanos. Se va con Rocket y Groot a la forja de los enanos.' },
  { t: 'Grupo 2 · Knowhere', d: 'Star-Lord, Gamora, Drax y Mantis van a Knowhere para impedir que Thanos consiga la Gema de la Realidad.' },
  { t: 'Una promesa', d: 'Gamora guarda un secreto que Thanos busca. Le pide a Quill: "Si me atrapa, mátame". Él promete.' },
]

const GROUPS = [
  { id: 1, title: 'Grupo 1 → Nidavellir', who: ['Thor', 'Rocket', 'Groot'], color: '#9FD3FF', box: '120 120 760 520' },
  { id: 2, title: 'Grupo 2 → Knowhere', who: ['Star-Lord', 'Gamora', 'Drax', 'Mantis'], color: '#E0703A', box: '700 120 760 520' },
]

export function GuardiansMeetThor({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const prevRef = usePrevStep()
  const [focus, setFocus] = useState(0)
  const s = Math.min(Math.max(step, 0), GUARDIANS_STEPS - 1)

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const reduced = prefersReducedMotion()
      const from = prevRef.current
      prevRef.current = step
      const reached = (n: number) => from < n && step >= n
      const tl = gsap.timeline({ defaults: { ease: EASE.cine }, delay: from < 0 ? 0.4 : 0 })
      if (reached(0)) {
        tl.fromTo(q('.js-place'), { autoAlpha: 0, scale: 0.6 }, { autoAlpha: 1, scale: 1, duration: 0.9, stagger: 0.2, transformOrigin: '50% 50%' })
          .fromTo(q('.js-milano'), { autoAlpha: 0, x: -200 }, { autoAlpha: 1, x: 0, duration: 1.4 }, '<0.2')
          .fromTo(q('.js-thor'), { autoAlpha: 0, scale: 0 }, { autoAlpha: 1, scale: 1, duration: 0.4, ease: 'back.out(3)' })
          .add(() => audio.sfx('impact'), '<')
      }
      if (reached(2)) {
        tl.fromTo(q('.js-route-1'), { strokeDashoffset: 1200 }, { strokeDashoffset: 0, duration: reduced ? 0.4 : 2.2, ease: 'power2.inOut' })
          .fromTo(q('.js-pod'), { x: ORIGIN[0], y: ORIGIN[1], autoAlpha: 1 }, { keyframes: [{ x: 560, y: 520, duration: 1 }, { x: 380, y: 420, duration: 0.8 }, { x: NIDAVELLIR[0] + 30, y: NIDAVELLIR[1] + 40, duration: 0.8 }], ease: 'power1.inOut' }, '<')
          .add(() => audio.sfx('whoosh'), '<')
      }
      if (reached(3)) {
        tl.fromTo(q('.js-route-2'), { strokeDashoffset: 1200 }, { strokeDashoffset: 0, duration: reduced ? 0.4 : 2.2, ease: 'power2.inOut' })
          .to(q('.js-milano'), { keyframes: [{ x: 220, y: -20, duration: 1 }, { x: 420, y: -160, duration: 0.8 }, { x: 510, y: -270, duration: 0.8 }], ease: 'power1.inOut' }, '<')
          .to(q('.js-thor'), { autoAlpha: 0, duration: 0.3 }, '<')
          .add(() => audio.sfx('whoosh'), '<')
      }
      if (reached(4)) tl.fromTo(q('.js-promise'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.2 })
      if (from < 0 && step > 0) tl.progress(1)
      gsap.fromTo(q('.js-text'), { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.8, ease: EASE.cine, delay: from < 0 ? 0.6 : 0.1 })
    },
    { scope: root, dependencies: [step] },
  )

  useGSAP(
    () => {
      const box = focus === 0 ? '0 0 1600 900' : GROUPS[focus - 1].box
      gsap.to('.js-map', { attr: { viewBox: box }, duration: 1.4, ease: 'power3.inOut' })
    },
    { scope: root, dependencies: [focus] },
  )

  const tx = TEXT[s]

  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="js-map absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <radialGradient id="c05-star">
            <stop offset="0" stopColor="#fff6c8" />
            <stop offset="1" stopColor="#ff8a1f" stopOpacity="0" />
          </radialGradient>
        </defs>
        {Array.from({ length: 160 }, (_, i) => (
          <circle key={i} cx={(i * 211) % 1600} cy={(i * 137) % 900} r={(i % 3) * 0.6 + 0.6} fill="#dfe6ff" opacity={0.25 + (i % 5) * 0.1} />
        ))}
        <path className="js-route-1" d={ROUTE_1} fill="none" stroke="#9FD3FF" strokeWidth="3" strokeDasharray="1200" strokeDashoffset={s >= 2 ? 0 : 1200} opacity={focus === 2 ? 0.2 : 0.9} />
        <path className="js-route-2" d={ROUTE_2} fill="none" stroke="#E0703A" strokeWidth="3" strokeDasharray="1200" strokeDashoffset={s >= 3 ? 0 : 1200} opacity={focus === 1 ? 0.2 : 0.9} />
        {/* Nidavellir: anillo alrededor de una estrella moribunda */}
        <g className="js-place">
          <circle cx={NIDAVELLIR[0]} cy={NIDAVELLIR[1]} r="60" fill="url(#c05-star)" opacity="0.5" />
          <ellipse cx={NIDAVELLIR[0]} cy={NIDAVELLIR[1]} rx="110" ry="36" fill="none" stroke="#8a8f99" strokeWidth="10" opacity="0.7" />
          <text x={NIDAVELLIR[0]} y={NIDAVELLIR[1] + 90} textAnchor="middle" fill="#9FD3FF" fontSize="26" letterSpacing="6" className="font-hud">
            NIDAVELLIR
          </text>
        </g>
        {/* Knowhere */}
        <g className="js-place">
          <path d={`M${KNOWHERE[0] - 70} ${KNOWHERE[1]} Q${KNOWHERE[0] - 60} ${KNOWHERE[1] - 70} ${KNOWHERE[0]} ${KNOWHERE[1] - 72} Q${KNOWHERE[0] + 70} ${KNOWHERE[1] - 66} ${KNOWHERE[0] + 72} ${KNOWHERE[1]} Q${KNOWHERE[0] + 60} ${KNOWHERE[1] + 50} ${KNOWHERE[0] + 30} ${KNOWHERE[1] + 60} L${KNOWHERE[0] - 30} ${KNOWHERE[1] + 60} Q${KNOWHERE[0] - 64} ${KNOWHERE[1] + 46} ${KNOWHERE[0] - 70} ${KNOWHERE[1]} Z`} fill="#3a2f2a" stroke="#c79a7a" strokeOpacity="0.6" />
          <text x={KNOWHERE[0]} y={KNOWHERE[1] + 100} textAnchor="middle" fill="#E0703A" fontSize="26" letterSpacing="6" className="font-hud">
            KNOWHERE
          </text>
        </g>
        {/* Naves */}
        <g className="js-milano invisible">
          <g transform={`translate(${ORIGIN[0]} ${ORIGIN[1]})`}>
            <path d="M-30 0 L20 -10 L34 0 L20 10 Z" fill="#c9c2b8" stroke="#E0703A" strokeWidth="2" />
          </g>
        </g>
        <g className="js-thor invisible">
          <circle cx={ORIGIN[0] + 40} cy={ORIGIN[1] - 6} r="9" fill="#9FD3FF" />
        </g>
        <g className="js-pod invisible">
          <circle r="10" fill="#9FD3FF" stroke="#ffffff" strokeWidth="2" />
        </g>
      </svg>

      <div className="absolute left-[5cqw] top-[8cqh]">
        <p className="font-hud text-[0.85cqw] font-bold uppercase tracking-[0.45em] text-[#E0703A]">Guardianes de la Galaxia</p>
        <h2 className="mt-[0.6cqh] font-display text-[3.6cqw] uppercase leading-none text-white">Los Guardianes encuentran a Thor</h2>
      </div>

      <div className="absolute bottom-[10cqh] left-[5cqw] w-[38cqw]">
        <div key={s} className="js-text relative border-l-[0.25cqw] border-[#E0703A] bg-black/60 px-[1.6cqw] py-[1.8cqh]">
          <p className="font-display text-[1.9cqw] uppercase leading-none text-white">{tx.t}</p>
          <p className="mt-[1cqh] font-body text-[1.2cqw] font-light leading-snug text-white/85">{tx.d}</p>
        </div>
      </div>

      <div className="absolute bottom-[10cqh] right-[5cqw] flex w-[30cqw] flex-col gap-[1cqh]">
        {GROUPS.map((g) => {
          const enabled = s >= g.id + 1
          return (
            <button
              key={g.id}
              type="button"
              disabled={!enabled}
              onClick={(e) => {
                setFocus((f) => (f === g.id ? 0 : g.id))
                audio.sfx('select')
                e.currentTarget.blur()
              }}
              className="relative border bg-black/60 px-[1.2cqw] py-[1.2cqh] text-left transition-colors enabled:hover:bg-white/10 disabled:opacity-25"
              style={{ borderColor: focus === g.id ? g.color : `${g.color}55` }}
            >
              <p className="font-hud text-[0.8cqw] font-bold uppercase tracking-[0.3em]" style={{ color: g.color }}>
                {g.title}
              </p>
              <p className="mt-[0.4cqh] font-body text-[1.1cqw] text-white/85">{g.who.join(' · ')}</p>
              <Corners size="0.6cqw" className="border-white/30" />
            </button>
          )
        })}
        <p className="font-hud text-[0.7cqw] font-bold uppercase tracking-[0.3em] text-white/40">Clic en un grupo para seguir su ruta</p>
      </div>

      <p className="js-promise invisible pointer-events-none absolute inset-x-0 top-[22cqh] text-center font-regal text-[2cqw] italic text-[#4FD18B]" style={{ textShadow: '0 0 1.4cqw rgb(0 0 0)' }}>
        «Si me atrapa… mátame.»
      </p>
    </div>
  )
}
