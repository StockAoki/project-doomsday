import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { useRef } from 'react'
import { EASE } from '../../animations/presets'
import { achievementToast } from '../../engine/achievements'
import { prefersReducedMotion } from '../../hooks/useReducedMotion'
import { useStore } from '../../lib/createStore'

/** Aviso global de "Logro desbloqueado" (esquina superior derecha). */
export function AchievementToast() {
  const { current, key } = useStore(achievementToast)
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      if (!current) return
      const reduced = prefersReducedMotion()
      const q = gsap.utils.selector(root)
      gsap
        .timeline()
        .fromTo(root.current, { autoAlpha: 0, x: reduced ? 0 : 40 }, { autoAlpha: 1, x: 0, duration: 0.7, ease: EASE.cine })
        .fromTo(q('.js-toast-bar'), { scaleX: 0 }, { scaleX: 1, duration: 0.9, ease: EASE.heavy }, '<0.1')
        .fromTo(q('.js-toast-gem'), { rotate: -180, scale: 0 }, { rotate: 45, scale: 1, duration: 0.8, ease: 'back.out(2)' }, '<')
        .fromTo(q('.js-toast-shine'), { xPercent: -120 }, { xPercent: 220, duration: 1.1, ease: 'power2.inOut' }, '-=0.3')
        .to(root.current, { autoAlpha: 0, x: reduced ? 0 : 30, duration: 0.6, ease: EASE.in }, '+=4.2')
    },
    { dependencies: [key], scope: root },
  )

  if (!current) return null
  return (
    <div
      ref={root}
      role="status"
      className="pointer-events-none invisible absolute right-[2.4cqw] top-[2.4cqh] z-[60] flex w-[26cqw] items-center gap-[1.2cqw] overflow-hidden border border-[#F2C14E]/40 bg-black/80 px-[1.4cqw] py-[1.6cqh] backdrop-blur-md"
      style={{ boxShadow: '0 0 3cqw rgb(242 193 78 / 0.25)' }}
    >
      <span className="js-toast-gem grid size-[2.6cqw] shrink-0 place-items-center border-2 border-[#F2C14E] bg-[#F2C14E]/15">
        <span className="size-[0.9cqw] bg-[#F2C14E]" />
      </span>
      <div className="min-w-0">
        <p className="font-hud text-[0.75cqw] font-bold uppercase tracking-[0.45em] text-[#F2C14E]">Logro desbloqueado</p>
        <p className="mt-[0.4cqh] font-display text-[1.5cqw] uppercase leading-none text-white">{current.title}</p>
        <p className="mt-[0.5cqh] font-body text-[0.95cqw] text-white/60">{current.detail}</p>
      </div>
      <span className="js-toast-bar absolute inset-x-0 bottom-0 h-[2px] origin-left bg-[#F2C14E]" />
      <span
        className="js-toast-shine absolute inset-y-0 left-0 w-1/3"
        style={{ background: 'linear-gradient(100deg, transparent, rgb(255 230 160 / 0.18), transparent)' }}
      />
    </div>
  )
}
