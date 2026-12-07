import { gsap } from 'gsap'
import { useRef, useState } from 'react'
import { setAtmosphere } from '../../../engine/atmosphere'
import { audio } from '../../../engine/audio'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { useStore } from '../../../lib/createStore'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { useSteps } from '../../acto-1/c06/useSteps'
import { Portrait, Source, TvaHead } from '../../shared/tva/TvaKit'
import { ALIOTH, TVA } from '../../shared/tva/tvaTheme'
import { fmtDate, tvaFile } from '../c08/data08'
import { addSeen, c11, CAST, CAST_DIR, DESERT, DWELLERS, markOnce11, MIND, PAL11, RESISTANCE, WV_YELLOW } from './data11'
import { DpMask, DpNote, Head11, WolverineMask } from './kit11'

/* ═══════════════════════════════════════════════════════════════
   Escenas 14–18 del Capítulo 11: de regreso al Vacío, Johnny Storm,
   Cassandra Nova, los habitantes del Vacío y los héroes olvidados.
   ═══════════════════════════════════════════════════════════════ */

/* ───────────── Escena 14 · De regreso al Vacío ───────────── */

const VOID_SPOTS = [
  { id: 'fox', x: 22, y: 50, t: 'Un logotipo gigante en ruinas', d: 'Restos del enorme logotipo de 20th Century Fox: un guiño de la película al estudio que produjo las películas de los X-Men.', k: 'film' as const },
  { id: 'ant', x: 58, y: 47, t: 'Un Ant-Man gigante', d: 'Los restos de un Ant-Man enorme, medio enterrado en la arena. Dentro, Cassandra Nova ha montado su base (escena 16).', k: 'film' as const },
  { id: 'alioth', x: 84, y: 26, t: 'Alioth', d: 'La tormenta viva que devora todo lo que encuentra. Cassandra ha aprendido a usarla a su favor.', k: 'film' as const },
  { id: 'debris', x: 38, y: 74, t: 'Restos de otras realidades', d: 'Vehículos, edificios y objetos de líneas temporales podadas, mezclados en la arena.', k: 'film' as const },
  { id: 'camp', x: 80, y: 72, t: 'Refugio de la resistencia', d: 'Héroes olvidados que se esconden de Cassandra (escena 18). Su posición en este mapa es inventada.', k: 'sim' as const },
]

export const VOID_STEPS = 4

