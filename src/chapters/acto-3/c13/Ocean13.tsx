import { gsap } from 'gsap'
import { useEffect, useRef, useState } from 'react'
import { useStore } from '../../../lib/createStore'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { VideoSlot } from '../../acto-1/c06/kit06'
import { CompareBoard } from '../../shared/heroes/CompareBoard'
import { createOceanCtl, createSonarCtl, createWaterCtl, setOcean } from '../../shared/ocean/oceanModel'
import { OceanCity } from '../../shared/ocean/OceanCity'
import { Sonar } from '../../shared/ocean/Sonar'
import { WaterLayer } from '../../shared/ocean/WaterLayer'
import { Source, TvaStamp } from '../../shared/tva/TvaKit'
import { Caveat, Fact, Head12, Panel } from '../c12/kit12'
import { useBeats } from '../c12/useBeats'
import { CIV_ROWS, CIVS, ORIGIN, TALOKAN_ZONES } from './content13'
import { addTo13, btn13, c13, CAST13, GOLD13, markOnce13, MEDIA13, PAL13, SEA_GREEN, sfx13, TEAL, VIOLET } from './data13'
import { Face13 } from './kit13'

/* ═══════════════════════════════════════════════════════════════
   Escenas 5–9 del Capítulo 13: la amenaza bajo el océano, Namor,
   el origen de Talokan, la exploración de Talokan (Three.js) y la
   comparación de las dos civilizaciones ocultas.
   Azul profundo, turquesa y verde.
   ═══════════════════════════════════════════════════════════════ */

/* ───────────── Escena 5 · Una amenaza bajo el océano ───────────── */

export const THREAT_STEPS = 6

