import { gsap } from 'gsap'
import { useRef, useState } from 'react'
import { setAtmosphere } from '../../../engine/atmosphere'
import { audio } from '../../../engine/audio'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { GemIcon } from '../../acto-1/c03/GemIcon'
import { GEMS, type GemId } from '../../acto-1/c03/gemData'
import { Narration } from '../../acto-1/c06/kit06'
import { useSteps } from '../../acto-1/c06/useSteps'
import { Interference } from '../c07/kit07'
import { Folder, Portrait, Source, TvaHead, TvaOffice, TvaScreen, TvaStamp } from '../../shared/tva/TvaKit'
import { LOKI_GREEN, MOBIUS, SYLVIE, TVA, TVA_PAL } from '../../shared/tva/tvaTheme'
import { CAST, MEMORIES } from './data08'
import { HornedFigure } from './kit08'

/* ═══════════════════════════════════════════════════════════════
   Escenas 8–10 del Capítulo 08: las gemas no funcionan en la TVA,
   Loki descubre su destino y la variante fugitiva.
   ═══════════════════════════════════════════════════════════════ */

/* ───────────── Escena 8 · Las Gemas del Infinito no funcionan aquí ───────────── */

export const GEMS_STEPS = 4

export function UselessGems({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [inside, setInside] = useState<GemId[]>([])
  const put = (ids: GemId[]) => {
    const fresh = ids.filter((id) => !inside.includes(id))
    if (!fresh.length) return
    setInside((s) => [...s, ...fresh])
    audio.sfx('whoosh')
    requestAnimationFrame(() => {
      fresh.forEach((id, i) => {
        gsap.fromTo(`[data-in="${id}"]`, { autoAlpha: 0, y: -30, filter: 'grayscale(0) brightness(1.4)' }, { autoAlpha: 1, y: 0, duration: 0.6, delay: i * 0.12 })
        gsap.to(`[data-in="${id}"]`, { filter: 'grayscale(0.9) brightness(0.4)', duration: 1.6, delay: 0.5 + i * 0.12 })
        gsap.fromTo(`[data-bar="${id}"]`, { scaleX: 1 }, { scaleX: 0.03, duration: 1.8, delay: 0.4 + i * 0.12, ease: 'power2.in', transformOrigin: 'left center' })
      })
    })
  }
  useSteps(root, step, ({ tl, q, reached, reduced, instant }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: { primary: '#B3121B', secondary: '#1A0607', accent: '#D9A72B', glow: '#FF4A2B', base: '#0A0505' }, mode: 'embers', intensity: 0.4, energy: 0.6 })
      tl.fromTo(q('.js-ring > *'), { autoAlpha: 0, scale: 0.3 }, { autoAlpha: 1, scale: 1, duration: 0.7, stagger: 0.12, ease: 'back.out(1.6)' })
    }
    if (reached(1)) {
      tl.to(q('.js-power'), { autoAlpha: 0, duration: 0.6 })
        .add(() => setAtmosphere({ palette: TVA_PAL.office, mode: 'tva', intensity: 0.3, energy: 0 }))
        .fromTo(q('.js-desk'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8 })
        .fromTo(q('.js-drawer'), { y: 0 }, { y: reduced ? 70 : 70, duration: reduced ? 0.2 : 1.2, ease: 'power2.out' })
        .fromTo(q('.js-dgem'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5, stagger: 0.08 }, '-=0.4')
    }
    if (reached(2)) tl.to(q('.js-desk'), { autoAlpha: 0, duration: 0.5 }).fromTo(q('.js-lab > *'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.15 })
    if (reached(3)) {
      tl.add(() => {
        if (!instant) audio.sfx('wrong')
      }).fromTo(q('.js-fail'), { autoAlpha: 0, scale: 1.1 }, { autoAlpha: 1, scale: 1, duration: 0.6 })
    }
  })
  const outside = GEMS.filter((g) => !inside.includes(g.id))
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Interference k={step >= 1 ? 'tva' : 'act1'} color={step >= 1 ? TVA.orange : '#FF4A2B'} />
      {/* Acto I: el poder de las gemas */}
      <div className="js-power absolute inset-0">
        <div className="js-ring absolute left-1/2 top-[44%] size-[44cqh] -translate-x-1/2 -translate-y-1/2">
          {GEMS.map((g, i) => {
            const a = (i / 6) * Math.PI * 2 - Math.PI / 2
            return (
              <div key={g.id} className="invisible absolute size-[9cqh] -translate-x-1/2 -translate-y-1/2" style={{ left: `${50 + Math.cos(a) * 42}%`, top: `${50 + Math.sin(a) * 42}%` }}>
                <GemIcon gem={g} className="size-full" />
              </div>
            )
          })}
        </div>
        <div className="absolute inset-x-0 top-[8cqh] text-center">
          <p className="font-hud text-[0.9cqw] font-bold uppercase tracking-[0.45em] text-[#D9A72B]">Recuerda · Acto I</p>
          <p className="mt-[0.6cqh] font-display text-[2.6cqw] uppercase leading-none text-white">El poder de reescribir el universo</p>
        </div>
        <p className="absolute inset-x-[25cqw] top-[76cqh] text-center font-body text-[1.2cqw] leading-snug text-white/80">Por estas seis gemas, Thanos borró a la mitad de la vida y los Avengers viajaron en el tiempo. Eran lo más poderoso que habíamos visto.</p>
      </div>

      {/* El cajón de Casey */}
      <div className="js-desk invisible absolute inset-0">
        <TvaOffice className="absolute inset-0 h-full w-full opacity-40" desks={false} />
        <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
          <rect x="420" y="430" width="760" height="40" fill="#5a3a1e" />
          <rect x="460" y="470" width="680" height="300" fill="#3a2412" />
          <g className="js-drawer">
            <rect x="560" y="500" width="480" height="110" fill="#4a2e16" stroke="#6a4a2a" strokeWidth="4" />
            <rect x="770" y="545" width="60" height="10" rx="5" fill="#C9A27A" />
          </g>
          <rect x="560" y="610" width="480" height="70" fill="#2a1a0c" />
        </svg>
        <div className="absolute left-[37cqw] top-[64.5cqh] flex w-[26cqw] justify-between">
          {GEMS.map((g) => (
            <GemIcon key={g.id} gem={g} className="js-dgem invisible size-[3.2cqw]" />
          ))}
        </div>
        <Portrait p={CAST.casey} className="absolute left-[8cqw] top-[22cqh] h-[24cqh] w-[12cqw]" />
        <Narration
          color={TVA.amber}
          step={0}
          place="right"
          lines={[{ k: 'Oficina de Casey · TVA', t: 'Un cajón de gemas', d: 'Mientras lo procesan, Loki abre el cajón de un empleado: está lleno de Gemas del Infinito. Casey le cuenta que algunos las usan como pisapapeles.' }]}
        />
      </div>

      {/* Laboratorio: fuera / dentro de la TVA */}
      <div className="js-lab absolute inset-x-[4cqw] top-[7cqh]">
        <div className="invisible flex items-end justify-between">
          <div>
            <p className="font-mono text-[0.8cqw] uppercase tracking-[0.3em] text-[#FFB43A]">Prueba de energía</p>
            <h2 className="mt-[0.5cqh] font-display text-[2.8cqw] uppercase leading-none text-[#FFF1DA]">Las gemas no funcionan aquí</h2>
          </div>
          <Source kind="sim" />
        </div>
        <div className="invisible mt-[3cqh] grid grid-cols-2 gap-[2cqw]">
          <div className="h-[46cqh] border border-[#FF4A2B]/40 bg-[#1A0607]/70 p-[1.4cqw]">
            <p className="font-hud text-[0.85cqw] font-bold uppercase tracking-[0.35em] text-[#FF9A6A]">Fuera de la TVA · Acto I</p>
            <div className="mt-[3cqh] grid grid-cols-3 gap-[1.4cqw]">
              {outside.map((g) => (
                <button key={g.id} type="button" disabled={step < 2} onClick={(e) => (put([g.id]), e.currentTarget.blur())} className="flex flex-col items-center gap-[0.6cqh]" title="Introducir en la TVA">
                  <GemIcon gem={g} className="size-[5.5cqw]" />
                  <span className="font-hud text-[0.75cqw] font-bold uppercase tracking-[0.2em] text-white/80">{g.name}</span>
                  <span className="h-[0.6cqh] w-[6cqw] bg-white/10">
                    <span className="block h-full w-full" style={{ background: g.color, boxShadow: `0 0 0.6cqw ${g.color}` }} />
                  </span>
                </button>
              ))}
            </div>
            {outside.length > 0 && step >= 2 && (
              <button type="button" onClick={(e) => (put(outside.map((g) => g.id)), e.currentTarget.blur())} className="mt-[3cqh] border border-[#FFB43A]/60 px-[1cqw] py-[0.8cqh] font-mono text-[0.75cqw] uppercase tracking-[0.2em] text-[#FFD48A] hover:bg-[#3a2412]">
                Introducir todas en la TVA →
              </button>
            )}
            {!outside.length && <p className="mt-[4cqh] font-body text-[1.1cqw] italic text-white/50">Todas las gemas están dentro de la TVA.</p>}
          </div>
          <TvaScreen className="h-[46cqh]" label="Instalaciones de la TVA · energía medida" flat>
            <div className="absolute inset-[1.6cqw]">
              <div className="grid grid-cols-3 gap-[1.4cqw]">
                {inside.map((id) => {
                  const g = GEMS.find((x) => x.id === id)!
                  return (
                    <div key={id} className="flex flex-col items-center gap-[0.6cqh]">
                      <div data-in={id}>
                        <GemIcon gem={g} className="size-[5.5cqw]" glow={false} />
                      </div>
                      <span className="font-mono text-[0.7cqw] uppercase tracking-[0.15em] text-[#FFE6C0]/70">{g.name}</span>
                      <span className="h-[0.6cqh] w-[6cqw] bg-white/10">
                        <span data-bar={id} className="block h-full w-full" style={{ background: g.color, transform: 'scaleX(0.03)', transformOrigin: 'left center' }} />
                      </span>
                    </div>
                  )
                })}
              </div>
              {!inside.length && <p className="mt-[8cqh] text-center font-mono text-[0.9cqw] uppercase tracking-[0.2em] text-[#FFB43A]/50">Toca una gema para introducirla</p>}
              {inside.length > 0 && <p className="absolute bottom-0 inset-x-0 text-center font-mono text-[0.8cqw] uppercase tracking-[0.2em] text-[#FFB43A]">Energía detectada: {inside.length === 6 ? '0%' : 'mínima'}</p>}
            </div>
          </TvaScreen>
        </div>
      </div>
      <div className="js-fail invisible absolute inset-x-[4cqw] top-[83cqh] grid -translate-y-1/2 grid-cols-[auto_1fr] items-center gap-[1.4cqw] border border-[#E5482E]/60 bg-black/85 px-[1.2cqw] py-[1cqh]">
        <TvaStamp rotate={-6} className="text-[1.3cqw]">
          Sin efecto
        </TvaStamp>
        <p className="font-body text-[1.02cqw] leading-snug text-white/85">
          Loki intenta escapar con el Teseracto y usar sus trucos: no funciona. <b className="text-[#FFB43A]">Así lo muestra la serie dentro de la TVA.</b> No es una regla sobre cómo funcionan las gemas en todos los universos: es lo que ocurre en este lugar.
        </p>
      </div>
    </div>
  )
}

