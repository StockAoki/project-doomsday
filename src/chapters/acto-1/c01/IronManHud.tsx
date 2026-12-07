import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { useRef } from 'react'
import { EASE } from '../../../animations/presets'
import { audio } from '../../../engine/audio'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { Split } from '../../../scenes/kit/Kit'
import { usePrevStep, useStepReveal } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'

/* ═══════════════════════════════════════════════════════════════
   Escena 2 · Iron Man
   Paso 0: el HUD arranca     Pasos 1–5: registros del expediente
   Paso 6: revelación final "I AM IRON MAN"
   ═══════════════════════════════════════════════════════════════ */

const HUD = '#8FE3FF'

const LOGS = [
  'Fabricante de armas multimillonario.',
  'Secuestrado y obligado a fabricar un misil.',
  'Con ayuda de Yinsen, construye una armadura y escapa.',
  'Decide que su tecnología proteja, no destruya.',
  'Revela al mundo su identidad.',
]

export const IRON_MAN_STEPS = LOGS.length + 2

function Reticle() {
  const ticks = Array.from({ length: 60 }, (_, i) => i)
  const coils = Array.from({ length: 10 }, (_, i) => i)
  return (
    <svg viewBox="0 0 400 400" className="h-full w-full overflow-visible" fill="none" aria-hidden>
      <g className="js-ring-a" style={{ transformOrigin: '200px 200px' }}>
        <circle cx="200" cy="200" r="190" stroke={HUD} strokeOpacity="0.35" strokeDasharray="2 10" />
        <path d="M200 10 A190 190 0 0 1 370 115" stroke={HUD} strokeWidth="3" strokeOpacity="0.8" />
        <path d="M30 285 A190 190 0 0 1 10 200" stroke={HUD} strokeWidth="3" strokeOpacity="0.6" />
      </g>
      <g className="js-ring-b" style={{ transformOrigin: '200px 200px' }}>
        {ticks.map((i) => (
          <line
            key={i}
            x1="200"
            y1="38"
            x2="200"
            y2={i % 5 === 0 ? 54 : 46}
            stroke={HUD}
            strokeOpacity={i % 5 === 0 ? 0.7 : 0.25}
            transform={`rotate(${i * 6} 200 200)`}
          />
        ))}
        <path d="M200 70 A130 130 0 0 1 330 200" stroke={HUD} strokeOpacity="0.5" strokeWidth="1.5" strokeDasharray="30 8" />
        <path d="M200 330 A130 130 0 0 1 70 200" stroke={HUD} strokeOpacity="0.5" strokeWidth="1.5" strokeDasharray="30 8" />
      </g>
      {/* Reactor */}
      <g className="js-core" style={{ transformOrigin: '200px 200px' }}>
        <circle cx="200" cy="200" r="78" stroke={HUD} strokeOpacity="0.7" strokeWidth="2" />
        <circle cx="200" cy="200" r="64" stroke={HUD} strokeOpacity="0.3" />
        {coils.map((i) => (
          <rect
            key={i}
            x="193"
            y="128"
            width="14"
            height="22"
            fill={HUD}
            fillOpacity="0.25"
            stroke={HUD}
            strokeOpacity="0.8"
            transform={`rotate(${i * 36} 200 200)`}
          />
        ))}
        <circle cx="200" cy="200" r="34" fill="url(#core)" />
        <circle cx="200" cy="200" r="34" stroke="#fff" strokeOpacity="0.9" strokeWidth="2" />
      </g>
      <defs>
        <radialGradient id="core">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="45%" stopColor={HUD} stopOpacity="0.9" />
          <stop offset="100%" stopColor={HUD} stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* Mira de objetivo */}
      <g className="js-target" stroke="#fff" strokeOpacity="0.85" strokeWidth="2">
        <path d="M110 110 h24 M110 110 v24" />
        <path d="M290 110 h-24 M290 110 v24" />
        <path d="M110 290 h24 M110 290 v-24" />
        <path d="M290 290 h-24 M290 290 v-24" />
      </g>
    </svg>
  )
}

