import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { useEffect, useMemo, useRef } from 'react'
import { audio } from '../../../engine/audio'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { deferAtmosphere, usePrevStep } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { SIDE_COLOR } from './decisions'

/* ═══════════════════════════════════════════════════════════════
   Escena 13 · La verdad sobre los padres de Tony
   La escena más emocional: sin música (la escena la silencia), casi
   sin luz y con muy pocos elementos. Si existe
   music/acto-1/c04-siberia.mp3 suena muy bajo; si no, silencio.
   0 Siberia · 1 la grabación · 2 "¿Lo sabías?" · 3 dos verdades
   4 el enfrentamiento · 5 el escudo · 6 cierre sin veredicto
   ═══════════════════════════════════════════════════════════════ */

export const PARENTS_STEPS = 7

const IRON = SIDE_COLOR.iron
const CAP = SIDE_COLOR.cap

export function ParentsTruth({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const prevRef = usePrevStep()
  const snow = useMemo(() => Array.from({ length: 50 }, (_, i) => ({ x: (i * 37) % 100, d: 6 + (i % 7), s: 1 + (i % 3) })), [])

  useEffect(() => {
    const stop = audio.playClip('music/acto-1/c04-siberia.mp3')
    return stop
  }, [])

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const reduced = prefersReducedMotion()
      const from = prevRef.current
      prevRef.current = step
      const reached = (n: number) => from < n && step >= n
      const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' }, delay: from < 0 ? 0.6 : 0 })
      const swap = (sel: string, d = 1.6) => {
        if (from >= 0) tl.to(q('.js-beat'), { autoAlpha: 0, duration: 0.9 })
        tl.set(q(sel), { autoAlpha: 1 }).fromTo(q(`${sel} > *`), { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: d, stagger: 0.7 })
      }

      if (reached(0)) {
        deferAtmosphere({ intensity: 0.03, fog: 0.2, energy: 0 })
        if (!reduced) gsap.utils.toArray<HTMLElement>(q('.js-flake')).forEach((f, i) => gsap.fromTo(f, { y: -10 }, { y: () => (root.current?.clientHeight ?? 800) + 10, duration: snow[i].d * 2, repeat: -1, ease: 'none', delay: -Math.random() * 10 }))
        swap('.js-b0', 2.4)
      }
      if (reached(1)) {
        swap('.js-b1', 1.4)
        tl.fromTo(q('.js-lights'), { x: () => -(root.current?.clientWidth ?? 1600) * 0.3 }, { x: () => (root.current?.clientWidth ?? 1600) * 0.1, duration: reduced ? 0.5 : 5, ease: 'none' }, '<')
          .to(q('.js-static'), { opacity: 0.9, duration: 0.15 }, '>-0.5')
          .add(() => audio.sfx('scan'), '<')
          .to(q('.js-tape'), { opacity: 0.25, duration: 0.3 })
          .to(q('.js-static'), { opacity: 0, duration: 0.6 })
          .fromTo(q('.js-b1-caption'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 2 })
      }
      if (reached(2)) swap('.js-b2', 2)
      if (reached(3)) swap('.js-b3', 1.4)
      if (reached(4)) {
        swap('.js-b4', 1.2)
        tl.fromTo(q('.js-clash'), { autoAlpha: 0 }, { autoAlpha: 0.9, duration: 0.08, repeat: 7, yoyo: true, ease: 'none' })
          .add(() => audio.sfx('impact'), '<')
      }
      if (reached(5)) {
        swap('.js-b5', 1.6)
        tl.fromTo(q('.js-fallen-shield'), { y: -120, rotation: -40, autoAlpha: 1 }, { y: 0, rotation: -8, duration: reduced ? 0.3 : 1.1, ease: 'bounce.out' }, '<0.8')
          .add(() => audio.sfx('impact'), '<0.5')
      }
      if (reached(6)) swap('.js-b6', 2)
      if (from < 0 && step > 0) tl.progress(1)
    },
    { scope: root, dependencies: [step] },
  )

  return (
    <div ref={root} className="relative h-full w-full overflow-hidden bg-black/60">
      {snow.map((f, i) => (
        <span key={i} className="js-flake pointer-events-none absolute top-0 rounded-full bg-white/50" style={{ left: `${f.x}%`, width: `${f.s * 0.15}cqw`, height: `${f.s * 0.15}cqw` }} />
      ))}

      {/* 0 · Siberia */}
      <div className="js-beat js-b0 invisible absolute inset-0 flex flex-col items-center justify-center text-center">
        <p className="font-hud text-[0.9cqw] font-bold uppercase tracking-[0.8em] text-white/45">Siberia</p>
        <p className="mt-[2cqh] font-regal text-[2.2cqw] text-white/85">Zemo los ha reunido a los tres.</p>
      </div>

      {/* 1 · La grabación */}
      <div className="js-beat js-b1 invisible absolute inset-0 flex flex-col items-center justify-center">
        <div className="js-tape relative h-[42cqh] w-[56cqw] overflow-hidden border border-white/15 bg-[#05070a]" style={{ filter: 'contrast(1.2) saturate(0.4)' }}>
          <div className="absolute inset-x-0 bottom-0 h-[45%]" style={{ background: 'linear-gradient(to top, #15181c, #0a0c0f)' }} />
          <div className="absolute inset-x-0 bottom-[22%] h-[0.3cqh] bg-white/20" />
          <div className="js-lights absolute bottom-[26%] left-1/2 flex gap-[1.6cqw]">
            <span className="size-[1.2cqw] rounded-full bg-[#fff6c8]" style={{ boxShadow: '0 0 3cqw 1cqw rgb(255 246 200 / 0.5)' }} />
            <span className="size-[1.2cqw] rounded-full bg-[#fff6c8]" style={{ boxShadow: '0 0 3cqw 1cqw rgb(255 246 200 / 0.5)' }} />
          </div>
          <div className="js-static pointer-events-none absolute inset-0 opacity-0" style={{ background: 'repeating-linear-gradient(0deg, rgb(255 255 255 / 0.3) 0 1px, transparent 1px 3px)' }} />
          <p className="absolute bottom-[1.4cqh] right-[1.4cqw] font-hud text-[1.1cqw] font-bold tracking-[0.2em] text-white/70">16 · 12 · 1991</p>
          <p className="absolute left-[1.4cqw] top-[1.4cqh] font-hud text-[0.9cqw] font-bold tracking-[0.2em] text-[#ff5a5a]">● REC</p>
        </div>
        <p className="js-b1-caption mt-[3cqh] max-w-[60cqw] text-center font-body text-[1.45cqw] font-light leading-snug text-white/85">
          Una grabación de HYDRA. Bajo su control, el Soldado del Invierno asesinó a Howard y Maria Stark: los padres de Tony.
        </p>
      </div>

      {/* 2 · ¿Lo sabías? */}
      <div className="js-beat js-b2 invisible absolute inset-0 flex flex-col items-center justify-center text-center">
        <p className="font-regal text-[4.4cqw] text-white">«¿Lo sabías?»</p>
        <p className="mt-[3cqh] max-w-[54cqw] font-body text-[1.45cqw] font-light leading-snug text-white/80">
          Steve sabía que HYDRA había estado detrás de la muerte de sus padres. Nunca se lo contó.
        </p>
      </div>

      {/* 3 · Dos verdades */}
      <div className="js-beat js-b3 invisible absolute inset-x-[10cqw] top-[24cqh] grid grid-cols-2 gap-[5cqw]">
        <div className="border-t-2 pt-[2cqh]" style={{ borderColor: IRON }}>
          <p className="font-hud text-[0.85cqw] font-bold uppercase tracking-[0.45em]" style={{ color: IRON }}>Tony</p>
          <p className="mt-[1.4cqh] font-regal text-[1.8cqw] leading-snug text-white">Acaba de ver morir a sus padres. Y su amigo se lo había ocultado.</p>
          <p className="mt-[1.4cqh] font-body text-[1.2cqw] font-light text-white/70">Se siente traicionado por las dos personas que tiene delante.</p>
        </div>
        <div className="border-t-2 pt-[2cqh]" style={{ borderColor: CAP }}>
          <p className="font-hud text-[0.85cqw] font-bold uppercase tracking-[0.45em]" style={{ color: CAP }}>Steve</p>
          <p className="mt-[1.4cqh] font-regal text-[1.8cqw] leading-snug text-white">Bucky no era dueño de sus actos: HYDRA controlaba su mente.</p>
          <p className="mt-[1.4cqh] font-body text-[1.2cqw] font-light text-white/70">Es su amigo de toda la vida. No piensa abandonarlo.</p>
        </div>
      </div>

      {/* 4 · Enfrentamiento */}
      <div className="js-beat js-b4 invisible absolute inset-0 flex flex-col items-center justify-center">
        <svg viewBox="0 0 600 220" className="w-[50cqw]" aria-hidden>
          <g fill="#0f1114" stroke="#3a3f46" strokeWidth="1.5">
            <path d="M80 220 L90 120 Q100 80 130 80 Q160 80 170 120 L180 220 Z" />
            <circle cx="130" cy="60" r="22" />
            <path d="M420 220 L430 120 Q440 80 470 80 Q500 80 510 120 L520 220 Z" />
            <circle cx="470" cy="60" r="22" />
            <path d="M520 220 L528 130 Q536 96 560 96 Q584 96 590 130 L596 220 Z" />
            <circle cx="560" cy="78" r="18" />
          </g>
          <circle cx="130" cy="110" r="6" fill={IRON} opacity="0.8" />
          <circle cx="470" cy="130" r="20" fill="none" stroke={CAP} strokeWidth="4" opacity="0.7" />
          <g className="js-clash">
            <path d="M300 40 L280 100 L310 104 L290 170" stroke="#ffffff" strokeWidth="3" fill="none" />
          </g>
        </svg>
        <p className="mt-[3cqh] max-w-[58cqw] text-center font-body text-[1.4cqw] font-light leading-snug text-white/85">
          Pelean dos contra uno. Tony destruye el brazo metálico de Bucky. Steve inutiliza la armadura de Tony.
        </p>
      </div>

      {/* 5 · El escudo */}
      <div className="js-beat js-b5 invisible absolute inset-0 flex flex-col items-center justify-center text-center">
        <p className="font-regal text-[2.6cqw] italic text-white">«Ese escudo no te pertenece. Lo hizo mi padre.»</p>
        <svg viewBox="0 0 100 100" className="js-fallen-shield mt-[5cqh] size-[10cqw]" aria-hidden>
          <circle cx="50" cy="50" r="46" fill="#8a1a1a" />
          <circle cx="50" cy="50" r="36" fill="#c9c9c9" />
          <circle cx="50" cy="50" r="26" fill="#8a1a1a" />
          <circle cx="50" cy="50" r="16" fill="#1d3a7a" />
          <path d="M50 38 L53 47 L62 47 L55 52 L58 61 L50 56 L42 61 L45 52 L38 47 L47 47 Z" fill="#e6e6e6" />
        </svg>
        <p className="mt-[3cqh] max-w-[50cqw] font-body text-[1.35cqw] font-light text-white/80">Steve deja caer el escudo y se marcha, sosteniendo a Bucky.</p>
      </div>

      {/* 6 · Cierre */}
      <div className="js-beat js-b6 invisible absolute inset-0 flex flex-col items-center justify-center text-center">
        <p className="font-regal text-[3cqw] text-white">Dos amigos. Dos verdades.</p>
        <p className="mt-[2.4cqh] font-body text-[1.4cqw] font-light italic text-white/65">Y ninguno de los dos estaba completamente equivocado.</p>
      </div>
    </div>
  )
}
