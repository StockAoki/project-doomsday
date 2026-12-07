import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { useRef } from 'react'
import { audio } from '../../../engine/audio'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { deferAtmosphere, usePrevStep } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'

/* ═══════════════════════════════════════════════════════════════
   Escena 17 · La última esperanza (escena poscréditos)
   0 Una calle de Nueva York · 1 Maria Hill desaparece
   2 Fury saca un viejo localizador, lo activa y desaparece
   3 "Enviando…" · 4 Se revela el símbolo de Captain Marvel
   (sin contar todavía su historia: es el Capítulo 06).
   ═══════════════════════════════════════════════════════════════ */

export const HOPE_STEPS = 5

const LINES = [
  'Mientras tanto, en la Tierra. Nick Fury y Maria Hill ven cómo el mundo empieza a desmoronarse.',
  'Maria Hill se desvanece en polvo.',
  'Fury saca un viejo localizador y pulsa un botón… justo antes de desaparecer.',
  'El aparato cae al suelo. Sigue transmitiendo.',
  'Fury tenía un último recurso.',
]

function puff(host: HTMLElement | null, x: number, y: number) {
  if (!host || prefersReducedMotion()) return
  for (let i = 0; i < 40; i++) {
    const p = document.createElement('span')
    p.style.cssText = `position:absolute;left:${x}%;top:${y}%;width:3px;height:3px;background:#8a7a6a;pointer-events:none`
    host.appendChild(p)
    gsap.fromTo(p, { x: (Math.random() - 0.5) * 20, y: Math.random() * 60 }, { x: 40 + Math.random() * 80, y: -30 - Math.random() * 60, opacity: 0, duration: 2 + Math.random(), ease: 'power1.out', onComplete: () => p.remove() })
  }
}

