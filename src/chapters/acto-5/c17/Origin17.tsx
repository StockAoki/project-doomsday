import { useRef, useState } from 'react'
import { audio } from '../../../engine/audio'
import { useStore } from '../../../lib/createStore'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { AssetOr } from '../../acto-1/c03/GemIcon'
import { useBeats } from '../../acto-3/c12/useBeats'
import { ARCHIVE16 } from '../../acto-4/c16/content16'
import { c16 } from '../../acto-4/c16/data16'
import { DoomFigure, DoomMask } from '../../shared/doom/DoomFigure'
import { OriginTag } from '../../shared/doom/OriginTag'
import { CHILDHOOD, LENSES, PARENTS, REED_TRAITS, STATIONS, VICTOR_TRAITS } from './content17'
import { addTo17, c17, CAST_DIR17, EMERALD, GOLD17, HELL, MYSTIC, PAL17, REED17, sfx17, SILVER, STEEL } from './data17'
import { Castle, Head17, Imperial, Line17, Motes, NamePlate, Note17, Sigil } from './kit17'

/* ═══════════════════════════════════════════════════════════════
   Escenas 4–9 del Capítulo 17: el origen tradicional de los CÓMICS
   (Fantastic Four Annual #2 y relatos posteriores). Nada de este
   bloque se presenta como origen del Doom del MCU.
   La persecución y las pérdidas se tratan con respeto: sin
   minijuegos ni dramatización gráfica.
   ═══════════════════════════════════════════════════════════════ */

/* ───────────── Escena 4 · La infancia de Victor ───────────── */

export const CHILD_STEPS = 4

function Keepsake({ id, name, d }: { id: string; name: string; d: string }) {
  return (
    <div className="flex gap-[1.2cqw]">
      <div className="relative h-[16cqh] w-[8.4cqw] shrink-0 overflow-hidden border-2" style={{ borderColor: `${SILVER}66`, boxShadow: '0 0 1.6cqw rgb(242 216 138 / 0.15)' }}>
        <AssetOr src={`${CAST_DIR17}/${id}.jpg`} alt={name} className="absolute inset-0 h-full w-full" fallback={<div className="absolute inset-0 grid place-items-center font-regal text-[1.8cqw] text-[#F2E6C8]/80" style={{ background: 'radial-gradient(circle at 50% 70%, rgb(242 216 138 / 0.25), #06100a 75%)' }}>{name.split(' ')[0][0]}</div>} />
      </div>
      <div>
        <p className="font-regal text-[1.3cqw] font-bold text-[#F2E6C8]">{name}</p>
        <p className="mt-[0.5cqh] font-body text-[0.95cqw] leading-snug text-white/80">{d}</p>
      </div>
    </div>
  )
}

export function Childhood({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ tl, q, reached }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL17.snow, mode: 'doom', intensity: 0.1 })
      tl.fromTo(q('.js-bg'), { autoAlpha: 0 }, { autoAlpha: 0.55, duration: 2.4 }, 0)
    }
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden bg-[#020403]">
      <div className="js-bg invisible absolute inset-0">
        <Castle className="absolute inset-0 h-full w-full" lights={false} />
        <Motes kind="snow" color="#E8EEF2" count={80} power={0.6} />
      </div>
      <Head17 kicker="Escena 4 · Origen tradicional" title="La infancia de Victor" tag="comic" />
      <div className="absolute left-[5cqw] top-[24cqh] w-[42cqw] space-y-[2.4cqh]">
        <p className="js-s0 invisible font-body text-[1.1cqw] leading-snug text-white/90">En los cómics, Victor von Doom nace en Latveria, en el seno de una comunidad romaní.</p>
        {PARENTS.map((p) => (
          <div key={p.id} className="js-s1 invisible">
            <Keepsake {...p} />
          </div>
        ))}
      </div>
      <div className="absolute right-[5cqw] top-[24cqh] w-[40cqw] space-y-[1.4cqh]">
        <Imperial className="js-s2 invisible" title="Una infancia difícil" tag="comic" color={GOLD17}>
          <div className="space-y-[0.7cqh]">
            {CHILDHOOD.map((c) => (
              <Line17 key={c} color={GOLD17}>
                {c}
              </Line17>
            ))}
          </div>
        </Imperial>
        <div className="js-s3 invisible space-y-[1cqh]">
          <p className="font-regal text-[1.3cqw] italic leading-snug text-[#E8EEEA]">La pérdida de sus padres es la raíz de su personalidad: el miedo a la impotencia se convierte en deseo de control.</p>
          <OriginTag kind="interp" />
          <Note17 color={SILVER}>La persecución del pueblo romaní ha sido una realidad histórica. En la historia de Victor forma parte de la ficción del personaje y se trata con respeto.</Note17>
        </div>
      </div>
    </div>
  )
}

