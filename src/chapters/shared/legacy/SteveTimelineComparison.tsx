import { useState } from 'react'
import { audio } from '../../../engine/audio'
import { Corners } from '../../../scenes/kit/Kit'
import { OriginTag } from '../doom/OriginTag'
import { ORIGIN_TAG } from '../doom/originTags'
import { INTERPRETATIONS, type Interpretation, STEVE_VERSIONS, type SteveVersion, TIMELINE_RULES } from './steveTimelines'

/* ═══════════════════════════════════════════════════════════════
   SteveTimelineComparison (reutilizable) · Capítulo 18.
   Alterna entre dos interpretaciones públicas del final de Steve en
   Endgame (A: directores · B: guionistas). Cada una dibuja sus
   carriles (línea principal / rama) con acontecimientos que se
   pueden inspeccionar, las versiones de Steve implicadas y una
   tabla que la compara con las reglas de Endgame y de Loki.
   Nunca muestra las dos como hechos simultáneamente confirmados:
   solo una interpretación está activa a la vez y lleva su fuente.
   Props: interpretations, onInterp, onEvent, className.
   ═══════════════════════════════════════════════════════════════ */

const LANE_LABEL = { main: 'Línea temporal principal', branch: 'Realidad ramificada' }

function SteveDot({ v, size = '1.1cqw' }: { v: SteveVersion; size?: string }) {
  const s = STEVE_VERSIONS[v]
  return <span className="inline-block shrink-0 rounded-full border-2" style={{ width: size, height: size, borderColor: s.color, background: `${s.color}55`, boxShadow: `0 0 0.5cqw ${s.color}` }} />
}

function Lanes({ it, sel, onSel }: { it: Interpretation; sel: string | null; onSel: (id: string) => void }) {
  const accent = ORIGIN_TAG[it.src].color
  const laneY = (l: string) => (it.lanes.length === 1 ? 50 : l === 'main' ? 32 : 74)
  return (
    <div className="relative h-full w-full">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
        {it.lanes.map((l) => (
          <line key={l} x1="4" x2="98" y1={laneY(l)} y2={laneY(l)} stroke={l === 'main' ? '#E8EEF8' : '#E3B866'} strokeOpacity="0.55" strokeWidth={l === 'main' ? 0.9 : 0.7} strokeDasharray={l === 'branch' ? '1.6 1.2' : undefined} vectorEffect="non-scaling-stroke" />
        ))}
        {it.lanes.includes('branch') && <path d="M30 32 C 34 32, 32 74, 38 74" fill="none" stroke="#E3B866" strokeOpacity="0.7" strokeWidth="0.7" vectorEffect="non-scaling-stroke" strokeDasharray="1.6 1.2" />}
        {it.lanes.includes('branch') && <path d="M70 74 C 82 74, 84 40, 92 32" fill="none" stroke="#F2EBDC" strokeOpacity="0.35" strokeWidth="0.6" vectorEffect="non-scaling-stroke" strokeDasharray="0.6 1.4" />}
      </svg>
      {it.lanes.map((l) => (
        <span key={l} className="absolute left-[1%] -translate-y-[340%] font-mono text-[0.55cqw] uppercase tracking-[0.2em]" style={{ top: `${laneY(l)}%`, color: l === 'main' ? '#E8EEF8' : '#E3B866' }}>
          {LANE_LABEL[l]}
        </span>
      ))}
      {it.lanes.includes('branch') && (
        <span className="absolute left-[74%] top-[50%] font-mono text-[0.52cqw] uppercase tracking-[0.15em] text-white/45">¿cómo vuelve? · sin mostrar</span>
      )}
      {it.events.map((e) => {
        const on = sel === e.id
        return (
          <button key={e.id} type="button" onClick={(ev) => (onSel(e.id), ev.currentTarget.blur())} className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center" style={{ left: `${e.x}%`, top: `${laneY(e.lane)}%` }}>
            <span className="grid size-[2.4cqw] place-items-center rounded-full border-2 transition-transform" style={{ borderColor: on ? '#fff' : accent, background: on ? `${accent}66` : '#05070c', transform: on ? 'scale(1.18)' : undefined, boxShadow: on ? `0 0 1cqw ${accent}` : undefined }}>
              <span className="flex gap-[0.15cqw]">
                {e.versions.map((v) => (
                  <SteveDot key={v} v={v} size="0.7cqw" />
                ))}
              </span>
            </span>
            <span className="mt-[0.4cqh] whitespace-nowrap font-hud text-[0.66cqw] font-bold uppercase tracking-[0.1em]" style={{ color: on ? '#fff' : 'rgb(255 255 255 / 0.7)' }}>
              {e.when}
            </span>
            <span className="whitespace-nowrap font-body text-[0.7cqw] text-white/60">{e.title}</span>
          </button>
        )
      })}
    </div>
  )
}

