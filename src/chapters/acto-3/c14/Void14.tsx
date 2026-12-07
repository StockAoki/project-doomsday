import { gsap } from 'gsap'
import { useEffect, useRef, useState } from 'react'
import { audio } from '../../../engine/audio'
import { useStore } from '../../../lib/createStore'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { ShadowCity, type ShadowCtl } from '../../shared/city/ShadowCity'
import { CompareBoard } from '../../shared/heroes/CompareBoard'
import { Source } from '../../shared/tva/TvaKit'
import { CAST } from '../c12/data12'
import { Caveat, Face, Fact, Figure, Head12, Panel } from '../c12/kit12'
import { useBeats } from '../c12/useBeats'
import { ROOMS, VOID_ROWS, VOIDS } from './content14'
import { addTo14, c14, CAST14, PAL14, sfx14, WARM } from './data14'
import { Face14 } from './kit14'

/* ═══════════════════════════════════════════════════════════════
   Escenas 15–19 del Capítulo 14: Nueva York entre las sombras
   (mapa de Manhattan del Capítulo 02), dentro del Vacío, Yelena y
   Bob, juntos contra la oscuridad y Nueva York vuelve a la normalidad.
   ═══════════════════════════════════════════════════════════════ */

function useShadow(target: number, duration = 3) {
  const [ctl] = useState<ShadowCtl>(() => ({ shadow: 0 }))
  useEffect(() => {
    const tw = gsap.to(ctl, { shadow: target, duration, ease: 'sine.inOut' })
    return () => {
      tw.kill()
    }
  }, [ctl, target, duration])
  return ctl
}

/* ───────────── Escena 15 · Nueva York desaparece entre las sombras ───────────── */

export const NY_STEPS = 4

