import { useRef, useState } from 'react'
import { audio } from '../../../engine/audio'
import { useStore } from '../../../lib/createStore'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { Vitals } from '../../acto-1/c06/kit06'
import { Caveat } from '../../acto-3/c12/kit12'
import { useBeats } from '../../acto-3/c12/useBeats'
import { Source, TvaStamp } from '../../shared/tva/TvaKit'
import { CONTRIB, FRANKLIN_COMIC, FRANKLIN_MCU, WHY_FRANKLIN } from './content16'
import { addTo16, c16, CAST16, CREAM, FOUR, FOUR_COLOR, type FourId, FRANKLIN, GALACTUS, markOnce16, ORANGE, PAL16, REED, sfx16, SKY, SUE, SURFER } from './data16'
import { Colossus, Figure16, Head16, RetroCity, RetroPanel, Stars, WarmFrame } from './kit16'

/* ═══════════════════════════════════════════════════════════════
   Escenas 22–26 del Capítulo 16: la llegada de Galactus, la batalla
   por Tierra-828, el sacrificio de Silver Surfer, el poder de
   Franklin y por qué Franklin podría ser importante.
   ═══════════════════════════════════════════════════════════════ */

/* ───────────── Escena 22 · La llegada de Galactus ───────────── */

export const ARRIVAL_STEPS = 5

export function GalactusArrives({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    const H = () => root.current?.clientHeight ?? 900
    if (reached(0)) deferAtmosphere({ palette: PAL16.warm, mode: 'cosmic', intensity: 0.12 })
    if (reached(1)) {
      deferAtmosphere({ palette: PAL16.galactus, mode: 'cosmic', intensity: 0.3 })
      tl.add(() => sfx16('galactus'), 0)
        .fromTo(q('.js-giant'), { autoAlpha: 0, y: () => -H() * 0.5 }, { autoAlpha: 1, y: 0, duration: reduced ? 0.3 : 3.6, ease: 'power2.out' }, 0)
        .to(q('.js-dark'), { autoAlpha: 0.55, duration: 3 }, 0)
        .fromTo(q('.js-cam'), { x: 0 }, { x: reduced ? 0 : 5, duration: 0.07, repeat: reduced ? 0 : 9, yoyo: true, ease: 'none' }, 2.6)
        .set(q('.js-cam'), { x: 0 })
        .to(q('.js-cam'), { scale: reduced ? 1 : 1.06, duration: 4, ease: 'power1.inOut' }, 0)
    }
    if (reached(2)) tl.fromTo(q('.js-shadow'), { autoAlpha: 0, xPercent: -60 }, { autoAlpha: 0.8, xPercent: 0, duration: reduced ? 0.3 : 2.4, ease: 'power2.out' }, 0)
    if (reached(3)) tl.fromTo(q('.js-evac'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1 }, 0)
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden bg-black">
      <div className="js-cam absolute inset-0 origin-[50%_80%]">
        <RetroCity className="absolute inset-0 h-full w-full" />
        <div className="js-giant invisible absolute bottom-[14cqh] left-[34cqw] h-[78cqh] w-[33cqw]" style={{ filter: `drop-shadow(0 0 3cqw ${GALACTUS})` }}>
          <Colossus className="h-full w-full" />
        </div>
        <div className="js-dark invisible absolute inset-0 bg-[#0a0418]" />
        <div className="js-shadow invisible absolute inset-y-0 left-[10cqw] w-[80cqw]" style={{ background: 'radial-gradient(ellipse at 50% 100%, rgb(5 2 12 / 0.95), transparent 70%)' }} />
        <div className="js-evac invisible absolute bottom-[4cqh] left-0 right-0 h-[8cqh]">
          {Array.from({ length: 36 }, (_, i) => (
            <span key={i} className="c16-walk absolute bottom-0 h-[1.6cqh] w-[0.35cqw] rounded-full bg-[#F6F1E4]" style={{ left: `${(i * 29) % 100}%`, animationDelay: `${(i % 9) * -0.7}s`, opacity: 0.7 }} />
          ))}
          <span className="absolute bottom-0 right-[6cqw] h-[7cqh] w-[14cqw] rounded-t-full border-2" style={{ borderColor: SUE, background: 'rgb(159 216 255 / 0.12)', boxShadow: `0 0 1.6cqw ${SUE}` }} />
        </div>
      </div>
      <Head16 kicker="Escena 22 · Galactus llega a la Tierra" title="La llegada de Galactus" color={GALACTUS} />
      <p className="js-s1 invisible absolute right-[4cqw] top-[7cqh] font-mono text-[0.55cqw] uppercase tracking-[0.15em] text-white/50">Silueta original · representación de la presentación</p>
      <div className="js-s3 invisible absolute bottom-[14cqh] left-[4cqw] w-[30cqw]">
        <RetroPanel color={SUE} title="Evacuación" code="Proteger a la población">
          <p className="font-body text-[0.92cqw] leading-snug text-white/90">Mientras Galactus avanza, la prioridad es poner a salvo a la gente.</p>
        </RetroPanel>
      </div>
      <div className="js-s4 invisible absolute bottom-[14cqh] right-[4cqw] w-[38cqw]">
        <RetroPanel color={FRANKLIN} title="El último plan" code="Puente restante">
          <p className="font-body text-[0.98cqw] leading-snug text-white/90">Los Cuatro Fantásticos quieren atraer a Galactus hacia el puente que queda, usando el interés que tiene por Franklin.</p>
          <Source kind="film" className="mt-[0.5cqh]" />
        </RetroPanel>
      </div>
    </div>
  )
}

