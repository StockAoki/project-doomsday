import { gsap } from 'gsap'
import { useEffect, useRef, useState } from 'react'
import { audio } from '../../../engine/audio'
import { useStore } from '../../../lib/createStore'
import type { SceneComponentProps } from '../../../types/presentation'
import { VideoSlot } from '../../acto-1/c06/kit06'
import { createRadarCtl, createRingsCtl, RING_MODES, type RingMode, setRings } from '../../shared/rings/ringsModel'
import { SignalRadar } from '../../shared/rings/SignalRadar'
import { TenRings } from '../../shared/rings/TenRings'
import { Source, TvaStamp } from '../../shared/tva/TvaKit'
import { addTo12, btn12, c12, CAST, GOLD, markOnce12, MEDIA, ORANGE, RING_BLUE, sfx12 } from './data12'
import { Caveat, Face, Fact, Head12, Panel, RecruitTicker, RingsSvg } from './kit12'
import { useBeats } from './useBeats'

/* ═══════════════════════════════════════════════════════════════
   Escenas 5–6 del Capítulo 12: los diez anillos interactivos
   (Three.js, simulación educativa) y la señal desconocida
   (escena de mitad de créditos de Shang-Chi).
   ═══════════════════════════════════════════════════════════════ */

/* ───────────── Escena 5 · Los diez anillos interactivos ───────────── */

export const LAB_STEPS = 3

const ABILITIES: { t: string; d: string; mode?: RingMode; pulse?: boolean }[] = [
  { t: 'Proyectiles', d: 'Se lanzan contra un objetivo y regresan a su portador.', mode: 'offense' },
  { t: 'Defensa', d: 'Se colocan delante para bloquear golpes y ataques.', mode: 'defense' },
  { t: 'Energía', d: 'Liberan descargas y ondas de energía.', pulse: true },
  { t: 'Movimiento', d: 'Ayudan a su portador a impulsarse y moverse en combate.', mode: 'orbit' },
]

