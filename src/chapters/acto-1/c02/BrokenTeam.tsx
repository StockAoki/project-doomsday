import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { useRef } from 'react'
import { EASE } from '../../../animations/presets'
import { audio } from '../../../engine/audio'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { deferAtmosphere, usePrevStep } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { HEROES, type HeroId } from './heroData'
import { Emblem } from './heroes'

/* ═══════════════════════════════════════════════════════════════
   Escena 3 · Seis héroes que no saben trabajar juntos
   Red de conexiones entre los seis: se tensa, se rompe con el
   ataque al Helicarrier y se vuelve a unir tras la muerte de Coulson.
   ═══════════════════════════════════════════════════════════════ */

const BEATS = [
  { kicker: 'Alemania', title: 'Loki, capturado', text: 'El Capitán América e Iron Man lo detienen y lo encierran en el Helicarrier.' },
  { kicker: 'Choque de egos', title: 'Tres contra tres', text: 'Thor, Iron Man y el Capitán América acaban peleando entre ellos.' },
  { kicker: 'Desconfianza', title: 'Nadie cede', text: 'Discuten, se acusan y descubren que Fury también guarda secretos.' },
  { kicker: 'Influencia', title: 'El cetro', text: 'Muy cerca, en el laboratorio, el cetro de Loki alimenta su ira.' },
  { kicker: 'Emboscada', title: 'Ataque al Helicarrier', text: 'Hawkeye ataca la nave. Hulk pierde el control, Thor cae y Loki escapa.' },
  { kicker: 'Pérdida', title: 'Agente Coulson', text: 'Muere enfrentándose a Loki. Creía en los héroes hasta el final.' },
  { kicker: 'Una razón', title: 'Unidos', text: 'Su pérdida les da lo que les faltaba: un motivo para luchar juntos.' },
]

export const BROKEN_STEPS = BEATS.length

const C = { x: 300, y: 300 }
const R = 210
const ORDER: HeroId[] = ['iron-man', 'cap', 'thor', 'hulk', 'hawkeye', 'widow']
const NODES = ORDER.map((id, i) => {
  const a = -Math.PI / 2 - Math.PI / 6 + (i * Math.PI) / 3
  return { id, x: C.x + Math.cos(a) * R, y: C.y + Math.sin(a) * R, out: { x: Math.cos(a) * 60, y: Math.sin(a) * 60 } }
})
// Anillo + diagonal Iron Man–Thor (cierra el triángulo del conflicto)
const LINKS: [number, number][] = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0], [0, 2]]
// Triángulo del conflicto: Iron Man (0), Cap (1), Thor (2)
const CLASH = LINKS.map((l, i) => (l.every((n) => n <= 2) ? i : -1)).filter((i) => i >= 0)

const WHITE = 'rgb(255 255 255 / 0.4)'
const RED = '#FF4040'
const AMBER = '#FFB43A'
const GOLD = '#F2C14E'
const LOKI = '#4FD27A'
const SCEPTER = '#4FB8FF'

