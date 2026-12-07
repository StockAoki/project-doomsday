import { gsap } from 'gsap'
import { useEffect, useRef, useState } from 'react'
import { setAtmosphere } from '../../../engine/atmosphere'
import { audio } from '../../../engine/audio'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { useSteps } from '../../acto-1/c06/useSteps'
import { Interference } from '../c07/kit07'
import { TimeSlipping } from '../../shared/loki/TimeSlipping'
import { createFlow, RGB, sprout } from '../../shared/tva/timeline'
import { Folder, Portrait, Source, TimeFlow, TvaHead, TvaScreen, TvaStamp } from '../../shared/tva/TvaKit'
import { TVA } from '../../shared/tva/tvaTheme'
import { CAST, CAST_DIR, PAL10 } from './data10'

/* ═══════════════════════════════════════════════════════════════
   Escenas 1–4 del Capítulo 10: anteriormente en Loki, una TVA
   desconocida, el deslizamiento temporal y Ouroboros.
   ═══════════════════════════════════════════════════════════════ */

/* ───────────── Escena 1 · Anteriormente en Loki ───────────── */

const RECAP = [
  { k: '2012', t: 'La fuga', d: 'El Loki de 2012 escapa con el Teseracto.', who: CAST.loki },
  { k: 'TVA', t: 'Arrestado', d: 'La Autoridad de Variación Temporal lo detiene.', who: CAST.b15 },
  { k: 'Mobius', t: 'Un aliado', d: 'Un analista que le muestra su destino.', who: CAST.mobius },
  { k: 'Sylvie', t: 'Otra variante', d: 'Una Loki que quería destruir la TVA.', who: CAST.sylvie },
  { k: 'Alioth', t: 'El Vacío', d: 'La tormenta que custodiaba el final del tiempo.', who: { id: 'alioth', name: 'Alioth', mono: 'A', color: '#8E3BD9' } },
  { k: 'La Ciudadela', t: 'Aquel que Permanece', d: 'El creador de la TVA.', who: CAST.hwr },
  { k: 'El final', t: 'Su muerte', d: 'Sylvie lo mata y las ramificaciones quedan libres.', who: CAST.sylvie },
]
export const RECAP_STEPS = RECAP.length + 2

