import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { useRef, useState } from 'react'
import { EASE } from '../../../animations/presets'
import { setAtmosphere } from '../../../engine/atmosphere'
import { audio } from '../../../engine/audio'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { Corners, Split } from '../../../scenes/kit/Kit'
import { usePrevStep } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { SIDE_COLOR } from './decisions'
import { AvengersMark } from './kit04'

/* ═══════════════════════════════════════════════════════════════
   Escena 14 · Los Avengers están rotos
   0 emblema entero · 1 se parte en dos · 2–6 situación del equipo
   (el teléfono se puede abrir con clic) · 7 frase final
   ═══════════════════════════════════════════════════════════════ */

export const BROKEN_STEPS = 8

const CAP = SIDE_COLOR.cap
const IRON = SIDE_COLOR.iron

const STATUS = [
  { at: 2, side: 'cap', title: 'Fugitivos', text: 'Steve rescata a sus aliados de una prisión de máxima seguridad. Desde entonces viven escondidos.' },
  { at: 3, side: 'iron', title: 'Tony se queda', text: 'Sigue vinculado a los Avengers… con un equipo casi vacío.' },
  { at: 4, side: 'iron', title: 'Rhodey', text: 'Empieza su recuperación con unas prótesis que le diseña Tony.' },
  { at: 5, side: 'cap', title: 'Bucky', text: 'Recibe refugio en Wakanda. Decide volver a congelarse hasta que puedan curar su mente.' },
] as const