export function OceanThreat({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [water] = useState(() => createWaterCtl({ light: 1 }))
  const [sonar] = useState(() => createSonarCtl())
  useEffect(() => {
    const L = [1, 1, 0.35, 0.25, 0.15, 0.12][Math.max(0, Math.min(5, step))]
    const tw = gsap.to(water, { light: L, sink: step === 2 ? 1 : 0, figures: step >= 4 ? 1 : 0, duration: 3, ease: 'sine.inOut' })
    const ts = gsap.to(sonar, { contacts: step >= 3 ? 6 : 0, duration: 2 })
    gsap.set(sonar, { unknown: step >= 4 })
    return () => {
      tw.kill()
      ts.kill()
    }
  }, [step, water, sonar])
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL13.ocean, mode: 'cosmic', intensity: 0.2 })
    if (reached(2)) tl.add(() => sfx13('water'), 0).to(q('.js-ship, .js-top'), { autoAlpha: 0, y: reduced ? 0 : -60, duration: 2 }, 0)
    if (reached(3)) tl.add(() => sfx13('sonar'), 0)
    if (reached(5)) tl.to(q('.js-sonar, .js-deep'), { autoAlpha: 0.15, duration: 0.8 }, 0).fromTo(q('.js-name'), { autoAlpha: 0, letterSpacing: '1.2em', filter: 'blur(12px)' }, { autoAlpha: 1, letterSpacing: '0.3em', filter: 'blur(0px)', duration: reduced ? 0.3 : 2.4 }, 0.4)
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <WaterLayer ctl={water} className="absolute inset-0 h-full w-full" />
      <svg viewBox="0 0 200 40" className="js-ship js-s0 invisible absolute left-[30cqw] top-[2cqh] w-[40cqw]" aria-hidden>
        <path d="M20 28 L180 28 L166 38 L34 38 Z" fill="#0a141c" />
        <rect x="60" y="14" width="50" height="14" fill="#0a141c" />
        <rect x="120" y="4" width="6" height="24" fill="#0a141c" />
        <path d="M120 4 L150 26" stroke="#0a141c" strokeWidth="2" />
        <line x1="123" y1="28" x2="123" y2="40" stroke="#7FE8E0" strokeWidth="1" strokeDasharray="2 2" />
      </svg>
      <div className="js-top absolute left-[5cqw] top-[24cqh] w-[42cqw] space-y-[1.6cqh]">
        <Head12 kicker="Escena 5 · Wakanda Forever" title="Una amenaza bajo el océano" color={TEAL} className="!static" />
        <Fact className="js-s0 invisible" t="Una expedición en el océano" d="Un equipo en un barco utiliza una máquina capaz de detectar vibranium bajo el fondo marino." color={TEAL} />
        <Fact className="js-s1 invisible" t="Vibranium fuera de Wakanda" d="La máquina lo encuentra. El descubrimiento amenaza con revelar la existencia de otra civilización que nadie conoce." color={VIOLET} />
      </div>
      <div className="js-sonar absolute right-[5cqw] top-[16cqh] w-[34cqw]">
        <div className="js-s2 invisible">
          <p className="font-mono text-[0.65cqw] uppercase tracking-[0.3em] text-[#9FE8E0]">Sonar · representación conceptual</p>
          <Sonar ctl={sonar} className="mt-[1cqh] aspect-square w-full" />
        </div>
        <p className="js-s4 invisible mt-[1cqh] font-hud text-[0.9cqw] font-bold uppercase tracking-[0.2em] text-[#FF8A8A]">Señales desconocidas</p>
      </div>
      <div className="js-deep absolute left-[5cqw] top-[24cqh] w-[40cqw] space-y-[1.6cqh]">
        <p className="js-s2 invisible font-display text-[2.4cqw] uppercase leading-none text-[#BFF4EE]">Descenso…</p>
        <p className="js-s2 invisible font-body text-[1.05cqw] text-white/75">Cuanto más bajamos, menos luz llega desde la superficie.</p>
        <p className="js-s4 invisible font-body text-[1.05cqw] leading-snug text-white/85">Unas siluetas aparecen en la oscuridad: guerreros que viven bajo el agua. Atacan a la expedición para proteger su secreto.</p>
        <Source kind="film" className="js-s4 invisible" />
      </div>
      <p className="js-name invisible pointer-events-none absolute inset-x-0 top-[38cqh] text-center font-display text-[7cqw] uppercase leading-none text-[#BFFFF4]" style={{ textShadow: `0 0 3cqw ${TEAL}` }}>
        Talokan
      </p>
      <VideoSlot src={MEDIA13.sonarVideo} label="Ver la escena" />
    </div>
  )
}

/* ───────────── Escena 6 · Namor ───────────── */

export const NAMOR_STEPS = 3

const ABILITIES = [
  { id: 'ruler', t: 'Gobernante de Talokan', d: 'Su pueblo lo llama K’uk’ulkan, la serpiente emplumada.' },
  { id: 'age', t: 'Siglos de historia', d: 'Nació en el siglo XVI y sigue vivo en la actualidad.' },
  { id: 'mutant', t: 'Mutante', d: 'En la película, el propio Namor se describe como mutante.' },
  { id: 'breathe', t: 'Respira en ambos mundos', d: 'Puede respirar bajo el agua y también en la superficie, a diferencia de su pueblo.' },
  { id: 'strength', t: 'Fuerza sobrehumana', d: 'Es mucho más fuerte que un ser humano.' },
  { id: 'flight', t: 'Vuela', d: 'Gracias a las pequeñas alas de sus tobillos.' },
  { id: 'long', t: 'Longevidad', d: 'Envejece muchísimo más despacio que cualquier persona.' },
  { id: 'people', t: 'Su prioridad', d: 'Proteger a su pueblo por encima de todo.' },
]

