import { gsap } from 'gsap'
import { useEffect, useRef, useState } from 'react'
import { setAtmosphere } from '../../../engine/atmosphere'
import { audio } from '../../../engine/audio'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { AssetOr } from '../../acto-1/c03/GemIcon'
import { VideoSlot } from '../../acto-1/c06/kit06'
import { useSteps } from '../../acto-1/c06/useSteps'
import { createLoomCtl, setLoom } from '../../shared/loki/loomModel'
import { MultiverseTree, type TreeMarker } from '../../shared/loki/MultiverseTree'
import { TemporalLoom } from '../../shared/loki/TemporalLoom'
import { createTreeCtl, setTree } from '../../shared/loki/treeModel'
import { Portrait, Source, TvaHead } from '../../shared/tva/TvaKit'
import { TVA } from '../../shared/tva/tvaTheme'
import { CAST, CAST_DIR, EMERALD, EVOLUTION, GOLD, markOnce, PAL10 } from './data10'

/* ═══════════════════════════════════════════════════════════════
   Escenas 25–30 del Capítulo 10: un propósito glorioso, la
   destrucción del Telar, el árbol multiversal, de villano a
   protector, la nueva TVA y Loki está solo.
   ═══════════════════════════════════════════════════════════════ */

/* ───────────── Escena 25 · Un propósito glorioso ───────────── */

export const GLORIOUS_STEPS = 7

