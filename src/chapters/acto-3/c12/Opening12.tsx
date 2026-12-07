import { gsap } from 'gsap'
import { useEffect, useRef, useState } from 'react'
import { setAtmosphere } from '../../../engine/atmosphere'
import { audio } from '../../../engine/audio'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { useStore } from '../../../lib/createStore'
import type { SceneComponentProps } from '../../../types/presentation'
import { MultiverseTree } from '../../shared/loki/MultiverseTree'
import { createTreeCtl } from '../../shared/loki/treeModel'
import { BLUE, c12, CAST, ICE, PAL12, RECRUITS, SILVER } from './data12'
import { Face, Panel } from './kit12'
import { useBeats } from './useBeats'

/* ═══════════════════════════════════════════════════════════════
   Escena 1 del Capítulo 12 · El mundo necesita héroes.
   Del árbol multiversal (Capítulo 10) a Tierra-616; expedientes de
   los Avengers originales tras Endgame; puestos vacantes; y la
   interfaz de reclutamiento que se completa durante el capítulo.
   ═══════════════════════════════════════════════════════════════ */

export const WORLD_STEPS = 5

const ORIGINALS = [
  { p: CAST.tony, state: 'Fallecido', d: 'Usó las Gemas del Infinito para derrotar a Thanos (Capítulo 06).', vacant: true },
  { p: CAST.steve, state: 'Retirado', d: 'Se quedó en el pasado y, ya anciano, entregó el escudo a Sam Wilson.', vacant: true },
  { p: CAST.natasha, state: 'Fallecida', d: 'Se sacrificó en Vormir para conseguir la Gema del Alma.', vacant: true },
  { p: CAST.thor, state: 'Fuera de la Tierra', d: 'Partió con los Guardianes de la Galaxia.', vacant: false },
  { p: CAST.bruce, state: 'Herido', d: 'Su brazo quedó dañado tras usar el guantelete para traer de vuelta a los desaparecidos.', vacant: false },
  { p: CAST.clint, state: 'Con su familia', d: 'Volvió con su familia; Kate Bishop toma su relevo (Capítulo 07).', vacant: false },
]