export function RingsLab({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [ctl] = useState(() => createRingsCtl({ mode: 'orbit', power: 0, warm: 0 }))
  const [mode, setMode] = useState<RingMode>('orbit')
  const [spin, setSpin] = useState(true)
  const [orbit, setOrbit] = useState(true)
  const [warm, setWarm] = useState(0)
  const { ringModes } = useStore(c12)
  useEffect(() => {
    const tw = gsap.to(ctl, { power: 1, duration: 1.6, ease: 'power3.out', delay: 0.4 })
    return () => {
      tw.kill()
    }
  }, [ctl])
  useBeats(root, step)
  const choose = (m: RingMode) => {
    setMode(m)
    setRings(ctl, { mode: m })
    addTo12('ringModes', m)
    sfx12('rings')
  }
  const pulse = () => {
    setRings(ctl, { pulse: ctl.pulse + 1 })
    addTo12('ringModes', 'pulse')
    sfx12('pulse')
  }
  const shownMode = mode
  const flipSpin = () => {
    setSpin(!spin)
    setRings(ctl, { spin: !spin })
    audio.sfx('select')
  }
  const flipOrbit = () => {
    setOrbit(!orbit)
    setRings(ctl, { orbit: !orbit })
    audio.sfx('select')
  }
  const toggle = 'border px-[0.8cqw] py-[0.5cqh] font-hud text-[0.75cqw] font-bold uppercase tracking-[0.15em] transition-colors'
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Head12 kicker="Escena 5 · Simulación educativa" title="Los diez anillos" color={GOLD} />
      <TenRings ctl={ctl} className="absolute left-[2cqw] top-[16cqh] h-[70cqh] w-[58cqw]" />
      <p className="pointer-events-none absolute left-[5cqw] top-[80cqh] font-mono text-[0.6cqw] uppercase tracking-[0.2em] text-white/40">Arrastra para girar · modelo propio de la presentación</p>
      <div className="absolute right-[4cqw] top-[8cqh] w-[34cqw]">
        <Source kind="sim" />
        <p className="mt-[0.8cqh] font-body text-[0.95cqw] leading-snug text-white/75">Las formaciones de este simulador son una forma de explicarlo, no modos oficiales establecidos por Marvel.</p>
        <Panel className="js-s1 invisible mt-[1.6cqh] px-[1.2cqw] py-[1.2cqh]" color={GOLD}>
          <p className="font-hud text-[0.72cqw] font-bold uppercase tracking-[0.25em] text-[#FFD27A]">Configuraciones · {ringModes.length} exploradas</p>
          <div className="mt-[0.8cqh] grid grid-cols-2 gap-[0.4cqw]">
            {RING_MODES.map((m) => (
              <button key={m.id} type="button" onClick={(e) => (choose(m.id), e.currentTarget.blur())} className={toggle} style={{ borderColor: shownMode === m.id ? GOLD : 'rgb(255 255 255 / 0.2)', background: shownMode === m.id ? `${GOLD}30` : 'rgb(0 0 0 / 0.4)', color: '#fff' }}>
                {m.label}
              </button>
            ))}
          </div>
          <p className="mt-[0.8cqh] min-h-[5cqh] font-body text-[0.9cqw] leading-snug text-white/80">{RING_MODES.find((m) => m.id === shownMode)?.desc}</p>
          <div className="mt-[0.6cqh] flex flex-wrap gap-[0.4cqw]">
            <button type="button" onClick={(e) => (flipSpin(), e.currentTarget.blur())} className={toggle} style={{ borderColor: spin ? RING_BLUE : 'rgb(255 255 255 / 0.2)', color: '#fff' }}>
              Rotación individual: {spin ? 'sí' : 'no'}
            </button>
            <button type="button" onClick={(e) => (flipOrbit(), e.currentTarget.blur())} className={toggle} style={{ borderColor: orbit ? RING_BLUE : 'rgb(255 255 255 / 0.2)', color: '#fff' }}>
              Movimiento orbital: {orbit ? 'sí' : 'no'}
            </button>
            <button type="button" onClick={(e) => (pulse(), e.currentTarget.blur())} className={toggle} style={{ borderColor: ORANGE, color: '#fff', background: `${ORANGE}22` }}>
              ◎ Onda de energía
            </button>
          </div>
          <label className="mt-[1cqh] flex items-center gap-[0.8cqw] font-hud text-[0.75cqw] font-bold uppercase tracking-[0.15em] text-white/70">
            <span style={{ color: RING_BLUE }}>Azul</span>
            <input
              type="range"
              min={0}
              max={100}
              value={Math.round(warm * 100)}
              onChange={(e) => {
                const v = Number(e.target.value) / 100
                setWarm(v)
                setRings(ctl, { warm: v })
              }}
              onPointerUp={(e) => e.currentTarget.blur()}
              className="flex-1 accent-[#F2B53A]"
            />
            <span style={{ color: GOLD }}>Dorado</span>
          </label>
          <p className="mt-[0.4cqh] font-mono text-[0.55cqw] uppercase tracking-[0.12em] text-white/40">La iluminación es un recurso visual de la simulación.</p>
        </Panel>
        <div className="js-s2 invisible mt-[1.4cqh]">
          <div className="flex items-center gap-[0.8cqw]">
            <p className="font-hud text-[0.78cqw] font-bold uppercase tracking-[0.25em] text-white/80">Lo que muestra la película</p>
            <Source kind="film" />
          </div>
          <div className="mt-[0.6cqh] grid grid-cols-2 gap-[0.5cqw]">
            {ABILITIES.map((a) => (
              <button key={a.t} type="button" onClick={(e) => (a.pulse ? pulse() : a.mode && choose(a.mode), e.currentTarget.blur())} className="border border-white/15 bg-black/50 px-[0.7cqw] py-[0.6cqh] text-left transition-colors hover:border-[#F2B53A]">
                <p className="font-hud text-[0.82cqw] font-bold uppercase tracking-[0.12em] text-[#FFD27A]">{a.t}</p>
                <p className="mt-[0.2cqh] font-body text-[0.8cqw] leading-snug text-white/75">{a.d}</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

/* ───────────── Escena 6 · La señal desconocida ───────────── */

export const SIGNAL_STEPS = 5

export function UnknownSignal({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [radar] = useState(() => createRadarCtl({ range: 0.2 }))
  const [traced, setTraced] = useState(0)
  useBeats(root, step, ({ tl, q, reached }) => {
    if (reached(2)) tl.to(q('.js-lab'), { autoAlpha: 0, duration: 0.5 }, 0).fromTo(q('.js-radar'), { autoAlpha: 0, scale: 0.85 }, { autoAlpha: 1, scale: 1, duration: 1, onStart: () => sfx12('signal') }, 0.3)
    if (reached(3)) tl.add(() => markOnce12('signalAt'), 0).fromTo(q('.js-stamp'), { autoAlpha: 0, scale: 2 }, { autoAlpha: 1, scale: 1, duration: 0.4, ease: 'back.out(2)' }, 0.1)
    if (reached(4)) tl.to(q('.js-radar-wrap'), { autoAlpha: 0, duration: 0.6 }, 0)
  })
  const trace = () => {
    const n = Math.min(4, traced + 1)
    setTraced(n)
    gsap.to(radar, { range: 0.2 + n * 0.2, boost: 1, duration: 1.2 })
    gsap.to(radar, { boost: 0, duration: 1.4, delay: 1.2 })
    sfx12('signal')
  }
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <RecruitTicker add="carol" />
      <Head12 kicker="Escena 6 · Escena de mitad de créditos de Shang-Chi" title="La señal desconocida" color={GOLD} />
      <div className="js-lab absolute inset-x-[5cqw] top-[22cqh]">
        <div className="flex items-start gap-[1.4cqw]">
          {[
            { p: CAST.wong, t: 'Lleva a Shang-Chi y Katy a Kamar-Taj.' },
            { p: CAST.bruce, t: 'Analiza los anillos.' },
            { p: CAST.carol, t: 'Participa como holograma.' },
          ].map((c) => (
            <div key={c.p.id} className="js-s0 invisible w-[13cqw]">
              <Face p={c.p} className="h-[24cqh] w-full" style={c.p.id === 'carol-danvers' ? { opacity: 0.75, filter: 'hue-rotate(10deg) saturate(1.4)' } : undefined} />
              <p className="mt-[0.6cqh] font-body text-[0.9cqw] leading-snug text-white/75">{c.t}</p>
            </div>
          ))}
          <div className="js-s0 invisible relative ml-[1cqw] size-[24cqh]">
            <RingsSvg className="h-full w-full" spin={false} color={RING_BLUE} glow={RING_BLUE} />
            <p className="absolute inset-x-0 -bottom-[3cqh] text-center font-mono text-[0.6cqw] uppercase tracking-[0.2em] text-white/50">Los diez anillos</p>
          </div>
        </div>
        <div className="mt-[4cqh] grid grid-cols-3 gap-[1.6cqw]">
          <Fact className="js-s1 invisible" t="Origen desconocido" d="Nadie sabe todavía de dónde vienen los anillos." color={GOLD} />
          <Fact className="js-s1 invisible" t="Sin explicación completa" d="Tienen características que ni siquiera estos héroes consiguen explicar del todo." color={GOLD} />
          <Fact className="js-s1 invisible" t="Emiten una señal" d="Los anillos están enviando una señal… hacia algún lugar." color={ORANGE} />
        </div>
      </div>
      <div className="js-radar-wrap absolute inset-0">
        <div className="js-radar invisible absolute left-[5cqw] top-[18cqh] h-[66cqh] w-[52cqw]">
          <SignalRadar ctl={radar} className="absolute inset-0 h-full w-full" />
          <p className="absolute left-1/2 top-1/2 mt-[2cqh] -translate-x-1/2 font-mono text-[0.6cqw] uppercase tracking-[0.2em] text-[#9FD0FF]">Origen · Tierra</p>
        </div>
        <div className="js-radar invisible absolute right-[5cqw] top-[22cqh] w-[34cqw]">
          <Panel className="px-[1.2cqw] py-[1.4cqh]" color={GOLD}>
            <p className="font-mono text-[0.65cqw] uppercase tracking-[0.3em] text-[#FFD27A]">Radar cósmico · representación conceptual</p>
            <p className="mt-[1cqh] font-display text-[1.8cqw] uppercase leading-none text-white">Destino: desconocido</p>
            <p className="mt-[1cqh] font-hud text-[0.85cqw] font-bold uppercase tracking-[0.2em] text-white/60">Rastreo {traced}/4</p>
            <button type="button" onClick={(e) => (trace(), e.currentTarget.blur())} className={`${btn12} mt-[1cqh]`} style={{ borderColor: GOLD }}>
              ⟴ Rastrear la señal
            </button>
            <p className="mt-[1cqh] font-body text-[0.9cqw] leading-snug text-white/75">{traced >= 4 ? 'La señal sigue alejándose. Ni siquiera con el rastreo máximo se sabe adónde va ni quién la recibe.' : 'Cada rastreo sigue la señal un poco más lejos.'}</p>
          </Panel>
          <Caveat className="mt-[1.4cqh]" color="#F87171">
            La película no dice a quién va dirigida. No afirmamos que sea Kang, Doctor Doom, los Celestiales ni ningún otro personaje.
          </Caveat>
          <div className="js-stamp invisible mt-[2cqh]">
            <TvaStamp color={GOLD} rotate={-4}>
              Misterio registrado · Acto V
            </TvaStamp>
          </div>
        </div>
      </div>
      <div className="js-s4 invisible absolute left-[22cqw] top-[26cqh] flex w-[56cqw] gap-[2cqw]">
        <Face p={CAST.xialing} className="h-[44cqh] w-[17cqw] shrink-0" />
        <div>
          <p className="font-mono text-[0.65cqw] uppercase tracking-[0.3em] text-[#FF9AB0]">Escena poscréditos</p>
          <p className="mt-[0.6cqh] font-display text-[2cqw] uppercase leading-none text-white">Xialing toma el mando</p>
          <p className="mt-[1cqh] font-body text-[1.05cqw] leading-snug text-white/85">Tras la muerte de su padre, Xialing asume el control de la organización de los Diez Anillos. Lo que hará con ella queda abierto.</p>
          <Source kind="film" className="mt-[1cqh]" />
        </div>
      </div>
      <VideoSlot src={MEDIA.ringsVideo} label="Ver la escena" />
    </div>
  )
}
