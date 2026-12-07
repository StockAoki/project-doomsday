import { useRef, useState } from 'react'
import { setAtmosphere } from '../../../engine/atmosphere'
import { audio } from '../../../engine/audio'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { AssetOr } from '../../acto-1/c03/GemIcon'
import { Narration } from '../../acto-1/c06/kit06'
import { useSteps } from '../../acto-1/c06/useSteps'
import { MultiverseTree, type TreeMarker } from '../../shared/loki/MultiverseTree'
import { createTreeCtl } from '../../shared/loki/treeModel'
import { Portrait, Source } from '../../shared/tva/TvaKit'
import { CAST, CAST_DIR, DESERT, DP_RED, EARTHS, MEDIA, PAL11, POSTERS, sfx11, WOLVERINE_FACTS, WV_BLUE, WV_YELLOW } from './data11'
import { DpNote, Head11, Letterbox, Poster } from './kit11'

/* ═══════════════════════════════════════════════════════════════
   Escenas 5–7 del Capítulo 11: el universo de los X-Men,
   el legado de Wolverine y Logan (2029).
   ═══════════════════════════════════════════════════════════════ */

/* ───────────── Escena 5 · El universo de los X-Men ───────────── */

const EARTH_MARKERS: TreeMarker[] = [
  { label: 'Tierra-616', text: 'Universo principal del MCU.' },
  { label: 'Tierra-10005', text: 'Realidad de Deadpool y Wolverine.' },
]

export const XMEN_STEPS = 4

export function XMenUniverse({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [ctl] = useState(() => createTreeCtl({ growth: 1, zoom: 22, throne: 1 }))
  const [sel, setSel] = useState<number | null>(1)
  useSteps(root, step, ({ tl, q, reached }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL11.cosmic, mode: 'cosmic', intensity: 0.25 })
      tl.fromTo(q('.js-tree'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.2 }).fromTo(q('.js-legend'), { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.6 }, '<0.4')
    }
    if (reached(1)) tl.fromTo(q('.js-cmp'), { autoAlpha: 0, x: 30 }, { autoAlpha: 1, x: 0, duration: 0.7 }).fromTo(q('.js-row'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4, stagger: 0.12 }, '<0.3')
    if (reached(2)) tl.fromTo(q('.js-warn'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.6 })
    if (reached(3)) tl.fromTo(q('.js-later'), { autoAlpha: 0, rotation: 6, scale: 1.3 }, { autoAlpha: 1, rotation: -2, scale: 1, duration: 0.45, ease: 'back.out(2)' })
  })
  const col = (i: number) => (sel === i ? 1 : sel === null ? 0.9 : 0.45)
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <MultiverseTree ctl={ctl} interactive markers={EARTH_MARKERS} selected={sel} onSelect={(i) => (setSel(i), audio.sfx('select'))} className="js-tree invisible absolute bottom-[11cqh] left-0 top-[16cqh] w-[52%]" />
      <Head11 kicker="Mapa conceptual" title="El universo de los X-Men" color="#9BE38A" sub="Toca los dos puntos dorados del árbol." />
      <div className="js-legend invisible absolute left-[5cqw] top-[26cqh] flex gap-[0.6cqw]">
        {EARTH_MARKERS.map((m, i) => (
          <button key={m.label} type="button" onClick={(e) => (setSel(i), audio.sfx('select'), e.currentTarget.blur())} className="border px-[0.8cqw] py-[0.5cqh] font-mono text-[0.7cqw] uppercase tracking-[0.15em] text-white" style={{ borderColor: i ? DP_RED : '#5AC8FF', background: sel === i ? (i ? `${DP_RED}33` : '#5AC8FF33') : 'rgb(0 0 0 / 0.6)' }}>
            {m.label}
          </button>
        ))}
        <Source kind="sim" className="self-center" />
      </div>
      <div className="js-cmp invisible absolute right-[5cqw] top-[10cqh] w-[42cqw] border border-white/15 bg-black/75">
        <div className="grid grid-cols-[9cqw_1fr_1fr]">
          <span />
          {['Tierra-616', 'Tierra-10005'].map((t, i) => (
            <p key={t} className="border-b-[0.3cqw] px-[0.8cqw] py-[1cqh] font-display text-[1.6cqw] uppercase leading-none text-white transition-opacity" style={{ borderColor: i ? DP_RED : '#5AC8FF', opacity: col(i) }}>
              {t}
            </p>
          ))}
          {EARTHS.map((r) => (
            <div key={r.k} className="js-row contents">
              <p className="border-t border-white/10 px-[0.8cqw] py-[1cqh] font-mono text-[0.62cqw] uppercase tracking-[0.12em] text-white/50">{r.k}</p>
              <p className="border-t border-white/10 px-[0.8cqw] py-[1cqh] font-body text-[0.95cqw] leading-snug text-white/85 transition-opacity" style={{ opacity: col(0) }}>
                {r.a}
              </p>
              <p className="border-t border-white/10 px-[0.8cqw] py-[1cqh] font-body text-[0.95cqw] leading-snug text-white/85 transition-opacity" style={{ opacity: col(1) }}>
                {r.b}
              </p>
            </div>
          ))}
        </div>
      </div>
      <div className="js-warn invisible absolute right-[5cqw] top-[60cqh] w-[42cqw] border-l-[0.3cqw] border-[#FFB43A] bg-black/80 px-[1.2cqw] py-[1.2cqh]">
        <Source kind="film" />
        <p className="mt-[0.6cqh] font-body text-[1cqw] leading-snug text-white/85">
          Las películas de los X-Men de Fox <b className="text-white">cambiaron su propia cronología</b> varias veces: por ejemplo, <i>X-Men: Días del futuro pasado</i> reescribe el pasado. No las tomes como una línea temporal perfecta y uniforme.
        </p>
      </div>
      <DpNote className="js-later invisible absolute left-[6cqw] top-[72cqh] w-[30cqw]" tilt={-2}>
        ¿Los X-Men en detalle en el Capítulo 15? Yo no espero tanto ni para el microondas.
      </DpNote>
    </div>
  )
}

