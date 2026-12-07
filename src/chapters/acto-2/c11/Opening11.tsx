import { gsap } from 'gsap'
import { useEffect, useRef, useState } from 'react'
import { setAtmosphere } from '../../../engine/atmosphere'
import { audio } from '../../../engine/audio'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { VideoSlot } from '../../acto-1/c06/kit06'
import { useSteps } from '../../acto-1/c06/useSteps'
import { MultiverseTree } from '../../shared/loki/MultiverseTree'
import { createTreeCtl } from '../../shared/loki/treeModel'
import { Portrait, Source, TvaStamp } from '../../shared/tva/TvaKit'
import { Interference } from '../c07/kit07'
import { CAST, CAST_DIR, D2_EVENTS, DP_RED, LIFE, MEDIA, PAL11, POSTERS, sfx11, TIME_RULES, WADE_FILE, WV_YELLOW } from './data11'
import { DpMask, DpNote, Head11, Poster } from './kit11'

/* ═══════════════════════════════════════════════════════════════
   Escenas 1–4 del Capítulo 11: la presentación interrumpida,
   el expediente de Wade, Deadpool 2 y la entrevista con Happy.
   ═══════════════════════════════════════════════════════════════ */

/* ───────────── Escena 1 · Una presentación interrumpida ───────────── */

export const INTERRUPT_STEPS = 5

const MESSAGE = '¿FIO? ¿EN SERIO LLEVAS DIEZ CAPÍTULOS Y TODAVÍA NO HABÍAMOS HABLADO DE MÍ?'

