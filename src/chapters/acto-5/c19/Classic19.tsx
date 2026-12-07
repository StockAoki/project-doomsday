import { useMemo, useRef, useState } from 'react'
import { audio } from '../../../engine/audio'
import { useStore } from '../../../lib/createStore'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { Figure } from '../../acto-3/c12/kit12'
import { useBeats } from '../../acto-3/c12/useBeats'
import { ComicFrame } from '../c17/kit17'
import { DoomFigure } from '../../shared/doom/DoomFigure'
import { OriginTag } from '../../shared/doom/OriginTag'
import { MultiverseTree } from '../../shared/loki/MultiverseTree'
import { createTreeCtl } from '../../shared/loki/treeModel'
import { createCollapse, triggerChain } from '../../shared/multiverse/collapseModel'
import { MultiverseCollapseSimulator } from '../../shared/multiverse/MultiverseCollapseSimulator'
import { ROSTER_1984, WORLD_1984 } from './content19'
import { c19, COMIC_BG, DOOM19, INK19, MEDIA19, PAL19, PAPER, POP_BLUE, POP_RED, POP_YELLOW, RIFT_BG, see19, sfx19 } from './data19'
import { Burst, CosmicPresence, Head19, Panel19 } from './kit19'

/* ═══════════════════════════════════════════════════════════════
   Escenas 1–7 del Capítulo 19 · ETAPA 1 — Secret Wars (1984).
   Estética de cómic clásico (rojo, amarillo, azul, tramas de puntos,
   viñetas). Todo es HISTORIA DE LOS CÓMICS salvo indicación.
   ═══════════════════════════════════════════════════════════════ */

/* ───────────── Escena 1 · Cuando todo termina ───────────── */

export const END19_STEPS = 5

export function WhenAllEnds({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const tree = useMemo(() => createTreeCtl({ growth: 1, zoom: 24, throne: 1, glow: 1, danger: 0 }), [])
  const net = useMemo(() => createCollapse({ count: 44, seed: 19 }), [])
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL19.violet, mode: 'cosmic', intensity: 0.14 })
    if (reached(1)) {
      deferAtmosphere({ palette: PAL19.collapse, mode: 'cosmic', intensity: 0.2 })
      tl.to(tree, { danger: 0.9, duration: reduced ? 0.2 : 3.5 }, 0)
        .fromTo(q('.js-net'), { autoAlpha: 0 }, { autoAlpha: 0.85, duration: 1 }, 0.3)
        .add(() => {
          triggerChain(net, 4)
          sfx19('alarm')
        }, 0.5)
    }
    if (reached(2)) {
      tl.to(net, { dim: 0.8, duration: reduced ? 0.2 : 5 }, 0)
        .to(tree, { glow: 0.15, duration: reduced ? 0.2 : 5 }, 0)
        .to(q('.js-tree'), { autoAlpha: 0.25, duration: reduced ? 0.2 : 5 }, 0)
        .add(() => sfx19('rift'), 0.2)
    }
    if (reached(3)) tl.to(q('.js-net'), { autoAlpha: 0.15, duration: 1.2 }, 0)
    if (reached(4)) {
      deferAtmosphere({ palette: PAL19.classic, mode: 'embers', intensity: 0.12 })
      tl.to(q('.js-question'), { autoAlpha: 0.0, duration: 0.6 }, 0)
        .fromTo(q('.js-title'), { autoAlpha: 0, scale: reduced ? 1 : 1.3 }, { autoAlpha: 1, scale: 1, duration: reduced ? 0.3 : 1.4, ease: 'expo.out' }, 0.4)
        .add(() => sfx19('pow'), 0.5)
    }
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={RIFT_BG}>
      <div className="js-tree js-s0 invisible absolute inset-0">
        <MultiverseTree ctl={tree} className="absolute inset-0" />
      </div>
      <div className="js-net invisible absolute inset-[10%_6%_16%_6%]">
        <MultiverseCollapseSimulator model={net} controls={false} className="absolute inset-0" />
      </div>
      <p className="js-s0 invisible absolute left-[5cqw] top-[6cqh] font-mono text-[0.7cqw] uppercase tracking-[0.4em] text-[#E0C8FF]">Escena 1 · Cuando todo termina</p>
      <p className="js-s1 invisible absolute left-[5cqw] top-[9cqh] font-mono text-[0.62cqw] uppercase tracking-[0.2em] text-[#FFB0B8]">Incursiones · fracturas · realidades que desaparecen · representación conceptual</p>
      <p className="js-question js-s3 invisible pointer-events-none absolute inset-x-[8cqw] top-[38cqh] text-center font-display text-[3.4cqw] uppercase leading-tight text-white" style={{ textShadow: '0 0 2cqw #000' }}>
        ¿Qué ocurre cuando el multiverso entero llega a su fin?
      </p>
      <div className="js-title invisible pointer-events-none absolute inset-x-0 top-[26cqh] flex flex-col items-center">
        <p className="font-display text-[9cqw] uppercase leading-none" style={{ color: POP_YELLOW, WebkitTextStroke: `0.25cqw ${INK19}`, textShadow: `0.5cqw 0.5cqw 0 ${POP_RED}, 0 0 3cqw #000` }}>
          Secret Wars
        </p>
        <div className="mt-[2.4cqh] flex items-center gap-[0.8cqw] border-[0.18cqw] border-[#F4E8C8] bg-[#0E0A12]/90 px-[1.2cqw] py-[0.8cqh]" style={{ boxShadow: `0.35cqw 0.35cqw 0 ${POP_RED}` }}>
          <OriginTag kind="comic" />
          <span className="font-body text-[1cqw] text-white/90">Empezaremos explorando una historia publicada originalmente en los cómics.</span>
        </div>
      </div>
    </div>
  )
}