/* ───────────── Escena 5 · Cynthia y Mephisto ───────────── */

export const MEPHISTO_STEPS = 5

function Grimoire({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 130" className={className} aria-hidden>
      <path d="M100 18 Q60 6 12 14 L12 120 Q60 112 100 124 Z" fill="#1a1208" stroke="#6a5030" strokeWidth="1.5" />
      <path d="M100 18 Q140 6 188 14 L188 120 Q140 112 100 124 Z" fill="#1a1208" stroke="#6a5030" strokeWidth="1.5" />
      <path d="M100 22 Q62 12 18 19 L18 114 Q62 107 100 118 Z" fill="#E8DCC0" opacity="0.92" />
      <path d="M100 22 Q138 12 182 19 L182 114 Q138 107 100 118 Z" fill="#E8DCC0" opacity="0.92" />
      <g fill="none" stroke="#2a3a2a" strokeWidth="0.8" strokeOpacity="0.7">
        {[34, 44, 54, 84, 94, 104].map((y) => (
          <path key={y} d={`M28 ${y} L88 ${y + 2}`} strokeDasharray="5 2 1 2" />
        ))}
        <circle cx="58" cy="70" r="11" />
        <path d="M58 59 L67 76 L49 76 Z" />
      </g>
      <g className="js-page" fill="none" stroke={EMERALD} strokeWidth="1">
        <circle cx="142" cy="66" r="30" strokeOpacity="0.8" />
        <circle cx="142" cy="66" r="20" strokeDasharray="2 3" />
        <path d="M142 36 L168 81 L116 81 Z M142 96 L168 51 L116 51 Z" strokeOpacity="0.7" />
      </g>
      <line x1="100" y1="18" x2="100" y2="124" stroke="#6a5030" strokeWidth="2" />
    </svg>
  )
}

