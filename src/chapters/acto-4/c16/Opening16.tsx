import { gsap } from 'gsap'
import { useEffect, useRef, useState } from 'react'
import { audio } from '../../../engine/audio'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { Caveat } from '../../acto-3/c12/kit12'
import { useBeats } from '../../acto-3/c12/useBeats'
import { FourMark } from '../../acto-3/c14/kit14'
import { MultiverseTree } from '../../shared/loki/MultiverseTree'
import { createTreeCtl } from '../../shared/loki/treeModel'
import { Source } from '../../shared/tva/TvaKit'
import { ORIGIN } from './content16'
import { CAST16, CREAM, FF, FOUR_COLOR, type FourId, MEDIA16, ORANGE, PAL16, sfx16, SKY } from './data16'
import { Figure16, Head16, Official, RetroCity, RetroPanel, RetroShip, Stars } from './kit16'

/* ═══════════════════════════════════════════════════════════════
   Escenas 1–2 del Capítulo 16: bienvenidos a Tierra-828 y la misión
   que cambió cuatro vidas.
   ═══════════════════════════════════════════════════════════════ */

/* ───────────── Escena 1 · Bienvenidos a Tierra-828 ───────────── */

export const EARTH_STEPS = 6

export function Earth828({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [ctl] = useState(() => createTreeCtl({ growth: 1, zoom: 34, throne: 1 }))
  useEffect(() => {
    const z = [40, 22, 22, 22, 22, 22][Math.max(0, Math.min(step, 5))]
    const tw = gsap.to(ctl, { zoom: z, duration: prefersReducedMotion() ? 0.3 : 5, ease: 'power2.inOut' })
    return () => {
      tw.kill()
    }
  }, [step, ctl])
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL16.cosmic, mode: 'cosmic', intensity: 0.28 })
      tl.fromTo(q('.js-tree'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.4 }, 0).fromTo(q('.js-xmen'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1 }, 0.6)
    }
    if (reached(1)) tl.to(q('.js-xmen'), { autoAlpha: 0, x: -40, duration: 1.2 }, 0).fromTo(q('.js-orb'), { autoAlpha: 0, scale: 0.2 }, { autoAlpha: 1, scale: 1, duration: reduced ? 0.3 : 2.2, ease: 'power3.out' }, 0.6).add(() => audio.sfx('reveal'), 0.6)
    if (reached(2)) tl.to(q('.js-orb'), { autoAlpha: 0.25, duration: 0.8 }, 0).fromTo(q('.js-line'), { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.9 }, 0.3)
    if (reached(3)) {
      deferAtmosphere({ palette: PAL16.retro, mode: 'cosmic', intensity: 0.15 })
      tl.to(q('.js-lines, .js-orb'), { autoAlpha: 0, duration: 0.6 }, 0)
        .to(q('.js-tree'), { autoAlpha: 0, duration: 1 }, 0)
        .fromTo(q('.js-city'), { autoAlpha: 0, scale: 1.12 }, { autoAlpha: 1, scale: 1, duration: reduced ? 0.3 : 2.6 }, 0.2)
        .add(() => sfx16('tv'), 0.4)
    }
    if (reached(5)) tl.to(q('.js-info'), { autoAlpha: 0, duration: 0.6 }, 0).to(q('.js-city'), { autoAlpha: 0.35, duration: 1 }, 0).fromTo(q('.js-four'), { autoAlpha: 0, scale: 0.4, rotate: -20 }, { autoAlpha: 1, scale: 1, rotate: 0, duration: reduced ? 0.3 : 1.4, ease: 'back.out(1.6)' }, 0.3).fromTo(q('.js-title > *'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.4 }, 0.9)
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <MultiverseTree ctl={ctl} className="js-tree invisible absolute inset-0" />
      <p className="js-xmen invisible absolute left-[6cqw] top-[40cqh] font-mono text-[0.8cqw] uppercase tracking-[0.3em] text-[#FFC72C]/80">← La realidad de los X-Men (Capítulo 15)</p>
      <p className="js-s0 invisible absolute inset-x-0 top-[7cqh] text-center font-mono text-[0.9cqw] uppercase tracking-[0.5em] text-[#BFD4FF]">Una nueva ramificación</p>
      <div className="js-orb invisible absolute right-[14cqw] top-[24cqh] flex flex-col items-center">
        <div className="size-[13cqh] rounded-full" style={{ background: `radial-gradient(circle at 40% 35%, #FFFFFF, ${SKY} 35%, #1E5A6E 70%, transparent 72%)`, boxShadow: `0 0 4cqw ${SKY}aa` }} />
        <p className="mt-[1cqh] font-display text-[1.8cqw] uppercase leading-none text-white">Tierra-828</p>
        <p className="mt-[0.4cqh] font-mono text-[0.55cqw] uppercase tracking-[0.2em] text-white/55">Representación conceptual · posición no oficial</p>
      </div>
      <div className="js-lines pointer-events-none absolute inset-x-0 top-[36cqh] text-center">
        <p className="js-line invisible font-display text-[5cqw] uppercase italic leading-none text-white" style={{ textShadow: `0 0 2cqw ${SKY}` }}>
          Tierra-828
        </p>
        <p className="js-line invisible mt-[2cqh] font-display text-[2.6cqw] uppercase leading-none" style={{ color: CREAM }}>
          Un mundo diferente.
        </p>
        <p className="js-line invisible mt-[1.4cqh] font-display text-[2.6cqw] uppercase leading-none" style={{ color: ORANGE }}>
          Una familia extraordinaria.
        </p>
      </div>
      <div className="js-city invisible absolute inset-0">
        <Official src={MEDIA16.city} alt="Tierra-828" className="absolute inset-0 h-full w-full object-cover">
          <RetroCity className="absolute inset-0 h-full w-full" />
        </Official>
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
      </div>
      <div className="js-info js-s3 invisible absolute left-[4cqw] top-[6cqh]">
        <p className="inline-block rounded-full bg-[#F6F1E4] px-[1cqw] py-[0.3cqh] font-hud text-[0.8cqw] font-bold uppercase tracking-[0.35em] text-[#0B2433]">Nueva York · Tierra-828</p>
        <p className="mt-[0.8cqh] max-w-[34cqw] font-body text-[1cqw] leading-snug text-white" style={{ textShadow: '0 0 0.6cqw #000' }}>
          Una ciudad inspirada en el futuro que imaginaban los años 60: coches voladores, monorraíles, torres redondeadas y televisores en cada casa.
        </p>
        <p className="mt-[0.4cqh] font-mono text-[0.55cqw] uppercase tracking-[0.15em] text-white/60">Ilustración propia de la presentación</p>
      </div>
      <div className="js-info js-s4 invisible absolute bottom-[12cqh] right-[4cqw] w-[40cqw]">
        <RetroPanel title="Ficha de la realidad" code="T-828" color={SKY}>
          <ul className="space-y-[0.7cqh] font-body text-[0.98cqw] leading-snug text-white/90">
            <li>· Los Cuatro Fantásticos de esta película viven en <b className="text-white">Tierra-828</b>, una realidad distinta de Tierra-616.</li>
            <li>· <b className="text-white">No son el mismo equipo</b> que aparecía en las películas anteriores de los Cuatro Fantásticos: es otra versión, con otra historia.</li>
            <li>· Aquí son famosos: el mundo entero conoce a la familia.</li>
          </ul>
          <Source kind="film" className="mt-[0.8cqh]" />
        </RetroPanel>
      </div>
      <FourMark className="js-four invisible absolute left-1/2 top-[14cqh] size-[22cqh] -translate-x-1/2" color={FF} style={{ filter: `drop-shadow(0 0 1.4cqw ${FF})` }} />
      <div className="js-title pointer-events-none absolute inset-x-0 top-[44cqh] text-center">
        <p className="invisible font-mono text-[1cqw] uppercase tracking-[0.6em] text-[#9FC8FF]">Acto IV · Capítulo 16</p>
        <p className="invisible mt-[1cqh] font-display text-[4.4cqw] uppercase italic leading-none text-white">Los Cuatro Fantásticos</p>
        <p className="invisible mt-[1cqh] font-hud text-[1.2cqw] font-bold uppercase tracking-[0.4em]" style={{ color: CREAM }}>
          The Fantastic Four: First Steps (2025)
        </p>
      </div>
    </div>
  )
}

