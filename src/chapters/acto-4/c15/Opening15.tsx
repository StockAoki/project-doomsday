import { gsap } from 'gsap'
import { useEffect, useRef, useState } from 'react'
import { audio } from '../../../engine/audio'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { useStore } from '../../../lib/createStore'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { Caveat, Figure, Head12, Panel } from '../../acto-3/c12/kit12'
import { useBeats } from '../../acto-3/c12/useBeats'
import { MultiverseTree } from '../../shared/loki/MultiverseTree'
import { createTreeCtl } from '../../shared/loki/treeModel'
import { Source, TvaStamp } from '../../shared/tva/TvaKit'
import { CLASSIFY, FEAR_CHAIN, type HeroKind, KINDS } from './content15'
import { btn15, c15, CAST15, CEREBRO, GENE, GRID_BG, KAMALA, MAG, markOnce15, PAL15, X_BLUE, X_YELLOW } from './data15'
import { Face15, Helix, XMark } from './kit15'

/* ═══════════════════════════════════════════════════════════════
   Escenas 1–3 del Capítulo 15: un universo diferente, ¿qué es un
   mutante? y un mundo que teme lo diferente.
   ═══════════════════════════════════════════════════════════════ */

/* ───────────── Escena 1 · Un universo diferente ───────────── */

export const UNIVERSE_STEPS = 5

