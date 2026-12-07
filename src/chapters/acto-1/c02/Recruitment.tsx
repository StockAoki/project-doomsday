import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { useRef, useState } from 'react'
import { EASE } from '../../../animations/presets'
import { audio } from '../../../engine/audio'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { Corners } from '../../../scenes/kit/Kit'
import { usePrevStep, useStepReveal } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { HelicarrierShape } from './Helicarrier'
import { HEROES, type HeroId } from './heroData'
import { Emblem } from './heroes'

/* ═══════════════════════════════════════════════════════════════
   Escena 2 · Activando la iniciativa Avengers
   Interfaz táctica de reclutamiento con el Helicarrier al centro.
   0  Helicarrier · centro de operaciones
   1  Nick Fury reactiva la Iniciativa (barrido de radar)
   2…7 Reclutamiento de cada héroe (clic para abrir su expediente)
   ═══════════════════════════════════════════════════════════════ */

interface Recruit {
  id: HeroId
  /** Posición de la ficha en el viewBox 1000×825. */
  x: number
  y: number
  status: string
  how: string
  role: string
  compromised?: boolean
}

const RECRUITS: Recruit[] = [
  { id: 'widow', x: 90, y: 600, status: 'Reclutada', how: 'Coulson la llama en plena misión en Rusia. Fury le encarga una tarea delicada: traer a Banner.', role: 'Espía y negociadora' },
  { id: 'hulk', x: 255, y: 680, status: 'Reclutado', how: 'Natasha lo encuentra en Calcuta, India, trabajando como médico. Fury necesita a Banner, el experto en rayos gamma, para rastrear el Teseracto.', role: 'Científico gamma' },
  { id: 'cap', x: 420, y: 720, status: 'Reclutado', how: 'Fury lo visita en un gimnasio. Steve aún intenta adaptarse a un mundo que no reconoce.', role: 'Líder en el campo' },
  { id: 'iron-man', x: 580, y: 720, status: 'Reclutado', how: 'Coulson lleva los expedientes a la Torre Stark. Tony acepta… a su manera.', role: 'Consultor y armamento' },
  { id: 'thor', x: 745, y: 680, status: 'Por su cuenta', how: 'Nadie lo llama: llega desde Asgard para llevarse a su hermano y responder por sus crímenes.', role: 'Aliado asgardiano' },
  { id: 'hawkeye', x: 910, y: 600, status: 'Comprometido', how: 'No responde a la llamada: está bajo el control mental de Loki.', role: 'Arquero · fuera de servicio', compromised: true },
]

export const RECRUIT_STEPS = RECRUITS.length + 2

const ORIGIN = { x: 500, y: 300 }
const RED = '#FF5A5F'

