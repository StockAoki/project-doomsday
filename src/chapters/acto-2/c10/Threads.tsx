import { gsap } from 'gsap'
import { useEffect, useRef, useState } from 'react'
import { setAtmosphere } from '../../../engine/atmosphere'
import { audio } from '../../../engine/audio'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { useSteps } from '../../acto-1/c06/useSteps'
import { Interference } from '../c07/kit07'
import { Portrait, Source, TvaHead } from '../../shared/tva/TvaKit'
import { TVA } from '../../shared/tva/tvaTheme'
import { CAST_DIR, EMERALD, LIVES, PAL10 } from './data10'

/* ═══════════════════════════════════════════════════════════════
   Escenas 14–18 del Capítulo 10: la TVA ha desaparecido, las vidas
   que les arrebataron, controlar el tiempo, una oportunidad más y
   siglos después.
   ═══════════════════════════════════════════════════════════════ */

/** Silueta que se "deshilacha" en hilos verticales. */
function ThreadFigure({ x, y, s = 1, color = '#4CC47A', className = '' }: { x: number; y: number; s?: number; color?: string; className?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} className={className}>
      {Array.from({ length: 18 }, (_, i) => {
        const dx = -26 + i * 3
        const top = -150 + Math.abs(dx) * 1.2
        return <line key={i} className="js-thread" x1={dx} y1={top} x2={dx} y2={0} stroke={color} strokeWidth="2.6" strokeLinecap="round" />
      })}
      <circle className="js-thread" cx="0" cy="-170" r="18" fill={color} />
    </g>
  )
}

/* ───────────── Escena 14 · La TVA ha desaparecido ───────────── */

export const GONE_STEPS = 4

export function TvaGone({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useSteps(
    root,
    step,
    ({ tl, q, reached, reduced }) => {
      const d = reduced ? 0.3 : 1
      if (reached(0)) {
        deferAtmosphere({ palette: { primary: '#3a3a3a', secondary: '#0a0a0a', accent: '#D8D8D8', glow: '#8a8a8a', base: '#040404' }, mode: 'embers', intensity: 0.15 })
        tl.fromTo(q('.js-hall'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.6 * d })
      }
      if (reached(1)) tl.to(q('.js-obj line'), { scaleY: 3, autoAlpha: 0, duration: 2 * d, stagger: 0.01, transformOrigin: '50% 100%' })
      if (reached(2)) {
        tl.add(() => setAtmosphere({ palette: PAL10.shift }))
          .to(q('.js-loki .js-thread'), { y: () => gsap.utils.random(-40, 40), x: () => gsap.utils.random(-14, 14), duration: 0.5, yoyo: true, repeat: reduced ? 0 : 3, stagger: 0.02 })
          .fromTo(q('.js-slip-t'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6 })
      }
      if (reached(3)) tl.to(q('.js-hall, .js-slip-t'), { autoAlpha: 0.12, duration: 0.6 }).fromTo(q('.js-vs > *'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.2 })
    },
    { delay: 0.6 },
  )
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="js-hall invisible absolute inset-0 h-full w-full" aria-hidden>
        <rect width="1600" height="900" fill="#0c0b0a" />
        {Array.from({ length: 7 }, (_, i) => (
          <rect key={i} x={80 + i * 220} y="70" width="150" height="420" fill="#2a2620" opacity="0.6" />
        ))}
        <rect y="500" width="1600" height="400" fill="#100e0c" />
        {[200, 480, 1080, 1340].map((x, i) => (
          <g key={x} className="js-obj">
            {Array.from({ length: 14 }, (_, k) => (
              <line key={k} x1={x + k * 10} y1={640 - (i % 2) * 40} x2={x + k * 10} y2={720} stroke="#6a5a4a" strokeWidth="6" />
            ))}
          </g>
        ))}
        <g className="js-loki">
          <ThreadFigure x={800} y={760} s={1.6} />
        </g>
      </svg>
      <TvaHead code="Después del colapso" title="La TVA ha desaparecido" color="#D8D8D8" />
      <p className="pointer-events-none absolute left-[5cqw] top-[24cqh] w-[40cqw] font-body text-[1.15cqw] leading-snug text-white/85">
        {step === 0 ? 'Loki aparece en una TVA vacía. No queda nadie.' : step === 1 ? 'Los objetos y las paredes empiezan a deshacerse en hilos.' : ''}
      </p>
      <p className="js-slip-t invisible absolute left-[5cqw] top-[24cqh] w-[40cqw] border-l-[0.3cqw] border-[#9BE38A] bg-black/70 px-[1.2cqw] py-[1cqh] font-body text-[1.12cqw] leading-snug text-white/90">
        Y el deslizamiento temporal de Loki vuelve: su propio cuerpo empieza a deshilacharse.
      </p>
      <div className="js-vs absolute inset-x-[10cqw] top-[30cqh] grid grid-cols-2 gap-[2cqw]">
        {[
          { t: 'El chasquido de Thanos', c: '#7A3FD1', d: 'Las Gemas del Infinito convierten en polvo a la mitad de los seres vivos (Capítulo 05).' },
          { t: 'Deshacerse en hilos', c: EMERALD, d: 'Cuando el Telar colapsa, las líneas temporales se desintegran y todo se descompone en hebras de tiempo.' },
        ].map((x) => (
          <div key={x.t} className="invisible border-t-[0.3cqw] bg-black/85 px-[1.4cqw] py-[1.4cqh]" style={{ borderColor: x.c }}>
            <p className="font-display text-[1.8cqw] uppercase leading-none" style={{ color: x.c }}>
              {x.t}
            </p>
            <p className="mt-[0.8cqh] font-body text-[1.1cqw] leading-snug text-white/85">{x.d}</p>
          </div>
        ))}
        <p className="invisible col-span-2 text-center font-body text-[0.95cqw] italic text-white/55">Son fenómenos distintos, con causas distintas.</p>
      </div>
    </div>
  )
}

