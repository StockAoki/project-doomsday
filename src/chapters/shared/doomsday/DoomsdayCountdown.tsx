import { useEffect, useState } from 'react'
import { audio } from '../../../engine/audio'
import { useStore } from '../../../lib/createStore'
import { Corners } from '../../../scenes/kit/Kit'
import { countdownCfg, CR_SOURCE, formatTarget, remaining, resetCountdown, setCountdown, targetMs, US_DATE_LABEL } from './countdown'
import { posRel } from './posRel'

/* ═══════════════════════════════════════════════════════════════
   DoomsdayCountdown · cuenta regresiva configurable.
   Se recalcula cada segundo con fechas absolutas (no es un contador
   fijo) y nunca muestra valores negativos.
   ═══════════════════════════════════════════════════════════════ */

const pad = (n: number) => String(n).padStart(2, '0')

export function DoomsdayCountdown({ className = '', accent = '#2FBF6A', config = true }: { className?: string; accent?: string; config?: boolean }) {
  const cfg = useStore(countdownCfg)
  const [now, setNow] = useState(() => Date.now())
  const [editing, setEditing] = useState(false)
  const [date, setDate] = useState(cfg.date)
  const [time, setTime] = useState(cfg.time ?? '')
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(id)
  }, [])
  const r = remaining(targetMs(cfg), now)
  const cells: [number, string][] = [
    [r.days, r.days === 1 ? 'día' : 'días'],
    [r.hours, 'horas'],
    [r.minutes, 'minutos'],
    [r.seconds, 'segundos'],
  ]

  return (
    <div className={`${posRel(className)} flex flex-col items-center ${className}`}>
      {r.done ? (
        <div className="text-center">
          <p className="font-display text-[4.2cqw] uppercase leading-none text-white" style={{ textShadow: `0 0 2cqw ${accent}` }}>
            El día ha llegado.
          </p>
          <p className="mt-[2cqh] font-display text-[3cqw] uppercase leading-none" style={{ color: accent }}>
            Estamos listos para Doomsday.
          </p>
        </div>
      ) : (
        <div className="flex gap-[1.4cqw]">
          {cells.map(([v, l]) => (
            <div key={l} className="relative w-[11cqw] border bg-black/70 py-[2cqh] text-center" style={{ borderColor: `${accent}66`, boxShadow: `inset 0 0 2cqw ${accent}22` }}>
              <p className="font-display text-[5cqw] leading-none text-white tabular-nums">{l === 'días' || l === 'día' ? v : pad(v)}</p>
              <p className="mt-[1cqh] font-hud text-[0.8cqw] font-bold uppercase tracking-[0.3em]" style={{ color: accent }}>
                {l}
              </p>
              <Corners size="0.6cqw" className="border-white/30" />
            </div>
          ))}
        </div>
      )}
      <p className="mt-[2.4cqh] font-hud text-[1cqw] font-bold uppercase tracking-[0.2em] text-white">{formatTarget(cfg)}</p>
      <p className="mt-[0.6cqh] font-body text-[0.8cqw] text-white/55">Estreno en Costa Rica · {CR_SOURCE}</p>
      <p className="mt-[0.2cqh] font-body text-[0.8cqw] text-white/45">Estreno en {US_DATE_LABEL}</p>

      {config && (
        <div className="mt-[2cqh] flex flex-col items-center gap-[1cqh]">
          {!editing ? (
            <button
              type="button"
              onClick={(e) => {
                setDate(cfg.date)
                setTime(cfg.time ?? '')
                setEditing(true)
                e.currentTarget.blur()
              }}
              className="border border-white/35 px-[1cqw] py-[0.5cqh] font-hud text-[0.72cqw] font-bold uppercase tracking-[0.2em] text-white/80 hover:text-white"
            >
              Configurar nuestra función
            </button>
          ) : (
            <div className="flex items-end gap-[1cqw] border border-white/15 bg-black/70 px-[1.2cqw] py-[1cqh]">
              <label className="flex flex-col gap-[0.4cqh] font-mono text-[0.6cqw] uppercase tracking-[0.14em] text-white/55">
                Fecha
                <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="border border-white/25 bg-black px-[0.5cqw] py-[0.3cqh] font-hud text-[0.9cqw] text-white [color-scheme:dark]" />
              </label>
              <label className="flex flex-col gap-[0.4cqh] font-mono text-[0.6cqw] uppercase tracking-[0.14em] text-white/55">
                Hora (opcional)
                <input type="time" value={time} onChange={(e) => setTime(e.target.value)} className="border border-white/25 bg-black px-[0.5cqw] py-[0.3cqh] font-hud text-[0.9cqw] text-white [color-scheme:dark]" />
              </label>
              <button
                type="button"
                onClick={(e) => {
                  setCountdown(date, time || null)
                  setEditing(false)
                  audio.sfx('select')
                  e.currentTarget.blur()
                }}
                className="border-2 px-[1cqw] py-[0.4cqh] font-hud text-[0.72cqw] font-bold uppercase tracking-[0.2em] text-white"
                style={{ borderColor: accent }}
              >
                Guardar
              </button>
              <button
                type="button"
                onClick={(e) => {
                  resetCountdown()
                  setEditing(false)
                  e.currentTarget.blur()
                }}
                className="font-hud text-[0.66cqw] font-bold uppercase tracking-[0.2em] text-white/50 underline"
              >
                Restablecer
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
