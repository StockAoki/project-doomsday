import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { useRef, useState } from 'react'
import { EASE } from '../../../animations/presets'
import { audio } from '../../../engine/audio'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { usePrevStep } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { CAST_BY_ID, THANOS } from './cast'

/* ═══════════════════════════════════════════════════════════════
   Escena 10 · La batalla de Titán
   Mapa táctico de las ruinas de Titán. ESPACIO avanza el plan:
   reunión → plan → emboscada → el guantelete casi sale (barra)
   → Quill descubre lo de Gamora → el plan fracasa.
   Clic en una ficha: su papel en el plan.
   ═══════════════════════════════════════════════════════════════ */

export const TITAN_STEPS = 6

const HEROES: { id: string; role: string; at: [number, number][] }[] = [
  { id: 'iron-man', role: 'Ataca de frente y, al final, intenta arrancar el guantelete.', at: [[300, 520], [300, 520], [700, 360], [760, 430], [760, 430], [620, 620]] },
  { id: 'strange', role: 'Abre portales y crea ilusiones para desorientar a Thanos.', at: [[360, 600], [360, 600], [980, 300], [980, 320], [980, 320], [1000, 640]] },
  { id: 'spider', role: 'Le venda los ojos con telarañas y tira del guantelete con Tony.', at: [[240, 600], [240, 600], [880, 300], [840, 430], [840, 430], [500, 660]] },
  { id: 'star-lord', role: 'Dirige el plan… hasta que descubre la verdad sobre Gamora.', at: [[1240, 520], [1240, 520], [920, 520], [920, 540], [820, 460], [1100, 620]] },
  { id: 'drax', role: 'Lo sujeta con todas sus fuerzas.', at: [[1300, 600], [1300, 600], [700, 500], [720, 520], [720, 520], [1240, 660]] },
  { id: 'mantis', role: 'Se sube a su cabeza y lo duerme con sus poderes empáticos.', at: [[1180, 620], [1180, 620], [820, 380], [800, 390], [800, 390], [1160, 700]] },
  { id: 'nebula', role: 'Llega a mitad de la pelea buscando venganza contra su padre.', at: [[1500, 300], [1500, 300], [880, 540], [880, 520], [880, 520], [1320, 600]] },
]

const TEXT = [
  { t: 'Dos equipos se encuentran', d: 'Tony, Strange y Peter llegan en la nave de Ebony Maw. Star-Lord, Drax y Mantis ya estaban allí. Tras unos segundos de desconfianza, se unen.' },
  { t: 'El plan', d: 'No pueden vencerlo de frente. Quieren inmovilizarlo y arrancarle el guantelete.' },
  { t: 'La emboscada', d: 'Portales, telarañas, ataques coordinados. Nebula llega y se une.' },
  { t: 'Casi', d: 'Mantis lo duerme. Entre Tony y Peter, el guantelete empieza a salir…' },
  { t: 'Gamora', d: 'Quill descubre que Thanos mató a Gamora. Desesperado, lo golpea… y Thanos despierta.' },
  { t: 'El plan fracasa', d: 'Thanos recupera el guantelete y los derrota uno a uno.' },
]

