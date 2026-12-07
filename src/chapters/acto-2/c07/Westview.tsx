import { useRef, useState } from 'react'
import { setAtmosphere } from '../../../engine/atmosphere'
import { audio } from '../../../engine/audio'
import type { SceneComponentProps } from '../../../types/presentation'
import { Dossier, Frame, type Fact } from '../../acto-1/c04/kit04'
import { Narration } from '../../acto-1/c06/kit06'
import { useSteps } from '../../acto-1/c06/useSteps'
import { saveRef } from './data07'
import { Crt, Face, Interference, Tag } from './kit07'
import { AGATHA, PAL, SCARLET } from './theme07'
import { Couple, Living } from './Wanda'

/* ═══════════════════════════════════════════════════════════════
   Escenas 8–10 del Capítulo 07: Monica Rambeau, la familia
   imposible y Agatha Harkness.
   ═══════════════════════════════════════════════════════════════ */

/**
 * Glifo decorativo generado (NO son runas ni hechizos oficiales de Marvel):
 * trazos deterministas a partir de un número.
 */
export function Glyph({ seed, className = '', color = 'currentColor' }: { seed: number; className?: string; color?: string }) {
  const r = (n: number) => {
    const x = Math.sin(seed * 97.13 + n * 12.9898) * 43758.5453
    return x - Math.floor(x)
  }
  const pts = Array.from({ length: 4 }, (_, i) => [20 + r(i) * 60, 15 + r(i + 10) * 70])
  const d = `M50 10 L50 90 ${pts.map(([x, y], i) => `M50 ${20 + i * 18} L${x.toFixed(0)} ${y.toFixed(0)}`).join(' ')}`
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      <path d={d} fill="none" stroke={color} strokeWidth="6" strokeLinecap="round" />
      {r(20) > 0.5 && <circle cx="50" cy="50" r={14 + r(21) * 10} fill="none" stroke={color} strokeWidth="4" />}
    </svg>
  )
}

/* ───────────── Escena 8 · Monica Rambeau ───────────── */

const MONICA_FACTS: Fact[] = [
  { tag: '1995', text: 'De niña aparece en Captain Marvel: hija de Maria Rambeau, la mejor amiga de Carol Danvers.' },
  { tag: 'S.W.O.R.D.', text: 'De adulta es agente de S.W.O.R.D., la agencia que vigila amenazas espaciales.' },
  { tag: 'Chasquido', text: 'Desapareció con el chasquido de Thanos.' },
  { tag: 'El regreso', text: 'Volvió cinco años después… y descubrió que su madre había muerto mientras ella no estaba.' },
  { tag: 'Westview', text: 'Investiga el Hex y acaba atrapada dentro, con otra identidad.' },
  { tag: 'La barrera', text: 'Atraviesa la barrera varias veces. Cada cruce cambia algo en ella.' },
  { tag: 'Poderes', text: 'Sus células se reescriben: ahora ve la energía, la absorbe y puede volverse intangible.', highlight: true },
]
export const MON_STEPS = MONICA_FACTS.length + 2

const BANDS = [
  { id: 'radio', l: 'Radio', c: '#C8483F', f: 2, d: 'Ondas larguísimas. Con ellas S.W.O.R.D. intentó hablar con Wanda por la radio.' },
  { id: 'micro', l: 'Microondas', c: '#E8731A', f: 4, d: 'Las usan radares, móviles… y los hornos.' },
  { id: 'ir', l: 'Infrarrojo', c: '#F2A33A', f: 6, d: 'Es el calor. Lo captan las cámaras térmicas.' },
  { id: 'vis', l: 'Luz visible', c: '#F2E04E', f: 9, d: 'La única franja que pueden ver nuestros ojos.' },
  { id: 'uv', l: 'Ultravioleta', c: '#9B5CFF', f: 13, d: 'Invisible para nosotros. Es la que broncea la piel.' },
  { id: 'x', l: 'Rayos X', c: '#5A8AFF', f: 18, d: 'Atraviesan el cuerpo: por eso sirven para ver los huesos.' },
  { id: 'gamma', l: 'Gamma', c: '#7CFF4F', f: 26, d: 'La radiación más energética. La que convirtió a Bruce en Hulk.' },
]