export function SteveTimelineComparison({
  interpretations = INTERPRETATIONS,
  onInterp,
  onEvent,
  className = '',
}: {
  interpretations?: Interpretation[]
  onInterp?: (id: 'a' | 'b') => void
  onEvent?: (id: string) => void
  className?: string
}) {
  const [cur, setCur] = useState<'a' | 'b'>(interpretations[0].id)
  const [sel, setSel] = useState<string | null>(null)
  const it = interpretations.find((x) => x.id === cur)!
  const ev = it.events.find((e) => e.id === sel) ?? null
  const accent = ORIGIN_TAG[it.src].color

  const pick = (id: 'a' | 'b') => {
    setCur(id)
    setSel(null)
    onInterp?.(id)
    audio.sfx('whoosh')
  }
  const pickEvent = (id: string) => {
    setSel(id)
    onEvent?.(id)
    audio.sfx('select')
  }

  return (
    <div className={`${/\b(absolute|fixed)\b/.test(className) ? '' : 'relative'} flex flex-col gap-[1cqh] ${className}`}>
      {/* Conmutador: solo una interpretación activa */}
      <div className="flex items-stretch gap-[0.6cqw]">
        {interpretations.map((x) => {
          const on = x.id === cur
          const c = ORIGIN_TAG[x.src].color
          return (
            <button key={x.id} type="button" onClick={(e) => (pick(x.id), e.currentTarget.blur())} className="flex-1 border px-[1cqw] py-[0.7cqh] text-left transition-colors" style={{ borderColor: on ? c : 'rgb(255 255 255 / 0.15)', background: on ? `${c}1f` : 'rgb(0 0 0 / 0.5)' }}>
              <span className="flex items-center gap-[0.6cqw]">
                <span className="font-display text-[1.15cqw] uppercase leading-none" style={{ color: on ? '#fff' : 'rgb(255 255 255 / 0.6)' }}>
                  {x.name}
                </span>
              </span>
              <span className="mt-[0.4cqh] flex items-center gap-[0.6cqw]">
                <OriginTag kind={x.src} />
                <span className="font-body text-[0.72cqw] text-white/60">{x.who}</span>
              </span>
            </button>
          )
        })}
      </div>

      <div className="flex min-h-0 flex-1 gap-[1cqw]">
        {/* Carriles */}
        <div className="relative min-w-0 flex-[1.6] border bg-[#04060c]/85" style={{ borderColor: `${accent}55` }}>
          <div key={it.id} className="absolute inset-[3%_2%_10%_2%]">
            <Lanes it={it} sel={sel} onSel={pickEvent} />
          </div>
          <div className="absolute inset-x-[2%] bottom-[2%] flex flex-wrap items-center gap-x-[1cqw] gap-y-[0.3cqh]">
            {(Object.keys(STEVE_VERSIONS) as SteveVersion[]).map((v) => (
              <span key={v} className="flex items-center gap-[0.3cqw] font-body text-[0.68cqw] text-white/65">
                <SteveDot v={v} size="0.7cqw" />
                {STEVE_VERSIONS[v].label}
              </span>
            ))}
            <span className="ml-auto font-mono text-[0.52cqw] uppercase tracking-[0.15em] text-white/40">Esquema conceptual · posiciones sin escala</span>
          </div>
          <Corners size="0.7cqw" className="border-white/30" />
        </div>
        {/* Ficha */}
        <div className="flex min-w-0 flex-1 flex-col border bg-black/60 px-[1cqw] py-[0.9cqh]" style={{ borderColor: `${accent}55` }}>
          {ev ? (
            <>
              <div className="flex items-center gap-[0.6cqw]">
                <span className="font-mono text-[0.62cqw] uppercase tracking-[0.25em] text-white/55">{ev.when}</span>
                <OriginTag kind={ev.src} short />
              </div>
              <p className="mt-[0.4cqh] font-display text-[1.5cqw] uppercase leading-none text-white">{ev.title}</p>
              <p className="mt-[0.8cqh] font-body text-[0.88cqw] leading-snug text-white/85">{ev.text}</p>
              <div className="mt-[1cqh] flex flex-col gap-[0.5cqh]">
                {ev.versions.map((v) => (
                  <span key={v} className="flex items-center gap-[0.5cqw] font-body text-[0.78cqw] text-white/75">
                    <SteveDot v={v} />
                    <b className="text-white">{STEVE_VERSIONS[v].label}:</b> {STEVE_VERSIONS[v].text}
                  </span>
                ))}
              </div>
            </>
          ) : (
            <>
              <p className="font-hud text-[0.72cqw] font-bold uppercase tracking-[0.2em]" style={{ color: accent }}>
                Lo que propone
              </p>
              <p className="mt-[0.6cqh] font-body text-[0.9cqw] leading-snug text-white/85">{it.summary}</p>
              <p className="mt-auto font-body text-[0.72cqw] leading-snug text-white/55">Fuente: {it.source}</p>
              <p className="mt-[0.6cqh] font-hud text-[0.68cqw] font-bold uppercase tracking-[0.15em] text-white/50">Toca un acontecimiento del esquema</p>
            </>
          )}
        </div>
      </div>

      {/* Reglas aprendidas */}
      <div className="flex items-center gap-[0.6cqw]">
        <span className="font-hud text-[0.7cqw] font-bold uppercase tracking-[0.2em] text-white/60">Comparación con las reglas de Endgame y Loki</span>
        <OriginTag kind="interp" />
      </div>
      <div className="-mt-[0.4cqh] grid grid-cols-3 gap-[0.6cqw]">
        {TIMELINE_RULES.map((r) => (
          <div key={r.id} className="border border-white/12 bg-black/55 px-[0.8cqw] py-[0.6cqh]">
            <p className="font-mono text-[0.55cqw] uppercase tracking-[0.15em] text-white/45">{r.from}</p>
            <p className="mt-[0.2cqh] font-body text-[0.74cqw] leading-snug text-white/80">{r.rule}</p>
            <p className="mt-[0.5cqh] border-l-2 pl-[0.5cqw] font-body text-[0.74cqw] leading-snug" style={{ borderColor: accent, color: '#fff' }}>
              <span className="font-hud font-bold uppercase" style={{ color: accent }}>
                {cur.toUpperCase()} ·{' '}
              </span>
              {cur === 'a' ? r.a : r.b}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}
