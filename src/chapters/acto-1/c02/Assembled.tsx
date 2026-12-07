import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { useRef } from 'react'
import { EASE } from '../../../animations/presets'
import { unlockAchievement } from '../../../engine/achievements'
import { audio } from '../../../engine/audio'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { hasAsset } from '../../../lib/asset'
import { Split } from '../../../scenes/kit/Kit'
import { deferAtmosphere, usePrevStep } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { AssetOr } from '../c03/GemIcon'
import { HEROES, HERO_ORDER, type HeroId } from './heroData'
import { Emblem } from './heroes'

/* ═══════════════════════════════════════════════════════════════
   Escena 6 · Los Avengers finalmente unidos
   Arco 3D de los seis que se balancea (homenaje al plano circular).
   0  El círculo se forma
   1  "Individualmente eran héroes."  (se separan)
   2  "Juntos se convirtieron en los Avengers."  (convergen)
   3  Logro: Iniciativa Avengers completada
   ═══════════════════════════════════════════════════════════════ */

export const ASSEMBLED_STEPS = 4
const GOLD = '#F2C14E'
/** Retratos opcionales (alias del catálogo → shared/characters). Sin archivo: la tarjeta con el emblema grande, como antes. */
const portrait = (id: HeroId) => `images/acto-1/c02/cast/${id}.jpg`

