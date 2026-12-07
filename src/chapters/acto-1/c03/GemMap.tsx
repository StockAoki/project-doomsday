import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { useEffect, useRef, useState } from 'react'
import { EASE } from '../../../animations/presets'
import { audio } from '../../../engine/audio'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { Corners } from '../../../scenes/kit/Kit'
import { usePrevStep } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { GemIcon } from './GemIcon'
import { GEMS, type GemId } from './gemData'

/* ═══════════════════════════════════════════════════════════════
   Escena 10 · ¿Quién tiene cada gema?
   Mapa cósmico interactivo (SVG). Situación conocida JUSTO ANTES de
   Avengers: Infinity War. Clic en un lugar, en la línea temporal o
   teclas 1–6 para consultar su ficha.
   ═══════════════════════════════════════════════════════════════ */

export const MAP_STEPS = 1

interface Entry {
  place: string
  holder: string
  since: string
  context: string
  /** Posición del marcador en el mapa (viewBox 1000×600). */
  x: number
  y: number
}

const ENTRIES: Record<GemId, Entry> = {
  espacio: {
    place: 'Asgard',
    holder: 'Bóveda de Odín',
    since: '2012',
    context: 'Thor lo llevó a Asgard tras la batalla de Nueva York. Allí estuvo hasta la destrucción de Asgard.',
    x: 205,
    y: 150,
  },
  mente: {
    place: 'Tierra',
    holder: 'Vision',
    since: '2015',
    context: 'La gema forma parte de Vision. Cómo llegó hasta él lo veremos en el Capítulo 04.',
    x: 450,
    y: 330,
  },
  realidad: {
    place: 'Knowhere',
    holder: 'El Coleccionista',
    since: '2013',
    context: 'Tras derrotar a Malekith, Asgard se la confió: no era prudente guardar dos gemas juntas.',
    x: 790,
    y: 135,
  },
  poder: {
    place: 'Xandar',
    holder: 'Nova Corps',
    since: '2014',
    context: 'Custodiada en Xandar después de que los Guardianes derrotaran a Ronan.',
    x: 815,
    y: 440,
  },
  tiempo: {
    place: 'Tierra',
    holder: 'Doctor Strange',
    since: '2016',
    context: 'Strange protege el Ojo de Agamotto desde el Sanctum Sanctorum de Nueva York.',
    x: 540,
    y: 360,
  },
  alma: {
    place: 'Desconocida',
    holder: 'Nadie lo sabe',
    since: '¿?',
    context: 'Su paradero es un misterio para casi todos. Muy pocos conocen su secreto.',
    x: 175,
    y: 470,
  },
}

const ORDER: GemId[] = ['espacio', 'realidad', 'poder', 'mente', 'tiempo', 'alma']

function buildStars() {
  return Array.from({ length: 140 }, () => ({ x: Math.random() * 1000, y: Math.random() * 600, r: 0.4 + Math.random() * 1.2, o: 0.2 + Math.random() * 0.6 }))
}

