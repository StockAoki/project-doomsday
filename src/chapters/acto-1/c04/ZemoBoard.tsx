import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { useRef, useState } from 'react'
import { EASE } from '../../../animations/presets'
import { audio } from '../../../engine/audio'
import { Corners } from '../../../scenes/kit/Kit'
import { usePrevStep } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { AssetOr } from '../c03/GemIcon'

/* ═══════════════════════════════════════════════════════════════
   Escena 9 · El plan de Zemo
   Tablero de investigación: cada ESPACIO clava una nueva pista y
   tensa los hilos rojos que la conectan. Clic en una tarjeta: nota.
   La tarjeta de Siberia queda boca abajo (se revela en la escena 13).
   ═══════════════════════════════════════════════════════════════ */

export const ZEMO_STEPS = 7

interface Card {
  id: string
  title: string
  caption: string
  note: string
  at: number
  x: number
  y: number
  color: string
  hidden?: boolean
}

const CARDS: Card[] = [
  { id: 'zemo', title: 'Helmut Zemo', caption: 'Sokovia', note: 'Perdió a su esposa, a su padre y a su hijo cuando cayó Sokovia. No quiere poder: quiere que los Avengers se destruyan entre ellos.', at: 0, x: 50, y: 44, color: '#C9A24A' },
  { id: 'viena', title: 'Viena', caption: 'Firma de los Acuerdos', note: 'Una bomba estalla durante la reunión en la que se iban a firmar los Acuerdos.', at: 1, x: 17, y: 20, color: '#E0503A' },
  { id: 'tchaka', title: "Rey T'Chaka", caption: 'Wakanda', note: 'El rey de Wakanda muere en el atentado.', at: 2, x: 12, y: 66, color: '#9B6BFF' },
  { id: 'bucky', title: 'Bucky Barnes', caption: 'Sospechoso', note: 'Zemo, disfrazado, hace que las cámaras "vean" a Bucky en Viena. Todo el mundo lo cree culpable.', at: 3, x: 62, y: 80, color: '#8FA3B8' },
  { id: 'tchalla', title: "T'Challa", caption: 'Príncipe de Wakanda', note: 'Jura vengar a su padre y sale a cazar a Bucky.', at: 4, x: 34, y: 80, color: '#9B6BFF' },
  { id: 'steve', title: 'Steve Rogers', caption: 'Protege a Bucky', note: 'Sabe que Bucky fue una víctima de HYDRA. No lo entregará.', at: 5, x: 86, y: 64, color: '#4F86FF' },
  { id: 'tony', title: 'Tony Stark', caption: 'Hace cumplir los Acuerdos', note: 'Debe detener a Steve y a Bucky. Su amistad empieza a romperse.', at: 5, x: 84, y: 20, color: '#E0A42B' },
  { id: 'siberia', title: '¿?', caption: 'Siberia', note: 'La última carta de Zemo sigue oculta. La descubriremos más adelante.', at: 6, x: 58, y: 12, color: '#BFD3E6', hidden: true },
]

const LINKS: { a: string; b: string; at: number; label?: string; conflict?: boolean }[] = [
  { a: 'zemo', b: 'viena', at: 1, label: 'Bomba' },
  { a: 'viena', b: 'tchaka', at: 2 },
  { a: 'viena', b: 'bucky', at: 3, label: 'Culpa falsa' },
  { a: 'tchaka', b: 'tchalla', at: 4, label: 'Venganza' },
  { a: 'tchalla', b: 'bucky', at: 4 },
  { a: 'zemo', b: 'bucky', at: 5, label: 'Palabras clave de HYDRA' },
  { a: 'bucky', b: 'steve', at: 5 },
  { a: 'tony', b: 'steve', at: 5, label: 'Conflicto', conflict: true },
  { a: 'zemo', b: 'siberia', at: 6 },
]

const POS = Object.fromEntries(CARDS.map((c) => [c.id, c]))

