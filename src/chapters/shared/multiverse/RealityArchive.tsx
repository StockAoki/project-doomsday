import { useState } from 'react'
import { audio } from '../../../engine/audio'
import { Source } from '../tva/TvaKit'
import { LINK_LABEL, type RealityEntry, uniqueLinks } from './realityData'

/* ═══════════════════════════════════════════════════════════════
   Mapa y archivo de realidades (reutilizable; Capítulo 16 → 20).
   · RealityMap: nodos y conexiones en SVG. Línea continua =
     conexión confirmada; discontinua = conexión narrativa pendiente.
     Las etiquetas lo dicen siempre (no solo el estilo de la línea).
   · RealityArchive: mapa + ficha con personajes, acontecimientos y
     conexiones conocidas de la realidad seleccionada.
   Pensado para colocarse sobre MultiverseTree (fondo translúcido).
   ═══════════════════════════════════════════════════════════════ */

const rel = (c: string) => (/\b(absolute|fixed)\b/.test(c) ? '' : 'relative')

export function RealityMap({ entries, selected, onSelect, className = '', seen = [], showLabels = true, focus }: { entries: RealityEntry[]; selected?: string | null; onSelect?: (id: string) => void; className?: string; seen?: string[]; showLabels?: boolean; focus?: string[] }) {
  const links = uniqueLinks(entries)
  const dim = (id: string) => (focus && !focus.includes(id) ? 0.25 : 1)
  return (
    <div className={`${rel(className)} ${className}`}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
        {links.map((l) => {
          const c = LINK_LABEL[l.status].color
          const op = Math.min(dim(l.a.id), dim(l.b.id))
          return (
            <line
              key={`${l.a.id}-${l.b.id}`}
              className={`js-link-${l.status}`}
              x1={l.a.pos[0]}
              y1={l.a.pos[1]}
              x2={l.b.pos[0]}
              y2={l.b.pos[1]}
              stroke={c}
              strokeOpacity={0.85 * op}
              strokeDasharray={l.status === 'pending' ? '9 7' : undefined}
              vectorEffect="non-scaling-stroke"
              style={{ strokeWidth: l.status === 'pending' ? 2 : 2.4 }}
            />
          )
        })}
      </svg>
      {showLabels &&
        links.map((l) => (
          <span key={`t-${l.a.id}-${l.b.id}`} className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border bg-black/80 px-[0.5cqw] py-[0.1cqh] font-mono text-[0.5cqw] uppercase tracking-[0.12em]" style={{ left: `${(l.a.pos[0] + l.b.pos[0]) / 2}%`, top: `${(l.a.pos[1] + l.b.pos[1]) / 2}%`, color: LINK_LABEL[l.status].color, borderColor: `${LINK_LABEL[l.status].color}66`, opacity: Math.min(dim(l.a.id), dim(l.b.id)) }}>
            {l.status === 'pending' ? 'Pendiente' : 'Confirmada'}
          </span>
        ))}
      {entries.map((e) => {
        const on = selected === e.id
        return (
          <button
            key={e.id}
            type="button"
            disabled={!onSelect}
            onClick={(ev) => {
              onSelect?.(e.id)
              audio.sfx('select')
              ev.currentTarget.blur()
            }}
            className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center"
            style={{ left: `${e.pos[0]}%`, top: `${e.pos[1]}%`, opacity: dim(e.id) }}
          >
            <span className="block size-[3.2cqw] rounded-full border-2 transition-transform duration-300" style={{ borderColor: e.color, background: `radial-gradient(circle at 35% 30%, #fff, ${e.color} 45%, #05060f 75%)`, boxShadow: `0 0 ${on ? 2.4 : 1.2}cqw ${e.color}`, transform: on ? 'scale(1.18)' : undefined }} />
            <span className="mt-[0.5cqh] max-w-[14cqw] text-center font-hud text-[0.78cqw] font-bold uppercase leading-tight tracking-[0.08em] text-white" style={{ textShadow: '0 0 0.6cqw #000' }}>
              {seen.includes(e.id) ? '✓ ' : ''}
              {e.label}
            </span>
          </button>
        )
      })}
    </div>
  )
}

type Tab = 'characters' | 'events' | 'links'
const TABS: { id: Tab; label: string }[] = [
  { id: 'characters', label: 'Personajes' },
  { id: 'events', label: 'Acontecimientos' },
  { id: 'links', label: 'Conexiones' },
]

