import { gsap } from 'gsap'
import { useRef, useState } from 'react'
import { setAtmosphere } from '../../../engine/atmosphere'
import { audio } from '../../../engine/audio'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { Narration } from '../../acto-1/c06/kit06'
import { useSteps } from '../../acto-1/c06/useSteps'
import { Interference } from '../c07/kit07'
import { MysticCircle, PortalWipe } from '../../shared/multiverse/Portals'
import { MV, MV_PAL } from '../../shared/multiverse/mvTheme'
import { Portrait, Source, TvaHead, TvaStamp } from '../../shared/tva/TvaKit'
import { CAST, CAST_DIR, PETERS, SAGAS, saveOnce, VILLAINS } from './data09'

/* ═══════════════════════════════════════════════════════════════
   Escenas 1–5 del Capítulo 09 (Spider-Man: No Way Home).
   ═══════════════════════════════════════════════════════════════ */

/* ───────────── Escena 1 · La identidad de Spider-Man ───────────── */

const FEED = [
  { u: '@vecina_de_queens', t: '¿¿El chico de mi edificio es Spider-Man??' },
  { u: '@justicia_para_mysterio', t: 'Un héroe murió en Londres y nadie hace nada.' },
  { u: '@fan_numero_uno', t: 'Yo sigo creyendo en Spider-Man. Esto huele a montaje.' },
  { u: '@noticias_express', t: 'Las autoridades investigan al estudiante Peter Parker.' },
  { u: '@curioso_23', t: 'Hay periodistas en la puerta de su instituto.' },
]
const IMPACT = [
  { p: CAST.peter1, t: 'Peter', d: 'Pasa de héroe anónimo a sospechoso. Lo interrogan las autoridades y ya no puede esconderse detrás de la máscara.' },
  { p: CAST.mj, t: 'MJ', d: 'La señalan por ser su novia. La fama de Peter la persigue a ella también.' },
  { p: CAST.ned, t: 'Ned', d: 'Su mejor amigo queda bajo sospecha por haberle ayudado.' },
  { p: CAST.may, t: 'Tía May', d: 'Su casa se llena de curiosos y periodistas. Tienen que mudarse para estar a salvo.' },
]
export const ID_STEPS = IMPACT.length + 3

