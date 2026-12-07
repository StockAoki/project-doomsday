import { gsap } from 'gsap'
import { useEffect, useRef, useState } from 'react'
import { setAtmosphere } from '../../../engine/atmosphere'
import { audio } from '../../../engine/audio'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { useStore } from '../../../lib/createStore'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { Narration } from '../../acto-1/c06/kit06'
import { useSteps } from '../../acto-1/c06/useSteps'
import { MultiverseTree } from '../../shared/loki/MultiverseTree'
import { createTreeCtl } from '../../shared/loki/treeModel'
import { SparkPortal } from '../../shared/multiverse/Portals'
import { Portrait, Source } from '../../shared/tva/TvaKit'
import { addSeen, c11, CAST, CAST_DIR, DEADPOOLS, DP_RED, DWELLERS, MIND, PAL11, RESISTANCE, sfx11, WV_BLUE, WV_YELLOW } from './data11'
import { DpMask, DpNote, Head11, WolverineMask } from './kit11'

/* ═══════════════════════════════════════════════════════════════
   Escenas 19–22 del Capítulo 11: la historia del nuevo Wolverine,
   las variantes de Deadpool, la resistencia y la amenaza de Cassandra.
   ═══════════════════════════════════════════════════════════════ */

/* ───────────── Escena 19 · La historia del nuevo Wolverine ───────────── */

const STORY = [
  { k: 'Su secreto', t: 'Se siente un fracaso', d: 'Este Wolverine cree que es el peor de todos. Y tiene un motivo.' },
  { k: 'Su mundo', t: 'Se alejó de los X-Men', d: 'Dio la espalda a su equipo y se marchó.' },
  { k: 'Lo que pasó', t: 'Sin él', d: 'Mientras estaba lejos, los humanos acabaron con sus compañeros.' },
  { k: 'Después', t: 'Reaccionó con violencia', d: 'La pérdida le llevó a una reacción violenta de la que no se siente orgulloso.' },
  { k: 'Hoy', t: 'La culpa', d: 'Desde entonces carga con la culpa de no haber estado allí.' },
  { k: 'Laura', t: 'Un nuevo propósito', d: 'Conocer a Laura le ayuda a replantearse quién puede llegar a ser.' },
]

export const STORY_STEPS = 6

