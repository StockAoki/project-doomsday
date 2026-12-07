import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { useRef, useState } from 'react'
import { EASE } from '../../../animations/presets'
import { setAtmosphere } from '../../../engine/atmosphere'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { usePrevStep } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { useCanvasLoop } from '../c03/canvasLoop'
import { CAST, type CastMember } from './cast'
import { CastCard } from './kit05'

/* ═══════════════════════════════════════════════════════════════
   Escena 15 · El chasquido
   0 Pantalla blanca y silencio. Botón "Reproducir el chasquido" (o
     ESPACIO): las fichas de los desaparecidos se desintegran en polvo.
     Fio reproduce lo que ocurre en la película (no decide nada).
   1 Tres categorías (aparecen al terminar la desintegración):
     supervivientes, desaparecidos y fallecidos ANTES del chasquido
     (Loki, Heimdall, Gamora, Vision: no son víctimas de él).
   2 "El 50 % de la vida del universo ha desaparecido."
   Los estados son narrativos y locales a esta escena: no se toca el
   progreso, los logros ni nada de lo desbloqueado.
   ═══════════════════════════════════════════════════════════════ */

export const SNAP_STEPS = 3

// Orden intercalado (los desaparecidos quedan repartidos por la cuadrícula)
const GRID_ORDER = ['iron-man', 'spider', 'cap', 'bucky', 'thor', 'groot', 'widow', 'wanda', 'hulk', 'panther', 'rocket', 'falcon', 'nebula', 'star-lord', 'war-machine', 'strange', 'hawkeye', 'drax', 'ant-man', 'mantis', 'fury', 'hill']
const GRID = GRID_ORDER.map((id) => CAST.find((c) => c.id === id)!)
const BEFORE = CAST.filter((c) => c.fate === 'dead-before')

interface Dust {
  x: number
  y: number
  vx: number
  vy: number
  life: number
  c: string
}