/* ───────────── Escena 2 · Una misión que cambió cuatro vidas ───────────── */

export const MISSION_STEPS = 5

function Reacting({ id, on, color }: { id: FourId; on: boolean; color: string }) {
  if (id === 'reed') return <Figure16 pose={on ? 'stretch' : 'stand'} color={color} glow={on ? color : undefined} className="h-full w-full" />
  if (id === 'sue')
    return (
      <div className="relative h-full w-full">
        <Figure16 color={color} className="h-full w-full transition-opacity duration-1000" style={{ opacity: on ? 0.25 : 1 }} />
        <span className="absolute inset-[-8%] rounded-full border-2 transition-opacity duration-1000" style={{ opacity: on ? 0.9 : 0, borderColor: color, boxShadow: `0 0 2cqw ${color}, inset 0 0 2cqw ${color}66` }} />
      </div>
    )
  if (id === 'johnny')
    return (
      <div className="relative h-full w-full">
        <span className="c16-flicker absolute inset-[-12%] rounded-full transition-opacity duration-700" style={{ opacity: on ? 1 : 0, background: `radial-gradient(ellipse at 50% 55%, #FFE2A0 0%, ${color} 35%, transparent 70%)` }} />
        <Figure16 color={on ? '#FFE2A0' : color} fill={on ? '#3a1408' : undefined} className="relative h-full w-full" />
      </div>
    )
  return (
    <div className="relative h-full w-full">
      <Figure16 pose={on ? 'heavy' : 'stand'} color={color} fill={on ? '#4a2a14' : undefined} className="h-full w-full" />
      {on && (
        <svg viewBox="0 0 100 190" className="absolute inset-0 h-full w-full" aria-hidden>
          {Array.from({ length: 14 }, (_, i) => (
            <path key={i} d={`M${30 + (i % 4) * 12} ${46 + Math.floor(i / 4) * 22} l9 -3 l5 8 l-6 7 l-9 -2 z`} fill={color} opacity="0.55" stroke="#1a0c04" strokeWidth="0.8" />
          ))}
        </svg>
      )}
    </div>
  )
}