export function WolverineStory({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useSteps(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL11.wolv, mode: 'electric', intensity: 0.1, energy: 0 })
      tl.fromTo(q('.js-figure'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.6 })
    }
    if (reached(1)) tl.fromTo(q('.js-team'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.12 }).to(q('.js-figure'), { x: () => (root.current?.clientWidth ?? 1600) * 0.04, duration: 1.2 }, '<')
    if (reached(2)) tl.to(q('.js-team'), { filter: 'grayscale(1) brightness(0.45)', duration: reduced ? 0.2 : 1.6, stagger: 0.15 }).fromTo(q('.js-fallen'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8 })
    if (reached(3)) tl.fromTo(q('.js-red'), { autoAlpha: 0.5 }, { autoAlpha: 0, duration: 1.2 })
    if (reached(5)) {
      tl.add(() => setAtmosphere({ palette: PAL11.warm, mode: 'embers', intensity: 0.2 }))
        .fromTo(q('.js-light'), { autoAlpha: 0 }, { autoAlpha: 1, duration: reduced ? 0.3 : 2 })
        .fromTo(q('.js-laura'), { autoAlpha: 0, x: -20 }, { autoAlpha: 1, x: 0, duration: 1 }, '<0.4')
        .fromTo(q('.js-not'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8 })
    }
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={{ background: 'linear-gradient(180deg, #050a1c, #010204)' }}>
      <div className="js-light invisible pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(ellipse at 72% 70%, rgb(255 190 110 / 0.28), transparent 55%)' }} />
      <div className="js-red invisible pointer-events-none absolute inset-0 bg-[#8a1010]" />
      <div className="absolute left-[5cqw] top-[10cqh] grid w-[50cqw] grid-cols-5 gap-[0.8cqw]">
        {Array.from({ length: 5 }, (_, i) => (
          <div key={i} className="js-team invisible relative h-[20cqh] border border-[#2F5BD8]/50 bg-[#0a1430]">
            <svg viewBox="0 0 100 120" className="absolute inset-x-0 bottom-0 h-[75%] w-full opacity-40" aria-hidden>
              <circle cx="50" cy="40" r="18" fill={WV_BLUE} />
              <path d="M16 120 Q18 74 50 70 Q82 74 84 120 Z" fill={WV_BLUE} />
            </svg>
            <span className="absolute inset-x-0 top-[0.6cqh] text-center font-mono text-[0.55cqw] uppercase tracking-[0.15em] text-[#9FC2FF]">X-Men</span>
            <span className="absolute inset-x-0 bottom-0 bg-black/70 py-[0.3cqh] text-center font-mono text-[0.5cqw] uppercase text-white/60">Compañero/a</span>
          </div>
        ))}
        <p className="js-fallen invisible col-span-5 font-mono text-[0.7cqw] uppercase tracking-[0.25em] text-white/50">Los X-Men de su realidad · la película no detalla cada nombre</p>
      </div>
      <div className="js-figure invisible absolute right-[14cqw] top-[30cqh] h-[56cqh] w-[22cqw]">
        <svg viewBox="0 0 300 400" className="h-full w-full" aria-hidden>
          <path d="M80 400 L90 270 Q96 220 130 210 L170 210 Q204 220 210 270 L220 400 Z" fill="#0a1020" />
          <circle cx="150" cy="170" r="40" fill="#0a1020" />
          <path d="M116 150 L92 96 L136 132 Z M184 150 L208 96 L164 132 Z" fill="#0a1020" />
          <path d="M60 400 L240 400 L230 380 L70 380 Z" fill="#14203a" />
        </svg>
      </div>
      <div className="js-laura invisible absolute right-[38cqw] top-[48cqh]">
        <Portrait p={CAST.laura} dir={CAST_DIR} className="h-[22cqh] w-[11cqw]" />
      </div>
      <div className="relative h-full">
        <Narration color={step >= 5 ? '#FFC88A' : '#7FA8FF'} step={step} tone="quiet" lines={STORY} />
      </div>
      <p className="js-not invisible absolute right-[5cqw] top-[10cqh] w-[30cqw] border-l-[0.3cqw] border-[#5AC8FF] bg-black/70 px-[1cqw] py-[0.8cqh] font-body text-[0.95cqw] leading-snug text-white/85">
        Recuerda: este Wolverine <b className="text-white">no es</b> el que murió en Logan. Viene de otra realidad.
      </p>
    </div>
  )
}

/* ───────────── Escena 20 · Las variantes de Deadpool ───────────── */

function VariantMask({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 200 220" className="h-full w-full" aria-hidden>
      {id === 'cowboy' && <path d="M20 70 Q100 40 180 70 L150 60 Q140 10 100 14 Q60 10 50 60 Z" fill="#6a4426" />}
      {id === 'nicepool' && <path d="M14 90 Q10 10 100 8 Q190 10 186 90 Q170 40 100 36 Q30 40 14 90 Z" fill="#E8B860" />}
      {id === 'dogpool' && <path d="M24 60 L10 0 L66 40 Z M176 60 L190 0 L134 40 Z" fill={DP_RED} stroke="#000" strokeWidth="5" />}
      {id === 'ladypool' && <path d="M14 100 Q6 200 40 214 L40 120 Z M186 100 Q194 200 160 214 L160 120 Z" fill="#B8402A" />}
      <g transform={id === 'babypool' ? 'translate(40 50) scale(0.6)' : id === 'kidpool' ? 'translate(25 30) scale(0.75)' : undefined}>
        <circle cx="100" cy="110" r="88" fill={DP_RED} stroke="#000" strokeWidth="6" />
        <path d="M22 80 Q60 62 92 96 Q90 136 52 138 Q24 130 22 80 Z M178 80 Q140 62 108 96 Q110 136 148 138 Q176 130 178 80 Z" fill="#111" />
        <ellipse cx="62" cy="108" rx="20" ry={id === 'nicepool' ? 18 : 12} fill="#fff" />
        <ellipse cx="138" cy="108" rx="20" ry={id === 'nicepool' ? 18 : 12} fill="#fff" />
      </g>
      {id === 'headpool' && <path d="M60 200 Q100 220 140 200" stroke="#888" strokeWidth="6" fill="none" strokeDasharray="6 6" />}
      {id === 'ladypool' && <path d="M84 30 L100 46 L116 30 L100 18 Z" fill="#FF6A8A" />}
    </svg>
  )
}

export const DPV_STEPS = 2

