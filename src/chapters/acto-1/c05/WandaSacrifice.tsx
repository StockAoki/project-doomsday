import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { useRef } from 'react'
import { EASE } from '../../../animations/presets'
import { setAtmosphere } from '../../../engine/atmosphere'
import { audio } from '../../../engine/audio'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { usePrevStep } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { GemIcon } from '../c03/GemIcon'
import { GEM_BY_ID } from '../c03/gemData'
import { gemsUpTo } from './cast'
import { ThanosGauntlet } from './kit05'

/* ═══════════════════════════════════════════════════════════════
   Escena 13 · El sacrificio de Wanda
   1 Wanda destruye la gema: una línea de tiempo GSAP (rayo, grietas,
     energía amarilla que se fragmenta y desaparece, Vision se apaga).
   2 Thanos usa la Gema del Tiempo: ESA MISMA línea de tiempo se
     reproduce al revés (los fragmentos vuelven, la gema se recompone).
   3 Thanos arranca la gema: Vision muere de nuevo. Guantelete 6/6.
   ═══════════════════════════════════════════════════════════════ */

export const WANDA_STEPS = 4

const MIND = GEM_BY_ID.mente
const SHARDS = Array.from({ length: 16 }, (_, i) => {
  const a = (i / 16) * Math.PI * 2
  return { dx: Math.cos(a) * (140 + (i % 3) * 60), dy: Math.sin(a) * (110 + (i % 4) * 40), r: (i * 47) % 360 }
})

const TEXT = [
  { t: 'Thanos llega', d: 'Un portal se abre en Wakanda. Thanos camina hacia Vision y nadie consigue frenarlo.' },
  { t: 'El sacrificio de Wanda', d: 'Mientras contiene a Thanos con una mano, Wanda destruye la Gema de la Mente con la otra. Vision muere en sus brazos.' },
  { t: 'La Gema del Tiempo', d: 'Thanos retrocede el tiempo. La gema se recompone. Vision vuelve a la vida… unos segundos.' },
  { t: 'La última gema', d: 'Thanos le arranca la Gema de la Mente. Vision muere de nuevo. El guantelete está completo.' },
]

