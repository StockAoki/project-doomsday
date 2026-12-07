import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { useRef } from 'react'
import { EASE } from '../../../animations/presets'
import { audio } from '../../../engine/audio'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { Split } from '../../../scenes/kit/Kit'
import { deferAtmosphere, usePrevStep } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'

/* ═══════════════════════════════════════════════════════════════
   Escena 7 · La verdadera amenaza
   0  Oscuridad · "Loki no actuaba solo."
   1  Las pistas: los Chitauri y el cetro apuntan a alguien más
   2  Revelación del nombre con luz violeta y dorada
   3  "La batalla por la Tierra solo fue el principio."
   No se cuenta todavía su historia ni sus motivos.
   ═══════════════════════════════════════════════════════════════ */

export const THREAT_REVEAL_STEPS = 4

const VIOLET = '#9B5CFF'
const GOLD = '#F2C14E'

const CLUES = [
  { id: 'chitauri', label: 'Ejército Chitauri', detail: 'Obedecían a otro amo', color: '#FF5A4F', x: 22, y: 30 },
  { id: 'scepter', label: 'El cetro', detail: 'Un regalo suyo para Loki', color: '#4FB8FF', x: 22, y: 70 },
]

export function TrueThreat({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const prevRef = usePrevStep()

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const reduced = prefersReducedMotion()
      const from = prevRef.current
      prevRef.current = step
      const reached = (n: number) => from < n && step >= n
      const tl = gsap.timeline({ defaults: { ease: EASE.cine }, delay: from < 0 ? 0.6 : 0 })

      if (reached(0)) {
        deferAtmosphere({ intensity: 0.05, fog: 0.2 })
        tl.set(q('.js-open'), { autoAlpha: 1 })
          .fromTo(q('.js-open .js-word'), { yPercent: 110, filter: reduced ? 'none' : 'blur(6px)' }, { yPercent: 0, filter: 'blur(0px)', duration: 1.4, stagger: 0.14 })
          .add(() => deferAtmosphere({ intensity: 0.25 }), '-=0.6')
      }

      if (reached(1)) {
        tl.to(q('.js-open'), { y: reduced ? 0 : -90, scale: 0.6, autoAlpha: 0.5, duration: 1.2, ease: EASE.heavy })
          .set(q('.js-clues'), { autoAlpha: 1 })
          .fromTo(q('.js-clue'), { autoAlpha: 0, x: -20 }, { autoAlpha: 1, x: 0, duration: 0.9, stagger: 0.35 }, '<0.3')
          .fromTo(q('.js-clue-link'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.4, stagger: 0.35, ease: 'power2.inOut' }, '<0.3')
          .fromTo(q('.js-unknown'), { autoAlpha: 0, scale: 0.6 }, { autoAlpha: 1, scale: 1, duration: 1.6, ease: 'power3.out' }, '-=0.6')
          .add(() => audio.sfx('reveal'), '<')
        if (!reduced) gsap.to(q('.js-unknown-core'), { scale: 1.12, opacity: 0.7, duration: 1.8, repeat: -1, yoyo: true, ease: 'sine.inOut' })
      }

      if (reached(2)) {
        deferAtmosphere({ intensity: 0.6, energy: 0.25 })
        tl.to(q('.js-open, .js-clues'), { autoAlpha: 0, duration: 0.9, ease: EASE.in })
          .set(q('.js-name'), { autoAlpha: 1 })
          .add(() => audio.sfx('thunder'))
          .fromTo(q('.js-name-violet'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01 }, '<')
          .fromTo(q('.js-name-violet'), { '--mx': '-30%', '--mr': '0%' }, { '--mx': '130%', '--mr': '18%', duration: reduced ? 0.6 : 2.6, ease: 'power1.inOut' }, '<')
          .fromTo(q('.js-name-violet'), { '--mx': '50%', '--mr': '0%' }, { '--mr': '160%', duration: 1.6, ease: 'power2.in', immediateRender: false })
          .fromTo(q('.js-name-gold'), { autoAlpha: 1, '--mr': '0%' }, { '--mr': '160%', duration: reduced ? 0.6 : 2.2, ease: 'power2.inOut' }, '-=0.4')
          .add(() => audio.sfx('impact'), '<0.6')
          .fromTo(q('.js-name-gold'), { backgroundPosition: '100% 50%' }, { backgroundPosition: '0% 50%', duration: 2.4, ease: 'power2.inOut' }, '<')
          .fromTo(q('.js-name-kicker'), { autoAlpha: 0, letterSpacing: '1.4em' }, { autoAlpha: 1, letterSpacing: '0.7em', duration: 1.6 }, '<0.4')
          .fromTo(q('.js-name-glow'), { autoAlpha: 0, scale: 0.6 }, { autoAlpha: 1, scale: 1, duration: 2 }, '<')
          .add(() => deferAtmosphere({ energy: 0 }), '+=0.5')
      }

      if (reached(3)) {
        deferAtmosphere({ intensity: 0.35 })
        tl.to(q('.js-name'), { y: reduced ? 0 : -60, scale: 0.8, duration: 1.4, ease: EASE.heavy })
          .set(q('.js-end'), { autoAlpha: 1 }, '<0.4')
          .fromTo(q('.js-end .js-word'), { yPercent: 110 }, { yPercent: 0, duration: 1, stagger: 0.07 }, '<')
          .add(() => audio.sfx('whoosh'), '<')
      }

      if (from < 0 && step > 0) tl.progress(1)
    },
    { scope: root, dependencies: [step] },
  )

  const nameText = 'Thanos'

  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      {/* Apertura */}
      <p className="js-open invisible absolute inset-x-0 top-[42cqh] text-center font-display text-[5cqw] uppercase leading-none text-white">
        <Split text="Loki no actuaba solo." />
      </p>

      {/* Pistas */}
      <div className="js-clues invisible absolute inset-x-[10cqw] top-[30cqh] h-[50cqh]">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden>
          {CLUES.map((c) => (
            <path
              key={c.id}
              className="js-clue-link"
              d={`M${c.x + 14} ${c.y} C ${c.x + 34} ${c.y}, 56 50, 72 50`}
              fill="none"
              stroke={VIOLET}
              strokeWidth="0.3"
              strokeDasharray="1"
              strokeDashoffset="1"
              pathLength={1}
              vectorEffect="non-scaling-stroke"
              style={{ strokeWidth: 2 }}
            />
          ))}
        </svg>
        {CLUES.map((c) => (
          <div key={c.id} className="js-clue absolute -translate-y-1/2 text-right" style={{ left: `${c.x - 14}%`, width: '28%', top: `${c.y}%` }}>
            <p className="font-display text-[2.2cqw] uppercase leading-none" style={{ color: c.color }}>
              {c.label}
            </p>
            <p className="mt-[0.8cqh] font-body text-[1.3cqw] font-light text-white/70">{c.detail}</p>
          </div>
        ))}
        <div className="js-unknown absolute left-[72%] top-1/2 grid size-[16cqh] -translate-x-1/2 -translate-y-1/2 place-items-center">
          <span className="js-unknown-core absolute inset-0 rounded-full" style={{ background: `radial-gradient(circle, ${VIOLET}55, transparent 70%)` }} />
          <span className="absolute inset-[18%] rounded-full border" style={{ borderColor: `${VIOLET}aa` }} />
          <span className="relative font-display text-[3cqw] text-white/80">?</span>
          <p className="absolute top-full mt-[1cqh] whitespace-nowrap font-hud text-[0.85cqw] font-bold uppercase tracking-[0.45em] text-[#C9A8FF]">Alguien más poderoso</p>
        </div>
      </div>

      {/* Nombre */}
      <div className="js-name invisible absolute inset-0 grid place-items-center">
        <div className="relative text-center">
          <div className="js-name-glow absolute left-1/2 top-1/2 h-[60cqh] w-[80cqw] -translate-x-1/2 -translate-y-1/2" style={{ background: `radial-gradient(ellipse, ${VIOLET}33, ${GOLD}11 40%, transparent 70%)` }} />
          <p className="js-name-kicker relative font-hud text-[1.1cqw] font-bold uppercase tracking-[0.7em]" style={{ color: '#C9A8FF' }}>
            El verdadero enemigo
          </p>
          <div className="relative mt-[2cqh] font-display text-[17cqw] uppercase leading-[0.85]">
            {/* Base apagada */}
            <span className="block text-[#0E0A16]" style={{ WebkitTextStroke: '0.06cqw rgb(155 92 255 / 0.25)' }}>
              {nameText}
            </span>
            {/* Barrido violeta */}
            <span
              className="js-name-violet invisible absolute -inset-[5cqw] block p-[5cqw] text-transparent"
              style={{
                WebkitTextStroke: `0.12cqw ${VIOLET}`,
                textShadow: `0 0 3cqw ${VIOLET}`,
                ['--mx' as string]: '-30%',
                ['--mr' as string]: '0%',
                maskImage: 'radial-gradient(circle at var(--mx) 50%, black var(--mr), transparent calc(var(--mr) + 22%))',
                WebkitMaskImage: 'radial-gradient(circle at var(--mx) 50%, black var(--mr), transparent calc(var(--mr) + 22%))',
              }}
            >
              {nameText}
            </span>
            {/* Oro */}
            <span
              className="js-name-gold invisible absolute -inset-[5cqw] block bg-clip-text p-[5cqw] text-transparent"
              style={{
                backgroundImage: `linear-gradient(100deg, #6B4A12 0%, ${GOLD} 25%, #FFF1C2 40%, ${GOLD} 55%, #7A2FBF 80%, #3A1260 100%)`,
                backgroundSize: '300% 100%',
                filter: `drop-shadow(0 0 1.6cqw rgb(242 193 78 / 0.35))`,
                ['--mr' as string]: '0%',
                maskImage: 'radial-gradient(circle at 50% 50%, black var(--mr), transparent calc(var(--mr) + 25%))',
                WebkitMaskImage: 'radial-gradient(circle at 50% 50%, black var(--mr), transparent calc(var(--mr) + 25%))',
              }}
            >
              {nameText}
            </span>
          </div>
        </div>
      </div>

      {/* Cierre */}
      <p className="js-end invisible absolute inset-x-0 bottom-[13cqh] text-center font-display text-[3.2cqw] uppercase leading-none text-white">
        <Split text="La batalla por la Tierra solo fue el principio." />
      </p>
    </div>
  )
}
