import { gsap } from 'gsap'
import { useRef, useState, type PointerEvent as ReactPointerEvent, type ReactNode } from 'react'
import { audio } from '../../../engine/audio'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { Corners } from '../../../scenes/kit/Kit'
import { useStepReveal } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { Portrait } from './kit04'
import { ROSTER_BY_ID } from './roster'

/* ═══════════════════════════════════════════════════════════════
   Escena 10 · Llegan nuevos héroes
   1 Spider-Man  · clic en su panel: lanza una telaraña
   2 Black Panther · clic: el traje absorbe energía; al llenarse, la libera
   3 Ant-Man · control de tamaño (partículas Pym)
   4 Su importancia futura (sin adelantar nada)
   ═══════════════════════════════════════════════════════════════ */

export const HEROES_STEPS = 5

const SPIDER = ROSTER_BY_ID.spider
const PANTHER = ROSTER_BY_ID.panther
const ANT = ROSTER_BY_ID['ant-man']

function Panel({ at, color, children }: { at: number; color: string; children: ReactNode }) {
  return (
    <div data-at={at} data-fx="rise" className="reveal-block relative h-full overflow-hidden border bg-black/50" style={{ borderColor: `${color}66` }}>
      {children}
      <Corners size="1cqw" className="border-white/30" />
    </div>
  )
}

function Info({ hero, kicker, lines }: { hero: typeof SPIDER; kicker: string; lines: string[] }) {
  return (
    <div className="pointer-events-none relative px-[1.4cqw] pt-[2cqh]">
      <p className="font-hud text-[0.75cqw] font-bold uppercase tracking-[0.35em]" style={{ color: hero.color }}>
        {kicker}
      </p>
      <p className="mt-[0.6cqh] font-display text-[2.4cqw] uppercase leading-none text-white">{hero.alias}</p>
      <p className="font-hud text-[0.85cqw] font-bold uppercase tracking-[0.2em] text-white/60">{hero.name}</p>
      <ul className="mt-[1.4cqh] flex flex-col gap-[0.8cqh]">
        {lines.map((l) => (
          <li key={l} className="font-body text-[1.05cqw] leading-snug text-white/85">
            · {l}
          </li>
        ))}
      </ul>
    </div>
  )
}

