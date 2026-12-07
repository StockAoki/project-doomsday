import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { Corners } from '../../../scenes/kit/Kit'
import { AssetOr } from '../../acto-1/c03/GemIcon'
import { localPoint, makeGlow, useCanvasLoop } from '../../acto-1/c03/canvasLoop'
import { drawFlow, makeGlowCache, pickBranch, stepFlow, type FlowModel, type Glows } from './timeline'
import { SOURCE_LABEL, TVA, type SourceKind } from './tvaTheme'

/* ═══════════════════════════════════════════════════════════════
   Kit visual de la TVA (reutilizable en cualquier capítulo).
   Monitores CRT de plástico marrón, terminales monoespaciadas,
   expedientes en papel, puertas temporales naranjas, indicadores
   analógicos y el lienzo de líneas temporales (TimeFlow).
   ═══════════════════════════════════════════════════════════════ */

/* ───────────── Lienzo de líneas temporales ───────────── */

/**
 * Dibuja un FlowModel (ver timeline.ts) en un Canvas 2D.
 * `onPick` recibe la rama más cercana al clic (o null).
 */
export function TimeFlow({ model, className = '', onPick, particles, style }: { model: FlowModel; className?: string; onPick?: (id: number | null) => void; particles?: number; style?: CSSProperties }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const glowsRef = useRef<Glows | null>(null)
  useCanvasLoop(canvasRef, (ctx, w, h, dt) => {
    if (!glowsRef.current) glowsRef.current = makeGlowCache((rgb) => makeGlow(rgb, 64))
    stepFlow(model, dt)
    drawFlow(ctx, model, w, h, glowsRef.current, { particles })
  })
  return (
    <canvas
      ref={canvasRef}
      className={`${className} ${onPick ? 'cursor-crosshair' : 'pointer-events-none'}`}
      style={style}
      onClick={(e) => {
        if (!onPick) return
        const p = localPoint(e.currentTarget, e)
        onPick(pickBranch(model, p.x, p.y))
      }}
    />
  )
}

/* ───────────── Monitores y terminales ───────────── */

/**
 * Monitor CRT de la TVA: carcasa de plástico marrón, pantalla curva con
 * líneas de barrido, viñeta y un rótulo en la base.
 */
export function TvaScreen({ children, className = '', label, tone = TVA.amber, style, flat = false }: { children?: ReactNode; className?: string; label?: string; tone?: string; style?: CSSProperties; flat?: boolean }) {
  return (
    <div className={`${/\b(absolute|fixed)\b/.test(className) ? '' : 'relative'} ${className}`} style={style}>
      <div className="absolute inset-0 rounded-[1.4cqw]" style={{ background: 'linear-gradient(160deg, #5a3a1e, #2a1a0c 55%, #1a0f06)', boxShadow: '0 1.4cqw 3cqw rgb(0 0 0 / 0.65), inset 0 0.2cqw 0 rgb(255 220 170 / 0.15)' }} />
      <div className={`absolute overflow-hidden ${flat ? 'inset-[0.8cqw] rounded-[0.6cqw]' : 'inset-[1cqw] rounded-[1.2cqw]'}`} style={{ background: 'radial-gradient(ellipse at 50% 45%, #1c1206, #0a0603 75%)', boxShadow: `inset 0 0 3cqw rgb(0 0 0 / 0.95), inset 0 0 0.6cqw ${tone}44` }}>
        {children}
        <div className="pointer-events-none absolute inset-0" style={{ background: 'repeating-linear-gradient(to bottom, rgb(255 200 120 / 0.05) 0 1px, transparent 1px 3px)' }} />
        <div className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(ellipse at center, transparent 60%, rgb(0 0 0 / 0.55))' }} />
        <div className="pointer-events-none absolute inset-0 animate-[tva-flicker_6s_infinite]" style={{ backgroundImage: `linear-gradient(180deg, transparent 40%, ${tone}0d 50%, transparent 60%)`, backgroundSize: '100% 300%' }} />
      </div>
      {label && (
        <span className="absolute bottom-[0.1cqh] left-1/2 -translate-x-1/2 translate-y-1/2 rounded-sm border border-[#8a6a3a] bg-[#2a1a0c] px-[0.6cqw] font-mono text-[0.55cqw] uppercase tracking-[0.25em] text-[#E9D6AE]/80">
          {label}
        </span>
      )}
    </div>
  )
}

