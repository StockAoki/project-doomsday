import { gsap } from 'gsap'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { audio } from '../../../engine/audio'
import { hasAsset } from '../../../lib/asset'
import { setAtmosphere } from '../../../engine/atmosphere'
import type { SceneComponentProps } from '../../../types/presentation'
import { Narration, Vitals } from '../../acto-1/c06/kit06'
import { useSteps } from '../../acto-1/c06/useSteps'
import { Crt, Head, Interference, Tag } from './kit07'
import { AMBER, PAL, SCARLET } from './theme07'

/* ═══════════════════════════════════════════════════════════════
   Escenas 4–7 del Capítulo 07: lo que Wanda perdió, Westview,
   la televisión fuera de control y el Hex.
   ═══════════════════════════════════════════════════════════════ */

/* ───────────── Escena 4 · Todo lo que Wanda perdió ───────────── */

const MEMORIES: { y: string; t: string; ch: string; d: string; icon: ReactNode }[] = [
  {
    y: 'Infancia',
    t: 'Sus padres',
    ch: 'Capítulo 04',
    d: 'En Sokovia, un bombardeo mató a sus padres. Wanda y Pietro pasaron dos días atrapados junto a un proyectil sin explotar con el nombre de Stark.',
    icon: <path d="M30 70 L50 20 L70 70 Z M44 70 L44 84 M56 70 L56 84" fill="none" stroke="currentColor" strokeWidth="5" />,
  },
  {
    y: 'Años 2010',
    t: 'HYDRA',
    ch: 'Capítulos 03–04',
    d: 'Se ofreció voluntaria a los experimentos de HYDRA con el cetro de Loki. La Gema de la Mente despertó sus poderes.',
    icon: <path d="M50 14 L50 86 M38 26 L50 14 L62 26 M50 44 m-10 0 a10 10 0 1 0 20 0 a10 10 0 1 0 -20 0" fill="none" stroke="currentColor" strokeWidth="5" />,
  },
  {
    y: '2015',
    t: 'Pietro',
    ch: 'Capítulo 04',
    d: 'Su hermano gemelo murió en la batalla de Sokovia, contra Ultrón, salvando a Clint y a un niño.',
    icon: <path d="M20 60 L45 45 L40 55 L80 35 L55 52 L60 44 Z" fill="currentColor" />,
  },
  {
    y: '2015–2016',
    t: 'Vision',
    ch: 'Capítulo 04',
    d: 'Entre ella y Vision, el androide con la Gema de la Mente, nació una relación que nadie más entendía.',
    icon: <path d="M50 80 L22 52 Q12 40 22 30 Q34 20 50 36 Q66 20 78 30 Q88 40 78 52 Z" fill="none" stroke="currentColor" strokeWidth="5" />,
  },
  {
    y: '2016',
    t: 'Civil War',
    ch: 'Capítulo 04',
    d: 'Tras el accidente de Lagos la culparon, la encerraron en el complejo y después en la prisión de la Balsa.',
    icon: <path d="M50 14 L50 86 M20 30 L45 50 L20 70 M80 30 L55 50 L80 70" fill="none" stroke="currentColor" strokeWidth="5" />,
  },
  {
    y: '2018',
    t: 'Infinity War',
    ch: 'Capítulo 05',
    d: 'Destruyó la Gema de la Mente para detener a Thanos… y él retrocedió el tiempo y mató a Vision delante de ella.',
    icon: <path d="M50 20 L70 50 L50 80 L30 50 Z M50 20 L50 80" fill="none" stroke="currentColor" strokeWidth="5" />,
  },
  {
    y: '2023',
    t: 'El regreso',
    ch: 'Capítulo 06',
    d: 'Desapareció con el chasquido y volvió con el de Hulk. Luchó en la batalla final contra el Thanos de 2014.',
    icon: <g fill="currentColor">{[20, 34, 48, 62, 76].map((x, i) => <circle key={x} cx={x} cy={50 + (i % 2 ? -10 : 10)} r="5" />)}</g>,
  },
]
export const LOST_STEPS = MEMORIES.length + 2