export function IronManHud({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const prevRef = usePrevStep()
  useStepReveal(root, step)

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const reduced = prefersReducedMotion()
      const from = prevRef.current
      prevRef.current = step

      // Arranque del HUD (paso 0)
      if (from < 0 && step >= 0) {
        audio.sfx('boot')
        gsap.fromTo(q('.js-reticle'), { autoAlpha: 0, scale: reduced ? 1 : 0.6, rotate: reduced ? 0 : -60 }, { autoAlpha: 1, scale: 1, rotate: 0, duration: 1.8, ease: EASE.cine, delay: 0.2 })
        gsap.fromTo(q('.js-grid'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 2, delay: 0.1 })
        if (!reduced) {
          gsap.to(q('.js-ring-a'), { rotate: 360, duration: 40, ease: 'none', repeat: -1 })
          gsap.to(q('.js-ring-b'), { rotate: -360, duration: 70, ease: 'none', repeat: -1 })
          gsap.to(q('.js-core'), { scale: 1.04, duration: 1.6, ease: 'sine.inOut', yoyo: true, repeat: -1 })
          gsap.fromTo(q('.js-scanbar'), { xPercent: -100, autoAlpha: 0.9 }, { xPercent: 1100, duration: 3.6, ease: 'power1.inOut', repeat: -1, repeatDelay: 1.4, delay: 0.8 })
          gsap.to(q('.js-readout'), { opacity: 0.35, duration: 0.6, yoyo: true, repeat: -1, stagger: 0.3, ease: 'steps(2)' })
        }
      }

      // Registros 1–5: escaneo
      for (let i = Math.max(from + 1, 1); i <= Math.min(step, LOGS.length); i++) {
        audio.sfx('scan')
        const sweep = q(`.js-log-${i} .js-sweep`)
        gsap.fromTo(sweep, { scaleX: 0, transformOrigin: 'left' }, { scaleX: 1, duration: 0.35, ease: 'power2.in', delay: 0.1 })
        gsap.to(sweep, { scaleX: 0, transformOrigin: 'right', duration: 0.45, ease: 'power2.out', delay: 0.5 })
        gsap.fromTo(q('.js-target'), { scale: 1.25, transformOrigin: '200px 200px' }, { scale: 1, duration: 0.6, ease: EASE.cine })
      }

      // Final: I AM IRON MAN
      if (from < LOGS.length + 1 && step >= LOGS.length + 1) {
        const tl = gsap.timeline({ delay: from < 0 ? 1.2 : 0 })
        gsap.killTweensOf(q('.js-scanbar'))
        tl.to(q('.js-scanbar'), { autoAlpha: 0, duration: 0.3 })
        tl.to(q('.js-hud-layer'), { autoAlpha: 0.12, filter: reduced ? 'none' : 'blur(6px)', scale: reduced ? 1 : 0.96, duration: 0.8, ease: EASE.in })
          .add(() => audio.sfx('impact'), '-=0.2')
          .fromTo(q('.js-flash'), { autoAlpha: 0 }, { autoAlpha: reduced ? 0.2 : 0.85, duration: 0.12, ease: 'power4.in' }, '-=0.15')
          .to(q('.js-flash'), { autoAlpha: 0, duration: 1.2, ease: 'power2.out' })
          .set(q('.js-finale'), { autoAlpha: 1 }, '<')
          .fromTo(
            q('.js-finale .js-char'),
            { autoAlpha: 0, scale: reduced ? 1 : 1.8, filter: reduced ? 'none' : 'blur(16px)' },
            { autoAlpha: 1, scale: 1, filter: 'blur(0px)', duration: 1, stagger: reduced ? 0 : 0.05, ease: EASE.cine },
            '<',
          )
          .fromTo(q('.js-streak'), { scaleX: 0, autoAlpha: 1 }, { scaleX: 1, duration: 0.9, ease: EASE.heavy }, '<0.3')
          .to(q('.js-streak'), { autoAlpha: 0.35, duration: 1.2 })
          .fromTo(q('.js-finale-sub'), { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 1 }, '-=1')
          .fromTo(
            q('.js-finale .js-char'),
            { backgroundPosition: '100% 50%' },
            { backgroundPosition: '0% 50%', duration: 1.6, stagger: 0.05, ease: 'power2.inOut' },
            '-=0.6',
          )
      }
    },
    { scope: root, dependencies: [step] },
  )

  const current = Math.min(step, LOGS.length)

  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <div className="js-hud-layer absolute inset-0">
        {/* Plano técnico */}
        <div
          className="js-grid invisible absolute inset-y-0 left-0 w-[56cqw]"
          style={{
            backgroundImage: `linear-gradient(${HUD}14 1px, transparent 1px), linear-gradient(90deg, ${HUD}14 1px, transparent 1px)`,
            backgroundSize: '2.4cqw 2.4cqw',
            maskImage: 'radial-gradient(ellipse at 50% 50%, #000 30%, transparent 75%)',
          }}
        />
        {/* Barra de escaneo */}
        <div
          className="js-scanbar pointer-events-none absolute inset-y-0 left-0 w-[9cqw] opacity-0"
          style={{ background: `linear-gradient(90deg, transparent, ${HUD}22 70%, ${HUD}88 98%, transparent)` }}
        />

        {/* Retícula + reactor */}
        <div className="js-reticle invisible absolute left-[8cqw] top-1/2 aspect-square w-[38cqw] -translate-y-1/2">
          <div className="absolute inset-[18%] rounded-full" style={{ background: `radial-gradient(circle, ${HUD}40, transparent 65%)`, filter: 'blur(1.5cqw)' }} />
          <Reticle />
          {[
            ['top-[2%] -left-[2%]', 'Sistemas · en línea'],
            ['top-[2%] -right-[6%] text-right', 'Energía · 100%'],
            ['bottom-[2%] -left-[2%]', 'Prototipo 01'],
            ['bottom-[2%] -right-[6%] text-right', 'Blindaje · activo'],
          ].map(([pos, label]) => (
            <span
              key={label}
              className={`js-readout absolute ${pos} font-hud text-[0.8cqw] font-bold uppercase tracking-[0.35em]`}
              style={{ color: HUD }}
            >
              {label}
            </span>
          ))}
        </div>

        {/* Expediente */}
        <div className="absolute left-[54cqw] right-[6cqw] top-1/2 -translate-y-1/2">
          <p data-at={0} data-fx="fade" className="reveal-block font-hud text-[0.95cqw] font-bold uppercase tracking-[0.5em]" style={{ color: HUD }}>
            Expediente · Sujeto 01
          </p>
          <h2 data-at={0} data-fx="mask" className="reveal-block mt-[1.4cqh] font-display text-[5.6cqw] uppercase leading-none text-white">
            Tony Stark
          </h2>
          <ol className="mt-[3.5cqh] space-y-[1.4cqh]">
            {LOGS.map((log, i) => {
              const n = i + 1
              const latest = n === current
              return (
                <li
                  key={log}
                  data-at={n}
                  data-fx="slide-left"
                  className={`js-log-${n} reveal-block relative flex items-baseline gap-[1.2cqw] border-l-2 py-[0.6cqh] pl-[1.2cqw] transition-colors duration-500 ${
                    latest ? 'border-[var(--act-accent)]' : 'border-white/15'
                  }`}
                >
                  <span className="font-hud text-[0.85cqw] font-bold tracking-[0.2em]" style={{ color: HUD }}>
                    LOG.{String(n).padStart(2, '0')}
                  </span>
                  <span className={`font-body text-[1.65cqw] leading-snug transition-colors duration-500 ${latest ? 'text-white' : 'text-doom-silver/55'}`}>
                    {log}
                  </span>
                  <span className="js-sweep pointer-events-none absolute inset-0 origin-left scale-x-0" style={{ background: `linear-gradient(90deg, ${HUD}55, ${HUD}11)` }} />
                </li>
              )
            })}
          </ol>
        </div>
      </div>

      {/* Revelación final */}
      <div className="js-flash pointer-events-none invisible absolute inset-0 bg-[#FFE7B0]" />
      <div className="js-finale invisible absolute inset-0 flex flex-col items-center justify-center text-center">
        <div className="js-streak invisible absolute left-0 right-0 top-1/2 h-[2px] -translate-y-[7.5cqw]" style={{ background: 'linear-gradient(90deg, transparent, var(--act-accent), #fff, var(--act-accent), transparent)', boxShadow: '0 0 2cqw var(--act-accent)' }} />
        <h2 className="font-display text-[11cqw] uppercase leading-none tracking-[0.02em]">
          <Split text="I am Iron Man" by="char" itemClassName="text-act-metal" />
        </h2>
        <p className="js-finale-sub invisible mt-[3cqh] font-body text-[1.8cqw] font-light italic text-white/80">«Yo soy Iron Man»</p>
      </div>
    </div>
  )
}