export function BackToVoid({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const file = useStore(tvaFile)
  const [spot, setSpot] = useState<string | null>(null)
  const s = VOID_SPOTS.find((x) => x.id === spot)
  useSteps(root, step, ({ tl, q, reached, reduced, instant }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL11.tva, mode: 'tva', intensity: 0.25 })
      tl.fromTo(q('.js-prune'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6 })
        .fromTo(q('.js-ring'), { attr: { r: 320 }, autoAlpha: 0 }, { attr: { r: 170 }, autoAlpha: 1, duration: 0.7 }, '+=0.5')
        .add(() => !instant && audio.sfx('impact'))
        .to(q('.js-pair'), { autoAlpha: 0, scale: 0.6, duration: reduced ? 0.2 : 0.6, transformOrigin: '50% 50%' })
        .fromTo(q('.js-dust'), { autoAlpha: 1, x: 0, y: 0 }, { autoAlpha: 0, x: () => gsap.utils.random(-200, 200), y: () => gsap.utils.random(-200, 60), duration: reduced ? 0.3 : 1.4, ease: 'power2.out' }, '<')
    }
    if (reached(1)) {
      tl.to(q('.js-prune'), { autoAlpha: 0, duration: 0.5 })
        .add(() => setAtmosphere({ palette: PAL11.void, mode: 'embers', intensity: 0.25 }))
        .fromTo(q('.js-land'), { autoAlpha: 0, scale: 1.06 }, { autoAlpha: 1, scale: 1, duration: reduced ? 0.3 : 1.8 })
        .fromTo(q('.js-spot'), { autoAlpha: 0, scale: 0 }, { autoAlpha: 1, scale: 1, duration: 0.4, stagger: 0.1 })
    }
    if (reached(2)) tl.fromTo(q('.js-recap'), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.7 })
    if (reached(3)) tl.fromTo(q('.js-joke'), { autoAlpha: 0, rotation: 6, scale: 1.3 }, { autoAlpha: 1, rotation: -2, scale: 1, duration: 0.45, ease: 'back.out(2)' })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <div className="js-prune invisible absolute inset-0" style={{ background: '#120a04' }}>
        <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
          {Array.from({ length: 50 }, (_, i) => (
            <circle key={i} className="js-dust" cx={720 + (i % 10) * 16} cy={430 + Math.floor(i / 10) * 30} r="4" fill={TVA.red} opacity="0" />
          ))}
          <circle className="js-ring" cx="800" cy="500" r="170" fill="none" stroke={TVA.red} strokeWidth="6" opacity="0" />
        </svg>
        <div className="js-pair absolute left-1/2 top-[44cqh] flex -translate-x-1/2 gap-[1cqw]">
          <DpMask className="w-[7cqw]" eyes="wide" />
          <WolverineMask className="w-[7cqw]" />
        </div>
        <p className="absolute inset-x-0 top-[14cqh] text-center font-display text-[2.6cqw] uppercase text-white">Paradox poda a Deadpool y a Wolverine</p>
      </div>
      <div className="js-land invisible absolute inset-0">
        <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
          <defs>
            <linearGradient id="v11-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#5a3a2a" />
              <stop offset="0.6" stopColor="#B8804A" />
              <stop offset="1" stopColor="#D8A870" />
            </linearGradient>
          </defs>
          <rect width="1600" height="900" fill="url(#v11-sky)" />
          <path d="M1180 260 Q1300 120 1460 200 Q1560 160 1600 230 L1600 330 Q1420 360 1260 320 Z" fill={ALIOTH} opacity="0.7" />
          <path d="M0 560 Q400 500 800 550 T1600 530 L1600 900 L0 900 Z" fill="#9a6a3a" />
          {/* Monolito en ruinas */}
          <g fill="#6a4a2a" stroke="#3a2412" strokeWidth="3">
            <path d="M240 560 L260 300 L380 300 L400 560 Z" />
            <path d="M400 560 L410 360 L470 340 L480 560 Z" />
            <path d="M200 560 L210 420 L250 420 L250 560 Z" />
            <rect x="270" y="330" width="100" height="20" fill="#8a6a4a" />
          </g>
          {/* Ant-Man gigante */}
          <g>
            <ellipse cx="930" cy="470" rx="190" ry="160" fill="#5a1a1a" stroke="#2a0a0a" strokeWidth="6" />
            <ellipse cx="860" cy="450" rx="62" ry="44" fill="#1a1010" stroke="#C83A3A" strokeWidth="6" />
            <ellipse cx="1000" cy="450" rx="62" ry="44" fill="#1a1010" stroke="#C83A3A" strokeWidth="6" />
            <path d="M880 540 Q930 570 980 540" stroke="#2a0a0a" strokeWidth="10" fill="none" />
            <path d="M760 470 Q740 560 820 600 M1100 470 Q1120 560 1040 600" stroke="#3a1010" strokeWidth="18" fill="none" />
            <rect x="900" y="300" width="60" height="30" fill="#8a8a8a" />
          </g>
          <path d="M0 700 Q500 660 1000 710 T1600 690 L1600 900 L0 900 Z" fill="#7a4e28" />
          <g fill="#3a2412">
            <path d="M520 720 L600 690 L700 700 L730 730 L540 740 Z" />
            <rect x="1240" y="690" width="60" height="40" transform="rotate(12 1270 710)" />
            <path d="M1320 730 L1340 670 L1380 730 Z" />
          </g>
        </svg>
        {VOID_SPOTS.map((x) => (
          <button key={x.id} type="button" onClick={(e) => (setSpot(x.id), audio.sfx('select'), e.currentTarget.blur())} className="js-spot invisible absolute grid size-[2.4cqw] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 bg-black/50" style={{ left: `${x.x}%`, top: `${x.y}%`, borderColor: spot === x.id ? '#fff' : '#F2D2A0' }} aria-label={x.t}>
            <span className="size-[0.7cqw] animate-ping rounded-full bg-[#F2D2A0]" />
          </button>
        ))}
        <Head11 kicker="Destino de lo podado" title="De regreso al Vacío" color="#F2D2A0" />
        <div className="absolute right-[5cqw] top-[7cqh] w-[32cqw] border-l-[0.3cqw] bg-black/75 px-[1.2cqw] py-[1.2cqh]" style={{ borderColor: DESERT }}>
          {s ? (
            <>
              <div className="flex items-center gap-[0.6cqw]">
                <p className="font-mono text-[0.68cqw] uppercase tracking-[0.25em] text-[#F2D2A0]">Exploración</p>
                <Source kind={s.k} />
              </div>
              <p className="mt-[0.4cqh] font-display text-[1.6cqw] uppercase leading-none text-white">{s.t}</p>
              <p className="mt-[0.8cqh] font-body text-[1.02cqw] leading-snug text-white/85">{s.d}</p>
            </>
          ) : (
            <p className="font-body text-[1.05cqw] leading-snug text-white/85">Deadpool y Wolverine despiertan en un desierto lleno de restos. Toca los puntos para explorarlo.</p>
          )}
          <p className="mt-[1cqh] font-body text-[0.8cqw] italic text-white/50">Mapa conceptual: las posiciones son inventadas, no es un plano oficial.</p>
        </div>
      </div>
      <div className="js-recap invisible absolute inset-x-[5cqw] bottom-[11cqh] grid grid-cols-3 gap-[1cqw]">
        {[
          ['¿Qué es?', 'El lugar al final del tiempo donde acaban muchas personas y cosas podadas por la TVA (Capítulo 08).'],
          ['¿Por qué hay de todo?', 'Lo podado llega de realidades distintas: por eso se mezclan edificios, vehículos y personajes de mundos diferentes.'],
          ['¿Y Alioth?', file.aliothSavedAt ? `La criatura que lo devora todo. Guardaste su expediente el ${fmtDate(file.aliothSavedAt)} (Capítulo 08).` : 'La criatura que lo devora todo y vigila el Vacío (Capítulo 08).'],
        ].map(([k, d]) => (
          <div key={k} className="border-t-[0.3cqw] bg-black/80 px-[1cqw] py-[1.1cqh]" style={{ borderColor: ALIOTH }}>
            <p className="font-display text-[1.3cqw] uppercase leading-none text-white">{k}</p>
            <p className="mt-[0.5cqh] font-body text-[0.95cqw] leading-snug text-white/85">{d}</p>
          </div>
        ))}
      </div>
      <DpNote className="js-joke invisible absolute left-[6cqw] top-[24cqh] w-[26cqw]" tilt={-3}>
        Reseña del Vacío: arena, ruinas y una nube asesina. Dos estrellas. Por la luz.
      </DpNote>
    </div>
  )
}