export function WandaLost({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [sel, setSel] = useState<number | null>(null)
  const [lastStep, setLastStep] = useState(step)
  if (lastStep !== step) {
    setLastStep(step)
    setSel(null)
  }
  const cur = sel ?? Math.min(Math.max(step, 0), MEMORIES.length - 1)
  const m = MEMORIES[cur]
  useSteps(root, step, ({ tl, q, reached, reduced }) => {
    for (let i = 0; i < MEMORIES.length; i++) {
      if (reached(i)) {
        tl.fromTo(q(`[data-node="${i}"]`), { autoAlpha: 0, scale: 0.4 }, { autoAlpha: 1, scale: 1, duration: 0.6 })
        tl.fromTo(q('.js-mem'), { autoAlpha: 0, filter: reduced ? 'blur(0px)' : 'blur(14px)', scale: 1.04 }, { autoAlpha: 1, filter: 'blur(0px)', scale: 1, duration: reduced ? 0.5 : 1.6 }, '<')
        if (!reduced) tl.fromTo(q('.js-leak'), { xPercent: -120, opacity: 0.7 }, { xPercent: 120, opacity: 0, duration: 1.6, ease: 'power2.inOut' }, '<')
      }
    }
    if (reached(MEMORIES.length)) tl.to(q('.js-mem, .js-line'), { autoAlpha: 0.15, duration: 1 }).fromTo(q('.js-alone'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.6 })
    if (reached(MEMORIES.length + 1)) tl.to(q('.js-alone, .js-mem, .js-line'), { autoAlpha: 0, duration: 1 }).fromTo(q('.js-end1'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 2 }).fromTo(q('.js-end2'), { autoAlpha: 0, scale: 1.1 }, { autoAlpha: 1, scale: 1, duration: 1.6 }, '+=1')
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Interference color={SCARLET} />
      <Head kicker="Wanda Maximoff · recuerdos" title="Todo lo que perdió" color={SCARLET} />
      <div className="js-mem invisible absolute left-[18cqw] right-[18cqw] top-[20cqh] h-[38cqh] overflow-hidden border border-[#D8203B]/40 bg-black/60" key={cur}>
        <div className="absolute inset-y-0 left-0 grid w-[30%] place-items-center" style={{ background: `radial-gradient(circle, ${SCARLET}33, transparent 70%)` }}>
          <svg viewBox="0 0 100 100" className="size-[60%] text-[#FF6A80]" aria-hidden>
            {m.icon}
          </svg>
        </div>
        <div className="absolute inset-y-0 left-[30%] right-0 flex flex-col justify-center pr-[2cqw]">
          <p className="font-hud text-[0.8cqw] font-bold uppercase tracking-[0.4em] text-[#FF6A80]">
            {m.y} · {m.ch}
          </p>
          <p className="mt-[0.8cqh] font-display text-[3cqw] uppercase leading-none text-white">{m.t}</p>
          <p className="mt-[1.4cqh] font-body text-[1.25cqw] font-light leading-snug text-white/85">{m.d}</p>
        </div>
        <div className="js-leak pointer-events-none absolute inset-y-0 w-[40%]" style={{ background: `linear-gradient(90deg, transparent, ${SCARLET}55, transparent)`, opacity: 0 }} />
      </div>
      <div className="js-line absolute inset-x-[10cqw] top-[66cqh]">
        <div className="h-[0.25cqh] w-full" style={{ background: `linear-gradient(90deg, transparent, ${SCARLET}, transparent)` }} />
        <div className="absolute inset-x-0 top-0 flex -translate-y-1/2 justify-between">
          {MEMORIES.map((x, i) => (
            <button
              key={x.t}
              type="button"
              data-node={i}
              onClick={(e) => {
                setSel(i)
                audio.sfx('select')
                e.currentTarget.blur()
              }}
              className="invisible flex w-[9cqw] flex-col items-center"
            >
              <span className="size-[1.4cqw] rounded-full border-2 border-[#FF6A80]" style={{ background: i === cur ? SCARLET : '#000', boxShadow: i === cur ? `0 0 1cqw ${SCARLET}` : undefined }} />
              <span className="mt-[0.8cqh] font-hud text-[0.7cqw] font-bold uppercase tracking-[0.15em] text-white/80">{x.t}</span>
              <span className="font-hud text-[0.6cqw] text-white/40">{x.y}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="js-alone invisible absolute inset-x-[20cqw] top-[24cqh] text-center">
        <p className="font-hud text-[0.85cqw] font-bold uppercase tracking-[0.4em] text-white/55">Vision · constantes vitales</p>
        <Vitals alive={false} className="mx-auto mt-[2cqh] h-[8cqh] w-[40cqw]" />
        <p className="mt-[2cqh] font-body text-[1.4cqw] font-light italic text-white/85">Wanda vuelve a un mundo en el que Vision sigue muerto.</p>
      </div>
      <div className="pointer-events-none absolute inset-x-0 top-[30cqh] text-center">
        <p className="js-end1 invisible font-display text-[3cqw] uppercase leading-tight text-white/85">El universo recuperó lo que había perdido.</p>
        <p className="js-end2 invisible mt-[3cqh] font-display text-[6cqw] uppercase leading-none" style={{ color: SCARLET, textShadow: `0 0 2.4cqw ${SCARLET}` }}>
          Wanda no.
        </p>
      </div>
      {step >= 0 && step < MEMORIES.length && <p className="pointer-events-none absolute bottom-[11cqh] right-[5cqw] font-hud text-[0.7cqw] font-bold uppercase tracking-[0.3em] text-white/40">Toca un recuerdo para volver a él</p>}
    </div>
  )
}

/* ───────────── Escena 5 · Bienvenidos a Westview ───────────── */

export const WEST_STEPS = 4

export function Noise({ className = '' }: { className?: string }) {
  return (
    <svg className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} aria-hidden>
      <filter id="c07-noise">
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="3" />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#c07-noise)" />
    </svg>
  )
}

/** Salón de comedia (dibujo base reutilizable). `era` cambia muebles y colores. */
export function Living({ wall, floor, accent, sofa = 'round', children }: { wall: string; floor: string; accent: string; sofa?: 'round' | 'square' | 'modern'; children?: ReactNode }) {
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
      <rect width="400" height="300" fill={wall} />
      <rect y="210" width="400" height="90" fill={floor} />
      <rect x="260" y="50" width="90" height="80" fill="#ffffff" opacity="0.25" stroke={accent} strokeWidth="4" />
      <line x1="305" y1="50" x2="305" y2="130" stroke={accent} strokeWidth="3" />
      {sofa === 'round' && <path d="M60 210 L60 170 Q60 150 90 150 L210 150 Q240 150 240 170 L240 210 Z" fill={accent} />}
      {sofa === 'square' && <rect x="60" y="150" width="180" height="60" fill={accent} />}
      {sofa === 'modern' && <path d="M50 210 L50 165 L250 165 L250 210 Z M50 165 L50 140 L120 140 L120 165" fill={accent} />}
      <rect x="330" y="160" width="8" height="50" fill={accent} />
      <path d="M318 140 L350 140 L342 160 L326 160 Z" fill={accent} opacity="0.8" />
      {children}
    </svg>
  )
}

/** Wanda y Vision en silueta (comedia). */
export function Couple({ color = '#1a1a1a' }: { color?: string }) {
  return (
    <g fill={color}>
      <path d="M110 210 L114 150 Q118 134 132 134 Q146 134 150 150 L154 210 Z" />
      <circle cx="132" cy="120" r="13" />
      <path d="M170 210 L174 146 Q178 128 194 128 Q210 128 214 146 L218 210 Z" />
      <circle cx="194" cy="112" r="14" />
    </g>
  )
}

/** Fondo opcional de la escena (c07.chapter.ts); con él, el negro deja de taparlo. */
const WESTVIEW_BG = 'images/acto-2/c07/fondo-westview.jpg'

export function Westview({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const color = step >= 3
  useSteps(root, step, ({ tl, q, reached, reduced, instant }) => {
    if (reached(0)) {
      tl.set(q('.js-tv'), { autoAlpha: 1 })
        .fromTo(q('.js-on'), { scaleY: 0.004, scaleX: 0 }, { scaleX: 1, duration: reduced ? 0.2 : 0.4 })
        .to(q('.js-on'), { scaleY: 1, duration: reduced ? 0.2 : 0.5, ease: 'power2.out' })
        .to(q('.js-on'), { autoAlpha: 0, duration: 0.4 })
        .fromTo(q('.js-card > *'), { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.5 })
        .add(() => !instant && audio.sfx('boot'), 0)
    }
    if (reached(1)) tl.to(q('.js-card'), { autoAlpha: 0, duration: 0.6 }).fromTo(q('.js-show'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1 }).fromTo(q('.js-laugh'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3, repeat: 1, yoyo: true, repeatDelay: 1.2 })
    if (reached(3)) {
      tl.fromTo(q('.js-static'), { autoAlpha: 0 }, { autoAlpha: reduced ? 0.4 : 0.85, duration: 0.15 })
        .to(q('.js-static'), { autoAlpha: 0, duration: 0.6, delay: 0.5 })
        .fromTo(q('.js-era'), { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.4, stagger: 0.15 }, '<')
        .add(() => !instant && audio.sfx('scan'), 0)
    }
  })
  return (
    <div ref={root} className={`relative h-full w-full overflow-hidden ${hasAsset(WESTVIEW_BG) ? '' : 'bg-black'}`}>
      <div className="js-tv invisible absolute left-1/2 top-[42%] h-[58cqh] -translate-x-1/2 -translate-y-1/2">
        <Crt mono={!color} aspect={color ? '16 / 9' : '4 / 3'} className="h-full">
          <div className="js-card absolute inset-0 grid place-content-center bg-[#2a2a2a] text-center">
            <p className="font-[family-name:Georgia] text-[1.2cqw] italic tracking-[0.4em] text-white/80">bienvenidos a</p>
            <p className="mt-[1cqh] font-[family-name:Georgia] text-[5.4cqw] italic leading-none text-white" style={{ textShadow: '0 0.3cqw 0 #000' }}>
              Westview
            </p>
            <p className="mt-[2cqh] font-hud text-[1cqw] font-bold uppercase tracking-[0.5em] text-white/75">Una vida perfecta.</p>
          </div>
          <div className="js-show invisible absolute inset-0">
            <Living wall={color ? '#E8C9A0' : '#9a9a9a'} floor={color ? '#8A5A3A' : '#5a5a5a'} accent={color ? '#C2563A' : '#3a3a3a'} sofa={color ? 'square' : 'round'}>
              <Couple color={color ? '#3a1a1a' : '#151515'} />
            </Living>
            <p className="js-laugh invisible absolute bottom-[2cqh] left-1/2 -translate-x-1/2 bg-black/70 px-[1cqw] font-[family-name:Georgia] text-[1cqw] italic text-white">[risas del público]</p>
          </div>
          <div className="js-on pointer-events-none absolute inset-0 bg-white" style={{ transformOrigin: 'center' }} />
          <div className="js-static invisible absolute inset-0 bg-[#888]">
            <Noise />
          </div>
        </Crt>
      </div>
      <div className="absolute inset-x-0 top-[73cqh] flex justify-center gap-[1cqw]">
        {['50', '60', '70', '80', '90', '2000'].map((d) => (
          <span key={d} className="js-era invisible border border-white/40 px-[0.8cqw] py-[0.3cqh] font-hud text-[0.8cqw] font-bold text-white/80">
            {d === '2000' ? '2000+' : `Años ${d}`}
          </span>
        ))}
      </div>
      <Narration
        place="bottom-center"
        color="#E8E8E8"
        step={step}
        lines={[
          { t: '', d: 'De repente, la presentación se convierte en una televisión antigua.' },
          { t: 'WandaVision', d: 'Una comedia de los años 50 con una pareja feliz: Wanda… y Vision.' },
          { t: 'Una realidad creada por Wanda', d: 'Pocas semanas después de Endgame, Wanda construye un pueblo donde vive con una versión de Vision.' },
          { t: 'Cambio de canal', d: 'Cada episodio salta a otra década de la televisión: color, formato y estilo cambian.' },
        ]}
      />
    </div>
  )
}

/* ───────────── Escena 6 · Una televisión fuera de control ───────────── */

export const TV_STEPS = 2

interface Decade {
  id: string
  label: string
  aspect: string
  filter: string
  wall: string
  floor: string
  accent: string
  sofa: 'round' | 'square' | 'modern'
  title: ReactNode
  anomaly: { x: number; y: number; label: string; d: string; draw: ReactNode }
}

const DECADES: Decade[] = [
  {
    id: '50',
    label: 'Años 50',
    aspect: '4 / 3',
    filter: 'grayscale(1) contrast(1.15)',
    wall: '#a8a8a8',
    floor: '#5a5a5a',
    accent: '#3a3a3a',
    sofa: 'round',
    title: <span className="font-[family-name:Georgia] italic">Wanda &amp; Vision</span>,
    anomaly: { x: 58, y: 58, label: 'Un invitado se atraganta', d: 'Nadie reacciona. Todos sonríen hasta que Wanda dice: «Para». Las personas no actúan con libertad.', draw: <g fill="#222"><path d="M228 210 L232 150 Q236 134 250 134 Q264 134 268 150 L272 210 Z" /><circle cx="250" cy="120" r="12" /></g> },
  },
  {
    id: '60',
    label: 'Años 60',
    aspect: '4 / 3',
    filter: 'grayscale(1)',
    wall: '#bcbcbc',
    floor: '#6a6a6a',
    accent: '#404040',
    sofa: 'round',
    title: <span className="font-regal tracking-[0.1em]">✦ WandaVision ✦</span>,
    anomaly: { x: 84, y: 80, label: 'Un helicóptero en color', d: 'En un mundo en blanco y negro aparece un helicóptero de juguete rojo y amarillo. Algo de fuera se ha colado.', draw: <g><rect x="320" y="232" width="30" height="14" rx="6" fill="#E0281E" /><path d="M312 228 L358 228" stroke="#F2C14E" strokeWidth="4" /><path d="M335 228 L335 232" stroke="#F2C14E" strokeWidth="3" /></g> },
  },
  {
    id: '70',
    label: 'Años 70',
    aspect: '4 / 3',
    filter: 'saturate(1.3) sepia(0.25)',
    wall: '#E8A85A',
    floor: '#7A4A2A',
    accent: '#B8602A',
    sofa: 'square',
    title: <span className="font-[family-name:Trebuchet_MS] font-bold" style={{ background: 'linear-gradient(90deg,#F2C14E,#E8731A,#B8261E)', WebkitBackgroundClip: 'text', color: 'transparent' }}>WandaVision</span>,
    anomaly: { x: 64, y: 52, label: 'Geraldine sabe demasiado', d: 'La vecina menciona a Ultrón y a Pietro. Nadie en Westview debería saber eso. Wanda la expulsa del pueblo.', draw: <g fill="#5a2a1a"><path d="M240 210 L244 152 Q248 136 262 136 Q276 136 280 152 L284 210 Z" /><circle cx="262" cy="120" r="13" /><text x="262" y="96" textAnchor="middle" fontSize="18" fill="#fff">?</text></g> },
  },
  {
    id: '80',
    label: 'Años 80',
    aspect: '4 / 3',
    filter: 'saturate(1.1) contrast(1.05)',
    wall: '#C9B8A0',
    floor: '#5A4A3A',
    accent: '#3A5A7A',
    sofa: 'square',
    title: <span className="font-display italic" style={{ background: 'linear-gradient(90deg,#FF5AB4,#5AD8FF)', WebkitBackgroundClip: 'text', color: 'transparent' }}>WANDAVISION</span>,
    anomaly: { x: 82, y: 62, label: 'Un anuncio extraño', d: 'Los anuncios esconden pistas de su pasado. Uno vende papel de cocina "Lagos"… como la ciudad del accidente de Civil War.', draw: <g><rect x="310" y="196" width="50" height="40" fill="#1a1a1a" stroke="#999" strokeWidth="3" /><text x="335" y="221" textAnchor="middle" fontSize="11" fill="#5AD8FF">LAGOS</text></g> },
  },
  {
    id: '90',
    label: 'Años 90',
    aspect: '4 / 3',
    filter: 'saturate(1.5)',
    wall: '#8AC8E8',
    floor: '#4A7A3A',
    accent: '#E85A2A',
    sofa: 'modern',
    title: <span className="font-[family-name:Comic_Sans_MS,cursive] font-bold"><span className="text-[#E8731A]">Wanda</span><span className="text-[#4F86FF]">Vision</span>!</span>,
    anomaly: { x: 30, y: 52, label: 'Vecinos congelados', d: 'Cuando Vision se acerca al límite del pueblo, encuentra a la gente inmóvil, como si alguien hubiera pulsado pausa.', draw: <g fill="#6a8aa0" opacity="0.8"><path d="M96 210 L100 154 Q104 140 116 140 Q128 140 132 154 L136 210 Z" /><circle cx="116" cy="126" r="12" /><rect x="108" y="96" width="5" height="16" fill="#fff" /><rect x="118" y="96" width="5" height="16" fill="#fff" /></g> },
  },
  {
    id: '2000',
    label: '2000 y después',
    aspect: '16 / 9',
    filter: 'none',
    wall: '#E8E4DC',
    floor: '#A89A88',
    accent: '#5A6A7A',
    sofa: 'modern',
    title: <span className="font-hud font-semibold tracking-[0.3em] text-white">WANDAVISION</span>,
    anomaly: { x: 76, y: 38, label: 'La casa cambia de época', d: 'Los objetos se transforman solos en versiones de décadas anteriores. La realidad de Wanda empieza a fallar.', draw: <g><rect x="292" y="70" width="40" height="30" rx="8" fill="#6a4a2a" stroke="#C9A070" strokeWidth="3" /><circle cx="304" cy="85" r="6" fill="#C9A070" /><rect x="314" y="78" width="12" height="3" fill="#C9A070" /></g> },
  },
]

export function DecadesTV({ step, active }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [di, setDi] = useState(0)
  const [found, setFound] = useState<string[]>([])
  const [open, setOpen] = useState<string | null>(null)
  const d = DECADES[di]

  const pick = (i: number) => {
    if (i === di) return
    setDi(i)
    setOpen(null)
    audio.sfx('scan')
    gsap.fromTo('.js-dstatic', { autoAlpha: 0.7 }, { autoAlpha: 0, duration: 0.45 })
  }
  useEffect(() => {
    if (!active) return
    const onKey = (e: KeyboardEvent) => {
      const n = Number.parseInt(e.key, 10)
      if (n >= 1 && n <= DECADES.length && !e.ctrlKey && !e.metaKey) {
        e.stopPropagation()
        pick(n - 1)
      }
    }
    window.addEventListener('keydown', onKey, { capture: true })
    return () => window.removeEventListener('keydown', onKey, { capture: true })
  })
  useSteps(root, step, ({ tl, q, reached }) => {
    if (reached(0)) tl.fromTo(q('.js-set'), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 1 }).fromTo(q('.js-dial > *'), { autoAlpha: 0, x: -10 }, { autoAlpha: 1, x: 0, duration: 0.4, stagger: 0.08 }, '<0.4')
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Interference />
      <Head kicker="WandaVision · canal de Westview" title="Una televisión fuera de control" />
      <div className="js-set invisible absolute left-[5cqw] top-[22cqh] h-[56cqh]">
        <Crt aspect={d.aspect} className="h-full" style={{ filter: d.filter }}>
          <Living wall={d.wall} floor={d.floor} accent={d.accent} sofa={d.sofa}>
            <Couple color={d.id === '50' || d.id === '60' ? '#151515' : '#2a1a1a'} />
          </Living>
          <div className="absolute inset-x-0 top-[3%] text-center text-[2.4cqw] leading-none text-white" style={{ textShadow: '0 0.2cqw 0.4cqw rgb(0 0 0 / 0.6)' }}>
            {d.title}
          </div>
          {d.id === '2000' && <div className="absolute bottom-[8%] left-[4%] bg-black/70 px-[0.8cqw] py-[0.3cqh] font-hud text-[0.8cqw] text-white">WANDA · madre de familia</div>}
          <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
            <g
              role="button"
              tabIndex={-1}
              className="cursor-pointer"
              onClick={() => {
                setOpen(d.id)
                if (!found.includes(d.id)) setFound((f) => [...f, d.id])
                audio.sfx('reveal')
              }}
            >
              {d.anomaly.draw}
              <circle cx={(d.anomaly.x / 100) * 400} cy={(d.anomaly.y / 100) * 300} r="34" fill="transparent" stroke={found.includes(d.id) ? AMBER : 'transparent'} strokeWidth="3" strokeDasharray="6 4" />
            </g>
          </svg>
          <div className="js-dstatic pointer-events-none absolute inset-0 bg-[#888]" style={{ opacity: 0 }}>
            <Noise />
          </div>
        </Crt>
      </div>
      <div className="js-dial absolute right-[5cqw] top-[22cqh] flex w-[26cqw] flex-col gap-[0.8cqh]">
        <p className="font-hud text-[0.75cqw] font-bold uppercase tracking-[0.35em] text-white/55">Selector de década · teclas 1–6</p>
        {DECADES.map((x, i) => (
          <button
            key={x.id}
            type="button"
            onClick={(e) => (pick(i), e.currentTarget.blur())}
            className="flex items-center gap-[0.8cqw] border px-[0.9cqw] py-[0.7cqh] text-left transition-colors"
            style={{ borderColor: i === di ? AMBER : 'rgb(255 255 255 / 0.15)', background: i === di ? 'rgb(255 180 58 / 0.1)' : 'rgb(0 0 0 / 0.5)' }}
          >
            <span className="font-hud text-[0.8cqw] font-bold text-white/45">{i + 1}</span>
            <span className="flex-1 font-display text-[1.2cqw] uppercase text-white">{x.label}</span>
            {found.includes(x.id) && <span className="font-hud text-[0.65cqw] font-bold uppercase tracking-[0.2em] text-[#FFB43A]">◆ anomalía</span>}
          </button>
        ))}
        <p className="mt-[1cqh] font-hud text-[0.8cqw] font-bold uppercase tracking-[0.3em] text-white/70">
          Anomalías: <span className="font-display text-[1.4cqw] text-[#FFB43A]">{found.length}</span> / 6
        </p>
        <div className="min-h-[14cqh] border-l-[0.25cqw] border-[#FFB43A] bg-black/60 px-[1cqw] py-[1.2cqh]">
          {open ? (
            <>
              <p className="font-display text-[1.25cqw] uppercase leading-none text-white">{DECADES.find((x) => x.id === open)!.anomaly.label}</p>
              <p className="mt-[0.8cqh] font-body text-[1cqw] leading-snug text-white/80">{DECADES.find((x) => x.id === open)!.anomaly.d}</p>
            </>
          ) : (
            <p className="font-body text-[1cqw] italic text-white/55">{step >= 1 ? 'Westview se está resquebrajando. Busca lo que no encaja en cada década (opcional).' : 'Cambia de década y busca algo que no encaje.'}</p>
          )}
        </div>
      </div>
    </div>
  )
}

/* ───────────── Escena 7 · El Hex ───────────── */

export const HEX_STEPS = 5

const CROSS = [
  { id: 'drone', out: 'Dron de S.W.O.R.D.', in: 'Helicóptero de juguete', oc: '#8FA3B8', ic: '#E0281E' },
  { id: 'agent', out: 'Agente con traje de protección', in: 'Apicultor', oc: '#C9D1DA', ic: '#F2C14E' },
  { id: 'monica', out: 'Uniforme de Monica', in: 'Ropa de comedia de los 70', oc: '#4F6A8A', ic: '#E8A85A' },
]

function HexDome({ inside }: { inside: boolean }) {
  return (
    <svg viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
      <defs>
        <pattern id="c07-hex" width="28" height="48.5" patternUnits="userSpaceOnUse" patternTransform="scale(0.8)">
          <path d="M14 0 L28 8 L28 24 L14 32 L0 24 L0 8 Z M14 32 L14 48.5" fill="none" stroke={SCARLET} strokeWidth="1.2" />
        </pattern>
        <clipPath id="c07-dome">
          <path d="M120 400 A280 260 0 0 1 680 400 Z" />
        </clipPath>
      </defs>
      <rect width="800" height="450" fill={inside ? '#9fd3ff' : '#0a0c14'} />
      <rect y="400" width="800" height="50" fill={inside ? '#5a9a4a' : '#121612'} />
      <g style={{ opacity: inside ? 0 : 1, transition: 'opacity 0.8s' }}>
        <g fill="#1e2a3a">
          <rect x="20" y="360" width="60" height="40" />
          <path d="M20 360 L50 340 L80 360 Z" />
          <rect x="700" y="370" width="70" height="30" />
        </g>
        <text x="50" y="330" textAnchor="middle" fill="#8FA3B8" fontSize="12" className="font-hud" letterSpacing="2">
          S.W.O.R.D.
        </text>
        <path d="M120 400 A280 260 0 0 1 680 400 Z" fill={`${SCARLET}22`} stroke={SCARLET} strokeWidth="3" style={{ filter: `drop-shadow(0 0 10px ${SCARLET})` }} />
        <rect width="800" height="450" fill="url(#c07-hex)" clipPath="url(#c07-dome)" opacity="0.7" />
      </g>
      <g style={{ opacity: inside ? 1 : 0.35, transition: 'opacity 0.8s' }} clipPath={inside ? undefined : 'url(#c07-dome)'}>
        {[200, 300, 420, 540].map((x, i) => (
          <g key={x}>
            <rect x={x} y={340} width="80" height="60" fill={inside ? ['#E8C9A0', '#F2E0B0', '#C9E0E8', '#E8B8B8'][i] : '#2a2a3a'} />
            <path d={`M${x - 6} 340 L${x + 40} 306 L${x + 86} 340 Z`} fill={inside ? '#8A4A3A' : '#1a1a2a'} />
            <rect x={x + 32} y={370} width="16" height="30" fill={inside ? '#6a4a2a' : '#101018'} />
          </g>
        ))}
      </g>
      {inside && <text x="400" y="60" textAnchor="middle" fill="#3a5a7a" fontSize="16" className="font-hud" letterSpacing="4">TODO ES PERFECTO EN WESTVIEW</text>}
    </svg>
  )
}

export function Hex({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [inside, setInside] = useState(false)
  const [crossed, setCrossed] = useState<string[]>([])
  const cross = (id: string) => {
    if (crossed.includes(id)) return
    audio.sfx('whoosh')
    const el = root.current?.querySelector(`[data-cross="${id}"]`)
    if (!el) return
    gsap.fromTo(el, { x: 0 }, { x: () => (root.current?.clientWidth ?? 1600) * 0.3, duration: 1.2, ease: 'power2.inOut', onComplete: () => setCrossed((c) => [...c, id]) })
  }
  useSteps(root, step, ({ tl, q, reached }) => {
    if (reached(0)) {
      tl.fromTo(q('.js-view'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.4 }).fromTo(q('.js-lab'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.8 })
      setAtmosphere({ palette: PAL.scarlet })
    }
    if (reached(4)) tl.fromTo(q('.js-note'), { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.8 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Interference color={SCARLET} />
      <Head kicker="WandaVision · Nueva Jersey" title="El Hex" color={SCARLET} />
      <div className="js-view invisible absolute left-[5cqw] top-[20cqh] h-[44cqh] w-[56cqw] overflow-hidden border border-white/15">
        <HexDome inside={inside} />
        <div className="absolute right-[1cqw] top-[1.4cqh] flex overflow-hidden border border-white/30">
          {[
            { v: false, l: 'Mundo exterior' },
            { v: true, l: 'Interior del Hex' },
          ].map((b) => (
            <button
              key={b.l}
              type="button"
              onClick={(e) => {
                setInside(b.v)
                audio.sfx('select')
                e.currentTarget.blur()
              }}
              className="px-[0.9cqw] py-[0.5cqh] font-hud text-[0.75cqw] font-bold uppercase tracking-[0.2em]"
              style={{ background: inside === b.v ? SCARLET : 'rgb(0 0 0 / 0.6)', color: '#fff' }}
            >
              {b.l}
            </button>
          ))}
        </div>
      </div>
      <div className="js-lab invisible absolute left-[5cqw] top-[66cqh] h-[20cqh] w-[56cqw] border border-white/10 bg-black/60">
        <p className="absolute left-[1cqw] top-[1cqh] font-hud text-[0.7cqw] font-bold uppercase tracking-[0.3em] text-white/55">Cruzar la barrera · toca un objeto</p>
        <div className="absolute inset-y-[3cqh] left-1/2 w-[1.6cqw] -translate-x-1/2" style={{ background: `repeating-linear-gradient(0deg, ${SCARLET}aa 0 6px, transparent 6px 12px)`, boxShadow: `0 0 1.4cqw ${SCARLET}` }} />
        <span className="absolute right-[1cqw] top-[1cqh] font-hud text-[0.7cqw] font-bold uppercase tracking-[0.3em] text-[#FF8A9A]">Dentro: la época de Wanda</span>
        <div className="absolute left-[1cqw] top-[5cqh] flex flex-col gap-[0.7cqh]">
          {CROSS.map((c) => {
            const done = crossed.includes(c.id)
            return (
              <button
                key={c.id}
                type="button"
                data-cross={c.id}
                onClick={(e) => (cross(c.id), e.currentTarget.blur())}
                className="flex w-[17cqw] items-center gap-[0.6cqw] border px-[0.6cqw] py-[0.4cqh] text-left"
                style={{ borderColor: done ? c.ic : c.oc, background: 'rgb(0 0 0 / 0.6)' }}
              >
                <span className="size-[0.9cqw] rounded-full" style={{ background: done ? c.ic : c.oc }} />
                <span className="font-body text-[0.95cqw] text-white/90">{done ? c.in : c.out}</span>
              </button>
            )
          })}
        </div>
      </div>
      <p className="js-note invisible absolute right-[5cqw] top-[72cqh] w-[30cqw] border border-[#FFB43A]/50 bg-black/70 px-[1cqw] py-[1cqh] font-body text-[1cqw] leading-snug text-white/85">
        <Tag kind="canon" /> <br />
        Westview no es un universo paralelo: es una parte del universo principal alterada por la magia de Wanda.
      </p>
      <Narration
        place="right"
        color={SCARLET}
        step={step}
        lines={[
          { k: 'Desde fuera', t: 'Una barrera', d: 'Una cúpula de energía rodea el pueblo de Westview. Es el Hex.' },
          { k: 'Dentro', t: 'La realidad de Wanda', d: 'Dentro, Wanda cambia la realidad: los vecinos viven con otras identidades, controlados por ella.' },
          { k: 'Vision', t: 'Algo no encaja', d: 'Vision empieza a notar que los vecinos tienen miedo, que nadie puede salir… y que él no recuerda su pasado.' },
          { k: 'S.W.O.R.D.', t: 'Investigación', d: 'Fuera, la agencia S.W.O.R.D., con Monica Rambeau, Jimmy Woo y Darcy Lewis, intenta entender qué ocurre.' },
          { k: 'Importante', t: 'No es otro universo', d: 'Lo que entra cambia para encajar en la época de Wanda.' },
        ]}
      />
    </div>
  )
}
