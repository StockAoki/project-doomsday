import { useMemo, useRef, useState } from 'react'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { Vitals } from '../../acto-1/c06/kit06'
import { Caveat } from '../../acto-3/c12/kit12'
import { useBeats } from '../../acto-3/c12/useBeats'
import { flatLand } from '../../shared/bridges/bridgeModel'
import { Source } from '../../shared/tva/TvaKit'
import { BROADCASTS } from './content16'
import { ALERT, CREAM, FRANKLIN, GALACTUS, ORANGE, PAL16, PAPER, sfx16, SKY, SUE, SURFER } from './data16'
import { Colossus, Figure16, Head16, RetroPanel, RetroShip, RetroTv, Stars, WarmFrame } from './kit16'

/* ═══════════════════════════════════════════════════════════════
   Escenas 16–18 del Capítulo 16: el interés de Galactus por
   Franklin, su nacimiento y un mundo dividido.
   Escena 16: el dilema se EXPLICA; Fio no tiene que decidir nada.
   ═══════════════════════════════════════════════════════════════ */

/* ───────────── Escena 16 · El interés de Galactus por Franklin ───────────── */

export const INTEREST_STEPS = 4

export function GalactusWantsFranklin({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL16.galactus, mode: 'cosmic', intensity: 0.15 })
      tl.fromTo(q('.js-giant'), { autoAlpha: 0 }, { autoAlpha: 0.75, duration: reduced ? 0.3 : 3 }, 0).fromTo(q('.js-spark'), { autoAlpha: 0, scale: 0.2 }, { autoAlpha: 1, scale: 1, duration: 1.6, ease: 'power2.out' }, 1.2)
    }
    if (reached(3)) tl.add(() => sfx16('field'), 0).fromTo(q('.js-shield'), { autoAlpha: 0, scale: 0.6 }, { autoAlpha: 1, scale: 1, duration: 1.2, ease: 'back.out(1.6)' }, 0)
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden bg-[#020106]">
      <Stars n={60} seed={9} />
      <div className="js-giant invisible absolute -top-[6cqh] right-[-6cqw] h-[120cqh] w-[60cqw]">
        <Colossus className="h-full w-full" />
      </div>
      <div className="absolute bottom-[16cqh] left-[16cqw] h-[34cqh] w-[12cqw]">
        <Figure16 color={SUE} className="h-full w-full" />
        <span className="js-spark invisible absolute left-[38%] top-[44%] size-[2.4cqw] rounded-full" style={{ background: `radial-gradient(circle, #FFF6D8, ${FRANKLIN} 45%, transparent 70%)`, boxShadow: `0 0 2.4cqw ${FRANKLIN}` }} />
        <span className="js-shield invisible absolute inset-[-24%] rounded-full border-2" style={{ borderColor: SUE, boxShadow: `0 0 2cqw ${SUE}, inset 0 0 2cqw ${SUE}55` }} />
      </div>
      <Head16 kicker="Escena 16 · Una exigencia imposible" title="El interés de Galactus por Franklin" color={FRANKLIN} />
      <div className="js-s0 invisible absolute left-[5cqw] top-[22cqh] w-[28cqw]">
        <p className="font-body text-[1.05cqw] leading-snug text-white/90">Galactus percibe un <b style={{ color: FRANKLIN }}>poder extraordinario</b> en el hijo que esperan Reed y Sue.</p>
        <Source kind="film" className="mt-[0.5cqh]" />
      </div>
      <div className="js-s1 invisible absolute left-[5cqw] top-[33cqh] w-[28cqw]">
        <RetroPanel color={GALACTUS}>
          <p className="font-body text-[1.02cqw] leading-snug text-white/90">Propone perdonar a la Tierra… a cambio de Franklin.</p>
        </RetroPanel>
      </div>
      <div className="js-s2 invisible absolute left-[36cqw] top-[22cqh] w-[30cqw]">
        <div className="grid grid-cols-2 gap-[0.8cqw]">
          <div className="border-t-[0.3cqh] pt-[0.6cqh]" style={{ borderColor: FRANKLIN }}>
            <p className="font-hud text-[0.9cqw] font-bold uppercase tracking-[0.12em] text-white">Proteger a su hijo</p>
            <p className="font-body text-[0.85cqw] leading-snug text-white/75">Ningún padre entregaría a su bebé.</p>
          </div>
          <div className="border-t-[0.3cqh] pt-[0.6cqh]" style={{ borderColor: SKY }}>
            <p className="font-hud text-[0.9cqw] font-bold uppercase tracking-[0.12em] text-white">Salvar al planeta</p>
            <p className="font-body text-[0.85cqw] leading-snug text-white/75">Miles de millones de personas están en peligro.</p>
          </div>
        </div>
        <p className="mt-[1cqh] font-body text-[0.9cqw] italic text-white/70">El dilema de la familia: no es una pregunta para responder aquí.</p>
      </div>
      <div className="js-s3 invisible absolute bottom-[12cqh] left-[34cqw] w-[30cqw]">
        <RetroPanel color={SUE}>
          <p className="font-display text-[1.6cqw] uppercase italic leading-tight text-white">La familia se niega.</p>
          <p className="mt-[0.4cqh] font-body text-[0.95cqw] leading-snug text-white/85">No entregarán a Franklin. Buscarán otra manera de salvar la Tierra.</p>
          <Source kind="film" className="mt-[0.5cqh]" />
        </RetroPanel>
      </div>
    </div>
  )
}