export function LastHope({ step }: SceneComponentProps) {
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
      const instant = from < 0 && step > 0
      runRef.current?.progress(1)
      const tl = gsap.timeline({ delay: from < 0 ? 0.6 : 0 })
      runRef.current = tl
      gsap.fromTo(q('.js-cap'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.4, delay: from < 0 ? 1 : 0.3 })
      if (reached(0)) {
        deferAtmosphere({ intensity: 0.1, fog: 0.5, energy: 0 })
        tl.fromTo(q('.js-street'), { autoAlpha: 0 }, { autoAlpha: 1, duration: reduced ? 0.5 : 2.5 })
      }
      if (reached(1)) {
        tl.add(() => !instant && puff(q('.js-figs')[0] as HTMLElement, 47, 70)).to(q('.js-hill'), { opacity: 0, duration: reduced ? 0.2 : 2, ease: 'power1.in' })
      }
      if (reached(2)) {
        tl.fromTo(q('.js-pager-hand'), { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.8 })
          .add(() => !instant && audio.sfx('scan'), '+=0.6')
          .add(() => !instant && puff(q('.js-figs')[0] as HTMLElement, 54.6, 70), '+=0.6')
          .to(q('.js-fury, .js-pager-hand'), { opacity: 0, duration: reduced ? 0.2 : 2, ease: 'power1.in' }, '<')
      }
      if (reached(3)) {
        tl.to(q('.js-street'), { filter: 'brightness(0.35) blur(2px)', duration: 1.4 })
          .fromTo(q('.js-pager'), { autoAlpha: 0, scale: 0.7 }, { autoAlpha: 1, scale: 1, duration: 1.2, ease: 'power3.out' }, '<')
          .fromTo(q('.js-wave'), { scale: 0.4, opacity: 0.8 }, { scale: 2.6, opacity: 0, duration: 2, stagger: 0.6, repeat: -1, ease: 'power1.out' }, '<0.6')
      }
      if (reached(4)) {
        tl.to(q('.js-sending'), { autoAlpha: 0, duration: 0.6 })
          .fromTo(q('.js-emblem'), { autoAlpha: 0, scale: 0.5, rotation: -90 }, { autoAlpha: 1, scale: 1, rotation: 0, duration: reduced ? 0.4 : 2.2, ease: 'power3.out' })
          .add(() => !instant && audio.sfx('unlock'), '<0.8')
          .fromTo(q('.js-emblem-glow'), { opacity: 0 }, { opacity: 1, duration: 2 }, '<')
          .fromTo(q('.js-name'), { autoAlpha: 0, letterSpacing: '1.4em' }, { autoAlpha: 1, letterSpacing: '0.6em', duration: 2 }, '-=0.6')
      }
      if (instant) tl.progress(1)
    },
    { scope: root, dependencies: [step] },
  )

  const line = LINES[Math.min(Math.max(step, 0), LINES.length - 1)]

  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <div className="js-street invisible absolute inset-0">
        <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
          <rect width="1600" height="900" fill="#1a1c22" />
          {[0, 140, 260, 420, 560, 700, 880, 1040, 1180, 1320, 1460].map((x, i) => (
            <rect key={x} x={x} y={200 - (i % 4) * 40} width="120" height="560" fill={i % 2 ? '#22252c' : '#262a31'} />
          ))}
          <rect y="700" width="1600" height="200" fill="#121317" />
          <path d="M300 720 L420 720 L440 690 L520 690 L540 720 L600 720 L600 760 L300 760 Z" fill="#30343c" transform="rotate(-8 450 730)" />
          <path d="M1060 730 L1180 730 L1200 700 L1270 700 L1290 730 L1340 730 L1340 768 L1060 768 Z" fill="#30343c" />
          <path d="M1240 300 L1300 280 L1320 300 L1260 320 Z" fill="#555a62" />
          <path d="M1290 300 L1340 420" stroke="#4a4f56" strokeWidth="3" strokeDasharray="8 10" />
        </svg>
        <div className="js-figs absolute inset-0">
          <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
            <g className="js-hill" fill="#0c0d10">
              <path d="M720 760 L726 600 Q732 572 750 572 Q768 572 774 600 L780 760 Z" />
              <circle cx="750" cy="550" r="18" />
            </g>
            <g className="js-fury" fill="#0a0a0c">
              <path d="M840 760 L846 590 Q852 560 874 560 Q896 560 902 590 L908 760 Z" />
              <circle cx="874" cy="536" r="20" />
            </g>
            <rect className="js-pager-hand" x="900" y="620" width="18" height="26" rx="3" fill="#3a3f46" opacity="0" />
          </svg>
        </div>
      </div>

      {/* El localizador */}
      <div className="js-pager invisible absolute left-1/2 top-[44cqh] w-[24cqw] -translate-x-1/2 -translate-y-1/2">
        {[0, 1, 2].map((i) => (
          <span key={i} className="js-wave absolute left-1/2 top-1/2 size-[18cqw] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#F2C14E]/60" />
        ))}
        <div className="relative rounded-[1.2cqw] border-[0.3cqw] border-[#3a3f46] bg-[#22262c] p-[1.2cqw] shadow-[0_2cqh_4cqh_rgb(0_0_0/0.6)]">
          <div className="relative grid h-[16cqh] place-items-center overflow-hidden rounded-[0.4cqw] bg-[#0c1a12]">
            <p className="js-sending font-hud text-[1.4cqw] font-bold uppercase tracking-[0.3em] text-[#7CFF4F]">Enviando…</p>
            <div className="js-emblem invisible absolute inset-0 grid place-items-center">
              <span className="js-emblem-glow absolute inset-0" style={{ background: 'radial-gradient(circle, rgb(242 193 78 / 0.45), transparent 65%)' }} />
              <svg viewBox="0 0 100 100" className="relative h-[90%]" aria-hidden>
                <circle cx="50" cy="50" r="44" fill="#1d3a7a" stroke="#F2C14E" strokeWidth="5" />
                <path d="M50 10 L57 40 L88 34 L62 50 L88 66 L57 60 L50 90 L43 60 L12 66 L38 50 L12 34 L43 40 Z" fill="#F2C14E" />
                <circle cx="50" cy="50" r="10" fill="#c8283c" />
              </svg>
            </div>
          </div>
          <div className="mt-[1cqh] flex justify-center gap-[0.8cqw]">
            {[0, 1, 2].map((i) => (
              <span key={i} className="h-[1.4cqh] w-[2.4cqw] rounded-full bg-[#3a3f46]" />
            ))}
          </div>
        </div>
        <p className="js-name invisible mt-[3cqh] text-center font-display text-[2.4cqw] uppercase text-[#F2C14E]" style={{ textShadow: '0 0 1.6cqw rgb(242 193 78 / 0.5)' }}>
          Captain Marvel
        </p>
      </div>

      <p key={step} className="js-cap pointer-events-none absolute inset-x-[12cqw] bottom-[10cqh] text-center font-body text-[1.35cqw] font-light text-white/85">
        {line}
      </p>
    </div>
  )
}