/* ───────────── Escena 15 · Las vidas que les arrebataron ───────────── */

export function StolenLives() {
  const [side, setSide] = useState<Record<string, 'tva' | 'life'>>({})
  const flip = (id: string) => {
    setSide((s) => ({ ...s, [id]: s[id] === 'life' ? 'tva' : 'life' }))
    audio.sfx('select')
    requestAnimationFrame(() => gsap.fromTo(`[data-life="${id}"]`, { rotateY: 90 }, { rotateY: 0, duration: 0.5, ease: 'power2.out' }))
  }
  return (
    <div className="relative h-full w-full overflow-hidden">
      <Interference color="#E8C28A" />
      <TvaHead code="Fuera de la TVA" title="Las vidas que les arrebataron" color="#E8C28A" sub="Loki encuentra a sus amigos viviendo en otras líneas temporales. Toca cada expediente para alternar." />
      <div className="absolute inset-x-[5cqw] top-[30cqh] grid grid-cols-5 gap-[1cqw] [perspective:900px]">
        {LIVES.map((l) => {
          const life = side[l.id] === 'life'
          const d = life ? l.life : l.tva
          return (
            <button key={l.id} type="button" data-life={l.id} onClick={(e) => (flip(l.id), e.currentTarget.blur())} className="flex flex-col border-t-[0.35cqw] px-[0.9cqw] py-[1.2cqh] text-left" style={{ borderColor: life ? '#E8C28A' : TVA.amber, background: life ? 'linear-gradient(170deg, #3a2a16, #120c06)' : 'rgb(18 10 4 / 0.9)' }}>
              <Portrait p={l.who} dir={CAST_DIR} className="h-[20cqh] w-full" label={false} />
              <p className="mt-[1cqh] font-mono text-[0.6cqw] uppercase tracking-[0.2em]" style={{ color: life ? '#E8C28A' : TVA.amber }}>
                {life ? 'Su vida' : 'En la TVA'}
              </p>
              <p className="font-display text-[1.4cqw] uppercase leading-none text-white">{d.title}</p>
              <p className="mt-[0.6cqh] font-body text-[0.92cqw] leading-snug text-white/80">{d.text}</p>
              <p className="mt-auto pt-[1cqh] font-mono text-[0.55cqw] uppercase tracking-[0.2em] text-white/40">↻ Alternar</p>
            </button>
          )
        })}
      </div>
      <p className="absolute inset-x-[5cqw] top-[83cqh] -translate-y-1/2 text-center font-body text-[1.1cqw] text-white/85">Tenían vidas propias antes de la TVA. Las líneas temporales no son datos en un monitor: son personas, familias e historias.</p>
    </div>
  )
}

