import { useEffect, useRef } from 'react'
import { ACHIEVEMENTS, unlockAchievement } from '../../../engine/achievements'
import { setAtmosphere } from '../../../engine/atmosphere'
import { audio } from '../../../engine/audio'
import { markCompleted, progress } from '../../../engine/progress'
import { setPaused } from '../../../engine/settings'
import { useStore } from '../../../lib/createStore'
import { Corners } from '../../../scenes/kit/Kit'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { ROSTER } from '../c04/roster'
import { decisions, SIDE_COLOR, SIDE_LABEL } from '../c04/decisions'
import { ACT1, collectScores, discoveredCharacters, earnedAchievements, story } from './story'
import { useSteps } from './useSteps'

/* ═══════════════════════════════════════════════════════════════
   Escenas 25–26 del Capítulo 06: Acto I completado y el primer
   indicio del multiverso. Solo se muestran datos REALES guardados
   en LocalStorage; si algo no se registró, se dice.
   ═══════════════════════════════════════════════════════════════ */

const GOLD = '#E0A42B'
const AMBER = { primary: '#B8620F', secondary: '#2A1607', accent: '#FFB43A', glow: '#FF8A00', base: '#0D0804' }

/* ───────────── Escena 25 · Acto I completado ───────────── */

export const ACT_STEPS = 4

export const ACT_CHAPTER_TOTAL = 26

function Stat({ k, v, sub }: { k: string; v: string; sub?: string }) {
  return (
    <div className="relative border border-white/10 bg-black/55 px-[1.2cqw] py-[1.4cqh]">
      <p className="font-hud text-[0.68cqw] font-bold uppercase tracking-[0.25em] text-white/50">{k}</p>
      <p className="mt-[0.6cqh] font-display text-[2.2cqw] leading-none text-white">{v}</p>
      {sub && <p className="mt-[0.4cqh] font-body text-[0.85cqw] leading-tight text-white/55">{sub}</p>}
      <Corners size="0.5cqw" className="border-white/20" />
    </div>
  )
}

