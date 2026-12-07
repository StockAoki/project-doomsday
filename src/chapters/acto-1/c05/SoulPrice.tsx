import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { useEffect, useRef } from 'react'
import { audio } from '../../../engine/audio'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { deferAtmosphere, usePrevStep } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { gemsUpTo } from './cast'
import { ThanosGauntlet } from './kit05'

/* ═══════════════════════════════════════════════════════════════
   Escena 7 · El precio del alma (Vormir)
   Sin música (la escena la silencia), sin interfaz, transiciones lentas.
   Si existe music/acto-1/c05-vormir.mp3 suena una vez y muy bajo.
   0 Vormir · 1 Red Skull · 2 el precio · 3 las lágrimas
   4 el sacrificio (abstracto: una luz que cae) · 5 la gema (4/6)
   No es un minijuego: solo ESPACIO para avanzar.
   ═══════════════════════════════════════════════════════════════ */

export const SOUL_STEPS = 6

const LINES = [
  { t: 'Vormir', d: 'Para salvar a Nebula, a la que Thanos estaba torturando, Gamora revela dónde está la Gema del Alma.' },
  { t: 'El guardián', d: 'Los espera Red Skull, el villano de la Segunda Guerra Mundial (Capítulo 01). El Teseracto lo envió aquí y quedó condenado a guiar a quienes buscan la gema.' },
  { t: 'Un alma por un alma', d: 'Para obtenerla hay que perder aquello que se ama.' },
  { t: 'Las lágrimas', d: 'Gamora se ríe: cree que Thanos no ama a nadie. Pero Thanos llora. A su manera, la amaba.' },
  { t: '', d: 'Thanos sacrifica a Gamora.' },
  { t: 'La Gema del Alma', d: 'Thanos despierta con la gema en la mano. Ha pagado el precio.' },
]

export function SoulPrice({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const prevRef = usePrevStep()
  const runRef = useRef<gsap.core.Timeline | null>(null)

  useEffect(() => audio.playClip('music/acto-1/c05-vormir.mp3'), [])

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
      const say = (i: number) => tl.to(q('.js-line'), { autoAlpha: 0, duration: 1.2 }).set(q(`.js-line-${i}`), { autoAlpha: 1 }).fromTo(q(`.js-line-${i} > *`), { autoAlpha: 0 }, { autoAlpha: 1, duration: 2.2, stagger: 1 })
      if (reached(0)) {
        deferAtmosphere({ intensity: 0.08, fog: 0.8, energy: 0 })
        tl.fromTo(q('.js-world'), { autoAlpha: 0 }, { autoAlpha: 1, duration: reduced ? 0.6 : 4 })
        say(0)
      }
      if (reached(1)) {
        tl.fromTo(q('.js-skull'), { autoAlpha: 0, y: -20 }, { autoAlpha: 1, y: 0, duration: 3 })
        say(1)
      }
      if (reached(2)) say(2)
      if (reached(3)) {
        say(3)
        tl.fromTo(q('.js-tear'), { autoAlpha: 0, y: 0 }, { autoAlpha: 0.9, y: 14, duration: 2.4 }, '<1')
      }
      if (reached(4)) {
        tl.to(q('.js-skull, .js-tear'), { autoAlpha: 0, duration: 1.5 })
        tl.to(q('.js-gamora'), { y: reduced ? 0 : 620, autoAlpha: 0, duration: reduced ? 0.8 : 5, ease: 'power1.in' }, '<0.5')
        tl.to(q('.js-world'), { filter: 'brightness(0.35)', duration: 4 }, '<')
        say(4)
      }
      if (reached(5)) {
        tl.to(q('.js-world'), { filter: 'brightness(0.7) hue-rotate(-10deg)', duration: 3 })
        say(5)
        tl.fromTo(q('.js-glove'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 2 }, '<')
      }
      if (from < 0 && step > 0) tl.progress(1)
    },
    { scope: root, dependencies: [step] },
  )

  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <div className="js-world invisible absolute inset-0">
        <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
          <defs>
            <linearGradient id="c05-vormir-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#050302" />
              <stop offset="0.55" stopColor="#2a1206" />
              <stop offset="1" stopColor="#5a2a0c" />
            </linearGradient>
            <radialGradient id="c05-soul-glow">
              <stop offset="0" stopColor="#FF8A1F" stopOpacity="0.55" />
              <stop offset="1" stopColor="#FF8A1F" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="1600" height="900" fill="url(#c05-vormir-sky)" />
          <circle cx="1120" cy="200" r="260" fill="url(#c05-soul-glow)" />
          <path d="M700 900 L1040 300 L1120 120 L1200 300 L1500 900 Z" fill="#0a0604" />
          <path d="M0 900 L0 640 L520 600 L640 640 L640 900 Z" fill="#080503" />
          <g className="js-thanos">
            <path d="M380 600 L392 470 Q400 430 440 428 Q480 430 488 470 L500 600 Z" fill="#120a1a" />
            <ellipse cx="440" cy="404" rx="30" ry="34" fill="#1a1024" />
          </g>
          <ellipse className="js-tear" cx="452" cy="404" rx="2.5" ry="5" fill="#bfe2ff" opacity="0" />
          <g className="js-gamora">
            <path d="M590 600 L596 520 Q600 498 616 498 Q632 498 636 520 L642 600 Z" fill="#1b3a2a" />
            <circle cx="616" cy="480" r="16" fill="#2f6a46" />
            <circle cx="616" cy="540" r="40" fill="#4FD18B" opacity="0.15" />
          </g>
          <g className="js-skull" opacity="0">
            <path d="M840 640 Q860 440 900 420 Q940 440 960 640 Q900 610 840 640 Z" fill="#0e0a0a" stroke="#3a2a22" />
            <ellipse cx="900" cy="470" rx="18" ry="22" fill="#a8201a" opacity="0.85" />
          </g>
        </svg>
      </div>

      <div className="pointer-events-none absolute inset-x-[16cqw] top-[12cqh] text-center">
        {LINES.map((l, i) => (
          <div key={i} className={`js-line js-line-${i} invisible absolute inset-x-0`}>
            {l.t && <p className="font-regal text-[3cqw] text-[#FFD9AE]">{l.t}</p>}
            <p className={`mx-auto mt-[1.6cqh] max-w-[60cqw] font-body font-light leading-snug text-white/85 ${l.t ? 'text-[1.4cqw]' : 'font-regal text-[2.2cqw] italic'}`}>{l.d}</p>
          </div>
        ))}
      </div>

      {step >= 5 && <ThanosGauntlet gems={gemsUpTo(4)} fresh={step === 5 ? 'alma' : null} className="js-glove pointer-events-none absolute bottom-[10cqh] right-[6cqw] h-[30cqh]" />}
    </div>
  )
}