/* ───────────── Escena 16 · Controlando el tiempo ───────────── */

const TARGETS = [
  { id: 'mobius', t: 'Don (Mobius)', d: 'Una tienda de motos de agua.' },
  { id: 'b15', t: 'La doctora (B-15)', d: 'Un hospital.' },
  { id: 'ob', t: 'A.D. Doug (O.B.)', d: 'Un despacho lleno de libros.' },
  { id: 'sylvie', t: 'Sylvie', d: 'Oklahoma, 1982.' },
  { id: 'tva', t: 'La TVA antes del colapso', d: 'El momento en que todo aún podía salvarse.' },
]
export const CONTROL_STEPS = 3

export function ControllingTime({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [target, setTarget] = useState<string | null>(null)
  const go = (id: string) => {
    setTarget(id)
    audio.sfx('whoosh')
    requestAnimationFrame(() => {
      const r = prefersReducedMotion()
      gsap.fromTo('.js-jump', { scaleX: 0, autoAlpha: 1 }, { scaleX: 1, autoAlpha: 0, duration: r ? 0.3 : 0.9, ease: 'power3.out', transformOrigin: 'left center' })
      gsap.fromTo('.js-dest', { autoAlpha: 0, x: 30 }, { autoAlpha: 1, x: 0, duration: 0.6, delay: r ? 0 : 0.5 })
    })
  }
  useSteps(root, step, ({ tl, q, reached }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL10.shift, mode: 'cosmic', intensity: 0.3 })
      tl.fromTo(q('.js-idea'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.7 })
    }
    if (reached(1)) tl.fromTo(q('.js-fray'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6 }).to(q('.js-fray .js-thread'), { autoAlpha: 0.15, y: 20, duration: 1.4, stagger: 0.02 })
    if (reached(2)) {
      tl.to(q('.js-idea, .js-fray'), { autoAlpha: 0, duration: 0.5 })
        .fromTo(q('.js-big > *'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.7 })
        .fromTo(q('.js-pick'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.6 })
    }
  })
  const t = TARGETS.find((x) => x.id === target)
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Interference color={EMERALD} />
      <TvaHead code="Un descubrimiento" title="Controlando el tiempo" color="#9BE38A" />
      <p className="js-idea invisible absolute left-[5cqw] top-[24cqh] w-[44cqw] border-l-[0.3cqw] border-[#9BE38A] bg-black/70 px-[1.4cqw] py-[1.4cqh] font-body text-[1.15cqw] leading-snug text-white/90">
        Loki se da cuenta de que sus saltos no son al azar: lo llevan hacia las personas que quiere encontrar.
      </p>
      <svg viewBox="0 0 1600 900" className="js-fray invisible pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
        {[1000, 1200, 1400].map((x, i) => (
          <ThreadFigure key={x} x={x} y={720} s={1.1} color={['#C9A27A', '#D9DDE2', '#E8A04A'][i]} />
        ))}
      </svg>
      <div className="js-big pointer-events-none absolute inset-x-0 top-[22cqh] text-center">
        <p className="invisible font-display text-[3cqw] uppercase leading-none text-white/70">Ya no se trata de cuándo.</p>
        <p className="invisible mt-[1.6cqh] font-display text-[4.4cqw] uppercase leading-none text-white" style={{ textShadow: `0 0 2cqw ${EMERALD}` }}>
          Se trata de quién.
        </p>
      </div>
      <div className="js-pick invisible absolute inset-x-[8cqw] top-[50cqh]">
        <p className="text-center font-mono text-[0.75cqw] uppercase tracking-[0.25em] text-[#9BE38A]">Elige a quién quiere encontrar Loki</p>
        <div className="mt-[1.4cqh] grid grid-cols-5 gap-[0.8cqw]">
          {TARGETS.map((x) => (
            <button key={x.id} type="button" onClick={(e) => (go(x.id), e.currentTarget.blur())} className="border px-[0.8cqw] py-[1cqh] text-left hover:bg-white/10" style={{ borderColor: target === x.id ? EMERALD : 'rgb(255 255 255 / 0.2)', background: 'rgb(0 0 0 / 0.65)' }}>
              <p className="font-display text-[1.1cqw] uppercase leading-none text-white">{x.t}</p>
              <p className="mt-[0.4cqh] font-body text-[0.85cqw] text-white/65">{x.d}</p>
            </button>
          ))}
        </div>
        <div className="relative mt-[2cqh] h-[8cqh]">
          <div className="js-jump invisible absolute inset-x-0 top-1/2 h-[0.4cqh] bg-gradient-to-r from-[#9BE38A] to-transparent" />
          {t && <p className="js-dest text-center font-body text-[1.2cqw] text-white/90">Loki se desliza hasta allí a voluntad: <b style={{ color: EMERALD }}>{t.t}</b>.</p>}
        </div>
        <p className="text-center font-body text-[0.8cqw] italic text-white/45">Frases de la presentación, no citas literales de la serie.</p>
      </div>
    </div>
  )
}

