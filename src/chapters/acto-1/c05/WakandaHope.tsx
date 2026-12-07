import { gsap } from 'gsap'
import { useState } from 'react'
import { audio } from '../../../engine/audio'
import type { SceneComponentProps } from '../../../types/presentation'
import { GemIcon } from '../c03/GemIcon'
import { GEM_BY_ID } from '../c03/gemData'
import { Dossier, Frame, type Fact } from '../c04/kit04'

/* ═══════════════════════════════════════════════════════════════
   Escena 9 · Wakanda, la última esperanza (contexto de Black Panther)
   Holograma wakandiano de la cabeza de Vision. Fio desconecta las
   conexiones neuronales de la gema (clic en cada nodo) y la extracción
   avanza… hasta que la alarma de los Outriders la interrumpe.
   ═══════════════════════════════════════════════════════════════ */

const MIND = GEM_BY_ID.mente
const WAKANDA = '#9B6BFF'

const FACTS: Fact[] = [
  { tag: 'Wakanda', text: 'Una nación africana oculta al mundo: la más avanzada del planeta.' },
  { tag: 'Vibranium', text: 'Hace milenios cayó allí un meteorito de vibranium, el metal más resistente que existe.' },
  { tag: 'El rey', text: "T'Challa reina en Wakanda tras la muerte de su padre (Black Panther, 2018)." },
  { tag: 'Shuri', text: 'Su hermana pequeña: la mente científica más brillante del planeta.' },
  { tag: 'Bucky', text: 'Shuri liberó su mente del control de HYDRA. Ahora tiene un brazo nuevo de vibranium.' },
  { tag: 'El plan', text: 'Shuri puede separar la Gema de la Mente sin matar a Vision. Después, Wanda la destruiría.' },
  { tag: 'Wanda y Vision', text: 'Vision está dispuesto a morir para destruir la gema. Wanda se niega a perderlo.', highlight: true },
]

export const WAKANDA_STEPS = FACTS.length + 1

const LINKS = 12
const ALARM_AT = 9

export function WakandaHope({ step }: SceneComponentProps) {
  const [cut, setCut] = useState<number[]>([])
  const alarm = cut.length >= ALARM_AT
  const pct = Math.round((Math.min(cut.length, ALARM_AT) / LINKS) * 100)

  const sever = (i: number, el: Element) => {
    if (cut.includes(i) || alarm) return
    const next = [...cut, i]
    setCut(next)
    audio.sfx('scan')
    gsap.fromTo(el, { scale: 1.6 }, { scale: 1, duration: 0.4, ease: 'back.out(2)' })
    if (next.length >= ALARM_AT) {
      audio.sfx('alarm')
      gsap.delayedCall(0.05, () => gsap.fromTo('.js-alarm', { autoAlpha: 0, scale: 1.1 }, { autoAlpha: 1, scale: 1, duration: 0.5 }))
    }
  }

  return (
    <div className="h-full w-full">
      <Dossier color={WAKANDA} kicker="Black Panther · Avengers: Infinity War" title="Wakanda, la última esperanza" facts={FACTS} step={step} side="right">
        <div data-at="0" data-fx="blur" className="reveal-block h-full w-full">
          <Frame color={WAKANDA} title="Laboratorio de Shuri · extracción" hint="Clic en cada conexión">
            <svg viewBox="0 0 400 400" className="absolute inset-x-0 top-[5cqh] mx-auto h-[70%]" aria-hidden>
              {/* Holograma de la cabeza */}
              <g fill="none" stroke={WAKANDA} strokeOpacity="0.55">
                <ellipse cx="200" cy="190" rx="100" ry="126" />
                {[-60, -30, 0, 30, 60].map((d) => (
                  <path key={d} d={`M${200 + d} 66 Q${200 + d * 1.6} 190 ${200 + d} 314`} strokeOpacity="0.25" />
                ))}
                {[100, 140, 180, 220, 260].map((y) => (
                  <ellipse key={y} cx="200" cy={y} rx={96 - Math.abs(y - 190) * 0.35} ry="8" strokeOpacity="0.2" />
                ))}
              </g>
            </svg>
            {/* Gema y conexiones (capa HTML para que sean clicables) */}
            <div className="absolute inset-x-0 top-[5cqh] mx-auto aspect-square h-[70%]">
              <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full" aria-hidden>
                {Array.from({ length: LINKS }, (_, i) => {
                  const a = (i / LINKS) * Math.PI * 2
                  const x = 200 + Math.cos(a) * 70
                  const y = 120 + Math.sin(a) * 44
                  return <line key={i} x1="200" y1="120" x2={x} y2={y} stroke={cut.includes(i) ? WAKANDA : MIND.color} strokeOpacity={cut.includes(i) ? 0.25 : 0.9} strokeWidth="2" strokeDasharray={cut.includes(i) ? '4 6' : undefined} />
                })}
              </svg>
              <span className="absolute left-1/2 top-[30%] size-[11%] -translate-x-1/2 -translate-y-1/2">
                <GemIcon gem={MIND} className="size-full" />
              </span>
              {Array.from({ length: LINKS }, (_, i) => {
                const a = (i / LINKS) * Math.PI * 2
                const on = cut.includes(i)
                return (
                  <button
                    key={i}
                    type="button"
                    onClick={(e) => {
                      sever(i, e.currentTarget)
                      e.currentTarget.blur()
                    }}
                    aria-label={`Conexión ${i + 1}`}
                    className="absolute size-[5%] -translate-x-1/2 -translate-y-1/2 rounded-full border-2"
                    style={{ left: `${(200 + Math.cos(a) * 70) / 4}%`, top: `${(120 + Math.sin(a) * 44) / 4}%`, borderColor: on ? WAKANDA : MIND.color, background: on ? 'rgb(155 107 255 / 0.3)' : 'rgb(255 210 63 / 0.35)', boxShadow: on ? undefined : `0 0 0.8cqw ${MIND.color}` }}
                  />
                )
              })}
            </div>

            <div className="absolute inset-x-[1.4cqw] bottom-[1.6cqh]">
              <p className="flex justify-between font-hud text-[0.78cqw] font-bold uppercase tracking-[0.25em] text-white/70">
                <span>Extracción de la gema</span>
                <span style={{ color: alarm ? '#FF5A4F' : WAKANDA }}>{alarm ? 'Interrumpida' : `${pct}%`}</span>
              </p>
              <div className="mt-[0.6cqh] h-[0.9cqh] bg-white/10">
                <div className="h-full transition-all duration-500" style={{ width: `${pct}%`, background: alarm ? '#FF5A4F' : `linear-gradient(90deg, ${WAKANDA}, ${MIND.color})` }} />
              </div>
            </div>

            <div className="js-alarm invisible absolute inset-x-[10%] top-[34%] border-2 border-[#FF5A4F] bg-black/85 px-[1.4cqw] py-[1.8cqh] text-center">
              <p className="font-display text-[1.8cqw] uppercase text-[#FF5A4F]">Alerta · perímetro de Wakanda</p>
              <p className="mt-[0.8cqh] font-body text-[1.1cqw] text-white/85">El ejército de Thanos ha llegado. Shuri necesita más tiempo… y no lo tendrá.</p>
            </div>
          </Frame>
        </div>
      </Dossier>
    </div>
  )
}
