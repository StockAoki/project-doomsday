import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { useRef, useState } from 'react'
import { EASE } from '../../../animations/presets'
import { setAtmosphere } from '../../../engine/atmosphere'
import { audio } from '../../../engine/audio'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { usePrevStep } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { useCanvasLoop } from '../c03/canvasLoop'

/* ═══════════════════════════════════════════════════════════════
   Escena 12 · La batalla de Wakanda
   Capas: cielo · ciudad con el escudo · campo de batalla · héroes ·
   hordas de Outriders (Canvas, partículas recicladas) · Bifrost.
   0 el escudo · 1 los Outriders chocan · 2 se abre una brecha
   3 son demasiados · 4 ¡el Bifrost! Thor, Rocket y Groot · 5 resumen
   Clic en un héroe: su papel en la batalla.
   ═══════════════════════════════════════════════════════════════ */

export const WAKANDA_BATTLE_STEPS = 6

const HEROES = [
  { id: 'BP', name: "Black Panther y el ejército de Wakanda", c: '#9B6BFF', x: 46, y: 70, at: 0 },
  { id: 'CA', name: 'Capitán América, en primera línea', c: '#4F86FF', x: 49, y: 64, at: 0 },
  { id: 'WS', name: 'Bucky, con su nuevo brazo de vibranium', c: '#8FA3B8', x: 51, y: 76, at: 0 },
  { id: 'BW', name: 'Natasha Romanoff', c: '#FF5A5F', x: 47, y: 82, at: 0 },
  { id: 'FA', name: 'Falcon, desde el aire', c: '#C24A3A', x: 52, y: 40, at: 0 },
  { id: 'WM', name: 'War Machine, desde el aire', c: '#9AA3AD', x: 56, y: 34, at: 0 },
  { id: 'HB', name: 'Bruce Banner dentro de la armadura Hulkbuster (Hulk se niega a salir)', c: '#E0A42B', x: 44, y: 58, at: 0 },
  { id: 'SW', name: 'Wanda: protege a Vision… y luego baja al campo de batalla', c: '#E0315C', x: 22, y: 46, at: 0 },
  { id: 'VI', name: 'Vision, en el laboratorio de Shuri', c: '#E0436B', x: 18, y: 40, at: 0 },
  { id: 'TH', name: 'Thor, con Stormbreaker', c: '#9FD3FF', x: 64, y: 62, at: 4 },
  { id: 'RO', name: 'Rocket', c: '#C79A5A', x: 66, y: 72, at: 4 },
  { id: 'GR', name: 'Groot', c: '#7FB55A', x: 61, y: 72, at: 4 },
]

const TEXT = [
  { t: 'El escudo de Wakanda', d: 'Una cúpula de energía protege la ciudad mientras Shuri trabaja en la gema de Vision.' },
  { t: 'Los Outriders', d: 'Miles de criaturas de Thanos se lanzan contra el escudo, aunque mueran al tocarlo.' },
  { t: 'Una brecha', d: "T'Challa abre una parte del escudo para que entren por un solo punto. «¡Wakanda por siempre!»" },
  { t: 'Son demasiados', d: 'Los héroes empiezan a quedar rodeados.' },
  { t: '¡El Bifrost!', d: 'Un rayo de luz cae del cielo: Thor llega con Rocket, Groot y Stormbreaker. «¡Tráiganme a Thanos!»' },
  { t: 'Todos en Wakanda', d: 'Los Avengers que quedaban en la Tierra luchan juntos, por primera vez desde Civil War.' },
]

interface Bug {
  x: number
  y: number
  v: number
  alive: number
}