export function DifferentUniverse({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [ctl] = useState(() => createTreeCtl({ growth: 1, zoom: 9, throne: 1 }))
  useEffect(() => {
    const z = [30, 30, 36, 36, 40][Math.max(0, Math.min(step, 4))]
    const tw = gsap.to(ctl, { zoom: z, duration: prefersReducedMotion() ? 0.3 : 5, ease: 'power2.inOut' })
    return () => {
      tw.kill()
    }
  }, [step, ctl])
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL15.cosmic, mode: 'cosmic', intensity: 0.3 })
      tl.fromTo(q('.js-tree'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.4 }, 0).fromTo(q('.js-orb'), { autoAlpha: 0, scale: 0.3 }, { autoAlpha: 1, scale: 1, duration: reduced ? 0.3 : 2.4 }, 1.6)
    }
    if (reached(2)) tl.to(q('.js-recall'), { autoAlpha: 0.15, duration: 0.6 }, 0).to(q('.js-tree'), { autoAlpha: 0.35, duration: 1.2 }, 0)
    if (reached(4)) {
      tl.to(q('.js-lines'), { autoAlpha: 0, y: -20, duration: 0.8 }, 0)
        .to(q('.js-orb'), { autoAlpha: 0, duration: 0.6 }, 0)
        .fromTo(q('.js-x'), { autoAlpha: 0, scale: 2.6, rotate: -25 }, { autoAlpha: 1, scale: 1, rotate: 0, duration: reduced ? 0.3 : 2, ease: 'power3.out' }, 0.4)
        .fromTo(q('.js-sweep'), { xPercent: -120, autoAlpha: 1 }, { xPercent: 220, duration: reduced ? 0.1 : 1.6, ease: 'power2.inOut' }, 1.6)
        .fromTo(q('.js-title > *'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.4 }, 2)
        .add(() => audio.sfx('reveal'), 0.4)
    }
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <MultiverseTree ctl={ctl} className="js-tree invisible absolute inset-0" />
      <p className="js-s0 invisible absolute inset-x-0 top-[7cqh] text-center font-mono text-[0.9cqw] uppercase tracking-[0.5em] text-[#BFD4FF]">Alejándonos de Tierra-616</p>
      <div className="js-orb invisible absolute right-[12cqw] top-[22cqh] flex flex-col items-center">
        <div className="size-[12cqh] rounded-full" style={{ background: `radial-gradient(circle at 40% 35%, #FFF2B0, ${X_YELLOW} 35%, #8A5A0A 70%, transparent 72%)`, boxShadow: `0 0 4cqw ${X_YELLOW}88` }} />
        <p className="mt-[1cqh] font-display text-[1.6cqw] uppercase leading-none text-white">Tierra-10005</p>
        <p className="mt-[0.4cqh] font-mono text-[0.55cqw] uppercase tracking-[0.2em] text-white/55">Representación conceptual · sin posición oficial</p>
      </div>
      <div className="js-recall js-s1 invisible absolute left-[5cqw] top-[20cqh] w-[34cqw]">
        <Panel className="px-[1.4cqw] py-[1.4cqh]" color={X_YELLOW}>
          <p className="font-mono text-[0.62cqw] uppercase tracking-[0.3em] text-[#FFD84A]">Recuerda · Capítulo 11 · Deadpool & Wolverine</p>
          <ul className="mt-[1cqh] space-y-[0.7cqh] font-body text-[0.98cqw] leading-snug text-white/85">
            <li>· Tierra-10005 perdió a su ser ancla: Logan, que murió en 2029.</li>
            <li>· Mr. Paradox quiso acelerar su final con el Time Ripper.</li>
            <li>· Wade encontró a otra variante de Wolverine y juntos salvaron su mundo.</li>
          </ul>
          <div className="mt-[1.2cqh] flex items-center gap-[1cqw]">
            <TvaStamp color={X_YELLOW} rotate={-3}>
              Preservada
            </TvaStamp>
            <Source kind="mcu" />
          </div>
        </Panel>
      </div>
      <div className="js-lines pointer-events-none absolute inset-x-0 top-[40cqh] text-center">
        <p className="js-s2 invisible font-display text-[3.4cqw] uppercase leading-none text-[#E8EEF6]">En este universo…</p>
        <p className="js-s3 invisible mt-[2cqh] font-display text-[3.4cqw] uppercase leading-none" style={{ color: X_YELLOW, textShadow: `0 0 2cqw ${X_YELLOW}66` }}>
          algunas personas nacen siendo diferentes.
        </p>
      </div>
      <div className="pointer-events-none absolute left-1/2 top-[16cqh] -translate-x-1/2">
        <div className="relative size-[38cqh] overflow-hidden rounded-full">
          <XMark className="js-x invisible size-full" style={{ filter: `drop-shadow(0 0 2cqw ${X_BLUE})` }} />
          <div className="js-sweep invisible absolute inset-y-0 left-0 w-1/2" style={{ background: 'linear-gradient(100deg, transparent, rgb(255 255 255 / 0.55), transparent)' }} />
        </div>
      </div>
      <div className="js-title pointer-events-none absolute inset-x-0 top-[62cqh] text-center">
        <p className="invisible font-mono text-[1cqw] uppercase tracking-[0.6em] text-[#9FC8FF]">Acto IV · Capítulo 15</p>
        <p className="invisible mt-[1cqh] font-display text-[4.6cqw] uppercase leading-none text-white" style={{ textShadow: `0 0 2cqw ${X_BLUE}` }}>
          El universo de los X-Men
        </p>
      </div>
    </div>
  )
}

/* ───────────── Escena 2 · ¿Qué es un mutante? ───────────── */

export const MUTANT_STEPS = 5

