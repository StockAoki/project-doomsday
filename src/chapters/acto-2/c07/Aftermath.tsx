import { gsap } from 'gsap'
import { useRef, useState } from 'react'
import { audio } from '../../../engine/audio'
import type { SceneComponentProps } from '../../../types/presentation'
import { AvengersMark, Dossier, Frame, type Fact } from '../../acto-1/c04/kit04'
import { Narration } from '../../acto-1/c06/kit06'
import { useSteps } from '../../acto-1/c06/useSteps'
import { saveRef } from './data07'
import { Face, Head, Interference, Tag } from './kit07'
import { AMBER } from './theme07'

/* ═══════════════════════════════════════════════════════════════
   Escenas 1–3 del Capítulo 07: el Blip, el legado vacío y
   Peter Parker tras la muerte de Tony.
   ═══════════════════════════════════════════════════════════════ */

/* ───────────── Escena 1 · Un mundo que cambió ───────────── */

export const BLIP_STEPS = 5

const CONSEQUENCES = [
  { t: 'Vuelven 5 años después', d: 'Para ellos fue un instante.' },
  { t: 'Familias que cambiaron', d: 'Hijos mayores, parejas que rehicieron su vida.' },
  { t: 'Crisis económica', d: 'Empleos y negocios que ya no existen.' },
  { t: 'Desplazados', d: 'Millones de personas sin un lugar al que volver.' },
  { t: 'Vivienda y recursos', d: 'Sus casas ya eran de otros.' },
  { t: 'Sin los Avengers originales', d: 'Los héroes que lo arreglaban todo ya no están.' },
]

const YEARS = [2018, 2019, 2020, 2021, 2022, 2023]
const STAYED = ['Su hermana desaparece', 'Aprende a vivir sin ella', 'Termina el instituto', 'Empieza la universidad', 'Se muda de ciudad', 'Su hermana vuelve… y ahora él es mayor']

function BlipSim() {
  const [y, setY] = useState(0)
  const play = () => {
    audio.sfx('whoosh')
    const o = { v: 0 }
    gsap.to(o, { v: 5, duration: 5, ease: 'none', onUpdate: () => setY(Math.round(o.v)) })
  }
  const gone = y > 0 && y < 5
  return (
    <Frame color={AMBER} title="Dos líneas temporales · simulación" hint="Mismo punto de partida: 16 años">
      <div className="absolute inset-x-[2cqw] top-[7cqh]">
        <div className="flex items-center justify-between">
          <Tag kind="sim" />
          <span className="font-display text-[2.4cqw] leading-none text-white">{YEARS[y]}</span>
        </div>
        {[
          { who: 'Quien desapareció', color: '#E0B44A', age: y === 0 ? 16 : y === 5 ? 16 : null },
          { who: 'Quien se quedó', color: '#7FB3FF', age: 16 + y },
        ].map((row, r) => (
          <div key={row.who} className="mt-[3cqh]">
            <div className="flex items-baseline justify-between">
              <span className="font-hud text-[0.8cqw] font-bold uppercase tracking-[0.3em]" style={{ color: row.color }}>
                {row.who}
              </span>
              <span className="font-hud text-[0.85cqw] font-bold text-white/80">{row.age === null ? '— no existe —' : `${row.age} años`}</span>
            </div>
            <div className="relative mt-[1.2cqh] h-[3cqh]">
              <div className="absolute inset-x-0 top-1/2 h-[0.3cqh] -translate-y-1/2" style={{ background: r === 0 ? `linear-gradient(90deg, ${row.color} 0 4%, transparent 4% 96%, ${row.color} 96%)` : row.color, opacity: 0.6 }} />
              {r === 0 && <div className="absolute left-[4%] right-[4%] top-1/2 h-0 -translate-y-1/2 border-t-[0.2cqh] border-dashed border-white/25" />}
              {YEARS.map((yr, i) => (
                <span key={yr} className="absolute top-1/2 size-[1.2cqw] -translate-x-1/2 -translate-y-1/2 rounded-full border-2" style={{ left: `${4 + i * 18.4}%`, borderColor: row.color, background: i <= y && (r === 1 || i === 0 || i === 5) ? row.color : '#000' }} />
              ))}
            </div>
            <p className="mt-[0.8cqh] min-h-[3cqh] font-body text-[1.05cqw] text-white/85">
              {r === 0 ? (y === 0 ? 'Desaparece con el chasquido.' : gone ? 'No vive estos años. Para ella no pasa el tiempo.' : 'Vuelve: para ella no ha pasado ni un segundo. Su habitación ya es de otra persona.') : STAYED[y]}
            </p>
          </div>
        ))}
      </div>
      <div className="absolute inset-x-[2cqw] bottom-[2.4cqh] flex items-center gap-[1cqw]">
        <span className="font-hud text-[0.7cqw] font-bold uppercase tracking-[0.3em] text-white/50">Año</span>
        <input
          type="range"
          min={0}
          max={5}
          value={y}
          onChange={(e) => setY(Number(e.target.value))}
          onPointerUp={(e) => e.currentTarget.blur()}
          className="flex-1 accent-[#FFB43A]"
          aria-label="Año"
        />
        <button type="button" onClick={(e) => (play(), e.currentTarget.blur())} className="border border-[#FFB43A]/60 px-[0.8cqw] py-[0.4cqh] font-hud text-[0.75cqw] font-bold uppercase tracking-[0.25em] text-[#FFB43A] hover:bg-[#FFB43A]/10">
          ▶ Reproducir
        </button>
      </div>
    </Frame>
  )
}

