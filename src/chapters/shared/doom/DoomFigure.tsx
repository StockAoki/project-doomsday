import { type CSSProperties, useId } from 'react'
import type { ArmorPartId } from './armorModel'

/* ═══════════════════════════════════════════════════════════════
   Figuras de Doctor Doom (shared/doom) · DISEÑOS ORIGINALES de la
   presentación (formas genéricas: máscara metálica, capa verde,
   armadura plateada). No reproducen el diseño de los cómics ni de
   la película; se sustituyen por arte autorizado vía AssetOr.
   · DoomMask: máscara metálica detallada (sin rostro detrás).
   · DoomFigure: silueta acorazada por capas. Clases para revelar:
     .js-d-sil (cuerpo) · .js-d-armor (placas) · .js-d-gaunt
     (guanteletes) · .js-d-cape (capa y capucha) · .js-d-mask
     (máscara) · .js-d-core (núcleos de energía) · .js-d-tech
     (circuitos) · .js-d-field (campo defensivo, oculto salvo
     `highlight="defense"` o `field`). Con `build` todas las capas
     salvo el cuerpo empiezan `invisible` (para construirla con GSAP).
   ═══════════════════════════════════════════════════════════════ */

const uid = (s: string) => s.replace(/[^a-zA-Z0-9]/g, '')

const EMER = '#2FBF6A'

/** Máscara metálica (viewBox 120×160). `heat` 0–1 tiñe el metal de forja. */
export function DoomMask({ className = '', style, glow = EMER, heat = 0, eyes = false }: { className?: string; style?: CSSProperties; glow?: string; heat?: number; eyes?: boolean }) {
  const id = uid(useId())
  return (
    <svg viewBox="0 0 120 160" className={className} style={style} aria-hidden>
      <defs>
        <linearGradient id={`m${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F2F6F4" />
          <stop offset="0.4" stopColor="#A9B5B0" />
          <stop offset="0.75" stopColor="#5E6A66" />
          <stop offset="1" stopColor="#2A322F" />
        </linearGradient>
        <radialGradient id={`h${id}`} cx="0.5" cy="0.55" r="0.6">
          <stop offset="0" stopColor="#FFE2A0" />
          <stop offset="0.5" stopColor="#FF7A2A" />
          <stop offset="1" stopColor="#7A1A0A" />
        </radialGradient>
      </defs>
      <path d="M60 4 C 98 4 114 32 112 74 C 110 116 92 150 60 156 C 28 150 10 116 8 74 C 6 32 22 4 60 4 Z" fill={`url(#m${id})`} stroke="#1A2420" strokeWidth="2" />
      {heat > 0 && <path d="M60 4 C 98 4 114 32 112 74 C 110 116 92 150 60 156 C 28 150 10 116 8 74 C 6 32 22 4 60 4 Z" fill={`url(#h${id})`} opacity={heat} />}
      {/* frente y cejas */}
      <path d="M16 54 Q60 38 104 54 L104 60 Q60 46 16 60 Z" fill="#1A2420" opacity="0.35" />
      {/* ojos */}
      <path d="M26 64 L52 69 L50 77 L26 74 Z M94 64 L68 69 L70 77 L94 74 Z" fill="#030504" />
      {eyes && <path d="M30 68 L49 71 L48 74 L30 72 Z M90 68 L71 71 L72 74 L90 72 Z" fill={glow} opacity="0.85" />}
      {/* nariz y mejillas */}
      <path d="M60 60 L60 108" stroke="#1A2420" strokeOpacity="0.45" strokeWidth="1.6" />
      <path d="M22 92 Q40 104 46 128 M98 92 Q80 104 74 128" fill="none" stroke="#1A2420" strokeOpacity="0.4" strokeWidth="1.6" />
      {/* boca: rejilla */}
      <rect x="42" y="118" width="36" height="9" rx="2" fill="#030504" />
      {[48, 54, 60, 66, 72].map((x) => (
        <line key={x} x1={x} y1="118" x2={x} y2="127" stroke="#6E7A76" strokeWidth="1.2" />
      ))}
      {/* remaches */}
      {[
        [20, 40], [100, 40], [12, 90], [108, 90], [30, 132], [90, 132],
      ].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="2.2" fill="#D8E0DC" stroke="#2A322F" strokeWidth="0.8" />
      ))}
      <ellipse cx="60" cy="80" rx="58" ry="78" fill="none" stroke={glow} strokeOpacity="0.22" strokeWidth="3" />
    </svg>
  )
}

/** Colores de la capa: [arriba, abajo, capucha, contorno]. */
type CapeColors = readonly [string, string, string, string]
const CAPE_GREEN: CapeColors = ['#1E6A3C', '#04140A', '#0F4A28', '#0A2A16']