export function TheSnap({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const prevRef = usePrevStep()
  const dust = useRef<Dust[]>([])
  const [played, setPlayed] = useState(false)
  const playedRef = useRef(false)
  const endRef = useRef(0)

  useCanvasLoop(canvas, (ctx, w, h, dt) => {
    ctx.clearRect(0, 0, w, h)
    const list = dust.current
    for (const p of list) {
      p.life -= dt * 0.35
      p.vx += dt * 14
      p.vy -= dt * 6
      p.x += p.vx * dt
      p.y += p.vy * dt
      ctx.globalAlpha = Math.max(0, p.life) * 0.9
      ctx.fillStyle = p.c
      ctx.fillRect(p.x, p.y, 2, 2)
    }
    if (list.length && list[0].life <= 0) dust.current = list.filter((p) => p.life > 0)
    ctx.globalAlpha = 1
  })

  const dissolve = (instant: boolean) => {
    if (playedRef.current) return
    playedRef.current = true
    setPlayed(true)
    const q = gsap.utils.selector(root)
    const reduced = prefersReducedMotion() || instant
    const host = root.current?.getBoundingClientRect()
    const tl = gsap.timeline({ delay: instant ? 0 : 0.8 })
    tl.to(q('.js-intro'), { autoAlpha: 0, duration: instant ? 0 : 1.2 })
      .to(q('.js-bg'), { backgroundColor: '#0b0b0c', duration: instant ? 0 : 3 }, '<')
      .fromTo(q('.js-card'), { autoAlpha: 0 }, { autoAlpha: 1, duration: instant ? 0 : 1.2, stagger: instant ? 0 : 0.04 }, '<1')
    const vanished = q('.js-card[data-fate="vanished"]')
    endRef.current = performance.now() + (instant ? 0 : (0.8 + 3.2 + vanished.length * 0.85 + 2.4) * 1000)
    vanished.forEach((el, i) => {
      const card = el as HTMLElement
      const start = instant ? 0 : 3.2 + i * 0.85
      tl.add(() => {
        if (reduced || !host) return
        const b = card.getBoundingClientRect()
        const color = card.dataset.color ?? '#9a8a7a'
        const n = 140
        for (let k = 0; k < n; k++) {
          const fx = Math.random()
          dust.current.push({
            x: b.left - host.left + fx * b.width,
            y: b.top - host.top + Math.random() * b.height,
            vx: 10 + Math.random() * 30,
            vy: -5 - Math.random() * 20,
            life: 0.6 + Math.random() * 0.8 + fx * 0.6,
            c: k % 3 ? '#8a7a6a' : color,
          })
        }
      }, start)
        .to(card.querySelector('.js-face'), { clipPath: 'inset(0% 0% 0% 100%)', filter: 'grayscale(1)', duration: reduced ? 0.01 : 2.2, ease: 'power1.in' }, start)
        .to(card.querySelector('.js-gone'), { autoAlpha: 1, duration: reduced ? 0.01 : 1 }, start + (reduced ? 0 : 1.6))
    })
    tl.add(() => setAtmosphere({ intensity: 0.05 }))
  }

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const from = prevRef.current
      prevRef.current = step
      const instant = from < 0 && step > 0
      if (from < 0 && step === 0) {
        setAtmosphere({ intensity: 0, energy: 0 })
        gsap.fromTo(q('.js-intro > *'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 2.4, stagger: 1.4, delay: 2.5 })
      }
      if (step >= 1 && !playedRef.current) dissolve(instant)
      if (step >= 1 && (from < 1 || instant)) {
        // Las categorías aparecen cuando termina la desintegración
        const wait = instant ? 0 : Math.max(0, (endRef.current - performance.now()) / 1000)
        gsap.fromTo(q('.js-tag'), { autoAlpha: 0 }, { autoAlpha: 1, duration: instant ? 0 : 0.8, stagger: instant ? 0 : 0.03, delay: wait })
        gsap.fromTo(q('.js-before'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: instant ? 0 : 1.2, ease: EASE.cine, delay: wait + (instant ? 0 : 0.6) })
      }
      if (step >= 2 && (from < 2 || instant)) {
        gsap.to(q('.js-grid, .js-before'), { opacity: 0.25, duration: instant ? 0 : 1.5 })
        gsap.fromTo(q('.js-fifty'), { autoAlpha: 0 }, { autoAlpha: 1, duration: instant ? 0 : 3, delay: instant ? 0 : 0.8 })
      }
    },
    { scope: root, dependencies: [step] },
  )

  const fateLabel = (c: CastMember) => (c.fate === 'survivor' ? 'Superviviente' : 'Desaparecido')

  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <div className="js-bg absolute inset-0" style={{ backgroundColor: '#f4f2ee' }} />

      {/* Intro en blanco */}
      <div className="js-intro absolute inset-0 flex flex-col items-center justify-center text-center">
        <p className="invisible font-regal text-[2.6cqw] text-[#1a1a1a]">Thanos chasquea los dedos.</p>
        <div className="invisible mt-[5cqh] flex flex-col items-center">
          <button
            type="button"
            onClick={(e) => {
              dissolve(false)
              e.currentTarget.blur()
            }}
            className="border-2 border-[#1a1a1a] px-[2cqw] py-[1.2cqh] font-hud text-[1cqw] font-bold uppercase tracking-[0.35em] text-[#1a1a1a] transition-colors hover:bg-[#1a1a1a] hover:text-white"
          >
            Reproducir el chasquido
          </button>
          <p className="mt-[2cqh] max-w-[40cqw] font-body text-[1.05cqw] italic text-[#3a3a3a]">Vas a reproducir lo que ocurre en la película. No es una decisión: es lo que pasó.</p>
        </div>
      </div>

      {/* Fichas */}
      <div className="js-grid absolute inset-x-[5cqw] top-[11cqh] grid grid-cols-11 gap-x-[0.7cqw] gap-y-[3.6cqh]">
        {GRID.map((c) => (
          <div key={c.id} className="js-card invisible relative aspect-[3/4]" data-fate={c.fate} data-color={c.color}>
            <div className="js-face absolute inset-0" style={{ clipPath: 'inset(0% 0% 0% 0%)' }}>
              <CastCard c={c} className="h-full w-full" />
            </div>
            {c.fate === 'vanished' && (
              <div className="js-gone invisible absolute inset-0 grid place-items-center border border-dashed border-white/25">
                <span className="px-[0.3cqw] text-center font-hud text-[0.6cqw] font-bold uppercase tracking-[0.1em] text-white/45">{c.name}</span>
              </div>
            )}
            <span
              className="js-tag invisible absolute -bottom-[2.4cqh] inset-x-0 text-center font-hud text-[0.55cqw] font-bold uppercase tracking-[0.12em]"
              style={{ color: c.fate === 'survivor' ? '#C9D1DA' : '#8a7a6a' }}
            >
              {fateLabel(c)}
            </span>
          </div>
        ))}
      </div>

      {/* Fallecidos antes del chasquido */}
      <div className="js-before invisible absolute inset-x-[5cqw] top-[60cqh]">
        <p className="font-hud text-[0.8cqw] font-bold uppercase tracking-[0.35em] text-white/55">Murieron antes del chasquido · no son víctimas de él</p>
        <div className="mt-[1.2cqh] grid grid-cols-4 gap-[1.2cqw]">
          {BEFORE.map((c) => (
            <div key={c.id} className="flex items-center gap-[0.8cqw] border border-white/10 bg-black/40 p-[0.6cqw]">
              <CastCard c={c} dim className="aspect-[3/4] w-[4.4cqw] shrink-0" />
              <div>
                <p className="font-display text-[1.2cqw] uppercase leading-none text-white/80">{c.name}</p>
                <p className="mt-[0.4cqh] font-body text-[0.9cqw] leading-snug text-white/55">{c.note}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <canvas ref={canvas} className="pointer-events-none absolute inset-0 h-full w-full" />
      {played && step < 1 && <p className="pointer-events-none absolute inset-x-0 bottom-[10cqh] text-center font-hud text-[0.8cqw] font-bold uppercase tracking-[0.4em] text-white/30">Espacio · continuar</p>}

      <div className="js-fifty invisible pointer-events-none absolute inset-0 flex flex-col items-center justify-center bg-black/55 text-center">
        <p className="font-display text-[4.4cqw] uppercase leading-[1.05] text-white">El 50 % de la vida</p>
        <p className="font-display text-[4.4cqw] uppercase leading-[1.05] text-white">del universo ha desaparecido.</p>
      </div>
    </div>
  )
}
