import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { useRef, useState } from 'react'
import { setAtmosphere } from '../../../engine/atmosphere'
import { audio } from '../../../engine/audio'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { useStore } from '../../../lib/createStore'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { AssetOr } from '../../acto-1/c03/GemIcon'
import { useSteps } from '../../acto-1/c06/useSteps'
import { Interference } from '../c07/kit07'
import { MissMinutesSlot, Portrait, Source, TvaHead, TvaScreen, TvaStamp } from '../../shared/tva/TvaKit'
import { ALIOTH, HWR, LOKI_GREEN, SYLVIE, TVA, TVA_PAL } from '../../shared/tva/tvaTheme'
import { CAST, fmtDate, saveDecision, tvaFile, type Choice } from './data08'
import { Sphere } from './kit08'

/* ═══════════════════════════════════════════════════════════════
   Escenas 17–20 del Capítulo 08: la Ciudadela al Final del Tiempo,
   la guerra multiversal (relato de Aquel que Permanece), sus
   variantes y la decisión imposible.
   ═══════════════════════════════════════════════════════════════ */

/** Ciudadela al Final del Tiempo (silueta propia, con anillos temporales). */
export function CitadelArt({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden>
      <defs>
        <radialGradient id="cit-halo">
          <stop offset="0" stopColor={HWR} stopOpacity="0.35" />
          <stop offset="1" stopColor={HWR} stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="800" cy="430" r="420" fill="url(#cit-halo)" />
      {Array.from({ length: 14 }, (_, i) => (
        <path key={i} d={`M${-100 + i * 10} ${120 + i * 50} C 400 ${200 + i * 20}, 600 ${430 + (i - 7) * 8}, 800 430`} stroke={TVA.amber} strokeOpacity={0.12 + (i % 3) * 0.05} strokeWidth="2" fill="none" />
      ))}
      {Array.from({ length: 14 }, (_, i) => (
        <path key={`r${i}`} d={`M${1700 - i * 10} ${120 + i * 50} C 1200 ${200 + i * 20}, 1000 ${430 + (i - 7) * 8}, 800 430`} stroke={TVA.amber} strokeOpacity={0.12 + (i % 3) * 0.05} strokeWidth="2" fill="none" />
      ))}
      <g className="js-rings">
        <ellipse cx="800" cy="430" rx="360" ry="70" fill="none" stroke={TVA.glow} strokeOpacity="0.45" strokeWidth="2" strokeDasharray="14 10" />
        <ellipse cx="800" cy="430" rx="300" ry="54" fill="none" stroke={HWR} strokeOpacity="0.5" strokeWidth="2" strokeDasharray="4 12" />
      </g>
      <path d="M700 600 L720 300 L760 240 L800 110 L840 240 L880 300 L900 600 Z" fill="#1e1430" stroke={HWR} strokeOpacity="0.6" strokeWidth="2" />
      <path d="M620 600 L650 380 L690 340 L715 600 Z M885 600 L910 340 L950 380 L980 600 Z" fill="#170f26" stroke={HWR} strokeOpacity="0.3" />
      {[300, 360, 420, 480, 540].map((y) => (
        <rect key={y} x="790" y={y} width="20" height="22" fill="#FFD48A" opacity="0.5" />
      ))}
      <path d="M560 600 Q800 680 1040 600 L1000 650 Q800 720 600 650 Z" fill="#120a1c" />
    </svg>
  )
}

/* ───────────── Escena 17 · La Ciudadela al Final del Tiempo ───────────── */

const PREDICTIONS = ['Loki y Sylvie llegan a la Ciudadela', 'Sylvie intenta atacarle', 'Él esquiva cada golpe antes de que llegue', 'Les invita a escuchar su historia']
export const CITADEL_STEPS = 4

const CITADEL_IMG = 'images/acto-2/c08/ciudadela.jpg'

