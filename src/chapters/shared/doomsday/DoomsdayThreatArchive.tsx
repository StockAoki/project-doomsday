import { useState } from 'react'
import { audio } from '../../../engine/audio'
import { Corners } from '../../../scenes/kit/Kit'
import { DOOMSDAY_THREATS, THREAT_KIND, type ThreatKind } from './doomsdayThreats'
import { CHAPTER_TITLE, chapterTag } from './rosterView'

/* Archivo interactivo de amenazas: relacionadas oficialmente · contexto · sin evidencia. */
export function DoomsdayThreatArchive({ className = '', onOpen, detail }: { className?: string; onOpen?: (id: string) => void; detail?: (id: string) => React.ReactNode }) {
  const [sel, setSel] = useState<string>(DOOMSDAY_THREATS[0].id)
  const t = DOOMSDAY_THREATS.find((x) => x.id === sel)!
  const kinds: ThreatKind[] = ['related', 'context', 'notConfirmed']
  return (
    <div className={`grid grid-cols-[24cqw_1fr] gap-[1.2cqw] ${className}`}>
      <div className="space-y-[1cqh] overflow-y-auto">
        {kinds.map((k) => (
          <div key={k}>
            <p className="mb-[0.4cqh] font-mono text-[0.55cqw] uppercase tracking-[0.16em]" style={{ color: THREAT_KIND[k].color }}>
              ◆ {THREAT_KIND[k].label}
            </p>
            <div className="space-y-[0.4cqh]">
              {DOOMSDAY_THREATS.filter((x) => x.kind === k).map((x) => (
                <button
                  key={x.id}
                  type="button"
                  onClick={(e) => {
                    setSel(x.id)
                    onOpen?.(x.id)
                    audio.sfx('select')
                    e.currentTarget.blur()
                  }}
                  className="block w-full border-l-[0.25cqw] bg-black/60 px-[0.7cqw] py-[0.5cqh] text-left font-hud text-[0.78cqw] font-bold uppercase tracking-[0.06em] text-white"
                  style={{ borderColor: x.id === sel ? x.color : 'rgb(255 255 255 / 0.12)', background: x.id === sel ? `${x.color}22` : undefined, opacity: k === 'notConfirmed' && x.id !== sel ? 0.7 : 1 }}
                >
                  {x.label}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="relative flex min-h-0 flex-col border bg-black/70 px-[1.2cqw] py-[1.2cqh]" style={{ borderColor: `${t.color}66` }}>
        <p className="font-mono text-[0.58cqw] uppercase tracking-[0.16em]" style={{ color: THREAT_KIND[t.kind].color }}>
          {THREAT_KIND[t.kind].label}
        </p>
        <p className="mt-[0.5cqh] font-display text-[2cqw] uppercase leading-none text-white">{t.label}</p>
        <p className="mt-[1.2cqh] font-body text-[0.95cqw] leading-snug text-white/85">{t.text}</p>
        <p className="mt-[0.8cqh] font-body text-[0.75cqw] italic text-white/55">
          Fuente: {t.source} · {chapterTag(t.chapter)} · {CHAPTER_TITLE(t.chapter)}
        </p>
        {detail && <div className="relative mt-[1.2cqh] min-h-0 flex-1">{detail(t.id)}</div>}
        <Corners size="0.6cqw" className="border-white/25" />
      </div>
    </div>
  )
}
