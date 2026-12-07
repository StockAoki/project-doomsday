import { type CSSProperties, type ReactNode, useMemo, useRef } from 'react'
import { Corners } from '../../../scenes/kit/Kit'
import { makeGlow, useCanvasLoop } from '../../acto-1/c03/canvasLoop'
import { OriginTag } from '../../shared/doom/OriginTag'
import type { OriginKind } from '../../shared/doom/originTags'
import { COSMIC, GOLD19, IVORY19, OWEN, POP_RED, POP_YELLOW, RIFT_RED, RIFT_VIOLET, SILVER19, type Stage19 } from './data19'

/* ═══════════════════════════════════════════════════════════════
   Kit visual del Capítulo 19 · Secret Wars.
   Diseños ORIGINALES: no reproducen viñetas, portadas ni trajes de
   los cómics. Las portadas y el arte oficial se añaden después en
   public/assets (ver ASSETS.md) sin reconstruir nada.
   · Head19 / Panel19: encabezado y panel con el tono de cada etapa
     (classic · collapse · battle · rebirth).
   · Burst: onomatopeya de cómic clásico.
   · CosmicPresence: presencia luminosa abstracta (el Beyonder).
   · Monoliths: estructuras cósmicas abstractas (los Beyonders).
   · MoleculeField: moléculas que se reorganizan (Molecule Man).
   · Throne: trono imperial sobre un árbol (Castillo Doom).
   · Hammer: martillo ilustrativo (variantes del Cuerpo de Thors).
   · Raft: nave de supervivencia conceptual.
   · Cracks: fracturas dimensionales (.js-crack).
   ═══════════════════════════════════════════════════════════════ */

const rel = (c: string) => (/\b(absolute|fixed)\b/.test(c) ? '' : 'relative')

const TONE: Record<Stage19, { color: string; font: string; title: string; kicker: string }> = {
  classic: { color: POP_YELLOW, font: 'font-display', title: '#FFF6DC', kicker: POP_YELLOW },
  collapse: { color: RIFT_RED, font: 'font-display', title: '#FFE8EC', kicker: '#FF8A9A' },
  battle: { color: GOLD19, font: 'font-regal', title: IVORY19, kicker: GOLD19 },
  rebirth: { color: COSMIC, font: 'font-display', title: '#EEF6FF', kicker: COSMIC },
}

export function Head19({ kicker, title, tag, sub, stage = 'classic', className = '' }: { kicker: string; title: string; tag?: OriginKind | OriginKind[]; sub?: string; stage?: Stage19; className?: string }) {
  const t = TONE[stage]
  const tags = tag ? (Array.isArray(tag) ? tag : [tag]) : []
  return (
    <div className={`absolute left-[5cqw] top-[6cqh] ${className}`}>
      <div className="flex flex-wrap items-center gap-[0.7cqw]">
        <span className="font-mono text-[0.68cqw] uppercase tracking-[0.35em]" style={{ color: t.kicker }}>
          {kicker}
        </span>
        {tags.map((k) => (
          <OriginTag key={k} kind={k} />
        ))}
      </div>
      <h2
        className={`mt-[0.8cqh] ${t.font} text-[2.7cqw] font-bold uppercase leading-none tracking-[0.05em]`}
        style={{ color: t.title, textShadow: stage === 'classic' ? `0.18cqw 0.18cqw 0 ${POP_RED}, 0 0 1.2cqw #000` : `0 0 1.4cqw ${t.color}55` }}
      >
        {title}
      </h2>
      {sub && <p className="mt-[0.9cqh] max-w-[56cqw] font-body text-[1.02cqw] font-light leading-snug text-white/78">{sub}</p>}
    </div>
  )
}

export function Panel19({ children, className = '', stage = 'classic', title, tag, style }: { children?: ReactNode; className?: string; stage?: Stage19; title?: string; tag?: OriginKind | OriginKind[]; style?: CSSProperties }) {
  const c = TONE[stage].color
  const tags = tag ? (Array.isArray(tag) ? tag : [tag]) : []
  const comic = stage === 'classic'
  return (
    <div
      className={`${rel(className)} ${comic ? 'border-[0.18cqw] border-[#F4E8C8] bg-[#0E0A12]/90' : 'border bg-black/65'} ${className}`}
      style={{ borderColor: comic ? undefined : `${c}55`, boxShadow: comic ? `0.35cqw 0.35cqw 0 ${POP_RED}` : `inset 0 0 2cqw rgb(0 0 0 / 0.6), 0 0 1.2cqw ${c}12`, ...style }}
    >
      {(title || tags.length > 0) && (
        <div className="flex flex-wrap items-center justify-between gap-[0.6cqw] border-b px-[1cqw] py-[0.5cqh]" style={{ borderColor: `${c}33`, background: comic ? POP_YELLOW : `linear-gradient(90deg, ${c}22, transparent)` }}>
          {title && <span className={`font-hud text-[0.82cqw] font-bold uppercase tracking-[0.16em] ${comic ? 'text-[#111]' : 'text-white'}`}>{title}</span>}
          <span className="flex flex-wrap gap-[0.4cqw]">
            {tags.map((k) => (
              <OriginTag key={k} kind={k} />
            ))}
          </span>
        </div>
      )}
      <div className="px-[1cqw] py-[0.8cqh]">{children}</div>
      {!comic && <Corners size="0.6cqw" className="border-white/30" />}
    </div>
  )
}

