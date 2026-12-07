import { useRef, useState } from 'react'
import { unlockAchievement } from '../../../engine/achievements'
import { setAtmosphere } from '../../../engine/atmosphere'
import { audio } from '../../../engine/audio'
import { useStore } from '../../../lib/createStore'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { Narration } from '../../acto-1/c06/kit06'
import { story } from '../../acto-1/c06/story'
import { useSteps } from '../../acto-1/c06/useSteps'
import { type Activity, Evaluation } from '../../shared/Evaluation'
import { NEW_GEN, PEOPLE, saveRef } from './data07'
import { Face, Head, Interference } from './kit07'
import { AMBER, HAWK, PAL } from './theme07'

/* ═══════════════════════════════════════════════════════════════
   Escenas 19–23 del Capítulo 07: la familia de Natasha, Hawkeye,
   la nueva generación, el cuestionario y la anomalía temporal.
   ═══════════════════════════════════════════════════════════════ */

/* ───────────── Escena 19 · La familia de Natasha Romanoff ───────────── */

const FILES = [
  { id: 'yelena', title: 'Yelena Belova', tag: 'Black Widow', d: 'De niñas fueron "hermanas" en una familia falsa en Ohio, en 1995. Después, las dos pasaron por la Habitación Roja.' },
  { id: 'alexei', title: 'Alexei Shostakov', tag: 'Red Guardian', d: 'El supersoldado soviético. Hacía de "padre" en aquella misión. Ahora está en una prisión rusa.' },
  { id: 'melina', title: 'Melina Vostokoff', tag: 'Viuda veterana', d: 'Científica y espía. Hacía de "madre". Sigue trabajando para la Habitación Roja.' },
  { id: 'red', title: 'La Habitación Roja', tag: 'Programa secreto', d: 'Captura y entrena a niñas para convertirlas en espías y asesinas: las Black Widows.' },
  { id: 'dreykov', title: 'Dreykov', tag: 'Su líder', d: 'Controla la mente de las viudas con una sustancia química. Natasha creía haberlo matado.' },
  { id: 'taskmaster', title: 'Taskmaster', tag: 'Su arma', d: 'Copia los movimientos de cualquier luchador que observa. Es Antonia, la hija de Dreykov.' },
]
export const BW_STEPS = FILES.length + 3

