import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { useRef, useState } from 'react'
import { EASE } from '../../../animations/presets'
import { audio } from '../../../engine/audio'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { usePrevStep } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { SIDE_COLOR } from './decisions'
import { ROSTER, type RosterId } from './roster'

/* ═══════════════════════════════════════════════════════════════
   Escena 12 · La batalla del aeropuerto
   Mapa táctico visto desde arriba. Cuatro momentos (ESPACIO o la
   lista de la derecha para repetirlos), cada uno con su propio efecto:
   1 Spider-Man (telarañas) · 2 Giant-Man (escala y sombra)
   3 Natasha deja escapar a Steve y Bucky (aturdidor + quinjet)
   4 Rhodey cae (rayo desviado + trayectoria de caída)
   ═══════════════════════════════════════════════════════════════ */

export const AIRPORT_STEPS = 5

const START: Record<RosterId, [number, number]> = {
  cap: [520, 470],
  bucky: [470, 530],
  falcon: [470, 400],
  wanda: [420, 470],
  hawkeye: [390, 560],
  'ant-man': [540, 560],
  'iron-man': [1080, 450],
  'war-machine': [1120, 380],
  widow: [1060, 540],
  vision: [1160, 470],
  panther: [1020, 600],
  spider: [1240, 300],
}

const EVENTS = [
  { n: 1, title: 'Spider-Man', color: '#E33B3B', text: 'Spider-Man debuta: le quita el escudo a Steve con una telaraña y lo inmoviliza… sin dejar de hablar.' },
  { n: 2, title: 'Giant-Man', color: '#E0503A', text: 'Ant-Man usa las partículas Pym para crecer: ¡Giant-Man! La gran sorpresa de la batalla.' },
  { n: 3, title: 'Natasha decide', color: '#FF5A5F', text: 'Natasha cambia de decisión: paraliza a Black Panther para que Steve y Bucky escapen en el quinjet.' },
  { n: 4, title: 'Rhodey cae', color: '#9AA3AD', text: 'Vision dispara a Falcon, falla y alcanza a War Machine. Rhodey cae desde gran altura y se lesiona la columna.' },
]