/* ───────────── Escena 15 · Johnny Storm ───────────── */

export const JOHNNY_STEPS = 4

export function JohnnyStorm({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useSteps(root, step, ({ tl, q, reached, reduced, instant }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL11.hero, mode: 'electric', intensity: 0.2 })
      tl.fromTo(q('.js-sil'), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 1.2 }).fromTo(q('.js-cap'), { autoAlpha: 0, scale: 0.8 }, { autoAlpha: 1, scale: 1, duration: 0.6 }, '<0.6')
    }
    if (reached(1)) {
      tl.to(q('.js-cap, .js-star'), { autoAlpha: 0, duration: 0.3 })
        .add(() => {
          if (!instant) audio.sfx('thunder')
          setAtmosphere({ palette: { primary: '#C8461A', secondary: '#1a0804', accent: '#FFD08A', glow: '#FF7A2A', base: '#070302' }, mode: 'embers', intensity: 0.4, energy: 0.5 })
        })
        .fromTo(q('.js-fire'), { autoAlpha: 0, scale: 0.4 }, { autoAlpha: 1, scale: 1, duration: reduced ? 0.2 : 0.9, ease: 'power3.out', transformOrigin: '50% 80%' })
        .fromTo(q('.js-ember'), { autoAlpha: 1, y: 0 }, { autoAlpha: 0, y: () => -gsap.utils.random(80, 260), x: () => gsap.utils.random(-60, 60), duration: 1.6, stagger: 0.02 }, '<')
        .fromTo(q('.js-four'), { autoAlpha: 0, scale: 2 }, { autoAlpha: 1, scale: 1, duration: 0.4 }, '<0.4')
        .fromTo(q('.js-who > *'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.15 })
        .fromTo(q('.js-jp'), { autoAlpha: 0, x: 20 }, { autoAlpha: 1, x: 0, duration: 0.6 }, '<0.3')
    }
    if (reached(2)) tl.fromTo(q('.js-fact'), { autoAlpha: 0, x: 20 }, { autoAlpha: 1, x: 0, duration: 0.45, stagger: 0.12 })
    if (reached(3)) tl.add(() => markOnce11('johnnyAt')).fromTo(q('.js-not'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.6 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Head11 kicker="Un rostro conocido en el Vacío" title="¿El Capitán América?" color="#7FB0FF" />
      <div className="absolute left-[12cqw] top-[18cqh] h-[70cqh] w-[24cqw]">
        <svg viewBox="0 0 300 600" className="js-sil invisible h-full w-full" aria-hidden>
          <path d="M150 60 Q190 60 192 100 Q192 136 170 146 L214 166 Q240 180 244 240 L252 400 L226 404 L214 270 L206 360 L198 590 L160 590 L150 400 L140 590 L102 590 L94 360 L86 270 L74 404 L48 400 L56 240 Q60 180 86 166 L130 146 Q108 136 108 100 Q110 60 150 60 Z" fill="#1a2a5a" />
          <path className="js-star" d="M150 200 L158 222 L182 222 L162 236 L170 258 L150 244 L130 258 L138 236 L118 222 L142 222 Z" fill="#E8E8E8" />
          <g className="js-four invisible">
            <circle cx="150" cy="230" r="26" fill="none" stroke="#fff" strokeWidth="5" />
            <text x="150" y="245" textAnchor="middle" fontSize="40" fill="#fff" className="font-display">
              4
            </text>
          </g>
        </svg>
        <div className="js-fire invisible pointer-events-none absolute inset-[-10%]" style={{ background: 'radial-gradient(ellipse 45% 60% at 50% 55%, rgb(255 210 120 / 0.9), rgb(255 110 30 / 0.65) 40%, rgb(200 40 10 / 0.25) 65%, transparent 75%)', mixBlendMode: 'screen' }} />
        {Array.from({ length: 30 }, (_, i) => (
          <span key={i} className="js-ember invisible absolute size-[0.4cqw] rounded-full bg-[#FFB45A]" style={{ left: `${30 + ((i * 13) % 40)}%`, top: `${30 + ((i * 7) % 50)}%` }} />
        ))}
      </div>
      <div className="js-jp invisible absolute right-[5cqw] top-[16cqh]">
        <Portrait p={CAST.johnny} dir={CAST_DIR} className="h-[22cqh] w-[11cqw]" />
      </div>
      <p className="js-cap invisible absolute left-[40cqw] top-[30cqh] font-display text-[3.4cqw] uppercase leading-none text-white">
        Mismo actor… <span className="text-[#7FB0FF]">¿mismo héroe?</span>
      </p>
      <div className="js-who absolute left-[40cqw] top-[22cqh]">
        <p className="invisible font-mono text-[0.85cqw] uppercase tracking-[0.3em] text-[#FFB45A]">Revelación</p>
        <p className="invisible mt-[0.4cqh] font-display text-[4.2cqw] uppercase leading-none text-white" style={{ textShadow: '0 0 2cqw #FF7A2A' }}>
          Johnny Storm
        </p>
        <p className="invisible font-display text-[1.8cqw] uppercase leading-none text-[#FFD08A]">La Antorcha Humana</p>
      </div>
      <div className="absolute left-[40cqw] right-[5cqw] top-[42cqh] grid grid-cols-3 gap-[0.8cqw]">
        {[
          ['Fuego', 'Envuelve su cuerpo en llamas y lanza fuego.'],
          ['Vuelo', 'Puede volar propulsado por sus llamas.'],
          ['Los 4 Fantásticos', 'Miembro del equipo en Los 4 Fantásticos (2005) y Los 4 Fantásticos y Silver Surfer (2007).'],
        ].map(([k, d]) => (
          <div key={k} className="js-fact invisible border-t-[0.3cqw] border-[#FF7A2A] bg-black/75 px-[0.9cqw] py-[1cqh]">
            <p className="font-display text-[1.3cqw] uppercase leading-none text-white">{k}</p>
            <p className="mt-[0.5cqh] font-body text-[0.95cqw] leading-snug text-white/85">{d}</p>
          </div>
        ))}
      </div>
      <div className="js-not invisible absolute left-[40cqw] right-[5cqw] top-[64cqh] border-l-[0.3cqw] border-[#5AC8FF] bg-black/80 px-[1.2cqw] py-[1.1cqh]">
        <Source kind="film" />
        <p className="mt-[0.5cqh] font-body text-[1.05cqw] leading-snug text-white/90">
          Lo interpreta Chris Evans, el mismo actor que Steve Rogers, pero <b className="text-white">no es el Capitán América</b>. Tampoco es el Johnny Storm de <i>The Fantastic Four: First Steps</i>. Su encuentro con Cassandra Nova termina de forma trágica.
        </p>
        <p className="mt-[0.6cqh] font-mono text-[0.6cqw] uppercase tracking-[0.18em] text-[#FFB45A]">◆ Referencia guardada para el Capítulo 16</p>
      </div>
    </div>
  )
}