export function GloriousPurpose({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useSteps(
    root,
    step,
    ({ tl, q, reached, reduced }) => {
      const d = reduced ? 0.3 : 1
      if (reached(0)) {
        deferAtmosphere({ palette: PAL10.tva, mode: 'tva', intensity: 0.08, energy: 0 })
        tl.fromTo(q('.js-hall'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 3 * d })
      }
      if (reached(1)) tl.fromTo(q('.js-figure'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.6 * d }).fromTo(q('.js-door'), { attr: { x: 795, width: 10 } }, { attr: { x: 720, width: 160 }, duration: 2 * d, ease: 'power2.inOut' }, '<')
      if (reached(2)) tl.to(q('.js-suit'), { autoAlpha: 0, y: 40, duration: 1.6 * d, ease: 'power2.in' })
      if (reached(3)) {
        tl.add(() => setAtmosphere({ palette: PAL10.shift, mode: 'embers', intensity: 0.2 }))
          .to(q('.js-figure'), { scale: 1.7, y: 60, duration: 4 * d, ease: 'power1.inOut', transformOrigin: '50% 100%', smoothOrigin: false })
          .to(q('.js-sky stop:first-child'), { attr: { 'stop-color': '#1a6a3a' }, duration: 4 * d }, '<')
          .to(q('.js-sky stop:last-child'), { attr: { 'stop-color': '#020604' }, duration: 4 * d }, '<')
          .to(q('.js-rail'), { stroke: EMERALD, duration: 4 * d }, '<')
      }
      if (reached(4)) tl.fromTo(q('.js-cape'), { autoAlpha: 0, scaleY: 0.3 }, { autoAlpha: 1, scaleY: 1, duration: 2 * d, transformOrigin: '50% 0%', smoothOrigin: false }).to(q('.js-body'), { fill: '#0c2a16', duration: 2 * d }, '<')
      if (reached(5)) {
        tl.add(() => setAtmosphere({ palette: PAL10.emerald, energy: 0.4 }))
          .fromTo(q('.js-horn'), { strokeDashoffset: 300, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 2.2 * d, ease: 'power2.inOut' })
          .to(q('.js-horn'), { fillOpacity: 1, duration: 1.2 * d })
          .fromTo(q('.js-mote'), { autoAlpha: 0, y: 30 }, { autoAlpha: 0.9, y: 0, duration: 1.6 * d, stagger: 0.03 }, '<')
      }
      if (reached(6)) tl.to(q('.js-aura'), { autoAlpha: 0.22, scale: 1.2, duration: 2.4 * d, transformOrigin: '50% 50%', smoothOrigin: false }).fromTo(q('.js-final > *'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 1.4, stagger: 0.8 })
    },
    { delay: 1 },
  )
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden bg-black">
      <div className="js-hall invisible absolute inset-0">
        <AssetOr
          src="images/acto-2/c10/proposito-glorioso.jpg"
          alt=""
          className="absolute inset-0 h-full w-full opacity-60"
          fallback={
            <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
              <defs>
                <linearGradient className="js-sky" id="glory-sky" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#5a2a0a" />
                  <stop offset="1" stopColor="#0a0402" />
                </linearGradient>
                <radialGradient id="glory-door">
                  <stop offset="0" stopColor="#FFF0D0" />
                  <stop offset="1" stopColor="#FFB43A" stopOpacity="0" />
                </radialGradient>
              </defs>
              <rect width="1600" height="900" fill="url(#glory-sky)" />
              {Array.from({ length: 9 }, (_, i) => (
                <line key={i} className="js-rail" x1={i * 200} y1={i % 2 ? 0 : 900} x2="800" y2="420" stroke={TVA.orange} strokeOpacity="0.35" strokeWidth="3" />
              ))}
              <circle cx="800" cy="420" r="220" fill="url(#glory-door)" opacity="0.6" />
              <rect className="js-door" x="795" y="300" width="10" height="240" fill="#FFE6B0" opacity="0.85" />
            </svg>
          }
        />
      </div>
      <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
        <circle className="js-aura" cx="800" cy="600" r="220" fill={EMERALD} opacity="0.18" style={{ visibility: 'hidden' }} />
        {Array.from({ length: 40 }, (_, i) => (
          <circle key={i} className="js-mote" cx={620 + ((i * 47) % 360)} cy={420 + ((i * 89) % 380)} r={2 + (i % 3)} fill={i % 3 ? EMERALD : GOLD} opacity="0" />
        ))}
        <g className="js-figure" style={{ visibility: 'hidden' }}>
          <path className="js-cape" d="M770 560 L740 820 Q800 840 860 820 L830 560 Z" fill="#0a3a1a" opacity="0" />
          <path className="js-body" d="M776 820 L784 600 Q800 580 816 600 L824 820 Z" fill="#1a1208" />
          <circle cx="800" cy="570" r="18" fill="#1a1208" />
          <g className="js-suit">
            <rect x="772" y="590" width="56" height="140" rx="16" fill="#E9D6AE" opacity="0.8" />
            <circle cx="800" cy="568" r="24" fill="none" stroke="#E9D6AE" strokeWidth="5" opacity="0.8" />
          </g>
          <path className="js-horn" d="M790 556 Q772 520 756 500 Q776 524 796 548 Z M810 556 Q828 520 844 500 Q824 524 804 548 Z" fill={GOLD} fillOpacity="0" stroke={GOLD} strokeWidth="2" strokeDasharray="300" strokeDashoffset="300" />
        </g>
      </svg>
      <p className="pointer-events-none absolute left-[5cqw] top-[7cqh] font-mono text-[0.75cqw] uppercase tracking-[0.35em] text-white/50">
        {['', 'El momento crítico del Telar', 'Sin el traje protector', 'Hacia el Telar', 'Algo cambia en él', 'Un dios que acepta su carga', ''][Math.max(0, Math.min(step, 6))]}
      </p>
      <div className="js-final pointer-events-none absolute inset-x-0 top-[12cqh] text-center">
        <p className="invisible font-regal text-[1.4cqw] uppercase tracking-[0.5em] text-[#F2D27A]">Un propósito glorioso</p>
        <p className="invisible mt-[1.4cqh] font-body text-[1.2cqw] font-light italic text-white/80">Ya no es el propósito de gobernar. Es el de sostener.</p>
      </div>
      {step >= 6 && <VideoSlot src="videos/acto-2/c10/proposito-glorioso.mp4" label="Ver la escena" />}
    </div>
  )
}

/* ───────────── Escena 26 · La destrucción del Telar ───────────── */

export const DESTROY_STEPS = 5

