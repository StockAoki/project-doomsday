import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { useRef } from 'react'
import { EASE } from '../../../animations/presets'
import { audio } from '../../../engine/audio'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { Corners } from '../../../scenes/kit/Kit'
import { deferAtmosphere, usePrevStep, useStepReveal } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { EnergyCore, type CoreState } from './EnergyCore'

/* ═══════════════════════════════════════════════════════════════
   Escena 1 · Una amenaza desconocida
   0  2012
   1  El Teseracto se carga solo y abre un portal
   2  ALERTA · Loki atraviesa el portal
   3  El cetro
   4  Control mental: Hawkeye y Erik Selvig
   5  Robo del Teseracto (el portal colapsa)
   6  Objetivo: la Tierra, con los Chitauri
   ═══════════════════════════════════════════════════════════════ */

const LOG = [
  { title: 'Loki atraviesa el portal', text: 'El hermano de Thor aparece en la base de S.H.I.E.L.D.' },
  { title: 'Trae un cetro', text: 'Un arma que le entregaron sus misteriosos aliados.' },
  { title: 'Control mental', text: 'Con el cetro domina la mente de Hawkeye y del científico Erik Selvig.' },
  { title: 'El Teseracto, robado', text: 'Escapa con el cubo mientras la base se derrumba.' },
  { title: 'Objetivo: la Tierra', text: 'Quiere conquistarla con un ejército alienígena: los Chitauri.' },
]

const SUBJECTS = [
  { name: 'Clint Barton', role: 'Hawkeye · Agente de S.H.I.E.L.D.' },
  { name: 'Dr. Erik Selvig', role: 'Científico · Estudia el Teseracto' },
]

export const THREAT_STEPS = LOG.length + 2

const RED = '#FF3B3B'
const ICE = '#7CC4FF'

