import { gsap } from 'gsap'
import { useRef, useState } from 'react'
import { setAtmosphere } from '../../../engine/atmosphere'
import { audio } from '../../../engine/audio'
import type { SceneComponentProps } from '../../../types/presentation'
import { Dossier, Frame, type Fact } from '../../acto-1/c04/kit04'
import { Narration } from '../../acto-1/c06/kit06'
import { useSteps } from '../../acto-1/c06/useSteps'
import { PEOPLE, saveRef } from './data07'
import { Face, Head, Interference } from './kit07'
import { CAP, PAL } from './theme07'

/* ═══════════════════════════════════════════════════════════════
   Escenas 15–18 del Capítulo 07: el legado del escudo
   (The Falcon and the Winter Soldier).
   ═══════════════════════════════════════════════════════════════ */

/** Escudo del Capitán América. `variant` = 'agent' para el de U.S. Agent. */
export function ShieldArt({ className = '', variant = 'cap', dim = false }: { className?: string; variant?: 'cap' | 'agent'; dim?: boolean }) {
  const agent = variant === 'agent'
  return (
    <svg viewBox="0 0 200 200" className={className} style={{ filter: dim ? 'grayscale(0.8) brightness(0.6)' : undefined }} aria-hidden>
      <circle cx="100" cy="100" r="96" fill={agent ? '#1a1a1a' : CAP.red} />
      <circle cx="100" cy="100" r="76" fill={agent ? CAP.white : CAP.white} />
      <circle cx="100" cy="100" r="58" fill={agent ? '#1a1a1a' : CAP.red} />
      <circle cx="100" cy="100" r="40" fill={agent ? CAP.red : CAP.blue} />
      <path d="M100 64 L109 90 L136 90 L114 106 L122 132 L100 116 L78 132 L86 106 L64 90 L91 90 Z" fill={CAP.white} />
      <circle cx="100" cy="100" r="96" fill="none" stroke="#ffffff22" strokeWidth="2" />
    </svg>
  )
}

/* ───────────── Escena 15 · El legado del Capitán América ───────────── */

export const CAPL_STEPS = 5

const HOLDERS = [
  { id: 'steve', when: '1943 – 2023', d: 'El primer Capitán América. Al final de Endgame, ya anciano, entrega el escudo a Sam.' },
  { id: 'sam', when: '2023 – 2024', d: 'Lo recibe… pero no se siente con derecho a llevarlo. Lo dona a un museo, el Smithsonian.' },
  { id: 'walker', when: '2024', d: 'El gobierno saca el escudo del museo y presenta a John Walker como nuevo Capitán América.' },
]