/* ───────────── Escena 6 · El legado de Wolverine ───────────── */

const BONES = [
  'M200 50 a40 44 0 1 1 -0.1 0 Z',
  'M178 126 Q200 146 222 126',
  'M200 138 L200 420',
  'M140 178 L260 178',
  ...[0, 1, 2, 3, 4, 5].map((i) => `M200 ${200 + i * 30} Q${150 - i * 2} ${206 + i * 30} ${152 + i * 3} ${226 + i * 30} M200 ${200 + i * 30} Q${250 + i * 2} ${206 + i * 30} ${248 - i * 3} ${226 + i * 30}`),
  'M160 410 Q200 450 240 410 L232 440 Q200 460 168 440 Z',
  'M140 182 L118 320 L100 450',
  'M260 182 L282 320 L300 450',
  'M178 440 L170 600 L166 760',
  'M222 440 L230 600 L234 760',
]

const LAYERS = ['skin', 'bone', 'adam', 'claw'] as const
type Layer = (typeof LAYERS)[number]
const LAYER_LABEL: Record<Layer, string> = { skin: 'Piel', bone: 'Esqueleto', adam: 'Adamantium', claw: 'Garras' }

export const LEGACY_STEPS = 5

export function WolverineLegacy({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [hidden, setHidden] = useState<Layer[]>([])
  const shownFacts = [['mutant'], ['mutant', 'heal'], ['mutant', 'heal', 'adam'], ['mutant', 'heal', 'adam', 'claws'], WOLVERINE_FACTS.map((f) => f.id)][Math.min(step, 4)]
  useSteps(root, step, ({ tl, q, reached, reduced, instant }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL11.wolv, mode: 'electric', intensity: 0.2 })
      tl.fromTo(q('.js-grid'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8 }).fromTo(q('.js-skin'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1 }, '<0.2')
    }
    if (reached(1)) tl.fromTo(q('.js-cut'), { autoAlpha: 1, strokeDashoffset: 120 }, { strokeDashoffset: 0, duration: 0.4 }).to(q('.js-cut'), { autoAlpha: 0, duration: reduced ? 0.3 : 1.6, ease: 'power1.in' }, '+=0.4')
    if (reached(2)) tl.to(q('.js-skin'), { autoAlpha: 0.25, duration: 0.6 }).fromTo(q('.js-bone'), { autoAlpha: 1, strokeDashoffset: 600 }, { strokeDashoffset: 0, duration: reduced ? 0.3 : 1.4, stagger: 0.04 }).fromTo(q('.js-adam'), { autoAlpha: 1, strokeDashoffset: 600 }, { strokeDashoffset: 0, duration: reduced ? 0.3 : 1.6, stagger: 0.03 })
    if (reached(3)) tl.add(() => !instant && sfx11('claws')).fromTo(q('.js-claw'), { autoAlpha: 1, strokeDashoffset: 140 }, { strokeDashoffset: 0, duration: 0.25, stagger: 0.04, ease: 'power4.out' })
    if (reached(4)) tl.fromTo(q('.js-layers'), { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.5 })
  })
  const toggle = (l: Layer) => {
    setHidden((h) => (h.includes(l) ? h.filter((x) => x !== l) : [...h, l]))
    audio.sfx('select')
  }
  const vis = (l: Layer) => (hidden.includes(l) ? 0 : 1)
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={{ background: 'radial-gradient(ellipse at 30% 50%, #0c1a3a, #03050c 70%)' }}>
      <div className="js-grid invisible absolute inset-0" style={{ backgroundImage: 'linear-gradient(rgb(90 140 255 / 0.08) 1px, transparent 1px), linear-gradient(90deg, rgb(90 140 255 / 0.08) 1px, transparent 1px)', backgroundSize: '2.5cqw 2.5cqw' }} />
      <Head11 kicker="Expediente científico · mutante" title="El legado de Wolverine" color={WV_YELLOW} />
      <div className="absolute left-[12cqw] top-[16cqh] h-[72cqh] w-[22cqw]">
        <svg viewBox="0 0 400 800" className="h-full w-full" aria-hidden>
          <defs>
            <linearGradient id="adam" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#F4F8FF" />
              <stop offset="0.5" stopColor="#8A96A8" />
              <stop offset="1" stopColor="#DDE6F2" />
            </linearGradient>
          </defs>
          <g style={{ opacity: vis('skin'), transition: 'opacity .4s' }}>
            <path className="js-skin invisible" d="M200 40 Q250 40 250 92 Q250 140 222 150 L268 172 Q300 190 304 260 L316 470 L288 474 L272 300 L262 420 L252 770 L210 770 L200 470 L190 770 L148 770 L138 420 L128 300 L112 474 L84 470 L96 260 Q100 190 132 172 L178 150 Q150 140 150 92 Q150 40 200 40 Z" fill="#2a3a5a" stroke="#5a7ab8" strokeWidth="2" />
          </g>
          <path className="js-cut invisible" d="M150 260 L240 300" stroke="#FF5A4A" strokeWidth="5" strokeDasharray="120" fill="none" />
          <g fill="none" strokeLinecap="round" style={{ opacity: vis('bone'), transition: 'opacity .4s' }}>
            {BONES.map((d, i) => (
              <path key={i} className="js-bone invisible" d={d} stroke="#E8E0CC" strokeWidth="7" strokeDasharray="600" />
            ))}
          </g>
          <g fill="none" strokeLinecap="round" style={{ opacity: vis('adam'), transition: 'opacity .4s' }}>
            {BONES.map((d, i) => (
              <path key={i} className="js-adam invisible" d={d} stroke="url(#adam)" strokeWidth="9" strokeDasharray="600" opacity="0.9" />
            ))}
          </g>
          <g strokeLinecap="round" style={{ opacity: vis('claw'), transition: 'opacity .4s' }}>
            {[
              [88, 470, 50, 610],
              [98, 474, 70, 620],
              [108, 476, 92, 626],
              [312, 470, 350, 610],
              [302, 474, 330, 620],
              [292, 476, 308, 626],
            ].map(([x1, y1, x2, y2], i) => (
              <line key={i} className="js-claw invisible" x1={x1} y1={y1} x2={x2} y2={y2} stroke="#DDE6F2" strokeWidth="6" strokeDasharray="140" />
            ))}
          </g>
        </svg>
      </div>
      <div className="absolute right-[6cqw] top-[18cqh] grid w-[48cqw] grid-cols-2 gap-[1cqw]">
        {WOLVERINE_FACTS.map((f) => {
          const on = shownFacts.includes(f.id)
          return (
            <div key={f.id} className="border-l-[0.3cqw] bg-black/70 px-[1cqw] py-[1.2cqh] transition-opacity duration-700" style={{ borderColor: on ? WV_YELLOW : 'rgb(255 255 255 / 0.1)', opacity: on ? 1 : 0.12 }}>
              <p className="font-display text-[1.5cqw] uppercase leading-none text-white">{f.t}</p>
              <p className="mt-[0.5cqh] font-body text-[1cqw] leading-snug text-white/80">{f.d}</p>
            </div>
          )
        })}
        <div className="col-span-2 flex items-center gap-[1cqw]">
          <Source kind="film" />
          <p className="font-body text-[0.9cqw] italic text-white/55">Ilustración esquemática. Su historia completa en el cine queda para más adelante.</p>
        </div>
      </div>
      <div className="js-layers invisible absolute right-[6cqw] top-[66cqh] flex w-[48cqw] gap-[0.5cqw]">
        {LAYERS.map((l) => (
          <button key={l} type="button" onClick={(e) => (toggle(l), e.currentTarget.blur())} className="border px-[0.8cqw] py-[0.5cqh] font-mono text-[0.68cqw] uppercase tracking-[0.15em] text-white" style={{ borderColor: WV_BLUE, background: hidden.includes(l) ? 'rgb(0 0 0 / 0.6)' : `${WV_BLUE}55` }}>
            {hidden.includes(l) ? '○' : '●'} {LAYER_LABEL[l]}
          </button>
        ))}
      </div>
    </div>
  )
}