export function CynthiaMephisto({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL17.mystic, mode: 'doom', intensity: 0.2 })
      tl.add(() => sfx17('page'), 0).fromTo(q('.js-book'), { autoAlpha: 0, rotateX: reduced ? 0 : 40 }, { autoAlpha: 1, rotateX: 0, duration: 1.8 }, 0)
    }
    if (reached(1)) tl.add(() => sfx17('rune'), 0).fromTo(q('.js-sigil'), { autoAlpha: 0, scale: 0.6 }, { autoAlpha: 0.75, scale: 1, duration: reduced ? 0.3 : 2.4 }, 0)
    if (reached(2)) {
      deferAtmosphere({ palette: PAL17.hell, mode: 'embers', intensity: 0.3 })
      tl.fromTo(q('.js-hell'), { autoAlpha: 0 }, { autoAlpha: 1, duration: reduced ? 0.3 : 2.6 }, 0)
    }
    if (reached(3)) {
      deferAtmosphere({ palette: PAL17.mystic, mode: 'doom', intensity: 0.3 })
      tl.to(q('.js-hell'), { autoAlpha: 0.35, duration: 1.6 }, 0)
    }
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden bg-[#010403]">
      <div className="js-hell invisible absolute inset-0" style={{ background: `radial-gradient(ellipse at 70% 60%, ${HELL}55, #120406 55%, #010403 85%)` }}>
        <Motes kind="embers" color={HELL} count={60} power={0.8} />
      </div>
      <div className="js-sigil invisible absolute right-[8cqw] top-[16cqh] h-[62cqh] w-[35cqw]">
        <Sigil className="h-full w-full" color={MYSTIC} />
      </div>
      <Head17 kicker="Escena 5 · Las artes místicas" title="Cynthia y Mephisto" tag="comic" />
      <div className="absolute left-[5cqw] top-[23cqh] w-[46cqw] space-y-[1.4cqh]" style={{ perspective: '60cqw' }}>
        <Grimoire className="js-book invisible h-[24cqh] w-[34cqw]" />
        <Line17 className="js-s0 invisible" color={MYSTIC}>
          Cynthia von Doom practicaba las artes místicas.
        </Line17>
        <Imperial className="js-s1 invisible" title="Mephisto" tag="comic" color={HELL}>
          <p className="font-body text-[0.95cqw] leading-snug text-white/85">Una entidad sobrenatural del universo Marvel que, en los cómics, gobierna su propio reino infernal y negocia con las almas.</p>
        </Imperial>
        <Line17 className="js-s2 invisible" color={HELL}>
          En la historia tradicional de los cómics, la relación de Cynthia con Mephisto termina con su alma atrapada en el reino de Mephisto.
        </Line17>
        <Line17 className="js-s3 invisible" color={MYSTIC}>
          Victor encuentra los libros y objetos de su madre. Se obsesiona con la magia y con una meta: liberar su alma.
        </Line17>
      </div>
      <div className="js-s4 invisible absolute bottom-[11cqh] left-[5cqw] w-[46cqw]">
        <Note17>Esta historia pertenece a los cómics. No forma parte del origen confirmado del Doctor Doom cinematográfico.</Note17>
      </div>
    </div>
  )
}

/* ───────────── Escena 6 · Un genio extraordinario ───────────── */

export const GENIUS_STEPS = 4

function Station({ color, name, lines, who }: { color: string; name: string; lines: string[]; who: string }) {
  return (
    <div className="relative border bg-black/60 px-[1.2cqw] py-[1.2cqh]" style={{ borderColor: `${color}66` }}>
      <svg viewBox="0 0 200 70" className="h-[11cqh] w-full" aria-hidden>
        <rect x="4" y="4" width="192" height="62" fill="none" stroke={color} strokeOpacity="0.4" />
        {who === 'reed'
          ? [0, 1, 2, 3].map((i) => <circle key={i} cx={40 + i * 40} cy="35" r={8 + i * 3} fill="none" stroke={color} strokeOpacity={0.4 + i * 0.12} className="c17-pulse" style={{ animationDelay: `${i * 0.3}s`, transformOrigin: `${40 + i * 40}px 35px` }} />)
          : [0, 1, 2].map((i) => <path key={i} d={`M${30 + i * 60} 55 L${50 + i * 60} 15 L${70 + i * 60} 55 Z`} fill="none" stroke={color} strokeOpacity={0.5 + i * 0.15} />)}
        <path d="M10 60 Q100 10 190 60" fill="none" stroke={color} strokeOpacity="0.3" strokeDasharray="3 4" />
      </svg>
      <p className="mt-[0.8cqh] font-hud text-[1.1cqw] font-bold uppercase tracking-[0.1em]" style={{ color }}>
        {name}
      </p>
      <div className="mt-[0.5cqh] space-y-[0.4cqh]">
        {lines.map((l) => (
          <Line17 key={l} color={color} className="!text-[0.88cqw]">
            {l}
          </Line17>
        ))}
      </div>
    </div>
  )
}