/** Encabezado de escena TVA: código de expediente en monoespaciada + título cinematográfico. */
export function TvaHead({ code, title, color = TVA.amber, className = '', sub }: { code: string; title: string; color?: string; className?: string; sub?: string }) {
  return (
    <div className={`absolute left-[5cqw] top-[7cqh] ${className}`}>
      <p className="font-mono text-[0.8cqw] uppercase tracking-[0.3em]" style={{ color }}>
        <span className="mr-[0.6cqw] inline-block size-[0.55cqw] translate-y-[-0.1cqh] rounded-full align-middle" style={{ background: color, boxShadow: `0 0 0.6cqw ${color}` }} />
        {code}
      </p>
      <h2 className="mt-[0.6cqh] font-display text-[3cqw] uppercase leading-none text-[#FFF1DA]" style={{ textShadow: `0 0 1.6cqw ${color}55` }}>
        {title}
      </h2>
      {sub && <p className="mt-[0.8cqh] max-w-[46cqw] font-body text-[1.05cqw] font-light leading-snug text-white/70">{sub}</p>}
    </div>
  )
}

/** Etiqueta de procedencia: hecho de la serie, relato de un personaje, versión oficial o simulación. */
export function Source({ kind, className = '' }: { kind: SourceKind; className?: string }) {
  const s = SOURCE_LABEL[kind]
  return (
    <span className={`inline-block shrink-0 whitespace-nowrap border px-[0.5cqw] py-[0.15cqh] font-mono text-[0.58cqw] uppercase tracking-[0.2em] ${className}`} style={{ borderColor: s.color, color: s.color }}>
      {s.label}
    </span>
  )
}

/** Sello de expediente (CLASIFICADO, PODADO, VARIANTE…). */
export function TvaStamp({ children, color = TVA.red, className = '', rotate = -12 }: { children: ReactNode; color?: string; className?: string; rotate?: number }) {
  return (
    <span className={`inline-block border-[0.2cqw] px-[0.6cqw] py-[0.1cqh] font-display text-[1.2cqw] uppercase leading-tight tracking-[0.08em] ${className}`} style={{ color, borderColor: color, transform: `rotate(${rotate}deg)`, mixBlendMode: 'screen' }}>
      {children}
    </span>
  )
}

/**
 * Texto que se escribe letra a letra (terminal). Se reinicia cuando cambia `text`
 * o `k`. Con movimiento reducido aparece de golpe.
 */
export function TypeText({ text, className = '', delay = 0, speed = 40, k, caret = false }: { text: string; className?: string; delay?: number; speed?: number; k?: string | number; caret?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (prefersReducedMotion()) {
      el.textContent = text
      return
    }
    el.textContent = ''
    const o = { n: 0 }
    const tw = gsap.to(o, {
      n: text.length,
      duration: text.length / speed,
      delay,
      ease: 'none',
      onUpdate: () => {
        el.textContent = text.slice(0, Math.round(o.n))
      },
    })
    return () => {
      tw.kill()
    }
  }, [text, delay, speed, k])
  return (
    <span className={className}>
      <span ref={ref} />
      {caret && <span className="ml-[0.1cqw] inline-block w-[0.5em] animate-pulse bg-current">&nbsp;</span>}
    </span>
  )
}

/* ───────────── Indicadores ───────────── */

/**
 * Indicador analógico de aguja (0–1). La franja roja marca el umbral de alerta.
 */
