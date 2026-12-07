import { useRef } from 'react'
import { useStore } from '../../../lib/createStore'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { AssetOr } from '../../acto-1/c03/GemIcon'
import { VideoSlot } from '../../acto-1/c06/kit06'
import { CAST } from '../../acto-3/c12/data12'
import { Face, Figure, ShieldIcon } from '../../acto-3/c12/kit12'
import { useBeats } from '../../acto-3/c12/useBeats'
import { OriginTag } from '../../shared/doom/OriginTag'
import { SteveTimelineComparison } from '../../shared/legacy/SteveTimelineComparison'
import { addInterp18, addTo18, c18, IVORY, MEDIA18, PAL18, SAM_BLUE, sfx18, WARM } from './data18'
import { Bench, Grain, Head18, House, Panel18, QuantumPad } from './kit18'

/* ═══════════════════════════════════════════════════════════════
   Escenas 7–9 del Capítulo 18: la decisión de Steve (de la
   plataforma cuántica a la casa y el baile con Peggy), el nuevo
   Capitán América (el banco junto al lago) y la pregunta sobre la
   línea temporal (SteveTimelineComparison: directores vs
   guionistas, sin presentar ambas como confirmadas).
   ═══════════════════════════════════════════════════════════════ */

/* ───────────── Escena 7 · La decisión de Steve ───────────── */

export const CHOICE18_STEPS = 5

export function SteveChoice({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL18.quantum, mode: 'cosmic', intensity: 0.14 })
      tl.fromTo(q('.js-quantum'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1 }, 0)
    }
    if (reached(1)) {
      deferAtmosphere({ palette: PAL18.home, mode: 'embers', intensity: 0.1 })
      tl.to(q('.js-quantum'), { autoAlpha: 0, scale: 1.4, duration: reduced ? 0.3 : 1.6 }, 0)
        .fromTo(q('.js-home'), { autoAlpha: 0 }, { autoAlpha: 1, duration: reduced ? 0.3 : 2 }, 0.4)
        .fromTo(q('.js-cam'), { scale: 1.08 }, { scale: 1, duration: reduced ? 0.3 : 10, ease: 'sine.out' }, 0)
    }
    if (reached(2)) {
      tl.fromTo(q('.js-dance'), { autoAlpha: 0 }, { autoAlpha: 1, duration: reduced ? 0.3 : 2.4 }, 0).add(() => sfx18('record'), 0.2)
      if (!reduced) tl.to(q('.js-sway'), { rotate: 3, duration: 2.4, yoyo: true, repeat: 5, ease: 'sine.inOut', transformOrigin: '50% 100%' }, 0.4)
    }
    if (reached(3)) tl.to(q('.js-home'), { autoAlpha: 0.75, duration: 1.4 }, 0)
  }, { y: 8 })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden bg-[#0a0604]">
      <div className="js-quantum invisible absolute left-[33cqw] top-[40cqh] w-[34cqw]">
        <QuantumPad className="h-[22cqh] w-full" />
      </div>
      <div className="js-home invisible absolute inset-0">
        <div className="js-cam absolute inset-0">
          <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 50% 70%, #6a4420 0%, #1a0e06 55%, #0a0604 80%)' }} />
          <House className="absolute bottom-[8cqh] left-[24cqw] h-[56cqh] w-[52cqw]" light="#FFD48A" style={{ filter: 'brightness(1.6) drop-shadow(0 0 2cqw rgb(242 194 122 / 0.25))' }} />
          <div className="js-dance invisible absolute bottom-[8.5cqh] left-[34cqw] flex h-[16cqh] w-[6cqw] items-end justify-center">
            <div className="js-sway flex h-full items-end">
              <Figure className="h-full w-[3cqw]" color="#140a04" style={{ filter: 'drop-shadow(0 0 0.5cqw #FFD48A)' }} />
              <Figure className="-ml-[0.8cqw] h-[92%] w-[2.8cqw]" color="#1c0e06" style={{ filter: 'drop-shadow(0 0 0.5cqw #FFD48A)' }} />
            </div>
          </div>
        </div>
        <AssetOr src={MEDIA18.danceStill} alt="Steve y Peggy bailan (Avengers: Endgame)" className="absolute inset-0 h-full w-full opacity-80" fallback={<span />} />
      </div>
      <Head18 kicker="Escena 7 · Avengers: Endgame" title="La decisión de Steve" tag="mcu" tone="warm" />
      <Panel18 className="js-s2 invisible absolute right-[5cqw] top-[8cqh] w-[30cqw]" title="El baile" tag="mcu">
        <p className="font-body text-[0.95cqw] leading-snug text-white/90">Steve se queda en el pasado. En la última imagen de Endgame, él y Peggy bailan en su casa: el baile que se prometieron en 1945.</p>
      </Panel18>
      <div className="pointer-events-none absolute inset-x-0 top-[24cqh] text-center">
        <p className="js-s3 invisible font-regal text-[2.6cqw] font-bold uppercase leading-none" style={{ color: IVORY, textShadow: '0 0 1.6cqw #000' }}>
          Por primera vez…
        </p>
        <p className="js-s4 invisible mt-[2cqh] font-regal text-[3cqw] font-bold uppercase leading-none" style={{ color: WARM, textShadow: '0 0 1.6cqw #000' }}>
          Steve eligió vivir su propia vida.
        </p>
        <div className="js-s4 invisible mt-[1.4cqh] flex justify-center">
          <OriginTag kind="interp" />
          <span className="ml-[0.6cqw] font-mono text-[0.6cqw] uppercase tracking-[0.15em] text-white/50">Texto narrativo original de la presentación</span>
        </div>
      </div>
      <VideoSlot src={MEDIA18.dance} label="Ver el baile" />
      <Grain strength={0.8} />
    </div>
  )
}

