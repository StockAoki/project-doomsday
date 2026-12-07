import { useRef } from 'react'
import { setAtmosphere } from '../../../engine/atmosphere'
import { audio } from '../../../engine/audio'
import { useStore } from '../../../lib/createStore'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { Narration, VideoSlot } from '../../acto-1/c06/kit06'
import { story } from '../../acto-1/c06/story'
import { useSteps } from '../../acto-1/c06/useSteps'
import { Interference } from '../c07/kit07'
import { MissMinutesSlot, Portrait, Source, TimeDoor, TvaEmblem, TvaOffice, TvaScreen, TvaStamp, TypeText } from '../../shared/tva/TvaKit'
import { LOKI_GREEN, TVA, TVA_PAL } from '../../shared/tva/tvaTheme'
import { CAST, fmtDate } from './data08'
import { HornedFigure, Minuteman, Person } from './kit08'

/* ═══════════════════════════════════════════════════════════════
   Escenas 1–2 del Capítulo 08: la anomalía de 2012 y la
   bienvenida a la TVA.
   ═══════════════════════════════════════════════════════════════ */

/* ───────────── Escena 1 · La anomalía de 2012 ───────────── */

export const GOBI_STEPS = 6

const MAIN_LIFE = [
  { y: '2013', t: 'Muere Frigga', d: 'The Dark World' },
  { y: '2017', t: 'Se reconcilia con Thor', d: 'Ragnarok' },
  { y: '2018', t: 'Muere a manos de Thanos', d: 'Infinity War' },
]

