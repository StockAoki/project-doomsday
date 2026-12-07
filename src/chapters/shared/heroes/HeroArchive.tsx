import { useState } from 'react'
import { audio } from '../../../engine/audio'
import { Corners } from '../../../scenes/kit/Kit'
import { AssetOr } from '../../acto-1/c03/GemIcon'
import { CompareBoard } from './CompareBoard'
import { HERO_ROWS, type HeroFile, heroToItem } from './compare'

/* ═══════════════════════════════════════════════════════════════
   HeroArchive · archivo de expedientes de héroes (reutilizable).
   Rejilla de retratos (opcionales: `<dir>/<id>.jpg`) + expediente
   con identidad, poderes, equipamiento, historia, última situación
   y misterios. Modo «Comparar» con CompareBoard.
   `badge(id)` permite marcar expedientes (p. ej. el equipo de Fio).
   ═══════════════════════════════════════════════════════════════ */

export function HeroArchive({ files, dir, accent = '#7FC4FF', className = '', badge, onOpen }: { files: HeroFile[]; dir: string; accent?: string; className?: string; badge?: (id: string) => string | null; onOpen?: (id: string) => void }) {
  const [sel, setSel] = useState(files[0]?.id)
  const [compare, setCompare] = useState(false)
  const f = files.find((x) => x.id === sel) ?? files[0]
  const open = (id: string) => {
    setSel(id)
    onOpen?.(id)
    audio.sfx('scan')
  }
  const tag = f && badge?.(f.id)
  return (
    <div className={`${/\b(absolute|fixed)\b/.test(className) ? '' : 'relative'} flex gap-[1.4cqw] ${className}`}>
      <div className="flex w-[26cqw] shrink-0 flex-col">
        <div className="grid grid-cols-4 gap-[0.4cqw]">
          {files.map((h) => {
            const on = h.id === f?.id && !compare
            return (
              <button key={h.id} type="button" onClick={(e) => (open(h.id), setCompare(false), e.currentTarget.blur())} className="relative aspect-[3/4] overflow-hidden border transition-transform hover:scale-[1.04]" style={{ borderColor: on ? h.color : 'rgb(255 255 255 / 0.15)', boxShadow: on ? `0 0 1cqw ${h.color}88` : undefined }}>
                <AssetOr
                  src={`${dir}/${h.id}.jpg`}
                  alt={h.name}
                  className="absolute inset-0 h-full w-full"
                  fallback={
                    <div className="absolute inset-0 grid place-items-center" style={{ background: `radial-gradient(circle at 50% 35%, ${h.color}66, transparent 70%), #050910` }}>
                      <span className="font-display text-[1.3cqw] text-white/90">{h.mono}</span>
                    </div>
                  }
                />
                <span className="absolute inset-x-0 bottom-0 bg-black/75 px-[0.2cqw] py-[0.2cqh] text-center font-mono text-[0.45cqw] uppercase leading-tight tracking-[0.05em] text-white/85">{h.name}</span>
                {badge?.(h.id) && <span className="absolute right-[0.2cqw] top-[0.2cqh] font-hud text-[0.7cqw] font-bold" style={{ color: accent }}>★</span>}
              </button>
            )
          })}
        </div>
        <button type="button" onClick={(e) => (setCompare((c) => !c), audio.sfx('select'), e.currentTarget.blur())} className="mt-[1.2cqh] border px-[0.8cqw] py-[0.6cqh] font-hud text-[0.8cqw] font-bold uppercase tracking-[0.25em] text-white transition-colors hover:bg-white/10" style={{ borderColor: accent, background: compare ? `${accent}30` : undefined }}>
          {compare ? '← Ver expediente' : '⇄ Comparar personajes'}
        </button>
      </div>
      <div className="relative min-w-0 flex-1">
        {compare ? (
          <CompareBoard key="cmp" items={files.map(heroToItem)} rows={HERO_ROWS} cols={2} initial={[f.id, files.find((x) => x.id !== f.id)?.id ?? f.id]} accent={accent} compact className="absolute inset-0" />
        ) : (
          f && (
            <div key={f.id} className="absolute inset-0 overflow-hidden border bg-black/65 px-[1.6cqw] py-[1.6cqh]" style={{ borderColor: `${f.color}55` }}>
              <div className="flex items-end justify-between border-b border-white/10 pb-[1cqh]">
                <div>
                  <p className="font-mono text-[0.6cqw] uppercase tracking-[0.3em]" style={{ color: f.color }}>
                    Expediente · {f.id}
                  </p>
                  <p className="mt-[0.4cqh] font-display text-[2.2cqw] uppercase leading-none text-white">{f.name}</p>
                  {f.alias && <p className="mt-[0.3cqh] font-hud text-[0.9cqw] font-bold uppercase tracking-[0.2em] text-white/60">{f.alias}</p>}
                </div>
                {tag && (
                  <span className="border px-[0.6cqw] py-[0.3cqh] font-hud text-[0.7cqw] font-bold uppercase tracking-[0.15em]" style={{ borderColor: accent, color: accent }}>
                    ★ {tag}
                  </span>
                )}
              </div>
              <div className="mt-[1.4cqh] grid grid-cols-2 gap-x-[1.6cqw] gap-y-[1.4cqh]">
                {HERO_ROWS.filter((r) => r.key !== 'mystery' || f.mystery).map((r) => (
                  <div key={r.key} className={r.key === 'history' ? 'col-span-2' : ''}>
                    <p className="font-hud text-[0.72cqw] font-bold uppercase tracking-[0.25em]" style={{ color: r.key === 'mystery' ? '#F2B53A' : f.color }}>
                      {r.label}
                    </p>
                    <p className="mt-[0.3cqh] font-body text-[0.95cqw] leading-snug text-white/85">{heroToItem(f).values[r.key]}</p>
                  </div>
                ))}
              </div>
              <Corners size="0.6cqw" className="border-white/25" />
            </div>
          )
        )}
      </div>
    </div>
  )
}