export function CapLegacy({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [sel, setSel] = useState(0)
  useSteps(root, step, ({ tl, q, reached, reduced, instant }) => {
    if (reached(0)) {
      setAtmosphere({ palette: PAL.cap })
      tl.fromTo(q('.js-give'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.2 }).fromTo(q('.js-gshield'), { x: -120 }, { x: 0, duration: reduced ? 0.3 : 1.6, ease: 'power2.inOut' })
    }
    if (reached(1)) tl.to(q('.js-give'), { autoAlpha: 0, duration: 0.6 }).fromTo(q('.js-museum'), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 1 })
    if (reached(2)) tl.fromTo(q('.js-doubt'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1 })
    if (reached(3)) {
      tl.to(q('.js-museum, .js-doubt'), { autoAlpha: 0, duration: 0.6 })
        .fromTo(q('.js-tl'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6 })
        .fromTo(q('.js-tl-line'), { scaleX: 0 }, { scaleX: 1, duration: reduced ? 0.3 : 1.4, transformOrigin: 'left center' })
        .fromTo(q('.js-holder'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.35 }, '<0.2')
        .fromTo(q('.js-token'), { left: '10%' }, { left: '90%', duration: reduced ? 0.3 : 2.4, ease: 'power1.inOut' }, '<')
    }
    if (reached(4)) {
      tl.add(() => {
        setSel(2)
        if (!instant) audio.sfx('alarm')
      }).fromTo(q('.js-news'), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.8 })
    }
  })
  const h = HOLDERS[sel]
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Interference color={CAP.blue} />
      <Head kicker="The Falcon and the Winter Soldier · 2024" title="El legado del escudo" color="#8FB0FF" />
      <div className="js-give invisible absolute inset-x-[16cqw] top-[22cqh] h-[46cqh]">
        <svg viewBox="0 0 800 400" className="absolute inset-0 h-full w-full" aria-hidden>
          <rect y="320" width="800" height="80" fill="#14201a" />
          <path d="M0 300 L800 290" stroke="#2a4a5a" strokeWidth="30" opacity="0.4" />
          <rect x="140" y="240" width="160" height="14" fill="#5a4a3a" />
          <g fill="#0c100e">
            <path d="M200 240 L204 150 Q210 128 228 128 Q246 128 250 150 L254 240 Z" />
            <circle cx="228" cy="108" r="17" fill="#cfcfcf" opacity="0.5" />
          </g>
          <g fill="#0c1018">
            <path d="M520 320 L526 170 Q534 140 560 140 Q586 140 594 170 L600 320 Z" />
            <circle cx="560" cy="116" r="20" />
          </g>
        </svg>
        <div className="js-gshield absolute left-[52%] top-[40%] w-[10cqw]">
          <ShieldArt className="w-full" />
        </div>
        <p className="absolute inset-x-0 -bottom-[4cqh] text-center font-body text-[1.2cqw] text-white/80">Endgame: Steve, ya anciano, le entrega el escudo a Sam Wilson.</p>
      </div>
      <div className="js-museum invisible absolute left-[10cqw] top-[22cqh] w-[34cqw]">
        <div className="relative mx-auto aspect-square w-[22cqw] border-2 border-white/25 bg-gradient-to-b from-white/10 to-transparent p-[3cqw]">
          <ShieldArt className="w-full" />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgb(255 255 255 / 0.18), transparent 40%)' }} />
        </div>
        <p className="mt-[1.4cqh] text-center font-hud text-[0.8cqw] font-bold uppercase tracking-[0.35em] text-white/70">Smithsonian · exposición del Capitán América</p>
      </div>
      <div className="js-doubt invisible absolute right-[8cqw] top-[26cqh] w-[36cqw] border-l-[0.25cqw] bg-black/60 px-[1.4cqw] py-[2cqh]" style={{ borderColor: CAP.blue }}>
        <p className="font-hud text-[0.8cqw] font-bold uppercase tracking-[0.35em] text-[#8FB0FF]">Las dudas de Sam</p>
        <p className="mt-[1cqh] font-body text-[1.25cqw] leading-snug text-white/85">Siente que el escudo pertenece a Steve. Sin él, cree que el símbolo no significa lo mismo. Bucky no entiende por qué lo ha dejado.</p>
      </div>
      <div className="js-tl invisible absolute inset-x-[8cqw] top-[26cqh]">
        <div className="relative h-[16cqh]">
          <div className="js-tl-line absolute inset-x-[10%] top-1/2 h-[0.3cqh]" style={{ background: `linear-gradient(90deg, ${CAP.blue}, ${CAP.white}, ${CAP.red})` }} />
          <span className="js-token absolute top-1/2 w-[3cqw] -translate-x-1/2 -translate-y-1/2">
            <ShieldArt className="w-full" />
          </span>
          {HOLDERS.map((x, i) => (
            <button
              key={x.id}
              type="button"
              onClick={(e) => {
                setSel(i)
                audio.sfx('select')
                e.currentTarget.blur()
              }}
              className="js-holder invisible absolute top-0 w-[14cqw] -translate-x-1/2 text-center"
              style={{ left: `${10 + i * 40}%` }}
            >
              <Face p={x.id} className="mx-auto h-[10cqh] w-[7cqw]" label={false} />
              <p className="mt-[3.4cqh] font-display text-[1.4cqw] uppercase leading-none" style={{ color: i === sel ? '#fff' : 'rgb(255 255 255 / 0.55)' }}>
                {PEOPLE[x.id].name}
              </p>
              <p className="font-hud text-[0.7cqw] font-bold text-white/45">{x.when}</p>
            </button>
          ))}
        </div>
        <div className="mx-auto mt-[8cqh] w-[60cqw] border border-white/15 bg-black/60 px-[1.4cqw] py-[1.4cqh] text-center">
          <p className="font-body text-[1.2cqw] text-white/85">{h.d}</p>
        </div>
      </div>
      <div className="js-news invisible absolute right-[5cqw] top-[8cqh] flex items-center gap-[1cqw] border-2 border-[#C8202E] bg-black/80 px-[1cqw] py-[0.8cqh]">
        <span className="font-hud text-[0.75cqw] font-bold uppercase tracking-[0.35em] text-[#C8202E]">En directo</span>
        <span className="font-display text-[1.6cqw] uppercase text-white">«El nuevo Capitán América»</span>
      </div>
      {step < 3 && (
        <Narration
          color={CAP.blue}
          step={step}
          lines={[
            { k: 'Recuerda', t: 'El último gesto de Steve', d: 'Seis meses antes, al final de Endgame, Steve eligió a Sam.' },
            { k: 'Sam Wilson', t: 'Al museo', d: 'Sam entrega el escudo al gobierno para que se exponga en el Smithsonian.' },
            { k: 'Por qué', t: 'Un peso enorme', d: 'Para Sam, el escudo era de Steve. No se ve a sí mismo como su sucesor.' },
          ]}
        />
      )}
    </div>
  )
}

