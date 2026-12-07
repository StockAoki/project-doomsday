import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { useEffect, useRef, useState, type RefObject } from 'react'
import { EASE } from '../../../animations/presets'
import { unlockAchievement } from '../../../engine/achievements'
import { setAtmosphere } from '../../../engine/atmosphere'
import { audio } from '../../../engine/audio'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { Split } from '../../../scenes/kit/Kit'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { makeGlow, useCanvasLoop } from './canvasLoop'
import { AssetOr, GemIcon } from './GemIcon'
import { GEMS, type GemId } from './gemData'
import { FINGERS, H, SOCKETS, VEINS, W } from './gauntletData'

/* ═══════════════════════════════════════════════════════════════
   Escena 9 · Guantelete del Infinito (actividad de colección)
   SVG detallado (sin modelos externos). Si algún día existe
   `models/guantelete.glb` o `images/acto-1/c03/guantelete.png`,
   la imagen sustituye al dibujo; los engastes son capas encima.
   Interacción: elegir gema (clic o 1–6) y tocar su engaste.
   Cada gema encaja, ilumina el metal y enciende sus venas de energía.
   Con las seis: secuencia multicolor + logro guardado en LocalStorage.
   La disposición de los engastes es didáctica.
   ═══════════════════════════════════════════════════════════════ */

export const GAUNTLET_STEPS = 1

export function GoldDefs() {
  return (
    <defs>
      <linearGradient id="c03-gold" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#4a300a" />
        <stop offset="0.18" stopColor="#a67822" />
        <stop offset="0.42" stopColor="#f3d27a" />
        <stop offset="0.52" stopColor="#fff1c2" />
        <stop offset="0.66" stopColor="#c99430" />
        <stop offset="1" stopColor="#5a3a0c" />
      </linearGradient>
      <linearGradient id="c03-gold-v" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#f6d985" />
        <stop offset="0.5" stopColor="#b8862b" />
        <stop offset="1" stopColor="#5e3f0e" />
      </linearGradient>
      <radialGradient id="c03-recess">
        <stop offset="0" stopColor="#1a1208" />
        <stop offset="0.75" stopColor="#3a2708" />
        <stop offset="1" stopColor="#8a6418" />
      </radialGradient>
    </defs>
  )
}

export function LightDefs() {
  return (
    <defs>
      {GEMS.map((g) => (
        <radialGradient key={g.id} id={`c03-light-${g.id}`}>
          <stop offset="0" stopColor={g.light} stopOpacity="0.95" />
          <stop offset="0.35" stopColor={g.color} stopOpacity="0.55" />
          <stop offset="1" stopColor={g.color} stopOpacity="0" />
        </radialGradient>
      ))}
      <filter id="c03-vein" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="2.2" result="b" />
        <feMerge>
          <feMergeNode in="b" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>
  )
}

