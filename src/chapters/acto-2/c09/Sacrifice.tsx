import { useRef, useState } from 'react'
import { setAtmosphere } from '../../../engine/atmosphere'
import { audio } from '../../../engine/audio'
import { useStore } from '../../../lib/createStore'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { Narration } from '../../acto-1/c06/kit06'
import { useSteps } from '../../acto-1/c06/useSteps'
import { PortalWipe, SparkPortal } from '../../shared/multiverse/Portals'
import { MV, MV_PAL } from '../../shared/multiverse/mvTheme'
import { Portrait, Source, TvaHead } from '../../shared/tva/TvaKit'
import { c09, CAST, CAST_DIR, saveNwhEnd, VILLAINS } from './data09'

/* ═══════════════════════════════════════════════════════════════
   Escenas 6–10 del Capítulo 09: tía May, los tres Spider-Man, la
   Estatua de la Libertad, el sacrificio de Peter y el multiverso.
   ═══════════════════════════════════════════════════════════════ */

/** Silueta de Spider-Man genérica (sin diseño de traje concreto). */
function Spidey({ x, y, s = 1, c = MV.spiderRed, className }: { x: number; y: number; s?: number; c?: string; className?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} className={className}>
      <path d="M-22 0 L-18 -88 Q-16 -104 0 -106 Q16 -104 18 -88 L22 0 Z" fill={c} />
      <path d="M-18 -88 L-36 -40 L-28 -36 L-14 -70 Z M18 -88 L36 -40 L28 -36 L14 -70 Z" fill={c} />
      <ellipse cx="0" cy="-124" rx="15" ry="18" fill={c} />
      <path d="M-9 -128 Q-4 -122 -2 -118 L-10 -116 Z M9 -128 Q4 -122 2 -118 L10 -116 Z" fill="#fff" opacity="0.9" />
    </g>
  )
}

/* ───────────── Escena 6 · La pérdida de tía May ───────────── */

export const MAY_STEPS = 5

export function MayLoss({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useSteps(
    root,
    step,
    ({ tl, q, reached, reduced }) => {
      if (reached(0)) {
        deferAtmosphere({ palette: { primary: '#5a3a3a', secondary: '#120a0a', accent: '#FFE0D0', glow: '#E8A0B0', base: '#060303' }, mode: 'embers', intensity: 0.15, fog: 0.8 })
        tl.fromTo(q('.js-room'), { autoAlpha: 0 }, { autoAlpha: 1, duration: reduced ? 0.5 : 2 })
      }
      if (reached(1)) tl.to(q('.js-light'), { autoAlpha: 0.35, duration: 1.4 }).to(q('.js-goblin'), { autoAlpha: 0.6, duration: 1.2 }, '<')
      if (reached(2)) tl.to(q('.js-goblin'), { autoAlpha: 0, duration: 1 }).fromTo(q('.js-words > *'), { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 2, stagger: 1.2 })
      if (reached(3)) tl.to(q('.js-words'), { autoAlpha: 0, duration: 1.2 }).to(q('.js-light'), { autoAlpha: 0.08, duration: 2.4 }, '<').to(q('.js-may'), { autoAlpha: 0, duration: 2.4 }, '<')
      if (reached(4)) tl.fromTo(q('.js-change > *'), { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 1.4, stagger: 0.8 })
    },
    { delay: 0.8 },
  )
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="js-room invisible absolute inset-0 h-full w-full" aria-hidden>
        <rect width="1600" height="900" fill="#0c0808" />
        <circle className="js-light" cx="800" cy="380" r="420" fill="#E8A0B0" opacity="0.18" />
        <rect y="700" width="1600" height="200" fill="#080505" />
        <g className="js-may">
          <path d="M720 700 L732 520 Q760 488 790 520 L800 700 Z" fill="#2a1a1a" />
          <circle cx="760" cy="488" r="26" fill="#2a1a1a" />
        </g>
        <path d="M850 700 L860 510 Q886 480 912 510 L922 700 Z" fill="#1a0a0a" />
        <circle cx="886" cy="478" r="24" fill="#1a0a0a" />
        <g className="js-goblin" opacity="0">
          <circle cx="1240" cy="260" r="120" fill="#4FB83A" opacity="0.18" />
        </g>
      </svg>
      <div className="js-words pointer-events-none absolute inset-x-[14cqw] top-[16cqh] text-center">
        <p className="invisible font-hud text-[0.9cqw] font-bold uppercase tracking-[0.45em] text-[#E8A0B0]">Lo último que le enseña</p>
        <p className="invisible mt-[3cqh] font-regal text-[2.6cqw] leading-snug text-white/95">"Un gran poder conlleva una gran responsabilidad."</p>
        <p className="invisible mt-[2cqh] font-body text-[1.1cqw] italic text-white/60">Las mismas palabras que, en otras historias de Spider-Man, pronunció el tío Ben.</p>
      </div>
      <div className="js-change pointer-events-none absolute inset-x-[14cqw] top-[20cqh] text-center">
        <p className="invisible font-display text-[3cqw] uppercase leading-none text-white">Ya no es un chico jugando a ser héroe</p>
        <p className="invisible mt-[2.6cqh] font-body text-[1.3cqw] font-light leading-snug text-white/85">Peter entiende que ser Spider-Man tiene un precio. Primero siente rabia y deseo de venganza; después tendrá que decidir qué clase de héroe quiere ser.</p>
      </div>
      {step < 2 && (
        <Narration
          color="#E8A0B0"
          step={step}
          tone="quiet"
          lines={[
            { k: 'Un refugio', t: 'Norman pide ayuda', d: 'Peter y May acogen a Norman Osborn para curarlo. Pero su otra personalidad, el Green Goblin, vuelve a tomar el control.' },
            { k: 'El ataque', t: 'May resulta herida', d: 'En la pelea, el Goblin hiere gravemente a tía May.' },
          ]}
        />
      )}
      {step === 3 && <Narration color="#E8A0B0" step={0} tone="quiet" lines={[{ t: 'Tía May muere', d: 'Peter pierde a la persona que más lo había cuidado.' }]} />}
    </div>
  )
}