export function Interrupted({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [ctl] = useState(() => createTreeCtl({ growth: 1, zoom: 20, throne: 1 }))
  useEffect(() => {
    const z = [20, 18, 18, 18, 7][Math.min(step, 4)]
    const tw = gsap.to(ctl, { zoom: z, danger: step >= 1 ? 0.45 : 0, duration: prefersReducedMotion() ? 0.3 : step >= 4 ? 2.4 : 1.6, ease: 'power2.inOut' })
    return () => {
      tw.kill()
    }
  }, [step, ctl])
  useSteps(root, step, ({ tl, q, reached, reduced, instant }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL11.cosmic, mode: 'cosmic', intensity: 0.3 })
      tl.fromTo(q('.js-tree'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.4 }).fromTo(q('.js-cap > *'), { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.15 }, '<0.4')
    }
    if (reached(1)) {
      tl.add(() => {
        if (!instant) sfx11('glitch')
        setAtmosphere({ palette: PAL11.dp, mode: 'embers', intensity: 0.3 })
      }).fromTo(q('.js-anom'), { autoAlpha: 0, x: 30 }, { autoAlpha: 1, x: 0, duration: 0.5, ease: 'back.out(2)' })
    }
    if (reached(2)) {
      tl.to(q('.js-cap'), { autoAlpha: 0, duration: 0.3 })
        .fromTo(q('.js-slc'), { autoAlpha: 1, xPercent: (i) => (i % 2 ? -110 : 110) }, { autoAlpha: 1, xPercent: 0, duration: reduced ? 0.2 : 0.35, stagger: 0.04, ease: 'power4.out' })
        .to(q('.js-anom'), { rotation: 14, y: 260, autoAlpha: 0, duration: 0.7, ease: 'power2.in' }, '<')
        .fromTo(q('.js-peek'), { autoAlpha: 1, xPercent: 120 }, { autoAlpha: 1, xPercent: 0, duration: 0.6, ease: 'back.out(1.6)' })
        .fromTo(q('.js-cursor'), { autoAlpha: 1, x: 0, y: 0 }, { x: () => -(root.current?.clientWidth ?? 1600) * 0.28, y: () => (root.current?.clientHeight ?? 900) * 0.18, duration: reduced ? 0.2 : 1, ease: 'power2.inOut' })
        .fromTo(q('.js-w'), { autoAlpha: 0, y: 30, rotation: () => gsap.utils.random(-12, 12) }, { autoAlpha: 1, y: 0, rotation: 0, duration: 0.35, stagger: 0.07, ease: 'back.out(3)' })
        .to(q('.js-cursor'), { autoAlpha: 0, duration: 0.3 })
    }
    if (reached(3)) tl.fromTo(q('.js-sticky'), { autoAlpha: 0, scale: 1.6 }, { autoAlpha: 1, scale: 1, duration: 0.4, stagger: 0.35, ease: 'back.out(2.5)' })
    if (reached(4)) {
      tl.to(q('.js-msg, .js-sticky, .js-peek'), { autoAlpha: 0, duration: 0.4 })
        .to(q('.js-slc'), { xPercent: (i) => (i % 2 ? 110 : -110), duration: 0.5, stagger: 0.03, ease: 'power3.in' }, '<')
        .fromTo(q('.js-wipe'), { scale: 0, autoAlpha: 1 }, { scale: 1, duration: reduced ? 0.3 : 1.4, ease: 'power3.in' })
        .add(() => !instant && audio.sfx('whoosh'))
        .fromTo(q('.js-dest > *'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.2 })
    }
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <MultiverseTree ctl={ctl} className="js-tree invisible absolute inset-0" />
      <Interference k={step} color={DP_RED} />
      <div className="js-cap absolute left-[5cqw] top-[7cqh]">
        <p className="invisible font-mono text-[0.8cqw] uppercase tracking-[0.3em] text-[#9BE38A]">Capítulo 10 · recapitulación</p>
        <h2 className="invisible mt-[0.5cqh] font-display text-[3cqw] uppercase leading-none text-white">El árbol multiversal</h2>
        <p className="invisible mt-[0.8cqh] max-w-[36cqw] font-body text-[1.05cqw] text-white/75">Loki sostiene las líneas temporales al final del tiempo. Todo parece en calma…</p>
      </div>
      <div className="js-anom invisible absolute right-[5cqw] top-[9cqh] w-[26cqw] border-l-[0.3cqw] bg-black/80 px-[1.1cqw] py-[1cqh]" style={{ borderColor: DP_RED }}>
        <p className="animate-pulse font-mono text-[0.75cqw] uppercase tracking-[0.25em] text-[#FF6A5A]">⚠ Anomalía temporal</p>
        <p className="mt-[0.4cqh] font-display text-[1.6cqw] uppercase leading-none text-white">Interferencia no identificada</p>
        <p className="mt-[0.5cqh] font-mono text-[0.7cqw] text-white/60">Origen probable: una rama muy roja. Y muy habladora.</p>
      </div>
      {/* Toma de control */}
      <div className="pointer-events-none absolute inset-0">
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="js-slc invisible absolute inset-x-0" style={{ top: `${(i / 6) * 100}%`, height: `${100 / 6 + 0.2}%`, background: i % 2 ? '#140306' : '#1e0408', borderTop: `0.15cqh solid ${DP_RED}55` }} />
        ))}
      </div>
      <div className="js-peek invisible absolute -right-[2cqw] bottom-[14cqh] w-[17cqw]">
        <DpMask className="w-full" eyes="wide" />
      </div>
      <svg viewBox="0 0 24 24" className="js-cursor invisible absolute right-[22cqw] top-[30cqh] w-[2.2cqw]" aria-hidden>
        <path d="M3 2 L3 20 L8 15 L11 22 L14 21 L11 14 L18 14 Z" fill="#fff" stroke="#000" strokeWidth="1.2" />
      </svg>
      <div className="js-msg absolute inset-x-[8cqw] top-[22cqh] text-center">
        <p className="font-display text-[4.4cqw] uppercase leading-[1.05] text-white" style={{ textShadow: `0.3cqw 0.3cqw 0 #000, 0 0 2cqw ${DP_RED}` }}>
          {MESSAGE.split(' ').map((w, i) => (
            <span key={i} className="js-w invisible mr-[0.25em] inline-block">
              {w}
            </span>
          ))}
        </p>
      </div>
      <DpNote className="js-sticky invisible absolute left-[6cqw] top-[62cqh] w-[24cqw]" tilt={-4}>
        He reorganizado el índice. Por orden de importancia: yo, yo y Wolverine.
      </DpNote>
      <DpNote className="js-sticky invisible absolute left-[36cqw] top-[68cqh] w-[24cqw]" tilt={3}>
        Tranquila: la presentación sigue funcionando. Solo estoy de visita.
      </DpNote>
      <DpNote className="js-sticky invisible absolute left-[64cqw] top-[60cqh] w-[16cqw]" tilt={-2}>
        ¿Loki con trono? Yo quiero uno.
      </DpNote>
      <div className="js-wipe invisible pointer-events-none absolute left-1/2 top-1/2 size-[260cqw] -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ background: `radial-gradient(circle, #2a0408 0%, #140306 55%, ${DP_RED} 70%, transparent 72%)` }} />
      <div className="js-dest pointer-events-none absolute inset-x-0 top-[38cqh] text-center">
        <p className="invisible font-mono text-[1cqw] uppercase tracking-[0.6em] text-[#FF8A7A]">Destino</p>
        <p className="invisible mt-[1cqh] font-display text-[6cqw] uppercase leading-none text-white" style={{ textShadow: `0 0 2cqw ${DP_RED}` }}>
          Tierra-10005
        </p>
        <p className="invisible mt-[1.4cqh] font-body text-[1.2cqw] italic text-white/70">Otro universo. Otras reglas. Y un mercenario que no se calla.</p>
      </div>
    </div>
  )
}

