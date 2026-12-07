import { useEffect, useRef, useState } from 'react'
import { audio } from '../../../engine/audio'
import { Gauge, Readout, Source } from '../tva/TvaKit'
import { TVA } from '../tva/tvaTheme'
import { alertOf, createLoomCtl, createSim, expand, generate, installMultiplier, loadOf, MAX_EXPANSIONS, sampleSim, setLoom, stepSim, type LoomSim } from './loomModel'
import { TemporalLoom } from './TemporalLoom'

/* ═══════════════════════════════════════════════════════════════
   Simulador del Telar Temporal (SIMULACIÓN EDUCATIVA, reutilizable).
   · Generar ramificaciones, ampliar la capacidad (limitado), consultar
     alertas, reiniciar.
   · Con `allowMultiplier` aparece el multiplicador de rendimiento:
     un salto enorme de capacidad… que el crecimiento vuelve a superar.
   Todos los números son parámetros ficticios.
   ═══════════════════════════════════════════════════════════════ */

const fmt = (n: number) => (n >= 1e6 ? `${(n / 1e6).toFixed(1)} M` : n >= 1e4 ? `${Math.round(n / 1e3)} k` : String(Math.round(n)))

function Chart({ data }: { data: { cap: number; br: number }[] }) {
  const max = Math.max(1, ...data.map((d) => Math.max(d.cap, d.br)))
  const pts = (k: 'cap' | 'br') => data.map((d, i) => `${(i / Math.max(1, data.length - 1)) * 300},${100 - (d[k] / max) * 92}`).join(' ')
  return (
    <svg viewBox="0 0 300 104" preserveAspectRatio="none" className="h-full w-full" aria-hidden>
      {[25, 50, 75].map((y) => (
        <line key={y} x1="0" x2="300" y1={y} y2={y} stroke="#5a3a1e" strokeWidth="0.6" />
      ))}
      <polyline points={pts('cap')} fill="none" stroke="#7FC8FF" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      <polyline points={pts('br')} fill="none" stroke={TVA.red} strokeWidth="2" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

export interface LoomSimulatorProps {
  allowMultiplier?: boolean
  className?: string
  /** Se llama la primera vez que el sistema se sobrecarga. */
  onOverload?: () => void
}

export function LoomSimulator({ allowMultiplier = false, className = '', onOverload }: LoomSimulatorProps) {
  const [ctl] = useState(() => createLoomCtl())
  const simRef = useRef<LoomSim>(createSim())
  const [view, setView] = useState(() => ({ ...createSim(), history: [{ cap: 100, br: 12 }] }))
  const [log, setLog] = useState<string[]>(['Telar en funcionamiento.'])
  const overRef = useRef(false)

  useEffect(() => {
    let last = performance.now()
    let acc = 0
    const id = window.setInterval(() => {
      const now = performance.now()
      const dt = Math.min(0.5, (now - last) / 1000)
      last = now
      const s = simRef.current
      stepSim(s, dt)
      acc += dt
      if (acc > 0.5) {
        acc = 0
        sampleSim(s)
      }
      const l = loadOf(s)
      setLoom(ctl, { load: l, threads: Math.min(160, 6 + Math.sqrt(s.branches) * 4) })
      if (l >= 1 && !overRef.current) {
        overRef.current = true
        audio.sfx('alarm')
        onOverload?.()
        setLog((x) => [...x.slice(-3), '⚠ Sobrecarga del Telar.'])
      }
      if (l < 1) overRef.current = false
      setView({ ...s, history: [...s.history] })
    }, 150)
    return () => window.clearInterval(id)
  }, [ctl, onOverload])

  const say = (t: string) => setLog((x) => [...x.slice(-3), t])
  const s = view
  const load = loadOf(s)
  const alert = alertOf(s)
  const btn = 'border border-[#FFB43A]/50 bg-[#1a0f04] px-[0.7cqw] py-[0.8cqh] text-left font-mono text-[0.66cqw] uppercase leading-tight tracking-[0.1em] text-[#FFD48A] hover:bg-[#3a2412] disabled:opacity-30'
  return (
    <div className={`${/\b(absolute|fixed)\b/.test(className) ? '' : 'relative'} grid grid-cols-[1fr_30cqw] gap-[1.4cqw] ${className}`}>
      <div className="relative overflow-hidden rounded-[0.8cqw] border border-[#5a3a1e] bg-black/40">
        <TemporalLoom ctl={ctl} className="absolute inset-0" />
        <div className="absolute left-[1cqw] top-[1cqh]">
          <Source kind="sim" />
        </div>
        {load >= 1 && <p className="absolute inset-x-0 bottom-[1.4cqh] animate-pulse text-center font-mono text-[0.9cqw] uppercase tracking-[0.25em] text-[#FFB49A]">⚠ Sobrecarga del Telar</p>}
      </div>
      <div className="flex flex-col gap-[0.8cqh]">
        <div className="grid grid-cols-3 gap-[0.4cqw]">
          <Readout label="Ramificaciones" value={fmt(s.branches)} color={TVA.red} />
          <Readout label="Capacidad" value={fmt(s.capacity)} color="#7FC8FF" />
          <Readout label="Carga" value={`${Math.round(load * 100)}%`} color={load >= 1 ? TVA.red : TVA.glow} />
        </div>
        <div className="grid grid-cols-[8cqw_1fr] gap-[0.6cqw]">
          <Gauge value={Math.min(1, load)} threshold={0.75} label="CARGA DEL TELAR" className="h-[11cqh]" />
          <div className="grid grid-cols-2 gap-[0.4cqw]">
            <button type="button" className={btn} onClick={(e) => (generate(simRef.current, 25), audio.sfx('whoosh'), say('Nuevas ramificaciones generadas.'), e.currentTarget.blur())}>
              ✚ Generar ramificaciones
            </button>
            <button
              type="button"
              className={btn}
              disabled={s.expansions >= MAX_EXPANSIONS}
              onClick={(e) => {
                const ok = expand(simRef.current)
                audio.sfx(ok ? 'unlock' : 'wrong')
                say(ok ? `Capacidad ampliada (${simRef.current.expansions}/${MAX_EXPANSIONS}).` : 'Límite físico de la máquina alcanzado.')
                e.currentTarget.blur()
              }}
            >
              ⇧ Ampliar capacidad ({MAX_EXPANSIONS - s.expansions})
            </button>
            {allowMultiplier && (
              <button type="button" className={`${btn} col-span-2 border-[#5BE38A]/60 text-[#B8F5C8]`} disabled={s.multiplier} onClick={(e) => (installMultiplier(simRef.current), audio.sfx('reveal'), say('Multiplicador instalado: capacidad × 25.'), e.currentTarget.blur())}>
                ◆ Instalar multiplicador de rendimiento
              </button>
            )}
            <button
              type="button"
              className={`${btn} col-span-2 text-white/70`}
              onClick={(e) => {
                simRef.current = createSim()
                overRef.current = false
                setLog(['Simulación reiniciada.'])
                audio.sfx('select')
                e.currentTarget.blur()
              }}
            >
              ↺ Reiniciar simulación
            </button>
          </div>
        </div>
        <div className="h-[13cqh] border border-[#5a3a1e] bg-[#120a04]/90 p-[0.5cqw]">
          <div className="flex justify-between font-mono text-[0.55cqw] uppercase tracking-[0.2em]">
            <span className="text-[#7FC8FF]">— Capacidad</span>
            <span className="text-[#FF9A7A]">— Ramificaciones</span>
          </div>
          <div className="h-[10cqh]">
            <Chart data={s.history} />
          </div>
        </div>
        <div className="border-l-[0.25cqw] bg-black/70 px-[0.9cqw] py-[0.8cqh]" style={{ borderColor: alert.level === 'danger' ? TVA.red : alert.level === 'warn' ? TVA.amber : TVA.stable }}>
          <p className="font-mono text-[0.62cqw] uppercase tracking-[0.2em]" style={{ color: alert.level === 'danger' ? '#FFB49A' : alert.level === 'warn' ? TVA.glow : TVA.stable }}>
            Alerta · {alert.text}
          </p>
          <ul className="mt-[0.4cqh] space-y-[0.2cqh] font-mono text-[0.6cqw] text-[#FFE6C0]/70">
            {log.map((l, i) => (
              <li key={`${i}-${l}`}>{l}</li>
            ))}
          </ul>
        </div>
        <p className="font-body text-[0.78cqw] italic text-white/45">Todos los números son parámetros ficticios de la simulación, no datos de Marvel.</p>
      </div>
    </div>
  )
}