function Spectrum() {
  const [sel, setSel] = useState(3)
  const [monica, setMonica] = useState(false)
  const b = BANDS[sel]
  const wave = Array.from({ length: 121 }, (_, i) => `${i === 0 ? 'M' : 'L'}${i * 5} ${100 + Math.sin((i / 120) * Math.PI * 2 * (b.f / 2)) * 60}`).join(' ')
  return (
    <Frame color="#F2C14E" title="Espectro electromagnético" hint="Toca una franja">
      <div className="absolute inset-x-[2cqw] top-[7cqh]">
        <Tag kind="sim" />
        <svg viewBox="0 0 600 200" className="mt-[2cqh] h-[14cqh] w-full" aria-hidden>
          <path d={wave} fill="none" stroke={b.c} strokeWidth="3" style={{ filter: `drop-shadow(0 0 6px ${b.c})` }} />
        </svg>
        <div className="mt-[2cqh] flex h-[6cqh] overflow-hidden rounded-sm border border-white/20">
          {BANDS.map((x, i) => {
            const visible = x.id === 'vis' || monica
            return (
              <button
                key={x.id}
                type="button"
                onClick={(e) => {
                  setSel(i)
                  audio.sfx('select')
                  e.currentTarget.blur()
                }}
                className="relative flex-1 transition-all"
                style={{ background: visible ? (x.id === 'vis' ? 'linear-gradient(90deg,#E0281E,#F2C14E,#34D399,#4F86FF,#9B5CFF)' : x.c) : '#14141a', opacity: visible ? 1 : 0.8, outline: i === sel ? '2px solid #fff' : undefined, outlineOffset: -2, boxShadow: monica && visible ? `0 0 1.2cqw ${x.c}` : undefined }}
              >
                <span className="absolute inset-x-0 -bottom-[0.1cqh] font-hud text-[0.6cqw] font-bold uppercase text-white/80">{visible ? '' : '?'}</span>
              </button>
            )
          })}
        </div>
        <div className="mt-[0.6cqh] flex">
          {BANDS.map((x) => (
            <span key={x.id} className="flex-1 text-center font-hud text-[0.6cqw] font-bold uppercase text-white/60">
              {x.l}
            </span>
          ))}
        </div>
        <p className="mt-[2cqh] font-display text-[1.6cqw] uppercase leading-none" style={{ color: b.c }}>
          {b.l}
        </p>
        <p className="mt-[0.8cqh] min-h-[5cqh] font-body text-[1.1cqw] text-white/85">{b.d}</p>
      </div>
      <button
        type="button"
        onClick={(e) => {
          setMonica((m) => !m)
          audio.sfx(monica ? 'select' : 'unlock')
          e.currentTarget.blur()
        }}
        className="absolute bottom-[2cqh] left-[2cqw] border px-[1cqw] py-[0.6cqh] font-hud text-[0.8cqw] font-bold uppercase tracking-[0.25em]"
        style={{ borderColor: '#F2C14E', color: monica ? '#000' : '#F2C14E', background: monica ? '#F2C14E' : 'transparent' }}
      >
        {monica ? '◉ Visión de Monica' : '◎ Visión humana'}
      </button>
      <p className="absolute bottom-[2.4cqh] right-[2cqw] max-w-[22cqw] text-right font-body text-[0.85cqw] italic text-white/55">{monica ? 'Monica percibe energía que nosotros no vemos.' : 'Nosotros solo vemos una franja diminuta.'}</p>
    </Frame>
  )
}

