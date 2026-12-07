import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { useRef } from 'react'
import { EASE } from '../../../animations/presets'
import { audio } from '../../../engine/audio'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { Corners } from '../../../scenes/kit/Kit'
import { usePrevStep } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { gemsUpTo, THANOS } from './cast'
import { Beat, ThanosGauntlet } from './kit05'

/* ═══════════════════════════════════════════════════════════════
   Escena 3 · Las primeras gemas
   El guantelete REAL de Thanos (mismo dibujo que el Capítulo 03):
   Poder (ya robada en Xandar) → Espacio (dentro del Teseracto).
   Paso 6: la Orden Negra.
   ═══════════════════════════════════════════════════════════════ */

const BEATS = [
  { k: 'Fuera de cámara', t: 'Xandar', x: 'Antes de que empiece la película, Thanos arrasa Xandar y roba la Gema del Poder a los Nova Corps.', c: '#A23BFF' },
  { k: 'La nave asgardiana', t: 'Hulk cae', x: 'Thanos ataca a los supervivientes de Asgard y derrota a Hulk en una pelea cuerpo a cuerpo.', c: '#7CFF4F' },
  { k: 'Heimdall', t: 'El último puente', x: 'Con sus últimas fuerzas, Heimdall abre el Bifrost y envía a Hulk a la Tierra para avisar a los demás.', c: '#D9B45A' },
  { k: 'Loki', t: 'El Teseracto', x: 'Para salvar la vida de Thor, Loki entrega el Teseracto. Thanos lo aplasta: dentro estaba la Gema del Espacio.', c: '#3D8BFF' },
  { k: 'Caídos', t: 'Heimdall y Loki', x: 'Thanos mata a Heimdall. Loki intenta engañarlo y apuñalarlo… y también muere.', c: '#9AA3AD' },
  { k: 'Thor', t: 'A la deriva', x: 'La nave estalla. Thor queda flotando solo en el espacio.', c: '#9FD3FF' },
  { k: 'Sus hijos', t: 'La Orden Negra', x: 'Los cuatro lugartenientes de Thanos salen a buscar las gemas que faltan.', c: THANOS.gold },
]

export const FIRSTGEMS_STEPS = BEATS.length

const ORDER = [
  { n: 'Ebony Maw', d: 'Telequinesis. Habla en nombre de Thanos.' },
  { n: 'Cull Obsidian', d: 'Fuerza bruta descomunal.' },
  { n: 'Proxima Midnight', d: 'Guerrera letal con lanza.' },
  { n: 'Corvus Glaive', d: 'Su arma puede herir a Vision.' },
]

export function FirstGems({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const prevRef = usePrevStep()
  const beat = BEATS[Math.min(Math.max(step, 0), BEATS.length - 1)]
  const n = step >= 3 ? 2 : 1
  const fresh = step === 3 ? 'espacio' : step === 0 ? 'poder' : null

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const reduced = prefersReducedMotion()
      const from = prevRef.current
      prevRef.current = step
      gsap.fromTo(q('.js-beat'), { autoAlpha: 0, x: reduced ? 0 : -24 }, { autoAlpha: 1, x: 0, duration: 0.9, ease: EASE.cine, delay: from < 0 ? 0.5 : 0.1 })
      if (from < 0) gsap.fromTo(q('.js-glove'), { autoAlpha: 0, scale: 0.9 }, { autoAlpha: 1, scale: 1, duration: 1.4, ease: EASE.cine, delay: 0.3 })
      if (step === 1 && from < 1 && !reduced) gsap.fromTo(root.current, { x: -10 }, { x: 0, duration: 0.8, ease: 'elastic.out(1.2, 0.2)' })
      if (step === 1 && from < 1) audio.sfx('impact')
      if (step === 2 && from < 2) {
        audio.sfx('thunder')
        gsap.fromTo(q('.js-bifrost'), { autoAlpha: 0, scaleY: 0 }, { autoAlpha: 1, scaleY: 1, duration: 0.6, transformOrigin: '50% 0%', yoyo: true, repeat: 1, repeatDelay: 0.8 })
      }
      if (step === 4 && from < 4) audio.sfx('wrong')
      if (step >= 6 && from < 6) gsap.fromTo(q('.js-order'), { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.15, ease: EASE.cine })
    },
    { scope: root, dependencies: [step] },
  )

  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <div className="absolute left-[5cqw] top-[9cqh]">
        <p className="font-hud text-[0.85cqw] font-bold uppercase tracking-[0.45em] text-[#E0B44A]">Avengers: Infinity War</p>
        <h2 className="mt-[0.8cqh] font-display text-[4cqw] uppercase leading-none text-white">Las primeras gemas</h2>
      </div>

      <div key={step} className="js-beat absolute left-[5cqw] top-[28cqh] w-[42cqw]">
        <Beat kicker={beat.k} title={beat.t} text={beat.x} color={beat.c} />
        {step === 4 && (
          <p className="mt-[1.6cqh] font-hud text-[0.8cqw] font-bold uppercase tracking-[0.3em] text-white/50">Mueren antes del chasquido · no son víctimas de él</p>
        )}
      </div>

      <div className="js-bifrost invisible pointer-events-none absolute left-[24cqw] top-0 h-[60cqh] w-[2cqw]" style={{ background: 'linear-gradient(180deg, #ff5a5a, #ffd23f, #2fe07a, #3d8bff, #a23bff)', filter: 'blur(6px)' }} />

      <ThanosGauntlet gems={gemsUpTo(n)} fresh={fresh} className="js-glove absolute right-[8cqw] top-[10cqh] h-[70cqh]" />

      {step >= 6 && (
        <div className="absolute bottom-[10cqh] left-[5cqw] grid w-[52cqw] grid-cols-4 gap-[0.8cqw]">
          {ORDER.map((o) => (
            <div key={o.n} className="js-order invisible relative border border-[#E0B44A]/40 bg-black/60 px-[0.9cqw] py-[1.4cqh]">
              <p className="font-display text-[1.3cqw] uppercase leading-none text-white">{o.n}</p>
              <p className="mt-[0.6cqh] font-body text-[0.95cqw] leading-snug text-white/75">{o.d}</p>
              <Corners size="0.6cqw" className="border-[#E0B44A]/60" />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
