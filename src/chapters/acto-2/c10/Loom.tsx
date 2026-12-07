import { gsap } from 'gsap'
import { useEffect, useRef, useState } from 'react'
import { setAtmosphere } from '../../../engine/atmosphere'
import { audio } from '../../../engine/audio'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { useSteps } from '../../acto-1/c06/useSteps'
import { Interference } from '../c07/kit07'
import { createLoomCtl } from '../../shared/loki/loomModel'
import { LoomSimulator } from '../../shared/loki/LoomSimulator'
import { TemporalLoom } from '../../shared/loki/TemporalLoom'
import { Folder, Portrait, Source, TvaHead } from '../../shared/tva/TvaKit'
import { TVA } from '../../shared/tva/tvaTheme'
import { CAST, CAST_DIR, PAL10 } from './data10'

/* ═══════════════════════════════════════════════════════════════
   Escenas 5–8 del Capítulo 10: el Telar Temporal, su capacidad
   insuficiente, el rescate de Loki y la nueva misión de la TVA.
   ═══════════════════════════════════════════════════════════════ */

/* ───────────── Escena 5 · El Telar Temporal ───────────── */

const STAGES = [
  { k: 'La máquina', d: 'En el corazón de la TVA funciona el Telar Temporal.', load: 0.25, threads: 4 },
  { k: 'Entrada', d: 'Recibe tiempo en bruto: energía temporal sin forma (las partículas que suben en espiral).', load: 0.3, threads: 4 },
  { k: 'Procesamiento', d: 'La columna central la transforma, como un telar que teje hilos.', load: 0.4, threads: 8 },
  { k: 'Salida', d: 'Por arriba salen líneas temporales: el tiempo convertido en historias.', load: 0.5, threads: 30 },
  { k: 'Más ramas', d: 'Desde la muerte de Aquel que Permanece, las ramificaciones no dejan de aumentar.', load: 0.9, threads: 110 },
  { k: 'Sobrecarga', d: 'El Telar no está preparado para tantas: se acerca a su límite.', load: 1.35, threads: 160 },
]
export const LOOM_STEPS = STAGES.length

export function TheLoom({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [ctl] = useState(() => createLoomCtl({ load: 0.25, threads: 4 }))
  const i = Math.max(0, Math.min(step, STAGES.length - 1))
  useEffect(() => {
    const s = STAGES[i]
    const tw = gsap.to(ctl, { load: s.load, threads: s.threads, duration: prefersReducedMotion() ? 0.3 : 2, ease: 'power2.inOut' })
    if (i === STAGES.length - 1) {
      audio.sfx('alarm')
      setAtmosphere({ palette: PAL10.alarm })
    }
    return () => {
      tw.kill()
    }
  }, [i, ctl])
  useSteps(root, step, ({ tl, q, reached }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL10.tva, mode: 'tva', intensity: 0.25 })
      tl.fromTo(q('.js-loom'), { autoAlpha: 0, scale: 0.94 }, { autoAlpha: 1, scale: 1, duration: 1.2 })
    }
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Interference />
      <TemporalLoom ctl={ctl} className="js-loom invisible absolute inset-y-0 left-0 w-[62cqw]" />
      <TvaHead code="Tecnología de la TVA" title="El Telar Temporal" />
      <div className="absolute right-[5cqw] top-[16cqh] w-[30cqw] space-y-[0.7cqh]">
        {STAGES.map((s, k) => (
          <div key={s.k} className="border-l-[0.3cqw] px-[1cqw] py-[0.8cqh] transition-all duration-500" style={{ borderColor: k === i ? (k === STAGES.length - 1 ? TVA.red : TVA.amber) : 'rgb(255 255 255 / 0.1)', background: k === i ? 'rgb(0 0 0 / 0.8)' : 'rgb(0 0 0 / 0.35)', opacity: k <= i ? 1 : 0.35 }}>
            <p className="font-mono text-[0.65cqw] uppercase tracking-[0.25em]" style={{ color: k === i ? TVA.glow : 'rgb(255 255 255 / 0.5)' }}>
              {k + 1} · {s.k}
            </p>
            {k === i && <p className="mt-[0.4cqh] font-body text-[1.05cqw] leading-snug text-white/90">{s.d}</p>}
          </div>
        ))}
        <div className="pt-[0.6cqh]">
          <Source kind="canon" />
          <p className="mt-[0.5cqh] font-body text-[0.8cqw] italic text-white/45">Tecnología ficticia de la serie, no ciencia real. Su función completa se revelará más adelante.</p>
        </div>
      </div>
    </div>
  )
}