/* ───────────── Escena 8 · El nuevo Capitán América ───────────── */

export const CAPTAIN18_STEPS = 5

export function NewCaptain({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL18.lake, mode: 'cosmic', intensity: 0.08 })
      tl.fromTo(q('.js-lake'), { autoAlpha: 0 }, { autoAlpha: 1, duration: reduced ? 0.3 : 1.6 }, 0)
    }
    if (reached(2)) {
      const el = q('.js-pass')[0] as HTMLElement | undefined
      const host = root.current
      if (el && host) {
        const dx = host.clientWidth * 0.2
        tl.fromTo(el, { x: 0, autoAlpha: 1 }, { x: dx, duration: reduced ? 0.2 : 1.8, ease: 'power2.inOut' }, 0.2)
      }
    }
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden bg-[#04070c]">
      <div className="js-lake invisible absolute inset-0">
        <div className="absolute inset-x-0 top-0 h-[52%]" style={{ background: 'linear-gradient(180deg, #1a2a3a, #3a5a6a 80%, #8aa8b8)' }} />
        <div className="absolute inset-x-0 bottom-0 h-[48%]" style={{ background: 'linear-gradient(180deg, #4a6a7a, #0a141c)' }} />
        <div className="absolute inset-x-0 top-[50%] h-[3%] bg-[#1a2a20]" />
        <AssetOr src={MEDIA18.benchStill} alt="Steve en el banco (Avengers: Endgame)" className="absolute inset-0 h-full w-full opacity-80" fallback={<span />} />
      </div>
      <Head18 kicker="Escena 8 · Avengers: Endgame" title="El nuevo Capitán América" tag="mcu" tone="cool" />
      <div className="js-s1 invisible absolute bottom-[16cqh] left-[22cqw] h-[24cqh] w-[22cqw]">
        <Bench className="h-full w-full" color="#1a2430" />
      </div>
      <div className="js-s1 invisible js-pass absolute bottom-[26cqh] left-[30cqw] h-[8cqh] w-[4.5cqw]">
        <ShieldIcon className="h-full w-full" />
      </div>
      <div className="js-s2 invisible absolute bottom-[16cqh] left-[52cqw] h-[24cqh] w-[6cqw]">
        <Figure className="h-full w-full" color="#0e1a30" style={{ filter: `drop-shadow(0 0 0.6cqw ${SAM_BLUE})` }} />
      </div>
      <div className="absolute right-[5cqw] top-[8cqh] flex w-[34cqw] flex-col gap-[1cqh]">
        <Panel18 className="js-s1 invisible" tone="cool" title="Steve ha vivido durante décadas" tag="mcu">
          <p className="font-body text-[0.92cqw] leading-snug text-white/90">Ya anciano, aparece sentado en un banco junto al lago, cerca de la plataforma.</p>
        </Panel18>
        <Panel18 className="js-s2 invisible" tone="cool" title="El legado" tag="mcu">
          <p className="font-body text-[0.92cqw] leading-snug text-white/90">Decide transmitir el legado del Capitán América: entrega el escudo a Sam.</p>
        </Panel18>
        <div className="js-s3 invisible flex gap-[0.8cqw] border border-[#3A6AD8]/50 bg-black/65 p-[0.8cqw]">
          <Face p={CAST.sam} className="h-[13cqh] w-[7cqw] shrink-0" />
          <div>
            <div className="flex items-center gap-[0.5cqw]">
              <p className="font-display text-[1.1cqw] uppercase leading-none text-white">Expediente · Sam Wilson</p>
              <OriginTag kind="mcu" short />
            </div>
            <p className="mt-[0.4cqh] font-body text-[0.84cqw] leading-snug text-white/85">En The Falcon and the Winter Soldier, Sam termina aceptando la responsabilidad y se convierte en el nuevo Capitán América (Capítulos 07 y 12).</p>
          </div>
        </div>
      </div>
      <Panel18 className="js-s4 invisible absolute bottom-[12cqh] right-[5cqw] w-[34cqw]" tone="cool" title="Lo que no se afirma" tag="interp">
        <p className="font-body text-[0.86cqw] leading-snug text-white/85">Endgame no muestra qué ocurre con Steve después de esta escena: no se afirma que haya muerto. Y su regreso anunciado no significa que sustituya a Sam.</p>
      </Panel18>
      <VideoSlot src={MEDIA18.bench} label="Ver la escena del escudo" />
    </div>
  )
}

