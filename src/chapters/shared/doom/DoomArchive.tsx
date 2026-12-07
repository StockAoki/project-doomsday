import { useState } from 'react'
import { audio } from '../../../engine/audio'
import { Corners } from '../../../scenes/kit/Kit'
import { DOOM_FILE, type DoomFileSection } from './doomFile'
import { DoomMask } from './DoomFigure'
import { OriginTag } from './OriginTag'
import { ORIGIN_TAG, type OriginKind } from './originTags'

/* ═══════════════════════════════════════════════════════════════
   DoomArchive (shared/doom) · expediente imperial reutilizable.
   · Conmutador CÓMICS / MCU siempre visible: la vista activa se
     marca con su color y su etiqueta en toda la ficha.
   · Las adaptaciones anteriores y las preguntas pendientes se
     muestran en ambas vistas con su propia etiqueta.
   · `onOpen(id)` registra las secciones consultadas.
   ═══════════════════════════════════════════════════════════════ */

type Mode = 'comic' | 'mcu'

function Block({ kind, items, empty }: { kind: OriginKind; items?: string[]; empty?: string }) {
  if (!items) return null
  const t = ORIGIN_TAG[kind]
  return (
    <div className="border-l-[0.22cqw] pl-[1cqw]" style={{ borderColor: t.color }}>
      <OriginTag kind={kind} />
      {items.length ? (
        <ul className="mt-[0.6cqh] space-y-[0.45cqh]">
          {items.map((s) => (
            <li key={s} className="font-body text-[0.98cqw] leading-snug text-white/90">
              {s}
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-[0.6cqh] font-body text-[0.95cqw] italic text-white/50">{empty}</p>
      )}
    </div>
  )
}

export function DoomArchive({ entries = DOOM_FILE, className = '', onOpen, onMode, accent = '#2FBF6A' }: { entries?: DoomFileSection[]; className?: string; onOpen?: (id: string) => void; onMode?: (m: Mode) => void; accent?: string }) {
  const [sel, setSel] = useState(entries[0].id)
  const [mode, setMode] = useState<Mode>('comic')
  const e = entries.find((x) => x.id === sel) ?? entries[0]
  const mc = ORIGIN_TAG[mode].color
  const main = mode === 'comic' ? e.comic : e.mcu
  return (
    <div className={`${/\b(absolute|fixed)\b/.test(className) ? '' : 'relative'} flex flex-col gap-[1.2cqh] ${className}`}>
      <div className="flex items-center gap-[1cqw]">
        <DoomMask className="h-[6cqh] w-[2.6cqw] shrink-0" />
        <p className="font-regal text-[1.3cqw] font-bold uppercase tracking-[0.2em] text-[#E8EEEA]">Expediente imperial · Victor von Doom</p>
        <div className="ml-auto flex border border-white/20">
          {(['comic', 'mcu'] as Mode[]).map((m) => {
            const on = m === mode
            const t = ORIGIN_TAG[m]
            return (
              <button
                key={m}
                type="button"
                onClick={(ev) => {
                  setMode(m)
                  onMode?.(m)
                  audio.sfx('select')
                  ev.currentTarget.blur()
                }}
                className="px-[1.2cqw] py-[0.7cqh] font-hud text-[0.85cqw] font-bold uppercase tracking-[0.18em] transition-colors"
                style={{ color: on ? '#04140A' : t.color, background: on ? t.color : 'rgb(0 0 0 / 0.55)' }}
              >
                {m === 'comic' ? 'Cómics' : 'MCU'}
              </button>
            )
          })}
        </div>
      </div>
      <div className="h-[0.4cqh] w-full" style={{ background: `linear-gradient(90deg, ${ORIGIN_TAG.comic.color} 50%, ${ORIGIN_TAG.mcu.color} 50%)`, opacity: 0.8 }} />
      <div className="flex min-h-0 flex-1 gap-[1.6cqw]">
        <div className="grid w-[24cqw] shrink-0 grid-cols-2 content-start gap-[0.4cqw]">
          {entries.map((x) => {
            const on = x.id === e.id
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
                className="border px-[0.6cqw] py-[0.5cqh] text-left font-hud text-[0.74cqw] font-bold uppercase leading-tight tracking-[0.08em] transition-colors"
                style={{ borderColor: on ? accent : 'rgb(255 255 255 / 0.16)', color: on ? '#fff' : 'rgb(255 255 255 / 0.72)', background: on ? `${accent}30` : 'rgb(0 0 0 / 0.5)' }}
              >
                {x.name}
              </button>
            )
          })}
        </div>
        <div key={`${e.id}-${mode}`} className="relative min-w-0 flex-1 space-y-[1.4cqh] overflow-hidden border bg-black/65 px-[1.6cqw] py-[1.6cqh]" style={{ borderColor: `${mc}77` }}>
          <div className="flex items-center justify-between border-b border-white/10 pb-[0.8cqh]">
            <p className="font-regal text-[1.5cqw] font-bold uppercase tracking-[0.08em] text-white">{e.name}</p>
            <p className="font-mono text-[0.6cqw] uppercase tracking-[0.25em]" style={{ color: mc }}>
              Vista: {ORIGIN_TAG[mode].label}
            </p>
          </div>
          {(e.comic || e.mcu) && <Block kind={mode} items={main ?? []} empty={mode === 'mcu' ? 'Sin información confirmada en el MCU.' : 'Esta sección no procede de los cómics.'} />}
          <Block kind="films" items={e.films} />
          {e.open && (
            <div className="border-l-[0.22cqw] border-dashed pl-[1cqw]" style={{ borderColor: ORIGIN_TAG.theory.color }}>
              <p className="font-mono text-[0.58cqw] font-bold uppercase tracking-[0.2em]" style={{ color: ORIGIN_TAG.theory.color }}>
                Sin confirmar · preguntas pendientes
              </p>
              <ul className="mt-[0.6cqh] space-y-[0.45cqh]">
                {e.open.map((s) => (
                  <li key={s} className="font-body text-[0.95cqw] leading-snug text-white/80">
                    ? {s}
                  </li>
                ))}
              </ul>
            </div>
          )}
          <Corners size="0.6cqw" className="border-white/30" />
        </div>
      </div>
    </div>
  )
}
