import { useEffect, useRef, useState } from 'react'
import { audio } from '../../../engine/audio'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { useCanvasLoop } from '../../acto-1/c03/canvasLoop'
import { MOM_REALMS, type Realm } from './realms'

/* ═══════════════════════════════════════════════════════════════
   Viaje a través de realidades (Canvas 2D, reutilizable).
   Cada realidad tiene su propio estilo de dibujo; se avanza con
   una velocidad que controla el presentador (0 = parado). Los
   cambios son fundidos suaves, sin zooms rápidos ni destellos.
   Recreación ORIGINAL inspirada en la secuencia de la película.
   ═══════════════════════════════════════════════════════════════ */

/** Viaje controlado manualmente. `onRealm` se llama al cambiar de realidad. */
export function RealityTravel({ realms = MOM_REALMS, className = '', onRealm }: { realms?: Realm[]; className?: string; onRealm?: (i: number) => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [speed, setSpeed] = useState(prefersReducedMotion() ? 0.08 : 0.15)
  const [idx, setIdx] = useState(0)
  const st = useRef({ pos: 0, last: 0 })
  const speedRef = useRef(speed)
  useEffect(() => {
    speedRef.current = speed
  }, [speed])
  useCanvasLoop(canvasRef, (ctx, w, h, dt, time) => {
    const s = st.current
    const end = realms.length - 1
    s.pos = Math.min(end, s.pos + dt * speedRef.current)
    const i = Math.floor(s.pos)
    const f = s.pos - i
    if (i !== s.last) {
      s.last = i
      setIdx(i)
      onRealm?.(i)
    }
    ctx.globalAlpha = 1
    realms[i].draw(ctx, w, h, time)
    const blend = i < end ? Math.max(0, (f - 0.75) / 0.25) : 0
    if (blend > 0) {
      ctx.save()
      ctx.globalAlpha = blend
      // Transición circular: la siguiente realidad crece desde el centro.
      ctx.beginPath()
      ctx.arc(w / 2, h / 2, blend * Math.hypot(w, h) * 0.6, 0, Math.PI * 2)
      ctx.clip()
      realms[i + 1].draw(ctx, w, h, time)
      ctx.restore()
      ctx.strokeStyle = `rgba(90,200,255,${(1 - blend) * 0.8})`
      ctx.lineWidth = 4
      ctx.beginPath()
      ctx.arc(w / 2, h / 2, blend * Math.hypot(w, h) * 0.6, 0, Math.PI * 2)
      ctx.stroke()
    }
    ctx.globalAlpha = 1
  })
  const r = realms[idx]
  const restart = () => {
    st.current.pos = 0
    st.current.last = -1
    audio.sfx('whoosh')
  }
  return (
    <div className={`${/\b(absolute|fixed)\b/.test(className) ? '' : 'relative'} overflow-hidden ${className}`}>
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      <div className="absolute left-[1.4cqw] top-[1.4cqh] border-l-[0.25cqw] border-[#5AC8FF] bg-black/70 px-[1cqw] py-[0.8cqh]">
        <p className="font-mono text-[0.65cqw] uppercase tracking-[0.25em] text-[#5AC8FF]">
          Realidad {idx + 1} / {realms.length}
        </p>
        <p className="font-display text-[1.6cqw] uppercase leading-none text-white">{r.name}</p>
        <p className="mt-[0.4cqh] max-w-[30cqw] font-body text-[0.95cqw] text-white/80">{r.note}</p>
      </div>
      <div className="absolute bottom-[1.4cqh] left-[1.4cqw] right-[1.4cqw] flex items-center gap-[1cqw] bg-black/70 px-[1cqw] py-[0.8cqh]">
        <span className="font-mono text-[0.65cqw] uppercase tracking-[0.2em] text-white/60">Velocidad</span>
        <input type="range" min={0} max={40} value={Math.round(speed * 100)} onChange={(e) => setSpeed(Number(e.target.value) / 100)} className="flex-1 accent-[#5AC8FF]" aria-label="Velocidad del viaje" />
        <button type="button" onClick={(e) => (setSpeed((v) => (v ? 0 : 0.15)), e.currentTarget.blur())} className="border border-white/30 px-[0.8cqw] py-[0.4cqh] font-mono text-[0.65cqw] uppercase tracking-[0.15em] text-white/80 hover:bg-white/10">
          {speed ? 'Pausa' : 'Seguir'}
        </button>
        <button type="button" onClick={(e) => (restart(), e.currentTarget.blur())} className="border border-white/30 px-[0.8cqw] py-[0.4cqh] font-mono text-[0.65cqw] uppercase tracking-[0.15em] text-white/80 hover:bg-white/10">
          Desde el inicio
        </button>
      </div>
    </div>
  )
}
