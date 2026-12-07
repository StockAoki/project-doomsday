import { useRef, useState } from 'react'
import { audio } from '../../../engine/audio'
import { useStore } from '../../../lib/createStore'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { AssetOr } from '../../acto-1/c03/GemIcon'
import { VideoSlot } from '../../acto-1/c06/kit06'
import { Poster } from '../../acto-2/c11/kit11'
import { CompareBoard } from '../../shared/heroes/CompareBoard'
import { Source, TvaStamp } from '../../shared/tva/TvaKit'
import { HULK_COMPARE, HULK_ROWS, METAL_COMPARE, METAL_ROWS } from './content12'
import { ADAM, addTo12, btn12, c12, CAP_RED, CAST, GAMMA, INTEL, MEDIA, PAL12, type Person, POSTERS, RED_HULK, sfx12, VIBRANIUM } from './data12'
import { BOARD_CARDS, BOARD_LINKS } from './board12'
import { Caveat, Face, Fact, Head12, Panel } from './kit12'
import { useBeats } from './useBeats'

/* ═══════════════════════════════════════════════════════════════
   Escenas 18–21 del Capítulo 12 · Captain America: Brave New World.
   Interfaz de inteligencia (verde azulado militar), la Isla
   Celestial y el adamantium, el tablero de la conspiración de
   Samuel Sterns y la transformación de Ross en Red Hulk.
   ═══════════════════════════════════════════════════════════════ */

/* ───────────── Escena 18 · Brave New World ───────────── */

export const BNW_STEPS = 4

const NODES: { id: string; p: Person; x: number; y: number; role: string; file: string; step: number }[] = [
  { id: 'ross', p: CAST.ross, x: 50, y: 18, role: 'Presidente de Estados Unidos', file: 'Antiguo general. En The Incredible Hulk (2008) persiguió a Bruce Banner para convertirlo en un arma. Ahora es presidente.', step: 0 },
  { id: 'sam', p: CAST.sam, x: 22, y: 52, role: 'Capitán América', file: 'Sam Wilson ya es el Capitán América. Trabaja con el gobierno, aunque desconfía del pasado de Ross.', step: 0 },
  { id: 'joaquin', p: CAST.joaquin, x: 8, y: 84, role: 'Falcon', file: 'Joaquin Torres, el nuevo Falcon, compañero de Sam.', step: 0 },
  { id: 'isaiah', p: CAST.isaiah, x: 40, y: 84, role: 'Supersoldado olvidado', file: 'Isaiah Bradley (Capítulo 07) fue un supersoldado encarcelado durante décadas. Acude a un acto en la Casa Blanca.', step: 0 },
  { id: 'sterns', p: CAST.sterns, x: 80, y: 52, role: 'Científico · paradero clasificado', file: 'Samuel Sterns. En The Incredible Hulk (2008) intentó ayudar a Bruce y quedó expuesto a su sangre. Desde entonces, su historia está ligada a Ross.', step: 1 },
  { id: 'bruce', p: CAST.bruce, x: 80, y: 86, role: 'Archivo 2008', file: 'Bruce Banner: el origen de la relación entre Ross y Sterns.', step: 1 },
]

const EDGES: [string, string, number, string][] = [
  ['ross', 'sam', 0, 'Colaboración'],
  ['sam', 'joaquin', 0, 'Compañeros'],
  ['sam', 'isaiah', 0, 'Amistad'],
  ['ross', 'bruce', 1, 'Lo persiguió (2008)'],
  ['sterns', 'bruce', 1, 'Expuesto a su sangre (2008)'],
  ['ross', 'sterns', 1, 'Vínculo clasificado'],
]

