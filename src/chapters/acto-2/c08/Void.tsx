import { gsap } from 'gsap'
import { useRef, useState } from 'react'
import { setAtmosphere } from '../../../engine/atmosphere'
import { audio } from '../../../engine/audio'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { useStore } from '../../../lib/createStore'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { useCanvasLoop } from '../../acto-1/c03/canvasLoop'
import { Narration } from '../../acto-1/c06/kit06'
import { useSteps } from '../../acto-1/c06/useSteps'
import { Interference } from '../c07/kit07'
import { Folder, Portrait, Source, TvaHead, TvaStamp } from '../../shared/tva/TvaKit'
import { ALIOTH, LOKI_GREEN, SYLVIE, TVA, TVA_PAL } from '../../shared/tva/tvaTheme'
import { fmtDate, saveAlioth, tvaFile, VOID_LOKIS, type LokiVariant } from './data08'
import { HornedFigure } from './kit08'

/* ═══════════════════════════════════════════════════════════════
   Escenas 14–16 del Capítulo 08: el Vacío, las variantes de Loki
   y Alioth.
   ═══════════════════════════════════════════════════════════════ */

/* ───────────── Escena 14 · El Vacío ───────────── */

const SPOTS = [
  { id: 'ruin', x: 18, y: 52, t: 'Estructuras abandonadas', d: 'Edificios enteros de otras épocas, sin ciudad alrededor. Alguien los construyó en una realidad que ya no existe.' },
  { id: 'tech', x: 44, y: 64, t: 'Restos tecnológicos', d: 'Máquinas y vehículos de realidades con tecnologías distintas, oxidándose juntos.' },
  { id: 'odd', x: 63, y: 74, t: 'Objetos fuera de contexto', d: 'Cosas cotidianas en un lugar donde no deberían estar. Todo lo podado acaba aquí, venga de donde venga.' },
  { id: 'city', x: 80, y: 55, t: 'Restos de ciudades', d: 'Fragmentos de calles y fachadas de líneas temporales eliminadas.' },
  { id: 'storm', x: 52, y: 26, t: 'La tormenta del horizonte', d: 'Una enorme nube que se mueve como si estuviera viva. Los que viven aquí la temen. (Escena 16.)' },
]
export const VOID_STEPS = 3