export function WakandaBattle({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const prevRef = usePrevStep()
  const ctrl = useRef({ phase: 0, bifrost: 0, density: 0 })
  const bugsRef = useRef<Bug[] | null>(null)
  const [info, setInfo] = useState<string | null>(null)
  const s = Math.min(Math.max(step, 0), WAKANDA_BATTLE_STEPS - 1)

  useCanvasLoop(canvas, (ctx, w, h, dt, time) => {
    const c = ctrl.current
    const n = prefersReducedMotion() ? 180 : 520
    const bugs = (bugsRef.current ??= Array.from({ length: n }, () => ({ x: 1 + Math.random() * 0.5, y: 0.5 + Math.random() * 0.42, v: 0.04 + Math.random() * 0.05, alive: 1 })))
    ctx.clearRect(0, 0, w, h)
    const target = c.phase <= 1 ? 0.37 : c.phase === 2 ? 0.5 : 0.3
    const active = Math.floor(bugs.length * c.density)
    ctx.fillStyle = '#d9c9a0'
    for (let i = 0; i < active; i++) {
      const b = bugs[i]
      if (b.alive <= 0) {
        b.x = 1 + Math.random() * 0.3
        b.y = 0.5 + Math.random() * 0.42
        b.alive = 1
      }
      const tx = c.phase >= 3 ? target + (i % 7) * 0.03 : target
      if (b.x > tx) b.x -= b.v * dt * (c.phase >= 3 ? 1.4 : 1)
      else {
        b.x += (Math.random() - 0.5) * 0.004
        if (c.phase === 1) b.alive -= dt * 2.5
      }
      // Bifrost: barre a los que están cerca
      if (c.bifrost > 0) {
        const d = Math.hypot((b.x - 0.63) * w, (b.y - 0.66) * h)
        if (d < c.bifrost * w * 0.32) b.alive -= dt * 4
      }
      ctx.globalAlpha = Math.max(0, Math.min(1, b.alive)) * 0.85
      const x = b.x * w
      const y = b.y * h + Math.sin(time * 9 + i) * 1.5
      ctx.fillRect(x, y, 4, 3)
    }
    ctx.globalAlpha = 1
    // Rayos de Thor
    if (c.bifrost > 0.3) {
      ctx.strokeStyle = '#dff4ff'
      ctx.lineWidth = 2
      ctx.shadowColor = '#9FD3FF'
      ctx.shadowBlur = 12
      for (let k = 0; k < 3; k++) {
        if (Math.random() > 0.5) continue
        let x = 0.63 * w
        let y = 0.6 * h
        ctx.beginPath()
        ctx.moveTo(x, y)
        const a = Math.random() * Math.PI * 2
        for (let j = 0; j < 6; j++) {
          x += Math.cos(a) * 30 + (Math.random() - 0.5) * 30
          y += Math.sin(a) * 20 + (Math.random() - 0.5) * 30
          ctx.lineTo(x, y)
        }
        ctx.stroke()
      }
      ctx.shadowBlur = 0
    }
  })

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const reduced = prefersReducedMotion()
      const from = prevRef.current
      prevRef.current = step
      const reached = (n: number) => from < n && step >= n
      const c = ctrl.current
      const tl = gsap.timeline({ defaults: { ease: EASE.cine }, delay: from < 0 ? 0.4 : 0 })
      if (reached(0)) {
        tl.fromTo(q('.js-dome'), { autoAlpha: 0, scale: 0.6 }, { autoAlpha: 1, scale: 1, duration: 1.6, svgOrigin: '420 560' }).fromTo(q('.js-hero[data-at="0"]'), { autoAlpha: 0, scale: 0 }, { autoAlpha: 1, scale: 1, duration: 0.4, stagger: 0.07, ease: 'back.out(2)' }, '-=0.6')
      }
      if (reached(1)) {
        c.phase = 1
        tl.to(c, { density: 0.6, duration: 2 }).add(() => {
          audio.sfx('alarm')
          setAtmosphere({ energy: 0.4 })
        }, 0)
        if (!reduced) tl.to(q('.js-dome'), { opacity: 0.6, duration: 0.12, repeat: 7, yoyo: true }, 0.8)
      }
      if (reached(2)) {
        c.phase = 2
        tl.to(q('.js-gap'), { opacity: 1, duration: 0.8 }).to(c, { density: 0.85, duration: 1.5 }, '<').add(() => audio.sfx('impact'), '<')
      }
      if (reached(3)) {
        c.phase = 3
        tl.to(c, { density: 1, duration: 2 }).add(() => setAtmosphere({ energy: 0.7 }), 0)
      }
      if (reached(4)) {
        tl.set(q('.js-bifrost'), { autoAlpha: 1 })
          .fromTo(q('.js-bifrost'), { scaleY: 0 }, { scaleY: 1, duration: reduced ? 0.2 : 0.5, transformOrigin: '50% 0%', ease: 'power4.in' })
          .add(() => {
            audio.sfx('thunder')
            audio.sfx('impact')
            setAtmosphere({ energy: 1 })
          })
          .fromTo(q('.js-flash'), { opacity: reduced ? 0.2 : 0.9 }, { opacity: 0, duration: 1.4 })
          .to(c, { bifrost: 1, duration: 1.6, ease: 'power2.out' }, '<')
          .fromTo(q('.js-hero[data-at="4"]'), { autoAlpha: 0, scale: 0 }, { autoAlpha: 1, scale: 1, duration: 0.5, stagger: 0.1, ease: 'back.out(2.5)' }, '<0.2')
          .to(q('.js-bifrost'), { autoAlpha: 0, duration: 1 }, '<0.6')
          .to(c, { density: 0.55, duration: 2 }, '<')
          .add(() => setAtmosphere({ energy: 0.35 }))
      }
      if (from < 0 && step > 0) tl.progress(1)
      gsap.fromTo(q('.js-text'), { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.8, delay: from < 0 ? 0.6 : 0.1 })
    },
    { scope: root, dependencies: [step] },
  )

  const tx = TEXT[s]

  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <linearGradient id="c05-wk-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1a1430" />
            <stop offset="1" stopColor="#4a3a2a" />
          </linearGradient>
          <radialGradient id="c05-dome" cx="50%" cy="100%" r="100%">
            <stop offset="0.6" stopColor="#9B6BFF" stopOpacity="0.05" />
            <stop offset="1" stopColor="#9B6BFF" stopOpacity="0.45" />
          </radialGradient>
        </defs>
        <rect width="1600" height="900" fill="url(#c05-wk-sky)" />
        <path d="M0 470 L200 430 L400 460 L700 420 L1000 450 L1300 410 L1600 440 L1600 900 L0 900 Z" fill="#2a3a22" />
        <path d="M1150 900 L1150 480 Q1300 440 1600 470 L1600 900 Z" fill="#1d2a18" />
        {/* Ciudad */}
        {[120, 170, 220, 270, 330, 390, 450, 510].map((x, i) => (
          <rect key={x} x={x} y={560 - (i % 3) * 60 - 60} width="40" height={(i % 3) * 60 + 60} fill="#3a2f4a" />
        ))}
        <path className="js-dome" d="M60 560 Q420 120 780 560 Z" fill="url(#c05-dome)" stroke="#C9A2FF" strokeWidth="3" />
        <path className="js-gap" d="M700 470 Q740 520 780 560" stroke="#FF8A1F" strokeWidth="6" fill="none" opacity="0" />
        <path d="M0 560 L1600 560" stroke="#000" strokeOpacity="0.2" />
      </svg>
      <canvas ref={canvas} className="pointer-events-none absolute inset-0 h-full w-full" />
      <div className="js-bifrost invisible pointer-events-none absolute left-[61cqw] top-0 h-[66cqh] w-[4cqw]" style={{ background: 'linear-gradient(90deg, #ff5a5a, #ffd23f, #2fe07a, #3d8bff, #a23bff)', filter: 'blur(4px)', boxShadow: '0 0 6cqw #ffffff' }} />
      <div className="js-flash pointer-events-none absolute inset-0 bg-white opacity-0" />

      {HEROES.map((h) => (
        <button
          key={h.id}
          type="button"
          data-at={h.at}
          onClick={(e) => {
            setInfo(h.name)
            audio.sfx('select')
            e.currentTarget.blur()
          }}
          className="js-hero invisible absolute grid size-[2.6cqw] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-white font-hud text-[0.72cqw] font-bold text-black"
          style={{ left: `${h.x}%`, top: `${h.y}%`, background: h.c, boxShadow: `0 0 1cqw ${h.c}` }}
        >
          {h.id}
        </button>
      ))}

      <div className="pointer-events-none absolute left-[5cqw] top-[8cqh]">
        <p className="font-hud text-[0.85cqw] font-bold uppercase tracking-[0.45em] text-[#9B6BFF]">Wakanda</p>
        <h2 className="mt-[0.6cqh] font-display text-[3.6cqw] uppercase leading-none text-white">La batalla de Wakanda</h2>
      </div>
      <div className="pointer-events-none absolute right-[5cqw] top-[9cqh] w-[32cqw]">
        <div key={s} className="js-text border-l-[0.25cqw] border-[#9B6BFF] bg-black/65 px-[1.6cqw] py-[1.8cqh]">
          <p className="font-display text-[1.9cqw] uppercase leading-none text-white">{tx.t}</p>
          <p className="mt-[1cqh] font-body text-[1.15cqw] font-light leading-snug text-white/85">{tx.d}</p>
        </div>
        {info && <p className="mt-[1.4cqh] border border-white/20 bg-black/70 px-[1.2cqw] py-[1cqh] font-body text-[1.05cqw] text-white/85">{info}</p>}
      </div>
    </div>
  )
}