/* ───────────── Escena 7 · Los tres Spider-Man ───────────── */

export const THREE_STEPS = 5

export function ThreeSpiders({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useSteps(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: MV_PAL.mystic, mode: 'embers', intensity: 0.3 })
      tl.fromTo(q('.js-ned'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.8 })
    }
    if (reached(1)) tl.fromTo(q('.js-p3'), { autoAlpha: 0, x: -30 }, { autoAlpha: 1, x: 0, duration: reduced ? 0.3 : 1.2 }, '+=1')
    if (reached(2)) tl.fromTo(q('.js-p2'), { autoAlpha: 0, x: 30 }, { autoAlpha: 1, x: 0, duration: reduced ? 0.3 : 1.2 }, '+=1')
    if (reached(3)) tl.to(q('.js-ned'), { autoAlpha: 0, duration: 0.5 }).fromTo(q('.js-talk > *'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.3 })
    if (reached(4)) {
      tl.to(q('.js-talk'), { autoAlpha: 0, duration: 0.5 })
        .add(() => setAtmosphere({ palette: MV_PAL.spider, mode: 'electric' }))
        .fromTo(q('.js-trio'), { autoAlpha: 0, scale: 0.94 }, { autoAlpha: 1, scale: 1, duration: 1.2 })
    }
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <PortalWipe color={MV.mystic} />
      <div className="js-ned invisible absolute left-[5cqw] top-[8cqh] w-[40cqw]">
        <p className="font-mono text-[0.8cqw] uppercase tracking-[0.3em] text-[#FFB43A]">Una honda de Strange</p>
        <h2 className="mt-[0.4cqh] font-display text-[3cqw] uppercase leading-none text-white">Los tres Spider-Man</h2>
        <p className="mt-[1.4cqh] font-body text-[1.15cqw] leading-snug text-white/85">Ned descubre que puede abrir portales con el anillo de honda de Strange. Buscando a Peter… aparece otro Peter.</p>
      </div>
      <SparkPortal open={step >= 1 && step < 4} className="absolute left-[14cqw] top-[34cqh] size-[46cqh]">
        <svg viewBox="0 0 400 400" className="h-full w-full" aria-hidden>
          <rect width="400" height="400" fill="#0a1430" />
          <g className="js-p3 invisible">
            <Spidey x={200} y={360} s={1.8} c="#2a3a8a" />
          </g>
        </svg>
      </SparkPortal>
      <SparkPortal open={step >= 2 && step < 4} delay={0.4} className="absolute right-[14cqw] top-[34cqh] size-[46cqh]">
        <svg viewBox="0 0 400 400" className="h-full w-full" aria-hidden>
          <rect width="400" height="400" fill="#1a0a0a" />
          <g className="js-p2 invisible">
            <Spidey x={200} y={360} s={1.8} c="#8a1a1a" />
          </g>
        </svg>
      </SparkPortal>
      <p className="pointer-events-none absolute left-[14cqw] top-[82cqh] w-[46cqh] text-center font-display text-[1.6cqw] uppercase text-white">{step >= 1 && step < 4 ? 'Peter 3' : ''}</p>
      <p className="pointer-events-none absolute right-[14cqw] top-[82cqh] w-[46cqh] text-center font-display text-[1.6cqw] uppercase text-white">{step >= 2 && step < 4 ? 'Peter 2' : ''}</p>
      <div className="js-talk absolute inset-x-[6cqw] top-[16cqh] grid grid-cols-3 gap-[1.4cqw]">
        {[
          { p: CAST.peter2, t: 'Peter 2', d: 'Perdió al tío Ben. Sabe lo que es querer vengarse… y arrepentirse después.' },
          { p: CAST.peter3, t: 'Peter 3', d: 'Perdió a Gwen Stacy. Después dejó de contenerse y se volvió más duro.' },
          { p: CAST.peter1, t: 'Peter 1', d: 'Acaba de perder a tía May. Los otros dos son los únicos que pueden entenderlo.' },
        ].map((x) => (
          <div key={x.t} className="invisible border-t-[0.3cqw] bg-black/70 px-[1.2cqw] py-[1.4cqh]" style={{ borderColor: x.p.color }}>
            <Portrait p={x.p} dir={CAST_DIR} className="h-[22cqh] w-full" />
            <p className="mt-[1cqh] font-display text-[1.6cqw] uppercase leading-none text-white">{x.t}</p>
            <p className="mt-[0.6cqh] font-body text-[1.05cqw] leading-snug text-white/85">{x.d}</p>
          </div>
        ))}
        <p className="invisible col-span-3 text-center font-body text-[1.15cqw] text-white/85">Sus pérdidas son distintas, pero se reconocen en el dolor del otro.</p>
      </div>
      <div className="js-trio invisible absolute inset-0">
        <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
          <defs>
            <radialGradient id="trio-l">
              <stop offset="0" stopColor="#D8263A" stopOpacity="0.4" />
              <stop offset="1" stopColor="#D8263A" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="trio-r">
              <stop offset="0" stopColor="#2F5BD8" stopOpacity="0.4" />
              <stop offset="1" stopColor="#2F5BD8" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="500" cy="500" r="420" fill="url(#trio-l)" />
          <circle cx="1100" cy="500" r="420" fill="url(#trio-r)" />
          <Spidey x={560} y={780} s={2} c="#8a1a1a" />
          <Spidey x={800} y={800} s={2.2} c={MV.spiderRed} />
          <Spidey x={1040} y={780} s={2} c="#2a3a8a" />
        </svg>
        <p className="absolute inset-x-0 top-[10cqh] text-center font-display text-[4cqw] uppercase leading-none text-white" style={{ textShadow: '0 0 2cqw #000' }}>
          Tres universos. Un mismo héroe.
        </p>
      </div>
    </div>
  )
}

