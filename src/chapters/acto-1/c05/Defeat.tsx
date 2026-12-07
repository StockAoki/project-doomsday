import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { useRef } from 'react'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { Split } from '../../../scenes/kit/Kit'
import { deferAtmosphere, usePrevStep } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { AvengersMark } from '../c04/kit04'

/* ═══════════════════════════════════════════════════════════════
   Escena 16 · La derrota
   Sin música ni sonidos. Todo lento.
   0 Thanos contempla el amanecer en un planeta lejano
   1 El símbolo de los Avengers se apaga como una luz que falla
   2 "No todos los héroes ganan."   3 "Esta vez, el villano ganó."
   ═══════════════════════════════════════════════════════════════ */

export const DEFEAT_STEPS = 4

export function Defeat({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const prevRef = usePrevStep()
  const runRef = useRef<gsap.core.Timeline | null>(null)

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const reduced = prefersReducedMotion()
      const from = prevRef.current
      prevRef.current = step
      const reached = (n: number) => from < n && step >= n
      runRef.current?.progress(1)
      const tl = gsap.timeline({ defaults: { ease: 'power1.inOut' }, delay: from < 0 ? 0.8 : 0 })
      runRef.current = tl
      const line = (i: number) => tl.set(q(`.js-line-${i}`), { autoAlpha: 1 }).fromTo(q(`.js-line-${i} .js-word`), { yPercent: 110 }, { yPercent: 0, duration: 1.8, stagger: reduced ? 0 : 0.18, ease: 'power3.out' })
      if (reached(0)) {
        deferAtmosphere({ intensity: 0.06, fog: 0.4, energy: 0 })
        tl.fromTo(q('.js-dawn'), { autoAlpha: 0 }, { autoAlpha: 1, duration: reduced ? 0.6 : 5 })
          .fromTo(q('.js-sun'), { y: 60 }, { y: 0, duration: reduced ? 0.6 : 8, ease: 'power1.out' }, 0)
          .fromTo(q('.js-cap0'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 2.5 }, 2)
      }
      if (reached(1)) {
        tl.to(q('.js-dawn'), { opacity: 0.25, duration: 2.5 })
          .to(q('.js-cap0'), { autoAlpha: 0, duration: 1.2 }, '<')
          .fromTo(q('.js-mark'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 2 }, '<0.8')
        if (!reduced) {
          ;[0.2, 0.9, 0.1, 0.7, 0.05, 0.4, 0].forEach((o, i) => tl.to(q('.js-mark'), { opacity: o, duration: 0.12 + i * 0.08, ease: 'steps(1)' }, i === 0 ? '+=1.2' : '>0.25'))
        }
        tl.to(q('.js-mark'), { autoAlpha: 0, duration: 2 })
      }
      if (reached(2)) line(0)
      if (reached(3)) line(1)
      if (from < 0 && step > 0) tl.progress(1)
    },
    { scope: root, dependencies: [step] },
  )

  return (
    <div ref={root} className="relative h-full w-full overflow-hidden bg-black/70">
      <div className="js-dawn invisible absolute inset-0">
        <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
          <defs>
            <linearGradient id="c05-dawn" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#1a1626" />
              <stop offset="0.55" stopColor="#7a4a52" />
              <stop offset="0.75" stopColor="#e8a46a" />
            </linearGradient>
          </defs>
          <rect width="1600" height="900" fill="url(#c05-dawn)" />
          <circle className="js-sun" cx="1100" cy="640" r="90" fill="#ffd9a0" opacity="0.85" />
          <path d="M0 640 Q400 600 800 630 Q1200 660 1600 620 L1600 900 L0 900 Z" fill="#2a3a24" />
          <path d="M300 640 L300 560 L360 520 L420 560 L420 640 Z" fill="#1a1a14" />
          <g fill="#120e16">
            <path d="M560 700 Q560 640 600 636 Q640 640 640 700 Z" />
            <circle cx="600" cy="612" r="20" />
          </g>
        </svg>
        <p className="js-cap0 invisible absolute bottom-[12cqh] left-[6cqw] max-w-[40cqw] font-body text-[1.3cqw] font-light italic text-white/80">
          En un planeta lejano, Thanos descansa y contempla el amanecer. Ha cumplido su propósito.
        </p>
      </div>

      <div className="js-mark invisible absolute left-1/2 top-[40cqh] w-[18cqw] -translate-x-1/2 -translate-y-1/2" style={{ filter: 'drop-shadow(0 0 2cqw rgb(242 193 78 / 0.5))' }}>
        <AvengersMark className="w-full" mono="#F2C14E" />
      </div>

      <div className="pointer-events-none absolute inset-x-0 top-[64cqh] text-center">
        <p className="js-line-0 invisible font-display text-[3.6cqw] uppercase leading-[1.05] text-white/90">
          <Split text="No todos los héroes ganan." />
        </p>
        <p className="js-line-1 invisible mt-[1.4cqh] font-display text-[3.6cqw] uppercase leading-[1.05] text-[#C9A2FF]">
          <Split text="Esta vez, el villano ganó." />
        </p>
      </div>
    </div>
  )
}