/** Onomatopeya de cómic (estrella de puntas). */
export function Burst({ text, color = POP_YELLOW, ink = '#111', className = '', style }: { text: string; color?: string; ink?: string; className?: string; style?: CSSProperties }) {
  const pts = Array.from({ length: 24 }, (_, i) => {
    const r = i % 2 ? 30 : 48
    const a = (i / 24) * Math.PI * 2
    return `${50 + Math.cos(a) * r},${50 + Math.sin(a) * r * 0.72}`
  }).join(' ')
  return (
    <div className={`${rel(className)} ${className}`} style={style}>
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden>
        <polygon points={pts} fill={color} stroke={ink} strokeWidth="2.2" strokeLinejoin="round" />
      </svg>
      <span className="absolute inset-0 grid place-items-center font-display text-[1.5cqw] uppercase leading-none" style={{ color: ink, transform: 'rotate(-8deg)' }}>
        {text}
      </span>
    </div>
  )
}

/** Presencia luminosa abstracta: halo, rayos que giran y núcleo blanco (el Beyonder de 1984). */
export function CosmicPresence({ color = '#FFF2C8', className = '', style }: { color?: string; className?: string; style?: CSSProperties }) {
  return (
    <div className={`${rel(className)} ${className}`} style={style} aria-hidden>
      <div className="absolute inset-0 rounded-full" style={{ background: `radial-gradient(circle, #ffffff 0%, ${color} 14%, ${color}55 30%, transparent 62%)` }} />
      <svg viewBox="0 0 200 200" className="c17-spin absolute inset-0 h-full w-full" style={{ ['--spin' as string]: '40s' }}>
        {Array.from({ length: 18 }, (_, i) => (
          <path key={i} d={`M100 100 L${100 + Math.cos((i / 18) * Math.PI * 2 - 0.04) * 98} ${100 + Math.sin((i / 18) * Math.PI * 2 - 0.04) * 98} L${100 + Math.cos((i / 18) * Math.PI * 2 + 0.04) * 98} ${100 + Math.sin((i / 18) * Math.PI * 2 + 0.04) * 98} Z`} fill={color} opacity={i % 3 ? 0.12 : 0.28} />
        ))}
      </svg>
      <svg viewBox="0 0 200 200" className="c17-spin-rev absolute inset-[18%] h-[64%] w-[64%]">
        <circle cx="100" cy="100" r="92" fill="none" stroke={color} strokeOpacity="0.5" strokeDasharray="3 9" strokeWidth="2" />
        <circle cx="100" cy="100" r="70" fill="none" stroke="#fff" strokeOpacity="0.35" strokeDasharray="20 14" />
      </svg>
    </div>
  )
}

/** Estructuras cósmicas abstractas (los Beyonders): monolitos de marfil fuera del multiverso. */
export function Monoliths({ className = '', glow = '#F4EFE2', style }: { className?: string; glow?: string; style?: CSSProperties }) {
  const ms = [
    [30, 40, 26, 150],
    [70, 22, 30, 190],
    [112, 8, 34, 222],
    [154, 26, 30, 186],
    [192, 46, 24, 140],
  ]
  return (
    <svg viewBox="0 0 240 260" className={className} style={style} aria-hidden>
      <defs>
        <linearGradient id="mono19" x1="0" x2="1">
          <stop offset="0" stopColor="#F8F4EA" />
          <stop offset="0.55" stopColor="#C8C2B4" />
          <stop offset="1" stopColor="#6A665E" />
        </linearGradient>
      </defs>
      <ellipse cx="120" cy="246" rx="112" ry="10" fill={glow} opacity="0.15" />
      {ms.map(([x, y, w, h], i) => (
        <g key={i} className="js-mono">
          <path d={`M${x} ${y + 14} L${x + w / 2} ${y} L${x + w} ${y + 14} L${x + w} ${y + h} L${x} ${y + h} Z`} fill="url(#mono19)" stroke={glow} strokeOpacity="0.7" strokeWidth="1" />
          <line x1={x + w / 2} y1={y + 18} x2={x + w / 2} y2={y + h - 10} stroke="#fff" strokeOpacity="0.35" />
          <circle cx={x + w / 2} cy={y + 40} r="3" fill="#fff" opacity="0.9" />
        </g>
      ))}
    </svg>
  )
}