export function RealityArchive({ entries, className = '', initial = null, seen = [], onOpen, accent = '#7EC8E8' }: { entries: RealityEntry[]; className?: string; initial?: string | null; seen?: string[]; onOpen?: (id: string) => void; accent?: string }) {
  const [sel, setSel] = useState<string | null>(initial)
  const [tab, setTab] = useState<Tab>('characters')
  const e = entries.find((x) => x.id === sel)
  const pick = (id: string) => {
    setSel(id)
    onOpen?.(id)
  }
  return (
    <div className={`${rel(className)} ${className}`}>
      <RealityMap entries={entries} selected={sel} onSelect={pick} seen={seen} className="absolute bottom-0 left-0 top-0 w-[54%]" />
      <div className="absolute bottom-0 right-0 top-0 w-[43%]">
        <div className="flex flex-wrap gap-[0.8cqw] font-mono text-[0.55cqw] uppercase tracking-[0.12em]">
          {(['confirmed', 'pending'] as const).map((s) => (
            <span key={s} className="flex items-center gap-[0.4cqw]" style={{ color: LINK_LABEL[s].color }}>
              <svg viewBox="0 0 30 4" className="h-[0.5cqh] w-[2cqw]" aria-hidden>
                <line x1="0" y1="2" x2="30" y2="2" stroke={LINK_LABEL[s].color} strokeWidth="3" strokeDasharray={s === 'pending' ? '5 4' : undefined} />
              </svg>
              {LINK_LABEL[s].label}
            </span>
          ))}
        </div>
        {e ? (
          <div key={e.id} className="relative mt-[1.2cqh] border bg-black/70 px-[1.1cqw] py-[1cqh]" style={{ borderColor: `${e.color}66` }}>
            <p className="font-display text-[1.8cqw] uppercase leading-none text-white">{e.label}</p>
            <p className="mt-[0.4cqh] font-body text-[0.95cqw] text-white/75">{e.short}</p>
            <div className="mt-[1cqh] flex gap-[0.4cqw]">
              {TABS.map((t) => (
                <button key={t.id} type="button" onClick={(ev) => (setTab(t.id), audio.sfx('hover'), ev.currentTarget.blur())} className="border px-[0.7cqw] py-[0.3cqh] font-hud text-[0.68cqw] font-bold uppercase tracking-[0.14em] text-white" style={{ borderColor: tab === t.id ? accent : 'rgb(255 255 255 / 0.2)', background: tab === t.id ? `${accent}22` : 'transparent' }}>
                  {t.label}
                </button>
              ))}
            </div>
            <div className="mt-[1cqh] min-h-[22cqh] space-y-[0.6cqh]">
              {tab === 'characters' && e.characters.map((c) => <p key={c} className="font-body text-[0.92cqw] leading-snug text-white/85">· {c}</p>)}
              {tab === 'events' && e.events.map((c) => <p key={c} className="font-body text-[0.92cqw] leading-snug text-white/85">· {c}</p>)}
              {tab === 'links' &&
                (e.links.length ? (
                  e.links.map((l) => (
                    <div key={l.to} className="border-l-[0.2cqw] pl-[0.7cqw]" style={{ borderColor: LINK_LABEL[l.status].color }}>
                      <p className="font-mono text-[0.55cqw] uppercase tracking-[0.15em]" style={{ color: LINK_LABEL[l.status].color }}>
                        {LINK_LABEL[l.status].label} · {entries.find((x) => x.id === l.to)?.label}
                      </p>
                      <p className="font-body text-[0.9cqw] leading-snug text-white/85">{l.label}</p>
                    </div>
                  ))
                ) : (
                  <p className="font-body text-[0.9cqw] text-white/60">Ninguna conexión confirmada con las otras realidades del archivo.</p>
                ))}
            </div>
            {e.note && <p className="mt-[0.8cqh] font-body text-[0.82cqw] italic leading-snug text-[#FFD8A0]">{e.note}</p>}
            <Source kind={e.src} className="mt-[0.6cqh]" />
          </div>
        ) : (
          <p className="mt-[1.4cqh] font-body text-[1cqw] text-white/60">Toca una realidad del mapa para abrir su ficha.</p>
        )}
      </div>
    </div>
  )
}