/* ───────────── Escena 23 · La batalla por Tierra-828 ───────────── */

export const BATTLE_STEPS = 3

const SPOT: Record<FourId, [number, number, 'stretch' | 'heavy' | 'fly' | 'shield']> = { reed: [12, 44, 'stretch'], ben: [30, 60, 'heavy'], johnny: [70, 18, 'fly'], sue: [78, 52, 'shield'] }

export function BattleFor828({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [sel, setSel] = useState<FourId | null>(null)
  const { contribSeen } = useStore(c16)
  useBeats(root, step, ({ tl, q, reached }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL16.galactus, mode: 'cosmic', intensity: 0.35, energy: 0.3 })
      tl.fromTo(q('.js-hero'), { autoAlpha: 0, scale: 0.6 }, { autoAlpha: 1, scale: 1, duration: 0.7, stagger: 0.25, ease: 'back.out(1.8)' }, 0.4)
    }
  })
  const c = CONTRIB.find((x) => x.id === sel)
  const pick = (id: FourId) => {
    setSel(id)
    addTo16('contribSeen', id)
    audio.sfx('select')
  }
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden bg-[#05030c]">
      <Stars n={50} seed={13} />
      <div className="absolute bottom-0 left-[26cqw] h-[92cqh] w-[34cqw] opacity-90">
        <Colossus className="h-full w-full" />
      </div>
      <div className="absolute bottom-[8cqh] left-[4cqw] h-[64cqh] w-[60cqw]">
        {FOUR.map((id) => {
          const [x, y, pose] = SPOT[id]
          const on = sel === id
          return (
            <button key={id} type="button" disabled={step < 1} onClick={(e) => (pick(id), e.currentTarget.blur())} className="js-hero invisible absolute flex h-[22cqh] w-[8cqw] flex-col items-center" style={{ left: `${x}%`, top: `${y}%` }}>
              <Figure16 pose={pose} color={FOUR_COLOR[id]} glow={FOUR_COLOR[id]} className="h-[17cqh] transition-transform duration-300" style={{ transform: on ? 'scale(1.15)' : undefined }} />
              <span className="mt-[0.3cqh] rounded-full border bg-black/70 px-[0.5cqw] font-hud text-[0.7cqw] font-bold uppercase tracking-[0.1em] text-white" style={{ borderColor: on ? FOUR_COLOR[id] : 'transparent' }}>
                {contribSeen.includes(id) ? '✓ ' : ''}
                {CAST16[id].name.split(' / ')[0].split(' ')[0]}
              </span>
            </button>
          )
        })}
      </div>
      <Head16 kicker="Escena 23 · Una familia contra un gigante" title="La batalla por Tierra-828" color={ORANGE} />
      <div className="js-s1 invisible absolute right-[4cqw] top-[22cqh] w-[32cqw]">
        <RetroPanel title={c ? CAST16[c.id].name : 'Consulta: ¿qué aporta cada uno?'} code={c ? c.title : 'Toca un integrante'} color={c ? FOUR_COLOR[c.id] : ORANGE}>
          <p className="min-h-[6cqh] font-body text-[1.02cqw] leading-snug text-white/90">{c ? c.d : 'Cada integrante aporta algo distinto: ninguno podría hacerlo solo.'}</p>
          <Source kind="film" className="mt-[0.5cqh]" />
        </RetroPanel>
        <p className="mt-[0.6cqh] font-mono text-[0.55cqw] uppercase tracking-[0.15em] text-white/50">
          {contribSeen.length}/4 aportaciones consultadas · composición ilustrativa
        </p>
      </div>
      <p className="js-s2 invisible absolute bottom-[12cqh] right-[4cqw] w-[32cqw] font-display text-[1.8cqw] uppercase italic leading-tight" style={{ color: CREAM }}>
        La fuerza de los Cuatro Fantásticos es la cooperación.
      </p>
    </div>
  )
}