export function Gobi({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const seen = useStore(story).lokiBranchSeenAt
  useSteps(root, step, ({ tl, q, reached, reduced, instant }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: { primary: '#1a3a6a', secondary: '#060a14', accent: '#CFE0FF', glow: '#6ab4ff', base: '#03050a' }, intensity: 0.2 })
      tl.fromTo(q('.js-replay'), { autoAlpha: 0, scale: 0.96 }, { autoAlpha: 1, scale: 1, duration: 0.9 })
        .fromTo(q('.js-cube'), { x: 0 }, { x: 250, rotation: 180, duration: reduced ? 0.3 : 1.3, ease: 'power2.out', svgOrigin: '600 640' }, '+=0.4')
        .to(q('.js-cube'), { autoAlpha: 0, duration: 0.15 })
        .fromTo(q('.js-flash'), { autoAlpha: 0, attr: { r: 20 } }, { autoAlpha: 0.9, attr: { r: 85 }, duration: 0.4 })
        .to(q('.js-ny-loki, .js-flash'), { autoAlpha: 0, duration: 0.4 })
    }
    if (reached(1)) {
      tl.to(q('.js-replay'), { autoAlpha: 0, duration: 0.6 })
        .add(() => setAtmosphere({ palette: TVA_PAL.desert, mode: 'embers', intensity: 0.25 }))
        .fromTo(q('.js-desert'), { autoAlpha: 0 }, { autoAlpha: 1, duration: reduced ? 0.3 : 1.4 })
        .fromTo(q('.js-land'), { autoAlpha: 0, attr: { r: 16 } }, { autoAlpha: 1, attr: { r: 130 }, duration: 0.5 })
        .to(q('.js-land'), { autoAlpha: 0, duration: 0.6 })
        .fromTo(q('.js-g-loki'), { autoAlpha: 0, y: -20 }, { autoAlpha: 1, y: 0, duration: 0.5 }, '<')
        .fromTo(q('.js-locals'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8 })
    }
    if (reached(2)) {
      tl.add(() => !instant && audio.sfx('alarm'))
        .fromTo(q('.js-mm'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5, stagger: 0.25 }, '+=1.1')
        .fromTo(q('.js-g-cube'), { autoAlpha: 1, x: 0 }, { x: -170, y: -10, duration: reduced ? 0.2 : 1, ease: 'power2.inOut' })
        .to(q('.js-g-cube'), { autoAlpha: 0, duration: 0.3 })
    }
    if (reached(3)) {
      tl.to(q('.js-desert-wrap'), { autoAlpha: 0.12, duration: 0.8 })
        .add(() => setAtmosphere({ palette: TVA_PAL.office, mode: 'tva', intensity: 0.3 }))
        .fromTo(q('.js-tree'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6 })
        .fromTo(q('.js-trunk'), { strokeDashoffset: 600 }, { strokeDashoffset: 0, duration: reduced ? 0.2 : 1.2 })
        .fromTo(q('.js-main-path'), { strokeDashoffset: 900 }, { strokeDashoffset: 0, duration: reduced ? 0.2 : 1.4 })
        .fromTo(q('.js-var-path'), { strokeDashoffset: 700 }, { strokeDashoffset: 0, duration: reduced ? 0.2 : 1.4 }, '<0.3')
        .fromTo(q('.js-node'), { autoAlpha: 0, scale: 0.4 }, { autoAlpha: 1, scale: 1, duration: 0.4, stagger: 0.12, transformOrigin: 'center', smoothOrigin: false }, '-=0.8')
    }
    if (reached(4)) tl.fromTo(q('.js-file'), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.25 })
    if (reached(5)) tl.fromTo(q('.js-key'), { autoAlpha: 0, scale: 1.1 }, { autoAlpha: 1, scale: 1, duration: 0.7 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Interference k={step >= 3 ? 'cmp' : step >= 1 ? 'gobi' : 'ny'} color={step >= 1 ? TVA.orange : '#6ab4ff'} />
      {/* Repetición: Nueva York, 2012 */}
      <TvaScreen className="js-replay invisible absolute left-[18cqw] top-[10cqh] h-[62cqh] w-[64cqw]" label="Repetición · Capítulo 06" tone="#6ab4ff">
        <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
          <rect width="1600" height="900" fill="#141a26" />
          {[120, 260, 400, 1100, 1260, 1420].map((x, i) => (
            <rect key={x} x={x} y={360 + (i % 3) * 50} width="110" height="540" fill="#1c2230" />
          ))}
          <path d="M740 900 L760 300 L800 240 L840 300 L860 900 Z" fill="#232a38" />
          <path d="M0 700 L1600 700 L1600 900 L0 900 Z" fill="#10141c" />
          <rect className="js-cube" x="585" y="625" width="30" height="30" fill="#6ab4ff" style={{ filter: 'drop-shadow(0 0 10px #6ab4ff)' }} />
          <g className="js-ny-loki">
            <HornedFigure x={866} y={700} s={0.8} fill="#1a3a22" />
          </g>
          <circle className="js-flash" cx="866" cy="640" r="60" fill="#6ab4ff" opacity="0" />
        </svg>
        <p className="absolute left-[1.4cqw] top-[1.4cqh] font-mono text-[0.75cqw] uppercase tracking-[0.2em] text-[#CFE0FF]/80">● Nueva York · 2012 · Torre Stark</p>
        <p className="absolute bottom-[1.4cqh] right-[1.4cqw] font-mono text-[0.65cqw] uppercase tracking-[0.2em] text-[#CFE0FF]/60">{seen ? `En tu expediente desde el ${fmtDate(seen)}` : 'Avengers: Endgame'}</p>
      </TvaScreen>

      {/* Desierto de Gobi */}
      <div className="js-desert-wrap absolute inset-0">
        <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="js-desert invisible absolute inset-0 h-full w-full" aria-hidden>
          <defs>
            <linearGradient id="gobi-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#3a5a7a" />
              <stop offset="0.7" stopColor="#d9a76a" />
            </linearGradient>
          </defs>
          <rect width="1600" height="900" fill="url(#gobi-sky)" />
          <circle cx="1240" cy="220" r="60" fill="#FFE2B0" opacity="0.85" />
          <path d="M0 600 Q300 540 620 590 T1200 570 T1600 600 L1600 900 L0 900 Z" fill="#b8844a" />
          <path d="M0 680 Q400 620 800 680 T1600 660 L1600 900 L0 900 Z" fill="#9a6a34" />
          <path d="M0 780 Q500 730 1000 790 T1600 770 L1600 900 L0 900 Z" fill="#7a5226" />
          <circle className="js-land" cx="800" cy="640" r="80" fill="#6ab4ff" opacity="0" />
          <g className="js-g-loki">
            <HornedFigure x={800} y={700} s={0.9} fill="#1c2a1a" />
            <rect className="js-g-cube" x="822" y="606" width="24" height="24" fill="#6ab4ff" style={{ filter: 'drop-shadow(0 0 8px #6ab4ff)' }} />
          </g>
          <g className="js-locals">
            <Person x={330} y={720} s={0.75} fill="#3a2a1a" />
            <Person x={390} y={724} s={0.65} fill="#3a2a1a" />
          </g>
          {[560, 1040, 1180].map((x, i) => (
            <g key={x} className="js-mm">
              <Minuteman x={x} y={710 + (i % 2) * 8} s={0.85} />
            </g>
          ))}
        </svg>
        <TimeDoor open={step >= 2} className="pointer-events-none absolute left-[31.2cqw] top-[56cqh] h-[24cqh] w-[4.4cqw] -translate-x-1/2 mix-blend-screen" />
        <TimeDoor open={step >= 2} delay={0.25} className="pointer-events-none absolute left-[61.2cqw] top-[56cqh] h-[24cqh] w-[4.4cqw] -translate-x-1/2 mix-blend-screen" />
        <TimeDoor open={step >= 2} delay={0.5} className="pointer-events-none absolute left-[70cqw] top-[56cqh] h-[24cqh] w-[4.4cqw] -translate-x-1/2 mix-blend-screen" />
        <p className="absolute right-[5cqw] top-[8cqh] font-mono text-[0.8cqw] uppercase tracking-[0.3em] text-white/70">{step >= 1 ? 'Desierto de Gobi · Mongolia · 2012' : ''}</p>
      </div>

      {/* Comparación de los dos Loki */}
      <div className="js-tree invisible absolute inset-x-[5cqw] top-[7cqh]">
        <p className="font-mono text-[0.8cqw] uppercase tracking-[0.3em] text-[#FFB43A]">Expediente TVA · comparación de variantes</p>
        <h2 className="mt-[0.5cqh] font-display text-[2.6cqw] uppercase leading-none text-[#FFF1DA]">Mismo origen, dos historias</h2>
        <svg viewBox="0 0 1500 300" className="mt-[1.4cqh] h-[30cqh] w-full" aria-hidden>
          <path className="js-trunk" d="M40 150 L500 150" stroke="#E9D6AE" strokeWidth="6" strokeDasharray="600" fill="none" />
          <path className="js-main-path" d="M500 150 Q690 150 800 90 L1460 90" stroke="#3FA05A" strokeWidth="6" strokeDasharray="900" fill="none" />
          <path className="js-var-path" d="M500 150 Q690 150 800 220 L1460 220" stroke={TVA.orange} strokeWidth="6" strokeDasharray="700" fill="none" style={{ filter: `drop-shadow(0 0 8px ${TVA.orange})` }} />
          {[
            [80, 150, '2011', 'Thor'],
            [280, 150, '2012', 'Invade Nueva York'],
            [500, 150, '2012', 'Atraco temporal'],
          ].map(([x, y, a, b]) => (
            <g key={String(x)} className="js-node">
              <circle cx={x} cy={y} r="11" fill="#120a04" stroke="#E9D6AE" strokeWidth="3" />
              <text x={x} y={Number(y) + 40} textAnchor="middle" fill="#E9D6AE" fontSize="18" className="font-mono">
                {a}
              </text>
              <text x={x} y={Number(y) + 62} textAnchor="middle" fill="#E9D6AE" fillOpacity="0.7" fontSize="15" className="font-mono">
                {b}
              </text>
            </g>
          ))}
          {MAIN_LIFE.map((e, i) => (
            <g key={e.y} className="js-node">
              <circle cx={920 + i * 230} cy="90" r="10" fill="#120a04" stroke="#3FA05A" strokeWidth="3" />
              <text x={920 + i * 230} y="62" textAnchor="middle" fill="#9BE38A" fontSize="17" className="font-mono">
                {e.y}
              </text>
              <text x={920 + i * 230} y="128" textAnchor="middle" fill="#9BE38A" fillOpacity="0.85" fontSize="15" className="font-mono">
                {e.t}
              </text>
            </g>
          ))}
          <g className="js-node">
            <circle cx="900" cy="220" r="12" fill={TVA.orange} />
            <text x="900" y="262" textAnchor="middle" fill={TVA.glow} fontSize="17" className="font-mono">
              Escapa con el Teseracto
            </text>
          </g>
          <g className="js-node">
            <circle cx="1220" cy="220" r="12" fill="none" stroke={TVA.orange} strokeWidth="3" />
            <text x="1220" y="262" textAnchor="middle" fill={TVA.glow} fontSize="17" className="font-mono">
              Desierto de Gobi → TVA
            </text>
          </g>
        </svg>
      </div>
      <div className="absolute inset-x-[5cqw] top-[56cqh] grid grid-cols-2 gap-[2cqw]">
        {[
          { p: CAST.lokiMain, k: 'Loki del universo principal', color: '#3FA05A', lines: ['Es el Loki que acompañamos durante todo el Acto I.', 'Vivió la muerte de Frigga, la reconciliación con Thor y Ragnarok.', 'Murió a manos de Thanos en Infinity War.'] },
          { p: CAST.loki, k: 'Variante de Loki de 2012', color: TVA.orange, lines: ['Comparte toda la historia anterior a 2012.', 'Escapa con el Teseracto: el otro Loki nunca lo hizo.', 'Por eso no ha vivido nada de lo que vino después.'] },
        ].map((x) => (
          <div key={x.k} className="js-file invisible flex gap-[1.2cqw] border-l-[0.3cqw] bg-black/70 px-[1.2cqw] py-[1.4cqh]" style={{ borderColor: x.color }}>
            <Portrait p={x.p} className="h-[18cqh] w-[9cqw] shrink-0" label={false} />
            <div>
              <p className="font-mono text-[0.7cqw] uppercase tracking-[0.25em]" style={{ color: x.color }}>
                Ficha de identidad
              </p>
              <p className="mt-[0.4cqh] font-display text-[1.6cqw] uppercase leading-none text-white">{x.k}</p>
              <ul className="mt-[1cqh] space-y-[0.5cqh]">
                {x.lines.map((l) => (
                  <li key={l} className="font-body text-[1cqw] leading-snug text-white/85">
                    · {l}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
      <div className="js-key invisible absolute inset-x-[18cqw] top-[85cqh] -translate-y-full border border-[#FFB43A]/60 bg-[#1a0f04]/95 px-[1.4cqw] py-[1cqh] text-center">
        <p className="font-body text-[1.15cqw] text-white/90">
          No es el mismo que murió en Infinity War: es una <b className="text-[#FFB43A]">variante</b>. Hasta 2012 son idénticos; a partir de ahí, cada uno tiene su propia historia.
        </p>
      </div>
      {step < 3 && (
        <Narration
          color={step >= 1 ? TVA.orange : '#6ab4ff'}
          step={step}
          lines={[
            { k: 'Recuerda · Capítulo 06', t: 'La fuga de 2012', d: 'Durante el atraco temporal de Endgame, el Teseracto cae a los pies del Loki de 2012. Lo coge… y desaparece.' },
            { k: 'Desierto de Gobi', t: 'Un aterrizaje inesperado', d: 'El Teseracto lo lleva al desierto de Gobi, en Mongolia. Loki se presenta ante los habitantes con su famosa frase sobre su «glorioso propósito».' },
            { k: 'Puertas naranjas', t: 'Llega la TVA', d: 'Se abren puertas temporales y aparecen agentes armados. Le quitan el Teseracto y se lo llevan arrestado por «crímenes contra la Sagrada Línea Temporal».' },
          ]}
        />
      )}
    </div>
  )
}

/* ───────────── Escena 2 · Bienvenida a la TVA ───────────── */

const ORIENTATION = [
  { k: '01 · Origen', t: 'La guerra multiversal', d: 'Hace mucho tiempo existió una enorme guerra entre muchas líneas temporales que casi lo destruye todo.' },
  { k: '02 · Los Guardianes', t: 'Los Guardianes del Tiempo', d: 'Tres seres llamados Guardianes del Tiempo habrían puesto fin a la guerra y organizado las realidades en una sola línea.' },
  { k: '03 · La misión', t: 'La Sagrada Línea Temporal', d: 'La TVA existe para proteger esa línea y que la historia siga el curso "correcto".' },
  { k: '04 · La amenaza', t: 'Las desviaciones', d: 'Quien se sale del camino es una "variante". Sus desviaciones se consideran amenazas: hay que detenerlas antes de que provoquen otra guerra.' },
]
export const TVA_STEPS = ORIENTATION.length + 3

function OrientationArt({ i }: { i: number }) {
  return (
    <svg viewBox="0 0 400 220" className="h-full w-full" aria-hidden>
      {i === 0 &&
        [60, 140, 220, 300, 360].map((x, k) => (
          <g key={x}>
            <circle cx={x} cy={110 + ((k % 2) * 2 - 1) * 40} r="22" fill={TVA.amber} fillOpacity="0.25" stroke={TVA.amber} strokeWidth="2" />
            {k < 4 && <path d={`M${x + 22} ${110 + ((k % 2) * 2 - 1) * 40} L${[140, 220, 300, 360][k] - 22} ${110 + (((k + 1) % 2) * 2 - 1) * 40}`} stroke={TVA.red} strokeWidth="3" strokeDasharray="6 5" />}
          </g>
        ))}
      {i === 1 &&
        [110, 200, 290].map((x) => (
          <g key={x}>
            <rect x={x - 34} y="150" width="68" height="40" fill="#3a2412" stroke={TVA.amber} strokeWidth="2" />
            <path d={`M${x - 24} 150 L${x - 18} 70 Q${x} 50 ${x + 18} 70 L${x + 24} 150 Z`} fill={TVA.amber} fillOpacity="0.3" stroke={TVA.amber} strokeWidth="2" />
            <circle cx={x} cy="56" r="14" fill={TVA.amber} fillOpacity="0.3" stroke={TVA.amber} strokeWidth="2" />
          </g>
        ))}
      {i === 2 && (
        <g>
          {[0, 1, 2].map((k) => (
            <path key={k} d={`M10 ${110 + k * 3} C 100 ${90 - k * 6}, 200 ${130 + k * 6}, 390 ${110 - k * 3}`} fill="none" stroke={TVA.amber} strokeWidth={k === 1 ? 4 : 2} strokeOpacity={k === 1 ? 1 : 0.5} />
          ))}
          <text x="200" y="190" textAnchor="middle" fill={TVA.glow} fontSize="14" className="font-mono" letterSpacing="3">
            SAGRADA LÍNEA TEMPORAL
          </text>
        </g>
      )}
      {i === 3 && (
        <g>
          <path d="M10 110 L390 110" stroke={TVA.amber} strokeWidth="4" />
          <path d="M170 110 Q230 110 270 50 L330 30" fill="none" stroke={TVA.red} strokeWidth="4" />
          <path d="M300 20 L340 60 M340 20 L300 60" stroke={TVA.red} strokeWidth="6" />
          <text x="200" y="170" textAnchor="middle" fill={TVA.red} fontSize="14" className="font-mono" letterSpacing="3">
            VARIANTE = AMENAZA
          </text>
        </g>
      )}
    </svg>
  )
}

export function WelcomeTva({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const card = Math.min(Math.max(step - 2, 0), ORIENTATION.length - 1)
  const o = ORIENTATION[card]
  const truth = step >= ORIENTATION.length + 2
  useSteps(root, step, ({ tl, q, reached, reduced, instant }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: TVA_PAL.office, mode: 'tva', intensity: 0.08 })
      tl.add(() => !instant && audio.sfx('boot')).fromTo(q('.js-term'), { autoAlpha: 0, scaleY: 0.02 }, { autoAlpha: 1, scaleY: 1, duration: reduced ? 0.2 : 0.6, ease: 'power3.out' })
    }
    if (reached(1)) {
      tl.to(q('.js-term'), { autoAlpha: 0, scale: 0.9, duration: 0.6 })
        .add(() => setAtmosphere({ palette: TVA_PAL.office, mode: 'tva', intensity: 0.35 }))
        .fromTo(q('.js-office'), { autoAlpha: 0, scale: 1.06 }, { autoAlpha: 1, scale: 1, duration: reduced ? 0.3 : 1.6 })
        .fromTo(q('.js-intro > *'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.15 }, '-=0.8')
        .fromTo(q('.js-intro-em'), { autoAlpha: 0, rotation: -30 }, { autoAlpha: 0.8, rotation: 0, duration: 1.2 }, '<')
    }
    if (reached(2)) {
      tl.to(q('.js-intro, .js-intro-em'), { autoAlpha: 0, duration: 0.5 })
        .to(q('.js-office'), { autoAlpha: 0.25, duration: 0.5 }, '<')
        .fromTo(q('.js-orient'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.7 })
        .fromTo(q('.js-mm-slot'), { autoAlpha: 0, x: -30 }, { autoAlpha: 1, x: 0, duration: 0.7 }, '<')
    }
    for (let i = 3; i < ORIENTATION.length + 2; i++) if (reached(i)) tl.fromTo(q('.js-card'), { autoAlpha: 0, x: 20 }, { autoAlpha: 1, x: 0, duration: 0.5 })
    if (reached(ORIENTATION.length + 2)) {
      tl.add(() => {
        if (!instant) audio.sfx('scan')
        setAtmosphere({ palette: TVA_PAL.alert })
      })
        .fromTo(q('.js-crt'), { x: -8 }, { x: 0, duration: 0.4, ease: 'steps(5)' })
        .fromTo(q('.js-hidden'), { autoAlpha: 0, scale: 1.3 }, { autoAlpha: 1, scale: 1, duration: 0.5, ease: 'back.out(2)' })
        .fromTo(q('.js-truth'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.7 })
    }
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Interference k={step >= ORIENTATION.length + 2 ? 'truth' : step >= 1 ? 'tva' : 'boot'} color={TVA.orange} />
      {/* Terminal personal de Fio */}
      <TvaScreen className="js-term invisible absolute left-[22cqw] top-[12cqh] h-[62cqh] w-[56cqw]" label="Terminal 08 · Departamento de Variaciones Temporales">
        <div className="absolute inset-[3cqw] font-mono uppercase text-[#FFD48A]">
          <p className="text-[0.85cqw] tracking-[0.2em] text-[#FFB43A]/70">
            <TypeText text="> Conectando con la Autoridad de Variación Temporal…" speed={50} delay={0.8} k={step >= 0 ? 'on' : 'off'} />
          </p>
          <div className="mt-[4cqh] flex items-center gap-[2cqw]">
            <TvaEmblem className="size-[9cqw] shrink-0" />
            <div className="space-y-[1.6cqh]">
              <p className="text-[0.9cqw] tracking-[0.3em] text-[#FFB43A]/70">
                <TypeText text="Agente" delay={2} />
              </p>
              <p className="font-display text-[5cqw] leading-none tracking-[0.1em] text-[#FFF1DA]" style={{ textShadow: '0 0 2cqw #FF8A00' }}>
                <TypeText text="FIO" delay={2.4} speed={8} />
              </p>
              <p className="border border-[#9BE38A]/60 px-[0.8cqw] py-[0.4cqh] text-[1.1cqw] tracking-[0.3em] text-[#9BE38A]">
                <TypeText text="Acceso autorizado" delay={3.2} caret />
              </p>
            </div>
          </div>
          <p className="mt-[4cqh] text-[1cqw] tracking-[0.25em]">
            <TypeText text="Departamento de Variaciones Temporales" delay={4.4} />
          </p>
          <p className="mt-[1cqh] text-[0.7cqw] tracking-[0.25em] text-[#FFB43A]/55">
            <TypeText text="Credencial F-1O · nivel de acceso: multiversal (en formación)" delay={5.6} speed={70} />
          </p>
        </div>
      </TvaScreen>

      <TvaOffice className="js-office invisible absolute inset-0 h-full w-full" />
      <div className="js-intro absolute left-[6cqw] top-[16cqh] w-[52cqw]">
        <p className="invisible font-mono text-[0.85cqw] uppercase tracking-[0.35em] text-[#FFB43A]">Bienvenida, agente</p>
        <h2 className="invisible mt-[1cqh] font-display text-[4.4cqw] uppercase leading-[0.95] text-[#FFF1DA]" style={{ textShadow: '0 0 2cqw #FF8A0066' }}>
          Autoridad de
          <br />
          Variación Temporal
        </h2>
        <p className="invisible mt-[2cqh] font-body text-[1.25cqw] font-light leading-snug text-white/85">Una organización que existe fuera del tiempo y vigila que la historia siga el camino que considera correcto.</p>
        <div className="invisible mt-[3cqh] grid grid-cols-2 gap-[1cqw]">
          {[
            ['Fuera del tiempo', 'Su sede no está en ningún momento de la historia.'],
            ['Cazadores y Minutemen', 'Agentes que capturan variantes, como Hunter B-15.'],
            ['Analistas', 'Investigan casos difíciles, como Mobius.'],
            ['Jueces', 'Deciden qué ocurre con cada variante, como Ravonna Renslayer.'],
          ].map(([a, b]) => (
            <div key={a} className="border-l-[0.2cqw] border-[#FFB43A] bg-black/55 px-[0.9cqw] py-[1cqh]">
              <p className="font-mono text-[0.8cqw] uppercase tracking-[0.2em] text-[#FFD48A]">{a}</p>
              <p className="mt-[0.4cqh] font-body text-[0.95cqw] text-white/75">{b}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="js-intro-em invisible pointer-events-none absolute right-[10cqw] top-[22cqh] size-[22cqw] opacity-80">
        <TvaEmblem className="size-full" />
      </div>

      {/* Vídeo de orientación con Miss Minutes */}
      <div className="js-orient invisible absolute inset-0">
        <div className="js-mm-slot absolute left-[5cqw] top-[16cqh] w-[22cqw]">
          <MissMinutesSlot className="h-[34cqh] w-full" />
          <p className="mt-[1.4cqh] font-display text-[1.8cqw] uppercase leading-none text-[#FFF1DA]">Miss Minutes</p>
          <p className="mt-[0.6cqh] font-body text-[1cqw] leading-snug text-white/75">La mascota animada de la TVA: un reloj con forma de dibujo animado que presenta el vídeo de orientación a las variantes detenidas.</p>
        </div>
        <TvaScreen className="js-crt absolute right-[5cqw] top-[12cqh] h-[62cqh] w-[60cqw]" label="Vídeo de orientación · TVA">
          <div className="absolute inset-[2.4cqw]">
            <div className="flex items-center justify-between">
              <Source kind="official" />
              <span className="font-mono text-[0.7cqw] uppercase tracking-[0.2em] text-[#FFB43A]/60">
                {card + 1} / {ORIENTATION.length}
              </span>
            </div>
            <div key={card} className="js-card mt-[2cqh] grid grid-cols-[1fr_1.1fr] items-center gap-[2cqw]">
              <div className="h-[26cqh]">
                <OrientationArt i={card} />
              </div>
              <div>
                <p className="font-mono text-[0.75cqw] uppercase tracking-[0.25em] text-[#FFB43A]">{o.k}</p>
                <p className="mt-[0.6cqh] font-display text-[2.2cqw] uppercase leading-none text-[#FFF1DA]">{o.t}</p>
                <p className="mt-[1.4cqh] font-body text-[1.15cqw] leading-snug text-white/85">{o.d}</p>
              </div>
            </div>
            <div className="mt-[3cqh] flex gap-[0.4cqw]">
              {ORIENTATION.map((x, k) => (
                <span key={x.k} className="h-[0.5cqh] flex-1" style={{ background: k <= card ? TVA.amber : 'rgb(255 180 58 / 0.15)' }} />
              ))}
            </div>
          </div>
          <div className="js-hidden invisible absolute bottom-[6cqh] right-[4cqw]">
            <TvaStamp rotate={-10} className="text-[2.2cqw]">
              Versión incompleta
            </TvaStamp>
          </div>
        </TvaScreen>
        <div className="js-truth invisible absolute bottom-[11cqh] right-[5cqw] w-[60cqw] border-l-[0.3cqw] border-[#E5482E] bg-black/80 px-[1.4cqw] py-[1.2cqh]">
          <p className="font-mono text-[0.75cqw] uppercase tracking-[0.25em] text-[#FFB49A]">Nota de la presentación</p>
          <p className="mt-[0.5cqh] font-body text-[1.1cqw] leading-snug text-white/90">Esta es la explicación institucional de la TVA. Oculta parte de la verdad: a lo largo del capítulo descubriremos qué no cuenta.</p>
        </div>
        {!truth && <VideoSlot src="videos/acto-2/c08/orientacion-miss-minutes.mp4" label="Ver el vídeo de orientación" />}
      </div>
      <p className="pointer-events-none absolute right-[5cqw] top-[6cqh] font-mono text-[0.65cqw] uppercase tracking-[0.3em]" style={{ color: LOKI_GREEN }}>
        {step >= 2 ? 'Variante: Loki Laufeyson · en proceso de admisión' : ''}
      </p>
    </div>
  )
}