/* ───────────── Escena 2 · Secret Wars de 1984 ───────────── */

export const WARS84_STEPS = 4

function Tile({ c, on, onClick }: { c: (typeof ROSTER_1984)[number]; on: boolean; onClick: () => void }) {
  return (
    <button type="button" onClick={(e) => (onClick(), e.currentTarget.blur())} className="relative overflow-hidden border-[0.16cqw] border-[#F4E8C8] px-[0.7cqw] py-[0.6cqh] text-left transition-transform hover:-translate-y-[0.3cqh]" style={{ background: `linear-gradient(135deg, ${c.color}cc, ${c.color}55)`, boxShadow: on ? `0.3cqw 0.3cqw 0 ${POP_YELLOW}` : '0.25cqw 0.25cqw 0 #000' }}>
      <span className="absolute inset-0 opacity-40" style={{ backgroundImage: 'radial-gradient(rgb(0 0 0 / 0.5) 1px, transparent 1.4px)', backgroundSize: '0.6cqw 0.6cqw' }} />
      {c.team && <span className="relative block font-mono text-[0.5cqw] uppercase tracking-[0.15em] text-white/80">{c.team}</span>}
      <span className="relative block font-display text-[1cqw] uppercase leading-tight text-white" style={{ textShadow: '0.1cqw 0.1cqw 0 #000' }}>
        {c.name}
      </span>
    </button>
  )
}