export function DeadpoolVariants({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const st = useStore(c11)
  const [open, setOpen] = useState<string | null>(null)
  useSteps(root, step, ({ tl, q, reached }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL11.dp, mode: 'embers', intensity: 0.3, energy: 0.3 })
      tl.fromTo(q('.js-dp'), { autoAlpha: 0, y: -60, rotation: () => gsap.utils.random(-30, 30) }, { autoAlpha: 1, y: 0, rotation: 0, duration: 0.45, stagger: 0.07, ease: 'bounce.out' })
    }
    if (reached(1)) tl.fromTo(q('.js-note'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.5 }).fromTo(q('.js-joke'), { autoAlpha: 0, scale: 1.4 }, { autoAlpha: 1, scale: 1, duration: 0.35, ease: 'back.out(2)' })
  })
  const flip = (id: string) => {
    setOpen(id)
    addSeen('deadpoolsSeen', id)
    audio.sfx('select')
    if (!prefersReducedMotion()) requestAnimationFrame(() => gsap.fromTo(`.js-dp-${id}`, { rotationY: 90 }, { rotationY: 0, duration: 0.35, ease: 'back.out(2)' }))
  }
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Head11 kicker="Catálogo multiversal de Wades" title="Las variantes de Deadpool" sub="Toca cada tarjeta para descubrirla." />
      <p className="absolute right-[5cqw] top-[9cqh] font-display text-[1.6cqw] uppercase text-white">
        Wades descubiertos: <span style={{ color: DP_RED }}>{st.deadpoolsSeen.length}</span> / {DEADPOOLS.length}
      </p>
      <div className="absolute inset-x-[5cqw] top-[26cqh] grid grid-cols-7 gap-[1cqw]" style={{ perspective: '60cqw' }}>
        {DEADPOOLS.map((d) => {
          const on = open === d.id
          const seen = st.deadpoolsSeen.includes(d.id)
          return (
            <button key={d.id} type="button" onClick={(e) => (flip(d.id), e.currentTarget.blur())} className={`js-dp js-dp-${d.id} invisible flex h-[44cqh] flex-col border-[0.2cqw] border-black bg-[#1a0408] px-[0.6cqw] py-[1cqh] text-left shadow-[0.3cqw_0.3cqw_0_#000]`} style={{ background: on ? DP_RED : undefined }}>
              <div className="h-[16cqh]">
                <VariantMask id={d.id} />
              </div>
              <p className="mt-[0.8cqh] font-display text-[1.25cqw] uppercase leading-none text-white">{seen || on ? d.name : '???'}</p>
              {(seen || on) && <p className="mt-[0.3cqh] inline-block self-start bg-black px-[0.4cqw] font-mono text-[0.55cqw] uppercase tracking-[0.12em] text-[#FFD84A]">{d.tag}</p>}
              {on && <p className="mt-[0.8cqh] font-body text-[0.85cqw] leading-snug text-white">{d.d}</p>}
            </button>
          )
        })}
      </div>
      <div className="js-note invisible absolute left-[5cqw] top-[74cqh] flex w-[50cqw] items-center gap-[1cqw] border border-white/15 bg-black/75 px-[1.2cqw] py-[1cqh]">
        <Source kind="film" />
        <p className="font-body text-[0.95cqw] leading-snug text-white/85">Solo describimos lo que se ve en la película: no inventamos de qué universo viene cada variante ni quién hay detrás de cada máscara.</p>
      </div>
      <DpNote className="js-joke invisible absolute right-[6cqw] top-[73cqh] w-[30cqw]" tilt={-2}>
        Todos somos guapísimos. Unos más que otros. Yo.
      </DpNote>
    </div>
  )
}

/* ───────────── Escena 21 · La resistencia ───────────── */

export const RESIST_STEPS = 4

