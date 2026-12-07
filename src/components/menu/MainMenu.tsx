import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { EASE, metalSheen } from '../../animations/presets'
import { ACTS, CHAPTER_ORDER, PROLOGUE, findChapterMeta } from '../../data/acts'
import { setAtmosphere } from '../../engine/atmosphere'
import { audio } from '../../engine/audio'
import { toggleFullscreen } from '../../engine/fullscreen'
import { chapterRatio, overallRatio, progress } from '../../engine/progress'
import { prefersReducedMotion } from '../../hooks/useReducedMotion'
import { useStore } from '../../lib/createStore'
import type { ActDefinition } from '../../types/presentation'

/* ═══════════════════════════════════════════════════════════════
   Menú principal — selector de actos estilo AAA.
   Cinco paneles inclinados; el acto activo se expande, ilumina la
   escena con su paleta y cambia la atmósfera 3D.
   ═══════════════════════════════════════════════════════════════ */

const pad = (n: number) => String(n).padStart(2, '0')
const GROW_ACTIVE = 3.4
const SLANT = '1.6cqw'

interface Props {
  initialAct?: number
  onOpenChapter: (chapterId: string, scene?: number) => void
}

function actVars(act: ActDefinition): CSSProperties {
  return {
    '--p-primary': act.palette.primary,
    '--p-accent': act.palette.accent,
    '--p-glow': act.palette.glow,
    '--p-base': act.palette.base,
    '--p-secondary': act.palette.secondary,
  } as CSSProperties
}