/* ───────────── Escena 7 · Logan, 2029 ───────────── */

export const LOGAN_STEPS = 7

const LOGAN_LINES = [
  { k: 'Logan · 2029', t: 'Un mundo casi sin mutantes', d: 'Hace años que no nacen mutantes. Logan vive escondido cerca de la frontera con México.' },
  { k: 'El cuerpo de Logan', t: 'Ha envejecido', d: 'Su regeneración ya no funciona como antes: las heridas tardan en curarse y el adamantium le está envenenando.' },
  { k: 'Charles Xavier', t: 'Cuida de su mentor', d: 'Charles está enfermo y sus poderes se han vuelto peligrosos. Logan cuida de él.' },
  { k: 'Laura · X-23', t: 'Una niña como él', d: 'Laura fue creada en un laboratorio usando material genético de Logan. Tiene sus garras y su regeneración.' },
  { k: 'El final', t: 'Su sacrificio', d: 'Logan protege a Laura y a otros jóvenes mutantes que huyen. Al final se sacrifica para salvarlos.' },
  { k: 'La tumba', t: 'Una cruz que se convierte en X', d: 'Laura entierra a Logan y gira la cruz de su tumba hasta convertirla en una X.' },
  { k: 'Una aclaración', t: '2029 y la TVA', d: 'Logan transcurre en 2029. En Deadpool & Wolverine, la TVA actúa fuera del tiempo convencional y puede observar esa realidad "desde fuera". Las películas no explican todas las fechas: no inventamos una explicación definitiva.' },
]

