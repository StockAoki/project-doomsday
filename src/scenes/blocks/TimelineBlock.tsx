import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { useRef } from 'react'
import { EASE } from '../../animations/presets'
import { prefersReducedMotion } from '../../hooks/useReducedMotion'
import type { TimelineBlock } from '../../types/presentation'

/** Línea temporal horizontal: la línea se traza y los hitos se encienden en cadena. */
export function Timeline({ block, active }: { block: TimelineBlock; active: boolean }) {
  const ref = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      if (!active) return
      const reduced = prefersReducedMotion()
      const tl = gsap.timeline({ delay: 0.15 })
      tl.fromTo('.js-track', { scaleX: 0 }, { scaleX: 1, duration: reduced ? 0.3 : 1.6, ease: EASE.heavy })
      tl.fromTo(
        '.js-node',
        { autoAlpha: 0, y: reduced ? 0 : 14 },
        { autoAlpha: 1, y: 0, duration: reduced ? 0.3 : 0.8, stagger: reduced ? 0 : 0.18, ease: EASE.cine },
        reduced ? 0 : 0.2,
      )
    },
    { scope: ref, dependencies: [active] },
  )

  return (
    <div ref={ref} className="relative mt-[2cqh] w-[72cqw]">
      <div className="js-track absolute left-0 right-0 top-[1.1cqw] h-px origin-left bg-gradient-to-r from-transparent via-[var(--act-glow)] to-transparent" />
      <ol className="relative flex justify-between">
        {block.items.map((item, i) => (
          <li key={i} className="js-node invisible flex w-0 flex-1 flex-col items-center text-center">
            <span className="grid size-[2.2cqw] place-items-center border border-[var(--act-glow)] bg-[var(--act-base)] rotate-45">
              <span className="size-[0.6cqw] bg-[var(--act-glow)]" />
            </span>
            <span className="mt-[2.2cqh] font-display text-[2.6cqw] leading-none text-white">{item.label}</span>
            {item.detail && (
              <span className="mt-[0.8cqh] font-hud text-[1cqw] font-semibold uppercase tracking-[0.3em] text-[var(--act-accent)]">
                {item.detail}
              </span>
            )}
          </li>
        ))}
      </ol>
    </div>
  )
}
