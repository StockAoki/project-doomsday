import { useRef, useState } from 'react'
import { setAtmosphere } from '../../../engine/atmosphere'
import { audio } from '../../../engine/audio'
import { Corners, Split } from '../../../scenes/kit/Kit'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { Dossier, Frame, type Fact } from '../c04/kit04'
import { CAST, GEM_ORDER } from '../c05/cast'
import { CastCard, ThanosGauntlet } from '../c05/kit05'
import { Narration } from './kit06'
import { useSteps } from './useSteps'

/* ═══════════════════════════════════════════════════════════════
   Escenas 1–4 del Capítulo 06.
   ═══════════════════════════════════════════════════════════════ */

/* ───────────── Escena 1 · Las consecuencias del chasquido ───────────── */

export const AFTER_STEPS = 4
const VANISHED = CAST.filter((c) => c.fate === 'vanished')

export function Aftermath({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useSteps(
    root,
    step,
    ({ tl, q, reached, reduced }) => {
      if (reached(0)) {
        deferAtmosphere({ intensity: 0, energy: 0, fog: 0.2 })
        tl.fromTo(q('.js-vcard'), { autoAlpha: 0 }, { autoAlpha: 1, duration: reduced ? 0.4 : 2.2, stagger: reduced ? 0 : 0.35, ease: 'power1.inOut' }, 2)
      }
      if (reached(1)) tl.to(q('.js-vcard'), { opacity: 0.35, duration: 2 }).fromTo(q('.js-lost'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.4, stagger: 0.2 }, '<')
      if (reached(2)) {
        tl.to(q('.js-grid'), { opacity: 0.15, duration: 1.2 })
          .set(q('.js-clint'), { autoAlpha: 1 })
          .fromTo(q('.js-clint'), { opacity: 0 }, { opacity: 1, duration: 2 })
          .to(q('.js-family'), { opacity: 0, y: -14, filter: 'blur(4px)', duration: reduced ? 0.3 : 2.4, stagger: reduced ? 0 : 1, ease: 'power1.in' }, '+=1.5')
      }
      if (reached(3)) tl.to(q('.js-clint'), { opacity: 0.25, duration: 1.5 })
    },
    { delay: 0.8 },
  )
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden bg-black/80">
      <div className="js-grid absolute inset-x-[8cqw] top-[12cqh] grid grid-cols-6 gap-[1cqw]">
        {VANISHED.map((c) => (
          <div key={c.id} className="js-vcard invisible relative aspect-[3/4]">
            <CastCard c={c} dim className="h-full w-full" />
            <span className="js-lost invisible absolute inset-x-0 top-[0.4cqh] text-center font-hud text-[0.55cqw] font-bold uppercase tracking-[0.2em] text-[#a08a72]">Sin señal</span>
          </div>
        ))}
      </div>
      <div className="js-clint invisible absolute inset-x-[8cqw] top-[14cqh] h-[50cqh]">
        <svg viewBox="0 0 1000 420" className="h-full w-full" aria-hidden>
          <rect width="1000" height="420" fill="#14120e" />
          <path d="M0 330 Q500 300 1000 330 L1000 420 L0 420 Z" fill="#1f2a18" />
          <circle cx="820" cy="250" r="40" fill="none" stroke="#6a5a3a" strokeWidth="6" />
          <circle cx="820" cy="250" r="20" fill="none" stroke="#8a2a1a" strokeWidth="6" />
          <g fill="#0b0a08">
            <path d="M200 330 L206 230 Q212 210 230 210 Q248 210 252 230 L258 330 Z" />
            <circle cx="230" cy="190" r="18" />
          </g>
          {[
            [330, 24, 70],
            [400, 18, 52],
            [460, 16, 44],
            [520, 22, 64],
          ].map(([x, r, h], i) => (
            <g key={x} className="js-family" fill="#2a2620">
              <path d={`M${x - r * 0.7} 330 L${x - r * 0.5} ${330 - h} Q${x} ${320 - h - r * 0.4} ${x + r * 0.5} ${330 - h} L${x + r * 0.7} 330 Z`} />
              <circle cx={x} cy={330 - h - r * 0.9} r={r * 0.7} />
              {i === 1 && <path d={`M${x + 12} ${330 - h + 6} L${x + 40} ${330 - h - 6}`} stroke="#2a2620" strokeWidth="3" />}
            </g>
          ))}
        </svg>
      </div>
      <Narration
        tone="quiet"
        place="bottom-center"
        color="#a08a72"
        step={step}
        lines={[
          { d: 'Tras el chasquido, la mitad de los seres vivos del universo desapareció.' },
          { d: 'Ciudades medio vacías. Familias rotas. Nadie sabía si podrían volver.' },
          { t: 'Clint Barton', d: 'Estaba en su granja enseñando a su hija a disparar. Al girarse, su mujer y sus tres hijos habían desaparecido.' },
          { d: 'Los héroes habían perdido. Y el mundo tenía que seguir adelante sin la mitad de los suyos.' },
        ]}
      />
    </div>
  )
}

