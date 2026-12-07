import { useState } from 'react'
import { audio } from '../../../engine/audio'
import { Corners } from '../../../scenes/kit/Kit'
import { BOARD_LINKS, BOARD_NODES, type BoardLink, type BoardNode, LINK_STYLE } from './connections'
import { CHAPTER_TITLE, chapterTag } from './rosterView'

/* ═══════════════════════════════════════════════════════════════
   DoomsdayConnectionBoard · tablero de investigación.
   Al tocar un nodo se resaltan sus líneas y se muestra su fuente.
   Línea continua = confirmada · discontinua = posible / paralelismo
   · sin línea = acontecimiento independiente (relación desconocida).
   `reveal` (0–3) permite construirlo por pasos: nodos → continuas
   → discontinuas.
   ═══════════════════════════════════════════════════════════════ */

export function DoomsdayConnectionBoard({ nodes = BOARD_NODES, links = BOARD_LINKS, reveal = 3, onOpen, className = '' }: { nodes?: BoardNode[]; links?: BoardLink[]; reveal?: number; onOpen?: (id: string) => void; className?: string }) {
  const [sel, setSel] = useState<string | null>(null)
  const byId = Object.fromEntries(nodes.map((n) => [n.id, n]))
  const current = sel ? byId[sel] : null
  const mine = sel ? links.filter((l) => l.a === sel || l.b === sel) : []
  const visible = links.filter((l) => (l.kind === 'confirmed' ? reveal >= 2 : reveal >= 3))
  const isolated = sel !== null && mine.length === 0

  return (
    <div className={`grid grid-cols-[1fr_26cqw] gap-[1.2cqw] ${className}`}>
      <div className="relative border border-white/10 bg-[radial-gradient(circle_at_50%_50%,rgb(47_191_106/0.08),rgb(0_0_0/0.6)_70%)]">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
          {visible.map((l) => {
            const a = byId[l.a]
            const b = byId[l.b]
            if (!a || !b) return null
            const on = sel === null || l.a === sel || l.b === sel
            const st = LINK_STYLE[l.kind]
            return (
              <line
                key={`${l.a}-${l.b}`}
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                stroke={st.color}
                strokeOpacity={on ? 0.85 : 0.12}
                strokeWidth={on && sel ? 0.55 : 0.35}
                strokeDasharray={st.dash}
                vectorEffect="non-scaling-stroke"
                style={{ strokeWidth: on && sel ? 2.6 : 1.4 }}
              />
            )
          })}
        </svg>
        {reveal >= 1 &&
          nodes.map((n) => {
            const linked = sel === null || sel === n.id || mine.some((l) => l.a === n.id || l.b === n.id)
            return (
              <button
                key={n.id}
                type="button"
                onClick={(ev) => {
                  setSel(n.id === sel ? null : n.id)
                  onOpen?.(n.id)
                  audio.sfx('select')
                  ev.currentTarget.blur()
                }}
                className="absolute -translate-x-1/2 -translate-y-1/2 border px-[0.6cqw] py-[0.45cqh] text-center transition-opacity"
                style={{ left: `${n.x}%`, top: `${n.y}%`, borderColor: n.color, background: sel === n.id ? `${n.color}33` : 'rgb(4 8 6 / 0.88)', opacity: linked ? 1 : 0.3, boxShadow: sel === n.id ? `0 0 1.2cqw ${n.color}88` : undefined }}
              >
                <span className="block whitespace-nowrap font-hud text-[0.66cqw] font-bold uppercase tracking-[0.08em] text-white">{n.label}</span>
                <span className="block font-mono text-[0.48cqw] uppercase tracking-[0.12em]" style={{ color: n.color }}>
                  {chapterTag(n.chapter)}
                </span>
              </button>
            )
          })}
        <p className="absolute bottom-[0.6cqh] left-[0.8cqw] font-mono text-[0.5cqw] uppercase tracking-[0.14em] text-white/40">Disposición conceptual · no es una cronología</p>
        <Corners size="0.7cqw" className="border-white/25" />
      </div>

      <div className="flex flex-col gap-[1cqh]">
        <div className="space-y-[0.5cqh] border border-white/10 bg-black/60 px-[0.9cqw] py-[0.8cqh]">
          {(['confirmed', 'possible'] as const).map((k) => (
            <p key={k} className="flex items-center gap-[0.6cqw] font-body text-[0.72cqw] text-white/80">
              <svg viewBox="0 0 30 4" className="h-[0.6cqh] w-[2.4cqw] shrink-0" aria-hidden>
                <line x1="0" y1="2" x2="30" y2="2" stroke={LINK_STYLE[k].color} strokeWidth="3" strokeDasharray={k === 'possible' ? '4 3' : undefined} />
              </svg>
              {LINK_STYLE[k].label}
            </p>
          ))}
          <p className="flex items-center gap-[0.6cqw] font-body text-[0.72cqw] text-white/80">
            <span className="block w-[2.4cqw] shrink-0 text-center text-white/40">·</span>Sin línea · acontecimiento independiente: relación desconocida
          </p>
        </div>
        {current ? (
          <div className="relative flex-1 overflow-y-auto border bg-black/70 px-[1cqw] py-[1cqh]" style={{ borderColor: `${current.color}66` }}>
            <p className="font-display text-[1.3cqw] uppercase leading-none" style={{ color: current.color }}>
              {current.label}
            </p>
            <p className="mt-[0.4cqh] font-mono text-[0.55cqw] uppercase tracking-[0.12em] text-white/50">
              {chapterTag(current.chapter)} · {CHAPTER_TITLE(current.chapter)}
            </p>
            <p className="mt-[1cqh] font-body text-[0.86cqw] leading-snug text-white/88">{current.text}</p>
            <p className="mt-[0.6cqh] font-body text-[0.72cqw] italic text-white/55">Fuente: {current.source}</p>
            <div className="mt-[1.2cqh] space-y-[0.7cqh]">
              {mine
                .filter((l) => visible.includes(l))
                .map((l) => {
                  const other = byId[l.a === current.id ? l.b : l.a]
                  return (
                    <p key={`${l.a}-${l.b}`} className="border-l-[0.2cqw] pl-[0.6cqw] font-body text-[0.76cqw] leading-snug text-white/80" style={{ borderColor: LINK_STYLE[l.kind].color, borderStyle: l.kind === 'possible' ? 'dashed' : 'solid' }}>
                      <b className="font-hud uppercase tracking-[0.06em] text-white">{other.label}:</b> {l.text}
                    </p>
                  )
                })}
              {isolated && <p className="font-body text-[0.78cqw] leading-snug text-[#BFD4FF]">Sin conexiones establecidas: se presenta como un acontecimiento independiente. No sabemos si está relacionado con Doomsday.</p>}
            </div>
            <Corners size="0.6cqw" className="border-white/25" />
          </div>
        ) : (
          <div className="grid flex-1 place-items-center border border-dashed border-white/15 bg-black/40 px-[1cqw] text-center">
            <p className="font-body text-[0.9cqw] text-white/55">Toca un nodo para ver sus conexiones y su fuente.</p>
          </div>
        )}
      </div>
    </div>
  )
}
