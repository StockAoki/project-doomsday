import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { useEffect, useRef, useState } from 'react'
import { audio } from '../../../engine/audio'
import { settings } from '../../../engine/settings'
import type { SceneComponentProps } from '../../../types/presentation'
import { GEM_BY_ID } from './gemData'
import { SimFrame, StoneFile, type Fact } from './StoneFile'

/* ═══════════════════════════════════════════════════════════════
   Escena 7 · Gema del Tiempo (Ojo de Agamotto) — Doctor Strange
   0  Cabecera   1  Neurocirujano   2  Accidente   3  Kamar-Taj   4  Dormammu
   Interacción: una línea de tiempo GSAP real (manzana, vela, reloj)
   controlada por Fio: retroceder, detener, avanzar, ×3 y barra de
   arrastre. Desde el paso 4, "Bucle temporal" repite la secuencia
   sin fin, como el bucle con el que Strange venció a Dormammu.
   ═══════════════════════════════════════════════════════════════ */

const GEM = GEM_BY_ID.tiempo

const FACTS: Fact[] = [
  { tag: 'Neurocirujano', text: 'Stephen Strange era un neurocirujano brillante… y muy arrogante.' },
  { tag: 'Accidente', text: 'Un accidente de coche le destrozó los nervios de las manos.' },
  { tag: 'Kamar-Taj', text: 'Buscando una cura, llegó a Kamar-Taj y aprendió las artes místicas.' },
  { tag: 'Dormammu', text: 'Lo atrapó en un bucle de tiempo infinito hasta obligarlo a rendirse.' },
]

export const TIME_STEPS = FACTS.length + 1

const SPEEDS = [
  { v: -1.5, label: 'Retroceder', icon: 'M20 6 L8 16 L20 26 Z M32 6 L20 16 L32 26 Z' },
  { v: 0, label: 'Detener', icon: 'M10 6 H16 V26 H10 Z M22 6 H28 V26 H22 Z' },
  { v: 1, label: 'Avanzar', icon: 'M12 6 L26 16 L12 26 Z' },
  { v: 3, label: 'Adelantar ×3', icon: 'M8 6 L20 16 L8 26 Z M20 6 L32 16 L20 26 Z' },
]

// Mordiscos sobre el borde de la manzana: [x, y, radio]
const BITES = [
  [170, 104, 20],
  [166, 150, 21],
  [124, 188, 20],
  [56, 150, 21],
  [52, 102, 20],
]