export type MoleculeShape = 'scatter' | 'lattice' | 'sphere' | 'helix'

/** Moléculas que se reorganizan entre formas (Canvas 2D, ~180 nodos). Ciencia ficción ilustrativa. */
export function MoleculeField({ shape, color = OWEN, className = '' }: { shape: MoleculeShape; color?: string; className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  // Nodos mutables fuera del render (pseudoaleatorio determinista).
  const nodesRef = useRef<{ i: number; x: number; y: number; z: number; rx: number; ry: number; rz: number }[] | null>(null)
  const glow = useMemo(() => makeGlow('95,224,200', 64, 0.95), [])
  const target = (n: { i: number; rx: number; ry: number; rz: number }, t: number): [number, number, number] => {
    const i = n.i
    switch (shape) {
      case 'lattice': {
        const a = i % 6
        const b = Math.floor(i / 6) % 6
        const c = Math.floor(i / 36)
        return [(a - 2.5) * 0.32, (b - 2.5) * 0.32, (c - 2) * 0.32]
      }
      case 'sphere': {
        const phi = Math.acos(1 - (2 * (i + 0.5)) / 180)
        const th = Math.PI * (1 + Math.sqrt(5)) * i
        return [Math.cos(th) * Math.sin(phi), Math.cos(phi), Math.sin(th) * Math.sin(phi)]
      }
      case 'helix': {
        const k = i / 180
        const a = k * Math.PI * 10 + (i % 2) * Math.PI
        return [Math.cos(a) * 0.55, (k - 0.5) * 2.2, Math.sin(a) * 0.55]
      }
      default:
        return [n.rx * 1.3 + Math.sin(t * 0.4 + i) * 0.05, n.ry * 1.1, n.rz]
    }
  }
  useCanvasLoop(canvas, (ctx, w, h, dt, time) => {
    ctx.clearRect(0, 0, w, h)
    const rot = time * 0.35
    const cs = Math.cos(rot)
    const sn = Math.sin(rot)
    const u = Math.min(w, h) * 0.36
    const k = 1 - Math.exp(-dt * 2.2)
    if (!nodesRef.current) {
      const rnd = (k: number) => {
        const v = Math.sin(k * 127.1 + 311.7) * 43758.5453
        return (v - Math.floor(v)) * 2 - 1
      }
      nodesRef.current = Array.from({ length: 180 }, (_, i) => ({ i, x: 0, y: 0, z: 0, rx: rnd(i * 3), ry: rnd(i * 3 + 1), rz: rnd(i * 3 + 2) }))
    }
    const proj = nodesRef.current.map((n) => {
      const [tx, ty, tz] = target(n, time)
      n.x += (tx - n.x) * k
      n.y += (ty - n.y) * k
      n.z += (tz - n.z) * k
      const x = n.x * cs - n.z * sn
      const z = n.x * sn + n.z * cs
      const p = 2.6 / (2.6 + z)
      return [w / 2 + x * u * p, h / 2 + n.y * u * p, p] as const
    })
    // Enlaces entre vecinos cercanos (en el orden de índice: barato).
    ctx.strokeStyle = color
    ctx.lineWidth = 1
    for (let i = 1; i < proj.length; i++) {
      const a = proj[i - 1]
      const b = proj[i]
      const d = Math.hypot(a[0] - b[0], a[1] - b[1])
      if (d > u * 0.5) continue
      ctx.globalAlpha = 0.25 * Math.min(a[2], b[2])
      ctx.beginPath()
      ctx.moveTo(a[0], a[1])
      ctx.lineTo(b[0], b[1])
      ctx.stroke()
    }
    ctx.globalCompositeOperation = 'lighter'
    for (const [x, y, p] of proj) {
      const g = 7 * p
      ctx.globalAlpha = 0.5 * p
      ctx.drawImage(glow, x - g, y - g, g * 2, g * 2)
      ctx.globalAlpha = 0.95
      ctx.fillStyle = '#E8FFF8'
      ctx.fillRect(x - 1, y - 1, 2, 2)
    }
    ctx.globalAlpha = 1
    ctx.globalCompositeOperation = 'source-over'
  })
  return <canvas ref={canvas} className={className} />
}

/** Trono imperial sobre un árbol estilizado (Castillo Doom sobre el Árbol del Mundo). Diseño propio. */
export function Throne({ className = '', style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 200 220" className={className} style={style} aria-hidden>
      <g stroke={GOLD19} strokeOpacity="0.55" fill="none" strokeWidth="1.4">
        <path d="M100 220 C 96 190, 104 176, 100 150" strokeWidth="5" />
        <path d="M100 196 C 70 190, 50 200, 24 214 M100 198 C 130 192, 150 202, 176 214 M100 180 C 76 168, 56 172, 34 182 M100 182 C 124 170, 144 174, 166 184" />
      </g>
      <path d="M62 150 L62 64 Q100 26 138 64 L138 150 Z" fill="#1a160c" stroke={GOLD19} strokeWidth="2" />
      <path d="M74 140 L74 74 Q100 48 126 74 L126 140 Z" fill="#2a2414" stroke={IVORY19} strokeOpacity="0.35" />
      <rect x="52" y="140" width="96" height="14" fill="#2a2414" stroke={GOLD19} strokeWidth="2" />
      <circle cx="100" cy="64" r="6" fill={GOLD19} />
      <path d="M100 36 L94 50 L106 50 Z" fill={GOLD19} />
    </svg>
  )
}

/** Martillo ilustrativo. `v` cambia proporciones y adornos (no reproduce diseños concretos). */
export function Hammer({ v = 0, color = SILVER19, className = '', style }: { v?: number; color?: string; className?: string; style?: CSSProperties }) {
  const w = [40, 48, 34, 44, 52, 38][v % 6]
  const h = [24, 20, 28, 22, 26, 30][v % 6]
  const x = 50 - w / 2
  return (
    <svg viewBox="0 0 100 120" className={className} style={style} aria-hidden>
      <rect x={x} y="10" width={w} height={h} rx={v % 3 === 0 ? 3 : 1} fill={color} stroke="#fff" strokeOpacity="0.6" />
      {v % 2 === 0 && <path d={`M${x + 4} ${10 + h / 2} L${x + w - 4} ${10 + h / 2}`} stroke="#000" strokeOpacity="0.35" />}
      {v % 3 === 1 && <circle cx="50" cy={10 + h / 2} r="4" fill="none" stroke="#000" strokeOpacity="0.4" />}
      <rect x="46" y={10 + h} width="8" height={60 - h / 2} rx="2" fill="#5A3E26" stroke="#B08A5A" />
      <circle cx="50" cy={74 + h / 2} r="3.2" fill="#B08A5A" />
    </svg>
  )
}

/** Nave de supervivencia conceptual (life raft). */
export function Raft({ color = '#E8F0FF', className = '', style }: { color?: string; className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 120 60" className={className} style={style} aria-hidden>
      <path d="M8 34 Q30 14 76 16 L108 26 Q114 30 108 34 L76 44 Q30 46 8 34 Z" fill="#141a26" stroke={color} strokeWidth="1.6" />
      <path d="M40 22 Q60 18 80 22 L80 38 Q60 42 40 38 Z" fill={color} opacity="0.18" />
      <circle cx="96" cy="30" r="3" fill={color} />
      <path d="M8 34 L-4 30 M8 34 L-4 38" stroke={color} strokeOpacity="0.6" />
    </svg>
  )
}

/** Fracturas dimensionales (rutas .js-crack para animar su trazo). */
export function Cracks({ color = RIFT_RED, alt = RIFT_VIOLET, className = '', style }: { color?: string; alt?: string; className?: string; style?: CSSProperties }) {
  const paths = [
    'M0 22 L14 26 L22 18 L34 30 L44 24 L60 34',
    'M100 70 L86 66 L80 74 L68 64 L58 70 L46 60',
    'M38 0 L42 12 L36 22 L44 34',
    'M64 100 L60 88 L68 80 L62 66',
    'M100 18 L90 24 L84 16 L74 22',
    'M0 80 L12 76 L18 84 L30 78',
  ]
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" className={className} style={style} aria-hidden>
      {paths.map((d, i) => (
        <path key={i} className="js-crack" d={d} fill="none" stroke={i % 2 ? alt : color} strokeWidth="0.5" vectorEffect="non-scaling-stroke" style={{ filter: `drop-shadow(0 0 4px ${i % 2 ? alt : color})` }} pathLength={1} strokeDasharray="1" strokeDashoffset="0" />
      ))}
    </svg>
  )
}

/** Escudo (insignia) que se usa en las cabeceras de las fichas de personajes de los cómics. */
export function Mono19({ mono, color, className = '' }: { mono: string; color: string; className?: string }) {
  return (
    <span className={`grid shrink-0 place-items-center rounded-full border-2 font-display uppercase leading-none ${className}`} style={{ borderColor: color, background: `radial-gradient(circle at 35% 30%, ${color}55, #050508 70%)`, color: '#fff' }}>
      {mono}
    </span>
  )
}
