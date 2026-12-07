import { gsap } from 'gsap'
import { useRef, useState } from 'react'
import { setAtmosphere } from '../../../engine/atmosphere'
import { audio } from '../../../engine/audio'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { useSteps } from '../../acto-1/c06/useSteps'
import { Interference } from '../c07/kit07'
import { Sphere } from '../c08/kit08'
import { PortalWipe } from '../../shared/multiverse/Portals'
import { MV, MV_PAL } from '../../shared/multiverse/mvTheme'
import { Portrait, Source, TvaHead, TvaStamp } from '../../shared/tva/TvaKit'
import { CAST, CAST_DIR, ILLUMINATI } from './data09'

/* ═══════════════════════════════════════════════════════════════
   Escenas 17–20 del Capítulo 09: los Illuminati de Tierra-838,
   su Doctor Strange, el Dreamwalking y el ataque de Wanda.
   ═══════════════════════════════════════════════════════════════ */

/* ───────────── Escena 17 · Los Illuminati ───────────── */

export const ILLU_STEPS = 2

export function Illuminati({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [sel, setSel] = useState('reed')
  const m = ILLUMINATI.find((x) => x.id === sel)!
  useSteps(root, step, ({ tl, q, reached }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: MV_PAL.e838, mode: 'cosmic', intensity: 0.3 })
      tl.fromTo(q('.js-seat'), { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.15 }).fromTo(q('.js-card'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6 })
    }
    if (reached(1)) tl.fromTo(q('.js-warn'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.6 })
  })
  const pick = (id: string) => {
    setSel(id)
    audio.sfx('select')
    requestAnimationFrame(() => gsap.fromTo('.js-card > *', { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.4, stagger: 0.05 }))
  }
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <PortalWipe color={MV.e838blue} />
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 50% 20%, rgb(207 230 255 / 0.18), transparent 60%)' }} />
      <TvaHead code="Tierra-838 · consejo secreto" title="Los Illuminati" color={MV.e838} />
      <div className="absolute inset-x-[5cqw] top-[21cqh] grid grid-cols-6 gap-[1cqw]">
        {ILLUMINATI.map((x) => (
          <button key={x.id} type="button" onClick={(e) => (pick(x.id), e.currentTarget.blur())} className="js-seat invisible relative text-left" style={{ outline: sel === x.id ? `2px solid ${MV.e838}` : undefined, outlineOffset: 3 }}>
            <Portrait p={x.who} dir={CAST_DIR} className="h-[24cqh] w-full" dim={sel !== x.id} />
            {x.highlight && <span className="absolute right-[0.4cqw] top-[0.6cqh] bg-[#F2C14E] px-[0.4cqw] font-mono text-[0.5cqw] uppercase tracking-[0.15em] text-black">Clave</span>}
            <p className="mt-[0.4cqh] font-display text-[1cqw] uppercase leading-none text-white">{x.title}</p>
          </button>
        ))}
      </div>
      <div className="js-card invisible absolute inset-x-[5cqw] top-[54cqh] grid grid-cols-[1fr_1fr_1fr] gap-[1.6cqw] border-t-[0.3cqw] bg-black/75 px-[1.6cqw] py-[1.4cqh]" style={{ borderColor: m.who.color }}>
        <div>
          <p className="font-mono text-[0.62cqw] uppercase tracking-[0.25em] text-white/45">Identidad</p>
          <p className="mt-[0.3cqh] font-display text-[2cqw] uppercase leading-none text-white">{m.identity}</p>
          <p className="mt-[0.3cqh] font-hud text-[0.9cqw] font-bold uppercase tracking-[0.2em]" style={{ color: m.who.color }}>
            {m.title} · Tierra-838
          </p>
        </div>
        <div>
          <p className="font-mono text-[0.62cqw] uppercase tracking-[0.25em] text-white/45">Habilidades</p>
          <p className="mt-[0.3cqh] font-body text-[1.05cqw] leading-snug text-white/85">{m.powers}</p>
        </div>
        <div>
          <p className="font-mono text-[0.62cqw] uppercase tracking-[0.25em] text-white/45">Contexto</p>
          <p className="mt-[0.3cqh] font-body text-[1.05cqw] leading-snug text-white/85">{m.context}</p>
        </div>
      </div>
      <div className="js-warn invisible absolute inset-x-[5cqw] top-[83cqh] -translate-y-1/2 border border-[#F2C14E]/60 bg-black/85 px-[1.2cqw] py-[0.9cqh]">
        <p className="font-body text-[1cqw] leading-snug text-white/90">
          <b className="text-[#F2C14E]">Importante:</b> este Reed Richards y este Charles Xavier son de Tierra-838. No hay que suponer que son los mismos que aparecerán en Avengers: Doomsday. Los Cuatro Fantásticos y los X-Men tendrán su propio espacio en los capítulos 15 y 16.
        </p>
      </div>
    </div>
  )
}