/* ───────────── Escena 2 · Captain Marvel ───────────── */

const CM_FACTS: Fact[] = [
  { tag: 'Piloto', text: 'Carol Danvers era piloto de pruebas de la Fuerza Aérea de Estados Unidos.' },
  { tag: '1989', text: 'Su avión, con un motor experimental alimentado por la energía del Teseracto, se estrelló. Carol absorbió esa energía.' },
  { tag: 'Los Kree', text: 'Los Kree la capturaron, le borraron la memoria y la convirtieron en una de sus guerreras.' },
  { tag: 'Los Skrulls', text: 'Le enseñaron a odiar a los Skrulls, unos cambiaformas… que en realidad eran refugiados. Los Kree le mentían.' },
  { tag: '1995', text: 'En la Tierra conoce a un joven Nick Fury. Juntos descubren la verdad y Carol recupera su identidad.' },
  { tag: 'El localizador', text: 'Antes de partir a ayudar a los Skrulls, deja a Fury un localizador para emergencias. Él lo activó al desaparecer.', highlight: true },
]
export const CM_STEPS = CM_FACTS.length + 2
const CM = '#F2C14E'

export function CaptainMarvel({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const o2 = Math.max(4, 100 - Math.max(step, 0) * 14)
  useSteps(root, step, ({ tl, q, reached, reduced, instant }) => {
    if (reached(0)) tl.fromTo(q('.js-pager'), { autoAlpha: 0, scale: 0.8 }, { autoAlpha: 1, scale: 1, duration: 1.2 }).fromTo(q('.js-ship'), { x: 0 }, { x: 30, rotation: 6, duration: 30, ease: 'none', svgOrigin: '300 220' }, 0)
    if (reached(CM_FACTS.length + 1)) {
      tl.add(() => {
        if (!instant) audio.sfx('thunder')
        setAtmosphere({ energy: 0.8 })
      })
        .fromTo(q('.js-carol'), { autoAlpha: 0, scale: 0.2 }, { autoAlpha: 1, scale: 1, duration: reduced ? 0.3 : 1.4, ease: 'power3.out', svgOrigin: '300 120' })
        .to(q('.js-carol'), { x: 0, y: 70, duration: 1.4, ease: 'power2.inOut' })
        .to(q('.js-ship, .js-carol'), { x: '+=110', y: '+=70', duration: reduced ? 0.3 : 2.6, ease: 'power2.in' })
        .fromTo(q('.js-earth'), { autoAlpha: 0, scale: 0.6 }, { autoAlpha: 1, scale: 1, duration: 2, svgOrigin: '470 360' }, '<')
        .fromTo(q('.js-saved'), { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 1 })
        .add(() => setAtmosphere({ energy: 0.2 }))
    }
  })
  return (
    <div ref={root} className="h-full w-full">
      <Dossier color={CM} kicker="Captain Marvel · Ant-Man and the Wasp · Endgame" title="Captain Marvel" facts={CM_FACTS} step={step} side="right">
        <div data-at="0" data-fx="blur" className="reveal-block h-full w-full">
          <Frame color={CM} title="La nave Benatar · a la deriva" hint={`Oxígeno ${step >= CM_FACTS.length + 1 ? 'a salvo' : `${o2}%`}`}>
            <svg viewBox="0 0 600 460" className="absolute inset-0 h-full w-full" aria-hidden>
              <defs>
                <radialGradient id="c06-carol">
                  <stop offset="0" stopColor="#fff6d0" />
                  <stop offset="0.35" stopColor={CM} stopOpacity="0.8" />
                  <stop offset="1" stopColor={CM} stopOpacity="0" />
                </radialGradient>
              </defs>
              {Array.from({ length: 70 }, (_, i) => (
                <circle key={i} cx={(i * 97) % 600} cy={(i * 61) % 460} r={(i % 3) * 0.5 + 0.5} fill="#dfe6ff" opacity="0.5" />
              ))}
              <g className="js-earth" opacity="0">
                <circle cx="470" cy="360" r="70" fill="#1d4e8f" />
                <path d="M430 340 Q460 310 490 330 Q510 360 480 380 Q450 390 430 340 Z" fill="#2f6a46" />
              </g>
              <g className="js-ship">
                <path d="M220 220 L330 196 L380 220 L330 244 Z" fill="#8a8f99" stroke="#c9d1da" />
                <path d="M260 210 L300 210" stroke="#3a3f46" strokeWidth="4" />
              </g>
              <g className="js-carol" opacity="0">
                <circle cx="300" cy="120" r="70" fill="url(#c06-carol)" />
                <path d="M300 96 L306 114 L324 114 L310 124 L316 142 L300 131 L284 142 L290 124 L276 114 L294 114 Z" fill="#fff6d0" />
              </g>
            </svg>
            <div className="js-pager invisible absolute left-[1.2cqw] top-[5cqh] rounded-[0.6cqw] border-2 border-[#3a3f46] bg-[#22262c] px-[0.8cqw] py-[0.6cqh] font-hud text-[0.75cqw] font-bold uppercase tracking-[0.2em] text-[#7CFF4F]">
              ✦ Señal recibida
            </div>
            <p className="js-saved invisible absolute inset-x-[1.2cqw] bottom-[1.6cqh] font-body text-[1.15cqw] text-white/90">
              Tony y Nebula llevaban 22 días a la deriva, sin comida ni oxígeno. Carol los trae de vuelta a la Tierra.
            </p>
          </Frame>
        </div>
      </Dossier>
    </div>
  )
}

/* ───────────── Escena 3 · Las gemas han desaparecido ───────────── */

export const GONE_STEPS = 5

export function GemsGone({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useSteps(root, step, ({ tl, q, reached, reduced, instant }) => {
    if (reached(0)) tl.fromTo(q('.js-garden'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 2 })
    if (reached(1)) tl.fromTo(q('.js-glove'), { autoAlpha: 0, y: -40, rotation: -20 }, { autoAlpha: 1, y: 0, rotation: 8, duration: 1, ease: 'bounce.out' }).add(() => !instant && audio.sfx('impact'), '<0.6')
    if (reached(2)) {
      tl.to(q('[data-g]'), { scale: 0, autoAlpha: 0, filter: 'blur(6px)', duration: reduced ? 0.3 : 1.6, stagger: 0.25, ease: 'power2.in' })
        .fromTo(q('.js-dust'), { autoAlpha: 0, x: 0, y: 0 }, { autoAlpha: 0.9, x: () => (Math.random() - 0.5) * 220, y: () => -40 - Math.random() * 160, duration: 2.4, stagger: 0.01, ease: 'power2.out' }, '<0.3')
        .to(q('.js-dust'), { autoAlpha: 0, duration: 1 }, '-=0.8')
        .to(q('.js-glove'), { filter: 'grayscale(1) brightness(0.6)', duration: 1.4 }, '<')
    }
    if (reached(3)) tl.fromTo(q('.js-strike'), { autoAlpha: 0, scaleX: 0 }, { autoAlpha: 1, scaleX: 1, duration: 0.3, transformOrigin: 'left center' }).add(() => !instant && audio.sfx('thunder')).to(q('.js-strike'), { autoAlpha: 0, duration: 1 }).to(q('.js-thanos'), { opacity: 0.15, duration: 2 }, '<')
    if (reached(4)) tl.set(q('.js-moral'), { autoAlpha: 1 }).fromTo(q('.js-moral .js-word'), { yPercent: 110 }, { yPercent: 0, duration: 1.2, stagger: 0.08 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="js-garden invisible absolute inset-0 h-full w-full" aria-hidden>
        <rect width="1600" height="900" fill="#2a2a3a" />
        <path d="M0 620 Q800 560 1600 620 L1600 900 L0 900 Z" fill="#2f4a2a" />
        <path d="M1180 620 L1180 520 L1260 470 L1340 520 L1340 620 Z" fill="#1a1a14" />
        <g className="js-thanos" fill="#241634">
          <path d="M1000 640 L1012 520 Q1020 490 1060 488 Q1100 490 1106 520 L1118 640 Z" />
          <ellipse cx="1060" cy="462" rx="30" ry="34" />
        </g>
        <path className="js-strike" d="M1000 420 L1130 520" stroke="#dff4ff" strokeWidth="6" opacity="0" style={{ filter: 'drop-shadow(0 0 10px #9FD3FF)' }} />
      </svg>
      <div className="absolute left-[38cqw] top-[34cqh] h-[40cqh]">
        <ThanosGauntlet gems={GEM_ORDER} label={false} className="js-glove invisible h-full" />
        {Array.from({ length: 40 }, (_, i) => (
          <span key={i} className="js-dust invisible absolute left-1/2 top-[40%] size-[0.3cqw] rounded-full" style={{ background: ['#3D8BFF', '#FFD23F', '#FF2E3A', '#A23BFF', '#2FE07A', '#FF8A1F'][i % 6] }} />
        ))}
      </div>
      <p className="js-moral invisible pointer-events-none absolute inset-x-[10cqw] top-[12cqh] text-center font-display text-[3.2cqw] uppercase leading-[1.05] text-white">
        <Split text="Ganar una batalla no siempre significa ganar la guerra." />
      </p>
      <Narration
        color="#9FD3FF"
        step={step}
        lines={[
          { k: 'Tres semanas después', t: 'El Jardín', d: 'Nebula y Rocket detectan un pico de energía: Thanos ha vuelto a usar las gemas. Está en un planeta tranquilo, retirado.' },
          { k: 'La emboscada', t: 'Un guantelete vacío', d: 'Los Avengers lo atacan por sorpresa y Thor le corta el brazo. El guantelete cae… sin una sola gema.' },
          { k: 'Thanos', t: '«Las destruí»', d: 'Usó las gemas para destruirlas, reduciéndolas a átomos. Ya no se puede deshacer el chasquido.' },
          { k: 'Thor', t: 'Venganza', d: 'Thor mata a Thanos. Pero eso no trae de vuelta a nadie.' },
          { d: 'El villano había muerto, y aun así habían perdido.' },
        ]}
      />
    </div>
  )
}

/* ───────────── Escena 4 · Cinco años después ───────────── */

export const FIVE_STEPS = 3
const YEARS = ['2018', '2019', '2020', '2021', '2022', '2023']
const SURVIVORS = [
  { id: 'iron-man', name: 'Tony Stark', state: 'Vive junto a un lago con Pepper y su hija, Morgan. Ha encontrado la paz y no quiere perderla.' },
  { id: 'cap', name: 'Steve Rogers', state: 'Ayuda a otras personas a superar sus pérdidas en un grupo de apoyo.' },
  { id: 'widow', name: 'Natasha Romanoff', state: 'Coordina desde la base a los héroes que quedan. No deja de buscar una solución.' },
  { id: 'thor', name: 'Thor', state: 'En Nuevo Asgard, la culpa le ha llevado a una depresión: se aísla y bebe. Es un dolor real, no un chiste.' },
  { id: 'hulk', name: 'Bruce Banner', state: 'Ha unido la mente de Banner y la fuerza de Hulk en un solo ser.' },
  { id: 'hawkeye', name: 'Clint Barton', state: 'Tras perder a su familia se convierte en Ronin y persigue criminales. Es su forma de soportar el dolor.' },
]

export function FiveYears({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [sel, setSel] = useState<string | null>(null)
  useSteps(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) {
      YEARS.forEach((_, i) => {
        tl.set(q(`.js-year-${i}`), { autoAlpha: 1 })
          .fromTo(q(`.js-year-${i}`), { scale: 1.3, filter: reduced ? 'none' : 'blur(8px)' }, { scale: 1, filter: 'blur(0px)', duration: 0.5 })
          .to(q(`.js-year-${i}`), { autoAlpha: i === YEARS.length - 1 ? 0.2 : 0, duration: 0.35 }, '+=0.35')
      })
      tl.set(q('.js-five'), { autoAlpha: 1 }).fromTo(q('.js-five .js-char'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6, stagger: 0.06 })
    }
    if (reached(1)) tl.to(q('.js-years'), { autoAlpha: 0, y: -40, duration: 0.8 }).fromTo(q('.js-surv'), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.12 })
    if (reached(2)) tl.fromTo(q('.js-close'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.4 })
  })
  const s = SURVIVORS.find((x) => x.id === sel)
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <div className="js-years absolute inset-0 grid place-items-center">
        {YEARS.map((y, i) => (
          <p key={y} className={`js-year-${i} invisible absolute font-display text-[12cqw] leading-none text-white/90`}>
            {y}
          </p>
        ))}
        <p className="js-five invisible absolute top-[66cqh] font-display text-[3.4cqw] uppercase tracking-[0.15em] text-[#F2C14E]">
          <Split text="Cinco años después." by="char" />
        </p>
      </div>
      <div className="absolute inset-x-[5cqw] top-[12cqh]">
        <p className="js-surv invisible font-hud text-[0.85cqw] font-bold uppercase tracking-[0.45em] text-[#F2C14E]">2023 · Los supervivientes · clic en cada expediente</p>
        <div className="mt-[2cqh] grid grid-cols-6 gap-[1cqw]">
          {SURVIVORS.map((x) => {
            const c = CAST.find((k) => k.id === x.id)!
            return (
              <button
                key={x.id}
                type="button"
                onClick={(e) => {
                  setSel(x.id)
                  audio.sfx('select')
                  e.currentTarget.blur()
                }}
                className="js-surv invisible text-left"
              >
                <CastCard c={c} className={`aspect-[3/4] w-full transition-transform hover:-translate-y-[0.6cqh] ${sel === x.id ? 'outline outline-2 outline-[#F2C14E]' : ''}`} />
                <p className="mt-[0.8cqh] font-display text-[1.2cqw] uppercase leading-none text-white">{x.name}</p>
              </button>
            )
          })}
        </div>
        {s && (
          <div className="relative mt-[3cqh] max-w-[60cqw] border-l-[0.25cqw] border-[#F2C14E] bg-black/60 px-[1.6cqw] py-[1.6cqh]">
            <p className="font-display text-[1.8cqw] uppercase leading-none text-white">{s.name}</p>
            <p className="mt-[0.8cqh] font-body text-[1.25cqw] font-light leading-snug text-white/85">{s.state}</p>
            <Corners size="0.8cqw" className="border-white/30" />
          </div>
        )}
      </div>
      <p className="js-close invisible pointer-events-none absolute inset-x-0 bottom-[10cqh] text-center font-body text-[1.4cqw] italic text-white/70">Cada uno intenta sobrevivir a la pérdida como puede.</p>
    </div>
  )
}