export function BraveNewWorld({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [sel, setSel] = useState('ross')
  useBeats(root, step, ({ tl, reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL12.intel, mode: 'electric', intensity: 0.25 })
    if (reached(1)) tl.add(() => audio.sfx('scan'), 0)
  })
  const node = NODES.find((n) => n.id === sel)!
  const pos = (id: string) => NODES.find((n) => n.id === id)!
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <div className="pointer-events-none absolute inset-0" style={{ backgroundImage: `linear-gradient(${INTEL}10 1px, transparent 1px), linear-gradient(90deg, ${INTEL}10 1px, transparent 1px)`, backgroundSize: '2.5cqw 2.5cqw' }} />
      <Head12 kicker="Escena 18 · Captain America: Brave New World (2025)" title="Un nuevo mundo" color={INTEL} />
      <div className="js-s0 invisible absolute left-[4cqw] top-[18cqh] h-[66cqh] w-[56cqw]">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
          {EDGES.map(([a, b, s]) => (
            <line key={a + b} className={`js-s${s} invisible`} x1={pos(a).x} y1={pos(a).y} x2={pos(b).x} y2={pos(b).y} stroke={s === 1 ? GAMMA : INTEL} strokeWidth="0.3" strokeDasharray={s === 1 ? '1.2 0.8' : undefined} vectorEffect="non-scaling-stroke" />
          ))}
        </svg>
        {EDGES.map(([a, b, s, l]) => (
          <span key={`${a}${b}l`} className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${(pos(a).x + pos(b).x) / 2}%`, top: `${(pos(a).y + pos(b).y) / 2}%` }}>
            <span className={`js-s${s} invisible block whitespace-nowrap bg-black/70 px-[0.3cqw] font-mono text-[0.55cqw] uppercase tracking-[0.12em]`} style={{ color: s === 1 ? GAMMA : INTEL }}>
              {l}
            </span>
          </span>
        ))}
        {NODES.map((n) => (
          <button key={n.id} type="button" onClick={(e) => (setSel(n.id), audio.sfx('scan'), e.currentTarget.blur())} className="absolute w-[9cqw] -translate-x-1/2 -translate-y-1/2 text-left" style={{ left: `${n.x}%`, top: `${n.y}%` }}>
            <div className={`js-s${n.step} invisible`}>
              <Face p={n.p} className="h-[13cqh] w-full" label={false} style={{ outline: sel === n.id ? `0.2cqw solid ${INTEL}` : undefined }} />
              <p className="mt-[0.3cqh] truncate font-hud text-[0.7cqw] font-bold uppercase tracking-[0.08em] text-white">{n.p.name.split(' / ')[0]}</p>
            </div>
          </button>
        ))}
      </div>
      <div className="absolute right-[4cqw] top-[18cqh] w-[33cqw]">
        <Panel className="js-s0 invisible px-[1.4cqw] py-[1.6cqh]" color={INTEL}>
          <div key={sel}>
            <p className="font-mono text-[0.62cqw] uppercase tracking-[0.3em]" style={{ color: INTEL }}>
              Expediente gubernamental · {node.role}
            </p>
            <p className="mt-[0.6cqh] font-display text-[2cqw] uppercase leading-none text-white">{node.p.name}</p>
            <p className="mt-[1.2cqh] font-body text-[1.05cqw] leading-snug text-white/85">{node.file}</p>
            <Source kind="film" className="mt-[1.2cqh]" />
          </div>
        </Panel>
        <div className="js-s2 invisible mt-[2cqh]">
          <Panel className="px-[1.4cqw] py-[1.6cqh]" color={CAP_RED}>
            <p className="font-mono text-[0.62cqw] uppercase tracking-[0.3em] text-[#FF9A9A]">Propuesta presidencial</p>
            <p className="mt-[0.6cqh] font-display text-[1.7cqw] uppercase leading-none text-white">Reconstruir a los Avengers</p>
            <p className="mt-[1cqh] font-body text-[1.02cqw] leading-snug text-white/85">Ross le pide a Sam que vuelva a formar a los Avengers. Sam tiene que decidir si confía en el hombre que durante años persiguió a los héroes.</p>
          </Panel>
        </div>
        <Poster src={POSTERS.bnw} title="Brave New World" year="2025" color={CAP_RED} className="js-s3 invisible mt-[2cqh] h-[14cqh] w-[7cqw]" />
        <p className="js-s3 invisible mt-[1cqh] font-body text-[0.9cqw] text-white/55">Toca cada expediente de la red para consultarlo.</p>
      </div>
    </div>
  )
}

/* ───────────── Escena 19 · El adamantium ───────────── */

export const ADAM_STEPS = 4

function CelestialIsland() {
  return (
    <svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
      <defs>
        <linearGradient id="c12-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#04070F" />
          <stop offset="1" stopColor="#1A3050" />
        </linearGradient>
        <linearGradient id="c12-sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0E2A4A" />
          <stop offset="1" stopColor="#020812" />
        </linearGradient>
        <linearGradient id="c12-stone" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#B8C0C8" />
          <stop offset="1" stopColor="#5A6470" />
        </linearGradient>
      </defs>
      <rect width="400" height="124" fill="url(#c12-sky)" />
      <rect y="120" width="400" height="80" fill="url(#c12-sea)" />
      <path d="M110 124 Q120 70 150 54 Q178 42 196 70 Q206 92 204 124 Z" fill="url(#c12-stone)" />
      <path d="M150 74 h10 v8 h-10 Z M174 74 h10 v8 h-10 Z" fill="#2A3038" />
      <g fill="url(#c12-stone)">
        <path d="M250 124 L256 62 L266 62 L268 124 Z" />
        <path d="M272 124 L278 50 L288 50 L290 124 Z" />
        <path d="M294 124 L300 58 L310 58 L312 124 Z" />
        <path d="M316 124 L320 76 L330 76 L332 124 Z" />
        <path d="M236 124 L230 96 L244 92 L250 124 Z" />
      </g>
      {Array.from({ length: 8 }, (_, k) => (
        <path key={k} d={`M${k * 52} ${128 + (k % 2) * 6} q12 -4 24 0 t24 0`} stroke="#4A7AAA" strokeOpacity="0.5" fill="none" />
      ))}
    </svg>
  )
}

export function Adamantium({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ tl, q, reached }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL12.ocean, mode: 'electric', intensity: 0.22 })
      tl.fromTo(q('.js-island'), { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 2 }, 0)
    }
    if (reached(3)) tl.to(q('.js-island, .js-ctx'), { autoAlpha: 0, duration: 0.6 }, 0)
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Head12 kicker="Escena 19 · Un nuevo material" title="El adamantium" color={ADAM} />
      <div className="js-island invisible absolute left-[4cqw] top-[20cqh] h-[42cqh] w-[54cqw] overflow-hidden border border-white/10">
        <AssetOr src={MEDIA.celestial} alt="La Isla Celestial" className="absolute inset-0 h-full w-full object-cover" fallback={<CelestialIsland />} />
        <p className="absolute bottom-[1cqh] left-[1cqw] font-mono text-[0.6cqw] uppercase tracking-[0.2em] text-white/60">La Isla Celestial · ilustración</p>
      </div>
      <div className="js-ctx absolute left-[4cqw] top-[64cqh] w-[54cqw]">
        <p className="js-s1 invisible font-hud text-[0.8cqw] font-bold uppercase tracking-[0.3em] text-white/55">Solo el contexto necesario · Eternals (2021)</p>
        <div className="mt-[1cqh] grid grid-cols-3 gap-[1cqw]">
          <Fact className="js-s1 invisible" t="Tiamut" d="Un Celestial estaba emergiendo desde el interior de la Tierra." color={ADAM} src={null} />
          <Fact className="js-s1 invisible" t="Los Eternos lo impiden" d="Detienen su nacimiento antes de que se complete." color={ADAM} src={null} />
          <Fact className="js-s1 invisible" t="Sus restos" d="Quedan parcialmente expuestos en el océano." color={ADAM} src={null} />
        </div>
      </div>
      <div className="js-ctx absolute right-[4cqw] top-[20cqh] w-[34cqw]">
        <Panel className="js-s2 invisible px-[1.4cqw] py-[1.6cqh]" color={ADAM}>
          <p className="font-mono text-[0.62cqw] uppercase tracking-[0.3em] text-white/60">Brave New World</p>
          <p className="mt-[0.6cqh] font-display text-[1.9cqw] uppercase leading-none text-white">Un descubrimiento en la isla</p>
          <p className="mt-[1.2cqh] font-body text-[1.05cqw] leading-snug text-white/85">En los restos de Tiamut, conocidos como la Isla Celestial, se descubre adamantium. El hallazgo convierte la isla en objeto de disputa entre varios países.</p>
          <Source kind="film" className="mt-[1.2cqh]" />
        </Panel>
      </div>
      <div className="js-s3 invisible absolute inset-x-[4cqw] top-[18cqh] grid grid-cols-[1fr_26cqw] gap-[2cqw]">
        <CompareBoard items={METAL_COMPARE} rows={METAL_ROWS} cols={2} accent={VIBRANIUM} className="h-[52cqh]" />
        <div className="space-y-[1.6cqh]">
          <Panel className="px-[1.2cqw] py-[1.4cqh]" color={ADAM}>
            <p className="font-hud text-[0.8cqw] font-bold uppercase tracking-[0.25em] text-white/80">Recuerda · Wolverine</p>
            <p className="mt-[0.8cqh] font-body text-[0.95cqw] leading-snug text-white/80">En las películas de los X-Men (otra continuidad, Capítulo 11), el esqueleto y las garras de Wolverine están recubiertos de adamantium.</p>
          </Panel>
          <Caveat color={ADAM}>No afirmamos que el adamantium de Tierra-616 tenga el mismo origen que el de todas las variantes de Wolverine.</Caveat>
        </div>
      </div>
    </div>
  )
}

/* ───────────── Escena 20 · La conspiración de Samuel Sterns ───────────── */

export const STERNS_STEPS = 3

export function SternsConspiracy({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const { links } = useStore(c12)
  const [first, setFirst] = useState<string | null>(null)
  const [miss, setMiss] = useState(0)
  useBeats(root, step, ({ tl, q, reached }) => {
    if (reached(1)) tl.to(q('.js-profile'), { autoAlpha: 0, duration: 0.5 }, 0)
  })
  const linkOf = (a: string, b: string) => BOARD_LINKS.find((l) => (l.a === a && l.b === b) || (l.a === b && l.b === a))
  const tap = (id: string) => {
    if (!first) {
      setFirst(id)
      audio.sfx('select')
      return
    }
    if (first === id) {
      setFirst(null)
      return
    }
    const l = linkOf(first, id)
    setFirst(null)
    if (l && !links.includes(l.id)) {
      addTo12('links', l.id)
      audio.sfx('correct')
    } else if (!l) {
      setMiss((m) => m + 1)
      audio.sfx('wrong')
    }
  }
  const revealAll = () => {
    BOARD_LINKS.forEach((l) => addTo12('links', l.id))
    audio.sfx('reveal')
  }
  const card = (id: string) => BOARD_CARDS.find((c) => c.id === id)!
  const last = BOARD_LINKS.filter((l) => links.includes(l.id)).at(-1)
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Head12 kicker="Escena 20 · Samuel Sterns" title="La conspiración de The Leader" color={GAMMA} />
      <div className="js-profile absolute inset-x-[5cqw] top-[24cqh] flex gap-[3cqw]">
        <Face p={CAST.sterns} className="js-s0 invisible h-[50cqh] w-[20cqw] shrink-0" />
        <div className="flex-1 space-y-[1.6cqh]">
          <Fact className="js-s0 invisible" t="La sangre de Bruce Banner" d="En The Incredible Hulk (2008), Sterns queda expuesto a la sangre de Bruce. Años después, su inteligencia ha crecido de forma extraordinaria." color={GAMMA} />
          <Fact className="js-s0 invisible" t="Prisionero de Ross" d="Ross lo mantuvo confinado durante años y lo obligó a trabajar para él, incluidos los tratamientos médicos del propio Ross." color={INTEL} />
          <Fact className="js-s0 invisible" t="Un plan de manipulación" d="Sterns prepara su venganza: manipular a otras personas y los acontecimientos para destruir a Ross." color={RED_HULK} />
        </div>
      </div>
      <div className="js-s1 invisible absolute left-[4cqw] top-[17cqh] h-[68cqh] w-[60cqw] border border-[#7a5a3a]/50" style={{ background: 'radial-gradient(circle at 50% 40%, #2a1e14, #0e0a06 80%)' }}>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
          {BOARD_LINKS.filter((l) => links.includes(l.id)).map((l) => (
            <line key={l.id} x1={card(l.a).x} y1={card(l.a).y} x2={card(l.b).x} y2={card(l.b).y} stroke="#E8323A" strokeWidth="0.35" vectorEffect="non-scaling-stroke" style={{ strokeWidth: 2 }} />
          ))}
        </svg>
        {BOARD_CARDS.map((c) => (
          <button key={c.id} type="button" onClick={(e) => (tap(c.id), e.currentTarget.blur())} className="absolute w-[12cqw] px-[0.6cqw] py-[0.8cqh] text-left shadow-[0_0.6cqw_1cqw_rgb(0_0_0/0.6)] transition-[filter] hover:brightness-110" style={{ left: `${c.x}%`, top: `${c.y}%`, background: first === c.id ? '#FFF2C0' : '#E8DCC0', transform: `translate(-50%, -50%) rotate(${c.tilt}deg)`, outline: first === c.id ? '0.2cqw solid #E8323A' : undefined }}>
            <span className="absolute left-1/2 top-[-0.6cqh] size-[1cqw] -translate-x-1/2 rounded-full bg-[#C8323A] shadow" />
            <p className="font-hud text-[0.78cqw] font-bold uppercase leading-tight tracking-[0.04em] text-[#2a1a0c]">{c.t}</p>
            <p className="mt-[0.3cqh] font-body text-[0.68cqw] leading-tight text-[#4a3a2a]">{c.d}</p>
          </button>
        ))}
      </div>
      <div className="js-s1 invisible absolute right-[4cqw] top-[17cqh] w-[28cqw]">
        <p className="font-hud text-[0.8cqw] font-bold uppercase tracking-[0.25em] text-[#FF9A9A]">Tablero de investigación</p>
        <p className="mt-[0.6cqh] font-body text-[0.95cqw] leading-snug text-white/75">Toca dos pistas para comprobar si están conectadas.</p>
        <p className="mt-[1.2cqh] font-display text-[1.8cqw] leading-none text-white">
          {links.length}/{BOARD_LINKS.length} <span className="font-hud text-[0.8cqw] uppercase tracking-[0.2em] text-white/50">conexiones</span>
        </p>
        <Panel className="mt-[1.4cqh] min-h-[16cqh] px-[1.2cqw] py-[1.2cqh]" color="#E8323A">
          {last ? (
            <div key={last.id}>
              <p className="font-mono text-[0.6cqw] uppercase tracking-[0.2em] text-[#FF9A9A]">Conexión descubierta</p>
              <p className="mt-[0.6cqh] font-body text-[1cqw] leading-snug text-white/90">{last.why}</p>
            </div>
          ) : (
            <p className="font-body text-[0.95cqw] text-white/55">{miss ? 'Esas dos pistas no están conectadas directamente. Prueba otra pareja.' : 'Aún no hay conexiones.'}</p>
          )}
        </Panel>
        <button type="button" onClick={(e) => (revealAll(), e.currentTarget.blur())} className={`${btn12} mt-[1.4cqh]`} style={{ borderColor: 'rgb(255 255 255 / 0.3)' }}>
          Revelar todo
        </button>
        {links.length >= BOARD_LINKS.length && (
          <div className="mt-[1.6cqh]">
            <TvaStamp color="#E8323A" rotate={-6}>
              Conspiración descubierta
            </TvaStamp>
          </div>
        )}
      </div>
      <Panel className="js-s2 invisible absolute bottom-[11cqh] right-[4cqw] w-[28cqw] px-[1.2cqw] py-[1.2cqh]" color={CAP_RED}>
        <p className="font-body text-[1cqw] leading-snug text-white/90">
          <b className="font-hud uppercase tracking-[0.1em] text-white">Sam</b> sigue las pistas para descubrir la verdad y limpiar el nombre de Isaiah, que actuó sin saberlo.
        </p>
      </Panel>
    </div>
  )
}

/* ───────────── Escena 21 · Red Hulk ───────────── */

export const RED_STEPS = 5

export function RedHulk({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(1)) {
      tl.to(q('.js-cause'), { autoAlpha: 0, duration: 0.4 }, 0)
        .add(() => {
          deferAtmosphere({ palette: PAL12.red, mode: 'embers', intensity: 0.45, energy: 0.6 })
          sfx12('roar')
        }, 0.3)
        .fromTo(q('.js-flash'), { autoAlpha: 0 }, { autoAlpha: 0.9, duration: 0.12, repeat: reduced ? 0 : 5, yoyo: true }, 0.3)
        .fromTo(q('.js-man'), { autoAlpha: 1, scale: 1 }, { autoAlpha: 0, scale: 1.3, duration: 0.8 }, 0.6)
        .fromTo(q('.js-giant'), { autoAlpha: 0, scale: 0.5, filter: 'blur(14px)' }, { autoAlpha: 1, scale: 1, filter: 'blur(0px)', duration: reduced ? 0.3 : 1.2, ease: 'back.out(1.4)' }, 0.9)
        .fromTo(q('.js-shake'), { x: 0 }, { x: reduced ? 0 : 8, duration: 0.05, repeat: reduced ? 0 : 15, yoyo: true }, 0.9)
        .fromTo(q('.js-redtitle'), { autoAlpha: 0, letterSpacing: '0.6em' }, { autoAlpha: 1, letterSpacing: '0.1em', duration: 1 }, 1.6)
    }
    if (reached(2)) tl.to(q('.js-transform'), { autoAlpha: 0, duration: 0.5 }, 0).add(() => deferAtmosphere({ palette: PAL12.red, mode: 'embers', intensity: 0.3, energy: 0 }), 0)
    if (reached(3)) tl.to(q('.js-cmp'), { autoAlpha: 0, duration: 0.5 }, 0)
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Head12 kicker="Escena 21 · Thaddeus Ross" title="Red Hulk" color={RED_HULK} />
      <div className="js-cause absolute inset-x-[5cqw] top-[24cqh] flex gap-[3cqw]">
        <Face p={CAST.ross} className="js-s0 invisible h-[50cqh] w-[20cqw] shrink-0" />
        <div className="flex-1 space-y-[2cqh]">
          <Fact className="js-s0 invisible" t="Una condición médica" d="Ross tiene problemas de corazón." color={INTEL} />
          <Fact className="js-s0 invisible" t="Los tratamientos de Sterns" d="Durante años toma los tratamientos que le prepara Samuel Sterns, su prisionero." color={GAMMA} />
          <Fact className="js-s0 invisible" t="Radiación gamma" d="Esos tratamientos estaban relacionados con la radiación gamma. En un momento de máximo estrés, su cuerpo se transforma." color={RED_HULK} />
        </div>
      </div>
      <div className="js-transform js-shake absolute inset-0">
        <div className="js-flash invisible pointer-events-none absolute inset-0" style={{ background: `radial-gradient(circle at 50% 55%, ${RED_HULK}cc, #3a0000 60%, transparent)` }} />
        <svg viewBox="0 0 200 200" className="js-man invisible absolute inset-x-0 top-[30cqh] mx-auto h-[40cqh] w-[40cqh]" aria-hidden>
          <circle cx="100" cy="40" r="16" fill="#C8D2E0" />
          <path d="M72 62 Q100 54 128 62 L134 140 L118 142 L114 196 L86 196 L82 142 L66 140 Z" fill="#C8D2E0" />
        </svg>
        <svg viewBox="0 0 200 200" className="js-giant invisible absolute inset-x-0 top-[16cqh] mx-auto h-[66cqh] w-[66cqh]" aria-hidden style={{ filter: `drop-shadow(0 0 2cqw ${RED_HULK})` }}>
          <circle cx="100" cy="34" r="20" fill={RED_HULK} />
          <path d="M40 66 Q100 44 160 66 L178 132 L156 138 L150 108 L140 196 L110 196 L100 140 L90 196 L60 196 L50 108 L44 138 L22 132 Z" fill={RED_HULK} />
          <path d="M70 70 Q100 60 130 70" stroke="#ffb0a0" strokeOpacity="0.5" strokeWidth="3" fill="none" />
        </svg>
        <p className="js-redtitle invisible absolute inset-x-0 top-[82cqh] text-center font-display text-[3.2cqw] uppercase text-white" style={{ textShadow: `0 0 2cqw ${RED_HULK}` }}>
          El presidente se convierte en Red Hulk
        </p>
      </div>
      <div className="js-cmp js-s2 invisible absolute inset-x-[5cqw] top-[20cqh] h-[58cqh]">
        <CompareBoard items={HULK_COMPARE} rows={HULK_ROWS} cols={2} accent={RED_HULK} className="h-full" />
        <p className="mt-[1cqh] font-mono text-[0.62cqw] uppercase tracking-[0.15em] text-white/45">Solo lo mostrado en sus producciones · las películas no establecen cuál de los dos es más fuerte</p>
      </div>
      <div className="js-s3 invisible absolute inset-x-[5cqw] top-[22cqh] grid grid-cols-[1fr_1fr] gap-[3cqw]">
        <div className="space-y-[2cqh]">
          <p className="font-display text-[2.6cqw] uppercase leading-none text-white">No solo con fuerza</p>
          <Fact t="Sam resiste" d="Sam no puede igualar la fuerza de Red Hulk, pero no se rinde." color={CAP_RED} />
          <Fact t="Habla con Ross" d="En lugar de intentar vencerlo a golpes, apela a su humanidad: le recuerda quién es y su relación con su hija, Betty." color={ADAM} />
          <Fact t="Ross vuelve en sí" d="El hombre recupera el control y vuelve a su forma humana." color={INTEL} />
        </div>
        <div className="flex flex-col items-center gap-[2cqh]">
          <div className="flex gap-[1.4cqw]">
            <Face p={CAST.sam} className="h-[28cqh] w-[12cqw]" />
            <Face p={CAST.betty} className="h-[28cqh] w-[12cqw]" />
          </div>
          <p className="js-s4 invisible text-center font-regal text-[1.8cqw] italic leading-snug text-white">A veces, el mayor poder de un héroe es llegar al corazón de su enemigo.</p>
          <p className="js-s4 invisible font-mono text-[0.58cqw] uppercase tracking-[0.15em] text-white/40">Frase original de la presentación</p>
        </div>
      </div>
      <VideoSlot src={MEDIA.redHulkVideo} label="Ver la escena" />
    </div>
  )
}
