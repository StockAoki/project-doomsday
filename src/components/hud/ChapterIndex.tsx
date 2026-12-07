import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { useRef } from 'react'
import { EASE } from '../../animations/presets'
import { chapterRatio, progress } from '../../engine/progress'
import { prefersReducedMotion } from '../../hooks/useReducedMotion'
import { useStore } from '../../lib/createStore'
import type { ActDefinition, Scene } from '../../types/presentation'
import { sceneLabel } from '../../scenes/sceneUtils'

const pad = (n: number) => String(n).padStart(2, '0')

/** Menú lateral: escenas del capítulo actual y capítulos del acto. */
export function ChapterIndex({
  act,
  chapterId,
  scenes,
  sceneIndex,
  onScene,
  onChapter,
  onClose,
}: {
  act: ActDefinition
  chapterId: string
  scenes: Scene[]
  sceneIndex: number
  onScene: (i: number) => void
  onChapter: (id: string) => void
  onClose: () => void
}) {
  const ref = useRef<HTMLDivElement>(null)
  const state = useStore(progress)

  useGSAP(
    () => {
      const reduced = prefersReducedMotion()
      gsap.fromTo('.js-drawer', { xPercent: reduced ? 0 : -100, autoAlpha: reduced ? 0 : 1 }, { xPercent: 0, autoAlpha: 1, duration: reduced ? 0.25 : 0.7, ease: EASE.cine })
      gsap.fromTo('.js-row', { autoAlpha: 0, x: reduced ? 0 : -16 }, { autoAlpha: 1, x: 0, duration: 0.5, stagger: 0.03, delay: 0.2, ease: EASE.cine })
    },
    { scope: ref },
  )

  return (
    <div ref={ref} className="absolute inset-0 bg-black/50" onClick={onClose}>
      <aside
        className="js-drawer absolute inset-y-0 left-0 flex w-[34cqw] flex-col border-r border-[var(--act-glow)]/40 bg-[color-mix(in_oklab,var(--act-base)_92%,transparent)] px-[2.6cqw] py-[5cqh] backdrop-blur-md"
        onClick={(e) => e.stopPropagation()}
      >
        <p className="font-hud text-[0.85cqw] font-bold uppercase tracking-[0.45em] text-[var(--act-glow)]">
          Acto {act.numeral} · Escenas
        </p>
        <ol className="mt-[2cqh] min-h-0 flex-1 overflow-y-auto pr-[0.5cqw]">
          {scenes.map((s, i) => (
            <li key={s.id} className="js-row">
              <button
                type="button"
                onClick={() => onScene(i)}
                className={`flex w-full items-baseline gap-[1.2cqw] border-b border-white/8 py-[1.2cqh] text-left transition-colors ${
                  i === sceneIndex ? 'text-white' : 'text-doom-silver/60 hover:text-white'
                }`}
              >
                <span className={`font-hud text-[0.95cqw] font-bold ${i === sceneIndex ? 'text-[var(--act-glow)]' : ''}`}>{pad(i + 1)}</span>
                <span className="font-body text-[1.25cqw]">{sceneLabel(s, i)}</span>
              </button>
            </li>
          ))}
        </ol>

        <p className="mt-[3cqh] font-hud text-[0.85cqw] font-bold uppercase tracking-[0.45em] text-[var(--act-glow)]">Capítulos del acto</p>
        <ol className="mt-[1.4cqh]">
          {act.chapters.map((c) => {
            const ratio = chapterRatio(state, c.id)
            const current = c.id === chapterId
            return (
              <li key={c.id} className="js-row">
                <button
                  type="button"
                  onClick={() => onChapter(c.id)}
                  className={`relative flex w-full items-center justify-between py-[0.9cqh] text-left transition-colors ${
                    current ? 'text-white' : 'text-doom-silver/55 hover:text-white'
                  }`}
                >
                  <span className="font-hud text-[1cqw] font-semibold uppercase tracking-[0.15em]">
                    {pad(c.number)} · {c.title}
                  </span>
                  <span className="font-hud text-[0.8cqw] tracking-[0.2em] text-doom-silver/45">{Math.round(ratio * 100)}%</span>
                  <span className="absolute bottom-0 left-0 h-px bg-[var(--act-glow)]/70" style={{ width: `${ratio * 100}%` }} />
                </button>
              </li>
            )
          })}
        </ol>
      </aside>
    </div>
  )
}

/** Tarjeta de fin de capítulo. */
export function EndCard({
  hasNext,
  nextTitle,
  onNext,
  onReplay,
  onMenu,
}: {
  hasNext: boolean
  nextTitle?: string
  onNext: () => void
  onReplay: () => void
  onMenu: () => void
}) {
  const ref = useRef<HTMLDivElement>(null)
  useGSAP(
    () => {
      const reduced = prefersReducedMotion()
      gsap.fromTo(ref.current, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6 })
      gsap.fromTo(
        '.js-end',
        { autoAlpha: 0, y: reduced ? 0 : 24, filter: reduced ? 'none' : 'blur(8px)' },
        { autoAlpha: 1, y: 0, filter: 'blur(0px)', duration: 1, stagger: 0.12, ease: EASE.cine, delay: 0.2 },
      )
    },
    { scope: ref },
  )

  const btn = 'group relative px-[2cqw] py-[1.4cqh] font-hud text-[1.05cqw] font-bold uppercase tracking-[0.35em] transition-colors'

  return (
    <div ref={ref} className="absolute inset-0 grid place-items-center bg-black/75 backdrop-blur-sm">
      <div className="text-center">
        <p className="js-end font-hud text-[1cqw] font-semibold uppercase tracking-[0.6em] text-[var(--act-glow)]">Archivo desbloqueado</p>
        <h2 className="js-end text-act-metal mt-[2cqh] font-display text-[6.5cqw] uppercase leading-none">Capítulo completado</h2>
        <div className="js-end mx-auto mt-[3cqh] hud-line w-[30cqw]" />
        {hasNext && nextTitle && (
          <p className="js-end mt-[3cqh] font-hud text-[1cqw] font-semibold uppercase tracking-[0.4em] text-doom-silver/60">
            A continuación · <span className="text-white">{nextTitle}</span>
          </p>
        )}
        <div className="js-end mt-[5cqh] flex items-center justify-center gap-[2cqw]">
          {hasNext && (
            <button type="button" onClick={onNext} className={`${btn} bg-[var(--act-primary)]/30 text-white hover:bg-[var(--act-primary)]/55`}>
              Siguiente capítulo <span className="ml-[0.6cqw] text-doom-silver/60">Enter</span>
            </button>
          )}
          <button type="button" onClick={onReplay} className={`${btn} text-doom-silver/70 hover:text-white`}>
            Repetir <span className="ml-[0.6cqw] text-doom-silver/40">R</span>
          </button>
          <button type="button" onClick={onMenu} className={`${btn} text-doom-silver/70 hover:text-white`}>
            Menú <span className="ml-[0.6cqw] text-doom-silver/40">Esc</span>
          </button>
        </div>
      </div>
    </div>
  )
}
