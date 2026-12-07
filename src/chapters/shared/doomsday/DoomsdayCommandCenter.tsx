import { useState } from 'react'
import { audio } from '../../../engine/audio'
import { Corners } from '../../../scenes/kit/Kit'
import { REALITY_ARCHIVE } from '../multiverse/realityData'
import { RealityArchive } from '../multiverse/RealityArchive'
import { DoomsdayRoster } from './DoomsdayRoster'
import { DoomsdayThreatArchive } from './DoomsdayThreatArchive'
import { Emblem } from './Emblem'
import type { EmblemId } from './emblems'
import { KEY_EVENTS, PENDING_MYSTERIES } from './events'
import { OfficialTrailerGallery } from './OfficialTrailerGallery'
import { byGroup, GROUP_LABEL, type RosterGroup } from './rosterData'
import { CHAPTER_TITLE, chapterTag } from './rosterView'
import { COMMAND_MODULES, type CommandModule } from './commandModules'

/* ═══════════════════════════════════════════════════════════════
   DoomsdayCommandCenter · centro de operaciones multiversal.
   Ocho módulos funcionales que REUTILIZAN los expedientes y
   archivos existentes (sin duplicar datos):
   Equipos · Personajes (DoomsdayRoster) · Universos (RealityArchive)
   · Amenazas · Acontecimientos · Avances oficiales
   (OfficialTrailerGallery) · Misterios · Evaluación final.
   ═══════════════════════════════════════════════════════════════ */


const TEAM_GROUPS: { g: RosterGroup; emblem: EmblemId }[] = [
  { g: 'avengers', emblem: 'avengers' },
  { g: 'newav', emblem: 'newav' },
  { g: 'wakanda', emblem: 'panther' },
  { g: 'talokan', emblem: 'talokan' },
  { g: 'xmen', emblem: 'xmen' },
  { g: 'ff', emblem: 'ff' },
  { g: 'tva', emblem: 'tva' },
  { g: 'doom', emblem: 'doom' },
]

