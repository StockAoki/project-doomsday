import { useId, type CSSProperties, type ReactNode } from 'react'
import { asset, assetFocus, hasAsset, isVideoAsset } from '../../../lib/asset'
import type { Gem } from './gemData'

/* ═══════════════════════════════════════════════════════════════
   Piezas visuales compartidas del Capítulo 03.
   ═══════════════════════════════════════════════════════════════ */

const OUTER = '0,-36 21,-28 31,-8 27,15 13,33 -13,33 -27,15 -31,-8 -21,-28'
const INNER = '0,-19 12,-13 15,1 7,14 -7,14 -15,1 -12,-13'
const pts = (s: string) => s.split(' ').map((p) => p.split(',').map(Number))
const angle = ([x, y]: number[]) => Math.atan2(y, x)
// Aristas: cada vértice exterior se une al vértice interior de ángulo más próximo
const LINKS = pts(OUTER).map((o) => {
  const inner = pts(INNER)
  const diff = (p: number[]) => Math.abs(Math.atan2(Math.sin(angle(p) - angle(o)), Math.cos(angle(p) - angle(o))))
  const best = inner.reduce((a, b) => (diff(b) < diff(a) ? b : a))
  return [o[0], o[1], best[0], best[1]]
})

/**
 * Gema facetada en SVG (sin imágenes). Si existe un render propio en
 * `images/acto-1/c03/gema-<id>.png`, se usa en su lugar automáticamente.
 */
export function GemIcon({
  gem,
  className = '',
  glow = true,
  dim = false,
  style,
}: {
  gem: Gem
  className?: string
  glow?: boolean
  dim?: boolean
  style?: CSSProperties
}) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '')
  const render = `images/acto-1/c03/gema-${gem.id}.png`
  if (hasAsset(render)) {
    return (
      <img
        src={asset(render)}
        alt=""
        draggable={false}
        className={`object-contain ${className}`}
        style={{ ...style, filter: dim ? 'grayscale(0.8) brightness(0.45)' : glow ? `drop-shadow(0 0 0.8cqw ${gem.color})` : undefined }}
      />
    )
  }
  const body = `${uid}b`
  const halo = `${uid}h`
  return (
    <svg viewBox="-50 -50 100 100" className={className} style={{ ...style, filter: dim ? 'grayscale(0.85) brightness(0.45)' : undefined }} aria-hidden>
      <defs>
        <radialGradient id={body} cx="38%" cy="30%" r="80%">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.22" stopColor={gem.light} />
          <stop offset="0.62" stopColor={gem.color} />
          <stop offset="1" stopColor={gem.deep} />
        </radialGradient>
        <radialGradient id={halo}>
          <stop offset="0" stopColor={gem.color} stopOpacity="0.75" />
          <stop offset="0.45" stopColor={gem.color} stopOpacity="0.2" />
          <stop offset="1" stopColor={gem.color} stopOpacity="0" />
        </radialGradient>
      </defs>
      {glow && <circle r="50" fill={`url(#${halo})`} />}
      <polygon points={OUTER} fill={`url(#${body})`} stroke={gem.light} strokeWidth="1.2" strokeLinejoin="round" />
      {LINKS.map(([x1, y1, x2, y2], i) => (
        <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#ffffff" strokeOpacity="0.28" strokeWidth="0.8" />
      ))}
      <polygon points={INNER} fill="#ffffff" fillOpacity="0.16" stroke="#ffffff" strokeOpacity="0.45" strokeWidth="0.8" />
      <ellipse cx="-8" cy="-16" rx="7" ry="3.4" fill="#ffffff" fillOpacity="0.55" transform="rotate(-28 -8 -16)" />
    </svg>
  )
}

/**
 * Imagen opcional: si el archivo existe en public/assets se muestra; si no,
 * se dibuja `fallback` (un emblema vectorial). Permite añadir retratos o
 * fondos más adelante sin tocar la animación ni la estructura.
 * La ruta puede resolverse en la biblioteca compartida (src/lib/asset.ts).
 * `focus` (object-position) recoloca el recorte; sin él se usa el punto focal
 * del catálogo cuando la imagen es compartida (los encuadres `object-contain`
 * no se tocan).
 */
export function AssetOr({ src, alt = '', className = '', fallback, focus }: { src: string; alt?: string; className?: string; fallback: ReactNode; focus?: string }) {
  if (!hasAsset(src)) return <>{fallback}</>
  const position = focus ?? (className.includes('object-contain') ? undefined : assetFocus(src))
  const style = position ? { objectPosition: position } : undefined
  return isVideoAsset(src) ? (
    <video src={asset(src)} className={`object-cover ${className}`} style={style} autoPlay muted loop playsInline />
  ) : (
    <img src={asset(src)} alt={alt} draggable={false} className={`object-cover ${className}`} style={style} />
  )
}
