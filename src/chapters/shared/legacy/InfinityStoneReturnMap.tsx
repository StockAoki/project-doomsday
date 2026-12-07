import { useState } from 'react'
import { audio } from '../../../engine/audio'
import { Corners } from '../../../scenes/kit/Kit'
import { GemIcon } from '../../acto-1/c03/GemIcon'
import { GEM_BY_ID } from '../../acto-1/c03/gemData'
import { OriginTag } from '../doom/OriginTag'
import { RETURN_DESTINATIONS, RETURN_RULE, type ReturnDestination, type ReturnObject } from './returnMap'

/* ═══════════════════════════════════════════════════════════════
   InfinityStoneReturnMap (reutilizable) · Capítulo 18.
   Mapa temporal conceptual de los destinos de la última misión de
   Steve: tocar un destino abre un portal y su ficha; dentro, cada
   objeto (gema o Mjolnir) muestra dónde se obtuvo, quién lo
   recuperó, por qué debe devolverse y qué ocurrió entonces.
   Aviso permanente: reconstruye OBJETIVOS conocidos; la película no
   muestra el recorrido ni el orden (no hay numeración ni ruta).
   Props: destinations, onPick(destId, objId), accent, className.
   ═══════════════════════════════════════════════════════════════ */

function MjolnirIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 60" className={className} aria-hidden>
      <rect x="10" y="8" width="40" height="22" rx="3" fill="#9AA6B4" stroke="#E8EEF6" strokeWidth="1.5" />
      <path d="M14 14 L46 14 M14 24 L46 24" stroke="#5A6472" strokeWidth="1" />
      <rect x="26" y="30" width="8" height="22" rx="2" fill="#6A4A2E" stroke="#C8A070" strokeWidth="1" />
      <circle cx="30" cy="55" r="3" fill="#C8A070" />
    </svg>
  )
}

function ObjectIcon({ o, className = '' }: { o: ReturnObject; className?: string }) {
  return o.gem ? <GemIcon gem={GEM_BY_ID[o.gem]} className={className} /> : <MjolnirIcon className={className} />
}

/** Portal temporal animado (CSS): anillos que giran y se abren al seleccionar. */
function Portal({ color, open }: { color: string; open: boolean }) {
  return (
    <span className="pointer-events-none absolute left-1/2 top-1/2 block size-[7cqw] -translate-x-1/2 -translate-y-1/2" aria-hidden>
      <span className={`absolute inset-0 rounded-full border-[0.2cqw] border-dashed ${open ? 'c17-spin' : ''}`} style={{ borderColor: color, opacity: open ? 0.9 : 0.25, transform: `scale(${open ? 1 : 0.55})`, transition: 'transform 0.6s cubic-bezier(.2,.8,.2,1), opacity 0.4s' }} />
      <span className={`absolute inset-[18%] rounded-full border ${open ? 'c17-spin-rev' : ''}`} style={{ borderColor: color, opacity: open ? 0.7 : 0.2, transform: `scale(${open ? 1 : 0.5})`, transition: 'transform 0.7s cubic-bezier(.2,.8,.2,1) 0.05s, opacity 0.4s' }} />
      <span className="absolute inset-[30%] rounded-full" style={{ background: `radial-gradient(circle, ${color}${open ? 'AA' : '33'}, transparent 70%)`, transition: 'background 0.4s' }} />
    </span>
  )
}