/* ───────────── Escena 9 · Loki descubre su destino ───────────── */

export const DESTINY_STEPS = 4

function MemoryArt({ id, run }: { id: string; run: number }) {
  return (
    <svg key={`${id}-${run}`} viewBox="0 0 400 220" className="h-full w-full" aria-hidden>
      <rect width="400" height="220" fill="#0a0603" />
      {id === 'frigga' && (
        <g>
          <circle cx="200" cy="40" r="80" fill="#E8C27A" opacity="0.12" />
          <g className="animate-[tva-fade_4s_ease-in_forwards]">
            <HornedFigure x={200} y={200} s={0.75} horns={false} fill="#E8C27A" />
          </g>
          <HornedFigure x={70} y={200} s={0.6} fill={LOKI_GREEN} />
          <path d="M100 120 L160 120" stroke={LOKI_GREEN} strokeDasharray="6 6" strokeWidth="2" />
        </g>
      )}
      {id === 'thor' && (
        <g>
          <HornedFigure x={140} y={200} s={0.75} fill={LOKI_GREEN} />
          <HornedFigure x={260} y={200} s={0.8} horns={false} fill="#9FD3FF" />
          <path d="M175 110 L225 110 M215 100 L225 110 L215 120 M185 100 L175 110 L185 120" stroke="#FFD48A" strokeWidth="3" fill="none" />
        </g>
      )}
      {id === 'hug' && (
        <g>
          <circle cx="200" cy="110" r="90" fill="#F2C14E" opacity="0.1" />
          <HornedFigure x={180} y={200} s={0.75} fill={LOKI_GREEN} />
          <HornedFigure x={222} y={200} s={0.8} horns={false} fill="#9FD3FF" />
        </g>
      )}
      {id === 'thanos' && (
        <g>
          <path d="M290 200 L280 70 Q300 40 330 70 L340 200 Z" fill="#5B2A86" />
          <circle cx="310" cy="50" r="18" fill="#5B2A86" />
          {GEMS.map((g, i) => (
            <circle key={g.id} cx={268 + i * 6} cy={110} r="3.4" fill={g.color} />
          ))}
          <g className="animate-[tva-fade_4s_ease-in_forwards]">
            <HornedFigure x={150} y={200} s={0.75} fill={LOKI_GREEN} />
          </g>
        </g>
      )}
    </svg>
  )
}

