import { gsap } from 'gsap'
import { useEffect, useRef, useState } from 'react'
import { EASE } from '../../../animations/presets'
import { setAtmosphere } from '../../../engine/atmosphere'
import { audio } from '../../../engine/audio'
import { settings } from '../../../engine/settings'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { useStepReveal } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'

/* ═══════════════════════════════════════════════════════════════
   Escena 4 · Hulk — medidor de radiación gamma
   Mantener pulsado el medidor (o la tecla G) carga la radiación:
   la energía de la atmósfera 3D, el brillo verde y la vibración
   crecen con el nivel. Al 100 % aparece Hulk.
   ═══════════════════════════════════════════════════════════════ */

const FACTS = [
  'Científico brillante. Experimentaba con radiación gamma.',
  'El experimento falló: cuando se enfurece, se transforma en Hulk.',
  'El ejército lo persigue para convertirlo en un arma.',
]

export const GAMMA_STEPS = FACTS.length

const SEGMENTS = 24
const GREEN = '#7CFF4F'

export function GammaMeter({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const content = useRef<HTMLDivElement>(null)
  const segs = useRef<(HTMLSpanElement | null)[]>([])
  const readout = useRef<HTMLSpanElement>(null)
  const glow = useRef<HTMLDivElement>(null)
  const word = useRef<HTMLParagraphElement>(null)
  const holding = useRef(false)
  const [maxed, setMaxed] = useState(false)
  useStepReveal(root, step)

  useEffect(() => {
    const reduced = prefersReducedMotion()
    let level = 0
    let sent = 0
    let lastTick = 0
    let done = false

    const render = () => {
      const lit = Math.round(level * SEGMENTS)
      segs.current.forEach((el, i) => {
        if (!el) return
        const on = i < lit
        el.style.background = on ? (i > SEGMENTS * 0.8 ? '#E9FFDF' : GREEN) : 'rgb(255 255 255 / 0.06)'
        el.style.boxShadow = on ? `0 0 ${0.4 + level}cqw ${GREEN}` : 'none'
      })
      if (readout.current) readout.current.textContent = String(Math.round(level * 100)).padStart(3, '0')
      if (glow.current) glow.current.style.opacity = String(level * 0.95)
      if (word.current && !done) word.current.style.opacity = String(0.04 + level * 0.22)
      if (Math.abs(level - sent) > 0.02 || (level === 0 && sent !== 0)) {
        sent = level
        setAtmosphere({ energy: level })
      }
    }

    const onMax = () => {
      done = true
      setMaxed(true)
      audio.sfx('impact')
      audio.sfx('thunder')
      if (word.current) {
        gsap.fromTo(
          word.current,
          { opacity: 0.3, scale: reduced ? 1 : 1.35 },
          { opacity: 0.5, scale: 1, duration: reduced ? 0.3 : 0.9, ease: EASE.cine },
        )
      }
      const stage = root.current?.closest('[data-scene]')
      if (stage && !reduced) {
        gsap.fromTo(stage, { x: -14 }, { x: 0, duration: 0.9, ease: 'elastic.out(1.2, 0.2)' })
      }
    }

    const tick = (_time: number, deltaMs: number) => {
      if (settings.get().paused) return
      const dt = Math.min(deltaMs / 1000, 0.1)
      const before = level
      if (holding.current) level = Math.min(1, level + dt * 0.3)
      else if (!done) level = Math.max(0, level - dt * 0.2)
      if (level !== before) {
        if (holding.current && level - lastTick >= 0.1) {
          lastTick = level
          audio.sfx('scan')
        }
        if (!holding.current) lastTick = level
        render()
      }
      // Vibración progresiva mientras se carga
      if (content.current && !reduced) {
        const amp = holding.current && level > 0.5 ? (level - 0.5) * 9 : 0
        gsap.set(content.current, { x: amp ? gsap.utils.random(-amp, amp) : 0, y: amp ? gsap.utils.random(-amp, amp) * 0.6 : 0 })
      }
      if (level >= 1 && !done) onMax()
    }

    render()
    gsap.ticker.add(tick)

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() !== 'g' || e.ctrlKey || e.metaKey) return
      e.stopPropagation()
      audio.unlock()
      holding.current = true
    }
    const onKeyUp = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === 'g') holding.current = false
    }
    window.addEventListener('keydown', onKeyDown, { capture: true })
    window.addEventListener('keyup', onKeyUp)
    return () => {
      gsap.ticker.remove(tick)
      window.removeEventListener('keydown', onKeyDown, { capture: true })
      window.removeEventListener('keyup', onKeyUp)
    }
  }, [])

  const press = (on: boolean) => () => {
    holding.current = on
  }

  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <div
        ref={glow}
        className="pointer-events-none absolute inset-0 opacity-0"
        style={{ background: `radial-gradient(ellipse at 68% 55%, ${GREEN}55, transparent 60%), radial-gradient(ellipse at center, transparent 50%, rgb(40 120 20 / 0.45) 100%)` }}
      />
      <p
        ref={word}
        aria-hidden
        className="pointer-events-none absolute right-[-2cqw] top-1/2 -translate-y-1/2 select-none font-display text-[34cqw] leading-none opacity-5"
        style={{ color: GREEN, textShadow: `0 0 3cqw ${GREEN}` }}
      >
        HULK
      </p>

      <div ref={content} className="absolute inset-0">
        {/* Expediente */}
        <div className="absolute left-[6cqw] top-1/2 w-[46cqw] -translate-y-1/2">
          <p data-at={0} data-fx="fade" className="reveal-block font-hud text-[0.95cqw] font-bold uppercase tracking-[0.5em]" style={{ color: GREEN }}>
            Expediente · Sujeto gamma
          </p>
          <h2 data-at={0} data-fx="mask" className="reveal-block mt-[1.2cqh] font-display text-[5.6cqw] uppercase leading-none text-white">
            Bruce Banner
          </h2>
          <ul className="mt-[4cqh] space-y-[2.2cqh]">
            {FACTS.map((f, i) => (
              <li key={f} data-at={i} data-fx="rise" className="reveal-block flex gap-[1.2cqw]">
                <span className="mt-[0.9cqh] size-[0.7cqw] shrink-0 rotate-45" style={{ background: GREEN, boxShadow: `0 0 0.8cqw ${GREEN}` }} />
                <span className="font-body text-[1.85cqw] font-light leading-snug text-white/90">{f}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Medidor */}
        <div data-at={0} data-fx="scale" data-delay="0.6" className="reveal-block absolute right-[12cqw] top-1/2 flex -translate-y-1/2 flex-col items-center">
          <p className="font-hud text-[0.9cqw] font-bold uppercase tracking-[0.45em] text-white/60">Radiación gamma</p>
          <button
            type="button"
            aria-label="Mantén pulsado para cargar radiación gamma"
            onPointerDown={(e) => {
              audio.unlock()
              e.currentTarget.setPointerCapture(e.pointerId)
              holding.current = true
            }}
            onPointerUp={press(false)}
            onPointerCancel={press(false)}
            onLostPointerCapture={press(false)}
            className="bevel relative mt-[2cqh] flex h-[52cqh] w-[9cqw] cursor-pointer flex-col-reverse gap-[0.35cqh] border border-white/15 bg-black/40 p-[0.7cqw] transition-colors hover:border-white/35"
          >
            {Array.from({ length: SEGMENTS }, (_, i) => (
              <span
                key={i}
                ref={(el) => {
                  segs.current[i] = el
                }}
                className="w-full flex-1 transition-[background] duration-100"
              />
            ))}
          </button>
          <p className="mt-[2cqh] font-display text-[4cqw] leading-none text-white">
            <span ref={readout}>000</span>
            <span className="ml-[0.4cqw] text-[1.6cqw] text-white/50">%</span>
          </p>
          <p
            className="mt-[1.2cqh] font-hud text-[0.85cqw] font-bold uppercase tracking-[0.35em]"
            style={{ color: maxed ? GREEN : 'rgb(196 205 199 / 0.55)' }}
          >
            {maxed ? 'Carga máxima' : 'Mantén pulsado · tecla G'}
          </p>
        </div>
      </div>
    </div>
  )
}