/* ───────────── Escena 16 · Cassandra Nova ───────────── */

export const CASSANDRA_STEPS = 4

export function CassandraNova({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useSteps(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL11.mind, mode: 'cosmic', intensity: 0.3 })
      tl.fromTo(q('.js-base'), { autoAlpha: 0, scale: 1.15 }, { autoAlpha: 1, scale: 1, duration: reduced ? 0.4 : 2 })
      if (!reduced) tl.fromTo(q('.js-turb'), { attr: { baseFrequency: '0.002 0.01' } }, { attr: { baseFrequency: '0.01 0.03' }, duration: 6, repeat: -1, yoyo: true, ease: 'sine.inOut' }, 0)
    }
    if (reached(1)) tl.fromTo(q('.js-prof > *'), { autoAlpha: 0, x: 20 }, { autoAlpha: 1, x: 0, duration: 0.5, stagger: 0.12 })
    if (reached(2)) tl.fromTo(q('.js-disp'), { attr: { scale: 0 } }, { attr: { scale: reduced ? 4 : 28 }, duration: 1.2, ease: 'power2.inOut' }).fromTo(q('.js-mind'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8 }, '<0.4')
    if (reached(3)) tl.to(q('.js-disp'), { attr: { scale: 6 }, duration: 1 }).fromTo(q('.js-comics'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.6 }, '<')
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <svg className="absolute size-0" aria-hidden>
        <filter id="mind-warp">
          <feTurbulence className="js-turb" type="fractalNoise" baseFrequency="0.004 0.02" numOctaves="2" seed="4" />
          <feDisplacementMap className="js-disp" in="SourceGraphic" scale="0" />
        </filter>
      </svg>
      <div className="js-base invisible absolute inset-0" style={{ filter: 'url(#mind-warp)' }}>
        <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
          <defs>
            <radialGradient id="helm-in" cx="0.5" cy="0.45" r="0.6">
              <stop offset="0" stopColor="#4a2a6a" />
              <stop offset="1" stopColor="#0a0410" />
            </radialGradient>
          </defs>
          <rect width="1600" height="900" fill="url(#helm-in)" />
          <path d="M100 900 Q160 120 800 80 Q1440 120 1500 900" fill="none" stroke="#5a1a1a" strokeWidth="60" />
          <path d="M300 900 Q380 260 800 230 Q1220 260 1300 900" fill="none" stroke="#3a1414" strokeWidth="18" opacity="0.7" />
          {Array.from({ length: 9 }, (_, i) => (
            <rect key={i} x={260 + i * 130} y={660 - (i % 3) * 30} width="80" height={240 + (i % 3) * 30} fill="#1a0a24" stroke="#6a3a8a" strokeWidth="2" />
          ))}
          <path d="M700 520 L900 520 L940 600 L660 600 Z" fill="#2a1438" stroke={MIND} strokeWidth="3" />
          <rect x="770" y="440" width="60" height="80" fill="#3a1a4a" />
        </svg>
      </div>
      <TvaHead code="Dentro de un Ant-Man gigante" title="Cassandra Nova" color={MIND} />
      <div className="js-prof absolute right-[5cqw] top-[16cqh] w-[40cqw] space-y-[1cqh]">
        <div className="invisible flex items-center gap-[1cqw]">
          <Portrait p={CAST.cassandra} dir={CAST_DIR} className="h-[20cqh] w-[10cqw] shrink-0" />
          <div>
            <p className="font-display text-[2.2cqw] uppercase leading-none text-white">Cassandra Nova</p>
            <Source kind="film" className="mt-[0.6cqh]" />
          </div>
        </div>
        {[
          ['Hermana gemela de Charles Xavier', 'En la película, es la gemela del fundador de los X-Men.'],
          ['Telepatía enorme', 'Puede leer y manipular mentes. Incluso mete la mano en la cabeza de alguien.'],
          ['Reina del Vacío', 'Domina una comunidad de habitantes del Vacío.'],
          ['Su poder sobre el lugar', 'Mantiene el control gracias a sus poderes y a su relación con Alioth.'],
        ].map(([k, d]) => (
          <div key={k} className="invisible border-l-[0.3cqw] bg-black/70 px-[1cqw] py-[0.8cqh]" style={{ borderColor: MIND }}>
            <p className="font-display text-[1.2cqw] uppercase leading-none text-white">{k}</p>
            <p className="mt-[0.4cqh] font-body text-[0.95cqw] leading-snug text-white/85">{d}</p>
          </div>
        ))}
      </div>
      <p className="js-mind invisible absolute left-[5cqw] top-[40cqh] w-[40cqw] font-display text-[3.2cqw] uppercase leading-[1.05] text-[#E8D2FF]" style={{ textShadow: `0 0 2cqw ${MIND}` }}>
        Aquí dentro, nadie está seguro de lo que piensa.
      </p>
      <div className="js-comics invisible absolute left-[5cqw] top-[70cqh] w-[40cqw] border-l-[0.3cqw] border-[#5AC8FF] bg-black/80 px-[1.2cqw] py-[1cqh]">
        <p className="font-body text-[0.98cqw] leading-snug text-white/85">En los cómics Cassandra tiene una historia mucho más larga. Aquí solo contamos lo que muestra la película.</p>
      </div>
    </div>
  )
}