export function Citadel({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [run, setRun] = useState(0)
  const predict = () => {
    setRun((r) => r + 1)
    audio.sfx('scan')
  }
  useGSAP(
    () => {
      if (run === 0) return
      const r = prefersReducedMotion()
      const tl = gsap.timeline()
      tl.set('.js-ghost', { autoAlpha: 0 })
        .set('.js-ok', { autoAlpha: 0 })
        .set('.js-head', { left: '0%' })
        .to('.js-ghost', { autoAlpha: 1, duration: 0.3, stagger: 0.25 })
        .to('.js-head', { left: '100%', duration: r ? 0.5 : 5, ease: 'none' })
      PREDICTIONS.forEach((_, i) => tl.to(`[data-ok="${i}"]`, { autoAlpha: 1, duration: 0.2 }, `<${i === 0 ? (r ? 0.1 : 0.9) : r ? 0.1 : 1.15}`))
    },
    { scope: root, dependencies: [run] },
  )
  useSteps(
    root,
    step,
    ({ tl, q, reached, reduced }) => {
      if (reached(0)) {
        deferAtmosphere({ palette: TVA_PAL.citadel, mode: 'cosmic', intensity: 0.3 })
        tl.fromTo(q('.js-cit'), { autoAlpha: 0, scale: 0.75 }, { autoAlpha: 1, scale: 1, duration: reduced ? 0.5 : 7, ease: 'power1.out', transformOrigin: '50% 48%' })
        if (!reduced) gsap.to(q('.js-rings'), { rotation: 360, duration: 80, repeat: -1, ease: 'none', svgOrigin: '800 430' })
      }
      if (reached(1)) tl.fromTo(q('.js-miss'), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 1 })
      if (reached(2)) {
        tl.to(q('.js-miss'), { autoAlpha: 0, duration: 0.6 })
          .to(q('.js-cit'), { autoAlpha: 0.25, duration: 1.2 }, '<')
          .fromTo(q('.js-hwr > *'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 1.4, stagger: 0.6 })
      }
      if (reached(3)) tl.to(q('.js-hwr'), { autoAlpha: 0.2, duration: 0.6 }).fromTo(q('.js-pred'), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.8 }).add(() => setRun((r) => r || 1))
    },
    { delay: 0.8 },
  )
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Interference color={HWR} />
      <div className="js-cit invisible absolute inset-0">
        {/* Imagen opcional (biblioteca: shared/locations/ciudadela-fin-del-tiempo.jpg); sin archivo, la ilustración. */}
        <AssetOr src={CITADEL_IMG} alt="" className="absolute inset-0 h-full w-full brightness-[0.6]" fallback={<CitadelArt className="absolute inset-0 h-full w-full" />} />
      </div>
      <p className="absolute left-[5cqw] top-[7cqh] font-mono text-[0.8cqw] uppercase tracking-[0.3em] text-[#E8DCFF]">La Ciudadela al Final del Tiempo</p>
      <div className="js-miss invisible absolute right-[6cqw] top-[18cqh] w-[30cqw]">
        <MissMinutesSlot className="h-[26cqh] w-[60%]" />
        <p className="mt-[1.4cqh] font-body text-[1.15cqw] leading-snug text-white/85">Miss Minutes los recibe. De parte de su jefe, les ofrece un trato: volver a sus vidas con lo que deseen a cambio de marcharse. Lo rechazan.</p>
      </div>
      <div className="js-hwr absolute left-[8cqw] top-[18cqh] flex gap-[3cqw]">
        <Portrait p={CAST.hwr} className="invisible h-[48cqh] w-[22cqw]" />
        <div className="invisible w-[44cqw] self-center">
          <p className="font-mono text-[0.85cqw] uppercase tracking-[0.35em]" style={{ color: HWR }}>
            Quien está detrás de todo
          </p>
          <p className="mt-[1cqh] font-display text-[4.4cqw] uppercase leading-none text-[#F3EAFF]">Aquel que Permanece</p>
          <p className="mt-[0.6cqh] font-regal text-[1.4cqw] text-white/55">He Who Remains</p>
          <p className="mt-[2.4cqh] font-body text-[1.25cqw] font-light leading-snug text-white/85">Un hombre tranquilo, sonriente y misterioso, que vive solo en la Ciudadela. Parece saber exactamente qué va a ocurrir.</p>
          <div className="mt-[2cqh] space-y-[0.6cqh] font-mono text-[0.85cqw] uppercase tracking-[0.15em] text-white/40">
            <p>Motivaciones: ████████ ██ ███████</p>
            <p>Origen: ███ ██████ ████</p>
          </div>
        </div>
      </div>
      <TvaScreen className="js-pred invisible absolute inset-x-[6cqw] top-[56cqh] h-[30cqh]" label="Registro de predicciones" tone={HWR}>
        <div className="absolute inset-x-[2cqw] top-[2cqh]">
          <div className="flex items-center justify-between">
            <p className="font-mono text-[0.75cqw] uppercase tracking-[0.25em] text-[#E8DCFF]">Lo que él sabe antes de que pase</p>
            <button type="button" onClick={(e) => (predict(), e.currentTarget.blur())} className="border border-[#B98AF2]/70 px-[0.9cqw] py-[0.5cqh] font-mono text-[0.7cqw] uppercase tracking-[0.2em] text-[#E8DCFF] hover:bg-white/10">
              ↻ Repetir predicción
            </button>
          </div>
          <div className="relative mt-[3cqh] h-[11cqh]">
            <div className="absolute inset-x-0 top-[50%] h-[0.3cqh] bg-[#B98AF2]/30" />
            {PREDICTIONS.map((p, i) => (
              <div key={p} className="absolute top-0 -translate-x-1/2 text-center" style={{ left: `${14 + i * 24}%`, width: '20%' }}>
                <p className="js-ghost invisible font-mono text-[0.68cqw] uppercase leading-tight tracking-[0.1em] text-[#E8DCFF]/70">{p}</p>
                <span className="mx-auto mt-[0.8cqh] block size-[1cqw] rounded-full border-2 border-[#B98AF2]" />
                <p data-ok={i} className="js-ok invisible mt-[0.6cqh] font-mono text-[0.65cqw] uppercase tracking-[0.2em] text-[#9BE38A]">
                  ✓ Previsto
                </p>
              </div>
            ))}
            <div className="js-head absolute top-[30%] h-[40%] w-[0.25cqw] bg-white shadow-[0_0_1cqw_#fff]" style={{ left: '0%' }} />
          </div>
        </div>
      </TvaScreen>
    </div>
  )
}

