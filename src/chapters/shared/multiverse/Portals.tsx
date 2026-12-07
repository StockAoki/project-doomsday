import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { useRef, type CSSProperties, type ReactNode } from 'react'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { MV } from './mvTheme'

/* ═══════════════════════════════════════════════════════════════
   Portales dimensionales reutilizables.
   · MysticCircle: círculo de hechizo (símbolos DECORATIVOS, no
     runas oficiales), con nivel de inestabilidad.
   · SparkPortal: portal dorado de chispas (anillo de honda).
   · StarPortal: portal con forma de estrella (América Chávez).
   · PortalWipe: transición de entrada a la escena por un portal.
   ═══════════════════════════════════════════════════════════════ */

const GLYPHS = ['M-4 -6 L4 -6 L0 6 Z', 'M-5 0 L5 0 M0 -5 L0 5', 'M-4 -4 L4 4 M4 -4 L-4 4', 'M0 -6 A6 6 0 1 1 -0.1 -6', 'M-5 5 L0 -5 L5 5', 'M-5 -2 L5 -2 M-5 3 L5 3', 'M-3 -6 L3 -6 L3 6 L-3 6 Z', 'M0 -6 L6 0 L0 6 L-6 0 Z']

/** Círculo mágico concéntrico. `instability` 0–1 rompe anillos y tiñe de rojo. */
export function MysticCircle({ className = '', color = MV.mystic, instability = 0, style }: { className?: string; color?: string; instability?: number; style?: CSSProperties }) {
  const bad = instability > 0.5
  const c2 = bad ? MV.danger : color
  const dash = (n: number) => (instability > 0.25 ? `${Math.max(4, n - instability * n * 0.8)} ${4 + instability * 30}` : undefined)
  return (
    <svg viewBox="-110 -110 220 220" className={className} style={style} aria-hidden>
      <defs>
        <radialGradient id="mc-glow">
          <stop offset="0" stopColor={color} stopOpacity="0.35" />
          <stop offset="1" stopColor={color} stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle r="108" fill="url(#mc-glow)" />
      <g className="animate-[spin_40s_linear_infinite]" style={{ transformOrigin: '0 0' }}>
        <circle r="96" fill="none" stroke={color} strokeWidth="2.2" strokeDasharray={dash(60)} />
        <circle r="88" fill="none" stroke={color} strokeOpacity="0.6" strokeWidth="1" />
        {Array.from({ length: 24 }, (_, i) => {
          const a = (i / 24) * Math.PI * 2
          return <path key={i} d={GLYPHS[i % GLYPHS.length]} transform={`translate(${Math.cos(a) * 92} ${Math.sin(a) * 92}) rotate(${(a * 180) / Math.PI + 90}) scale(0.7)`} stroke={i % 5 === 0 ? c2 : color} strokeWidth="1.3" fill="none" />
        })}
      </g>
      <g className="animate-[spin_26s_linear_infinite_reverse]" style={{ transformOrigin: '0 0' }}>
        <circle r="70" fill="none" stroke={c2} strokeWidth="1.8" strokeDasharray={dash(40)} />
        <path d="M0 -70 L60.6 35 L-60.6 35 Z M0 70 L-60.6 -35 L60.6 -35 Z" fill="none" stroke={color} strokeOpacity="0.75" strokeWidth="1.4" />
      </g>
      <g className="animate-[spin_18s_linear_infinite]" style={{ transformOrigin: '0 0' }}>
        <circle r="44" fill="none" stroke={color} strokeWidth="1.6" strokeDasharray="3 6" />
        <rect x="-31" y="-31" width="62" height="62" fill="none" stroke={c2} strokeWidth="1.2" transform="rotate(45)" />
        <rect x="-31" y="-31" width="62" height="62" fill="none" stroke={color} strokeWidth="1.2" />
      </g>
      <circle r="14" fill="none" stroke={color} strokeWidth="2" />
    </svg>
  )
}

