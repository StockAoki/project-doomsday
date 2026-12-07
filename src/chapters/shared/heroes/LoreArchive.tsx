import { useState } from 'react'
import { audio } from '../../../engine/audio'
import { Corners } from '../../../scenes/kit/Kit'
import { AssetOr } from '../../acto-1/c03/GemIcon'
import type { LoreEntry } from './compare'

/* ═══════════════════════════════════════════════════════════════
   LoreArchive · archivo de fichas genéricas (reutilizable).
   Lista agrupada por categoría (civilizaciones, recursos,
   personajes…) y ficha con campos libres; `highlight` resalta un
   campo (p. ej. una conexión con otro capítulo). Imagen opcional
   `<dir>/<id>.jpg` o monograma.
   ═══════════════════════════════════════════════════════════════ */

export function LoreArchive({ entries, dir, accent = '#7FC4FF', className = '', onOpen }: { entries: LoreEntry[]; dir: string; accent?: string; className?: string; onOpen?: (id: string) => void }) {
  const [sel, setSel] = useState(entries[0]?.id)
  const e = entries.find((x) => x.id === sel) ?? entries[0]
  const kinds = [...new Set(entries.map((x) => x.kind))]
  return (
    <div className={`${/\b(absolute|fixed)\b/.test(className) ? '' : 'relative'} flex gap-[1.6cqw] ${className}`}>
      <div className="w-[24cqw] shrink-0 space-y-[1.2cqh]">
        {kinds.map((k) => (
          <div key={k}>
            <p className="font-mono text-[0.6cqw] uppercase tracking-[0.3em] text-white/45">{k}</p>
            <div className="mt-[0.5cqh] flex flex-wrap gap-[0.4cqw]">
              {entries
                .filter((x) => x.kind === k)
                .map((x) => {
                  const on = x.id === e?.id
                  return (
                    <button
                      key={x.id}
                      type="button"
                      onClick={(ev) => {
                        setSel(x.id)
                        onOpen?.(x.id)
                        audio.sfx('scan')
                        ev.currentTarget.blur()
                      }}
                      className="border px-[0.7cqw] py-[0.45cqh] font-hud text-[0.78cqw] font-bold uppercase tracking-[0.1em] transition-colors"
                      style={{ borderColor: on ? x.color : 'rgb(255 255 255 / 0.18)', color: on ? '#fff' : 'rgb(255 255 255 / 0.7)', background: on ? `${x.color}30` : 'rgb(0 0 0 / 0.5)' }}
                    >
                      {x.name}
                    </button>
                  )
                })}
            </div>
          </div>
        ))}
      </div>
      {e && (
        <div key={e.id} className="relative min-w-0 flex-1 overflow-hidden border bg-black/65 px-[1.6cqw] py-[1.6cqh]" style={{ borderColor: `${e.color}55` }}>
          <div className="flex items-center gap-[1.4cqw] border-b border-white/10 pb-[1.2cqh]">
            <div className="relative h-[13cqh] w-[7cqw] shrink-0 overflow-hidden border" style={{ borderColor: `${e.color}77` }}>
              <AssetOr src={`${dir}/${e.id}.jpg`} alt={e.name} className="absolute inset-0 h-full w-full" fallback={<div className="absolute inset-0 grid place-items-center font-display text-[1.6cqw] text-white/90" style={{ background: `radial-gradient(circle, ${e.color}66, #04060c 75%)` }}>{e.mono}</div>} />
            </div>
            <div>
              <p className="font-mono text-[0.62cqw] uppercase tracking-[0.3em]" style={{ color: e.color }}>
                {e.kind}
              </p>
              <p className="mt-[0.4cqh] font-display text-[2.4cqw] uppercase leading-none text-white">{e.name}</p>
            </div>
          </div>
          <div className="mt-[1.4cqh] grid grid-cols-2 gap-x-[1.6cqw] gap-y-[1.4cqh]">
            {e.fields.map((f) => (
              <div key={f.label} className={f.highlight ? 'col-span-2 border px-[0.8cqw] py-[0.6cqh]' : ''} style={f.highlight ? { borderColor: `${accent}66`, background: `${accent}12` } : undefined}>
                <p className="font-hud text-[0.72cqw] font-bold uppercase tracking-[0.25em]" style={{ color: f.highlight ? accent : e.color }}>
                  {f.label}
                </p>
                <p className="mt-[0.3cqh] font-body text-[0.95cqw] leading-snug text-white/85">{f.text}</p>
              </div>
            ))}
          </div>
          <Corners size="0.6cqw" className="border-white/25" />
        </div>
      )}
    </div>
  )
}