export function NewYorkShadows({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const ctl = useShadow([0.08, 0.35, 0.65, 0.65][Math.max(0, Math.min(3, step))], 4)
  useBeats(root, step, ({ tl, reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL14.void, mode: 'embers', intensity: 0.08 })
    if (reached(1)) tl.add(() => sfx14('void'), 0)
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden bg-black">
      <ShadowCity ctl={ctl} className="absolute inset-0 h-full w-full" />
      <div className="pointer-events-none absolute inset-0" style={{ background: 'linear-gradient(90deg, rgb(0 0 0 / 0.85), transparent 45%)' }} />
      <Head12 kicker="Escena 15 · Manhattan (mapa del Capítulo 02)" title="Nueva York desaparece entre las sombras" color="#B8B8C0" />
      <div className="absolute left-[5cqw] top-[24cqh] w-[36cqw] space-y-[1.4cqh]">
        <Fact className="js-s0 invisible" t="La oscuridad se extiende" d="The Void cubre la ciudad desde la torre de Valentina." color="#B8B8C0" />
        <Fact className="js-s1 invisible" t="Personas convertidas en sombras" d="Quien queda dentro se convierte en una sombra, atrapada en un espacio ligado a sus recuerdos dolorosos." color="#8A8A9A" />
        <Panel className="js-s2 invisible px-[1.2cqw] py-[1.2cqh]" color="#E8C21A">
          <p className="font-hud text-[0.85cqw] font-bold uppercase tracking-[0.2em] text-[#E8C21A]">No es el chasquido</p>
          <p className="mt-[0.6cqh] font-body text-[0.95cqw] leading-snug text-white/85">El chasquido de Thanos hizo desaparecer a la mitad de la vida (Capítulo 05). Aquí las personas quedan atrapadas como sombras en Nueva York.</p>
        </Panel>
        <div className="js-s3 invisible">
          <Caveat color="#9FD0FF">La película no presenta a las personas afectadas como eliminadas para siempre.</Caveat>
        </div>
      </div>
      <Source kind="film" className="absolute bottom-[11cqh] right-[4cqw]" />
    </div>
  )
}

/* ───────────── Escena 16 · Dentro del Vacío ───────────── */

export const INSIDE_STEPS = 3

export function InsideTheVoid({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [room, setRoom] = useState<string | null>(null)
  const { roomsSeen } = useStore(c14)
  useBeats(root, step, ({ tl, q, reached }) => {
    if (reached(2)) tl.to(q('.js-rooms'), { autoAlpha: 0, duration: 0.5 }, 0)
  })
  const r = ROOMS.find((x) => x.id === room)
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={{ background: 'radial-gradient(ellipse at 50% 50%, #16161c, #000 75%)' }}>
      <Head12 kicker="Escena 16 · Yelena entra en la oscuridad" title="Dentro del Vacío" color="#B8B8C0" />
      <div className="js-rooms absolute inset-x-[5cqw] top-[22cqh]">
        <Fact className="js-s0 invisible" t="Yelena entra" d="Yelena se adentra en la oscuridad creada por Bob. Dentro encuentra espacios que representan recuerdos dolorosos." color="#C8D2E0" />
        <div className="js-s1 invisible mt-[3cqh] flex items-stretch gap-[0.8cqw]">
          {ROOMS.map((x, i) => (
            <div key={x.id} className="flex flex-1 items-center gap-[0.8cqw]">
              <button type="button" onClick={(e) => (setRoom(x.id), addTo14('roomsSeen', x.id), audio.sfx('scan'), e.currentTarget.blur())} className="h-[22cqh] flex-1 border-2 px-[0.8cqw] text-left transition-colors" style={{ borderColor: room === x.id ? '#C8D2E0' : roomsSeen.includes(x.id) ? '#6A6A78' : '#2a2a32', background: room === x.id ? '#2a2a34' : '#0c0c10' }}>
                <p className="font-mono text-[0.6cqw] uppercase tracking-[0.25em] text-white/45">Habitación {i + 1}</p>
                <p className="mt-[0.6cqh] font-hud text-[1cqw] font-bold uppercase leading-tight text-white">{x.t}</p>
              </button>
              {i < ROOMS.length - 1 && <span className="font-display text-[1.4cqw] text-white/30">→</span>}
            </div>
          ))}
        </div>
        <Panel className="js-s1 invisible mt-[2cqh] min-h-[10cqh] px-[1.4cqw] py-[1.2cqh]" color="#8A8A9A">
          <p key={room ?? 'none'} className="font-body text-[1.05cqw] leading-snug text-white/85">{r ? r.d : 'Abre cada habitación para recorrer el Vacío.'}</p>
        </Panel>
      </div>
      <div className="js-s2 invisible absolute inset-x-[5cqw] top-[22cqh]">
        <p className="font-mono text-[0.65cqw] uppercase tracking-[0.3em] text-white/50">Mismo nombre, conceptos distintos</p>
        <CompareBoard items={VOIDS} rows={VOID_ROWS} cols={2} accent="#C8C8D0" className="mt-[1cqh] h-[42cqh]" />
      </div>
    </div>
  )
}

/* ───────────── Escena 17 · Yelena y Bob ───────────── */

export const YB_STEPS = 6

export function YelenaAndBob({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(
    root,
    step,
    ({ tl, q, reached, reduced }) => {
      if (reached(0)) deferAtmosphere({ palette: PAL14.void, mode: 'embers', intensity: 0.06 })
      if (reached(5)) tl.to(q('.js-y'), { x: () => (root.current?.clientWidth ?? 1600) * (reduced ? 0 : 0.12), duration: 2.4, ease: 'sine.inOut' }, 0)
    },
    { y: 6, stagger: 0.3 },
  )
  const words = ['Soledad', 'Falta de propósito', 'Culpa', 'Necesidad de conexión']
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={{ background: 'radial-gradient(ellipse at 50% 60%, #18181e, #000 70%)' }}>
      <div className="absolute inset-x-0 bottom-[16cqh] flex justify-center gap-[24cqw]">
        <Figure className="js-y js-s0 invisible h-[38cqh]" color="#C8D2E0" />
        <Figure className="js-s0 invisible h-[40cqh]" color="#5A5A64" />
      </div>
      <p className="js-s0 invisible absolute inset-x-0 top-[10cqh] text-center font-regal text-[1.5cqw] italic text-white/80">Yelena reconoce el sufrimiento de Bob.</p>
      <div className="absolute inset-x-0 top-[22cqh] flex justify-center gap-[2.4cqw]">
        {words.map((w, i) => (
          <span key={w} className={`js-s${i + 1} invisible font-hud text-[1.2cqw] font-bold uppercase tracking-[0.15em] text-white/80`}>
            {w}
          </span>
        ))}
      </div>
      <p className="js-s4 invisible absolute inset-x-0 top-[30cqh] text-center font-body text-[1.05cqw] text-white/60">Lo que sienten los dos.</p>
      <div className="js-s5 invisible absolute inset-x-[16cqw] top-[38cqh] text-center">
        <p className="font-regal text-[1.9cqw] italic leading-snug text-white">En lugar de abandonarlo, Yelena decide quedarse a su lado.</p>
        <p className="mt-[1.6cqh] font-body text-[0.95cqw] leading-snug text-white/55">En la vida real, el apoyo de otras personas ayuda muchísimo, pero no es una cura instantánea: los problemas de salud mental también necesitan tiempo y ayuda profesional.</p>
      </div>
    </div>
  )
}

/* ───────────── Escena 18 · Juntos contra la oscuridad ───────────── */

export const TOGETHER_STEPS = 5

export function TogetherAgainstDark({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(2)) tl.fromTo(q('.js-ally'), { autoAlpha: 0, scale: 0.7 }, { autoAlpha: 1, scale: 1, duration: 0.6, stagger: 0.2 }, 0)
    if (reached(3)) {
      tl.add(() => deferAtmosphere({ palette: PAL14.warm, mode: 'embers', intensity: 0.3 }), 0)
        .to(q('.js-dark'), { autoAlpha: 0.15, duration: reduced ? 0.3 : 3 }, 0)
        .fromTo(q('.js-warm'), { autoAlpha: 0 }, { autoAlpha: 1, duration: reduced ? 0.3 : 3 }, 0)
    }
  })
  const allies = [CAST14.yelena, CAST14.alexei, CAST14.bucky, CAST14.walker, CAST14.ghost]
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden bg-black">
      <div className="js-warm invisible pointer-events-none absolute inset-0" style={{ background: `radial-gradient(circle at 50% 55%, ${WARM}66, #2a1406 55%, #050302)` }} />
      <div className="js-dark pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(circle at 50% 55%, #1a1a20, #000 60%)' }} />
      <Head12 kicker="Escena 18 · El equipo entra en The Void" title="Juntos contra la oscuridad" color={WARM} />
      <div className="absolute left-[62%] top-[56cqh] size-[1px]">
        <Face14 p={CAST14.bob} className="js-s0 invisible absolute left-[-5cqw] top-[-11cqh] h-[22cqh] w-[10cqw]" />
        {allies.map((p, i) => {
          const a = Math.PI + (i / (allies.length - 1)) * Math.PI
          return (
            <div key={p.id} className="absolute" style={{ left: `${Math.cos(a) * 24}cqw`, top: `${Math.sin(a) * 26}cqh` }}>
              <Face14 p={p} className="js-ally invisible -ml-[3.5cqw] -mt-[7cqh] h-[14cqh] w-[7cqw]" label={false} />
            </div>
          )
        })}
      </div>
      <div className="absolute left-[5cqw] top-[22cqh] w-[30cqw] space-y-[1.2cqh]">
        <Fact className="js-s1 invisible" t="Bob contra su sombra" d="Bob intenta enfrentarse él solo a su faceta oscura." color="#B8B8C0" />
        <Fact className="js-s2 invisible" t="El equipo entra" d="Los demás también entran en el espacio de The Void, le impiden seguir haciéndose daño y permanecen a su lado." color={WARM} />
      </div>
      <Panel className="js-s4 invisible absolute bottom-[11cqh] left-[20cqw] right-[20cqw] px-[1.4cqw] py-[1.2cqh] text-center" color={WARM}>
        <p className="font-body text-[1.1cqw] leading-snug text-white/90">No es una victoria a golpes: la colaboración y el apoyo mutuo permiten contener la amenaza.</p>
      </Panel>
    </div>
  )
}