function Classifier() {
  const [ans, setAns] = useState<Record<string, HeroKind>>({})
  const [checked, setChecked] = useState(false)
  const cycle = (id: string) => {
    if (checked) return
    const cur = ans[id]
    const i = cur ? KINDS.findIndex((k) => k.id === cur) : -1
    setAns({ ...ans, [id]: KINDS[(i + 1) % KINDS.length].id })
    audio.sfx('select')
  }
  const all = CLASSIFY.every((c) => ans[c.id])
  const score = CLASSIFY.filter((c) => ans[c.id] === c.answer).length
  return (
    <div>
      <div className="grid grid-cols-4 gap-[0.6cqw]">
        {CLASSIFY.map((c) => {
          const k = KINDS.find((x) => x.id === ans[c.id])
          const ok = ans[c.id] === c.answer
          return (
            <button key={c.id} type="button" onClick={(e) => (cycle(c.id), e.currentTarget.blur())} className="border px-[0.7cqw] py-[0.8cqh] text-left transition-colors" style={{ borderColor: checked ? (ok ? '#34D399' : '#F87171') : (k?.color ?? 'rgb(255 255 255 / 0.2)'), background: 'rgb(0 0 0 / 0.6)' }}>
              <p className="font-hud text-[0.95cqw] font-bold uppercase leading-tight text-white">{c.name}</p>
              <p className="mt-[0.3cqh] font-mono text-[0.62cqw] uppercase tracking-[0.15em]" style={{ color: k?.color ?? 'rgb(255 255 255 / 0.4)' }}>
                {k?.label ?? 'Toca para clasificar'}
              </p>
              {checked && <p className="mt-[0.4cqh] font-body text-[0.72cqw] leading-tight text-white/70">{ok ? '✓ ' : `✗ Es: ${KINDS.find((x) => x.id === c.answer)?.label}. `}{c.why}</p>}
            </button>
          )
        })}
      </div>
      <div className="mt-[1cqh] flex items-center gap-[1cqw]">
        <button
          type="button"
          disabled={!all || checked}
          onClick={(e) => {
            setChecked(true)
            markOnce15('typesAt')
            audio.sfx(score === CLASSIFY.length ? 'correct' : 'select')
            e.currentTarget.blur()
          }}
          className={`${btn15} disabled:opacity-30`}
          style={{ borderColor: X_YELLOW }}
        >
          Comprobar
        </button>
        {checked && (
          <>
            <p className="font-hud text-[1cqw] font-bold text-white">
              {score} / {CLASSIFY.length}
            </p>
            <button type="button" onClick={(e) => (setAns({}), setChecked(false), e.currentTarget.blur())} className={btn15} style={{ borderColor: 'rgb(255 255 255 / 0.3)' }}>
              Repetir
            </button>
          </>
        )}
        <Source kind="sim" />
      </div>
    </div>
  )
}