export function ActComplete({ step, active }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const p = useStore(progress)
  const d = useStore(decisions)

  // Llegar aquí es haber recorrido la Saga del Infinito: se registra de verdad.
  useEffect(() => {
    if (!active) return
    if (!progress.get().chapters.c06?.completed) markCompleted('c06', ACT_CHAPTER_TOTAL)
  }, [active])

  useSteps(root, step, ({ tl, q, reached, instant }) => {
    if (reached(0)) {
      deferAtmosphere({ intensity: 0.5, energy: 0.3 })
      tl.fromTo(q('.js-agent'), { autoAlpha: 0, letterSpacing: '0.9em' }, { autoAlpha: 1, letterSpacing: '0.45em', duration: 1.6 }).fromTo(q('.js-done'), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 1.2 }, '<0.6')
    }
    if (reached(1)) tl.to(q('.js-head'), { y: () => -(root.current?.clientHeight ?? 900) * 0.12, scale: 0.7, duration: 1 }).fromTo(q('.js-stat'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.1 }, '<0.4')
    if (reached(2)) {
      tl.add(() => {
        unlockAchievement('avenger-honoraria')
        if (!instant) audio.sfx('unlock')
      }).fromTo(q('.js-ach'), { autoAlpha: 0, scale: 0.9 }, { autoAlpha: 1, scale: 1, duration: 0.5, stagger: 0.06 })
    }
    if (reached(3)) tl.to(q('.js-stats, .js-achs'), { autoAlpha: 0, duration: 0.8 }).fromTo(q('.js-msg > *'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 1.6, stagger: 0.9 })
  })

  const completed = ACT1.filter((c) => p.chapters[c]?.completed).length
  const scores = collectScores(p, d)
  const sum = scores.reduce((s, x) => s + x.score, 0)
  const sumMax = scores.reduce((s, x) => s + x.max, 0)
  const gems = p.chapters.c03?.completed ? 6 : 0
  const achs = earnedAchievements(p)
  const pickName = d.pick ? (ROSTER.find((r) => r.id === d.pick)?.name ?? d.pick) : null
  const accords = d.accords === 'firmar' ? 'Firmó los Acuerdos' : d.accords === 'no-firmar' ? 'No firmó los Acuerdos' : 'Sin registrar'

  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <div className="js-head absolute inset-x-0 top-[24cqh] text-center">
        <p className="js-agent invisible font-hud text-[1.2cqw] font-bold uppercase text-[#E0A42B]">Agente Fio</p>
        <p className="js-done invisible mt-[1.6cqh] font-display text-[5cqw] uppercase leading-none text-white" style={{ textShadow: `0 0 2.4cqw ${GOLD}` }}>
          Saga del Infinito completada.
        </p>
      </div>

      <div className="js-stats absolute inset-x-[6cqw] top-[24cqh] grid grid-cols-[1fr_1fr] gap-[2cqw]">
        <div className="grid grid-cols-2 content-start gap-[1cqw]">
          <div className="js-stat invisible">
            <Stat k="Capítulos completados" v={`${completed} / ${ACT1.length}`} sub="Acto I · Saga del Infinito" />
          </div>
          <div className="js-stat invisible">
            <Stat k="Personajes descubiertos" v={String(discoveredCharacters(p))} sub="Presentados en los capítulos que has completado" />
          </div>
          <div className="js-stat invisible">
            <Stat k="Gemas del Infinito catalogadas" v={`${gems} / 6`} sub={gems ? 'Capítulo 03 completado' : 'Capítulo 03 sin completar'} />
          </div>
          <div className="js-stat invisible">
            <Stat k="Puntuación acumulada" v={scores.length ? `${sum} / ${sumMax}` : '—'} sub={scores.length ? `${scores.length} evaluaciones registradas` : 'Ninguna evaluación registrada'} />
          </div>
          <div className="js-stat invisible col-span-2 relative border border-white/10 bg-black/55 px-[1.2cqw] py-[1.4cqh]">
            <p className="font-hud text-[0.68cqw] font-bold uppercase tracking-[0.25em] text-white/50">Decisiones en Civil War</p>
            <div className="mt-[0.8cqh] flex flex-wrap gap-x-[2cqw] gap-y-[0.6cqh] font-body text-[1cqw] text-white/85">
              <span>{accords}</span>
              <span>
                Bando final:{' '}
                {d.finalSide ? (
                  <b className="font-semibold" style={{ color: SIDE_COLOR[d.finalSide] }}>
                    {SIDE_LABEL[d.finalSide]}
                  </b>
                ) : (
                  'sin registrar'
                )}
              </span>
              <span>Personaje elegido: {pickName ?? 'sin registrar'}</span>
              {d.changedMind !== null && <span>{d.changedMind ? 'Cambió de opinión' : 'Mantuvo su postura'}</span>}
            </div>
            <Corners size="0.5cqw" className="border-white/20" />
          </div>
        </div>
        <div className="js-stat invisible relative border border-white/10 bg-black/55 px-[1.2cqw] py-[1.4cqh]">
          <p className="font-hud text-[0.68cqw] font-bold uppercase tracking-[0.25em] text-white/50">Evaluaciones guardadas</p>
          {scores.length ? (
            <ul className="mt-[1cqh] space-y-[0.7cqh]">
              {scores.map((s) => (
                <li key={s.label} className="flex items-center gap-[1cqw] font-body text-[1cqw] text-white/80">
                  <span className="flex-1">{s.label}</span>
                  <span className="h-[0.5cqh] w-[8cqw] bg-white/10">
                    <span className="block h-full" style={{ width: `${(s.score / s.max) * 100}%`, background: GOLD }} />
                  </span>
                  <span className="w-[4cqw] text-right font-hud font-bold text-white">
                    {s.score}/{s.max}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-[1cqh] font-body text-[1cqw] text-white/60">Todavía no hay resultados guardados.</p>
          )}
          <Corners size="0.5cqw" className="border-white/20" />
        </div>
      </div>

      {step >= 2 && step < 3 && (
        <div className="js-achs absolute inset-x-[6cqw] bottom-[11cqh]">
          <p className="font-hud text-[0.75cqw] font-bold uppercase tracking-[0.35em] text-white/55">Logros · {achs.length}</p>
          <div className="mt-[1cqh] flex flex-wrap gap-[0.8cqw]">
            {achs.map((a) => (
              <span key={a.id} className="js-ach border px-[0.9cqw] py-[0.6cqh] font-hud text-[0.8cqw] font-bold uppercase tracking-[0.15em]" style={{ borderColor: a.id === 'avenger-honoraria' ? GOLD : 'rgb(255 255 255 / 0.2)', color: a.id === 'avenger-honoraria' ? GOLD : 'rgb(255 255 255 / 0.8)', background: a.id === 'avenger-honoraria' ? 'rgb(224 164 43 / 0.12)' : 'rgb(0 0 0 / 0.5)' }}>
                ★ {a.title}
              </span>
            ))}
            {!achs.some((a) => a.id === 'avenger-honoraria') && ACHIEVEMENTS['avenger-honoraria'] && <span className="font-hud text-[0.8cqw] text-white/40">Desbloqueando…</span>}
          </div>
        </div>
      )}

      <div className="js-msg absolute inset-x-[12cqw] top-[44cqh] text-center">
        <p className="invisible font-regal text-[2.2cqw] italic leading-snug text-white">Mi princesa, ya conoces la historia que cambió este universo.</p>
        <p className="invisible mt-[2cqh] font-regal text-[2.2cqw] italic leading-snug text-[#FFD27A]">Pero nuestra aventura apenas comienza.</p>
        <div className="invisible mt-[5cqh] flex items-center justify-center gap-[2cqw]">
          <button
            type="button"
            onClick={(e) => {
              setPaused(true)
              e.currentTarget.blur()
            }}
            className="border-2 border-white/50 px-[1.4cqw] py-[0.8cqh] font-hud text-[0.85cqw] font-bold uppercase tracking-[0.3em] text-white hover:bg-white/10"
          >
            Tomar un descanso
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.currentTarget.blur()
              window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
            }}
            className="border-2 border-white/25 px-[1.4cqw] py-[0.8cqh] font-hud text-[0.85cqw] font-bold uppercase tracking-[0.3em] text-white/75 hover:bg-white/10"
          >
            Volver al menú
          </button>
          <span className="font-hud text-[0.8cqw] font-bold uppercase tracking-[0.3em] text-white/40">Espacio · seguir</span>
        </div>
      </div>
    </div>
  )
}