export function Genius({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL17.science, mode: 'doom', intensity: 0.18 })
      tl.fromTo(q('.js-draw'), { strokeDashoffset: 300 }, { strokeDashoffset: 0, duration: reduced ? 0.3 : 3, stagger: 0.2, ease: 'power1.inOut' }, 0)
    }
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Head17 kicker="Escena 6 · Ciencia" title="Un genio extraordinario" tag="comic" />
      <div className="js-s0 invisible absolute left-[5cqw] top-[22cqh] w-[40cqw]">
        <svg viewBox="0 0 200 110" className="h-[24cqh] w-full" aria-hidden>
          <g fill="none" stroke="#8FD3FF" strokeWidth="0.8">
            <path className="js-draw" pathLength={300} strokeDasharray="300" d="M20 90 L20 30 L60 10 L100 30 L100 90 Z M20 30 L100 30 M60 10 L60 90" />
            <path className="js-draw" pathLength={300} strokeDasharray="300" d="M120 90 A30 30 0 1 1 180 90 M150 60 L150 20 M140 20 L160 20" />
            <path className="js-draw" pathLength={300} strokeDasharray="300" d="M10 100 L190 100 M30 104 L30 96 M70 104 L70 96 M110 104 L110 96 M150 104 L150 96" />
          </g>
        </svg>
        <p className="mt-[1cqh] font-body text-[1cqw] leading-snug text-white/88">Desde joven, Victor muestra una inteligencia excepcional: su conocimiento le permite crear tecnologías muy avanzadas para su época.</p>
      </div>
      <Imperial className="js-s1 invisible absolute left-[5cqw] top-[58cqh] w-[40cqw]" title="Rumbo a Estados Unidos" tag="comic" color="#8FD3FF">
        <p className="font-body text-[0.95cqw] leading-snug text-white/88">Su talento le abre las puertas de una universidad estadounidense (en los cómics, Empire State University). Allí conoce a Reed Richards.</p>
      </Imperial>
      <div className="js-s2 invisible absolute right-[5cqw] top-[22cqh] grid w-[44cqw] grid-cols-2 gap-[1cqw]">
        {STATIONS.map((s) => (
          <Station key={s.who} {...s} />
        ))}
        <p className="col-span-2 text-center font-regal text-[1.1cqw] italic text-[#E8EEEA]">Dos inteligencias extraordinarias. Dos personalidades y motivaciones distintas.</p>
      </div>
      <Note17 className="js-s3 invisible absolute bottom-[11cqh] right-[5cqw] w-[44cqw]">No hay coeficientes intelectuales ni rankings oficiales: esta comparación no dice quién es «más listo».</Note17>
    </div>
  )
}

/* ───────────── Escena 7 · Victor von Doom y Reed Richards ───────────── */

export const VERSUS_STEPS = 3