export function WandaSacrifice({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const prevRef = usePrevStep()
  const destroyRef = useRef<gsap.core.Timeline | null>(null)

  // La destrucción, construida una sola vez (pausada)
  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const tl = gsap.timeline({ paused: true, defaults: { ease: 'power2.inOut' } })
      tl.fromTo(q('.js-beam'), { strokeDashoffset: 600, opacity: 1 }, { strokeDashoffset: 0, duration: 1.2 })
        .to(q('.js-beam'), { strokeWidth: 14, duration: 1.6 }, '>')
        .to(q('.js-glow'), { attr: { r: 160 }, opacity: 0.9, duration: 1.6 }, '<')
        .fromTo(q('.js-crack'), { strokeDashoffset: 60 }, { strokeDashoffset: 0, duration: 0.8, stagger: 0.15 }, '<0.6')
        .to(q('.js-gem'), { scale: 1.3, opacity: 0, duration: 0.3 }, '>')
        .fromTo(q('.js-shard'), { x: 0, y: 0, opacity: 1, rotation: 0 }, { x: (i) => SHARDS[i].dx, y: (i) => SHARDS[i].dy, rotation: (i) => SHARDS[i].r, opacity: 0, duration: 1.8, ease: 'power3.out' }, '<')
        .to(q('.js-glow'), { attr: { r: 0 }, opacity: 0, duration: 1.2 }, '<0.3')
        .to(q('.js-beam'), { opacity: 0, duration: 0.6 }, '<')
        .to(q('.js-vision-color'), { opacity: 0, duration: 1.6 }, '<')
      destroyRef.current = tl
      return () => {
        destroyRef.current = null
      }
    },
    { scope: root },
  )

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const reduced = prefersReducedMotion()
      const from = prevRef.current
      prevRef.current = step
      const tl = destroyRef.current
      if (!tl) return
      gsap.fromTo(q('.js-text'), { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.8, ease: EASE.cine, delay: from < 0 ? 0.5 : 0.1 })
      if (from < 0) {
        gsap.fromTo(q('.js-figures'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.4, delay: 0.3 })
        if (step === 1) tl.progress(1)
        if (step >= 3) {
          tl.progress(0)
          gsap.set(q('.js-gem'), { opacity: 0 })
          gsap.set(q('.js-vision-color'), { opacity: 0 })
        }
        return
      }
      if (step === 1 && from < 1) {
        tl.timeScale(reduced ? 4 : 1).play(0)
        audio.sfx('thunder')
        gsap.delayedCall(reduced ? 0.6 : 3.2, () => audio.sfx('impact'))
        setAtmosphere({ energy: 0.7 })
        gsap.delayedCall(4, () => setAtmosphere({ energy: 0.1 }))
      }
      if (step === 2 && from < 2) {
        // La misma animación… hacia atrás
        gsap.fromTo(q('.js-rewind'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5 })
        gsap.to(q('.js-rewind-ring'), { rotation: -720, duration: 4.5, ease: 'power1.inOut', transformOrigin: '50% 50%' })
        tl.timeScale(reduced ? 4 : 1.3).reverse()
        audio.sfx('scan')
        gsap.delayedCall(reduced ? 1 : 4.6, () => gsap.to(q('.js-rewind'), { autoAlpha: 0, duration: 0.6 }))
      }
      if (step === 3 && from < 3) {
        const t = gsap.timeline()
        t.to(q('.js-gem'), { x: () => ((1170 - 800) / 1600) * (root.current?.clientWidth ?? 1600), y: () => ((640 - 352) / 900) * (root.current?.clientHeight ?? 900), scale: 0.6, duration: reduced ? 0.3 : 1.2, ease: 'power3.in' })
          .add(() => audio.sfx('impact'))
          .to(q('.js-gem'), { opacity: 0, duration: 0.2 })
          .to(q('.js-vision-color'), { opacity: 0, duration: 2 }, '<')
      }
    },
    { scope: root, dependencies: [step] },
  )

  const tx = TEXT[Math.min(Math.max(step, 0), TEXT.length - 1)]

  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <div className="js-figures invisible absolute inset-0">
        <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
          {/* Vision */}
          <g>
            <path d="M700 900 L716 560 Q730 500 800 496 Q870 500 884 560 L900 900 Z" fill="#3a3f46" />
            <ellipse cx="800" cy="410" rx="74" ry="92" fill="#5a5f66" />
          </g>
          <g className="js-vision-color">
            <path d="M700 900 L716 560 Q730 500 800 496 Q870 500 884 560 L900 900 Z" fill="#2f6b4a" />
            <ellipse cx="800" cy="410" rx="74" ry="92" fill="#c8283c" />
            <path d="M800 330 L800 370 M776 352 Q800 366 824 352" stroke="#e8c15a" strokeWidth="3" fill="none" />
          </g>
          {/* Wanda */}
          <g>
            <path d="M330 900 L344 600 Q352 560 392 558 Q432 560 438 600 L452 900 Z" fill="#5a1426" />
            <circle cx="392" cy="520" r="34" fill="#7a2a3a" />
          </g>
          <path className="js-beam" d="M440 640 Q620 420 800 352" stroke="#E0315C" strokeWidth="6" fill="none" strokeDasharray="600" strokeDashoffset="600" opacity="0" style={{ filter: 'drop-shadow(0 0 12px #E0315C)' }} />
          {/* Thanos */}
          <g>
            <path d="M1140 900 L1160 560 Q1172 500 1260 494 Q1348 500 1360 560 L1380 900 Z" fill="#241634" />
            <ellipse cx="1260" cy="410" rx="64" ry="76" fill="#3a2452" />
            <circle cx="1170" cy="640" r="30" fill="#C9962F" />
          </g>
          <circle className="js-glow" cx="800" cy="352" r="0" fill={MIND.color} opacity="0" style={{ mixBlendMode: 'screen', filter: 'blur(14px)' }} />
          <g stroke="#ffffff" strokeWidth="2" fill="none">
            {['M800 352 L784 330 L792 316', 'M800 352 L818 338 L826 344', 'M800 352 L806 374 L796 384'].map((d) => (
              <path key={d} className="js-crack" d={d} strokeDasharray="60" strokeDashoffset="60" />
            ))}
          </g>
          {SHARDS.map((_, i) => (
            <path key={i} className="js-shard" d="M800 342 L808 352 L800 362 L792 352 Z" fill={MIND.light} opacity="0" style={{ filter: `drop-shadow(0 0 6px ${MIND.color})` }} />
          ))}
        </svg>
        <span className="js-gem absolute left-1/2 top-[39.1%] size-[3cqw] -translate-x-1/2 -translate-y-1/2">
          <GemIcon gem={MIND} className="size-full" />
        </span>
      </div>

      {/* Rebobinado */}
      <div className="js-rewind invisible pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(ellipse at center, rgb(47 224 122 / 0.18), rgb(0 40 20 / 0.45))' }}>
        <svg viewBox="0 0 200 200" className="js-rewind-ring absolute left-1/2 top-1/2 size-[46cqw] -translate-x-1/2 -translate-y-1/2 opacity-60" aria-hidden>
          <circle cx="100" cy="100" r="90" fill="none" stroke="#2FE07A" strokeWidth="1" strokeDasharray="3 6" />
          <circle cx="100" cy="100" r="74" fill="none" stroke="#2FE07A" strokeWidth="1.5" strokeDasharray="14 8" />
          {Array.from({ length: 12 }, (_, i) => (
            <rect key={i} x="98" y="14" width="4" height="10" fill="#2FE07A" transform={`rotate(${i * 30} 100 100)`} />
          ))}
        </svg>
        <p className="absolute inset-x-0 top-[12cqh] text-center font-hud text-[1.1cqw] font-bold uppercase tracking-[0.6em] text-[#2FE07A]">◀◀ El tiempo retrocede</p>
      </div>

      <div className="pointer-events-none absolute left-[5cqw] top-[8cqh]">
        <p className="font-hud text-[0.85cqw] font-bold uppercase tracking-[0.45em] text-[#FFD23F]">Wakanda</p>
        <h2 className="mt-[0.6cqh] font-display text-[3.6cqw] uppercase leading-none text-white">El sacrificio de Wanda</h2>
      </div>
      <div className="pointer-events-none absolute bottom-[10cqh] left-[5cqw] w-[40cqw]">
        <div key={step} className="js-text border-l-[0.25cqw] border-[#E0315C] bg-black/65 px-[1.6cqw] py-[1.8cqh]">
          <p className="font-display text-[1.9cqw] uppercase leading-none text-white">{tx.t}</p>
          <p className="mt-[1cqh] font-body text-[1.2cqw] font-light leading-snug text-white/85">{tx.d}</p>
        </div>
      </div>
      <ThanosGauntlet gems={gemsUpTo(step >= 3 ? 6 : 5)} fresh={step === 3 ? 'mente' : null} className="pointer-events-none absolute right-[4cqw] top-[8cqh] h-[30cqh]" />
    </div>
  )
}
