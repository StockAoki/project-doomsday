import { useEffect, useRef, useState } from 'react'
import { audio } from '../../engine/audio'
import { settings } from '../../engine/settings'
import { asset, hasAsset } from '../../lib/asset'
import { useStore } from '../../lib/createStore'
import type { AudioBlock, ImageBlock, VideoBlock } from '../../types/presentation'

/* ═══════════════════════════════════════════════════════════════
   Bloques multimedia. Sin `src` (o si el archivo falla) muestran un
   marcador provisional elegante que indica qué recurso falta.
   ═══════════════════════════════════════════════════════════════ */

function Placeholder({ kind, label, path }: { kind: string; label?: string; path?: string }) {
  return (
    <div
      className="relative grid h-full w-full place-items-center overflow-hidden bg-[var(--act-base)]"
      style={{
        backgroundImage:
          'repeating-linear-gradient(135deg, rgb(255 255 255 / 0.035) 0 1px, transparent 1px 1.2cqw), radial-gradient(ellipse at center, color-mix(in oklab, var(--act-primary) 22%, transparent), transparent 70%)',
      }}
    >
      {/* esquinas de encuadre */}
      {['left-[1.2cqw] top-[1.2cqw] border-l border-t', 'right-[1.2cqw] top-[1.2cqw] border-r border-t', 'left-[1.2cqw] bottom-[1.2cqw] border-l border-b', 'right-[1.2cqw] bottom-[1.2cqw] border-r border-b'].map((c) => (
        <span key={c} className={`absolute size-[2cqw] border-[var(--act-accent)]/60 ${c}`} />
      ))}
      <div className="text-center">
        <p className="font-hud text-[1cqw] font-bold uppercase tracking-[0.5em] text-[var(--act-accent)]">{kind} provisional</p>
        {label && <p className="mt-[1cqh] font-body text-[1.2cqw] font-light text-doom-silver/70">{label}</p>}
        {path && <p className="mt-[0.6cqh] font-hud text-[0.8cqw] tracking-[0.15em] text-doom-silver/40">assets/{path}</p>}
      </div>
    </div>
  )
}

function Caption({ text }: { text?: string }) {
  if (!text) return null
  return (
    <figcaption className="mt-[1.2cqh] font-hud text-[0.9cqw] font-semibold uppercase tracking-[0.35em] text-doom-silver/60">
      {text}
    </figcaption>
  )
}

export function Image({ block, fill }: { block: ImageBlock; fill?: boolean }) {
  const [failed, setFailed] = useState(false)
  const showReal = hasAsset(block.src) && !failed
  return (
    <figure className={`flex flex-col ${fill ? 'h-full w-full' : 'w-full'}`}>
      <div className={`bevel relative overflow-hidden ${fill ? 'min-h-0 flex-1' : 'aspect-[4/3]'}`}>
        {showReal ? (
          <img
            src={asset(block.src!)}
            alt={block.alt}
            onError={() => setFailed(true)}
            className={`h-full w-full ${block.fit === 'contain' ? 'object-contain' : 'object-cover'}`}
            draggable={false}
          />
        ) : (
          <Placeholder kind="Imagen" label={block.alt} path={block.src} />
        )}
        <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_6cqw_rgb(0_0_0/0.65)]" />
      </div>
      <Caption text={block.caption} />
    </figure>
  )
}

export function Video({ block, active, fill }: { block: VideoBlock; active: boolean; fill?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null)
  const [failed, setFailed] = useState(false)
  const { volume, muted, paused } = useStore(settings)
  const showReal = hasAsset(block.src) && !failed

  useEffect(() => {
    const v = ref.current
    if (!v) return
    v.volume = volume
    v.muted = muted || Boolean(block.muted)
  }, [volume, muted, block.muted])

  useEffect(() => {
    const v = ref.current
    if (!v) return
    if (active && !paused && block.autoplay !== false) void v.play().catch(() => {})
    else v.pause()
  }, [active, paused, block.autoplay])

  return (
    <figure className={`flex flex-col ${fill ? 'h-full w-full' : 'w-full'}`}>
      <div className={`relative overflow-hidden ${fill ? 'min-h-0 flex-1' : 'bevel aspect-video'}`}>
        {showReal ? (
          <video
            ref={ref}
            src={asset(block.src!)}
            poster={block.poster ? asset(block.poster) : undefined}
            loop={block.loop}
            playsInline
            preload="metadata"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <Placeholder kind="Video" label={block.caption} path={block.src} />
        )}
      </div>
      {!fill && <Caption text={block.caption} />}
    </figure>
  )
}

/** Audio puntual: suena al revelarse. Invisible salvo que tenga etiqueta. */
export function AudioClip({ block, active }: { block: AudioBlock; active: boolean }) {
  useEffect(() => {
    if (!active) return
    return audio.playClip(block.src, block.fallback)
  }, [active, block.src, block.fallback])

  if (!block.label) return null
  return (
    <p className="flex items-center gap-[0.8cqw] font-hud text-[0.9cqw] font-semibold uppercase tracking-[0.35em] text-[var(--act-accent)]">
      <span className="inline-flex h-[1cqw] items-end gap-[0.2cqw]">
        {[0.5, 1, 0.7, 0.9].map((h, i) => (
          <span key={i} className="w-[0.2cqw] bg-[var(--act-glow)]" style={{ height: `${h * 100}%` }} />
        ))}
      </span>
      {block.label}
    </p>
  )
}