/* ───────────── Escena 18 · La guerra multiversal ───────────── */

const WORLDS = [
  { x: 800, y: 210, c: '#B98AF2' },
  { x: 380, y: 300, c: '#7FC8FF' },
  { x: 1220, y: 300, c: '#9BE38A' },
  { x: 260, y: 600, c: '#FFB43A' },
  { x: 1340, y: 600, c: '#FF8A6A' },
  { x: 620, y: 700, c: '#E8E8E8' },
  { x: 980, y: 700, c: '#F2C14E' },
]
const LINKS = [
  [0, 1],
  [0, 2],
  [1, 3],
  [2, 4],
  [3, 5],
  [4, 6],
  [5, 6],
  [1, 5],
  [2, 6],
]
const WAR = [
  { k: 'El descubrimiento', d: 'En el siglo XXXI, una variante suya, un científico, descubre que existen otros universos.' },
  { k: 'No era el único', d: 'En otras realidades, otras versiones de él hacen el mismo descubrimiento.' },
  { k: 'Intercambio', d: 'Al principio se conectan en paz y comparten conocimiento y tecnología.' },
  { k: 'Ambición', d: 'Pero algunas variantes no quieren compartir: quieren conquistar las realidades de las demás.' },
  { k: 'La guerra', d: 'Estalla una guerra multiversal: realidades enteras enfrentadas, a punto de destruirlo todo.' },
  { k: 'Alioth', d: 'Él encuentra a Alioth y lo usa como arma para acabar con el conflicto.' },
  { k: 'El sistema', d: 'Después crea el sistema que administra la TVA: una sola línea vigilada, y las demás ramas, podadas.' },
]
export const WAR_STEPS = WAR.length + 2