export function NamorFile({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [sel, setSel] = useState('ruler')
  useBeats(root, step, ({ tl, q, reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL13.talokan, mode: 'cosmic', intensity: 0.25 })
    if (reached(0)) tl.fromTo(q('.js-namor'), { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 1.4 }, 0)
    if (reached(2)) tl.add(() => markOnce13('namorMutantAt'), 0)
  })
  const a = ABILITIES.find((x) => x.id === sel)!
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Head12 kicker="Escena 6 · El gobernante de Talokan" title="Namor" color={TEAL} sub="Su pueblo lo conoce como K’uk’ulkan." />
      <Face13 p={CAST13.namor} className="js-namor invisible absolute left-[5cqw] top-[28cqh] h-[54cqh] w-[22cqw]" />
      <div className="absolute left-[30cqw] right-[5cqw] top-[28cqh]">
        <p className="js-s0 invisible font-mono text-[0.65cqw] uppercase tracking-[0.3em] text-[#9FE8E0]">Expediente · toca cada rasgo</p>
        <div className="js-s1 invisible mt-[1cqh] grid grid-cols-4 gap-[0.5cqw]">
          {ABILITIES.map((x) => (
            <button key={x.id} type="button" onClick={(e) => (setSel(x.id), sfx13('holo'), e.currentTarget.blur())} className="border px-[0.6cqw] py-[0.7cqh] text-left font-hud text-[0.8cqw] font-bold uppercase leading-tight tracking-[0.06em] text-white transition-colors" style={{ borderColor: sel === x.id ? TEAL : 'rgb(255 255 255 / 0.18)', background: sel === x.id ? `${TEAL}2a` : 'rgb(0 0 0 / 0.5)' }}>
              {x.t}
            </button>
          ))}
        </div>
        <Panel className="js-s1 invisible mt-[1.6cqh] min-h-[14cqh] px-[1.4cqw] py-[1.4cqh]" color={TEAL}>
          <div key={a.id}>
            <p className="font-display text-[1.9cqw] uppercase leading-none text-white">{a.t}</p>
            <p className="mt-[1cqh] font-body text-[1.1cqw] leading-snug text-white/85">{a.d}</p>
            <Source kind="film" className="mt-[1cqh]" />
          </div>
        </Panel>
        <div className="js-s2 invisible mt-[1.6cqh] flex items-start gap-[1.2cqw]">
          <TvaStamp color={SEA_GREEN} rotate={-3}>
            Referencia guardada · Capítulo 15
          </TvaStamp>
          <Caveat className="flex-1" color={TEAL}>
            Namor se identifica como mutante, y lo recordaremos al hablar de los X-Men. Eso no significa que pertenezca oficialmente a los X-Men.
          </Caveat>
        </div>
      </div>
    </div>
  )
}

/* ───────────── Escena 7 · El origen de Talokan ───────────── */

export const ORIGIN_STEPS = 7