/* ───────────── Escena 24 · El sacrificio de Silver Surfer ───────────── */

export const SACRIFICE_STEPS = 5

export function SurferSacrifice({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    const W = () => root.current?.clientWidth ?? 1600
    if (reached(0)) {
      deferAtmosphere({ palette: PAL16.galactus, mode: 'cosmic', intensity: 0.3 })
      tl.add(() => sfx16('field'), 0.2).fromTo(q('.js-field'), { autoAlpha: 0, scaleY: 0.3 }, { autoAlpha: 1, scaleY: 1, duration: 1, ease: 'power3.out' }, 0.2).to(q('.js-giant'), { x: () => -W() * 0.12, duration: reduced ? 0.3 : 3, ease: 'power1.inOut' }, 0.6).to(q('.js-field'), { x: () => -W() * 0.12, duration: reduced ? 0.3 : 3, ease: 'power1.inOut' }, 0.6)
    }
    if (reached(1)) tl.fromTo(q('.js-johnny'), { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.8 }, 0)
    if (reached(2)) {
      deferAtmosphere({ palette: PAL16.surfer, mode: 'cosmic', intensity: 0.4, energy: 0.5 })
      tl.add(() => sfx16('surfer'), 0)
        .fromTo(q('.js-streak'), { autoAlpha: 0, x: () => W() * 0.5 }, { autoAlpha: 1, x: 0, duration: reduced ? 0.3 : 1, ease: 'power3.in' }, 0)
        .to(q('.js-giant, .js-streak'), { x: () => -W() * 0.36, scale: 0.05, autoAlpha: 0, duration: reduced ? 0.3 : 2.4, ease: 'power2.in' }, reduced ? 0.3 : 1)
        .to(q('.js-field, .js-johnny'), { autoAlpha: 0.2, duration: 0.6 }, 1)
    }
    if (reached(3)) tl.add(() => audio.sfx('reveal'), 0).fromTo(q('.js-flash'), { autoAlpha: 0 }, { autoAlpha: 1, duration: reduced ? 0.2 : 0.8 }, 0).to(q('.js-flash'), { autoAlpha: 0.35, duration: 2 }, 1).to(q('.js-portal'), { scale: 0.2, autoAlpha: 0, duration: 2 }, 0.8)
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden bg-[#03030a]">
      <Stars n={70} seed={17} />
      <div className="js-portal absolute left-[4cqw] top-[24cqh] size-[46cqh] rounded-full" style={{ background: 'radial-gradient(circle, #02020a 40%, #5AD8FF 62%, transparent 70%)', boxShadow: '0 0 4cqw #5AD8FF' }} />
      <p className="absolute left-[6cqw] top-[72cqh] font-mono text-[0.6cqw] uppercase tracking-[0.2em] text-[#9FE8FF]">El último puente</p>
      <div className="js-giant absolute bottom-0 left-[38cqw] h-[90cqh] w-[30cqw] origin-[0%_50%]">
        <Colossus className="h-full w-full" />
      </div>
      <div className="js-field invisible absolute bottom-[6cqh] left-[66cqw] h-[80cqh] w-[2cqw] rounded-full" style={{ background: `linear-gradient(90deg, transparent, ${SUE}88, transparent)`, boxShadow: `0 0 3cqw ${SUE}` }} />
      <div className="absolute bottom-[12cqh] left-[63cqw] h-[24cqh] w-[8cqw]">
        <Figure16 pose="shield" color={SUE} glow={SUE} className="h-full w-full" />
      </div>
      <div className="js-johnny invisible absolute left-[78cqw] top-[18cqh] h-[14cqh] w-[12cqw]">
        <Figure16 pose="fly" color={ORANGE} glow={ORANGE} className="h-full w-full" />
      </div>
      <div className="js-streak invisible absolute left-[56cqw] top-[40cqh] h-[2cqh] w-[22cqw] rounded-full" style={{ background: `linear-gradient(90deg, #fff, ${SURFER}aa, transparent)`, boxShadow: `0 0 2cqw ${SURFER}` }} />
      <div className="js-flash invisible pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(circle at 25% 45%, rgb(230 245 255 / 0.95), rgb(90 216 255 / 0.4) 30%, rgb(58 139 255 / 0.15) 55%, transparent 75%)' }} />
      <Head16 kicker="Escena 24 · El final de la batalla" title="El sacrificio de Silver Surfer" color={SURFER} />
      <div className="absolute bottom-[12cqh] right-[3cqw] w-[23cqw] space-y-[0.8cqh]">
        <p className="js-s0 invisible font-body text-[0.95cqw] leading-snug text-white/90">
          <b style={{ color: SUE }}>Sue</b> realiza un esfuerzo extraordinario: con su campo de fuerza empuja a Galactus hacia el puente.
        </p>
        <p className="js-s1 invisible font-body text-[0.95cqw] leading-snug text-white/90">
          <b style={{ color: ORANGE }}>Johnny</b> está dispuesto a intervenir aunque pueda costarle la vida.
        </p>
        <p className="js-s2 invisible font-body text-[0.95cqw] leading-snug text-white/90">
          Entonces <b className="text-white">Shalla-Bal</b> interviene: empuja a Galactus a través del portal y desaparece junto a él.
        </p>
      </div>
      <div className="js-s4 invisible absolute right-[4cqw] top-[20cqh] w-[34cqw] space-y-[0.8cqh]">
        <RetroPanel color={SKY}>
          <p className="font-body text-[1cqw] leading-snug text-white/90">Galactus es apartado de la Tierra.</p>
          <Source kind="film" className="mt-[0.4cqh]" />
        </RetroPanel>
        <Caveat color={SURFER}>No afirmamos que Galactus haya muerto ni cuál es el destino final de Shalla-Bal: la película no lo establece.</Caveat>
      </div>
    </div>
  )
}

/* ───────────── Escena 25 · El poder de Franklin Richards ───────────── */

export const POWER_STEPS = 6

export function FranklinPower({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    const W = () => root.current?.clientWidth ?? 1600
    if (reached(0)) deferAtmosphere({ palette: PAL16.surfer, mode: 'cosmic', intensity: 0.05, energy: 0 })
    if (reached(1)) tl.fromTo(q('.js-reed'), { autoAlpha: 0, x: () => W() * 0.12 }, { autoAlpha: 1, x: 0, duration: reduced ? 0.3 : 2.4, ease: 'power2.out' }, 0)
    if (reached(2)) {
      deferAtmosphere({ palette: PAL16.franklin, mode: 'embers', intensity: 0.12 })
      tl.add(() => sfx16('heart'), 0.5).fromTo(q('.js-glow'), { autoAlpha: 0, scale: 0.4 }, { autoAlpha: 1, scale: 1, duration: reduced ? 0.3 : 3, ease: 'power2.out' }, 0)
    }
    if (reached(3)) tl.to(q('.js-sue'), { opacity: 1, duration: 1.6 }, 0)
    if (reached(4)) tl.fromTo(q('.js-family'), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.3 }, 0)
    if (reached(5)) tl.to(q('.js-scene'), { autoAlpha: 0.07, duration: 0.8 }, 0)
  })
  const alive = step >= 3
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden bg-[#040406]">
      <div className="js-scene absolute inset-0">
        <WarmFrame className="m-[3cqw]" />
        <div className="js-glow invisible absolute left-[30cqw] top-[20cqh] size-[60cqh] rounded-full" style={{ background: `radial-gradient(circle, rgb(255 226 160 / 0.55), rgb(255 210 122 / 0.15) 45%, transparent 70%)` }} />
        <div className="js-sue absolute left-[36cqw] top-[56cqh] h-[8cqw] w-[24cqh] origin-center rotate-[-90deg] opacity-50">
          <Figure16 color={SUE} className="h-[24cqh]" />
        </div>
        <div className="js-reed invisible absolute left-[58cqw] top-[30cqh] h-[34cqh] w-[11cqw]">
          <Figure16 pose="reach" color={REED} className="h-full w-full" />
          <span className="c16-glowpulse absolute left-[78%] top-[30%] size-[2.4cqw] rounded-full" style={{ background: `radial-gradient(circle, #FFF6D8, ${FRANKLIN} 45%, transparent 70%)`, boxShadow: `0 0 2.4cqw ${FRANKLIN}` }} />
        </div>
        <div className="absolute left-[34cqw] top-[76cqh] w-[24cqw]">
          <Vitals alive={alive} color={alive ? FRANKLIN : '#6A7A86'} className="h-[5cqh] w-full" />
        </div>
        <div className="absolute right-[5cqw] top-[24cqh] flex gap-[1.4cqw]">
          {(['johnny', 'ben'] as const).map((id) => (
            <div key={id} className="js-family invisible h-[24cqh] w-[7cqw]">
              <Figure16 pose={id === 'ben' ? 'heavy' : 'stand'} color={FOUR_COLOR[id]} className="h-full w-full" />
            </div>
          ))}
        </div>
      </div>
      <Head16 kicker="Escena 25 · Después de la batalla" title="El poder de Franklin Richards" color={FRANKLIN} />
      <div className="absolute bottom-[12cqh] left-[5cqw] w-[26cqw] space-y-[0.8cqh]">
        <p className="js-s0 invisible font-body text-[1cqw] leading-snug text-white/85">Sue ha usado sus poderes al límite. Queda inmóvil, aparentemente sin vida.</p>
        <p className="js-s1 invisible font-body text-[1cqw] leading-snug text-white/85">Reed acerca a Franklin a su madre.</p>
        <p className="js-s3 invisible font-body text-[1cqw] leading-snug" style={{ color: FRANKLIN }}>
          Franklin le devuelve la vida a Sue.
        </p>
        <p className="js-s4 invisible font-body text-[1cqw] leading-snug text-white/85">La familia, unida de nuevo.</p>
        <Source kind="film" className="js-s3 invisible" />
      </div>
      <div className="js-s5 invisible absolute inset-x-[8cqw] top-[22cqh] grid grid-cols-2 gap-[2cqw]">
        <RetroPanel title="Confirmado en el MCU" code="The Fantastic Four: First Steps" color="#34D399">
          <ul className="space-y-[0.8cqh] font-body text-[1cqw] leading-snug text-white/90">
            {FRANKLIN_MCU.map((t) => (
              <li key={t}>· {t}</li>
            ))}
          </ul>
          <Source kind="mcu" className="mt-[0.6cqh]" />
        </RetroPanel>
        <RetroPanel title="Referencia de los cómics" code="No confirmado en las películas" color="#FF9A5A">
          <ul className="space-y-[0.8cqh] font-body text-[1cqw] leading-snug text-white/90">
            {FRANKLIN_COMIC.map((t) => (
              <li key={t}>· {t}</li>
            ))}
          </ul>
          <Source kind="comic" className="mt-[0.6cqh]" />
        </RetroPanel>
        <div className="col-span-2">
          <Caveat color={FRANKLIN}>Lo que muestran los cómics no está confirmado en el MCU. No decimos que Franklin sea omnipotente ni le asignamos niveles de poder.</Caveat>
        </div>
      </div>
    </div>
  )
}