export function Broken({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const prevRef = usePrevStep()
  const [letter, setLetter] = useState(false)

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const reduced = prefersReducedMotion()
      const from = prevRef.current
      prevRef.current = step
      const reached = (n: number) => from < n && step >= n
      const tl = gsap.timeline({ defaults: { ease: EASE.cine }, delay: from < 0 ? 0.4 : 0 })
      if (reached(0)) {
        tl.fromTo(q('.js-mark'), { autoAlpha: 0, scale: 0.8 }, { autoAlpha: 1, scale: 1, duration: 1.6 })
      }
      if (reached(1)) {
        tl.to(q('.js-crack'), { strokeDashoffset: 0, duration: reduced ? 0.2 : 0.7, ease: 'power3.in' })
          .add(() => {
            audio.sfx('impact')
            audio.sfx('thunder')
            setAtmosphere({ palette: { primary: '#3a1a40', secondary: '#0a0510', accent: '#E6E1F0', glow: '#9B5CFF', base: '#050208' } })
          })
          .to(q('.js-half-a'), { x: -34, y: 6, rotation: -6, svgOrigin: '100 100', duration: reduced ? 0.3 : 1.8, ease: 'power3.out' })
          .to(q('.js-half-b'), { x: 34, y: -4, rotation: 6, svgOrigin: '100 100', duration: reduced ? 0.3 : 1.8, ease: 'power3.out' }, '<')
          .to(q('.js-crack'), { autoAlpha: 0, duration: 0.6 }, '<0.4')
          .fromTo(q('.js-side-label'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8, stagger: 0.2 }, '<0.6')
      }
      STATUS.forEach((s) => {
        if (reached(s.at)) tl.fromTo(q(`.js-status-${s.at}`), { autoAlpha: 0, x: s.side === 'cap' ? -30 : 30 }, { autoAlpha: 1, x: 0, duration: 0.8 }).add(() => audio.sfx('reveal'), '<')
      })
      if (reached(6)) {
        tl.fromTo(q('.js-phone'), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.9 })
          .fromTo(q('.js-phone-icon'), { rotation: -8 }, { rotation: 8, duration: 0.08, repeat: reduced ? 0 : 9, yoyo: true, ease: 'none' })
          .add(() => audio.sfx('scan'), '<')
      }
      if (reached(7)) {
        tl.to(q('.js-status, .js-side-label'), { autoAlpha: 0.12, duration: 0.8 })
          .to(q('.js-phone'), { autoAlpha: 0, duration: 0.6 }, '<')
          .to(q('.js-mark'), { autoAlpha: 0.35, scale: 0.85, duration: 1 }, '<')
        ;[0, 1].forEach((i) => {
          tl.set(q(`.js-final-${i}`), { autoAlpha: 1 }).fromTo(q(`.js-final-${i} .js-word`), { yPercent: 110 }, { yPercent: 0, duration: 1, stagger: reduced ? 0 : 0.08 }, i === 0 ? '>' : '>0.4')
        })
        tl.fromTo(q('.js-final-sub'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.2 }, '>0.3')
      }
      if (from < 0 && step > 0) tl.progress(1)
    },
    { scope: root, dependencies: [step] },
  )

  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <div className="js-mark invisible absolute left-1/2 top-[42cqh] w-[22cqw] -translate-x-1/2 -translate-y-1/2">
        <AvengersMark className="w-full" left={CAP} right={IRON} />
      </div>
      <p className="js-side-label invisible absolute left-[24cqw] top-[16cqh] font-display text-[2cqw] uppercase" style={{ color: CAP }}>
        Steve
      </p>
      <p className="js-side-label invisible absolute right-[24cqw] top-[16cqh] font-display text-[2cqw] uppercase" style={{ color: IRON }}>
        Tony
      </p>

      {STATUS.map((s) => {
        const color = s.side === 'cap' ? CAP : IRON
        const top = s.at === 2 || s.at === 3 ? '24cqh' : '50cqh'
        return (
          <div
            key={s.at}
            className={`js-status js-status-${s.at} invisible absolute w-[26cqw] border-l-[0.25cqw] bg-black/55 px-[1.4cqw] py-[1.6cqh] ${s.side === 'cap' ? 'left-[5cqw]' : 'right-[5cqw]'}`}
            style={{ top, borderColor: color }}
          >
            <p className="font-hud text-[0.8cqw] font-bold uppercase tracking-[0.35em]" style={{ color }}>
              {s.title}
            </p>
            <p className="mt-[0.6cqh] font-body text-[1.15cqw] font-light leading-snug text-white/85">{s.text}</p>
          </div>
        )
      })}

      {/* El teléfono */}
      <div className="js-phone invisible absolute bottom-[10cqh] left-1/2 w-[40cqw] -translate-x-1/2 text-center">
        <button
          type="button"
          onClick={(e) => {
            setLetter((v) => !v)
            audio.sfx('select')
            e.currentTarget.blur()
          }}
          className="mx-auto flex items-center gap-[1cqw] border border-white/25 bg-black/60 px-[1.4cqw] py-[1.2cqh] transition-colors hover:bg-white/10"
        >
          <svg viewBox="0 0 24 40" className="js-phone-icon h-[5cqh]" aria-hidden>
            <rect x="2" y="2" width="20" height="36" rx="3" fill="#2a2f36" stroke="#9aa3ad" />
            <rect x="5" y="6" width="14" height="10" fill="#5a7a9a" />
            {[0, 1, 2].map((r) => [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={5 + c * 5} y={20 + r * 5} width="3.4" height="3" fill="#9aa3ad" />))}
          </svg>
          <span className="text-left">
            <span className="block font-hud text-[0.8cqw] font-bold uppercase tracking-[0.35em] text-[#F2C14E]">Un teléfono y una carta</span>
            <span className="block font-body text-[1.1cqw] text-white/80">Steve se lo envía a Tony. Clic para leer.</span>
          </span>
        </button>
        {letter && (
          <div className="relative mt-[1.4cqh] bg-[#efe8d6] px-[1.6cqw] py-[1.6cqh] text-left text-[#2a2418]">
            <p className="font-regal text-[1.2cqw] italic leading-snug">
              «Siento que no estemos de acuerdo… pero si alguna vez nos necesitas, si me necesitas, allí estaré.» — Steve
            </p>
            <Corners size="0.8cqw" className="border-[#6b5d3e]/60" />
          </div>
        )}
      </div>

      {/* Frase final */}
      <div className="pointer-events-none absolute inset-x-0 top-[66cqh] text-center">
        <p className="js-final-0 invisible font-display text-[3.4cqw] uppercase leading-[1.05] text-white">
          <Split text="El mayor peligro no vino del espacio." />
        </p>
        <p className="js-final-1 invisible mt-[1cqh] font-display text-[3.4cqw] uppercase leading-[1.05] text-[#F2C14E]" style={{ textShadow: '0 0 2cqw rgb(242 193 78 / 0.35)' }}>
          <Split text="Vino desde el interior del equipo." />
        </p>
        <p className="js-final-sub invisible mt-[2cqh] font-body text-[1.3cqw] italic text-white/65">Y cuando llegue Thanos, los Avengers estarán divididos.</p>
      </div>
    </div>
  )
}