export function WorldChanged({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useSteps(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) tl.fromTo(q('.js-dot'), { autoAlpha: 0, x: () => gsap.utils.random(-300, 300), y: () => gsap.utils.random(-200, 200) }, { autoAlpha: 1, x: 0, y: 0, duration: reduced ? 0.4 : 2.2, stagger: 0.01, ease: 'power3.out' }).fromTo(q('.js-recap'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.2 }, '-=1')
    if (reached(1)) tl.to(q('.js-recap'), { autoAlpha: 0, duration: 0.4 }).to(q('.js-ring'), { autoAlpha: 0.15, scale: 0.8, duration: 0.8 }, '<').fromTo(q('.js-cons'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.15 }, '<0.2')
    if (reached(2)) tl.to(q('.js-cons'), { autoAlpha: 0.25, duration: 0.6 }).fromTo(q('.js-blip'), { autoAlpha: 0, letterSpacing: '0.8em' }, { autoAlpha: 1, letterSpacing: '0.12em', duration: 1.4 })
    if (reached(3)) tl.to(q('.js-cons, .js-blip, .js-ring'), { autoAlpha: 0, duration: 0.6 }).fromTo(q('.js-sim'), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.8 })
    if (reached(4)) tl.to(q('.js-sim'), { autoAlpha: 0, duration: 0.5 }).fromTo(q('.js-vs > *'), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.25 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Interference />
      <Head kicker="Acto II · 2023" title="Un mundo que cambió" />
      <div className="js-ring absolute left-1/2 top-[44%] size-[30cqw] -translate-x-1/2 -translate-y-1/2">
        {Array.from({ length: 90 }, (_, i) => {
          const a = (i / 90) * Math.PI * 2
          const r = 40 + (i % 5) * 2
          return <span key={i} className="js-dot invisible absolute size-[0.35cqw] rounded-full bg-[#FFB43A]" style={{ left: `${50 + Math.cos(a) * r}%`, top: `${50 + Math.sin(a) * r}%`, opacity: 0.4 + (i % 4) * 0.15 }} />
        })}
        <p className="js-recap invisible absolute inset-0 grid place-items-center px-[3cqw] text-center font-body text-[1.4cqw] font-light leading-snug text-white/90">Hulk chasqueó los dedos. La mitad del universo volvió.</p>
      </div>
      <div className="absolute inset-x-[5cqw] top-[22cqh] grid grid-cols-3 gap-x-[2cqw] gap-y-[3cqh]">
        {CONSEQUENCES.map((c, i) => (
          <div key={c.t} className="js-cons invisible border-l-[0.25cqw] bg-black/55 px-[1.2cqw] py-[1.4cqh]" style={{ borderColor: i === 5 ? '#FF5A5F' : AMBER }}>
            <p className="font-display text-[1.5cqw] uppercase leading-none text-white">{c.t}</p>
            <p className="mt-[0.8cqh] font-body text-[1.05cqw] text-white/70">{c.d}</p>
          </div>
        ))}
      </div>
      <div className="js-blip invisible pointer-events-none absolute inset-x-0 top-[66cqh] text-center">
        <p className="font-display text-[6cqw] uppercase leading-none text-[#FFB43A]" style={{ textShadow: '0 0 2cqw #FF8A00' }}>
          El Blip
        </p>
        <p className="mt-[1cqh] font-body text-[1.2cqw] text-white/75">Así llama el mundo a esos cinco años… y al regreso de los desaparecidos.</p>
      </div>
      <div className="js-sim invisible absolute bottom-[12cqh] left-[22cqw] right-[22cqw] top-[20cqh]">
        <BlipSim />
      </div>
      <div className="js-vs absolute inset-x-[10cqw] top-[24cqh] grid grid-cols-2 gap-[3cqw]">
        {[
          { k: 'Chasquido de Thanos · 2018', c: '#9B5CFF', l: ['La mitad de los seres vivos se convierte en polvo', 'Al azar, en todo el universo', 'Desaparecen durante cinco años'] },
          { k: 'Chasquido de Hulk · 2023', c: '#7CFF4F', l: ['Vuelven todos los que se desintegraron', 'Reaparecen donde estaban, en el mismo instante', 'Para ellos no ha pasado el tiempo'] },
        ].map((col) => (
          <div key={col.k} className="invisible border-t-[0.3cqh] bg-black/60 px-[1.6cqw] py-[2cqh]" style={{ borderColor: col.c }}>
            <p className="font-hud text-[0.85cqw] font-bold uppercase tracking-[0.35em]" style={{ color: col.c }}>
              {col.k}
            </p>
            <ul className="mt-[1.6cqh] space-y-[1.2cqh]">
              {col.l.map((x) => (
                <li key={x} className="font-body text-[1.25cqw] leading-snug text-white/85">
                  · {x}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ───────────── Escena 2 · ¿Quién protegerá ahora al mundo? ───────────── */

export const WHO_STEPS = 3

const ORIGINALS = [
  { id: 'tony', status: 'Fallecido', gone: true },
  { id: 'natasha', status: 'Fallecida', gone: true },
  { id: 'steve', status: 'Retirado', gone: true },
  { id: 'thor', status: 'Fuera de la Tierra', gone: true },
  { id: 'bruce', status: 'Superviviente', gone: false },
  { id: 'clint', status: 'Con su familia', gone: false },
]

export function WhoProtects({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useSteps(root, step, ({ tl, q, reached }) => {
    if (reached(0)) tl.fromTo(q('.js-mark'), { autoAlpha: 0, scale: 0.8 }, { autoAlpha: 1, scale: 1, duration: 1.2 }).fromTo(q('.js-orig'), { autoAlpha: 0, scale: 0.7 }, { autoAlpha: 1, scale: 1, duration: 0.6, stagger: 0.15 }, '<0.4')
    if (reached(1)) tl.to(q('.js-orig[data-gone="1"] .js-face'), { autoAlpha: 0.12, duration: 1.4, stagger: 0.2 }).fromTo(q('.js-orig[data-gone="1"] .js-empty'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8 }, '<0.6').to(q('.js-mark'), { opacity: 0.35, duration: 1.4 }, '<')
    if (reached(2)) tl.fromTo(q('.js-q'), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 1.2 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Interference />
      <Head kicker="Archivo de los Avengers · después de Endgame" title="¿Quién protegerá el mundo?" />
      <div className="absolute left-1/2 top-[47%] size-[46cqh] -translate-x-1/2 -translate-y-1/2">
        <AvengersMark className="js-mark invisible absolute inset-[24%]" left="#FFB43A" right="#FFB43A" />
        {ORIGINALS.map((o, i) => {
          const a = -Math.PI / 2 + (i / 6) * Math.PI * 2
          return (
            <div key={o.id} data-gone={o.gone ? '1' : '0'} className="js-orig invisible absolute w-[8cqw] -translate-x-1/2 -translate-y-1/2" style={{ left: `${50 + Math.cos(a) * 62}%`, top: `${50 + Math.sin(a) * 44}%` }}>
              <div className="relative h-[13cqh]">
                <div className="js-face absolute inset-0">
                  <Face p={o.id} className="h-full w-full" />
                </div>
                <div className="js-empty invisible absolute inset-0 border-2 border-dashed border-white/30" />
              </div>
              <p className="mt-[0.6cqh] text-center font-hud text-[0.7cqw] font-bold uppercase tracking-[0.15em]" style={{ color: o.gone ? '#FF8A8A' : '#34D399' }}>
                {o.status}
              </p>
            </div>
          )
        })}
      </div>
      <p className="js-q invisible pointer-events-none absolute inset-x-0 bottom-[11cqh] text-center font-display text-[3.4cqw] uppercase text-white" style={{ textShadow: '0 0 2cqw #FF8A00' }}>
        ¿Quién continuará su legado?
      </p>
    </div>
  )
}

/* ───────────── Escena 3 · Peter Parker y el legado de Iron Man ───────────── */

const PETER_FACTS: Fact[] = [
  { tag: 'Duelo', text: 'Ocho meses después, Peter sigue afectado por la muerte de Tony.' },
  { tag: 'Presión', text: 'Todo el mundo pregunta quién será el próximo Iron Man.' },
  { tag: 'E.D.I.T.H.', text: 'Tony le deja unas gafas con acceso a E.D.I.T.H., su red de satélites y drones.' },
  { tag: 'Mysterio', text: 'Quentin Beck, antiguo empleado de Stark resentido, se gana su confianza… y Peter le entrega E.D.I.T.H.' },
  { tag: 'Ilusiones', text: 'Sus "monstruos" son hologramas proyectados por drones.' },
  { tag: 'Mentira', text: 'Dice venir de otra Tierra. El multiverso existe en Marvel, pero su historia era falsa.', highlight: true },
]
export const PETER_STEPS = PETER_FACTS.length + 2

export function PeterLegacy({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [tech, setTech] = useState(false)
  useSteps(root, step, ({ tl, q, reached, instant }) => {
    if (reached(PETER_FACTS.length + 1)) {
      tl.add(() => {
        saveRef('noWayHome')
        if (!instant) audio.sfx('alarm')
      }).fromTo(q('.js-news'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6 }).fromTo(q('.js-news-line'), { xPercent: 100 }, { xPercent: -100, duration: 14, ease: 'none', repeat: -1 }, '<')
    }
  })
  const toggle = () => {
    setTech((t) => !t)
    audio.sfx('scan')
  }
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Interference />
      <Dossier color="#E33B3B" kicker="Spider-Man: Far From Home · 2024" title="El peso de un legado" facts={PETER_FACTS} step={step}>
        <div data-at="0" data-fx="blur" className="reveal-block h-full w-full">
          <Frame color={tech ? '#3FD1A8' : '#FF7A2A'} title={tech ? 'Lo que hay detrás' : 'Lo que ve Peter'} hint="Toca para alternar">
            <button type="button" onClick={(e) => (toggle(), e.currentTarget.blur())} className="absolute inset-0 cursor-pointer" aria-label="Alternar ilusión y tecnología">
              <svg viewBox="0 0 600 440" className="absolute inset-0 h-full w-full" aria-hidden>
                <defs>
                  <radialGradient id="c07-fire" cx="0.5" cy="0.45" r="0.55">
                    <stop offset="0" stopColor="#fff2b0" />
                    <stop offset="0.45" stopColor="#FF7A2A" />
                    <stop offset="1" stopColor="#7a1a0a" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <g style={{ opacity: tech ? 0 : 1, transition: 'opacity 0.6s' }}>
                  <ellipse cx="300" cy="220" rx="230" ry="190" fill="url(#c07-fire)" opacity="0.5" />
                  <path d="M300 60 Q360 120 350 170 Q420 150 430 230 Q380 260 390 330 L210 330 Q220 260 170 230 Q180 150 250 170 Q240 120 300 60 Z" fill="#FF8A2A" style={{ filter: 'drop-shadow(0 0 20px #FF7A2A)' }} />
                  <circle cx="270" cy="200" r="10" fill="#fff6d0" />
                  <circle cx="330" cy="200" r="10" fill="#fff6d0" />
                  <path d="M150 400 L450 400" stroke="#FF7A2A" strokeWidth="3" opacity="0.5" />
                </g>
                <g style={{ opacity: tech ? 1 : 0, transition: 'opacity 0.6s' }}>
                  <path d="M300 60 Q360 120 350 170 Q420 150 430 230 Q380 260 390 330 L210 330 Q220 260 170 230 Q180 150 250 170 Q240 120 300 60 Z" fill="none" stroke="#3FD1A8" strokeWidth="1.5" strokeDasharray="6 5" />
                  {Array.from({ length: 12 }, (_, i) => {
                    const x = 70 + (i % 6) * 92
                    const y = i < 6 ? 50 : 390
                    return (
                      <g key={i}>
                        <path d={`M${x} ${y} L300 ${i < 6 ? 170 : 300}`} stroke="#3FD1A8" strokeWidth="1" opacity="0.35" />
                        <circle cx={x} cy={y} r="12" fill="#0c1a16" stroke="#3FD1A8" strokeWidth="2" />
                        <circle cx={x} cy={y} r="3" fill="#3FD1A8" />
                      </g>
                    )
                  })}
                  <text x="300" y="235" textAnchor="middle" fill="#3FD1A8" fontSize="16" className="font-hud" letterSpacing="3">
                    DRONES + PROYECTORES
                  </text>
                </g>
              </svg>
            </button>
            <p className="pointer-events-none absolute bottom-[1.6cqh] left-[1.2cqw] font-hud text-[0.8cqw] font-bold uppercase tracking-[0.25em]" style={{ color: tech ? '#3FD1A8' : '#FFB070' }}>
              {tech ? 'Tecnología real: drones con proyectores holográficos' : 'Ilusión: un monstruo elemental'}
            </p>
          </Frame>
        </div>
      </Dossier>
      <div className="js-news invisible absolute inset-0 z-10 bg-black/85">
        <div className="absolute inset-x-[10cqw] top-[20cqh] border-2 border-[#E33B3B] bg-[#140505] px-[2cqw] py-[3cqh] text-center">
          <p className="font-hud text-[0.9cqw] font-bold uppercase tracking-[0.5em] text-[#E33B3B]">Última hora</p>
          <p className="mt-[2cqh] font-display text-[2cqw] uppercase leading-none text-white/70">Un video manipulado por Mysterio</p>
          <p className="mt-[1.6cqh] font-display text-[4.4cqw] uppercase leading-none text-white">Spider-Man es Peter Parker</p>
          <p className="mx-auto mt-[2cqh] max-w-[50cqw] font-body text-[1.2cqw] text-white/75">Beck muere, pero antes graba un video falso que culpa a Spider-Man… y revela su nombre al mundo entero.</p>
          <p className="mt-[2cqh] font-hud text-[0.75cqw] font-bold uppercase tracking-[0.35em] text-[#FFB43A]">◆ Conexión guardada · Spider-Man: No Way Home</p>
        </div>
        <div className="absolute inset-x-0 bottom-[14cqh] overflow-hidden bg-[#E33B3B] py-[0.8cqh]">
          <p className="js-news-line whitespace-nowrap font-hud text-[1cqw] font-bold uppercase tracking-[0.3em] text-white">Identidad revelada · Spider-Man acusado del ataque de Londres · Peter Parker, 16 años, de Queens · Identidad revelada</p>
        </div>
      </div>
      {step < 1 && <Narration color="#E33B3B" step={0} lines={[{ k: 'Ocho meses después de Endgame', t: 'Peter Parker', d: 'Un viaje escolar por Europa… y un mundo que busca un nuevo Iron Man.' }]} />}
    </div>
  )
}
