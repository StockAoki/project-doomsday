import { useEffect, useMemo, useRef } from 'react'
import { ACTS } from '../../../data/acts'
import { CARTA } from '../../../data/carta'
import { nav } from '../../../engine/navigation'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { AssetOr } from '../../acto-1/c03/GemIcon'
import { useBeats } from '../../acto-3/c12/useBeats'
import { DoomMask } from '../../shared/doom/DoomFigure'
import { OriginTag } from '../../shared/doom/OriginTag'
import { Emblem } from '../../shared/doomsday/Emblem'
import { EMBLEMS, type EmblemId } from '../../shared/doomsday/emblems'
import { MultiverseTree } from '../../shared/loki/MultiverseTree'
import { createTreeCtl } from '../../shared/loki/treeModel'
import { btn20, COSMOS20_BG, DOOM20, FINAL_BG, GOLD20, markOnce20, MEDIA20, PAL20, ROSE20, sfx20 } from './data20'

/* ═════════════ Escena 30 · Misión completada ═════════════ */

export const COMPLETE_STEPS = 4

export function MissionComplete({ step, active }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const tree = useMemo(() => createTreeCtl({ growth: 0, zoom: 22, glow: 0.9, throne: 0.4, danger: 0 }), [])
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL20.final, mode: 'cosmic', intensity: 0.1 })
      tl.fromTo(q('.js-act'), { autoAlpha: 0.15 }, { autoAlpha: 1, duration: 0.5, stagger: 0.35 }, 0)
    }
    if (reached(1)) {
      sfx20('reveal')
      tl.fromTo(q('.js-ch'), { autoAlpha: 0, scale: reduced ? 1 : 0.4 }, { autoAlpha: 1, scale: 1, duration: 0.4, stagger: 0.06 }, 0)
    }
    if (reached(2)) {
      tl.to(q('.js-grid'), { autoAlpha: 0, y: reduced ? 0 : -20, duration: 0.8 }, 0)
      tl.to(tree, { growth: 1, duration: reduced ? 0.01 : 3, ease: 'power2.out' }, 0.2)
    }
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={FINAL_BG}>
      <div className="js-s2 invisible absolute inset-0">{active && <MultiverseTree ctl={tree} className="absolute inset-0" />}</div>
      <div className="js-grid absolute inset-x-[6cqw] top-[16cqh] grid grid-cols-5 gap-[1.2cqw]">
        {ACTS.map((a) => (
          <div key={a.id} className="js-act text-center opacity-15">
            <p className="font-display text-[2.6cqw] leading-none" style={{ color: a.palette.primary, textShadow: `0 0 1.5cqw ${a.palette.glow}` }}>
              {a.numeral}
            </p>
            <p className="mt-[0.4cqh] font-hud text-[0.7cqw] font-bold uppercase tracking-[0.14em] text-white/80">{a.title}</p>
            <div className="mt-[1.6cqh] flex flex-wrap justify-center gap-[0.5cqw]">
              {a.chapters.map((c) => (
                <span key={c.id} className="js-ch invisible grid size-[2.6cqw] place-items-center rounded-full border-2 font-mono text-[0.8cqw] font-bold text-white" style={{ borderColor: a.palette.glow, boxShadow: `0 0 1cqw ${a.palette.glow}88`, background: `${a.palette.primary}55` }}>
                  {c.id.replace('c', '')}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-[12cqh] space-y-[1.2cqh] text-center">
        <p className="js-s3 invisible font-display text-[2.6cqw] uppercase leading-none tracking-[0.06em] text-white">20 capítulos. 5 actos.</p>
        <p className="js-s3 invisible font-display text-[2.6cqw] uppercase leading-none tracking-[0.06em] text-[#C8D2E0]">Innumerables historias.</p>
        <p className="js-s3 invisible font-hud text-[1.4cqw] font-bold uppercase tracking-[0.3em]" style={{ color: DOOM20, textShadow: `0 0 1.2cqw ${DOOM20}` }}>
          Una experiencia creada especialmente para ti.
        </p>
      </div>
    </div>
  )
}

/* ═════════════ Escena 31 · Para mi princesa ═════════════ */

export const LETTER_STEPS = CARTA.parrafos.length + 2

export function Letter({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(
    root,
    step,
    ({ reached }) => {
      if (reached(0)) deferAtmosphere({ palette: PAL20.intimate, mode: 'cosmic', intensity: 0.06 })
      if (reached(LETTER_STEPS - 1)) markOnce20('letterAt')
    },
    { y: 8 },
  )
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={COSMOS20_BG}>
      <div className="pointer-events-none absolute inset-0" style={{ background: `radial-gradient(ellipse at 50% 50%, ${ROSE20}14, transparent 60%)` }} />
      <div className="absolute inset-x-[18cqw] top-[12cqh] space-y-[2.4cqh]">
        <p className="js-s0 invisible font-regal text-[2cqw] text-[#FFE8F0]">{CARTA.saludo}</p>
        {CARTA.parrafos.map((t, i) => (
          <p key={t} className={`js-s${i + 1} invisible font-body text-[1.45cqw] font-light leading-relaxed text-white/90`}>
            {t}
          </p>
        ))}
        <div className={`js-s${LETTER_STEPS - 1} invisible pt-[1.5cqh] text-right`}>
          <p className="font-body text-[1.3cqw] italic text-white/80">{CARTA.despedida}</p>
          <p className="font-regal text-[2cqw]" style={{ color: ROSE20, textShadow: `0 0 1.2cqw ${ROSE20}66` }}>
            {CARTA.firma}
          </p>
        </div>
      </div>
    </div>
  )
}

/* ═════════════ Escena 32 · Gran final ═════════════ */

const CONVERGE: EmblemId[] = ['avengers', 'newav', 'panther', 'talokan', 'xmen', 'ff', 'tva']

export const GRAND_STEPS = 5

export function GrandFinale({ step, active }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const tree = useMemo(() => createTreeCtl({ growth: 1, zoom: 26, glow: 0.6, throne: 0.2, danger: 0 }), [])
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    const w = root.current?.clientWidth ?? 1280
    if (reached(0)) {
      deferAtmosphere({ palette: PAL20.cosmos, mode: 'cosmic', intensity: 0.12 })
      q('.js-em').forEach((el, i) => {
        const ang = (i / CONVERGE.length) * Math.PI * 2
        tl.fromTo(el, { autoAlpha: 0, x: reduced ? 0 : Math.cos(ang) * w * 0.5, y: reduced ? 0 : Math.sin(ang) * w * 0.3 }, { autoAlpha: 1, x: 0, y: 0, duration: 2.2, ease: 'power3.out' }, i * 0.08)
      })
    }
    if (reached(1)) tl.fromTo(q('.js-tree'), { autoAlpha: 0 }, { autoAlpha: 0.55, duration: 2 }, 0)
    if (reached(2)) {
      sfx20('doom')
      tl.to(q('.js-dim'), { autoAlpha: 0.75, duration: 1.6 }, 0)
      tl.to(q('.js-ring'), { autoAlpha: 0.25, duration: 1.6 }, 0)
      tl.fromTo(q('.js-mask'), { autoAlpha: 0, scale: reduced ? 1 : 1.15 }, { autoAlpha: 0.85, scale: 1, duration: 2.4 }, 0.4)
    }
    if (reached(3)) tl.to(q('.js-mask'), { autoAlpha: 0.25, duration: 1 }, 0)
    if (reached(4)) {
      sfx20('medal')
      tl.to(q('.js-saga'), { autoAlpha: 0, duration: 0.6 }, 0)
    }
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden bg-black">
      <div className="js-tree invisible absolute inset-0">{active && <MultiverseTree ctl={tree} className="absolute inset-0" />}</div>
      <div className="js-ring absolute left-1/2 top-1/2 size-0">
        {CONVERGE.map((id, i) => {
          const ang = (i / CONVERGE.length) * Math.PI * 2 - Math.PI / 2
          return (
            <div key={id} className="absolute" style={{ left: `${Math.cos(ang) * 13}cqw`, top: `${Math.sin(ang) * 13}cqw` }}>
              <Emblem id={id} className="js-em invisible -ml-[3cqw] -mt-[3cqw] block size-[6cqw]" color={EMBLEMS[id].color} />
            </div>
          )
        })}
      </div>
      <div className="js-dim invisible pointer-events-none absolute inset-0 bg-black" />
      <div className="js-mask invisible pointer-events-none absolute left-1/2 top-1/2 h-[54cqh] w-[22cqw] -translate-x-1/2 -translate-y-1/2">
        <DoomMask className="h-full w-full" />
      </div>
      <div className="js-saga pointer-events-none absolute inset-x-0 top-[34cqh] space-y-[2cqh] text-center">
        <p className="js-s3 invisible font-display text-[2.4cqw] uppercase tracking-[0.3em] text-[#C8D2E0]">The Infinity Saga</p>
        <p className="js-s3 invisible font-display text-[2.4cqw] uppercase tracking-[0.3em] text-[#C8D2E0]">The Multiverse Saga</p>
        <p className="js-s3 invisible font-display text-[3.6cqw] uppercase tracking-[0.2em] text-white" style={{ textShadow: `0 0 2cqw ${DOOM20}` }}>
          It all leads here
        </p>
      </div>
      <div className="pointer-events-none absolute inset-x-0 top-[30cqh] space-y-[1.6cqh] text-center">
        <p className="js-s4 invisible font-display text-[5.6cqw] uppercase leading-none tracking-[0.06em] text-white" style={{ textShadow: `0 0 3cqw ${DOOM20}` }}>
          Avengers: Doomsday
        </p>
        <p className="js-s4 invisible font-regal text-[2cqw] font-bold uppercase tracking-[0.5em]" style={{ color: GOLD20 }}>
          Fio Edition
        </p>
        <p className="js-s4 invisible font-hud text-[1.5cqw] font-bold uppercase tracking-[0.4em]" style={{ color: DOOM20 }}>
          Misión completada
        </p>
      </div>
      <div className="js-s0 invisible absolute right-[3cqw] top-[3cqh] flex items-center gap-[0.5cqw]">
        <OriginTag kind="interp" />
        <span className="font-mono text-[0.56cqw] uppercase tracking-[0.16em] text-white/45">Composición original de esta presentación</span>
      </div>
    </div>
  )
}

/* ═════════════ Escena 33 · Pantalla final ═════════════ */

const FINAL_ACTIONS: { label: string; go: () => void; main?: boolean }[] = [
  { label: 'Ver certificado', go: () => nav.goToScene(27) },
  { label: 'Ver logros', go: () => nav.goToScene(26) },
  { label: 'Explorar personajes', go: () => nav.goToScene(13) },
  { label: 'Explorar universos', go: () => nav.goToScene(2) },
  { label: 'Repetir evaluación', go: () => nav.goToScene(24) },
  { label: 'Ver avances', go: () => nav.goToScene(17) },
  { label: 'Cuenta regresiva', go: () => nav.goToScene(28) },
  { label: 'Menú principal', go: () => nav.exit(), main: true },
  { label: 'Repetir la experiencia', go: () => nav.openChapter('c01', 0), main: true },
]

export const FINAL_SCREEN_STEPS = 2

export function FinalScreen({ step, active }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (active) markOnce20('finalAt')
  }, [active])
  useBeats(root, step, ({ reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL20.final, mode: 'cosmic', intensity: 0.1 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={FINAL_BG}>
      <AssetOr src={MEDIA20.poster} alt="" className="pointer-events-none absolute inset-0 h-full w-full opacity-15" fallback={null} />
      <div className="absolute inset-x-0 top-[16cqh] text-center">
        <p className="js-s0 invisible font-mono text-[0.9cqw] uppercase tracking-[0.5em] text-[#2FBF6A]">Project Doomsday · Fio Edition</p>
        <p className="js-s0 invisible mt-[2cqh] font-display text-[4.6cqw] uppercase leading-none tracking-[0.04em] text-white" style={{ textShadow: `0 0 2.5cqw ${DOOM20}88` }}>
          Estás lista para Doomsday
        </p>
      </div>
      <div className="js-s1 invisible absolute inset-x-[16cqw] top-[42cqh] grid grid-cols-3 gap-[0.8cqw]">
        {FINAL_ACTIONS.map((a) => (
          <button key={a.label} type="button" onClick={(e) => (e.currentTarget.blur(), sfx20('module'), a.go())} className={`${btn20} py-[1.4cqh] text-[0.85cqw] hover:bg-[#2FBF6A]/15`} style={{ borderColor: a.main ? '#C8D2E0' : `${DOOM20}88` }}>
            {a.label}
          </button>
        ))}
      </div>
      <p className="js-s1 invisible absolute inset-x-0 bottom-[12cqh] text-center font-body text-[0.8cqw] text-white/50">Tu progreso queda guardado. Nada se reinicia automáticamente.</p>
    </div>
  )
}
