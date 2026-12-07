import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { useRef } from 'react'
import { EASE } from '../../../animations/presets'
import { audio } from '../../../engine/audio'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { Split } from '../../../scenes/kit/Kit'
import { deferAtmosphere, usePrevStep } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'

/* ═══════════════════════════════════════════════════════════════
   Escena 9 · Transición final
   Paso 0: "Seis héroes." — seis columnas de luz
   Paso 1: "Una amenaza." — una sombra cae desde arriba
   Paso 2: "Una oportunidad…" — las luces convergen
   Paso 3: anuncio del Capítulo 02
   ═══════════════════════════════════════════════════════════════ */

const PILLARS = [
  { name: 'Iron Man', color: '#E0A42B' },
  { name: 'Capitán América', color: '#5B8CFF' },
  { name: 'Thor', color: '#9FD3FF' },
  { name: 'Hulk', color: '#7CFF4F' },
  { name: 'Black Widow', color: '#FF5A5F' },
  { name: 'Hawkeye', color: '#B48CFF' },
]

const LINES = ['Seis héroes.', 'Una amenaza.', 'Una oportunidad para salvar el mundo.']

export const FINAL_STEPS = LINES.length + 1

export function FinalCall({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const prevRef = usePrevStep()

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const reduced = prefersReducedMotion()
      const from = prevRef.current
      prevRef.current = step
      const reached = (n: number) => from < n && step >= n
      const base = from < 0 ? 0.4 : 0
      const tl = gsap.timeline({ defaults: { ease: EASE.cine }, delay: base })

      const showLine = (i: number) => {
        tl.to(q('.js-line'), { opacity: (k: number) => (k < i ? 0.35 : 1), duration: 0.6 }, '<')
        tl.fromTo(
          q(`.js-line-${i} .js-word`),
          { yPercent: 110 },
          { yPercent: 0, duration: 0.9, stagger: reduced ? 0 : 0.08 },
          '<',
        )
        tl.set(q(`.js-line-${i}`), { autoAlpha: 1 }, '<')
      }

      if (reached(0)) {
        deferAtmosphere({ intensity: 0.5 })
        showLine(0)
        tl.fromTo(
          q('.js-pillar'),
          { scaleY: 0, autoAlpha: 1 },
          { scaleY: 1, duration: reduced ? 0.3 : 1.4, stagger: reduced ? 0 : 0.14, ease: EASE.heavy },
          '<0.2',
        )
          .fromTo(q('.js-pillar-label'), { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.1 }, '-=0.8')
          .add(() => audio.sfx('reveal'), '<')
      }

      if (reached(1)) {
        showLine(1)
        tl.fromTo(q('.js-threat'), { autoAlpha: 0, yPercent: -30 }, { autoAlpha: 1, yPercent: 0, duration: reduced ? 0.3 : 2, ease: EASE.soft }, '<')
          .add(() => audio.sfx('thunder'), '<')
        if (!reduced) {
          tl.to(q('.js-pillar'), { opacity: 0.35, duration: 0.08, repeat: 5, yoyo: true, stagger: 0.04, ease: 'none' }, '<0.2')
        }
        tl.to(q('.js-pillar'), { opacity: 0.55, duration: 0.6 })
      }

      if (reached(2)) {
        showLine(2)
        deferAtmosphere({ intensity: 1, energy: 0.35 })
        tl.to(q('.js-threat'), { autoAlpha: 0.25, duration: 1.2 }, '<')
          .to(q('.js-pillar'), { opacity: 1, duration: 0.6 }, '<')
          .to(q('.js-pillar'), { scaleX: 1.8, duration: 0.6, ease: 'power2.out' }, '<0.3')
          .add(() => audio.sfx('impact'))
          .fromTo(q('.js-flash'), { autoAlpha: 0 }, { autoAlpha: reduced ? 0.15 : 0.6, duration: 0.15, ease: 'power4.in' })
          .to(q('.js-flash'), { autoAlpha: 0, duration: 1.4, ease: 'power2.out' })
      }

      if (reached(3)) {
        deferAtmosphere({ energy: 0 })
        const cx = (root.current?.clientWidth ?? 1200) / 2
        tl.to(q('.js-lines'), { autoAlpha: 0, y: -20, filter: reduced ? 'none' : 'blur(8px)', duration: 0.7, ease: EASE.in })
          .to(
            q('.js-pillar-col'),
            {
              x: (_i: number, el: HTMLElement) => cx - (el.getBoundingClientRect().left - (root.current?.getBoundingClientRect().left ?? 0)) - el.offsetWidth / 2,
              duration: reduced ? 0.3 : 1.2,
              ease: EASE.heavy,
            },
            '<',
          )
          .to(q('.js-pillar-label'), { autoAlpha: 0, duration: 0.3 }, '<')
          .to(q('.js-pillar-col'), { autoAlpha: 0, duration: 0.6 }, '-=0.3')
          .to(q('.js-threat'), { autoAlpha: 0, duration: 0.6 }, '<')
          .set(q('.js-next'), { autoAlpha: 1 })
          .fromTo(q('.js-next-kicker'), { autoAlpha: 0, letterSpacing: '1.2em' }, { autoAlpha: 1, letterSpacing: '0.55em', duration: 1.2 })
          .fromTo(
            q('.js-next .js-char'),
            { autoAlpha: 0, scale: reduced ? 1 : 1.6, filter: reduced ? 'none' : 'blur(12px)' },
            { autoAlpha: 1, scale: 1, filter: 'blur(0px)', duration: 1, stagger: reduced ? 0 : 0.04 },
            '-=0.8',
          )
          .fromTo(q('.js-next .js-char'), { backgroundPosition: '100% 50%' }, { backgroundPosition: '0% 50%', duration: 1.6, stagger: 0.04, ease: 'power2.inOut' }, '-=0.3')
          .fromTo(q('.js-next-hint'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8 }, '-=1')
          .add(() => audio.sfx('impact'), 1)
      }
    },
    { scope: root, dependencies: [step] },
  )

  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <div
        className="js-threat pointer-events-none invisible absolute inset-x-0 top-0 h-[60cqh]"
        style={{ background: 'radial-gradient(ellipse at 50% 0%, rgb(120 30 160 / 0.55), rgb(60 0 40 / 0.35) 40%, transparent 70%)' }}
      />

      {/* Frases */}
      <div className="js-lines absolute inset-x-0 top-[13cqh] text-center">
        {LINES.map((line, i) => (
          <p
            key={line}
            className={`js-line js-line-${i} invisible font-display uppercase leading-[1.05] text-white ${i === 2 ? 'mt-[1cqh] text-[3.6cqw]' : 'text-[4.6cqw]'}`}
            style={i === 1 ? { color: '#E9A8FF', textShadow: '0 0 2cqw rgb(150 40 200 / 0.6)' } : undefined}
          >
            <Split text={line} />
          </p>
        ))}
      </div>

      {/* Columnas de luz */}
      <div className="absolute inset-x-[16cqw] bottom-[13cqh] top-[52cqh] flex justify-between">
        {PILLARS.map((p) => (
          <div key={p.name} className="js-pillar-col relative flex w-[2cqw] flex-col items-center">
            <div
              className="js-pillar invisible w-full flex-1 origin-bottom"
              style={{
                background: `linear-gradient(to top, ${p.color}, ${p.color}55 60%, transparent)`,
                boxShadow: `0 0 2.5cqw ${p.color}88`,
                filter: 'blur(0.15cqw)',
              }}
            />
            <span className="js-pillar-label invisible mt-[1.6cqh] whitespace-nowrap font-hud text-[0.8cqw] font-bold uppercase tracking-[0.25em]" style={{ color: p.color }}>
              {p.name}
            </span>
          </div>
        ))}
      </div>

      <div className="js-flash pointer-events-none invisible absolute inset-0 bg-white" />

      {/* Próximo capítulo */}
      <div className="js-next invisible absolute inset-0 flex flex-col items-center justify-center text-center">
        <p className="js-next-kicker font-hud text-[1.1cqw] font-bold uppercase tracking-[0.55em] text-[var(--act-accent)]">Próximo capítulo · 02</p>
        <h2 className="mt-[2.4cqh] font-display text-[8.5cqw] uppercase leading-none">
          <Split text="Nacen los Avengers" by="char" itemClassName="text-act-metal" />
        </h2>
        <p className="js-next-hint mt-[4cqh] font-hud text-[0.9cqw] font-bold uppercase tracking-[0.4em] text-white/45">Espacio para cerrar el capítulo</p>
      </div>
    </div>
  )
}