export function BrokenTeam({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const prevRef = usePrevStep()
  const loops = useRef<gsap.core.Animation[]>([])
  const beat = BEATS[Math.min(Math.max(step, 0), BEATS.length - 1)]

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const reduced = prefersReducedMotion()
      const from = prevRef.current
      prevRef.current = step
      const reached = (n: number) => from < n && step >= n
      const stopLoops = () => {
        loops.current.forEach((a) => a.kill())
        loops.current = []
      }
      const halves = (idx: number[]) => idx.flatMap((i) => q(`.js-link-${i} line`))
      const tl = gsap.timeline({ defaults: { ease: EASE.cine }, delay: from < 0 ? 0.3 : 0 })

      // Texto del paso
      gsap.fromTo(q('.js-beat > *'), { autoAlpha: 0, y: reduced ? 0 : 14, filter: reduced ? 'none' : 'blur(6px)' }, { autoAlpha: 1, y: 0, filter: 'blur(0px)', duration: 0.8, stagger: 0.08, ease: EASE.cine, delay: from < 0 ? 0.5 : 0.15 })

      if (reached(0)) {
        tl.fromTo(q('.js-cell'), { autoAlpha: 0, scale: 0.6, transformOrigin: '50% 50%' }, { autoAlpha: 1, scale: 1, duration: 1.2 })
          .fromTo(q('.js-node'), { autoAlpha: 0, scale: 0.4, transformOrigin: '50% 50%' }, { autoAlpha: 1, scale: 1, duration: 0.8, stagger: 0.1, ease: 'back.out(2)' }, '<0.3')
          .fromTo(q('.js-link line'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1, stagger: 0.02, ease: 'power2.inOut' }, '<0.4')
      }

      if (reached(1)) {
        audio.sfx('impact')
        tl.to(halves(CLASH), { stroke: RED, strokeWidth: 3, duration: 0.4 }, 0)
          .fromTo(q('.js-spark'), { autoAlpha: 0, scale: 0.2, transformOrigin: '50% 50%' }, { autoAlpha: 1, scale: 1, duration: 0.4, stagger: 0.12, ease: 'back.out(3)' }, 0.1)
        if (!reduced) {
          loops.current.push(
            gsap.to(halves(CLASH), { x: 'random(-3, 3)', y: 'random(-3, 3)', duration: 0.07, repeat: -1, repeatRefresh: true, ease: 'none' }),
            gsap.to(q('.js-spark'), { scale: 1.4, opacity: 0.4, duration: 0.25, repeat: -1, yoyo: true, ease: 'sine.inOut' }),
          )
        }
      }

      if (reached(2)) {
        const others = LINKS.map((_, i) => i).filter((i) => !CLASH.includes(i))
        tl.to(halves(others), { stroke: AMBER, duration: 0.6 }, 0)
        if (!reduced) loops.current.push(gsap.to(halves(others), { opacity: 0.35, duration: 0.12, repeat: -1, yoyo: true, repeatDelay: 0.6, stagger: { each: 0.15, repeat: -1, yoyo: true } }))
        audio.sfx('wrong')
      }

      if (reached(3)) {
        audio.sfx('scan')
        deferAtmosphere({ energy: 0.25 })
        tl.fromTo(q('.js-scepter'), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 1 }, 0)
        if (!reduced) {
          loops.current.push(
            gsap.fromTo(q('.js-wave'), { attr: { r: 30 }, opacity: 0.7 }, { attr: { r: 280 }, opacity: 0, duration: 2.6, stagger: { each: 0.85, repeat: -1 }, ease: 'power1.out' }),
          )
        } else {
          tl.set(q('.js-wave'), { attr: { r: 140 }, opacity: 0.3 })
        }
      }

      if (reached(4)) {
        stopLoops()
        deferAtmosphere({ energy: 0.7 })
        tl.add(() => {
          audio.sfx('alarm')
          audio.sfx('impact')
        }, 0)
          .fromTo(q('.js-flash'), { autoAlpha: 0 }, { autoAlpha: reduced ? 0.15 : 0.55, duration: 0.1 }, 0)
          .to(q('.js-flash'), { autoAlpha: 0, duration: 1.2 })
          .to(q('.js-wave'), { opacity: 0, duration: 0.3 }, 0)
          .fromTo(root.current, { x: 0 }, { x: reduced ? 0 : 10, duration: 0.05, repeat: 11, yoyo: true, ease: 'none' }, 0)
          .set(root.current, { x: 0 })
          .to(q('.js-spark'), { autoAlpha: 0, duration: 0.2 }, 0.1)
          .set(halves(LINKS.map((_, i) => i)), { x: 0, y: 0 }, 0.1)
        ;Array.from(root.current?.querySelectorAll<SVGLineElement>('.js-half-a, .js-half-b') ?? []).forEach((el, k) => {
          const dir = el.classList.contains('js-half-a') ? 1 : -1
          tl.to(el, { rotation: 28 * dir, svgOrigin: `${el.x1.baseVal.value} ${el.y1.baseVal.value}`, opacity: 0, duration: 1.2, ease: 'power2.in' }, 0.2 + (k % 7) * 0.03)
        })
        tl
          .to(q('.js-node'), { x: (i: number) => NODES[i].out.x, y: (i: number) => NODES[i].out.y, duration: 1.6, ease: 'power3.out' }, 0.3)
          .to(q('.js-node-thor'), { y: '+=120', opacity: 0.25, duration: 1.6, ease: 'power2.in' }, 0.5)
          .to(q('.js-node-hulk'), { scale: 1.35, duration: 0.3, repeat: 3, yoyo: true, transformOrigin: '50% 50%' }, 0.4)
          .to(q('.js-loki'), { autoAlpha: 0, scale: 0.3, duration: 0.8, ease: EASE.in, transformOrigin: '50% 50%' }, 0.8)
          .to(q('.js-scepter'), { autoAlpha: 0, duration: 0.6 }, 0.8)
          .to(q('.js-cell-glass'), { opacity: 0.15, duration: 0.8 }, 0.8)
      }

      if (reached(5)) {
        deferAtmosphere({ intensity: 0.15, energy: 0 })
        audio.sfx('reveal')
        tl.to(q('.js-node'), { opacity: 0.25, duration: 1.2 }, 0)
          .to(q('.js-cell'), { autoAlpha: 0, duration: 0.8 }, 0)
          .fromTo(q('.js-coulson'), { autoAlpha: 0, scale: 0.96 }, { autoAlpha: 1, scale: 1, duration: 1.8, ease: 'power2.out' }, 0.6)
          .fromTo(q('.js-coulson-line'), { scaleX: 0 }, { scaleX: 1, duration: 1.6, ease: EASE.heavy }, 1)
      }

      if (reached(6)) {
        deferAtmosphere({ intensity: 0.9, energy: 0.3 })
        const all = halves(LINKS.map((_, i) => i))
        tl.to(q('.js-coulson'), { autoAlpha: 0.55, scale: 0.72, duration: 1.4, ease: EASE.heavy }, 0)
          .to(q('.js-node'), { x: 0, y: 0, opacity: 1, scale: 1, duration: 1.6, ease: EASE.heavy }, 0.1)
          .to(q('.js-node-hawkeye circle.js-ring'), { stroke: HEROES.hawkeye.color, duration: 0.6 }, 0.6)
          .add(() => audio.sfx('unlock'), 1.2)
          .set(all, { rotation: 0, opacity: 1, stroke: GOLD, strokeWidth: 2.4, strokeDashoffset: 1 }, 1.2)
          .to(all, { strokeDashoffset: 0, duration: 0.9, stagger: 0.03, ease: 'power2.out' }, 1.2)
          .fromTo(q('.js-unity'), { autoAlpha: 0, scale: 0.4, transformOrigin: '50% 50%' }, { autoAlpha: 1, scale: 1, duration: 1.4, ease: EASE.cine }, 1.8)
          .add(() => deferAtmosphere({ energy: 0 }), 3.4)
      }
      // Entrada directa a un paso avanzado (volver desde la escena siguiente): estado final sin esperas
      if (from < 0 && step > 0) tl.progress(1)
    },
    { scope: root, dependencies: [step] },
  )

  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      {/* Texto */}
      <div className="absolute left-[6cqw] top-[12cqh] w-[34cqw]">
        <p className="font-hud text-[0.9cqw] font-bold uppercase tracking-[0.5em] text-[var(--act-glow)]">Seis héroes · Ningún equipo</p>
        <div className="mt-[2cqh] flex gap-[0.5cqw]">
          {BEATS.map((b, i) => (
            <span
              key={b.title}
              className="h-[0.45cqh] w-[2.6cqw] transition-colors duration-500"
              style={{ background: i === Math.max(step, 0) ? 'var(--act-accent)' : i < step ? 'rgb(255 255 255 / 0.4)' : 'rgb(255 255 255 / 0.1)' }}
            />
          ))}
        </div>
        <div key={step} className="js-beat mt-[6cqh]">
          <p className="font-hud text-[1cqw] font-bold uppercase tracking-[0.45em]" style={{ color: step === 5 ? '#C4CDC7' : step === 6 ? GOLD : 'var(--act-accent)' }}>
            {String(Math.max(step, 0) + 1).padStart(2, '0')} · {beat.kicker}
          </p>
          <h2 className="mt-[1.4cqh] font-display text-[4.6cqw] uppercase leading-[0.95] text-white">{beat.title}</h2>
          <p className="mt-[2.4cqh] font-body text-[1.7cqw] font-light leading-snug text-white/80">{beat.text}</p>
        </div>
      </div>

      {/* Red */}
      <div className="absolute right-[5cqw] top-[7cqh] aspect-square h-[86cqh]">
        <svg viewBox="0 0 600 600" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden>
          <defs>
            <linearGradient id="c02-glass" x1="0" x2="1">
              <stop offset="0" stopColor={LOKI} stopOpacity="0.08" />
              <stop offset="0.5" stopColor={LOKI} stopOpacity="0.22" />
              <stop offset="1" stopColor={LOKI} stopOpacity="0.08" />
            </linearGradient>
          </defs>

          {/* Ondas del cetro */}
          {[0, 1, 2].map((i) => (
            <circle key={i} className="js-wave" cx={C.x} cy={C.y} r="30" fill="none" stroke={SCEPTER} strokeWidth="1.5" opacity="0" />
          ))}

          {/* Unión final */}
          <g className="js-unity invisible">
            <circle cx={C.x} cy={C.y} r={R + 34} fill="none" stroke={GOLD} strokeOpacity="0.35" strokeDasharray="2 8" />
            <circle cx={C.x} cy={C.y} r={R * 0.55} fill={GOLD} opacity="0.06" style={{ filter: 'blur(20px)' }} />
          </g>

          {/* Conexiones (dos mitades por enlace para poder romperlas) */}
          {LINKS.map(([a, b], i) => {
            const A = NODES[a]
            const B = NODES[b]
            const mx = (A.x + B.x) / 2
            const my = (A.y + B.y) / 2
            return (
              <g key={`${a}-${b}`} className={`js-link js-link-${i}`}>
                <line className="js-half-a" x1={A.x} y1={A.y} x2={mx} y2={my} stroke={WHITE} strokeWidth="1.6" pathLength={1} strokeDasharray="1" strokeDashoffset="1" />
                <line className="js-half-b" x1={B.x} y1={B.y} x2={mx} y2={my} stroke={WHITE} strokeWidth="1.6" pathLength={1} strokeDasharray="1" strokeDashoffset="1" />
              </g>
            )
          })}

          {/* Chispas del choque */}
          {CLASH.map((li) => {
            const [a, b] = LINKS[li]
            return (
              <g key={li} className="js-spark invisible" transform={`translate(${(NODES[a].x + NODES[b].x) / 2} ${(NODES[a].y + NODES[b].y) / 2})`}>
                <circle r="9" fill={RED} opacity="0.5" style={{ filter: 'blur(4px)' }} />
                <path d="M-7 -7 L7 7 M7 -7 L-7 7" stroke="#FFD0D0" strokeWidth="2" />
              </g>
            )
          })}

          {/* Celda de Loki */}
          <g className="js-cell invisible">
            <rect className="js-cell-glass" x={C.x - 44} y={C.y - 60} width="88" height="120" rx="44" fill="url(#c02-glass)" stroke={LOKI} strokeOpacity="0.6" />
            <g className="js-loki">
              <circle cx={C.x} cy={C.y - 6} r="16" fill="#08140C" stroke={LOKI} strokeWidth="2.5" />
              <path d={`M${C.x - 10} ${C.y - 16} L${C.x - 14} ${C.y - 32} M${C.x + 10} ${C.y - 16} L${C.x + 14} ${C.y - 32}`} stroke={LOKI} strokeWidth="2.5" strokeLinecap="round" />
              <text x={C.x} y={C.y + 32} textAnchor="middle" className="font-hud" fontSize="13" fontWeight="700" letterSpacing="4" fill={LOKI}>
                LOKI
              </text>
            </g>
          </g>
          <g className="js-scepter invisible" transform={`translate(${C.x + 70} ${C.y + 20})`}>
            <line x1="0" y1="0" x2="0" y2="70" stroke="#C9A24A" strokeWidth="3" />
            <circle cx="0" cy="-4" r="7" fill={SCEPTER} style={{ filter: `drop-shadow(0 0 6px ${SCEPTER})` }} />
            <text x="14" y="0" className="font-hud" fontSize="11" fontWeight="700" letterSpacing="3" fill={SCEPTER}>
              CETRO
            </text>
          </g>

          {/* Nodos */}
          {NODES.map((n) => {
            const hero = HEROES[n.id]
            const ring = n.id === 'hawkeye' ? '#FF4040' : hero.color
            return (
              <g key={n.id} className={`js-node js-node-${n.id} invisible`}>
                <circle className="js-ring" cx={n.x} cy={n.y} r="26" fill="#05070B" stroke={ring} strokeWidth="2.5" />
                <circle cx={n.x} cy={n.y} r="34" fill={hero.color} opacity="0.12" style={{ filter: 'blur(6px)' }} />
                <Emblem id={n.id} x={n.x - 15} y={n.y - 15} width="30" height="30" />
                <text x={n.x} y={n.y + (n.y > C.y ? 52 : -38)} textAnchor="middle" className="font-hud" fontSize="12" fontWeight="700" letterSpacing="3" fill={hero.color}>
                  {hero.alias.toUpperCase()}
                </text>
              </g>
            )
          })}
        </svg>

        {/* Coulson */}
        <div className="js-coulson pointer-events-none invisible absolute inset-0 grid place-items-center text-center">
          <div>
            <p className="font-hud text-[0.85cqw] font-bold uppercase tracking-[0.5em] text-white/50">En memoria</p>
            <p className="mt-[1.2cqh] font-regal text-[2.6cqw] font-bold uppercase leading-none text-white">Phil Coulson</p>
            <span className="js-coulson-line mx-auto mt-[1.6cqh] block h-px w-[14cqw] bg-white/50" />
            <p className="mt-[1.6cqh] font-hud text-[0.8cqw] font-bold uppercase tracking-[0.4em] text-white/45">Agente de S.H.I.E.L.D.</p>
          </div>
        </div>
      </div>

      <div className="js-flash pointer-events-none invisible absolute inset-0" style={{ background: 'radial-gradient(circle at 65% 50%, #FFB4A0, #FF3B3B 40%, transparent 75%)' }} />
    </div>
  )
}