/* ───────────── Escena 26 · Empieza el multiverso ───────────── */

export const MULTI_STEPS = 5

export function MultiverseBegins({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const seen = useStore(story).lokiBranchSeenAt
  useSteps(
    root,
    step,
    ({ tl, q, reached, reduced, instant }) => {
      if (reached(0)) {
        deferAtmosphere({ intensity: 0.2, energy: 0 })
        tl.fromTo(q('.js-replay'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.4 })
          .fromTo(q('.js-cube'), { x: 0 }, { x: 240, rotation: 180, duration: reduced ? 0.3 : 1.4, ease: 'power2.out', svgOrigin: '560 600' })
          .fromTo(q('.js-flash'), { autoAlpha: 0, scale: 0.4 }, { autoAlpha: 1, scale: 1.5, duration: 0.4, svgOrigin: '820 600' })
          .to(q('.js-loki, .js-flash, .js-cube'), { autoAlpha: 0, duration: 0.5 })
          .fromTo(q('.js-gone'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1 })
      }
      if (reached(1)) {
        tl.to(q('.js-replay'), { autoAlpha: 0, duration: 0.8 })
          .fromTo(q('.js-sacred'), { scaleX: 0 }, { scaleX: 1, duration: reduced ? 0.3 : 1.6, transformOrigin: 'left center' })
          .add(() => setAtmosphere({ palette: AMBER, intensity: 0.5, energy: 0.3, mode: 'tva' }))
          .to(q('.js-tint'), { opacity: 1, duration: reduced ? 0.3 : 3 }, '<')
          .fromTo(q('.js-b0'), { strokeDashoffset: 1000 }, { strokeDashoffset: 0, duration: reduced ? 0.3 : 2.4, ease: 'power2.out' }, '<0.6')
      }
      if (reached(2)) {
        tl.add(() => !instant && audio.sfx('alarm'))
          .fromTo(q('.js-sys > *'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.05, stagger: 0.35, ease: 'steps(1)' })
          .fromTo(q('.js-bn'), { strokeDashoffset: 1000 }, { strokeDashoffset: 0, duration: reduced ? 0.3 : 1.6, stagger: 0.25, ease: 'power2.out' }, '<0.4')
      }
      if (reached(3)) tl.to(q('.js-sys'), { autoAlpha: 0.25, duration: 0.6 }).fromTo(q('.js-act2 > *'), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 1.2, stagger: 0.5 })
      if (reached(4)) tl.fromTo(q('.js-end'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.6 })
    },
    { delay: 0.8 },
  )
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <div className="js-tint pointer-events-none absolute inset-0 opacity-0" style={{ background: 'radial-gradient(ellipse at 60% 50%, rgb(255 138 0 / 0.18), transparent 70%)' }} />
      {/* 0 · Repetición: Nueva York, 2012 */}
      <div className="js-replay invisible absolute inset-0">
        <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" style={{ filter: 'sepia(0.4) contrast(1.1)' }} aria-hidden>
          <rect width="1600" height="900" fill="#141a26" />
          <path d="M0 660 L1600 660 L1600 900 L0 900 Z" fill="#10141c" />
          <rect className="js-cube" x="545" y="585" width="30" height="30" fill="#6ab4ff" style={{ filter: 'drop-shadow(0 0 10px #6ab4ff)' }} />
          <g className="js-loki" fill="#1a3a22">
            <path d="M796 660 L802 560 Q808 540 822 540 Q838 540 842 560 L848 660 Z" />
            <circle cx="822" cy="520" r="16" />
          </g>
          <circle className="js-flash" cx="820" cy="600" r="70" fill="#6ab4ff" opacity="0" />
        </svg>
        <div className="absolute left-[6cqw] top-[8cqh] font-hud uppercase">
          <p className="text-[0.85cqw] font-bold tracking-[0.45em] text-[#FFB43A]">Repetición · Nueva York · 2012</p>
          <p className="mt-[0.6cqh] text-[0.75cqw] font-bold tracking-[0.3em] text-white/45">{seen ? 'Registrado cuando lo viste en la escena 9' : 'Escena 9 del Capítulo 06'}</p>
        </div>
        <p className="js-gone invisible absolute inset-x-0 bottom-[16cqh] text-center font-body text-[1.4cqw] font-light italic text-white/80">Los Avengers recuperaron todas las gemas. Pero nadie volvió a buscar a este Loki.</p>
      </div>
      {/* 1–2 · La rama */}
      <svg viewBox="0 0 1600 900" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
        <line className="js-sacred" x1="0" y1="450" x2="1600" y2="450" stroke="#E0A42B" strokeWidth="4" style={{ visibility: step >= 1 ? 'visible' : 'hidden', filter: 'drop-shadow(0 0 6px #E0A42B)' }} />
        <path className="js-b0" d="M520 450 Q760 450 980 640 T1600 760" fill="none" stroke="#FF8A00" strokeWidth="4" strokeDasharray="1000" strokeDashoffset="1000" style={{ filter: 'drop-shadow(0 0 8px #FF8A00)' }} />
        {[
          'M980 640 Q1150 700 1600 600',
          'M1200 712 Q1350 820 1600 860',
          'M760 520 Q900 300 1600 240',
          'M1100 330 Q1300 360 1600 380',
          'M1250 300 Q1400 160 1600 120',
        ].map((d) => (
          <path key={d} className="js-bn" d={d} fill="none" stroke="#FFB43A" strokeWidth="2" strokeDasharray="1000" strokeDashoffset="1000" opacity="0.7" />
        ))}
      </svg>
      <p className={`absolute left-[6cqw] top-[44cqh] font-hud text-[0.7cqw] font-bold uppercase tracking-[0.3em] text-[#E0A42B] ${step >= 1 ? '' : 'invisible'}`}>La historia que conoces</p>
      <div className="js-sys absolute left-[6cqw] top-[12cqh] border-2 border-[#FFB43A] bg-[#1a0f04]/90 px-[1.6cqw] py-[1.6cqh] font-hud uppercase text-[#FFB43A]">
        <p className="invisible text-[0.75cqw] font-bold tracking-[0.3em] text-[#FFB43A]/70">Sistema · registro temporal</p>
        <p className="invisible mt-[0.8cqh] font-display text-[2.4cqw] tracking-[0.04em] text-[#FFD08A]">Ramificación temporal detectada.</p>
        <p className="invisible mt-[0.6cqh] text-[0.75cqw] font-bold tracking-[0.25em]">Origen: Nueva York · 2012 · variante: Loki</p>
        <p className="invisible mt-[0.3cqh] text-[0.75cqw] font-bold tracking-[0.25em]">Estado: sin resolver</p>
      </div>
      <div className="js-act2 pointer-events-none absolute inset-x-0 bottom-[16cqh] text-center">
        <p className="invisible font-hud text-[1cqw] font-bold uppercase tracking-[0.6em] text-[#FFB43A]">Acto II</p>
        <p className="invisible mt-[1cqh] font-display text-[5.4cqw] uppercase leading-none text-white" style={{ textShadow: '0 0 2.4cqw #FF8A00' }}>
          La Saga del Multiverso
        </p>
        <p className="invisible mt-[1.4cqh] font-body text-[1.3cqw] font-light italic text-white/70">¿Qué es realmente el multiverso? ¿Y quién vigila que la historia no se rompa?</p>
      </div>
      <p className="js-end invisible absolute bottom-[8cqh] right-[6cqw] font-hud text-[0.8cqw] font-bold uppercase tracking-[0.45em] text-white/45">Fin del Acto I</p>
    </div>
  )
}