/* ───────────── Escena 18 · El peligro de Doctor Strange ───────────── */

const STRANGE_838 = [
  { k: 'Su búsqueda', d: 'El Strange de Tierra-838 buscaba la manera de derrotar a Thanos.' },
  { k: 'La magia prohibida', d: 'Usó el Darkhold y practicó el Dreamwalking: controlar a sus variantes en otros universos.' },
  { k: 'La incursión', d: 'Sus acciones provocaron una incursión: otro universo entero fue destruido.' },
  { k: 'La victoria', d: 'Los Illuminati derrotaron a Thanos con el Libro de Vishanti, un libro de magia opuesto al Darkhold.' },
  { k: 'La condena', d: 'Después, considerándolo demasiado peligroso, los Illuminati ejecutaron a su propio Strange.' },
]
export const DANGER_STEPS = STRANGE_838.length + 2

export function StrangeDanger({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const i = Math.max(0, Math.min(step - 1, STRANGE_838.length - 1))
  useSteps(root, step, ({ tl, q, reached, reduced, instant }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: MV_PAL.e838, mode: 'cosmic', intensity: 0.25 })
      tl.fromTo(q('.js-two > *'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.3 })
    }
    if (reached(1)) tl.to(q('.js-two'), { autoAlpha: 0, duration: 0.5 }).fromTo(q('.js-tale'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5 })
    if (reached(2)) tl.fromTo(q('.js-dh'), { autoAlpha: 0, scale: 0.8 }, { autoAlpha: 1, scale: 1, duration: 0.6 })
    if (reached(3)) {
      tl.add(() => {
        if (!instant) audio.sfx('impact')
        setAtmosphere({ palette: MV_PAL.incursion })
      })
        .to(q('.js-wa'), { x: 120, duration: reduced ? 0.3 : 1.6, ease: 'power2.in' })
        .to(q('.js-wb'), { x: -120, duration: reduced ? 0.3 : 1.6, ease: 'power2.in' }, '<')
        .to(q('.js-wb'), { autoAlpha: 0, scale: 1.6, duration: 0.8, transformOrigin: '50% 50%', smoothOrigin: false })
        .fromTo(q('.js-shard'), { autoAlpha: 1, x: 0, y: 0 }, { autoAlpha: 0, x: () => gsap.utils.random(-120, 120), y: () => gsap.utils.random(-90, 90), duration: 1.4 }, '<')
    }
    if (reached(4)) tl.add(() => setAtmosphere({ palette: MV_PAL.e838 })).fromTo(q('.js-book'), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.7 })
    if (reached(STRANGE_838.length + 1)) tl.to(q('.js-tale'), { autoAlpha: 0.12, duration: 0.6 }).fromTo(q('.js-moral > *'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.5 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Interference color={MV.e838blue} />
      <TvaHead code="Juicio de los Illuminati" title="El peligro de Doctor Strange" color={MV.e838} />
      <div className="js-two absolute inset-x-[10cqw] top-[24cqh] grid grid-cols-2 gap-[4cqw]">
        {[
          { p: CAST.strange, t: 'Nuestro Strange', s: 'Tierra-616 · el protagonista', d: 'El que conocemos desde el Acto I.' },
          { p: { id: 'strange-838', name: 'Strange de Tierra-838', mono: 'S8', color: '#9AB8E0' }, t: 'El Strange de 838', s: 'Ya no está vivo', d: 'Otra variante, con otra historia. Los Illuminati cuentan lo que hizo.' },
        ].map((x) => (
          <div key={x.t} className="invisible flex gap-[1.2cqw] border-l-[0.3cqw] bg-black/70 px-[1.2cqw] py-[1.4cqh]" style={{ borderColor: x.p.color }}>
            <Portrait p={x.p} dir={CAST_DIR} className="h-[20cqh] w-[10cqw] shrink-0" label={false} />
            <div>
              <p className="font-display text-[1.8cqw] uppercase leading-none text-white">{x.t}</p>
              <p className="mt-[0.3cqh] font-mono text-[0.62cqw] uppercase tracking-[0.2em]" style={{ color: x.p.color }}>
                {x.s}
              </p>
              <p className="mt-[0.8cqh] font-body text-[1.05cqw] leading-snug text-white/80">{x.d}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="js-tale invisible absolute inset-x-[5cqw] top-[20cqh]">
        <svg viewBox="0 0 1400 380" className="h-[40cqh] w-full" aria-hidden>
          <g className="js-dh invisible">
            <rect x="80" y="120" width="120" height="160" fill="#3a0a0a" stroke="#D8203B" strokeWidth="3" />
            <text x="140" y="210" textAnchor="middle" fill="#D8203B" fontSize="16" className="font-regal">
              DARKHOLD
            </text>
          </g>
          <g className="js-wa">
            <Sphere id="d838a" cx={560} cy={190} r={90} color="#5AA0FF" />
          </g>
          <g className="js-wb">
            <Sphere id="d838b" cx={900} cy={190} r={90} color="#9B5CFF" />
          </g>
          {Array.from({ length: 16 }, (_, k) => (
            <path key={k} className="js-shard" d={`M${780 + (k % 4) * 12} ${170 + Math.floor(k / 4) * 12} l14 4 l-6 12 z`} fill="#C8B8FF" opacity="0" />
          ))}
          <g className="js-book invisible">
            <rect x="1200" y="120" width="120" height="160" fill="#F2E6C8" stroke="#F2C14E" strokeWidth="3" />
            <text x="1260" y="200" textAnchor="middle" fill="#8A6A1A" fontSize="14" className="font-regal">
              VISHANTI
            </text>
          </g>
        </svg>
        <div key={i} className="mt-[1cqh] border-l-[0.3cqw] border-[#C9A2FF] bg-black/75 px-[1.4cqw] py-[1.2cqh]">
          <div className="flex items-center justify-between">
            <p className="font-mono text-[0.75cqw] uppercase tracking-[0.3em] text-[#C9A2FF]">
              {i + 1} · {STRANGE_838[i].k}
            </p>
            <Source kind="story" />
          </div>
          <p className="mt-[0.6cqh] font-body text-[1.2cqw] leading-snug text-white/90">{STRANGE_838[i].d}</p>
        </div>
      </div>
      <div className="js-moral pointer-events-none absolute inset-x-[12cqw] top-[30cqh] text-center">
        <p className="invisible font-display text-[3.4cqw] uppercase leading-[1.05] text-white">Un héroe también puede ser una amenaza multiversal</p>
        <p className="invisible mt-[2.4cqh] font-body text-[1.25cqw] font-light leading-snug text-white/85">Por eso los Illuminati desconfían de nuestro Strange: temen que haga lo mismo que su variante.</p>
      </div>
    </div>
  )
}

/* ───────────── Escena 19 · Dreamwalking ───────────── */

export const DREAMWALK_STEPS = 3

export function Dreamwalking({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [on, setOn] = useState(false)
  const wanda = step >= 1
  const toggle = () => {
    const next = !on
    setOn(next)
    audio.sfx(next ? 'reveal' : 'select')
    requestAnimationFrame(() => {
      gsap.to('.js-beam', { strokeDashoffset: next ? 0 : 600, autoAlpha: next ? 1 : 0, duration: 1 })
      gsap.to('.js-body-a', { opacity: next ? 0.35 : 1, duration: 0.8 })
      gsap.to('.js-eyes-b', { opacity: next ? 1 : 0, duration: 0.6 })
      if (next) gsap.fromTo('.js-body-b', { x: 0 }, { x: 30, duration: 1.2, yoyo: true, repeat: 1, ease: 'sine.inOut', delay: 0.8 })
    })
  }
  useSteps(root, step, ({ tl, q, reached }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: MV_PAL.dark, mode: 'cosmic', intensity: 0.3 })
      tl.fromTo(q('.js-uni'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.2 })
    }
    if (reached(1)) tl.add(() => setAtmosphere({ palette: MV_PAL.scarlet }))
    if (reached(2)) tl.fromTo(q('.js-dh'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.6 })
  })
  const colA = wanda ? MV.scarlet : '#B04AFF'
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Interference color="#B04AFF" />
      <TvaHead code="Magia del Darkhold" title="Dreamwalking" color="#D8A8FF" sub="Proyectar la conciencia a otro universo y tomar el control del cuerpo de una variante." />
      <div className="absolute right-[5cqw] top-[8cqh]">
        <Source kind={wanda ? 'film' : 'sim'} />
      </div>
      <svg viewBox="0 0 1400 420" className="absolute inset-x-[5cqw] top-[30cqh] h-[44cqh] w-[90cqw]" aria-hidden>
        {[0, 1].map((k) => (
          <g key={k} className="js-uni">
            <rect x={k ? 820 : 40} y="20" width="540" height="380" rx="20" fill={k ? '#081422' : '#12081a'} stroke={k ? MV.e838blue : colA} strokeOpacity="0.6" strokeWidth="2" />
            <text x={k ? 1090 : 310} y="60" textAnchor="middle" fill={k ? MV.e838 : '#E8C8FF'} fontSize="20" className="font-mono" letterSpacing="3">
              {wanda ? (k ? 'TIERRA-838 · WANDA CON SUS HIJOS' : 'TIERRA-616 · WANDA') : k ? 'UNIVERSO 2 · VARIANTE' : 'UNIVERSO 1 · ORIGINAL'}
            </text>
          </g>
        ))}
        <g className="js-body-a">
          <path d="M260 360 L272 220 Q310 196 348 220 L360 360 Z" fill={colA} opacity="0.85" />
          <circle cx="310" cy="190" r="30" fill={colA} />
          <text x="310" y="392" textAnchor="middle" fill="#fff" fillOpacity="0.6" fontSize="14" className="font-mono">
            {on ? 'SU CUERPO SE QUEDA AQUÍ' : 'DESPIERTA'}
          </text>
        </g>
        <g className="js-body-b">
          <path d="M1040 360 L1052 220 Q1090 196 1128 220 L1140 360 Z" fill={wanda ? '#8A3040' : '#5AA0FF'} />
          <circle cx="1090" cy="190" r="30" fill={wanda ? '#8A3040' : '#5AA0FF'} />
          <g className="js-eyes-b" opacity="0">
            <circle cx="1080" cy="186" r="5" fill={colA} />
            <circle cx="1100" cy="186" r="5" fill={colA} />
          </g>
          {wanda && (
            <g>
              <circle cx="1210" cy="300" r="14" fill="#4F86FF" />
              <circle cx="1250" cy="304" r="14" fill="#7CD8FF" />
            </g>
          )}
        </g>
        <path className="js-beam" d="M340 180 C 600 40, 800 40, 1060 180" stroke={colA} strokeWidth="6" fill="none" strokeDasharray="600" strokeDashoffset="600" opacity="0" style={{ filter: `drop-shadow(0 0 10px ${colA})` }} />
      </svg>
      <div className="absolute left-[5cqw] top-[76cqh] flex w-[90cqw] items-center gap-[1.6cqw]">
        <button type="button" onClick={(e) => (toggle(), e.currentTarget.blur())} className="shrink-0 border-2 px-[1.4cqw] py-[1cqh] font-mono text-[0.85cqw] uppercase tracking-[0.2em] text-white hover:bg-white/10" style={{ borderColor: colA }}>
          {on ? '■ Cortar la conexión' : '▶ Activar la conexión'}
        </button>
        <p className="font-body text-[1.05cqw] leading-snug text-white/85">
          {wanda
            ? on
              ? 'Wanda, desde Tierra-616, controla a la Wanda de Tierra-838 para estar con Billy y Tommy. La otra Wanda pierde el control de su propio cuerpo.'
              : 'En la película, Wanda usa esta técnica para controlar a su variante de Tierra-838.'
            : on
              ? 'La conciencia viaja; el cuerpo original se queda dormido en su universo. La variante actúa sin quererlo.'
              : 'No es un viaje físico: nadie cruza un portal. Activa la conexión para verlo.'}
        </p>
      </div>
      <p className="js-dh invisible absolute inset-x-[5cqw] top-[24cqh] font-body text-[1.02cqw] text-[#FFB0BA]">Es una de las prácticas del Darkhold: magia oscura que corrompe a quien la usa.</p>
    </div>
  )
}

