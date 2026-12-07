import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { useRef, useState, type PointerEvent as ReactPointerEvent } from 'react'
import { EASE } from '../../../animations/presets'
import { audio } from '../../../engine/audio'
import { useStore } from '../../../lib/createStore'
import { Corners } from '../../../scenes/kit/Kit'
import { usePrevStep, useStepReveal } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { decisions, SIDE_COLOR } from './decisions'

/* ═══════════════════════════════════════════════════════════════
   Escena 8 · Los Acuerdos de Sokovia (Capitán América: Civil War)
   1–4  Contexto (daños, Lagos, los Acuerdos, supervisión)
   5    Dos posiciones: Tony y Steve (sin declarar ninguna correcta)
   6    La decisión de Fio: firmar (dibujando su firma) o no firmar.
        Se guarda en LocalStorage (doomsday:c04) y se usa en la escena 11.
   ═══════════════════════════════════════════════════════════════ */

const CONTEXT = [
  { tag: 'Daños', text: 'Nueva York, Washington, Sokovia… Cada batalla de los Avengers dejó destrucción y víctimas.' },
  { tag: 'Lagos', text: 'En Lagos, al detener un robo, una explosión desviada por Wanda mata a varias personas inocentes.' },
  { tag: 'Acuerdos', text: 'Los gobiernos responden con los Acuerdos de Sokovia, firmados por 117 países.' },
  { tag: 'Supervisión', text: 'Los Avengers solo podrían actuar cuando un panel de las Naciones Unidas lo autorizara.' },
]

export const ACCORDS_STEPS = 7

const ARTICLES = [
  'Los Avengers dejan de ser una organización privada.',
  'Actuarán bajo la supervisión de un panel de las Naciones Unidas.',
  'Solo intervendrán cuando ese panel lo autorice.',
  'Quien no firme deberá retirarse.',
]

const IRON = SIDE_COLOR.iron
const CAP = SIDE_COLOR.cap

