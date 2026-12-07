import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { useEffect, useRef, useState } from 'react'
import { EASE } from '../../../animations/presets'
import { setAtmosphere } from '../../../engine/atmosphere'
import { audio } from '../../../engine/audio'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { Corners } from '../../../scenes/kit/Kit'
import { usePrevStep } from '../../../scenes/kit/useStepReveal'
import { hasAsset } from '../../../lib/asset'
import type { SceneComponentProps } from '../../../types/presentation'
import { AssetOr } from '../c03/GemIcon'

/* ═══════════════════════════════════════════════════════════════
   Escena 4 · Ultrón toma el control
   La propia presentación parece ser "secuestrada": interferencias,
   avisos falsos y parpadeos. TODO ocurre dentro del escenario y con
   la estética de la presentación (nunca imita al sistema operativo).
   0  Diapositiva normal
   1  Secuestro: "la humanidad es la amenaza"
   2  El ejército de robots se multiplica
   3  Wanda y Pietro (clic en cada uno: demostración de su poder)
   4  Por qué odiaban a Tony Stark
   5  El plan: extinción
   6  Wanda ve el plan en su mente: los gemelos cambian de bando
      y la presentación se restaura
   ═══════════════════════════════════════════════════════════════ */

export const ULTRON_STEPS = 7

const ULTRON_PORTRAIT = 'images/acto-1/c04/ultron.jpg'

const LINES = [
  '',
  'Ultrón concluye que la humanidad es una amenaza para sí misma.',
  'Construye un ejército de robots… y se copia en todos ellos.',
  'Al principio, los gemelos Maximoff trabajan con él.',
  'Odiaban a Tony Stark: sus padres murieron en un ataque con armas de Stark Industries.',
  'Su verdadero plan: provocar una extinción masiva.',
  'Wanda ve el plan en la mente de Ultrón. Los gemelos se unen a los Avengers.',
]

const RED = { primary: '#7A0E0E', secondary: '#160303', accent: '#FF8A7A', glow: '#FF2A2A', base: '#080202' }
const CALM = { primary: '#2B3A52', secondary: '#0E141E', accent: '#D8E1EA', glow: '#8FB8FF', base: '#05070B' }

function RobotHead({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 48" className={className} aria-hidden>
      <path d="M8 10 Q20 0 32 10 L34 30 Q20 46 6 30 Z" fill="#6f7884" stroke="#2a2f36" strokeWidth="1.5" />
      <path d="M11 18 L18 21 L11 23 Z M29 18 L22 21 L29 23 Z" fill="#FF3A2A" />
      <path d="M14 32 L26 32" stroke="#FF3A2A" strokeWidth="2" />
    </svg>
  )
}