export function SpiderIdentity({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useSteps(root, step, ({ tl, q, reached, instant }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: MV_PAL.spider, mode: 'electric', intensity: 0.3 })
      tl.fromTo(q('.js-tv'), { autoAlpha: 0, scale: 0.96 }, { autoAlpha: 1, scale: 1, duration: 0.8 })
        .fromTo(q('.js-break'), { autoAlpha: 0, x: -20 }, { autoAlpha: 1, x: 0, duration: 0.5 }, '+=0.4')
        .fromTo(q('.js-reveal'), { autoAlpha: 0, scale: 1.3 }, { autoAlpha: 1, scale: 1, duration: 0.5, ease: 'back.out(2)' }, '+=0.8')
        .add(() => !instant && audio.sfx('alarm'), '<')
    }
    if (reached(1)) tl.fromTo(q('.js-post'), { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.4, stagger: 0.25 })
    for (let i = 0; i < IMPACT.length; i++) if (reached(i + 2)) tl.fromTo(q(`[data-imp="${i}"]`), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.6 })
    if (reached(IMPACT.length + 2)) tl.fromTo(q('.js-uni'), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.6 }).fromTo(q('.js-denied'), { autoAlpha: 0, scale: 1.6 }, { autoAlpha: 1, scale: 1, duration: 0.4, stagger: 0.2, ease: 'back.out(2)' })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Interference color={MV.spiderRed} />
      <div className="js-tv invisible absolute left-[5cqw] top-[8cqh] h-[42cqh] w-[46cqw] overflow-hidden rounded-[0.6cqw] border-[0.4cqw] border-[#1a1a24] bg-[#0a0c18] shadow-[0_1cqw_3cqw_rgb(0_0_0/0.7)]">
        <div className="absolute inset-0" style={{ background: 'radial-gradient(circle at 35% 45%, #2a3a6a, #0a0c18 70%)' }} />
        <svg viewBox="0 0 400 220" className="absolute inset-0 h-full w-full" aria-hidden>
          <g opacity="0.85">
            <circle cx="140" cy="80" r="26" fill="#3FD1A8" opacity="0.35" />
            <path d="M110 200 L120 110 Q140 96 160 110 L170 200 Z" fill="#3FD1A8" opacity="0.25" />
          </g>
          <path d="M260 200 L268 120 Q280 104 296 120 L304 200 Z" fill="#D8263A" />
          <circle cx="282" cy="96" r="18" fill="#D8263A" />
        </svg>
        <div className="js-break invisible absolute inset-x-0 bottom-0 bg-[#D8263A] px-[1cqw] py-[0.6cqh]">
          <p className="font-hud text-[0.7cqw] font-bold uppercase tracking-[0.3em] text-white/80">Última hora · vídeo exclusivo</p>
          <p className="font-display text-[1.6cqw] uppercase leading-none text-white">"Spider-Man atacó Londres"</p>
        </div>
        <div className="js-reveal invisible absolute right-[1cqw] top-[1cqh] bg-black/85 px-[0.8cqw] py-[0.5cqh] font-display text-[1.6cqw] uppercase text-[#FFD84A]">¿Su identidad? Peter Parker</div>
        <p className="absolute left-[1cqw] top-[1cqh] font-hud text-[0.65cqw] font-bold uppercase tracking-[0.25em] text-white/60">● En directo · canal de noticias ficticio</p>
      </div>
      <div className="absolute right-[5cqw] top-[8cqh] w-[40cqw] space-y-[0.8cqh]">
        {FEED.map((f) => (
          <div key={f.u} className="js-post invisible border border-white/10 bg-[#0e1020]/90 px-[0.9cqw] py-[0.7cqh]">
            <p className="font-hud text-[0.7cqw] font-bold text-[#7FA8FF]">{f.u}</p>
            <p className="font-body text-[0.95cqw] text-white/85">{f.t}</p>
          </div>
        ))}
        <p className="font-body text-[0.75cqw] italic text-white/40">Pantallas y publicaciones ficticias, inspiradas en la película.</p>
      </div>
      <div className="absolute inset-x-[5cqw] top-[54cqh] grid grid-cols-4 gap-[1cqw]">
        {IMPACT.map((x, i) => (
          <div key={x.t} data-imp={i} className="invisible flex gap-[0.8cqw] border-t-[0.25cqw] bg-black/70 px-[0.8cqw] py-[1cqh]" style={{ borderColor: x.p.color }}>
            <Portrait p={x.p} dir={CAST_DIR} className="h-[12cqh] w-[5.5cqw] shrink-0" label={false} />
            <div>
              <p className="font-display text-[1.3cqw] uppercase leading-none text-white">{x.t}</p>
              <p className="mt-[0.5cqh] font-body text-[0.88cqw] leading-snug text-white/80">{x.d}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="js-uni invisible absolute inset-x-[5cqw] top-[76cqh] flex items-center gap-[1.4cqw] border border-white/15 bg-black/80 px-[1.2cqw] py-[1cqh]">
        <p className="flex-1 font-body text-[1.02cqw] leading-snug text-white/85">El sueño de los tres era estudiar juntos en el MIT. La universidad rechaza a Peter, MJ y Ned por la polémica.</p>
        {['Peter', 'MJ', 'Ned'].map((n) => (
          <TvaStamp key={n} className="js-denied text-[0.95cqw]" color="#E5482E" rotate={-8}>
            {n} · rechazado
          </TvaStamp>
        ))}
      </div>
      {step === 0 && <Narration color={MV.spiderRed} step={0} lines={[{ k: 'Recuerda · Far From Home', t: 'El vídeo de Mysterio', d: 'Tras su muerte, se difunde un vídeo manipulado por Quentin Beck: culpa a Spider-Man de su muerte y del ataque de Londres… y revela que es Peter Parker.' }]} />}
    </div>
  )
}

/* ───────────── Escena 2 · El hechizo de Doctor Strange ───────────── */

const EXCEPTIONS = ['MJ', 'Ned', 'Tía May', 'Happy']
export const SPELL_STEPS = 5

export function TheSpell({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [added, setAdded] = useState<string[]>([])
  const inst = Math.min(1, added.length / EXCEPTIONS.length)
  const add = (x: string) => {
    if (added.includes(x) || step < 1) return
    setAdded((a) => [...a, x])
    audio.sfx(added.length >= 2 ? 'alarm' : 'wrong')
    requestAnimationFrame(() => gsap.fromTo('.js-circle', { x: -10 }, { x: 0, duration: 0.5, ease: 'elastic.out(1.2, 0.3)' }))
  }
  useSteps(root, step, ({ tl, q, reached, reduced, instant }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: MV_PAL.mystic, mode: 'embers', intensity: 0.35 })
      tl.fromTo(q('.js-circle'), { autoAlpha: 0, scale: 0.4, rotation: -60 }, { autoAlpha: 1, scale: 1, rotation: 0, duration: reduced ? 0.4 : 1.6, ease: 'power3.out' })
    }
    if (reached(1)) tl.fromTo(q('.js-exc'), { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.4, stagger: 0.1 })
    if (reached(2)) tl.add(() => setAdded(EXCEPTIONS)).add(() => !instant && audio.sfx('alarm'))
    if (reached(3)) tl.to(q('.js-circle'), { scale: 0.18, autoAlpha: 0.8, duration: reduced ? 0.3 : 1.4, ease: 'power3.in' }).fromTo(q('.js-box'), { autoAlpha: 0, scale: 0.6 }, { autoAlpha: 1, scale: 1, duration: 0.6 })
    if (reached(4)) {
      tl.add(() => setAtmosphere({ palette: MV_PAL.cosmic, mode: 'cosmic' }))
        .fromTo(q('.js-crack'), { strokeDashoffset: 600 }, { strokeDashoffset: 0, duration: 1.2, stagger: 0.2 })
        .fromTo(q('.js-guest'), { autoAlpha: 0, y: -20 }, { autoAlpha: 0.9, y: 0, duration: 0.6, stagger: 0.2 })
    }
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <PortalWipe color={MV.mystic} />
      <TvaHead code="Sanctum Sanctorum · Nueva York" title="El hechizo de Doctor Strange" color={MV.mystic} />
      <div className="js-circle invisible absolute left-[8cqw] top-[20cqh] size-[60cqh]" style={{ filter: `drop-shadow(0 0 1.4cqw ${inst > 0.5 ? MV.danger : MV.mystic})` }}>
        <MysticCircle className="size-full" instability={step >= 3 ? 1 : inst} />
      </div>
      <div className="js-box invisible absolute left-[22cqw] top-[42cqh] grid size-[12cqh] place-items-center border-2 border-[#C8902E] bg-[#2a1a0c]" style={{ boxShadow: '0 0 2cqw #FF9A2E66' }}>
        <span className="font-mono text-[0.6cqw] uppercase tracking-[0.15em] text-[#FFE2B0]">Hechizo contenido</span>
      </div>
      <svg viewBox="0 0 1600 900" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
        {['M900 0 L960 160 L920 260 L1000 420', 'M1600 120 L1420 220 L1460 330 L1300 460', 'M1200 900 L1240 700 L1180 620'].map((d) => (
          <path key={d} className="js-crack" d={d} stroke={MV.cosmic} strokeWidth="4" fill="none" strokeDasharray="600" strokeDashoffset="600" style={{ filter: `drop-shadow(0 0 8px ${MV.cosmic})` }} />
        ))}
        {[1000, 1180, 1360].map((x, i) => (
          <g key={x} className="js-guest" opacity="0">
            <path d={`M${x - 26} 760 L${x - 20} 620 Q${x} 596 ${x + 20} 620 L${x + 26} 760 Z`} fill="#0e0e22" stroke={MV.cosmic} strokeWidth="2" />
            <circle cx={x} cy={590 - (i % 2) * 6} r="20" fill="#0e0e22" stroke={MV.cosmic} strokeWidth="2" />
          </g>
        ))}
      </svg>
      <div className="absolute right-[5cqw] top-[20cqh] w-[38cqw]">
        <p className="font-body text-[1.15cqw] leading-snug text-white/90">Peter pide a Strange un hechizo para que el mundo olvide que él es Spider-Man. Pero mientras Strange lo lanza, Peter no deja de añadir excepciones.</p>
        <p className="mt-[1.6cqh] font-mono text-[0.7cqw] uppercase tracking-[0.25em] text-[#FFB43A]">Añade una excepción</p>
        <div className="mt-[0.8cqh] grid grid-cols-2 gap-[0.6cqw]">
          {EXCEPTIONS.map((x) => (
            <button key={x} type="button" disabled={step < 1} onClick={(e) => (add(x), e.currentTarget.blur())} className="js-exc invisible border px-[0.8cqw] py-[0.8cqh] text-left font-mono text-[0.75cqw] uppercase tracking-[0.12em] hover:bg-white/10" style={{ borderColor: added.includes(x) ? MV.danger : 'rgb(255 255 255 / 0.25)', color: added.includes(x) ? '#FFB49A' : '#FFE2B0' }}>
              {added.includes(x) ? '✓ ' : '+ '}Que {x} lo recuerde
            </button>
          ))}
        </div>
        <div className="mt-[1.6cqh]">
          <p className="font-mono text-[0.6cqw] uppercase tracking-[0.2em] text-white/50">Estabilidad del hechizo</p>
          <div className="mt-[0.4cqh] h-[1cqh] bg-white/10">
            <div className="h-full transition-[width] duration-700" style={{ width: `${(1 - inst) * 100}%`, background: inst > 0.5 ? MV.danger : MV.mystic }} />
          </div>
        </div>
        <p className="mt-[2cqh] min-h-[10cqh] border-l-[0.25cqw] border-[#FF9A2E] bg-black/70 px-[1cqw] py-[1cqh] font-body text-[1.02cqw] leading-snug text-white/85">
          {step >= 4
            ? 'El hechizo, en lugar de borrar recuerdos, atrae desde otros universos a personas que saben que Spider-Man es Peter Parker.'
            : step >= 3
              ? 'Strange consigue contener el hechizo antes de que termine… pero algo ya se ha colado.'
              : inst >= 1
                ? 'Demasiados cambios a mitad del conjuro: el hechizo se corrompe.'
                : inst > 0
                  ? 'Cada excepción altera un hechizo que ya estaba en marcha.'
                  : 'Un círculo estable: el hechizo funciona tal como se diseñó.'}
        </p>
        {step >= 4 && <p className="mt-[1cqh] font-body text-[0.85cqw] italic text-white/50">La película no establece que esto ocurra por la muerte de Aquel que Permanece (Capítulo 08): no hay que mezclar ambas causas.</p>}
      </div>
    </div>
  )
}