export function TheVoid({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [spot, setSpot] = useState<string | null>(null)
  const s = SPOTS.find((x) => x.id === spot)
  useSteps(root, step, ({ tl, q, reached, reduced, instant }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: TVA_PAL.office, mode: 'tva', intensity: 0.25 })
      tl.fromTo(q('.js-prune'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6 })
        .fromTo(q('.js-ring'), { attr: { r: 300 }, autoAlpha: 0 }, { attr: { r: 150 }, autoAlpha: 1, duration: 0.6 }, '+=0.6')
        .add(() => !instant && audio.sfx('impact'))
        .to(q('.js-pl'), { autoAlpha: 0, duration: 0.3 })
        .fromTo(q('.js-dust'), { autoAlpha: 1, x: 0, y: 0 }, { autoAlpha: 0, x: () => gsap.utils.random(-160, 160), y: () => gsap.utils.random(-200, 40), duration: reduced ? 0.3 : 1.6, ease: 'power2.out' }, '<')
    }
    if (reached(1)) {
      tl.to(q('.js-prune'), { autoAlpha: 0, duration: 0.5 })
        .add(() => setAtmosphere({ palette: TVA_PAL.void, mode: 'cosmic', intensity: 0.3 }))
        .fromTo(q('.js-land'), { autoAlpha: 0, scale: 1.08 }, { autoAlpha: 1, scale: 1, duration: reduced ? 0.3 : 2 })
        .fromTo(q('.js-spot'), { autoAlpha: 0, scale: 0 }, { autoAlpha: 1, scale: 1, duration: 0.4, stagger: 0.12 })
    }
    if (reached(2)) tl.fromTo(q('.js-end'), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.7 }).fromTo(q('.js-fall'), { strokeDashoffset: 300 }, { strokeDashoffset: 0, duration: 1 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Interference k={step >= 1 ? 'void' : 'tva'} color={step >= 1 ? ALIOTH : TVA.red} />
      <div className="js-prune invisible absolute inset-0">
        <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
          <rect width="1600" height="900" fill="#120a04" />
          <g className="js-pl">
            <HornedFigure x={800} y={640} s={1} fill="#1c2a1a" />
          </g>
          {Array.from({ length: 40 }, (_, i) => (
            <circle key={i} className="js-dust" cx={780 + (i % 8) * 6} cy={500 + Math.floor(i / 8) * 26} r="4" fill={TVA.red} opacity="0" />
          ))}
          <circle className="js-ring" cx="800" cy="520" r="150" fill="none" stroke={TVA.red} strokeWidth="6" opacity="0" />
        </svg>
        <Narration color={TVA.red} step={0} lines={[{ k: 'Sede de la TVA', t: 'Loki es podado', d: 'La jueza Ravonna Renslayer poda a Loki. Parece su final… pero podar no destruye: envía a otro lugar.' }]} />
      </div>
      <div className="js-land invisible absolute inset-0">
        <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
          <defs>
            <linearGradient id="void-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#2a1a36" />
              <stop offset="0.6" stopColor="#4a3a4a" />
              <stop offset="1" stopColor="#2a2228" />
            </linearGradient>
          </defs>
          <rect width="1600" height="900" fill="url(#void-sky)" />
          <path d="M600 260 Q700 120 860 180 Q980 110 1060 230 Q900 300 760 280 Z" fill="#1a0f22" opacity="0.85" />
          <path d="M0 560 Q400 520 800 560 T1600 540 L1600 900 L0 900 Z" fill="#3a3036" />
          <g fill="#241c22">
            <path d="M200 560 L200 380 L260 340 L320 380 L320 560 Z" />
            <rect x="220" y="410" width="22" height="30" fill="#4a3a3a" />
            <path d="M620 640 L700 600 L820 610 L860 650 L640 660 Z" />
            <circle cx="680" cy="660" r="22" />
            <circle cx="820" cy="660" r="22" />
            <rect x="980" y="660" width="40" height="40" transform="rotate(20 1000 680)" />
            <path d="M1080 700 Q1100 640 1140 700 Z" />
            <path d="M1220 560 L1220 420 L1280 420 L1280 380 L1340 380 L1340 560 Z" />
            <path d="M1380 560 L1380 460 L1440 460 L1440 560 Z" />
          </g>
          <path d="M0 720 Q500 690 1000 730 T1600 710 L1600 900 L0 900 Z" fill="#2a2228" />
          <g className="js-pl2">
            <HornedFigure x={520} y={780} s={0.8} fill="#141a14" />
          </g>
        </svg>
        {SPOTS.map((x) => (
          <button
            key={x.id}
            type="button"
            onClick={(e) => (setSpot(x.id), audio.sfx('select'), e.currentTarget.blur())}
            className="js-spot invisible absolute grid size-[2.4cqw] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 bg-black/50"
            style={{ left: `${x.x}%`, top: `${x.y}%`, borderColor: spot === x.id ? '#fff' : '#D8C8E8' }}
          >
            <span className="size-[0.7cqw] animate-ping rounded-full bg-[#D8C8E8]" />
          </button>
        ))}
        <div className="absolute left-[5cqw] top-[7cqh]">
          <p className="font-mono text-[0.8cqw] uppercase tracking-[0.3em] text-[#D8C8E8]">Destino de lo podado</p>
          <h2 className="mt-[0.5cqh] font-display text-[3cqw] uppercase leading-none text-white">El Vacío</h2>
        </div>
        <div className="absolute right-[5cqw] top-[7cqh] w-[32cqw] border-l-[0.3cqw] bg-black/70 px-[1.2cqw] py-[1.2cqh]" style={{ borderColor: ALIOTH }}>
          {s ? (
            <>
              <p className="font-mono text-[0.7cqw] uppercase tracking-[0.25em] text-[#D8C8E8]">Exploración</p>
              <p className="mt-[0.4cqh] font-display text-[1.6cqw] uppercase leading-none text-white">{s.t}</p>
              <p className="mt-[0.8cqh] font-body text-[1.02cqw] leading-snug text-white/85">{s.d}</p>
            </>
          ) : (
            <p className="font-body text-[1.05cqw] leading-snug text-white/85">Loki despierta en un páramo gris lleno de restos. Toca los puntos para explorarlo.</p>
          )}
          <p className="mt-[1cqh] font-body text-[0.8cqw] italic text-white/45">Representación conceptual: no reproduce objetos concretos de la serie.</p>
        </div>
      </div>
      <div className="js-end invisible absolute inset-x-[5cqw] bottom-[11cqh] grid grid-cols-[22cqw_1fr] items-center gap-[2cqw] border border-[#D8C8E8]/30 bg-black/80 px-[1.4cqw] py-[1.2cqh]">
        <svg viewBox="0 0 220 110" className="h-[12cqh] w-full" aria-hidden>
          <line x1="10" y1="24" x2="210" y2="24" stroke={TVA.amber} strokeWidth="4" />
          <path d="M80 24 Q100 24 120 8" stroke={TVA.red} strokeWidth="3" fill="none" />
          <path d="M112 4 L124 16 M124 4 L112 16" stroke={TVA.red} strokeWidth="3" />
          <path className="js-fall" d="M118 14 Q160 60 180 96" stroke="#D8C8E8" strokeWidth="3" fill="none" strokeDasharray="300" />
          <rect x="150" y="90" width="64" height="16" fill={ALIOTH} opacity="0.5" />
          <text x="182" y="102" textAnchor="middle" fill="#fff" fontSize="9" className="font-mono">
            VACÍO
          </text>
        </svg>
        <p className="font-body text-[1.1cqw] leading-snug text-white/90">
          El Vacío está <b className="text-[#D8C8E8]">al final del tiempo</b>. Las personas y objetos podados por la TVA pueden terminar aquí. Loki no está solo: le esperan otras variantes de sí mismo.
        </p>
      </div>
    </div>
  )
}

