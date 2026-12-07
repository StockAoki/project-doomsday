import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { useEffect, useRef, useState } from 'react'
import { audio } from '../../../engine/audio'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { useSteps } from '../../acto-1/c06/useSteps'
import { Interference } from '../c07/kit07'
import { createFlow, prune, RGB, setFlow, sprout } from '../../shared/tva/timeline'
import { Portrait, Readout, Source, TimeFlow, TvaHead, TvaScreen } from '../../shared/tva/TvaKit'
import { TVA, TVA_PAL } from '../../shared/tva/tvaTheme'
import { IDENTITIES } from './data08'
import { Sphere } from './kit08'

/* ═══════════════════════════════════════════════════════════════
   Escenas 3–5 del Capítulo 08: qué es el multiverso, la Sagrada
   Línea Temporal y qué es una variante.
   ═══════════════════════════════════════════════════════════════ */

/* ───────────── Escena 3 · ¿Qué es el multiverso? ───────────── */

const UNIVERSES = [
  { id: 'u1', code: 'Realidad 001', color: '#FFB43A', x: 560, y: 450, r: 96, title: 'La realidad de referencia', same: 'Fio, su familia, su ciudad y su historia.', diff: 'Nada: es la realidad que usamos para comparar.', fio: true },
  { id: 'u2', code: 'Realidad 117', color: '#7FC8FF', x: 250, y: 250, r: 62, title: 'Fio estudió música', same: 'Es la misma Fio: mismo nombre, misma familia, misma infancia.', diff: 'Un día eligió otra carrera. Desde ahí: otros amigos, otra ciudad, otros recuerdos.', fio: true },
  { id: 'u3', code: 'Realidad 342', color: '#9BE38A', x: 900, y: 200, r: 58, title: 'Los dinosaurios no se extinguieron', same: 'El planeta Tierra existe.', diff: 'Su historia natural fue otra: quizá los humanos nunca aparecieron.', fio: false },
  { id: 'u4', code: 'Realidad 508', color: '#B98AF2', x: 1000, y: 560, r: 66, title: 'Una Luna con anillos', same: 'Hay personas parecidas a nosotros.', diff: 'El espacio tiene otras características: el cielo nocturno es diferente.', fio: false },
  { id: 'u5', code: 'Realidad 640', color: '#FF8A6A', x: 220, y: 650, r: 54, title: 'El chocolate nunca se inventó', same: 'Casi todo es igual.', diff: 'Un detalle pequeño cambia costumbres, fiestas y recetas.', fio: true },
  { id: 'u6', code: 'Realidad 913', color: '#E8E8E8', x: 690, y: 760, r: 50, title: 'Fio tiene superpoderes', same: 'Su forma de ser y sus valores.', diff: 'Otra versión de la misma persona, con capacidades que nuestra Fio no tiene.', fio: true },
]
export const MULTI_STEPS = 4

