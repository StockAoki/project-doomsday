import { useId, useState } from 'react'
import { asset, assetEntry, assetFocus, hasAsset } from '../../lib/asset'

/** Divide un texto en palabras (`.js-word`) o letras (`.js-char`) para animarlas con GSAP. */
export function Split({
  text,
  by = 'word',
  className = '',
  itemClassName = '',
}: {
  text: string
  by?: 'word' | 'char'
  className?: string
  /** Clases para cada letra/palabra (p. ej. `text-act-metal`: el recorte de fondo no atraviesa hijos transformados). */
  itemClassName?: string
}) {
  if (by === 'char') {
    return (
      <span className={className} aria-label={text}>
        {text.split('').map((ch, i) => (
          <span key={i} aria-hidden className={`js-char inline-block whitespace-pre ${itemClassName}`}>
            {ch}
          </span>
        ))}
      </span>
    )
  }
  const words = text.split(' ')
  return (
    <span className={className} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden align-bottom">
          <span className={`js-word inline-block ${itemClassName}`}>
            {w}
            {i < words.length - 1 ? ' ' : ''}
          </span>
        </span>
      ))}
    </span>
  )
}

/** `?recursos` en la URL (solo en desarrollo): muestra la ruta técnica de los marcadores. */
const SHOW_ASSET_PATHS = import.meta.env.DEV && typeof location !== 'undefined' && new URLSearchParams(location.search).has('recursos')

/**
 * Hueco de imagen: muestra el archivo (ruta original o biblioteca compartida)
 * y, si no existe, un respaldo visual coherente: silueta de retrato para
 * personajes y marco neutro para el resto. Durante la presentación no se
 * muestran rutas; en desarrollo hay un indicador discreto (la ruta está en
 * su `title`) y con `?recursos` en la URL se muestra completa.
 * `focus` (object-position) recoloca el recorte; por defecto, el del catálogo.
 */
export function AssetSlot({
  src,
  alt,
  label,
  className = '',
  imgClassName = '',
  focus,
}: {
  src: string
  alt: string
  label?: string
  className?: string
  imgClassName?: string
  focus?: string
}) {
  const [failed, setFailed] = useState(false)
  const gid = `slot-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
  const available = hasAsset(src) && !failed
  const entry = assetEntry(src)
  const portrait = !entry || entry.kind === 'character'
  const position = focus ?? assetFocus(src)
  return (
    <div className={`relative overflow-hidden ${className}`}>
      {available ? (
        <img
          src={asset(src)}
          alt={alt}
          draggable={false}
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover ${imgClassName}`}
          style={position ? { objectPosition: position } : undefined}
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="relative h-full w-full"
          style={{
            backgroundImage:
              'repeating-linear-gradient(0deg, rgb(255 255 255 / 0.035) 0 1px, transparent 1px 0.5cqh), radial-gradient(ellipse at 50% 30%, color-mix(in oklab, var(--act-glow) 22%, transparent), transparent 72%), linear-gradient(180deg, rgb(255 255 255 / 0.03), rgb(0 0 0 / 0.4))',
          }}
        >
          <svg viewBox="0 0 100 133" preserveAspectRatio={portrait ? 'xMidYMax meet' : 'xMidYMid meet'} className="absolute inset-0 h-full w-full" aria-hidden>
            <defs>
              <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="var(--act-accent)" stopOpacity="0.32" />
                <stop offset="1" stopColor="var(--act-accent)" stopOpacity="0.06" />
              </linearGradient>
            </defs>
            {portrait ? (
              <path d="M50 22c-11 0-19 9-19 21 0 9 4 17 10 21v5c-15 3-29 11-33 25l-2 39h88l-2-39c-4-14-18-22-33-25v-5c6-4 10-12 10-21 0-12-8-21-19-21z" fill={`url(#${gid})`} stroke="var(--act-accent)" strokeOpacity="0.35" strokeWidth="0.6" />
            ) : (
              <g fill="none" stroke="var(--act-accent)" strokeOpacity="0.35" strokeWidth="0.8">
                <rect x="22" y="44" width="56" height="44" />
                <path d="M22 80l16-14 12 9 10-8 18 13" />
                <circle cx="62" cy="56" r="4" />
              </g>
            )}
          </svg>
          {import.meta.env.DEV && (
            <span
              title={`Pendiente · ${label ?? alt} · assets/${src}${entry ? ` → assets/${entry.file}` : ''}`}
              className="absolute right-[0.4cqw] top-[0.4cqw] size-[0.5cqw] rounded-full bg-[var(--act-accent)]/50"
            />
          )}
          {SHOW_ASSET_PATHS && (
            <p className="absolute inset-x-[0.5cqw] bottom-[0.5cqh] break-all font-hud text-[0.55cqw] leading-tight tracking-[0.04em] text-doom-silver/60">
              {entry ? entry.file : src}
            </p>
          )}
        </div>
      )}
    </div>
  )
}

/** Esquinas de encuadre estilo HUD alrededor de un contenedor relativo. */
export function Corners({ size = '1.4cqw', className = 'border-[var(--act-accent)]/60' }: { size?: string; className?: string }) {
  const pos = ['left-0 top-0 border-l border-t', 'right-0 top-0 border-r border-t', 'left-0 bottom-0 border-l border-b', 'right-0 bottom-0 border-r border-b']
  return (
    <>
      {pos.map((p) => (
        <span key={p} aria-hidden className={`pointer-events-none absolute ${p} ${className}`} style={{ width: size, height: size }} />
      ))}
    </>
  )
}