/* ───────────── Escena 15 · Las variantes de Loki ───────────── */

function Motif({ m, color }: { m: LokiVariant['motif']; color: string }) {
  return (
    <svg viewBox="0 0 200 200" className="h-full w-full" aria-hidden>
      {m === 'crown' && <path d="M40 150 L60 70 Q40 40 20 20 Q70 40 80 90 L120 90 Q130 40 180 20 Q160 40 140 70 L160 150 Z" fill="none" stroke={color} strokeWidth="5" />}
      {m === 'small' && <path d="M70 140 L80 100 Q70 84 60 76 Q86 84 92 106 L108 106 Q114 84 140 76 Q130 84 120 100 L130 140 Z" fill="none" stroke={color} strokeWidth="5" />}
      {m === 'armor' && (
        <g fill="none" stroke={color} strokeWidth="5">
          <path d="M50 60 L100 40 L150 60 L140 150 L100 170 L60 150 Z" />
          <path d="M100 40 L100 170 M60 90 L140 90" strokeWidth="3" />
        </g>
      )}
      {m === 'scale' && (
        <g fill="none" stroke={color} strokeWidth="3">
          {Array.from({ length: 16 }, (_, i) => (
            <path key={i} d={`M${30 + (i % 4) * 40 + (Math.floor(i / 4) % 2) * 20} ${50 + Math.floor(i / 4) * 30} q20 -24 40 0`} />
          ))}
        </g>
      )}
      {m === 'suit' && (
        <g fill="none" stroke={color} strokeWidth="5">
          <path d="M40 40 L100 110 L160 40" />
          <path d="M92 110 L100 170 L108 110 L100 100 Z" fill={color} />
          <rect x="30" y="30" width="140" height="150" />
        </g>
      )}
    </svg>
  )
}

