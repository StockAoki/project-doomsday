import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { useRef, useState, type PointerEvent as ReactPointerEvent } from 'react'
import { EASE } from '../../../animations/presets'
import { audio } from '../../../engine/audio'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { Corners } from '../../../scenes/kit/Kit'
import { usePrevStep } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { AssetOr } from '../c03/GemIcon'
import { HydraMark } from './kit04'

/* ═══════════════════════════════════════════════════════════════
   Escena 2 · El Soldado del Invierno
   Tarjetas que alternan RECUERDOS (sepia, años 40) y EXPEDIENTES de
   HYDRA (rojo). Cada ESPACIO muestra la siguiente; las anteriores
   quedan como fotogramas en la tira inferior (clic para volver a verlas).
   A la derecha, un comparador arrastrable: 1943 ↔ Soldado del Invierno.
   ═══════════════════════════════════════════════════════════════ */

type Kind = 'memory' | 'file' | 'reveal'

const CARDS: { kind: Kind; date: string; title: string; text: string }[] = [
  { kind: 'memory', date: 'Brooklyn · años 30', title: 'Amigos inseparables', text: 'Bucky defendía al pequeño y enfermizo Steve en cada pelea.' },
  { kind: 'memory', date: 'Alpes · 1945', title: 'La caída', text: 'Luchando juntos en la guerra, Bucky cae de un tren. Steve lo cree muerto.' },
  { kind: 'file', date: 'HYDRA · expediente 17', title: 'Sujeto recuperado', text: 'Sobrevivió a la caída. HYDRA lo encontró y experimentó con él.' },
  { kind: 'file', date: 'HYDRA · prótesis', title: 'Brazo metálico', text: 'Había perdido el brazo: le instalaron uno de metal.' },
  { kind: 'file', date: 'HYDRA · activo', title: 'El Soldado del Invierno', text: 'Le borraban la memoria y lo congelaban entre misiones. Lo usaron como asesino durante décadas.' },
  { kind: 'reveal', date: 'Washington · 2014', title: '«¿Bucky?»', text: 'En plena pelea, la máscara cae. El Soldado del Invierno es su mejor amigo… y no lo reconoce.' },
  { kind: 'memory', date: 'Hasta el final', title: 'Steve no lo abandona', text: 'Deja de pelear: «Estoy contigo hasta el final». Bucky lo saca del río y desaparece.' },
]

export const BUCKY_STEPS = CARDS.length + 1

function Then() {
  return (
    <svg viewBox="0 0 200 240" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMax slice" aria-hidden>
      <rect width="200" height="240" fill="#3b2c1c" />
      <circle cx="100" cy="90" r="34" fill="#c9a77a" />
      <path d="M62 78 Q100 40 138 78 L138 70 Q100 30 62 70 Z" fill="#4a5a3a" />
      <path d="M58 76 L142 76 L136 84 L64 84 Z" fill="#3a4a2c" />
      <path d="M30 240 Q34 140 100 128 Q166 140 170 240 Z" fill="#5a4a30" />
      <path d="M86 132 L100 160 L114 132" fill="none" stroke="#2a2014" strokeWidth="4" />
    </svg>
  )
}

function Now() {
  return (
    <svg viewBox="0 0 200 240" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMax slice" aria-hidden>
      <rect width="200" height="240" fill="#0b0f14" />
      <path d="M62 70 Q100 30 138 70 L146 140 Q100 120 54 140 Z" fill="#1a1d22" />
      <circle cx="100" cy="92" r="32" fill="#7c8590" />
      <rect x="72" y="98" width="56" height="22" rx="4" fill="#15181c" />
      <rect x="80" y="80" width="40" height="8" rx="3" fill="#0b0f14" />
      <path d="M30 240 Q34 140 100 128 Q166 140 170 240 Z" fill="#1b1f25" />
      <path d="M132 136 Q172 150 176 240 L140 240 Q140 180 126 150 Z" fill="#9aa6b2" />
      <path d="M140 160 L176 172 M138 184 L178 194 M140 208 L178 216" stroke="#5f6a75" strokeWidth="2" />
      <path d="M156 146 L159 154 L167 154 L161 159 L163 167 L156 162 L149 167 L151 159 L145 154 L153 154 Z" fill="#E0281E" />
    </svg>
  )
}