export function Wars1984({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const { seen } = useStore(c19)
  const picked = seen['s2'] ?? []
  useBeats(root, step, ({ tl, q, reached }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL19.classic, mode: 'embers', intensity: 0.12 })
      tl.add(() => sfx19('pow'), 0.3)
    }
    if (reached(1) || reached(2)) tl.fromTo(q(`.js-burst${reached(1) ? 1 : 2}`), { scale: 0, rotate: -30 }, { scale: 1, rotate: 0, duration: 0.5, ease: 'back.out(2)' }, 0.1)
  })
  const groups = [
    { id: 'hero', label: 'Héroes', step: 1 },
    { id: 'villain', label: 'Villanos', step: 2 },
    { id: 'neutral', label: 'Ni uno ni otro', step: 2 },
  ] as const
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={COMIC_BG}>
      <Head19 kicker="Escena 2 · 1984–1985" title="Marvel Super Heroes Secret Wars" tag="comic" sub="Una serie limitada de 12 números publicada entre mayo de 1984 y abril de 1985. Guion de Jim Shooter; dibujo de Mike Zeck y Bob Layton." className="js-s0 invisible" />
      <ComicFrame src={MEDIA19.cover1984} alt="Portada de Secret Wars #1 (1984)" caption="Portada · 1984" className="js-s0 invisible absolute right-[5cqw] top-[6cqh] h-[36cqh] w-[17cqw]" color={POP_YELLOW}>
        <div className="absolute inset-0 grid place-items-center">
          <div className="text-center">
            <p className="font-display text-[2.4cqw] uppercase leading-none" style={{ color: POP_YELLOW, WebkitTextStroke: `0.12cqw ${INK19}`, textShadow: `0.25cqw 0.25cqw 0 ${POP_RED}` }}>
              Secret
              <br />
              Wars
            </p>
            <p className="mt-[1cqh] font-mono text-[0.55cqw] uppercase tracking-[0.2em] text-white/70">Composición propia · añade la portada autorizada</p>
          </div>
        </div>
      </ComicFrame>
      <div className="absolute bottom-[12cqh] left-[5cqw] right-[24cqw] top-[27cqh] flex flex-col gap-[1.4cqh]">
        {groups.map((g) => (
          <div key={g.id} className={`js-s${g.step} invisible relative flex gap-[0.8cqw]`}>
            <span className="flex w-[8cqw] shrink-0 items-center font-display text-[1.3cqw] uppercase leading-none" style={{ color: g.id === 'hero' ? '#8FB8FF' : g.id === 'villain' ? '#8FE8A8' : '#E8A8FF' }}>
              {g.label}
            </span>
            <div className="grid flex-1 grid-cols-4 gap-[0.6cqw]">
              {ROSTER_1984.filter((c) => c.side === g.id).map((c) => (
                <Tile key={c.id} c={c} on={picked.includes(c.id)} onClick={() => (see19('s2', c.id), audio.sfx('select'))} />
              ))}
            </div>
          </div>
        ))}
      </div>
      <Burst text="¡Héroes!" className="js-burst1 js-s1 invisible absolute right-[8cqw] top-[48cqh] h-[11cqh] w-[11cqw]" />
      <Burst text="¡Villanos!" color={POP_RED} ink="#fff" className="js-burst2 js-s2 invisible absolute right-[12cqw] top-[62cqh] h-[11cqh] w-[11cqw]" />
      <Panel19 className="js-s3 invisible absolute bottom-[12cqh] right-[5cqw] w-[18cqw]" title="Versiones de los cómics" tag="comic">
        <p className="font-body text-[0.8cqw] leading-snug text-white/85">Son los personajes de las historietas de 1984, no las versiones del cine. Magneto y Galactus no encajan del todo en ningún bando.</p>
      </Panel19>
    </div>
  )
}

/* ───────────── Escena 3 · El Beyonder ───────────── */

export const BEYONDER_STEPS = 4

const STREAKS = [
  [8, 20, '#4A8AF0'],
  [14, 64, POP_RED],
  [24, 38, '#5FC46A'],
  [86, 18, DOOM19],
  [90, 58, POP_YELLOW],
  [78, 78, '#A84AE8'],
] as const