export function TheMission({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [pick, setPick] = useState<FourId | null>(null)
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL16.space, mode: 'cosmic', intensity: 0.25 })
      if (!reduced) tl.fromTo(q('.js-ship'), { x: () => -(root.current?.clientWidth ?? 1600) * 0.35 }, { x: 0, duration: 3, ease: 'power2.out' }, 0)
    }
    if (reached(1)) tl.add(() => sfx16('galactus'), 0).fromTo(q('.js-wave'), { autoAlpha: 0, scaleX: 0.1 }, { autoAlpha: 1, scaleX: 1, duration: reduced ? 0.3 : 1.6, ease: 'power2.out' }, 0).to(q('.js-wave'), { autoAlpha: 0.35, duration: 1 }, 1.8)
    if (reached(2)) tl.to(q('.js-space'), { autoAlpha: 0.07, duration: 0.8 }, 0).fromTo(q('.js-fig'), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.3 }, 0.2)
  })
  const reacted = step >= 2
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden bg-[#02030a]">
      <div className="js-space absolute inset-0">
        <Stars n={110} />
        <div className="js-wave invisible absolute left-[30cqw] top-[18cqh] h-[50cqh] w-[70cqw] origin-left rounded-[50%]" style={{ background: `radial-gradient(ellipse at 100% 50%, #C8B4FF88, #7A4AC833 45%, transparent 70%)`, filter: 'blur(0.6cqw)' }} />
        <RetroShip className="js-ship absolute left-[22cqw] top-[38cqh] h-[12cqh]" />
      </div>
      <Head16 kicker="Escena 2 · El origen, en resumen" title="Una misión que cambió cuatro vidas" color={SKY} />
      <div className="js-s1 invisible absolute right-[4cqw] top-[7cqh] w-[34cqw]">
        <RetroPanel color={ORANGE}>
          <p className="font-body text-[1cqw] leading-snug text-white/90">Reed, Sue, Johnny y Ben viajaron al espacio en una misión. Durante el viaje quedaron expuestos a <b className="text-white">radiación cósmica</b>… y cada uno cambió de una forma distinta.</p>
          <Source kind="film" className="mt-[0.6cqh]" />
        </RetroPanel>
      </div>
      <div className="absolute inset-x-[8cqw] top-[30cqh] flex justify-between">
        {ORIGIN.map((o) => {
          const c = FOUR_COLOR[o.id]
          return (
            <button key={o.id} type="button" disabled={!reacted} onClick={(e) => (setPick(o.id), audio.sfx('select'), e.currentTarget.blur())} className="js-fig invisible flex w-[17cqw] flex-col items-center">
              <div className="h-[34cqh] w-[10cqw]">
                <Reacting id={o.id} on={reacted} color={c} />
              </div>
              <p className="mt-[1cqh] font-hud text-[1cqw] font-bold uppercase tracking-[0.15em] text-white">{CAST16[o.id].name.split(' / ')[0]}</p>
              <p className="font-mono text-[0.6cqw] uppercase tracking-[0.12em]" style={{ color: c }}>
                {o.power}
              </p>
            </button>
          )
        })}
      </div>
      {reacted && (
        <div className="absolute bottom-[12cqh] left-[8cqw] w-[40cqw]">
          <p className="font-mono text-[0.6cqw] uppercase tracking-[0.25em] text-white/50">Toca una silueta</p>
          <p className="mt-[0.4cqh] font-body text-[1.05cqw] text-white/90">{pick ? ORIGIN.find((o) => o.id === pick)?.react : 'Cuatro personas, la misma energía, cuatro reacciones diferentes.'}</p>
          <p className="mt-[0.3cqh] font-mono text-[0.55cqw] uppercase tracking-[0.15em] text-[#7FC8FF]">Representación visual · no es una explicación científica</p>
        </div>
      )}
      <div className="js-s3 invisible absolute bottom-[12cqh] right-[4cqw] w-[38cqw] space-y-[0.8cqh]">
        <Caveat color={ORANGE}>La película no es una historia de origen: comienza cuando el equipo lleva años establecido (unos cuatro años después de la misión). El origen se presenta como un resumen.</Caveat>
        <Source kind="film" />
      </div>
      <p className="js-s4 invisible absolute inset-x-0 top-[22cqh] text-center font-display text-[2.2cqw] uppercase italic leading-none" style={{ color: CREAM }}>
        Así nacieron los Cuatro Fantásticos.
      </p>
    </div>
  )
}
