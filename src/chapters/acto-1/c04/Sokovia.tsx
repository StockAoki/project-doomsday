import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { useMemo, useRef, useState } from 'react'
import { EASE } from '../../../animations/presets'
import { setAtmosphere } from '../../../engine/atmosphere'
import { audio } from '../../../engine/audio'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { hasAsset } from '../../../lib/asset'
import { Corners } from '../../../scenes/kit/Kit'
import { usePrevStep } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'

/* ═══════════════════════════════════════════════════════════════
   Escena 6 · La tragedia de Sokovia
   Composición multicapa (SVG + parallax). Una línea de tiempo GSAP
   con cuatro etapas; ESPACIO o los botones 1–4 las reproducen.
   5  El sacrificio de Pietro (momento de silencio)
   6  Consecuencias humanas
   La destrucción es narrativa: no hay nada que "romper" por diversión.
   ═══════════════════════════════════════════════════════════════ */

export const SOKOVIA_STEPS = 7

const STAGES = [
  { n: 1, title: 'Elevación', text: 'Ultrón eleva la ciudad con un núcleo de vibranium. Su plan: dejarla caer como un meteorito y provocar una extinción global.' },
  { n: 2, title: 'Evacuación', text: 'La prioridad de los Avengers son los civiles. Nick Fury regresa con un helicarrier para sacarlos de allí.' },
  { n: 3, title: 'Enfrentamiento', text: 'El ejército de Ultrón ataca el núcleo. Los Avengers lo rodean: si un robot lo activa, la ciudad cae.' },
  { n: 4, title: 'Destrucción', text: 'Con los civiles a salvo, Thor y Iron Man destruyen la ciudad en el aire para que sus restos no arrasen la Tierra.' },
]

function rng(seed: number) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

const SOKOVIA_BG = 'images/acto-1/c04/fondo-sokovia.jpg'

