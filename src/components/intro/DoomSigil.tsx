/**
 * Sello circular grabado (estética de inscripción latveriana, abstracta).
 * Las clases js-* las anima la intro.
 */
export function DoomSigil({ className = '' }: { className?: string }) {
  const ticks = Array.from({ length: 72 }, (_, i) => i)
  const runes = Array.from({ length: 12 }, (_, i) => i)
  return (
    <svg viewBox="0 0 400 400" className={className} aria-hidden fill="none">
      <g className="js-sigil-outer" style={{ transformOrigin: '200px 200px' }}>
        <circle className="js-sigil-ring" cx="200" cy="200" r="190" stroke="#27834D" strokeWidth="1" pathLength={1} strokeDasharray="1" />
        {ticks.map((i) => (
          <line
            key={i}
            x1="200"
            y1="14"
            x2="200"
            y2={i % 6 === 0 ? 30 : 21}
            stroke="#C4CDC7"
            strokeOpacity={i % 6 === 0 ? 0.55 : 0.2}
            strokeWidth="1"
            transform={`rotate(${i * 5} 200 200)`}
          />
        ))}
      </g>
      <g className="js-sigil-inner" style={{ transformOrigin: '200px 200px' }}>
        <circle className="js-sigil-ring" cx="200" cy="200" r="150" stroke="#C4CDC7" strokeOpacity="0.35" strokeWidth="0.8" pathLength={1} strokeDasharray="1" />
        <circle cx="200" cy="200" r="140" stroke="#27834D" strokeOpacity="0.4" strokeWidth="0.6" strokeDasharray="2 6" />
        {runes.map((i) => (
          <path
            key={i}
            d="M196 62 L200 54 L204 62 M200 54 L200 72"
            stroke="#27834D"
            strokeOpacity="0.7"
            strokeWidth="1.2"
            transform={`rotate(${i * 30} 200 200)`}
          />
        ))}
      </g>
    </svg>
  )
}