export function GauntletArt() {
  const edge = { stroke: '#3b2606', strokeWidth: 1.6, strokeLinejoin: 'round' as const }
  return (
    <g>
      {/* Antebrazo */}
      <path d="M112 405 L288 405 L302 556 L98 556 Z" fill="url(#c03-gold)" {...edge} />
      {[432, 478, 524].map((y, i) => (
        <path key={y} d={`M${108 - i * 2} ${y} L${292 + i * 2} ${y}`} stroke="#3b2606" strokeOpacity="0.7" strokeWidth="2" />
      ))}
      {[432, 478, 524].map((y, i) => (
        <path key={`h${y}`} d={`M${108 - i * 2} ${y + 2} L${292 + i * 2} ${y + 2}`} stroke="#fff1c2" strokeOpacity="0.35" strokeWidth="1" />
      ))}
      <path d="M200 440 L214 455 L200 470 L186 455 Z" fill="url(#c03-gold-v)" {...edge} />

      {/* Pulgar */}
      <g transform="rotate(-38 112 350)">
        <rect x="94" y="292" width="36" height="62" rx="12" fill="url(#c03-gold)" {...edge} />
        <rect x="96" y="240" width="32" height="50" rx="10" fill="url(#c03-gold)" {...edge} />
        <rect x="98" y="200" width="28" height="40" rx="14" fill="url(#c03-gold)" {...edge} />
        <path d="M102 268 L122 268 M103 222 L121 222" stroke="#3b2606" strokeOpacity="0.6" />
      </g>

      {/* Dedos */}
      {FINGERS.map((f) => {
        const s1 = f.l * 0.36
        const s2 = f.l * 0.3
        const s3 = f.l * 0.3
        const top = 226
        return (
          <g key={f.x} transform={`rotate(${f.a} ${f.x} ${top})`}>
            <rect x={f.x - f.w / 2} y={top - s1} width={f.w} height={s1} rx="8" fill="url(#c03-gold)" {...edge} />
            <rect x={f.x - f.w / 2 + 1.5} y={top - s1 - s2 - 2} width={f.w - 3} height={s2} rx="8" fill="url(#c03-gold)" {...edge} />
            <rect x={f.x - f.w / 2 + 3} y={top - s1 - s2 - s3 - 4} width={f.w - 6} height={s3} rx={(f.w - 6) / 2} fill="url(#c03-gold)" {...edge} />
            <ellipse cx={f.x} cy={top - s1} rx={f.w * 0.42} ry="5" fill="url(#c03-gold-v)" {...edge} />
            <ellipse cx={f.x} cy={top - s1 - s2 - 2} rx={f.w * 0.38} ry="4.5" fill="url(#c03-gold-v)" {...edge} />
            <path d={`M${f.x} ${top - s1 + 10} L${f.x} ${top - 8}`} stroke="#fff1c2" strokeOpacity="0.4" />
          </g>
        )
      })}

      {/* Dorso de la mano */}
      <path d="M100 250 Q100 222 126 220 L276 220 Q302 224 304 254 L300 360 Q296 398 270 412 L130 412 Q104 398 100 360 Z" fill="url(#c03-gold)" {...edge} />
      <path d="M118 236 L282 236" stroke="#3b2606" strokeOpacity="0.5" />
      <path d="M200 286 L236 318 L200 352 L164 318 Z" fill="none" stroke="#3b2606" strokeOpacity="0.7" strokeWidth="2" />
      <path d="M200 280 L242 318 L200 358 L158 318 Z" fill="none" stroke="#fff1c2" strokeOpacity="0.35" />
      <path d="M118 380 Q200 400 282 380" fill="none" stroke="#3b2606" strokeOpacity="0.6" strokeWidth="2" />
      <path d="M126 262 L160 300 M274 262 L240 300" stroke="#3b2606" strokeOpacity="0.45" />
    </g>
  )
}

/** Explosión de energía multicolor al completar la colección. */
function SurgeCanvas({ ctrlRef }: { ctrlRef: RefObject<{ power: number }> }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const dataRef = useRef<{ glows: HTMLCanvasElement[]; parts: { a: number; s: number; c: number; d: number }[] } | null>(null)
  useCanvasLoop(canvas, (ctx, w, h, dt, time) => {
    const P = ctrlRef.current.power
    ctx.clearRect(0, 0, w, h)
    if (P <= 0.001) return
    const d = (dataRef.current ??= {
      glows: GEMS.map((g) => makeGlow(g.rgb, 128, 1)),
      parts: Array.from({ length: prefersReducedMotion() ? 80 : 260 }, () => ({ a: Math.random() * Math.PI * 2, s: 0.3 + Math.random(), c: Math.floor(Math.random() * 6), d: Math.random() })),
    })
    const cx = w * 0.34
    const cy = h * 0.5
    ctx.globalCompositeOperation = 'lighter'
    const rays = 36
    for (let i = 0; i < rays; i++) {
      const a = (i / rays) * Math.PI * 2 + time * 0.25
      const len = Math.max(w, h) * (0.25 + 0.6 * P) * (0.7 + 0.3 * Math.sin(time * 3 + i))
      ctx.globalAlpha = 0.18 * P
      ctx.strokeStyle = GEMS[i % 6].color
      ctx.lineWidth = 6 + P * 14
      ctx.beginPath()
      ctx.moveTo(cx, cy)
      ctx.lineTo(cx + Math.cos(a) * len, cy + Math.sin(a) * len)
      ctx.stroke()
    }
    for (const p of d.parts) {
      p.d += dt * p.s * 0.35
      if (p.d > 1) {
        p.d = 0
        p.a = Math.random() * Math.PI * 2
      }
      const r = p.d * Math.max(w, h) * 0.6
      const sz = 10 + (1 - p.d) * 16
      ctx.globalAlpha = P * (1 - p.d)
      ctx.drawImage(d.glows[p.c], cx + Math.cos(p.a) * r - sz / 2, cy + Math.sin(p.a) * r - sz / 2, sz, sz)
    }
    GEMS.forEach((_, i) => {
      const s = w * 0.12 * P * (1 + Math.sin(time * 2 + i) * 0.2)
      const a = (i / 6) * Math.PI * 2 + time * 0.8
      ctx.globalAlpha = 0.6 * P
      ctx.drawImage(d.glows[i], cx + Math.cos(a) * w * 0.05 - s, cy + Math.sin(a) * w * 0.05 - s, s * 2, s * 2)
    })
    ctx.globalAlpha = 1
    ctx.globalCompositeOperation = 'source-over'
  })
  return <canvas ref={canvas} className="pointer-events-none absolute inset-0 h-full w-full" />
}

