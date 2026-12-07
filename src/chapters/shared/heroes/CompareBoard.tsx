import { useState } from 'react'
import { audio } from '../../../engine/audio'
import { Corners } from '../../../scenes/kit/Kit'
import { Source } from '../tva/TvaKit'
import type { CompareItem, CompareRow } from './compare'

/* ═══════════════════════════════════════════════════════════════
   CompareBoard · comparación interactiva (reutilizable).
   Con más elementos que columnas, las pestañas eligen qué se compara
   (el nuevo sustituye al más antiguo). Tocar una fila la resalta.
   Diseño neutro azul/plateado; `accent` tiñe la selección.
   ═══════════════════════════════════════════════════════════════ */

export function CompareBoard({ items, rows, cols = 2, initial, accent = '#7FC4FF', className = '', onPick, compact = false }: { items: CompareItem[]; rows: CompareRow[]; cols?: number; initial?: string[]; accent?: string; className?: string; onPick?: (id: string) => void; compact?: boolean }) {
  const n = Math.min(cols, items.length)
  const [picks, setPicks] = useState<string[]>(() => (initial ?? items.map((i) => i.id)).slice(0, n))
  const [hot, setHot] = useState<string | null>(null)
  const shown = picks.map((id) => items.find((i) => i.id === id)!).filter(Boolean)
  const tabs = items.length > n
  const pick = (id: string) => {
    onPick?.(id)
    audio.sfx('select')
    if (picks.includes(id)) return
    setPicks((p) => [...p.slice(1), id])
  }
  const fs = compact ? 'text-[0.82cqw]' : 'text-[0.92cqw]'
  return (
    <div className={`${/\b(absolute|fixed)\b/.test(className) ? '' : 'relative'} flex flex-col ${className}`}>
      {tabs && (
        <div className="mb-[1cqh] flex flex-wrap gap-[0.4cqw]">
          {items.map((it) => {
            const on = picks.includes(it.id)
            return (
              <button key={it.id} type="button" onClick={(e) => (pick(it.id), e.currentTarget.blur())} className="border px-[0.8cqw] py-[0.45cqh] font-hud text-[0.75cqw] font-bold uppercase tracking-[0.12em] transition-colors" style={{ borderColor: on ? it.color : 'rgb(255 255 255 / 0.18)', color: on ? '#fff' : 'rgb(255 255 255 / 0.6)', background: on ? `${it.color}26` : 'rgb(0 0 0 / 0.5)' }}>
                {it.name}
              </button>
            )
          })}
        </div>
      )}
      <div className="relative min-h-0 flex-1 overflow-hidden border border-white/10 bg-black/60">
        <div className="grid h-full" style={{ gridTemplateColumns: `minmax(9cqw, 0.7fr) repeat(${shown.length}, 1fr)`, gridTemplateRows: `auto repeat(${rows.length}, 1fr)` }}>
          <div className="border-b border-white/10" />
          {shown.map((it) => (
            <div key={it.id} className="border-b border-l border-white/10 px-[0.8cqw] py-[0.8cqh]" style={{ background: `linear-gradient(180deg, ${it.color}30, transparent)` }}>
              <p className="font-display text-[1.35cqw] uppercase leading-none text-white">{it.name}</p>
              {it.sub && <p className="mt-[0.3cqh] font-hud text-[0.72cqw] font-bold uppercase tracking-[0.15em]" style={{ color: it.color }}>{it.sub}</p>}
              {it.src && <Source kind={it.src} className="mt-[0.5cqh]" />}
            </div>
          ))}
          {rows.map((r) => {
            const on = hot === r.key
            return [
              <button key={`${r.key}-l`} type="button" onClick={(e) => (setHot(on ? null : r.key), e.currentTarget.blur())} className="border-b border-white/10 px-[0.8cqw] py-[0.6cqh] text-left font-hud text-[0.75cqw] font-bold uppercase tracking-[0.15em] transition-colors" style={{ color: on ? accent : 'rgb(255 255 255 / 0.55)', background: on ? `${accent}18` : undefined }}>
                {r.label}
              </button>,
              ...shown.map((it) => (
                <div key={`${r.key}-${it.id}`} className={`border-b border-l border-white/10 px-[0.8cqw] py-[0.6cqh] font-body ${fs} leading-snug transition-colors`} style={{ color: on ? '#fff' : 'rgb(255 255 255 / 0.8)', background: on ? `${accent}12` : undefined }}>
                  {it.values[r.key] ?? '—'}
                </div>
              )),
            ]
          })}
        </div>
        <Corners size="0.6cqw" className="border-white/25" />
      </div>
    </div>
  )
}