export function Previously({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [model] = useState(() => createFlow({ flow: 1.3 }))
  const grow = step >= RECAP.length
  useEffect(() => {
    if (!grow) return
    let n = 0
    const id = window.setInterval(() => {
      for (let k = 0; k < 3 && model.branches.length < 160; k++) {
        const pool = model.branches.filter((b) => b.g > 0.4 && b.depth < 3)
        const parent = !pool.length || Math.random() < 0.25 ? null : pool[Math.floor(Math.random() * pool.length)]
        sprout(model, { parent: parent?.id ?? null, t: 0.05 + Math.random() * 0.85, rgb: [RGB.amber, RGB.orange, RGB.gold][n++ % 3], dy: (Math.random() - 0.5) * 0.8 })
      }
      if (model.branches.length >= 160) window.clearInterval(id)
    }, 160)
    return () => window.clearInterval(id)
  }, [grow, model])
  useSteps(root, step, ({ tl, q, reached, instant }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL10.tva, mode: 'tva', intensity: 0.3 })
      tl.fromTo(q('.js-title > *'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.2 })
    }
    for (let i = 0; i < RECAP.length; i++) if (reached(i)) tl.fromTo(q(`[data-r="${i}"]`), { autoAlpha: 0, y: 24, rotation: i % 2 ? 2 : -2 }, { autoAlpha: 1, y: 0, rotation: 0, duration: 0.6 })
    if (reached(RECAP.length)) tl.to(q('.js-cards, .js-title'), { autoAlpha: 0, duration: 0.6 }).fromTo(q('.js-flow'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8 })
    if (reached(RECAP.length + 1)) {
      tl.add(() => {
        if (!instant) audio.sfx('alarm')
        setAtmosphere({ palette: PAL10.alarm })
      }).fromTo(q('.js-alarm'), { autoAlpha: 0, scale: 1.1 }, { autoAlpha: 1, scale: 1, duration: 0.5 })
    }
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Interference k={step} />
      <div className="js-title absolute left-[5cqw] top-[7cqh]">
        <p className="invisible font-mono text-[0.85cqw] uppercase tracking-[0.35em] text-[#FFB43A]">Recuerda · Capítulo 08</p>
        <h2 className="invisible mt-[0.5cqh] font-display text-[3.4cqw] uppercase leading-none text-[#FFF1DA]">Anteriormente en Loki</h2>
      </div>
      <div className="js-cards absolute inset-x-[5cqw] top-[26cqh] grid grid-cols-7 gap-[0.9cqw]">
        {RECAP.map((r, i) => (
          <div key={r.k} data-r={i} className="invisible border-t-[0.25cqw] bg-black/70 px-[0.6cqw] py-[1cqh]" style={{ borderColor: r.who.color }}>
            <Portrait p={r.who} dir={CAST_DIR} className="h-[18cqh] w-full" label={false} />
            <p className="mt-[0.8cqh] font-mono text-[0.58cqw] uppercase tracking-[0.2em]" style={{ color: r.who.color }}>
              {r.k}
            </p>
            <p className="font-display text-[1.15cqw] uppercase leading-none text-white">{r.t}</p>
            <p className="mt-[0.5cqh] font-body text-[0.82cqw] leading-snug text-white/75">{r.d}</p>
          </div>
        ))}
      </div>
      <div className="js-flow invisible absolute inset-0">
        <TimeFlow model={model} className="absolute inset-0 h-full w-full" particles={40} />
        <p className="absolute left-[5cqw] top-[8cqh] font-mono text-[0.85cqw] uppercase tracking-[0.3em] text-[#FFB43A]">Las ramificaciones se multiplican</p>
      </div>
      <div className="js-alarm invisible absolute inset-x-[20cqw] top-[38cqh] border-2 border-[#E5482E] bg-[#1a0604]/90 px-[2cqw] py-[2cqh] text-center">
        <p className="animate-pulse font-mono text-[1.6cqw] uppercase tracking-[0.25em] text-[#FFB49A]">⚠ Alerta temporal</p>
        <p className="mt-[1cqh] font-body text-[1.1cqw] text-white/85">La TVA ya no controla las líneas temporales. Empieza la temporada 2.</p>
      </div>
    </div>
  )
}

/* ───────────── Escena 2 · Una TVA desconocida ───────────── */

export const UNKNOWN_STEPS = 4

