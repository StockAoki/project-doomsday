import { useEffect, useRef, useState } from 'react'
import { audio } from '../../../engine/audio'
import { claimMedia } from '../../../engine/media'
import { asset, hasAsset } from '../../../lib/asset'
import { useStore } from '../../../lib/createStore'
import { Corners } from '../../../scenes/kit/Kit'
import { AssetOr } from '../../acto-1/c03/GemIcon'
import { seeTrailer, setTrailersOff, type Trailer, TRAILER_DIR, TRAILER_THUMBS, trailerPrefs, TRAILERS, TRAILERS_UNVERIFIED } from './trailers'
import { posRel } from './posRel'
import { YouTubeEmbed, YouTubeLink } from '../media/YouTubeEmbed'

/* ═══════════════════════════════════════════════════════════════
   OfficialTrailerGallery · sala de avances oficiales.
   · Un solo reproductor a la vez (nunca vídeos simultáneos).
   · Copia local autorizada → <video> con controles propios.
   · Sin copia local → botón para cargar el reproductor oficial de
     YouTube (solo al pulsarlo) o abrir el enlace oficial.
   · «Prefiero evitar avances»: oculta descripciones, miniaturas y
     reproductores (preferencia guardada en doomsday:trailers).
   ═══════════════════════════════════════════════════════════════ */

/** Reproductor de un avance: vídeo local, reproductor oficial bajo demanda o enlace. */
export function TrailerPlayer({ t, className = '', onPlay }: { t: Trailer; className?: string; onPlay?: () => void }) {
  const local = `${TRAILER_DIR}/${t.file}.mp4`
  const video = useRef<HTMLVideoElement>(null)
  const [embed, setEmbed] = useState(false)
  const [playing, setPlaying] = useState(false)
  const release = useRef<(() => void) | null>(null)
  const stopSession = () => {
    release.current?.()
    release.current = null
  }
  // Sesión única: un solo vídeo a la vez y la música atenuada mientras suena.
  const startSession = () => {
    if (release.current) return
    release.current = claimMedia(() => {
      video.current?.pause()
      setEmbed(false)
      stopSession()
    })
  }
  useEffect(() => {
    const v = video.current
    return () => {
      v?.pause()
      release.current?.()
      release.current = null
    }
  }, [])
  if (hasAsset(local)) {
    return (
      <div className={`${posRel(className)} bg-black ${className}`}>
        <video
          ref={video}
          src={asset(local)}
          className="absolute inset-0 h-full w-full object-contain"
          onPlay={() => {
            setPlaying(true)
            startSession()
            seeTrailer(t.id)
            onPlay?.()
          }}
          onPause={() => {
            setPlaying(false)
            stopSession()
          }}
          onEnded={stopSession}
          controls
        />
        <button
          type="button"
          onClick={(e) => {
            const v = video.current
            if (v) {
              if (v.paused) void v.play()
              else v.pause()
            }
            e.currentTarget.blur()
          }}
          className="absolute bottom-[1cqh] left-[1cqw] border border-white/50 bg-black/70 px-[0.8cqw] py-[0.4cqh] font-hud text-[0.7cqw] font-bold uppercase tracking-[0.2em] text-white"
        >
          {playing ? '❚❚ Pausar' : '▶ Reproducir'}
        </button>
      </div>
    )
  }
  if (embed && t.youtube) {
    return (
      <div className={`${posRel(className)} bg-black ${className}`}>
        <YouTubeEmbed id={t.youtube} title={t.title} className="absolute inset-0 h-full w-full" />
        <YouTubeLink id={t.youtube} className="absolute right-[0.6cqw] top-[0.6cqh] border border-white/30 bg-black/70 px-[0.6cqw] py-[0.3cqh] font-hud text-[0.6cqw] font-bold uppercase tracking-[0.15em] text-white/75 hover:text-white" />
      </div>
    )
  }
  return (
    <div className={`${posRel(className)} grid place-items-center overflow-hidden bg-black ${className}`}>
      <AssetOr src={`${TRAILER_THUMBS}/${t.file}.jpg`} alt={t.title} className="absolute inset-0 h-full w-full opacity-50" fallback={<div className="absolute inset-0" style={{ background: `radial-gradient(circle at 50% 40%, ${t.color}33, #020403 70%)` }} />} />
      <div className="relative flex flex-col items-center gap-[1cqh] px-[2cqw] text-center">
        <span className="font-mono text-[0.6cqw] uppercase tracking-[0.25em] text-white/55">{t.exclusive ? 'Material exclusivo · sin vídeo público' : 'Miniatura provisional · sin copia local'}</span>
        {t.youtube && (
          <div className="flex flex-wrap justify-center gap-[0.8cqw]">
            <button
              type="button"
              onClick={(e) => {
                setEmbed(true)
                startSession()
                seeTrailer(t.id)
                onPlay?.()
                e.currentTarget.blur()
              }}
              className="border-2 px-[1cqw] py-[0.6cqh] font-hud text-[0.78cqw] font-bold uppercase tracking-[0.2em] text-white"
              style={{ borderColor: t.color }}
            >
              ▶ Cargar el reproductor oficial
            </button>
            <YouTubeLink id={t.youtube} className="border border-white/40 px-[1cqw] py-[0.6cqh] font-hud text-[0.78cqw] font-bold uppercase tracking-[0.2em] text-white/80" />
          </div>
        )}
        {!t.youtube && !t.exclusive && <span className="font-body text-[0.8cqw] text-white/60">Añade la copia local autorizada en ASSETS.md para reproducirlo aquí.</span>}
      </div>
    </div>
  )
}