/* ───────────── Escena 17 · Una oportunidad más ───────────── */

const ATTEMPTS = [
  { k: 'Intento 1', imp: 'Primer intento: llega poco lejos.', reach: 0.3 },
  { k: 'Intento 2', imp: 'Más rapidez.', reach: 0.45 },
  { k: 'Intento 3', imp: 'Mejor coordinación con O.B. y Victor.', reach: 0.6 },
  { k: 'Intento 4', imp: 'Preparación anticipada y errores corregidos.', reach: 0.75 },
  { k: 'Intento 5', imp: 'Más conocimiento técnico… pero aún no basta.', reach: 0.88 },
]

export function OneMoreChance() {
  const tlRef = useRef<gsap.core.Timeline | null>(null)
  const [n, setN] = useState(-1)
  const [state, setState] = useState<'idle' | 'run' | 'fail' | 'rewind'>('idle')
  useEffect(() => () => void tlRef.current?.kill(), [])
  const run = (i: number) => {
    const r = prefersReducedMotion() ? 0.3 : 1
    const a = ATTEMPTS[i]
    setN(i)
    setState('run')
    audio.sfx('whoosh')
    tlRef.current?.kill()
    tlRef.current = gsap
      .timeline({ onComplete: () => (setState('fail'), audio.sfx('wrong')) })
      .fromTo('.js-prog', { scaleX: 0 }, { scaleX: a.reach, duration: 2.4 * r * (1 - i * 0.12), ease: 'power1.inOut', transformOrigin: 'left center' })
      .fromTo('.js-vic', { left: '2%' }, { left: `${a.reach * 92}%`, duration: 2.4 * r * (1 - i * 0.12), ease: 'power1.inOut' }, 0)
      .fromTo('.js-fail', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 })
  }
  const rewind = () => {
    const tl = tlRef.current
    if (!tl) return
    setState('rewind')
    audio.sfx('reveal')
    tl.eventCallback('onReverseComplete', () => {
      setState('idle')
      if (n + 1 < ATTEMPTS.length) run(n + 1)
    })
    tl.timeScale(prefersReducedMotion() ? 4 : 2.2).reverse()
  }
  return (
    <div className="relative h-full w-full overflow-hidden">
      <Interference color={EMERALD} />
      <TvaHead code="Volver al momento anterior al fracaso" title="Una oportunidad más" color="#9BE38A" sub="Loki ya controla su deslizamiento: regresa una y otra vez al instante previo al intento de Victor." />
      <div className="absolute inset-x-[6cqw] top-[34cqh]">
        <div className="relative h-[10cqh] border border-white/15 bg-black/60">
          <div className="js-prog absolute inset-y-0 left-0 w-full bg-gradient-to-r from-[#3FD07A55] to-[#E8C24A55]" style={{ transform: 'scaleX(0)' }} />
          <span className="js-vic absolute top-1/2 size-[2.4cqw] -translate-y-1/2 rounded-sm bg-[#E9D6AE]" style={{ left: '2%' }} />
          <span className="absolute right-[2%] top-1/2 -translate-y-1/2 font-mono text-[0.7cqw] uppercase tracking-[0.2em] text-[#FFB43A]">Telar ◆</span>
          <span className="js-fail invisible absolute inset-x-0 -bottom-[4cqh] text-center font-mono text-[0.8cqw] uppercase tracking-[0.25em] text-[#FFB49A]">✕ El intento falla</span>
        </div>
        <div className="mt-[7cqh] flex items-center gap-[1.2cqw]">
          {n < 0 ? (
            <button type="button" onClick={(e) => (run(0), e.currentTarget.blur())} className="border-2 border-[#9BE38A] px-[1.2cqw] py-[0.8cqh] font-mono text-[0.8cqw] uppercase tracking-[0.2em] text-[#CFF5DA] hover:bg-[#9BE38A]/15">
              ▶ Ver el primer intento
            </button>
          ) : (
            <button type="button" disabled={state !== 'fail' || n + 1 >= ATTEMPTS.length} onClick={(e) => (rewind(), e.currentTarget.blur())} className="border-2 border-[#9BE38A] px-[1.2cqw] py-[0.8cqh] font-mono text-[0.8cqw] uppercase tracking-[0.2em] text-[#CFF5DA] hover:bg-[#9BE38A]/15 disabled:opacity-30">
              ⟲ Rebobinar y volver a intentarlo
            </button>
          )}
          <p className="font-body text-[1.05cqw] text-white/80">{state === 'rewind' ? 'Rebobinando…' : n + 1 >= ATTEMPTS.length && state === 'fail' ? 'Sigue sin bastar. Hará falta mucho más (siguiente escena).' : 'No hace falta repetirlo todo: cada intento muestra una mejora.'}</p>
        </div>
        <div className="mt-[3cqh] grid grid-cols-5 gap-[0.8cqw]">
          {ATTEMPTS.map((a, i) => (
            <div key={a.k} className="border-t-[0.25cqw] bg-black/60 px-[0.8cqw] py-[0.8cqh] transition-opacity" style={{ borderColor: i <= n ? EMERALD : 'rgb(255 255 255 / 0.12)', opacity: i <= n ? 1 : 0.35 }}>
              <p className="font-mono text-[0.65cqw] uppercase tracking-[0.2em] text-[#9BE38A]">{a.k}</p>
              <p className="mt-[0.3cqh] font-body text-[0.9cqw] leading-snug text-white/85">{a.imp}</p>
            </div>
          ))}
        </div>
        <div className="mt-[1.4cqh]">
          <Source kind="sim" />
          <span className="ml-[0.8cqw] font-body text-[0.8cqw] italic text-white/45">Los intentos y porcentajes son una representación; la serie no da cifras.</span>
        </div>
      </div>
    </div>
  )
}