export function Beyonder84({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL19.classic, mode: 'cosmic', intensity: 0.16 })
      tl.fromTo(q('.js-presence'), { autoAlpha: 0, scale: 0.4 }, { autoAlpha: 1, scale: 1, duration: reduced ? 0.3 : 2.2, ease: 'expo.out' }, 0).add(() => sfx19('cosmic'), 0.2)
    }
    if (reached(2)) {
      q('.js-streak').forEach((el, i) => {
        const r = el.getBoundingClientRect()
        const host = root.current!.getBoundingClientRect()
        const dx = host.left + host.width * 0.5 - (r.left + r.width / 2)
        const dy = host.top + host.height * 0.5 - (r.top + r.height / 2)
        tl.fromTo(el, { autoAlpha: 0, x: 0, y: 0, scale: 1 }, { autoAlpha: 1, duration: 0.3 }, i * 0.18).to(el, { x: dx, y: dy, scale: 0.2, autoAlpha: 0, duration: reduced ? 0.2 : 1.4, ease: 'power3.in' }, 0.3 + i * 0.18)
      })
      tl.fromTo(q('.js-planet'), { autoAlpha: 0, scale: 0.6 }, { autoAlpha: 1, scale: 1, duration: 1.2 }, 1.6).add(() => sfx19('cosmic'), 1.4)
    }
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={COMIC_BG}>
      <Head19 kicker="Escena 3 · 1984" title="El Beyonder" tag="comic" className="js-s0 invisible" />
      <CosmicPresence className="js-presence invisible absolute left-1/2 top-[50%] size-[40cqh] -translate-x-1/2 -translate-y-1/2" />
      <div className="js-planet invisible pointer-events-none absolute left-1/2 top-[50%] size-[13cqh] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#F4E8C8]" style={{ background: 'conic-gradient(from 30deg, #5FC46A, #C8A050, #4A8AF0, #A84AE8, #C8A050, #5FC46A)' }} />
      {STREAKS.map(([x, y, c], i) => (
        <span key={i} className="js-streak invisible absolute h-[6cqh] w-[3cqw]" style={{ left: `${x}cqw`, top: `${y}cqh` }}>
          <Figure className="h-full w-full" color={c} />
        </span>
      ))}
      <Panel19 className="js-s1 invisible absolute left-[5cqw] top-[24cqh] w-[24cqw]" title="Una entidad de otro nivel" tag="comic">
        <p className="font-body text-[0.86cqw] leading-snug text-white/90">Un ser de poder extraordinario que siente fascinación por los superhéroes de la Tierra.</p>
        <p className="mt-[0.6cqh] font-body text-[0.86cqw] leading-snug text-white/90">Crea un planeta, lo llena de armas y tecnología y lleva allí a héroes y villanos en contra de su voluntad para que se enfrenten.</p>
      </Panel19>
      <p className="js-s2 invisible absolute bottom-[14cqh] left-1/2 -translate-x-1/2 font-display text-[1.6cqw] uppercase text-white" style={{ textShadow: `0.15cqw 0.15cqw 0 ${POP_RED}` }}>
        Transportados a un planeta desconocido
      </p>
      <div className="js-s3 invisible absolute right-[5cqw] top-[24cqh] flex w-[24cqw] flex-col gap-[1cqh]">
        <Panel19 title="No confundir" tag="comic">
          <p className="font-body text-[0.84cqw] leading-snug text-white/90">
            <b>El Beyonder (1984)</b> es un único ser. <b>Los Beyonders (2015)</b>, en plural, son otras entidades que veremos más adelante. Historias posteriores relacionaron a ambos, pero no son lo mismo.
          </p>
        </Panel19>
        <Panel19 title="Fuera de los cómics" tag="theory">
          <p className="font-body text-[0.82cqw] leading-snug text-white/85">No hay confirmación de que el Beyonder aparezca en las películas.</p>
        </Panel19>
      </div>
    </div>
  )
}

/* ───────────── Escena 4 · El primer Battleworld ───────────── */

export const WORLD84_STEPS = 4

/** Planeta-mosaico (representación propia): parches de colores = fragmentos de muchos planetas. */
function Patchwork({ className = '', active, onPick }: { className?: string; active: string | null; onPick: (id: string) => void }) {
  const patches = [
    { id: 'heroes', d: 'M60 120 Q70 70 120 62 L150 110 Q120 150 80 160 Z' },
    { id: 'villanos', d: 'M150 110 L200 70 Q250 80 262 130 L220 170 Z' },
    { id: 'galactus', d: 'M80 160 Q120 150 150 110 L220 170 Q190 240 120 236 Q76 212 80 160 Z' },
    { id: 'denver', d: 'M120 62 Q170 40 200 70 L150 110 Z' },
  ]
  return (
    <svg viewBox="0 0 320 300" className={className} aria-label="Battleworld de 1984 (representación conceptual)">
      <defs>
        <clipPath id="bw84">
          <circle cx="160" cy="150" r="118" />
        </clipPath>
        <pattern id="dots84" width="6" height="6" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r="1.1" fill="#000" opacity="0.35" />
        </pattern>
      </defs>
      <circle cx="160" cy="150" r="124" fill="none" stroke={POP_YELLOW} strokeOpacity="0.4" strokeWidth="2" strokeDasharray="4 6" />
      <g clipPath="url(#bw84)">
        <rect width="320" height="300" fill="#3A2A4A" />
        {patches.map((p) => {
          const w = WORLD_1984.find((x) => x.id === p.id)!
          return (
            <g key={p.id} onClick={() => onPick(p.id)} className="cursor-pointer">
              <path d={p.d} fill={w.color} opacity={active === p.id ? 0.95 : 0.6} stroke={PAPER} strokeWidth={active === p.id ? 3 : 1.5} />
              <path d={p.d} fill="url(#dots84)" pointerEvents="none" />
            </g>
          )
        })}
        <path d="M42 150 Q160 186 278 150" fill="none" stroke="#000" strokeOpacity="0.25" strokeWidth="18" pointerEvents="none" />
      </g>
      <circle cx="160" cy="150" r="118" fill="none" stroke={PAPER} strokeWidth="3" />
    </svg>
  )
}