export function DoomsdayCommandCenter({ initial = null, onModule, onEvaluate, className = '', accent = '#2FBF6A' }: { initial?: CommandModule | null; onModule?: (m: CommandModule) => void; onEvaluate?: () => void; className?: string; accent?: string }) {
  const [mod, setMod] = useState<CommandModule | null>(initial)
  const [team, setTeam] = useState<RosterGroup>('avengers')
  const open = (m: CommandModule) => {
    setMod(m)
    onModule?.(m)
    audio.sfx('scan')
  }

  return (
    <div className={`grid grid-cols-[15cqw_1fr] gap-[1.2cqw] ${className}`}>
      <nav className="flex flex-col gap-[0.6cqh]">
        {COMMAND_MODULES.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={(e) => {
              open(m.id)
              e.currentTarget.blur()
            }}
            className="group relative flex items-center gap-[0.7cqw] border bg-black/65 px-[0.8cqw] py-[1cqh] text-left"
            style={{ borderColor: mod === m.id ? accent : 'rgb(255 255 255 / 0.12)', background: mod === m.id ? `${accent}22` : undefined }}
          >
            <span className="font-mono text-[0.6cqw] tracking-[0.14em]" style={{ color: accent }}>
              {m.code}
            </span>
            <span className="font-hud text-[0.82cqw] font-bold uppercase tracking-[0.1em] text-white">{m.label}</span>
            <span className="ml-auto size-[0.5cqw] rounded-full" style={{ background: mod === m.id ? accent : 'rgb(255 255 255 / 0.25)', boxShadow: mod === m.id ? `0 0 0.5cqw ${accent}` : undefined }} />
          </button>
        ))}
      </nav>

      <div className="relative min-h-0 overflow-hidden border border-white/10 bg-black/55 p-[1cqw]">
        {mod === null && (
          <div className="grid h-full place-items-center text-center">
            <div>
              <p className="font-mono text-[0.7cqw] uppercase tracking-[0.4em]" style={{ color: accent }}>
                Sistemas en línea
              </p>
              <p className="mt-[1cqh] font-display text-[2cqw] uppercase text-white">Selecciona un módulo</p>
              <p className="mt-[0.8cqh] font-body text-[0.9cqw] text-white/55">Cada módulo abre los archivos reunidos durante los diecinueve capítulos.</p>
            </div>
          </div>
        )}
        {mod === 'teams' && (
          <div className="flex h-full flex-col gap-[1cqh]">
            <div className="flex flex-wrap gap-[0.5cqw]">
              {TEAM_GROUPS.map(({ g, emblem }) => (
                <button
                  key={g}
                  type="button"
                  onClick={(e) => {
                    setTeam(g)
                    audio.sfx('select')
                    e.currentTarget.blur()
                  }}
                  className="flex items-center gap-[0.4cqw] border px-[0.6cqw] py-[0.3cqh] font-hud text-[0.66cqw] font-bold uppercase tracking-[0.08em] text-white"
                  style={{ borderColor: team === g ? accent : 'rgb(255 255 255 / 0.15)', background: team === g ? `${accent}22` : 'rgb(0 0 0 / 0.5)' }}
                >
                  <Emblem id={emblem} className="size-[1.4cqw]" glow={false} />
                  {GROUP_LABEL[g]} · {byGroup(g).length}
                </button>
              ))}
            </div>
            <DoomsdayRoster key={team} group={team} filters={false} cols={5} accent={accent} className="min-h-0 flex-1" />
          </div>
        )}
        {mod === 'roster' && <DoomsdayRoster accent={accent} cols={5} className="h-full" />}
        {mod === 'universes' && <RealityArchive entries={REALITY_ARCHIVE} className="h-full" accent="#7EC8E8" />}
        {mod === 'threats' && <DoomsdayThreatArchive className="h-full" />}
        {mod === 'events' && (
          <div className="grid h-full grid-cols-2 content-start gap-[0.7cqw] overflow-y-auto">
            {KEY_EVENTS.map((e) => (
              <div key={e.id} className="relative border-l-[0.25cqw] bg-black/60 px-[0.8cqw] py-[0.7cqh]" style={{ borderColor: e.color }}>
                <p className="font-mono text-[0.52cqw] uppercase tracking-[0.14em] text-white/50">
                  {e.when} · {chapterTag(e.chapter)}
                  {e.encore ? ' · adelanto de Encore' : ''}
                </p>
                <p className="mt-[0.2cqh] font-hud text-[0.86cqw] font-bold uppercase text-white">{e.label}</p>
                <p className="mt-[0.3cqh] font-body text-[0.74cqw] leading-snug text-white/75">{e.text}</p>
              </div>
            ))}
          </div>
        )}
        {mod === 'trailers' && <OfficialTrailerGallery compact className="h-full" />}
        {mod === 'mysteries' && (
          <div className="grid h-full grid-cols-2 content-start gap-[0.7cqw] overflow-y-auto">
            {PENDING_MYSTERIES.map((m) => (
              <div key={m.id} className="relative border border-[#F2B53A]/30 bg-black/60 px-[0.9cqw] py-[0.8cqh]">
                <p className="font-hud text-[0.9cqw] font-bold uppercase text-[#F2B53A]">{m.q}</p>
                <p className="mt-[0.4cqh] font-body text-[0.78cqw] leading-snug text-white/80">Lo que se sabe: {m.known}</p>
                <p className="mt-[0.3cqh] font-body text-[0.64cqw] italic text-white/45">Fuente: {m.source}</p>
              </div>
            ))}
          </div>
        )}
        {mod === 'exam' && (
          <div className="grid h-full place-items-center text-center">
            <div>
              <p className="font-display text-[2.2cqw] uppercase text-white">Evaluación final</p>
              <p className="mx-auto mt-[1cqh] max-w-[40cqw] font-body text-[0.95cqw] text-white/70">Evaluación completa (25 preguntas), rápida (10) o repaso sin puntuación. Sin límite de tiempo: puedes dejarla y continuar después.</p>
              {onEvaluate && (
                <button
                  type="button"
                  onClick={(e) => {
                    onEvaluate()
                    e.currentTarget.blur()
                  }}
                  className="mt-[2cqh] border-2 px-[1.4cqw] py-[0.6cqh] font-hud text-[0.85cqw] font-bold uppercase tracking-[0.25em] text-white"
                  style={{ borderColor: accent }}
                >
                  Ir a la evaluación
                </button>
              )}
              <p className="mt-[1.4cqh] font-mono text-[0.58cqw] uppercase tracking-[0.14em] text-white/40">
                {chapterTag('c20')} · {CHAPTER_TITLE('c20')}
              </p>
            </div>
          </div>
        )}
        <Corners size="0.7cqw" className="border-white/25" />
      </div>
    </div>
  )
}