/* ───────────── Escena 18 · Siglos después ───────────── */

const ERAS_TXT = ['Intento 01', 'Nuevos intentos', 'Años de aprendizaje', 'Siglos después']
export const CENTURIES_STEPS = ERAS_TXT.length + 1

export function CenturiesLater({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useSteps(
    root,
    step,
    ({ tl, q, reached, reduced, instant }) => {
      if (reached(0)) deferAtmosphere({ palette: PAL10.shift, mode: 'embers', intensity: 0.2 })
      for (let i = 0; i < ERAS_TXT.length; i++)
        if (reached(i)) {
          tl.fromTo(q(`[data-era="${i}"]`), { autoAlpha: 0, scale: 1.1, filter: 'blur(6px)' }, { autoAlpha: 1, scale: 1, filter: 'blur(0px)', duration: 1 })
          if (i > 0) tl.to(q(`[data-era="${i - 1}"]`), { autoAlpha: 0.15, duration: 0.6 }, '<')
          tl.fromTo(q(`[data-pile="${i}"] > *`), { autoAlpha: 0, y: -30 }, { autoAlpha: 1, y: 0, duration: reduced ? 0.2 : 0.5, stagger: 0.06 }, '<')
        }
      if (reached(ERAS_TXT.length)) {
        tl.to(q('.js-eras'), { autoAlpha: 0.04, duration: 0.6 })
          .add(() => {
            if (!instant) audio.sfx('unlock')
            setAtmosphere({ palette: PAL10.emerald })
          })
          .fromTo(q('.js-ok'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.8 })
      }
    },
    { delay: 0.6 },
  )
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <svg viewBox="0 0 1600 900" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
        {ERAS_TXT.map((_, i) => (
          <g key={i} data-pile={i}>
            {Array.from({ length: 3 + i * 4 }, (_, k) => {
              const x = 120 + ((k * 197 + i * 61) % 1360)
              const y = 520 + ((k * 89 + i * 37) % 300)
              const kind = (k + i) % 4
              return kind === 0 ? (
                <rect key={k} x={x} y={y} width="70" height="16" fill="#8A5A2A" stroke="#E8C24A" strokeOpacity="0.4" />
              ) : kind === 1 ? (
                <rect key={k} x={x} y={y} width="90" height="60" fill="#1a3a5a" stroke="#7FC8FF" strokeOpacity="0.6" transform={`rotate(${(k % 5) * 6 - 12} ${x} ${y})`} />
              ) : kind === 2 ? (
                <g key={k}>
                  <circle cx={x} cy={y} r="22" fill="none" stroke="#E8C24A" strokeWidth="3" />
                  <line x1={x} y1={y} x2={x} y2={y - 14} stroke="#E8C24A" strokeWidth="3" />
                  <line x1={x} y1={y} x2={x + 10} y2={y} stroke="#E8C24A" strokeWidth="3" />
                </g>
              ) : (
                <text key={k} x={x} y={y} fill="#9BE38A" fontSize="18" className="font-mono" opacity="0.6">
                  {['Σt·Ω', 'Δτ=0', '∞/c', 'λ→Ψ'][k % 4]}
                </text>
              )
            })}
          </g>
        ))}
      </svg>
      <div className="js-eras pointer-events-none absolute inset-x-0 top-[14cqh] space-y-[2.4cqh] text-center">
        {ERAS_TXT.map((t, i) => (
          <p key={t} data-era={i} className="invisible font-display uppercase leading-none text-white" style={{ fontSize: `${2.4 + i * 0.8}cqw` }}>
            {t}
          </p>
        ))}
      </div>
      <div className="js-ok invisible absolute inset-x-[16cqw] top-[34cqh] border border-[#3FD07A]/60 bg-black/85 px-[2cqw] py-[2cqh] text-center">
        <p className="font-display text-[2.4cqw] uppercase leading-none text-[#CFF5DA]">Éxito técnico</p>
        <p className="mt-[1cqh] font-body text-[1.15cqw] leading-snug text-white/90">Tras siglos de estudio, Loki sabe hacer cada tarea él mismo y consigue instalar el multiplicador.</p>
        <p className="mt-[1cqh] font-body text-[0.85cqw] italic text-white/50">La serie no da una cifra exacta de años ni de intentos.</p>
      </div>
      <p className="pointer-events-none absolute left-[5cqw] top-[7cqh] font-mono text-[0.8cqw] uppercase tracking-[0.3em] text-[#9BE38A]">El tiempo que Loki dedica a aprender</p>
    </div>
  )
}