export function OfficialTrailerGallery({ trailers = TRAILERS, className = '', compact = false }: { trailers?: Trailer[]; className?: string; compact?: boolean }) {
  const prefs = useStore(trailerPrefs)
  const [sel, setSel] = useState<string>(trailers[trailers.length - 1].id)
  const [playerOn, setPlayerOn] = useState(false)
  const t = trailers.find((x) => x.id === sel) ?? trailers[0]

  if (prefs.off) {
    return (
      <div className={`${posRel(className)} grid place-items-center border border-white/15 bg-black/60 ${className}`}>
        <div className="max-w-[40cqw] text-center">
          <p className="font-display text-[1.6cqw] uppercase text-white">Avances ocultos</p>
          <p className="mt-[1cqh] font-body text-[0.95cqw] leading-snug text-white/70">Elegiste evitar el material promocional. Puedes seguir la presentación sin verlo.</p>
          <button
            type="button"
            onClick={(e) => {
              setTrailersOff(false)
              e.currentTarget.blur()
            }}
            className="mt-[2cqh] border border-white/40 px-[1cqw] py-[0.6cqh] font-hud text-[0.78cqw] font-bold uppercase tracking-[0.2em] text-white/80"
          >
            Mostrar los avances
          </button>
        </div>
        <Corners size="0.7cqw" className="border-white/25" />
      </div>
    )
  }

  return (
    <div className={`grid grid-cols-[22cqw_1fr] gap-[1.2cqw] ${className}`}>
      <div className="flex min-h-0 flex-col gap-[0.5cqh]">
        <div className="min-h-0 flex-1 space-y-[0.5cqh] overflow-y-auto pr-[0.3cqw]">
          {trailers.map((x) => (
            <button
              key={x.id}
              type="button"
              onClick={(e) => {
                setSel(x.id)
                setPlayerOn(false)
                audio.sfx('select')
                e.currentTarget.blur()
              }}
              className="relative block w-full border-l-[0.25cqw] bg-black/60 px-[0.7cqw] py-[0.6cqh] text-left"
              style={{ borderColor: x.id === sel ? x.color : 'rgb(255 255 255 / 0.12)', background: x.id === sel ? `${x.color}1f` : undefined }}
            >
              <span className="block font-mono text-[0.52cqw] uppercase tracking-[0.12em] text-white/50">{x.date}</span>
              <span className="mt-[0.2cqh] block font-hud text-[0.7cqw] font-bold uppercase leading-tight tracking-[0.04em] text-white">{x.title}</span>
              {prefs.seen.includes(x.id) && <span className="absolute right-[0.5cqw] top-[0.5cqh] font-mono text-[0.48cqw] uppercase text-[#5BE3C8]">visto</span>}
            </button>
          ))}
        </div>
        <p className="font-body text-[0.62cqw] leading-snug text-white/45">Sin verificar (no incluidos): {TRAILERS_UNVERIFIED.join(' · ')}.</p>
        <button
          type="button"
          onClick={(e) => {
            setTrailersOff(true)
            e.currentTarget.blur()
          }}
          className="self-start font-hud text-[0.62cqw] font-bold uppercase tracking-[0.2em] text-white/50 underline hover:text-white"
        >
          Prefiero evitar los avances
        </button>
      </div>
      <div className="flex min-h-0 flex-col gap-[0.8cqh]">
        {playerOn ? (
          <TrailerPlayer key={t.id} t={t} className={compact ? 'aspect-video w-full' : 'aspect-video max-h-[40cqh] w-full'} />
        ) : (
          <button
            type="button"
            onClick={(e) => {
              setPlayerOn(true)
              e.currentTarget.blur()
            }}
            className={`relative grid place-items-center overflow-hidden border ${compact ? 'aspect-video w-full' : 'aspect-video max-h-[40cqh] w-full'}`}
            style={{ borderColor: `${t.color}66` }}
          >
            <AssetOr src={`${TRAILER_THUMBS}/${t.file}.jpg`} alt={t.title} className="absolute inset-0 h-full w-full" fallback={<div className="absolute inset-0" style={{ background: `radial-gradient(circle at 50% 40%, ${t.color}40, #020403 72%)` }} />} />
            <span className="relative grid size-[4.4cqw] place-items-center rounded-full border-2 bg-black/60 font-display text-[1.6cqw] text-white" style={{ borderColor: t.color }}>
              ▶
            </span>
            <span className="absolute bottom-[0.8cqh] left-[0.8cqw] font-mono text-[0.55cqw] uppercase tracking-[0.16em] text-white/60">Miniatura provisional · abrir reproductor</span>
          </button>
        )}
        <div className="relative border border-white/10 bg-black/65 px-[1cqw] py-[0.8cqh]">
          <p className="font-display text-[1.1cqw] uppercase leading-tight text-white">{t.title}</p>
          <p className="mt-[0.4cqh] font-mono text-[0.55cqw] uppercase tracking-[0.12em]" style={{ color: t.color }}>
            {t.date} · {t.source}
          </p>
          <p className="mt-[0.7cqh] font-body text-[0.82cqw] leading-snug text-white/80">{t.description}</p>
          <p className="mt-[0.7cqh] font-hud text-[0.62cqw] font-bold uppercase tracking-[0.16em] text-white/50">Acontecimientos observables (según fuentes oficiales)</p>
          <ul className="mt-[0.3cqh] list-disc space-y-[0.2cqh] pl-[1.2cqw] font-body text-[0.76cqw] leading-snug text-white/75">
            {t.observed.map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ul>
          <Corners size="0.6cqw" className="border-white/25" />
        </div>
      </div>
    </div>
  )
}
