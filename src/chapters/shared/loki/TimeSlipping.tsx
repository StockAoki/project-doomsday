import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { useRef, useState } from 'react'
import { audio } from '../../../engine/audio'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { TVA } from '../tva/tvaTheme'
import { ERAS, type Era } from './eras'

/* ═══════════════════════════════════════════════════════════════
   TimeSlipping · deslizamiento temporal (reutilizable).
   Un mismo pasillo de la TVA en tres momentos. Cada salto cambia de
   verdad el escenario, los objetos y el estado de los personajes,
   con fragmentación en franjas, siluetas desplazadas y partículas.
   ═══════════════════════════════════════════════════════════════ */

const SLICES = 8

function Hall({ era }: { era: Era }) {
  const past = era === 'past'
  const fut = era === 'future'
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
      <defs>
        <linearGradient id={`hall-${era}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={past ? '#3a2a14' : fut ? '#141210' : '#2a1a0c'} />
          <stop offset="1" stopColor={past ? '#1a1208' : fut ? '#080706' : '#120a04'} />
        </linearGradient>
      </defs>
      <rect width="1600" height="900" fill={`url(#hall-${era})`} />
      {Array.from({ length: 7 }, (_, i) => (
        <g key={i}>
          <rect x={80 + i * 220} y="70" width="150" height="420" fill={fut ? '#1a1612' : TVA.amber} opacity={fut ? 0.5 : past ? 0.5 : 0.35} />
          {fut && i % 2 === 0 && <path d={`M${90 + i * 220} 80 L${180 + i * 220} 300 L${120 + i * 220} 480`} stroke="#000" strokeWidth="6" fill="none" />}
        </g>
      ))}
      <rect y="500" width="1600" height="400" fill={fut ? '#0c0a08' : '#1a0f06'} />
      {Array.from({ length: past ? 3 : 6 }, (_, i) => (
        <g key={i} transform={`translate(${120 + i * 250} ${600 + (i % 2) * 50}) rotate(${fut ? (i % 2 ? 12 : -9) : 0})`}>
          <rect width="170" height="14" fill={past ? '#6a4a26' : '#4a2e16'} />
          <rect x="10" y="14" width="10" height="64" fill="#2a1a0c" />
          <rect x="150" y="14" width="10" height="64" fill="#2a1a0c" />
          {!past && <rect x="58" y="-54" width="56" height="50" rx="6" fill="#3a2412" />}
          {!past && <rect x="64" y="-48" width="44" height="36" rx="4" fill={fut ? '#222' : TVA.amber} fillOpacity={fut ? 1 : 0.4} />}
        </g>
      ))}
      {past && (
        <g>
          <rect x="1180" y="200" width="300" height="70" fill="#E9D6AE" opacity="0.85" />
          <text x="1330" y="245" textAnchor="middle" fill="#3a2412" fontSize="26" className="font-display">
            NUEVA SEDE
          </text>
        </g>
      )}
      {fut && Array.from({ length: 30 }, (_, i) => <rect key={i} x={(i * 211) % 1600} y={520 + ((i * 97) % 300)} width={10 + (i % 4) * 8} height={6} fill="#3a3028" transform={`rotate(${i * 23} ${(i * 211) % 1600} ${520 + ((i * 97) % 300)})`} />)}
    </svg>
  )
}

function People({ era }: { era: Era }) {
  if (era === 'future') return null
  const fig = (x: number, c: string, label: string, state: string) => (
    <g transform={`translate(${x} 760)`}>
      <path d="M-30 0 L-24 -150 Q0 -176 24 -150 L30 0 Z" fill={c} />
      <circle cx="0" cy="-180" r="26" fill={c} />
      <text y="40" textAnchor="middle" fill="#FFE6C0" fontSize="22" className="font-mono">
        {label}
      </text>
      <text y="68" textAnchor="middle" fill="#FFE6C0" fillOpacity="0.6" fontSize="18" className="font-mono">
        {state}
      </text>
    </g>
  )
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
      {fig(560, '#4a3a2a', 'MOBIUS', ERAS[era].mobius.toUpperCase())}
      {fig(1040, '#3a3a44', 'B-15', ERAS[era].b15.toUpperCase())}
    </svg>
  )
}

