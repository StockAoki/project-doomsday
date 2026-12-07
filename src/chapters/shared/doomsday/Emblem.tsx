import type { CSSProperties } from 'react'
import { DoomMask } from '../doom/DoomFigure'
import { EMBLEMS, type EmblemId } from './emblems'

/* Emblema vectorial original (ver emblems.ts). `color` sustituye al del registro. */
export function Emblem({ id, color, className = '', style, glow = true }: { id: EmblemId; color?: string; className?: string; style?: CSSProperties; glow?: boolean }) {
  const c = color ?? EMBLEMS[id].color
  if (id === 'doom') return <DoomMask className={className} style={style} glow={c} />
  const fx = glow ? { filter: `drop-shadow(0 0 0.6cqw ${c}aa)`, ...style } : style
  const s = { fill: 'none', stroke: c, strokeWidth: 3, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }
  return (
    <svg viewBox="0 0 100 100" className={className} style={fx} aria-label={EMBLEMS[id].label} role="img">
      {id === 'arc' && (
        <g {...s}>
          <circle cx="50" cy="50" r="40" />
          <circle cx="50" cy="50" r="28" strokeDasharray="5 4" />
          <path d="M50 30 L68 62 L32 62 Z" />
          <circle cx="50" cy="51" r="9" fill={c} fillOpacity="0.55" />
        </g>
      )}
      {id === 'shield' && (
        <g {...s}>
          <circle cx="50" cy="50" r="42" />
          <circle cx="50" cy="50" r="31" />
          <circle cx="50" cy="50" r="20" fill={c} fillOpacity="0.25" />
          <path d="M50 36 L54 47 L65 47 L56 54 L59 65 L50 58 L41 65 L44 54 L35 47 L46 47 Z" fill="#fff" fillOpacity="0.85" stroke="none" />
        </g>
      )}
      {id === 'mjolnir' && (
        <g {...s}>
          <rect x="24" y="16" width="52" height="30" rx="3" fill={c} fillOpacity="0.25" />
          <path d="M30 24 H70 M30 38 H70" strokeOpacity="0.5" />
          <path d="M50 46 V86" strokeWidth="7" />
          <path d="M44 86 Q50 92 56 86" />
        </g>
      )}
      {id === 'gauntlet' && (
        <g {...s}>
          <path d="M30 88 V52 Q30 46 34 46 V22 Q34 18 38 18 Q42 18 42 22 V40 M42 40 V16 Q42 12 46 12 Q50 12 50 16 V40 M50 40 V18 Q50 14 54 14 Q58 14 58 18 V42 M58 42 V26 Q58 22 62 22 Q66 22 66 26 V56 L74 48 Q78 46 80 50 L68 72 Q64 84 56 88 Z" fill={c} fillOpacity="0.18" />
          {['#4A7AFF', '#FFD23A', '#E8303A', '#9A4AE8', '#3AE87A', '#FF8A2A'].map((g, i) => (
            <circle key={g} cx={[38, 46, 54, 62, 48, 70][i]} cy={[30, 26, 28, 34, 64, 58][i]} r={i === 4 ? 6 : 3.6} fill={g} stroke="none" />
          ))}
        </g>
      )}
      {id === 'avengers' && (
        <g {...s}>
          <circle cx="50" cy="52" r="36" />
          <path d="M30 82 L52 16 L66 70 M40 56 H74 L64 46" strokeWidth="6" />
        </g>
      )}
      {id === 'tva' && (
        <g {...s}>
          <path d="M50 8 L86 29 V71 L50 92 L14 71 V29 Z" />
          <circle cx="50" cy="50" r="22" />
          <path d="M50 50 V34 M50 50 L61 57" strokeWidth="4" />
          <text x="50" y="84" textAnchor="middle" fontSize="11" fontFamily="IBM Plex Mono, monospace" fill={c} stroke="none" letterSpacing="2">
            TVA
          </text>
        </g>
      )}
      {id === 'tree' && (
        <g {...s}>
          <path d="M50 92 V54 M50 72 L34 60 M50 66 L66 52 M50 54 Q36 36 22 30 M50 54 Q50 32 50 14 M50 54 Q64 36 78 30 M36 40 L28 18 M64 40 L72 18" />
          {[
            [22, 30],
            [50, 14],
            [78, 30],
            [28, 18],
            [72, 18],
          ].map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="3.5" fill={c} stroke="none" />
          ))}
        </g>
      )}
      {id === 'panther' && (
        <g {...s}>
          <path d="M22 26 L34 36 Q50 30 66 36 L78 26 L76 52 Q70 76 50 86 Q30 76 24 52 Z" fill={c} fillOpacity="0.18" />
          <path d="M36 54 L44 58 M64 54 L56 58" strokeWidth="4" />
          <path d="M44 72 L50 76 L56 72" />
        </g>
      )}
      {id === 'talokan' && (
        <g {...s}>
          <circle cx="50" cy="50" r="40" strokeOpacity="0.5" />
          <path d="M16 62 Q26 52 36 62 T56 62 T76 62 T96 62" />
          <path d="M16 74 Q26 64 36 74 T56 74 T76 74 T96 74" strokeOpacity="0.6" />
          <path d="M50 18 L58 34 L50 48 L42 34 Z" fill={c} fillOpacity="0.3" />
        </g>
      )}
      {id === 'xmen' && (
        <g {...s}>
          <circle cx="50" cy="50" r="40" />
          <path d="M28 24 L72 76 M72 24 L28 76" strokeWidth="9" />
        </g>
      )}
      {id === 'ff' && (
        <g {...s}>
          <circle cx="50" cy="50" r="40" />
          <path d="M58 22 V78 M58 22 L30 60 H72" strokeWidth="8" />
        </g>
      )}
      {id === 'newav' && (
        <g {...s}>
          <path d="M50 12 V88 M17 31 L83 69 M83 31 L17 69" strokeWidth="7" />
          <circle cx="50" cy="50" r="10" fill={c} fillOpacity="0.4" />
        </g>
      )}
      {id === 'rings' && (
        <g {...s}>
          {Array.from({ length: 10 }, (_, i) => {
            const a = (i / 10) * Math.PI * 2
            return <circle key={i} cx={50 + Math.cos(a) * 30} cy={50 + Math.sin(a) * 30} r="7" />
          })}
        </g>
      )}
      {id === 'battleworld' && (
        <g {...s}>
          <circle cx="50" cy="50" r="38" />
          <path d="M14 42 Q36 30 52 44 T86 40 M18 64 Q40 54 58 66 T84 62 M42 12 Q36 40 46 88" strokeOpacity="0.7" />
        </g>
      )}
    </svg>
  )
}
