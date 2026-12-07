import { useRef, useState } from 'react'
import { audio } from '../../../engine/audio'
import { useStore } from '../../../lib/createStore'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { VideoSlot } from '../../acto-1/c06/kit06'
import { Caveat, Head12, Panel } from '../../acto-3/c12/kit12'
import { useBeats } from '../../acto-3/c12/useBeats'
import { c13 } from '../../acto-3/c13/data13'
import { StabilitySimulator } from '../../shared/anchor/StabilitySimulator'
import { Source, TvaStamp } from '../../shared/tva/TvaKit'
import { MARVELS_FACTS, MARVELS_ORIGINS } from './content15'
import { btn15, c15, CAROL, CAST15, DAR_BENN, KAMALA, markOnce15, MEDIA15, MONICA, PAL15, sfx15, X_BLUE, X_YELLOW } from './data15'
import { Face15, FactList, XMark, XPanel } from './kit15'

/* ═══════════════════════════════════════════════════════════════
   Escenas 23–27 del Capítulo 15: Logan y Tierra-10005, los
   mutantes en Tierra-616, The Marvels, Monica atrapada y el
   regreso de Bestia (escena de mitad de créditos).
   ═══════════════════════════════════════════════════════════════ */

/* ───────────── Escena 23 · Logan y Tierra-10005 ───────────── */

export const LOGAN_STEPS = 4

export function LoganAnchor({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ reached }) => {
    if (reached(0)) deferAtmosphere({ palette: { ...PAL15.xmen, glow: '#E0A060' }, mode: 'cosmic', intensity: 0.18 })
  })
  const facts = [
    { t: 'Logan, 2029', d: 'En Logan (2017), un Logan cansado y enfermo protege a Laura, una niña mutante creada a partir de su ADN. Charles muere en esa historia.', src: 'fox' as const },
    { t: 'Laura', d: 'Logan acaba aceptándola como familia. Él muere protegiéndola; Laura pone una X sobre su tumba.', src: 'fox' as const },
    { t: 'El ser ancla', d: 'En Deadpool & Wolverine, la muerte de Logan deja a Tierra-10005 sin su ser ancla: la realidad empieza a apagarse lentamente.', src: 'mcu' as const },
    { t: 'Paradox', d: 'Mr. Paradox, de la TVA, quiere acelerar ese final con el Time Ripper.', src: 'mcu' as const },
    { t: 'Otro Wolverine', d: 'Wade recluta a otra variante de Wolverine. Juntos detienen el plan y la realidad queda preservada.', src: 'mcu' as const },
  ]
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Head12 kicker="Escena 23 · Recuperado del Capítulo 11" title="Logan y Tierra-10005" color={X_YELLOW} />
      <div className="absolute left-[5cqw] top-[20cqh] w-[40cqw]">
        <div className="js-s0 invisible flex gap-[0.8cqw]">
          <Face15 p={CAST15.logan} className="h-[12cqh] w-[6.5cqw]" label={false} />
          <Face15 p={CAST15.laura} className="h-[12cqh] w-[6.5cqw]" label={false} />
          <div className="flex size-[12cqh] items-center justify-center border border-white/15 bg-black/50 font-display text-[4cqw] text-[#E0C8A0]">X</div>
        </div>
        <FactList items={facts} color={X_YELLOW} className="mt-[1.4cqh]" itemClass={(i) => `invisible js-s${i < 2 ? 0 : i < 3 ? 1 : 3}`} />
      </div>
      <div className="js-s2 invisible absolute right-[4cqw] top-[18cqh] w-[46cqw]">
        <XPanel title="Simulador de estabilidad temporal" code="Recuperado · Capítulo 11" color={X_YELLOW}>
          <StabilitySimulator reality="Tierra-10005" anchorName="Logan" className="h-[40cqh] w-full" />
        </XPanel>
      </div>
      <div className="js-s3 invisible absolute right-[4cqw] top-[76cqh] w-[46cqw]">
        <Caveat color={X_BLUE}>Las películas de los X-Men cuentan historias distintas. No sabemos con exactitud cómo encaja cada una con cada universo que menciona el MCU: aquí solo afirmamos lo que dice Deadpool & Wolverine.</Caveat>
      </div>
    </div>
  )
}