export function Monica({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useSteps(root, step, ({ tl, q, reached }) => {
    if (reached(MONICA_FACTS.length + 1)) tl.add(() => saveRef('theMarvels')).fromTo(q('.js-saved'), { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.8 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Interference color="#F2C14E" />
      <Dossier
        color="#F2C14E"
        kicker="Captain Marvel (1995) · WandaVision (2023)"
        title="Monica Rambeau"
        facts={MONICA_FACTS}
        step={step}
        footer={
          <p className="js-saved invisible mt-[2cqh] border border-[#F2C14E]/50 bg-black/60 px-[1cqw] py-[0.8cqh] font-hud text-[0.75cqw] font-bold uppercase tracking-[0.25em] text-[#F2C14E]">
            ◆ Expediente guardado · The Marvels · X-Men
          </p>
        }
      >
        <div data-at="0" data-fx="blur" className="reveal-block h-full w-full">
          <Spectrum />
        </div>
      </Dossier>
    </div>
  )
}

/* ───────────── Escena 9 · Una familia imposible ───────────── */

export const FAM_STEPS = 4

export function Family({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useSteps(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) tl.fromTo(q('.js-home'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.4 })
    if (reached(1)) tl.fromTo(q('.js-twin'), { autoAlpha: 0, scale: 0.4, transformOrigin: '50% 100%' }, { autoAlpha: 1, scale: 0.6, duration: 0.8, stagger: 0.3 }).to(q('.js-twin'), { scale: 1, duration: reduced ? 0.3 : 1.6, ease: 'power2.inOut' })
    if (reached(2)) tl.to(q('.js-home'), { autoAlpha: 0.35, duration: 0.8 }).fromTo(q('.js-portrait'), { autoAlpha: 0, rotation: -3, y: 20 }, { autoAlpha: 1, rotation: -1.5, y: 0, duration: 1.2 })
    if (reached(3)) {
      tl.to(q('.js-portrait'), { autoAlpha: 0, duration: 0.6 })
        .add(() => audio.sfx('reveal'))
        .fromTo(q('.js-pietro'), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 1 })
        .fromTo(q('.js-truth'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1 }, '+=0.8')
    }
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Interference color="#F2A33A" />
      <div className="js-home invisible absolute left-[5cqw] top-[16cqh] h-[56cqh]">
        <Crt aspect="16 / 9" className="h-full" style={{ filter: 'saturate(1.2) sepia(0.15)' }}>
          <Living wall="#F2D8B0" floor="#A86A3A" accent="#C2563A" sofa="modern">
            <Couple color="#5a1a24" />
            <g className="js-twin invisible" fill="#2a4a8a">
              <path d="M240 210 L243 170 Q246 160 254 160 Q262 160 265 170 L268 210 Z" />
              <circle cx="254" cy="150" r="9" />
            </g>
            <g className="js-twin invisible" fill="#3a8ab0">
              <path d="M276 210 L279 172 Q282 162 290 162 Q298 162 301 172 L304 210 Z" />
              <circle cx="290" cy="152" r="9" />
            </g>
          </Living>
          <div className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(ellipse at 40% 40%, rgb(255 220 160 / 0.25), transparent 60%)' }} />
        </Crt>
      </div>
      <div className="js-portrait invisible absolute left-[10cqw] top-[18cqh] w-[44cqw] bg-[#F2E6D0] p-[1.2cqw] shadow-[0_2cqw_4cqw_rgb(0_0_0/0.6)]">
        <div className="grid grid-cols-4 gap-[0.8cqw]">
          {['wanda', 'vision', 'billy', 'tommy'].map((id) => (
            <Face key={id} p={id} className="h-[22cqh]" />
          ))}
        </div>
        <p className="mt-[1cqh] text-center font-[family-name:Georgia] text-[1.3cqw] italic text-[#5a3a2a]">La familia Maximoff · Westview</p>
      </div>
      <div className="js-pietro invisible absolute right-[5cqw] top-[16cqh] w-[34cqw] border border-[#8FC8FF]/50 bg-black/70 px-[1.4cqw] py-[1.6cqh]">
        <p className="font-hud text-[0.8cqw] font-bold uppercase tracking-[0.35em] text-[#8FC8FF]">Llaman a la puerta</p>
        <p className="mt-[0.6cqh] font-display text-[2.4cqw] uppercase leading-none text-white">¿Pietro?</p>
        <p className="mt-[1cqh] font-body text-[1.1cqw] text-white/80">Aparece alguien que dice ser su hermano… pero tiene otra cara.</p>
        <div className="js-truth invisible mt-[1.6cqh] border-t border-white/15 pt-[1.2cqh]">
          <Tag kind="canon" />
          <p className="mt-[0.8cqh] font-body text-[1.05cqw] leading-snug text-white/90">
            No era Pietro ni un mutante llegado de otro universo: era <b>Ralph Bohner</b>, un vecino de Westview controlado por Agatha.
          </p>
        </div>
      </div>
      <Narration
        color="#F2A33A"
        step={step}
        lines={[
          { k: 'Westview', t: 'La vida soñada', d: 'Una casa, un barrio tranquilo y Vision a su lado.' },
          { k: 'Billy y Tommy', t: 'Gemelos', d: 'Wanda da a luz a dos niños en un solo día. Crecen de golpe, cada vez que lo necesitan.' },
          { k: 'Wanda', t: 'La familia que deseaba', d: 'Todo lo que la vida le quitó, Wanda intenta construirlo aquí.' },
          { k: 'Ojo', t: 'Un falso hermano', d: 'No lo confundas con lo que veremos más adelante sobre el multiverso: esto fue un engaño dentro del Hex.' },
        ]}
      />
    </div>
  )
}

/* ───────────── Escena 10 · Agatha Harkness ───────────── */

export const AG_STEPS = 5

const CLUES = ['Siempre aparece en el momento justo', 'Sabe cosas que nadie le ha contado', 'Parece la única vecina que no tiene miedo']

export function Agatha({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useSteps(root, step, ({ tl, q, reached, reduced, instant }) => {
    if (reached(0)) tl.fromTo(q('.js-agnes'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.2 })
    if (reached(1)) tl.fromTo(q('.js-clue'), { autoAlpha: 0, x: -14 }, { autoAlpha: 1, x: 0, duration: 0.6, stagger: 0.4 })
    if (reached(2)) {
      tl.to(q('.js-clue'), { autoAlpha: 0, duration: 0.5 })
        .to(q('.js-agnes'), { scaleY: 0.01, duration: reduced ? 0.2 : 0.5, ease: 'power3.in' })
        .to(q('.js-agnes'), { scaleX: 0, autoAlpha: 0, duration: 0.3 })
        .add(() => {
          if (!instant) audio.sfx('thunder')
          setAtmosphere({ palette: PAL.agatha, energy: 0.5 })
        })
        .fromTo(q('.js-ring'), { autoAlpha: 0, scale: 0.6, rotation: -40 }, { autoAlpha: 1, scale: 1, rotation: 0, duration: reduced ? 0.4 : 1.6 })
        .to(q('.js-ring'), { rotation: 360, duration: 60, ease: 'none', repeat: -1 })
        .fromTo(q('.js-name'), { autoAlpha: 0, letterSpacing: '0.6em' }, { autoAlpha: 1, letterSpacing: '0.08em', duration: 1.4 }, '<')
    }
    if (reached(3)) tl.fromTo(q('.js-fact'), { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.3 })
    if (reached(4)) tl.fromTo(q('.js-chaos'), { autoAlpha: 0, scale: 0.9 }, { autoAlpha: 1, scale: 1, duration: 1 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Interference color={AGATHA} />
      <div className="js-agnes invisible absolute left-[8cqw] top-[18cqh] h-[46cqh]">
        <Crt aspect="4 / 3" className="h-full">
          <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg,#F2D8E8,#E8B8D0)' }} />
          <svg viewBox="0 0 400 300" className="absolute inset-0 h-full w-full" aria-hidden>
            <rect x="40" y="60" width="120" height="150" fill="#fff" opacity="0.4" />
            <g fill="#5a2a6a">
              <path d="M200 300 L206 180 Q212 150 240 150 Q268 150 274 180 L280 300 Z" />
              <circle cx="240" cy="128" r="22" />
              <path d="M214 118 Q240 92 266 118 Q262 100 240 98 Q218 100 214 118 Z" fill="#3a1a4a" />
            </g>
          </svg>
          <div className="absolute inset-x-0 bottom-[4%] text-center">
            <p className="font-[family-name:Georgia] text-[2.4cqw] italic text-[#5a2a6a]">Agnes</p>
            <p className="font-hud text-[0.8cqw] font-bold uppercase tracking-[0.3em] text-[#5a2a6a]/80">La vecina de al lado</p>
          </div>
        </Crt>
      </div>
      <ul className="absolute left-[46cqw] top-[24cqh] w-[40cqw] space-y-[1.4cqh]">
        {CLUES.map((c) => (
          <li key={c} className="js-clue invisible border-l-[0.25cqw] border-[#9B5CFF] bg-black/60 px-[1cqw] py-[1cqh] font-body text-[1.2cqw] text-white/85">
            ✦ {c}
          </li>
        ))}
      </ul>
      <div className="js-ring invisible absolute left-[24cqw] top-[46%] size-[40cqh] -translate-x-1/2 -translate-y-1/2">
        {Array.from({ length: 12 }, (_, i) => {
          const a = (i / 12) * Math.PI * 2
          return (
            <span key={i} className="absolute size-[3cqw] -translate-x-1/2 -translate-y-1/2" style={{ left: `${50 + Math.cos(a) * 46}%`, top: `${50 + Math.sin(a) * 46}%`, filter: `drop-shadow(0 0 0.6cqw ${AGATHA})` }}>
              <Glyph seed={i + 3} className="size-full" color={AGATHA} />
            </span>
          )
        })}
        <div className="absolute inset-[18%] rounded-full" style={{ background: `radial-gradient(circle, ${AGATHA}88, transparent 70%)` }} />
      </div>
      <p className="js-name invisible pointer-events-none absolute left-[24cqw] top-[46%] -translate-x-1/2 -translate-y-1/2 whitespace-nowrap font-display text-[3.4cqw] uppercase text-white" style={{ textShadow: `0 0 2cqw ${AGATHA}` }}>
        Agatha Harkness
      </p>
      <div className="absolute right-[5cqw] top-[18cqh] w-[40cqw] space-y-[1.2cqh]">
        {[
          { k: 'Bruja', d: 'Una bruja con siglos de vida. En 1693, en Salem, traicionó a su propio aquelarre.' },
          { k: 'Conocimiento', d: 'Sabe muchísimo de magia y de libros prohibidos.' },
          { k: 'Su objetivo', d: 'Entró en Westview para averiguar de dónde sale el poder de Wanda.' },
        ].map((f) => (
          <div key={f.k} className="js-fact invisible border border-[#9B5CFF]/40 bg-black/65 px-[1.2cqw] py-[1.2cqh]">
            <p className="font-hud text-[0.75cqw] font-bold uppercase tracking-[0.35em] text-[#C9A2FF]">{f.k}</p>
            <p className="mt-[0.5cqh] font-body text-[1.1cqw] text-white/85">{f.d}</p>
          </div>
        ))}
        <div className="js-chaos invisible border-2 border-[#D8203B] bg-[#16040A]/90 px-[1.2cqw] py-[1.4cqh]">
          <p className="font-hud text-[0.75cqw] font-bold uppercase tracking-[0.35em]" style={{ color: SCARLET }}>
            Lo que descubre
          </p>
          <p className="mt-[0.5cqh] font-display text-[1.8cqw] uppercase leading-none text-white">Magia del caos</p>
          <p className="mt-[0.8cqh] font-body text-[1.05cqw] text-white/85">Un tipo de magia legendaria. Agatha quiere quitársela a Wanda.</p>
        </div>
      </div>
      <Narration
        color={AGATHA}
        step={step}
        lines={[
          { k: 'WandaVision', t: 'Agnes', d: 'La vecina simpática y entrometida de todas las comedias.' },
          { k: 'Pistas', t: 'Demasiado perfecta', d: 'Siempre está ahí. Siempre sabe qué decir.' },
          { k: 'La revelación', t: 'Era Agatha', d: 'La comedia se rompe: Agnes es en realidad Agatha Harkness.' },
          { k: 'Agatha', t: 'Una bruja de verdad', d: 'Lleva todo este tiempo estudiando a Wanda desde dentro.' },
          { k: 'El peligro', t: 'Quiere su poder', d: 'Agatha sabe lo que Wanda todavía no sabe de sí misma.' },
        ]}
      />
    </div>
  )
}