export function TimeStone({ step }: SceneComponentProps) {
  const art = useRef<SVGSVGElement>(null)
  const tlRef = useRef<gsap.core.Timeline | null>(null)
  const scrub = useRef<HTMLInputElement>(null)
  const code = useRef<HTMLSpanElement>(null)
  const clock = useRef({ t: 0, speed: 1, loop: false, loops: 0 })
  const [speed, setSpeed] = useState(1)
  const [loop, setLoop] = useState(false)
  const [loops, setLoops] = useState(0)
  const canLoop = step >= 4

  // Construye la secuencia (pausada: el reloj la mueve)
  useGSAP(
    () => {
      const q = gsap.utils.selector(art)
      const tl = gsap.timeline({ paused: true, defaults: { ease: 'none' } })
      BITES.forEach(([, , r], i) => {
        const at = 0.8 + i * 1.1
        tl.fromTo(q(`.js-bite-${i}`), { attr: { r: 0 } }, { attr: { r }, duration: 0.5, ease: 'back.out(2)' }, at)
        tl.fromTo(q(`.js-flesh-${i}`), { attr: { r: 0 } }, { attr: { r: r * 0.78 }, duration: 0.5, ease: 'back.out(2)' }, at)
      })
      tl.fromTo(q('.js-rot'), { opacity: 0 }, { opacity: 0.75, duration: 3 }, 6.5)
        .fromTo(q('.js-apple'), { scale: 1 }, { scale: 0.82, svgOrigin: '110 125', duration: 3 }, 6.5)
        .fromTo(q('.js-leaf'), { rotation: 0, y: 0, opacity: 1 }, { rotation: 70, y: 120, opacity: 0, svgOrigin: '118 48', duration: 2.4, ease: 'power1.in' }, 7)
        .fromTo(q('.js-wax'), { scaleY: 1 }, { scaleY: 0.22, svgOrigin: '330 250', duration: 10 }, 0)
        .fromTo(q('.js-flame'), { y: 0 }, { y: 117, duration: 10 }, 0)
        .fromTo(q('.js-drip'), { attr: { height: 0 } }, { attr: { height: 46 }, duration: 6 }, 2)
        .fromTo(q('.js-hand'), { rotation: 0 }, { rotation: 720, svgOrigin: '252 62', duration: 10 }, 0)
        .fromTo(q('.js-hand-s'), { rotation: 0 }, { rotation: 360 * 10, svgOrigin: '252 62', duration: 10 }, 0)
      tlRef.current = tl
      return () => {
        tlRef.current = null
      }
    },
    { scope: art },
  )

  // Reloj: avanza, retrocede o detiene la secuencia de verdad
  useEffect(() => {
    const tick = (_t: number, deltaMs: number) => {
      const tl = tlRef.current
      if (!tl || settings.get().paused) return
      const c = clock.current
      const dur = tl.duration()
      const dt = Math.min(deltaMs / 1000, 0.05)
      c.t += dt * c.speed
      if (c.loop) {
        if (c.t > dur) {
          c.t -= dur
          c.loops++
          setLoops(c.loops)
          audio.sfx('scan')
        } else if (c.t < 0) {
          c.t += dur
          c.loops++
          setLoops(c.loops)
        }
      } else if (c.t >= dur || c.t <= 0) {
        c.t = Math.min(Math.max(c.t, 0), dur)
        if (c.speed !== 0) {
          c.speed = 0
          setSpeed(0)
        }
      }
      tl.time(c.t)
      const p = c.t / dur
      if (scrub.current && document.activeElement !== scrub.current) scrub.current.value = String(p)
      if (code.current) code.current.textContent = c.t.toFixed(1).padStart(4, '0')
      art.current?.querySelector('.js-eye')?.setAttribute('transform', `rotate(${(c.t * 36).toFixed(2)})`)
    }
    gsap.ticker.add(tick)
    return () => gsap.ticker.remove(tick)
  }, [])

  const setRate = (v: number) => {
    const c = clock.current
    const dur = tlRef.current?.duration() ?? 10
    if (!c.loop && v > 0 && c.t >= dur) c.t = 0
    if (!c.loop && v < 0 && c.t <= 0) c.t = dur
    c.speed = v
    setSpeed(v)
    audio.sfx(v === 0 ? 'select' : 'whoosh')
  }

  const toggleLoop = () => {
    const c = clock.current
    c.loop = !c.loop
    setLoop(c.loop)
    if (c.loop) {
      c.loops = 0
      setLoops(0)
      if (c.speed === 0) setRate(1.5)
      audio.sfx('unlock')
    } else audio.sfx('select')
  }

  useEffect(() => {
    if (!canLoop && clock.current.loop) {
      clock.current.loop = false
      setLoop(false)
    }
  }, [canLoop])

  const dir = speed > 0 ? 'Avanzando' : speed < 0 ? 'Retrocediendo' : 'Tiempo detenido'

  return (
    <StoneFile gem={GEM} number={5} facts={FACTS} step={step}>
      <div data-at="0" data-fx="blur" className="reveal-block h-full w-full">
        <SimFrame gem={GEM} title="Ojo de Agamotto · control temporal" hint={dir}>
          <svg ref={art} viewBox="0 0 400 300" className="absolute inset-x-0 top-[5cqh] mx-auto h-[70%] w-full" aria-hidden>
            <defs>
              <radialGradient id="c03-apple" cx="38%" cy="35%" r="70%">
                <stop offset="0" stopColor="#ff8a7a" />
                <stop offset="0.45" stopColor="#d4202c" />
                <stop offset="1" stopColor="#5e0710" />
              </radialGradient>
              <mask id="c03-bites">
                <rect x="0" y="0" width="400" height="300" fill="white" />
                {BITES.map(([x, y], i) => (
                  <circle key={i} className={`js-bite-${i}`} cx={x} cy={y} r="0" fill="black" />
                ))}
              </mask>
              <mask id="c03-flesh">
                <rect x="0" y="0" width="400" height="300" fill="white" />
                {BITES.map(([x, y], i) => (
                  <circle key={i} className={`js-flesh-${i}`} cx={x} cy={y} r="0" fill="black" />
                ))}
              </mask>
              <radialGradient id="c03-flame" cx="50%" cy="70%" r="60%">
                <stop offset="0" stopColor="#fff6c8" />
                <stop offset="0.5" stopColor="#ffb340" />
                <stop offset="1" stopColor="#ff6a00" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Mandala del Ojo de Agamotto: gira con el tiempo */}
            <g transform="translate(110 125)">
              <g className="js-eye">
                {[118, 100, 84].map((r, i) => (
                  <circle key={r} r={r} fill="none" stroke={GEM.color} strokeOpacity={0.35 - i * 0.07} strokeWidth="1.2" strokeDasharray={i === 1 ? '2 7' : i === 2 ? '14 6' : '1 0'} />
                ))}
                {Array.from({ length: 12 }, (_, i) => (
                  <rect key={i} x="-3" y="-112" width="6" height="10" fill={GEM.color} opacity="0.5" transform={`rotate(${i * 30})`} />
                ))}
                <path d="M-108 0 Q0 -40 108 0 Q0 40 -108 0 Z" fill="none" stroke={GEM.light} strokeOpacity="0.25" strokeWidth="1" />
              </g>
            </g>

            {/* Manzana */}
            <g className="js-apple">
              {/* Pulpa: asoma alrededor de cada mordisco */}
              <path d="M110 70 C80 50 46 70 50 115 C54 160 84 190 110 182 C136 190 166 160 170 115 C174 70 140 50 110 70 Z" fill="#f4e3c2" mask="url(#c03-flesh)" />
              <g mask="url(#c03-bites)">
                <path d="M110 70 C80 50 46 70 50 115 C54 160 84 190 110 182 C136 190 166 160 170 115 C174 70 140 50 110 70 Z" fill="url(#c03-apple)" />
                <path className="js-rot" d="M110 70 C80 50 46 70 50 115 C54 160 84 190 110 182 C136 190 166 160 170 115 C174 70 140 50 110 70 Z" fill="#5a3a14" opacity="0" />
              </g>
              <path d="M110 70 Q108 56 114 46" stroke="#5a3a1a" strokeWidth="4" fill="none" strokeLinecap="round" />
            </g>
            <path className="js-leaf" d="M116 50 Q136 30 156 40 Q138 58 116 50 Z" fill="#3fae4f" />

            {/* Reloj */}
            <g transform="translate(252 62)">
              <circle r="34" fill="rgb(0 0 0 / 0.5)" stroke="#c9d1cc" strokeOpacity="0.6" strokeWidth="2" />
              {Array.from({ length: 12 }, (_, i) => (
                <line key={i} x1="0" y1="-29" x2="0" y2="-24" stroke="#c9d1cc" strokeOpacity="0.7" strokeWidth="2" transform={`rotate(${i * 30})`} />
              ))}
            </g>
            <line className="js-hand" x1="252" y1="62" x2="252" y2="40" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
            <line className="js-hand-s" x1="252" y1="62" x2="252" y2="34" stroke={GEM.color} strokeWidth="1.5" strokeLinecap="round" />

            {/* Vela */}
            <rect x="300" y="250" width="60" height="8" rx="2" fill="#6a6f6c" />
            <rect className="js-wax" x="314" y="100" width="32" height="150" rx="3" fill="#efe6d2" />
            <rect className="js-drip" x="340" y="104" width="5" height="0" rx="2.5" fill="#e3d6ba" />
            <g className="js-flame">
              <line x1="330" y1="100" x2="330" y2="90" stroke="#3a2a1a" strokeWidth="2" />
              <ellipse cx="330" cy="76" rx="11" ry="20" fill="url(#c03-flame)" />
            </g>
          </svg>

          <div className="absolute inset-x-[1.2cqw] bottom-[1.6cqh]">
            <div className="flex items-center gap-[1cqw]">
              <span className="font-hud text-[0.75cqw] font-bold uppercase tracking-[0.25em] text-white/50">
                T+ <span ref={code} className="font-display text-[1.5cqw] tracking-normal" style={{ color: GEM.light }}>00.0</span> s
              </span>
              <input
                ref={scrub}
                type="range"
                min={0}
                max={1}
                step={0.001}
                defaultValue={0}
                onChange={(e) => {
                  const c = clock.current
                  c.t = Number(e.target.value) * (tlRef.current?.duration() ?? 10)
                  if (c.speed !== 0) {
                    c.speed = 0
                    setSpeed(0)
                  }
                }}
                onPointerUp={(e) => e.currentTarget.blur()}
                className="h-[2.4cqh] flex-1 cursor-pointer"
                style={{ accentColor: GEM.color }}
                aria-label="Línea de tiempo"
              />
            </div>
            <div className="mt-[1cqh] flex items-center gap-[0.6cqw]">
              {SPEEDS.map((s) => {
                const on = speed === s.v
                return (
                  <button
                    key={s.label}
                    type="button"
                    onClick={(e) => {
                      setRate(s.v)
                      e.currentTarget.blur()
                    }}
                    className="flex items-center gap-[0.5cqw] border px-[0.9cqw] py-[0.8cqh] font-hud text-[0.78cqw] font-bold uppercase tracking-[0.15em] transition-colors"
                    style={{ borderColor: on ? GEM.color : 'rgb(255 255 255 / 0.18)', background: on ? `${GEM.color}33` : 'rgb(0 0 0 / 0.45)', color: on ? '#fff' : 'rgb(255 255 255 / 0.7)' }}
                  >
                    <svg viewBox="0 0 40 32" className="h-[1.6cqh] w-[1.6cqw]" aria-hidden>
                      <path d={s.icon} fill="currentColor" />
                    </svg>
                    {s.label}
                  </button>
                )
              })}
              {canLoop && (
                <button
                  type="button"
                  onClick={(e) => {
                    toggleLoop()
                    e.currentTarget.blur()
                  }}
                  className="ml-auto border px-[0.9cqw] py-[0.8cqh] font-hud text-[0.78cqw] font-bold uppercase tracking-[0.15em] transition-colors"
                  style={{ borderColor: '#B06BFF', background: loop ? 'rgb(176 107 255 / 0.3)' : 'rgb(0 0 0 / 0.45)', color: '#E8D2FF' }}
                >
                  {loop ? `Bucle nº ${loops + 1}` : 'Bucle temporal'}
                </button>
              )}
            </div>
          </div>
          {loop && (
            <p className="pointer-events-none absolute inset-x-0 top-[5cqh] text-center font-regal text-[1.25cqw] italic text-[#E8D2FF]" style={{ textShadow: '0 0 1cqw rgb(176 107 255 / 0.8)' }}>
              «Dormammu, he venido a negociar.»
            </p>
          )}
        </SimFrame>
      </div>
    </StoneFile>
  )
}