export function AirportBattle({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const prevRef = usePrevStep()
  const [ev, setEv] = useState(0)

  const tok = (id: RosterId) => `.js-tok-${id}`

  const play = (n: number, instant = false) => {
    const q = gsap.utils.selector(root)
    const reduced = prefersReducedMotion() || instant
    setEv(n)
    const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' } })
    if (n === 1) {
      tl.fromTo(q(tok('spider')), { x: 1240, y: 300 }, { keyframes: [{ x: 900, y: 260, duration: 0.6 }, { x: 640, y: 420, duration: 0.6 }], ease: 'power1.inOut' })
        .fromTo(q('.js-web'), { strokeDashoffset: 400, autoAlpha: 1 }, { strokeDashoffset: 0, duration: 0.4, stagger: 0.1 }, '-=0.2')
        .fromTo(q('.js-shield'), { x: 520, y: 470, autoAlpha: 1 }, { x: 660, y: 400, duration: 0.6 }, '<0.2')
        .add(() => audio.sfx('whoosh'), 0)
    }
    if (n === 2) {
      tl.to(q(`${tok('ant-man')} circle`), { attr: { r: 90 }, duration: reduced ? 0.2 : 1.4, ease: 'power3.in' })
        .fromTo(q('.js-giant-shadow'), { attr: { r: 0 } }, { attr: { r: 150 }, duration: 1.4, ease: 'power3.in' }, '<')
        .add(() => audio.sfx('impact'))
        .fromTo(root.current, { x: reduced ? 0 : -10 }, { x: 0, duration: 0.7, ease: 'elastic.out(1.2, 0.2)' })
        .fromTo(q('.js-giant-label'), { autoAlpha: 0, scale: 0.5 }, { autoAlpha: 1, scale: 1, duration: 0.5, svgOrigin: '540 430' }, '<')
    }
    if (n === 3) {
      tl.to(q(`${tok('ant-man')} circle`), { attr: { r: 18 }, duration: 0.6 })
        .to(q('.js-giant-shadow, .js-giant-label'), { autoAlpha: 0, duration: 0.4 }, '<')
        .to(q(`${tok('cap')}, ${tok('bucky')}`), { x: 300, y: (i) => 250 + i * 40, duration: reduced ? 0.3 : 1.6, stagger: 0.1 })
        .to(q(tok('panther')), { x: 360, y: 330, duration: 1.4 }, '<0.3')
        .to(q(tok('widow')), { x: 400, y: 370, duration: 1.2 }, '<')
        .fromTo(q('.js-stun'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.1, repeat: 5, yoyo: true })
        .add(() => audio.sfx('scan'), '<')
        .to(q(tok('panther')), { opacity: 0.35, duration: 0.3 })
        .fromTo(q('.js-quinjet'), { x: 0, y: 0, autoAlpha: 1 }, { x: -260, y: -220, duration: 1.6, ease: 'power2.in' })
        .to(q(`${tok('cap')}, ${tok('bucky')}`), { autoAlpha: 0, duration: 0.3 }, '<')
    }
    if (n === 4) {
      tl.set(q(tok('war-machine')), { x: 900, y: 200 })
        .set(q(tok('falcon')), { x: 760, y: 170 })
        .to(q(tok('vision')), { x: 1040, y: 240, duration: 0.8 })
        .fromTo(q('.js-beam'), { strokeDashoffset: 600, autoAlpha: 1 }, { strokeDashoffset: 0, duration: 0.25, ease: 'power4.in' })
        .add(() => audio.sfx('thunder'))
        .to(q('.js-beam'), { autoAlpha: 0, duration: 0.5 })
        .fromTo(q('.js-fall'), { strokeDashoffset: 500, autoAlpha: 1 }, { strokeDashoffset: 0, duration: reduced ? 0.3 : 1.6, ease: 'power2.in' }, '<')
        .to(q(tok('war-machine')), { x: 880, y: 640, duration: 1.6, ease: 'power2.in' }, '<')
        .to(q(tok('iron-man')), { x: 930, y: 560, duration: 1.4 }, '<0.3')
        .add(() => audio.sfx('impact'))
        .fromTo(q('.js-impact'), { attr: { r: 0 }, autoAlpha: 1 }, { attr: { r: 60 }, autoAlpha: 0, duration: 1 })
    }
    if (instant) tl.progress(1)
    else audio.sfx('reveal')
  }

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const from = prevRef.current
      prevRef.current = step
      if (from < 0) {
        ROSTER.forEach((h) => gsap.set(q(tok(h.id)), { x: START[h.id][0], y: START[h.id][1] }))
        gsap.set(q('.js-shield'), { x: 520, y: 470 })
        gsap.fromTo(q('.js-tok'), { autoAlpha: 0, scale: 0 }, { autoAlpha: 1, scale: 1, duration: 0.5, stagger: 0.05, delay: 0.5, ease: 'back.out(2)' })
        gsap.fromTo(q('.js-head > *'), { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.12, ease: EASE.cine, delay: 0.3 })
        for (let n = 1; n <= Math.min(step, 4); n++) play(n, true)
      } else if (step > from && step >= 1 && step <= 4) play(step)
    },
    { scope: root, dependencies: [step] },
  )

  const current = ev > 0 ? EVENTS[ev - 1] : null

  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
        <rect width="1600" height="900" fill="#0d1116" />
        <g stroke="#ffffff" strokeOpacity="0.04">
          {Array.from({ length: 33 }, (_, i) => (
            <line key={`v${i}`} x1={i * 50} y1="0" x2={i * 50} y2="900" />
          ))}
          {Array.from({ length: 19 }, (_, i) => (
            <line key={`h${i}`} x1="0" y1={i * 50} x2="1600" y2={i * 50} />
          ))}
        </g>
        {/* Pista y edificios */}
        <rect x="120" y="690" width="1360" height="110" fill="#1c2128" stroke="#3a424d" />
        <line x1="140" y1="745" x2="1460" y2="745" stroke="#d8dde2" strokeWidth="4" strokeDasharray="40 30" opacity="0.5" />
        <rect x="60" y="540" width="240" height="120" fill="#1a1f26" stroke="#3a424d" />
        <text x="180" y="608" textAnchor="middle" fill="#5f6a75" fontSize="22" className="font-hud" letterSpacing="6">
          HANGAR
        </text>
        <rect x="1280" y="540" width="260" height="120" fill="#1a1f26" stroke="#3a424d" />
        <text x="1410" y="608" textAnchor="middle" fill="#5f6a75" fontSize="22" className="font-hud" letterSpacing="6">
          TERMINAL
        </text>
        <circle cx="760" cy="100" r="28" fill="#1a1f26" stroke="#3a424d" />
        {[
          [700, 560],
          [820, 300],
        ].map(([x, y]) => (
          <path key={x} d={`M${x} ${y} l60 0 l-20 -12 l0 -30 l-10 0 l0 30 l-30 0 Z M${x + 10} ${y} l0 24 l12 0 l0 -24`} fill="#2a313a" opacity="0.8" />
        ))}

        {/* Efectos */}
        <circle className="js-giant-shadow" cx="540" cy="560" r="0" fill="#000" opacity="0.45" />
        <text className="js-giant-label invisible" x="540" y="430" textAnchor="middle" fill="#ffffff" fontSize="40" fontWeight="700">
          GIANT-MAN
        </text>
        <g className="js-webs" stroke="#ffffff" strokeWidth="2" fill="none">
          <path className="js-web invisible" d="M640 420 L520 470" strokeDasharray="400" />
          <path className="js-web invisible" d="M640 420 L560 380" strokeDasharray="400" />
          <path className="js-web invisible" d="M640 420 L600 520" strokeDasharray="400" />
        </g>
        <path className="js-beam invisible" d="M1040 240 L780 175 L900 200" stroke="#FFE07A" strokeWidth="5" fill="none" strokeDasharray="600" style={{ filter: 'drop-shadow(0 0 8px #FFE07A)' }} />
        <path className="js-fall invisible" d="M900 200 Q890 420 880 640" stroke="#9AA3AD" strokeWidth="3" fill="none" strokeDasharray="10 10" />
        <circle className="js-impact" cx="880" cy="640" r="0" fill="none" stroke="#ffffff" strokeWidth="3" />
        <g className="js-stun invisible">
          <path d="M400 370 L380 345 L395 340 L360 330" stroke="#6AD7FF" strokeWidth="3" fill="none" />
        </g>
        <g className="js-quinjet invisible">
          <path d="M300 250 l50 20 l-50 20 l10 -20 Z" fill="#8FA3B8" />
        </g>
        <g className="js-shield">
          <circle r="9" fill="#4F86FF" stroke="#ffffff" strokeWidth="2" />
          <circle r="3" fill="#ffffff" />
        </g>

        {/* Fichas */}
        {ROSTER.map((h) => (
          <g key={h.id} className={`js-tok js-tok-${h.id}`}>
            <circle r="18" fill={h.color} stroke={SIDE_COLOR[h.side]} strokeWidth="4" />
            <text y="6" textAnchor="middle" fontSize="15" fontWeight="700" fill="#0a0a0a" className="font-hud">
              {h.mono}
            </text>
          </g>
        ))}
      </svg>

      <div className="js-head pointer-events-none absolute left-[5cqw] top-[8cqh]">
        <p className="invisible font-hud text-[0.85cqw] font-bold uppercase tracking-[0.45em] text-[#F2C14E]">Leipzig · Alemania</p>
        <h2 className="invisible mt-[0.6cqh] font-display text-[3.6cqw] uppercase leading-none text-white">La batalla del aeropuerto</h2>
      </div>

      {/* Leyenda */}
      <div className="pointer-events-none absolute left-[5cqw] top-[20cqh] flex gap-[1.6cqw] font-hud text-[0.75cqw] font-bold uppercase tracking-[0.25em]">
        <span style={{ color: SIDE_COLOR.cap }}>● Team Cap</span>
        <span style={{ color: SIDE_COLOR.iron }}>● Team Iron Man</span>
      </div>

      {/* Momentos */}
      <div className="absolute right-[4cqw] top-[10cqh] flex w-[22cqw] flex-col gap-[0.8cqh]">
        {EVENTS.map((e) => {
          const enabled = e.n <= step
          return (
            <button
              key={e.n}
              type="button"
              disabled={!enabled}
              onClick={(evt) => {
                play(e.n)
                evt.currentTarget.blur()
              }}
              className="flex items-center gap-[0.8cqw] border bg-black/60 px-[1cqw] py-[1cqh] text-left transition-colors enabled:hover:bg-white/10 disabled:opacity-25"
              style={{ borderColor: ev === e.n ? e.color : 'rgb(255 255 255 / 0.15)' }}
            >
              <span className="font-display text-[1.6cqw] leading-none" style={{ color: e.color }}>
                {e.n}
              </span>
              <span className="font-hud text-[0.85cqw] font-bold uppercase tracking-[0.2em] text-white">{e.title}</span>
              {enabled && <span className="ml-auto font-hud text-[0.6cqw] uppercase tracking-[0.2em] text-white/40">Repetir</span>}
            </button>
          )
        })}
      </div>

      <div className="absolute bottom-[9cqh] left-[5cqw] w-[50cqw] border-l-[0.25cqw] bg-black/65 px-[1.6cqw] py-[1.6cqh]" style={{ borderColor: current?.color ?? '#F2C14E' }}>
        <p className="font-hud text-[0.8cqw] font-bold uppercase tracking-[0.4em]" style={{ color: current?.color ?? '#F2C14E' }}>
          {current ? `Momento ${current.n} · ${current.title}` : 'Frente a frente'}
        </p>
        <p className="mt-[0.6cqh] font-body text-[1.25cqw] leading-snug text-white/90">
          {current?.text ?? 'Dos equipos de amigos, uno frente al otro. Ninguno quiere matar a nadie… pero ninguno piensa ceder.'}
        </p>
      </div>
    </div>
  )
}