export function InfinityStoneReturnMap({
  destinations = RETURN_DESTINATIONS,
  onPick,
  accent = '#7FA8FF',
  className = '',
}: {
  destinations?: ReturnDestination[]
  onPick?: (destId: string, objId: string) => void
  accent?: string
  className?: string
}) {
  const [dest, setDest] = useState<string | null>(null)
  const [obj, setObj] = useState<string | null>(null)
  const d = destinations.find((x) => x.id === dest) ?? null
  const o = d?.objects.find((x) => x.id === obj) ?? d?.objects[0] ?? null

  const openDest = (x: ReturnDestination) => {
    setDest(x.id)
    setObj(x.objects[0].id)
    onPick?.(x.id, x.objects[0].id)
    audio.sfx('whoosh')
  }

  return (
    <div className={`${/\b(absolute|fixed)\b/.test(className) ? '' : 'relative'} flex gap-[1.4cqw] ${className}`}>
      {/* Mapa temporal conceptual */}
      <div className="relative min-w-0 flex-[1.25] overflow-hidden border border-white/12 bg-[#030612]/85">
        <div className="absolute inset-0" style={{ backgroundImage: `radial-gradient(ellipse at 50% 50%, ${accent}14, transparent 70%), linear-gradient(${accent}0d 1px, transparent 1px), linear-gradient(90deg, ${accent}0d 1px, transparent 1px)`, backgroundSize: '100% 100%, 3cqw 3cqw, 3cqw 3cqw' }} />
        {/* Eje temporal (sin ruta ni orden) */}
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
          <line x1="6" y1="94" x2="96" y2="94" stroke="#fff" strokeOpacity="0.25" strokeWidth="0.25" />
          <line x1="16" y1="92" x2="16" y2="96" stroke="#fff" strokeOpacity="0.4" strokeWidth="0.25" />
          <line x1="76" y1="92" x2="76" y2="96" stroke="#fff" strokeOpacity="0.4" strokeWidth="0.25" />
          <line x1="86" y1="92" x2="86" y2="96" stroke="#fff" strokeOpacity="0.4" strokeWidth="0.25" />
        </svg>
        <span className="absolute bottom-[0.6cqh] left-[16%] -translate-x-1/2 font-mono text-[0.55cqw] text-white/50">1970</span>
        <span className="absolute bottom-[0.6cqh] left-[81%] -translate-x-1/2 font-mono text-[0.55cqw] text-white/50">2012–2014</span>
        <span className="absolute left-[2%] top-[2%] font-mono text-[0.55cqw] uppercase tracking-[0.2em] text-white/45">Mapa temporal conceptual · destinos sin orden</span>

        {destinations.map((x) => {
          const on = x.id === dest
          return (
            <button
              key={x.id}
              type="button"
              onClick={(e) => (openDest(x), e.currentTarget.blur())}
              className="absolute -translate-x-1/2 -translate-y-1/2 text-center"
              style={{ left: `${x.x}%`, top: `${x.y}%` }}
            >
              <Portal color={x.color} open={on} />
              <span className="relative flex items-center justify-center gap-[0.2cqw]">
                {x.objects.map((ob) => (
                  <ObjectIcon key={ob.id} o={ob} className="size-[2.2cqw]" />
                ))}
              </span>
              <span className="relative mt-[0.4cqh] block whitespace-nowrap font-display text-[1.05cqw] uppercase leading-none" style={{ color: on ? '#fff' : x.color, textShadow: '0 0 0.6cqw #000' }}>
                {x.year} · {x.place}
              </span>
            </button>
          )
        })}
        <Corners size="0.7cqw" className="border-white/30" />
      </div>

      {/* Ficha del destino */}
      <div className="flex min-w-0 flex-1 flex-col gap-[1cqh]">
        <div className="border px-[1cqw] py-[0.8cqh]" style={{ borderColor: '#F0A0D066', background: '#F0A0D012' }}>
          <div className="flex flex-wrap items-center gap-[0.5cqw]">
            <OriginTag kind="hypo" />
            <OriginTag kind="mcu" short />
          </div>
          <p className="mt-[0.5cqh] font-body text-[0.82cqw] leading-snug text-white/85">
            Reconstruye los <b>objetivos conocidos</b> de la misión. La película no muestra el recorrido completo de Steve ni el orden de las devoluciones; no se muestran encuentros ni diálogos.
          </p>
        </div>
        {d && o ? (
          <div key={d.id} className="relative flex min-h-0 flex-1 flex-col border bg-black/60 px-[1.1cqw] py-[1cqh]" style={{ borderColor: `${d.color}66` }}>
            <p className="font-mono text-[0.62cqw] uppercase tracking-[0.25em]" style={{ color: d.color }}>
              Destino · {d.year}
            </p>
            <p className="font-display text-[2cqw] uppercase leading-none text-white">{d.place}</p>
            {d.objects.length > 1 && (
              <div className="mt-[0.8cqh] flex gap-[0.4cqw]">
                {d.objects.map((ob) => (
                  <button key={ob.id} type="button" onClick={(e) => (setObj(ob.id), onPick?.(d.id, ob.id), audio.sfx('select'), e.currentTarget.blur())} className="flex items-center gap-[0.4cqw] border px-[0.6cqw] py-[0.3cqh] font-hud text-[0.72cqw] font-bold uppercase tracking-[0.12em] text-white" style={{ borderColor: ob.id === o.id ? ob.color : 'rgb(255 255 255 / 0.2)', background: ob.id === o.id ? `${ob.color}22` : 'transparent' }}>
                    <ObjectIcon o={ob} className="size-[1.2cqw]" />
                    {ob.name}
                  </button>
                ))}
              </div>
            )}
            <div className="mt-[1cqh] flex items-center gap-[0.8cqw]">
              <ObjectIcon o={o} className="size-[3.2cqw] shrink-0" />
              <p className="font-display text-[1.4cqw] uppercase leading-none" style={{ color: o.color }}>
                {o.name}
              </p>
            </div>
            <dl className="mt-[1cqh] grid min-h-0 flex-1 grid-cols-1 content-start gap-[0.8cqh]">
              {(
                [
                  ['Dónde se obtuvo', o.where],
                  ['Quién lo recuperó en Endgame', o.who],
                  ['Por qué debe devolverse', o.why],
                  ['Acontecimiento relacionado', o.event],
                ] as const
              ).map(([k, v]) => (
                <div key={k}>
                  <dt className="font-hud text-[0.66cqw] font-bold uppercase tracking-[0.18em] text-white/50">{k}</dt>
                  <dd className="font-body text-[0.86cqw] leading-snug text-white/88">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        ) : (
          <div className="flex flex-1 flex-col justify-center border border-white/10 bg-black/50 px-[1.2cqw]">
            <p className="font-hud text-[0.9cqw] font-bold uppercase tracking-[0.2em] text-white/70">Selecciona un destino</p>
            <p className="mt-[1cqh] font-body text-[0.88cqw] leading-snug text-white/70">{RETURN_RULE}</p>
          </div>
        )}
      </div>
    </div>
  )
}
