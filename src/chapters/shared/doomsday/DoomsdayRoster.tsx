import { useMemo, useState } from 'react'
import { audio } from '../../../engine/audio'
import { Corners } from '../../../scenes/kit/Kit'
import { Face } from '../../acto-3/c12/kit12'
import { CHAPTER_TITLE, chapterTag, universeKey, UNIVERSE_KEYS } from './rosterView'
import { ABILITY_LABEL, type Ability, GROUP_LABEL, ROSTER, type RosterEntry, type RosterGroup, type RosterStatus, STATUS_LABEL } from './rosterData'
import { posRel } from './posRel'

/* ═══════════════════════════════════════════════════════════════
   DoomsdayRoster · directorio de personajes (fuente única en
   rosterData.ts). Filtros por agrupación, universo conocido, tipo
   de habilidad y estado (confirmado · importante · sin confirmar).
   Con `group` muestra solo una agrupación y sin barra de filtros
   (escenas de equipos). Ficha: personaje, actor, agrupación,
   fuente, fecha, capítulo y situación narrativa conocida.
   ═══════════════════════════════════════════════════════════════ */

type Filter = { group: RosterGroup | null; universe: string | null; ability: Ability | null; status: RosterStatus | null }

export function RosterFace({ e, className = '', label = false }: { e: RosterEntry; className?: string; label?: boolean }) {
  return <Face p={{ id: e.portrait.file, name: e.name, mono: e.mono, color: e.color }} dir={e.portrait.dir} label={label} className={className} />
}

export function RosterDetail({ e, accent = '#2FBF6A', className = '' }: { e: RosterEntry; accent?: string; className?: string }) {
  const st = STATUS_LABEL[e.status]
  return (
    <div className={`${posRel(className)} border bg-black/75 ${className}`} style={{ borderColor: `${e.color}66` }}>
      <div className="flex gap-[1cqw] border-b px-[1cqw] py-[1cqh]" style={{ borderColor: `${e.color}33`, background: `linear-gradient(90deg, ${e.color}22, transparent)` }}>
        <RosterFace e={e} className="h-[13cqh] w-[7.6cqw] shrink-0" />
        <div className="min-w-0">
          <p className="font-display text-[1.45cqw] uppercase leading-none text-white">{e.name}</p>
          {e.actor && <p className="mt-[0.6cqh] font-hud text-[0.95cqw] font-bold uppercase tracking-[0.12em]" style={{ color: e.color }}>{e.actor}</p>}
          <p className="mt-[0.8cqh] inline-flex items-center gap-[0.4cqw] border px-[0.5cqw] py-[0.2cqh] font-mono text-[0.55cqw] uppercase tracking-[0.12em]" style={{ borderColor: `${st.color}88`, color: st.color }}>
            ◆ {st.label}
          </p>
          <p className="mt-[0.6cqh] font-mono text-[0.55cqw] uppercase tracking-[0.12em] text-white/55">{e.groups.map((g) => GROUP_LABEL[g]).join(' · ')}</p>
        </div>
      </div>
      <dl className="grid grid-cols-[7cqw_1fr] gap-x-[0.8cqw] gap-y-[0.7cqh] px-[1cqw] py-[1cqh] font-body text-[0.82cqw] leading-snug">
        <dt className="font-hud text-[0.66cqw] font-bold uppercase tracking-[0.14em] text-white/45">Situación</dt>
        <dd className="text-white/88">{e.situation}</dd>
        <dt className="font-hud text-[0.66cqw] font-bold uppercase tracking-[0.14em] text-white/45">Universo</dt>
        <dd className="text-white/80">{e.universe}</dd>
        <dt className="font-hud text-[0.66cqw] font-bold uppercase tracking-[0.14em] text-white/45">Habilidades</dt>
        <dd className="text-white/80">{e.abilities.map((a) => ABILITY_LABEL[a]).join(' · ')}</dd>
        <dt className="font-hud text-[0.66cqw] font-bold uppercase tracking-[0.14em] text-white/45">Fuente</dt>
        <dd className="text-white/70">{e.source}</dd>
        <dt className="font-hud text-[0.66cqw] font-bold uppercase tracking-[0.14em] text-white/45">Fecha</dt>
        <dd className="text-white/70">{e.date}</dd>
        <dt className="font-hud text-[0.66cqw] font-bold uppercase tracking-[0.14em] text-white/45">Capítulo</dt>
        <dd style={{ color: accent }}>
          {chapterTag(e.chapter)} · {CHAPTER_TITLE(e.chapter)}
        </dd>
      </dl>
      {e.note && <p className="mx-[1cqw] mb-[1cqh] border-l-[0.2cqw] border-[#F2B53A] bg-[#F2B53A]/10 px-[0.7cqw] py-[0.5cqh] font-body text-[0.74cqw] leading-snug text-white/80">{e.note}</p>}
      <Corners size="0.6cqw" className="border-white/25" />
    </div>
  )
}

function Chip({ on, label, color = '#C8D2E0', onClick }: { on: boolean; label: string; color?: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={(ev) => {
        onClick()
        audio.sfx('select')
        ev.currentTarget.blur()
      }}
      className="border px-[0.55cqw] py-[0.25cqh] font-hud text-[0.62cqw] font-bold uppercase tracking-[0.1em] transition-colors"
      style={{ borderColor: on ? color : 'rgb(255 255 255 / 0.15)', color: on ? '#050805' : 'rgb(255 255 255 / 0.7)', background: on ? color : 'rgb(0 0 0 / 0.5)' }}
    >
      {label}
    </button>
  )
}

