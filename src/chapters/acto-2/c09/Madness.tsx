import { gsap } from 'gsap'
import { useRef, useState, type ReactNode } from 'react'
import { setAtmosphere } from '../../../engine/atmosphere'
import { audio } from '../../../engine/audio'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { useSteps } from '../../acto-1/c06/useSteps'
import { Interference } from '../c07/kit07'
import { PortalWipe, StarPortal } from '../../shared/multiverse/Portals'
import { MV, MV_PAL } from '../../shared/multiverse/mvTheme'
import { RealityTravel } from '../../shared/multiverse/RealityTravel'
import { Portrait, Source, TvaHead } from '../../shared/tva/TvaKit'
import { CAST, CAST_DIR } from './data09'

/* ═══════════════════════════════════════════════════════════════
   Escenas 11–16 del Capítulo 09 (Multiverse of Madness).
   ═══════════════════════════════════════════════════════════════ */

/* ───────────── Escena 11 · América Chávez ───────────── */

const AM_FACTS = [
  { k: 'Su poder', d: 'Puede abrir portales entre universos y viajar a través de ellos.' },
  { k: 'Su firma', d: 'Sus portales tienen forma de estrella.' },
  { k: 'Sin control', d: 'Al principio solo se abren cuando tiene miedo: no sabe controlarlos.' },
  { k: 'Única', d: 'Dice que nunca ha encontrado otra versión de sí misma en ningún universo.' },
  { k: 'En peligro', d: 'Su poder la convierte en el objetivo de Wanda.' },
]

function RealmArt({ id }: { id: string }) {
  const arts: Record<string, ReactNode> = {
    ice: (
      <>
        <rect width="200" height="200" fill="#CFE8FF" />
        <path d="M0 150 L40 110 L70 140 L110 90 L150 130 L200 100 L200 200 L0 200 Z" fill="#8AB8E8" />
        <path d="M40 110 L50 130 M110 90 L118 118" stroke="#fff" strokeWidth="3" />
        {[30, 90, 150].map((x) => (
          <circle key={x} cx={x} cy={40 + (x % 3) * 8} r="3" fill="#fff" />
        ))}
      </>
    ),
    ocean: (
      <>
        <rect width="200" height="200" fill="#0A3A5A" />
        {[60, 90, 120, 150].map((y) => (
          <path key={y} d={`M0 ${y} Q25 ${y - 10} 50 ${y} T100 ${y} T150 ${y} T200 ${y}`} stroke="#5AC8FF" strokeWidth="3" fill="none" opacity="0.7" />
        ))}
        <circle cx="150" cy="40" r="18" fill="#FFE2B0" />
      </>
    ),
    crystal: (
      <>
        <rect width="200" height="200" fill="#1A0A2A" />
        {[
          [40, 200, 70],
          [90, 200, 120],
          [150, 200, 90],
        ].map(([x, b, h]) => (
          <path key={x} d={`M${x - 18} ${b} L${x} ${b - h} L${x + 18} ${b} Z`} fill="#B98AF2" stroke="#fff" strokeOpacity="0.6" />
        ))}
      </>
    ),
    garden: (
      <>
        <rect width="200" height="200" fill="#FFE8C8" />
        {[
          [50, 70],
          [140, 50],
          [100, 130],
        ].map(([x, y]) => (
          <g key={x}>
            <ellipse cx={x} cy={y} rx="34" ry="10" fill="#8A5A2A" />
            <circle cx={x - 10} cy={y - 14} r="12" fill="#4FB86A" />
            <circle cx={x + 10} cy={y - 18} r="10" fill="#7FD86A" />
          </g>
        ))}
      </>
    ),
  }
  return (
    <svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
      {arts[id]}
    </svg>
  )
}
const REALMS = [
  { id: 'ice', t: 'Realidad helada', d: 'Un planeta cubierto de hielo eterno.' },
  { id: 'ocean', t: 'Realidad oceánica', d: 'Sin continentes: solo mar.' },
  { id: 'crystal', t: 'Realidad de cristal', d: 'Montañas de cristal bajo un cielo violeta.' },
  { id: 'garden', t: 'Jardines flotantes', d: 'Islas de tierra suspendidas en el aire.' },
]
export const AMERICA_STEPS = AM_FACTS.length + 1