export function MainMenu({ initialAct = 0, onOpenChapter }: Props) {
  const root = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(initialAct)
  const [focusChapter, setFocusChapter] = useState(-1)
  const leaving = useRef(false)
  const firstRun = useRef(true)
  const state = useStore(progress)
  const overall = overallRatio(state, CHAPTER_ORDER)
  const achievements = Object.keys(state.achievements ?? {}).length
  const last = state.lastChapterId ? findChapterMeta(state.lastChapterId) : null

  /* ─── Entrada ─── */
  const { contextSafe } = useGSAP(
    () => {
      const reduced = prefersReducedMotion()
      const q = gsap.utils.selector(root)
      gsap.set(q('.js-panel'), { flexGrow: (i: number) => (i === initialAct ? GROW_ACTIVE : 1) })
      if (reduced) {
        gsap.set(q('.js-panel'), { autoAlpha: 1 })
        gsap.fromTo(q('.js-menu-in'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5 })
        return
      }
      const tl = gsap.timeline({ defaults: { ease: EASE.cine } })
      tl.fromTo(q('.js-top'), { autoAlpha: 0, y: -20 }, { autoAlpha: 1, y: 0, duration: 1.1, stagger: 0.1 })
        .fromTo(
          q('.js-panel'),
          { autoAlpha: 0, yPercent: 12, clipPath: `polygon(${SLANT} 100%, 100% 100%, calc(100% - ${SLANT}) 100%, 0 100%)` },
          {
            autoAlpha: 1,
            yPercent: 0,
            clipPath: `polygon(${SLANT} 0, 100% 0, calc(100% - ${SLANT}) 100%, 0 100%)`,
            duration: 1.3,
            stagger: 0.09,
          },
          0.15,
        )
        .fromTo(q('.js-bottom'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1 }, '-=0.6')
      metalSheen(q('.js-brand')[0], { repeat: -1, delay: 1.5 })
    },
    { scope: root },
  )

  /* ─── Cambio de acto: expansión, iluminación y atmósfera ─── */
  useGSAP(
    () => {
      const act = ACTS[active]
      setAtmosphere({ mode: act.atmosphere, palette: act.palette, intensity: 1, fog: 0.6 })
      const q = gsap.utils.selector(root)
      const reduced = prefersReducedMotion()
      const d = reduced ? 0 : 1
      const panels = q('.js-panel')

      gsap.to(panels, { flexGrow: (i: number) => (i === active ? GROW_ACTIVE : 1), duration: 0.9 * d, ease: EASE.heavy })
      panels.forEach((panel, i) => {
        const p = gsap.utils.selector(panel)
        if (i === active) {
          gsap.to(p('.js-collapsed'), { autoAlpha: 0, duration: 0.25 * d })
          gsap.fromTo(
            p('.js-x'),
            { autoAlpha: 0, x: reduced ? 0 : -18 },
            { autoAlpha: 1, x: 0, duration: 0.8, stagger: 0.05 * d, ease: EASE.cine, delay: firstRun.current ? 0.9 : 0.35 * d },
          )
          gsap.to(p('.js-glow'), { autoAlpha: 1, duration: 0.8 })
          gsap.to(p('.js-numeral-bg'), { autoAlpha: 0.14, scale: 1, duration: 1.2, ease: EASE.cine })
        } else {
          gsap.to(p('.js-x'), { autoAlpha: 0, duration: 0.2 * d, overwrite: true })
          gsap.to(p('.js-collapsed'), { autoAlpha: 1, duration: 0.5 * d, delay: 0.3 * d })
          gsap.to(p('.js-glow'), { autoAlpha: 0, duration: 0.6 })
          gsap.to(p('.js-numeral-bg'), { autoAlpha: 0.05, scale: 0.9, duration: 1, ease: EASE.cine })
        }
      })
      firstRun.current = false
    },
    { scope: root, dependencies: [active] },
  )

  /* ─── Profundidad: inclinación con el ratón ─── */
  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      const row = root.current?.querySelector('.js-row')
      if (!row) return
      const rx = gsap.quickTo(row, 'rotationX', { duration: 1.2, ease: 'power3.out' })
      const ry = gsap.quickTo(row, 'rotationY', { duration: 1.2, ease: 'power3.out' })
      const onMove = (e: PointerEvent) => {
        ry((e.clientX / window.innerWidth - 0.5) * 6)
        rx(-(e.clientY / window.innerHeight - 0.5) * 4)
      }
      window.addEventListener('pointermove', onMove)
      return () => window.removeEventListener('pointermove', onMove)
    },
    { scope: root },
  )

  const selectAct = (i: number) => {
    if (leaving.current || i === active) return
    audio.sfx('whoosh')
    setActive(i)
    setFocusChapter(-1)
  }

  const open = contextSafe((chapterId: string, scene?: number) => {
    if (leaving.current) return
    leaving.current = true
    audio.sfx('impact')
    const q = gsap.utils.selector(root)
    if (prefersReducedMotion()) {
      gsap.to(root.current, { autoAlpha: 0, duration: 0.35, onComplete: () => onOpenChapter(chapterId, scene) })
      return
    }
    const fromPrologue = chapterId === PROLOGUE.id
    gsap
      .timeline({ onComplete: () => onOpenChapter(chapterId, scene) })
      .to(q('.js-top, .js-bottom'), { autoAlpha: 0, duration: 0.4, ease: EASE.in })
      .to(
        q('.js-panel'),
        {
          flexGrow: (i: number) => (!fromPrologue && i === active ? 40 : 0.0001),
          autoAlpha: (i: number) => (!fromPrologue && i === active ? 1 : 0),
          duration: 1,
          ease: EASE.heavy,
        },
        0,
      )
      .to(q('.js-x'), { autoAlpha: 0, duration: 0.3 }, 0)
      .to(q('.js-row'), { scale: 1.15, autoAlpha: 0, filter: 'blur(10px)', duration: 0.7, ease: EASE.in }, 0.55)
  })

  /* ─── Teclado ─── */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (leaving.current || e.ctrlKey || e.metaKey || e.altKey) return
      const act = ACTS[active]
      switch (e.key) {
        case 'ArrowRight':
          e.preventDefault()
          selectAct((active + 1) % ACTS.length)
          break
        case 'ArrowLeft':
          e.preventDefault()
          selectAct((active - 1 + ACTS.length) % ACTS.length)
          break
        case 'ArrowDown':
          e.preventDefault()
          setFocusChapter((f) => Math.min(f + 1, act.chapters.length - 1))
          audio.sfx('hover')
          break
        case 'ArrowUp':
          e.preventDefault()
          setFocusChapter((f) => Math.max(f - 1, 0))
          audio.sfx('hover')
          break
        case 'Enter':
        case ' ':
          e.preventDefault()
          if (focusChapter >= 0) open(act.chapters[focusChapter].id)
          else {
            setFocusChapter(0)
            audio.sfx('select')
          }
          break
        case 'Escape':
          setFocusChapter(-1)
          break
        case '0':
          open(PROLOGUE.id, 0)
          break
        case 'f':
        case 'F':
          void toggleFullscreen()
          break
        default: {
          const n = Number.parseInt(e.key, 10)
          if (n >= 1 && n <= ACTS.length) selectAct(n - 1)
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  return (
    <div ref={root} className="absolute inset-0">
      {/* Cabecera */}
      <header className="absolute left-[4cqw] right-[4cqw] top-[5cqh] flex items-start justify-between">
        <div className="js-top js-menu-in">
          <p className="js-brand text-metal font-regal text-[1.6cqw] font-black uppercase tracking-[0.35em]">Project Doomsday</p>
          <p className="mt-[0.6cqh] font-hud text-[0.85cqw] font-semibold uppercase tracking-[0.55em] text-doom-silver/55">
            Selecciona un acto
          </p>
        </div>
        <div className="js-top js-menu-in flex items-center gap-[2.4cqw]">
          {last && last.meta.id !== PROLOGUE.id && !state.chapters[last.meta.id]?.completed && (
            <button
              type="button"
              onClick={() => open(last.meta.id)}
              onMouseEnter={() => audio.sfx('hover')}
              className="group flex flex-col items-end text-right"
            >
              <span className="font-hud text-[0.8cqw] font-semibold uppercase tracking-[0.45em] text-[var(--act-glow)]">Continuar</span>
              <span className="font-hud text-[1.05cqw] font-bold uppercase tracking-[0.15em] text-doom-silver transition-colors group-hover:text-white">
                Acto {last.act.numeral} · {last.meta.title}
              </span>
            </button>
          )}
          {achievements > 0 && (
            <div className="text-right">
              <p className="font-hud text-[0.8cqw] font-semibold uppercase tracking-[0.45em] text-doom-silver/55">Logros</p>
              <p className="font-display text-[2cqw] leading-none text-[#F2C14E]">{achievements}</p>
            </div>
          )}
          <div className="text-right">
            <p className="font-hud text-[0.8cqw] font-semibold uppercase tracking-[0.45em] text-doom-silver/55">Progreso</p>
            <p className="font-display text-[2cqw] leading-none text-white">{Math.round(overall * 100)}%</p>
            <div className="mt-[0.6cqh] h-px w-[8cqw] bg-white/15">
              <div className="h-full bg-[var(--act-glow)] transition-[width] duration-700" style={{ width: `${overall * 100}%` }} />
            </div>
          </div>
        </div>
      </header>

      {/* Actos */}
      <div className="absolute inset-x-[4cqw] top-[16cqh] bottom-[14cqh]" style={{ perspective: '120cqw' }}>
        <div className="js-row flex h-full" style={{ transformStyle: 'preserve-3d' }}>
          {ACTS.map((act, i) => (
            <ActPanel
              key={act.id}
              act={act}
              index={i}
              active={i === active}
              focusChapter={i === active ? focusChapter : -1}
              ratio={(id) => chapterRatio(state, id)}
              onSelect={() => selectAct(i)}
              onFocusChapter={setFocusChapter}
              onOpen={(id) => open(id)}
            />
          ))}
        </div>
      </div>

      {/* Pie */}
      <footer className="js-bottom js-menu-in absolute bottom-[5cqh] left-[4cqw] right-[4cqw] flex items-center justify-between">
        <button
          type="button"
          onClick={() => open(PROLOGUE.id, 0)}
          onMouseEnter={() => audio.sfx('hover')}
          className="group flex items-center gap-[1cqw]"
        >
          <span className="size-[0.7cqw] rotate-45 border border-doom-emerald transition-colors group-hover:bg-doom-emerald" />
          <span className="font-hud text-[0.95cqw] font-bold uppercase tracking-[0.4em] text-doom-silver/75 transition-colors group-hover:text-white">
            {PROLOGUE.title} · {PROLOGUE.subtitle}
          </span>
          <span className="font-hud text-[0.8cqw] tracking-[0.2em] text-doom-silver/35">[0]</span>
        </button>
        <p className="font-hud text-[0.8cqw] font-semibold uppercase tracking-[0.35em] text-doom-silver/45">
          ← → Acto <span className="mx-[0.8cqw] text-doom-silver/20">|</span> ↑ ↓ Capítulo
          <span className="mx-[0.8cqw] text-doom-silver/20">|</span> Enter Iniciar
          <span className="mx-[0.8cqw] text-doom-silver/20">|</span> F Pantalla completa
        </p>
      </footer>
    </div>
  )
}

/* ───────────────────────── Panel de acto ───────────────────────── */

function ActPanel({
  act,
  index,
  active,
  focusChapter,
  ratio,
  onSelect,
  onFocusChapter,
  onOpen,
}: {
  act: ActDefinition
  index: number
  active: boolean
  focusChapter: number
  ratio: (id: string) => number
  onSelect: () => void
  onFocusChapter: (i: number) => void
  onOpen: (chapterId: string) => void
}) {
  return (
    <section
      className="js-panel invisible relative min-w-0 basis-0"
      style={{
        ...actVars(act),
        flexGrow: 1,
        marginLeft: index === 0 ? 0 : `calc(${SLANT} * -0.55)`,
        clipPath: `polygon(${SLANT} 0, 100% 0, calc(100% - ${SLANT}) 100%, 0 100%)`,
        zIndex: active ? 2 : 1,
      }}
      aria-label={`Acto ${act.numeral}: ${act.title}`}
    >
      <button
        type="button"
        tabIndex={active ? -1 : 0}
        onClick={onSelect}
        onMouseEnter={() => !active && audio.sfx('hover')}
        className={`group absolute inset-0 overflow-hidden text-left ${active ? 'cursor-default' : ''}`}
        style={{ background: 'linear-gradient(to bottom, var(--p-secondary), var(--p-base) 70%)' }}
      >
        {/* iluminación del acto */}
        <span
          className="js-glow invisible absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 30% 20%, color-mix(in oklab, var(--p-glow) 38%, transparent), transparent 60%), radial-gradient(ellipse at 80% 110%, color-mix(in oklab, var(--p-primary) 45%, transparent), transparent 55%)',
          }}
        />
        <span className="absolute inset-0 bg-[var(--p-glow)] opacity-0 transition-opacity duration-500 group-hover:opacity-[0.07]" />
        {/* numeral gigante de fondo */}
        <span
          className="js-numeral-bg pointer-events-none absolute -bottom-[4cqh] right-[-1cqw] select-none font-display text-[26cqw] leading-none text-transparent opacity-5"
          style={{ WebkitTextStroke: '0.12cqw var(--p-accent)' }}
          aria-hidden
        >
          {act.numeral}
        </span>
        {/* filo superior iluminado */}
        <span className="absolute left-0 right-0 top-0 h-[3px] bg-[var(--p-primary)]" style={{ boxShadow: '0 0 1.5cqw var(--p-glow)' }} />
        <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

        {/* Contenido colapsado */}
        <span className="js-collapsed absolute inset-0 flex flex-col items-center justify-between px-[1cqw] py-[3.5cqh]">
          <span className="font-display text-[3.4cqw] leading-none text-[var(--p-accent)]">{act.numeral}</span>
          <span
            className="font-hud text-[1.05cqw] font-bold uppercase tracking-[0.32em] text-white/80"
            style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
          >
            {act.title}
          </span>
          <span className="font-hud text-[0.8cqw] font-semibold uppercase tracking-[0.3em] text-white/45">
            {act.chapters.length} cap.
          </span>
        </span>
      </button>

      {/* Contenido expandido */}
      <div className={`absolute inset-y-0 left-0 flex w-[40cqw] flex-col px-[3.4cqw] py-[4.5cqh] ${active ? '' : 'pointer-events-none'}`}>
        <p className="js-x invisible font-hud text-[0.9cqw] font-bold uppercase tracking-[0.55em] text-[var(--p-glow)]">
          Acto {act.numeral}
        </p>
        <h2 className="js-x invisible mt-[1.4cqh] max-w-[34cqw] font-display text-[3.5cqw] uppercase leading-[0.95] text-white">
          {act.title}
        </h2>
        <p className="js-x invisible mt-[1.4cqh] font-body text-[1.3cqw] font-light italic text-white/70">{act.tagline}</p>

        <ol className="mt-auto">
          {act.chapters.map((c, ci) => {
            const r = ratio(c.id)
            const focused = focusChapter === ci
            return (
              <li key={c.id} className="js-x invisible">
                <button
                  type="button"
                  tabIndex={active ? 0 : -1}
                  onClick={() => onOpen(c.id)}
                  onMouseEnter={() => {
                    onFocusChapter(ci)
                    audio.sfx('hover')
                  }}
                  onFocus={() => onFocusChapter(ci)}
                  className={`relative flex w-full items-baseline gap-[1.2cqw] border-b py-[1cqh] text-left transition-colors duration-300 ${
                    focused ? 'border-[var(--p-glow)] text-white' : 'border-white/10 text-white/65'
                  }`}
                >
                  <span className={`font-hud text-[1cqw] font-bold transition-colors ${focused ? 'text-[var(--p-glow)]' : 'text-white/40'}`}>
                    {pad(c.number)}
                  </span>
                  <span className="font-hud text-[1.2cqw] font-bold uppercase tracking-[0.12em]">{c.title}</span>
                  {c.subtitle && <span className="truncate font-body text-[1cqw] font-light text-white/40">{c.subtitle}</span>}
                  <span className="ml-auto font-hud text-[0.8cqw] tracking-[0.2em] text-white/40">
                    {r >= 1 ? 'Completado' : r > 0 ? `${Math.round(r * 100)}%` : ''}
                  </span>
                  <span
                    className="absolute bottom-[-1px] left-0 h-px bg-[var(--p-glow)] transition-[width] duration-500"
                    style={{ width: `${r * 100}%` }}
                  />
                  <span
                    className={`absolute -left-[1.6cqw] top-1/2 size-[0.5cqw] -translate-y-1/2 rotate-45 bg-[var(--p-glow)] transition-opacity ${
                      focused ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                </button>
              </li>
            )
          })}
        </ol>
        <p className="js-x invisible mt-[2cqh] font-hud text-[0.8cqw] font-semibold uppercase tracking-[0.4em] text-white/40">
          Enter para iniciar
        </p>
      </div>
    </section>
  )
}