export function Gauntlet({ active }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const surge = useRef({ power: 0 })
  const [placed, setPlaced] = useState<GemId[]>([])
  const [selected, setSelected] = useState<GemId | null>(null)
  const [message, setMessage] = useState('Elige una gema y toca su engaste.')
  const [last, setLast] = useState<GemId | null>(null)
  const [complete, setComplete] = useState(false)

  useEffect(() => {
    deferAtmosphere({ intensity: 0.35, fog: 0.5, energy: 0 })
  }, [])

  const place = (id: GemId) => {
    if (placed.includes(id) || complete) return
    const next = [...placed, id]
    setPlaced(next)
    setSelected(null)
    setLast(id)
    const g = GEMS.find((x) => x.id === id)!
    setMessage(`${g.full} · engaste del ${SOCKETS[id].spot}.`)
    if (next.length === GEMS.length) {
      setComplete(true)
      // Se guarda ya (LocalStorage): aunque se avance antes de que acabe la secuencia
      unlockAchievement('guantelete-infinito')
    }
  }

  const select = (id: GemId) => {
    if (placed.includes(id) || complete) return
    setSelected(id)
    audio.sfx('select')
    const g = GEMS.find((x) => x.id === id)!
    setMessage(`${g.full} seleccionada. Busca su engaste.`)
  }

  const trySocket = (id: GemId) => {
    if (placed.includes(id) || complete) return
    if (!selected) {
      setMessage('Primero elige una gema de la colección.')
      audio.sfx('wrong')
      return
    }
    if (selected === id) {
      place(id)
      return
    }
    const want = GEMS.find((x) => x.id === id)!
    setMessage(`Ese engaste pertenece a la ${want.full}.`)
    audio.sfx('wrong')
    const el = root.current?.querySelector(`[data-socket="${id}"]`)
    if (el && !prefersReducedMotion()) gsap.fromTo(el, { x: -6 }, { x: 0, duration: 0.6, ease: 'elastic.out(1, 0.3)' })
  }

  const reset = () => {
    setPlaced([])
    setSelected(null)
    setLast(null)
    setComplete(false)
    setMessage('Elige una gema y toca su engaste.')
    surge.current.power = 0
    const q = gsap.utils.selector(root)
    gsap.set(q('.js-final, .js-final-line'), { autoAlpha: 0 })
    gsap.set(q('.js-light, .js-vein'), { clearProps: 'all' })
    gsap.set(q('.js-art'), { autoAlpha: 1, scale: 1, filter: 'none' })
    gsap.set(q('.js-panel'), { autoAlpha: 1 })
    setAtmosphere({ energy: 0 })
    audio.sfx('select')
  }

  // Teclas 1–6: coloca directamente la gema (atajo del presentador)
  useEffect(() => {
    if (!active) return
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return
      const n = Number.parseInt(e.key, 10)
      if (n >= 1 && n <= 6) {
        e.stopPropagation()
        place(GEMS[n - 1].id)
      }
    }
    window.addEventListener('keydown', onKey, { capture: true })
    return () => window.removeEventListener('keydown', onKey, { capture: true })
  })

  // Encaje de una gema: vuela desde la bandeja, se ilumina el metal y las venas
  useGSAP(
    () => {
      if (!last) return
      const q = gsap.utils.selector(root)
      const reduced = prefersReducedMotion()
      const gemEl = root.current?.querySelector<HTMLElement>(`[data-socket="${last}"] .js-set`)
      const tray = root.current?.querySelector<HTMLElement>(`[data-tray="${last}"] .js-tray-gem`)
      const g = GEMS.find((x) => x.id === last)!
      const tl = gsap.timeline()
      if (gemEl && tray && !reduced) {
        const a = tray.getBoundingClientRect()
        const b = gemEl.getBoundingClientRect()
        tl.fromTo(
          gemEl,
          { x: a.left + a.width / 2 - (b.left + b.width / 2), y: a.top + a.height / 2 - (b.top + b.height / 2), scale: a.width / b.width, rotation: -90 },
          { x: 0, y: 0, scale: 1, rotation: 0, duration: 0.9, ease: 'power3.inOut' },
        )
      } else if (gemEl) {
        tl.fromTo(gemEl, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 })
      }
      tl.add(() => {
        audio.sfx('unlock')
        setAtmosphere({ energy: 0.35 })
        gsap.delayedCall(0.9, () => setAtmosphere({ energy: 0 }))
      })
        .fromTo(q(`.js-light-${last}`), { opacity: 0, scale: 0.3, svgOrigin: `${SOCKETS[last].x} ${SOCKETS[last].y}` }, { opacity: 0.9, scale: 1.3, duration: 0.35, ease: 'power2.out' })
        .to(q(`.js-light-${last}`), { opacity: 0.6, scale: 1, duration: 1.2, ease: 'power2.inOut' })
        .fromTo(q(`.js-vein-${last}`), { strokeDashoffset: 300, opacity: 1 }, { strokeDashoffset: 0, duration: 1.2, ease: 'power2.out' }, '<-0.3')
        .fromTo(q(`[data-socket="${last}"] .js-ring`), { scale: 1, opacity: 1 }, { scale: 3.2, opacity: 0, duration: 0.9, ease: 'power2.out' }, '<')
        .fromTo(q('.js-count'), { scale: 1.5, color: g.light }, { scale: 1, color: '#ffffff', duration: 0.7, ease: 'back.out(2)' }, '<')
    },
    { scope: root, dependencies: [last], revertOnUpdate: false },
  )

  // Secuencia final multicolor
  useGSAP(
    () => {
      if (!complete) return
      const q = gsap.utils.selector(root)
      const reduced = prefersReducedMotion()
      const tl = gsap.timeline({ delay: 1.1, defaults: { ease: EASE.cine } })
      tl.add(() => {
        audio.sfx('thunder')
        setAtmosphere({ energy: 1 })
      })
        .to(q('.js-panel'), { autoAlpha: 0, duration: 0.6 }, 0)
        .to(surge.current, { power: 1, duration: reduced ? 0.6 : 1.9, ease: 'power2.in' }, 0)
        .to(q('.js-art'), { filter: 'brightness(1.6) saturate(1.3)', duration: 1.9, ease: 'power2.in' }, 0)
        .fromTo(q('.js-art'), { x: 0 }, { x: reduced ? 0 : 4, duration: 0.05, repeat: reduced ? 0 : 30, yoyo: true, ease: 'none' }, 0.4)
        .add(() => audio.sfx('impact'))
        .fromTo(q('.js-flash'), { opacity: 0 }, { opacity: reduced ? 0.3 : 1, duration: 0.1, ease: 'none' })
        .to(q('.js-flash'), { opacity: 0, duration: 1.6, ease: 'power2.out' })
        .to(q('.js-art'), { autoAlpha: 0.25, scale: 0.94, filter: 'brightness(1) blur(2px)', duration: 1.4 }, '<')
        .to(surge.current, { power: 0.35, duration: 2 }, '<')
        .add(() => setAtmosphere({ energy: 0.3 }), '<')
        .set(q('.js-final'), { autoAlpha: 1 }, '<0.2')
      ;[0, 1, 2].forEach((i) => {
        tl.set(q(`.js-final-line-${i}`), { autoAlpha: 1 })
          .fromTo(q(`.js-final-line-${i} .js-word`), { yPercent: 110 }, { yPercent: 0, duration: 1, stagger: reduced ? 0 : 0.08 })
          .add(() => audio.sfx(i === 2 ? 'thunder' : 'reveal'), '<')
          .to({}, { duration: 0.6 })
      })
      tl.fromTo(q('.js-final-foot'), { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.8 })
    },
    { scope: root, dependencies: [complete], revertOnUpdate: false },
  )

  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <SurgeCanvas ctrlRef={surge} />

      {/* Guantelete */}
      <div className="js-art absolute left-[16cqw] top-[8cqh] h-[82cqh]" style={{ aspectRatio: `${W} / ${H}` }}>
        <AssetOr
          src="images/acto-1/c03/guantelete.png"
          alt="Guantelete del Infinito"
          className="absolute inset-0 h-full w-full object-contain"
          fallback={
            <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full overflow-visible" aria-hidden>
              <GoldDefs />
              <GauntletArt />
            </svg>
          }
        />
        {/* Capa de luz y venas (encima del dibujo o de la imagen) */}
        <svg viewBox={`0 0 ${W} ${H}`} className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" aria-hidden>
          <LightDefs />
          <style>{'@keyframes c03-flow { to { stroke-dashoffset: -64; } }'}</style>
          {GEMS.map((g) => (
            <g key={g.id} style={{ mixBlendMode: 'screen' }}>
              <circle className={`js-light js-light-${g.id}`} cx={SOCKETS[g.id].x} cy={SOCKETS[g.id].y} r={SOCKETS[g.id].r * 5.5} fill={`url(#c03-light-${g.id})`} opacity={placed.includes(g.id) ? undefined : 0} />
              <g filter="url(#c03-vein)">
                {VEINS[g.id].map((d) => (
                  <path
                    key={d}
                    className={`js-vein js-vein-${g.id}`}
                    d={d}
                    fill="none"
                    stroke={g.light}
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeDasharray="300"
                    opacity={placed.includes(g.id) ? undefined : 0}
                  />
                ))}
                {placed.includes(g.id) &&
                  VEINS[g.id].map((d) => (
                    <path key={`f${d}`} d={d} fill="none" stroke="#ffffff" strokeWidth="1.4" strokeLinecap="round" strokeDasharray="4 12" style={{ animation: 'c03-flow 1.2s linear infinite' }} />
                  ))}
              </g>
            </g>
          ))}
        </svg>

        {/* Engastes */}
        {GEMS.map((g) => {
          const s = SOCKETS[g.id]
          const has = placed.includes(g.id)
          const target = selected === g.id
          const size = `${((s.r * 2.3) / W) * 100}%`
          return (
            <button
              key={g.id}
              type="button"
              data-socket={g.id}
              aria-label={`Engaste de la ${g.full}`}
              onClick={(e) => {
                trySocket(g.id)
                e.currentTarget.blur()
              }}
              className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full"
              style={{ left: `${(s.x / W) * 100}%`, top: `${(s.y / H) * 100}%`, width: size, aspectRatio: '1' }}
            >
              <span className="absolute inset-0 rounded-full" style={{ background: 'radial-gradient(circle, #1a1208 0%, #3a2708 70%, #8a6418 100%)', boxShadow: 'inset 0 0 0.4cqw #000' }} />
              <span
                className={`js-ring absolute inset-[-8%] rounded-full border-2 ${!has && selected ? 'animate-pulse' : ''}`}
                style={{ borderColor: has ? g.light : target ? g.color : `${g.color}66`, boxShadow: target ? `0 0 1cqw ${g.color}` : undefined }}
              />
              {has && (
                <span className="js-set absolute inset-[-14%]">
                  <GemIcon gem={g} className="size-full" />
                </span>
              )}
            </button>
          )
        })}
      </div>

      {/* Panel de colección */}
      <div className="js-panel absolute left-[56cqw] right-[6cqw] top-[10cqh]">
        <p className="font-hud text-[0.9cqw] font-bold uppercase tracking-[0.45em] text-[var(--act-accent)]">Actividad de colección</p>
        <div className="mt-[1cqh] flex items-end justify-between">
          <h2 className="font-display text-[3.4cqw] uppercase leading-none text-white">El Guantelete del Infinito</h2>
        </div>
        <div className="mt-[2.4cqh] flex items-baseline gap-[1cqw]">
          <span className="font-hud text-[0.9cqw] font-bold uppercase tracking-[0.35em] text-white/50">Gemas</span>
          <span className="js-count inline-block font-display text-[4.4cqw] leading-none text-white">{placed.length}</span>
          <span className="font-display text-[2.2cqw] leading-none text-white/35">/ 6</span>
          <div className="ml-[1cqw] flex flex-1 gap-[0.4cqw]">
            {GEMS.map((g) => (
              <span key={g.id} className="h-[0.7cqh] flex-1 transition-colors duration-500" style={{ background: placed.includes(g.id) ? g.color : 'rgb(255 255 255 / 0.1)', boxShadow: placed.includes(g.id) ? `0 0 0.6cqw ${g.color}` : undefined }} />
            ))}
          </div>
        </div>

        <div className="mt-[3cqh] grid grid-cols-2 gap-[0.9cqw]">
          {GEMS.map((g, i) => {
            const has = placed.includes(g.id)
            const sel = selected === g.id
            return (
              <button
                key={g.id}
                type="button"
                data-tray={g.id}
                disabled={has}
                onClick={(e) => {
                  select(g.id)
                  e.currentTarget.blur()
                }}
                onMouseEnter={() => !has && audio.sfx('hover')}
                className="relative flex items-center gap-[1cqw] border px-[1cqw] py-[1.2cqh] text-left transition-all duration-300 enabled:hover:bg-white/[0.07]"
                style={{
                  borderColor: sel ? g.color : has ? `${g.color}44` : 'rgb(255 255 255 / 0.14)',
                  background: sel ? `${g.color}26` : 'rgb(0 0 0 / 0.35)',
                  boxShadow: sel ? `0 0 1.2cqw ${g.color}66` : undefined,
                  opacity: has ? 0.45 : 1,
                }}
              >
                <span className="js-tray-gem size-[3cqw] shrink-0">
                  <GemIcon gem={g} className="size-full" dim={has} />
                </span>
                <span>
                  <span className="block font-display text-[1.35cqw] uppercase leading-none text-white">{g.name}</span>
                  <span className="mt-[0.4cqh] block font-hud text-[0.72cqw] font-bold uppercase tracking-[0.18em]" style={{ color: has ? 'rgb(255 255 255 / 0.5)' : g.color }}>
                    {has ? 'Engastada' : g.vessel}
                  </span>
                </span>
                <span className="ml-auto font-hud text-[0.8cqw] font-bold text-white/30">{i + 1}</span>
              </button>
            )
          })}
        </div>

        <p className="mt-[2.4cqh] min-h-[3cqh] font-body text-[1.25cqw] text-white/85">{message}</p>
        <p className="mt-[2cqh] border-l-2 border-white/20 pl-[1cqw] font-body text-[0.95cqw] font-light italic leading-snug text-white/50">
          Actividad educativa: en este punto de la historia, nadie ha reunido todavía las seis gemas.
        </p>
      </div>

      <div className="js-flash pointer-events-none absolute inset-0 bg-white opacity-0" />

      {/* Final */}
      <div className="js-final invisible pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
        {['Seis gemas.', 'Poder sobre la existencia.', 'Una amenaza inimaginable.'].map((l, i) => (
          <p
            key={l}
            className={`js-final-line js-final-line-${i} invisible font-display uppercase leading-[1.05] ${i === 2 ? 'mt-[2cqh] text-[5cqw] text-[#C9A2FF]' : 'text-[4.2cqw] text-white'}`}
            style={{ textShadow: i === 2 ? '0 0 2.4cqw rgb(150 80 255 / 0.6)' : '0 0 2cqw rgb(255 255 255 / 0.25)' }}
          >
            <Split text={l} />
          </p>
        ))}
        <div className="js-final-foot invisible pointer-events-auto mt-[5cqh] flex items-center gap-[2.4cqw]">
          <button
            type="button"
            onClick={(e) => {
              reset()
              e.currentTarget.blur()
            }}
            className="font-hud text-[0.9cqw] font-bold uppercase tracking-[0.35em] text-white/55 transition-colors hover:text-white"
          >
            Reiniciar colección
          </button>
          <span className="font-hud text-[0.9cqw] font-bold uppercase tracking-[0.35em] text-white/35">Espacio · continuar</span>
        </div>
      </div>
    </div>
  )
}