export function FirstBattleworld({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [pick, setPick] = useState<string | null>(null)
  useBeats(root, step, ({ reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL19.classic, mode: 'embers', intensity: 0.12 })
  })
  const choose = (id: string) => {
    setPick(id)
    see19('s4', id)
    audio.sfx('select')
  }
  const w = WORLD_1984.find((x) => x.id === pick)
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={COMIC_BG}>
      <Head19 kicker="Escena 4 · 1984" title="El primer Battleworld" tag={['comic', 'concept']} className="js-s0 invisible" />
      <Patchwork className="js-s0 invisible absolute left-[5cqw] top-[20cqh] h-[64cqh] w-[36cqw]" active={pick} onPick={choose} />
      <p className="js-s0 invisible absolute bottom-[12cqh] left-[5cqw] w-[36cqw] text-center font-mono text-[0.58cqw] uppercase tracking-[0.15em] text-white/50">Representación conceptual · toca cada zona</p>
      <div className="absolute right-[5cqw] top-[20cqh] flex w-[46cqw] flex-col gap-[1.2cqh]">
        <Panel19 className="js-s0 invisible" title="Un campo de batalla construido" tag="comic">
          <p className="font-body text-[0.88cqw] leading-snug text-white/90">El Beyonder creó este planeta uniendo fragmentos de muchos mundos. Su función era servir de escenario para el enfrentamiento.</p>
        </Panel19>
        <div className="js-s1 invisible grid grid-cols-2 gap-[0.6cqw]">
          {WORLD_1984.map((x) => (
            <button key={x.id} type="button" onClick={(e) => (choose(x.id), e.currentTarget.blur())} className="border-[0.14cqw] px-[0.8cqw] py-[0.6cqh] text-left font-hud text-[0.8cqw] font-bold uppercase tracking-[0.1em] text-white" style={{ borderColor: pick === x.id ? POP_YELLOW : PAPER, background: `${x.color}${pick === x.id ? '88' : '44'}` }}>
              {x.name}
            </button>
          ))}
        </div>
        <Panel19 className="js-s1 invisible min-h-[13cqh]" title={w ? w.name : 'Grupos y territorios'}>
          <p className="font-body text-[0.86cqw] leading-snug text-white/88">{w ? w.text : 'Elige un grupo o territorio para ver qué ocurre allí.'}</p>
        </Panel19>
        <Panel19 className="js-s2 invisible" title="Conflictos" tag="comic">
          <p className="font-body text-[0.84cqw] leading-snug text-white/88">Héroes contra villanos, pero también desconfianza dentro de cada bando, la amenaza de Galactus y alianzas que cambian.</p>
        </Panel19>
        <Panel19 className="js-s3 invisible" title="La ambición de Doom" tag="comic">
          <p className="font-body text-[0.86cqw] leading-snug text-white/90">Doom no quiere solo ganar la guerra: quiere el poder de quien los ha reunido.</p>
        </Panel19>
      </div>
    </div>
  )
}

/* ───────────── Escena 5 · Doom roba el poder del Beyonder ───────────── */

export const STEAL_STEPS = 5