export function MultiversalWar({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const i = Math.min(Math.max(step - 1, 0), WAR.length - 1)
  useSteps(root, step, ({ tl, q, reached, reduced, instant }) => {
    const d = reduced ? 0.3 : 1
    if (reached(0)) {
      deferAtmosphere({ palette: TVA_PAL.citadel, mode: 'cosmic', intensity: 0.25 })
      tl.fromTo(q('.js-intro > *'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.3 })
    }
    if (reached(1)) tl.to(q('.js-intro'), { autoAlpha: 0, duration: 0.5 }).fromTo(q('[data-w="0"]'), { autoAlpha: 0, scale: 0.3 }, { autoAlpha: 1, scale: 1, duration: 1, transformOrigin: '50% 50%', smoothOrigin: false })
    if (reached(2)) tl.fromTo(q('[data-w]:not([data-w="0"])'), { autoAlpha: 0, scale: 0.3 }, { autoAlpha: 1, scale: 1, duration: 0.7, stagger: 0.15, transformOrigin: '50% 50%', smoothOrigin: false })
    if (reached(3)) tl.fromTo(q('.js-link'), { strokeDashoffset: 600, autoAlpha: 1 }, { strokeDashoffset: 0, duration: 1.2 * d, stagger: 0.1 }).fromTo(q('.js-pulse'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5 })
    if (reached(4)) {
      tl.add(() => !instant && audio.sfx('alarm'))
        .to(q('.js-link'), { stroke: TVA.red, duration: 0.8, stagger: 0.05 })
        .to(q('.js-pulse'), { autoAlpha: 0, duration: 0.4 }, '<')
        .fromTo(q('.js-crown'), { autoAlpha: 0, y: -10 }, { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.2 })
    }
    if (reached(5)) {
      tl.add(() => setAtmosphere({ palette: TVA_PAL.alert, intensity: 0.3 }))
        .to(q('.js-link'), { strokeDasharray: '8 14', duration: 0.6 })
        .fromTo(q('.js-crack'), { autoAlpha: 0, strokeDashoffset: 200 }, { autoAlpha: 1, strokeDashoffset: 0, duration: 0.8, stagger: 0.12 })
        .to(q('.js-wobble'), { x: () => gsap.utils.random(-12, 12), y: () => gsap.utils.random(-8, 8), duration: 0.5, yoyo: true, repeat: reduced ? 0 : 3, ease: 'sine.inOut' })
    }
    if (reached(6)) {
      tl.add(() => setAtmosphere({ palette: TVA_PAL.void }))
        .fromTo(q('.js-alioth'), { autoAlpha: 0, attr: { r: 160 } }, { autoAlpha: 0.95, attr: { r: 520 }, duration: 2 * d })
        .to(q('[data-war="1"]'), { autoAlpha: 0.08, duration: 1.2 }, '<0.8')
        .to(q('.js-link'), { autoAlpha: 0, duration: 0.8 }, '<')
        .to(q('.js-crown, .js-crack'), { autoAlpha: 0, duration: 0.8 }, '<')
    }
    if (reached(7)) {
      tl.to(q('.js-alioth'), { autoAlpha: 0.2, duration: 1 })
        .add(() => setAtmosphere({ palette: TVA_PAL.office, mode: 'tva' }))
        .fromTo(q('.js-sacred'), { strokeDashoffset: 1600, autoAlpha: 1 }, { strokeDashoffset: 0, duration: 2 * d, ease: 'power2.inOut' })
        .fromTo(q('.js-sys'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6 })
    }
    if (reached(8)) tl.fromTo(q('.js-disc'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.7 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Interference k={step >= 4 ? 'war' : 'peace'} color={HWR} />
      <div className="js-intro absolute inset-x-[12cqw] top-[30cqh] text-center">
        <div className="invisible">
          <Source kind="story" />
        </div>
        <p className="invisible mt-[2cqh] font-display text-[4cqw] uppercase leading-none text-[#F3EAFF]">La guerra multiversal</p>
        <p className="invisible mt-[2cqh] font-body text-[1.3cqw] font-light leading-snug text-white/80">Lo que sigue es la historia tal como la cuenta Aquel que Permanece. Es la pieza clave para entender la Saga del Multiverso.</p>
      </div>
      <svg viewBox="0 0 1600 900" className="absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <radialGradient id="war-alioth">
            <stop offset="0" stopColor="#1a0a26" stopOpacity="0.95" />
            <stop offset="0.6" stopColor={ALIOTH} stopOpacity="0.4" />
            <stop offset="1" stopColor={ALIOTH} stopOpacity="0" />
          </radialGradient>
        </defs>
        {LINKS.map(([a, b], k) => (
          <path key={k} className="js-link invisible" d={`M${WORLDS[a].x} ${WORLDS[a].y} L${WORLDS[b].x} ${WORLDS[b].y}`} stroke={TVA.glow} strokeWidth="4" strokeDasharray="600" strokeOpacity="0.8" />
        ))}
        {LINKS.map(([a, b], k) => (
          <circle key={`p${k}`} className="js-pulse invisible" r="6" fill="#fff">
            <animateMotion dur={`${2.4 + (k % 3) * 0.6}s`} repeatCount="indefinite" path={`M${WORLDS[a].x} ${WORLDS[a].y} L${WORLDS[b].x} ${WORLDS[b].y}`} />
          </circle>
        ))}
        {WORLDS.map((w, k) => (
          <g key={k} data-w={k} data-war={k === 0 ? 0 : k % 2} className="invisible">
            <g className="js-wobble">
              <Sphere id={`w${k}`} cx={w.x} cy={w.y} r={k === 0 ? 70 : 52} color={w.c} />
              <circle cx={w.x} cy={w.y - 6} r="9" fill="#fff" opacity="0.85" />
              <path d={`M${w.x - 12} ${w.y + 18} Q${w.x} ${w.y + 2} ${w.x + 12} ${w.y + 18} Z`} fill="#fff" opacity="0.85" />
              {k % 2 === 1 && <path className="js-crown invisible" d={`M${w.x - 22} ${w.y - 70} L${w.x - 14} ${w.y - 92} L${w.x} ${w.y - 76} L${w.x + 14} ${w.y - 92} L${w.x + 22} ${w.y - 70} Z`} fill={TVA.red} />}
              {k % 2 === 1 && <path className="js-crack invisible" d={`M${w.x - 30} ${w.y - 30} L${w.x - 6} ${w.y} L${w.x - 18} ${w.y + 14} L${w.x + 20} ${w.y + 40}`} stroke="#120404" strokeWidth="5" fill="none" strokeDasharray="200" />}
            </g>
          </g>
        ))}
        <circle className="js-alioth invisible" cx="800" cy="450" r="520" fill="url(#war-alioth)" />
        <path className="js-sacred invisible" d="M0 450 C 300 430, 500 470, 800 450 S 1300 430, 1600 450" stroke={TVA.amber} strokeWidth="6" fill="none" strokeDasharray="1600" style={{ filter: `drop-shadow(0 0 10px ${TVA.orange})` }} />
      </svg>
      <p className="js-sys invisible absolute inset-x-0 top-[56cqh] text-center font-mono text-[0.9cqw] uppercase tracking-[0.35em] text-[#FFD48A]">Una sola línea, vigilada por la TVA</p>
      {step >= 1 && step <= WAR.length && (
        <div key={i} className="absolute bottom-[11cqh] left-[5cqw] w-[40cqw] border-l-[0.3cqw] bg-black/75 px-[1.4cqw] py-[1.4cqh]" style={{ borderColor: HWR }}>
          <div className="flex items-center justify-between">
            <p className="font-mono text-[0.75cqw] uppercase tracking-[0.3em]" style={{ color: HWR }}>
              {i + 1} · {WAR[i].k}
            </p>
            <Source kind="story" />
          </div>
          <p className="mt-[0.8cqh] font-body text-[1.2cqw] leading-snug text-white/90">{WAR[i].d}</p>
        </div>
      )}
      <div className="js-disc invisible absolute inset-x-[16cqw] bottom-[11cqh] border border-[#C9A2FF]/60 bg-[#0c0818]/95 px-[1.6cqw] py-[1.4cqh] text-center">
        <p className="font-mono text-[0.75cqw] uppercase tracking-[0.3em] text-[#C9A2FF]">Importante</p>
        <p className="mt-[0.6cqh] font-body text-[1.15cqw] leading-snug text-white/90">Todo esto es su relato. La serie no ofrece una reconstrucción independiente y verificada de esos acontecimientos: es lo que él cuenta, y él tiene sus propios intereses.</p>
      </div>
    </div>
  )
}

/* ───────────── Escena 19 · Kang y sus variantes ───────────── */

export const KANG_STEPS = 3

const PATHS = [
  { k: 'Compartir', d: 'Variantes que, según su relato, intercambiaron conocimiento en paz.', c: '#7FC8FF' },
  { k: 'Conquistar', d: 'Variantes que quisieron dominar otras realidades: las que provocaron la guerra.', c: TVA.red },
  { k: 'Controlar', d: 'Aquel que Permanece: detuvo la guerra y desde entonces lo administra todo.', c: HWR },
]

export function KangVariants({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useSteps(root, step, ({ tl, q, reached }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: TVA_PAL.citadel, mode: 'cosmic', intensity: 0.25 })
      tl.fromTo(q('.js-main'), { autoAlpha: 0, x: -20 }, { autoAlpha: 1, x: 0, duration: 0.8 })
    }
    if (reached(1)) tl.fromTo(q('.js-tree'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5 }).fromTo(q('.js-tb'), { strokeDashoffset: 400 }, { strokeDashoffset: 0, duration: 1, stagger: 0.2 }).fromTo(q('.js-path'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.15 }, '-=0.6')
    if (reached(2)) tl.fromTo(q('.js-sealed'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.15 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Interference color={HWR} />
      <TvaHead code="Expedientes temporales · un mismo individuo" title="Aquel que Permanece y sus variantes" color={HWR} />
      <div className="js-main invisible absolute left-[5cqw] top-[22cqh] flex w-[38cqw] gap-[1.4cqw] border-l-[0.3cqw] bg-black/70 px-[1.4cqw] py-[1.6cqh]" style={{ borderColor: HWR }}>
        <Portrait p={CAST.hwr} className="h-[26cqh] w-[12cqw] shrink-0" />
        <div>
          <p className="font-mono text-[0.7cqw] uppercase tracking-[0.25em]" style={{ color: HWR }}>
            Expediente abierto
          </p>
          <p className="mt-[0.4cqh] font-display text-[1.8cqw] uppercase leading-none text-white">Aquel que Permanece</p>
          <ul className="mt-[1cqh] space-y-[0.5cqh] font-body text-[0.98cqw] leading-snug text-white/85">
            <li>· Vive en la Ciudadela al Final del Tiempo.</li>
            <li>· Creó la TVA y la gobierna en secreto.</li>
            <li>· Advierte que, si él desaparece, otras variantes suyas, algunas muy peligrosas, podrían volver.</li>
          </ul>
        </div>
      </div>
      <div className="js-tree invisible absolute right-[5cqw] top-[20cqh] w-[48cqw]">
        <svg viewBox="0 0 800 160" className="h-[16cqh] w-full" aria-hidden>
          <circle cx="400" cy="22" r="14" fill={HWR} />
          <text x="400" y="56" textAnchor="middle" fill="#E8DCFF" fontSize="13" className="font-mono">
            UN CIENTÍFICO DEL SIGLO XXXI
          </text>
          {[133, 400, 667].map((x, k) => (
            <path key={x} className="js-tb" d={`M400 62 Q400 100 ${x} 156`} stroke={PATHS[k].c} strokeWidth="4" fill="none" strokeDasharray="400" />
          ))}
        </svg>
        <div className="grid grid-cols-3 gap-[1cqw]">
          {PATHS.map((p) => (
            <div key={p.k} className="js-path invisible border-t-[0.3cqw] bg-black/65 px-[0.9cqw] py-[1cqh]" style={{ borderColor: p.c }}>
              <p className="font-display text-[1.4cqw] uppercase leading-none" style={{ color: p.c }}>
                {p.k}
              </p>
              <p className="mt-[0.6cqh] font-body text-[0.95cqw] leading-snug text-white/85">{p.d}</p>
            </div>
          ))}
        </div>
        <p className="js-path invisible mt-[1.6cqh] font-body text-[1.02cqw] leading-snug text-white/80">Mismo individuo en origen, pero no son idénticos: cada variante puede desarrollar tecnologías, personalidades y objetivos distintos. Marvel presenta a estas variantes con el nombre de <b className="text-[#E8DCFF]">Kang</b>.</p>
      </div>
      <div className="absolute inset-x-[5cqw] top-[64cqh] grid grid-cols-3 gap-[1.2cqw]">
        {[
          { t: 'La variante de la estatua', d: 'Aparece al final de la temporada, en la escena 22. Su historia no se cuenta todavía.' },
          { t: 'Otras variantes', d: 'Existen, según él. La serie no muestra aún quiénes son ni qué quieren.' },
          { t: 'Quantumania', d: 'Expediente reservado para una sección posterior. No lo abrimos todavía.' },
        ].map((x) => (
          <div key={x.t} className="js-sealed invisible relative border border-dashed border-[#B98AF2]/50 bg-[#0c0818]/80 px-[1.2cqw] py-[1.4cqh]">
            <p className="font-mono text-[0.65cqw] uppercase tracking-[0.25em] text-[#B98AF2]">Expediente sellado</p>
            <p className="mt-[0.4cqh] font-display text-[1.4cqw] uppercase leading-none text-white">{x.t}</p>
            <p className="mt-[0.6cqh] font-body text-[0.95cqw] leading-snug text-white/70">{x.d}</p>
            <div className="absolute right-[1cqw] top-[1cqh]">
              <TvaStamp color={HWR} rotate={8} className="text-[0.8cqw]">
                Sellado
              </TvaStamp>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ───────────── Escena 20 · La decisión imposible ───────────── */

const OPTIONS: { id: Choice; t: string; s: string; pro: string[]; risk: string[]; color: string; who: string }[] = [
  {
    id: 'A',
    t: 'Matarlo',
    s: 'y liberar las ramificaciones temporales',
    pro: ['Nadie volvería a controlar el tiempo en secreto.', 'Cada realidad podría seguir su propio camino.', 'Se acabarían las podas de personas y mundos.'],
    risk: ['Según él, aparecerían sus variantes, algunas muy peligrosas.', 'Podría volver a estallar una guerra multiversal.', 'Nadie sabe realmente qué pasaría después.'],
    color: SYLVIE,
    who: 'Lo que defiende Sylvie',
  },
  {
    id: 'B',
    t: 'Ocupar su lugar',
    s: 'y seguir administrando la estructura temporal',
    pro: ['Evitar, según su relato, una nueva guerra.', 'Mantener la estabilidad que existe ahora.', 'Intentar cambiar la TVA desde dentro.'],
    risk: ['Seguir podando realidades llenas de personas.', 'Convertirse en aquello contra lo que luchaban.', 'Confiar en la palabra de quien les ocultó la verdad.'],
    color: LOKI_GREEN,
    who: 'Lo que Loki quiere, al menos, pensar',
  },
]
export const DECISION_STEPS = 2

export function ImpossibleChoice({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const file = useStore(tvaFile)
  const choose = (c: Choice) => {
    saveDecision(c)
    audio.sfx('unlock')
    requestAnimationFrame(() => gsap.fromTo('.js-stamp', { scale: 2, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.5, ease: 'back.out(2)' }))
  }
  useSteps(root, step, ({ tl, q, reached }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: TVA_PAL.citadel, mode: 'cosmic', intensity: 0.3 })
      tl.fromTo(q('.js-opt'), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.25 })
    }
    if (reached(1)) tl.fromTo(q('.js-who'), { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.2 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Interference color={HWR} />
      <TvaHead code="Ciudadela · dos caminos" title="La decisión imposible" color={HWR} />
      <p className="absolute right-[5cqw] top-[8cqh] max-w-[38cqw] text-right font-body text-[1.02cqw] leading-snug text-white/70">Aquel que Permanece les ofrece dos opciones. ¿Qué habrías hecho tú, agente Fio? No hay una respuesta correcta.</p>
      <div className="absolute inset-x-[5cqw] top-[22cqh] grid grid-cols-2 gap-[2cqw]">
        {OPTIONS.map((o) => {
          const mine = file.decision === o.id
          return (
            <div key={o.id} className="js-opt invisible relative border bg-black/70 px-[1.6cqw] py-[1.8cqh]" style={{ borderColor: mine ? o.color : 'rgb(255 255 255 / 0.15)', boxShadow: mine ? `0 0 2cqw ${o.color}44` : undefined }}>
              <p className="font-mono text-[0.75cqw] uppercase tracking-[0.3em]" style={{ color: o.color }}>
                Opción {o.id}
              </p>
              <p className="mt-[0.4cqh] font-display text-[2.6cqw] uppercase leading-none text-white">{o.t}</p>
              <p className="mt-[0.3cqh] font-body text-[1.05cqw] text-white/65">{o.s}</p>
              <p className="js-who invisible mt-[0.8cqh] font-mono text-[0.65cqw] uppercase tracking-[0.2em] text-white/50">{o.who}</p>
              <div className="mt-[1.6cqh] grid grid-cols-2 gap-[1.2cqw]">
                <div>
                  <p className="font-mono text-[0.62cqw] uppercase tracking-[0.25em] text-[#9BE38A]">Argumentos</p>
                  <ul className="mt-[0.5cqh] space-y-[0.6cqh]">
                    {o.pro.map((t) => (
                      <li key={t} className="font-body text-[0.95cqw] leading-snug text-white/85">
                        + {t}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="font-mono text-[0.62cqw] uppercase tracking-[0.25em] text-[#FFB49A]">Posibles consecuencias</p>
                  <ul className="mt-[0.5cqh] space-y-[0.6cqh]">
                    {o.risk.map((t) => (
                      <li key={t} className="font-body text-[0.95cqw] leading-snug text-white/85">
                        − {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <button type="button" onClick={(e) => (choose(o.id), e.currentTarget.blur())} className="mt-[2cqh] w-full border-2 py-[1cqh] font-mono text-[0.85cqw] uppercase tracking-[0.3em] text-white hover:bg-white/10" style={{ borderColor: o.color }}>
                {mine ? '◆ Tu elección' : `Yo habría elegido la opción ${o.id}`}
              </button>
              {mine && (
                <div className="js-stamp pointer-events-none absolute right-[1.4cqw] top-[1.4cqh]">
                  <TvaStamp color={o.color} rotate={10}>
                    Registrado
                  </TvaStamp>
                </div>
              )}
            </div>
          )
        })}
      </div>
      <p className="absolute inset-x-[5cqw] top-[84cqh] -translate-y-1/2 text-center font-body text-[1cqw] text-white/60">
        {file.decision && file.decidedAt ? `Guardado en tu expediente de agente temporal (${fmtDate(file.decidedAt)}). ` : ''}Tu elección no modifica los acontecimientos oficiales: en la serie, lo que ocurre lo veremos en la siguiente escena.
      </p>
    </div>
  )
}
