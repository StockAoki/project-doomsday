import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { useRef, useState } from 'react'
import { EASE } from '../../../animations/presets'
import { audio } from '../../../engine/audio'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { usePrevStep } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { GemIcon } from '../c03/GemIcon'
import { GEM_BY_ID } from '../c03/gemData'
import { Dossier, Frame, type Fact } from './kit04'

/* ═══════════════════════════════════════════════════════════════
   Escena 5 · El nacimiento de Vision
   1 cuerpo sintético · 2 rescate · 3 J.A.R.V.I.S. · 4 rayo de Thor
   5 la Gema de la Mente: Fio la toca y vuela hasta la frente
   6 futuro: digno del martillo, vínculo con Wanda
   ═══════════════════════════════════════════════════════════════ */

const MIND = GEM_BY_ID.mente

const FACTS: Fact[] = [
  { tag: 'El cuerpo', text: 'Ultrón construía un cuerpo sintético perfecto para trasladarse a él.' },
  { tag: 'Rescate', text: 'Los Avengers lo recuperan antes de que Ultrón lo ocupe.' },
  { tag: 'J.A.R.V.I.S.', text: 'Tony y Bruce le cargan lo que quedaba de J.A.R.V.I.S., la inteligencia que ayudaba a Tony.' },
  { tag: 'Thor', text: 'Thor completa la activación con la energía de un rayo.' },
  { tag: 'La gema', text: 'La Gema de la Mente queda incrustada en su frente. La misma del cetro de Loki.' },
  { tag: 'Futuro', text: 'Vision es tan noble que puede levantar el martillo de Thor. Y entre él y Wanda nacerá un vínculo muy especial.', highlight: true },
]

export const VISION_STEPS = FACTS.length + 1

const PARTS = [
  { d: 'M150 40 C112 40 96 70 98 110 C100 140 116 162 150 170 Z', fx: -160, fy: -80, r: -40 },
  { d: 'M150 40 C188 40 204 70 202 110 C200 140 184 162 150 170 Z', fx: 170, fy: -60, r: 35 },
  { d: 'M128 166 L172 166 L168 196 L132 196 Z', fx: -40, fy: 140, r: 60 },
  { d: 'M40 360 Q44 236 132 200 L150 200 L150 360 Z', fx: -220, fy: 80, r: -25 },
  { d: 'M260 360 Q256 236 168 200 L150 200 L150 360 Z', fx: 230, fy: 100, r: 30 },
  { d: 'M96 214 Q150 250 204 214 L214 232 Q150 272 86 232 Z', fx: 0, fy: -220, r: 10 },
]