export function WhatIsMultiverse({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [sel, setSel] = useState('u1')
  const u = UNIVERSES.find((x) => x.id === sel)!
  useSteps(root, step, ({ tl, q, reached }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: TVA_PAL.multiverse, mode: 'cosmic', intensity: 0.35 })
      tl.fromTo(q('[data-u="u1"]'), { autoAlpha: 0, scale: 0.3 }, { autoAlpha: 1, scale: 1, duration: 1.2, transformOrigin: '50% 50%', smoothOrigin: false })
    }
    if (reached(1)) tl.fromTo(q('[data-u]:not([data-u="u1"])'), { autoAlpha: 0, scale: 0.3 }, { autoAlpha: 1, scale: 1, duration: 0.8, stagger: 0.15, transformOrigin: '50% 50%', smoothOrigin: false })
    if (reached(2)) tl.fromTo(q('.js-fio'), { autoAlpha: 0, scale: 0 }, { autoAlpha: 1, scale: 1, duration: 0.5, stagger: 0.15, transformOrigin: '50% 50%', smoothOrigin: false })
    if (reached(3)) tl.fromTo(q('.js-panel'), { autoAlpha: 0, x: 20 }, { autoAlpha: 1, x: 0, duration: 0.6 })
  })
  // Flotación suave continua (sin destellos).
  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      gsap.utils.toArray<SVGGElement>('.js-float').forEach((el, i) => {
        gsap.to(el, { y: i % 2 ? 10 : -10, duration: 3 + i * 0.4, yoyo: true, repeat: -1, ease: 'sine.inOut' })
      })
    },
    { scope: root },
  )
  const pick = (id: string) => {
    if (step < 1) return
    setSel(id)
    audio.sfx('select')
  }
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Interference color={TVA.cold} />
      <TvaHead code="Archivo TVA · conceptos básicos" title="¿Qué es el multiverso?" color={TVA.cold} />
      <svg viewBox="0 0 1200 900" className="absolute left-0 top-[6cqh] h-[90cqh] w-[60cqw]" aria-hidden>
        {UNIVERSES.map((x) => (
          <g key={x.id} data-u={x.id} className="invisible">
            <g className="js-float">
              <Sphere id={x.id} cx={x.x} cy={x.y} r={x.r} color={x.color} selected={step >= 1 && sel === x.id} onClick={() => pick(x.id)} />
              {x.fio && (
                <g className="js-fio invisible">
                  <circle cx={x.x} cy={x.y - x.r * 0.1} r={x.r * 0.12} fill="#fff" />
                  <path d={`M${x.x - x.r * 0.16} ${x.y + x.r * 0.3} Q${x.x} ${x.y + x.r * 0.02} ${x.x + x.r * 0.16} ${x.y + x.r * 0.3} Z`} fill="#fff" />
                </g>
              )}
              <text x={x.x} y={x.y + x.r + 30} textAnchor="middle" fill={x.color} fontSize="18" className="font-mono" letterSpacing="2">
                {x.code}
              </text>
            </g>
          </g>
        ))}
      </svg>
      <div className="absolute right-[5cqw] top-[18cqh] w-[34cqw]">
        <div className="border-l-[0.3cqw] border-[#7FC8FF] bg-black/65 px-[1.4cqw] py-[1.4cqh]">
          <p className="font-mono text-[0.7cqw] uppercase tracking-[0.25em] text-[#7FC8FF]">{['Un universo', 'El multiverso', 'Versiones alternativas', 'Explora'][Math.max(0, Math.min(step, 3))]}</p>
          <p className="mt-[0.6cqh] font-body text-[1.15cqw] leading-snug text-white/90">
            {
              [
                'Un universo es una realidad completa: con su propio espacio, su propia historia y sus propios habitantes.',
                'Puede haber muchas realidades a la vez, cada una con su historia. Al conjunto lo llamamos multiverso.',
                'En varias de ellas puede existir una versión de la misma persona (el punto blanco): parecida, pero con otra vida.',
                'Cada realidad puede tener acontecimientos y características distintas. Toca una esfera para compararla.',
              ][Math.max(0, Math.min(step, 3))]
            }
          </p>
        </div>
        <div key={sel} className="js-panel invisible mt-[2cqh] border border-white/15 bg-black/70 px-[1.4cqw] py-[1.6cqh]">
          <div className="flex items-center justify-between">
            <p className="font-mono text-[0.75cqw] uppercase tracking-[0.25em]" style={{ color: u.color }}>
              {u.code}
            </p>
            <Source kind="sim" />
          </div>
          <p className="mt-[0.6cqh] font-display text-[1.9cqw] uppercase leading-none text-white">{u.title}</p>
          <p className="mt-[1.4cqh] font-mono text-[0.65cqw] uppercase tracking-[0.25em] text-[#9BE38A]">Lo que se parece</p>
          <p className="mt-[0.3cqh] font-body text-[1.05cqw] text-white/85">{u.same}</p>
          <p className="mt-[1.2cqh] font-mono text-[0.65cqw] uppercase tracking-[0.25em] text-[#FFB43A]">Lo que cambia</p>
          <p className="mt-[0.3cqh] font-body text-[1.05cqw] text-white/85">{u.diff}</p>
          <p className="mt-[1.4cqh] font-body text-[0.85cqw] italic text-white/45">Ejemplos inventados para entender la idea: no son acontecimientos del MCU.</p>
        </div>
      </div>
    </div>
  )
}