/* ───────────── Escena 8 · Una segunda oportunidad ───────────── */

const PARALLELS = [
  { id: 'mj', t: 'Peter 3 salva a MJ', then: 'En su película, Gwen cae y él no consigue salvarla.', now: 'MJ cae desde la estatua y esta vez Peter 3 la atrapa. Por fin puede salvar a alguien a tiempo.', c: '#3A6AD8' },
  { id: 'norman', t: 'Peter 2 detiene a Peter 1', then: 'En su película, Norman muere y esa muerte destruye la relación con su amigo Harry.', now: 'Peter 1 quiere matar a Norman por lo que le hizo a May. Peter 2 lo detiene: sabe que la venganza no le devolvería a nadie.', c: '#C8302E' },
]
export const LIBERTY_STEPS = 4

export function SecondChance({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [view, setView] = useState<Record<string, 'then' | 'now'>>({ mj: 'now', norman: 'now' })
  useSteps(root, step, ({ tl, q, reached }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: MV_PAL.spider, mode: 'electric', intensity: 0.3 })
      tl.fromTo(q('.js-statue'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.2 }).fromTo(q('.js-team'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.6 })
    }
    if (reached(1)) tl.fromTo(q('.js-cured'), { autoAlpha: 0, scale: 0.8 }, { autoAlpha: 1, scale: 1, duration: 0.4, stagger: 0.2 })
    if (reached(2)) tl.fromTo(q('[data-par="mj"]'), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.6 })
    if (reached(3)) tl.fromTo(q('[data-par="norman"]'), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.6 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <PortalWipe color={MV.spiderBlue} />
      <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="js-statue invisible absolute inset-0 h-full w-full opacity-45" aria-hidden>
        <rect width="1600" height="900" fill="#08101e" />
        <path d="M1220 900 L1230 560 L1260 480 L1250 380 L1280 330 L1300 380 L1300 470 L1330 560 L1340 900 Z" fill="#2a4a4a" />
        <path d="M1278 330 L1268 250 L1284 250 Z" fill="#E8B84A" />
        {[0, 1, 2, 3, 4].map((i) => (
          <line key={i} x1={1180 + i * 40} y1={900} x2={1200 + i * 40} y2={420} stroke="#5a6a7a" strokeWidth="3" opacity="0.5" />
        ))}
      </svg>
      <TvaHead code="Batalla de la Estatua de la Libertad" title="Una segunda oportunidad" color={MV.spiderBlue} />
      <p className="js-team invisible absolute left-[5cqw] top-[22cqh] w-[46cqw] font-body text-[1.15cqw] leading-snug text-white/85">Los tres Peter trabajan como un equipo: comparten trucos, se coordinan y atraen a los visitantes a la estatua para curarlos.</p>
      <div className="absolute left-[5cqw] top-[33cqh] flex gap-[0.8cqw]">
        {VILLAINS.map((v) => (
          <div key={v.id} className="js-cured invisible relative">
            <Portrait p={v.who} dir={CAST_DIR} className="h-[13cqh] w-[6.5cqw]" label={false} />
            <span className="absolute -right-[0.4cqw] -top-[0.6cqh] grid size-[1.6cqw] place-items-center rounded-full bg-[#34D399] font-display text-[1cqw] text-black">✓</span>
            <p className="mt-[0.3cqh] text-center font-mono text-[0.55cqw] uppercase tracking-[0.1em] text-white/70">{v.who.name}</p>
          </div>
        ))}
      </div>
      <div className="absolute inset-x-[5cqw] top-[56cqh] grid grid-cols-2 gap-[1.6cqw]">
        {PARALLELS.map((p) => (
          <div key={p.id} data-par={p.id} className="invisible border-l-[0.3cqw] bg-black/75 px-[1.2cqw] py-[1.2cqh]" style={{ borderColor: p.c }}>
            <div className="flex items-center justify-between">
              <p className="font-display text-[1.5cqw] uppercase leading-none text-white">{p.t}</p>
              <div className="flex">
                {(['then', 'now'] as const).map((k) => (
                  <button key={k} type="button" onClick={(e) => (setView((v) => ({ ...v, [p.id]: k })), audio.sfx('select'), e.currentTarget.blur())} className="border px-[0.6cqw] py-[0.3cqh] font-mono text-[0.6cqw] uppercase tracking-[0.15em]" style={{ borderColor: p.c, background: view[p.id] === k ? p.c : 'transparent', color: '#fff' }}>
                    {k === 'then' ? 'Su película' : 'No Way Home'}
                  </button>
                ))}
              </div>
            </div>
            <p key={view[p.id]} className="mt-[1cqh] font-body text-[1.08cqw] leading-snug text-white/90">
              {view[p.id] === 'then' ? p.then : p.now}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ───────────── Escena 9 · El sacrificio de Peter Parker ───────────── */

const LINKS = [
  { p: CAST.mj, x: 18, y: 30 },
  { p: CAST.ned, x: 82, y: 30 },
  { p: CAST.strange, x: 18, y: 78 },
  { p: { id: 'happy', name: 'Happy Hogan', mono: 'HH', color: '#9AB8D8' }, x: 82, y: 78 },
]
export const SACRIFICE_STEPS = 6

export function PeterSacrifice({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const end = useStore(c09).nwhEnd
  useSteps(root, step, ({ tl, q, reached, reduced, instant }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: MV_PAL.cosmic, mode: 'cosmic', intensity: 0.35 })
      tl.fromTo(q('.js-sky'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1 }).fromTo(q('.js-rift'), { strokeDashoffset: 900 }, { strokeDashoffset: 0, duration: reduced ? 0.3 : 1.6, stagger: 0.15 })
      tl.add(() => !instant && audio.sfx('thunder'), 0.6)
    }
    if (reached(1)) tl.fromTo(q('.js-ask'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.7 })
    if (reached(2)) tl.fromTo(q('.js-note'), { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.6 })
    if (reached(3)) {
      tl.to(q('.js-sky, .js-ask, .js-note'), { autoAlpha: 0, duration: 0.6 })
        .add(() => setAtmosphere({ palette: { primary: '#2a2a3a', secondary: '#08080c', accent: '#E0E4FF', glow: '#9AA8D8', base: '#040406' }, intensity: 0.2 }))
        .fromTo(q('.js-web'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6 })
        .to(q('.js-link'), { strokeOpacity: 0, duration: reduced ? 0.3 : 1.4, stagger: 0.8 }, '+=0.6')
        .to(q('.js-node'), { autoAlpha: 0.15, filter: 'grayscale(1)', duration: reduced ? 0.3 : 1.4, stagger: 0.8 }, '<')
    }
    if (reached(4)) tl.to(q('.js-web'), { autoAlpha: 0.1, duration: 0.6 }).fromTo(q('.js-cafe > *'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 1.2, stagger: 0.6 })
    if (reached(5)) {
      tl.add(() => saveNwhEnd())
        .to(q('.js-cafe, .js-web'), { autoAlpha: 0, duration: 0.8 })
        .add(() => setAtmosphere({ palette: MV_PAL.spider, mode: 'electric', intensity: 0.3 }))
        .fromTo(q('.js-new'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.4 })
        .fromTo(q('.js-swing'), { x: -260, y: 80 }, { x: 0, y: 0, duration: reduced ? 0.3 : 2.2, ease: 'power2.out' }, '<')
    }
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="js-sky invisible absolute inset-0 h-full w-full" aria-hidden>
        <rect width="1600" height="900" fill="#06061a" />
        {['M200 0 L320 180 L260 300 L420 520', 'M800 0 L760 200 L860 320 L820 560', 'M1400 0 L1300 160 L1380 300 L1260 480', 'M560 0 L600 120 L540 240'].map((d) => (
          <path key={d} className="js-rift" d={d} stroke={MV.cosmic} strokeWidth="6" fill="none" strokeDasharray="900" style={{ filter: `drop-shadow(0 0 12px ${MV.cosmic})` }} />
        ))}
        {Array.from({ length: 14 }, (_, i) => (
          <circle key={i} cx={(i * 211) % 1600} cy={120 + ((i * 97) % 300)} r="10" fill="#0e0e22" stroke={MV.cosmic} strokeWidth="2" opacity="0.7" />
        ))}
      </svg>
      <div className="js-ask invisible absolute left-[5cqw] top-[12cqh] w-[44cqw] border-l-[0.3cqw] border-[#FF9A2E] bg-black/75 px-[1.4cqw] py-[1.4cqh]">
        <p className="font-mono text-[0.75cqw] uppercase tracking-[0.25em] text-[#FFB43A]">El multiverso empuja</p>
        <p className="mt-[0.6cqh] font-body text-[1.15cqw] leading-snug text-white/90">El hechizo se libera y el cielo se agrieta: desde muchos universos llegan personas que saben quién es Spider-Man. Peter le pide a Strange un nuevo hechizo: que todo el mundo olvide quién es Peter Parker.</p>
      </div>
      <div className="js-note invisible absolute right-[5cqw] top-[12cqh] w-[36cqw] border border-[#7FC8FF]/50 bg-black/80 px-[1.2cqw] py-[1.2cqh]">
        <p className="font-body text-[1.05cqw] leading-snug text-white/90">
          <b className="text-[#7FC8FF]">Ojo:</b> el mundo no olvida que Spider-Man existe. Olvida que Peter Parker existió en su vida.
        </p>
      </div>
      <div className="js-web invisible absolute inset-0">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
          {LINKS.map((l) => (
            <line key={l.p.id} className="js-link" x1="50" y1="54" x2={l.x} y2={l.y} stroke="#E0E4FF" strokeWidth="0.3" strokeOpacity="0.8" />
          ))}
        </svg>
        <div className="absolute left-1/2 top-[54%] -translate-x-1/2 -translate-y-1/2">
          <Portrait p={CAST.peter1} dir={CAST_DIR} className="h-[20cqh] w-[10cqw]" />
        </div>
        {LINKS.map((l) => (
          <div key={l.p.id} className="js-node absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${l.x}%`, top: `${l.y}%` }}>
            <Portrait p={l.p} dir={CAST_DIR} className="h-[16cqh] w-[8cqw]" />
          </div>
        ))}
        <p className="absolute inset-x-0 top-[6cqh] text-center font-display text-[2.4cqw] uppercase text-white">Todos olvidan a Peter Parker</p>
      </div>
      <div className="js-cafe pointer-events-none absolute inset-x-[16cqw] top-[30cqh] text-center">
        <p className="invisible font-regal text-[2.2cqw] leading-snug text-white/90">Peter va a la cafetería donde trabaja MJ. Ned está con ella.</p>
        <p className="invisible mt-[3cqh] font-body text-[1.3cqw] font-light italic leading-snug text-white/80">No lo reconocen. Había preparado lo que iba a decirles… y decide no hacerlo, para protegerlos.</p>
      </div>
      <div className="js-new invisible absolute inset-0">
        <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
          <rect width="1600" height="900" fill="#0a0c1a" />
          {Array.from({ length: 16 }, (_, i) => (
            <rect key={i} x={i * 104} y={400 + ((i * 131) % 260)} width="90" height="600" fill="#12162a" />
          ))}
          <line x1="1100" y1="0" x2="980" y2="420" stroke="#E0E4FF" strokeWidth="2" />
          <g className="js-swing">
            <Spidey x={980} y={560} s={1.1} c={MV.spiderRed} />
          </g>
        </svg>
        <div className="absolute left-[6cqw] top-[16cqh] w-[42cqw]">
          <p className="font-mono text-[0.8cqw] uppercase tracking-[0.3em] text-[#FF8A9A]">Una nueva vida</p>
          <p className="mt-[0.8cqh] font-display text-[3.2cqw] uppercase leading-none text-white">Solo, pero Spider-Man</p>
          <ul className="mt-[2cqh] space-y-[0.8cqh] font-body text-[1.1cqw] text-white/85">
            <li>· Un apartamento pequeño y estudios por su cuenta.</li>
            <li>· Un traje cosido por él mismo, sin tecnología de Stark.</li>
            <li>· Nadie sabe ya quién hay bajo la máscara.</li>
          </ul>
          {end && <p className="mt-[2cqh] font-mono text-[0.7cqw] uppercase tracking-[0.2em] text-[#34D399]">◆ Estado final de No Way Home guardado para capítulos futuros</p>}
        </div>
      </div>
    </div>
  )
}

/* ───────────── Escena 10 · El multiverso es real ───────────── */

const KINDS = [
  { t: 'Variantes', c: '#4CC47A', d: 'Otras versiones de una persona.', e: 'Los tres Peter Parker.' },
  { t: 'Viajes entre universos', c: MV.star, d: 'Cruzar físicamente a otra realidad.', e: 'Los visitantes del hechizo.' },
  { t: 'Ramificaciones temporales', c: '#FF7A1A', d: 'Una línea del tiempo que se divide.', e: 'La fuga del Loki de 2012.' },
  { t: 'Alteraciones de la realidad', c: MV.scarlet, d: 'Reescribir el mundo sin salir de él.', e: 'El Hex de Westview.' },
  { t: 'Dimensiones', c: MV.mystic, d: 'Planos distintos ligados a un universo, no otros universos.', e: 'La Dimensión Espejo.' },
]
export const REAL_STEPS = KINDS.length + 2

export function MultiverseIsReal({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useSteps(root, step, ({ tl, q, reached }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: MV_PAL.cosmic, mode: 'cosmic', intensity: 0.35 })
      tl.fromTo(q('.js-intro > *'), { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.25 })
    }
    for (let i = 0; i < KINDS.length; i++) if (reached(i + 1)) tl.fromTo(q(`[data-k="${i}"]`), { autoAlpha: 0, y: 20, rotateX: -40 }, { autoAlpha: 1, y: 0, rotateX: 0, duration: 0.6 })
    if (reached(KINDS.length + 1)) {
      tl.to(q('.js-grid, .js-intro'), { autoAlpha: 0.04, duration: 0.6 }).fromTo(q('.js-big > *'), { autoAlpha: 0, scale: 0.9, filter: 'blur(8px)' }, { autoAlpha: 1, scale: 1, filter: 'blur(0px)', duration: 1.2, stagger: 1 })
    }
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <PortalWipe color={MV.cosmic} />
      <div className="js-intro absolute left-[5cqw] top-[8cqh] w-[60cqw]">
        <p className="invisible font-mono text-[0.8cqw] uppercase tracking-[0.3em] text-[#9FB0FF]">Recuerda el Capítulo 08</p>
        <h2 className="invisible mt-[0.4cqh] font-display text-[3cqw] uppercase leading-none text-white">El multiverso es real</h2>
        <p className="invisible mt-[1cqh] font-body text-[1.1cqw] text-white/75">Ya hemos visto varios fenómenos "multiversales". No son lo mismo:</p>
      </div>
      <div className="js-grid absolute inset-x-[5cqw] top-[30cqh] grid grid-cols-5 gap-[1cqw] [perspective:800px]">
        {KINDS.map((k, i) => (
          <div key={k.t} data-k={i} className="invisible border-t-[0.35cqw] bg-black/70 px-[1cqw] py-[1.4cqh]" style={{ borderColor: k.c }}>
            <p className="font-display text-[1.4cqw] uppercase leading-none" style={{ color: k.c }}>
              {k.t}
            </p>
            <p className="mt-[1cqh] font-body text-[1cqw] leading-snug text-white/85">{k.d}</p>
            <p className="mt-[1.2cqh] font-mono text-[0.6cqw] uppercase tracking-[0.2em] text-white/45">Ejemplo</p>
            <p className="font-body text-[0.95cqw] text-white/75">{k.e}</p>
          </div>
        ))}
      </div>
      <div className="js-big pointer-events-none absolute inset-x-0 top-[34cqh] text-center">
        <p className="invisible font-display text-[3.4cqw] uppercase leading-none text-white/70">Lo que antes era una teoría…</p>
        <p className="invisible mt-[2cqh] font-display text-[5cqw] uppercase leading-none text-white" style={{ textShadow: `0 0 2.4cqw ${MV.cosmic}` }}>
          Ahora es una realidad.
        </p>
      </div>
      <div className="absolute bottom-[11cqh] right-[5cqw]">
        <Source kind="film" />
      </div>
    </div>
  )
}