export function ThreatAlert({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const prevRef = usePrevStep()
  const core = useRef<CoreState>({ power: 0, portal: 0, present: 0, alert: 0 })
  useStepReveal(root, step, { baseDelay: 0.2 })

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const reduced = prefersReducedMotion()
      const from = prevRef.current
      prevRef.current = step
      const reached = (n: number) => from < n && step >= n
      const tl = gsap.timeline({ defaults: { ease: EASE.cine } })
      const pct = q('.js-pct')[0]
      const setPct = (v: number) => {
        if (pct) pct.textContent = String(Math.round(v * 100)).padStart(3, '0')
      }

      // 0 · 2012
      if (reached(0)) {
        deferAtmosphere({ intensity: 0.08, fog: 0.4 })
        tl.set(q('.js-intro'), { autoAlpha: 1 })
          .fromTo(q('.js-intro-year'), { autoAlpha: 0, scale: reduced ? 1 : 1.25, filter: reduced ? 'none' : 'blur(20px)', letterSpacing: '0.4em' }, { autoAlpha: 1, scale: 1, filter: 'blur(0px)', letterSpacing: '0.02em', duration: 2.4, ease: 'power3.out' }, 0.3)
          .fromTo(q('.js-intro-flare'), { scaleX: 0, autoAlpha: 0 }, { scaleX: 1, autoAlpha: 1, duration: 1.4, ease: 'power3.inOut' }, 0.6)
          .to(q('.js-intro-flare'), { autoAlpha: 0, duration: 1.4 }, '>-0.2')
          .add(() => audio.sfx('impact'), 0.4)
          .fromTo(q('.js-intro-sub'), { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 1 }, 1.6)
      }

      // 1 · El Teseracto despierta y abre el portal
      if (reached(1)) {
        deferAtmosphere({ intensity: 0.5, energy: 0.2 })
        tl.to(q('.js-intro'), { autoAlpha: 0, scale: reduced ? 1 : 1.15, filter: reduced ? 'none' : 'blur(10px)', duration: 0.9, ease: EASE.in })
          .set(q('.js-stage'), { autoAlpha: 1 })
          .fromTo(q('.js-core'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.2 })
          .to(core.current, { present: 1, power: 0.1, duration: 1 }, '<')
          .fromTo(q('.js-readout'), { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.8 }, '<0.4')
          .add(() => audio.sfx('scan'))
          .to(core.current, {
            power: 1,
            duration: reduced ? 0.8 : 4,
            ease: 'power2.in',
            onUpdate: () => setPct(core.current.power),
          })
          .add(() => deferAtmosphere({ energy: 0.6 }), '<2')
          .to(q('.js-status'), { color: RED, duration: 0.3 }, '-=1.2')
          .add(() => {
            const s = q('.js-status')[0]
            if (s) s.textContent = 'Inestable'
          }, '<')
          .add(() => audio.sfx('thunder'))
          .fromTo(q('.js-burst'), { autoAlpha: 0 }, { autoAlpha: reduced ? 0.2 : 0.75, duration: 0.12, ease: 'power4.in' })
          .to(q('.js-burst'), { autoAlpha: 0, duration: 1.4 })
          .to(core.current, { portal: 1, duration: reduced ? 0.6 : 2.2, ease: 'expo.out' }, '<')
          .add(() => {
            const s = q('.js-status')[0]
            if (s) s.textContent = 'Portal abierto'
            deferAtmosphere({ energy: 0.3 })
          }, '<0.6')
      }

      // 2 · Alerta de seguridad
      if (reached(2)) {
        deferAtmosphere({
          palette: { primary: '#B3121B', secondary: '#1A0607', accent: '#FFB4B4', glow: RED, base: '#0A0303' },
          intensity: 0.8,
        })
        if (from < 1) setPct(1)
        tl.set(q('.js-alert'), { autoAlpha: 1 })
          .add(() => audio.sfx('alarm'))
          .to(core.current, { alert: 1, duration: 0.4 }, '<')
          .fromTo(q('.js-hazard'), { scaleX: 0 }, { scaleX: 1, duration: 0.6, ease: EASE.heavy, stagger: 0.1 }, '<')
          .fromTo(q('.js-banner'), { autoAlpha: 0, y: -16 }, { autoAlpha: 1, y: 0, duration: 0.6 }, '<0.2')
        gsap.to(q('.js-alert-glow'), { opacity: 0.25, duration: 0.55, repeat: -1, yoyo: true, ease: 'sine.inOut' })
        gsap.to(q('.js-banner-dot'), { opacity: 0.15, duration: 0.4, repeat: -1, yoyo: true, ease: 'steps(1)' })
        if (!reduced) gsap.to(q('.js-hazard'), { backgroundPositionX: '+=60', duration: 1.6, repeat: -1, ease: 'none' })
      }

      // 3 · Cetro
      if (reached(3)) {
        tl.fromTo(q('.js-scepter'), { autoAlpha: 0, x: 20 }, { autoAlpha: 1, x: 0, duration: 1 }, 0.3)
          .fromTo(q('.js-scepter-gem'), { scale: 0.4 }, { scale: 1, duration: 1.2, ease: 'elastic.out(1, 0.4)' }, '<0.3')
      }

      // 4 · Control mental
      if (reached(4)) {
        tl.fromTo(q('.js-scepter'), { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.5 }, 0)
          .fromTo(q('.js-subject'), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.2 }, 0.3)
          .to(q('.js-iris'), { fill: ICE, duration: 0.6, stagger: 0.5 }, '+=0.4')
          .to(q('.js-eye-glow'), { opacity: 1, duration: 0.6, stagger: 0.5 }, '<')
          .add(() => audio.sfx('scan'), '<')
          .to(q('.js-subject-state'), { color: ICE, duration: 0.3, stagger: 0.5 }, '<')
          .add(() => q('.js-subject-state').forEach((n) => (n.textContent = 'Comprometido')), '<')
      }

      // 5 · Robo del Teseracto
      if (reached(5)) {
        tl.to(q('.js-subject'), { autoAlpha: 0.35, duration: 0.6 }, 0)
          .add(() => audio.sfx('whoosh'), 0.2)
          .to(core.current, { present: 0, power: 0, duration: reduced ? 0.4 : 1.4, ease: EASE.in }, 0.2)
          .to(core.current, { portal: 0, duration: reduced ? 0.4 : 1.6, ease: 'power3.in' }, '<0.4')
          .add(() => {
            audio.sfx('impact')
            setPct(0)
            const s = q('.js-status')[0]
            if (s) s.textContent = 'Contención vacía'
          })
          .fromTo(root.current, { x: 0 }, { x: reduced ? 0 : 8, duration: 0.05, repeat: 9, yoyo: true, ease: 'none' }, '<')
          .set(root.current, { x: 0 })
          .fromTo(q('.js-empty'), { autoAlpha: 0, scale: 1.1 }, { autoAlpha: 1, scale: 1, duration: 0.8 })
      }

      // 6 · Objetivo
      if (reached(6)) {
        tl.fromTo(q('.js-threat'), { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.8 }, 0.2)
          .fromTo(q('.js-threat-fill'), { scaleX: 0 }, { scaleX: 1, duration: reduced ? 0.4 : 2.2, ease: 'power2.inOut' })
          .add(() => audio.sfx('thunder'), '-=0.4')
          .fromTo(q('.js-threat-level'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3, repeat: reduced ? 0 : 3, yoyo: true }, '-=0.3')
          .set(q('.js-threat-level'), { autoAlpha: 1 })
      }
    },
    { scope: root, dependencies: [step] },
  )

  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      {/* ── Intro 2012 ── */}
      <div className="js-intro invisible absolute inset-0 grid place-items-center">
        <div className="text-center">
          <div className="relative">
            <p className="js-intro-year font-display text-[22cqw] leading-none text-white" style={{ textShadow: '0 0 4cqw rgb(124 196 255 / 0.35)' }}>
              2012
            </p>
            <span
              className="js-intro-flare pointer-events-none absolute left-[-10cqw] right-[-10cqw] top-1/2 h-[0.3cqh] -translate-y-1/2"
              style={{ background: `linear-gradient(90deg, transparent, ${ICE}, #fff, ${ICE}, transparent)`, boxShadow: `0 0 2cqw ${ICE}` }}
            />
          </div>
          <p className="js-intro-sub mt-[1cqh] font-hud text-[1.1cqw] font-bold uppercase tracking-[0.6em] text-white/60">
            Base de investigación de S.H.I.E.L.D.
          </p>
        </div>
      </div>

      {/* ── Escenario ── */}
      <div className="js-stage invisible absolute inset-0">
        <div className="js-core absolute inset-y-0 right-0 w-[60cqw]">
          <EnergyCore stateRef={core} />
          <div className="js-empty invisible absolute left-1/2 top-1/2 size-[10cqw] -translate-x-1/2 -translate-y-1/2 border border-dashed border-[#FF3B3B]/70">
            <Corners className="border-[#FF3B3B]" />
          </div>
        </div>

        {/* Lectura de energía */}
        <div className="js-readout invisible absolute right-[6cqw] top-[10cqh] w-[20cqw] text-right">
          <p className="font-hud text-[0.8cqw] font-bold uppercase tracking-[0.45em] text-white/50">Energía del Teseracto</p>
          <p className="mt-[0.4cqh] font-display text-[4cqw] leading-none text-white">
            <span className="js-pct">000</span>
            <span className="text-[2cqw] text-white/50">%</span>
          </p>
          <p className="js-status mt-[0.6cqh] font-hud text-[1cqw] font-bold uppercase tracking-[0.35em]" style={{ color: ICE }}>
            Estable
          </p>
        </div>

        {/* Columna de texto */}
        <div className="absolute left-[6cqw] top-[9cqh] w-[40cqw]">
          <p data-at={1} data-fx="fade" className="reveal-block font-hud text-[0.95cqw] font-bold uppercase tracking-[0.5em] text-[var(--act-glow)]">
            2012 · Registro de incidentes
          </p>
          <h2 data-at={1} data-fx="mask" className="reveal-block mt-[1cqh] font-display text-[4.2cqw] uppercase leading-[0.95] text-white">
            Una amenaza desconocida
          </h2>
          <ol className="mt-[3.5cqh] space-y-[1.8cqh]">
            {LOG.map((l, i) => (
              <li key={l.title} data-at={i + 2} data-fx="slide-left" className="reveal-block flex gap-[1.2cqw]">
                <span className="mt-[0.3cqh] font-hud text-[0.9cqw] font-bold tracking-[0.2em] text-[var(--act-glow)]">{String(i + 1).padStart(2, '0')}</span>
                <span>
                  <span className="block font-display text-[1.7cqw] uppercase leading-none text-white">{l.title}</span>
                  <span className="mt-[0.6cqh] block font-body text-[1.3cqw] font-light leading-snug text-white/75">{l.text}</span>
                </span>
              </li>
            ))}
          </ol>
          <div className="js-threat invisible mt-[3.5cqh] w-[30cqw]">
            <div className="flex items-baseline justify-between font-hud text-[0.8cqw] font-bold uppercase tracking-[0.4em]">
              <span className="text-white/55">Nivel de amenaza</span>
              <span className="js-threat-level invisible text-[#FF3B3B]">Global</span>
            </div>
            <div className="mt-[0.8cqh] h-[0.8cqh] bg-white/10">
              <div className="js-threat-fill h-full origin-left" style={{ background: `linear-gradient(90deg, #FFB43A, ${RED})`, boxShadow: `0 0 1cqw ${RED}` }} />
            </div>
          </div>
        </div>

        {/* Cetro */}
        <div className="js-scepter invisible absolute bottom-[8cqh] right-[6cqw] flex items-center gap-[1.4cqw] border border-[#E0B85A]/30 bg-black/60 px-[1.4cqw] py-[1.4cqh] backdrop-blur-sm">
          <svg viewBox="0 0 40 160" className="h-[16cqh] w-auto overflow-visible" aria-hidden>
            <defs>
              <radialGradient id="c02-gem">
                <stop offset="0" stopColor="#E8FAFF" />
                <stop offset="0.5" stopColor="#4FB8FF" />
                <stop offset="1" stopColor="#0B4FA0" />
              </radialGradient>
            </defs>
            <rect x="18" y="40" width="4" height="118" fill="#C9A24A" />
            <path d="M20 6 C 34 18, 34 30, 24 38 L 20 34 L 16 38 C 6 30, 6 18, 20 6 Z" fill="none" stroke="#E0B85A" strokeWidth="2.5" />
            <path d="M20 6 L 30 -8 M20 6 L 10 -8" stroke="#E0B85A" strokeWidth="2" />
            <circle className="js-scepter-gem" cx="20" cy="22" r="7" fill="url(#c02-gem)" style={{ transformOrigin: '20px 22px', filter: 'drop-shadow(0 0 6px #4FB8FF)' }} />
          </svg>
          <div>
            <p className="font-hud text-[0.8cqw] font-bold uppercase tracking-[0.45em] text-[#E0B85A]">Objeto desconocido</p>
            <p className="font-display text-[1.8cqw] uppercase leading-none text-white">El cetro</p>
          </div>
        </div>

        {/* Sujetos comprometidos */}
        <div className="absolute bottom-[8cqh] right-[6cqw] flex gap-[1.4cqw]">
          {SUBJECTS.map((s) => (
            <div key={s.name} className="js-subject invisible relative w-[14cqw] border border-white/15 bg-black/55 px-[1cqw] py-[1.4cqh] backdrop-blur-sm">
              <Corners size="0.8cqw" className="border-[#7CC4FF]/70" />
              <svg viewBox="0 0 60 30" className="h-[4cqh] w-auto" aria-hidden>
                <path d="M2 15 Q 30 -6 58 15 Q 30 36 2 15 Z" fill="none" stroke="rgb(255 255 255 / 0.6)" strokeWidth="1.5" />
                <circle className="js-eye-glow" cx="30" cy="15" r="11" fill={ICE} opacity="0" style={{ filter: 'blur(4px)' }} />
                <circle className="js-iris" cx="30" cy="15" r="7" fill="#9AA6A0" />
                <circle cx="30" cy="15" r="2.6" fill="#05070B" />
              </svg>
              <p className="mt-[1cqh] font-display text-[1.4cqw] uppercase leading-none text-white">{s.name}</p>
              <p className="mt-[0.5cqh] font-body text-[0.95cqw] text-white/55">{s.role}</p>
              <p className="js-subject-state mt-[0.8cqh] font-hud text-[0.8cqw] font-bold uppercase tracking-[0.35em] text-white/45">Activo</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── Capa de alerta ── */}
      <div className="js-alert pointer-events-none invisible absolute inset-0">
        <div className="js-alert-glow absolute inset-0 opacity-70" style={{ boxShadow: `inset 0 0 6cqw rgb(255 30 30 / 0.55)`, border: `1px solid ${RED}66` }} />
        {['top-0', 'bottom-0'].map((pos) => (
          <div
            key={pos}
            className={`js-hazard absolute inset-x-0 ${pos} h-[2.2cqh] origin-left opacity-80`}
            style={{ backgroundImage: `repeating-linear-gradient(-45deg, ${RED} 0 1.2cqw, #160303 1.2cqw 2.4cqw)` }}
          />
        ))}
        <div className="js-banner invisible absolute left-1/2 top-[4.5cqh] flex -translate-x-1/2 items-center gap-[1cqw] bg-[#FF3B3B] px-[1.6cqw] py-[0.8cqh]">
          <span className="js-banner-dot size-[0.7cqw] rounded-full bg-white" />
          <span className="font-hud text-[1cqw] font-bold uppercase tracking-[0.45em] text-white">Alerta · Brecha de seguridad</span>
        </div>
      </div>

      <div className="js-burst pointer-events-none invisible absolute inset-0" style={{ background: 'radial-gradient(circle at 70% 50%, #E8FAFF, #4FA8FF 30%, transparent 70%)' }} />
    </div>
  )
}