/** Portal dorado de chispas. Los hijos se ven "al otro lado". */
export function SparkPortal({ open, className = '', children, delay = 0, color = MV.mystic }: { open: boolean; className?: string; children?: ReactNode; delay?: number; color?: string }) {
  const root = useRef<HTMLDivElement>(null)
  useGSAP(
    () => {
      const r = prefersReducedMotion()
      if (open) gsap.fromTo(root.current, { autoAlpha: 0, scale: 0.05 }, { autoAlpha: 1, scale: 1, duration: r ? 0.3 : 1.2, delay, ease: 'power3.out' })
      else gsap.to(root.current, { autoAlpha: 0, scale: 0.05, duration: 0.5 })
    },
    { dependencies: [open], scope: root },
  )
  return (
    <div ref={root} className={`invisible ${/\b(absolute|fixed)\b/.test(className) ? '' : 'relative'} ${className}`}>
      <div className="absolute inset-[4%] overflow-hidden rounded-full bg-black">{children}</div>
      <div className="absolute inset-0 animate-[spin_3s_linear_infinite] rounded-full" style={{ background: `conic-gradient(from 0deg, transparent, ${color}, #FFF2C0, ${color}, transparent 40%, ${color}, #FFF2C0, transparent 75%, ${color})`, WebkitMask: 'radial-gradient(circle, transparent 62%, #000 64%, #000 70%, transparent 72%)', mask: 'radial-gradient(circle, transparent 62%, #000 64%, #000 70%, transparent 72%)' }} />
      <div className="pointer-events-none absolute inset-[-4%] rounded-full" style={{ boxShadow: `0 0 3cqw ${color}88, inset 0 0 2cqw ${color}66` }} />
    </div>
  )
}

const STAR = 'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)'

/** Portal con forma de estrella (América Chávez). */
export function StarPortal({ open, className = '', children, delay = 0 }: { open: boolean; className?: string; children?: ReactNode; delay?: number }) {
  const root = useRef<HTMLDivElement>(null)
  useGSAP(
    () => {
      const r = prefersReducedMotion()
      if (open) gsap.fromTo(root.current, { autoAlpha: 0, scale: 0.05, rotation: -40 }, { autoAlpha: 1, scale: 1, rotation: 0, duration: r ? 0.3 : 1, delay, ease: 'back.out(1.6)' })
      else gsap.to(root.current, { autoAlpha: 0, scale: 0.05, duration: 0.4 })
    },
    { dependencies: [open], scope: root },
  )
  return (
    <div ref={root} className={`invisible ${/\b(absolute|fixed)\b/.test(className) ? '' : 'relative'} ${className}`}>
      <div className="absolute inset-[-6%]" style={{ clipPath: STAR, background: `radial-gradient(circle, #FFFFFF, ${MV.star} 55%, #2A7AFF)`, filter: `drop-shadow(0 0 1.6cqw ${MV.star})` }} />
      <div className="absolute inset-0 overflow-hidden bg-black" style={{ clipPath: STAR }}>
        {children}
      </div>
    </div>
  )
}

/**
 * Transición de entrada: un portal se abre desde el centro y revela la
 * escena. Cambia `k` para repetirla. Suave, sin destellos.
 */
export function PortalWipe({ k = 0, color = MV.mystic, star = false }: { k?: number | string; color?: string; star?: boolean }) {
  const root = useRef<HTMLDivElement>(null)
  useGSAP(
    () => {
      if (prefersReducedMotion()) {
        gsap.fromTo(root.current, { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.5 })
        return
      }
      gsap.set(root.current, { autoAlpha: 1 })
      const cover = root.current!.querySelector<HTMLElement>('.js-cover')!
      const o = { r: 0 }
      gsap.to(o, {
        r: 150,
        duration: 1.3,
        ease: 'power2.inOut',
        onUpdate: () => {
          const m = `radial-gradient(circle at 50% 50%, transparent ${o.r * 0.6}%, #000 ${o.r * 0.6 + 2}%)`
          cover.style.webkitMaskImage = m
          cover.style.maskImage = m
        },
        onComplete: () => {
          if (root.current) gsap.set(root.current, { autoAlpha: 0 })
        },
      })
      gsap.fromTo(root.current!.querySelector('.js-ring'), { scale: 0.1, autoAlpha: 1 }, { scale: 2.2, autoAlpha: 0, duration: 1.3, ease: 'power2.inOut' })
    },
    { dependencies: [k], scope: root },
  )
  return (
    <div ref={root} className="pointer-events-none absolute inset-0 z-30" aria-hidden>
      <div className="js-cover absolute inset-0 bg-black" />
      <div className="js-ring absolute left-1/2 top-1/2 size-[60cqh] -translate-x-1/2 -translate-y-1/2" style={{ borderRadius: star ? 0 : '50%', clipPath: star ? STAR : undefined, border: star ? undefined : `0.5cqw solid ${color}`, background: star ? `radial-gradient(circle, transparent 50%, ${MV.star})` : undefined, boxShadow: star ? undefined : `0 0 3cqw ${color}` }} />
    </div>
  )
}
