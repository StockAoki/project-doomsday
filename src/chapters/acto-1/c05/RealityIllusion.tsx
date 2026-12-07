import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { useRef, type PointerEvent as ReactPointerEvent } from 'react'
import { EASE } from '../../../animations/presets'
import { audio } from '../../../engine/audio'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { usePrevStep } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { gemsUpTo } from './cast'
import { ThanosGauntlet } from './kit05'

/* ═══════════════════════════════════════════════════════════════
   Escena 6 · La Gema de la Realidad (Knowhere)
   Dos capas superpuestas: la ILUSIÓN (fuego, el Coleccionista) y la
   REALIDAD (ruinas, Thanos con la gema roja). El puntero es una lente
   que deja ver la realidad; en el paso 2 la ilusión se disuelve entera.
   3 Quill cumple su promesa: el disparo se convierte en burbujas.
   4 Thanos se lleva a Gamora. Guantelete: 3/6.
   ═══════════════════════════════════════════════════════════════ */

export const REALITY_STEPS = 5

const TEXT = [
  { t: 'Knowhere en llamas', d: 'Los Guardianes llegan y ven a Thanos interrogando al Coleccionista entre el fuego.' },
  { t: 'Demasiado fácil', d: 'Gamora lo apuñala y Thanos cae. Ella llora: a pesar de todo, era su padre.' },
  { t: 'Una ilusión', d: 'Todo era falso. Thanos ya tenía la Gema de la Realidad y les hizo ver lo que quería.' },
  { t: 'La promesa', d: 'Quill dispara a Gamora, como ella le pidió… pero Thanos convierte el disparo en burbujas.' },
  { t: 'Gamora, capturada', d: 'Thanos se lleva a Gamora. Ella sabe dónde está la Gema del Alma.' },
]

function Thanos({ gem }: { gem: boolean }) {
  // En la realidad (gem = true) la figura es fría y la gema roja lo ilumina todo
  const head = gem ? '#2a3240' : '#3a2452'
  const body = gem ? '#1d2430' : '#2a1a3d'
  const rim = gem ? { stroke: '#FF2E3A', strokeWidth: 3, strokeOpacity: 0.7 } : {}
  return (
    <g>
      <ellipse cx="1050" cy="430" rx="70" ry="80" fill={head} {...rim} />
      <path d="M930 900 L950 560 Q960 500 1050 495 Q1140 500 1150 560 L1170 900 Z" fill={body} {...rim} />
      <path d="M1150 600 L1230 660 L1250 640" stroke={body} strokeWidth="46" strokeLinecap="round" fill="none" />
      <circle cx="1262" cy="636" r="30" fill="#C9962F" />
      {gem && <circle cx="1262" cy="636" r="12" fill="#FF2E3A" style={{ filter: 'drop-shadow(0 0 14px #FF2E3A)' }} />}
    </g>
  )
}