/* ───────────── Escena 17 · Los habitantes del Vacío ───────────── */

export const DWELLERS_STEPS = 2

export function VoidDwellers({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const st = useStore(c11)
  const [sel, setSel] = useState(DWELLERS[0].id)
  const d = DWELLERS.find((x) => x.id === sel) ?? DWELLERS[0]
  const films = [...new Set(DWELLERS.flatMap((x) => x.films))]
  useSteps(root, step, ({ tl, q, reached }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL11.void, mode: 'embers', intensity: 0.22 })
      tl.fromTo(q('.js-card'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.4, stagger: 0.08 }).fromTo(q('.js-map'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8 })
    }
    if (reached(1)) tl.fromTo(q('.js-warn'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.6 })
  })
  const open = (id: string) => {
    setSel(id)
    addSeen('dwellersSeen', id)
    audio.sfx('select')
  }
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Head11 kicker="Expedientes · Vacío" title="Los habitantes del Vacío" color="#F2D2A0" sub="Toca a un personaje para ver su expediente y sus películas." />
      <div className="absolute left-[5cqw] top-[30cqh] grid w-[42cqw] grid-cols-4 gap-[0.8cqw]">
        {DWELLERS.map((x) => (
          <button key={x.id} type="button" onClick={(e) => (open(x.id), e.currentTarget.blur())} className="js-card invisible text-left" style={{ outline: sel === x.id ? `0.2cqw solid ${DESERT}` : 'none' }}>
            <Portrait p={x.who} dir={CAST_DIR} className="h-[18cqh] w-full" dim={!st.dwellersSeen.includes(x.id) && sel !== x.id} />
          </button>
        ))}
      </div>
      <div className="absolute left-[5cqw] top-[52cqh] w-[42cqw] border-l-[0.3cqw] bg-black/80 px-[1.2cqw] py-[1.2cqh]" style={{ borderColor: DESERT }}>
        <div className="flex items-center gap-[0.8cqw]">
          <p className="font-display text-[1.8cqw] uppercase leading-none text-white">{d.who.name}</p>
          <Source kind="film" />
        </div>
        <p className="mt-[0.6cqh] font-body text-[1.05cqw] leading-snug text-white/90">{d.power}</p>
        <p className="mt-[0.5cqh] font-body text-[0.95cqw] text-white/70">{d.note}</p>
        <p className="mt-[0.6cqh] font-mono text-[0.62cqw] uppercase tracking-[0.15em] text-[#F2D2A0]">El personaje apareció en: {d.films.join(' · ')}</p>
      </div>
      <svg viewBox="0 0 600 500" className="js-map invisible absolute right-[5cqw] top-[22cqh] h-[56cqh] w-[42cqw]" aria-hidden>
        {DWELLERS.map((x, i) =>
          x.films.map((f) => {
            const j = films.indexOf(f)
            const on = x.id === sel
            return <path key={x.id + f} d={`M150 ${70 + i * 110} C280 ${70 + i * 110} 280 ${110 + j * 140} 390 ${110 + j * 140}`} stroke={on ? DESERT : 'rgb(255 255 255 / 0.18)'} strokeWidth={on ? 4 : 2} fill="none" />
          }),
        )}
        {DWELLERS.map((x, i) => (
          <g key={x.id}>
            <circle cx="140" cy={70 + i * 110} r="12" fill={x.who.color} />
            <text x="120" y={76 + i * 110} textAnchor="end" fontSize="20" fill="#fff" className="font-hud">
              {x.who.name}
            </text>
          </g>
        ))}
        {films.map((f, j) => (
          <g key={f}>
            <rect x="390" y={92 + j * 140} width="205" height="36" fill="#1a120c" stroke={DESERT} strokeWidth="2" />
            <text x="492" y={115 + j * 140} textAnchor="middle" fontSize="13" fill="#F2D2A0" className="font-mono">
              {f.replace(/ \(\d+\)/, '')}
            </text>
            <text x="492" y={146 + j * 140} textAnchor="middle" fontSize="12" fill="#aaa" className="font-mono">
              {f.match(/\((\d+)\)/)?.[1]}
            </text>
          </g>
        ))}
      </svg>
      <div className="js-warn invisible absolute right-[5cqw] top-[80cqh] w-[42cqw] border-l-[0.3cqw] border-[#5AC8FF] bg-black/80 px-[1cqw] py-[0.8cqh]">
        <p className="font-body text-[0.92cqw] leading-snug text-white/85">No damos por hecho que sean exactamente las mismas versiones de aquellas películas: algunos cambian de actor o de aspecto. En el Vacío aparecen más personajes de forma breve.</p>
      </div>
    </div>
  )
}

