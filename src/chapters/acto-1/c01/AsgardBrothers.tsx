import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { useEffect, useRef } from 'react'
import { EASE } from '../../../animations/presets'
import { audio } from '../../../engine/audio'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { usePrevStep, useStepReveal } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'

/* ═══════════════════════════════════════════════════════════════
   Escena 5 · Thor y Loki
   Entrada Bifrost → Paso 0: Asgard y los Nueve Reinos
   Paso 1: los dos hermanos   Paso 2: el destierro (relámpago)
   Paso 3: el origen de Loki  Paso 4: hermanos, rivales, familia
   ═══════════════════════════════════════════════════════════════ */

const REALMS = ['Asgard', 'Midgard', 'Jotunheim', 'Vanaheim', 'Alfheim', 'Svartalfheim', 'Nidavellir', 'Muspelheim', 'Niflheim']
const THOR = '#F2C14E'
const LOKI = '#4CC47A'
const ICE = '#8FD0FF'

export const ASGARD_STEPS = 5

/** Rayo por desplazamiento de punto medio. */
function bolt(x: number, y0: number, y1: number): string {
  let pts: [number, number][] = [
    [x, y0],
    [x + gsap.utils.random(-6, 6), y1],
  ]
  let spread = 14
  for (let pass = 0; pass < 5; pass++) {
    const next: [number, number][] = []
    for (let i = 0; i < pts.length - 1; i++) {
      const [ax, ay] = pts[i]
      const [bx, by] = pts[i + 1]
      next.push([ax, ay], [(ax + bx) / 2 + gsap.utils.random(-spread, spread), (ay + by) / 2])
    }
    next.push(pts[pts.length - 1])
    pts = next
    spread *= 0.55
  }
  return 'M' + pts.map(([px, py]) => `${px.toFixed(1)} ${py.toFixed(1)}`).join(' L')
}