export function AmericaChavez({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [realm, setRealm] = useState<string | null>(null)
  const [k, setK] = useState(0)
  const r = REALMS.find((x) => x.id === realm)
  useSteps(root, step, ({ tl, q, reached }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: MV_PAL.star, mode: 'cosmic', intensity: 0.35 })
      tl.fromTo(q('.js-am'), { autoAlpha: 0, x: -20 }, { autoAlpha: 1, x: 0, duration: 0.8 })
    }
    for (let i = 0; i < AM_FACTS.length; i++) if (reached(i)) tl.fromTo(q(`[data-f="${i}"]`), { autoAlpha: 0, x: 16 }, { autoAlpha: 1, x: 0, duration: 0.5 })
    if (reached(AM_FACTS.length)) tl.fromTo(q('.js-lab'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.6 })
  })
  const open = (id: string) => {
    setRealm(id)
    setK((x) => x + 1)
    audio.sfx('whoosh')
  }
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <PortalWipe star />
      <div className="js-am invisible absolute left-[5cqw] top-[8cqh] flex gap-[1.4cqw]">
        <Portrait p={CAST.america} dir={CAST_DIR} className="h-[30cqh] w-[14cqw]" />
        <div className="w-[26cqw]">
          <p className="font-mono text-[0.8cqw] uppercase tracking-[0.3em] text-[#5AC8FF]">Una adolescente de otro universo</p>
          <h2 className="mt-[0.4cqh] font-display text-[3.2cqw] uppercase leading-none text-white">América Chávez</h2>
          <ul className="mt-[1.4cqh] space-y-[0.7cqh]">
            {AM_FACTS.map((f, i) => (
              <li key={f.k} data-f={i} className="invisible border-l-[0.2cqw] border-[#5AC8FF] pl-[0.8cqw]">
                <span className="font-mono text-[0.6cqw] uppercase tracking-[0.2em] text-[#5AC8FF]">{f.k} · </span>
                <span className="font-body text-[0.98cqw] text-white/85">{f.d}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="js-lab invisible absolute right-[5cqw] top-[8cqh] w-[46cqw]">
        <div className="flex items-center justify-between">
          <p className="font-mono text-[0.75cqw] uppercase tracking-[0.25em] text-[#D8F2FF]">Abre un portal</p>
          <Source kind="sim" />
        </div>
        <div className="relative mt-[1.4cqh] h-[46cqh]">
          <StarPortal key={k} open={!!realm} className="absolute left-1/2 top-0 size-[44cqh] -translate-x-1/2">
            {realm && <RealmArt id={realm} />}
          </StarPortal>
          {!realm && <p className="absolute inset-x-0 top-[20cqh] text-center font-mono text-[0.85cqw] uppercase tracking-[0.25em] text-white/40">Elige una realidad</p>}
        </div>
        <div className="mt-[1cqh] grid grid-cols-4 gap-[0.6cqw]">
          {REALMS.map((x) => (
            <button key={x.id} type="button" onClick={(e) => (open(x.id), e.currentTarget.blur())} className="border px-[0.6cqw] py-[0.8cqh] text-left font-mono text-[0.65cqw] uppercase leading-tight tracking-[0.1em] text-white hover:bg-white/10" style={{ borderColor: realm === x.id ? MV.star : 'rgb(255 255 255 / 0.2)' }}>
              ★ {x.t}
            </button>
          ))}
        </div>
        <p className="mt-[1cqh] min-h-[3cqh] font-body text-[1cqw] text-white/80">{r ? `${r.t}: ${r.d}` : ''}</p>
        <p className="font-body text-[0.8cqw] italic text-white/45">Realidades inventadas para la simulación: no aparecen en la película.</p>
      </div>
    </div>
  )
}

/* ───────────── Escena 12 · Los sueños y las variantes ───────────── */

const DREAMS = [
  { id: 'strange', who: CAST.strange, other: CAST.defender, t: 'El sueño de Strange', d: 'Strange sueña que lucha junto a una joven contra un monstruo, en un lugar entre universos. Después descubre que no era un sueño: era la vida de otro Strange, Defender Strange, que protegía a América.', kind: 'film' as const },
  { id: 'wanda', who: CAST.wanda, other: { id: 'boys-838', name: 'Billy y Tommy (838)', mono: 'BT', color: '#4F86FF' }, t: 'El sueño de Wanda', d: 'Cada noche, Wanda sueña con Billy y Tommy. En otro universo, sus hijos existen de verdad y viven con otra Wanda.', kind: 'film' as const },
  { id: 'fio', who: { id: 'fio', name: 'Fio', mono: 'F', color: '#FFB43A' }, other: { id: 'fio-117', name: 'Fio · Realidad 117', mono: 'F', color: '#7FC8FF' }, t: 'Un ejemplo inventado', d: 'Si la regla de la película se aplicara a Fio, un sueño en el que estudia música podría ser un vistazo a la Fio de la Realidad 117 del Capítulo 08.', kind: 'sim' as const },
]
export const DREAM_STEPS = 2

export function Dreams({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [sel, setSel] = useState(DREAMS[0].id)
  const d = DREAMS.find((x) => x.id === sel)!
  useSteps(root, step, ({ tl, q, reached }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: { primary: '#2a2a6a', secondary: '#06061a', accent: '#E0E4FF', glow: '#9AA8FF', base: '#03030a' }, mode: 'cosmic', intensity: 0.3 })
      tl.fromTo(q('.js-bubble'), { autoAlpha: 0, scale: 0.4 }, { autoAlpha: 1, scale: 1, duration: 0.8, stagger: 0.25, ease: 'back.out(1.6)' })
    }
    if (reached(1)) tl.fromTo(q('.js-rule'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.6 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Interference color="#9AA8FF" />
      <TvaHead code="Multiverse of Madness · una regla narrativa" title="Los sueños y las variantes" color="#9AA8FF" sub="En esta película, los sueños son ventanas: cuando sueñas, ves la vida de otra versión de ti en otro universo." />
      <div className="absolute left-[5cqw] top-[34cqh] flex flex-col gap-[1.4cqh]">
        {DREAMS.map((x) => (
          <button key={x.id} type="button" onClick={(e) => (setSel(x.id), audio.sfx('select'), e.currentTarget.blur())} className="js-bubble invisible flex items-center gap-[1cqw] rounded-full border px-[1.2cqw] py-[0.8cqh] text-left" style={{ borderColor: sel === x.id ? '#E0E4FF' : 'rgb(255 255 255 / 0.2)', background: 'radial-gradient(circle at 30% 30%, rgb(154 168 255 / 0.25), rgb(0 0 0 / 0.6))' }}>
            <span className="grid size-[3cqw] place-items-center rounded-full font-display text-[1cqw] text-white" style={{ background: x.who.color }}>
              {x.who.mono}
            </span>
            <span className="font-display text-[1.3cqw] uppercase text-white">{x.t}</span>
          </button>
        ))}
      </div>
      <div key={sel} className="absolute right-[5cqw] top-[30cqh] w-[54cqw]">
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-[1.4cqw]">
          <div className="text-center">
            <Portrait p={d.who} dir={CAST_DIR} className="mx-auto h-[22cqh] w-[11cqw]" />
            <p className="mt-[0.6cqh] font-mono text-[0.65cqw] uppercase tracking-[0.2em] text-white/60">Quien sueña · duerme</p>
          </div>
          <svg viewBox="0 0 120 40" className="w-[10cqw]" aria-hidden>
            <path d="M5 20 Q30 0 60 20 T115 20" stroke="#E0E4FF" strokeWidth="2" strokeDasharray="4 5" fill="none" className="animate-[tva-door_2s_linear_infinite]" />
          </svg>
          <div className="text-center" style={{ filter: 'drop-shadow(0 0 1cqw #9AA8FF)' }}>
            <div className="mx-auto h-[22cqh] w-[11cqw] overflow-hidden rounded-[45%] border-2 border-[#9AA8FF]/60">
              <Portrait p={d.other} dir={CAST_DIR} className="h-full w-full" label={false} />
            </div>
            <p className="mt-[0.6cqh] font-mono text-[0.65cqw] uppercase tracking-[0.2em] text-[#C8D0FF]">Lo que ve · {d.other.name}</p>
          </div>
        </div>
        <div className="mt-[2cqh] border-l-[0.3cqw] border-[#9AA8FF] bg-black/70 px-[1.2cqw] py-[1.2cqh]">
          <div className="mb-[0.6cqh]">
            <Source kind={d.kind} />
          </div>
          <p className="font-body text-[1.1cqw] leading-snug text-white/90">{d.d}</p>
        </div>
      </div>
      <div className="js-rule invisible absolute inset-x-[5cqw] top-[83cqh] -translate-y-1/2 border border-[#7FC8FF]/50 bg-black/85 px-[1.2cqw] py-[0.9cqh]">
        <p className="font-body text-[1cqw] leading-snug text-white/85">
          <b className="text-[#7FC8FF]">Importante:</b> es una regla de la ficción de esta película, no una explicación científica de los sueños reales. Conecta con lo que vimos en Loki: existen variantes de cada persona en otras realidades.
        </p>
      </div>
    </div>
  )
}

/* ───────────── Escena 13 · El regreso de Wanda ───────────── */

export const WANDA_STEPS = 5

export function WandaReturns({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useSteps(root, step, ({ tl, q, reached, reduced, instant }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: MV_PAL.scarlet, mode: 'embers', intensity: 0.2 })
      tl.fromTo(q('.js-tv'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8 }).to(q('.js-tv'), { scaleY: 0.02, duration: reduced ? 0.2 : 0.9, ease: 'power3.in' }, '+=1.2').to(q('.js-tv'), { scaleX: 0, autoAlpha: 0, duration: 0.3 })
    }
    if (reached(1)) tl.fromTo(q('.js-boys'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8 }).to(q('.js-boy'), { autoAlpha: 0.1, duration: 2, stagger: 0.4 }, '+=0.8')
    if (reached(2)) tl.to(q('.js-boys'), { autoAlpha: 0, duration: 0.5 }).fromTo(q('.js-book'), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.8 }).fromTo(q('.js-corr'), { scaleX: 0 }, { scaleX: 1, duration: reduced ? 0.3 : 2.4, transformOrigin: 'left center', ease: 'power2.in' })
    if (reached(3)) tl.to(q('.js-book'), { autoAlpha: 0.15, duration: 0.5 }).fromTo(q('.js-goal > *'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.3 })
    if (reached(4)) {
      tl.add(() => {
        if (!instant) audio.sfx('thunder')
        setAtmosphere({ palette: MV_PAL.scarlet, intensity: 0.45, energy: 0.4 })
      })
        .fromTo(q('.js-scarlet'), { autoAlpha: 0, scale: 0.2 }, { autoAlpha: 1, scale: 3, duration: reduced ? 0.4 : 2.2, ease: 'power2.inOut' })
        .to(q('.js-goal'), { autoAlpha: 0, duration: 0.5 }, '<')
        .fromTo(q('.js-cost > *'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.6 }, '-=0.8')
    }
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Interference color={MV.scarlet} />
      <TvaHead code="Recuerda · Capítulo 07" title="El regreso de Wanda" color="#FF8A9A" />
      <div className="js-tv invisible absolute left-1/2 top-[26cqh] h-[40cqh] w-[52cqh] -translate-x-1/2 rounded-[1cqw] border-[0.5cqw] border-[#3a2a1a] bg-[#d8d8d8]" style={{ filter: 'grayscale(1)' }}>
        <p className="absolute inset-0 grid place-items-center font-[family-name:Georgia] text-[2.2cqw] italic text-[#222]">Westview</p>
      </div>
      <p className="pointer-events-none absolute inset-x-0 top-[72cqh] text-center font-body text-[1.15cqw] text-white/80">{step === 0 ? 'Wanda deshizo el Hex y Westview volvió a la normalidad.' : ''}</p>
      <div className="js-boys invisible absolute left-1/2 top-[26cqh] -translate-x-1/2 text-center">
        <svg viewBox="0 0 300 200" className="h-[34cqh]" aria-hidden>
          {[110, 190].map((x) => (
            <g key={x} className="js-boy">
              <path d={`M${x - 22} 200 L${x - 16} 110 Q${x} 94 ${x + 16} 110 L${x + 22} 200 Z`} fill={x < 150 ? '#4F86FF' : '#7CD8FF'} />
              <circle cx={x} cy="86" r="18" fill={x < 150 ? '#4F86FF' : '#7CD8FF'} />
            </g>
          ))}
        </svg>
        <p className="font-body text-[1.15cqw] text-white/85">Al desaparecer el Hex, también desaparecieron Billy y Tommy.</p>
      </div>
      <div className="js-book invisible absolute left-[8cqw] top-[26cqh] w-[34cqw]">
        <div className="mx-auto h-[30cqh] w-[22cqh] rounded-sm border-2 border-[#5a1a1a] bg-gradient-to-br from-[#3a0a0a] to-[#0a0202] shadow-[0_0_3cqw_#D8203B88]">
          <p className="pt-[12cqh] text-center font-regal text-[1cqw] tracking-[0.3em] text-[#D8203B]">DARKHOLD</p>
        </div>
        <p className="mt-[1.6cqh] font-body text-[1.1cqw] leading-snug text-white/85">Wanda se quedó con el Darkhold, el libro de magia oscura. Lo estudia… y el libro la va corrompiendo.</p>
        <p className="mt-[1.2cqh] font-mono text-[0.6cqw] uppercase tracking-[0.2em] text-white/50">Corrupción progresiva</p>
        <div className="mt-[0.4cqh] h-[1cqh] bg-white/10">
          <div className="js-corr h-full bg-[#D8203B]" style={{ transform: 'scaleX(0)' }} />
        </div>
      </div>
      <div className="js-goal absolute right-[6cqw] top-[26cqh] w-[44cqw] space-y-[1.4cqh]">
        <p className="invisible border-l-[0.3cqw] border-[#D8203B] bg-black/70 px-[1.2cqw] py-[1.2cqh] font-body text-[1.15cqw] leading-snug text-white/90">Su objetivo: llegar a otra realidad donde Billy y Tommy existen, y vivir allí con ellos.</p>
        <p className="invisible border-l-[0.3cqw] border-[#5AC8FF] bg-black/70 px-[1.2cqw] py-[1.2cqh] font-body text-[1.15cqw] leading-snug text-white/90">Para viajar entre universos necesita el poder de América Chávez… aunque quitárselo pueda costarle la vida a América.</p>
      </div>
      <div className="js-scarlet pointer-events-none invisible absolute left-1/2 top-1/2 size-[50cqh] -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ background: 'radial-gradient(circle, #D8203B99, #8A102055 50%, transparent 70%)' }} />
      <div className="js-cost pointer-events-none absolute inset-x-[14cqw] top-[36cqh] text-center">
        <p className="invisible font-display text-[3.6cqw] uppercase leading-none text-white" style={{ textShadow: '0 0 2cqw #D8203B' }}>
          La Bruja Escarlata
        </p>
        <p className="invisible mt-[2.4cqh] font-body text-[1.3cqw] font-light leading-snug text-white/90">Su deseo de recuperar a su familia es comprensible. Pero para conseguirlo empieza a hacer daño a otras personas.</p>
      </div>
    </div>
  )
}