export function RealityIllusion({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const prevRef = usePrevStep()
  const lens = useRef({ x: -999, y: -999, r: 0 })

  const applyMask = () => {
    const el = root.current?.querySelector<HTMLElement>('.js-illusion')
    if (!el) return
    const { x, y, r } = lens.current
    const m = r >= 5000 ? 'linear-gradient(transparent, transparent)' : `radial-gradient(circle at ${x}px ${y}px, transparent ${r}px, black ${r + 30}px)`
    el.style.maskImage = m
    el.style.webkitMaskImage = m
    const ring = root.current?.querySelector<HTMLElement>('.js-lens')
    if (ring) {
      const show = r > 4 && r < 5000
      ring.style.opacity = show ? '1' : '0'
      ring.style.width = ring.style.height = `${r * 2 + 30}px`
      ring.style.transform = `translate(${x - r - 15}px, ${y - r - 15}px)`
    }
  }

  const move = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (lens.current.r >= 5000) return
    const b = e.currentTarget.getBoundingClientRect()
    lens.current.x = e.clientX - b.left
    lens.current.y = e.clientY - b.top
    if (lens.current.r < 90) gsap.to(lens.current, { r: 110, duration: 0.4, onUpdate: applyMask })
    applyMask()
  }
  const leave = () => {
    if (lens.current.r >= 5000) return
    gsap.to(lens.current, { r: 0, duration: 0.4, onUpdate: applyMask })
  }

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const reduced = prefersReducedMotion()
      const from = prevRef.current
      prevRef.current = step
      const reached = (n: number) => from < n && step >= n
      const tl = gsap.timeline({ defaults: { ease: EASE.cine }, delay: from < 0 ? 0.3 : 0 })
      gsap.fromTo(q('.js-text'), { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.8, delay: from < 0 ? 0.6 : 0.1 })
      if (reached(1)) {
        tl.fromTo(q('.js-flash'), { opacity: reduced ? 0.2 : 0.7 }, { opacity: 0, duration: 0.8 }).add(() => audio.sfx('impact'), 0)
        tl.to(q('.js-ill-thanos'), { y: 120, rotation: 8, svgOrigin: '1050 900', opacity: 0.6, duration: 1.2, ease: 'power2.in' }, 0.2)
      }
      if (reached(2)) {
        const host = root.current
        const b = host?.getBoundingClientRect()
        if (lens.current.x < 0 && b) {
          lens.current.x = b.width * 0.66
          lens.current.y = b.height * 0.6
        }
        tl.add(() => audio.sfx('reveal'))
          .to(lens.current, { r: Math.hypot(b?.width ?? 1600, b?.height ?? 900), duration: reduced ? 0.4 : 2.4, ease: 'power2.in', onUpdate: applyMask })
          .add(() => {
            lens.current.r = 9999
            applyMask()
          })
      }
      if (reached(3)) {
        tl.add(() => audio.sfx('whoosh'))
          .fromTo(q('.js-bubble'), { autoAlpha: 0, scale: 0.2, x: 0, y: 0 }, { autoAlpha: 0.9, scale: 1, x: () => (Math.random() - 0.5) * 120, y: () => -60 - Math.random() * 220, duration: 2.4, stagger: 0.04, ease: 'power2.out' })
          .to(q('.js-bubble'), { autoAlpha: 0, duration: 0.8 }, '-=0.6')
      }
      if (reached(4)) {
        tl.fromTo(q('.js-portal'), { autoAlpha: 0, scale: 0 }, { autoAlpha: 1, scale: 1, duration: 0.6, svgOrigin: '1050 560' })
          .to(q('.js-real-thanos, .js-gamora'), { autoAlpha: 0, duration: 0.6 }, '+=0.6')
          .to(q('.js-portal'), { autoAlpha: 0, scale: 0, duration: 0.5, svgOrigin: '1050 560' })
          .add(() => audio.sfx('thunder'), '<')
      }
      if (from < 0 && step > 0) tl.progress(1)
    },
    { scope: root, dependencies: [step] },
  )

  const tx = TEXT[Math.min(Math.max(step, 0), TEXT.length - 1)]

  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" onPointerMove={move} onPointerLeave={leave}>
      {/* REALIDAD (debajo) */}
      <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
        <rect width="1600" height="900" fill="#141a22" />
        <path d="M0 700 L200 640 L260 700 L420 600 L520 720 L700 660 L900 760 L1600 700 L1600 900 L0 900 Z" fill="#262c36" />
        <circle cx="1262" cy="636" r="150" fill="#FF2E3A" opacity="0.25" style={{ filter: 'blur(30px)' }} />
        {[180, 380, 620, 1380, 1480].map((x, i) => (
          <path key={x} d={`M${x} 900 L${x + 10} ${560 - i * 20} L${x + 40} ${600 - i * 10} L${x + 60} 900 Z`} fill="#2e3440" />
        ))}
        <g className="js-real-thanos">
          <Thanos gem />
        </g>
        <g className="js-gamora">
          <path d="M760 900 L770 690 Q780 650 810 650 Q840 650 846 690 L856 900 Z" fill="#1f3a2a" />
          <circle cx="808" cy="620" r="26" fill="#2f6a46" />
        </g>
        {Array.from({ length: 18 }, (_, i) => (
          <circle key={i} className="js-bubble" cx="808" cy="640" r={8 + (i % 4) * 4} fill="none" stroke="#bfe6ff" strokeWidth="2" opacity="0" />
        ))}
        <g className="js-portal" opacity="0">
          <circle cx="1050" cy="560" r="180" fill="none" stroke="#3D8BFF" strokeWidth="6" style={{ filter: 'drop-shadow(0 0 14px #3D8BFF)' }} />
        </g>
        <text x="80" y="120" fill="#FF2E3A" fontSize="22" letterSpacing="8" className="font-hud" opacity="0.7">
          REALIDAD
        </text>
      </svg>

      {/* ILUSIÓN (encima, enmascarada por la lente) */}
      <div className="js-illusion absolute inset-0">
        <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
          <defs>
            <linearGradient id="c05-fire" x1="0" y1="1" x2="0" y2="0">
              <stop offset="0" stopColor="#ff5a1a" />
              <stop offset="0.6" stopColor="#ffb340" stopOpacity="0.6" />
              <stop offset="1" stopColor="#ffd23f" stopOpacity="0" />
            </linearGradient>
          </defs>
          <rect width="1600" height="900" fill="#2a1006" />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <path key={i} d={`M${i * 210} 900 Q${i * 210 + 60} ${560 - (i % 3) * 60} ${i * 210 + 110} 900 Z`} fill="url(#c05-fire)" opacity="0.8">
              <animate attributeName="d" dur={`${1.4 + (i % 3) * 0.3}s`} repeatCount="indefinite" values={`M${i * 210} 900 Q${i * 210 + 60} ${560 - (i % 3) * 60} ${i * 210 + 110} 900 Z;M${i * 210} 900 Q${i * 210 + 40} ${500 - (i % 3) * 60} ${i * 210 + 110} 900 Z;M${i * 210} 900 Q${i * 210 + 60} ${560 - (i % 3) * 60} ${i * 210 + 110} 900 Z`} />
            </path>
          ))}
          <g>
            <path d="M560 900 L566 720 Q572 690 596 690 Q620 690 626 720 L632 900 Z" fill="#3a2a2a" />
            <circle cx="596" cy="660" r="22" fill="#d9c9b8" />
          </g>
          <g className="js-ill-thanos">
            <Thanos gem={false} />
          </g>
          <g>
            <path d="M760 900 L770 690 Q780 650 810 650 Q840 650 846 690 L856 900 Z" fill="#1f3a2a" />
            <circle cx="808" cy="620" r="26" fill="#2f6a46" />
          </g>
          <text x="80" y="120" fill="#ffb340" fontSize="22" letterSpacing="8" className="font-hud" opacity="0.7">
            LO QUE VEN
          </text>
        </svg>
      </div>
      <div className="js-lens pointer-events-none absolute left-0 top-0 rounded-full border-2 border-[#ff9b9b]/70 opacity-0" style={{ boxShadow: '0 0 2cqw rgb(255 46 58 / 0.4), inset 0 0 2cqw rgb(255 46 58 / 0.3)' }}>
        <span className="absolute -top-[2.6cqh] left-1/2 -translate-x-1/2 font-hud text-[0.7cqw] font-bold uppercase tracking-[0.35em] text-[#ff9b9b]">Realidad</span>
      </div>
      <div className="js-flash pointer-events-none absolute inset-0 bg-white opacity-0" />

      <div className="pointer-events-none absolute left-[5cqw] top-[8cqh]">
        <p className="font-hud text-[0.85cqw] font-bold uppercase tracking-[0.45em] text-[#FF2E3A]">Knowhere</p>
        <h2 className="mt-[0.6cqh] font-display text-[3.6cqw] uppercase leading-none text-white">La Gema de la Realidad</h2>
        {step < 2 && <p className="mt-[1cqh] font-hud text-[0.75cqw] font-bold uppercase tracking-[0.3em] text-white/50">Algo no encaja… pasa el ratón por la escena</p>}
      </div>

      <div className="pointer-events-none absolute bottom-[10cqh] left-[5cqw] w-[40cqw]">
        <div key={step} className="js-text border-l-[0.25cqw] border-[#FF2E3A] bg-black/65 px-[1.6cqw] py-[1.8cqh]">
          <p className="font-display text-[1.9cqw] uppercase leading-none text-white">{tx.t}</p>
          <p className="mt-[1cqh] font-body text-[1.2cqw] font-light leading-snug text-white/85">{tx.d}</p>
        </div>
      </div>

      {step >= 2 && <ThanosGauntlet gems={gemsUpTo(3)} fresh={step === 2 ? 'realidad' : null} className="pointer-events-none absolute right-[4cqw] top-[8cqh] h-[34cqh]" />}
    </div>
  )
}
