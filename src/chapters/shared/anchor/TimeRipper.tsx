import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { type PointerEvent, useEffect, useRef } from 'react'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { RIPPER_BLUE, RIPPER_LAYERS, RIPPER_ORANGE, type RipperMode } from './ripperTheme'

/* ═══════════════════════════════════════════════════════════════
   Time Ripper (reutilizable). Representación MULTICAPA en CSS 3D:
   plataforma, anillo de pilones, anillos de energía azul y naranja
   y núcleo, apilados en perspectiva. Inclinación con el puntero.
   · `power` 0–1: velocidad de giro, brillo y altura del haz.
   · `exploded`: separa las capas para ver sus partes.
   · `mode`: 'idle' | 'active' | 'overload' | 'broken'.
   Diseño ORIGINAL de la presentación: no reproduce la máquina de la
   película pieza a pieza; sus partes son conceptuales.
   ═══════════════════════════════════════════════════════════════ */

function Ring({ color, dash, width = 10 }: { color: string; dash?: string; width?: number }) {
  return (
    <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full" aria-hidden>
      <circle cx="100" cy="100" r="90" fill="none" stroke={color} strokeWidth={width} strokeDasharray={dash} opacity="0.9" />
      <circle cx="100" cy="100" r="90" fill="none" stroke={color} strokeWidth={width * 2.6} strokeDasharray={dash} opacity="0.18" />
    </svg>
  )
}