/* ───────────── Escena 14 · El ataque a Kamar-Taj ───────────── */

export const KAMAR_STEPS = 5

export function KamarTaj({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const integrity = [100, 55, 12, 0, 0][Math.max(0, Math.min(step, 4))]
  useSteps(root, step, ({ tl, q, reached, reduced, instant }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: MV_PAL.mystic, mode: 'embers', intensity: 0.3 })
      tl.fromTo(q('.js-dome'), { autoAlpha: 0, scale: 0.9 }, { autoAlpha: 1, scale: 1, duration: 1 }).fromTo(q('.js-team > *'), { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.15 })
    }
    if (reached(1)) tl.add(() => !instant && audio.sfx('impact')).fromTo(q('.js-crack1'), { strokeDashoffset: 500 }, { strokeDashoffset: 0, duration: 0.8, stagger: 0.15 }).to(q('.js-hex'), { opacity: 0.45, duration: 0.6 }, '<')
    if (reached(2)) tl.fromTo(q('.js-crack2'), { strokeDashoffset: 500 }, { strokeDashoffset: 0, duration: 0.8, stagger: 0.12 }).to(q('.js-hex'), { opacity: 0.12, duration: 0.6 }, '<').to(q('.js-sorc'), { autoAlpha: 0.25, duration: 0.8, stagger: 0.1 }, '<')
    if (reached(3)) {
      tl.to(q('.js-dome'), { autoAlpha: 0.15, duration: 0.6 })
        .add(() => setAtmosphere({ palette: MV_PAL.star, mode: 'cosmic' }))
        .fromTo(q('.js-fall'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6 })
        .fromTo(q('.js-fall-fig'), { y: -40 }, { y: 120, duration: reduced ? 0.3 : 2, ease: 'power2.in' })
    }
    if (reached(4)) tl.to(q('.js-fall'), { autoAlpha: 0, duration: 0.5 }).fromTo(q('.js-cmp'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.7 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <PortalWipe color={MV.mystic} />
      <TvaHead code="Kamar-Taj · Nepal" title="El ataque a Kamar-Taj" color={MV.mystic} />
      <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="js-dome invisible absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <pattern id="hexp" width="40" height="46" patternUnits="userSpaceOnUse">
            <path d="M20 0 L40 11.5 L40 34.5 L20 46 L0 34.5 L0 11.5 Z" fill="none" stroke="#FF9A2E" strokeWidth="1.4" />
          </pattern>
          <clipPath id="domec">
            <path d="M260 760 A540 540 0 0 1 1340 760 Z" />
          </clipPath>
        </defs>
        <rect y="760" width="1600" height="140" fill="#1a1008" />
        <path d="M640 760 L660 600 L800 520 L940 600 L960 760 Z" fill="#2a1a0c" />
        <rect className="js-hex" x="260" y="220" width="1080" height="540" fill="url(#hexp)" clipPath="url(#domec)" opacity="0.8" />
        <path d="M260 760 A540 540 0 0 1 1340 760" fill="none" stroke="#FF9A2E" strokeWidth="4" style={{ filter: 'drop-shadow(0 0 12px #FF9A2E)' }} />
        {['M800 220 L760 360 L820 430 L780 560', 'M1100 330 L1040 420 L1090 500'].map((d) => (
          <path key={d} className="js-crack1" d={d} stroke="#D8203B" strokeWidth="5" fill="none" strokeDasharray="500" strokeDashoffset="500" />
        ))}
        {['M480 360 L560 460 L520 560 L600 680', 'M1240 500 L1160 580 L1200 700', 'M640 260 L700 330'].map((d) => (
          <path key={d} className="js-crack2" d={d} stroke="#D8203B" strokeWidth="5" fill="none" strokeDasharray="500" strokeDashoffset="500" />
        ))}
        {[420, 540, 1060, 1180].map((x) => (
          <g key={x} className="js-sorc">
            <path d={`M${x - 16} 760 L${x - 12} 680 Q${x} 668 ${x + 12} 680 L${x + 16} 760 Z`} fill="#3a2a1a" />
            <circle cx={x} cy="660" r="12" fill="#3a2a1a" />
            <circle cx={x} cy="700" r="16" fill="none" stroke="#FF9A2E" strokeWidth="2" />
          </g>
        ))}
      </svg>
      <div className="js-team absolute left-[5cqw] top-[22cqh] flex gap-[0.8cqw]">
        {[CAST.strange, CAST.wong, CAST.america].map((p) => (
          <Portrait key={p.id} p={p} dir={CAST_DIR} className="invisible h-[16cqh] w-[8cqw]" />
        ))}
      </div>
      <div className="absolute right-[5cqw] top-[8cqh] w-[22cqw] border border-[#FF9A2E]/50 bg-black/75 px-[1cqw] py-[1cqh]">
        <p className="font-mono text-[0.6cqw] uppercase tracking-[0.2em] text-white/50">Integridad de las defensas</p>
        <p className="font-mono text-[2cqw] leading-none tabular-nums" style={{ color: integrity > 50 ? MV.mystic : MV.danger }}>
          {integrity}%
        </p>
        <div className="mt-[0.5cqh] h-[0.8cqh] bg-white/10">
          <div className="h-full transition-[width] duration-700" style={{ width: `${integrity}%`, background: integrity > 50 ? MV.mystic : MV.danger }} />
        </div>
      </div>
      <p className="absolute inset-x-[5cqw] top-[83cqh] -translate-y-1/2 border-l-[0.3cqw] border-[#FF9A2E] bg-black/75 px-[1.2cqw] py-[1cqh] font-body text-[1.05cqw] leading-snug text-white/90">
        {
          [
            'Wong, Strange y los hechiceros levantan una barrera mística para proteger a América.',
            'Wanda ataca. La barrera, hecha de hechizos aprendidos y entrenados, empieza a ceder.',
            'Los hechiceros resisten con todo lo que tienen, pero el poder de la Bruja Escarlata los supera.',
            'Aterrada, América abre un portal sin quererlo. Strange y ella caen a través del multiverso.',
            'Las artes místicas se aprenden y requieren disciplina; la magia del caos de Wanda es innata y puede reescribir la realidad.',
          ][Math.max(0, Math.min(step, 4))]
        }
      </p>
      <div className="js-fall invisible absolute inset-0">
        <StarPortal open={step === 3} className="absolute left-1/2 top-[22cqh] size-[46cqh] -translate-x-1/2">
          <svg viewBox="0 0 200 200" className="h-full w-full" aria-hidden>
            <rect width="200" height="200" fill="#06061a" />
            <g className="js-fall-fig">
              <circle cx="90" cy="60" r="8" fill="#FF9A2E" />
              <circle cx="112" cy="70" r="7" fill="#5AC8FF" />
            </g>
          </svg>
        </StarPortal>
      </div>
      <div className="js-cmp invisible absolute inset-x-[16cqw] top-[24cqh] grid grid-cols-2 gap-[2cqw]">
        {[
          { t: 'Artes místicas', c: MV.mystic, l: ['Se aprenden con años de estudio', 'Hechizos, escudos, portales', 'Practicadas por muchos hechiceros'] },
          { t: 'Magia del caos', c: MV.scarlet, l: ['Un poder con el que Wanda nació', 'Puede reescribir la realidad', 'Amplificada por el Darkhold'] },
        ].map((x) => (
          <div key={x.t} className="border-t-[0.3cqw] bg-black/80 px-[1.4cqw] py-[1.4cqh]" style={{ borderColor: x.c }}>
            <p className="font-display text-[2cqw] uppercase leading-none" style={{ color: x.c }}>
              {x.t}
            </p>
            <ul className="mt-[1cqh] space-y-[0.6cqh]">
              {x.l.map((t) => (
                <li key={t} className="font-body text-[1.05cqw] text-white/85">
                  · {t}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ───────────── Escena 15 · Un viaje por el multiverso ───────────── */

export function MultiverseJourney() {
  const [arrived, setArrived] = useState(false)
  return (
    <div className="relative h-full w-full overflow-hidden">
      <PortalWipe star />
      <RealityTravel
        className="absolute inset-x-[4cqw] bottom-[11cqh] top-[16cqh] rounded-[0.6cqw] border border-[#5AC8FF]/40"
        onRealm={(i) => {
          if (i === 6 && !arrived) {
            setArrived(true)
            audio.sfx('reveal')
            setAtmosphere({ palette: MV_PAL.e838, mode: 'cosmic' })
          }
        }}
      />
      <div className="absolute left-[4cqw] top-[5cqh]">
        <p className="font-mono text-[0.8cqw] uppercase tracking-[0.3em] text-[#5AC8FF]">Caída a través del multiverso</p>
        <h2 className="mt-[0.4cqh] font-display text-[2.6cqw] uppercase leading-none text-white">Un viaje por el multiverso</h2>
      </div>
      <div className="absolute right-[4cqw] top-[6cqh] text-right">
        <Source kind="sim" />
        <p className="mt-[0.4cqh] max-w-[30cqw] font-body text-[0.8cqw] italic text-white/50">Recreación original inspirada en la secuencia de la película. Controla la velocidad abajo.</p>
      </div>
    </div>
  )
}

/* ───────────── Escena 16 · Tierra-616 y Tierra-838 ───────────── */

const EARTHS = {
  e616: {
    name: 'Tierra-616',
    sub: 'El universo principal del MCU (nombre que se le da en la película)',
    color: '#FFB43A',
    tabs: {
      Historia: 'Los Avengers derrotaron a Thanos (Capítulo 06). Tony Stark murió usando las gemas.',
      Personajes: 'Steve Rogers fue el Capitán América. Carol Danvers es Captain Marvel.',
      'Doctor Strange': 'Vivo. Es el protagonista de la película.',
      'Tecnología y cultura': 'La tecnología de Stark marcó el mundo. Nada de lo que veremos en 838.',
    },
  },
  e838: {
    name: 'Tierra-838',
    sub: 'El universo al que llegan Strange y América',
    color: MV.e838blue,
    tabs: {
      Historia: 'Thanos también fue una amenaza, pero allí lo derrotaron los Illuminati con el Libro de Vishanti.',
      Personajes: 'Peggy Carter es Captain Carter. Maria Rambeau es Captain Marvel. Mordo es el Hechicero Supremo.',
      'Doctor Strange': 'Su Strange está muerto. Públicamente se le recuerda como un héroe.',
      'Tecnología y cultura': 'Robots de seguridad con el aspecto de Ultrón protegen a los Illuminati. Hasta la comida callejera es distinta: venden bolas de pizza.',
    },
  },
}
type TabKey = keyof (typeof EARTHS)['e616']['tabs']
const TABS = Object.keys(EARTHS.e616.tabs) as TabKey[]

export function Earth616vs838() {
  const [tab, setTab] = useState<TabKey>('Historia')
  return (
    <div className="relative h-full w-full overflow-hidden">
      <PortalWipe color={MV.e838blue} />
      <TvaHead code="Dos expedientes independientes" title="Tierra-616 y Tierra-838" color={MV.e838} />
      <div className="absolute right-[5cqw] top-[9cqh] flex gap-[0.4cqw]">
        {TABS.map((t) => (
          <button
            key={t}
            type="button"
            onClick={(e) => {
              setTab(t)
              audio.sfx('select')
              gsap.fromTo('.js-etab', { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.4, stagger: 0.1 })
              e.currentTarget.blur()
            }}
            className="border-b-[0.25cqw] px-[0.8cqw] py-[0.5cqh] font-mono text-[0.7cqw] uppercase tracking-[0.15em]"
            style={{ borderColor: tab === t ? MV.e838 : 'transparent', color: tab === t ? '#fff' : 'rgb(255 255 255 / 0.45)' }}
          >
            {t}
          </button>
        ))}
      </div>
      <div className="absolute inset-x-[5cqw] top-[22cqh] grid grid-cols-2 gap-[2cqw]">
        {Object.values(EARTHS).map((e, i) => (
          <div key={e.name} className="relative overflow-hidden border-t-[0.35cqw] bg-black/70" style={{ borderColor: e.color, background: i ? 'linear-gradient(170deg, rgb(207 230 255 / 0.12), rgb(0 0 0 / 0.75))' : undefined }}>
            <svg viewBox="0 0 400 120" preserveAspectRatio="xMidYMid slice" className="h-[16cqh] w-full" aria-hidden>
              <rect width="400" height="120" fill={i ? '#CFE6FF' : '#1a1206'} />
              {Array.from({ length: 14 }, (_, k) => (
                <rect key={k} x={k * 30} y={40 + ((k * 37) % 50)} width="24" height="120" fill={i ? '#E8F2FF' : '#2a1a0c'} stroke={i ? '#9AB8E0' : '#3a2a1a'} />
              ))}
            </svg>
            <div className="px-[1.4cqw] py-[1.4cqh]">
              <p className="font-display text-[2.4cqw] uppercase leading-none" style={{ color: e.color }}>
                {e.name}
              </p>
              <p className="mt-[0.3cqh] font-mono text-[0.62cqw] uppercase tracking-[0.15em] text-white/50">{e.sub}</p>
              <p className="mt-[1.4cqh] font-mono text-[0.6cqw] uppercase tracking-[0.25em] text-white/45">{tab}</p>
              <p className="js-etab mt-[0.4cqh] min-h-[10cqh] font-body text-[1.15cqw] leading-snug text-white/90">{e.tabs[tab]}</p>
            </div>
          </div>
        ))}
      </div>
      <p className="absolute inset-x-[5cqw] top-[83cqh] -translate-y-1/2 font-body text-[0.95cqw] italic text-white/55">
        Mismo tipo de mundo, historias distintas: pequeñas diferencias se acumulan hasta crear realidades muy diferentes. <Source kind="film" className="ml-[0.6cqw] not-italic" />
      </p>
    </div>
  )
}
