import { gsap } from 'gsap'
import { useEffect, useState } from 'react'
import { audio } from '../../../engine/audio'
import { Source } from '../tva/TvaKit'
import { createIncursionCtl, PHASES, phaseOf, stabilityOf } from './incursion'
import { IncursionView } from './IncursionView'
import { MV } from './mvTheme'

/* ═══════════════════════════════════════════════════════════════
   Simulador de incursiones (SIMULACIÓN EDUCATIVA, reutilizable en
   el capítulo de Secret Wars). Control de proximidad, indicador
   ficticio de estabilidad, deterioro de la frontera, fase de
   colisión y reinicio. Cada fase muestra una explicación.
   ═══════════════════════════════════════════════════════════════ */

export interface IncursionSimulatorProps {
  nameA?: string
  nameB?: string
  colorA?: string
  colorB?: string
  /** Se llama cuando la simulación alcanza la colisión. */
  onCollision?: () => void
  className?: string
}

export function IncursionSimulator({ nameA = 'Realidad A', nameB = 'Realidad B', colorA = '#3D8BFF', colorB = '#9B5CFF', onCollision, className = '' }: IncursionSimulatorProps) {
  const [ctl] = useState(() => createIncursionCtl({ colorA, colorB, intensity: 0.7 }))
  const [prox, setProx] = useState(0.1)
  const [collapse, setCollapse] = useState(0)
  const [running, setRunning] = useState(false)
  const phase = collapse > 0.5 ? PHASES[PHASES.length - 1] : phaseOf(prox)
  const stab = stabilityOf(prox, collapse)

  useEffect(() => {
    const tw = gsap.to(ctl, { proximity: prox, duration: 0.7, ease: 'power2.out' })
    return () => {
      tw.kill()
    }
  }, [prox, ctl])

  const setP = (v: number) => {
    if (running) return
    setProx(v)
    if (collapse) {
      setCollapse(0)
      gsap.to(ctl, { collapse: 0, duration: 0.6 })
    }
  }

  const collide = () => {
    if (running) return
    setRunning(true)
    audio.sfx('alarm')
    const o = { p: prox }
    gsap
      .timeline({ onComplete: () => setRunning(false) })
      .to(o, { p: 1, duration: 2.4, ease: 'power1.in', onUpdate: () => setProx(o.p) })
      .add(() => {
        audio.sfx('impact')
        onCollision?.()
      })
      .to(ctl, { collapse: 1, duration: 3, ease: 'power2.out', onUpdate: () => setCollapse(ctl.collapse) })
  }

  const reset = () => {
    gsap.killTweensOf(ctl)
    setRunning(false)
    setCollapse(0)
    gsap.set(ctl, { collapse: 0 })
    setProx(0.1)
    audio.sfx('select')
  }

  return (
    <div className={`${/\b(absolute|fixed)\b/.test(className) ? '' : 'relative'} ${className}`}>
      <IncursionView ctl={ctl} className="absolute inset-0" />
      <div className="pointer-events-none absolute left-[1.4cqw] right-[1.4cqw] top-[1.4cqh] flex items-start justify-between font-mono text-[0.75cqw] uppercase tracking-[0.2em]">
        <span style={{ color: colorA }}>◀ {nameA}</span>
        <Source kind="sim" />
        <span style={{ color: colorB }}>{nameB} ▶</span>
      </div>
      <div className="absolute bottom-[1.4cqh] left-[1.4cqw] right-[1.4cqw] grid grid-cols-[1fr_15cqw] gap-[1.4cqw]">
        <div className="border border-white/15 bg-black/70 px-[1.2cqw] py-[1.1cqh]">
          <div className="flex gap-[0.4cqw]">
            {PHASES.map((p) => {
              const on = p.id === phase.id
              return (
                <button
                  key={p.id}
                  type="button"
                  disabled={running}
                  onClick={(e) => (setP(p.id === 'collision' ? 0.97 : p.from + 0.05), audio.sfx('select'), e.currentTarget.blur())}
                  className="flex-1 border-t-[0.25cqw] px-[0.4cqw] pt-[0.5cqh] text-left font-mono text-[0.58cqw] uppercase leading-tight tracking-[0.1em]"
                  style={{ borderColor: on ? p.color : 'rgb(255 255 255 / 0.15)', color: on ? p.color : 'rgb(255 255 255 / 0.45)' }}
                >
                  {p.title}
                </button>
              )
            })}
          </div>
          <p className="mt-[1cqh] min-h-[5cqh] font-body text-[1cqw] leading-snug text-white/90">
            <b style={{ color: phase.color }}>{phase.title}: </b>
            {phase.text}
          </p>
          <div className="mt-[0.8cqh] flex items-center gap-[1cqw]">
            <span className="font-mono text-[0.6cqw] uppercase tracking-[0.2em] text-white/50">Proximidad</span>
            <input type="range" min={0} max={100} value={Math.round(prox * 100)} disabled={running} onChange={(e) => setP(Number(e.target.value) / 100)} className="flex-1 accent-[#9B5CFF]" aria-label="Proximidad entre realidades" />
            <span className="w-[3cqw] text-right font-mono text-[0.8cqw] text-white/80">{Math.round(prox * 100)}%</span>
          </div>
        </div>
        <div className="border border-white/15 bg-black/70 px-[1cqw] py-[1.1cqh]">
          <p className="font-mono text-[0.58cqw] uppercase tracking-[0.2em] text-white/50">Estabilidad (ficticia)</p>
          <p className="font-mono text-[2.2cqw] leading-none tabular-nums" style={{ color: stab > 60 ? '#34D399' : stab > 30 ? MV.gold : MV.danger }}>
            {stab}
          </p>
          <div className="mt-[0.6cqh] h-[0.8cqh] bg-white/10">
            <div className="h-full transition-[width] duration-500" style={{ width: `${stab}%`, background: stab > 60 ? '#34D399' : stab > 30 ? MV.gold : MV.danger }} />
          </div>
          <p className="mt-[0.8cqh] font-mono text-[0.55cqw] uppercase tracking-[0.2em] text-white/50">Frontera dimensional</p>
          <div className="mt-[0.3cqh] h-[0.8cqh] bg-white/10">
            <div className="h-full transition-[width] duration-500" style={{ width: `${Math.max(0, 100 - Math.max(0, (prox - 0.4) * 166) - collapse * 100)}%`, background: MV.violet }} />
          </div>
          <div className="mt-[1cqh] grid grid-cols-2 gap-[0.4cqw]">
            <button type="button" disabled={running || collapse > 0} onClick={(e) => (collide(), e.currentTarget.blur())} className="border border-[#E5482E] py-[0.6cqh] font-mono text-[0.6cqw] uppercase tracking-[0.1em] text-[#FFB49A] hover:bg-[#E5482E]/20 disabled:opacity-30">
              Colisión
            </button>
            <button type="button" onClick={(e) => (reset(), e.currentTarget.blur())} className="border border-white/30 py-[0.6cqh] font-mono text-[0.6cqw] uppercase tracking-[0.1em] text-white/75 hover:bg-white/10">
              Reiniciar
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