export function WinterSoldier({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const prevRef = usePrevStep()
  const [shown, setShown] = useState<number | null>(null)
  const [split, setSplit] = useState(50)
  const card = step >= 1 ? Math.min(step - 1, CARDS.length - 1) : -1
  const active = shown ?? card
  const c = active >= 0 ? CARDS[active] : null

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const from = prevRef.current
      prevRef.current = step
      const reduced = prefersReducedMotion()
      if (from < 0) {
        gsap.fromTo(q('.js-head > *'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.12, ease: EASE.cine, delay: 0.4 })
        gsap.fromTo(q('.js-compare'), { autoAlpha: 0, x: 40 }, { autoAlpha: 1, x: 0, duration: 1.2, ease: EASE.cine, delay: 0.7 })
      }
      if (step > from && step >= 1) {
        setShown(null)
        const k = CARDS[Math.min(step - 1, CARDS.length - 1)].kind
        audio.sfx(k === 'file' ? 'scan' : k === 'reveal' ? 'impact' : 'reveal')
        if (k === 'reveal' && !reduced) gsap.fromTo(root.current, { x: -10 }, { x: 0, duration: 0.8, ease: 'elastic.out(1.2, 0.25)' })
        if (step - 1 === 2) setSplit(20)
        if (step - 1 === 5) setSplit(80)
      }
    },
    { scope: root, dependencies: [step] },
  )

  // Entrada de cada tarjeta
  useGSAP(
    () => {
      if (active < 0) return
      const reduced = prefersReducedMotion()
      const kind = CARDS[active].kind
      if (kind === 'file' && !reduced) {
        gsap.fromTo('.js-card', { autoAlpha: 0, x: 30, skewX: -8 }, { autoAlpha: 1, x: 0, skewX: 0, duration: 0.5, ease: 'steps(5)' })
      } else {
        gsap.fromTo('.js-card', { autoAlpha: 0, y: 20, filter: reduced ? 'none' : 'blur(8px) sepia(1)' }, { autoAlpha: 1, y: 0, filter: 'blur(0px) sepia(0)', duration: 1.1, ease: EASE.cine })
      }
      gsap.fromTo('.js-card-line', { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.12, delay: 0.25, ease: EASE.cine })
    },
    { scope: root, dependencies: [active] },
  )

  const drag = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.buttons !== 1 && e.type !== 'pointerdown') return
    const b = e.currentTarget.getBoundingClientRect()
    setSplit(Math.min(100, Math.max(0, ((e.clientX - b.left) / b.width) * 100)))
  }

  const memory = c?.kind === 'memory'
  const reveal = c?.kind === 'reveal'

  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <div className="js-head absolute left-[5cqw] top-[9cqh]">
        <p className="invisible font-hud text-[0.85cqw] font-bold uppercase tracking-[0.45em] text-[#8FA3B8]">James Buchanan Barnes</p>
        <h2 className="invisible mt-[0.8cqh] font-display text-[4.2cqw] uppercase leading-none text-white">El Soldado del Invierno</h2>
      </div>

      {/* Tarjeta activa */}
      <div className="absolute left-[5cqw] top-[27cqh] w-[48cqw]">
        {c ? (
          <div
            key={active}
            className="js-card relative overflow-hidden px-[2.4cqw] py-[3.4cqh]"
            style={{
              background: memory ? 'linear-gradient(160deg, #3b2c1c, #1d150d)' : reveal ? 'linear-gradient(160deg, #1b2330, #0b0f14)' : 'linear-gradient(160deg, #2a0705, #120202)',
              boxShadow: memory ? 'inset 0 0 4cqw rgb(0 0 0 / 0.6)' : `inset 0 0 0 1px ${reveal ? '#8FA3B866' : '#E0281E66'}`,
              filter: memory ? 'sepia(0.35)' : undefined,
            }}
          >
            {c.kind === 'file' && <HydraMark className="absolute -right-[2cqw] -top-[3cqh] size-[14cqw] opacity-15" />}
            <p className={`js-card-line font-hud text-[0.85cqw] font-bold uppercase tracking-[0.4em] ${memory ? 'text-[#E8C99A]' : reveal ? 'text-[#BFD3E6]' : 'text-[#FF7A5C]'}`}>
              {memory ? '◷ Recuerdo · ' : reveal ? '◉ ' : '■ Expediente · '}
              {c.date}
            </p>
            <h3 className={`js-card-line mt-[1.4cqh] uppercase leading-none text-white ${memory ? 'font-regal text-[3cqw]' : 'font-display text-[3.4cqw]'}`}>{c.title}</h3>
            <p className={`js-card-line mt-[1.8cqh] text-[1.45cqw] leading-snug ${memory ? 'font-body italic text-[#F1E2C6]' : 'font-body text-white/85'}`}>{c.text}</p>
            {c.kind === 'file' && (
              <p className="js-card-line mt-[2cqh] inline-block -rotate-3 border-[0.2cqw] border-[#E0281E] px-[0.8cqw] font-display text-[1.4cqw] uppercase text-[#E0281E]">Propiedad de HYDRA</p>
            )}
            {active === CARDS.length - 1 && (
              <p className="js-card-line mt-[2cqh] font-hud text-[0.85cqw] font-bold uppercase tracking-[0.3em] text-[#F2C14E]">Clave para entender Civil War</p>
            )}
            <Corners size="1cqw" className={memory ? 'border-[#E8C99A]/50' : 'border-white/30'} />
          </div>
        ) : (
          <p className="font-body text-[1.4cqw] font-light italic text-white/60">El mejor amigo de Steve Rogers.</p>
        )}
      </div>

      {/* Tira de fotogramas */}
      <div className="absolute bottom-[10cqh] left-[5cqw] flex gap-[0.6cqw]">
        {CARDS.map((k, i) => {
          const visible = i <= card
          const on = i === active
          const col = k.kind === 'memory' ? '#E8C99A' : k.kind === 'reveal' ? '#BFD3E6' : '#E0281E'
          return (
            <button
              key={k.title}
              type="button"
              disabled={!visible}
              onClick={(e) => {
                setShown(i)
                audio.sfx('select')
                e.currentTarget.blur()
              }}
              className="h-[5.4cqh] w-[6.2cqw] border transition-all disabled:opacity-10"
              style={{ borderColor: on ? col : 'rgb(255 255 255 / 0.15)', background: visible ? `${col}22` : 'transparent' }}
            >
              <span className="font-hud text-[0.62cqw] font-bold uppercase tracking-[0.15em]" style={{ color: col }}>
                {k.kind === 'memory' ? 'Recuerdo' : k.kind === 'reveal' ? '¿Bucky?' : 'HYDRA'}
              </span>
            </button>
          )
        })}
      </div>

      {/* Comparador */}
      <div className="js-compare invisible absolute bottom-[10cqh] right-[5cqw] top-[12cqh] w-[34cqw]">
        <div className="relative h-full w-full cursor-ew-resize touch-none overflow-hidden select-none" onPointerDown={drag} onPointerMove={drag}>
          <AssetOr src="images/acto-1/c04/soldado-invierno.jpg" alt="El Soldado del Invierno" className="absolute inset-0 h-full w-full" fallback={<Now />} />
          <div className="absolute inset-0 transition-[clip-path] duration-200 ease-out" style={{ clipPath: `inset(0 ${100 - split}% 0 0)`, filter: 'sepia(0.7) contrast(1.05)' }}>
            <AssetOr src="images/acto-1/c04/bucky-1943.jpg" alt="Bucky Barnes en 1943" className="absolute inset-0 h-full w-full" fallback={<Then />} />
          </div>
          <div className="pointer-events-none absolute inset-y-0 w-[0.2cqw] bg-white/80 transition-[left] duration-200 ease-out" style={{ left: `${split}%`, boxShadow: '0 0 1cqw rgb(255 255 255 / 0.6)' }}>
            <span className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/70 bg-black/70 px-[0.5cqw] py-[0.6cqh] font-hud text-[0.8cqw] font-bold text-white">⟷</span>
          </div>
          <p className="pointer-events-none absolute bottom-[1.6cqh] left-[1cqw] font-regal text-[1.2cqw] text-[#F1E2C6]">1943</p>
          <p className="pointer-events-none absolute bottom-[1.6cqh] right-[1cqw] font-hud text-[0.85cqw] font-bold uppercase tracking-[0.3em] text-[#FF7A5C]">Activo de HYDRA</p>
        </div>
        <p className="mt-[1cqh] text-center font-hud text-[0.72cqw] font-bold uppercase tracking-[0.3em] text-white/40">Arrastra para comparar</p>
        <Corners size="1.2cqw" className="border-white/40" />
      </div>
    </div>
  )
}