export function Assembled({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const prevRef = usePrevStep()
  const spin = useRef<gsap.core.Tween | null>(null)

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const reduced = prefersReducedMotion()
      const from = prevRef.current
      prevRef.current = step
      const reached = (n: number) => from < n && step >= n
      const tl = gsap.timeline({ defaults: { ease: EASE.cine }, delay: from < 0 ? 0.3 : 0 })
      const ring = q('.js-ring')[0]

      if (reached(0)) {
        deferAtmosphere({ intensity: 0.7 })
        tl.fromTo(q('.js-floor'), { autoAlpha: 0, scale: 0.5 }, { autoAlpha: 1, scale: 1, duration: 1.6 })
          .fromTo(q('.js-panel'), { autoAlpha: 0, y: 80 }, { autoAlpha: 1, y: 0, duration: 1.2, stagger: 0.1 }, '<0.2')
          .fromTo(ring, { '--r': '80cqw' }, { '--r': '48cqw', duration: 2.2, ease: EASE.heavy }, '<')
          .add(() => audio.sfx('whoosh'), '<0.3')
        if (!reduced) {
          gsap.fromTo(q('.js-arc'), { rotationY: -40 }, { rotationY: 0, duration: 3, ease: 'power3.out', delay: 0.3 })
          spin.current = gsap.to(q('.js-arc'), { rotationY: 6, duration: 7, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: 3.3 })
        }
      }

      if (reached(1)) {
        tl.set(q('.js-line-1'), { autoAlpha: 1 })
          .fromTo(q('.js-line-1 .js-word'), { yPercent: 110 }, { yPercent: 0, duration: 1, stagger: 0.08 })
          .to(ring, { '--r': '62cqw', duration: 1.6, ease: EASE.heavy }, '<')
          .to(q('.js-panel'), { opacity: 0.55, duration: 1 }, '<')
          .add(() => audio.sfx('reveal'), '<')
      }

      if (reached(2)) {
        deferAtmosphere({ intensity: 1, energy: 0.5 })
        tl.to(q('.js-line-1'), { opacity: 0.4, duration: 0.6 })
          .to(ring, { '--r': '39cqw', duration: 1.4, ease: EASE.heavy }, '<')
          .to(q('.js-panel'), { opacity: 1, duration: 0.8 }, '<')
          .to(q('.js-panel-glow'), { opacity: 1, duration: 0.8 }, '<0.6')
          .add(() => audio.sfx('impact'))
          .fromTo(q('.js-flash'), { autoAlpha: 0 }, { autoAlpha: reduced ? 0.15 : 0.5, duration: 0.12 }, '<')
          .to(q('.js-flash'), { autoAlpha: 0, duration: 1.2 })
          .to(q('.js-floor'), { scale: 1.25, opacity: 1, duration: 1.2 }, '<')
          .set(q('.js-line-2'), { autoAlpha: 1 }, '<')
          .fromTo(q('.js-line-2a'), { autoAlpha: 0, letterSpacing: '1em' }, { autoAlpha: 1, letterSpacing: '0.4em', duration: 1.2 }, '<')
          .fromTo(
            q('.js-line-2 .js-char'),
            { autoAlpha: 0, yPercent: reduced ? 0 : 60, scale: reduced ? 1 : 1.3 },
            { autoAlpha: 1, yPercent: 0, scale: 1, duration: 1, stagger: reduced ? 0 : 0.05 },
            '<0.3',
          )
          .fromTo(q('.js-line-2 .js-char'), { backgroundPosition: '100% 50%' }, { backgroundPosition: '0% 50%', duration: 1.6, stagger: 0.04, ease: 'power2.inOut' }, '-=0.4')
          .add(() => deferAtmosphere({ energy: 0.1 }))
      }

      if (reached(3)) {
        spin.current?.timeScale(0.4)
        tl.to(q('.js-stage3d'), { autoAlpha: 0.2, scale: 0.85, duration: 1.2, ease: EASE.heavy })
          .to(q('.js-line-1, .js-line-2'), { autoAlpha: 0, duration: 0.8 }, '<')
          .set(q('.js-badge'), { autoAlpha: 1 })
          .fromTo(q('.js-badge-hex'), { scale: 0, rotation: -120 }, { scale: 1, rotation: 0, duration: 1.1, ease: 'back.out(1.6)' })
          .add(() => {
            unlockAchievement('iniciativa-avengers', { replay: true })
            deferAtmosphere({ energy: 0.6 })
          }, '-=0.4')
          .fromTo(q('.js-badge-ray'), { scaleY: 0, autoAlpha: 0 }, { scaleY: 1, autoAlpha: 1, duration: 0.8, stagger: 0.03, ease: 'power3.out' }, '<')
          .fromTo(q('.js-badge-text > *'), { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.12 }, '-=0.4')
          .fromTo(q('.js-badge-shine'), { xPercent: -150 }, { xPercent: 250, duration: 1.4, ease: 'power2.inOut' }, '-=0.6')
          .add(() => deferAtmosphere({ energy: 0 }), '+=1')
        if (!reduced) gsap.to(q('.js-badge-rays'), { rotation: 360, duration: 40, repeat: -1, ease: 'none' })
      }

      if (from < 0 && step > 0) tl.progress(1)
    },
    { scope: root, dependencies: [step] },
  )

  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      {/* Línea 1 */}
      <p className="js-line-1 invisible absolute inset-x-0 top-[9cqh] text-center font-display text-[3.4cqw] uppercase leading-none text-white">
        <Split text="Individualmente eran héroes." />
      </p>

      {/* Carrusel */}
      <div className="js-stage3d absolute inset-x-0 top-[18cqh] h-[50cqh]" style={{ perspective: '90cqw' }}>
        <div
          className="js-floor invisible absolute left-1/2 top-[80%] h-[14cqh] w-[60cqw] -translate-x-1/2 rounded-[50%]"
          style={{ background: `radial-gradient(ellipse, ${GOLD}44, transparent 65%)`, filter: 'blur(1cqw)' }}
        />
        <div className="js-ring absolute left-1/2 top-1/2" style={{ transformStyle: 'preserve-3d', ['--r' as string]: '48cqw', transform: 'rotateX(-6deg) translateZ(calc(var(--r) * -1))' }}>
          <div className="js-arc" style={{ transformStyle: 'preserve-3d' }}>
            {HERO_ORDER.map((id, i) => {
              const h = HEROES[id]
              const src = portrait(id)
              const photo = hasAsset(src)
              return (
                <div
                  key={id}
                  className="js-panel invisible absolute left-[-5.5cqw] top-[-16cqh] h-[32cqh] w-[11cqw]"
                  style={{ transform: `rotateY(${(i - 2.5) * 15}deg) translateZ(var(--r))` }}
                >
                  <div
                    className="bevel relative flex h-full w-full flex-col items-center justify-between overflow-hidden border py-[2.4cqh]"
                    style={{ borderColor: `${h.color}88`, background: `linear-gradient(180deg, ${h.color}40, #05070B 70%)` }}
                  >
                    {photo && (
                      <>
                        <AssetOr src={src} alt={`${h.alias} (${h.name})`} className="absolute inset-0 h-full w-full" fallback={null} />
                        {/* Velo del color del héroe arriba y degradado oscuro abajo: los nombres siempre legibles. */}
                        <div className="absolute inset-0" style={{ background: `linear-gradient(180deg, ${h.color}38 0%, transparent 30%, rgb(5 7 11 / 0.55) 55%, rgb(5 7 11 / 0.92) 78%, #05070B 100%)` }} />
                        <div className="absolute inset-0 mix-blend-color" style={{ background: h.color, opacity: 0.12 }} />
                      </>
                    )}
                    <div className="js-panel-glow absolute inset-0 opacity-0" style={{ boxShadow: `inset 0 0 2.5cqw ${GOLD}66`, background: `linear-gradient(0deg, ${GOLD}22, transparent 50%)` }} />
                    {photo ? <span /> : <Emblem id={id} className="relative size-[5cqw]" />}
                    <div className="relative flex flex-col items-center text-center">
                      {photo && <Emblem id={id} className="mb-[1cqh] size-[2.2cqw] drop-shadow-[0_0_0.6cqw_rgb(0_0_0/0.9)]" />}
                      <p className="font-display text-[1.35cqw] uppercase leading-none text-white" style={photo ? { textShadow: '0 0.15cqw 0.6cqw rgb(0 0 0 / 0.9)' } : undefined}>{h.alias}</p>
                      <p className="mt-[0.6cqh] font-hud text-[0.65cqw] font-bold uppercase tracking-[0.2em]" style={{ color: photo ? 'rgb(255 255 255 / 0.75)' : 'rgb(255 255 255 / 0.55)' }}>{h.name}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Línea 2 */}
      <div className="js-line-2 invisible absolute inset-x-0 bottom-[8cqh] text-center">
        <p className="js-line-2a font-hud text-[1.3cqw] font-bold uppercase tracking-[0.4em] text-white/80">Juntos se convirtieron en</p>
        <h2 className="mt-[1cqh] font-display text-[7cqw] uppercase leading-none">
          <Split text="Los Avengers" by="char" itemClassName="text-act-metal" />
        </h2>
      </div>

      {/* Logro */}
      <div className="js-badge pointer-events-none invisible absolute inset-0 grid place-items-center">
        <div className="relative flex flex-col items-center">
          <div className="js-badge-rays absolute left-1/2 top-[11cqw] size-0">
            {Array.from({ length: 16 }, (_, i) => (
              <span
                key={i}
                className="js-badge-ray absolute bottom-0 left-[-0.1cqw] h-[16cqw] w-[0.2cqw] origin-bottom"
                style={{ transform: `rotate(${i * 22.5}deg)`, background: `linear-gradient(to top, ${GOLD}aa, transparent)` }}
              />
            ))}
          </div>
          <div className="js-badge-hex relative grid size-[22cqw] place-items-center">
            <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden>
              <polygon points="100,8 180,54 180,146 100,192 20,146 20,54" fill="#0B0A05" stroke={GOLD} strokeWidth="4" />
              <polygon points="100,26 164,63 164,137 100,174 36,137 36,63" fill="none" stroke={GOLD} strokeOpacity="0.45" strokeWidth="1.5" />
            </svg>
            <div className="relative grid grid-cols-3 gap-[0.6cqw]">
              {HERO_ORDER.map((id) => (
                <Emblem key={id} id={id} className="size-[2.8cqw]" color={GOLD} />
              ))}
            </div>
            <div className="absolute inset-0 overflow-hidden" style={{ clipPath: 'polygon(50% 4%, 90% 27%, 90% 73%, 50% 96%, 10% 73%, 10% 27%)' }}>
              <span className="js-badge-shine absolute inset-y-0 left-0 w-1/3" style={{ background: 'linear-gradient(100deg, transparent, rgb(255 240 200 / 0.35), transparent)' }} />
            </div>
          </div>
          <div className="js-badge-text mt-[3cqh] text-center">
            <p className="font-hud text-[1cqw] font-bold uppercase tracking-[0.55em]" style={{ color: GOLD }}>
              Logro desbloqueado
            </p>
            <p className="mt-[1cqh] font-display text-[3.4cqw] uppercase leading-none text-white">Iniciativa Avengers completada</p>
          </div>
        </div>
      </div>

      <div className="js-flash pointer-events-none invisible absolute inset-0" style={{ background: `radial-gradient(circle at 50% 45%, #FFF4D0, ${GOLD} 35%, transparent 70%)` }} />
    </div>
  )
}
