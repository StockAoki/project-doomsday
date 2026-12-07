import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { useEffect, useRef, useState } from 'react'
import { EASE } from '../../../animations/presets'
import { setAtmosphere } from '../../../engine/atmosphere'
import { audio } from '../../../engine/audio'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { useStore } from '../../../lib/createStore'
import { Corners } from '../../../scenes/kit/Kit'
import { usePrevStep } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { accordsSide, decisions, SIDE_COLOR, SIDE_LABEL, type Side } from './decisions'
import { Portrait } from './kit04'
import { ROSTER_BY_ID, TEAM_CAP, TEAM_IRON, type RosterHero, type RosterId } from './roster'

/* ═══════════════════════════════════════════════════════════════
   Escena 11 · Team Iron Man vs. Team Cap
   Selección de personajes estilo juego de lucha. La decisión de los
   Acuerdos (escena 8) marca "tu equipo": se ilumina, se preselecciona
   a su líder y las teclas 1–6 recorren ese equipo.
   Paso 1 (o botón "¡Al aeropuerto!"): transición cinematográfica.
   ═══════════════════════════════════════════════════════════════ */

export const TEAM_STEPS = 2

const STAT_NAMES = ['Poder', 'Agilidad', 'Estrategia']

function Grid({ team, side, mine, sel, onPick }: { team: RosterHero[]; side: Side; mine: boolean; sel: RosterId; onPick: (id: RosterId) => void }) {
  const color = SIDE_COLOR[side]
  return (
    <div className={`js-team-${side} absolute top-[17cqh] w-[24cqw] ${side === 'iron' ? 'left-[4cqw]' : 'right-[4cqw]'}`}>
      <div className="flex items-center justify-between">
        <p className="font-display text-[2cqw] uppercase leading-none" style={{ color }}>
          {SIDE_LABEL[side]}
        </p>
        {mine && <span className="border px-[0.5cqw] font-hud text-[0.65cqw] font-bold uppercase tracking-[0.25em] text-white" style={{ borderColor: color, background: `${color}44` }}>Tu equipo</span>}
      </div>
      <div className="mt-[1.4cqh] grid grid-cols-3 gap-[0.6cqw]" style={{ filter: mine ? `drop-shadow(0 0 1cqw ${color}66)` : undefined }}>
        {team.map((h, i) => {
          const on = sel === h.id
          return (
            <button
              key={h.id}
              type="button"
              onClick={(e) => {
                onPick(h.id)
                e.currentTarget.blur()
              }}
              onMouseEnter={() => audio.sfx('hover')}
              className="js-slot relative aspect-[3/4] overflow-hidden border-2 transition-transform duration-200 hover:scale-105"
              style={{ borderColor: on ? '#ffffff' : `${color}66`, transform: on ? 'scale(1.06)' : undefined, boxShadow: on ? `0 0 1.6cqw ${color}` : undefined, clipPath: 'polygon(8% 0, 100% 0, 92% 100%, 0 100%)' }}
            >
              <Portrait hero={h} className="absolute inset-0 text-[1.3cqw]" />
              <span className="absolute inset-x-0 bottom-0 bg-black/70 py-[0.3cqh] text-center font-hud text-[0.6cqw] font-bold uppercase tracking-[0.1em] text-white">{h.alias}</span>
              {mine && <span className="absolute left-[0.6cqw] top-[0.3cqh] font-hud text-[0.65cqw] font-bold text-white/70">{i + 1}</span>}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export function TeamSelect({ step, active }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const prevRef = usePrevStep()
  const d = useStore(decisions)
  const side = accordsSide(d)
  const [sel, setSel] = useState<RosterId>(() => (d.pick && d.pick in ROSTER_BY_ID ? (d.pick as RosterId) : side === 'cap' ? 'cap' : 'iron-man'))
  const [go, setGo] = useState(false)
  const instantRef = useRef(false)
  const h = ROSTER_BY_ID[sel]

  const pick = (id: RosterId) => {
    setSel(id)
    decisions.set({ pick: id })
    audio.sfx('select')
  }

  useEffect(() => {
    if (!active || go) return
    const team = side === 'cap' ? TEAM_CAP : TEAM_IRON
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return
      const n = Number.parseInt(e.key, 10)
      if (n >= 1 && n <= 6) {
        e.stopPropagation()
        pick(team[n - 1].id)
      }
    }
    window.addEventListener('keydown', onKey, { capture: true })
    return () => window.removeEventListener('keydown', onKey, { capture: true })
  })

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const from = prevRef.current
      prevRef.current = step
      if (from < 0) {
        const tl = gsap.timeline({ delay: 0.3, defaults: { ease: EASE.cine } })
        tl.fromTo(q('.js-team-iron'), { autoAlpha: 0, x: -60 }, { autoAlpha: 1, x: 0, duration: 0.9 })
          .fromTo(q('.js-team-cap'), { autoAlpha: 0, x: 60 }, { autoAlpha: 1, x: 0, duration: 0.9 }, '<')
          .fromTo(q('.js-slot'), { autoAlpha: 0, scale: 0.7 }, { autoAlpha: 1, scale: 1, duration: 0.4, stagger: 0.04, ease: 'back.out(2)' }, '<0.2')
          .fromTo(q('.js-top > *'), { autoAlpha: 0, y: -10 }, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.1 }, 0)
          .add(() => audio.sfx('boot'), 0)
      }
      if (from < 1 && step >= 1) {
        instantRef.current = from < 0
        setGo(true)
      }
    },
    { scope: root, dependencies: [step] },
  )

  useGSAP(
    () => {
      gsap.fromTo('.js-preview-portrait', { autoAlpha: 0, x: 30 }, { autoAlpha: 1, x: 0, duration: 0.5, ease: EASE.cine })
      gsap.fromTo('.js-preview-text > *', { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.45, stagger: 0.05, ease: EASE.cine })
      gsap.fromTo('.js-bar', { scaleX: 0 }, { scaleX: 1, duration: 0.6, stagger: 0.08, ease: 'power3.out', transformOrigin: 'left center' })
    },
    { scope: root, dependencies: [sel] },
  )

  // Transición al aeropuerto
  useGSAP(
    () => {
      if (!go) return
      const q = gsap.utils.selector(root)
      const reduced = prefersReducedMotion()
      const tl = gsap.timeline({ defaults: { ease: EASE.cine } })
      tl.add(() => {
        audio.sfx('impact')
        setAtmosphere({ energy: 0.8 })
      })
        .to(q('.js-preview, .js-top, .js-go'), { autoAlpha: 0, duration: 0.3 })
        .to(q('.js-team-iron'), { x: '-30%', autoAlpha: 0, duration: 0.8, ease: EASE.in }, '<')
        .to(q('.js-team-cap'), { x: '30%', autoAlpha: 0, duration: 0.8, ease: EASE.in }, '<')
        .set(q('.js-vs-wrap'), { autoAlpha: 1 })
        .fromTo(q('.js-vs'), { scale: reduced ? 1 : 4, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.45, ease: 'power4.in' })
        .add(() => audio.sfx('thunder'))
        .fromTo(root.current, { x: reduced ? 0 : -12 }, { x: 0, duration: 0.6, ease: 'elastic.out(1.2, 0.2)' })
        .fromTo(q('.js-vs-side'), { autoAlpha: 0, x: (i) => (i === 0 ? -80 : 80) }, { autoAlpha: 1, x: 0, duration: 0.7 }, '<')
        .to(q('.js-vs-wrap'), { autoAlpha: 0, scale: 1.3, duration: 0.6, ease: EASE.in }, '+=1.1')
        .set(q('.js-airport'), { autoAlpha: 1 })
        .fromTo(q('.js-runway'), { scaleY: 0 }, { scaleY: 1, duration: 0.9, stagger: 0.05, transformOrigin: '50% 100%' })
        .fromTo(q('.js-airport-text > *'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.15 }, '<0.3')
        .add(() => setAtmosphere({ energy: 0.1 }))
      if (instantRef.current) tl.progress(1)
    },
    { scope: root, dependencies: [go] },
  )

  const color = SIDE_COLOR[h.side]
  const mySide: Side = side ?? 'iron'

  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <div className="js-top absolute inset-x-0 top-[8cqh] text-center">
        <p className="invisible font-hud text-[0.85cqw] font-bold uppercase tracking-[0.5em] text-white/60">Elige a tu héroe</p>
        <p className="invisible mt-[0.6cqh] font-hud text-[0.8cqw] font-bold uppercase tracking-[0.3em]" style={{ color: side ? SIDE_COLOR[side] : 'rgb(255 255 255 / 0.5)' }}>
          {side ? `${d.accords === 'firmar' ? 'Firmaste' : 'No firmaste'} los Acuerdos · ${SIDE_LABEL[side]}` : 'Aún no decidiste sobre los Acuerdos (escena 8)'}
        </p>
      </div>

      <Grid team={TEAM_IRON} side="iron" mine={mySide === 'iron' && Boolean(side)} sel={sel} onPick={pick} />
      <Grid team={TEAM_CAP} side="cap" mine={mySide === 'cap' && Boolean(side)} sel={sel} onPick={pick} />

      {/* Vista previa */}
      <div className="js-preview absolute bottom-[19cqh] left-[30cqw] right-[30cqw] top-[16cqh]">
        <div className="relative h-full overflow-hidden border" style={{ borderColor: `${color}88`, background: `linear-gradient(180deg, ${color}22, rgb(0 0 0 / 0.7))` }}>
          <div key={`p-${sel}`} className="js-preview-portrait absolute right-0 top-0 h-[46%] w-[44%]">
            <Portrait hero={h} className="h-full w-full text-[2.4cqw]" />
          </div>
          <div key={`t-${sel}`} className="js-preview-text absolute inset-0 px-[1.6cqw] pt-[2cqh]">
            <p className="font-hud text-[0.75cqw] font-bold uppercase tracking-[0.4em]" style={{ color }}>
              {SIDE_LABEL[h.side]}
            </p>
            <p className="mt-[0.6cqh] max-w-[55%] font-display text-[2.6cqw] uppercase leading-[0.95] text-white">{h.alias}</p>
            <p className="font-hud text-[0.85cqw] font-bold uppercase tracking-[0.2em] text-white/60">{h.name}</p>
            <div className="mt-[1.6cqh] flex max-w-[55%] flex-col gap-[0.6cqh]">
              {h.stats.map((v, i) => (
                <div key={STAT_NAMES[i]} className="flex items-center gap-[0.6cqw]">
                  <span className="w-[5cqw] font-hud text-[0.65cqw] font-bold uppercase tracking-[0.2em] text-white/55">{STAT_NAMES[i]}</span>
                  <span className="h-[0.8cqh] flex-1 bg-white/10">
                    <span className="js-bar block h-full" style={{ width: `${v * 10}%`, background: color }} />
                  </span>
                </div>
              ))}
            </div>
            <dl className="absolute inset-x-[1.6cqw] bottom-[2.4cqh] flex flex-col gap-[1.2cqh] border-t border-white/10 pt-[1.6cqh]">
              {[
                ['Habilidades', h.abilities],
                ['Historia', h.story],
                ['Motivación', h.motivation],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="font-hud text-[0.68cqw] font-bold uppercase tracking-[0.3em]" style={{ color }}>
                    {k}
                  </dt>
                  <dd className="font-body text-[1.08cqw] leading-snug text-white/85">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <Corners size="1cqw" className="border-white/40" />
        </div>
      </div>

      <button
        type="button"
        onClick={(e) => {
          setGo(true)
          e.currentTarget.blur()
        }}
        className="js-go absolute bottom-[10.5cqh] left-1/2 -translate-x-1/2 border-2 border-white/70 bg-black/60 px-[2cqw] py-[0.8cqh] font-display text-[1.5cqw] uppercase tracking-[0.1em] text-white transition-colors hover:bg-white/15"
      >
        ¡Al aeropuerto!
      </button>

      {/* VS */}
      <div className="js-vs-wrap invisible pointer-events-none absolute inset-0 flex items-center justify-center gap-[4cqw]">
        <p className="js-vs-side font-display text-[4cqw] uppercase" style={{ color: SIDE_COLOR.iron }}>
          Team Iron Man
        </p>
        <p className="js-vs font-display text-[10cqw] italic leading-none text-white" style={{ textShadow: '0 0 3cqw rgb(255 255 255 / 0.6)' }}>
          VS
        </p>
        <p className="js-vs-side font-display text-[4cqw] uppercase" style={{ color: SIDE_COLOR.cap }}>
          Team Cap
        </p>
      </div>

      {/* Aeropuerto */}
      <div className="js-airport invisible pointer-events-none absolute inset-0">
        <div className="absolute inset-x-0 bottom-0 h-[55%]" style={{ perspective: '40cqw' }}>
          {Array.from({ length: 9 }, (_, i) => (
            <span key={i} className="js-runway absolute bottom-0 w-[0.5cqw] bg-white/50" style={{ left: `${50 + (i - 4) * 4}%`, height: '100%', transform: `rotateX(70deg) skewX(${(i - 4) * -8}deg)`, opacity: i === 4 ? 0.9 : 0.25 }} />
          ))}
        </div>
        <div className="js-airport-text absolute inset-x-0 top-[28cqh] text-center">
          <p className="font-hud text-[1cqw] font-bold uppercase tracking-[0.6em] text-[#F2C14E]">Alemania</p>
          <p className="mt-[1.4cqh] font-display text-[6cqw] uppercase leading-none text-white">Aeropuerto de Leipzig</p>
          <p className="mt-[2cqh] font-hud text-[0.9cqw] font-bold uppercase tracking-[0.4em] text-white/45">Espacio · continuar</p>
        </div>
      </div>
    </div>
  )
}