export function UnknownTva({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useSteps(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL10.tva, mode: 'tva', intensity: 0.3 })
      tl.fromTo(q('.js-who'), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.2 }).fromTo(q('.js-q'), { autoAlpha: 0, scale: 1.5 }, { autoAlpha: 1, scale: 1, duration: 0.4, stagger: 0.2 })
    }
    if (reached(1)) tl.fromTo(q('.js-slip'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.6 })
    if (reached(2)) {
      tl.to(q('.js-who, .js-slip'), { autoAlpha: 0, duration: 0.5 })
        .fromTo(q('.js-line'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6 })
        .to(q('.js-dot'), { keyframes: [{ left: '18%' }, { left: '82%' }, { left: '50%' }], duration: reduced ? 0.6 : 3, ease: 'steps(1)' })
    }
    if (reached(3)) tl.fromTo(q('.js-cmp > *'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.2 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Interference color={TVA.orange} />
      <TvaHead code="Recuerda el final de la temporada 1" title="Una TVA desconocida" />
      <div className="absolute left-[5cqw] top-[24cqh] flex gap-[2cqw]">
        {[CAST.mobius, CAST.b15].map((p) => (
          <div key={p.id} className="js-who invisible relative">
            <Portrait p={p} dir={CAST_DIR} className="h-[30cqh] w-[14cqw]" />
            <span className="js-q invisible absolute -right-[1cqw] -top-[2cqh] grid size-[4cqw] place-items-center rounded-full bg-[#E5482E] font-display text-[2.4cqw] text-black">?</span>
          </div>
        ))}
      </div>
      <div className="js-who invisible absolute right-[5cqw] top-[24cqh] w-[40cqw] border-l-[0.3cqw] border-[#FFB43A] bg-black/70 px-[1.4cqw] py-[1.4cqh]">
        <p className="font-body text-[1.2cqw] leading-snug text-white/90">Loki vuelve a la TVA después de la Ciudadela. Mobius y Hunter B-15 no lo reconocen.</p>
      </div>
      <p className="js-slip invisible absolute right-[5cqw] top-[44cqh] w-[40cqw] border-l-[0.3cqw] border-[#9BE38A] bg-black/70 px-[1.4cqw] py-[1.4cqh] font-body text-[1.15cqw] leading-snug text-white/90">
        Poco a poco descubre la razón: sin quererlo, está saltando entre distintos momentos de la propia TVA. Ha llegado a una época en la que ellos todavía no lo conocían.
      </p>
      <div className="js-line invisible absolute inset-x-[8cqw] top-[30cqh]">
        <div className="relative h-[12cqh]">
          <div className="absolute inset-x-0 top-1/2 h-[0.4cqh] bg-[#FFB43A]" />
          {[
            ['18%', 'Pasado de la TVA'],
            ['50%', 'Presente'],
            ['82%', 'Futuro'],
          ].map(([l, t]) => (
            <div key={t} className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 text-center" style={{ left: l }}>
              <span className="mx-auto block size-[1.4cqw] rounded-full border-2 border-[#FFD48A] bg-[#120a04]" />
              <p className="mt-[1.4cqh] whitespace-nowrap font-mono text-[0.75cqw] uppercase tracking-[0.2em] text-[#FFD48A]">{t}</p>
            </div>
          ))}
          <span className="js-dot absolute top-1/2 size-[2cqw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#4CC47A] shadow-[0_0_1.4cqw_#4CC47A]" style={{ left: '50%' }} />
        </div>
        <p className="mt-[5cqh] text-center font-body text-[1.15cqw] text-white/90">
          <b className="text-[#9BE38A]">No es la TVA de otro universo:</b> es la misma TVA en otros momentos de su historia.
        </p>
      </div>
      <div className="js-cmp absolute inset-x-[8cqw] top-[62cqh] grid grid-cols-2 gap-[2cqw]">
        {[
          { t: 'La TVA del pasado', d: 'Mobius y B-15 aún no conocen a Loki. Todo parece más nuevo y ordenado.' },
          { t: 'La TVA del presente', d: 'Tras la muerte de Aquel que Permanece: confusión, alarmas y ramas por todas partes.' },
        ].map((x) => (
          <Folder key={x.t} tab="Comparación" title={x.t} className="invisible">
            <p>{x.d}</p>
          </Folder>
        ))}
      </div>
    </div>
  )
}

/* ───────────── Escena 3 · Deslizamiento temporal ───────────── */

export const SLIP_STEPS = 2