function MapArt({ stars }: { stars: { x: number; y: number; r: number; o: number }[] }) {
  return (
    <g>
      <defs>
        <radialGradient id="c03-neb-a">
          <stop offset="0" stopColor="#5a2a9a" stopOpacity="0.45" />
          <stop offset="1" stopColor="#5a2a9a" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="c03-neb-b">
          <stop offset="0" stopColor="#1f4fa8" stopOpacity="0.4" />
          <stop offset="1" stopColor="#1f4fa8" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="c03-earth" cx="35%" cy="35%">
          <stop offset="0" stopColor="#9fd8ff" />
          <stop offset="0.5" stopColor="#2a7fc9" />
          <stop offset="1" stopColor="#0b2a55" />
        </radialGradient>
        <radialGradient id="c03-xandar" cx="35%" cy="35%">
          <stop offset="0" stopColor="#e6d3ff" />
          <stop offset="0.5" stopColor="#7a52c9" />
          <stop offset="1" stopColor="#23104d" />
        </radialGradient>
        <radialGradient id="c03-fog">
          <stop offset="0" stopColor="#ff8a1f" stopOpacity="0.35" />
          <stop offset="1" stopColor="#ff8a1f" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="300" cy="200" rx="360" ry="220" fill="url(#c03-neb-a)" />
      <ellipse cx="760" cy="400" rx="320" ry="220" fill="url(#c03-neb-b)" />
      {stars.map((s, i) => (
        <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#dfe6ff" opacity={s.o} />
      ))}

      {/* Rutas */}
      <g className="js-routes" fill="none" stroke="#ffffff" strokeOpacity="0.16" strokeDasharray="4 8">
        <path d="M205 150 Q330 220 450 330" />
        <path d="M495 345 Q660 260 790 135" />
        <path d="M495 345 Q680 420 815 440" />
        <path d="M790 135 Q850 290 815 440" />
        <path d="M205 150 Q120 320 175 470" />
      </g>

      {/* Asgard: plataforma flotante */}
      <g className="js-place">
        <ellipse cx="205" cy="168" rx="70" ry="14" fill="#2a2414" stroke="#d9b45a" strokeOpacity="0.7" />
        <path d="M150 166 L160 120 L170 166 M185 166 L197 92 L209 166 M222 166 L232 112 L242 166" fill="#d9b45a" fillOpacity="0.25" stroke="#d9b45a" strokeOpacity="0.7" />
        <path d="M145 170 Q205 210 265 170" fill="none" stroke="#d9b45a" strokeOpacity="0.35" />
      </g>
      {/* Tierra */}
      <g className="js-place">
        <circle cx="495" cy="345" r="54" fill="url(#c03-earth)" />
        <circle cx="495" cy="345" r="60" fill="none" stroke="#8fd0ff" strokeOpacity="0.3" />
      </g>
      {/* Knowhere: la cabeza de un ser celestial */}
      <g className="js-place">
        <path d="M740 120 Q750 80 800 78 Q850 82 852 128 Q850 160 826 168 L818 186 L782 186 L776 168 Q744 160 740 120 Z" fill="#3a2f2a" stroke="#c79a7a" strokeOpacity="0.6" />
        <circle cx="782" cy="120" r="6" fill="#ffb36a" opacity="0.7" />
        <circle cx="818" cy="120" r="6" fill="#ffb36a" opacity="0.7" />
      </g>
      {/* Xandar */}
      <g className="js-place">
        <circle cx="815" cy="440" r="44" fill="url(#c03-xandar)" />
        <ellipse cx="815" cy="440" rx="72" ry="14" fill="none" stroke="#c9a2ff" strokeOpacity="0.5" transform="rotate(-14 815 440)" />
      </g>
      {/* Lo desconocido */}
      <g className="js-place">
        <ellipse cx="175" cy="470" rx="90" ry="60" fill="url(#c03-fog)" />
        <text x="175" y="486" textAnchor="middle" fontSize="44" fill="#ffb36a" fillOpacity="0.5" className="font-display">
          ?
        </text>
      </g>
    </g>
  )
}