/* ───────────── Escena 2 · ¿Quién es Deadpool? ───────────── */

export const WADE_STEPS = 3

export function WhoIsDeadpool({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [sel, setSel] = useState(WADE_FILE[0].id)
  const [notes, setNotes] = useState(true)
  const sec = WADE_FILE.find((s) => s.id === sel) ?? WADE_FILE[0]
  const showNotes = step >= 1 && notes
  useSteps(root, step, ({ tl, q, reached }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL11.dp, mode: 'embers', intensity: 0.25 })
      tl.fromTo(q('.js-side > *'), { autoAlpha: 0, x: -30 }, { autoAlpha: 1, x: 0, duration: 0.7, stagger: 0.15 }).fromTo(q('.js-file'), { autoAlpha: 0, y: 40, rotation: 2 }, { autoAlpha: 1, y: 0, rotation: 0, duration: 0.8 }, '<0.2')
    }
    if (reached(1)) tl.add(() => audio.sfx('scan')).fromTo(q('.js-takeover'), { autoAlpha: 0, scale: 1.4 }, { autoAlpha: 1, scale: 1, duration: 0.4, ease: 'back.out(2)' })
    if (reached(2)) tl.fromTo(q('.js-wall'), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.7 })
  })
  useEffect(() => {
    if (!showNotes || prefersReducedMotion()) return
    const t = gsap.fromTo('.js-note', { autoAlpha: 0, scale: 1.3, rotation: 6 }, { autoAlpha: 1, scale: 1, rotation: -3, duration: 0.45, ease: 'back.out(2)' })
    return () => {
      t.kill()
    }
  }, [sel, showNotes])
  const pick = (id: string) => {
    setSel(id)
    audio.sfx('select')
  }
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Head11 kicker="Expediente · Tierra-10005" title="¿Quién es Deadpool?" />
      <div className="js-side absolute left-[5cqw] top-[22cqh] flex w-[22cqw] flex-col gap-[1.4cqh]">
        <Poster src={POSTERS.deadpool} title="Deadpool" year="2016" color={DP_RED} className="invisible h-[34cqh] w-full" />
        <div className="invisible flex items-center gap-[0.8cqw]">
          <Portrait p={CAST.wade} dir={CAST_DIR} className="h-[14cqh] w-[7cqw] shrink-0" label={false} />
          <div>
            <p className="font-display text-[1.4cqw] uppercase leading-none text-white">Wade Wilson</p>
            <p className="mt-[0.4cqh] font-body text-[0.9cqw] text-white/70">Alias: Deadpool. Películas: Deadpool (2016), Deadpool 2 (2018) y Deadpool & Wolverine (2024).</p>
          </div>
        </div>
      </div>
      <div className="js-file invisible absolute left-[31cqw] right-[5cqw] top-[20cqh] h-[56cqh] rounded-sm shadow-[0_1cqw_2cqw_rgb(0_0_0/0.6)]" style={{ background: 'linear-gradient(170deg, #EDE4D6, #CFC2AE)' }}>
        <div className="flex flex-wrap gap-[0.3cqw] border-b border-black/20 px-[1cqw] pt-[1cqh]">
          {WADE_FILE.map((s) => (
            <button key={s.id} type="button" onClick={(e) => (pick(s.id), e.currentTarget.blur())} className="rounded-t-sm px-[0.8cqw] py-[0.5cqh] font-mono text-[0.65cqw] uppercase tracking-[0.12em]" style={{ background: s.id === sel ? '#1a0a0a' : 'rgb(0 0 0 / 0.08)', color: s.id === sel ? '#fff' : '#3a2a22' }}>
              {s.tab}
            </button>
          ))}
        </div>
        <div className="relative px-[1.6cqw] py-[1.6cqh]">
          <div className="flex items-center gap-[1cqw]">
            <p className="font-display text-[2.4cqw] uppercase leading-none text-[#1a0a0a]">{sec.title}</p>
            <Source kind={sec.source} className="!border-[#7a1a1a] !text-[#7a1a1a]" />
          </div>
          <p className="mt-[1.2cqh] max-w-[38cqw] font-body text-[1.25cqw] leading-snug text-[#2a1a12]">{sec.text}</p>
          {sec.clarify && <p className="mt-[1.2cqh] max-w-[38cqw] border-l-[0.25cqw] border-[#2F5BD8] pl-[0.8cqw] font-body text-[1cqw] italic leading-snug text-[#1a2a4a]">{sec.clarify}</p>}
          {showNotes && (
            <div key={sel} className="js-note absolute right-[2cqw] top-[2cqh] w-[17cqw]">
              <svg viewBox="0 0 200 60" className="absolute -left-[6cqw] top-[4cqh] w-[7cqw]" aria-hidden>
                <path d="M190 10 Q120 0 20 40 M20 40 L40 24 M20 40 L42 50" stroke={DP_RED} strokeWidth="5" fill="none" strokeLinecap="round" />
              </svg>
              <p className="font-hud text-[1.3cqw] font-bold italic leading-tight" style={{ color: DP_RED }}>
                {sec.note}
              </p>
              <p className="mt-[0.4cqh] font-mono text-[0.5cqw] uppercase tracking-[0.15em] text-[#7a1a1a]/70">— Anotación de "Wade" · humor original</p>
            </div>
          )}
        </div>
        <div className="absolute bottom-[1.4cqh] left-[1.6cqw] flex items-center gap-[1cqw]">
          <TvaStamp color="#7a1a1a" rotate={-6}>
            Confidencial
          </TvaStamp>
          {step >= 1 && (
            <button type="button" onClick={(e) => (setNotes((v) => !v), audio.sfx('select'), e.currentTarget.blur())} className="border border-[#7a1a1a] px-[0.8cqw] py-[0.4cqh] font-mono text-[0.62cqw] uppercase tracking-[0.15em] text-[#7a1a1a] hover:bg-black/5">
              {notes ? 'Ocultar las anotaciones de Wade' : 'Mostrar las anotaciones de Wade'}
            </button>
          )}
        </div>
      </div>
      <DpNote className="js-takeover invisible absolute right-[6cqw] top-[9cqh] w-[26cqw]" tilt={2}>
        He hecho unos pequeños retoques a mi expediente. De nada.
      </DpNote>
      <div className="js-wall invisible absolute inset-x-[5cqw] top-[79cqh] flex items-center gap-[1.2cqw] border border-white/15 bg-black/75 px-[1.2cqw] py-[1cqh]">
        <Source kind="film" />
        <p className="font-body text-[1cqw] leading-snug text-white/85">
          <b className="text-white">Romper la cuarta pared</b> es un recurso de sus películas: Wade habla al público. <span className="text-[#9FC2FF]">No es un poder confirmado para controlar las realidades.</span>
        </p>
      </div>
    </div>
  )
}