/* ───────────── Escena 19 · Nueva York vuelve a la normalidad ───────────── */

export const RETURN_STEPS = 4

export function NewYorkReturns({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const ctl = useShadow(step >= 1 ? 0 : 0.65, 5)
  useBeats(root, step, ({ tl, q, reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL14.newAv, mode: 'electric', intensity: 0.2 })
    if (reached(3)) tl.to(q('.js-map'), { autoAlpha: 0.2, duration: 0.8 }, 0).to(q('.js-rfacts'), { autoAlpha: 0, duration: 0.5 }, 0)
  })
  const originals = [CAST.tony, CAST.steve, CAST.thor, CAST.bruce, CAST.natasha, CAST.clint]
  const team = [CAST14.yelena, CAST14.bucky, CAST14.alexei, CAST14.walker, CAST14.ghost, CAST14.bob]
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden bg-black">
      <ShadowCity ctl={ctl} className="js-map absolute inset-0 h-full w-full" />
      <div className="pointer-events-none absolute inset-0" style={{ background: 'linear-gradient(90deg, rgb(0 0 0 / 0.8), transparent 45%)' }} />
      <Head12 kicker="Escena 19 · Manhattan" title="Nueva York vuelve a la normalidad" color="#9FD0FF" />
      <div className="js-rfacts absolute left-[5cqw] top-[24cqh] w-[36cqw] space-y-[1.4cqh]">
        <Fact className="js-s1 invisible" t="Las sombras desaparecen" d="La oscuridad retrocede y las personas regresan." color="#9FD0FF" />
        <Fact className="js-s2 invisible" t="Un equipo de verdad" d="Por primera vez, todos han actuado juntos como un equipo." color="#E8C21A" />
      </div>
      <div className="js-s3 invisible absolute inset-x-[5cqw] top-[22cqh]">
        <p className="font-mono text-[0.62cqw] uppercase tracking-[0.3em] text-white/50">2012 · Nueva York (Capítulo 02)</p>
        <div className="mt-[0.8cqh] grid grid-cols-6 gap-[0.8cqw] opacity-60">
          {originals.map((p) => (
            <Face key={p.id} p={p} className="h-[18cqh] w-full" />
          ))}
        </div>
        <p className="mt-[2.4cqh] font-mono text-[0.62cqw] uppercase tracking-[0.3em] text-[#E8C21A]">Ahora · Nueva York</p>
        <div className="mt-[0.8cqh] grid grid-cols-6 gap-[0.8cqw]">
          {team.map((p) => (
            <Face14 key={p.id} p={p} className="h-[22cqh] w-full" />
          ))}
        </div>
      </div>
    </div>
  )
}
