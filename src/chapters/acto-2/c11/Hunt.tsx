import { gsap } from 'gsap'
import { useRef, useState } from 'react'
import { setAtmosphere } from '../../../engine/atmosphere'
import { audio } from '../../../engine/audio'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { useStore } from '../../../lib/createStore'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { VideoSlot } from '../../acto-1/c06/kit06'
import { useSteps } from '../../acto-1/c06/useSteps'
import { Source, TvaHead } from '../../shared/tva/TvaKit'
import { addSeen, c11, MEDIA, PAL11, sfx11, WOLVERINES, WV_BLUE, WV_YELLOW, type WolverineVariant } from './data11'
import { DpNote, Head11 } from './kit11'

/* ═══════════════════════════════════════════════════════════════
   Escenas 12–13 del Capítulo 11: buscando otro Wolverine con un
   TemPad y la revelación del Wolverine protagonista.
   Las variantes breves solo se describen por lo que se ve: no se
   inventan sus historias.
   ═══════════════════════════════════════════════════════════════ */

function Badge({ v, className = '' }: { v: WolverineVariant; className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      <circle cx="50" cy="50" r="48" fill="#120a04" stroke={v.suit} strokeWidth="3" />
      <path d="M50 22 Q72 22 74 52 Q74 80 50 90 Q26 80 26 52 Q28 22 50 22 Z" fill={v.suit} />
      {v.id !== 'old' && v.id !== 'patch' && v.id !== 'cross' && <path d="M28 48 L12 14 L40 32 Z M72 48 L88 14 L60 32 Z" fill={v.accent} />}
      <path d="M34 50 L46 54 L44 62 L36 60 Z M66 50 L54 54 L56 62 L64 60 Z" fill="#111" />
      {v.id === 'patch' && <path d="M30 50 L48 52 L46 64 L32 62 Z" fill="#000" stroke="#E8E8E8" strokeWidth="1.5" />}
      {v.id === 'old' && <path d="M32 66 Q50 92 68 66 Q60 80 50 80 Q40 80 32 66 Z" fill="#DDD" />}
      {v.id === 'cross' && <path d="M50 4 L50 96 M18 30 L82 30" stroke="#6a4426" strokeWidth="5" opacity="0.6" />}
      {v.id === 'short' && <text x="50" y="98" textAnchor="middle" fontSize="12" fill={v.suit} className="font-mono">▼</text>}
    </svg>
  )
}

/* ───────────── Escena 12 · Buscando otro Wolverine ───────────── */

export const HUNT_STEPS = 3