export function ZemoBoard({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const prevRef = usePrevStep()
  const [note, setNote] = useState<Card>(CARDS[0])

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const from = prevRef.current
      prevRef.current = step
      const tl = gsap.timeline({ defaults: { ease: EASE.cine }, delay: from < 0 ? 0.3 : 0 })
      const newCards = CARDS.filter((c) => c.at > from && c.at <= step)
      const newLinks = LINKS.filter((l) => l.at > from && l.at <= step)
      if (from < 0) tl.fromTo(q('.js-head > *'), { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.1 })
      newCards.forEach((c) => {
        tl.fromTo(q(`[data-card="${c.id}"]`), { autoAlpha: 0, scale: 1.5, rotation: -12 }, { autoAlpha: 1, scale: 1, rotation: c.x % 7 > 3 ? 3 : -3, duration: 0.5, ease: 'back.out(1.6)' }, from < 0 ? '<0.2' : '>-0.2').add(() => audio.sfx('select'), '<0.35')
      })
      newLinks.forEach((l) => {
        tl.fromTo(q(`[data-link="${l.a}-${l.b}"]`), { strokeDashoffset: 1000 }, { strokeDashoffset: 0, duration: 0.9, ease: 'power2.inOut' }, '>-0.3').fromTo(q(`[data-label="${l.a}-${l.b}"]`), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 }, '<0.5')
      })
      if (step > from && step >= 0) {
        const last = [...CARDS].reverse().find((c) => c.at <= step)
        if (last && from >= 0) setNote(last)
      }
      if (from < 0 && step > 0) tl.progress(1)
    },
    { scope: root, dependencies: [step] },
  )

  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <div className="js-head absolute left-[5cqw] top-[8cqh]">
        <p className="invisible font-hud text-[0.85cqw] font-bold uppercase tracking-[0.45em] text-[#C9A24A]">Investigación · Civil War</p>
        <h2 className="invisible mt-[0.6cqh] font-display text-[3.4cqw] uppercase leading-none text-white">El plan de Zemo</h2>
      </div>

      {/* Tablero */}
      <div
        className="absolute bottom-[9cqh] left-[4cqw] right-[31cqw] top-[18cqh]"
        style={{ background: 'radial-gradient(ellipse at 40% 40%, #4a3524, #2a1c12 70%), #2a1c12', boxShadow: 'inset 0 0 4cqw rgb(0 0 0 / 0.7)' }}
      >
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full">
          {LINKS.map((l) => {
            const a = POS[l.a]
            const b = POS[l.b]
            const mx = (a.x + b.x) / 2
            const my = (a.y + b.y) / 2 + 6
            return (
              <path
                key={`${l.a}-${l.b}`}
                data-link={`${l.a}-${l.b}`}
                d={`M${a.x} ${a.y} Q${mx} ${my} ${b.x} ${b.y}`}
                fill="none"
                stroke={l.conflict ? '#ff3b2f' : '#c8261d'}
                strokeWidth={l.conflict ? 2.4 : 1.4}
                strokeDasharray="1000"
                strokeDashoffset={l.at <= step ? 0 : 1000}
                vectorEffect="non-scaling-stroke"
                className={l.conflict && l.at <= step ? 'animate-pulse' : ''}
              />
            )
          })}
        </svg>
        {CARDS.map((c) => (
          <button
            key={c.id}
            type="button"
            data-card={c.id}
            onClick={(e) => {
              setNote(c)
              audio.sfx('scan')
              e.currentTarget.blur()
            }}
            className="absolute w-[8.4cqw] -translate-x-1/2 -translate-y-1/2 bg-[#f1ede4] p-[0.4cqw] pb-[0.8cqh] text-left shadow-[0_0.6cqh_1.4cqh_rgb(0_0_0/0.6)] transition-transform hover:scale-105"
            style={{ left: `${c.x}%`, top: `${c.y}%`, visibility: c.at <= step ? 'visible' : 'hidden', outline: note.id === c.id ? '0.2cqw solid #F2C14E' : undefined }}
          >
            <span className="absolute -top-[0.7cqh] left-1/2 size-[0.9cqw] -translate-x-1/2 rounded-full bg-[#c8261d] shadow" />
            <div className="relative h-[8cqh] overflow-hidden" style={{ background: c.hidden ? '#2a2a2a' : `linear-gradient(160deg, ${c.color}88, #1a1a1a)` }}>
              {c.hidden ? (
                <span className="absolute inset-0 grid place-items-center font-display text-[2.4cqw] text-white/60">?</span>
              ) : (
                <AssetOr
                  src={`images/acto-1/c04/tablero-${c.id}.jpg`}
                  alt={c.title}
                  className="absolute inset-0 h-full w-full grayscale"
                  fallback={<span className="absolute inset-0 grid place-items-center font-display text-[1.8cqw] text-white/80">{c.title.replace(/[^A-ZÁÉÍÓÚ']/g, '').slice(0, 2) || c.title.slice(0, 2)}</span>}
                />
              )}
            </div>
            <p className="mt-[0.5cqh] font-display text-[0.95cqw] uppercase leading-none text-[#1a1a1a]">{c.title}</p>
            <p className="font-hud text-[0.6cqw] font-bold uppercase tracking-[0.1em] text-[#7a1a12]">{c.caption}</p>
          </button>
        ))}
        {LINKS.filter((l) => l.label).map((l) => {
          const a = POS[l.a]
          const b = POS[l.b]
          return (
            <span
              key={`lab-${l.a}-${l.b}`}
              data-label={`${l.a}-${l.b}`}
              className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-1/2 bg-[#f1e6c8] px-[0.4cqw] font-hud text-[0.62cqw] font-bold uppercase tracking-[0.12em] text-[#7a1a12] shadow"
              style={{ left: `${(a.x + b.x) / 2}%`, top: `${(a.y + b.y) / 2}%`, visibility: l.at <= step ? 'visible' : 'hidden' }}
            >
              {l.label}
            </span>
          )
        })}
      </div>

      {/* Nota */}
      <div className="absolute bottom-[9cqh] right-[5cqw] top-[18cqh] w-[24cqw]">
        <div key={note.id} className="relative h-full border border-[#C9A24A]/40 bg-black/60 px-[1.6cqw] py-[2.4cqh]">
          <p className="font-hud text-[0.75cqw] font-bold uppercase tracking-[0.4em] text-[#C9A24A]">Nota del caso</p>
          <p className="mt-[1.2cqh] font-display text-[2.2cqw] uppercase leading-none text-white">{note.hidden ? 'Siberia' : note.title}</p>
          <p className="mt-[0.4cqh] font-hud text-[0.8cqw] font-bold uppercase tracking-[0.2em]" style={{ color: note.color }}>
            {note.caption}
          </p>
          <p className="mt-[2cqh] font-body text-[1.2cqw] font-light leading-snug text-white/85">{note.note}</p>
          {step >= 5 && (
            <p className="absolute inset-x-[1.6cqw] bottom-[2.4cqh] border-t border-white/15 pt-[1.4cqh] font-body text-[1.1cqw] italic text-[#F2C14E]">
              Objetivo de Zemo: que los Avengers se destruyan desde dentro.
            </p>
          )}
          <Corners size="0.9cqw" className="border-white/30" />
        </div>
      </div>
    </div>
  )
}