/* ───────────── Escena 16 · El mundo de los supersoldados ───────────── */

export const SS_STEPS = 3

const NODES = [
  { id: 'flag', name: 'Flag Smashers', mono: 'FS', color: '#C8483F', x: 22, y: 22, d: 'Grupo que quiere un mundo sin fronteras, como el que hubo durante el Blip. Algunos tienen el nuevo suero.' },
  { id: 'karli', name: 'Karli Morgenthau', mono: 'KM', color: '#C8483F', x: 50, y: 14, d: 'Líder de los Flag Smashers. Lucha por los desplazados… pero cada vez con más violencia.', person: 'karli' },
  { id: 'serum', name: 'Nuevo suero', mono: 'SS', color: '#7CFF4F', x: 78, y: 24, d: 'Una nueva versión del suero del supersoldado. Karli robó las dosis.' },
  { id: 'zemo', name: 'Helmut Zemo', mono: 'HZ', color: '#9B6BFF', x: 78, y: 70, d: 'El villano de Civil War. Bucky lo saca de prisión para seguir la pista del suero. Odia a los supersoldados.', person: 'zemo' },
  { id: 'bucky', name: 'Bucky Barnes', mono: 'BB', color: '#8FA3B8', x: 50, y: 82, d: 'Libre del control de HYDRA, intenta reparar el daño que hizo como Soldado de Invierno.', person: 'bucky' },
  { id: 'isaiah', name: 'Isaiah Bradley', mono: 'IB', color: '#E8B86A', x: 20, y: 70, d: 'Supersoldado negro de la guerra de Corea. Por desobedecer para salvar a sus compañeros, lo encarcelaron y experimentaron con él durante 30 años.', person: 'isaiah' },
]
const LINKS: [string, string, string][] = [
  ['karli', 'flag', 'Lidera'],
  ['karli', 'serum', 'Lo roba'],
  ['zemo', 'serum', 'Quiere destruirlo'],
  ['bucky', 'zemo', 'Lo libera'],
  ['bucky', 'isaiah', 'Se enfrentaron en 1951'],
  ['isaiah', 'serum', 'Lo usaron con él'],
]