/** Silueta acorazada con capa (viewBox 200×400). `cape` cambia los colores de la capa (p. ej. la capa blanca de los cómics en c18). */
export function DoomFigure({ className = '', style, highlight = null, field = false, glow = EMER, build = false, cape = CAPE_GREEN }: { className?: string; style?: CSSProperties; highlight?: ArmorPartId | null; field?: boolean; glow?: string; build?: boolean; cape?: CapeColors }) {
  const id = uid(useId())
  const dim = (p: ArmorPartId) => (highlight && highlight !== p ? 0.28 : 1)
  const showField = field || highlight === 'defense'
  const b = build ? ' invisible' : ''
  return (
    <svg viewBox="0 0 200 400" className={className} style={{ overflow: 'visible', ...style }} aria-hidden>
      <defs>
        <linearGradient id={`s${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#4E5A56" />
          <stop offset="0.45" stopColor="#C9D3CF" />
          <stop offset="1" stopColor="#3A4440" />
        </linearGradient>
        <linearGradient id={`c${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={cape[0]} />
          <stop offset="1" stopColor={cape[1]} />
        </linearGradient>
        <radialGradient id={`f${id}`}>
          <stop offset="0.7" stopColor={glow} stopOpacity="0" />
          <stop offset="1" stopColor={glow} stopOpacity="0.35" />
        </radialGradient>
      </defs>
      <g className="js-d-field" style={{ opacity: showField ? 1 : 0, transition: 'opacity 0.4s' }}>
        <ellipse cx="100" cy="210" rx="98" ry="196" fill={`url(#f${id})`} stroke={glow} strokeOpacity="0.5" strokeDasharray="4 6" />
      </g>
      <g className={`js-d-cape${b}`} style={{ opacity: dim('cape'), transition: 'opacity 0.3s' }}>
        <path d="M66 90 Q38 210 26 384 L174 384 Q162 210 134 90 Z" fill={`url(#c${id})`} stroke={cape[3]} strokeWidth="1.5" />
        <path d="M68 74 Q66 26 100 22 Q134 26 132 74 L130 96 L70 96 Z" fill={cape[2]} stroke={cape[3]} strokeWidth="1.5" />
      </g>
      <g className="js-d-sil">
        <path d="M78 94 L122 94 L130 172 L122 232 L78 232 L70 172 Z" fill="#0E3A22" stroke="#06140C" strokeWidth="1.5" />
        <path d="M74 100 L58 200 M126 100 L142 200" stroke="#2A322F" strokeWidth="14" strokeLinecap="round" />
        <path d="M89 232 L86 372 M111 232 L114 372" stroke="#2A322F" strokeWidth="16" strokeLinecap="round" />
        <circle cx="100" cy="62" r="22" fill="#0A0E0C" />
      </g>
      <g className={`js-d-armor${b}`} style={{ opacity: dim('armor'), transition: 'opacity 0.3s' }} fill={`url(#s${id})`} stroke="#1A2420" strokeWidth="1.2">
        <ellipse cx="72" cy="102" rx="14" ry="10" />
        <ellipse cx="128" cy="102" rx="14" ry="10" />
        <path d="M84 100 L116 100 L118 140 L100 150 L82 140 Z" opacity="0.9" />
        <rect x="78" y="282" width="18" height="74" rx="5" />
        <rect x="104" y="282" width="18" height="74" rx="5" />
        <path d="M74 372 L98 372 L98 384 L70 384 Z M102 372 L126 372 L130 384 L102 384 Z" />
      </g>
      <g className={`js-d-tech${b}`} style={{ opacity: dim('tech') * 0.9, transition: 'opacity 0.3s' }} fill="none" stroke={glow} strokeWidth="1" strokeOpacity="0.7">
        <path d="M90 112 L90 128 L100 134 L110 128 L110 112" />
        <path d="M84 296 L84 340 M116 296 L116 340" strokeDasharray="3 4" />
        <path d="M118 236 L132 250 L132 268" />
        <circle cx="132" cy="270" r="2" fill={glow} />
      </g>
      <g className={`js-d-energy js-d-core${b}`} style={{ opacity: dim('energy'), transition: 'opacity 0.3s' }}>
        <rect x="76" y="196" width="48" height="10" rx="2" fill="#2A322F" stroke="#8C9894" />
        <circle cx="100" cy="201" r="5" fill={glow} style={{ filter: `drop-shadow(0 0 4px ${glow})` }} />
      </g>
      <g className={`js-d-gaunt${b}`} style={{ opacity: dim('gauntlets'), transition: 'opacity 0.3s' }} fill={`url(#s${id})`} stroke="#1A2420" strokeWidth="1.2">
        <path d="M54 160 L72 162 L66 206 L50 204 Z" />
        <path d="M146 160 L128 162 L134 206 L150 204 Z" />
        <circle cx="57" cy="214" r="9" />
        <circle cx="143" cy="214" r="9" />
        <circle cx="57" cy="214" r="3" fill={glow} stroke="none" opacity={highlight === 'gauntlets' || highlight === 'energy' ? 1 : 0.55} />
        <circle cx="143" cy="214" r="3" fill={glow} stroke="none" opacity={highlight === 'gauntlets' || highlight === 'energy' ? 1 : 0.55} />
      </g>
      <g className={`js-d-mask${b}`} style={{ opacity: dim('mask'), transition: 'opacity 0.3s' }}>
        <svg x="81" y="38" width="38" height="50" viewBox="0 0 120 160">
          <DoomMaskInner />
        </svg>
      </g>
    </svg>
  )
}

/** Versión simplificada de la máscara para incrustar dentro de DoomFigure. */
function DoomMaskInner() {
  return (
    <>
      <path d="M60 4 C 98 4 114 32 112 74 C 110 116 92 150 60 156 C 28 150 10 116 8 74 C 6 32 22 4 60 4 Z" fill="#B4C0BB" stroke="#1A2420" strokeWidth="4" />
      <path d="M60 4 C 98 4 114 32 112 74 L60 74 Z" fill="#E8EEEA" opacity="0.45" />
      <path d="M26 64 L52 69 L50 77 L26 74 Z M94 64 L68 69 L70 77 L94 74 Z" fill="#030504" />
      <rect x="42" y="118" width="36" height="9" rx="2" fill="#030504" />
      <path d="M60 60 L60 108" stroke="#1A2420" strokeOpacity="0.5" strokeWidth="3" />
    </>
  )
}