export function Gauge({ value, threshold = 0.75, label, className = '' }: { value: number; threshold?: number; label: string; className?: string }) {
  const v = Math.max(0, Math.min(1, value))
  const ang = -120 + v * 240
  const arc = (a0: number, a1: number, r: number) => {
    const p = (a: number) => [50 + r * Math.sin((a * Math.PI) / 180), 56 - r * Math.cos((a * Math.PI) / 180)]
    const [x0, y0] = p(a0)
    const [x1, y1] = p(a1)
    return `M${x0} ${y0} A${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1} ${y1}`
  }
  const tA = -120 + threshold * 240
  const alert = v >= threshold
  return (
    <div className={`relative ${className}`}>
      <svg viewBox="0 0 100 74" className="h-full w-full" aria-hidden>
        <rect x="2" y="2" width="96" height="70" rx="6" fill="#1a1006" stroke="#5a3a1e" strokeWidth="1.5" />
        <path d={arc(-120, tA, 36)} fill="none" stroke={TVA.amber} strokeOpacity="0.55" strokeWidth="5" />
        <path d={arc(tA, 120, 36)} fill="none" stroke={TVA.red} strokeOpacity={alert ? 1 : 0.6} strokeWidth="5" />
        {Array.from({ length: 13 }, (_, i) => {
          const a = ((-120 + i * 20) * Math.PI) / 180
          return <line key={i} x1={50 + 29 * Math.sin(a)} y1={56 - 29 * Math.cos(a)} x2={50 + 32 * Math.sin(a)} y2={56 - 32 * Math.cos(a)} stroke="#E9D6AE" strokeOpacity="0.6" strokeWidth="0.8" />
        })}
        <g style={{ transform: `rotate(${ang}deg)`, transformOrigin: '50px 56px', transition: 'transform 0.8s cubic-bezier(0.3, 1.6, 0.5, 1)' }}>
          <line x1="50" y1="56" x2="50" y2="24" stroke={alert ? TVA.red : TVA.glow} strokeWidth="1.6" />
        </g>
        <circle cx="50" cy="56" r="3.5" fill="#5a3a1e" stroke={TVA.glow} strokeWidth="0.8" />
        <text x="50" y="68" textAnchor="middle" fill="#E9D6AE" fillOpacity="0.75" fontSize="6" className="font-mono" letterSpacing="0.8">
          {label}
        </text>
      </svg>
    </div>
  )
}

/** Contador digital de la consola (cifras grandes en ámbar). */
export function Readout({ label, value, color = TVA.amber, className = '' }: { label: string; value: number | string; color?: string; className?: string }) {
  return (
    <div className={`border border-[#5a3a1e] bg-[#120a04]/90 px-[0.8cqw] py-[0.6cqh] ${className}`}>
      <p className="font-mono text-[0.55cqw] uppercase tracking-[0.25em] text-[#E9D6AE]/60">{label}</p>
      <p className="mt-[0.2cqh] font-mono text-[1.8cqw] leading-none tabular-nums" style={{ color, textShadow: `0 0 0.8cqw ${color}88` }}>
        {typeof value === 'number' ? String(value).padStart(3, '0') : value}
      </p>
    </div>
  )
}

/* ───────────── Puertas temporales ───────────── */

/**
 * Puerta temporal naranja: un rectángulo de luz que se abre desde una línea
 * vertical. `open` anima la apertura y el cierre.
 */
export function TimeDoor({ open, className = '', delay = 0 }: { open: boolean; className?: string; delay?: number }) {
  const root = useRef<HTMLDivElement>(null)
  useGSAP(
    () => {
      const r = prefersReducedMotion()
      if (open) {
        gsap.fromTo(root.current, { autoAlpha: 0, scaleX: 0.02, scaleY: 0.2 }, { autoAlpha: 1, scaleY: 1, duration: r ? 0.2 : 0.5, delay, ease: 'power2.out' })
        gsap.to(root.current, { scaleX: 1, duration: r ? 0.2 : 0.6, delay: delay + (r ? 0.2 : 0.45), ease: 'power3.out' })
      } else gsap.to(root.current, { scaleX: 0.02, autoAlpha: 0, duration: 0.4 })
    },
    { dependencies: [open], scope: root },
  )
  return (
    <div ref={root} className={`invisible ${className}`} aria-hidden>
      <div className="absolute inset-0" style={{ background: 'linear-gradient(90deg, #FF6A00, #FFC27A 22%, #FFF2DC 50%, #FFC27A 78%, #FF6A00)', boxShadow: '0 0 4cqw #FF7A1A, 0 0 9cqw #FF7A1A88' }} />
      <div className="absolute inset-0 animate-[tva-door_2.4s_linear_infinite]" style={{ background: 'repeating-linear-gradient(0deg, rgb(255 255 255 / 0.18) 0 2px, transparent 2px 9px)' }} />
    </div>
  )
}