export function VisionBirth({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const prevRef = usePrevStep()
  const [gemSet, setGemSet] = useState(false)

  const placeGem = () => {
    if (gemSet) return
    setGemSet(true)
    const q = gsap.utils.selector(root)
    const gem = q('.js-gem')[0] as HTMLElement | undefined
    const slot = q('.js-slot')[0] as HTMLElement | undefined
    const tl = gsap.timeline()
    if (gem && slot && !prefersReducedMotion()) {
      const a = gem.getBoundingClientRect()
      const b = slot.getBoundingClientRect()
      tl.to(gem, { x: `+=${b.left + b.width / 2 - (a.left + a.width / 2)}`, y: `+=${b.top + b.height / 2 - (a.top + a.height / 2)}`, scale: b.width / a.width, duration: 1.1, ease: 'power3.inOut' })
    } else if (gem) tl.to(gem, { autoAlpha: 0, duration: 0.2 })
    tl.add(() => audio.sfx('impact'))
      .set(q('.js-slot-gem'), { autoAlpha: 1 })
      .set(gem ?? {}, { autoAlpha: 0 })
      .fromTo(q('.js-ring-burst'), { scale: 0.3, autoAlpha: 1 }, { scale: 4, autoAlpha: 0, duration: 1, ease: 'power2.out' })
      .to(q('.js-color'), { opacity: 1, duration: 1.6, ease: 'power2.inOut' }, '<')
      .to(q('.js-eye'), { opacity: 1, duration: 0.6 }, '<0.6')
      .fromTo(q('.js-alive'), { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.8 }, '<0.4')
  }

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const reduced = prefersReducedMotion()
      const from = prevRef.current
      prevRef.current = step
      const reached = (n: number) => from < n && step >= n
      const tl = gsap.timeline({ defaults: { ease: EASE.cine }, delay: from < 0 ? 0.4 : 0 })

      if (reached(0)) {
        PARTS.forEach((p, i) => gsap.set(q(`.js-part-${i}`), { x: p.fx, y: p.fy, rotation: p.r, opacity: 0, svgOrigin: '150 200' }))
      }
      if (reached(1)) {
        tl.to(q('.js-part'), { x: 0, y: 0, rotation: 0, opacity: 1, duration: reduced ? 0.4 : 1.6, stagger: 0.12, ease: 'power3.out' }).add(() => audio.sfx('boot'), 0)
      }
      if (reached(2)) {
        tl.fromTo(q('.js-cradle'), { autoAlpha: 0, scale: 1.2 }, { autoAlpha: 1, scale: 1, duration: 1, svgOrigin: '150 200' }).add(() => audio.sfx('scan'), 0)
      }
      if (reached(3)) {
        tl.set(q('.js-bits'), { autoAlpha: 1 })
          .fromTo(q('.js-bit'), { x: () => 180 + Math.random() * 120, y: () => (Math.random() - 0.5) * 260, autoAlpha: 0 }, { x: 0, y: 0, autoAlpha: 1, duration: 1.4, stagger: { each: 0.03, repeat: reduced ? 0 : 1 }, ease: 'power2.in' })
          .to(q('.js-bits'), { autoAlpha: 0, duration: 0.4 })
          .to(q('.js-jarvis'), { opacity: 0.9, duration: 0.8 }, '<')
          .add(() => audio.sfx('unlock'), 0.3)
      }
      if (reached(4)) {
        tl.set(q('.js-bolt'), { autoAlpha: 1 })
          .fromTo(q('.js-bolt path'), { strokeDashoffset: 500 }, { strokeDashoffset: 0, duration: 0.35, ease: 'power4.in' })
          .add(() => audio.sfx('thunder'))
          .fromTo(q('.js-flash'), { opacity: reduced ? 0.3 : 0.9 }, { opacity: 0, duration: 1.2, ease: 'power2.out' })
          .to(q('.js-bolt'), { autoAlpha: 0, duration: 0.5 }, '<0.3')
          .to(q('.js-cradle'), { autoAlpha: 0.3, duration: 0.8 }, '<')
      }
      if (reached(5) && !gemSet) {
        tl.fromTo(q('.js-gem'), { autoAlpha: 0, scale: 0.4 }, { autoAlpha: 1, scale: 1, duration: 1, ease: 'back.out(1.8)' }).add(() => audio.sfx('reveal'), 0)
      }
      if (reached(6)) {
        if (!gemSet) gsap.delayedCall(0.1, placeGem)
        tl.fromTo(q('.js-future'), { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.15, delay: 0.6 })
      }
      if (from < 0 && step > 0) {
        tl.progress(1)
        gsap.set(q('.js-part'), { x: 0, y: 0, rotation: 0, opacity: step >= 1 ? 1 : 0 })
      }
    },
    { scope: root, dependencies: [step] },
  )

  return (
    <div ref={root} className="h-full w-full">
      <Dossier color={MIND.color} kicker="Avengers: La era de Ultrón" title="El nacimiento de Vision" facts={FACTS} step={step} side="right">
        <div data-at="0" data-fx="blur" className="reveal-block h-full w-full">
          <Frame color={MIND.color} title="Laboratorio · Torre de los Avengers" hint={step === 5 && !gemSet ? 'Toca la gema' : undefined}>
            <svg viewBox="0 0 300 380" className="absolute inset-x-0 bottom-0 mx-auto h-[92%]" aria-hidden>
              <defs>
                <linearGradient id="c04-vface" x1="0" x2="1">
                  <stop offset="0" stopColor="#8a1426" />
                  <stop offset="0.5" stopColor="#d23a4c" />
                  <stop offset="1" stopColor="#7a1020" />
                </linearGradient>
                <linearGradient id="c04-vbody" x1="0" x2="1">
                  <stop offset="0" stopColor="#1f4a33" />
                  <stop offset="0.5" stopColor="#3a7d55" />
                  <stop offset="1" stopColor="#1a3e2b" />
                </linearGradient>
              </defs>
              {/* Cuna de regeneración */}
              <g className="js-cradle invisible">
                <ellipse cx="150" cy="200" rx="140" ry="170" fill="none" stroke="#8FD0FF" strokeOpacity="0.5" strokeDasharray="6 8" />
                <ellipse cx="150" cy="200" rx="122" ry="150" fill="none" stroke="#8FD0FF" strokeOpacity="0.25" />
              </g>
              {/* Partes (gris) */}
              {PARTS.map((p, i) => (
                <path key={i} className={`js-part js-part-${i}`} d={p.d} fill="#7d8590" stroke="#3a4048" strokeWidth="1.5" opacity="0" />
              ))}
              {/* Color tras la activación */}
              <g className="js-color" opacity="0">
                <path d={`${PARTS[0].d} ${PARTS[1].d} ${PARTS[2].d}`} fill="url(#c04-vface)" />
                <path d={`${PARTS[3].d} ${PARTS[4].d}`} fill="url(#c04-vbody)" />
                <path d={PARTS[5].d} fill="#d9a83a" />
                <path d="M150 52 L150 96 M126 70 Q150 86 174 70 M118 120 Q150 138 182 120" fill="none" stroke="#e8c15a" strokeWidth="1.5" opacity="0.8" />
              </g>
              <g className="js-jarvis" opacity="0">
                <path d="M118 120 Q150 138 182 120" fill="none" stroke="#8FD0FF" strokeWidth="1" />
                <circle cx="150" cy="200" r="10" fill="#8FD0FF" opacity="0.4" />
              </g>
              <g className="js-eye" opacity="0">
                <ellipse cx="132" cy="108" rx="8" ry="3" fill="#FFE07A" />
                <ellipse cx="168" cy="108" rx="8" ry="3" fill="#FFE07A" />
              </g>
              <g className="js-bolt invisible">
                <path d="M150 -20 L135 30 L158 34 L140 76" fill="none" stroke="#dff4ff" strokeWidth="5" strokeDasharray="500" style={{ filter: 'drop-shadow(0 0 8px #8fd0ff)' }} />
              </g>
            </svg>

            {/* Engaste de la frente (posición relativa al SVG de 300×380) */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 mx-auto aspect-[300/380] h-[92%]">
              <span className="js-slot absolute left-1/2 top-[19%] size-[9%] -translate-x-1/2" />
              <span className="js-slot-gem invisible absolute left-1/2 top-[19%] size-[9%] -translate-x-1/2">
                <GemIcon gem={MIND} className="size-full" />
              </span>
              <span className="js-ring-burst invisible absolute left-1/2 top-[19%] size-[9%] -translate-x-1/2 rounded-full border-2" style={{ borderColor: MIND.color }} />
              <div className="js-bits invisible absolute left-1/2 top-[22%]">
                {Array.from({ length: 24 }, (_, i) => (
                  <span key={i} className="js-bit absolute font-hud text-[0.8cqw] font-bold text-[#8FD0FF]">
                    {i % 2 ? '1' : '0'}
                  </span>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={(e) => {
                placeGem()
                e.currentTarget.blur()
              }}
              disabled={gemSet}
              className="js-gem invisible absolute right-[8%] top-[16%] size-[6cqw] cursor-pointer"
              aria-label="Colocar la Gema de la Mente"
            >
              <GemIcon gem={MIND} className="size-full animate-pulse" />
            </button>

            <p className="js-alive invisible pointer-events-none absolute inset-x-0 top-[6cqh] text-center font-display text-[2.2cqw] uppercase text-white" style={{ textShadow: `0 0 1.4cqw ${MIND.color}` }}>
              Vision despierta
            </p>
            <div className="pointer-events-none absolute bottom-[2cqh] left-[1.4cqw] flex flex-col gap-[0.8cqh]">
              <span className="js-future invisible border border-white/25 bg-black/50 px-[0.8cqw] py-[0.5cqh] font-hud text-[0.75cqw] font-bold uppercase tracking-[0.2em] text-[#9FD3FF]">⚡ Digno del martillo de Thor</span>
              <span className="js-future invisible border border-[#E0315C]/50 bg-black/50 px-[0.8cqw] py-[0.5cqh] font-hud text-[0.75cqw] font-bold uppercase tracking-[0.2em] text-[#FF8FA8]">♥ Vision y Wanda</span>
            </div>
            <div className="js-flash pointer-events-none absolute inset-0 bg-white opacity-0" />
          </Frame>
        </div>
      </Dossier>
    </div>
  )
}