export function TimeSlipping({ className = '', era: controlled, onSlip, showControls = true }: { className?: string; era?: Era; onSlip?: (e: Era) => void; showControls?: boolean }) {
  const root = useRef<HTMLDivElement>(null)
  const [inner, setInner] = useState<Era>('present')
  const era = controlled ?? inner
  const [k, setK] = useState(0)
  useGSAP(
    () => {
      if (k === 0) return
      const r = prefersReducedMotion()
      if (r) {
        gsap.fromTo('.js-scene-now', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 })
        return
      }
      const tl = gsap.timeline()
      tl.fromTo('.js-slice', { x: () => gsap.utils.random(-120, 120), autoAlpha: 1 }, { x: 0, autoAlpha: 0, duration: 0.7, stagger: 0.03, ease: 'power3.out' })
        .fromTo('.js-ghost', { autoAlpha: 0.7, x: -40 }, { autoAlpha: 0, x: 40, duration: 0.7, stagger: 0.08 }, 0)
        .fromTo('.js-mote', { autoAlpha: 1, x: 0, y: 0 }, { autoAlpha: 0, x: () => gsap.utils.random(-200, 200), y: () => gsap.utils.random(-120, 120), duration: 0.9, stagger: 0.01 }, 0)
        .fromTo('.js-scene-now', { filter: 'hue-rotate(60deg) saturate(2)', scale: 1.02 }, { filter: 'hue-rotate(0deg) saturate(1)', scale: 1, duration: 0.8 }, 0)
    },
    { scope: root, dependencies: [k] },
  )
  const slip = (e: Era) => {
    if (e === era) return
    audio.sfx('whoosh')
    if (!controlled) setInner(e)
    onSlip?.(e)
    setK((x) => x + 1)
  }
  return (
    <div ref={root} className={`${/\b(absolute|fixed)\b/.test(className) ? '' : 'relative'} overflow-hidden ${className}`}>
      <div className="js-scene-now absolute inset-0">
        <Hall era={era} />
        <People era={era} />
      </div>
      {/* Efecto de deslizamiento */}
      <div className="pointer-events-none absolute inset-0">
        {Array.from({ length: SLICES }, (_, i) => (
          <div key={i} className="js-slice invisible absolute inset-x-0 overflow-hidden" style={{ top: `${(i / SLICES) * 100}%`, height: `${100 / SLICES}%`, background: `linear-gradient(90deg, transparent, ${TVA.orange}55, transparent)` }} />
        ))}
        {[0, 1, 2].map((i) => (
          <svg key={i} viewBox="0 0 100 200" className="js-ghost invisible absolute bottom-[12%] left-[46%] h-[38%]" aria-hidden>
            <path d="M20 200 L26 70 Q50 50 74 70 L80 200 Z" fill={['#4CC47A', '#7FC8FF', '#FFB43A'][i]} opacity="0.5" />
            <circle cx="50" cy="44" r="20" fill={['#4CC47A', '#7FC8FF', '#FFB43A'][i]} opacity="0.5" />
          </svg>
        ))}
        {Array.from({ length: 40 }, (_, i) => (
          <span key={i} className="js-mote invisible absolute size-[0.35cqw] rounded-full bg-[#9BE38A]" style={{ left: `${48 + ((i * 7) % 6)}%`, top: `${50 + ((i * 11) % 20)}%` }} />
        ))}
      </div>
      <div className="absolute left-[1.2cqw] top-[1.2cqh] border-l-[0.25cqw] border-[#FFB43A] bg-black/70 px-[0.9cqw] py-[0.6cqh]">
        <p className="font-mono text-[0.65cqw] uppercase tracking-[0.25em] text-[#FFB43A]">{ERAS[era].label}</p>
        <p className="font-display text-[1.4cqw] uppercase leading-none text-white">{ERAS[era].sub}</p>
        <p className="mt-[0.3cqh] max-w-[30cqw] font-body text-[0.9cqw] text-white/75">{ERAS[era].note}</p>
      </div>
      {showControls && (
        <div className="absolute bottom-[1.4cqh] left-1/2 flex -translate-x-1/2 gap-[0.6cqw]">
          {(Object.keys(ERAS) as Era[]).map((e) => (
            <button key={e} type="button" onClick={(x) => (slip(e), x.currentTarget.blur())} className="border-2 px-[1.2cqw] py-[0.7cqh] font-mono text-[0.75cqw] uppercase tracking-[0.2em] text-white hover:bg-white/10" style={{ borderColor: e === era ? '#9BE38A' : 'rgb(255 255 255 / 0.3)', background: e === era ? 'rgb(155 227 138 / 0.15)' : 'rgb(0 0 0 / 0.6)' }}>
              {ERAS[e].label}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