export function WolverineHunt({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const st = useStore(c11)
  const [sel, setSel] = useState<string | null>(null)
  const [cmp, setCmp] = useState<string[]>([])
  const [compare, setCompare] = useState(false)
  const v = WOLVERINES.find((x) => x.id === sel)
  useSteps(root, step, ({ tl, q, reached }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL11.tva, mode: 'tva', intensity: 0.25 })
      tl.fromTo(q('.js-pad'), { autoAlpha: 0, y: 40, rotation: -3 }, { autoAlpha: 1, y: 0, rotation: 0, duration: 0.8 }).fromTo(q('.js-var'), { autoAlpha: 0, scale: 0.6 }, { autoAlpha: 1, scale: 1, duration: 0.35, stagger: 0.06, ease: 'back.out(2)' })
    }
    if (reached(1)) tl.fromTo(q('.js-cmpbtn'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 })
    if (reached(2)) tl.fromTo(q('.js-pick'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.5 })
  })
  const jump = (id: string) => {
    sfx11('tempad')
    addSeen('wolverinesSeen', id)
    if (compare) {
      setCmp((c) => (c.includes(id) ? c : [...c.slice(-1), id]))
      return
    }
    setSel(id)
    if (!prefersReducedMotion()) {
      requestAnimationFrame(() => {
        gsap.fromTo('.js-portal', { scale: 0, autoAlpha: 1 }, { scale: 1, duration: 0.5, ease: 'back.out(1.6)' })
        gsap.fromTo('.js-vfile > *', { autoAlpha: 0, x: 20 }, { autoAlpha: 1, x: 0, duration: 0.4, stagger: 0.06, delay: 0.2 })
      })
    }
  }
  const pick = (id: string) => {
    c11.set({ wolverinePick: id })
    audio.sfx('correct')
  }
  const pair = cmp.map((id) => WOLVERINES.find((x) => x.id === id)!).filter(Boolean)
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <TvaHead code="TemPad · búsqueda: Wolverine" title="Buscando otro Wolverine" sub="Wade roba un TemPad para buscar un Wolverine que sustituya al de su mundo." />
      <div className="js-pad invisible absolute left-[5cqw] top-[30cqh] w-[42cqw] rounded-[1cqw] border-[0.4cqw] border-[#5a3a1e] bg-[#2a1a0c] p-[1cqw] shadow-[0_1cqw_2cqw_rgb(0_0_0/0.6)]">
        <div className="rounded-[0.5cqw] bg-[#120a04] p-[1cqw]">
          <div className="flex items-center justify-between">
            <p className="font-mono text-[0.7cqw] uppercase tracking-[0.2em] text-[#FFB43A]">Variantes localizadas</p>
            <p className="font-mono text-[0.7cqw] uppercase tracking-[0.2em] text-white/60">Vistas: {st.wolverinesSeen.length} / {WOLVERINES.length}</p>
          </div>
          <div className="mt-[1cqh] grid grid-cols-4 gap-[0.8cqw]">
            {WOLVERINES.map((x) => {
              const on = sel === x.id || cmp.includes(x.id)
              return (
                <button key={x.id} type="button" onClick={(e) => (jump(x.id), e.currentTarget.blur())} className="js-var invisible flex flex-col items-center gap-[0.4cqh] border bg-black/40 px-[0.3cqw] py-[0.8cqh] hover:bg-white/5" style={{ borderColor: on ? WV_YELLOW : st.wolverinesSeen.includes(x.id) ? '#FFB43A66' : 'rgb(255 255 255 / 0.1)' }}>
                  <Badge v={x} className="w-[4.4cqw]" />
                  <span className="font-mono text-[0.55cqw] uppercase leading-tight text-white/80">{x.name}</span>
                  {st.wolverinePick === x.id && <span className="font-mono text-[0.5cqw] uppercase text-[#FFD84A]">★ tu elección</span>}
                </button>
              )
            })}
          </div>
        </div>
        <div className="mt-[0.8cqh] flex items-center gap-[0.6cqw]">
          <button type="button" onClick={(e) => (setCompare((c) => !c), setCmp(sel ? [sel] : []), audio.sfx('select'), e.currentTarget.blur())} className="js-cmpbtn invisible border px-[0.8cqw] py-[0.4cqh] font-mono text-[0.62cqw] uppercase tracking-[0.15em] text-white" style={{ borderColor: compare ? WV_YELLOW : 'rgb(255 255 255 / 0.3)' }}>
            {compare ? '◆ Comparando: toca dos variantes' : 'Comparar dos variantes'}
          </button>
          <Source kind="film" />
        </div>
      </div>
      {!compare && v && (
        <div className="absolute right-[5cqw] top-[22cqh] w-[42cqw]">
          <div className="js-portal absolute -left-[3cqw] top-[2cqh] size-[14cqw] rounded-full" style={{ background: `radial-gradient(circle, ${v.suit}66, transparent 60%)`, boxShadow: `0 0 3cqw ${v.suit}`, border: `0.3cqw solid ${v.suit}` }} />
          <div className="js-vfile relative ml-[9cqw] border-l-[0.3cqw] bg-black/80 px-[1.4cqw] py-[1.4cqh]" style={{ borderColor: v.suit }}>
            <p className="font-mono text-[0.65cqw] uppercase tracking-[0.2em] text-[#FFB43A]">Expediente de variante</p>
            <p className="mt-[0.4cqh] font-display text-[2cqw] uppercase leading-none text-white">{v.name}</p>
            <p className="mt-[1cqh] font-mono text-[0.62cqw] uppercase tracking-[0.15em] text-white/50">Lo que se ve</p>
            <p className="font-body text-[1.1cqw] leading-snug text-white/90">{v.look}</p>
            <p className="mt-[1cqh] font-mono text-[0.62cqw] uppercase tracking-[0.15em] text-white/50">En pantalla</p>
            <p className="font-body text-[1.1cqw] leading-snug text-white/90">{v.screen === 'breve' ? 'Aparición breve durante la búsqueda.' : 'Protagonista de la película.'}</p>
            <p className="mt-[1cqh] font-body text-[0.9cqw] italic text-white/55">{v.screen === 'breve' ? 'La película no cuenta su historia: no la inventamos.' : 'Su historia se descubre en la escena 19.'}</p>
          </div>
        </div>
      )}
      {!compare && !v && <p className="absolute right-[5cqw] top-[34cqh] w-[36cqw] font-body text-[1.2cqw] italic text-white/60">Toca una variante en el TemPad para abrir un portal a su realidad.</p>}
      {compare && (
        <div className="absolute right-[5cqw] top-[22cqh] grid w-[44cqw] grid-cols-2 gap-[1cqw]">
          {pair.length ? (
            pair.map((x) => (
              <div key={x.id} className="border-t-[0.3cqw] bg-black/80 px-[1cqw] py-[1.2cqh]" style={{ borderColor: x.suit }}>
                <Badge v={x} className="w-[5cqw]" />
                <p className="mt-[0.6cqh] font-display text-[1.4cqw] uppercase leading-none text-white">{x.name}</p>
                <p className="mt-[0.8cqh] font-mono text-[0.58cqw] uppercase text-white/50">Apariencia</p>
                <p className="font-body text-[0.95cqw] text-white/85">{x.look}</p>
                <p className="mt-[0.6cqh] font-mono text-[0.58cqw] uppercase text-white/50">Presencia</p>
                <p className="font-body text-[0.95cqw] text-white/85">{x.screen === 'breve' ? 'Breve' : 'Protagonista'}</p>
              </div>
            ))
          ) : (
            <p className="col-span-2 font-body text-[1.1cqw] italic text-white/60">Elige dos variantes en el TemPad.</p>
          )}
        </div>
      )}
      <div className="js-pick invisible absolute right-[5cqw] top-[70cqh] w-[44cqw] border border-[#FFD84A]/40 bg-black/80 px-[1.2cqw] py-[1cqh]">
        <p className="font-display text-[1.3cqw] uppercase text-white">¿A cuál reclutarías tú?</p>
        <div className="mt-[0.6cqh] flex flex-wrap gap-[0.4cqw]">
          {WOLVERINES.map((x) => (
            <button key={x.id} type="button" onClick={(e) => (pick(x.id), e.currentTarget.blur())} className="border px-[0.6cqw] py-[0.3cqh] font-mono text-[0.58cqw] uppercase text-white hover:bg-white/10" style={{ borderColor: st.wolverinePick === x.id ? WV_YELLOW : 'rgb(255 255 255 / 0.25)', background: st.wolverinePick === x.id ? `${WV_YELLOW}33` : undefined }}>
              {x.name}
            </button>
          ))}
        </div>
        {st.wolverinePick && <p className="mt-[0.6cqh] font-body text-[0.9cqw] text-white/70">Guardado. Lo recordaremos al final del Acto II.</p>}
      </div>
    </div>
  )
}