export function Supersoldiers({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [sel, setSel] = useState('karli')
  const node = NODES.find((n) => n.id === sel)!
  useSteps(root, step, ({ tl, q, reached }) => {
    if (reached(0)) tl.fromTo(q('.js-link'), { strokeDashoffset: 100 }, { strokeDashoffset: 0, duration: 1, stagger: 0.1 }).fromTo(q('.js-node'), { autoAlpha: 0, scale: 0.6 }, { autoAlpha: 1, scale: 1, duration: 0.5, stagger: 0.1 }, '<')
    if (reached(1)) tl.fromTo(q('.js-tension'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.8 })
    if (reached(2)) tl.to(q('.js-tension'), { autoAlpha: 0, duration: 0.4 }).fromTo(q('.js-hero'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.8 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Interference color={CAP.blue} />
      <Head kicker="The Falcon and the Winter Soldier" title="El mundo de los supersoldados" color="#8FB0FF" />
      <div className="absolute left-[5cqw] top-[20cqh] h-[64cqh] w-[54cqw] border border-white/10" style={{ background: 'radial-gradient(ellipse at center, #1a2440, #0a0e18)' }}>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
          {LINKS.map(([a, b]) => {
            const A = NODES.find((n) => n.id === a)!
            const B = NODES.find((n) => n.id === b)!
            const on = a === sel || b === sel
            return <line key={a + b} className="js-link" x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke={on ? '#FFB43A' : '#ffffff33'} strokeWidth={on ? 0.6 : 0.3} strokeDasharray="100" pathLength={100} />
          })}
        </svg>
        {LINKS.map(([a, b, l]) => {
          const A = NODES.find((n) => n.id === a)!
          const B = NODES.find((n) => n.id === b)!
          const on = a === sel || b === sel
          return on ? (
            <span key={l} className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 bg-black/80 px-[0.4cqw] font-hud text-[0.65cqw] font-bold uppercase tracking-[0.1em] text-[#FFB43A]" style={{ left: `${(A.x + B.x) / 2}%`, top: `${(A.y + B.y) / 2}%` }}>
              {l}
            </span>
          ) : null
        })}
        {NODES.map((n) => (
          <button
            key={n.id}
            type="button"
            onClick={(e) => {
              setSel(n.id)
              audio.sfx('select')
              e.currentTarget.blur()
            }}
            className="js-node invisible absolute w-[8cqw] -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${n.x}%`, top: `${n.y}%` }}
          >
            {n.person ? (
              <Face p={n.person} className="h-[11cqh] w-full" />
            ) : (
              <div className="grid h-[11cqh] w-full place-items-center border" style={{ borderColor: `${n.color}88`, background: `radial-gradient(circle, ${n.color}44, rgb(0 0 0 / 0.7))` }}>
                <span className="font-display text-[1.6cqw] text-white/90">{n.mono}</span>
                <span className="absolute inset-x-0 bottom-0 bg-black/70 py-[0.4cqh] text-center font-hud text-[0.62cqw] font-bold uppercase tracking-[0.12em] text-white">{n.name}</span>
              </div>
            )}
            {n.id === sel && <span className="pointer-events-none absolute -inset-[0.4cqw] border-2 border-[#FFB43A]" />}
          </button>
        ))}
      </div>
      <div className="absolute right-[5cqw] top-[20cqh] w-[32cqw]">
        <div className="border-l-[0.25cqw] bg-black/65 px-[1.4cqw] py-[1.6cqh]" style={{ borderColor: node.color }}>
          <p className="font-hud text-[0.75cqw] font-bold uppercase tracking-[0.35em]" style={{ color: node.color }}>
            Expediente
          </p>
          <p className="mt-[0.6cqh] font-display text-[2cqw] uppercase leading-none text-white">{node.name}</p>
          <p className="mt-[1cqh] font-body text-[1.1cqw] leading-snug text-white/85">{node.d}</p>
        </div>
        <div className="js-tension invisible mt-[2cqh] border border-white/15 bg-black/60 px-[1.4cqw] py-[1.4cqh]">
          <p className="font-hud text-[0.75cqw] font-bold uppercase tracking-[0.35em] text-[#FFB43A]">Después del Blip</p>
          <p className="mt-[0.8cqh] font-body text-[1.05cqw] leading-snug text-white/85">Un consejo internacional intenta reubicar a los que volvieron, y muchos que se habían quedado pierden su sitio. Los Flag Smashers nacen de ese enfado.</p>
        </div>
        <div className="js-hero invisible mt-[2cqh] border-2 px-[1.4cqw] py-[1.4cqh]" style={{ borderColor: CAP.blue, background: '#060a1aee' }}>
          <p className="font-display text-[1.7cqw] uppercase leading-tight text-white">Tener poderes no te convierte en héroe</p>
          <p className="mt-[0.8cqh] font-body text-[1.05cqw] leading-snug text-white/85">Karli tiene el suero y acaba haciendo daño. Isaiah lo tuvo y fue un héroe olvidado. Sam no lo tiene… y aun así es quien mejor representa el escudo.</p>
        </div>
      </div>
    </div>
  )
}

/* ───────────── Escena 17 · John Walker ───────────── */

const WALKER_FACTS: Fact[] = [
  { tag: 'Elegido', text: 'Soldado condecorado. El gobierno lo presenta como el nuevo Capitán América.' },
  { tag: 'Presión', text: 'Intenta estar a la altura de Steve, pero el escudo le pesa.' },
  { tag: 'El suero', text: 'Encuentra una dosis del nuevo suero del supersoldado… y se la inyecta.' },
  { tag: 'Lemar', text: 'Su compañero y mejor amigo, Lemar Hoskins, muere en una pelea con los Flag Smashers.' },
  { tag: 'En público', text: 'Cegado por la rabia, mata con el escudo a un Flag Smasher que no era el culpable, delante de testigos.', highlight: true },
  { tag: 'Despojado', text: 'El gobierno le retira el título de Capitán América.' },
]
export const JW_STEPS = WALKER_FACTS.length + 2

export function JohnWalker({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const agent = step >= WALKER_FACTS.length + 1
  useSteps(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(5)) tl.to(q('.js-wshield'), { rotation: 8, duration: 0.08, repeat: reduced ? 0 : 5, yoyo: true })
    if (reached(WALKER_FACTS.length + 1)) {
      tl.add(() => saveRef('thunderbolts'))
        .fromTo(q('.js-agent'), { autoAlpha: 0, rotationY: 90 }, { autoAlpha: 1, rotationY: 0, duration: reduced ? 0.3 : 1 })
        .fromTo(q('.js-val'), { autoAlpha: 0, x: 20 }, { autoAlpha: 1, x: 0, duration: 0.8 })
    }
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Interference color="#9AA3AD" />
      <Dossier color="#9AA3AD" kicker="The Falcon and the Winter Soldier" title="John Walker" facts={WALKER_FACTS} step={step}>
        <div data-at="0" data-fx="blur" className="reveal-block h-full w-full">
          <Frame color={agent ? '#C8202E' : CAP.blue} title={agent ? 'Nueva identidad' : 'Capitán América del gobierno'}>
            <div className="absolute left-[8%] top-[42%] grid w-[34%] -translate-y-1/2">
              <div className="js-wshield [grid-area:1/1]" style={{ visibility: agent ? 'hidden' : 'visible' }}>
                <ShieldArt className="w-full" dim={step >= 6} />
                {step >= 6 && <p className="mt-[1cqh] text-center font-display text-[1.6cqw] uppercase text-[#FF8A8A]">Título retirado</p>}
              </div>
              <div className="js-agent invisible [grid-area:1/1]">
                <ShieldArt className="w-full" variant="agent" />
                <p className="mt-[1cqh] text-center font-display text-[2.4cqw] uppercase leading-none text-white">U.S. Agent</p>
              </div>
            </div>
            <div className="absolute right-[6%] top-1/2 w-[40%] -translate-y-1/2">
              <Face p="walker" className="h-[22cqh] w-full" dim={step >= 6 && !agent} />
              {step >= 4 && !agent && (
                <div className="mt-[1cqh] flex items-center gap-[0.6cqw]">
                  <Face p="lemar" className="h-[8cqh] w-[5cqw] shrink-0" dim label={false} />
                  <p className="font-body text-[0.95cqw] text-white/70">Lemar Hoskins</p>
                </div>
              )}
            </div>
            <div className="js-val invisible absolute inset-x-[6%] bottom-[5%] flex items-center gap-[1cqw] border border-[#E8E1D0]/40 bg-black/70 px-[1cqw] py-[1cqh]">
              <Face p="valentina" className="h-[10cqh] w-[6cqw] shrink-0" label={false} />
              <div>
                <p className="font-display text-[1.3cqw] uppercase leading-none text-white">Valentina Allegra de Fontaine</p>
                <p className="mt-[0.5cqh] font-body text-[0.95cqw] text-white/75">Una misteriosa mujer con poder lo recluta y le da un traje nuevo.</p>
                <p className="mt-[0.5cqh] font-hud text-[0.7cqw] font-bold uppercase tracking-[0.25em] text-[#FFB43A]">◆ Expedientes guardados · Thunderbolts</p>
              </div>
            </div>
          </Frame>
        </div>
      </Dossier>
    </div>
  )
}

/* ───────────── Escena 18 · Sam Wilson acepta el escudo ───────────── */

export const SAM_STEPS = 6

const COMPARE: Record<string, { steve: string[]; sam: string[] }> = {
  Habilidades: {
    steve: ['Suero del supersoldado: fuerza, resistencia y curación', 'Gran estratega y líder'],
    sam: ['Sin suero: un ser humano normal', 'Piloto y paracaidista experto', 'Sabe escuchar: ayudaba a veteranos de guerra'],
  },
  Equipamiento: {
    steve: ['Escudo de vibranium', 'Uniforme táctico'],
    sam: ['El mismo escudo', 'Traje alado de vibranium hecho en Wakanda', 'Redwing, su dron'],
  },
  Motivación: {
    steve: ['Hacer lo correcto aunque le cueste', 'Proteger a quien no puede defenderse'],
    sam: ['Ayudar a la gente', 'Que el escudo represente también a quienes fueron olvidados'],
  },
  Legado: {
    steve: ['El primer Vengador', 'Un símbolo de su época'],
    sam: ['Un Capitán elegido por sí mismo, no por el gobierno', 'Logra que la historia de Isaiah Bradley se recuerde'],
  },
}

export function SamAccepts({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [tab, setTab] = useState('Habilidades')
  useSteps(root, step, ({ tl, q, reached, reduced, instant }) => {
    if (reached(0)) tl.fromTo(q('.js-train'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1 }).fromTo(q('.js-throw'), { x: 0, y: 0 }, { x: 520, y: -60, rotation: 720, duration: reduced ? 0.3 : 1.2, ease: 'power1.inOut', yoyo: true, repeat: 3, svgOrigin: '240 300' })
    if (reached(1)) tl.to(q('.js-train'), { autoAlpha: 0.2, duration: 0.6 }).fromTo(q('.js-isaiah'), { autoAlpha: 0, x: 20 }, { autoAlpha: 1, x: 0, duration: 0.8 })
    if (reached(2)) tl.to(q('.js-isaiah'), { autoAlpha: 0, duration: 0.5 }).fromTo(q('.js-case'), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.8 })
    if (reached(3)) {
      tl.to(q('.js-case, .js-train'), { autoAlpha: 0, duration: 0.5 })
        .set(q('.js-suit'), { autoAlpha: 1 })
        .fromTo(q('.js-p-body'), { y: 80, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.8, ease: 'power3.out' })
        .fromTo(q('.js-p-wl'), { rotation: 0, autoAlpha: 0, svgOrigin: '200 150' }, { rotation: -55, autoAlpha: 1, duration: reduced ? 0.3 : 1.2, ease: 'back.out(1.4)', svgOrigin: '200 150' })
        .fromTo(q('.js-p-wr'), { rotation: 0, autoAlpha: 0, svgOrigin: '200 150' }, { rotation: 55, autoAlpha: 1, duration: reduced ? 0.3 : 1.2, ease: 'back.out(1.4)', svgOrigin: '200 150' }, '<')
        .fromTo(q('.js-p-star'), { scale: 0, autoAlpha: 0, transformOrigin: '50% 50%' }, { scale: 1, autoAlpha: 1, duration: 0.5 })
        .fromTo(q('.js-p-shield'), { x: 200, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 0.8, ease: 'power3.out' })
        .add(() => !instant && audio.sfx('unlock'))
    }
    if (reached(4)) {
      tl.add(() => {
        if (!instant) audio.sfx('impact')
        setAtmosphere({ energy: 0.6 })
      }).fromTo(q('.js-title > *'), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.5 })
    }
    if (reached(5)) tl.to(q('.js-suit, .js-title'), { autoAlpha: 0, duration: 0.6 }).fromTo(q('.js-cmp'), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.8 })
  })
  const c = COMPARE[tab]
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Interference color={CAP.red} />
      <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="js-train invisible absolute inset-0 h-full w-full" aria-hidden>
        <rect width="1600" height="900" fill="#0e1622" />
        <rect y="660" width="1600" height="240" fill="#1a2418" />
        <path d="M0 640 Q400 600 800 640 T1600 630" stroke="#2a4a6a" strokeWidth="24" fill="none" opacity="0.5" />
        <g fill="#0a0e14">
          <path d="M200 660 L208 480 Q216 450 240 450 Q264 450 272 480 L280 660 Z" />
          <circle cx="240" cy="424" r="22" />
        </g>
        <g className="js-throw">
          <circle cx="240" cy="300" r="30" fill={CAP.red} />
          <circle cx="240" cy="300" r="20" fill={CAP.white} />
          <circle cx="240" cy="300" r="11" fill={CAP.blue} />
        </g>
      </svg>
      <div className="js-isaiah invisible absolute right-[6cqw] top-[18cqh] flex w-[44cqw] gap-[1.4cqw] border-l-[0.25cqw] border-[#E8B86A] bg-black/70 px-[1.4cqw] py-[1.6cqh]">
        <Face p="isaiah" className="h-[18cqh] w-[11cqw] shrink-0" />
        <p className="font-body text-[1.15cqw] leading-snug text-white/85">Isaiah le cuenta a Sam lo que le hicieron: nadie supo nunca que había sido un héroe. Sam entiende el peso del escudo… y por qué un hombre como él debe llevarlo.</p>
      </div>
      <div className="js-case invisible absolute left-1/2 top-[22cqh] w-[40cqw] -translate-x-1/2 border-2 border-[#9B6BFF]/50 bg-black/70 px-[2cqw] py-[2.4cqh] text-center">
        <p className="font-hud text-[0.8cqw] font-bold uppercase tracking-[0.4em] text-[#C9A2FF]">Un regalo de Wakanda</p>
        <p className="mt-[1cqh] font-body text-[1.2cqw] text-white/85">Bucky le devuelve el escudo y le entrega un estuche: un traje nuevo hecho en Wakanda.</p>
      </div>
      <div className="js-suit invisible absolute left-[12cqw] top-[14cqh] h-[64cqh] w-[36cqw]">
        <svg viewBox="0 0 400 400" className="h-full w-full overflow-visible" aria-hidden>
          <g className="js-p-wl">
            <path d="M200 150 L30 80 L60 120 L20 140 L70 160 L40 190 L200 170 Z" fill={CAP.white} stroke="#9FB4D8" strokeWidth="2" />
          </g>
          <g className="js-p-wr">
            <path d="M200 150 L370 80 L340 120 L380 140 L330 160 L360 190 L200 170 Z" fill={CAP.white} stroke="#9FB4D8" strokeWidth="2" />
          </g>
          <g className="js-p-body">
            <path d="M160 120 Q200 100 240 120 L250 260 Q200 280 150 260 Z" fill={CAP.blue} />
            <path d="M160 200 L240 200 L238 230 L162 230 Z" fill={CAP.red} />
            <path d="M175 270 L195 270 L192 380 L178 380 Z M205 270 L225 270 L222 380 L208 380 Z" fill={CAP.blue} />
            <circle cx="200" cy="82" r="26" fill={CAP.blue} />
          </g>
          <path className="js-p-star" d="M200 132 L206 150 L225 150 L210 161 L216 180 L200 169 L184 180 L190 161 L175 150 L194 150 Z" fill={CAP.white} />
          <g transform="translate(250 210)">
            <g className="js-p-shield">
              <circle r="44" fill={CAP.red} />
              <circle r="34" fill={CAP.white} />
              <circle r="24" fill={CAP.red} />
              <circle r="16" fill={CAP.blue} />
            </g>
          </g>
        </svg>
      </div>
      <div className="js-title pointer-events-none absolute right-[8cqw] top-[30cqh] text-right">
        <p className="invisible font-display text-[3cqw] uppercase leading-none text-white">Sam Wilson.</p>
        <p className="invisible mt-[1cqh] font-display text-[5.6cqw] uppercase leading-none" style={{ color: CAP.white, textShadow: `0 0 2cqw ${CAP.blue}` }}>
          Captain America
        </p>
        <p className="invisible mt-[2cqh] inline-block border border-[#FFB43A] px-[0.8cqw] py-[0.3cqh] font-hud text-[0.85cqw] font-bold uppercase tracking-[0.3em] text-[#FFB43A]">Sin suero del supersoldado</p>
      </div>
      <div className="js-cmp invisible absolute inset-x-[6cqw] top-[10cqh]">
        <p className="font-hud text-[0.85cqw] font-bold uppercase tracking-[0.45em] text-[#8FB0FF]">Dos Capitanes</p>
        <div className="mt-[1.4cqh] flex gap-[0.6cqw]">
          {Object.keys(COMPARE).map((k) => (
            <button
              key={k}
              type="button"
              onClick={(e) => {
                setTab(k)
                audio.sfx('select')
                e.currentTarget.blur()
                gsap.fromTo('.js-col', { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.4, stagger: 0.08 })
              }}
              className="border px-[1.2cqw] py-[0.6cqh] font-hud text-[0.85cqw] font-bold uppercase tracking-[0.2em]"
              style={{ borderColor: tab === k ? CAP.white : 'rgb(255 255 255 / 0.2)', background: tab === k ? CAP.blue : 'rgb(0 0 0 / 0.5)', color: '#fff' }}
            >
              {k}
            </button>
          ))}
        </div>
        <div className="mt-[2cqh] grid grid-cols-2 gap-[2cqw]">
          {(['steve', 'sam'] as const).map((who) => (
            <div key={who} className="js-col flex gap-[1.4cqw] border border-white/15 bg-black/60 px-[1.4cqw] py-[1.6cqh]">
              <Face p={who} className="h-[22cqh] w-[10cqw] shrink-0" />
              <div>
                <p className="font-display text-[1.8cqw] uppercase leading-none text-white">{PEOPLE[who].name}</p>
                <ul className="mt-[1.2cqh] space-y-[0.9cqh]">
                  {c[who].map((x) => (
                    <li key={x} className="font-body text-[1.1cqw] leading-snug text-white/85">
                      · {x}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-[2cqh] font-body text-[1.05cqw] italic text-white/60">No se trata de quién es más fuerte: cada uno lleva el escudo a su manera.</p>
      </div>
      {step < 3 && (
        <Narration
          color={CAP.blue}
          step={step}
          lines={[
            { k: 'Luisiana', t: 'Entrenamiento', d: 'Sam practica con el escudo una y otra vez, solo, junto al río.' },
            { k: 'Una conversación', t: 'Isaiah Bradley', d: 'Comprende lo que el escudo ha significado… y lo que podría significar.' },
            { k: 'La decisión', t: 'Acepta', d: 'Sam decide convertirse en Capitán América. No porque se lo pidan, sino porque cree que debe.' },
          ]}
        />
      )}
    </div>
  )
}