export function NewHeroes({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useStepReveal(root, step)
  const [webs, setWebs] = useState<{ x: number; y: number; id: number }[]>([])
  const [charge, setCharge] = useState(0)
  const [size, setSize] = useState(1)

  const web = (e: ReactPointerEvent<HTMLDivElement>) => {
    const b = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - b.left) / b.width) * 100
    const y = ((e.clientY - b.top) / b.height) * 100
    setWebs((w) => [...w.slice(-5), { x, y, id: Date.now() }])
    audio.sfx('whoosh')
  }

  const absorb = () => {
    const next = charge + 1
    audio.sfx('hover')
    if (next >= 5) {
      setCharge(0)
      audio.sfx('thunder')
      if (!prefersReducedMotion()) gsap.fromTo('.js-kinetic', { scale: 0.2, autoAlpha: 1 }, { scale: 5, autoAlpha: 0, duration: 1, ease: 'power2.out' })
    } else setCharge(next)
  }

  const sizeLabel = size < 0.3 ? 'Tamaño de una hormiga' : size < 1.4 ? 'Tamaño humano' : 'Giant-Man'

  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <div className="absolute left-[5cqw] top-[8cqh]">
        <p data-at="0" data-fx="fade" className="reveal-block font-hud text-[0.85cqw] font-bold uppercase tracking-[0.45em] text-[var(--act-accent)]">
          Capitán América: Civil War
        </p>
        <h2 data-at="0" data-fx="mask" className="reveal-block mt-[0.6cqh] font-display text-[3.6cqw] uppercase leading-none text-white">
          Llegan nuevos héroes
        </h2>
      </div>

      <div className="absolute bottom-[14cqh] left-[5cqw] right-[5cqw] top-[22cqh] grid grid-cols-3 gap-[1.6cqw]">
        {/* Spider-Man */}
        <Panel at={1} color={SPIDER.color}>
          <div className="absolute inset-0 cursor-crosshair" onPointerDown={web}>
            <Portrait hero={SPIDER} className="absolute bottom-0 right-0 h-[46%] w-[46%] text-[1.6cqw] opacity-80" />
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full">
              {webs.map((w) => (
                <g key={w.id}>
                  <line x1="78" y1="70" x2={w.x} y2={w.y} stroke="#ffffff" strokeWidth="0.4" vectorEffect="non-scaling-stroke" />
                  {[0, 45, 90, 135].map((a) => (
                    <line key={a} x1={w.x - Math.cos((a * Math.PI) / 180) * 3} y1={w.y - Math.sin((a * Math.PI) / 180) * 3} x2={w.x + Math.cos((a * Math.PI) / 180) * 3} y2={w.y + Math.sin((a * Math.PI) / 180) * 3} stroke="#ffffff" strokeWidth="0.3" vectorEffect="non-scaling-stroke" />
                  ))}
                </g>
              ))}
            </svg>
          </div>
          <Info
            hero={SPIDER}
            kicker="Queens · Nueva York"
            lines={['Un adolescente que oculta sus poderes.', 'Tony lo recluta en persona y le da un traje nuevo.', 'Fuerza, agilidad, sentido arácnido y lanzarredes que él mismo inventó.']}
          />
          <p className="pointer-events-none absolute bottom-[1.4cqh] left-[1.4cqw] font-hud text-[0.7cqw] font-bold uppercase tracking-[0.3em] text-white/40">Clic · lanzar telaraña</p>
        </Panel>

        {/* Black Panther */}
        <Panel at={2} color={PANTHER.color}>
          <Info
            hero={PANTHER}
            kicker="Wakanda"
            lines={['Príncipe de Wakanda, la nación más avanzada del mundo gracias al vibranium.', 'Su traje de vibranium absorbe la energía de los golpes.', "Su padre, el rey T'Chaka, murió en Viena: busca al culpable."]}
          />
          <button
            type="button"
            onClick={(e) => {
              absorb()
              e.currentTarget.blur()
            }}
            className="absolute bottom-[2cqh] left-1/2 grid size-[9cqw] -translate-x-1/2 place-items-center rounded-full border-2"
            style={{ borderColor: PANTHER.color, background: `radial-gradient(circle, ${PANTHER.color}${['11', '33', '55', '88', 'bb'][charge]}, transparent 70%)` }}
            aria-label="Cargar energía cinética"
          >
            <span className="js-kinetic pointer-events-none absolute inset-0 rounded-full border-4 opacity-0" style={{ borderColor: PANTHER.color }} />
            <span className="font-hud text-[0.7cqw] font-bold uppercase leading-tight tracking-[0.15em] text-white">
              Golpe
              <br />
              {charge}/5
            </span>
          </button>
        </Panel>

        {/* Ant-Man */}
        <Panel at={3} color={ANT.color}>
          <Info hero={ANT} kicker="San Francisco" lines={['Exladrón reformado y padre de una niña.', 'Las partículas Pym le permiten encogerse… o crecer.', 'Falcon lo recluta para el equipo de Steve.']} />
          <div className="absolute inset-x-[1.4cqw] bottom-[2cqh]">
            <div className="relative h-[13cqh] overflow-hidden border-b border-white/20">
              <svg viewBox="0 0 40 60" className="absolute bottom-0 left-1/2 h-[90%] transition-transform duration-300" style={{ transform: `translateX(-50%) scale(${Math.min(size, 1.9)})`, transformOrigin: '50% 100%' }} aria-hidden>
                <circle cx="20" cy="10" r="8" fill={ANT.color} />
                <path d="M6 60 Q6 24 20 20 Q34 24 34 60 Z" fill={ANT.color} />
              </svg>
            </div>
            <label className="mt-[1cqh] flex items-center gap-[0.8cqw]">
              <input
                type="range"
                min={0.08}
                max={3}
                step={0.01}
                value={size}
                onChange={(e) => setSize(Number(e.target.value))}
                onPointerUp={(e) => {
                  e.currentTarget.blur()
                  audio.sfx(size > 1.4 ? 'impact' : 'whoosh')
                }}
                className="flex-1 cursor-pointer"
                style={{ accentColor: ANT.color }}
                aria-label="Tamaño de Ant-Man"
              />
              <span className="w-[9cqw] text-right font-hud text-[0.75cqw] font-bold uppercase tracking-[0.15em] text-white/80">{sizeLabel}</span>
            </label>
          </div>
        </Panel>
      </div>

      <p data-at="4" data-fx="rise" className="reveal-block absolute inset-x-0 bottom-[8cqh] text-center font-body text-[1.35cqw] italic text-[#F2C14E]">
        Tres recién llegados que tendrán un papel enorme en lo que está por venir.
      </p>
    </div>
  )
}