/* ───────────── Escena 3 · Visitantes de otros universos ───────────── */

export function Visitors() {
  const [sel, setSel] = useState(VILLAINS[0].id)
  const v = VILLAINS.find((x) => x.id === sel)!
  const s = SAGAS[v.saga]
  const pick = (id: string) => {
    setSel(id)
    audio.sfx('select')
    requestAnimationFrame(() => gsap.fromTo('.js-vf > *', { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.4, stagger: 0.04 }))
  }
  return (
    <div className="relative h-full w-full overflow-hidden">
      <PortalWipe color={MV.cosmic} />
      <TvaHead code="Expedientes dimensionales" title="Visitantes de otros universos" color={MV.cosmic} />
      <div className="absolute left-[5cqw] top-[80cqh] flex gap-[0.8cqw]">
        {Object.values(SAGAS).map((x) => (
          <span key={x.name} className="border px-[0.6cqw] py-[0.3cqh] font-mono text-[0.6cqw] uppercase tracking-[0.15em]" style={{ borderColor: x.color, color: x.color }}>
            {x.name} · {x.years}
          </span>
        ))}
      </div>
      <div className="absolute inset-x-[5cqw] top-[21cqh] grid grid-cols-5 gap-[1cqw]">
        {VILLAINS.map((x) => (
          <button key={x.id} type="button" onClick={(e) => (pick(x.id), e.currentTarget.blur())} className="text-left" style={{ outline: x.id === sel ? `2px solid ${SAGAS[x.saga].color}` : undefined, outlineOffset: 3 }}>
            <Portrait p={x.who} dir={CAST_DIR} className="h-[19cqh] w-full" dim={x.id !== sel} />
            <p className="mt-[0.4cqh] font-mono text-[0.58cqw] uppercase tracking-[0.15em]" style={{ color: SAGAS[x.saga].color }}>
              {SAGAS[x.saga].name}
            </p>
          </button>
        ))}
      </div>
      <div className="js-vf absolute inset-x-[5cqw] top-[48cqh] grid grid-cols-3 gap-[1.4cqw] border-t-[0.3cqw] bg-black/75 px-[1.6cqw] py-[1.6cqh]" style={{ borderColor: s.color }}>
        <div>
          <p className="font-mono text-[0.65cqw] uppercase tracking-[0.25em]" style={{ color: s.color }}>
            {s.name} · {v.film}
          </p>
          <p className="mt-[0.4cqh] font-display text-[2.4cqw] uppercase leading-none text-white">{v.who.name}</p>
          <p className="mt-[0.3cqh] font-hud text-[1cqw] font-bold uppercase tracking-[0.2em] text-white/60">{v.identity}</p>
          <p className="mt-[1.4cqh] font-mono text-[0.6cqw] uppercase tracking-[0.25em] text-white/45">Habilidades</p>
          <ul className="mt-[0.4cqh] space-y-[0.3cqh]">
            {v.abilities.map((a) => (
              <li key={a} className="font-body text-[0.98cqw] text-white/85">
                · {a}
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-[1.2cqh]">
          <div>
            <p className="font-mono text-[0.6cqw] uppercase tracking-[0.25em] text-white/45">Relación con su Spider-Man</p>
            <p className="mt-[0.3cqh] font-body text-[1cqw] leading-snug text-white/85">{v.relation}</p>
          </div>
          <div>
            <p className="font-mono text-[0.6cqw] uppercase tracking-[0.25em] text-white/45">Motivación</p>
            <p className="mt-[0.3cqh] font-body text-[1cqw] leading-snug text-white/85">{v.motivation}</p>
          </div>
        </div>
        <div className="space-y-[1.2cqh]">
          <div>
            <p className="font-mono text-[0.6cqw] uppercase tracking-[0.25em] text-white/45">En su película original</p>
            <p className="mt-[0.3cqh] font-body text-[1cqw] leading-snug text-white/85">{v.event}</p>
          </div>
          <p className="font-body text-[0.85cqw] italic leading-snug text-white/50">No le asignamos un número de universo: la película no lo establece para estas continuidades.</p>
          <Source kind="film" />
        </div>
      </div>
    </div>
  )
}

/* ───────────── Escena 4 · Tres historias diferentes ───────────── */

const CMP_ROWS = [
  { k: 'abilities', label: 'Habilidades' },
  { k: 'webs', label: 'Telarañas' },
  { k: 'experiences', label: 'Experiencias' },
  { k: 'losses', label: 'Pérdidas' },
] as const

export function ThreePeters() {
  const [sel, setSel] = useState('p1')
  const [cmp, setCmp] = useState(false)
  const p = PETERS.find((x) => x.id === sel)!
  const pick = (id: string) => {
    setSel(id)
    setCmp(false)
    audio.sfx('select')
    requestAnimationFrame(() => gsap.fromTo('.js-pstory > *', { autoAlpha: 0, x: 14 }, { autoAlpha: 1, x: 0, duration: 0.4, stagger: 0.06 }))
  }
  return (
    <div className="relative h-full w-full overflow-hidden">
      <PortalWipe color={MV.spiderRed} />
      <TvaHead code="Selección de personaje" title="Tres historias diferentes" color={MV.spiderRed} />
      <button type="button" onClick={(e) => (setCmp((v) => !v), audio.sfx('select'), e.currentTarget.blur())} className="absolute right-[5cqw] top-[9cqh] border-2 px-[1.2cqw] py-[0.8cqh] font-mono text-[0.8cqw] uppercase tracking-[0.2em] text-white hover:bg-white/10" style={{ borderColor: cmp ? MV.spiderBlue : 'rgb(255 255 255 / 0.4)' }}>
        {cmp ? '← Volver a las historias' : 'Comparar a los tres'}
      </button>
      <div className="absolute left-[5cqw] top-[22cqh] flex gap-[1.2cqw]">
        {PETERS.map((x) => {
          const on = x.id === sel && !cmp
          return (
            <button key={x.id} type="button" onClick={(e) => (pick(x.id), e.currentTarget.blur())} className="relative h-[52cqh] w-[11cqw] overflow-hidden text-left transition-[width] duration-500" style={{ width: on ? '16cqw' : '11cqw' }}>
              <Portrait p={x.who} dir={CAST_DIR} className="absolute inset-0" label={false} dim={!on && !cmp} />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/80 to-transparent px-[0.8cqw] pb-[1cqh] pt-[4cqh]">
                <p className="font-display text-[2cqw] uppercase leading-none text-white">{x.label}</p>
                <p className="font-hud text-[0.8cqw] font-bold uppercase tracking-[0.15em]" style={{ color: SAGAS[x.saga].color }}>
                  {x.actor}
                </p>
              </div>
            </button>
          )
        })}
      </div>
      {!cmp ? (
        <div className="absolute right-[5cqw] top-[22cqh] w-[40cqw] border-l-[0.3cqw] bg-black/70 px-[1.6cqw] py-[1.6cqh]" style={{ borderColor: SAGAS[p.saga].color }}>
          <p className="font-mono text-[0.7cqw] uppercase tracking-[0.25em]" style={{ color: SAGAS[p.saga].color }}>
            {SAGAS[p.saga].name} · {SAGAS[p.saga].years}
          </p>
          <p className="mt-[0.4cqh] font-display text-[2.6cqw] uppercase leading-none text-white">{p.label}</p>
          <ul className="js-pstory mt-[1.6cqh] space-y-[1cqh]">
            {p.story.map((t) => (
              <li key={t} className="border-l-[0.2cqw] border-white/20 pl-[0.9cqw] font-body text-[1.12cqw] leading-snug text-white/90">
                {t}
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <div className="absolute right-[5cqw] top-[22cqh] w-[48cqw] border border-white/15 bg-black/80">
          <div className="grid grid-cols-[8cqw_1fr_1fr_1fr] border-b border-white/15 font-display text-[1.1cqw] uppercase">
            <span />
            {PETERS.map((x) => (
              <span key={x.id} className="px-[0.6cqw] py-[0.8cqh]" style={{ color: SAGAS[x.saga].color }}>
                {x.label}
              </span>
            ))}
          </div>
          {CMP_ROWS.map((r) => (
            <div key={r.k} className="grid grid-cols-[8cqw_1fr_1fr_1fr] border-b border-white/5">
              <span className="px-[0.6cqw] py-[0.9cqh] font-mono text-[0.6cqw] uppercase tracking-[0.15em] text-white/50">{r.label}</span>
              {PETERS.map((x) => (
                <span key={x.id} className="px-[0.6cqw] py-[0.9cqh] font-body text-[0.9cqw] leading-snug text-white/85">
                  {x.compare[r.k]}
                </span>
              ))}
            </div>
          ))}
        </div>
      )}
      <p className="absolute inset-x-[5cqw] top-[80cqh] font-body text-[1cqw] italic text-white/60">Son versiones diferentes del mismo personaje: mismo nombre y mismo origen arácnido, pero vidas, pérdidas y decisiones distintas.</p>
    </div>
  )
}

/* ───────────── Escena 5 · Un destino diferente ───────────── */

export const CURE_STEPS = 3

export function DifferentFate({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [cur, setCur] = useState<string | null>(null)
  const [got, setGot] = useState<Record<string, { p: boolean; t: boolean }>>({})
  const [bad, setBad] = useState<string | null>(null)
  const problems = [...VILLAINS].sort((a, b) => a.problem.length - b.problem.length)
  const treatments = [...VILLAINS].sort((a, b) => b.treatment.localeCompare(a.treatment))
  const done = VILLAINS.filter((v) => got[v.id]?.p && got[v.id]?.t).length
  const tryMatch = (kind: 'p' | 't', vid: string) => {
    if (!cur) {
      audio.sfx('wrong')
      return
    }
    if (vid !== cur) {
      setBad(`${kind}-${vid}`)
      audio.sfx('wrong')
      window.setTimeout(() => setBad(null), 600)
      return
    }
    const next = { ...got, [cur]: { p: got[cur]?.p || kind === 'p', t: got[cur]?.t || kind === 't' } }
    setGot(next)
    audio.sfx('correct')
    if (VILLAINS.every((v) => next[v.id]?.p && next[v.id]?.t)) {
      saveOnce('labDone')
      audio.sfx('unlock')
    }
  }
  useSteps(root, step, ({ tl, q, reached }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: MV_PAL.spider, mode: 'electric', intensity: 0.25 })
      tl.fromTo(q('.js-side'), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.3 })
    }
    if (reached(1)) tl.fromTo(q('.js-help'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.6 })
    if (reached(2)) tl.to(q('.js-side, .js-help'), { autoAlpha: 0, duration: 0.5 }).fromTo(q('.js-lab'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6 })
  })
  const card = (active: boolean, wrong: boolean, ok: boolean) => ({ borderColor: wrong ? MV.danger : ok ? '#34D399' : active ? MV.spiderBlue : 'rgb(255 255 255 / 0.15)', background: ok ? 'rgb(52 211 153 / 0.08)' : 'rgb(0 0 0 / 0.6)' })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Interference color={MV.spiderBlue} />
      <TvaHead code="Un dilema" title="Un destino diferente" color={MV.spiderRed} />
      <div className="absolute inset-x-[5cqw] top-[22cqh] grid grid-cols-2 gap-[2cqw]">
        {[
          { p: CAST.strange, c: MV.mystic, t: 'Strange: devolverlos', d: 'Quiere enviarlos de inmediato a sus universos para reparar el daño del hechizo, aunque allí les espere la muerte.' },
          { p: CAST.peter1, c: MV.spiderRed, t: 'Peter: curarlos', d: 'Animado por tía May ("ayudamos a la gente"), quiere intentar curarlos antes, para darles otro destino.' },
        ].map((x) => (
          <div key={x.t} className="js-side invisible flex gap-[1.2cqw] border-l-[0.3cqw] bg-black/70 px-[1.2cqw] py-[1.4cqh]" style={{ borderColor: x.c }}>
            <Portrait p={x.p} dir={CAST_DIR} className="h-[18cqh] w-[9cqw] shrink-0" label={false} />
            <div>
              <p className="font-display text-[1.8cqw] uppercase leading-none text-white">{x.t}</p>
              <p className="mt-[0.8cqh] font-body text-[1.1cqw] leading-snug text-white/85">{x.d}</p>
            </div>
          </div>
        ))}
      </div>
      <p className="js-help invisible absolute inset-x-[5cqw] top-[50cqh] border border-white/15 bg-black/75 px-[1.2cqw] py-[1.2cqh] font-body text-[1.1cqw] leading-snug text-white/85">
        Peter se enfrenta a Strange y lo deja atrapado en la Dimensión Espejo para quedarse con el hechizo. Con la ayuda de MJ, Ned y la tecnología de Stark a la que tiene acceso, empieza a fabricar tratamientos para cada visitante.
      </p>
      <div className="js-lab invisible absolute inset-x-[5cqw] top-[20cqh]">
        <div className="flex items-center justify-between">
          <p className="font-body text-[1.02cqw] text-white/80">1 · Elige un visitante. 2 · Toca su problema y su tratamiento.</p>
          <div className="flex items-center gap-[1cqw]">
            <span className="font-mono text-[0.8cqw] uppercase tracking-[0.2em] text-[#34D399]">Tratamientos listos: {done} / 5</span>
            <Source kind="sim" />
          </div>
        </div>
        <div className="mt-[1.6cqh] grid grid-cols-[14cqw_1fr_1fr] gap-[1.4cqw]">
          <div className="space-y-[0.6cqh]">
            {VILLAINS.map((v) => {
              const ok = got[v.id]?.p && got[v.id]?.t
              return (
                <button key={v.id} type="button" onClick={(e) => (setCur(v.id), audio.sfx('select'), e.currentTarget.blur())} className="flex w-full items-center gap-[0.6cqw] border px-[0.6cqw] py-[0.6cqh] text-left" style={card(cur === v.id, false, !!ok)}>
                  <Portrait p={v.who} dir={CAST_DIR} className="h-[6cqh] w-[3cqw] shrink-0" label={false} />
                  <span className="font-display text-[1cqw] uppercase leading-none text-white">{v.who.name}</span>
                  {ok && <span className="ml-auto text-[#34D399]">✓</span>}
                </button>
              )
            })}
          </div>
          {(
            [
              ['p', 'Problema', problems],
              ['t', 'Tratamiento (ficticio)', treatments],
            ] as const
          ).map(([kind, label, list]) => (
            <div key={kind}>
              <p className="font-mono text-[0.62cqw] uppercase tracking-[0.25em] text-white/50">{label}</p>
              <div className="mt-[0.6cqh] space-y-[0.6cqh]">
                {list.map((v) => {
                  const ok = !!got[v.id]?.[kind]
                  return (
                    <button key={v.id} type="button" disabled={ok} onClick={(e) => (tryMatch(kind, v.id), e.currentTarget.blur())} className="block w-full border px-[0.8cqw] py-[0.75cqh] text-left font-body text-[0.92cqw] leading-snug text-white/85" style={card(false, bad === `${kind}-${v.id}`, ok)}>
                      {ok && <span className="mr-[0.4cqw] font-mono text-[0.6cqw] uppercase text-[#34D399]">{v.who.name} ·</span>}
                      {kind === 'p' ? v.problem : v.treatment}
                    </button>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
        <p className="mt-[1.4cqh] font-body text-[0.85cqw] italic text-white/50">Los tratamientos son inventos de la película, no ciencia real.</p>
      </div>
    </div>
  )
}