export function TalokanOrigin({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [water] = useState(() => createWaterCtl({ light: 0.55 }))
  useBeats(root, step, ({ tl, q, reached }) => {
    for (let n = 0; n < ORIGIN.length; n++) if (reached(n)) tl.to(q('.js-dot'), { top: `${(n / (ORIGIN.length - 1)) * 100}%`, duration: 0.8 }, 0)
    if (reached(6)) tl.to(q('.js-time'), { autoAlpha: 0, duration: 0.6 }, 0)
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <WaterLayer ctl={water} className="absolute inset-0 h-full w-full opacity-70" />
      <Head12 kicker="Escena 7 · El relato de Namor" title="El origen de Talokan" color={TEAL} />
      <Source kind="story" className="absolute right-[5cqw] top-[9cqh]" />
      <div className="js-time absolute left-[8cqw] right-[8cqw] top-[22cqh] h-[62cqh]">
        <div className="absolute bottom-0 left-[10cqw] top-0 w-[0.25cqw] bg-white/15">
          <span className="js-dot absolute left-1/2 top-0 size-[1.2cqw] -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ background: TEAL, boxShadow: `0 0 1cqw ${TEAL}` }} />
        </div>
        {ORIGIN.map((o, i) => (
          <div key={o.t} className={`js-s${i} invisible absolute left-0 right-0 flex gap-[3cqw]`} style={{ top: `${(i / (ORIGIN.length - 1)) * 92}%` }}>
            <p className="w-[9cqw] shrink-0 text-right font-mono text-[0.8cqw] uppercase tracking-[0.15em] text-[#9FE8E0]">{o.y}</p>
            <div className="ml-[1cqw]">
              <p className="font-hud text-[1.05cqw] font-bold uppercase tracking-[0.06em] text-white">{o.t}</p>
              <p className="font-body text-[0.95cqw] leading-snug text-white/75">{o.d}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="js-s6 invisible absolute inset-x-[10cqw] top-[30cqh] grid grid-cols-2 gap-[2cqw]">
        <Panel className="px-[1.6cqw] py-[1.8cqh]" color={TEAL}>
          <p className="font-display text-[2.2cqw] uppercase leading-none text-white">Talokan · MCU</p>
          <p className="mt-[1cqh] font-body text-[1.05cqw] leading-snug text-white/85">Civilización submarina de origen maya, creada en el siglo XVI gracias a una planta relacionada con el vibranium.</p>
          <Source kind="film" className="mt-[1cqh]" />
        </Panel>
        <Panel className="px-[1.6cqw] py-[1.8cqh]" color="#7A8AA8">
          <p className="font-display text-[2.2cqw] uppercase leading-none text-white">Atlantis · cómics</p>
          <p className="mt-[1cqh] font-body text-[1.05cqw] leading-snug text-white/85">En los cómics, el reino de Namor es Atlantis. El MCU cambió su origen y creó Talokan: no son lo mismo.</p>
        </Panel>
      </div>
    </div>
  )
}

/* ───────────── Escena 8 · Explora Talokan ───────────── */

export const EXPLORE_T_STEPS = 2

export function ExploreTalokan({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [ctl] = useState(() => createOceanCtl({ zone: 0, reveal: 0, light: 1 }))
  const [zone, setZone] = useState(0)
  const { talokanSeen } = useStore(c13)
  useEffect(() => {
    const tw = gsap.to(ctl, { reveal: 1, duration: 6, ease: 'power2.inOut', delay: 0.5 })
    return () => {
      tw.kill()
    }
  }, [ctl])
  useBeats(root, step, ({ reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL13.abyss, mode: 'cosmic', intensity: 0.08 })
  })
  const go = (i: number) => {
    setZone(i)
    setOcean(ctl, { zone: i })
    addTo13('talokanSeen', TALOKAN_ZONES[i].id)
    sfx13('water')
  }
  const z = TALOKAN_ZONES[zone]
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <OceanCity ctl={ctl} className="absolute inset-0" />
      <div className="pointer-events-none absolute inset-0" style={{ background: 'linear-gradient(90deg, rgb(1 8 12 / 0.85), transparent 45%), linear-gradient(0deg, rgb(1 8 12 / 0.6), transparent 30%)' }} />
      <Head12 kicker="Escena 8 · Exploración conceptual" title="Explora Talokan" color={TEAL} />
      <div className="js-s0 invisible absolute left-[5cqw] top-[22cqh] w-[30cqw]">
        <div className="flex flex-wrap gap-[0.4cqw]">
          {TALOKAN_ZONES.map((t, i) => (
            <button key={t.id} type="button" onClick={(e) => (go(i), e.currentTarget.blur())} className={btn13} style={{ borderColor: zone === i ? TEAL : 'rgb(255 255 255 / 0.25)', background: zone === i ? `${TEAL}30` : 'rgb(0 0 0 / 0.5)' }}>
              {t.name}
            </button>
          ))}
        </div>
        <Panel className="mt-[1.6cqh] px-[1.4cqw] py-[1.4cqh]" color={TEAL}>
          <div key={z.id}>
            <p className="font-display text-[1.9cqw] uppercase leading-none text-white">{z.name}</p>
            <p className="mt-[1cqh] font-body text-[1.05cqw] leading-snug text-white/85">{z.t}</p>
          </div>
        </Panel>
        <p className="mt-[1cqh] font-hud text-[0.8cqw] font-bold uppercase tracking-[0.2em] text-white/55">
          Zonas exploradas: {talokanSeen.length}/{TALOKAN_ZONES.length} · arrastra para girar
        </p>
      </div>
      <div className="js-s1 invisible absolute bottom-[12cqh] left-[5cqw] w-[30cqw]">
        <Caveat color={TEAL}>Zonas conceptuales y diseño propio de la presentación: no son ubicaciones oficiales de la película. Lo importante: Talokan desarrolló su propia cultura y tecnología, sin depender del mundo de la superficie.</Caveat>
      </div>
    </div>
  )
}

/* ───────────── Escena 9 · Dos civilizaciones ocultas ───────────── */

export const CIVS_STEPS = 2

export function TwoCivilizations({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [realm, setRealm] = useState<'wakanda' | 'talokan'>('wakanda')
  useBeats(root, step)
  const c = CIVS.find((x) => x.id === realm)!
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <div className="pointer-events-none absolute inset-0 transition-[background] duration-1000" style={{ background: realm === 'wakanda' ? `radial-gradient(ellipse at 20% 30%, ${VIOLET}33, transparent 60%)` : `radial-gradient(ellipse at 80% 70%, ${TEAL}33, transparent 60%)` }} />
      <Head12 kicker="Escena 9 · Comparación" title="Dos civilizaciones ocultas" color={GOLD13} />
      <div className="js-s0 invisible absolute right-[5cqw] top-[9cqh] flex gap-[0.5cqw]">
        {CIVS.map((x) => (
          <button key={x.id} type="button" onClick={(e) => (setRealm(x.id as 'wakanda' | 'talokan'), sfx13(x.id === 'wakanda' ? 'holo' : 'water'), e.currentTarget.blur())} className={btn13} style={{ borderColor: realm === x.id ? x.color : 'rgb(255 255 255 / 0.25)', background: realm === x.id ? `${x.color}33` : undefined }}>
            {x.name}
          </button>
        ))}
      </div>
      <div className="js-s0 invisible absolute inset-x-[5cqw] top-[20cqh] grid grid-cols-[1fr_24cqw] gap-[2cqw]">
        <CompareBoard items={CIVS} rows={CIV_ROWS} cols={2} accent={c.color} compact className="h-[56cqh]" />
        <Panel className="px-[1.2cqw] py-[1.4cqh]" color={c.color}>
          <div key={c.id}>
            <p className="font-mono text-[0.62cqw] uppercase tracking-[0.3em]" style={{ color: c.color }}>
              Reino seleccionado
            </p>
            <p className="mt-[0.6cqh] font-display text-[2.4cqw] uppercase leading-none text-white">{c.name}</p>
            <p className="mt-[1.2cqh] font-body text-[1cqw] leading-snug text-white/85">{c.values.world}</p>
            <p className="mt-[1cqh] font-body text-[1cqw] leading-snug text-white/70">{c.values.vib}</p>
          </div>
        </Panel>
      </div>
      <Panel className="js-s1 invisible absolute inset-x-[5cqw] top-[78cqh] px-[1.4cqw] py-[1cqh]" color={GOLD13}>
        <p className="font-body text-[1.05cqw] leading-snug text-white/90">
          <b className="font-hud uppercase tracking-[0.1em] text-white">Lo que comparten:</b> ambos quieren proteger su independencia y su vibranium. <b className="font-hud uppercase tracking-[0.1em] text-white">Lo que los enfrenta:</b> ven el mundo exterior de forma distinta.
        </p>
      </Panel>
    </div>
  )
}