export function VoidLokis() {
  const [sel, setSel] = useState(VOID_LOKIS[0].id)
  const v = VOID_LOKIS.find((x) => x.id === sel)!
  const pick = (id: string) => {
    setSel(id)
    audio.sfx('select')
    requestAnimationFrame(() => {
      if (prefersReducedMotion()) return
      gsap.fromTo('.js-vfile > *', { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.06 })
      gsap.fromTo('.js-trait', { scaleX: 0 }, { scaleX: 1, duration: 0.9, stagger: 0.1, transformOrigin: 'left center', ease: 'power3.out' })
    })
  }
  return (
    <div className="relative h-full w-full overflow-hidden">
      <Interference color={LOKI_GREEN} />
      <TvaHead code="Refugio de los Lokis · el Vacío" title="Las variantes de Loki" color="#9BE38A" />
      <div className="absolute inset-x-[5cqw] top-[21cqh] grid grid-cols-5 gap-[1cqw]">
        {VOID_LOKIS.map((x) => (
          <button key={x.id} type="button" onClick={(e) => (pick(x.id), e.currentTarget.blur())} className="relative h-[20cqh] overflow-hidden border text-left transition-transform duration-300" style={{ background: x.bg, borderColor: sel === x.id ? x.who.color : 'rgb(255 255 255 / 0.12)', transform: sel === x.id ? 'translateY(-1cqh)' : undefined }}>
            <div className="absolute inset-[15%] opacity-40">
              <Motif m={x.motif} color={x.who.color} />
            </div>
            <div className="absolute inset-x-0 bottom-0 bg-black/60 px-[0.8cqw] py-[0.8cqh]">
              <p className="font-mono text-[0.58cqw] uppercase tracking-[0.2em]" style={{ color: x.who.color }}>
                {x.tagline}
              </p>
              <p className="font-display text-[1.3cqw] uppercase leading-none text-white">{x.who.name}</p>
            </div>
          </button>
        ))}
      </div>
      <div className="js-vfile absolute inset-x-[5cqw] top-[45cqh] grid grid-cols-[13cqw_1.3fr_1fr] gap-[2cqw]">
        <Portrait p={v.who} className="h-[34cqh] w-full" shape={<div className="absolute inset-[12%] opacity-30"><Motif m={v.motif} color={v.who.color} /></div>} />
        <div className="border-l-[0.3cqw] bg-black/65 px-[1.4cqw] py-[1.2cqh]" style={{ borderColor: v.who.color }}>
          <div className="flex items-center justify-between">
            <p className="font-mono text-[0.7cqw] uppercase tracking-[0.25em]" style={{ color: v.who.color }}>
              Lo que sabemos
            </p>
            <Source kind="canon" />
          </div>
          <ul className="mt-[0.8cqh] space-y-[0.7cqh]">
            {v.known.map((k) => (
              <li key={k} className="font-body text-[1.02cqw] leading-snug text-white/85">
                · {k}
              </li>
            ))}
          </ul>
          <p className="mt-[1.2cqh] font-mono text-[0.62cqw] uppercase tracking-[0.25em] text-white/40">Lo que la serie no cuenta</p>
          <p className="mt-[0.3cqh] font-body text-[0.95cqw] italic text-white/60">{v.unknown}</p>
        </div>
        <div className="bg-black/55 px-[1.2cqw] py-[1.2cqh]">
          <p className="font-mono text-[0.7cqw] uppercase tracking-[0.25em] text-white/55">Perfil (interpretación)</p>
          {v.traits.map((t) => (
            <div key={t.k} className="mt-[1.4cqh]">
              <div className="flex justify-between font-mono text-[0.7cqw] uppercase tracking-[0.15em] text-white/75">
                <span>{t.k}</span>
              </div>
              <div className="mt-[0.4cqh] h-[0.9cqh] bg-white/10">
                <div className="js-trait h-full" style={{ width: `${Math.max(3, t.v * 100)}%`, background: v.who.color }} />
              </div>
            </div>
          ))}
          <p className="mt-[2cqh] font-body text-[0.95cqw] leading-snug text-white/70">Misma persona en origen; personalidades, capacidades y objetivos muy distintos.</p>
        </div>
      </div>
    </div>
  )
}