/* ───────────── Escena 26 · ¿Por qué Franklin podría ser importante? ───────────── */

export const WHY_STEPS = 4

const WHY_COLOR = { mcu: '#34D399', comic: '#FF9A5A', open: '#F2B53A' }

export function WhyFranklin({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const { franklinFileAt } = useStore(c16)
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL16.cosmic, mode: 'cosmic', intensity: 0.3 })
      tl.fromTo(q('.js-bubble'), { autoAlpha: 0, scale: 0.3 }, { autoAlpha: 1, scale: 1, duration: reduced ? 0.3 : 1.4, stagger: 0.15, ease: 'power2.out' }, 0)
    }
    if (reached(1)) tl.fromTo(q('.js-col'), { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.5 }, 0)
    if (reached(3)) tl.add(() => {
      markOnce16('franklinFileAt')
      audio.sfx('unlock')
    }, 0)
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <svg viewBox="0 0 160 90" className="absolute inset-0 h-full w-full opacity-60" aria-hidden>
        {[
          [30, 30, 12],
          [70, 20, 8],
          [118, 28, 14],
          [140, 64, 9],
          [24, 70, 10],
          [92, 72, 7],
        ].map(([x, y, r], i) => (
          <g key={i} className="js-bubble invisible">
            <circle cx={x} cy={y} r={r} fill="none" stroke={i % 2 ? '#6B7CFF' : '#7EC8E8'} strokeOpacity="0.6" strokeWidth="0.4" />
            <circle cx={x} cy={y} r={r * 0.6} fill={i % 2 ? '#6B7CFF' : '#7EC8E8'} opacity="0.08" />
            <line x1={x} y1={y} x2="80" y2="46" stroke={FRANKLIN} strokeOpacity="0.25" strokeWidth="0.3" strokeDasharray="1 1" />
          </g>
        ))}
        <circle className="js-bubble invisible" cx="80" cy="46" r="4" fill={FRANKLIN} opacity="0.8" />
      </svg>
      <Head16 kicker="Escena 26 · Realidades, energía y estructuras" title="¿Por qué Franklin podría ser importante?" color={FRANKLIN} />
      <div className="absolute inset-x-[5cqw] top-[26cqh] grid grid-cols-3 gap-[1.6cqw]">
        {WHY_FRANKLIN.map((w) => (
          <div key={w.k} className="js-col invisible">
            <RetroPanel title={w.title} color={WHY_COLOR[w.k]}>
              <ul className="space-y-[0.7cqh] font-body text-[0.98cqw] leading-snug text-white/90">
                {w.items.map((t) => (
                  <li key={t}>· {t}</li>
                ))}
              </ul>
              <Source kind={w.k === 'mcu' ? 'mcu' : w.k === 'comic' ? 'comic' : 'theory'} className="mt-[0.6cqh]" />
            </RetroPanel>
          </div>
        ))}
      </div>
      <div className="js-s2 invisible absolute bottom-[12cqh] left-[5cqw] w-[56cqw] space-y-[0.8cqh]">
        <p className="font-body text-[1.02cqw] leading-snug text-white/90">En una saga centrada en el multiverso, un personaje con un potencial tan grande —y que ya ha llamado la atención de Galactus y de Doctor Doom— resulta, como mínimo, alguien a quien seguir de cerca.</p>
        <Caveat color={FRANKLIN}>No afirmamos que Franklin vaya a crear Battleworld, salvar el multiverso ni provocar incursiones. Son preguntas abiertas.</Caveat>
      </div>
      <div className="js-s3 invisible absolute bottom-[12cqh] right-[5cqw] flex items-center gap-[1cqw]">
        <TvaStamp color={FRANKLIN} rotate={-4}>
          Expediente guardado · Capítulos 17, 19 y 20
        </TvaStamp>
        {franklinFileAt && <span className="font-mono text-[0.55cqw] uppercase tracking-[0.15em] text-white/50">Registrado</span>}
      </div>
      <p className="absolute right-[5cqw] top-[7cqh] font-mono text-[0.5cqw] uppercase tracking-[0.15em]" style={{ color: `${CREAM}88` }}>
        Representación conceptual de realidades
      </p>
    </div>
  )
}