/* ───────────── Escena 9 · ¿Qué ocurrió con la línea temporal? ───────────── */

export const TIMELINE18_STEPS = 3

export function TimelineQuestion({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const { interpSeen, eventsSeen } = useStore(c18)
  useBeats(root, step, ({ reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL18.quantum, mode: 'tva', intensity: 0.14 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden bg-[#04050a]">
      <Head18 kicker="Escena 9 · SteveTimelineComparison" title="¿Qué ocurrió con la línea temporal?" tag={['directors', 'writers']} tone="cool" />
      <SteveTimelineComparison className="js-s0 invisible absolute bottom-[11cqh] left-[5cqw] right-[5cqw] top-[18cqh]" onInterp={(id) => addInterp18(id)} onEvent={(id) => addTo18('eventsSeen', id)} />
      <p className="js-s0 invisible absolute right-[5cqw] top-[7cqh] font-mono text-[0.6cqw] uppercase tracking-[0.2em] text-white/45">
        Interpretaciones revisadas: {interpSeen.length}/2 · acontecimientos: {eventsSeen.length}
      </p>
      <div className="js-s1 invisible absolute right-[5cqw] top-[10cqh] w-[34cqw] border border-[#F2B53A]/60 bg-black/80 px-[1cqw] py-[0.6cqh]">
        <p className="font-body text-[0.82cqw] leading-snug text-white/90">Los directores y los guionistas explicaron públicamente el final de forma distinta. No son dos hechos confirmados a la vez.</p>
        <p className="js-s2 invisible mt-[0.3cqh] font-hud text-[0.72cqw] font-bold uppercase tracking-[0.15em] text-[#F2B53A]">Sin resolución oficial · material revisado el 03/12/2026</p>
      </div>
    </div>
  )
}