export function DoomSteals({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL19.doom, mode: 'doom', intensity: 0.14 })
    if (reached(2)) {
      deferAtmosphere({ palette: PAL19.classic, mode: 'cosmic', intensity: 0.26 })
      tl.fromTo(q('.js-ray'), { autoAlpha: 0, scaleY: 0 }, { autoAlpha: 1, scaleY: 1, duration: reduced ? 0.2 : 1.2, stagger: 0.1, transformOrigin: '50% 0%' }, 0)
        .fromTo(q('.js-aura'), { autoAlpha: 0, scale: 0.5 }, { autoAlpha: 1, scale: 1, duration: reduced ? 0.3 : 2 }, 0.6)
        .add(() => sfx19('cosmic'), 0.2)
    }
    if (reached(4)) {
      deferAtmosphere({ palette: PAL19.doom, mode: 'doom', intensity: 0.1 })
      tl.to(q('.js-aura, .js-ray'), { autoAlpha: 0, duration: reduced ? 0.2 : 1.6 }, 0).add(() => sfx19('rift'), 0.1)
    }
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={COMIC_BG}>
      <Head19 kicker="Escena 5 · 1984" title="Doom roba el poder del Beyonder" tag="comic" className="js-s0 invisible" />
      <div className="absolute bottom-[10cqh] left-[30cqw] top-[16cqh] w-[22cqw]">
        {[30, 45, 60, 75].map((x) => (
          <span key={x} className="js-ray invisible absolute top-0 h-[40%] w-[0.5cqw]" style={{ left: `${x}%`, background: `linear-gradient(${POP_YELLOW}, transparent)`, filter: 'blur(0.2cqw)' }} />
        ))}
        <span className="js-aura invisible absolute inset-[10%_0_0_0] rounded-full" style={{ background: `radial-gradient(circle at 50% 40%, ${POP_YELLOW}88, ${POP_RED}22 45%, transparent 70%)` }} />
        <DoomFigure className="js-s0 invisible absolute inset-[8%_14%_0_14%] h-[92%] w-[72%]" />
      </div>
      <div className="absolute right-[5cqw] top-[18cqh] flex w-[40cqw] flex-col gap-[1.2cqh]">
        <Panel19 className="js-s1 invisible" title="El plan" tag="comic">
          <p className="font-body text-[0.86cqw] leading-snug text-white/90">Mientras Galactus empieza a devorar el planeta, Doom usa el cuerpo de Klaw para construir una máquina que absorbe el poder de Galactus.</p>
        </Panel19>
        <Panel19 className="js-s2 invisible" title="La energía entra en la armadura" tag="comic">
          <p className="font-body text-[0.86cqw] leading-snug text-white/90">Con ese nuevo poder, Doom roba el del Beyonder.</p>
        </Panel19>
        <Panel19 className="js-s3 invisible" title="Un precedente" tag="interp">
          <p className="font-body text-[0.9cqw] leading-snug text-white">Doom no se conforma con derrotar a sus adversarios: busca controlar poderes que superan sus capacidades originales.</p>
        </Panel19>
        <Panel19 className="js-s4 invisible" title="Y lo pierde" tag="comic">
          <p className="font-body text-[0.84cqw] leading-snug text-white/88">Sus poderes se descontrolan cuando Klaw lo convence de volver a usarlos. El Beyonder, que había poseído a Klaw, recupera su poder.</p>
          <p className="mt-[0.5cqh] font-hud text-[0.7cqw] font-bold uppercase tracking-[0.14em] text-[#FFD23A]">No es God Emperor Doom: eso ocurre en 2015.</p>
        </Panel19>
      </div>
    </div>
  )
}

/* ───────────── Escena 6 · El traje negro de Spider-Man ───────────── */

export const SUIT_STEPS = 4

/** Figura arácnida genérica (diseño propio; no reproduce el traje). */
function SpiderSil({ dark, className = '' }: { dark: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 100 200" className={className} aria-hidden>
      <circle cx="50" cy="30" r="17" fill={dark ? '#0A0A10' : POP_RED} stroke={PAPER} strokeWidth="2" />
      <path d="M40 26 Q44 20 48 28 Z M60 26 Q56 20 52 28 Z" fill="#F4F4F8" />
      <path d="M28 54 Q50 44 72 54 L78 120 L64 120 L60 190 L54 190 L50 130 L46 190 L40 190 L36 120 L22 120 Z" fill={dark ? '#0A0A10' : POP_BLUE} stroke={PAPER} strokeWidth="2" />
      <path d="M50 62 L42 76 L50 92 L58 76 Z" fill={dark ? '#F4F4F8' : '#111'} />
    </svg>
  )
}