export function Accords({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useStepReveal(root, step)
  const prevRef = usePrevStep()
  const d = useStore(decisions)
  const [strokes, setStrokes] = useState<string[]>([])
  const drawing = useRef<{ pts: [number, number][]; len: number } | null>(null)
  const [live, setLive] = useState('')
  const [inkLen, setInkLen] = useState(0)
  const canDecide = step >= 6

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const from = prevRef.current
      prevRef.current = step
      if (from < 5 && step >= 5) {
        const tl = gsap.timeline({ defaults: { ease: EASE.cine } })
        tl.to(q('.js-context'), { autoAlpha: 0, x: -30, duration: 0.6, ease: EASE.in })
          .set(q('.js-positions'), { autoAlpha: 1 })
          .fromTo(q('.js-pos'), { autoAlpha: 0, x: -40 }, { autoAlpha: 1, x: 0, duration: 0.9, stagger: 0.25 })
          .add(() => audio.sfx('reveal'), '<')
        if (from < 0) tl.progress(1)
      }
      if (from < 6 && step >= 6) {
        gsap.fromTo(q('.js-sign-zone'), { autoAlpha: 0.3 }, { autoAlpha: 1, duration: 0.8, delay: from < 0 ? 0 : 0.3 })
      }
    },
    { scope: root, dependencies: [step] },
  )

  useGSAP(
    () => {
      if (!d.accords) return
      gsap.fromTo('.js-stamp', { scale: 2.4, autoAlpha: 0, rotation: -30 }, { scale: 1, autoAlpha: 1, rotation: -10, duration: 0.45, ease: 'back.out(2)' })
      gsap.fromTo('.js-verdict', { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.7, delay: 0.3 })
    },
    { scope: root, dependencies: [d.accords] },
  )

  // Firma
  const local = (e: ReactPointerEvent<SVGSVGElement>) => {
    const b = e.currentTarget.getBoundingClientRect()
    return [((e.clientX - b.left) / b.width) * 300, ((e.clientY - b.top) / b.height) * 80] as [number, number]
  }
  const down = (e: ReactPointerEvent<SVGSVGElement>) => {
    if (!canDecide || d.accords) return
    e.currentTarget.setPointerCapture(e.pointerId)
    drawing.current = { pts: [local(e)], len: 0 }
  }
  const move = (e: ReactPointerEvent<SVGSVGElement>) => {
    const dr = drawing.current
    if (!dr) return
    const p = local(e)
    const last = dr.pts[dr.pts.length - 1]
    dr.len += Math.hypot(p[0] - last[0], p[1] - last[1])
    dr.pts.push(p)
    setLive(`M${dr.pts.map((x) => `${x[0].toFixed(1)} ${x[1].toFixed(1)}`).join(' L')}`)
  }
  const up = () => {
    const dr = drawing.current
    if (!dr) return
    drawing.current = null
    if (dr.pts.length > 1) {
      setStrokes((s) => [...s, `M${dr.pts.map((x) => `${x[0].toFixed(1)} ${x[1].toFixed(1)}`).join(' L')}`])
      setInkLen((l) => l + dr.len)
    }
    setLive('')
  }

  const sign = () => {
    decisions.set({ accords: 'firmar', signature: strokes.join(' ') })
    audio.sfx('impact')
  }
  const refuse = () => {
    decisions.set({ accords: 'no-firmar', signature: null })
    audio.sfx('impact')
  }
  const reset = () => {
    decisions.set({ accords: null, signature: null })
    setStrokes([])
    setInkLen(0)
    audio.sfx('select')
  }

  const signedInk = d.accords === 'firmar' ? (d.signature ?? strokes.join(' ')) : strokes.join(' ')

  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      {/* Columna izquierda: contexto → posiciones */}
      <div className="absolute left-[5cqw] top-[9cqh] w-[40cqw]">
        <p data-at="0" data-fx="fade" className="reveal-block font-hud text-[0.85cqw] font-bold uppercase tracking-[0.45em] text-[var(--act-accent)]">
          Capitán América: Civil War · 2016
        </p>
        <h2 data-at="0" data-fx="mask" className="reveal-block mt-[1cqh] font-display text-[4cqw] uppercase leading-none text-white">
          Los Acuerdos de Sokovia
        </h2>
        <div className="relative mt-[3cqh]">
          <ol className="js-context flex flex-col gap-[1.8cqh]">
            {CONTEXT.map((c, i) => (
              <li key={c.tag} data-at={i + 1} data-fx="slide-left" className="reveal-block flex gap-[1cqw]">
                <span className="w-[6.4cqw] shrink-0 pt-[0.3cqh] text-right font-hud text-[0.8cqw] font-bold uppercase tracking-[0.16em] text-[var(--act-glow)]">{c.tag}</span>
                <span className="font-body text-[1.22cqw] font-light leading-snug text-white/85">{c.text}</span>
              </li>
            ))}
          </ol>
          <div className="js-positions invisible absolute inset-x-0 top-0 flex flex-col gap-[2cqh]">
            {[
              { who: 'Tony Stark', color: IRON, title: 'Necesitamos límites', text: 'Se siente responsable de Ultrón y de Sokovia. Cree que, sin supervisión, los Avengers no son mejores que aquello contra lo que luchan.' },
              { who: 'Steve Rogers', color: CAP, title: 'Necesitamos libertad', text: 'Vio a HYDRA esconderse dentro de S.H.I.E.L.D. Teme que la política decida cuándo se puede salvar a alguien… y cuándo no.' },
            ].map((p) => (
              <div key={p.who} className="js-pos relative border-l-[0.3cqw] bg-black/55 px-[1.6cqw] py-[1.8cqh]" style={{ borderColor: p.color }}>
                <p className="font-hud text-[0.8cqw] font-bold uppercase tracking-[0.4em]" style={{ color: p.color }}>
                  {p.who}
                </p>
                <p className="mt-[0.6cqh] font-display text-[2cqw] uppercase leading-none text-white">{p.title}</p>
                <p className="mt-[1cqh] font-body text-[1.15cqw] font-light leading-snug text-white/85">{p.text}</p>
              </div>
            ))}
            <p className="js-pos font-hud text-[0.8cqw] font-bold uppercase tracking-[0.3em] text-white/45">Los dos tienen razones. Los dos corren riesgos.</p>
          </div>
        </div>
      </div>

      {/* Documento */}
      <div data-at="0" data-fx="rise" className="reveal-block absolute bottom-[9cqh] right-[5cqw] top-[9cqh] w-[42cqw]">
        <div className="relative h-full overflow-hidden px-[2.6cqw] py-[3cqh] text-[#2a2418]" style={{ background: 'linear-gradient(170deg, #efe8d6, #d9cfb4)', boxShadow: '0 2cqh 5cqh rgb(0 0 0 / 0.6)' }}>
          <div className="text-center">
            <p className="font-hud text-[0.75cqw] font-bold uppercase tracking-[0.45em] text-[#6b5d3e]">Naciones Unidas · Viena</p>
            <h3 className="mt-[0.8cqh] font-regal text-[2.2cqw] font-bold uppercase leading-none">Acuerdos de Sokovia</h3>
            <p className="mt-[0.6cqh] font-body text-[0.9cqw] italic text-[#6b5d3e]">Ratificados por 117 países</p>
          </div>
          <ol className="mt-[2.4cqh] flex flex-col gap-[1.2cqh] border-y border-[#6b5d3e]/40 py-[1.8cqh]">
            {ARTICLES.map((a, i) => (
              <li key={a} className="flex gap-[0.8cqw] font-body text-[1.05cqw] leading-snug">
                <span className="font-regal font-bold">Art. {i + 1}.</span>
                <span>{a}</span>
              </li>
            ))}
          </ol>

          <div className="js-sign-zone mt-[2.2cqh]" style={{ opacity: canDecide ? 1 : 0.35 }}>
            <p className="font-hud text-[0.72cqw] font-bold uppercase tracking-[0.35em] text-[#6b5d3e]">
              {canDecide ? (d.accords ? 'Decisión registrada' : 'Firma aquí con el ratón… o niégate') : 'Firma del Avenger'}
            </p>
            <div className="relative mt-[0.8cqh] h-[11cqh] border-b-2 border-[#2a2418]/60">
              <svg viewBox="0 0 300 80" preserveAspectRatio="none" className={`absolute inset-0 h-full w-full touch-none ${canDecide && !d.accords ? 'cursor-crosshair' : ''}`} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
                <path d={`${signedInk} ${live}`} fill="none" stroke="#1b2a6b" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
              </svg>
              {d.accords && (
                <p
                  className="js-stamp pointer-events-none absolute right-[1cqw] top-1/2 -translate-y-1/2 border-[0.25cqw] px-[0.8cqw] font-display text-[2cqw] uppercase"
                  style={{ color: d.accords === 'firmar' ? IRON : CAP, borderColor: d.accords === 'firmar' ? IRON : CAP }}
                >
                  {d.accords === 'firmar' ? 'Firmado' : 'No firmado'}
                </p>
              )}
            </div>
            {canDecide && !d.accords && (
              <div className="mt-[1.6cqh] flex items-center gap-[0.8cqw]">
                <button
                  type="button"
                  disabled={inkLen < 60}
                  onClick={(e) => {
                    sign()
                    e.currentTarget.blur()
                  }}
                  className="border-2 px-[1.2cqw] py-[0.9cqh] font-hud text-[0.85cqw] font-bold uppercase tracking-[0.25em] transition-opacity disabled:opacity-35"
                  style={{ borderColor: IRON, color: '#7a2414' }}
                >
                  Firmar los Acuerdos
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    refuse()
                    e.currentTarget.blur()
                  }}
                  className="border-2 px-[1.2cqw] py-[0.9cqh] font-hud text-[0.85cqw] font-bold uppercase tracking-[0.25em]"
                  style={{ borderColor: CAP, color: '#1b3a7a' }}
                >
                  No firmar
                </button>
                {strokes.length > 0 && (
                  <button
                    type="button"
                    onClick={(e) => {
                      setStrokes([])
                      setInkLen(0)
                      e.currentTarget.blur()
                    }}
                    className="ml-auto font-hud text-[0.75cqw] font-bold uppercase tracking-[0.25em] text-[#6b5d3e] underline"
                  >
                    Borrar
                  </button>
                )}
              </div>
            )}
            {d.accords && (
              <div className="js-verdict mt-[1.4cqh]">
                <p className="font-body text-[1.1cqw] leading-snug">
                  {d.accords === 'firmar'
                    ? 'Como Tony: crees que el poder necesita supervisión.'
                    : 'Como Steve: crees que los héroes deben poder decidir cuándo actuar.'}{' '}
                  <span className="italic text-[#6b5d3e]">No hay respuesta correcta.</span>
                </p>
                <button
                  type="button"
                  onClick={(e) => {
                    reset()
                    e.currentTarget.blur()
                  }}
                  className="mt-[0.8cqh] font-hud text-[0.75cqw] font-bold uppercase tracking-[0.25em] text-[#6b5d3e] underline"
                >
                  Cambiar decisión
                </button>
              </div>
            )}
          </div>
          <Corners size="1cqw" className="border-[#6b5d3e]/60" />
        </div>
      </div>
    </div>
  )
}