/* ───────────── Escena 13 · El Wolverine equivocado ───────────── */

function SuitFigure() {
  const body = 'M200 120 Q250 120 254 170 L300 196 Q326 214 330 290 L338 470 L306 474 L290 320 L282 440 L270 780 L220 780 L200 500 L180 780 L130 780 L118 440 L110 320 L94 474 L62 470 L70 290 Q74 214 100 196 L146 170 Q150 120 200 120 Z'
  return (
    <svg viewBox="0 0 400 800" className="h-full w-full" aria-hidden>
      <g className="js-sil">
        <path d={body} fill="#050505" />
        <path d="M160 100 L120 20 L176 70 Z M240 100 L280 20 L224 70 Z" fill="#050505" />
        <circle cx="200" cy="110" r="46" fill="#050505" />
      </g>
      <g className="js-suit" opacity="0">
        <path d={body} fill={WV_YELLOW} />
        <path d="M100 196 L146 170 L160 260 L118 300 Z M300 196 L254 170 L240 260 L282 300 Z" fill={WV_BLUE} />
        <path d="M62 470 L70 360 L110 360 L94 474 Z M338 470 L330 360 L290 360 L306 474 Z" fill={WV_BLUE} />
        <path d="M130 780 L132 640 L184 640 L180 780 Z M270 780 L268 640 L216 640 L220 780 Z" fill={WV_BLUE} />
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M${150 + i * 6} ${300 + i * 40} L${200} ${320 + i * 40} L${250 - i * 6} ${300 + i * 40}`} stroke="#111" strokeWidth="8" fill="none" />
        ))}
        <rect x="150" y="440" width="100" height="22" fill="#111" />
        <circle cx="200" cy="110" r="46" fill={WV_YELLOW} />
        <path d="M160 100 L120 20 L176 70 Z M240 100 L280 20 L224 70 Z" fill={WV_BLUE} stroke="#111" strokeWidth="4" />
        <path d="M168 104 L194 110 L190 124 L170 120 Z M232 104 L206 110 L210 124 L230 120 Z" fill="#111" />
      </g>
      <g className="js-wclaw" opacity="0">
        {[0, 1, 2].map((i) => (
          <line key={i} x1={66 + i * 10} y1={480} x2={40 + i * 14} y2={600} stroke="#DDE6F2" strokeWidth="6" strokeLinecap="round" />
        ))}
        {[0, 1, 2].map((i) => (
          <line key={i} x1={334 - i * 10} y1={480} x2={360 - i * 14} y2={600} stroke="#DDE6F2" strokeWidth="6" strokeLinecap="round" />
        ))}
      </g>
    </svg>
  )
}

export const WRONG_STEPS = 6

export function WrongWolverine({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useSteps(root, step, ({ tl, q, reached, reduced, instant }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL11.wolv, mode: 'electric', intensity: 0.12, energy: 0 })
      tl.fromTo(q('.js-fig'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.4 }).fromTo(q('.js-l0'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8 })
    }
    if (reached(1)) tl.fromTo(q('.js-l1'), { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.6 })
    if (reached(2)) {
      tl.to(q('.js-l0, .js-l1'), { autoAlpha: 0.3, duration: 0.3 })
        .fromTo(q('.js-sweep'), { xPercent: -120, autoAlpha: 1 }, { xPercent: 120, duration: reduced ? 0.2 : 1.1, ease: 'power2.inOut' })
        .to(q('.js-suit'), { opacity: 1, duration: 0.5 }, '<0.5')
        .to(q('.js-sil'), { opacity: 0, duration: 0.5 }, '<')
        .add(() => {
          if (!instant) sfx11('claws')
          setAtmosphere({ palette: PAL11.wolv, intensity: 0.4, energy: 0.4 })
        })
        .to(q('.js-wclaw'), { opacity: 1, duration: 0.15 })
        .fromTo(q('.js-flash'), { autoAlpha: 0.9 }, { autoAlpha: 0, duration: 0.8 }, '<')
        .fromTo(q('.js-name'), { autoAlpha: 0, scale: 1.3 }, { autoAlpha: 1, scale: 1, duration: 0.5 })
        .fromTo(q('.js-yay'), { autoAlpha: 0, rotation: 8 }, { autoAlpha: 1, rotation: -3, duration: 0.4, ease: 'back.out(2)' }, '+=0.3')
    }
    if (reached(3)) tl.to(q('.js-yay'), { autoAlpha: 0, duration: 0.3 }).fromTo(q('.js-worst'), { autoAlpha: 0, x: 20 }, { autoAlpha: 1, x: 0, duration: 0.6 })
    if (reached(4)) tl.fromTo(q('.js-anchor'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.6 })
    if (reached(5)) tl.fromTo(q('.js-mystery'), { autoAlpha: 0, letterSpacing: '0.6em' }, { autoAlpha: 1, letterSpacing: '0.08em', duration: 1.2 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={{ background: 'radial-gradient(ellipse at 35% 60%, #10183a, #020309 70%)' }}>
      <Head11 kicker="Otra realidad" title="El Wolverine equivocado" color={WV_YELLOW} />
      <div className="js-fig invisible absolute left-[14cqw] top-[16cqh] h-[74cqh] w-[22cqw]">
        <SuitFigure />
        <div className="js-sweep invisible pointer-events-none absolute inset-0" style={{ background: 'linear-gradient(100deg, transparent 35%, rgb(255 255 255 / 0.85) 50%, transparent 65%)', mixBlendMode: 'overlay' }} />
      </div>
      <div className="js-flash invisible pointer-events-none absolute inset-0 bg-[#FFE89A]" />
      <div className="absolute left-[42cqw] right-[5cqw] top-[22cqh] space-y-[1.6cqh]">
        <p className="js-l0 invisible font-body text-[1.3cqw] leading-snug text-white/90">Wade encuentra a un Logan que está pasando por el peor momento de su vida.</p>
        <p className="js-l1 invisible font-body text-[1.3cqw] leading-snug text-white/90">
          No es el Logan de Tierra-10005: <b className="text-white">pertenece a otra realidad</b>.
        </p>
        <p className="js-name invisible font-display text-[4cqw] uppercase leading-none text-white" style={{ textShadow: `0.3cqw 0.3cqw 0 ${WV_BLUE}` }}>
          Traje amarillo y azul
        </p>
        <div className="js-worst invisible border-l-[0.3cqw] border-[#FFB43A] bg-black/75 px-[1.2cqw] py-[1cqh]">
          <Source kind="story" />
          <p className="mt-[0.5cqh] font-body text-[1.1cqw] leading-snug text-white/90">Para Paradox, es una de las peores versiones de Wolverine de todo el multiverso.</p>
        </div>
        <div className="js-anchor invisible border-l-[0.3cqw] border-[#5AC8FF] bg-black/75 px-[1.2cqw] py-[1cqh]">
          <p className="font-body text-[1.1cqw] leading-snug text-white/90">
            Ojo: traer una variante <b className="text-white">no garantiza</b> sustituir automáticamente al ser ancla que murió.
          </p>
        </div>
        <p className="js-mystery invisible font-display text-[2.2cqw] uppercase leading-none text-[#FFD84A]">¿Qué le pasó en su mundo?</p>
      </div>
      <DpNote className="js-yay invisible absolute right-[6cqw] top-[64cqh] w-[30cqw]" tilt={3}>
        POR FIN. El traje amarillo. Solo han hecho falta unas cuantas películas.
      </DpNote>
      {step >= 5 && <VideoSlot src={MEDIA.suitVideo} label="Ver la revelación" />}
    </div>
  )
}