/* ───────────── Escena 6 · Una capacidad insuficiente ───────────── */

export function LoomCapacity() {
  return (
    <div className="relative h-full w-full overflow-hidden">
      <Interference />
      <div className="absolute left-[4cqw] top-[5cqh]">
        <p className="font-mono text-[0.8cqw] uppercase tracking-[0.3em] text-[#FFB43A]">Simulador del Telar</p>
        <h2 className="mt-[0.4cqh] font-display text-[2.6cqw] uppercase leading-none text-[#FFF1DA]">Una capacidad insuficiente</h2>
      </div>
      <p className="absolute right-[4cqw] top-[6cqh] max-w-[40cqw] text-right font-body text-[0.95cqw] text-white/65">Genera ramas, amplía la capacidad y observa la gráfica: la línea roja siempre acaba alcanzando a la azul.</p>
      <LoomSimulator className="absolute inset-x-[4cqw] bottom-[11cqh] top-[16cqh]" onOverload={() => setAtmosphere({ palette: PAL10.alarm })} />
    </div>
  )
}

/* ───────────── Escena 7 · Rescatando a Loki ───────────── */

export const RESCUE_STEPS = 5

export function RescueLoki({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const tlRef = useRef<gsap.core.Timeline | null>(null)
  const [done, setDone] = useState(false)
  const play = () => {
    tlRef.current?.kill()
    setDone(false)
    audio.sfx('scan')
    const r = prefersReducedMotion() ? 0.25 : 1
    tlRef.current = gsap
      .timeline({ onComplete: () => (setDone(true), audio.sfx('unlock')) })
      .fromTo('.js-mob-bar', { scaleX: 0 }, { scaleX: 1, duration: 4 * r, ease: 'none', transformOrigin: 'left center' })
      .fromTo('.js-mob', { left: '4%' }, { left: '88%', duration: 4 * r, ease: 'none' }, 0)
      .fromTo('.js-loki-bar', { scaleX: 0 }, { scaleX: 1, duration: 4 * r, ease: 'none', transformOrigin: 'left center' }, 0)
      .fromTo('.js-sync-mark', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, 3.6 * r)
      .fromTo('.js-loki-fig', { x: 0, autoAlpha: 1 }, { x: 8, autoAlpha: 0.3, duration: 0.15, repeat: 5, yoyo: true }, 3.6 * r)
  }
  useEffect(() => () => void tlRef.current?.kill(), [])
  useSteps(root, step, ({ tl, q, reached }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL10.tva, mode: 'tva', intensity: 0.3 })
      tl.fromTo(q('.js-plan'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.7 })
    }
    if (reached(1)) tl.fromTo(q('.js-ext'), { autoAlpha: 0, x: 20 }, { autoAlpha: 1, x: 0, duration: 0.6 })
    if (reached(2)) tl.fromTo(q('.js-suit'), { autoAlpha: 0, x: 20 }, { autoAlpha: 1, x: 0, duration: 0.6 })
    if (reached(3)) tl.to(q('.js-plan, .js-ext, .js-suit'), { autoAlpha: 0, duration: 0.5 }).fromTo(q('.js-seq'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6 })
    if (reached(4)) tl.add(() => setAtmosphere({ palette: PAL10.shift })).fromTo(q('.js-stable'), { autoAlpha: 0, scale: 0.95 }, { autoAlpha: 1, scale: 1, duration: 0.8 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Interference />
      <TvaHead code="Plan de O.B." title="Rescatando a Loki" />
      <p className="js-plan invisible absolute left-[5cqw] top-[24cqh] w-[40cqw] border-l-[0.3cqw] border-[#FFB43A] bg-black/70 px-[1.4cqw] py-[1.4cqh] font-body text-[1.15cqw] leading-snug text-white/90">
        O.B. diseña un plan para estabilizar a Loki y frenar su deslizamiento temporal. Hacen falta dos acciones a la vez: una fuera del Telar y otra con Loki.
      </p>
      <Folder tab="Dispositivo" title="Extractor de aura temporal" className="js-ext invisible absolute right-[5cqw] top-[22cqh] w-[38cqw]">
        <p>Un aparato que debe captar el aura temporal de Loki para devolverlo a un momento estable.</p>
      </Folder>
      <Folder tab="Protección" title="El traje protector" className="js-suit invisible absolute right-[5cqw] top-[48cqh] w-[38cqw]">
        <p>Mobius se lo pone para salir a la zona exterior del Telar, donde la radiación temporal es peligrosa.</p>
      </Folder>
      <div className="js-seq invisible absolute inset-x-[6cqw] top-[22cqh]">
        <div className="space-y-[3cqh]">
          {[
            { k: 'Mobius', d: 'Avanza con el traje por la pasarela del Telar y activa el extractor.', bar: 'js-mob-bar', c: MOBIUS_C },
            { k: 'Loki', d: 'Debe ser podado justo en el momento adecuado para poder ser extraído.', bar: 'js-loki-bar', c: '#4CC47A' },
          ].map((x) => (
            <div key={x.k}>
              <div className="flex items-baseline justify-between">
                <p className="font-display text-[1.6cqw] uppercase text-white">{x.k}</p>
                <p className="font-body text-[1cqw] text-white/70">{x.d}</p>
              </div>
              <div className="relative mt-[0.8cqh] h-[6cqh] border border-white/15 bg-black/60">
                <div className={`${x.bar} absolute inset-y-0 left-0 w-full`} style={{ background: `${x.c}44`, transform: 'scaleX(0)' }} />
                {x.k === 'Mobius' && <span className="js-mob absolute top-1/2 size-[2cqw] -translate-y-1/2 rounded-sm bg-[#E9D6AE]" style={{ left: '4%' }} />}
                {x.k === 'Loki' && <span className="js-loki-fig absolute right-[10%] top-1/2 size-[2cqw] -translate-y-1/2 rounded-full bg-[#4CC47A]" />}
                <span className="js-sync-mark invisible absolute inset-y-[-1cqh] right-[10%] w-[0.3cqw] bg-white shadow-[0_0_1cqw_#fff]" />
              </div>
            </div>
          ))}
        </div>
        <div className="mt-[3cqh] flex items-center gap-[1.4cqw]">
          <button type="button" onClick={(e) => (play(), e.currentTarget.blur())} className="border-2 border-[#FFB43A] px-[1.2cqw] py-[0.7cqh] font-mono text-[0.8cqw] uppercase tracking-[0.2em] text-[#FFD48A] hover:bg-[#3a2412]">
            ▶ Reproducir las dos acciones
          </button>
          <p className="font-body text-[1.02cqw] text-white/80">{done ? 'Sincronizadas: el extractor capta a Loki en el instante preciso.' : 'Las dos acciones tienen que coincidir en el mismo instante (línea blanca).'}</p>
        </div>
      </div>
      <div className="js-stable invisible absolute inset-x-[16cqw] bottom-[12cqh] border border-[#9BE38A]/60 bg-black/85 px-[1.6cqw] py-[1.2cqh] text-center">
        <p className="font-display text-[2cqw] uppercase leading-none text-[#CFF5DA]">Loki se estabiliza</p>
        <p className="mt-[0.6cqh] font-body text-[1.05cqw] text-white/85">De momento, deja de saltar entre épocas. Pero el Telar sigue teniendo un problema.</p>
      </div>
    </div>
  )
}
const MOBIUS_C = '#C9A27A'

/* ───────────── Escena 8 · La nueva misión de la TVA ───────────── */

const SIGNALS = ['Rama 0417', 'Rama 1122', 'Rama 2050', 'Rama 0079', 'Rama 1893', 'Rama 1982', 'Rama 3011', 'Rama 0612']
export const MISSION_STEPS = 5

export function NewMission({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useSteps(
    root,
    step,
    ({ tl, q, reached, reduced, instant }) => {
      if (reached(0)) {
        deferAtmosphere({ palette: PAL10.tva, mode: 'tva', intensity: 0.3 })
        tl.fromTo(q('.js-side'), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.25 })
      }
      if (reached(1)) tl.fromTo(q('.js-b15'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.6 })
      if (reached(2)) tl.to(q('.js-side, .js-b15'), { autoAlpha: 0, duration: 0.5 }).fromTo(q('.js-dox'), { autoAlpha: 0, x: -20 }, { autoAlpha: 1, x: 0, duration: 0.7 })
      if (reached(3)) {
        tl.add(() => {
          if (!instant) audio.sfx('alarm')
          setAtmosphere({ palette: PAL10.alarm })
        })
          .fromTo(q('.js-mon'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6 })
          .to(q('.js-wave'), { autoAlpha: 0, duration: reduced ? 0.2 : 0.8, stagger: 0.5, ease: 'power2.in' }, '+=0.8')
          .to(q('.js-flat'), { autoAlpha: 1, duration: reduced ? 0.2 : 0.8, stagger: 0.5 }, '<')
          .to(q('.js-lost'), { autoAlpha: 1, duration: 0.3, stagger: 0.5 }, '<0.6')
      }
      if (reached(4)) tl.to(q('.js-mon, .js-dox'), { autoAlpha: 0.12, duration: 1 }).fromTo(q('.js-weight > *'), { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 1.4, stagger: 0.8 })
    },
    { delay: 0.6 },
  )
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Interference color={TVA.red} />
      <TvaHead code="Una TVA dividida" title="La nueva misión de la TVA" />
      <div className="absolute inset-x-[5cqw] top-[24cqh] grid grid-cols-2 gap-[2cqw]">
        {[
          { t: 'Seguir podando', d: 'Quienes quieren mantener las normas de siempre: cortar las ramas antes de que crezcan.', c: TVA.red },
          { t: 'Dejar vivir', d: 'Quienes creen que las personas de esas realidades merecen existir.', c: '#9BE38A' },
        ].map((x) => (
          <div key={x.t} className="js-side invisible border-t-[0.3cqw] bg-black/70 px-[1.4cqw] py-[1.4cqh]" style={{ borderColor: x.c }}>
            <p className="font-display text-[2cqw] uppercase leading-none" style={{ color: x.c }}>
              {x.t}
            </p>
            <p className="mt-[0.8cqh] font-body text-[1.1cqw] leading-snug text-white/85">{x.d}</p>
          </div>
        ))}
      </div>
      <div className="js-b15 invisible absolute inset-x-[5cqw] top-[50cqh] flex gap-[1.4cqw] border-l-[0.3cqw] border-[#D9DDE2] bg-black/70 px-[1.4cqw] py-[1.2cqh]">
        <Portrait p={CAST.b15} dir={CAST_DIR} className="h-[16cqh] w-[8cqw] shrink-0" label={false} />
        <p className="self-center font-body text-[1.15cqw] leading-snug text-white/90">Hunter B-15, que ya sabe que ella misma es una variante, empieza a cuestionar las viejas prácticas: podar una rama significa borrar a personas.</p>
      </div>
      <div className="js-dox invisible absolute left-[5cqw] top-[22cqh] flex w-[34cqw] gap-[1.2cqw] border-l-[0.3cqw] border-[#9AA3AD] bg-black/75 px-[1.2cqw] py-[1.2cqh]">
        <Portrait p={CAST.dox} dir={CAST_DIR} className="h-[20cqh] w-[9cqw] shrink-0" />
        <div>
          <p className="font-display text-[1.8cqw] uppercase leading-none text-white">General Dox</p>
          <p className="mt-[0.8cqh] font-body text-[1.02cqw] leading-snug text-white/85">Líder de un grupo de cazadores que quiere seguir podando. Sus acciones provocan la eliminación masiva de muchas ramificaciones a la vez.</p>
        </div>
      </div>
      <div className="js-mon invisible absolute right-[5cqw] top-[22cqh] w-[50cqw] border border-[#5a3a1e] bg-[#120a04]/90 px-[1.2cqw] py-[1.2cqh]">
        <p className="font-mono text-[0.7cqw] uppercase tracking-[0.25em] text-[#FFB43A]">Monitor de señales · ramas activas</p>
        <div className="mt-[1cqh] space-y-[0.6cqh]">
          {SIGNALS.map((s, i) => (
            <div key={s} className="grid grid-cols-[7cqw_1fr_8cqw] items-center gap-[0.8cqw]">
              <span className="font-mono text-[0.7cqw] text-[#FFE6C0]/80">{s}</span>
              <svg viewBox="0 0 200 20" preserveAspectRatio="none" className="h-[3cqh] w-full" aria-hidden>
                <path className="js-wave" d={`M0 10 ${Array.from({ length: 20 }, (_, k) => `L${k * 10 + 5} ${10 + Math.sin(k * (1.3 + i * 0.2)) * 7}`).join(' ')} L200 10`} fill="none" stroke="#9BE38A" strokeWidth="1.6" />
                <line className="js-flat" x1="0" y1="10" x2="200" y2="10" stroke="#8a8a8a" strokeWidth="1.6" style={{ visibility: 'hidden' }} />
              </svg>
              <span className="js-lost invisible font-mono text-[0.62cqw] uppercase tracking-[0.15em] text-[#FFB49A]">Señal perdida</span>
            </div>
          ))}
        </div>
      </div>
      <div className="js-weight pointer-events-none absolute inset-x-[14cqw] top-[34cqh] text-center">
        <p className="invisible font-regal text-[2.2cqw] leading-snug text-white/90">Cada señal que se apaga era un mundo.</p>
        <p className="invisible mt-[2cqh] font-body text-[1.2cqw] font-light italic text-white/70">Con personas, familias e historias que nadie volverá a ver.</p>
      </div>
    </div>
  )
}