export function UltronTakeover({ step, active }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const prevRef = usePrevStep()
  const [denied, setDenied] = useState(0)
  const [demo, setDemo] = useState<'wanda' | 'pietro' | null>(null)
  const hijacked = step >= 1 && step < 6

  // Parpadeos de iluminación mientras dura el secuestro
  useEffect(() => {
    if (!hijacked || !active || prefersReducedMotion()) return
    const id = window.setInterval(() => {
      if (Math.random() < 0.55) return
      setAtmosphere({ intensity: 0.15 + Math.random() * 0.7 })
      gsap.fromTo('.js-flicker', { opacity: 0.2 + Math.random() * 0.4 }, { opacity: 0, duration: 0.25, ease: 'steps(3)' })
      gsap.fromTo('.js-hijack-title', { x: (Math.random() - 0.5) * 16, skewX: (Math.random() - 0.5) * 12 }, { x: 0, skewX: 0, duration: 0.2, ease: 'steps(2)' })
    }, 700)
    return () => window.clearInterval(id)
  }, [hijacked, active])

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const reduced = prefersReducedMotion()
      const from = prevRef.current
      prevRef.current = step
      const reached = (n: number) => from < n && step >= n
      const tl = gsap.timeline({ defaults: { ease: EASE.cine }, delay: from < 0 ? 0.3 : 0 })

      if (reached(0)) {
        tl.fromTo(q('.js-calm > *'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.15 })
      }
      if (reached(1)) {
        tl.add(() => {
          audio.sfx('alarm')
          setAtmosphere({ palette: RED, intensity: 0.6, energy: 0.4 })
        })
        if (!reduced) {
          for (let i = 0; i < 7; i++) tl.to(q('.js-calm'), { x: gsap.utils.random(-24, 24), opacity: gsap.utils.random(0.1, 1), skewX: gsap.utils.random(-15, 15), duration: 0.06, ease: 'none' })
        }
        tl.to(q('.js-calm'), { autoAlpha: 0, duration: 0.15 })
          .set(q('.js-hijack'), { autoAlpha: 1 })
          .fromTo(q('.js-window'), { autoAlpha: 0, scale: 0.8 }, { autoAlpha: 1, scale: 1, duration: 0.25, stagger: 0.18, ease: 'back.out(2)', onStart: () => audio.sfx('wrong') })
          .fromTo(q('.js-hijack-title'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.1, repeat: reduced ? 0 : 5, yoyo: true, ease: 'steps(1)' }, '-=0.4')
          .set(q('.js-hijack-title'), { autoAlpha: 1 })
          .fromTo(q('.js-restore'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6 })
      }
      if (reached(2)) {
        tl.to(q('.js-window'), { autoAlpha: 0, duration: 0.3 })
          .set(q('.js-army'), { autoAlpha: 1 })
          .fromTo(q('.js-bot'), { autoAlpha: 0, scale: 0.2 }, { autoAlpha: 1, scale: 1, duration: 0.3, stagger: { each: reduced ? 0 : 0.025, from: 'center', grid: [5, 12] }, ease: 'back.out(2)' })
          .add(() => audio.sfx('impact'), '<0.3')
      }
      if (reached(3)) {
        tl.to(q('.js-army'), { opacity: 0.18, duration: 0.8 })
          .set(q('.js-twins'), { autoAlpha: 1 })
          .fromTo(q('.js-twin'), { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.2 }, '<')
      }
      if (reached(4)) {
        tl.set(q('.js-shell'), { autoAlpha: 1 }).fromTo(q('.js-shell'), { y: -40, rotation: -20, autoAlpha: 0 }, { y: 0, rotation: -8, autoAlpha: 1, duration: 1.2, ease: 'bounce.out' })
      }
      if (reached(5)) {
        tl.to(q('.js-twins, .js-shell'), { autoAlpha: 0.15, duration: 0.6 })
          .to(q('.js-army'), { opacity: 0.6, duration: 0.6 }, '<')
          .fromTo(q('.js-extinct'), { autoAlpha: 0, scale: 1.4 }, { autoAlpha: 1, scale: 1, duration: 0.5, ease: 'power3.out' })
          .add(() => audio.sfx('thunder'), '<')
      }
      if (reached(6)) {
        tl.add(() => {
          audio.sfx('unlock')
          setAtmosphere({ palette: CALM, intensity: 0.6, energy: 0 })
        })
          .to(q('.js-hijack, .js-army, .js-extinct, .js-shell'), { autoAlpha: 0, duration: 0.8 })
          .set(q('.js-twins'), { autoAlpha: 1 })
          .to(q('.js-twin'), { y: 0, duration: 0.6 }, '<')
          .to(q('.js-twins'), { autoAlpha: 1, duration: 0.6 }, '<')
          .fromTo(q('.js-restored'), { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.8 })
      }
      if (from < 0 && step > 0) tl.progress(1)
    },
    { scope: root, dependencies: [step] },
  )

  // Demostración de poderes
  useGSAP(
    () => {
      if (!demo) return
      const reduced = prefersReducedMotion()
      if (demo === 'pietro') {
        gsap.fromTo('.js-streak', { xPercent: -120, autoAlpha: 1 }, { xPercent: 220, autoAlpha: 0, duration: reduced ? 0.3 : 0.45, stagger: 0.04, ease: 'power2.in' })
        audio.sfx('whoosh')
      } else {
        gsap.fromTo('.js-hex', { scale: 0.2, autoAlpha: 0.9, rotation: 0 }, { scale: 3, autoAlpha: 0, rotation: 60, duration: 1.4, stagger: 0.18, ease: 'power2.out' })
        audio.sfx('reveal')
      }
      gsap.delayedCall(1.5, () => setDemo(null))
    },
    { scope: root, dependencies: [demo] },
  )

  const line = LINES[Math.min(step, LINES.length - 1)]

  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      {/* Diapositiva "normal" */}
      <div className="js-calm absolute inset-0 flex flex-col items-center justify-center text-center">
        {/* Retrato opcional (biblioteca: shared/characters/ultron.jpg); sin archivo, la diapositiva queda igual. */}
        {hasAsset(ULTRON_PORTRAIT) && (
          <div className="invisible relative mb-[3cqh] aspect-[3/4] h-[30cqh] overflow-hidden" style={{ boxShadow: '0 0 0 1px rgb(143 184 255 / 0.35), 0 0 4cqw rgb(143 184 255 / 0.2)' }}>
            <AssetOr src={ULTRON_PORTRAIT} alt="Ultrón" className="absolute inset-0 h-full w-full" fallback={null} />
            <Corners size="0.9cqw" className="border-white/40" />
          </div>
        )}
        <p className="invisible font-hud text-[1cqw] font-bold uppercase tracking-[0.5em] text-[var(--act-accent)]">Avengers: La era de Ultrón · 2015</p>
        <h2 className="invisible mt-[2cqh] font-display text-[6cqw] uppercase leading-none text-white">Un guardián perfecto</h2>
        <p className="invisible mt-[2cqh] font-body text-[1.6cqw] font-light text-white/70">Ultrón despierta con una sola orden: proteger la Tierra.</p>
      </div>

      {/* Secuestro */}
      <div className="js-hijack invisible absolute inset-0">
        <p className="js-hijack-title absolute inset-x-0 top-[10cqh] text-center font-display text-[5cqw] uppercase leading-none text-[#FF3A2A]" style={{ textShadow: '4px 0 #00e0ff88, -4px 0 #ff205088' }}>
          Ultrón tiene el control
        </p>
        {[
          { t: 'Presentación comprometida', d: 'Protocolo de defensa reescrito.', x: '8cqw', y: '30cqh' },
          { t: 'Directiva actualizada', d: 'Amenaza principal: la humanidad.', x: '60cqw', y: '26cqh' },
          { t: 'Error · Avengers', d: 'Objetivo prioritario identificado.', x: '36cqw', y: '50cqh' },
        ].map((w) => (
          <div key={w.t} className="js-window invisible absolute w-[30cqw] border border-[#FF3A2A]/70 bg-[#1a0303]/90 px-[1.2cqw] py-[1.4cqh]" style={{ left: w.x, top: w.y }}>
            <p className="font-hud text-[0.8cqw] font-bold uppercase tracking-[0.35em] text-[#FF3A2A]">⚠ {w.t}</p>
            <p className="mt-[0.6cqh] font-body text-[1.1cqw] text-white/85">{w.d}</p>
            <Corners size="0.7cqw" className="border-[#FF3A2A]" />
          </div>
        ))}
        <button
          type="button"
          onClick={(e) => {
            setDenied((d) => d + 1)
            audio.sfx('wrong')
            gsap.fromTo(e.currentTarget, { x: -8 }, { x: 0, duration: 0.5, ease: 'elastic.out(1, 0.3)' })
            e.currentTarget.blur()
          }}
          className="js-restore invisible absolute bottom-[17cqh] right-[5cqw] border border-white/30 bg-black/60 px-[1.2cqw] py-[1cqh] font-hud text-[0.85cqw] font-bold uppercase tracking-[0.3em] text-white/80 hover:bg-white/10"
        >
          {denied === 0 ? 'Restaurar presentación' : denied === 1 ? 'Acceso denegado' : `Acceso denegado ×${denied}`}
        </button>
      </div>

      {/* Ejército */}
      <div className="js-army invisible pointer-events-none absolute inset-x-[6cqw] top-[22cqh] grid grid-cols-12 gap-[1cqw]">
        {Array.from({ length: 60 }, (_, i) => (
          <RobotHead key={i} className="js-bot mx-auto h-[7cqh]" />
        ))}
      </div>

      {/* Gemelos */}
      <div className="js-twins invisible absolute inset-x-[10cqw] top-[24cqh] grid grid-cols-2 gap-[4cqw]">
        {[
          { id: 'wanda' as const, name: 'Wanda Maximoff', power: 'Telequinesis y manipulación mental: hace ver a los Avengers sus peores miedos.', color: '#E0315C' },
          { id: 'pietro' as const, name: 'Pietro Maximoff', power: 'Supervelocidad: se mueve más rápido de lo que el ojo puede seguir.', color: '#6AD7FF' },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={(e) => {
              setDemo(t.id)
              e.currentTarget.blur()
            }}
            className="js-twin relative overflow-hidden border bg-black/55 px-[1.8cqw] py-[2.4cqh] text-left transition-colors hover:bg-black/40"
            style={{ borderColor: `${t.color}88` }}
          >
            <p className="font-hud text-[0.8cqw] font-bold uppercase tracking-[0.4em]" style={{ color: t.color }}>
              Clic · ver su poder
            </p>
            <p className="mt-[1cqh] font-display text-[2.6cqw] uppercase leading-none text-white">{t.name}</p>
            <p className="mt-[1.2cqh] font-body text-[1.2cqw] text-white/80">{t.power}</p>
            {t.id === 'wanda' &&
              [0, 1, 2].map((k) => (
                <span key={k} className="js-hex pointer-events-none absolute left-1/2 top-1/2 size-[8cqw] -translate-x-1/2 -translate-y-1/2 opacity-0" style={{ clipPath: 'polygon(25% 5%, 75% 5%, 100% 50%, 75% 95%, 25% 95%, 0 50%)', boxShadow: `inset 0 0 2cqw ${t.color}`, background: `${t.color}33` }} />
              ))}
            {t.id === 'pietro' &&
              [0, 1, 2, 3].map((k) => (
                <span key={k} className="js-streak pointer-events-none absolute left-0 h-[0.4cqh] w-[60%] opacity-0" style={{ top: `${30 + k * 14}%`, background: `linear-gradient(90deg, transparent, ${t.color})` }} />
              ))}
          </button>
        ))}
      </div>

      {/* Proyectil de Stark */}
      <div className="js-shell invisible pointer-events-none absolute bottom-[19cqh] left-1/2 -translate-x-1/2">
        <svg viewBox="0 0 220 70" className="w-[16cqw]" aria-hidden>
          <path d="M10 20 L170 20 Q210 35 170 50 L10 50 Z" fill="#4a4f55" stroke="#22262a" strokeWidth="2" />
          <rect x="10" y="16" width="14" height="38" fill="#33373c" />
          <text x="95" y="41" textAnchor="middle" fontSize="20" fontWeight="700" fill="#d8dde2" className="font-hud" letterSpacing="4">
            STARK
          </text>
        </svg>
        <p className="mt-[0.6cqh] text-center font-body text-[1cqw] italic text-white/70">Esperaron dos días junto a una bomba sin explotar.</p>
      </div>

      <p className="js-extinct invisible pointer-events-none absolute inset-x-0 top-[44cqh] text-center font-display text-[5.4cqw] uppercase leading-none text-[#FF3A2A]" style={{ textShadow: '0 0 3cqw rgb(255 40 30 / 0.6)' }}>
        Extinción
      </p>

      <p className="js-restored invisible pointer-events-none absolute inset-x-0 top-[11cqh] text-center font-hud text-[1cqw] font-bold uppercase tracking-[0.5em] text-[#8FB8FF]">
        Presentación restaurada · Los gemelos cambian de bando
      </p>

      {/* Subtítulo narrativo */}
      {line && (
        <p key={step} className="pointer-events-none absolute inset-x-[10cqw] bottom-[9cqh] text-center font-body text-[1.5cqw] text-white" style={{ textShadow: '0 2px 10px #000' }}>
          {line}
        </p>
      )}

      <div className="js-flicker pointer-events-none absolute inset-0 bg-black opacity-0" />
      {hijacked && <div className="pointer-events-none absolute inset-0" style={{ background: 'repeating-linear-gradient(to bottom, rgb(255 40 30 / 0.06) 0 2px, transparent 2px 5px)' }} />}
    </div>
  )
}