export function TimeSlip({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useSteps(root, step, ({ tl, q, reached }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL10.tva, mode: 'tva', intensity: 0.25 })
      tl.fromTo(q('.js-slipper'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8 })
    }
    if (reached(1)) tl.to(q('.js-slipper'), { autoAlpha: 0.15, duration: 0.5 }).fromTo(q('.js-vs > *'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.2 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <TvaHead code="Un fenómeno nuevo" title="Deslizamiento temporal" sub="Loki es arrastrado entre momentos distintos de la TVA. Al principio no puede controlar cuándo ocurre." />
      <TimeSlipping className="js-slipper invisible absolute inset-x-[5cqw] bottom-[11cqh] top-[26cqh] rounded-[0.6cqw] border border-[#FFB43A]/40" />
      <div className="js-vs absolute inset-x-[8cqw] top-[30cqh] grid grid-cols-2 gap-[2cqw]">
        {[
          { t: 'Viaje temporal en Endgame', c: '#6AD7FF', l: ['Planeado y voluntario', 'Con trajes, partículas Pym y el reino cuántico', 'Destino elegido de antemano'] },
          { t: 'Deslizamiento de Loki', c: '#9BE38A', l: ['Involuntario: le ocurre sin avisar', 'Sin ninguna máquina: su cuerpo se "deshilacha" entre momentos', 'Al principio no puede elegir adónde va'] },
        ].map((x) => (
          <div key={x.t} className="invisible border-t-[0.3cqw] bg-black/80 px-[1.4cqw] py-[1.6cqh]" style={{ borderColor: x.c }}>
            <p className="font-display text-[1.8cqw] uppercase leading-none" style={{ color: x.c }}>
              {x.t}
            </p>
            <ul className="mt-[1.2cqh] space-y-[0.8cqh]">
              {x.l.map((t) => (
                <li key={t} className="font-body text-[1.1cqw] text-white/85">
                  · {t}
                </li>
              ))}
            </ul>
          </div>
        ))}
        <p className="invisible col-span-2 text-center font-body text-[0.95cqw] italic text-white/55">Ambos son ficción: cada historia establece sus propias reglas.</p>
      </div>
    </div>
  )
}

/* ───────────── Escena 4 · Ouroboros ───────────── */

const TOOLS = [
  { id: 'manual', t: 'El manual de la TVA', d: 'O.B. es su autor: conoce cada norma y cada máquina de la organización.' },
  { id: 'plans', t: 'Planos y diagramas', d: 'Esquemas de la maquinaria temporal que mantiene la TVA en marcha.' },
  { id: 'tools', t: 'Herramientas', d: 'Su taller está lleno de inventos a medio reparar.' },
  { id: 'loom', t: 'El Telar', d: 'O.B. sabe que el Telar Temporal es la máquina más importante de la TVA (escena 5).' },
]
export const OB_STEPS = 3

export function Ouroboros({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [tool, setTool] = useState(TOOLS[0].id)
  const [talked, setTalked] = useState(false)
  const tt = TOOLS.find((x) => x.id === tool)!
  const talk = () => {
    if (talked) return
    setTalked(true)
    audio.sfx('scan')
    requestAnimationFrame(() => {
      const r = prefersReducedMotion()
      gsap.fromTo('.js-past-bubble', { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: r ? 0.2 : 0.6 })
      gsap.fromTo('.js-wave', { scaleX: 0 }, { scaleX: 1, duration: r ? 0.2 : 1.4, delay: 0.6, transformOrigin: 'left center' })
      gsap.fromTo('.js-memory', { autoAlpha: 0, filter: 'blur(6px)' }, { autoAlpha: 1, filter: 'blur(0px)', duration: 0.8, delay: r ? 0.3 : 1.8 })
    })
  }
  useSteps(root, step, ({ tl, q, reached }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL10.tva, mode: 'tva', intensity: 0.3 })
      tl.fromTo(q('.js-ob'), { autoAlpha: 0, x: -20 }, { autoAlpha: 1, x: 0, duration: 0.8 })
    }
    if (reached(1)) tl.to(q('.js-ob'), { autoAlpha: 0, duration: 0.5 }).fromTo(q('.js-bench'), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.7 })
    if (reached(2)) tl.to(q('.js-bench'), { autoAlpha: 0, duration: 0.5 }).fromTo(q('.js-sync'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Interference />
      <TvaHead code="Departamento de Reparaciones y Mejoras" title="Ouroboros" />
      <div className="js-ob invisible absolute inset-x-[5cqw] top-[22cqh] grid grid-cols-[16cqw_1fr] gap-[2cqw]">
        <Portrait p={CAST.ob} dir={CAST_DIR} className="h-[40cqh] w-full" />
        <ul className="space-y-[1.2cqh]">
          {['Lo llaman O.B. Trabaja en Reparaciones y Mejoras de la TVA.', 'Conoce su tecnología mejor que nadie.', 'Es el autor del manual de la TVA.', 'Ayuda a Loki y a Mobius a entender el deslizamiento temporal.'].map((t) => (
            <li key={t} className="border-l-[0.25cqw] border-[#E8A04A] bg-black/60 px-[1cqw] py-[1cqh] font-body text-[1.2cqw] text-white/90">
              {t}
            </li>
          ))}
        </ul>
      </div>
      <div className="js-bench invisible absolute inset-x-[5cqw] top-[22cqh]">
        <p className="font-mono text-[0.75cqw] uppercase tracking-[0.25em] text-[#FFB43A]">Su mesa de trabajo · toca cada elemento</p>
        <div className="mt-[1.4cqh] grid grid-cols-[1.3fr_1fr] gap-[2cqw]">
          <svg viewBox="0 0 700 360" className="h-[44cqh] w-full" aria-label="Mesa de trabajo de O.B.">
            <rect width="700" height="360" fill="#1a0f06" />
            <rect y="250" width="700" height="110" fill="#3a2412" />
            {[
              { id: 'manual', el: <g><rect x="60" y="180" width="120" height="70" fill="#E9D6AE" /><text x="120" y="220" textAnchor="middle" fill="#3a2412" fontSize="16" className="font-display">MANUAL</text></g> },
              { id: 'plans', el: <g><rect x="230" y="40" width="190" height="130" fill="#1a3a5a" stroke="#7FC8FF" /><path d="M250 150 L300 70 L350 120 L400 60" stroke="#7FC8FF" fill="none" strokeWidth="2" /><circle cx="325" cy="100" r="30" fill="none" stroke="#7FC8FF" strokeDasharray="4 4" /></g> },
              { id: 'tools', el: <g><rect x="230" y="200" width="16" height="50" fill="#8a8a8a" /><rect x="260" y="210" width="60" height="12" fill="#C89A4A" /><circle cx="360" cy="228" r="20" fill="none" stroke="#8a8a8a" strokeWidth="6" /></g> },
              { id: 'loom', el: <g><rect x="480" y="60" width="160" height="190" fill="#2a1a0c" stroke="#FFB43A" /><rect x="545" y="80" width="30" height="150" fill="#FFB43A" opacity="0.6" />{[0, 1, 2].map((i) => <ellipse key={i} cx="560" cy={110 + i * 50} rx="55" ry="10" fill="none" stroke="#FFD48A" strokeWidth="3" />)}</g> },
            ].map((x) => (
              <g key={x.id} role="button" tabIndex={-1} onClick={() => (setTool(x.id), audio.sfx('select'))} style={{ cursor: 'pointer', filter: tool === x.id ? 'drop-shadow(0 0 10px #FFB43A)' : undefined }}>
                {x.el}
              </g>
            ))}
          </svg>
          <div className="self-center border-l-[0.3cqw] border-[#FFB43A] bg-black/70 px-[1.4cqw] py-[1.4cqh]">
            <p className="font-display text-[1.8cqw] uppercase leading-none text-white">{tt.t}</p>
            <p className="mt-[1cqh] font-body text-[1.1cqw] leading-snug text-white/85">{tt.d}</p>
          </div>
        </div>
      </div>
      <div className="js-sync invisible absolute inset-x-[5cqw] top-[22cqh]">
        <div className="grid grid-cols-2 gap-[2cqw]">
          {['Pasado', 'Presente'].map((w, i) => (
            <TvaScreen key={w} className="h-[40cqh]" label={`${w} · misma persona`} tone={i ? '#9BE38A' : TVA.amber}>
              <div className="absolute inset-[2cqw]">
                <p className="font-mono text-[0.8cqw] uppercase tracking-[0.25em]" style={{ color: i ? '#9BE38A' : TVA.amber }}>
                  O.B. · {w}
                </p>
                <Portrait p={CAST.ob} dir={CAST_DIR} className="mt-[1.4cqh] h-[18cqh] w-[9cqw]" label={false} />
                {i === 0 ? (
                  <p className="js-past-bubble invisible mt-[1.4cqh] border border-[#FFB43A]/60 bg-black/60 px-[0.8cqw] py-[0.6cqh] font-body text-[1cqw] text-white/90">Loki le explica en el pasado lo que O.B. le contará en el futuro.</p>
                ) : (
                  <p className="js-memory invisible mt-[1.4cqh] border border-[#9BE38A]/60 bg-black/60 px-[0.8cqw] py-[0.6cqh] font-body text-[1cqw] text-white/90">«Lo recuerdo»: ahora O.B. guarda el recuerdo de esa conversación.</p>
                )}
              </div>
            </TvaScreen>
          ))}
        </div>
        <div className="relative mx-auto mt-[2cqh] h-[0.6cqh] w-[60%] bg-white/10">
          <div className="js-wave h-full bg-gradient-to-r from-[#FFB43A] to-[#9BE38A]" style={{ transform: 'scaleX(0)' }} />
        </div>
        <div className="mt-[1.6cqh] flex items-center justify-center gap-[1.4cqw]">
          <button type="button" onClick={(e) => (talk(), e.currentTarget.blur())} disabled={talked} className="border-2 border-[#FFB43A] px-[1.2cqw] py-[0.7cqh] font-mono text-[0.8cqw] uppercase tracking-[0.2em] text-[#FFD48A] hover:bg-[#3a2412] disabled:opacity-40">
            ▶ Loki habla con el O.B. del pasado
          </button>
          <Source kind="canon" />
          {talked && <TvaStamp color="#9BE38A" rotate={-6} className="text-[0.9cqw]">Recuerdo modificado</TvaStamp>}
        </div>
      </div>
    </div>
  )
}
