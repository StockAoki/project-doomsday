/* ═══════════════════════════════════════════════════════════════
   Los seis Avengers originales: datos y emblemas vectoriales
   (sin imágenes: todo se dibuja en SVG).
   ═══════════════════════════════════════════════════════════════ */

import type { SVGProps } from 'react'
import { HEROES, type HeroId } from './heroData'

/** Emblema simplificado de cada héroe (no reproduce logotipos oficiales). */
export function Emblem({ id, className = '', color, ...svg }: { id: HeroId; className?: string; color?: string } & Omit<SVGProps<SVGSVGElement>, 'id' | 'color'>) {
  const c = color ?? HEROES[id].color
  const common = { fill: 'none', stroke: c, strokeWidth: 3, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const }
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden {...svg}>
      {id === 'iron-man' && (
        <>
          <circle cx="24" cy="24" r="16" {...common} />
          <circle cx="24" cy="24" r="8" {...common} />
          <circle cx="24" cy="24" r="3" fill={c} />
          {[0, 60, 120, 180, 240, 300].map((a) => (
            <line key={a} x1="24" y1="11" x2="24" y2="15" {...common} strokeWidth={2} transform={`rotate(${a} 24 24)`} />
          ))}
        </>
      )}
      {id === 'cap' && (
        <>
          <circle cx="24" cy="24" r="19" {...common} />
          <circle cx="24" cy="24" r="13" {...common} strokeWidth={2} />
          <path d="M24 14 L26.6 21.2 L34 21.2 L28 25.6 L30.3 33 L24 28.4 L17.7 33 L20 25.6 L14 21.2 L21.4 21.2 Z" fill={c} />
        </>
      )}
      {id === 'thor' && (
        <>
          <rect x="11" y="9" width="26" height="13" rx="2" {...common} />
          <line x1="24" y1="22" x2="24" y2="41" {...common} strokeWidth={4} />
          <path d="M30 26 L27 32 L31 32 L27 39" {...common} strokeWidth={2} />
        </>
      )}
      {id === 'hulk' && (
        <>
          <path d="M8 24 L16 10 L32 10 L40 24 L32 38 L16 38 Z" {...common} />
          <path d="M17 18 C 21 18, 23 22, 24 25 C 25 22, 27 18, 31 18 M24 25 C 24 30, 23 33, 21 35" {...common} strokeWidth={2.6} />
        </>
      )}
      {id === 'widow' && (
        <>
          <circle cx="24" cy="24" r="18" {...common} strokeWidth={2} />
          <path d="M16 12 L32 12 L24 24 Z M16 36 L32 36 L24 24 Z" fill={c} />
        </>
      )}
      {id === 'hawkeye' && (
        <>
          <circle cx="24" cy="24" r="17" {...common} strokeWidth={2} />
          <circle cx="24" cy="24" r="9" {...common} strokeWidth={2} />
          <line x1="8" y1="40" x2="38" y2="10" {...common} />
          <path d="M38 10 L31 11 M38 10 L37 17" {...common} />
        </>
      )}
    </svg>
  )
}