/* ───────────── Escena 17 · El nacimiento de Franklin ───────────── */

export const BIRTH_STEPS = 5

export function FranklinBirth({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    const W = () => root.current?.clientWidth ?? 1600
    if (reached(0)) {
      deferAtmosphere({ palette: PAL16.alert, mode: 'cosmic', intensity: 0.3, energy: 0.4 })
    }
    if (reached(1)) tl.add(() => sfx16('surfer'), 0).fromTo(q('.js-chase'), { autoAlpha: 0, x: () => -W() * 0.3 }, { autoAlpha: 1, x: 0, duration: reduced ? 0.3 : 2, ease: 'power2.out' }, 0).fromTo(q('.js-alarm'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.25, repeat: reduced ? 0 : 5, yoyo: true }, 0).set(q('.js-alarm'), { autoAlpha: 1 })
    if (reached(3)) {
      deferAtmosphere({ palette: PAL16.franklin, mode: 'embers', intensity: 0.1, energy: 0 })
      tl.add(() => sfx16('heart'), 0.6).to(q('.js-chaos'), { autoAlpha: 0, duration: 1.6 }, 0).fromTo(q('.js-calm'), { autoAlpha: 0 }, { autoAlpha: 1, duration: reduced ? 0.3 : 2.4 }, 0.8)
    }
    if (reached(4)) tl.to(q('.js-born'), { autoAlpha: 0.3, duration: 0.6 }, 0).fromTo(q('.js-title > *'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 1.2, stagger: 0.8 }, 0.3)
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden bg-[#03020a]">
      <div className="js-chaos absolute inset-0">
        <div className="c16-drift absolute -inset-x-[10cqw] inset-y-0">
          <Stars n={120} seed={11} />
        </div>
        <div className="c16-shake absolute left-[50cqw] top-[40cqh] h-[14cqh]">
          <RetroShip className="h-full" />
        </div>
        <div className="js-chase invisible absolute left-[10cqw] top-[44cqh] h-[3cqh] w-[34cqw] rounded-full" style={{ background: `linear-gradient(90deg, transparent, ${SURFER}aa, #fff)`, boxShadow: `0 0 2cqw ${SURFER}` }} />
        <div className="js-alarm invisible absolute right-[4cqw] top-[7cqh] rounded-[0.6cqw] border-2 px-[1.2cqw] py-[0.8cqh]" style={{ borderColor: ALERT, background: 'rgb(0 0 0 / 0.7)' }}>
          <p className="font-display text-[1.4cqw] uppercase leading-none text-[#FF8A7A]">Persecución</p>
          <p className="mt-[0.3cqh] font-mono text-[0.6cqw] uppercase tracking-[0.2em] text-white/80">Silver Surfer detrás de la nave</p>
        </div>
        <div className="js-s2 invisible absolute bottom-[12cqh] left-[5cqw] w-[44cqw]">
          <RetroPanel color={ORANGE} title="Cooperación familiar" code="Huida">
            <p className="font-body text-[0.98cqw] leading-snug text-white/90">Los Cuatro Fantásticos escapan de Galactus y de su heraldo. Mientras huyen por el espacio, todos se esfuerzan por proteger a Sue… porque Franklin está a punto de nacer.</p>
            <Source kind="film" className="mt-[0.5cqh]" />
          </RetroPanel>
        </div>
      </div>
      <Head16 kicker="Escena 17 · El regreso desde el espacio" title="El nacimiento de Franklin" color={FRANKLIN} />
      <div className="js-calm invisible absolute inset-0" style={{ background: 'radial-gradient(ellipse at 50% 50%, rgb(255 210 122 / 0.28), #0c0703 70%)' }}>
        <WarmFrame className="m-[3cqw]" />
        <div className="js-born absolute left-1/2 top-[28cqh] flex -translate-x-1/2 flex-col items-center">
          <span className="block size-[14cqh] rounded-full" style={{ background: `radial-gradient(circle at 50% 40%, #FFF6D8, ${FRANKLIN} 40%, transparent 70%)`, boxShadow: `0 0 4cqw ${FRANKLIN}` }} />
          <Vitals alive color={FRANKLIN} className="mt-[2cqh] h-[5cqh] w-[24cqw]" />
          <p className="mt-[1cqh] max-w-[40cqw] text-center font-body text-[1.05cqw] leading-snug text-white/90">Franklin nace durante el regreso desde el espacio.</p>
          <Source kind="film" className="mt-[0.5cqh]" />
        </div>
        <div className="js-title absolute inset-x-0 top-[62cqh] text-center">
          <p className="invisible font-display text-[3.6cqw] uppercase leading-none" style={{ color: PAPER, textShadow: `0 0 2cqw ${FRANKLIN}` }}>
            Franklin Richards
          </p>
          <p className="invisible mt-[1.2cqh] font-display text-[2.2cqw] uppercase leading-none" style={{ color: CREAM }}>
            Una nueva vida.
          </p>
          <p className="invisible mt-[1cqh] font-display text-[2.2cqw] uppercase leading-none" style={{ color: FRANKLIN }}>
            Un poder desconocido.
          </p>
        </div>
      </div>
    </div>
  )
}

/* ───────────── Escena 18 · Un mundo dividido ───────────── */

export const DIVIDED_STEPS = 4

const PINS: [number, number][] = [
  [0.28, 0.32],
  [0.52, 0.28],
  [0.56, 0.52],
  [0.76, 0.34],
  [0.32, 0.66],
  [0.86, 0.68],
  [0.2, 0.4],
]

export function DividedWorld({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const land = useMemo(() => flatLand(72, 30), [])
  const [picked, setCh] = useState<string | null>(null)
  useBeats(root, step, ({ tl, q, reached }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL16.alert, mode: 'cosmic', intensity: 0.15 })
      tl.add(() => sfx16('tv'), 0).fromTo(q('.js-pin'), { autoAlpha: 0, scale: 0 }, { autoAlpha: 1, scale: 1, duration: 0.4, stagger: 0.12 }, 0.6)
    }
    if (reached(3)) deferAtmosphere({ palette: PAL16.warm, mode: 'cosmic', intensity: 0.15 })
  })
  const ch = picked ?? (step >= 3 ? 'sue' : BROADCASTS[0].id)
  const b = BROADCASTS.find((x) => x.id === ch)
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden bg-[#08070a]">
      <Head16 kicker="Escena 18 · La noticia llega a todo el planeta" title="Un mundo dividido" color={ALERT} />
      <div className="absolute left-[4cqw] top-[22cqh] h-[40cqh] w-[54cqw] overflow-hidden rounded-[1cqw] border-2 border-[#F2E6C8]/30 bg-[#0a1820]">
        <svg viewBox="0 0 100 50" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
          {land.map(([x, y], i) => (
            <rect key={i} x={x * 100} y={y * 50} width="1.2" height="1.4" fill={CREAM} opacity="0.22" />
          ))}
        </svg>
        {PINS.map(([x, y], i) => (
          <span key={i} className="js-pin invisible absolute size-[1cqw] rounded-full" style={{ left: `${x * 100}%`, top: `${y * 100}%`, background: ALERT, boxShadow: `0 0 1cqw ${ALERT}` }}>
            <span className="c16-ping absolute inset-0 rounded-full border-2" style={{ borderColor: ALERT, animationDelay: `${i * 0.3}s` }} />
          </span>
        ))}
        <p className="absolute bottom-[1cqh] left-[1cqw] font-mono text-[0.55cqw] uppercase tracking-[0.15em] text-white/50">Mapa internacional ilustrativo · reacciones en todo el mundo</p>
      </div>
      <div className="absolute right-[4cqw] top-[16cqh] w-[34cqw]">
        <RetroTv className="h-[30cqh] w-full" label="Emisión especial" color={ch === 'sue' ? SUE : ALERT}>
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-[1cqh] px-[2cqw] text-center" style={{ background: ch === 'sue' ? 'radial-gradient(circle, #1a3a4a, #0b1418)' : 'radial-gradient(circle, #3a1a1a, #0b0808)' }}>
            {ch === 'sue' && <Figure16 color={SUE} className="h-[12cqh]" />}
            <p className="font-display text-[1.6cqw] uppercase leading-none text-white">{b?.head}</p>
            <p className="font-body text-[0.95cqw] leading-snug text-white/85">{b?.d}</p>
          </div>
        </RetroTv>
        <div className="js-s1 invisible mt-[1.4cqh] flex flex-wrap gap-[0.4cqw]">
          {BROADCASTS.map((x) => (
            <button key={x.id} type="button" onClick={(e) => (setCh(x.id), sfx16('tv'), e.currentTarget.blur())} className="rounded-full border px-[0.8cqw] py-[0.4cqh] font-hud text-[0.7cqw] font-bold uppercase tracking-[0.12em] text-white" style={{ borderColor: ch === x.id ? CREAM : 'rgb(255 255 255 / 0.25)' }}>
              {x.head}
            </button>
          ))}
        </div>
        <p className="mt-[0.6cqh] font-mono text-[0.5cqw] uppercase tracking-[0.12em] text-white/40">Señales televisivas ilustrativas</p>
      </div>
      <div className="js-s0 invisible absolute bottom-[12cqh] left-[4cqw] w-[54cqw]">
        <p className="font-body text-[1.02cqw] leading-snug text-white/90">La población de Tierra-828 descubre que Galactus exige a Franklin a cambio de perdonar el planeta. El miedo se extiende.</p>
        <Source kind="film" className="mt-[0.4cqh]" />
      </div>
      <div className="js-s2 invisible absolute bottom-[12cqh] right-[4cqw] w-[34cqw]">
        <Caveat color={ALERT}>La familia más admirada del mundo pasa a estar bajo presión: muchos se preguntan por qué no aceptan el trato.</Caveat>
      </div>
      <div className="js-s3 invisible absolute right-[4cqw] top-[56cqh] w-[34cqw]">
        <RetroPanel color={SUE} title="Sue Storm" code="Mensaje a la población">
          <p className="font-body text-[0.95cqw] leading-snug text-white/90">Sue se dirige a la gente y defiende que existe otra solución: no se puede salvar el mundo entregando a un niño.</p>
          <Source kind="film" className="mt-[0.4cqh]" />
        </RetroPanel>
      </div>
    </div>
  )
}