export function Recruitment({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const prevRef = usePrevStep()
  const [picked, setPicked] = useState<{ index: number; atStep: number } | null>(null)
  useStepReveal(root, step)

  const recruited = Math.min(Math.max(step - 1, 0), RECRUITS.length)
  const latest = recruited - 1
  const shown = picked && picked.atStep === step ? picked.index : latest
  const r = shown >= 0 ? RECRUITS[shown] : null

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const reduced = prefersReducedMotion()
      const from = prevRef.current
      prevRef.current = step
      const reached = (n: number) => from < n && step >= n

      if (reached(0)) {
        gsap.fromTo(q('.js-carrier'), { autoAlpha: 0, y: reduced ? 0 : 60 }, { autoAlpha: 1, y: 0, duration: 2.4, ease: EASE.cine, delay: 0.3 })
        gsap.to(q('.js-rotor'), { rotation: 360, transformOrigin: '50% 50%', duration: reduced ? 4 : 0.6, repeat: -1, ease: 'none' })
        if (!reduced) gsap.to(q('.js-carrier-float'), { y: -6, duration: 3, repeat: -1, yoyo: true, ease: 'sine.inOut' })
        gsap.fromTo(q('.js-carrier-label'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1, delay: 1.6 })
      }
      if (reached(1)) {
        audio.sfx('scan')
        gsap.fromTo(q('.js-radar'), { autoAlpha: 0, scale: 0.6, transformOrigin: '50% 50%' }, { autoAlpha: 1, scale: 1, duration: 1.2, ease: EASE.cine })
        gsap.to(q('.js-radar-sweep'), { rotation: 360, svgOrigin: `${ORIGIN.x} ${ORIGIN.y - 120}`, duration: 4, repeat: -1, ease: 'none' })
        gsap.fromTo(q('.js-slot-ghost'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6, stagger: 0.08, delay: 0.4 })
      }
      const before = Math.min(Math.max(from - 1, 0), RECRUITS.length)
      for (let i = before; i < recruited; i++) {
        const rc = RECRUITS[i]
        const tl = gsap.timeline({ delay: from < 0 ? 1 + i * 0.25 : 0.1 })
        tl.fromTo(q(`.js-link-${i}`), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: reduced ? 0.2 : 0.9, ease: 'power2.inOut' })
          .fromTo(q(`.js-slot-${i}`), { autoAlpha: 0, scale: 0.6 }, { autoAlpha: 1, scale: 1, duration: 0.7, ease: 'back.out(2)' }, '-=0.2')
          .fromTo(q(`.js-slot-${i} .js-status`), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2, repeat: rc.compromised ? 5 : 1, yoyo: true }, '-=0.3')
          .set(q(`.js-slot-${i} .js-status`), { autoAlpha: 1 })
        if (rc.compromised) tl.set(q(`.js-link-${i}`), { attr: { 'stroke-dasharray': '0.012 0.012' } })
        if (from >= 0) tl.add(() => audio.sfx(rc.compromised ? 'wrong' : 'unlock'), 0.6)
      }
    },
    { scope: root, dependencies: [step] },
  )

  // Expediente seleccionado
  useGSAP(
    () => {
      if (!r) return
      const reduced = prefersReducedMotion()
      gsap.fromTo(
        '.js-dossier > *',
        { autoAlpha: 0, x: reduced ? 0 : -16 },
        { autoAlpha: 1, x: 0, duration: 0.7, stagger: 0.07, ease: EASE.cine, delay: 0.2 },
      )
    },
    { scope: root, dependencies: [shown] },
  )

  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      {/* Cuadrícula táctica */}
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            'linear-gradient(rgb(143 184 255 / 0.07) 1px, transparent 1px), linear-gradient(90deg, rgb(143 184 255 / 0.07) 1px, transparent 1px)',
          backgroundSize: '4cqw 4cqw',
          maskImage: 'radial-gradient(ellipse at 65% 45%, black 30%, transparent 75%)',
        }}
      />

      {/* Columna izquierda */}
      <div className="absolute left-[5cqw] top-[10cqh] w-[30cqw]">
        <p data-at={0} data-fx="fade" className="reveal-block font-hud text-[0.9cqw] font-bold uppercase tracking-[0.5em] text-[var(--act-glow)]">
          S.H.I.E.L.D. · Reclutamiento
        </p>
        <h2 data-at={0} data-fx="mask" className="reveal-block mt-[1cqh] font-display text-[3.8cqw] uppercase leading-[0.95] text-white">
          Activando la iniciativa
        </h2>
        <p data-at={1} data-fx="rise" className="reveal-block mt-[2.4cqh] font-body text-[1.45cqw] font-light leading-snug text-white/80">
          Ante la amenaza de Loki, <strong className="font-semibold text-white">Nick Fury</strong> reúne a las personas más extraordinarias del planeta.
        </p>

        <div className="mt-[4cqh] min-h-[34cqh]">
          {r && (
            <div key={shown} className="js-dossier relative border-l-2 pl-[1.4cqw]" style={{ borderColor: r.compromised ? RED : HEROES[r.id].color }}>
              <p className="font-hud text-[0.8cqw] font-bold uppercase tracking-[0.45em]" style={{ color: r.compromised ? RED : HEROES[r.id].color }}>
                Expediente {String(shown + 1).padStart(2, '0')} · {r.status}
              </p>
              <p className="mt-[1cqh] font-display text-[2.8cqw] uppercase leading-none text-white">{HEROES[r.id].alias}</p>
              <p className="mt-[0.6cqh] font-hud text-[1cqw] font-semibold uppercase tracking-[0.25em] text-white/55">{HEROES[r.id].name}</p>
              <p className="mt-[1.8cqh] font-body text-[1.35cqw] font-light leading-snug text-white/85">{r.how}</p>
              <p className="mt-[1.8cqh] font-hud text-[0.8cqw] font-bold uppercase tracking-[0.4em] text-white/45">
                Rol · <span className="text-white/80">{r.role}</span>
              </p>
            </div>
          )}
        </div>
        {recruited > 0 && (
          <p className="font-hud text-[0.75cqw] uppercase tracking-[0.35em] text-doom-silver/40">Clic en un expediente para revisarlo</p>
        )}
      </div>

      {/* Mapa de operaciones */}
      <div className="absolute right-[2cqw] top-[6cqh] h-[88cqh] w-[60cqw]">
        <svg viewBox="0 0 1000 825" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden>
          <defs>
            <radialGradient id="c02-mist">
              <stop offset="0" stopColor="#8FB8FF" stopOpacity="0.16" />
              <stop offset="1" stopColor="#8FB8FF" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="c02-sweep" x1="0" x2="1">
              <stop offset="0" stopColor="#8FB8FF" stopOpacity="0" />
              <stop offset="1" stopColor="#8FB8FF" stopOpacity="0.22" />
            </linearGradient>
          </defs>
          {/* Radar */}
          <g className="js-radar invisible">
            {[150, 260, 360].map((rr) => (
              <circle key={rr} cx={ORIGIN.x} cy={ORIGIN.y - 120} r={rr} fill="none" stroke="#8FB8FF" strokeOpacity="0.3" strokeDasharray="3 9" />
            ))}
            <path className="js-radar-sweep" d={`M${ORIGIN.x} ${ORIGIN.y - 120} L${ORIGIN.x + 360} ${ORIGIN.y - 120} A360 360 0 0 0 ${ORIGIN.x + 312} ${ORIGIN.y - 300} Z`} fill="url(#c02-sweep)" />
          </g>
          {/* Enlaces */}
          {RECRUITS.map((rc, i) => (
            <line
              key={rc.id}
              className={`js-link-${i}`}
              x1={ORIGIN.x}
              y1={ORIGIN.y}
              x2={rc.x}
              y2={rc.y - 70}
              pathLength={1}
              stroke={rc.compromised ? RED : HEROES[rc.id].color}
              strokeOpacity={i < recruited ? 0.65 : 0}
              strokeWidth="1.6"
              strokeDasharray="1"
              strokeDashoffset={1}
            />
          ))}
          {/* Helicarrier */}
          <g className="js-carrier invisible">
            <ellipse cx="500" cy="300" rx="380" ry="46" fill="url(#c02-mist)" />
            <g className="js-carrier-float" transform="translate(155 80) scale(1.15)">
              <HelicarrierShape />
            </g>
          </g>
        </svg>

        <p className="js-carrier-label invisible absolute left-1/2 top-[1cqh] -translate-x-1/2 text-center font-hud text-[0.8cqw] font-bold uppercase tracking-[0.5em] text-[#8FB8FF]">
          Helicarrier · Centro de operaciones
        </p>

        {/* Fichas de reclutamiento */}
        {RECRUITS.map((rc, i) => {
          const hero = HEROES[rc.id]
          const color = rc.compromised ? RED : hero.color
          const isShown = i === shown
          return (
            <div key={rc.id} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${rc.x / 10}%`, top: `${(rc.y / 825) * 100}%` }}>
              <div className="js-slot-ghost invisible absolute inset-0 border border-dashed border-white/15" />
              <button
                type="button"
                disabled={i >= recruited}
                onClick={(e) => {
                  setPicked({ index: i, atStep: step })
                  audio.sfx('select')
                  e.currentTarget.blur()
                }}
                onMouseEnter={() => i < recruited && audio.sfx('hover')}
                className={`js-slot-${i} invisible group relative flex w-[8.4cqw] flex-col items-center border bg-black/60 px-[0.6cqw] pb-[1.2cqh] pt-[1.6cqh] backdrop-blur-sm transition-colors duration-300`}
                style={{ borderColor: isShown ? color : 'rgb(255 255 255 / 0.12)', boxShadow: isShown ? `0 0 2cqw ${color}55` : undefined }}
              >
                <Corners size="0.6cqw" className="border-white/40" />
                <Emblem id={rc.id} color={color} className="size-[3.2cqw] transition-transform duration-300 group-hover:scale-110" />
                <span className="mt-[1cqh] whitespace-nowrap font-display text-[1.05cqw] uppercase leading-none text-white">{hero.alias}</span>
                <span className="js-status mt-[0.7cqh] font-hud text-[0.65cqw] font-bold uppercase tracking-[0.3em]" style={{ color }}>
                  {rc.status}
                </span>
              </button>
            </div>
          )
        })}
      </div>
    </div>
  )
}