export function Logan2029({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useSteps(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL11.desert, mode: 'embers', intensity: 0.25, energy: 0 })
      tl.fromTo(q('.js-desert'), { autoAlpha: 0, scale: 1.08 }, { autoAlpha: 1, scale: 1, duration: reduced ? 0.4 : 3, ease: 'power2.out' }).fromTo(q('.js-sun'), { y: 0 }, { y: 30, duration: 20, ease: 'none' }, 0)
    }
    if (reached(1)) tl.fromTo(q('.js-regen'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6 }).fromTo(q('.js-bar'), { width: '100%' }, { width: '35%', backgroundColor: '#E5482E', duration: reduced ? 0.2 : 2.2 })
    if (reached(2)) tl.fromTo(q('.js-charles'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.8 })
    if (reached(3)) tl.fromTo(q('.js-laura'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.8 }).fromTo(q('.js-dna'), { autoAlpha: 0, strokeDashoffset: 400 }, { autoAlpha: 1, strokeDashoffset: 0, duration: 1.4 }, '<0.3')
    if (reached(4)) tl.to(q('.js-charles, .js-dna'), { autoAlpha: 0.2, duration: 1.2 }).to(q('.js-bar'), { width: '4%', duration: reduced ? 0.2 : 2 }, '<').add(() => setAtmosphere({ palette: PAL11.desert, intensity: 0.15 }))
    if (reached(5)) {
      tl.to(q('.js-charles, .js-laura, .js-regen, .js-dna'), { autoAlpha: 0, duration: 0.8 })
        .fromTo(q('.js-tomb'), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 1.6 })
        .to(q('.js-cross'), { rotation: 45, svgOrigin: '800 600', smoothOrigin: false, duration: reduced ? 0.3 : 2.6, ease: 'power2.inOut' }, '+=0.6')
    }
    if (reached(6)) tl.to(q('.js-tomb'), { autoAlpha: 0.35, duration: 0.8 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden bg-black">
      <div className="js-desert invisible absolute inset-0">
        <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
          <defs>
            <linearGradient id="dsky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#2a1430" />
              <stop offset="0.55" stopColor="#C8642A" />
              <stop offset="1" stopColor="#F2B060" />
            </linearGradient>
          </defs>
          <rect width="1600" height="900" fill="url(#dsky)" />
          <circle className="js-sun" cx="1120" cy="470" r="90" fill="#FFE2A0" opacity="0.85" />
          <path d="M0 600 Q300 540 620 590 T1250 570 T1600 590 L1600 900 L0 900 Z" fill="#7a3e1c" />
          <path d="M0 680 Q400 630 800 690 T1600 660 L1600 900 L0 900 Z" fill="#4a240e" />
          <path d="M0 780 Q500 740 1000 790 T1600 770 L1600 900 L0 900 Z" fill="#2a1406" />
          <g fill="#1a0c04">
            <path d="M240 690 L250 600 L262 600 L262 640 L280 630 L284 600 L292 600 L290 650 L262 668 L266 700 Z" />
            <path d="M1380 670 L1388 610 L1398 610 L1398 690 Z" />
          </g>
        </svg>
      </div>
      <Letterbox />
      <Poster src={POSTERS.logan} title="Logan" year="2017" color={DESERT} className={`absolute right-[5cqw] top-[11cqh] z-20 h-[14cqh] w-[9cqw] transition-opacity duration-700 ${step >= 5 ? 'opacity-0' : ''}`} />
      <div className="js-regen invisible absolute left-[5cqw] top-[13cqh] z-20 w-[22cqw] bg-black/55 px-[1cqw] py-[1cqh]">
        <p className="font-mono text-[0.65cqw] uppercase tracking-[0.2em] text-[#F2D2A0]">Regeneración (ilustrativo)</p>
        <div className="mt-[0.6cqh] h-[0.9cqh] w-full bg-white/10">
          <div className="js-bar h-full w-full" style={{ background: WV_YELLOW }} />
        </div>
        <Portrait p={CAST.logan} dir={CAST_DIR} className="mt-[1.2cqh] h-[20cqh] w-[10cqw]" />
      </div>
      <div className="js-charles invisible absolute left-[34cqw] top-[22cqh] z-20">
        <Portrait p={CAST.charles} dir={CAST_DIR} className="h-[22cqh] w-[11cqw]" />
      </div>
      <div className="js-laura invisible absolute left-[60cqw] top-[22cqh] z-20">
        <Portrait p={CAST.laura} dir={CAST_DIR} className="h-[22cqh] w-[11cqw]" />
      </div>
      <svg viewBox="0 0 400 100" className="js-dna invisible absolute left-[47cqw] top-[28cqh] z-20 w-[12cqw]" aria-hidden>
        <path d="M0 50 Q50 0 100 50 T200 50 T300 50 T400 50" stroke={WV_YELLOW} strokeWidth="4" fill="none" strokeDasharray="400" />
        <path d="M0 50 Q50 100 100 50 T200 50 T300 50 T400 50" stroke="#F2D2A0" strokeWidth="4" fill="none" strokeDasharray="400" />
      </svg>
      <div className="js-tomb invisible absolute inset-0 z-[5]">
        <AssetOr
          src={MEDIA.loganTomb}
          alt="La tumba de Logan"
          className="absolute inset-0 h-full w-full opacity-70"
          fallback={
            <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
              <ellipse cx="800" cy="700" rx="200" ry="34" fill="#2a1406" />
              <path d="M640 700 Q800 640 960 700 Z" fill="#3a1e0a" />
              <g className="js-cross">
                <rect x="790" y="420" width="20" height="260" fill="#6a4426" />
                <rect x="720" y="480" width="160" height="18" fill="#6a4426" />
              </g>
            </svg>
          }
        />
      </div>
      <div className="relative z-20 h-full">
        <Narration color={DESERT} step={step} tone={step >= 4 && step < 6 ? 'quiet' : 'normal'} place={step === 6 ? 'right' : 'bottom-left'} lines={LOGAN_LINES} />
      </div>
      {step >= 6 && (
        <div className="absolute right-[5cqw] top-[48cqh] z-20 flex gap-[0.5cqw]">
          <Source kind="film" />
          <Source kind="theory" />
        </div>
      )}
    </div>
  )
}