export function TimeRipper({ power = 0.4, exploded = false, mode = 'active', className = '' }: { power?: number; exploded?: boolean; mode?: RipperMode; className?: string }) {
  const root = useRef<HTMLDivElement>(null)
  const spins = useRef<gsap.core.Tween[]>([])
  const reduced = prefersReducedMotion()

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      spins.current = [
        gsap.to(q('.js-r-pyl'), { rotation: 360, duration: 40, repeat: -1, ease: 'none' }),
        gsap.to(q('.js-r-blue'), { rotation: -360, duration: 14, repeat: -1, ease: 'none' }),
        gsap.to(q('.js-r-orange'), { rotation: 360, duration: 9, repeat: -1, ease: 'none' }),
        gsap.to(q('.js-r-core'), { rotation: 360, duration: 5, repeat: -1, ease: 'none' }),
      ]
    },
    { scope: root },
  )

  useEffect(() => {
    const k = mode === 'broken' || mode === 'idle' ? 0.08 : mode === 'overload' ? 4 : 0.4 + power * 2.4
    spins.current.forEach((t) => (reduced ? t.timeScale(0.05) : gsap.to(t, { timeScale: k, duration: 1.2 })))
  }, [power, mode, reduced])

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const sp = exploded ? 1 : 0
      const z = { base: 0, pylons: 1, blue: 2, orange: 3, core: 4 }
      Object.entries(z).forEach(([id, n]) => {
        gsap.to(q(`.js-layer-${id}`), { z: () => (root.current?.clientWidth ?? 800) * (0.012 * n + sp * 0.05 * n), duration: reduced ? 0 : 1, ease: 'power3.inOut' })
      })
      gsap.to(q('.js-labels'), { autoAlpha: exploded ? 1 : 0, duration: 0.5 })
    },
    { scope: root, dependencies: [exploded] },
  )

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      if (mode === 'broken') {
        gsap.to(q('.js-layer'), { x: () => gsap.utils.random(-140, 140), y: () => gsap.utils.random(-90, 90), rotationZ: () => gsap.utils.random(-40, 40), autoAlpha: 0.15, duration: reduced ? 0.2 : 1.6, ease: 'power3.out', stagger: 0.05 })
      } else {
        gsap.to(q('.js-layer'), { x: 0, y: 0, rotationZ: 0, autoAlpha: 1, duration: 0.8 })
      }
    },
    { scope: root, dependencies: [mode] },
  )

  const onMove = (e: PointerEvent) => {
    if (reduced) return
    const b = e.currentTarget.getBoundingClientRect()
    const nx = (e.clientX - b.left) / b.width - 0.5
    const ny = (e.clientY - b.top) / b.height - 0.5
    gsap.to(root.current?.querySelector('.js-stack') ?? null, { rotationX: 58 + ny * 14, rotationZ: nx * 24, duration: 0.6 })
  }

  const glow = mode === 'broken' ? 0.1 : mode === 'overload' ? 1 : 0.3 + power * 0.7
  return (
    <div ref={root} onPointerMove={onMove} className={`${/\b(absolute|fixed)\b/.test(className) ? '' : 'relative'} overflow-visible ${className}`} style={{ perspective: '120cqw' }}>
      {/* Haz vertical */}
      <div className="pointer-events-none absolute bottom-[50%] left-1/2 w-[3%] -translate-x-1/2 transition-all duration-700" style={{ height: `${mode === 'broken' ? 0 : 20 + power * 45}%`, opacity: glow, background: `linear-gradient(to top, #fff, ${RIPPER_ORANGE}cc 30%, ${RIPPER_BLUE}55 70%, transparent)`, filter: 'blur(0.2cqw)', boxShadow: `0 0 3cqw ${RIPPER_ORANGE}` }} />
      <div className="js-stack absolute inset-[6%]" style={{ transformStyle: 'preserve-3d', transform: 'rotateX(58deg)' }}>
        <div className="js-layer js-layer-base absolute inset-0" style={{ transformStyle: 'preserve-3d' }}>
          <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full" aria-hidden>
            <polygon points="100,4 183,52 183,148 100,196 17,148 17,52" fill="#16181c" stroke="#5a5f66" strokeWidth="3" />
            <polygon points="100,26 164,63 164,137 100,174 36,137 36,63" fill="none" stroke="#2a2e34" strokeWidth="2" />
          </svg>
        </div>
        <div className="js-layer js-layer-pylons absolute inset-[6%]">
          <div className="js-r-pyl absolute inset-0">
            <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full" aria-hidden>
              {Array.from({ length: 12 }, (_, i) => {
                const a = (i / 12) * Math.PI * 2
                return <rect key={i} x={100 + Math.cos(a) * 86 - 5} y={100 + Math.sin(a) * 86 - 9} width="10" height="18" fill="#9AA3AD" transform={`rotate(${(a * 180) / Math.PI + 90} ${100 + Math.cos(a) * 86} ${100 + Math.sin(a) * 86})`} />
              })}
              <circle cx="100" cy="100" r="86" fill="none" stroke="#4a4f56" strokeWidth="2" />
            </svg>
          </div>
        </div>
        <div className="js-layer js-layer-blue absolute inset-[16%]" style={{ filter: `drop-shadow(0 0 1cqw ${RIPPER_BLUE})`, opacity: 0.4 + glow * 0.6 }}>
          <div className="js-r-blue absolute inset-0">
            <Ring color={RIPPER_BLUE} dash="60 18" />
          </div>
        </div>
        <div className="js-layer js-layer-orange absolute inset-[27%]" style={{ filter: `drop-shadow(0 0 1cqw ${RIPPER_ORANGE})`, opacity: 0.4 + glow * 0.6 }}>
          <div className="js-r-orange absolute inset-0">
            <Ring color={RIPPER_ORANGE} dash="30 12" width={12} />
          </div>
        </div>
        <div className="js-layer js-layer-core absolute inset-[39%]" style={{ opacity: 0.5 + glow * 0.5 }}>
          <div className="js-r-core absolute inset-0">
            <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full" aria-hidden>
              <defs>
                <radialGradient id="ripper-core">
                  <stop offset="0" stopColor="#fff" />
                  <stop offset="0.45" stopColor={RIPPER_ORANGE} />
                  <stop offset="1" stopColor={RIPPER_BLUE} stopOpacity="0" />
                </radialGradient>
              </defs>
              <circle cx="100" cy="100" r="96" fill="url(#ripper-core)" />
              <path d="M100 20 L112 100 L100 180 L88 100 Z" fill="#fff" opacity="0.5" />
            </svg>
          </div>
        </div>
      </div>
      <div className="js-labels pointer-events-none invisible absolute right-0 top-[4%] w-[34%] space-y-[0.8cqh]">
        {RIPPER_LAYERS.map((l) => (
          <div key={l.id} className="border-l-[0.2cqw] bg-black/70 px-[0.6cqw] py-[0.4cqh]" style={{ borderColor: l.color }}>
            <p className="font-display text-[0.95cqw] uppercase leading-none text-white">{l.label}</p>
            <p className="font-body text-[0.72cqw] leading-tight text-white/70">{l.text}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
