import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { useRef, useState } from 'react'
import { EASE } from '../../../animations/presets'
import { audio } from '../../../engine/audio'
import { Corners } from '../../../scenes/kit/Kit'
import { usePrevStep } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'

/* ═══════════════════════════════════════════════════════════════
   Escena 4 · La advertencia
   Mapa de acontecimientos simultáneos: cada carril es un lugar y las
   fichas se mueven de uno a otro con cada ESPACIO. Así se ve cómo los
   héroes se separan en grupos. Clic en una ficha: quién es.
   ═══════════════════════════════════════════════════════════════ */

export const WARNING_STEPS = 6

const LANES = ['Nueva York · Sanctum Sanctorum', 'Nave de Ebony Maw', 'Escocia', 'Rumbo a Wakanda']

interface Tok {
  id: string
  label: string
  color: string
  info: string
  /** Posición por paso: [carril, x %] o null si aún no aparece. */
  at: ([number, number] | null)[]
  enemy?: boolean
}

const TOKS: Tok[] = [
  { id: 'bruce', label: 'BB', color: '#7CFF4F', info: 'Bruce Banner: cae del cielo y ya no consigue transformarse en Hulk.', at: [[0, 14], [0, 14], [0, 14], [0, 18], [0, 18], [3, 30]] },
  { id: 'strange', label: 'DS', color: '#2FE07A', info: 'Doctor Strange: protege la Gema del Tiempo con un hechizo.', at: [[0, 24], [0, 24], [0, 30], [1, 36], [1, 36], [1, 36]] },
  { id: 'wong', label: 'WO', color: '#E0B44A', info: 'Wong: compañero de Strange y guardián del Sanctum.', at: [[0, 32], [0, 32], [0, 36], [0, 30], [0, 30], [0, 30]] },
  { id: 'tony', label: 'IM', color: '#E0A42B', info: 'Tony Stark: guarda el teléfono que le envió Steve… sin decidirse a usarlo.', at: [null, [0, 44], [0, 46], [1, 48], [1, 48], [1, 48]] },
  { id: 'peter', label: 'SM', color: '#E33B3B', info: 'Peter Parker: salta del autobús escolar para ayudar.', at: [null, null, [0, 58], [1, 60], [1, 60], [1, 60]] },
  { id: 'maw', label: 'EM', color: '#C9A2FF', info: 'Ebony Maw: viene a por la Gema del Tiempo.', enemy: true, at: [null, null, [0, 74], [1, 22], [1, 22], [1, 22]] },
  { id: 'cull', label: 'CO', color: '#C9A2FF', info: 'Cull Obsidian: la fuerza bruta de la Orden Negra.', enemy: true, at: [null, null, [0, 84], [0, 84], null, null] },
  { id: 'wanda', label: 'SW', color: '#E0315C', info: 'Wanda: vivía escondida con Vision.', at: [null, null, null, null, [2, 24], [3, 44]] },
  { id: 'vision', label: 'VI', color: '#E0436B', info: 'Vision: herido por la Orden Negra.', at: [null, null, null, null, [2, 32], [3, 52]] },
  { id: 'steve', label: 'CA', color: '#4F86FF', info: 'Steve Rogers: llega con Natasha y Sam, todavía fugitivos.', at: [null, null, null, null, [2, 52], [3, 64]] },
  { id: 'nat', label: 'BW', color: '#FF5A5F', info: 'Natasha Romanoff.', at: [null, null, null, null, [2, 60], [3, 72]] },
  { id: 'sam', label: 'FA', color: '#C24A3A', info: 'Sam Wilson, Falcon.', at: [null, null, null, null, [2, 68], [3, 80]] },
]

const TEXT = [
  { t: '«Thanos viene»', d: 'Bruce se estrella en el Sanctum Sanctorum de Nueva York. Strange y Wong lo escuchan.' },
  { t: 'El teléfono', d: 'Strange llama a Tony. Bruce le pide que avise a Steve, pero los Avengers siguen divididos: Tony mira el teléfono… y no llama.' },
  { t: 'La Orden Negra', d: 'Ebony Maw y Cull Obsidian aterrizan en Nueva York. Peter Parker se une a la pelea.' },
  { t: 'La Gema del Tiempo', d: 'Maw se lleva a Strange en su nave. Tony y Peter se cuelan a bordo. Wong vuelve a proteger el Sanctum.' },
  { t: 'Mientras tanto, en Escocia', d: 'Atacan a Wanda y Vision. Steve, Natasha y Sam aparecen para salvarlos. Bruce, por fin, usa el teléfono de Steve.' },
  { t: 'Separados', d: 'Unos viajan al espacio sin saberlo; otros ponen rumbo a Wakanda. Ya no luchan juntos.' },
]

