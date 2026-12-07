/* ═══════════════════════════════════════════════════════════════
   Helicarrier de S.H.I.E.L.D. en vista lateral (SVG, 600×220).
   Los rotores (.js-rotor) se animan desde fuera con GSAP:
     gsap.to('.js-rotor', { rotation: 360, svgOrigin: '0 0', repeat: -1 })
   ═══════════════════════════════════════════════════════════════ */

const ROTORS = [
  { x: 130, y: 168 },
  { x: 470, y: 168 },
]

export function HelicarrierShape({ color = '#8FB8FF', damaged = false }: { color?: string; damaged?: boolean }) {
  return (
    <g>
      {/* Casco */}
      <path
        d="M18 112 L560 112 L598 98 L600 104 L584 124 L540 146 L90 146 L40 132 Z"
        fill="#0B1220"
        stroke={color}
        strokeWidth="1.6"
      />
      {/* Cubierta de vuelo */}
      <path d="M30 98 L592 98 L586 108 L36 108 Z" fill="#111C2E" stroke={color} strokeWidth="1.2" />
      <line x1="60" y1="103" x2="560" y2="103" stroke={color} strokeOpacity="0.45" strokeDasharray="14 10" />
      {/* Isla de mando */}
      <path d="M382 98 L388 66 L432 66 L440 98 Z" fill="#0E1726" stroke={color} strokeWidth="1.3" />
      <rect x="392" y="72" width="38" height="6" fill={color} fillOpacity="0.55" />
      <line x1="410" y1="66" x2="410" y2="44" stroke={color} strokeWidth="1.2" />
      <line x1="402" y1="52" x2="418" y2="52" stroke={color} strokeWidth="1" />
      {/* Ventanas del casco */}
      {Array.from({ length: 18 }, (_, i) => (
        <rect key={i} x={110 + i * 22} y={122} width="10" height="3" fill={color} fillOpacity={0.35 + (i % 3) * 0.15} />
      ))}
      {/* Rotores */}
      {ROTORS.map((r, i) => (
        <g key={r.x} transform={`translate(${r.x} ${r.y})`}>
          <line x1="-30" y1="-34" x2="-40" y2="-8" stroke={color} strokeWidth="2" />
          <line x1="30" y1="-34" x2="40" y2="-8" stroke={color} strokeWidth="2" />
          <ellipse cx="0" cy="0" rx="82" ry="15" fill="none" stroke={color} strokeWidth="2.4" />
          <ellipse cx="0" cy="3" rx="82" ry="15" fill="none" stroke={color} strokeOpacity="0.35" strokeWidth="1" />
          <g transform="scale(1 0.18)">
            <g className={`js-rotor js-rotor-${i}`}>
              {[0, 60, 120].map((a) => (
                <line key={a} x1="-76" y1="0" x2="76" y2="0" stroke={color} strokeOpacity="0.7" strokeWidth="5" transform={`rotate(${a})`} />
              ))}
            </g>
          </g>
          {damaged && i === 1 && (
            <g>
              <circle cx="0" cy="0" r="26" fill="#FF6A2B" opacity="0.5" style={{ filter: 'blur(6px)' }} />
              <circle cx="0" cy="0" r="10" fill="#FFD08A" opacity="0.8" style={{ filter: 'blur(2px)' }} />
            </g>
          )}
        </g>
      ))}
    </g>
  )
}