export function LoomDestruction({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [ctl] = useState(() => createLoomCtl({ load: 1.2, threads: 160, mode: 'normal' }))
  useEffect(() => {
    const r = prefersReducedMotion()
    let tw: gsap.core.Tween | null = null
    if (step <= 0) setLoom(ctl, { mode: 'normal', burst: 0 })
    if (step === 1) {
      setLoom(ctl, { mode: 'normal' })
      tw = gsap.to(ctl, { burst: 1, duration: r ? 0.4 : 2.4, ease: 'power2.in', onComplete: () => setLoom(ctl, { mode: 'dying' }) })
      audio.sfx('thunder')
    }
    if (step === 2) setLoom(ctl, { mode: 'dying', burst: 1 })
    if (step >= 3) {
      setLoom(ctl, { mode: 'green', burst: 1 })
      audio.sfx('reveal')
    }
    return () => {
      tw?.kill()
    }
  }, [step, ctl])
  useSteps(root, step, ({ tl, q, reached, reduced }) => {
    const d = reduced ? 0.3 : 1
    if (reached(0)) {
      deferAtmosphere({ palette: PAL10.shift, mode: 'embers', intensity: 0.2 })
      tl.fromTo(q('.js-loom'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1 })
    }
    if (reached(2)) tl.add(() => setAtmosphere({ palette: PAL10.cosmic, mode: 'cosmic', intensity: 0.4 })).to(q('.js-industrial'), { autoAlpha: 0, duration: 2.4 * d })
    if (reached(3)) tl.fromTo(q('.js-hands'), { autoAlpha: 0, scale: 0.8 }, { autoAlpha: 1, scale: 1, duration: 1.2 * d })
    if (reached(4)) tl.fromTo(q('.js-msg'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.8 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <div className="js-industrial absolute inset-0" style={{ background: 'linear-gradient(180deg, #2a1a0c, #0c0703)' }} />
      <div className="js-loom invisible absolute inset-0">
        <TemporalLoom ctl={ctl} className="absolute inset-0" />
      </div>
      <svg viewBox="0 0 1600 900" className="js-hands invisible pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
        <circle cx="800" cy="470" r="60" fill={EMERALD} opacity="0.25" />
        <path d="M730 490 Q800 570 870 490" stroke={GOLD} strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.8" />
      </svg>
      <p className="pointer-events-none absolute inset-x-[5cqw] top-[7cqh] font-body text-[1.15cqw] leading-snug text-white/90">
        {
          [
            'Loki llega al Telar Temporal.',
            'Y lo destruye.',
            'Las ramificaciones pierden su energía y empiezan a morir. La maquinaria desaparece: solo queda el espacio abierto.',
            'Loki toma las líneas temporales con sus manos y, con su magia, les devuelve la energía.',
            'Los hilos grises vuelven a brillar, ahora en verde: Loki los sostiene él mismo.',
          ][Math.max(0, Math.min(step, 4))]
        }
      </p>
      <p className="js-msg invisible absolute inset-x-[16cqw] bottom-[11cqh] border border-[#3FD07A]/60 bg-black/80 px-[1.4cqw] py-[1cqh] text-center font-body text-[1.05cqw] text-white/90">Ya no hace falta una máquina: el que sostiene las líneas es Loki.</p>
      <div className="pointer-events-none absolute right-[5cqw] top-[7cqh]">
        <Source kind="canon" />
      </div>
    </div>
  )
}

/* ───────────── Escena 27 · El árbol multiversal ───────────── */

const MARKERS: TreeMarker[] = [
  { label: 'Una rama nacida tras la Ciudadela', text: 'Muchas ramas aparecieron cuando murió Aquel que Permanece. Ahora ya no se podan.' },
  { label: 'Una realidad con otra historia', text: 'Cada rama es una realidad con sus propios acontecimientos, como las que imaginamos en el Capítulo 08.' },
  { label: 'Ramas con sus propias variantes', text: 'En otras ramas pueden existir otras versiones de las mismas personas.' },
  { label: 'Ramas que siguen creciendo', text: 'El árbol no está terminado: las ramificaciones continúan.' },
  { label: 'Una realidad desconocida', text: 'No sabemos qué historias contiene. Ni la serie ni este mapa lo dicen.' },
  { label: 'Las vidas de la escena 15', text: 'En ramas como estas viven Don, la doctora, A.D. Doug y Sylvie.' },
]
export const TREE_STEPS = 5

export function TheTree({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [ctl] = useState(() => createTreeCtl({ growth: 0.04, zoom: 20, throne: 0 }))
  const [sel, setSel] = useState<number | null>(null)
  useEffect(() => {
    const r = prefersReducedMotion() ? 0.3 : 1
    const target = [{ g: 0.14 }, { g: 0.32 }, { g: 0.72 }, { g: 1, th: 1 }, { g: 1, th: 1 }][Math.max(0, Math.min(step, 4))]
    const tw = gsap.to(ctl, { growth: target.g, throne: target.th ?? 0, duration: (step === 3 ? 6 : 4) * r, ease: 'power1.inOut' })
    if (step >= 3) markOnce('treeAt')
    return () => {
      tw.kill()
    }
  }, [step, ctl])
  useSteps(root, step, ({ tl, q, reached }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL10.cosmic, mode: 'cosmic', intensity: 0.35 })
      tl.fromTo(q('.js-tree'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.4 })
    }
    if (reached(4)) tl.fromTo(q('.js-explore'), { autoAlpha: 0, x: 20 }, { autoAlpha: 1, x: 0, duration: 0.7 })
  })
  const m = sel !== null ? MARKERS[sel] : null
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <MultiverseTree ctl={ctl} className="js-tree invisible absolute inset-0" interactive={step >= 4} markers={MARKERS} selected={sel} onSelect={(i) => (setSel(i), audio.sfx('select'))} />
      <div className="pointer-events-none absolute left-[5cqw] top-[7cqh]">
        <p className="font-mono text-[0.8cqw] uppercase tracking-[0.35em] text-[#9BE38A]">Yggdrasil · inspiración</p>
        <h2 className="mt-[0.4cqh] font-display text-[3cqw] uppercase leading-none text-white" style={{ textShadow: '0 0 2cqw #000' }}>
          El árbol multiversal
        </h2>
        <p className="mt-[1cqh] max-w-[34cqw] font-body text-[1.05cqw] leading-snug text-white/80">
          {
            [
              'Al principio, solo unos pocos hilos.',
              'Loki los reúne en un tronco de energía.',
              'Las ramas crecen en todas direcciones, verdes y luminosas.',
              'Una estructura monumental. En el centro, en un trono, Loki las sostiene.',
              'Explora: arrastra para girar, usa la rueda o los botones para el zoom y toca los puntos dorados.',
            ][Math.max(0, Math.min(step, 4))]
          }
        </p>
      </div>
      <div className="js-explore invisible absolute right-[5cqw] top-[12cqh] w-[28cqw] border-l-[0.3cqw] border-[#E8C24A] bg-black/75 px-[1.2cqw] py-[1.2cqh]">
        <Source kind="sim" />
        <p className="mt-[0.6cqh] font-display text-[1.5cqw] uppercase leading-none text-white">{m ? m.label : 'Ramas de ejemplo'}</p>
        <p className="mt-[0.6cqh] font-body text-[1cqw] leading-snug text-white/85">{m ? m.text : 'Los puntos dorados son ejemplos educativos. Su posición no corresponde a universos concretos: ni la serie ni Marvel han dado un mapa oficial.'}</p>
      </div>
    </div>
  )
}

/* ───────────── Escena 28 · De villano a protector ───────────── */

export function VillainToProtector() {
  const [sel, setSel] = useState(EVOLUTION.length - 1)
  const e = EVOLUTION[sel]
  const xOf = (i: number) => 60 + (i / (EVOLUTION.length - 1)) * 1080
  const line = (k: 'power' | 'care') => EVOLUTION.map((m, i) => `${i ? 'L' : 'M'}${xOf(i)} ${200 - m[k] * 160}`).join(' ')
  return (
    <div className="relative h-full w-full overflow-hidden">
      <TvaHead code="Su evolución" title="De villano a protector" color="#9BE38A" />
      <div className="absolute inset-x-[5cqw] top-[22cqh]">
        <svg viewBox="0 0 1200 240" className="h-[26cqh] w-full" aria-hidden>
          <path d={line('power')} fill="none" stroke={TVA.orange} strokeWidth="4" />
          <path d={line('care')} fill="none" stroke={EMERALD} strokeWidth="4" />
          <line x1={(xOf(1) + xOf(2)) / 2} y1="10" x2={(xOf(1) + xOf(2)) / 2} y2="230" stroke="#fff" strokeOpacity="0.3" strokeDasharray="6 6" />
          <text x={(xOf(1) + xOf(2)) / 2 + 8} y="24" fill="#fff" fillOpacity="0.5" fontSize="14" className="font-mono">
            2012: AQUÍ SE SEPARAN LOS DOS LOKI
          </text>
        </svg>
        <div className="flex justify-between font-mono text-[0.6cqw] uppercase tracking-[0.2em]">
          <span className="text-[#FF9A5A]">— Deseo de poder</span>
          <span className="text-[#9BE38A]">— Preocupación por los demás</span>
          <span className="text-white/40">(interpretación, no datos)</span>
        </div>
        <div className="mt-[1.4cqh] grid grid-cols-7 gap-[0.6cqw]">
          {EVOLUTION.map((m, i) => (
            <button key={m.id} type="button" onClick={(x) => (setSel(i), audio.sfx('select'), x.currentTarget.blur())} className="border-t-[0.3cqw] bg-black/60 px-[0.6cqw] py-[0.8cqh] text-left" style={{ borderColor: i === sel ? '#fff' : m.who === 'variant' ? EMERALD : '#8a8a8a' }}>
              <p className="font-mono text-[0.52cqw] uppercase tracking-[0.12em] text-white/50">{m.when}</p>
              <p className="mt-[0.3cqh] font-display text-[0.95cqw] uppercase leading-tight text-white">{m.title}</p>
            </button>
          ))}
        </div>
      </div>
      <div className="absolute inset-x-[5cqw] top-[66cqh] grid grid-cols-[1.4fr_1fr] gap-[2cqw]">
        <div className="border-l-[0.3cqw] bg-black/75 px-[1.4cqw] py-[1.2cqh]" style={{ borderColor: e.who === 'variant' ? EMERALD : '#8a8a8a' }}>
          <p className="font-mono text-[0.62cqw] uppercase tracking-[0.2em]" style={{ color: e.who === 'variant' ? '#9BE38A' : '#C8C8C8' }}>
            {e.who === 'variant' ? 'El Loki de la serie (variante de 2012)' : 'Historia compartida por ambos Loki'}
          </p>
          <p className="mt-[0.4cqh] font-body text-[1.1cqw] leading-snug text-white/90">{e.text}</p>
        </div>
        <p className="font-body text-[0.92cqw] leading-snug text-white/65">El Loki del universo principal murió en Infinity War (Capítulo 05). El de la serie pasa de querer un trono para gobernar a aceptar uno de aislamiento y responsabilidad. Los fans le llaman «Dios de las Historias», un título de los cómics: la serie no lo convierte en omnipotente.</p>
      </div>
    </div>
  )
}

/* ───────────── Escena 29 · La nueva TVA ───────────── */

const NEW_TVA = [
  { t: 'Un nuevo propósito', d: 'La TVA ya no persigue ramificaciones solo por existir.', who: null },
  { t: 'Vigilar a las variantes', d: 'Ahora vigila amenazas relacionadas con variantes de Aquel que Permanece.', who: null },
  { t: 'Hunter B-15', d: 'Asume nuevas responsabilidades en la organización.', who: CAST.b15 },
  { t: 'O.B.', d: 'Sigue trabajando en la TVA.', who: CAST.ob },
  { t: 'Mobius', d: 'Decide ir a conocer, desde fuera, la vida que pudo haber tenido.', who: CAST.mobius },
  { t: 'Sylvie', d: 'Puede seguir viviendo libremente.', who: CAST.sylvie },
]
export const NEWTVA_STEPS = NEW_TVA.length + 1

export function NewTva({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useSteps(root, step, ({ tl, q, reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL10.emerald, mode: 'tva', intensity: 0.25 })
    for (let i = 0; i < NEW_TVA.length; i++) if (reached(i)) tl.fromTo(q(`[data-n="${i}"]`), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.5 })
    if (reached(NEW_TVA.length)) tl.add(() => markOnce('quantumAt')).fromTo(q('.js-report'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.7 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <TvaHead code="Después del sacrificio" title="La nueva TVA" color="#9BE38A" />
      <div className="absolute inset-x-[5cqw] top-[22cqh] grid grid-cols-3 gap-[1.2cqw]">
        {NEW_TVA.map((n, i) => (
          <div key={n.t} data-n={i} className="invisible flex gap-[0.9cqw] border-t-[0.3cqw] bg-black/70 px-[1cqw] py-[1.2cqh]" style={{ borderColor: n.who ? n.who.color : EMERALD }}>
            {n.who && <Portrait p={n.who} dir={CAST_DIR} className="h-[12cqh] w-[6cqw] shrink-0" label={false} />}
            <div>
              <p className="font-display text-[1.4cqw] uppercase leading-none text-white">{n.t}</p>
              <p className="mt-[0.6cqh] font-body text-[1cqw] leading-snug text-white/85">{n.d}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="js-report invisible absolute inset-x-[5cqw] top-[64cqh] grid grid-cols-[1.4fr_1fr] gap-[2cqw]">
        <div className="border-2 border-[#FFB43A] bg-[#1a0f04]/90 px-[1.4cqw] py-[1.2cqh]">
          <p className="font-mono text-[0.75cqw] uppercase tracking-[0.25em] text-[#FFB43A]">◆ Informe de la TVA</p>
          <p className="mt-[0.6cqh] font-body text-[1.1cqw] leading-snug text-white/90">Se detecta una variante de Aquel que Permanece en un reino adyacente a la Tierra-616. Lo veremos en una sección posterior dedicada a Quantumania.</p>
        </div>
        <p className="self-center font-body text-[0.95cqw] italic leading-snug text-white/60">Que las ramas estén a salvo de la poda no significa que hayan desaparecido todas las amenazas multiversales.</p>
      </div>
    </div>
  )
}

/* ───────────── Escena 30 · Loki está solo ───────────── */

export const ALONE_STEPS = 4

export function LokiAlone({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [ctl] = useState(() => createTreeCtl({ growth: 1, zoom: 21, throne: 1, glow: 1 }))
  useEffect(() => {
    const z = [21, 16, 13, 11][Math.max(0, Math.min(step, 3))]
    const tw = gsap.to(ctl, { zoom: z, duration: prefersReducedMotion() ? 0.4 : 5, ease: 'power1.inOut' })
    setTree(ctl, { autoRotate: step < 2 })
    return () => {
      tw.kill()
    }
  }, [step, ctl])
  useSteps(
    root,
    step,
    ({ tl, q, reached, reduced }) => {
      if (reached(0)) {
        deferAtmosphere({ palette: PAL10.cosmic, mode: 'cosmic', intensity: 0.25 })
        tl.fromTo(q('.js-tree'), { autoAlpha: 0 }, { autoAlpha: 1, duration: reduced ? 0.5 : 2.4 })
      }
      if (reached(1)) tl.fromTo(q('.js-lives > *'), { autoAlpha: 0, y: 10 }, { autoAlpha: 0.8, y: 0, duration: 1.2, stagger: 0.4 })
      if (reached(2)) tl.to(q('.js-lives'), { autoAlpha: 0, duration: 1.4 }).fromTo(q('.js-l1'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 2.4 })
      if (reached(3)) tl.fromTo(q('.js-l2'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 2.4 })
    },
    { delay: 1 },
  )
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <MultiverseTree ctl={ctl} className="js-tree invisible absolute inset-0" />
      <div className="js-lives pointer-events-none absolute inset-x-[6cqw] bottom-[12cqh] flex justify-between">
        {['Don vende motos de agua', 'Una doctora atiende a sus pacientes', 'Sylvie vive su vida', 'Millones de historias continúan'].map((t) => (
          <p key={t} className="invisible font-body text-[1cqw] italic text-[#CFF5DA]">
            {t}
          </p>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-x-0 top-[40cqh] py-[3cqh] text-center" style={{ background: 'radial-gradient(ellipse 55% 70% at 50% 50%, rgb(0 0 0 / 0.78), transparent)' }}>
        <p className="js-l1 invisible font-regal text-[2.4cqw] uppercase leading-snug text-white/85" style={{ textShadow: '0 0 1.6cqw #000' }}>
          Antes quería un trono.
        </p>
        <p className="js-l2 invisible mt-[2cqh] font-regal text-[2.4cqw] uppercase leading-snug text-[#F2D27A]" style={{ textShadow: '0 0 1.6cqw #000' }}>
          Ahora lo ocupa para que otros puedan ser libres.
        </p>
      </div>
    </div>
  )
}