/* ───────────── Escena 16 · Alioth ───────────── */

interface Blob {
  a: number
  r: number
  s: number
  sp: number
  k: number
}

function AliothCloud({ ctl }: { ctl: { distract: number; enchant: number; part: number } }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const st = useRef<{ blobs: Blob[]; dark: HTMLCanvasElement | null; gold: HTMLCanvasElement | null; spark: HTMLCanvasElement | null; flash: number }>({ blobs: [], dark: null, gold: null, spark: null, flash: 0 })
  useCanvasLoop(canvasRef, (ctx, w, h, dt, time) => {
    const s = st.current
    if (!s.dark) {
      const mk = (inner: string, outer: string) => {
        const c = document.createElement('canvas')
        c.width = c.height = 128
        const g = c.getContext('2d')!
        const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64)
        gr.addColorStop(0, inner)
        gr.addColorStop(1, outer)
        g.fillStyle = gr
        g.fillRect(0, 0, 128, 128)
        return c
      }
      s.dark = mk('rgba(14,6,20,0.9)', 'rgba(10,4,16,0)')
      s.gold = mk('rgba(255,200,110,0.55)', 'rgba(255,170,60,0)')
      s.spark = mk('rgba(200,120,255,0.8)', 'rgba(140,60,220,0)')
      const n = prefersReducedMotion() ? 70 : 150
      for (let i = 0; i < n; i++) s.blobs.push({ a: Math.random() * Math.PI * 2, r: Math.random(), s: 0.5 + Math.random() * 0.9, sp: (Math.random() > 0.5 ? 1 : -1) * (0.04 + Math.random() * 0.08), k: Math.random() * 10 })
    }
    ctx.clearRect(0, 0, w, h)
    const cx = w * (0.5 + ctl.distract * 0.12)
    const cy = h * 0.42
    const R = Math.min(w, h) * 0.55
    for (const b of s.blobs) {
      b.a += b.sp * dt
      const rr = R * (0.15 + b.r * 0.85)
      const wob = Math.sin(time * 0.6 + b.k) * R * 0.04
      let x = cx + Math.cos(b.a) * rr * 1.5 + wob
      const y = cy + Math.sin(b.a) * rr * 0.45 + Math.cos(time * 0.4 + b.k) * R * 0.03
      x += Math.sign(Math.cos(b.a)) * ctl.part * w * (0.45 + b.r * 0.3)
      const size = R * 0.7 * b.s
      ctx.globalAlpha = 1 - ctl.part * 0.6
      ctx.drawImage(s.dark, x - size / 2, y - size / 2, size, size)
      // Volumen interior: brillo violeta tenue en algunas nubes.
      if (b.k > 6.5) {
        ctx.globalCompositeOperation = 'lighter'
        ctx.globalAlpha = 0.12 * (1 - ctl.part) * (1 - ctl.enchant * 0.6)
        ctx.drawImage(s.spark!, x - size / 3, y - size / 3, size / 1.5, size / 1.5)
        ctx.globalCompositeOperation = 'source-over'
      }
      if (ctl.enchant > 0) {
        ctx.globalCompositeOperation = 'lighter'
        ctx.globalAlpha = ctl.enchant * 0.5 * (1 - ctl.part * 0.7)
        ctx.drawImage(s.gold!, x - size / 3, y - size / 3, size / 1.5, size / 1.5)
        ctx.globalCompositeOperation = 'source-over'
      }
    }
    // Relámpagos internos, suaves y localizados (sin destellos de pantalla completa).
    s.flash -= dt
    if (s.flash < -2.4 + Math.random() && ctl.part < 0.5) s.flash = 0.35
    if (s.flash > 0) {
      ctx.globalCompositeOperation = 'lighter'
      ctx.globalAlpha = (s.flash / 0.35) * 0.45 * (1 - ctl.enchant)
      const fx = cx + Math.sin(time * 3.1) * R * 0.6
      const fy = cy + Math.cos(time * 2.3) * R * 0.15
      ctx.drawImage(s.spark!, fx - R * 0.3, fy - R * 0.3, R * 0.6, R * 0.6)
      ctx.globalCompositeOperation = 'source-over'
    }
    ctx.globalAlpha = 1
  })
  return <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 h-full w-full" />
}