export function Sokovia({ step }: SceneComponentProps) {
  const hasSkyPhoto = hasAsset(SOKOVIA_BG)
  const root = useRef<HTMLDivElement>(null)
  const prevRef = usePrevStep()
  const tlRef = useRef<gsap.core.Timeline | null>(null)
  const [stage, setStage] = useState(0)

  // Ciudad procedimental (determinista)
  const city = useMemo(() => {
    const r = rng(7)
    const buildings = Array.from({ length: 26 }, (_, i) => {
      const x = 560 + i * 19 + r() * 6
      const h = 30 + r() * 90 * (1 - Math.abs(i - 13) / 18)
      return { x, w: 14 + r() * 8, h }
    })
    const people = Array.from({ length: 22 }, () => ({ x: 600 + r() * 420, y: 412 + r() * 14 }))
    const bots = Array.from({ length: 26 }, () => ({ a: r() * Math.PI * 2, d: 260 + r() * 200 }))
    return { buildings, people, bots }
  }, [])

  // Línea de tiempo maestra con una etiqueta por etapa
  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const reduced = prefersReducedMotion()
      const tl = gsap.timeline({ paused: true, defaults: { ease: 'power2.inOut' } })
      tl.addLabel('s0')
        // 1 · Elevación
        .to(q('.js-chunk'), { y: -230, duration: reduced ? 0.6 : 4, ease: 'power1.inOut' })
        .to(q('.js-far'), { y: 120, duration: 4, ease: 'power1.inOut' }, '<')
        .to(q('.js-mid'), { y: 200, duration: 4, ease: 'power1.inOut' }, '<')
        .fromTo(q('.js-debris'), { y: 0, autoAlpha: 1 }, { y: 260, autoAlpha: 0, duration: 2.4, stagger: 0.08, ease: 'power2.in' }, '<0.3')
        .fromTo(q('.js-cloud'), { y: -40 }, { y: 260, duration: 4, ease: 'none' }, '<')
        .fromTo(q('.js-core'), { opacity: 0.3 }, { opacity: 1, duration: 1.2, repeat: 2, yoyo: true }, '<')
        .addLabel('s1')
        // 2 · Evacuación
        .fromTo(q('.js-heli'), { y: 260, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: reduced ? 0.5 : 2.6, ease: 'power2.out' })
        .fromTo(q('.js-boat'), { x: 0, y: 0, autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4, stagger: 0.2 }, '-=0.8')
        .to(q('.js-person'), { x: (i) => 1060 - city.people[i].x + (i % 4) * 6, y: (i) => -10 - (i % 3) * 4, duration: 2.4, stagger: 0.05, ease: 'power1.inOut' })
        .to(q('.js-boat'), { x: 120, y: -70, duration: 1.8, stagger: 0.2 }, '-=0.8')
        .to(q('.js-person'), { autoAlpha: 0, duration: 0.6 }, '<0.6')
        .addLabel('s2')
        // 3 · Enfrentamiento
        .fromTo(q('.js-bot'), { x: (i) => Math.cos(city.bots[i].a) * city.bots[i].d, y: (i) => Math.sin(city.bots[i].a) * city.bots[i].d * 0.6, autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6, stagger: 0.02 })
        .to(q('.js-bot'), { x: (i) => Math.cos(city.bots[i].a) * 70, y: (i) => Math.sin(city.bots[i].a) * 40, duration: 2.2, ease: 'power2.in' })
        .fromTo(q('.js-hero'), { scale: 0, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.5, stagger: 0.1, svgOrigin: '800 340' }, '<0.4')
        .to(q('.js-bot'), { autoAlpha: 0, scale: 0.4, duration: 0.5, stagger: 0.02 }, '-=0.3')
        .addLabel('s3')
        // 4 · Destrucción (narrativa)
        .to(q('.js-hero'), { autoAlpha: 0, duration: 0.4 })
        .to(q('.js-half-l'), { x: -90, y: 60, rotation: -9, duration: 2.6, svgOrigin: '800 420', ease: 'power2.in' })
        .to(q('.js-half-r'), { x: 90, y: 80, rotation: 10, duration: 2.6, svgOrigin: '800 420', ease: 'power2.in' }, '<')
        .fromTo(q('.js-flash'), { opacity: 0 }, { opacity: reduced ? 0.25 : 0.8, duration: 0.15 }, '-=0.6')
        .to(q('.js-half-l, .js-half-r'), { autoAlpha: 0, duration: 0.6 }, '<')
        .to(q('.js-flash'), { opacity: 0, duration: 1.6 })
        .fromTo(q('.js-dust'), { autoAlpha: 0, scale: 0.6 }, { autoAlpha: 0.6, scale: 1.4, duration: 3, svgOrigin: '800 520' }, '<')
        .addLabel('s4')
      tlRef.current = tl
      return () => {
        tlRef.current = null
      }
    },
    { scope: root },
  )

  const playStage = (n: number) => {
    const tl = tlRef.current
    if (!tl) return
    setStage(n)
    tl.tweenFromTo(`s${n - 1}`, `s${n}`)
    audio.sfx(n === 4 ? 'thunder' : n === 1 ? 'impact' : 'whoosh')
    if (n === 1) setAtmosphere({ energy: 0.4 })
    if (n === 4) gsap.delayedCall(2.4, () => audio.sfx('impact'))
  }

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const from = prevRef.current
      prevRef.current = step
      const tl = tlRef.current
      const reached = (n: number) => from < n && step >= n
      const reduced = prefersReducedMotion()
      if (from < 0) {
        gsap.fromTo(q('.js-head > *'), { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.12, ease: EASE.cine, delay: 0.4 })
        if (step > 0 && tl) {
          if (step >= 4) tl.progress(1)
          else tl.seek(`s${step}`)
          setStage(Math.min(step, 4))
        }
      } else if (step >= 1 && step <= 4 && step > from) playStage(step)
      if (reached(5)) {
        setAtmosphere({ intensity: 0.08, energy: 0 })
        const t = gsap.timeline()
        t.to(q('.js-world'), { filter: reduced ? 'none' : 'grayscale(1) brightness(0.35) blur(2px)', duration: 1.6 })
          .set(q('.js-pietro'), { autoAlpha: 1 })
          .fromTo(q('.js-streak'), { scaleX: 0, transformOrigin: 'left center' }, { scaleX: 1, duration: reduced ? 0.2 : 0.5, ease: 'power3.in' })
          .to(q('.js-streak'), { opacity: 0.15, duration: 2.5, ease: 'power2.out' })
          .fromTo(q('.js-pietro-text > *'), { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 1.2, stagger: 0.4 }, '<')
        if (from < 0) t.progress(1)
      }
      if (reached(6)) {
        const t = gsap.timeline()
        t.to(q('.js-pietro'), { autoAlpha: 0, duration: 0.8 })
          .set(q('.js-after'), { autoAlpha: 1 })
          .fromTo(q('.js-after > *'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.3, ease: EASE.cine })
        if (from < 0) t.progress(1)
      }
    },
    { scope: root, dependencies: [step] },
  )

  const current = stage > 0 ? STAGES[stage - 1] : null

  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <div className="js-world absolute inset-0">
        <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
          <defs>
            <linearGradient id="c04-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#1a1f2b" />
              <stop offset="0.6" stopColor="#4a3a34" />
              <stop offset="1" stopColor="#7a5236" />
            </linearGradient>
            <radialGradient id="c04-core">
              <stop offset="0" stopColor="#bfe2ff" />
              <stop offset="1" stopColor="#3d8bff" stopOpacity="0" />
            </radialGradient>
          </defs>
          {/* Con fondo fotográfico (c04.chapter.ts) el cielo dibujado se vuelve semitransparente. */}
          <rect width="1600" height="900" fill="url(#c04-sky)" fillOpacity={hasSkyPhoto ? 0.55 : 1} />
          <path className="js-far" d="M0 640 L180 520 L320 600 L480 500 L640 590 L820 480 L1000 580 L1180 500 L1380 600 L1600 520 L1600 900 L0 900 Z" fill="#2a2a30" />
          <path className="js-mid" d="M0 720 L220 660 L420 700 L700 650 L900 700 L1180 660 L1420 710 L1600 670 L1600 900 L0 900 Z" fill="#1c1c20" />
          <g className="js-dust invisible">
            <ellipse cx="800" cy="560" rx="380" ry="120" fill="#8a7a6a" opacity="0.5" />
          </g>
          {[0, 1, 2].map((i) => (
            <ellipse key={i} className="js-cloud" cx={300 + i * 520} cy={300 + i * 60} rx="220" ry="34" fill="#c9c2b8" opacity="0.12" />
          ))}

          {/* Helicarrier */}
          <g className="js-heli invisible">
            <path d="M1100 300 L1460 300 L1420 330 L1140 330 Z" fill="#3a4250" stroke="#8fa3b8" strokeOpacity="0.5" />
            <ellipse cx="1160" cy="336" rx="34" ry="8" fill="#8fd0ff" opacity="0.5" />
            <ellipse cx="1400" cy="336" rx="34" ry="8" fill="#8fd0ff" opacity="0.5" />
          </g>

          {/* La ciudad (bloque que se eleva) */}
          <g className="js-chunk">
            <g className="js-half-l">
              <path d="M520 420 L800 420 L800 640 L740 600 L660 540 L580 470 Z" fill="#3a2e26" />
              {city.buildings.filter((b) => b.x < 800).map((b, i) => (
                <rect key={i} x={b.x} y={420 - b.h} width={b.w} height={b.h} fill="#2a2a30" stroke="#55545a" strokeWidth="0.8" />
              ))}
            </g>
            <g className="js-half-r">
              <path d="M800 420 L1080 420 L1020 470 L940 540 L860 600 L800 640 Z" fill="#33281f" />
              {city.buildings.filter((b) => b.x >= 800).map((b, i) => (
                <rect key={i} x={b.x} y={420 - b.h} width={b.w} height={b.h} fill="#2a2a30" stroke="#55545a" strokeWidth="0.8" />
              ))}
            </g>
            <circle className="js-core" cx="800" cy="340" r="38" fill="url(#c04-core)" opacity="0.3" />
            <path d="M790 420 L790 360 L800 330 L810 360 L810 420 Z" fill="#45444c" />
            {city.people.map((p, i) => (
              <circle key={i} className="js-person" cx={p.x} cy={p.y} r="3" fill="#ffe6a8" />
            ))}
            {[0, 1, 2].map((i) => (
              <rect key={i} className="js-boat invisible" x={1050 + i * 26} y={400 - i * 10} width="22" height="8" rx="3" fill="#8fa3b8" />
            ))}
            {city.bots.map((_, i) => (
              <circle key={i} className="js-bot invisible" cx="800" cy="340" r="5" fill="#FF3A2A" />
            ))}
            {['#E0A42B', '#4F86FF', '#9FD3FF', '#7CFF4F', '#FF5A5F', '#B48CFF', '#6AD7FF', '#E0315C'].map((c, i) => {
              const a = (i / 8) * Math.PI * 2
              return <circle key={c} className="js-hero invisible" cx={800 + Math.cos(a) * 80} cy={340 + Math.sin(a) * 46} r="7" fill={c} stroke="#fff" strokeWidth="1.5" />
            })}
          </g>
          {Array.from({ length: 12 }, (_, i) => (
            <rect key={i} className="js-debris" x={560 + i * 42} y={600 + (i % 3) * 10} width={6 + (i % 4) * 3} height={6 + (i % 3) * 3} fill="#4a3a2e" />
          ))}
        </svg>
        <div className="js-flash pointer-events-none absolute inset-0 bg-white opacity-0" />
      </div>

      {/* Cabecera */}
      <div className="js-head pointer-events-none absolute left-[5cqw] top-[9cqh]">
        <p className="invisible font-hud text-[0.85cqw] font-bold uppercase tracking-[0.45em] text-[#E0A42B]">Avengers: La era de Ultrón</p>
        <h2 className="invisible mt-[0.8cqh] font-display text-[4cqw] uppercase leading-none text-white">La tragedia de Sokovia</h2>
      </div>

      {/* Etapas */}
      <div className="absolute right-[5cqw] top-[10cqh] flex gap-[0.6cqw]">
        {STAGES.map((s) => {
          const enabled = s.n <= Math.max(step, 0) && step <= 4
          return (
            <button
              key={s.n}
              type="button"
              disabled={!enabled}
              onClick={(e) => {
                playStage(s.n)
                e.currentTarget.blur()
              }}
              className="border px-[0.9cqw] py-[0.8cqh] text-left transition-colors enabled:hover:bg-white/10 disabled:opacity-30"
              style={{ borderColor: stage === s.n ? '#E0A42B' : 'rgb(255 255 255 / 0.2)', background: stage === s.n ? 'rgb(224 164 43 / 0.18)' : 'rgb(0 0 0 / 0.45)' }}
            >
              <span className="block font-display text-[1.2cqw] leading-none text-white">{s.n}</span>
              <span className="block font-hud text-[0.7cqw] font-bold uppercase tracking-[0.2em] text-white/70">{s.title}</span>
            </button>
          )
        })}
      </div>

      {/* Narración de la etapa */}
      {current && step <= 4 && (
        <div key={stage} className="absolute bottom-[10cqh] left-[5cqw] w-[44cqw] border-l-[0.25cqw] border-[#E0A42B] bg-black/60 px-[1.6cqw] py-[1.8cqh]">
          <p className="font-hud text-[0.8cqw] font-bold uppercase tracking-[0.4em] text-[#E0A42B]">
            Etapa {current.n} · {current.title}
          </p>
          <p className="mt-[0.8cqh] font-body text-[1.25cqw] leading-snug text-white/90">{current.text}</p>
        </div>
      )}
      {step === 0 && (
        <p className="absolute bottom-[10cqh] left-[5cqw] w-[44cqw] font-body text-[1.3cqw] font-light text-white/80">
          Sokovia, un pequeño país de Europa del Este. Allí nacieron Wanda y Pietro… y allí Ultrón prepara su golpe final.
        </p>
      )}

      {/* Pietro */}
      <div className="js-pietro invisible pointer-events-none absolute inset-0">
        <div className="js-streak absolute left-[10cqw] right-[30cqw] top-[48cqh] h-[0.5cqh]" style={{ background: 'linear-gradient(90deg, transparent, #6AD7FF 70%, #ffffff)', boxShadow: '0 0 1.6cqw #6AD7FF' }} />
        <div className="js-pietro-text absolute inset-x-0 top-[26cqh] text-center">
          <p className="font-hud text-[0.9cqw] font-bold uppercase tracking-[0.5em] text-[#6AD7FF]">En memoria</p>
          <p className="mt-[1.4cqh] font-display text-[5cqw] uppercase leading-none text-white">Pietro Maximoff</p>
          <p className="mx-auto mt-[9cqh] max-w-[56cqw] font-body text-[1.45cqw] font-light leading-snug text-white/85">
            Hawkeye protegía a un niño cuando una lluvia de disparos cayó sobre ellos. Pietro se interpuso y los salvó a los dos. No sobrevivió.
          </p>
        </div>
      </div>

      {/* Consecuencias */}
      <div className="js-after invisible absolute inset-x-[8cqw] top-[24cqh]">
        <p className="font-hud text-[0.9cqw] font-bold uppercase tracking-[0.5em] text-[#E0A42B]">Después de la batalla</p>
        <p className="mt-[1.4cqh] font-display text-[3.6cqw] uppercase leading-none text-white">Ganaron. Pero no salvaron a todos.</p>
        <div className="mt-[4cqh] grid grid-cols-3 gap-[1.6cqw]">
          {[
            ['Una ciudad borrada', 'Sokovia quedó destruida y hubo víctimas civiles.'],
            ['Familias rotas', 'Muchas personas perdieron a sus seres queridos.'],
            ['Una herida abierta', 'Esta culpa y este dolor tendrán consecuencias muy pronto.'],
          ].map(([t, d]) => (
            <div key={t} className="relative border border-white/15 bg-black/50 px-[1.4cqw] py-[2cqh]">
              <p className="font-display text-[1.7cqw] uppercase leading-none text-white">{t}</p>
              <p className="mt-[1cqh] font-body text-[1.15cqw] font-light text-white/75">{d}</p>
              <Corners size="0.8cqw" className="border-white/30" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
