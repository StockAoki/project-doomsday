import { useState } from 'react'
import { audio } from '../../../engine/audio'
import { Corners } from '../../../scenes/kit/Kit'
import { AssetOr } from '../../acto-1/c03/GemIcon'
import { ARMOR_PARTS, type ArmorPart, type ArmorPartId } from './armorModel'
import { DoomFigure } from './DoomFigure'
import { OriginTag } from './OriginTag'

/* ═══════════════════════════════════════════════════════════════
   DoomArmorInspector (shared/doom) · inspector reutilizable de la
   armadura de Doctor Doom.
   · Composición SVG multicapa (DoomFigure): resalta la parte elegida
     y atenúa las demás; sin WebGL, coste mínimo.
   · Marcadores sobre la figura + lista lateral; ficha con
     capacidades GENERALES demostradas en los cómics (sin cifras).
   · `art`: ruta de una ilustración autorizada (p. ej.
     images/acto-5/c17/armadura.png). Si existe (hasAsset) sustituye
     a la figura; `parts` permite ajustar la posición de los
     marcadores a esa ilustración.
   · `onPick(id)` para registrar las partes consultadas.
   ═══════════════════════════════════════════════════════════════ */

export function DoomArmorInspector({ className = '', parts = ARMOR_PARTS, art, onPick, accent = '#2FBF6A', initial = null }: { className?: string; parts?: ArmorPart[]; art?: string; onPick?: (id: ArmorPartId) => void; accent?: string; initial?: ArmorPartId | null }) {
  const [sel, setSel] = useState<ArmorPartId | null>(initial)
  const part = parts.find((p) => p.id === sel) ?? null
  const pick = (id: ArmorPartId) => {
    setSel(id)
    onPick?.(id)
    audio.sfx('scan')
  }
  const figure = <DoomFigure highlight={sel} className="absolute inset-0 h-full w-full" />
  return (
    <div className={`${/\b(absolute|fixed)\b/.test(className) ? '' : 'relative'} flex gap-[2cqw] ${className}`}>
      <div className="relative h-full shrink-0" style={{ aspectRatio: '1 / 2' }}>
        <div className="pointer-events-none absolute inset-[-6%] rounded-full" style={{ background: `radial-gradient(ellipse at 50% 45%, ${accent}22, transparent 65%)` }} />
        {art ? <AssetOr src={art} alt="Armadura de Doctor Doom" className="absolute inset-0 h-full w-full object-contain" fallback={figure} /> : figure}
        {parts.map((p) => {
          const on = p.id === sel
          return (
            <button
              key={p.id}
              type="button"
              aria-label={p.name}
              onClick={(e) => {
                pick(p.id)
                e.currentTarget.blur()
              }}
              className="absolute grid size-[2.2cqw] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 transition-transform hover:scale-110"
              style={{ left: `${(p.at[0] / 200) * 100}%`, top: `${(p.at[1] / 400) * 100}%`, borderColor: on ? '#fff' : accent, background: on ? `${accent}cc` : 'rgb(0 0 0 / 0.55)', boxShadow: on ? `0 0 1.2cqw ${accent}` : undefined }}
            >
              <span className="size-[0.6cqw] rounded-full" style={{ background: on ? '#fff' : accent }} />
            </button>
          )
        })}
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-[1.2cqh]">
        <div className="flex flex-wrap gap-[0.4cqw]">
          {parts.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={(e) => {
                pick(p.id)
                e.currentTarget.blur()
              }}
              className="border px-[0.7cqw] py-[0.45cqh] font-hud text-[0.78cqw] font-bold uppercase tracking-[0.12em] transition-colors"
              style={{ borderColor: p.id === sel ? accent : 'rgb(255 255 255 / 0.18)', color: p.id === sel ? '#fff' : 'rgb(255 255 255 / 0.72)', background: p.id === sel ? `${accent}33` : 'rgb(0 0 0 / 0.5)' }}
            >
              {p.name}
            </button>
          ))}
        </div>
        <div className="relative min-h-[30cqh] border bg-black/65 px-[1.4cqw] py-[1.4cqh]" style={{ borderColor: `${accent}55` }}>
          {part ? (
            <div key={part.id}>
              <div className="flex items-center justify-between gap-[1cqw] border-b border-white/10 pb-[0.8cqh]">
                <p className="font-regal text-[1.6cqw] font-bold uppercase tracking-[0.08em] text-[#E8EEEA]">{part.name}</p>
                <OriginTag kind="comic" />
              </div>
              <p className="mt-[1cqh] font-mono text-[0.6cqw] uppercase tracking-[0.25em]" style={{ color: accent }}>
                Capacidades generales demostradas en los cómics
              </p>
              <ul className="mt-[0.6cqh] space-y-[0.6cqh]">
                {part.shows.map((s) => (
                  <li key={s} className="flex gap-[0.6cqw] font-body text-[1cqw] leading-snug text-white/90">
                    <span className="mt-[0.9cqh] size-[0.45cqw] shrink-0 rotate-45" style={{ background: accent }} />
                    {s}
                  </li>
                ))}
              </ul>
              <p className="mt-[1.2cqh] border-l-2 border-white/25 pl-[0.8cqw] font-body text-[0.86cqw] italic leading-snug text-white/65">{part.note}</p>
            </div>
          ) : (
            <p className="font-body text-[1cqw] text-white/60">Selecciona una parte de la armadura en la figura o en la lista.</p>
          )}
          <Corners size="0.6cqw" className="border-white/30" />
        </div>
        <p className="font-mono text-[0.55cqw] uppercase leading-relaxed tracking-[0.15em] text-white/45">Sin estadísticas ni especificaciones oficiales · cada armadura y cada historia presentan variaciones · figura: diseño provisional de la presentación</p>
      </div>
    </div>
  )
}