export function Destiny({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [mem, setMem] = useState(0)
  const [run, setRun] = useState(0)
  const [seen, setSeen] = useState<string[]>([MEMORIES[0].id])
  const m = MEMORIES[mem]
  const play = (i: number) => {
    setMem(i)
    setRun((r) => r + 1)
    setSeen((s) => (s.includes(MEMORIES[i].id) ? s : [...s, MEMORIES[i].id]))
    audio.sfx('scan')
    requestAnimationFrame(() => gsap.fromTo('.js-prog', { scaleX: 0 }, { scaleX: 1, duration: 4, ease: 'none', transformOrigin: 'left center' }))
  }
  useSteps(root, step, ({ tl, q, reached }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: TVA_PAL.office, mode: 'tva', intensity: 0.3 })
      tl.fromTo(q('.js-mobius'), { autoAlpha: 0, x: -20 }, { autoAlpha: 1, x: 0, duration: 0.8 })
    }
    if (reached(1)) {
      tl.to(q('.js-mobius'), { autoAlpha: 0, duration: 0.5 })
        .add(() => setAtmosphere({ palette: TVA_PAL.memory }))
        .fromTo(q('.js-theater'), { autoAlpha: 0, scale: 0.96 }, { autoAlpha: 1, scale: 1, duration: 0.8 })
        .add(() => play(0))
    }
    if (reached(2)) tl.fromTo(q('.js-here'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.7 })
    if (reached(3)) {
      tl.to(q('.js-theater, .js-here'), { autoAlpha: 0.12, duration: 0.6 })
        .fromTo(q('.js-change'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6 })
        .fromTo(q('.js-bar-before'), { scaleX: 1 }, { scaleX: 0.25, duration: 1.6, stagger: 0.2, transformOrigin: 'left center' })
        .fromTo(q('.js-bar-after'), { scaleX: 0.15 }, { scaleX: 0.9, duration: 1.6, stagger: 0.2, transformOrigin: 'left center' }, '<')
    }
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Interference k={step >= 1 ? 'mem' : 'mob'} />
      <div className="js-mobius invisible absolute inset-x-[5cqw] top-[10cqh] grid grid-cols-[18cqw_1fr] gap-[3cqw]">
        <Portrait p={CAST.mobius} className="h-[46cqh] w-full" />
        <div>
          <p className="font-mono text-[0.8cqw] uppercase tracking-[0.3em]" style={{ color: MOBIUS }}>
            Expediente de personal · analista
          </p>
          <h2 className="mt-[0.6cqh] font-display text-[3.6cqw] uppercase leading-none text-[#FFF1DA]">Mobius M. Mobius</h2>
          <ul className="mt-[3cqh] space-y-[1.4cqh]">
            {[
              'Agente analista de la TVA, especializado en variantes peligrosas.',
              'Investiga una variante que está atacando a los agentes de la TVA.',
              'Cree que Loki puede ayudarle a atraparla… porque esa variante también es un Loki.',
              'Tranquilo, curioso y con humor. Le encantan las motos de agua.',
            ].map((t) => (
              <li key={t} className="border-l-[0.25cqw] bg-black/55 px-[1cqw] py-[0.8cqh] font-body text-[1.2cqw] leading-snug text-white/85" style={{ borderColor: MOBIUS }}>
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="js-theater invisible absolute inset-x-[5cqw] top-[7cqh]">
        <div className="flex items-end justify-between">
          <div>
            <p className="font-mono text-[0.8cqw] uppercase tracking-[0.3em] text-[#9BE38A]">Archivo temporal · sala de proyección</p>
            <h2 className="mt-[0.5cqh] font-display text-[2.6cqw] uppercase leading-none text-[#FFF1DA]">El futuro de Loki</h2>
          </div>
          <Source kind="canon" />
        </div>
        <div className="mt-[2cqh] grid grid-cols-[1.5fr_1fr] gap-[2cqw]">
          <TvaScreen className="h-[42cqh]" label={`Archivo · ${m.film}`} tone={m.color}>
            <div className="absolute inset-0">
              <MemoryArt id={m.id} run={run} />
            </div>
            <div className="absolute inset-x-[1.4cqw] bottom-[1.4cqh] h-[0.5cqh] bg-white/10">
              <div className="js-prog h-full w-full origin-left" style={{ background: m.color }} />
            </div>
          </TvaScreen>
          <div>
            <p className="font-mono text-[0.7cqw] uppercase tracking-[0.25em]" style={{ color: m.color }}>
              {m.film} · {m.chapter}
            </p>
            <p className="mt-[0.6cqh] font-display text-[2cqw] uppercase leading-none text-white">{m.title}</p>
            <p className="mt-[1.2cqh] font-body text-[1.1cqw] leading-snug text-white/85">{m.text}</p>
            <div className="mt-[2.4cqh] grid grid-cols-2 gap-[0.5cqw]">
              {MEMORIES.map((x, i) => (
                <button key={x.id} type="button" onClick={(e) => (play(i), e.currentTarget.blur())} className="border px-[0.6cqw] py-[0.8cqh] text-left font-mono text-[0.65cqw] uppercase leading-tight tracking-[0.1em] text-[#FFE6C0] hover:bg-white/10" style={{ borderColor: i === mem ? x.color : 'rgb(255 255 255 / 0.18)' }}>
                  ▶ {x.title}
                  {seen.includes(x.id) && <span className="ml-[0.4cqw] text-white/40">· visto</span>}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="js-here invisible absolute inset-x-[5cqw] top-[70cqh]">
        <svg viewBox="0 0 1400 90" className="h-[10cqh] w-full" aria-hidden>
          <line x1="20" y1="40" x2="300" y2="40" stroke={LOKI_GREEN} strokeWidth="5" />
          <line x1="300" y1="40" x2="1380" y2="40" stroke="#9BE38A" strokeOpacity="0.35" strokeWidth="3" strokeDasharray="10 8" />
          <circle cx="300" cy="40" r="14" fill={LOKI_GREEN} />
          <text x="300" y="80" textAnchor="middle" fill="#CFEFDC" fontSize="18" className="font-mono">
            2012 · ESTE LOKI ESTÁ AQUÍ
          </text>
          {MEMORIES.map((x, i) => (
            <g key={x.id}>
              <circle cx={520 + i * 250} cy="40" r="10" fill="#0a0603" stroke={x.color} strokeWidth="3" />
              <text x={520 + i * 250} y="20" textAnchor="middle" fill={x.color} fontSize="15" className="font-mono">
                {x.title.toUpperCase()}
              </text>
            </g>
          ))}
        </svg>
        <p className="mt-[0.6cqh] text-center font-body text-[1.05cqw] text-white/80">Todo esto le pasó al Loki del universo principal. Este Loki de 2012 todavía no lo ha vivido: lo está viendo como espectador.</p>
      </div>

      <div className="js-change invisible absolute inset-x-[10cqw] top-[16cqh]">
        <p className="font-mono text-[0.85cqw] uppercase tracking-[0.3em] text-[#9BE38A]">Lo que cambia en él</p>
        <h3 className="mt-[0.6cqh] font-display text-[3cqw] uppercase leading-none text-[#FFF1DA]">Conocer su destino lo transforma</h3>
        <div className="mt-[3cqh] grid grid-cols-2 gap-[3cqw]">
          {[
            { k: 'Antes', cls: 'js-bar-before', color: TVA.orange, items: ['"Glorioso propósito"', 'Deseo de conquistar', 'Confianza en sí mismo'] },
            { k: 'Después', cls: 'js-bar-after', color: LOKI_GREEN, items: ['Dolor por Frigga', 'Comprensión de sí mismo', 'Deseo de cambiar'] },
          ].map((c) => (
            <div key={c.k} className="border-t-[0.25cqw] bg-black/60 px-[1.2cqw] py-[1.4cqh]" style={{ borderColor: c.color }}>
              <p className="font-mono text-[0.75cqw] uppercase tracking-[0.25em]" style={{ color: c.color }}>
                {c.k}
              </p>
              {c.items.map((t) => (
                <div key={t} className="mt-[1.4cqh]">
                  <p className="font-body text-[1.05cqw] text-white/85">{t}</p>
                  <div className="mt-[0.4cqh] h-[0.8cqh] bg-white/10">
                    <div className={`${c.cls} h-full`} style={{ background: c.color }} />
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
        <p className="mt-[2.4cqh] font-body text-[1.15cqw] leading-snug text-white/85">Tras ver cómo su vida causa dolor y termina en soledad, Loki empieza a admitir ante Mobius que gran parte de su crueldad era una máscara. Acepta ayudarle. <span className="text-white/50">(Las barras son una interpretación visual, no datos de la serie.)</span></p>
      </div>
    </div>
  )
}

/* ───────────── Escena 10 · La variante fugitiva ───────────── */

export const FUGITIVE_STEPS = 6

export function FugitiveVariant({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [mode, setMode] = useState<'inside' | 'before' | null>(null)
  const tryIt = (m: 'inside' | 'before') => {
    setMode(m)
    audio.sfx(m === 'before' ? 'alarm' : 'select')
    requestAnimationFrame(() => {
      if (m === 'before') {
        gsap.fromTo('.js-br', { strokeDashoffset: 500 }, { strokeDashoffset: 0, duration: 1.4, ease: 'power2.out' })
        gsap.fromTo('.js-detected', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3, delay: 1.2 })
      } else gsap.fromTo('.js-rip', { attr: { r: 4 }, autoAlpha: 1 }, { attr: { r: 40 }, autoAlpha: 0, duration: 1.4, repeat: 1 })
    })
  }
  useSteps(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: TVA_PAL.office, mode: 'tva', intensity: 0.3 })
      tl.fromTo(q('.js-case'), { autoAlpha: 0, y: 30, rotation: -2 }, { autoAlpha: 1, y: 0, rotation: 0, duration: 0.6, stagger: 0.2 }).fromTo(q('.js-string'), { strokeDashoffset: 900 }, { strokeDashoffset: 0, duration: 1.2 })
    }
    if (reached(1)) tl.to(q('.js-board'), { autoAlpha: 0, duration: 0.5 }).fromTo(q('.js-simw'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6 }).fromTo(q('.js-norm'), { strokeDashoffset: 700 }, { strokeDashoffset: 0, duration: reduced ? 0.2 : 1.4 })
    if (reached(2)) tl.fromTo(q('.js-apoc'), { autoAlpha: 0, scaleX: 0 }, { autoAlpha: 1, scaleX: 1, duration: 0.8, transformOrigin: 'left center' })
    if (reached(3)) tl.fromTo(q('.js-tries'), { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.5 }).add(() => tryIt('inside'))
    if (reached(4)) {
      tl.to(q('.js-simw'), { autoAlpha: 0.12, duration: 0.5 })
        .add(() => setAtmosphere({ palette: TVA_PAL.alert }))
        .fromTo(q('.js-trip > *'), { autoAlpha: 0, x: -16 }, { autoAlpha: 1, x: 0, duration: 0.6, stagger: 0.3 })
    }
    if (reached(5)) {
      tl.to(q('.js-trip'), { autoAlpha: 0, duration: 0.5 })
        .fromTo(q('.js-hood'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.2 })
        .fromTo(q('.js-charges'), { strokeDashoffset: 120 }, { strokeDashoffset: 0, duration: 0.6, stagger: 0.1 })
        .fromTo(q('.js-name'), { autoAlpha: 0, letterSpacing: '1em' }, { autoAlpha: 1, letterSpacing: '0.3em', duration: 1.2 })
    }
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Interference k={step >= 4 ? 'hunt' : 'case'} />
      <div className="js-board absolute inset-0">
        <TvaHead code="Caso abierto · variante desconocida" title="La variante fugitiva" />
        <svg viewBox="0 0 1600 900" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
          <path className="js-string" d="M300 400 L800 330 L1280 420" stroke="#C8202E" strokeWidth="3" fill="none" strokeDasharray="900" />
        </svg>
        {[
          { x: '8cqw', t: 'Ataques', d: 'Una variante embosca a Minutemen de la TVA en distintos momentos de la historia.' },
          { x: '38cqw', t: 'Robos', d: 'Se lleva sus cargas de reinicio: dispositivos que la TVA usa para "resetear" una rama.' },
          { x: '68cqw', t: 'Sin rastro', d: 'Desaparece cada vez sin provocar alertas. ¿Cómo lo consigue?' },
        ].map((c, i) => (
          <Folder key={c.t} tab={`Prueba 0${i + 1}`} title={c.t} className="js-case invisible absolute top-[34cqh] w-[24cqw]" style={{ left: c.x }} stamp={i === 2 ? <TvaStamp className="text-[1cqw]">Sin resolver</TvaStamp> : undefined}>
            <p className="pb-[3cqh]">{c.d}</p>
          </Folder>
        ))}
      </div>

      <div className="js-simw invisible absolute inset-x-[5cqw] top-[10cqh]">
        <div className="flex items-end justify-between">
          <div>
            <p className="font-mono text-[0.8cqw] uppercase tracking-[0.3em] text-[#FFB43A]">La pista de Loki</p>
            <h2 className="mt-[0.5cqh] font-display text-[2.6cqw] uppercase leading-none text-[#FFF1DA]">Esconderse en un apocalipsis</h2>
          </div>
          <Source kind="sim" />
        </div>
        <TvaScreen className="mt-[2cqh] h-[40cqh]" label="Simulación conceptual">
          <svg viewBox="0 0 800 260" className="absolute inset-[1cqw] h-[calc(100%-2cqw)] w-[calc(100%-2cqw)]" aria-hidden>
            <defs>
              <linearGradient id="apoc" x1="0" x2="1">
                <stop offset="0" stopColor="#E5482E" stopOpacity="0.85" />
                <stop offset="1" stopColor="#000" stopOpacity="0.9" />
              </linearGradient>
            </defs>
            <path className="js-norm" d="M20 120 L620 120" stroke={TVA.amber} strokeWidth="5" strokeDasharray="700" />
            <text x="30" y="100" fill={TVA.glow} fontSize="13" className="font-mono">
              LÍNEA TEMPORAL NORMAL
            </text>
            <g className="js-apoc invisible">
              <path d="M620 20 L640 60 L615 100 L645 140 L618 180 L640 240 L800 240 L800 20 Z" fill="url(#apoc)" />
              <text x="710" y="135" textAnchor="middle" fill="#FFE6C0" fontSize="14" className="font-mono">
                APOCALIPSIS
              </text>
              <text x="710" y="155" textAnchor="middle" fill="#FFE6C0" fillOpacity="0.6" fontSize="11" className="font-mono">
                todo termina aquí
              </text>
            </g>
            {mode === 'inside' && (
              <g>
                <circle className="js-rip" cx="590" cy="120" r="14" fill="none" stroke="#9BE38A" strokeWidth="3" />
                <circle cx="590" cy="120" r="6" fill="#9BE38A" />
                <text x="590" y="200" textAnchor="middle" fill="#9BE38A" fontSize="13" className="font-mono">
                  ALTERACIÓN ABSORBIDA · SIN NEXUS
                </text>
              </g>
            )}
            {mode === 'before' && (
              <g>
                <circle cx="240" cy="120" r="6" fill={TVA.red} />
                <path className="js-br" d="M240 120 Q320 120 380 40 L600 30" fill="none" stroke={TVA.orange} strokeWidth="4" strokeDasharray="500" />
                <text className="js-detected font-mono" x="420" y="70" fill={TVA.red} fontSize="13">
                  ⚠ NEXUS DETECTADO POR LA TVA
                </text>
              </g>
            )}
          </svg>
        </TvaScreen>
        <div className="js-tries invisible mt-[1.6cqh] flex items-center gap-[1cqw]">
          <span className="font-mono text-[0.75cqw] uppercase tracking-[0.2em] text-white/55">Prueba una alteración:</span>
          {[
            ['inside', 'Justo antes del final (dentro del apocalipsis)'],
            ['before', 'Mucho antes del apocalipsis'],
          ].map(([k, l]) => (
            <button key={k} type="button" onClick={(e) => (tryIt(k as 'inside' | 'before'), e.currentTarget.blur())} className="border px-[0.9cqw] py-[0.7cqh] font-mono text-[0.72cqw] uppercase tracking-[0.12em] text-[#FFD48A] hover:bg-white/10" style={{ borderColor: mode === k ? TVA.amber : 'rgb(255 255 255 / 0.25)' }}>
              {l}
            </button>
          ))}
        </div>
        <p className="mt-[1.4cqh] font-body text-[1.1cqw] leading-snug text-white/85">
          {mode === 'before'
            ? 'Un cambio con mucho futuro por delante puede crecer y convertirse en una rama: la TVA lo detecta.'
            : mode === 'inside'
              ? 'Si todo va a ser destruido de todas formas, un cambio pequeño no altera el resultado general. No hay rama… y la TVA no ve nada.'
              : 'Una línea temporal normal avanza hacia el futuro.'}
        </p>
      </div>

      <div className="js-trip absolute inset-x-[5cqw] top-[12cqh] space-y-[2cqh]">
        <div className="invisible flex gap-[1.4cqw] border-l-[0.3cqw] border-[#FF7A1A] bg-black/70 px-[1.4cqw] py-[1.4cqh]">
          <p className="w-[11cqw] shrink-0 font-display text-[1.6cqw] uppercase leading-none text-[#FFD48A]">Pompeya · 79 d.C.</p>
          <p className="font-body text-[1.1cqw] leading-snug text-white/85">Loki y Mobius ponen a prueba la teoría: justo antes de la erupción del Vesubio, Loki causa un gran alboroto. La TVA no registra ninguna rama. La teoría funciona.</p>
        </div>
        <div className="invisible flex gap-[1.4cqw] border-l-[0.3cqw] border-[#FF7A1A] bg-black/70 px-[1.4cqw] py-[1.4cqh]">
          <p className="w-[11cqw] shrink-0 font-display text-[1.6cqw] uppercase leading-none text-[#FFD48A]">Alabama · 2050</p>
          <p className="font-body text-[1.1cqw] leading-snug text-white/85">Buscan apocalipsis que encajen con las pistas y encuentran uno: un huracán devastador en 2050. Allí, en un supermercado, la variante les tiende una trampa.</p>
        </div>
        <div className="invisible flex gap-[1.4cqw] border-l-[0.3cqw] border-[#E8B23A] bg-black/70 px-[1.4cqw] py-[1.4cqh]">
          <p className="w-[11cqw] shrink-0 font-display text-[1.6cqw] uppercase leading-none text-[#E8B23A]">El plan</p>
          <p className="font-body text-[1.1cqw] leading-snug text-white/85">Escondida en apocalipsis, la variante podía moverse por la historia sin crear ramas que la delataran.</p>
        </div>
      </div>

      <div className="js-hood invisible absolute inset-0">
        <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
          <rect width="1600" height="900" fill="#0a0503" />
          <path d="M0 460 L1600 460" stroke={TVA.amber} strokeWidth="3" strokeOpacity="0.6" />
          {Array.from({ length: 12 }, (_, i) => (
            <path key={i} className="js-charges" d={`M${120 + i * 115} 460 Q${150 + i * 115} ${460 + (i % 2 ? 60 : -60)} ${200 + i * 115} ${460 + (i % 2 ? 110 : -110)}`} stroke={TVA.orange} strokeWidth="3" fill="none" strokeDasharray="120" style={{ filter: `drop-shadow(0 0 6px ${TVA.orange})` }} />
          ))}
          <g transform="translate(1180 820)">
            <path d="M-90 0 L-70 -260 Q-60 -330 0 -340 Q60 -330 70 -260 L90 0 Z" fill="#1a120a" />
            <path d="M-60 -250 Q0 -400 60 -250 Q40 -300 0 -300 Q-40 -300 -60 -250 Z" fill="#2a1a0c" />
            <path d="M-30 -330 L-46 -372 L-20 -340 Z M30 -330 L46 -372 L20 -340 Z" fill={SYLVIE} opacity="0.7" />
          </g>
        </svg>
        <div className="absolute left-[6cqw] top-[16cqh] w-[44cqw]">
          <p className="font-mono text-[0.85cqw] uppercase tracking-[0.3em] text-[#FFB49A]">⚠ Ramificaciones múltiples detectadas</p>
          <p className="mt-[1.4cqh] font-body text-[1.2cqw] leading-snug text-white/90">La variante activa las cargas de reinicio robadas en muchos momentos de la historia a la vez: la Sagrada Línea Temporal se llena de ramas. Mientras la TVA intenta contenerlas, ella cruza una puerta… y Loki la sigue.</p>
          <p className="js-name invisible mt-[4cqh] font-display text-[3.6cqw] uppercase leading-none" style={{ color: SYLVIE }}>
            La variante
          </p>
          <p className="mt-[1cqh] font-body text-[1.05cqw] text-white/60">Otra Loki. Su nombre, en la siguiente escena.</p>
        </div>
      </div>
    </div>
  )
}