export function BlackSuit({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL19.classic, mode: 'embers', intensity: 0.1 })
    if (reached(1)) tl.to(q('.js-red'), { autoAlpha: 0, duration: reduced ? 0.2 : 1.2 }, 0.4).fromTo(q('.js-black'), { autoAlpha: 0 }, { autoAlpha: 1, duration: reduced ? 0.2 : 1.2 }, 0.4)
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={COMIC_BG}>
      <Head19 kicker="Escena 6 · 1984" title="El traje negro de Spider-Man" tag="comic" className="js-s0 invisible" />
      <ComicFrame src={MEDIA19.cover1984n8} alt="Portada de Secret Wars #8 (1984)" caption="Secret Wars #8" className="js-s0 invisible absolute bottom-[12cqh] left-[8cqw] top-[22cqh] w-[24cqw]" color={POP_YELLOW}>
        <SpiderSil dark={false} className="js-red absolute inset-[8%_20%] h-[84%] w-[60%]" />
        <SpiderSil dark className="js-black invisible absolute inset-[8%_20%] h-[84%] w-[60%]" />
      </ComicFrame>
      <div className="absolute right-[6cqw] top-[22cqh] flex w-[46cqw] flex-col gap-[1.4cqh]">
        <Panel19 className="js-s1 invisible" title="Una máquina alienígena" tag="comic">
          <p className="font-body text-[0.9cqw] leading-snug text-white/90">Hulk y Thor le enseñan a Spider-Man un dispositivo alienígena que usaron para reponer su ropa. Peter encuentra una sustancia negra que se convierte en un traje nuevo.</p>
        </Panel19>
        <Panel19 className="js-s2 invisible" title="Lo que vendría después" tag="comic">
          <p className="font-body text-[0.9cqw] leading-snug text-white/90">Más adelante, en los cómics, se descubre que el traje es un simbionte: el origen de la historia que conduce a Venom.</p>
        </Panel19>
        <Panel19 className="js-s3 invisible" title="Cómics y cine" tag="films">
          <p className="font-body text-[0.86cqw] leading-snug text-white/85">Las películas cuentan el origen del traje negro y de Venom de otra manera. No forma parte de esta historia del cine.</p>
        </Panel19>
      </div>
    </div>
  )
}

/* ───────────── Escena 7 · Tres décadas después ───────────── */

export const DECADES_STEPS = 4

export function ThreeDecades({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL19.classic, mode: 'embers', intensity: 0.1 })
    if (reached(1)) {
      deferAtmosphere({ palette: PAL19.collapse, mode: 'cosmic', intensity: 0.14 })
      tl.to(q('.js-left'), { filter: 'saturate(0.3) brightness(0.6)', duration: reduced ? 0.2 : 1.4 }, 0).add(() => sfx19('rift'), 0.2)
    }
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden bg-[#06040A]">
      <div className="js-left absolute inset-y-0 left-0 w-1/2" style={COMIC_BG}>
        <p className="js-s0 invisible absolute left-[5cqw] top-[6cqh] font-mono text-[0.68cqw] uppercase tracking-[0.35em] text-[#FFD23A]">Escena 7 · Tres décadas después</p>
        <p className="js-s0 invisible absolute left-1/2 top-[24cqh] -translate-x-1/2 font-display text-[9cqw] leading-none" style={{ color: POP_YELLOW, WebkitTextStroke: `0.2cqw ${INK19}`, textShadow: `0.4cqw 0.4cqw 0 ${POP_RED}` }}>
          1984
        </p>
        <Panel19 className="js-s3 invisible absolute bottom-[14cqh] left-[5cqw] right-[3cqw]" title="1984" tag="comic">
          <p className="font-body text-[0.92cqw] leading-snug text-white/90">Héroes y villanos reunidos en un campo de batalla.</p>
        </Panel19>
      </div>
      <div className="absolute inset-y-0 right-0 w-1/2" style={RIFT_BG}>
        <p className="js-s1 invisible absolute left-1/2 top-[24cqh] -translate-x-1/2 font-display text-[9cqw] leading-none text-white" style={{ textShadow: '0 0 3cqw #FF3A4A88' }}>
          2015
        </p>
        <Panel19 stage="collapse" className="js-s3 invisible absolute bottom-[14cqh] left-[3cqw] right-[5cqw]" title="2015" tag="comic">
          <p className="font-body text-[0.92cqw] leading-snug text-white/90">La supervivencia y la reconstrucción de la realidad después del colapso del multiverso.</p>
        </Panel19>
      </div>
      <Panel19 stage="collapse" className="js-s2 invisible absolute left-1/2 top-[46cqh] w-[52cqw] -translate-x-1/2" title="El camino hacia 2015" tag="comic">
        <p className="font-body text-[0.9cqw] leading-snug text-white/90">
          Jonathan Hickman escribió una larga historia en <b>Avengers</b> y <b>New Avengers</b> que culminó en la etapa <b>Time Runs Out</b> y en <b>Secret Wars</b> (2015–2016): nueve números con dibujo de <b>Esad Ribić</b>.
        </p>
      </Panel19>
    </div>
  )
}