export function GemMap({ step, active }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const prevRef = usePrevStep()
  const [stars] = useState(buildStars)
  const [sel, setSel] = useState<GemId>('espacio')
  const g = GEMS.find((x) => x.id === sel)!
  const e = ENTRIES[sel]

  const choose = (id: GemId) => {
    if (id === sel) return
    setSel(id)
    audio.sfx('scan')
  }

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const from = prevRef.current
      prevRef.current = step
      if (!(from < 0 && step >= 0)) return
      const reduced = prefersReducedMotion()
      const tl = gsap.timeline({ delay: 0.3, defaults: { ease: EASE.cine } })
      tl.fromTo(q('.js-head > *'), { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.1 })
        .fromTo(q('.js-map'), { autoAlpha: 0, scale: reduced ? 1 : 1.06 }, { autoAlpha: 1, scale: 1, duration: 1.4 }, '<0.2')
        .fromTo(q('.js-place'), { autoAlpha: 0, scale: 0.6, transformOrigin: '50% 50%' }, { autoAlpha: 1, scale: 1, duration: 0.8, stagger: 0.12, ease: 'back.out(1.6)' }, '-=0.9')
        .fromTo(q('.js-marker'), { autoAlpha: 0, y: -14 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.08, onStart: () => audio.sfx('reveal') }, '-=0.4')
        .fromTo(q('.js-side, .js-time'), { autoAlpha: 0, x: 20 }, { autoAlpha: 1, x: 0, duration: 0.9, stagger: 0.15 }, '-=0.4')
    },
    { scope: root, dependencies: [step] },
  )

  useGSAP(
    () => {
      gsap.fromTo('.js-side-body > *', { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.07, ease: EASE.cine })
    },
    { scope: root, dependencies: [sel] },
  )

  useEffect(() => {
    if (!active) return
    const onKey = (ev: KeyboardEvent) => {
      if (ev.ctrlKey || ev.metaKey || ev.altKey) return
      const n = Number.parseInt(ev.key, 10)
      if (n >= 1 && n <= 6) {
        ev.stopPropagation()
        choose(GEMS[n - 1].id)
      }
    }
    window.addEventListener('keydown', onKey, { capture: true })
    return () => window.removeEventListener('keydown', onKey, { capture: true })
  })

  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <div className="js-head absolute left-[5cqw] top-[9cqh]">
        <p className="invisible font-hud text-[0.9cqw] font-bold uppercase tracking-[0.45em] text-[var(--act-accent)]">Mapa de custodia</p>
        <h2 className="invisible mt-[0.8cqh] font-display text-[3.4cqw] uppercase leading-none text-white">¿Quién tiene cada gema?</h2>
        <p className="invisible mt-[1cqh] inline-flex items-center gap-[0.6cqw] border border-[#F2C14E]/50 bg-[#F2C14E]/10 px-[0.9cqw] py-[0.5cqh] font-hud text-[0.8cqw] font-bold uppercase tracking-[0.22em] text-[#F2C14E]">
          Situación conocida justo antes de Avengers: Infinity War
        </p>
      </div>

      {/* Mapa */}
      <div className="js-map invisible absolute left-[5cqw] top-[24cqh] aspect-[1000/600] w-[52cqw]">
        <svg viewBox="0 0 1000 600" className="absolute inset-0 h-full w-full" aria-hidden>
          <MapArt stars={stars} />
        </svg>
        {GEMS.map((gem, i) => {
          const en = ENTRIES[gem.id]
          const on = gem.id === sel
          return (
            <button
              key={gem.id}
              type="button"
              onClick={(ev) => {
                choose(gem.id)
                ev.currentTarget.blur()
              }}
              onMouseEnter={() => audio.sfx('hover')}
              className="js-marker group absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${en.x / 10}%`, top: `${(en.y / 600) * 100}%` }}
              aria-label={`${gem.full}: ${en.place}`}
            >
              <span
                className={`absolute left-1/2 top-1/2 size-[4.4cqw] -translate-x-1/2 -translate-y-1/2 rounded-full border ${on ? 'animate-ping' : ''}`}
                style={{ borderColor: gem.color, opacity: on ? 0.5 : 0 }}
              />
              <GemIcon gem={gem} className={`relative transition-transform duration-300 group-hover:scale-125 ${on ? 'size-[3.4cqw]' : 'size-[2.4cqw]'}`} />
              <span className="absolute left-1/2 top-[calc(100%+0.2cqh)] -translate-x-1/2 whitespace-nowrap font-hud text-[0.72cqw] font-bold uppercase tracking-[0.18em]" style={{ color: on ? '#fff' : `${gem.color}` }}>
                {i + 1} · {en.place}
              </span>
            </button>
          )
        })}
      </div>

      {/* Línea temporal */}
      <div className="js-time invisible absolute bottom-[8cqh] left-[6cqw] w-[50cqw]">
        <div className="relative h-px bg-white/20" />
        <div className="mt-[-1.1cqh] flex justify-between">
          {ORDER.map((id) => {
            const gem = GEMS.find((x) => x.id === id)!
            const on = id === sel
            return (
              <button
                key={id}
                type="button"
                onClick={(ev) => {
                  choose(id)
                  ev.currentTarget.blur()
                }}
                className="flex flex-col items-center"
              >
                <span className="size-[2.2cqh] rotate-45 border-2 transition-all" style={{ borderColor: gem.color, background: on ? gem.color : '#05030a', boxShadow: on ? `0 0 1cqw ${gem.color}` : undefined }} />
                <span className="mt-[0.8cqh] font-display text-[1.3cqw] leading-none" style={{ color: on ? '#fff' : 'rgb(255 255 255 / 0.6)' }}>
                  {ENTRIES[id].since}
                </span>
                <span className="mt-[0.4cqh] font-hud text-[0.66cqw] font-bold uppercase tracking-[0.18em]" style={{ color: gem.color }}>
                  {gem.name}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Ficha */}
      <div className="js-side invisible absolute right-[5cqw] top-[25cqh] w-[29cqw] border bg-black/50 px-[2cqw] py-[3cqh]" style={{ borderColor: `${g.color}55` }}>
        <div key={sel} className="js-side-body">
          <div className="flex items-center gap-[1cqw]">
            <GemIcon gem={g} className="size-[4cqw]" />
            <div>
              <p className="font-hud text-[0.75cqw] font-bold uppercase tracking-[0.35em]" style={{ color: g.color }}>
                {g.full}
              </p>
              <p className="font-display text-[2.6cqw] uppercase leading-none text-white">{e.place}</p>
            </div>
          </div>
          <dl className="mt-[2.4cqh] flex flex-col gap-[1.2cqh]">
            {[
              ['Custodio', e.holder],
              ['Desde', e.since],
            ].map(([k, v]) => (
              <div key={k} className="grid grid-cols-[7cqw_1fr] items-baseline border-t border-white/10 pt-[1cqh]">
                <dt className="font-hud text-[0.75cqw] font-bold uppercase tracking-[0.28em] text-white/45">{k}</dt>
                <dd className="font-body text-[1.3cqw] font-semibold text-white">{v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-[2cqh] font-body text-[1.12cqw] font-light leading-snug text-white/80">{e.context}</p>
          <p className="mt-[2.4cqh] border-l-2 pl-[0.8cqw] font-hud text-[0.7cqw] font-bold uppercase leading-relaxed tracking-[0.2em] text-white/45" style={{ borderColor: g.color }}>
            Algunas de estas ubicaciones cambiarán muy pronto.
          </p>
        </div>
        <Corners size="1cqw" className="border-white/40" />
      </div>
    </div>
  )
}