/* ───────────── Escena 4 · La Sagrada Línea Temporal ───────────── */

const EVENTS = [
  { x: 0.06, y: '1943', t: 'Nace el Capitán América', ch: 'Capítulo 01' },
  { x: 0.17, y: '1995', t: 'Carol Danvers llega a la Tierra', ch: 'Capítulo 06' },
  { x: 0.28, y: '2008', t: 'Tony Stark se convierte en Iron Man', ch: 'Capítulo 01' },
  { x: 0.4, y: '2012', t: 'Batalla de Nueva York', ch: 'Capítulo 02', loki: true },
  { x: 0.51, y: '2015', t: 'Ultrón y Sokovia', ch: 'Capítulo 04' },
  { x: 0.61, y: '2016', t: 'Civil War', ch: 'Capítulo 04' },
  { x: 0.73, y: '2018', t: 'El chasquido de Thanos', ch: 'Capítulo 05' },
  { x: 0.86, y: '2023', t: 'El atraco temporal y el regreso', ch: 'Capítulo 06' },
]
export const SACRED_STEPS = 4

export function SacredTimeline({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [model] = useState(() => createFlow({ reveal: 0, flow: 1.2 }))
  const [ev, setEv] = useState<number | null>(null)
  const [pruned, setPruned] = useState(0)
  useSteps(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: TVA_PAL.office, mode: 'tva', intensity: 0.25 })
      tl.fromTo(q('.js-mon'), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.8 }).to(model, { reveal: 1, duration: reduced ? 0.3 : 2.4, ease: 'power2.inOut' })
    }
    if (reached(1)) tl.add(() => setFlow(model, { auto: { every: 1.6, acc: 1.2, prune: true } })).fromTo(q('.js-watch'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6 })
    if (reached(2)) tl.fromTo(q('.js-ev'), { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.4, stagger: 0.08 }).add(() => setEv((e) => e ?? 0))
    if (reached(3)) tl.fromTo(q('.js-note'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.7 })
  })
  useEffect(() => {
    const id = window.setInterval(() => setPruned(model.prunedTotal), 400)
    return () => window.clearInterval(id)
  }, [model])
  // Cursor de reproducción y rama de Loki en 2012.
  useEffect(() => {
    if (ev === null) return
    const e = EVENTS[ev]
    if (model.cursor === null) setFlow(model, { cursor: e.x })
    const tw = gsap.to(model, { cursor: e.x, duration: 0.9, ease: 'power2.inOut' })
    let timer = 0
    if (e.loki) {
      const b = sprout(model, { t: e.x, dy: 0.22, rgb: RGB.orange, variant: true, speed: 0.6, status: 'nexus' })
      timer = window.setTimeout(() => prune(model, b.id), 2600)
    }
    return () => {
      tw.kill()
      window.clearTimeout(timer)
    }
  }, [ev, model])
  const go = (d: number) => {
    setEv((e) => Math.max(0, Math.min(EVENTS.length - 1, (e ?? 0) + d)))
    audio.sfx('select')
  }
  const cur = ev === null ? null : EVENTS[ev]
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Interference />
      <TvaHead code="Monitor temporal · sala de control" title="La Sagrada Línea Temporal" />
      <div className="js-watch invisible absolute right-[5cqw] top-[7cqh] flex gap-[0.8cqw]">
        <Readout label="Ramificaciones podadas" value={pruned} color={TVA.red} />
        <Readout label="Estado" value={pruned > 0 ? 'CONTROL' : 'ESTABLE'} color={TVA.stable} />
      </div>
      <TvaScreen className="js-mon invisible absolute inset-x-[4cqw] top-[20cqh] h-[46cqh]" label="Sagrada Línea Temporal · vista de flujo">
        <TimeFlow model={model} className="absolute inset-0 h-full w-full" />
        {EVENTS.map((e, i) => (
          <button
            key={e.y}
            type="button"
            onClick={(x) => {
              setEv(i)
              audio.sfx('select')
              x.currentTarget.blur()
            }}
            className="js-ev invisible absolute top-[50%] -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${e.x * 100}%` }}
          >
            <span className="block size-[1.1cqw] rounded-full border-2" style={{ borderColor: e.loki ? TVA.orange : TVA.glow, background: ev === i ? TVA.glow : '#120a04' }} />
            <span className="absolute left-1/2 top-[2.4cqh] -translate-x-1/2 font-mono text-[0.75cqw] text-[#FFD48A]">{e.y}</span>
          </button>
        ))}
      </TvaScreen>
      <div className="absolute inset-x-[4cqw] top-[69cqh] flex items-start gap-[1.4cqw]">
        <div className="flex gap-[0.5cqw]">
          {[
            ['◀', -1],
            ['▶', 1],
          ].map(([l, d]) => (
            <button key={String(l)} type="button" disabled={step < 2} onClick={(x) => (go(Number(d)), x.currentTarget.blur())} className="border border-[#FFB43A]/60 bg-[#1a0f04] px-[1cqw] py-[0.8cqh] font-mono text-[1cqw] text-[#FFD48A] hover:bg-[#3a2412] disabled:opacity-25">
              {l}
            </button>
          ))}
        </div>
        <div className="min-h-[9cqh] flex-1 border-l-[0.25cqw] border-[#FFB43A] bg-black/65 px-[1.2cqw] py-[1cqh]">
          {cur ? (
            <>
              <p className="font-mono text-[0.7cqw] uppercase tracking-[0.25em] text-[#FFB43A]">
                {cur.y} · {cur.ch} · acontecimiento previsto
              </p>
              <p className="mt-[0.3cqh] font-display text-[1.5cqw] uppercase leading-none text-white">{cur.t}</p>
              {cur.loki && <p className="mt-[0.6cqh] font-body text-[1cqw] leading-snug text-white/80">Según la TVA, el viaje de los Avengers al pasado «tenía que ocurrir». La fuga de Loki con el Teseracto, no: nace una rama (naranja) y la TVA la poda.</p>}
            </>
          ) : (
            <p className="font-body text-[1.05cqw] leading-snug text-white/75">
              {step >= 1 ? 'Los brotes naranjas son pequeñas desviaciones: la TVA las corta antes de que crezcan. Así mantiene la línea bajo control.' : 'La línea fluye de izquierda a derecha: del pasado al futuro, siguiendo el camino que la TVA considera correcto.'}
            </p>
          )}
        </div>
      </div>
      <div className="js-note invisible absolute inset-x-[4cqw] top-[83cqh] -translate-y-[40%] border border-[#7FC8FF]/50 bg-[#06101a]/90 px-[1.2cqw] py-[0.9cqh]">
        <p className="font-body text-[1cqw] leading-snug text-white/85">
          <b className="text-[#7FC8FF]">Ojo:</b> la Sagrada Línea Temporal no tiene por qué ser un universo aislado. Es mejor imaginarla como una <b>estructura temporal controlada</b>: la TVA decide qué ramificaciones crecen y cuáles se cortan, para impedir que surjan ciertas variantes peligrosas.
        </p>
      </div>
    </div>
  )
}