export function Warning({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const prevRef = usePrevStep()
  const [info, setInfo] = useState<Tok | null>(null)
  const s = Math.min(Math.max(step, 0), WARNING_STEPS - 1)

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const from = prevRef.current
      prevRef.current = step
      const instant = from < 0
      TOKS.forEach((t) => {
        const p = t.at[s]
        const el = q(`[data-tok="${t.id}"]`)
        if (!p) {
          gsap.to(el, { autoAlpha: 0, scale: 0.4, duration: instant ? 0 : 0.5 })
          return
        }
        const vars = { left: `${p[1]}%`, top: `${12.5 + p[0] * 25}%` }
        const wasHidden = from >= 0 ? !t.at[Math.min(Math.max(from, 0), WARNING_STEPS - 1)] : true
        if (wasHidden) gsap.fromTo(el, { ...vars, autoAlpha: 0, scale: 1.8 }, { autoAlpha: 1, scale: 1, duration: 0.6, ease: 'back.out(2)', delay: instant ? 0.6 : 0.2 })
        else gsap.to(el, { ...vars, autoAlpha: 1, scale: 1, duration: 1.4, ease: 'power3.inOut' })
      })
      gsap.fromTo(q('.js-text'), { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.8, ease: EASE.cine, delay: instant ? 0.4 : 0.2 })
      if (s === 1) gsap.fromTo(q('.js-phone'), { autoAlpha: 0, scale: 0.5 }, { autoAlpha: 1, scale: 1, duration: 0.6, ease: 'back.out(2)' })
      if (s === 4 && from < 4) {
        gsap.fromTo(q('.js-call'), { strokeDashoffset: 300, autoAlpha: 1 }, { strokeDashoffset: 0, duration: 1.4, ease: 'power2.inOut', delay: 0.8 })
        audio.sfx('scan')
      }
      if (s === 2 && from < 2) audio.sfx('alarm')
      if (s === 3 && from < 3) audio.sfx('whoosh')
    },
    { scope: root, dependencies: [step] },
  )

  const tx = TEXT[s]

  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <div className="absolute left-[5cqw] top-[8cqh]">
        <p className="font-hud text-[0.85cqw] font-bold uppercase tracking-[0.45em] text-[#2FE07A]">Acontecimientos simultáneos</p>
        <h2 className="mt-[0.6cqh] font-display text-[3.6cqw] uppercase leading-none text-white">La advertencia</h2>
      </div>

      {/* Mapa de carriles */}
      <div className="absolute bottom-[10cqh] left-[5cqw] top-[20cqh] w-[60cqw]">
        {LANES.map((l, i) => (
          <div key={l} className="absolute inset-x-0 border-t border-white/10" style={{ top: `${i * 25}%`, height: '25%', background: i % 2 ? 'rgb(255 255 255 / 0.02)' : undefined }}>
            <span className="absolute left-[0.6cqw] top-[0.6cqh] font-hud text-[0.68cqw] font-bold uppercase tracking-[0.3em] text-white/40">{l}</span>
          </div>
        ))}
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full">
          <path className="js-call" d="M18 12.5 Q30 40 52 62.5" fill="none" stroke="#F2C14E" strokeWidth="0.6" strokeDasharray="300" strokeDashoffset="300" vectorEffect="non-scaling-stroke" style={{ visibility: s === 4 ? 'visible' : 'hidden' }} />
        </svg>
        {TOKS.map((t) => (
          <button
            key={t.id}
            type="button"
            data-tok={t.id}
            onClick={(e) => {
              setInfo(t)
              audio.sfx('select')
              e.currentTarget.blur()
            }}
            className="invisible absolute grid size-[3cqw] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 font-hud text-[0.8cqw] font-bold text-black transition-shadow hover:shadow-[0_0_1cqw_white]"
            style={{ background: t.color, borderColor: t.enemy ? '#5B2A86' : '#ffffff' }}
          >
            {t.label}
          </button>
        ))}
        {s >= 1 && s <= 3 && (
          <span className="js-phone absolute font-hud text-[0.7cqw] font-bold uppercase tracking-[0.15em] text-[#F2C14E]" style={{ left: '40%', top: '20%' }}>
            ☎ teléfono de Steve
          </span>
        )}
      </div>

      {/* Narración */}
      <div className="absolute right-[5cqw] top-[20cqh] w-[26cqw]">
        <div key={s} className="js-text relative border border-white/15 bg-black/55 px-[1.6cqw] py-[2.4cqh]">
          <p className="font-hud text-[0.75cqw] font-bold uppercase tracking-[0.35em] text-[#2FE07A]">
            {s + 1} / {WARNING_STEPS}
          </p>
          <p className="mt-[0.8cqh] font-display text-[2.2cqw] uppercase leading-none text-white">{tx.t}</p>
          <p className="mt-[1.4cqh] font-body text-[1.2cqw] font-light leading-snug text-white/85">{tx.d}</p>
          <Corners size="0.8cqw" className="border-white/30" />
        </div>
        {info && (
          <div className="mt-[2cqh] border-l-[0.25cqw] bg-black/50 px-[1.2cqw] py-[1.2cqh]" style={{ borderColor: info.color }}>
            <p className="font-body text-[1.1cqw] text-white/85">{info.info}</p>
          </div>
        )}
        <p className="mt-[2cqh] font-hud text-[0.72cqw] font-bold uppercase tracking-[0.3em] text-white/40">Clic en una ficha para saber quién es</p>
      </div>
    </div>
  )
}