/* ───────────── Escena 3 · Deadpool 2 ───────────── */

export const D2_STEPS = 4

export function Deadpool2({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [sel, setSel] = useState(D2_EVENTS[0].id)
  const [changed, setChanged] = useState<string[]>([])
  const ev = D2_EVENTS.find((e) => e.id === sel) ?? D2_EVENTS[0]
  const isChanged = changed.includes(ev.id)
  useSteps(root, step, ({ tl, q, reached }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL11.dp, mode: 'embers', intensity: 0.25 })
      tl.fromTo(q('.js-line'), { scaleX: 0 }, { scaleX: 1, duration: 1, transformOrigin: 'left center' }).fromTo(q('.js-node'), { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.4, stagger: 0.1 }, '<0.3').fromTo(q('.js-detail'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5 })
    }
    if (reached(1)) tl.fromTo(q('.js-dev'), { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.1 })
    if (reached(2)) tl.fromTo(q('.js-before'), { autoAlpha: 0, x: -20 }, { autoAlpha: 1, x: 0, duration: 0.6 })
    if (reached(3)) tl.to(q('.js-detail, .js-before'), { autoAlpha: 0, duration: 0.4 }).fromTo(q('.js-rule'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.15 })
  })
  const toggle = (id: string) => {
    setChanged((c) => (c.includes(id) ? c.filter((x) => x !== id) : [...c, id]))
    setSel(id)
    sfx11('tempad')
  }
  const n = D2_EVENTS.length
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Head11 kicker="Deadpool 2 · 2018" title="Los acontecimientos de Deadpool 2" />
      <Poster src={POSTERS.deadpool2} title="Deadpool 2" year="2018" color={DP_RED} className="absolute right-[5cqw] top-[6cqh] h-[16cqh] w-[11cqw]" />
      <div className="absolute inset-x-[7cqw] top-[30cqh] h-[18cqh]">
        <div className="js-line absolute inset-x-0 top-[60%] h-[0.4cqh]" style={{ background: `linear-gradient(90deg, ${DP_RED}, #ff9a8a)` }} />
        {D2_EVENTS.map((e, i) => {
          const x = (i / (n - 1)) * 100
          const on = e.id === sel
          const alt = changed.includes(e.id)
          return (
            <div key={e.id} className="absolute top-0 h-full" style={{ left: `${x}%` }}>
              {alt && (
                <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute bottom-[40%] left-0 h-[60%] w-[8cqw]" aria-hidden>
                  <path d="M0 100 Q30 60 100 10" stroke={WV_YELLOW} strokeWidth="3" fill="none" vectorEffect="non-scaling-stroke" strokeDasharray="6 4" />
                </svg>
              )}
              <button type="button" onClick={(ev2) => (setSel(e.id), audio.sfx('select'), ev2.currentTarget.blur())} className="js-node invisible absolute top-[60%] size-[2.2cqw] -translate-x-1/2 -translate-y-1/2 rounded-full border-[0.25cqw]" style={{ borderColor: on ? '#fff' : DP_RED, background: alt ? WV_YELLOW : '#140306' }} aria-label={e.title} />
              <p className="js-node invisible absolute top-[78%] w-[12cqw] -translate-x-1/2 text-center font-hud text-[0.85cqw] font-bold uppercase leading-tight" style={{ color: on ? '#fff' : 'rgb(255 255 255 / 0.65)' }}>
                {alt && e.alt ? e.alt.title : e.title}
              </p>
              {e.alt && (
                <button type="button" onClick={(ev2) => (toggle(e.id), ev2.currentTarget.blur())} className="js-dev invisible absolute top-[6%] -translate-x-1/2 whitespace-nowrap border px-[0.6cqw] py-[0.3cqh] font-mono text-[0.58cqw] uppercase tracking-[0.12em] text-white hover:bg-white/10" style={{ borderColor: WV_YELLOW }}>
                  {alt ? '↺ Original' : '⟲ Usar el dispositivo'}
                </button>
              )}
            </div>
          )
        })}
      </div>
      <div className="js-detail invisible absolute left-[7cqw] top-[52cqh] flex w-[56cqw] gap-[1.2cqw] border-l-[0.3cqw] bg-black/75 px-[1.2cqw] py-[1.2cqh]" style={{ borderColor: isChanged ? WV_YELLOW : DP_RED }}>
        {ev.who && <Portrait p={ev.who} dir={CAST_DIR} className="h-[14cqh] w-[7cqw] shrink-0" label={false} />}
        <div>
          <div className="flex items-center gap-[0.8cqw]">
            <p className="font-display text-[1.8cqw] uppercase leading-none text-white">{isChanged && ev.alt ? ev.alt.title : ev.title}</p>
            <Source kind="film" />
          </div>
          <p className="mt-[0.8cqh] font-body text-[1.1cqw] leading-snug text-white/85">{isChanged && ev.alt ? ev.alt.text : ev.text}</p>
          {ev.alt && step >= 1 && <p className="mt-[0.6cqh] font-mono text-[0.65cqw] uppercase tracking-[0.15em] text-[#FFD84A]">Este momento puede cambiar: prueba el dispositivo.</p>}
        </div>
      </div>
      <div className="js-before invisible absolute right-[5cqw] top-[52cqh] w-[28cqw]">
        <DpNote tilt={2}>Viajé en el tiempo antes que la TVA supiera mi nombre. Que conste en acta.</DpNote>
        <p className="mt-[1.2cqh] font-body text-[1cqw] leading-snug text-white/80">
          Wade usa tecnología temporal <b className="text-white">antes de conocer la TVA</b>.
        </p>
      </div>
      <div className="absolute inset-x-[5cqw] top-[52cqh] grid grid-cols-3 gap-[1cqw]">
        {step >= 3 &&
          TIME_RULES.map((r) => (
            <div key={r.id} className="js-rule invisible border-t-[0.3cqw] bg-black/80 px-[1cqw] py-[1.2cqh]" style={{ borderColor: r.c }}>
              <p className="font-display text-[1.5cqw] uppercase leading-none text-white">{r.t}</p>
              <p className="mt-[0.6cqh] font-body text-[0.98cqw] leading-snug text-white/80">{r.d}</p>
            </div>
          ))}
      </div>
      {step >= 3 && <p className="absolute inset-x-[5cqw] top-[78cqh] font-body text-[0.95cqw] italic text-white/60">Cada saga usó sus propias reglas. No intentamos explicar todas las contradicciones temporales de las películas de Fox.</p>}
    </div>
  )
}