export function DoomsdayRoster({
  entries = ROSTER,
  group,
  filters = true,
  initial = null,
  onOpen,
  accent = '#2FBF6A',
  className = '',
  cols = 6,
}: {
  entries?: RosterEntry[]
  group?: RosterGroup
  filters?: boolean
  initial?: string | null
  onOpen?: (id: string) => void
  accent?: string
  className?: string
  cols?: number
}) {
  const [f, setF] = useState<Filter>({ group: group ?? null, universe: null, ability: null, status: null })
  const [sel, setSel] = useState<string | null>(initial)
  const list = useMemo(
    () => entries.filter((e) => (!f.group || e.groups.includes(f.group)) && (!f.universe || universeKey(e) === f.universe) && (!f.ability || e.abilities.includes(f.ability)) && (!f.status || e.status === f.status)),
    [entries, f],
  )
  const current = entries.find((e) => e.id === sel) ?? null
  const toggle = <K extends keyof Filter>(k: K, v: Filter[K]) => setF((x) => ({ ...x, [k]: x[k] === v ? null : v }))
  const counts = { confirmed: entries.filter((e) => e.status === 'confirmed').length }

  return (
    <div className={`grid grid-cols-[1fr_30cqw] gap-[1.4cqw] ${className}`}>
      <div className="flex min-h-0 flex-col gap-[0.8cqh]">
        {filters && (
          <div className="space-y-[0.5cqh] border border-white/10 bg-black/55 px-[0.8cqw] py-[0.7cqh]">
            <Row label="Agrupación">
              {(Object.keys(GROUP_LABEL) as RosterGroup[]).map((g) => (
                <Chip key={g} on={f.group === g} label={GROUP_LABEL[g]} color={accent} onClick={() => toggle('group', g)} />
              ))}
            </Row>
            <Row label="Universo">
              {UNIVERSE_KEYS.map((u) => (
                <Chip key={u} on={f.universe === u} label={u} color="#7FC4FF" onClick={() => toggle('universe', u)} />
              ))}
            </Row>
            <Row label="Habilidad">
              {(Object.keys(ABILITY_LABEL) as Ability[]).map((a) => (
                <Chip key={a} on={f.ability === a} label={ABILITY_LABEL[a]} color="#F2B53A" onClick={() => toggle('ability', a)} />
              ))}
            </Row>
            <Row label="Estado">
              {(Object.keys(STATUS_LABEL) as RosterStatus[]).map((s) => (
                <Chip key={s} on={f.status === s} label={STATUS_LABEL[s].label} color={STATUS_LABEL[s].color} onClick={() => toggle('status', s)} />
              ))}
            </Row>
          </div>
        )}
        <div className="flex flex-wrap items-center justify-between gap-x-[1cqw] gap-y-[0.2cqh] font-mono text-[0.58cqw] uppercase tracking-[0.14em] text-white/50">
          <span>
            {list.length} {list.length === 1 ? 'registro' : 'registros'}{filters && ` · ${counts.confirmed} confirmados en total`}
          </span>
          <span>El reparto registrado no es necesariamente completo</span>
        </div>
        <div className="grid min-h-0 flex-1 content-start gap-[0.6cqw] overflow-y-auto pr-[0.3cqw]" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
          {list.map((e) => (
            <button
              key={e.id}
              type="button"
              onClick={(ev) => {
                setSel(e.id)
                onOpen?.(e.id)
                audio.sfx('select')
                ev.currentTarget.blur()
              }}
              className="group relative text-left"
              style={{ outline: sel === e.id ? `2px solid ${e.color}` : undefined, outlineOffset: '2px' }}
            >
              <RosterFace e={e} className="aspect-[3/4] w-full" />
              <span className="absolute inset-x-0 bottom-0 bg-black/80 px-[0.3cqw] py-[0.35cqh]">
                <span className="block truncate font-hud text-[0.62cqw] font-bold uppercase tracking-[0.06em] text-white">{e.name}</span>
                {e.actor && <span className="block truncate font-mono text-[0.5cqw] text-white/60">{e.actor}</span>}
              </span>
              <span className="absolute right-[0.3cqw] top-[0.3cqw] size-[0.6cqw] rounded-full" style={{ background: STATUS_LABEL[e.status].color, boxShadow: `0 0 0.4cqw ${STATUS_LABEL[e.status].color}` }} />
            </button>
          ))}
          {list.length === 0 && <p className="col-span-full py-[3cqh] text-center font-body text-[0.9cqw] text-white/55">Ningún registro con estos filtros.</p>}
        </div>
      </div>
      {current ? (
        <RosterDetail key={current.id} e={current} accent={accent} className="self-start" />
      ) : (
        <div className="relative grid place-items-center self-start border border-dashed border-white/15 bg-black/40 px-[1.4cqw] py-[6cqh] text-center">
          <p className="font-body text-[0.95cqw] text-white/60">Toca un expediente para consultarlo.</p>
        </div>
      )}
    </div>
  )
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-center gap-[0.35cqw]">
      <span className="w-[5.4cqw] font-mono text-[0.55cqw] uppercase tracking-[0.16em] text-white/45">{label}</span>
      {children}
    </div>
  )
}