export function TitanBattle({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const prevRef = usePrevStep()
  const [info, setInfo] = useState<string | null>(null)
  const s = Math.min(Math.max(step, 0), TITAN_STEPS - 1)

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const reduced = prefersReducedMotion()
      const from = prevRef.current
      prevRef.current = step
      const instant = from < 0
      HEROES.forEach((h) => {
        const [x, y] = h.at[s]
        gsap.to(q(`.js-h-${h.id}`), { x, y, duration: instant ? 0 : 1.4, ease: 'power3.inOut' })
      })
      if (instant) gsap.fromTo(q('.js-tok'), { autoAlpha: 0, scale: 0 }, { autoAlpha: 1, scale: 1, duration: 0.5, stagger: 0.06, delay: 0.5, ease: 'back.out(2)' })
      gsap.fromTo(q('.js-text'), { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.8, ease: EASE.cine, delay: instant ? 0.5 : 0.1 })
      const bar = s === 3 ? 0.85 : s === 4 ? 0.85 : 0
      if (s === 4 && from < 4) {
        gsap.timeline()
          .to(q('.js-bar'), { scaleX: 0.85, duration: 0.01 })
          .add(() => audio.sfx('wrong'), 0.8)
          .to(q('.js-thanos'), { scale: 1.25, duration: 0.15, yoyo: true, repeat: 3, svgOrigin: '820 430' }, 1)
          .to(q('.js-bar'), { scaleX: 0, duration: 0.6, ease: 'power3.in' }, 1.2)
          .fromTo(root.current, { x: reduced ? 0 : -8 }, { x: 0, duration: 0.6, ease: 'elastic.out(1.2, 0.25)' }, 1.2)
      } else gsap.to(q('.js-bar'), { scaleX: bar, duration: s === 3 ? 3 : 0.5, ease: 'power1.inOut', delay: s === 3 ? 0.8 : 0 })
      gsap.to(q('.js-thanos-core'), { opacity: s === 3 ? 0.35 : 1, duration: 1 })
      gsap.to(q('.js-strike'), { autoAlpha: s === 2 ? 1 : 0, duration: 0.4 })
      if (s === 2 && from < 2) audio.sfx('impact')
      if (s === 5 && from < 5) {
        audio.sfx('thunder')
        gsap.fromTo(q('.js-moon'), { x: -300, y: -300, autoAlpha: 0 }, { x: 0, y: 0, autoAlpha: 1, duration: reduced ? 0.3 : 1.6, ease: 'power2.in' })
      }
    },
    { scope: root, dependencies: [step] },
  )

  const tx = TEXT[s]

  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <radialGradient id="c05-titan">
            <stop offset="0" stopColor="#5a3a24" />
            <stop offset="1" stopColor="#1a0f0a" />
          </radialGradient>
        </defs>
        <rect width="1600" height="900" fill="url(#c05-titan)" />
        {[
          [120, 200, 80],
          [1420, 180, 110],
          [200, 760, 140],
          [1450, 780, 120],
          [1100, 160, 60],
        ].map(([x, y, r]) => (
          <path key={x} d={`M${x - r} ${y} L${x - r / 2} ${y - r} L${x + r / 2} ${y - r * 0.8} L${x + r} ${y} L${x + r / 2} ${y + r * 0.6} L${x - r / 2} ${y + r * 0.5} Z`} fill="#2a1a10" stroke="#6a4a30" strokeOpacity="0.5" />
        ))}
        <g stroke="#ffffff" strokeOpacity="0.04">
          {Array.from({ length: 17 }, (_, i) => (
            <line key={i} x1={i * 100} y1="0" x2={i * 100} y2="900" />
          ))}
        </g>
        <g className="js-strike" opacity="0" stroke="#ffffff" strokeOpacity="0.5" strokeWidth="2" strokeDasharray="6 6">
          {HEROES.map((h) => (
            <line key={h.id} x1={h.at[2][0]} y1={h.at[2][1]} x2="820" y2="430" />
          ))}
        </g>
        <g className="js-thanos">
          <circle cx="820" cy="430" r="40" fill={THANOS.violet} opacity="0.3" />
          <circle className="js-thanos-core" cx="820" cy="430" r="26" fill="#3a2452" stroke={THANOS.gold} strokeWidth="4" />
          <text x="820" y="437" textAnchor="middle" fontSize="18" fontWeight="700" fill={THANOS.gold} className="font-hud">
            THANOS
          </text>
        </g>
        <circle className="js-moon" cx="820" cy="430" r="70" fill="#4a3a30" opacity="0" stroke="#8a6a50" />
        {HEROES.map((h) => {
          const c = CAST_BY_ID[h.id]
          return (
            <g key={h.id} className={`js-tok js-h-${h.id}`} style={{ cursor: 'pointer' }}>
              <circle r="20" fill={c.color} stroke="#ffffff" strokeWidth="3" />
              <text y="6" textAnchor="middle" fontSize="15" fontWeight="700" fill="#0a0a0a" className="font-hud">
                {c.mono}
              </text>
            </g>
          )
        })}
      </svg>
      {/* Zonas clicables sobre las fichas */}
      <div className="absolute inset-0">
        {HEROES.map((h) => (
          <button
            key={h.id}
            type="button"
            aria-label={CAST_BY_ID[h.id].name}
            onClick={(e) => {
              setInfo(`${CAST_BY_ID[h.id].name}: ${h.role}`)
              audio.sfx('select')
              e.currentTarget.blur()
            }}
            className="absolute size-[3cqw] -translate-x-1/2 -translate-y-1/2 rounded-full transition-[left,top] duration-[1400ms]"
            style={{ left: `${(h.at[s][0] / 1600) * 100}%`, top: `${(h.at[s][1] / 900) * 100}%` }}
          />
        ))}
      </div>

      <div className="pointer-events-none absolute left-[5cqw] top-[8cqh]">
        <p className="font-hud text-[0.85cqw] font-bold uppercase tracking-[0.45em] text-[#E0B44A]">El planeta natal de Thanos</p>
        <h2 className="mt-[0.6cqh] font-display text-[3.6cqw] uppercase leading-none text-white">La batalla de Titán</h2>
      </div>

      <div className="pointer-events-none absolute right-[5cqw] top-[9cqh] w-[24cqw]">
        <p className="font-hud text-[0.75cqw] font-bold uppercase tracking-[0.3em] text-white/60">Guantelete fuera de la mano</p>
        <div className="mt-[0.6cqh] h-[1.2cqh] bg-white/10">
          <div className="js-bar h-full origin-left" style={{ transform: 'scaleX(0)', background: `linear-gradient(90deg, ${THANOS.gold}, #ffffff)` }} />
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-[10cqh] left-[5cqw] w-[42cqw]">
        <div key={s} className="js-text border-l-[0.25cqw] border-[#E0B44A] bg-black/65 px-[1.6cqw] py-[1.8cqh]">
          <p className="font-display text-[1.9cqw] uppercase leading-none text-white">{tx.t}</p>
          <p className="mt-[1cqh] font-body text-[1.2cqw] font-light leading-snug text-white/85">{tx.d}</p>
        </div>
        {s === 5 && (
          <p className="mt-[1.4cqh] bg-black/60 px-[1.2cqw] py-[1cqh] font-body text-[1.05cqw] italic text-[#F2C14E]">
            No fue solo culpa de Quill: el plan era frágil y Thanos ya tenía cuatro gemas. Cualquiera habría reaccionado con dolor.
          </p>
        )}
      </div>
      {info && <p className="pointer-events-none absolute bottom-[10cqh] right-[5cqw] w-[30cqw] border border-white/20 bg-black/70 px-[1.2cqw] py-[1.2cqh] font-body text-[1.1cqw] text-white/85">{info}</p>}
    </div>
  )
}