/* ───────────── Escena 18 · Los héroes olvidados ───────────── */

export const HEROES_STEPS = 3

export function ForgottenHeroes({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const st = useStore(c11)
  const [sel, setSel] = useState<string | null>(null)
  const h = RESISTANCE.find((x) => x.id === sel)
  useSteps(root, step, ({ tl, q, reached, reduced, instant }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL11.void, mode: 'embers', intensity: 0.15, energy: 0 })
      tl.fromTo(q('.js-slot'), { autoAlpha: 0, filter: 'brightness(0)' }, { autoAlpha: 1, filter: 'brightness(0)', duration: 0.5, stagger: 0.1 })
      RESISTANCE.forEach((_, i) => {
        tl.to(q(`.js-slot-${i}`), { filter: 'brightness(1)', duration: reduced ? 0.1 : 0.5 }, `+=${i ? 0.4 : 0.6}`).add(() => !instant && audio.sfx('reveal'), '<')
      })
    }
    if (reached(1)) tl.fromTo(q('.js-select'), { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.5 })
    if (reached(2)) tl.fromTo(q('.js-later'), { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.5 })
  })
  const choose = (id: string) => {
    setSel(id)
    addSeen('resistanceSeen', id)
    audio.sfx('select')
    if (!prefersReducedMotion()) requestAnimationFrame(() => gsap.fromTo('.js-hfile > *', { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.35, stagger: 0.05 }))
  }
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Head11 kicker="La resistencia" title="Los héroes olvidados" color={WV_YELLOW} />
      <div className="absolute inset-x-[5cqw] top-[20cqh] grid grid-cols-4 gap-[1.2cqw]">
        {RESISTANCE.map((x, i) => {
          const on = sel === x.id
          return (
            <button key={x.id} type="button" disabled={step < 1} onClick={(e) => (choose(x.id), e.currentTarget.blur())} className={`js-slot js-slot-${i} invisible relative text-left transition-transform ${on ? '-translate-y-[1cqh]' : ''}`}>
              <Portrait p={x.who} dir={CAST_DIR} className="h-[30cqh] w-full" />
              <span className="absolute inset-x-0 -bottom-[0.6cqh] h-[0.6cqh]" style={{ background: on ? WV_YELLOW : st.resistanceSeen.includes(x.id) ? `${x.who.color}aa` : 'transparent' }} />
            </button>
          )
        })}
      </div>
      <div className="js-select invisible absolute inset-x-[5cqw] top-[56cqh]">
        {h ? (
          <div className="js-hfile grid grid-cols-4 gap-[1cqw]">
            {[
              ['Identidad', h.identity],
              ['Poderes', h.powers],
              ['Procedencia', h.origin],
              ['En la historia', h.role],
            ].map(([k, v]) => (
              <div key={k} className="border-t-[0.3cqw] bg-black/80 px-[1cqw] py-[1.1cqh]" style={{ borderColor: h.who.color }}>
                <p className="font-mono text-[0.62cqw] uppercase tracking-[0.18em] text-white/50">{k}</p>
                <p className="mt-[0.4cqh] font-body text-[0.98cqw] leading-snug text-white/90">{v}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center font-display text-[2cqw] uppercase text-white/80">Elige a un personaje</p>
        )}
        <div className="mt-[1cqh] flex items-center gap-[0.8cqw]">
          <Source kind="film" />
          <span className="font-mono text-[0.62cqw] uppercase tracking-[0.15em] text-white/50">Expedientes vistos: {st.resistanceSeen.length} / {RESISTANCE.length}</span>
        </div>
      </div>
      <DpNote className="js-later invisible absolute right-[6cqw] top-[80cqh] w-[32cqw]" tilt={2}>
        Gambito y el resto de mutantes, a fondo en el Capítulo 15. Yo ya estoy a fondo.
      </DpNote>
    </div>
  )
}