export function WhatIsMutant({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const { typesAt } = useStore(c15)
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL15.xmen, mode: 'electric', intensity: 0.2 })
      tl.fromTo(q('.js-rung'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4, stagger: 0.04 }, 0.2).fromTo(q('.js-gene'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6, repeat: reduced ? 0 : 3, yoyo: true }, 1.2).set(q('.js-gene'), { autoAlpha: 1 })
    }
    if (reached(1)) tl.fromTo(q('.js-age-fill'), { scaleX: 0 }, { scaleX: 1, duration: reduced ? 0.3 : 1.6, ease: 'power2.inOut' }, 0.2)
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={GRID_BG}>
      <Head12 kicker="Escena 2 · Interfaz genética" title="¿Qué es un mutante?" color={X_YELLOW} />
      <div className="absolute left-[5cqw] top-[22cqh] w-[29cqw]">
        <div className="js-s0 invisible flex gap-[1.2cqw]">
          <Helix className="h-[34cqh] w-[6cqw] shrink-0" mark={0.55} />
          <div>
            <p className="font-display text-[2.2cqw] uppercase leading-none" style={{ color: X_YELLOW }}>
              El gen X
            </p>
            <p className="mt-[1cqh] font-body text-[1cqw] leading-snug text-white/85">En estas historias, algunas personas nacen con un rasgo genético, el «gen X», que puede manifestarse como una capacidad extraordinaria.</p>
            <p className="mt-[1cqh] font-body text-[0.92cqw] leading-snug text-white/65">Cada mutante es distinto: controlar el clima, leer mentes, teletransportarse…</p>
            <Caveat className="mt-[1.4cqh]" color={GENE}>
              Es genética de ficción de Marvel, no ciencia real.
            </Caveat>
          </div>
        </div>
        <div className="js-s1 invisible mt-[3cqh]">
          <p className="font-mono text-[0.62cqw] uppercase tracking-[0.25em] text-white/55">¿Cuándo aparecen los poderes?</p>
          <div className="relative mt-[1.4cqh] h-[0.5cqh] bg-white/10">
            <div className="js-age-fill absolute inset-0 origin-left" style={{ transform: 'scaleX(0)', background: `linear-gradient(90deg, ${X_BLUE}, ${X_YELLOW})` }} />
            <span className="absolute left-[62%] top-1/2 size-[1.2cqw] -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ background: X_YELLOW, boxShadow: `0 0 1cqw ${X_YELLOW}` }} />
          </div>
          <div className="mt-[1cqh] flex justify-between font-mono text-[0.6cqw] uppercase tracking-[0.12em] text-white/60">
            <span>Nacimiento</span>
            <span>Infancia</span>
            <span style={{ color: X_YELLOW }}>Adolescencia</span>
            <span>Adultez</span>
          </div>
          <p className="mt-[1cqh] font-body text-[0.92cqw] leading-snug text-white/80">
            Suelen manifestarse en la <b className="text-white">adolescencia</b>, a menudo en un momento de tensión. Hay excepciones: algunos mutantes muestran rasgos visibles desde muy pronto. <Source kind="fox" />
          </p>
        </div>
      </div>
      <div className="absolute left-[38cqw] right-[4cqw] top-[18cqh]">
        <div className="js-s2 invisible grid grid-cols-5 gap-[0.6cqw]">
          {KINDS.map((k) => (
            <div key={k.id} className="border-t-[0.3cqw] bg-black/55 px-[0.7cqw] py-[0.8cqh]" style={{ borderColor: k.color }}>
              <p className="font-hud text-[0.95cqw] font-bold uppercase text-white">{k.label}</p>
              <p className="mt-[0.3cqh] font-body text-[0.78cqw] leading-snug text-white/70">{k.d}</p>
            </div>
          ))}
        </div>
        <div className="js-s3 invisible mt-[2cqh]">
          <p className="mb-[0.8cqh] font-mono text-[0.65cqw] uppercase tracking-[0.25em] text-[#9FD0FF]">Clasifica a cada personaje · toca para cambiar {typesAt ? '· completado ✓' : ''}</p>
          <Classifier />
        </div>
        <div className="js-s4 invisible mt-[2cqh] grid grid-cols-[1fr_1fr_1.1fr] gap-[0.8cqw]">
          <Panel className="flex gap-[0.8cqw] px-[0.8cqw] py-[0.8cqh]" color="#2FB8A8">
            <Face15 p={CAST15.namor} className="h-[10cqh] w-[5cqw] shrink-0" label={false} />
            <p className="font-body text-[0.82cqw] leading-snug text-white/85">
              <b className="text-white">Namor</b> se describe como mutante en Wakanda Forever (Capítulo 13).
            </p>
          </Panel>
          <Panel className="flex gap-[0.8cqw] px-[0.8cqw] py-[0.8cqh]" color={KAMALA}>
            <Face15 p={CAST15.kamala} className="h-[10cqh] w-[5cqw] shrink-0" label={false} />
            <p className="font-body text-[0.82cqw] leading-snug text-white/85">
              <b className="text-white">Kamala Khan:</b> al final de Ms. Marvel se menciona una mutación en sus genes. Lo veremos en la escena 24.
            </p>
          </Panel>
          <Caveat color={X_YELLOW}>No todos los mutantes pertenecen a los X-Men: Namor nunca ha formado parte del equipo, y Magneto o Mystique a menudo se enfrentan a él.</Caveat>
        </div>
      </div>
    </div>
  )
}

/* ───────────── Escena 3 · Un mundo que teme lo diferente ───────────── */

export const FEAR_STEPS = 4