/* ───────────── Escena 4 · Deadpool quiere ser un Avenger ───────────── */

export const AVENGER_STEPS = 5

export function WannabeAvenger({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useSteps(root, step, ({ tl, q, reached, reduced, instant }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL11.hero, mode: 'electric', intensity: 0.25 })
      tl.fromTo(q('.js-hq'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1 }).fromTo(q('.js-form'), { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.7 }, '<0.3').fromTo(q('.js-happy'), { autoAlpha: 0, x: 30 }, { autoAlpha: 1, x: 0, duration: 0.7 }, '<')
    }
    if (reached(1)) tl.fromTo(q('.js-q'), { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.5 })
    if (reached(2)) tl.fromTo(q('.js-stamp'), { autoAlpha: 0, scale: 2.6 }, { autoAlpha: 1, scale: 1, duration: 0.3, ease: 'power4.in' }).add(() => !instant && audio.sfx('impact')).fromTo(q('.js-joke'), { autoAlpha: 0, rotation: 8 }, { autoAlpha: 1, rotation: -2, duration: 0.4, ease: 'back.out(2)' }, '+=0.3')
    if (reached(3)) {
      tl.to(q('.js-form'), { scale: 0.1, rotation: 540, x: () => (root.current?.clientWidth ?? 1600) * 0.4, y: () => -(root.current?.clientHeight ?? 900) * 0.4, autoAlpha: 0, duration: reduced ? 0.2 : 0.9, ease: 'power2.in' })
        .to(q('.js-happy, .js-q, .js-joke, .js-hq'), { autoAlpha: 0, duration: 0.4 }, '<0.2')
        .add(() => setAtmosphere({ palette: PAL11.warm, mode: 'embers', intensity: 0.25 }))
        .fromTo(q('.js-meanwhile'), { autoAlpha: 0, scale: 0.6, rotation: -6 }, { autoAlpha: 1, scale: 1, rotation: -3, duration: 0.5, ease: 'back.out(2)' })
        .fromTo(q('.js-lot'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1 }, '<0.2')
    }
    if (reached(4)) tl.to(q('.js-meanwhile'), { y: () => -(root.current?.clientHeight ?? 900) * 0.18, scale: 0.7, duration: 0.6 }).fromTo(q('.js-life'), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.15 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <div className="js-hq invisible absolute inset-0" style={{ background: 'linear-gradient(180deg, #0a1430, #04070f)' }}>
        <Head11 kicker="2018 · Tierra-616 · Complejo de los Avengers" title="Deadpool quiere ser un Avenger" color="#7FB0FF" />
      </div>
      <div className="js-form invisible absolute left-[8cqw] top-[24cqh] w-[34cqw] rounded-sm px-[1.6cqw] py-[1.8cqh] shadow-[0_1cqw_2cqw_rgb(0_0_0/0.6)]" style={{ background: 'linear-gradient(170deg, #F4F1EA, #DAD4C6)' }}>
        <p className="font-mono text-[0.7cqw] uppercase tracking-[0.25em] text-[#2a3a5a]">Solicitud de ingreso</p>
        <p className="mt-[0.4cqh] font-display text-[2cqw] uppercase leading-none text-[#0a1430]">Avengers</p>
        <dl className="mt-[1.4cqh] space-y-[0.8cqh] font-mono text-[0.85cqw] text-[#1a2a4a]">
          {[
            ['Nombre', 'Wade Wilson'],
            ['Alias', 'Deadpool'],
            ['Habilidades', 'Regeneración · katanas · conversación sin fin'],
            ['Motivación', 'Hacer algo que importe'],
          ].map(([k, v]) => (
            <div key={k} className="flex gap-[0.8cqw] border-b border-[#1a2a4a]/20 pb-[0.4cqh]">
              <dt className="w-[8cqw] shrink-0 uppercase text-[#5a6a8a]">{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
        <div className="js-stamp invisible absolute right-[1.4cqw] top-[1.4cqh]">
          <TvaStamp color="#C8202A" rotate={-14}>
            Rechazada
          </TvaStamp>
        </div>
      </div>
      <div className="js-happy invisible absolute right-[8cqw] top-[22cqh] flex w-[40cqw] gap-[1.2cqw]">
        <Portrait p={CAST.happy} dir={CAST_DIR} className="h-[22cqh] w-[11cqw] shrink-0" />
        <div className="space-y-[1cqh]">
          <p className="js-q invisible border-l-[0.25cqw] border-[#7FB0FF] bg-black/70 px-[1cqw] py-[0.8cqh] font-body text-[1.05cqw] leading-snug text-white/90">Happy Hogan le entrevista. Wade defiende que puede ser un héroe y formar parte del equipo.</p>
          <p className="js-q invisible border-l-[0.25cqw] border-[#7FB0FF] bg-black/70 px-[1cqw] py-[0.8cqh] font-body text-[1.05cqw] leading-snug text-white/90">Happy le explica que no es lo que los Avengers buscan. Wade no lo consigue.</p>
          <Source kind="film" className="js-q invisible" />
        </div>
      </div>
      <DpNote className="js-joke invisible absolute right-[8cqw] top-[56cqh] w-[30cqw]" tilt={-2}>
        Para la próxima entrevista: menos chistes, más corbata. O al revés.
      </DpNote>
      {/* Mientras tanto, en Tierra-10005 */}
      <div className="js-lot invisible absolute inset-0">
        <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
          <defs>
            <linearGradient id="lot-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#3a1e10" />
              <stop offset="1" stopColor="#120804" />
            </linearGradient>
          </defs>
          <rect width="1600" height="900" fill="url(#lot-sky)" />
          <rect y="640" width="1600" height="260" fill="#1a0f08" />
          {Array.from({ length: 14 }, (_, i) => (
            <path key={i} d={`M${i * 120} 120 L${i * 120 + 60} 160 L${i * 120 + 120} 120`} fill={['#E8322E', '#FFC72C', '#2F5BD8'][i % 3]} opacity="0.7" />
          ))}
          <path d="M0 120 Q800 150 1600 120" stroke="#aa8866" strokeWidth="2" fill="none" />
          {[160, 560, 960, 1360].map((x, i) => (
            <g key={x} transform={`translate(${x} 600)`}>
              <path d="M0 40 L20 0 L170 0 L200 40 L230 46 L230 80 L-10 80 L-10 46 Z" fill={['#5a2a1a', '#2a3a4a', '#4a4a2a', '#3a2a3a'][i]} />
              <circle cx="40" cy="82" r="18" fill="#0a0604" />
              <circle cx="180" cy="82" r="18" fill="#0a0604" />
              <rect x="70" y="-40" width="90" height="30" fill="#F2D2A0" />
              <text x="115" y="-19" textAnchor="middle" fontSize="16" fill="#3a1e10" className="font-hud">
                ¡OFERTA!
              </text>
            </g>
          ))}
        </svg>
      </div>
      <div className="js-meanwhile invisible absolute left-1/2 top-[34cqh] -translate-x-1/2 border-[0.25cqw] border-black px-[2cqw] py-[1.4cqh] shadow-[0.5cqw_0.5cqw_0_#000]" style={{ background: WV_YELLOW }}>
        <p className="whitespace-nowrap font-display text-[3cqw] uppercase leading-none text-black">Mientras tanto, en Tierra-10005…</p>
        <p className="mt-[0.4cqh] text-center font-hud text-[0.95cqw] font-bold uppercase tracking-[0.2em] text-black/70">Años después</p>
      </div>
      <div className="absolute inset-x-[6cqw] top-[46cqh] grid grid-cols-4 gap-[1cqw]">
        {LIFE.map((l) => (
          <div key={l.id} className="js-life invisible border-t-[0.3cqw] bg-black/80 px-[1cqw] py-[1.2cqh]" style={{ borderColor: DP_RED }}>
            <p className="font-display text-[1.4cqw] uppercase leading-none text-white">{l.t}</p>
            <p className="mt-[0.6cqh] font-body text-[1cqw] leading-snug text-white/80">{l.d}</p>
          </div>
        ))}
      </div>
      {step >= 2 && step < 3 && <VideoSlot src={MEDIA.happyVideo} label="Ver la entrevista" />}
    </div>
  )
}