/* ───────────── Expedientes y retratos ───────────── */

export interface Who {
  id: string
  name: string
  mono: string
  color: string
}

/** Retrato opcional (`<dir>/<id>.jpg`) o monograma con silueta, con marco TVA. */
export function Portrait({ p, dir = 'images/acto-2/c08/cast', className = '', dim = false, label = true, shape }: { p: Who; dir?: string; className?: string; dim?: boolean; label?: boolean; shape?: ReactNode }) {
  return (
    <div className={`${/\b(absolute|fixed)\b/.test(className) ? '' : 'relative'} overflow-hidden border bg-[#120a04] ${className}`} style={{ borderColor: `${p.color}77`, filter: dim ? 'grayscale(1) brightness(0.45)' : undefined }}>
      <AssetOr
        src={`${dir}/${p.id}.jpg`}
        alt={p.name}
        className="absolute inset-0 h-full w-full"
        fallback={
          <div className="absolute inset-0 grid place-items-center" style={{ background: `radial-gradient(circle at 50% 35%, ${p.color}55, transparent 70%), linear-gradient(160deg, ${p.color}22, rgb(0 0 0 / 0.75))` }}>
            {shape ?? (
              <svg viewBox="0 0 100 120" className="absolute inset-x-0 bottom-0 h-[70%] w-full opacity-30" aria-hidden>
                <circle cx="50" cy="40" r="20" fill={p.color} />
                <path d="M14 120 Q16 72 50 68 Q84 72 86 120 Z" fill={p.color} />
              </svg>
            )}
            <span className="relative font-display text-[1.8cqw] leading-none text-white/90">{p.mono}</span>
          </div>
        }
      />
      <div className="pointer-events-none absolute inset-0" style={{ background: 'repeating-linear-gradient(to bottom, rgb(255 200 120 / 0.05) 0 1px, transparent 1px 3px)' }} />
      {label && <span className="absolute inset-x-0 bottom-0 bg-black/75 py-[0.4cqh] text-center font-mono text-[0.55cqw] uppercase tracking-[0.12em] text-[#FFE6C0]">{p.name}</span>}
      <Corners size="0.6cqw" className="border-[#FFB43A]/40" />
    </div>
  )
}

/** Carpeta de expediente en papel crema (estética de oficina retro). */
export function Folder({ tab, title, children, className = '', stamp, style }: { tab: string; title: string; children?: ReactNode; className?: string; stamp?: ReactNode; style?: CSSProperties }) {
  return (
    <div className={`${/\b(absolute|fixed)\b/.test(className) ? '' : 'relative'} rounded-sm text-left shadow-[0_1cqw_2cqw_rgb(0_0_0/0.6)] ${className}`} style={{ background: 'linear-gradient(170deg, #EBD9B2, #CDB688)', ...style }}>
      <span className="absolute -top-[2cqh] left-[1cqw] rounded-t-sm bg-[#CDB688] px-[0.8cqw] pt-[0.4cqh] font-mono text-[0.55cqw] uppercase tracking-[0.2em] text-[#5a3a1e]">{tab}</span>
      <div className="px-[1.2cqw] py-[1.4cqh]">
        <p className="font-display text-[1.5cqw] uppercase leading-none text-[#2a1a0c]">{title}</p>
        <div className="mt-[0.8cqh] font-mono text-[0.78cqw] leading-snug text-[#3a2412]">{children}</div>
      </div>
      {stamp && <div className="pointer-events-none absolute bottom-[1.4cqh] right-[1cqw]">{stamp}</div>}
    </div>
  )
}

/** Emblema original de la TVA para esta presentación (no es el logotipo oficial). */
export function TvaEmblem({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden>
      <circle cx="60" cy="60" r="56" fill="none" stroke={TVA.amber} strokeWidth="3" />
      <circle cx="60" cy="60" r="46" fill="none" stroke={TVA.amber} strokeOpacity="0.4" strokeWidth="1.5" strokeDasharray="3 5" />
      <path d="M40 30 H80 L64 60 L80 90 H40 L56 60 Z" fill="none" stroke={TVA.glow} strokeWidth="3" strokeLinejoin="round" />
      <path d="M48 84 H72 L60 68 Z" fill={TVA.orange} />
      <text x="60" y="112" textAnchor="middle" fill={TVA.amber} fontSize="9" className="font-mono" letterSpacing="3">
        TVA
      </text>
    </svg>
  )
}