export function WorldThatFears({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ tl, q, reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL15.silver, mode: 'electric', intensity: 0.15 })
    if (reached(1)) tl.fromTo(q('.js-left'), { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 1.4 }, 0)
    if (reached(2)) tl.fromTo(q('.js-right'), { clipPath: 'inset(0 0 0 100%)' }, { clipPath: 'inset(0 0 0 0%)', duration: 1.4 }, 0)
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Head12 kicker="Escena 3 · El conflicto central" title="Un mundo que teme lo diferente" color={X_YELLOW} />
      <div className="absolute inset-x-[5cqw] top-[22cqh] flex items-stretch gap-[0.6cqw]">
        {FEAR_CHAIN.map((f, i) => (
          <div key={f.t} className="js-s0 invisible flex flex-1 items-center gap-[0.6cqw]">
            <div className="h-full flex-1 border border-white/15 bg-black/60 px-[0.9cqw] py-[0.9cqh]">
              <p className="font-hud text-[1.05cqw] font-bold uppercase text-white">{f.t}</p>
              <p className="mt-[0.3cqh] font-body text-[0.85cqw] leading-snug text-white/70">{f.d}</p>
            </div>
            {i < FEAR_CHAIN.length - 1 && <span className="font-display text-[1.4cqw] text-white/40">→</span>}
          </div>
        ))}
      </div>
      <div className="absolute inset-x-[5cqw] top-[40cqh] grid h-[36cqh] grid-cols-2 gap-[0.4cqw]">
        <div className="js-left js-s1 invisible relative overflow-hidden" style={{ background: `linear-gradient(160deg, ${CEREBRO}30, #03060d 70%)` }}>
          <div className="absolute bottom-0 left-[4%] flex items-end gap-[0.4cqw] opacity-80">
            {[CEREBRO, '#DDE6F2', X_YELLOW, '#C8D2E0', CEREBRO, '#9FE0FF'].map((c, i) => (
              <Figure key={i} color={c} className="h-[14cqh] w-auto" style={{ opacity: 0.4 + (i % 3) * 0.2 }} />
            ))}
          </div>
          <div className="absolute right-[4%] top-[8%] w-[56%]">
            <p className="font-mono text-[0.62cqw] uppercase tracking-[0.25em]" style={{ color: CEREBRO }}>
              Perspectiva 1 · Charles Xavier
            </p>
            <p className="mt-[0.4cqh] font-display text-[2.2cqw] uppercase leading-none text-white">Convivencia</p>
            <p className="mt-[1cqh] font-body text-[0.95cqw] leading-snug text-white/85">Humanos y mutantes pueden vivir juntos. El camino es la educación, el diálogo y demostrar con hechos que no hay nada que temer.</p>
          </div>
        </div>
        <div className="js-right js-s2 invisible relative overflow-hidden" style={{ background: `linear-gradient(200deg, ${MAG}38, #0a0305 70%)` }}>
          <div className="absolute bottom-0 right-[4%] flex items-end gap-[0.4cqw] opacity-80">
            {[MAG, '#8A3AC8', '#B8B8C8', MAG, '#2E62D8'].map((c, i) => (
              <Figure key={i} color={c} className="h-[14cqh] w-auto" style={{ opacity: 0.45 + (i % 3) * 0.2 }} />
            ))}
          </div>
          <div className="absolute left-[4%] top-[8%] w-[56%]">
            <p className="font-mono text-[0.62cqw] uppercase tracking-[0.25em]" style={{ color: '#FF8A9A' }}>
              Perspectiva 2 · Erik Lehnsherr
            </p>
            <p className="mt-[0.4cqh] font-display text-[2.2cqw] uppercase leading-none text-white">Protección</p>
            <p className="mt-[1cqh] font-body text-[0.95cqw] leading-snug text-white/85">Los mutantes deben defenderse de quienes quieren perseguirlos, aunque eso suponga enfrentarse a ellos.</p>
          </div>
        </div>
      </div>
      <div className="js-s3 invisible absolute inset-x-[5cqw] top-[79cqh] flex items-center gap-[1.4cqw]">
        <Caveat color={X_YELLOW} className="flex-1">
          Las películas usan a los mutantes para hablar del rechazo hacia quien es diferente. La discriminación real hace mucho daño: aquí se trata con respeto, sin convertirla en un juego.
        </Caveat>
        <Source kind="fox" />
      </div>
    </div>
  )
}