export function VictorVsReed({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [lens, setLens] = useState<string | null>(null)
  const { traitsSeen } = useStore(c17)
  const { filesSeen } = useStore(c16)
  const L = LENSES.find((l) => l.id === lens)
  const reed = ARCHIVE16.find((e) => e.id === 'reed-richards')
  useBeats(root, step, ({ reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL17.emerald, mode: 'doom', intensity: 0.2 })
  })
  const col = (title: string, items: string[], color: string, shared: string) => (
    <div className="space-y-[0.6cqh]">
      <p className="font-display text-[2cqw] uppercase leading-none" style={{ color }}>
        {title}
      </p>
      {items.map((t) => (
        <p key={t} className="border-l-2 py-[0.2cqh] pl-[0.8cqw] font-hud text-[1cqw] font-bold uppercase tracking-[0.06em]" style={{ borderColor: t === shared ? '#fff' : color, color: t === shared ? '#fff' : 'rgb(255 255 255 / 0.82)' }}>
          {t}
          {t === shared && <span className="ml-[0.6cqw] font-mono text-[0.55cqw] tracking-[0.15em] text-white/60">en común</span>}
        </p>
      ))}
    </div>
  )
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Head17 kicker="Escena 7 · Comparación" title="Victor von Doom y Reed Richards" tag="comic" />
      <div className="js-s0 invisible absolute left-[5cqw] top-[22cqh] grid w-[58cqw] grid-cols-[1fr_auto_1fr] gap-[1.6cqw]">
        {col('Reed Richards', REED_TRAITS, REED17, 'Investigación')}
        <div className="flex flex-col gap-[0.5cqh] pt-[4cqh]">
          {LENSES.map((l) => (
            <button
              key={l.id}
              type="button"
              onClick={(e) => {
                setLens(l.id)
                addTo17('traitsSeen', l.id)
                audio.sfx('select')
                e.currentTarget.blur()
              }}
              className="border px-[0.8cqw] py-[0.5cqh] font-hud text-[0.78cqw] font-bold uppercase tracking-[0.1em] transition-colors"
              style={{ borderColor: lens === l.id ? '#fff' : 'rgb(255 255 255 / 0.2)', background: lens === l.id ? 'rgb(255 255 255 / 0.12)' : 'rgb(0 0 0 / 0.5)', color: traitsSeen.includes(l.id) ? '#fff' : 'rgb(255 255 255 / 0.7)' }}
            >
              {l.name}
            </button>
          ))}
        </div>
        {col('Victor von Doom', VICTOR_TRAITS, EMERALD, 'Investigación')}
        <div className="col-span-3 grid min-h-[12cqh] grid-cols-2 gap-[1cqw]">
          {L ? (
            <>
              <div className="border bg-black/60 px-[1cqw] py-[0.8cqh]" style={{ borderColor: `${REED17}66` }}>
                <p className="font-mono text-[0.55cqw] uppercase tracking-[0.2em] text-[#9FC8FF]">Reed · {L.name}</p>
                <p className="mt-[0.4cqh] font-body text-[0.95cqw] leading-snug text-white/90">{L.reed}</p>
              </div>
              <div className="border bg-black/60 px-[1cqw] py-[0.8cqh]" style={{ borderColor: `${EMERALD}66` }}>
                <p className="font-mono text-[0.55cqw] uppercase tracking-[0.2em] text-[#9FE8C0]">Victor · {L.name}</p>
                <p className="mt-[0.4cqh] font-body text-[0.95cqw] leading-snug text-white/90">{L.victor}</p>
              </div>
            </>
          ) : (
            <p className="col-span-2 self-center text-center font-body text-[0.95cqw] text-white/60">Elige un aspecto en el centro para comparar cómo usa cada uno su inteligencia.</p>
          )}
        </div>
      </div>
      {reed && (
        <Imperial className="js-s1 invisible absolute right-[4cqw] top-[22cqh] w-[28cqw]" title="Expediente recuperado" tag="mcu" color={REED17}>
          <p className="font-mono text-[0.55cqw] uppercase tracking-[0.2em] text-[#9FC8FF]">Capítulo 16 · Tierra-828{filesSeen.includes(reed.id) ? ' · consultado por Fio' : ''}</p>
          <p className="mt-[0.4cqh] font-regal text-[1.2cqw] font-bold text-white">{reed.name}</p>
          <div className="mt-[0.6cqh] space-y-[0.5cqh]">
            {reed.fields.slice(0, 4).map((f) => (
              <p key={f.label} className="font-body text-[0.82cqw] leading-snug text-white/80">
                <span className="font-hud font-bold uppercase tracking-[0.08em] text-[#9FC8FF]">{f.label}: </span>
                {f.text}
              </p>
            ))}
          </div>
        </Imperial>
      )}
      <Note17 className="js-s2 invisible absolute bottom-[11cqh] right-[4cqw] w-[28cqw]">La rivalidad pertenece inicialmente a los cómics. Sus detalles dentro del MCU todavía deben establecerse.</Note17>
    </div>
  )
}

/* ───────────── Escena 8 · El experimento ───────────── */

export const EXPERIMENT_STEPS = 6