/* ───────────── Escena 5 · ¿Qué es una variante? ───────────── */

export const VARIANT_STEPS = 3

export function WhatIsVariant({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [pair, setPair] = useState<[string, string]>(['main', '2012'])
  useSteps(root, step, ({ tl, q, reached }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: TVA_PAL.office, mode: 'tva', intensity: 0.3 })
      tl.fromTo(q('.js-def > *'), { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.2 })
    }
    if (reached(1)) tl.fromTo(q('.js-id'), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.12 }).fromTo(q('.js-cmp'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6 })
    if (reached(2)) tl.fromTo(q('.js-look'), { autoAlpha: 0, scale: 1.05 }, { autoAlpha: 1, scale: 1, duration: 0.6 })
  })
  const toggle = (id: string) => {
    const it = IDENTITIES.find((x) => x.id === id)!
    if (it.sealed) {
      audio.sfx('wrong')
      return
    }
    audio.sfx('select')
    setPair(([a, b]) => (id === a || id === b ? [a, b] : [b, id]))
  }
  const A = IDENTITIES.find((x) => x.id === pair[0])!
  const B = IDENTITIES.find((x) => x.id === pair[1])!
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Interference />
      <TvaHead code="Archivo TVA · identidad temporal" title="¿Qué es una variante?" />
      <div className="js-def absolute right-[5cqw] top-[7cqh] w-[44cqw]">
        <p className="invisible font-body text-[1.2cqw] leading-snug text-white/90">
          Una <b className="text-[#FFB43A]">variante</b> es otra versión de una misma persona, nacida en otra línea temporal o en otra rama de la historia.
        </p>
        <p className="invisible mt-[0.8cqh] font-body text-[1.05cqw] leading-snug text-white/70">Distintas circunstancias, distintas decisiones… y por eso, historias diferentes.</p>
      </div>
      <div className="absolute left-[5cqw] top-[24cqh] grid w-[30cqw] grid-cols-2 gap-[1cqw]">
        {IDENTITIES.map((x) => {
          const on = pair.includes(x.id)
          return (
            <button key={x.id} type="button" onClick={(e) => (toggle(x.id), e.currentTarget.blur())} className="js-id invisible text-left" style={{ outline: on ? `2px solid ${TVA.amber}` : undefined, outlineOffset: 3 }}>
              <Portrait p={x.who} className="h-[19cqh] w-full" dim={x.sealed} />
              <p className="mt-[0.5cqh] font-mono text-[0.6cqw] uppercase tracking-[0.15em] text-white/55">{x.origin}</p>
            </button>
          )
        })}
      </div>
      <div className="js-cmp invisible absolute right-[5cqw] top-[24cqh] w-[54cqw] border border-[#FFB43A]/30 bg-black/70">
        <div className="grid grid-cols-[9cqw_1fr_1fr] border-b border-[#FFB43A]/30 font-mono text-[0.7cqw] uppercase tracking-[0.2em]">
          <span className="px-[0.8cqw] py-[1cqh] text-white/40">Ficha</span>
          {[A, B].map((x) => (
            <span key={x.id} className="px-[0.8cqw] py-[1cqh]" style={{ color: x.who.color }}>
              {x.who.name}
            </span>
          ))}
        </div>
        {A.rows.map((r, i) => (
          <div key={r.k} className="grid grid-cols-[9cqw_1fr_1fr] border-b border-white/5">
            <span className="px-[0.8cqw] py-[0.9cqh] font-mono text-[0.65cqw] uppercase tracking-[0.15em] text-[#FFB43A]/80">{r.k}</span>
            <span className="px-[0.8cqw] py-[0.9cqh] font-body text-[0.95cqw] leading-snug text-white/85">{r.v}</span>
            <span className="px-[0.8cqw] py-[0.9cqh] font-body text-[0.95cqw] leading-snug text-white/85">{B.rows[i]?.v}</span>
          </div>
        ))}
        <p className="px-[0.8cqw] py-[0.8cqh] font-mono text-[0.6cqw] uppercase tracking-[0.2em] text-white/40">Toca dos fichas para compararlas</p>
      </div>
      <div className="js-look invisible absolute bottom-[11cqh] right-[5cqw] w-[54cqw] border-l-[0.3cqw] border-[#E8B23A] bg-black/75 px-[1.2cqw] py-[1cqh]">
        <p className="font-body text-[1.05cqw] leading-snug text-white/90">
          <b className="text-[#E8B23A]">Importante:</b> una variante no tiene por qué parecerse físicamente al original. Puede ser de otro género, de otra edad… o incluso de otra especie. Lo veremos en el Vacío.
        </p>
      </div>
    </div>
  )
}