export function Resistance({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useSteps(root, step, ({ tl, q, reached, instant }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL11.void, mode: 'embers', intensity: 0.3, energy: 0.3 })
      tl.fromTo(q('.js-g1'), { autoAlpha: 0, x: -60 }, { autoAlpha: 1, x: 0, duration: 0.6 }).fromTo(q('.js-g2'), { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.6 }, '<0.2').fromTo(q('.js-g3'), { autoAlpha: 0, x: 60 }, { autoAlpha: 1, x: 0, duration: 0.6 }, '<0.2')
    }
    if (reached(1)) tl.fromTo(q('.js-helm'), { autoAlpha: 0, scale: 0.4 }, { autoAlpha: 1, scale: 1, duration: 0.5, ease: 'back.out(2)' }).fromTo(q('.js-aim'), { strokeDashoffset: 300 }, { strokeDashoffset: 0, duration: 0.9 }, '<0.2')
    if (reached(2)) tl.add(() => !instant && audio.sfx('impact')).fromTo(q('.js-link'), { autoAlpha: 0, scaleX: 0 }, { autoAlpha: 1, scaleX: 1, duration: 0.6, transformOrigin: 'left center' }).fromTo(q('.js-clash'), { autoAlpha: 1, scale: 0.4 }, { autoAlpha: 0, scale: 2, duration: 0.8, stagger: 0.2 })
    if (reached(3)) tl.to(q('.js-helm, .js-aim'), { autoAlpha: 0.2, duration: 0.4 }).fromTo(q('.js-deal'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.6 }).fromTo(q('.js-joke'), { autoAlpha: 0, rotation: 8 }, { autoAlpha: 1, rotation: -2, duration: 0.4, ease: 'back.out(2)' })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={{ background: 'linear-gradient(180deg, #2a1a10, #0a0604)' }}>
      <Head11 kicker="El Vacío" title="La resistencia" color="#F2D2A0" />
      <div className="js-g1 invisible absolute left-[5cqw] top-[26cqh] w-[22cqw] text-center">
        <div className="flex justify-center gap-[0.6cqw]">
          <DpMask className="w-[8cqw]" />
          <WolverineMask className="w-[8cqw]" />
        </div>
        <p className="mt-[1cqh] font-display text-[1.6cqw] uppercase leading-none text-white">Deadpool y Wolverine</p>
      </div>
      <div className="js-g2 invisible absolute left-[33cqw] top-[24cqh] w-[34cqw] text-center">
        <div className="grid grid-cols-4 gap-[0.5cqw]">
          {RESISTANCE.map((h) => (
            <Portrait key={h.id} p={h.who} dir={CAST_DIR} className="h-[14cqh] w-full" label={false} />
          ))}
        </div>
        <p className="mt-[1cqh] font-display text-[1.6cqw] uppercase leading-none text-white">La resistencia</p>
        <p className="font-mono text-[0.6cqw] uppercase tracking-[0.15em] text-white/55">Blade · Elektra · Gambito · Laura</p>
      </div>
      <div className="js-g3 invisible absolute right-[5cqw] top-[22cqh] w-[24cqw] text-center">
        <Portrait p={CAST.cassandra} dir={CAST_DIR} className="mx-auto h-[16cqh] w-[8cqw]" label={false} />
        <div className="mt-[0.5cqh] flex justify-center gap-[0.3cqw]">
          {DWELLERS.map((d) => (
            <Portrait key={d.id} p={d.who} dir={CAST_DIR} className="h-[8cqh] w-[4cqw]" label={false} />
          ))}
        </div>
        <p className="mt-[1cqh] font-display text-[1.6cqw] uppercase leading-none" style={{ color: MIND }}>
          Cassandra y sus seguidores
        </p>
      </div>
      <svg viewBox="0 0 1600 900" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
        <path className="js-aim" d="M500 560 Q800 660 1100 560" stroke={WV_YELLOW} strokeWidth="4" fill="none" strokeDasharray="300" strokeDashoffset="300" />
      </svg>
      <div className="js-helm invisible absolute left-1/2 top-[58cqh] -translate-x-1/2 text-center">
        <svg viewBox="0 0 120 100" className="mx-auto w-[7cqw]" aria-hidden>
          <path d="M10 90 Q6 20 60 10 Q114 20 110 90 L86 90 L86 60 L34 60 L34 90 Z" fill="#8a3a2a" stroke="#000" strokeWidth="4" />
          <rect x="34" y="40" width="52" height="10" fill="#111" />
        </svg>
        <p className="mt-[0.6cqh] font-display text-[1.4cqw] uppercase leading-none text-white">Objetivo: el casco de Juggernaut</p>
        <p className="font-body text-[0.95cqw] text-white/75">Bloquea la telepatía: con él, Cassandra no podría controlarles.</p>
      </div>
      <div className="js-link invisible absolute left-[27cqw] top-[34cqh] h-[0.5cqh] w-[6cqw]" style={{ background: WV_YELLOW, boxShadow: `0 0 1cqw ${WV_YELLOW}` }} />
      {[0, 1, 2].map((i) => (
        <div key={i} className="js-clash invisible absolute size-[4cqw] rounded-full border-[0.3cqw]" style={{ left: `${68 + i * 1.5}cqw`, top: `${32 + i * 4}cqh`, borderColor: i % 2 ? MIND : DP_RED }} />
      ))}
      <div className="js-deal invisible absolute inset-x-[5cqw] top-[76cqh] flex items-center gap-[1.4cqw] border border-white/15 bg-black/80 px-[1.2cqw] py-[1cqh]">
        <SparkPortal open={step >= 3} className="size-[7cqh] shrink-0" color="#FF9A3A" />
        <div>
          <Source kind="film" />
          <p className="mt-[0.4cqh] font-body text-[1.02cqw] leading-snug text-white/90">Deadpool y Wolverine acaban ayudando a Cassandra… y ella les deja volver a Tierra-10005 a través de un portal.</p>
        </div>
      </div>
      <DpNote className="js-joke invisible absolute right-[6cqw] top-[60cqh] w-[24cqw]" tilt={-3}>
        Plan perfecto. Salvo por el detalle de «ayudar a la villana».
      </DpNote>
    </div>
  )
}