export const ALIOTH_STEPS = 5

export function Alioth({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [ctl] = useState(() => ({ distract: 0, enchant: 0, part: 0 }))
  const saved = useStore(tvaFile).aliothSavedAt
  useSteps(root, step, ({ tl, q, reached, reduced, instant }) => {
    const d = reduced ? 0.3 : 1
    if (reached(0)) {
      deferAtmosphere({ palette: TVA_PAL.void, mode: 'cosmic', intensity: 0.2 })
      tl.fromTo(q('.js-cloud'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 2 * d })
    }
    if (reached(1)) {
      tl.fromTo(q('.js-asgard'), { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 2 * d })
        .fromTo(q('.js-classic'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8 }, '<')
        .to(ctl, { distract: 1, duration: 3 * d, ease: 'sine.inOut' }, '<0.5')
    }
    if (reached(2)) {
      tl.to(q('.js-asgard, .js-classic'), { autoAlpha: 0.25, duration: 1 })
        .fromTo(q('.js-beam'), { strokeDashoffset: 900, autoAlpha: 1 }, { strokeDashoffset: 0, duration: 1.4 * d, stagger: 0.2 }, '<')
        .to(ctl, { enchant: 1, distract: 0.4, duration: 2.4 * d }, '<0.6')
        .add(() => setAtmosphere({ palette: { ...TVA_PAL.void, glow: SYLVIE } }))
    }
    if (reached(3)) {
      tl.to(q('.js-beam, .js-asgard, .js-classic'), { autoAlpha: 0, duration: 0.8 })
        .to(ctl, { part: 1, duration: 4 * d, ease: 'power2.inOut' }, '<')
        .fromTo(q('.js-citadel'), { autoAlpha: 0, scale: 0.9 }, { autoAlpha: 1, scale: 1, duration: 3 * d }, '<1')
        .add(() => setAtmosphere({ palette: TVA_PAL.citadel }))
    }
    if (reached(4)) {
      tl.add(() => {
        saveAlioth()
        if (!instant) audio.sfx('unlock')
      }).fromTo(q('.js-afile'), { autoAlpha: 0, x: 30 }, { autoAlpha: 1, x: 0, duration: 0.7 })
    }
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Interference k={step} color={ALIOTH} />
      <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, #1a0f22, #2a2228 70%, #1a1418)' }} />
      <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="js-citadel invisible absolute inset-0 h-full w-full" aria-hidden>
        <circle cx="800" cy="360" r="240" fill="#B98AF2" opacity="0.14" />
        <path d="M720 520 L740 260 L770 210 L800 120 L830 210 L860 260 L880 520 Z" fill="#2a1a3a" stroke="#B98AF2" strokeOpacity="0.5" strokeWidth="2" />
        <path d="M660 520 L690 330 L720 300 L740 520 Z M860 520 L880 300 L910 330 L940 520 Z" fill="#22142e" />
        <ellipse cx="800" cy="530" rx="220" ry="26" fill="#3a2a4a" />
        <ellipse cx="800" cy="360" rx="300" ry="60" fill="none" stroke="#FFB43A" strokeOpacity="0.35" strokeWidth="2" />
      </svg>
      <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="js-asgard invisible absolute inset-0 h-full w-full" aria-hidden>
        <g fill="#E8B84A" opacity="0.75" style={{ filter: 'drop-shadow(0 0 18px #F2C14E)' }}>
          <path d="M1180 640 L1200 380 L1230 300 L1260 380 L1280 640 Z" />
          <path d="M1290 640 L1305 440 L1325 400 L1345 440 L1360 640 Z" />
          <path d="M1110 640 L1122 470 L1140 440 L1158 470 L1170 640 Z" />
          <path d="M1380 640 L1390 500 L1405 480 L1420 500 L1430 640 Z" />
          <rect x="1080" y="630" width="380" height="20" />
        </g>
      </svg>
      <div className="js-cloud invisible absolute inset-0">
        <AliothCloud ctl={ctl} />
      </div>
      <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
        <path d="M0 720 Q500 690 1000 730 T1600 710 L1600 900 L0 900 Z" fill="#1a1418" />
        <HornedFigure x={300} y={790} s={0.8} fill="#0e1a10" />
        <HornedFigure x={380} y={790} s={0.75} fill="#1a140a" />
        <g className="js-classic invisible">
          <HornedFigure x={1260} y={760} s={0.9} fill="#0f2a16" />
        </g>
        <path className="js-beam invisible" d="M300 640 Q560 420 800 380" stroke={LOKI_GREEN} strokeWidth="5" fill="none" strokeDasharray="900" style={{ filter: `drop-shadow(0 0 10px ${LOKI_GREEN})` }} />
        <path className="js-beam invisible" d="M380 640 Q600 470 800 380" stroke={SYLVIE} strokeWidth="5" fill="none" strokeDasharray="900" style={{ filter: `drop-shadow(0 0 10px ${SYLVIE})` }} />
      </svg>
      {step < 4 && (
        <Narration
          color={step === 2 ? SYLVIE : ALIOTH}
          step={step}
          lines={[
            { k: 'El guardián del Vacío', t: 'Alioth', d: 'Una entidad gigantesca, como una tormenta viva, que devora materia y energía: todo lo que llega al Vacío. Hasta el tiempo.' },
            { k: 'Classic Loki', t: 'Una Asgard de ilusión', d: 'Classic Loki crea una ilusión enorme de Asgard para distraer a Alioth. Alioth se lanza hacia ella… y él se sacrifica con un "glorioso propósito".' },
            { k: 'Juntos', t: 'Encantar a Alioth', d: 'Loki y Sylvie combinan su magia: ella sabe encantar; él la ayuda a sostener el hechizo. Juntos logran encantar a Alioth.' },
            { k: 'Más allá', t: 'Las nubes se abren', d: 'La tormenta se aparta y revela una estructura oculta en el fin del tiempo: la Ciudadela.' },
          ]}
        />
      )}
      <Folder tab="Expediente guardado" title="Alioth" className="js-afile invisible absolute right-[5cqw] top-[14cqh] w-[30cqw]" stamp={<TvaStamp color="#6a2a9a">Archivado</TvaStamp>}>
        <p>Entidad del Vacío que consume materia, energía y tiempo.</p>
        <p className="mt-[0.6cqh]">Puede ser distraída con ilusiones y encantada con magia combinada.</p>
        <p className="mt-[0.6cqh] pb-[4cqh] text-[#6a2a9a]">◆ Reservado para el capítulo de Deadpool &amp; Wolverine.{saved ? ` Guardado el ${fmtDate(saved)}.` : ''}</p>
      </Folder>
      <p className="pointer-events-none absolute left-[5cqw] top-[7cqh] font-mono text-[0.8cqw] uppercase tracking-[0.3em] text-[#D8C8E8]">El Vacío · al final del tiempo</p>
    </div>
  )
}