export function WorldNeedsHeroes({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [ctl] = useState(() => createTreeCtl({ growth: 1, zoom: 26, throne: 1, glow: 1 }))
  const { files } = useStore(c12)
  useEffect(() => {
    const tw = gsap.to(ctl, { zoom: 7, glow: 0.4, duration: prefersReducedMotion() ? 0.3 : 4, ease: 'power2.inOut' })
    return () => {
      tw.kill()
    }
  }, [step, ctl])
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) {
      tl.fromTo(q('.js-tree'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1 }, 0)
        .fromTo(q('.js-back'), { autoAlpha: 0, letterSpacing: '0.9em' }, { autoAlpha: 1, letterSpacing: '0.4em', duration: 1.4 }, 0.6)
        .add(() => setAtmosphere({ palette: PAL12.hero, mode: 'electric', intensity: 0.3 }), 2.6)
        .to(q('.js-tree'), { autoAlpha: 0, duration: reduced ? 0.2 : 1.4 }, 2.6)
        .fromTo(q('.js-earth'), { autoAlpha: 0, scale: 0.6 }, { autoAlpha: 1, scale: 1, duration: 1.4 }, 2.8)
        .to(q('.js-back'), { autoAlpha: 0, duration: 0.6 }, 3.6)
        .fromTo(q('.js-616'), { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.8 }, 3.8)
    }
    if (reached(1)) tl.to(q('.js-earth, .js-616'), { autoAlpha: 0, duration: 0.6 }, 0).fromTo(q('.js-file'), { autoAlpha: 0, y: 20, rotateX: 40 }, { autoAlpha: 1, y: 0, rotateX: 0, duration: 0.6, stagger: 0.1 }, 0.2)
    if (reached(2)) tl.fromTo(q('.js-vacant'), { autoAlpha: 0, scale: 1.8 }, { autoAlpha: 1, scale: 1, duration: 0.35, stagger: 0.25, ease: 'back.out(2)', onStart: () => audio.sfx('impact') }, 0)
    if (reached(3)) tl.to(q('.js-files, .js-earth, .js-616'), { autoAlpha: 0, duration: 0.6 }, 0).fromTo(q('.js-line'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 1.1 }, 0.3)
    if (reached(4)) {
      tl.to(q('.js-lines'), { autoAlpha: 0, duration: 0.5 }, 0)
        .fromTo(q('.js-recruit'), { autoAlpha: 0, scaleY: 0.02 }, { autoAlpha: 1, scaleY: 1, duration: 0.6, onStart: () => audio.sfx('boot') }, 0.4)
        .fromTo(q('.js-slot'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3, stagger: 0.06 }, 0.9)
    }
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <MultiverseTree ctl={ctl} className="js-tree invisible absolute inset-0" />
      <p className="js-back invisible absolute inset-x-0 top-[10cqh] text-center font-hud text-[1.2cqw] font-bold uppercase text-[#CFF5DA]">Regreso a Tierra-616</p>
      <div className="pointer-events-none absolute inset-x-0 top-[24cqh] mx-auto size-[40cqh]">
        <div className="js-earth invisible absolute inset-0 rounded-full" style={{ background: 'radial-gradient(circle at 35% 30%, #6FB8FF, #1A4AA8 45%, #03102A 75%)', boxShadow: '0 0 6cqw #1E6BFF88, inset -3cqw -2cqw 4cqw #000' }}>
          <div className="absolute inset-[-8%] rounded-full border border-[#9FD0FF]/30" />
          <div className="absolute inset-[-16%] rounded-full border border-dashed border-[#9FD0FF]/20" />
        </div>
      </div>
      <p className="js-616 invisible absolute inset-x-0 top-[70cqh] text-center font-display text-[2.4cqw] uppercase tracking-[0.1em] text-white">
        Tierra-616 · <span style={{ color: ICE }}>Después de Endgame</span>
      </p>

      <div className="js-files absolute inset-x-[5cqw] top-[12cqh]">
        <p className="js-s1 invisible font-hud text-[0.9cqw] font-bold uppercase tracking-[0.35em]" style={{ color: BLUE }}>
          Archivo · Avengers originales
        </p>
        <div className="mt-[2cqh] grid grid-cols-6 gap-[1cqw]" style={{ perspective: '60cqw' }}>
          {ORIGINALS.map((o) => (
            <div key={o.p.id} className="js-file invisible relative">
              <Face p={o.p} className="h-[30cqh] w-full" dim={o.state.startsWith('Fallec')} />
              <p className="mt-[1cqh] font-hud text-[0.8cqw] font-bold uppercase tracking-[0.2em]" style={{ color: o.state.startsWith('Fallec') ? '#F87171' : ICE }}>
                {o.state}
              </p>
              <p className="mt-[0.4cqh] font-body text-[0.88cqw] leading-snug text-white/75">{o.d}</p>
              {o.vacant && (
                <span className="absolute inset-x-0 top-[11cqh] flex justify-center">
                  <span className="js-vacant invisible whitespace-nowrap border-[0.2cqw] border-[#F2B53A] bg-black/70 px-[0.6cqw] font-display text-[1.2cqw] uppercase text-[#F2B53A]" style={{ rotate: '-12deg' }}>
                    Puesto vacante
                  </span>
                </span>
              )}
            </div>
          ))}
        </div>
        <p className="js-s2 invisible mt-[3cqh] font-body text-[1.05cqw] text-white/70">Algunos ya no están. Otros siguen ahí, pero su vida cambió. El equipo de 2012 ya no existe como era.</p>
      </div>

      <div className="js-lines pointer-events-none absolute inset-x-0 top-[30cqh] text-center">
        <p className="js-line invisible font-display text-[4cqw] uppercase leading-none text-[#E8EEF6]">Los héroes cambiaron.</p>
        <p className="js-line invisible mt-[2cqh] font-display text-[4cqw] uppercase leading-none" style={{ color: SILVER }}>
          Las amenazas también.
        </p>
        <p className="js-line invisible mt-[3cqh] font-display text-[4.6cqw] uppercase leading-none" style={{ color: BLUE, textShadow: '0 0 2cqw #1E6BFF' }}>
          ¿Quién protegerá ahora la Tierra?
        </p>
      </div>

      <Panel className="js-recruit invisible absolute inset-x-[6cqw] top-[16cqh] px-[2cqw] py-[3cqh]" color={BLUE}>
        <div className="flex items-end justify-between">
          <div>
            <p className="font-mono text-[0.7cqw] uppercase tracking-[0.35em] text-[#9FD0FF]">Interfaz de reclutamiento · Tierra-616</p>
            <p className="mt-[0.5cqh] font-display text-[2.4cqw] uppercase leading-none text-white">Nuevos Avengers · candidatos</p>
          </div>
          <p className="font-hud text-[1cqw] font-bold uppercase tracking-[0.2em] text-white/70">
            {files.length}/{RECRUITS.length} expedientes
          </p>
        </div>
        <div className="mt-[2.4cqh] grid grid-cols-9 gap-[0.7cqw]">
          {RECRUITS.map((r) => {
            const has = files.includes(r.id)
            return (
              <div key={r.id} className="js-slot invisible">
                <div className="relative h-[24cqh] border border-dashed" style={{ borderColor: has ? r.who.color : 'rgb(255 255 255 / 0.2)' }}>
                  {has ? <Face p={r.who} className="absolute inset-0" label={false} /> : <span className="absolute inset-0 grid place-items-center font-display text-[2.6cqw] text-white/15">?</span>}
                </div>
                <p className="mt-[0.6cqh] font-hud text-[0.72cqw] font-bold uppercase leading-tight tracking-[0.1em]" style={{ color: has ? '#fff' : 'rgb(255 255 255 / 0.45)' }}>
                  {has ? r.who.name.split(' / ')[0] : 'Expediente pendiente'}
                </p>
                <p className="mt-[0.2cqh] font-mono text-[0.55cqw] uppercase tracking-[0.1em] text-white/40">{has ? r.role : r.at}</p>
              </div>
            )
          })}
        </div>
        <p className="mt-[3cqh] font-body text-[1.05cqw] leading-snug text-white/80">Los expedientes se irán completando a medida que conozcamos a cada héroe durante este capítulo.</p>
        <p className="mt-[1cqh] font-mono text-[0.65cqw] uppercase tracking-[0.15em] text-[#F2B53A]">Selección educativa de la presentación · no es la formación oficial de los Avengers</p>
      </Panel>
    </div>
  )
}