/* ───────────── Escena 24 · Los mutantes dentro de Tierra-616 ───────────── */

export const E616_STEPS = 3

export function MutantsIn616({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const { namorMutantAt } = useStore(c13)
  useBeats(root, step, ({ reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL15.cosmic, mode: 'cosmic', intensity: 0.22 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <div className="pointer-events-none absolute -right-[14cqw] top-[10cqh] size-[80cqh] rounded-full opacity-60" style={{ background: 'radial-gradient(circle at 35% 30%, #7FC0FF, #1A5AA8 40%, #062040 70%, transparent 72%)' }} />
      <Head12 kicker="Escena 24 · De vuelta al universo principal" title="Los mutantes dentro de Tierra-616" color="#9FC8FF" />
      <div className="absolute left-[5cqw] top-[24cqh] grid w-[62cqw] grid-cols-2 gap-[1.4cqw]">
        <Panel className="js-s0 invisible px-[1.2cqw] py-[1.2cqh]" color="#2FB8A8">
          <div className="flex gap-[1cqw]">
            <Face15 p={CAST15.namor} className="h-[16cqh] w-[8cqw] shrink-0" label={false} />
            <div>
              <p className="font-display text-[1.6cqw] uppercase leading-none text-white">Namor</p>
              <p className="mt-[0.8cqh] font-body text-[0.92cqw] leading-snug text-white/85">En Black Panther: Wakanda Forever se identifica como mutante. Eso no lo convierte en miembro de ningún equipo de X-Men.</p>
              <div className="mt-[0.6cqh] flex items-center gap-[0.6cqw]">
                <Source kind="mcu" />
                {namorMutantAt && <span className="font-mono text-[0.55cqw] uppercase tracking-[0.15em] text-[#5BE3C8]">Recuperado · Capítulo 13</span>}
              </div>
            </div>
          </div>
        </Panel>
        <Panel className="js-s1 invisible px-[1.2cqw] py-[1.2cqh]" color={KAMALA}>
          <div className="flex gap-[1cqw]">
            <Face15 p={CAST15.kamala} className="h-[16cqh] w-[8cqw] shrink-0" label={false} />
            <div>
              <p className="font-display text-[1.6cqw] uppercase leading-none text-white">Kamala Khan</p>
              <p className="font-mono text-[0.58cqw] uppercase tracking-[0.15em] text-[#FF9A8A]">Ms. Marvel (2022)</p>
            </div>
          </div>
          <ul className="mt-[1cqh] space-y-[0.5cqh] font-body text-[0.88cqw] leading-snug text-white/85">
            <li>· Gran admiradora de Captain Marvel.</li>
            <li>· Un brazalete de su familia despierta sus poderes.</li>
            <li>· Crea estructuras de luz sólida: puños, escudos, plataformas.</li>
            <li>· Al final de la serie, su familia conoce su secreto y se menciona que tiene una mutación en sus genes.</li>
          </ul>
          <Source kind="mcu" className="mt-[0.6cqh]" />
        </Panel>
      </div>
      <div className="js-s2 invisible absolute left-[5cqw] top-[72cqh] grid w-[62cqw] grid-cols-2 gap-[1.4cqw]">
        <Caveat color={KAMALA}>La mutación se menciona, pero la serie no explica del todo cómo se relaciona con el brazalete. No confundas sus poderes de luz con el concepto general de mutante.</Caveat>
        <Caveat color={X_BLUE}>Que existan mutantes en Tierra-616 no significa que allí ya haya unos X-Men como los de Fox.</Caveat>
      </div>
    </div>
  )
}

/* ───────────── Escena 25 · The Marvels ───────────── */

export const MARVELS_STEPS = 4

const SPOTS = ['Jersey City · la habitación de Kamala', 'Estación espacial S.A.B.E.R.', 'En el espacio']
const HEROES = [
  { id: 'carol', p: CAST15.carol, c: CAROL },
  { id: 'monica', p: CAST15.monica, c: MONICA },
  { id: 'kamala', p: CAST15.kamala, c: KAMALA },
]

export function TheMarvels({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [order, setOrder] = useState([2, 1, 0])
  const [swaps, setSwaps] = useState(0)
  useBeats(root, step, ({ reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL15.marvels, mode: 'cosmic', intensity: 0.25 })
  })
  const swap = () => {
    setOrder((o) => [o[2], o[0], o[1]])
    setSwaps((n) => n + 1)
    sfx15('swap')
    const el = root.current?.querySelector('.js-flash') as HTMLElement | null
    if (el) el.animate([{ opacity: 0.8 }, { opacity: 0 }], { duration: 500 })
  }
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <div className="js-flash pointer-events-none absolute inset-0 bg-white opacity-0" />
      <Head12 kicker="Escena 25 · The Marvels (2023)" title="The Marvels" color={MONICA} />
      <div className="absolute left-[5cqw] top-[20cqh] w-[42cqw] space-y-[0.9cqh]">
        {MARVELS_ORIGINS.map((o) => {
          const h = HEROES.find((x) => x.id === o.id)!
          return (
            <div key={o.id} className="js-s0 invisible flex items-center gap-[0.9cqw]">
              <Face15 p={h.p} className="h-[9cqh] w-[5cqw] shrink-0" label={false} />
              <div className="border-l-[0.22cqw] pl-[0.8cqw]" style={{ borderColor: h.c }}>
                <p className="font-hud text-[0.98cqw] font-bold uppercase text-white">{o.t}</p>
                <p className="font-body text-[0.85cqw] leading-snug text-white/75">{o.d}</p>
              </div>
            </div>
          )
        })}
        <FactList items={MARVELS_FACTS} color={DAR_BENN} className="pt-[1cqh]" itemClass={(i) => `invisible js-s${i === 0 ? 1 : i === 1 ? 2 : 3}`} />
      </div>
      <div className="js-s1 invisible absolute right-[4cqw] top-[18cqh] w-[44cqw]">
        <XPanel title="Simulación · intercambio de posición" code={`Intercambios: ${swaps}`} color={MONICA}>
          <div className="space-y-[0.8cqh]">
            {SPOTS.map((spot, k) => {
              const h = HEROES[order[k]]
              return (
                <div key={spot} className="flex items-center gap-[1cqw] border border-white/10 bg-black/50 px-[0.8cqw] py-[0.6cqh]">
                  <p className="w-[14cqw] font-mono text-[0.6cqw] uppercase tracking-[0.12em] text-white/60">{spot}</p>
                  <div key={`${h.id}-${swaps}`} className="flex items-center gap-[0.8cqw]" style={{ animation: 'tva-fade 0.5s ease-out' }}>
                    <Face15 p={h.p} className="h-[8cqh] w-[4.5cqw] shrink-0" label={false} style={{ boxShadow: `0 0 1.2cqw ${h.c}` }} />
                    <p className="font-hud text-[1cqw] font-bold uppercase" style={{ color: h.c }}>
                      {h.p.name.split(' / ')[0]}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
          <button type="button" onClick={(e) => (swap(), e.currentTarget.blur())} className={`${btn15} mt-[1cqh]`} style={{ borderColor: MONICA }}>
            Usar sus poderes a la vez
          </button>
          <Source kind="sim" className="ml-[1cqw]" />
        </XPanel>
      </div>
      <div className="js-s2 invisible absolute right-[4cqw] top-[66cqh] flex w-[44cqw] gap-[1cqw]">
        <Face15 p={CAST15.darbenn} className="h-[14cqh] w-[7cqw] shrink-0" />
        <p className="font-body text-[0.9cqw] leading-snug text-white/80">Dar-Benn usa un brazalete cuántico para abrir saltos espaciales y arrebatar a otros mundos el aire, el agua o la luz que el suyo necesita.</p>
      </div>
    </div>
  )
}

/* ───────────── Escena 26 · Monica queda atrapada ───────────── */

export const MONICA_STEPS = 4

export function MonicaTrapped({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL15.marvels, mode: 'cosmic', intensity: 0.3 })
      tl.fromTo(q('.js-crack'), { strokeDashoffset: 100 }, { strokeDashoffset: 0, duration: reduced ? 0.3 : 1.4 }, 0.3)
    }
    if (reached(1)) tl.fromTo(q('.js-monica'), { x: 0 }, { x: () => (root.current?.clientWidth ?? 1600) * 0.38, duration: reduced ? 0.3 : 2.6, ease: 'power2.inOut' }, 0)
    if (reached(2)) {
      tl.to(q('.js-crackg'), { scaleY: 0, autoAlpha: 0, duration: reduced ? 0.3 : 1.6, ease: 'power3.in', transformOrigin: '50% 50%', smoothOrigin: false }, 0).add(() => sfx15('phoenix'), 0.2)
      tl.add(() => markOnce15('monicaAt'), 0)
    }
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Head12 kicker="Escena 26 · Final de The Marvels" title="Monica queda atrapada" color={MONICA} />
      <div className="js-s0 invisible absolute inset-x-0 top-[22cqh] h-[50cqh]">
        <div className="absolute left-[10cqw] top-[6cqh] size-[38cqh] rounded-full" style={{ background: 'radial-gradient(circle at 40% 35%, #7FC0FF, #1A4AA8 45%, #04102a 72%, transparent 74%)' }} />
        <p className="absolute left-[10cqw] top-[47cqh] w-[38cqh] text-center font-display text-[1.4cqw] uppercase text-white">Tierra-616</p>
        <div className="absolute right-[10cqw] top-[6cqh] size-[38cqh] rounded-full" style={{ background: 'radial-gradient(circle at 40% 35%, #FFD8A0, #A85A2A 45%, #2a0c04 72%, transparent 74%)' }} />
        <p className="absolute right-[10cqw] top-[47cqh] w-[38cqh] text-center font-display text-[1.4cqw] uppercase text-white">Otra realidad</p>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute left-[40cqw] top-0 h-full w-[20cqw]" aria-hidden>
          <g className="js-crackg">
            <path className="js-crack" d="M50 2 L44 20 L56 34 L42 52 L58 66 L46 82 L52 98" fill="none" stroke="#FFF2C8" strokeWidth="1.2" pathLength={100} strokeDasharray="100" strokeDashoffset="100" style={{ filter: `drop-shadow(0 0 8px ${MONICA})` }} />
            <path d="M50 2 L44 20 L56 34 L42 52 L58 66 L46 82 L52 98" fill="none" stroke={MONICA} strokeOpacity="0.4" vectorEffect="non-scaling-stroke" style={{ strokeWidth: 18 }} />
          </g>
        </svg>
        <div className="js-monica js-s1 invisible absolute left-[30cqw] top-[22cqh] flex flex-col items-center">
          <span className="size-[3cqw] rounded-full" style={{ background: '#FFF8E0', boxShadow: `0 0 2cqw ${MONICA}, 0 0 4cqw ${MONICA}` }} />
          <span className="mt-[0.6cqh] font-hud text-[0.8cqw] font-bold uppercase tracking-[0.15em] text-white">Monica</span>
        </div>
      </div>
      <p className="js-s1 invisible absolute left-[5cqw] top-[74cqh] w-[50cqw] font-body text-[1cqw] leading-snug text-white/85">Para cerrar la ruptura, Monica usa sus poderes desde el otro lado. Lo consigue… pero la conexión se cierra con ella dentro de otra realidad.</p>
      <div className="js-s3 invisible absolute right-[4cqw] top-[72cqh] w-[38cqw] border-2 border-[#F2C14E] bg-black/85 px-[1.2cqw] py-[1cqh] font-mono text-[0.85cqw] uppercase tracking-[0.15em] text-white">
        <p className="font-display text-[1.5cqw] tracking-normal">Monica Rambeau</p>
        <p className="mt-[0.4cqh]">
          Ubicación: <span className="text-[#FFD8A0]">realidad alternativa</span>
        </p>
        <p>
          Regreso a Tierra-616: <span className="text-[#FF8A7A]">no resuelto</span>
        </p>
      </div>
      <p className="js-s3 invisible absolute bottom-[11cqh] left-[5cqw] w-[50cqw] font-mono text-[0.6cqw] uppercase leading-relaxed tracking-[0.12em] text-white/50">La película no la presenta como una incursión (Capítulo 09): no son necesariamente el mismo fenómeno.</p>
    </div>
  )
}

/* ───────────── Escena 27 · El regreso de Bestia ───────────── */

export const RETURN_STEPS = 6

export function BeastReturns({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const { beastLinkAt } = useStore(c15)
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL15.silver, mode: 'electric', intensity: 0.08 })
      tl.fromTo(q('.js-light'), { autoAlpha: 0 }, { autoAlpha: 1, duration: reduced ? 0.3 : 2.4 }, 0)
    }
    if (reached(4)) {
      deferAtmosphere({ palette: PAL15.xmen, mode: 'electric', intensity: 0.3, energy: 0.2 })
      tl.add(() => audio.sfx('reveal'), 0).to(q('.js-grid'), { autoAlpha: 0.3, duration: 0.8 }, 0).fromTo(q('.js-x'), { autoAlpha: 0, scale: 1.8 }, { autoAlpha: 1, scale: 1, duration: reduced ? 0.3 : 1.6, ease: 'power3.out' }, 0)
    }
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden bg-[#03050a]">
      <div className="js-light invisible pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(ellipse at 50% 30%, rgb(200 220 255 / 0.16), transparent 60%), repeating-linear-gradient(90deg, rgb(200 210 230 / 0.04) 0 2px, transparent 2px 8cqw)' }} />
      <Head12 kicker="Escena 27 · Escena de mitad de créditos de The Marvels" title="El regreso de Bestia" color={X_YELLOW} />
      <div className="js-grid absolute inset-x-[5cqw] top-[22cqh] grid grid-cols-3 gap-[1.6cqw]">
        <div className="js-s0 invisible">
          <Face15 p={CAST15.monica} className="h-[30cqh] w-full" />
          <p className="mt-[1cqh] font-body text-[0.95cqw] leading-snug text-white/85">Monica despierta en una instalación desconocida.</p>
        </div>
        <div className="js-s1 invisible">
          <Face15 p={CAST15.binary} className="h-[30cqh] w-full" />
          <p className="mt-[1cqh] font-body text-[0.95cqw] leading-snug text-white/85">A su lado está una versión alternativa de su madre, Maria Rambeau, con el traje de Binary.</p>
          <p className="js-s2 invisible mt-[0.8cqh] border-l-[0.22cqw] border-[#FFB84A] pl-[0.8cqw] font-body text-[0.85cqw] leading-snug text-white/75">No es la Maria de Tierra-616: la madre de Monica murió mientras ella estaba desaparecida por el chasquido (WandaVision, Capítulo 07).</p>
        </div>
        <div className="js-s3 invisible">
          <Face15 p={CAST15.hank} className="h-[30cqh] w-full" />
          <p className="mt-[1cqh] font-body text-[0.95cqw] leading-snug text-white/85">Y entonces aparece Hank McCoy, Bestia, interpretado por Kelsey Grammer.</p>
          {beastLinkAt && <p className="mt-[0.4cqh] font-mono text-[0.55cqw] uppercase tracking-[0.15em] text-[#FFD84A]">Conexión recuperada · escena 10</p>}
        </div>
      </div>
      <XMark className="js-x invisible pointer-events-none absolute left-1/2 top-[30cqh] size-[22cqh] -translate-x-1/2 opacity-90" style={{ filter: `drop-shadow(0 0 2cqw ${X_BLUE})` }} />
      <div className="js-s5 invisible absolute inset-x-[5cqw] top-[76cqh] grid grid-cols-[1.3fr_1fr_auto] items-start gap-[1.2cqw]">
        <Panel className="px-[1.1cqw] py-[0.8cqh]" color={X_YELLOW}>
          <p className="font-body text-[0.9cqw] leading-snug text-white/85">Monica ha llegado a una realidad alternativa donde existen los X-Men. La película no le asigna número.</p>
          <div className="mt-[0.4cqh] flex gap-[0.6cqw]">
            <Source kind="mcu" />
            <Source kind="interp" />
          </div>
        </Panel>
        <Caveat color={X_BLUE}>No sabemos si es Tierra-10005 ni si es la misma realidad de los X-Men que veremos en Doomsday.</Caveat>
        <div className="flex flex-col items-end gap-[0.6cqh]">
          <TvaStamp color={MONICA} rotate={-4}>
            Sin número oficial
          </TvaStamp>
        </div>
      </div>
      {/* En la raíz: dentro del bloque animado (transform) el reproductor quedaría recortado a esa franja. */}
      {step >= 5 && <VideoSlot src={MEDIA15.marvelsMidCredits} label="Ver la escena" />}
    </div>
  )
}