/* ───────────── Escena 20 · Wanda contra los Illuminati ───────────── */

const ORDER = ['blackbolt', 'reed', 'carter', 'maria', 'xavier']
export const VS_STEPS = ORDER.length + 2

export function WandaVsIlluminati({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const fallen = ORDER.slice(0, Math.max(0, Math.min(step, ORDER.length)))
  const power = Math.min(100, 55 + fallen.length * 9)
  useSteps(root, step, ({ tl, q, reached, instant }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: MV_PAL.scarlet, mode: 'embers', intensity: 0.3 })
      tl.fromTo(q('.js-m'), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.1 })
    }
    for (let i = 0; i < ORDER.length; i++) if (reached(i + 1)) tl.add(() => !instant && audio.sfx('impact')).fromTo(q(`[data-m="${ORDER[i]}"] .js-st`), { autoAlpha: 0, scale: 1.8 }, { autoAlpha: 1, scale: 1, duration: 0.4, ease: 'back.out(2)' })
    if (reached(ORDER.length + 1)) tl.fromTo(q('.js-sum'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.7 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Interference color={MV.scarlet} />
      <TvaHead code="Sede de los Illuminati · Tierra-838" title="Wanda contra los Illuminati" color="#FF8A9A" />
      <div className="absolute right-[5cqw] top-[8cqh] w-[24cqw] border border-[#D8203B]/60 bg-black/75 px-[1cqw] py-[1cqh]">
        <p className="font-mono text-[0.6cqw] uppercase tracking-[0.2em] text-white/50">Poder de la Bruja Escarlata (representación)</p>
        <div className="mt-[0.5cqh] h-[1cqh] bg-white/10">
          <div className="h-full bg-[#D8203B] transition-[width] duration-700" style={{ width: `${power}%`, boxShadow: '0 0 1cqw #D8203B' }} />
        </div>
      </div>
      <div className="absolute inset-x-[5cqw] top-[22cqh] grid grid-cols-6 gap-[1cqw]">
        {ILLUMINATI.map((x) => {
          const down = fallen.includes(x.id)
          return (
            <div key={x.id} data-m={x.id} className="js-m invisible relative">
              <Portrait p={x.who} dir={CAST_DIR} className="h-[28cqh] w-full" dim={down} />
              <p className="mt-[0.5cqh] font-display text-[1cqw] uppercase leading-none text-white">{x.title}</p>
              <div className="js-st invisible absolute left-1/2 top-[9cqh] -translate-x-1/2">
                {down && (
                  <TvaStamp color="#E5482E" rotate={-10} className="text-[0.9cqw]">
                    Caído
                  </TvaStamp>
                )}
              </div>
            </div>
          )
        })}
      </div>
      <p className="absolute inset-x-[5cqw] top-[60cqh] border-l-[0.3cqw] border-[#D8203B] bg-black/75 px-[1.2cqw] py-[1cqh] font-body text-[1.1cqw] leading-snug text-white/90">
        {step === 0
          ? 'Controlando a su variante de 838, Wanda llega a la sede de los Illuminati para llevarse a América.'
          : step <= ORDER.length
            ? `${ILLUMINATI.find((x) => x.id === ORDER[step - 1])!.title} se enfrenta a Wanda y cae. Ninguno de sus poderes es suficiente.`
            : 'Wanda derrota a casi todos los Illuminati.'}
      </p>
      <div className="js-sum invisible absolute inset-x-[5cqw] top-[72cqh] grid grid-cols-2 gap-[1.6cqw]">
        <p className="border border-white/15 bg-black/75 px-[1.2cqw] py-[1cqh] font-body text-[1.02cqw] leading-snug text-white/85">Cinco de los seis Illuminati mueren en el enfrentamiento; no hace falta entrar en detalles. Mordo es el único que sobrevive.</p>
        <p className="border border-[#D8203B]/50 bg-black/75 px-[1.2cqw] py-[1cqh] font-body text-[1.02cqw] leading-snug text-white/85">Héroes de otra realidad, derrotados en minutos: así de lejos ha llevado el Darkhold a Wanda.</p>
      </div>
    </div>
  )
}