export function AsgardBrothers({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const prevRef = usePrevStep()
  const storm = useRef<gsap.core.Tween | null>(null)
  useStepReveal(root, step)
  useEffect(() => () => void storm.current?.kill(), [])

  const strike = (strong: boolean) => {
    const q = gsap.utils.selector(root)
    const paths = root.current?.querySelectorAll<SVGPathElement>('.js-bolt') ?? []
    paths.forEach((p, i) => p.setAttribute('d', bolt(gsap.utils.random(14, 40) + i * 4, 0, strong ? 100 : gsap.utils.random(55, 85))))
    const reduced = prefersReducedMotion()
    const tl = gsap.timeline()
    tl.set(q('.js-bolts'), { autoAlpha: 1 })
      .fromTo(q('.js-bolt'), { opacity: 1 }, { opacity: reduced ? 1 : 0.2, duration: 0.05, repeat: reduced ? 0 : 3, yoyo: true, ease: 'none' })
      .to(q('.js-bolts'), { autoAlpha: 0, duration: 0.5 })
      .fromTo(q('.js-sky-flash'), { autoAlpha: strong ? 0.55 : 0.18 }, { autoAlpha: 0, duration: strong ? 1.2 : 0.6, ease: 'power2.out' }, 0)
    if (strong) audio.sfx('thunder')
  }

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const reduced = prefersReducedMotion()
      const from = prevRef.current
      prevRef.current = step
      const reached = (n: number) => from < n && step >= n

      if (reached(0)) {
        // Bifrost
        audio.sfx('whoosh')
        const tl = gsap.timeline()
        if (!reduced) {
          tl.fromTo(q('.js-bifrost'), { scaleY: 0, scaleX: 1, autoAlpha: 1 }, { scaleY: 1, duration: 0.45, ease: 'power4.in' })
            .add(() => audio.sfx('impact'))
            .to(q('.js-bifrost'), { scaleX: 70, autoAlpha: 0, duration: 1.1, ease: 'power3.out' })
            .fromTo(q('.js-sky-flash'), { autoAlpha: 0.9 }, { autoAlpha: 0, duration: 1.4, ease: 'power2.out' }, '<')
        }
        tl.fromTo(q('.js-realms'), { autoAlpha: 0, scale: reduced ? 1 : 0.7 }, { autoAlpha: 1, scale: 1, duration: 1.6, ease: EASE.cine }, reduced ? 0 : '-=0.9')
          .fromTo(q('.js-realm'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5, stagger: 0.08 }, '-=1')
        if (!reduced) gsap.to(q('.js-ring'), { rotate: 360, duration: 120, ease: 'none', repeat: -1 })
      }

      if (reached(1)) {
        const h = root.current?.clientHeight ?? 800
        gsap.to(q('.js-realms'), { y: -h * 0.29, scale: 0.42, opacity: 0.55, duration: reduced ? 0.3 : 1.3, ease: EASE.heavy, delay: from < 0 ? 2 : 0 })
        gsap.to(q('.js-realm-caption'), { autoAlpha: 0, duration: 0.4 })
        gsap.fromTo(q('.js-thor'), { autoAlpha: 0, x: reduced ? 0 : -60 }, { autoAlpha: 1, x: 0, duration: 1.3, ease: EASE.cine, delay: from < 0 ? 2.4 : 0.5 })
        gsap.fromTo(q('.js-loki'), { autoAlpha: 0, x: reduced ? 0 : 60 }, { autoAlpha: 1, x: 0, duration: 1.3, ease: EASE.cine, delay: from < 0 ? 2.6 : 0.7 })
        gsap.fromTo(q('.js-divider'), { scaleY: 0 }, { scaleY: 1, duration: 1.4, ease: EASE.heavy, delay: from < 0 ? 2.4 : 0.5 })
      }

      if (reached(2)) {
        gsap.delayedCall(from < 0 ? 3.2 : 0.1, () => strike(true))
        gsap.to(q('.js-thor-name'), { y: 8, opacity: 0.75, duration: 1.2, ease: EASE.soft, delay: from < 0 ? 3.3 : 0.2 })
      }

      if (reached(3)) {
        gsap.to(q('.js-loki'), { '--loki': ICE, duration: 2, ease: 'sine.inOut', delay: from < 0 ? 3.4 : 0.2 })
        gsap.fromTo(q('.js-frostline'), { scaleX: 0 }, { scaleX: 1, duration: 1.6, ease: EASE.heavy, delay: from < 0 ? 3.4 : 0.2 })
        audio.sfx('reveal')
      }

      // Tormenta ambiental mientras los hermanos están en escena
      if (reached(1) && !reduced) {
        const loop = () => {
          if (!root.current) return
          strike(false)
          storm.current = gsap.delayedCall(gsap.utils.random(4, 7), loop)
        }
        storm.current = gsap.delayedCall(4, loop)
      }
    },
    { scope: root, dependencies: [step] },
  )

  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      {/* Bifrost y destellos */}
      <div
        className="js-bifrost pointer-events-none invisible absolute left-1/2 top-0 h-full w-[1.2cqw] origin-top -translate-x-1/2"
        style={{
          background: 'linear-gradient(90deg, #ff5f7e, #ffb35c, #fff27a, #7dffa8, #5ad1ff, #8f7dff, #ff7ad9)',
          filter: 'blur(0.3cqw)',
          boxShadow: '0 0 4cqw #9fdcff',
        }}
      />
      <div className="js-sky-flash pointer-events-none invisible absolute inset-0 bg-[#DDEBFF]" />
      <svg className="js-bolts pointer-events-none invisible absolute inset-y-0 left-0 h-full w-1/2" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
        {[0, 1].map((i) => (
          <path key={i} className="js-bolt" fill="none" stroke={i ? '#ffffff' : '#BFD9FF'} strokeWidth={i ? 0.25 : 0.9} style={{ filter: 'drop-shadow(0 0 1.2px #9fc4ff)' }} />
        ))}
      </svg>

      {/* Nueve Reinos */}
      <div className="js-realms invisible absolute left-1/2 top-[48%] aspect-square w-[40cqw] -translate-x-1/2 -translate-y-1/2">
        <div className="absolute inset-0">
          <svg viewBox="0 0 400 400" className="js-ring absolute inset-0 h-full w-full" fill="none" aria-hidden>
            <circle cx="200" cy="200" r="170" stroke={THOR} strokeOpacity="0.35" />
            <circle cx="200" cy="200" r="150" stroke="#7CA8FF" strokeOpacity="0.2" strokeDasharray="2 8" />
            {REALMS.map((_, i) => {
              const a = (i / REALMS.length) * Math.PI * 2 - Math.PI / 2
              return <line key={i} x1="200" y1="200" x2={200 + Math.cos(a) * 170} y2={200 + Math.sin(a) * 170} stroke="#7CA8FF" strokeOpacity="0.12" />
            })}
          </svg>
          {REALMS.map((r, i) => {
            const a = (i / REALMS.length) * Math.PI * 2 - Math.PI / 2
            return (
              <span
                key={r}
                className="js-realm absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center"
                style={{ left: `${50 + Math.cos(a) * 42.5}%`, top: `${50 + Math.sin(a) * 42.5}%` }}
              >
                <span
                  className="size-[0.9cqw] rotate-45 border"
                  style={{ borderColor: i === 0 ? THOR : '#9FC0FF', background: i === 0 ? THOR : 'transparent', boxShadow: i === 0 ? `0 0 1.4cqw ${THOR}` : undefined }}
                />
                <span className="mt-[0.6cqh] font-hud text-[0.8cqw] font-bold uppercase tracking-[0.2em] text-white/70">{r}</span>
              </span>
            )
          })}
        </div>
        <div className="absolute inset-0 grid place-items-center text-center">
          <div>
            <p className="font-regal text-[3.4cqw] font-black uppercase tracking-[0.12em]" style={{ color: THOR, textShadow: `0 0 2cqw ${THOR}66` }}>
              Asgard
            </p>
            <p className="font-hud text-[0.85cqw] font-bold uppercase tracking-[0.45em] text-white/60">Los Nueve Reinos</p>
          </div>
        </div>
      </div>
      <p className="js-realm-caption reveal-block absolute bottom-[13cqh] left-0 right-0 text-center font-body text-[1.7cqw] font-light text-white/85" data-at={0} data-fx="fade" data-delay="1.6">
        Odín, rey de Asgard, protege los Nueve Reinos.
      </p>

      {/* Hermanos */}
      <div className="js-divider pointer-events-none absolute bottom-[12cqh] left-1/2 top-[36cqh] w-px origin-top bg-gradient-to-b from-white/40 to-transparent" style={{ transform: 'scaleY(0)' }} />

      <div className="js-thor invisible absolute left-[6cqw] top-[38cqh] w-[38cqw]">
        <p className="font-hud text-[0.9cqw] font-bold uppercase tracking-[0.45em]" style={{ color: THOR }}>
          El heredero
        </p>
        <h3 className="js-thor-name font-display text-[7cqw] uppercase leading-none" style={{ color: '#fff', textShadow: `0 0 2.5cqw ${THOR}88` }}>
          Thor
        </h3>
        <p className="mt-[1.4cqh] font-body text-[1.7cqw] font-light text-white/85">Fuerte, valiente… y arrogante.</p>
        <p data-at={2} data-fx="rise" data-delay="0.4" className="reveal-block mt-[2.4cqh] border-l-2 pl-[1.2cqw] font-body text-[1.6cqw] leading-snug text-white" style={{ borderColor: THOR }}>
          <span className="font-hud text-[0.85cqw] font-bold uppercase tracking-[0.4em]" style={{ color: THOR }}>
            Desterrado
          </span>
          <br />
          Odín lo envía a la Tierra sin sus poderes, para que aprenda humildad.
        </p>
      </div>

      <div className="js-loki invisible absolute right-[6cqw] top-[38cqh] w-[38cqw] text-right" style={{ ['--loki' as string]: LOKI }}>
        <p className="font-hud text-[0.9cqw] font-bold uppercase tracking-[0.45em]" style={{ color: 'var(--loki)' }}>
          El hermano menor
        </p>
        <h3 className="font-display text-[7cqw] uppercase leading-none text-white" style={{ textShadow: '0 0 2.5cqw color-mix(in oklab, var(--loki) 55%, transparent)' }}>
          Loki
        </h3>
        <p className="mt-[1.4cqh] font-body text-[1.7cqw] font-light text-white/85">Astuto, siempre a la sombra de Thor.</p>
        <div className="js-frostline ml-auto mt-[2.4cqh] h-px w-[20cqw] origin-right" style={{ background: `linear-gradient(270deg, ${ICE}, transparent)`, transform: 'scaleX(0)' }} />
        <p data-at={3} data-fx="rise" data-delay="0.6" className="reveal-block mt-[1.4cqh] border-r-2 pr-[1.2cqw] font-body text-[1.6cqw] leading-snug text-white" style={{ borderColor: 'var(--loki)' }}>
          <span className="font-hud text-[0.85cqw] font-bold uppercase tracking-[0.4em]" style={{ color: 'var(--loki)' }}>
            La verdad
          </span>
          <br />
          No es hijo de Odín: es un Gigante de Hielo, adoptado de bebé.
        </p>
      </div>

      {/* Cierre */}
      <div data-at={4} data-fx="blur" className="reveal-block absolute bottom-[12cqh] left-0 right-0 text-center">
        <p className="font-display text-[3.4cqw] uppercase leading-none tracking-[0.04em]">
          <span style={{ color: THOR }}>Hermanos.</span> <span className="text-white">Rivales.</span>{' '}
          <span style={{ color: 'var(--act-glow)' }}>Familia.</span>
        </p>
        <p className="mt-[1.2cqh] font-body text-[1.4cqw] font-light italic text-white/65">Esa herida marcará todo lo que viene.</p>
      </div>
    </div>
  )
}