/** Fondo de oficina de la TVA: arquitectura monumental, ventanales ámbar y escritorios. */
export function TvaOffice({ className = '', desks = true }: { className?: string; desks?: boolean }) {
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden>
      <defs>
        <linearGradient id="tva-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2a1a0c" />
          <stop offset="1" stopColor="#120a04" />
        </linearGradient>
        <linearGradient id="tva-win" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFB43A" stopOpacity="0.55" />
          <stop offset="1" stopColor="#FF7A1A" stopOpacity="0.12" />
        </linearGradient>
      </defs>
      <rect width="1600" height="900" fill="url(#tva-wall)" />
      {Array.from({ length: 9 }, (_, i) => (
        <g key={i}>
          <rect x={60 + i * 172} y="60" width="120" height="440" fill="url(#tva-win)" />
          {Array.from({ length: 6 }, (_, k) => (
            <line key={k} x1={60 + i * 172} y1={60 + k * 73} x2={180 + i * 172} y2={60 + k * 73} stroke="#2a1a0c" strokeWidth="4" />
          ))}
          <line x1={120 + i * 172} y1="60" x2={120 + i * 172} y2="500" stroke="#2a1a0c" strokeWidth="4" />
        </g>
      ))}
      <rect y="500" width="1600" height="400" fill="#1a0f06" />
      <path d="M0 520 H1600" stroke="#5a3a1e" strokeWidth="3" />
      {desks &&
        Array.from({ length: 6 }, (_, i) => (
          <g key={i} transform={`translate(${90 + i * 260} ${620 + (i % 2) * 60})`}>
            <rect width="180" height="16" fill="#4a2e16" />
            <rect x="12" y="16" width="10" height="70" fill="#2a1a0c" />
            <rect x="158" y="16" width="10" height="70" fill="#2a1a0c" />
            <rect x="60" y="-58" width="62" height="54" rx="6" fill="#3a2412" />
            <rect x="68" y="-52" width="46" height="38" rx="4" fill="#FFB43A" fillOpacity="0.35" />
          </g>
        ))}
    </svg>
  )
}

/** Marcador provisional de Miss Minutes: un reloj genérico con rótulo, listo para sustituirse. */
export function MissMinutesSlot({ className = '' }: { className?: string }) {
  return (
    <div className={`${/\b(absolute|fixed)\b/.test(className) ? '' : 'relative'} ${className}`}>
      <AssetOr
        src="images/acto-2/c08/miss-minutes.png"
        alt="Miss Minutes"
        className="absolute inset-0 h-full w-full object-contain"
        fallback={
          <div className="absolute inset-0">
            <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full" aria-hidden>
              <circle cx="100" cy="96" r="78" fill="#FF8A1F" fillOpacity="0.16" stroke={TVA.orange} strokeWidth="4" />
              <circle cx="100" cy="96" r="64" fill="none" stroke={TVA.amber} strokeOpacity="0.5" strokeWidth="2" strokeDasharray="2 8" />
              <g className="origin-[100px_96px] animate-[spin_12s_linear_infinite]">
                <line x1="100" y1="96" x2="100" y2="44" stroke={TVA.glow} strokeWidth="5" strokeLinecap="round" />
              </g>
              <g className="origin-[100px_96px] animate-[spin_90s_linear_infinite]">
                <line x1="100" y1="96" x2="138" y2="96" stroke={TVA.glow} strokeWidth="6" strokeLinecap="round" />
              </g>
              <circle cx="100" cy="96" r="7" fill={TVA.glow} />
            </svg>
            <span className="absolute inset-x-0 bottom-0 text-center font-mono text-[0.55cqw] uppercase tracking-[0.2em] text-[#FFB43A]/70">Miss Minutes · recurso provisional</span>
          </div>
        }
      />
    </div>
  )
}