export function Experiment({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL17.mystic, mode: 'doom', intensity: 0.2 })
      tl.fromTo(q('.js-machine'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.6 }, 0)
    }
    if (reached(1)) tl.fromTo(q('.js-err'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4, repeat: reduced ? 0 : 3, yoyo: true }, 0.6).set(q('.js-err'), { autoAlpha: 1 })
    if (reached(2)) {
      deferAtmosphere({ palette: PAL17.mystic, mode: 'doom', intensity: 0.5, energy: 0.5 })
      tl.add(() => sfx17('tech'), 0).fromTo(q('.js-charge'), { autoAlpha: 0 }, { autoAlpha: 1, duration: reduced ? 0.3 : 2 }, 0)
    }
    if (reached(3)) {
      deferAtmosphere({ palette: PAL17.forge, mode: 'embers', intensity: 0.4, energy: 0.2 })
      tl.add(() => sfx17('blast'), 0)
        .fromTo(q('.js-flash'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.12 }, 0)
        .to(q('.js-flash'), { autoAlpha: 0, duration: reduced ? 0.3 : 1.6 }, 0.2)
        .to(q('.js-charge'), { autoAlpha: 0, duration: 0.2 }, 0.1)
        .to(q('.js-machine'), { autoAlpha: 0.3, x: reduced ? 0 : 6, duration: 0.06, repeat: reduced ? 0 : 7, yoyo: true }, 0.1)
        .fromTo(q('.js-smoke'), { autoAlpha: 0 }, { autoAlpha: 0.8, duration: 2 }, 0.3)
    }
    if (reached(4)) deferAtmosphere({ palette: PAL17.castle, mode: 'doom', intensity: 0.15 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden bg-[#010302]">
      <Head17 kicker="Escena 8 · El accidente" title="El experimento que cambió su vida" tag="comic" />
      <div className="js-machine invisible absolute left-[6cqw] top-[24cqh] h-[54cqh] w-[34cqw]">
        <svg viewBox="0 0 200 200" className="h-full w-full" aria-hidden>
          <rect x="70" y="150" width="60" height="30" fill="#0a140e" stroke={STEEL} />
          <path d="M60 150 L80 40 L120 40 L140 150 Z" fill="#06100a" stroke={STEEL} strokeOpacity="0.7" />
          {[60, 90, 120].map((y) => (
            <ellipse key={y} cx="100" cy={y} rx={30 - (120 - y) / 8} ry="6" fill="none" stroke={MYSTIC} strokeOpacity="0.6" />
          ))}
          <circle cx="100" cy="30" r="14" fill="#0a140e" stroke={MYSTIC} strokeWidth="1.5" />
          <path d="M30 180 L60 150 M170 180 L140 150" stroke={STEEL} strokeWidth="3" />
        </svg>
        <div className="js-charge invisible absolute left-[30%] top-[4%] h-[70%] w-[40%] rounded-full" style={{ background: `radial-gradient(circle, ${MYSTIC}aa, transparent 65%)` }}>
          <div className="c17-pulse h-full w-full rounded-full" style={{ background: `radial-gradient(circle, #fff8, transparent 40%)` }} />
        </div>
        <div className="js-smoke invisible absolute inset-[-10%]" style={{ background: 'radial-gradient(circle at 50% 40%, rgb(60 60 60 / 0.8), transparent 60%)' }} />
      </div>
      <div className="absolute right-[5cqw] top-[22cqh] w-[48cqw] space-y-[1.2cqh]">
        <Line17 className="js-s0 invisible" color={MYSTIC}>
          Victor construye una máquina para comunicarse con el mundo espiritual: quiere llegar hasta su madre.
        </Line17>
        <div className="js-s1 invisible js-calc border bg-black/60 px-[1cqw] py-[0.8cqh] font-mono text-[0.8cqw] text-white/75" style={{ borderColor: `${REED17}66` }}>
          <p className="text-[0.55cqw] uppercase tracking-[0.2em] text-[#9FC8FF]">Revisión de los cálculos · representación</p>
          <p>Σ campo · resonancia ……… OK</p>
          <p className="js-err invisible text-[#FF8A7A]">Δ estabilidad ……… ERROR</p>
          <p className="mt-[0.4cqh] font-body text-[0.92cqw] text-white/90">Reed detecta problemas en los cálculos y le advierte del peligro.</p>
        </div>
        <Line17 className="js-s2 invisible" color={EMERALD}>
          Victor no escucha. Su orgullo le impide aceptar que otro haya encontrado un fallo. Continúa con el experimento.
        </Line17>
        <p className="js-s3 invisible font-display text-[2.4cqw] uppercase leading-none text-[#FFB07A]">La máquina explota.</p>
        <Line17 className="js-s4 invisible" color={SILVER}>
          El accidente le provoca lesiones en el rostro. Victor responsabiliza a Reed: la rivalidad se vuelve mucho más profunda.
        </Line17>
        <Note17 className="js-s5 invisible">
          Distintas historias y adaptaciones presentan variaciones sobre la gravedad de sus heridas. No existe una explicación confirmada para el rostro del Doctor Doom del MCU.
        </Note17>
      </div>
      <div className="js-flash invisible pointer-events-none absolute inset-0 bg-white" />
    </div>
  )
}

/* ───────────── Escena 9 · El nacimiento de Doctor Doom ───────────── */

export const BIRTH17_STEPS = 8

function Peaks({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMax slice" className={className} aria-hidden>
      <rect width="320" height="180" fill="#05080c" />
      <path d="M0 130 L50 60 L80 96 L130 30 L170 90 L210 50 L250 100 L290 64 L320 90 L320 180 L0 180 Z" fill="#141c24" />
      <path d="M130 30 L118 48 L136 44 L142 52 L150 44 Z M50 60 L42 72 L56 70 Z M210 50 L200 64 L216 60 Z" fill="#EAF2F6" opacity="0.8" />
      <path d="M0 150 L70 120 L140 140 L210 118 L320 140 L320 180 L0 180 Z" fill="#0a0e12" />
      <g className="js-temple" fill="#05070a" stroke="#C8A85A" strokeOpacity="0.4" strokeWidth="0.6">
        <rect x="230" y="104" width="40" height="22" />
        <path d="M224 104 L250 90 L276 104 Z M236 90 L250 80 L264 90 Z" />
        <rect x="246" y="114" width="8" height="12" fill="#F2B53A" opacity="0.6" />
      </g>
    </svg>
  )
}

export function DoomBirth({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    const d = reduced ? 0.3 : 1.6
    if (reached(0)) {
      deferAtmosphere({ palette: PAL17.snow, mode: 'doom', intensity: 0.12 })
      tl.fromTo(q('.js-peaks'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 2.4 }, 0)
    }
    if (reached(2)) {
      deferAtmosphere({ palette: PAL17.forge, mode: 'embers', intensity: 0.35 })
      tl.to(q('.js-peaks'), { autoAlpha: 0.25, duration: 1.4 }, 0).fromTo(q('.js-forge'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.6 }, 0)
    }
    if (reached(3)) tl.add(() => sfx17('forge'), 0).fromTo(q('.js-fig'), { autoAlpha: 0 }, { autoAlpha: 1, duration: d }, 0).fromTo(q('.js-d-gaunt'), { autoAlpha: 0 }, { autoAlpha: 1, duration: d }, 0.3)
    if (reached(4)) tl.add(() => sfx17('forge'), 0).fromTo(q('.js-d-armor'), { autoAlpha: 0 }, { autoAlpha: 1, duration: d }, 0).fromTo(q('.js-d-energy, .js-d-tech'), { autoAlpha: 0 }, { autoAlpha: 1, duration: d }, 0.4)
    if (reached(5)) tl.fromTo(q('.js-d-cape'), { autoAlpha: 0 }, { autoAlpha: 1, duration: d }, 0)
    if (reached(6)) {
      tl.add(() => sfx17('forge'), 0).fromTo(q('.js-hotmask'), { autoAlpha: 0, y: -30 }, { autoAlpha: 1, y: 0, duration: d }, 0)
      tl.to(q('.js-heat'), { autoAlpha: 0, duration: reduced ? 0.3 : 3 }, d + 0.4)
    }
    if (reached(7)) {
      deferAtmosphere({ palette: PAL17.emerald, mode: 'doom', intensity: 0.4, energy: 0.2 })
      tl.add(() => sfx17('doom'), 0)
        .to(q('.js-forge, .js-hotmask, .js-cap'), { autoAlpha: 0, duration: 1 }, 0)
        .fromTo(q('.js-d-mask'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1 }, 0.4)
        .to(q('.js-fig'), { scale: 1.05, duration: reduced ? 0.3 : 2 }, 0.4)
        .fromTo(q('.js-names'), { autoAlpha: 0, letterSpacing: '0.4em' }, { autoAlpha: 1, letterSpacing: '0.12em', duration: reduced ? 0.3 : 2.2 }, 1.2)
    }
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden bg-black">
      <div className="js-peaks invisible absolute inset-0">
        <Peaks className="absolute inset-0 h-full w-full" />
        <Motes kind="snow" color="#EAF2F6" count={70} power={0.6} />
      </div>
      <div className="js-forge invisible absolute inset-0" style={{ background: 'radial-gradient(ellipse at 30% 75%, rgb(255 138 58 / 0.4), transparent 55%)' }}>
        <Motes kind="embers" color="#FF8A3A" count={50} power={0.9} />
      </div>
      <div className="js-fig invisible absolute left-[20cqw] top-[14cqh] h-[76cqh] w-[19cqw]">
        <DoomFigure build className="h-full w-full" style={{ filter: `drop-shadow(0 0 1.2cqw ${EMERALD}55)` }} />
      </div>
      <div className="js-hotmask invisible absolute left-[44cqw] top-[24cqh] h-[26cqh] w-[10cqw]">
        <DoomMask className="absolute inset-0 h-full w-full" />
        <div className="js-heat absolute inset-0">
          <DoomMask className="h-full w-full" heat={0.85} />
        </div>
      </div>
      <Head17 kicker="Escena 9 · Origen tradicional" title="El nacimiento de Doctor Doom" tag="comic" className="js-cap" />
      <div className="js-cap absolute right-[5cqw] top-[22cqh] w-[38cqw] space-y-[1cqh]">
        <Line17 className="js-s0 invisible" color={SILVER}>
          Expulsado de la universidad, Victor abandona su vida anterior y recorre el mundo.
        </Line17>
        <Line17 className="js-s1 invisible" color={GOLD17}>
          En el Tíbet, un grupo de monjes lo acoge. Allí aprende sus disciplinas.
        </Line17>
        <Line17 className="js-s2 invisible" color="#FF8A3A">
          Con su ayuda, Victor forja una armadura.
        </Line17>
        <div className="grid grid-cols-2 gap-[0.6cqw] pt-[1cqh] font-hud text-[0.9cqw] font-bold uppercase tracking-[0.12em] text-white/90">
          <p className="js-s3 invisible border-l-2 pl-[0.6cqw]" style={{ borderColor: EMERALD }}>Guanteletes</p>
          <p className="js-s4 invisible border-l-2 pl-[0.6cqw]" style={{ borderColor: EMERALD }}>Protección metálica</p>
          <p className="js-s5 invisible border-l-2 pl-[0.6cqw]" style={{ borderColor: EMERALD }}>Capa verde</p>
          <p className="js-s6 invisible border-l-2 pl-[0.6cqw]" style={{ borderColor: EMERALD }}>Máscara</p>
        </div>
        <Imperial className="js-s6 invisible" title="La máscara" tag="comic" color="#FF8A3A">
          <p className="font-body text-[0.92cqw] leading-snug text-white/88">En una versión de su origen en los cómics, Victor se coloca la máscara cuando todavía está caliente, lo que agrava las heridas de su rostro.</p>
        </Imperial>
      </div>
      <NamePlate top="Victor von Doom" main="Doctor Doom" className="js-names invisible absolute left-[42cqw] right-[4cqw] top-[38cqh]" />
      <p className="absolute bottom-[5cqh] left-[4cqw] font-mono text-[0.5cqw] uppercase tracking-[0.15em] text-white/35">Armadura: diseño original de la presentación · sin rostro</p>
    </div>
  )
}