/* ───────────── Escena 22 · Una amenaza para todo el multiverso ───────────── */

export const THREAT_STEPS = 4

export function MultiverseThreat({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [ctl] = useState(() => createTreeCtl({ growth: 1, zoom: 24, throne: 1 }))
  useEffect(() => {
    const dg = [0, 0.15, 0.85, 0.5][Math.min(step, 3)]
    const tw = gsap.to(ctl, { danger: dg, zoom: step >= 2 ? 30 : 24, duration: prefersReducedMotion() ? 0.3 : 2.4, ease: 'power2.inOut' })
    return () => {
      tw.kill()
    }
  }, [step, ctl])
  useSteps(root, step, ({ tl, q, reached, instant }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL11.mind, mode: 'cosmic', intensity: 0.3 })
      tl.fromTo(q('.js-tree'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.2 }).fromTo(q('.js-s0'), { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.6 }, '<0.3')
    }
    if (reached(1)) tl.fromTo(q('.js-s1'), { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.6 })
    if (reached(2)) {
      tl.add(() => {
        if (!instant) sfx11('ripper')
        setAtmosphere({ palette: { ...PAL11.mind, glow: '#FF3A2E' }, intensity: 0.35, energy: 0.4 })
      })
        .fromTo(q('.js-s2'), { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.6 })
        .fromTo(q('.js-tag'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5 })
    }
    if (reached(3)) tl.fromTo(q('.js-s3'), { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.6 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <MultiverseTree ctl={ctl} className="js-tree invisible absolute inset-0" />
      <Head11 kicker="La amenaza" title="Un peligro para todo el multiverso" color={MIND} />
      <div className="absolute left-[5cqw] top-[24cqh] w-[34cqw] space-y-[1.2cqh]">
        <p className="js-s0 invisible border-l-[0.3cqw] bg-black/70 px-[1cqw] py-[0.8cqh] font-body text-[1.05cqw] leading-snug text-white/90" style={{ borderColor: MIND }}>
          Cassandra descubre que existe el Time Ripper, la máquina de Paradox.
        </p>
        <p className="js-s1 invisible border-l-[0.3cqw] bg-black/70 px-[1cqw] py-[0.8cqh] font-body text-[1.05cqw] leading-snug text-white/90" style={{ borderColor: MIND }}>
          Gracias al portal, sale del Vacío y llega a Tierra-10005.
        </p>
        <p className="js-s2 invisible border-l-[0.3cqw] bg-black/70 px-[1cqw] py-[0.8cqh] font-body text-[1.05cqw] leading-snug text-white/90" style={{ borderColor: '#FF3A2E' }}>
          Su plan: usarla para destruir las líneas temporales y que solo quede el Vacío.
        </p>
      </div>
      <p className="js-tag invisible absolute right-[5cqw] top-[9cqh] border border-[#FF6A5A] bg-black/70 px-[0.8cqw] py-[0.4cqh] font-mono text-[0.68cqw] uppercase tracking-[0.18em] text-[#FF8A7A]">Representación conceptual de su amenaza</p>
      <div className="js-s3 invisible absolute inset-x-[5cqw] top-[78cqh] flex items-center gap-[1cqw] border border-white/15 bg-black/80 px-[1.2cqw] py-[1cqh]">
        <Source kind="film" />
        <p className="font-body text-[1cqw] leading-snug text-white/85">Cassandra no se enfrenta a Loki y no llega a destruir el árbol que él sostiene. El árbol en rojo solo ilustra lo que estaba en juego.</p>
      </div>
    </div>
  )
}