export function NatashaFamily({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState<string | null>(null)
  const f = FILES.find((x) => x.id === open)
  useSteps(root, step, ({ tl, q, reached, reduced, instant }) => {
    if (reached(0)) {
      setAtmosphere({ palette: PAL.spy })
      tl.fromTo(q('.js-when > *'), { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.2 })
    }
    for (let i = 0; i < FILES.length; i++) if (reached(i + 1)) tl.fromTo(q(`[data-file="${i}"]`), { autoAlpha: 0, y: 30, rotation: i % 2 ? 3 : -3 }, { autoAlpha: 1, y: 0, rotation: i % 2 ? 1 : -1, duration: 0.6 })
    if (reached(FILES.length + 1)) {
      tl.to(q('.js-desk'), { autoAlpha: 0.15, duration: 0.6 })
        .fromTo(q('.js-free'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8 })
        .fromTo(q('.js-widow'), { filter: 'grayscale(1) brightness(0.4)' }, { filter: 'grayscale(0) brightness(1)', duration: 0.6, stagger: 0.08 })
        .fromTo(q('.js-dust'), { scale: 0, autoAlpha: 0.8 }, { scale: 3, autoAlpha: 0, duration: reduced ? 0.3 : 2 }, '<')
    }
    if (reached(FILES.length + 2)) {
      tl.to(q('.js-free, .js-desk, .js-when'), { autoAlpha: 0, duration: 0.5 })
        .add(() => {
          if (!instant) audio.sfx('scan')
          setAtmosphere({ palette: PAL.amber })
        })
        .fromTo(q('.js-grave'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.4 })
        .fromTo(q('.js-target'), { autoAlpha: 0, scale: 1.3 }, { autoAlpha: 1, scale: 1, duration: 0.6 }, '+=0.8')
    }
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Interference k={step >= FILES.length + 2 ? 'post' : 'main'} color="#C8202E" />
      <div className="js-when absolute left-[5cqw] top-[8cqh]">
        <p className="invisible font-hud text-[0.85cqw] font-bold uppercase tracking-[0.45em] text-[#FF6A6A]">Black Widow · expedientes secretos</p>
        <h2 className="invisible mt-[0.4cqh] font-display text-[3cqw] uppercase leading-none text-white">La familia de Natasha</h2>
        <div className="invisible mt-[1.4cqh] flex items-center gap-[0.8cqw] font-hud text-[0.75cqw] font-bold uppercase tracking-[0.2em] text-white/70">
          <span>Civil War · 2016</span>
          <span className="h-[0.2cqh] w-[6cqw] bg-[#FF6A6A]" />
          <span className="border border-[#FF6A6A] px-[0.4cqw] text-[#FF6A6A]">Black Widow</span>
          <span className="h-[0.2cqh] w-[6cqw] bg-white/30" />
          <span>Infinity War · 2018</span>
        </div>
      </div>
      <div className="js-desk absolute left-[5cqw] top-[30cqh] grid w-[56cqw] grid-cols-3 gap-[1.2cqw]">
        {FILES.map((x, i) => (
          <button
            key={x.id}
            type="button"
            data-file={i}
            onClick={(e) => {
              setOpen(x.id)
              audio.sfx('select')
              e.currentTarget.blur()
            }}
            className="invisible relative h-[22cqh] overflow-hidden rounded-sm text-left shadow-[0_1cqw_2cqw_rgb(0_0_0/0.6)]"
            style={{ background: open === x.id ? '#E8D2A8' : '#C9B48A' }}
          >
            <span className="absolute -top-[0.1cqh] left-[1cqw] h-[2cqh] w-[6cqw] rounded-t-sm bg-[#B8A07A]" />
            <div className="absolute inset-x-[1cqw] top-[3cqh]">
              <p className="font-hud text-[0.65cqw] font-bold uppercase tracking-[0.3em] text-[#5a1a1a]">{x.tag}</p>
              <p className="mt-[0.3cqh] font-display text-[1.4cqw] uppercase leading-none text-[#2a1a10]">{x.title}</p>
              <div className="mt-[1.2cqh] space-y-[0.6cqh]">
                <span className="block h-[1cqh] w-[90%] bg-[#2a1a10]" />
                <span className="block h-[1cqh] w-[70%] bg-[#2a1a10]" />
              </div>
            </div>
            <span className="absolute bottom-[1.4cqh] right-[0.8cqw] -rotate-12 border-2 border-[#B3261E] px-[0.4cqw] font-display text-[1cqw] uppercase text-[#B3261E]">Clasificado</span>
          </button>
        ))}
      </div>
      {f && step >= 1 && step <= FILES.length && (
        <div className="absolute right-[5cqw] top-[30cqh] w-[30cqw] border-l-[0.25cqw] border-[#C8202E] bg-black/75 px-[1.4cqw] py-[1.6cqh]">
          <p className="font-hud text-[0.75cqw] font-bold uppercase tracking-[0.35em] text-[#FF6A6A]">{f.tag}</p>
          <p className="mt-[0.5cqh] font-display text-[2cqw] uppercase leading-none text-white">{f.title}</p>
          <p className="mt-[1cqh] font-body text-[1.1cqw] leading-snug text-white/85">{f.d}</p>
        </div>
      )}
      {step >= 1 && step <= FILES.length && !f && (
        <div className="absolute right-[5cqw] top-[30cqh] w-[30cqw] border-l-[0.25cqw] border-[#C8202E] bg-black/75 px-[1.4cqw] py-[1.6cqh]">
          <p className="font-hud text-[0.75cqw] font-bold uppercase tracking-[0.35em] text-[#FF6A6A]">{FILES[Math.min(step, FILES.length) - 1].tag}</p>
          <p className="mt-[0.5cqh] font-display text-[2cqw] uppercase leading-none text-white">{FILES[Math.min(step, FILES.length) - 1].title}</p>
          <p className="mt-[1cqh] font-body text-[1.1cqw] leading-snug text-white/85">{FILES[Math.min(step, FILES.length) - 1].d}</p>
          <p className="mt-[1.2cqh] font-hud text-[0.65cqw] font-bold uppercase tracking-[0.25em] text-white/40">Toca una carpeta para abrirla</p>
        </div>
      )}
      <div className="js-free invisible absolute inset-x-[6cqw] top-[16cqh]">
        <div className="flex items-center gap-[2cqw]">
          <Face p="natasha" className="h-[24cqh] w-[12cqw]" />
          <Face p="yelena" className="h-[24cqh] w-[12cqw]" />
          <div className="flex-1">
            <p className="font-hud text-[0.8cqw] font-bold uppercase tracking-[0.4em] text-[#FF6A6A]">Hermanas</p>
            <p className="mt-[1cqh] font-body text-[1.25cqw] leading-snug text-white/85">No eran hermanas de sangre, pero se eligieron como familia. Yelena consigue un antídoto contra el control de Dreykov y, juntas, liberan a las viudas.</p>
          </div>
        </div>
        <div className="relative mt-[5cqh] flex justify-center gap-[1.2cqw]">
          <span className="js-dust pointer-events-none absolute left-1/2 top-1/2 size-[12cqw] -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ background: 'radial-gradient(circle, #FF3A3A88, transparent 70%)' }} />
          {Array.from({ length: 12 }, (_, i) => (
            <svg key={i} viewBox="0 0 40 80" className="js-widow h-[12cqh]" aria-hidden>
              <circle cx="20" cy="14" r="9" fill="#C9C1B8" />
              <path d="M6 80 L10 32 Q20 24 30 32 L34 80 Z" fill="#2a2a2a" />
              <path d="M16 46 L20 40 L24 46 L20 52 Z" fill="#C8202E" />
            </svg>
          ))}
        </div>
      </div>
      <div className="js-grave invisible absolute inset-0">
        <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
          <rect width="1600" height="900" fill="#141210" />
          <rect y="620" width="1600" height="280" fill="#1a1e16" />
          <path d="M700 620 L700 460 Q760 420 820 460 L820 620 Z" fill="#3a3a3a" />
          <text x="760" y="520" textAnchor="middle" fill="#8a8a8a" fontSize="22" className="font-hud" letterSpacing="3">
            N. ROMANOFF
          </text>
          <g fill="#0a0a0a">
            <path d="M560 620 L566 500 Q572 478 590 478 Q608 478 612 500 L618 620 Z" />
            <circle cx="590" cy="460" r="16" />
            <path d="M960 620 L966 496 Q972 472 992 472 Q1012 472 1018 496 L1024 620 Z" />
            <circle cx="992" cy="452" r="17" />
          </g>
        </svg>
        <p className="absolute left-[6cqw] top-[10cqh] font-hud text-[0.85cqw] font-bold uppercase tracking-[0.45em] text-[#FFB43A]">Escena poscréditos · después de Endgame</p>
        <p className="absolute left-[6cqw] top-[15cqh] max-w-[36cqw] font-body text-[1.25cqw] leading-snug text-white/85">Yelena visita la tumba de Natasha. Valentina Allegra de Fontaine le da un nombre: el hombre "responsable" de su muerte.</p>
        <div className="js-target invisible absolute right-[8cqw] top-[16cqh] w-[24cqw] border-2 border-[#FFB43A] bg-black/80 p-[1cqw] text-center">
          <p className="font-hud text-[0.8cqw] font-bold uppercase tracking-[0.4em] text-[#FFB43A]">Objetivo</p>
          <Face p="clint" className="mx-auto mt-[1cqh] h-[18cqh] w-[11cqw]" />
          <p className="mt-[1cqh] font-display text-[2cqw] uppercase leading-none text-white">Clint Barton</p>
          <p className="mt-[0.8cqh] font-body text-[0.95cqw] text-white/70">Una verdad a medias: Natasha eligió sacrificarse.</p>
        </div>
      </div>
    </div>
  )
}

/* ───────────── Escena 20 · El legado de Hawkeye ───────────── */

export const HK_STEPS = 7

export function HawkeyeLegacy({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useSteps(root, step, ({ tl, q, reached, reduced, instant }) => {
    if (reached(0)) {
      setAtmosphere({ palette: PAL.hawk })
      tl.fromTo(q('.js-city'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.2 }).fromTo(q('.js-kate'), { autoAlpha: 0, x: -20 }, { autoAlpha: 1, x: 0, duration: 0.8 })
    }
    if (reached(1)) tl.fromTo(q('.js-clint'), { autoAlpha: 0, x: 20 }, { autoAlpha: 1, x: 0, duration: 0.8 })
    if (reached(3)) tl.fromTo(q('.js-yelena'), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.8 })
    if (reached(4)) {
      tl.to(q('.js-kate, .js-clint, .js-yelena'), { autoAlpha: 0.15, duration: 0.8 })
        .add(() => deferAtmosphere({ palette: { primary: '#8A3A00', secondary: '#1A0A02', accent: '#FFD9AE', glow: '#FF8A1F', base: '#0A0502' }, intensity: 0.2 }))
        .fromTo(q('.js-vormir'), { autoAlpha: 0 }, { autoAlpha: 1, duration: reduced ? 0.5 : 2.4 })
        .fromTo(q('.js-words > *'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.6, stagger: 1.6 })
    }
    if (reached(5)) {
      tl.to(q('.js-vormir'), { autoAlpha: 0, duration: 0.8 })
        .add(() => setAtmosphere({ palette: PAL.hawk }))
        .fromTo(q('.js-kingpin'), { autoAlpha: 0, scale: 0.95 }, { autoAlpha: 1, scale: 1, duration: 0.8 })
    }
    if (reached(6)) {
      tl.to(q('.js-kingpin, .js-yelena'), { autoAlpha: 0, duration: 0.5 })
        .add(() => {
          saveRef('newHeroes')
          if (!instant) audio.sfx('unlock')
        })
        .fromTo(q('.js-refs > *'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.2 })
    }
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Interference color={HAWK} />
      <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="js-city invisible absolute inset-0 h-full w-full" aria-hidden>
        <rect width="1600" height="900" fill="#100a1c" />
        {Array.from({ length: 18 }, (_, i) => (
          <rect key={i} x={i * 92} y={520 - ((i * 137) % 260)} width="80" height="900" fill="#1a1230" />
        ))}
        <path d="M760 900 L780 200 L800 150 L820 200 L840 900 Z" fill="#221838" />
        {Array.from({ length: 80 }, (_, i) => (
          <circle key={i} cx={(i * 211) % 1600} cy={(i * 97) % 900} r={1.5 + (i % 3)} fill="#fff" opacity="0.5" />
        ))}
      </svg>
      <Head kicker="Hawkeye · Navidad 2024 · Nueva York" title="El legado de Hawkeye" color="#C9A2FF" />
      <div className="js-kate invisible absolute left-[5cqw] top-[24cqh] flex w-[40cqw] gap-[1.2cqw] border-l-[0.25cqw] bg-black/65 px-[1.2cqw] py-[1.4cqh]" style={{ borderColor: HAWK }}>
        <Face p="kate" className="h-[20cqh] w-[10cqw] shrink-0" />
        <div>
          <p className="font-display text-[1.8cqw] uppercase leading-none text-white">Kate Bishop</p>
          <p className="mt-[0.8cqh] font-body text-[1.05cqw] leading-snug text-white/85">De niña, durante la batalla de Nueva York de 2012, vio a Hawkeye saltar de un edificio disparando flechas. Desde entonces se convirtió en arquera.</p>
        </div>
      </div>
      <div className="js-clint invisible absolute right-[5cqw] top-[24cqh] flex w-[40cqw] gap-[1.2cqw] border-l-[0.25cqw] bg-black/65 px-[1.2cqw] py-[1.4cqh]" style={{ borderColor: HAWK }}>
        <Face p="clint" className="h-[20cqh] w-[10cqw] shrink-0" />
        <div>
          <p className="font-display text-[1.8cqw] uppercase leading-none text-white">Clint Barton</p>
          <p className="mt-[0.8cqh] font-body text-[1.05cqw] leading-snug text-white/85">{step >= 2 ? 'Kate se pone el traje de Ronin, y los criminales a los que Clint persiguió durante el Blip vuelven a por él. Su pasado le alcanza.' : 'Solo quería pasar la Navidad con sus hijos. Conoce a Kate… y todo se complica.'}</p>
        </div>
      </div>
      <div className="js-yelena invisible absolute left-1/2 top-[56cqh] flex w-[44cqw] -translate-x-1/2 gap-[1.2cqw] border-l-[0.25cqw] border-[#B8C4D0] bg-black/70 px-[1.2cqw] py-[1.4cqh]">
        <Face p="yelena" className="h-[16cqh] w-[8cqw] shrink-0" />
        <p className="font-body text-[1.05cqw] leading-snug text-white/85">Yelena llega a Nueva York para cumplir el encargo de Valentina: cazar al hombre que, según le dijeron, mató a su hermana.</p>
      </div>
      <div className="js-vormir invisible absolute inset-0" style={{ background: 'radial-gradient(ellipse at 50% 70%, #5a2a0c, #1a0a04 60%, #050302)' }}>
        <div className="js-words absolute inset-x-[14cqw] top-[22cqh] text-center">
          <p className="invisible font-hud text-[0.85cqw] font-bold uppercase tracking-[0.45em] text-[#FFB070]">Recuerda Vormir · Capítulo 06</p>
          <p className="invisible mt-[3cqh] font-regal text-[2cqw] italic leading-snug text-white/90">Clint le cuenta a Yelena la verdad: los dos quisieron sacrificarse por el otro. Natasha ganó.</p>
          <p className="invisible mt-[3cqh] font-regal text-[1.6cqw] italic leading-snug" style={{ color: '#FFD9AE' }}>
            Silba el silbido que Natasha y Yelena compartían de niñas. Yelena entiende que él también la quería.
          </p>
        </div>
      </div>
      <div className="js-kingpin invisible absolute right-[6cqw] top-[56cqh] flex w-[40cqw] gap-[1.2cqw] border border-white/30 bg-black/80 px-[1.2cqw] py-[1.4cqh]">
        <Face p="kingpin" className="h-[16cqh] w-[8cqw] shrink-0" />
        <div>
          <p className="font-display text-[1.6cqw] uppercase leading-none text-white">Kingpin</p>
          <p className="mt-[0.6cqh] font-body text-[1.05cqw] text-white/80">Wilson Fisk, el gran jefe del crimen organizado de Nueva York. Estaba detrás de la banda que perseguía a Clint.</p>
        </div>
      </div>
      <div className="js-refs absolute inset-x-[16cqw] top-[56cqh] grid grid-cols-2 gap-[2cqw]">
        {[
          { id: 'kate', d: 'Clint le pasa el nombre: ahora ella es Hawkeye.' },
          { id: 'yelena', d: 'Conoce la verdad sobre Natasha.' },
        ].map((x) => (
          <div key={x.id} className="invisible flex items-center gap-[1cqw] border border-[#C9A2FF]/50 bg-black/70 px-[1cqw] py-[1cqh]">
            <Face p={x.id} className="h-[11cqh] w-[6cqw] shrink-0" label={false} />
            <div>
              <p className="font-display text-[1.3cqw] uppercase leading-none text-white">{PEOPLE[x.id].name}</p>
              <p className="mt-[0.4cqh] font-body text-[0.95cqw] text-white/75">{x.d}</p>
              <p className="mt-[0.4cqh] font-hud text-[0.65cqw] font-bold uppercase tracking-[0.25em] text-[#FFB43A]">◆ Expediente guardado para futuros capítulos</p>
            </div>
          </div>
        ))}
      </div>
      {step < 4 && (
        <Narration
          color={HAWK}
          step={step}
          lines={[
            { k: 'Una admiradora', t: 'Kate Bishop', d: 'Su padre murió la misma noche de la batalla de Nueva York. Hawkeye se convirtió en su héroe.' },
            { k: 'Navidad', t: 'Se conocen', d: 'Kate aparece con el traje de Ronin y Clint tiene que protegerla.' },
            { k: 'Ronin', t: 'Las consecuencias', d: 'Lo que hizo durante los cinco años del Blip no ha desaparecido.' },
            { k: 'Black Widow', t: 'Llega Yelena', d: 'Va a por Clint. Kate se interpone.' },
          ]}
        />
      )}
    </div>
  )
}

/* ───────────── Escena 21 · Una nueva generación ───────────── */

export function NewGeneration() {
  const [sel, setSel] = useState(NEW_GEN[0].id)
  const h = NEW_GEN.find((x) => x.id === sel)!
  const go = (id: string) => {
    if (!NEW_GEN.some((x) => x.id === id)) return
    setSel(id)
    audio.sfx('select')
  }
  return (
    <div className="relative h-full w-full overflow-hidden">
      <Interference />
      <Head kicker="Archivo · después de Endgame" title="Una nueva generación" />
      <p className="absolute right-[5cqw] top-[9cqh] max-w-[30cqw] text-right font-body text-[0.95cqw] text-white/55">Estado a fecha de este capítulo. No es un equipo oficial ni la lista confirmada de Doomsday.</p>
      <div className="absolute left-[5cqw] top-[22cqh] grid w-[40cqw] grid-cols-5 gap-[0.8cqw]">
        {NEW_GEN.map((x) => (
          <button key={x.id} type="button" onClick={(e) => (go(x.id), e.currentTarget.blur())} className="relative" style={{ outline: x.id === sel ? `2px solid ${AMBER}` : undefined, outlineOffset: 3 }}>
            <Face p={x.id} className="h-[20cqh] w-full" dim={x.id !== sel} />
          </button>
        ))}
      </div>
      <div key={h.id} className="absolute right-[5cqw] top-[22cqh] w-[44cqw] border border-white/15 bg-black/70 px-[1.6cqw] py-[1.8cqh]">
        <p className="font-hud text-[0.75cqw] font-bold uppercase tracking-[0.35em] text-[#FFB43A]">{h.source}</p>
        <p className="mt-[0.6cqh] font-display text-[2.4cqw] uppercase leading-none text-white">{h.name}</p>
        <p className="mt-[0.4cqh] font-hud text-[0.9cqw] font-bold uppercase tracking-[0.2em] text-white/60">{h.identity}</p>
        <div className="mt-[1.6cqh] grid grid-cols-2 gap-[1.4cqw]">
          <div>
            <p className="font-hud text-[0.7cqw] font-bold uppercase tracking-[0.3em] text-white/45">Habilidades</p>
            <ul className="mt-[0.6cqh] space-y-[0.4cqh]">
              {h.abilities.map((a) => (
                <li key={a} className="font-body text-[1cqw] text-white/85">
                  · {a}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-hud text-[0.7cqw] font-bold uppercase tracking-[0.3em] text-white/45">Última situación conocida</p>
            <p className="mt-[0.6cqh] font-body text-[1cqw] leading-snug text-white/85">{h.last}</p>
          </div>
        </div>
        <p className="mt-[1.6cqh] font-hud text-[0.7cqw] font-bold uppercase tracking-[0.3em] text-white/45">Conexiones</p>
        <div className="mt-[0.6cqh] flex flex-col gap-[0.6cqh]">
          {h.links.map((l) => {
            const nav = NEW_GEN.some((x) => x.id === l.id)
            return (
              <button key={l.id} type="button" disabled={!nav} onClick={(e) => (go(l.id), e.currentTarget.blur())} className="flex items-center gap-[0.8cqw] text-left disabled:cursor-default">
                <Face p={l.id} className="h-[5cqh] w-[3cqw] shrink-0" label={false} />
                <span className="font-display text-[1.05cqw] uppercase text-white">{PEOPLE[l.id].name}</span>
                <span className="font-body text-[0.95cqw] text-white/65">— {l.why}</span>
                {nav && <span className="ml-auto font-hud text-[0.65cqw] font-bold text-[#FFB43A]">ver ›</span>}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

/* ───────────── Escena 22 · Cuestionario ───────────── */

const C07_QUIZ: Activity[] = [
  {
    kind: 'assign',
    title: '¿Chasquido de Thanos o regreso del Blip?',
    help: 'Toca cada frase para elegir.',
    options: ['Chasquido (2018)', 'Regreso (2023)'],
    items: [
      { id: 'a', label: 'La mitad de los seres vivos se convierte en polvo', answer: 'Chasquido (2018)' },
      { id: 'b', label: 'Reaparecen donde estaban, en el mismo instante', answer: 'Regreso (2023)' },
      { id: 'c', label: 'Thanos usa su guantelete', answer: 'Chasquido (2018)' },
      { id: 'd', label: 'Hulk usa el guantelete de Stark', answer: 'Regreso (2023)' },
      { id: 'e', label: 'Para el resto del mundo han pasado cinco años', answer: 'Regreso (2023)' },
    ],
    why: 'El chasquido de Thanos (2018) desintegró a la mitad del universo. El de Hulk (2023) los devolvió en el mismo lugar, cinco años después: eso es el Blip.',
  },
  { kind: 'mc', title: '¿Quién creó Westview tal como lo vimos?', options: ['Agatha Harkness', 'S.W.O.R.D.', 'Wanda Maximoff', 'Vision'], answer: 2, why: 'Fue Wanda, con su magia del caos, tras ver que Vision seguía muerto.' },
  { kind: 'mc', title: '¿Qué era el Hex?', options: ['Un universo paralelo', 'Una barrera que encierra una realidad alterada por magia dentro del universo principal', 'Una simulación de S.W.O.R.D.', 'Un sueño de Vision'], answer: 1, why: 'El Hex rodeaba Westview: una parte de nuestro universo que Wanda había reescrito. No era otro universo.' },
  {
    kind: 'assign',
    title: 'Diferencia a los dos Vision',
    help: 'Toca cada frase para elegir.',
    options: ['Vision de Westview', 'White Vision'],
    items: [
      { id: 'a', label: 'Creado con los poderes de Wanda', answer: 'Vision de Westview' },
      { id: 'b', label: 'Cuerpo original reconstruido por S.W.O.R.D.', answer: 'White Vision' },
      { id: 'c', label: 'Desaparece al deshacerse el Hex', answer: 'Vision de Westview' },
      { id: 'd', label: 'Recupera sus recuerdos y se marcha volando', answer: 'White Vision' },
    ],
    why: 'El de Westview nació de la magia de Wanda y solo existía dentro del Hex. White Vision es el cuerpo original: recuperó sus recuerdos y su destino quedó abierto.',
  },
  { kind: 'mc', title: '¿Qué es el Darkhold?', options: ['Una Gema del Infinito', 'Un libro de magia oscura', 'La nave de Agatha', 'Un hechizo de Wanda'], answer: 1, why: 'Es un libro de magia oscura, también llamado el Libro de los Condenados. Agatha lo tenía y Wanda empieza a estudiarlo.' },
  {
    kind: 'order',
    title: 'Ordena la historia del escudo',
    items: [
      { id: 'a', label: 'Steve entrega el escudo a Sam' },
      { id: 'b', label: 'Sam lo dona a un museo' },
      { id: 'c', label: 'El gobierno presenta a John Walker' },
      { id: 'd', label: 'Walker pierde el título' },
      { id: 'e', label: 'Sam se convierte en Capitán América' },
    ],
    shuffled: ['c', 'e', 'a', 'd', 'b'],
    why: 'Endgame (Steve → Sam) → Sam lo dona al Smithsonian → el gobierno elige a Walker → Walker pierde el título → Sam acepta el escudo.',
  },
  {
    kind: 'assign',
    title: '¿Qué legado continúa cada uno?',
    help: 'Toca cada personaje para elegir.',
    options: ['Capitán América', 'Hawkeye', 'Black Widow', 'Iron Man'],
    items: [
      { id: 'sam', label: 'Sam Wilson', answer: 'Capitán América' },
      { id: 'kate', label: 'Kate Bishop', answer: 'Hawkeye' },
      { id: 'yelena', label: 'Yelena Belova', answer: 'Black Widow' },
      { id: 'peter', label: 'Peter Parker', answer: 'Iron Man' },
    ],
    why: 'Sam recibe el escudo de Steve, Kate el nombre de Clint, Yelena es la hermana de Natasha y Peter recibe la tecnología de Tony.',
  },
  { kind: 'mc', title: '¿Por qué Yelena buscaba a Clint?', options: ['Quería unirse a los Avengers', 'Valentina le dijo que él era el responsable de la muerte de Natasha', 'Clint le había robado un traje', 'Kingpin la contrató'], answer: 1, why: 'Valentina le contó una verdad a medias. Clint le explicó que Natasha eligió sacrificarse en Vormir.' },
]

export function Quiz07(props: SceneComponentProps) {
  return <Evaluation {...props} activities={C07_QUIZ} scoreId="c07-quiz" kicker="Repaso · El mundo después de Endgame" accent={AMBER} verdicts={['Perfecto. Eres la guardiana del legado.', 'Muy bien. Conoces a la nueva generación.', 'Lo importante es la historia: repasa abajo lo que faltó.']} onDone={() => unlockAchievement('guardiana-legado', { replay: true })} />
}

/* ───────────── Escena 23 · Una anomalía temporal ───────────── */

export const ANOM_STEPS = 5

export function Anomaly({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const seen = useStore(story).lokiBranchSeenAt
  useSteps(
    root,
    step,
    ({ tl, q, reached, reduced, instant }) => {
      if (reached(0)) {
        deferAtmosphere({ palette: PAL.amber, intensity: 0.15, energy: 0 })
        tl.fromTo(q('.js-cam'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1 })
          .fromTo(q('.js-case'), { x: 0, y: 0 }, { x: 160, y: 60, rotation: 200, duration: reduced ? 0.3 : 1.4, ease: 'power2.out', svgOrigin: '640 420' })
          .fromTo(q('.js-flash'), { autoAlpha: 0, scale: 0.3 }, { autoAlpha: 0.9, scale: 1.2, duration: 0.4, svgOrigin: '820 490' })
          .to(q('.js-loki, .js-flash, .js-case'), { autoAlpha: 0, duration: 0.5 })
      }
      if (reached(1)) {
        tl.add(() => {
          if (!instant) audio.sfx('scan')
          setAtmosphere({ palette: PAL.amber, mode: 'tva', intensity: 0.35 })
        })
          .to(q('.js-cam'), { filter: 'sepia(1) hue-rotate(-20deg) saturate(2.2) brightness(0.8)', duration: 1.2 })
          .fromTo(q('.js-box'), { autoAlpha: 0, scale: 1.4 }, { autoAlpha: 1, scale: 1, duration: 0.4, stagger: 0.25 }, '<')
          .fromTo(q('.js-bar'), { scaleX: 0 }, { scaleX: 1, duration: reduced ? 0.3 : 2.4, ease: 'steps(12)', transformOrigin: 'left center' })
      }
      if (reached(2)) tl.add(() => !instant && audio.sfx('alarm')).fromTo(q('.js-msg > *'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.05, stagger: 0.9, ease: 'steps(1)' })
      if (reached(3)) tl.to(q('.js-cam, .js-analysis'), { autoAlpha: 0.12, duration: 0.8 }).to(q('.js-msg'), { autoAlpha: 0, duration: 0.6 }, '<').fromTo(q('.js-next > *'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.5 })
      if (reached(4)) {
        tl.to(q('.js-next'), { autoAlpha: 0, duration: 0.6 })
          .fromTo(q('.js-door'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6 })
          .fromTo(q('.js-door-l'), { xPercent: 0 }, { xPercent: -100, duration: reduced ? 0.3 : 2, ease: 'power2.inOut' })
          .fromTo(q('.js-door-r'), { xPercent: 0 }, { xPercent: 100, duration: reduced ? 0.3 : 2, ease: 'power2.inOut' }, '<')
          .fromTo(q('.js-light'), { scaleX: 0 }, { scaleX: 1, duration: reduced ? 0.3 : 2, ease: 'power2.inOut' }, '<')
          .add(() => !instant && audio.sfx('reveal'), '<')
      }
    },
    { delay: 0.8 },
  )
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Interference k={step} />
      <div className="js-cam invisible absolute left-[5cqw] top-[10cqh] h-[60cqh] w-[60cqw] overflow-hidden border border-white/20" style={{ filter: 'grayscale(1) contrast(1.2) brightness(0.9)' }}>
        <svg viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
          <rect width="1200" height="800" fill="#2a2e32" />
          {Array.from({ length: 8 }, (_, i) => (
            <line key={i} x1={i * 160} y1="0" x2={i * 160 + 200} y2="800" stroke="#3a3e42" strokeWidth="3" />
          ))}
          <rect x="560" y="360" width="160" height="110" fill="#1e2226" stroke="#5a5e62" strokeWidth="4" />
          <g className="js-case">
            <rect x="620" y="400" width="40" height="40" fill="#cfe0ff" />
          </g>
          <g className="js-loki">
            <circle cx="820" cy="490" r="34" fill="#141618" />
            <circle cx="820" cy="490" r="16" fill="#3a3e42" />
          </g>
          {[300, 380, 460].map((x) => (
            <g key={x}>
              <circle cx={x} cy="560" r="30" fill="#141618" />
              <circle cx={x} cy="560" r="14" fill="#3a3e42" />
            </g>
          ))}
          <circle className="js-flash" cx="820" cy="490" r="90" fill="#ffffff" opacity="0" />
          <rect x="770" y="430" width="100" height="120" fill="none" stroke="#FF8A00" strokeWidth="4" className="js-box" opacity="0" />
          <rect x="590" y="380" width="100" height="80" fill="none" stroke="#FFB43A" strokeWidth="3" strokeDasharray="10 6" className="js-box" opacity="0" />
        </svg>
        <div className="absolute left-[1cqw] top-[1cqh] flex items-center gap-[0.6cqw] font-hud text-[0.8cqw] font-bold uppercase tracking-[0.25em] text-white/80">
          <span className="size-[0.6cqw] animate-pulse rounded-full bg-[#E0281E]" /> Rec · Torre Stark · cámara 04 · 2012
        </div>
        <p className="absolute bottom-[1cqh] right-[1cqw] font-hud text-[0.75cqw] font-bold tracking-[0.2em] text-white/60">Vista cenital</p>
      </div>
      <div className="js-analysis absolute right-[5cqw] top-[10cqh] w-[26cqw] font-hud uppercase">
        <p className="text-[0.75cqw] font-bold tracking-[0.35em] text-[#FFB43A]/80">{step >= 1 ? 'Sistema desconocido · análisis' : 'Repetición'}</p>
        <p className="mt-[0.6cqh] text-[0.7cqw] font-bold tracking-[0.2em] text-white/45">{seen ? 'Ya registrado en el Capítulo 06' : 'Avengers: Endgame · Nueva York, 2012'}</p>
        <div className="mt-[2cqh] h-[1cqh] w-full bg-white/10">
          <div className="js-bar h-full w-full bg-[#FF8A00]" style={{ transform: step >= 1 ? undefined : 'scaleX(0)' }} />
        </div>
        <div className="js-msg mt-[3cqh] space-y-[1.6cqh]">
          <p className="invisible border-l-[0.25cqw] border-[#FF8A00] pl-[0.8cqw] text-[1cqw] font-bold tracking-[0.2em] text-[#FFB43A]">Acontecimiento Nexus detectado.</p>
          <p className="invisible border-l-[0.25cqw] border-[#FF8A00] pl-[0.8cqw] text-[1cqw] font-bold tracking-[0.2em] text-[#FFB43A]">Variante identificada.</p>
          <p className="invisible font-display text-[3cqw] normal-case leading-none text-[#FFD08A]" style={{ textShadow: '0 0 1.4cqw #FF8A00' }}>
            LOKI LAUFEYSON
          </p>
        </div>
      </div>
      <div className="js-next pointer-events-none absolute inset-x-0 top-[34cqh] text-center">
        <p className="invisible font-hud text-[1cqw] font-bold uppercase tracking-[0.6em] text-[#FFB43A]">A continuación</p>
        <p className="invisible mt-[1.6cqh] font-display text-[2.4cqw] uppercase leading-none text-white/70">Capítulo 08</p>
        <p className="invisible mt-[1cqh] font-display text-[5cqw] uppercase leading-none text-white" style={{ textShadow: '0 0 2.4cqw #FF8A00' }}>
          Entendiendo el multiverso
        </p>
      </div>
      <div className="js-door invisible absolute left-1/2 top-[18cqh] h-[62cqh] w-[24cqw] -translate-x-1/2 overflow-hidden">
        <div className="js-light absolute inset-0" style={{ background: 'linear-gradient(90deg, #FF8A00, #FFE0A0 50%, #FF8A00)', boxShadow: '0 0 6cqw #FF8A00' }} />
        <div className="js-door-l absolute inset-y-0 left-0 w-1/2 border-r border-[#FFB43A]/60 bg-[#1a0f04]" />
        <div className="js-door-r absolute inset-y-0 right-0 w-1/2 border-l border-[#FFB43A]/60 bg-[#1a0f04]" />
      </div>
      {step < 3 && (
        <Narration
          color={AMBER}
          step={step}
          lines={[
            { k: 'Mientras tanto…', t: 'Nueva York, 2012', d: 'La fuga del Loki de 2012, vista desde una cámara de seguridad.' },
            { k: '¿Quién mira?', t: 'Una interfaz desconocida', d: 'Alguien, en algún lugar, está analizando ese momento.' },
            { k: 'Atención', t: 'Una variante', d: 'Ese Loki se ha salido de la historia que debía ocurrir.' },
          ]}
        />
      )}
    </div>
  )
}
