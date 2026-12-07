import { gsap } from 'gsap'
import { useEffect, useRef, useState } from 'react'
import { unlockAchievement } from '../../../engine/achievements'
import { setAtmosphere } from '../../../engine/atmosphere'
import { audio } from '../../../engine/audio'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { useStore } from '../../../lib/createStore'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { useSteps } from '../../acto-1/c06/useSteps'
import { type Activity, Evaluation } from '../../shared/Evaluation'
import { Interference } from '../c07/kit07'
import { MV, MV_PAL } from '../../shared/multiverse/mvTheme'
import { PortalWipe, StarPortal } from '../../shared/multiverse/Portals'
import { ThreatArchive } from '../../shared/multiverse/ThreatArchive'
import { createFlow, RGB, sprout } from '../../shared/tva/timeline'
import { Portrait, Source, TimeFlow, TvaHead } from '../../shared/tva/TvaKit'
import { TVA, TVA_PAL } from '../../shared/tva/tvaTheme'
import { c09, CAST, CAST_DIR, saveOnce } from './data09'

/* ═══════════════════════════════════════════════════════════════
   Escenas 25–30 del Capítulo 09: América controla sus poderes, la
   caída de la Bruja Escarlata, la advertencia de Clea, el archivo
   de amenazas, la evaluación y el colapso temporal hacia c10.
   ═══════════════════════════════════════════════════════════════ */

/* ───────────── Escena 25 · América controla sus poderes ───────────── */

export const CONTROL_STEPS = 4

export function AmericaControl({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useSteps(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: MV_PAL.star, mode: 'cosmic', intensity: 0.35 })
      tl.fromTo(q('.js-am'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.8 })
    }
    if (reached(1)) {
      tl.to(q('.js-am'), { autoAlpha: 0, duration: 0.5 })
        .add(() => setAtmosphere({ palette: { primary: '#5a4a3a', secondary: '#120e0a', accent: '#FFF0E0', glow: '#E8C8A0', base: '#060504' }, mode: 'embers', intensity: 0.2 }))
        .fromTo(q('.js-house'), { autoAlpha: 0 }, { autoAlpha: 1, duration: reduced ? 0.4 : 1.6 })
    }
    if (reached(2)) tl.to(q('.js-boy'), { x: 60, duration: reduced ? 0.3 : 1.2, ease: 'power2.out', stagger: 0.15 }).to(q('.js-w838'), { x: -20, duration: 0.8 }, '<')
    if (reached(3)) tl.to(q('.js-house'), { autoAlpha: 0.15, duration: 1 }).fromTo(q('.js-echo > *'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 1.4, stagger: 0.8 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <PortalWipe star />
      <div className="js-am invisible absolute inset-0">
        <TvaHead code="Wundagore" title="América controla sus poderes" color={MV.star} />
        <div className="absolute left-[6cqw] top-[24cqh] flex w-[40cqw] gap-[1.2cqw]">
          <Portrait p={CAST.america} dir={CAST_DIR} className="h-[28cqh] w-[13cqw] shrink-0" />
          <p className="font-body text-[1.2cqw] leading-snug text-white/90">Strange le dice que confíe en sí misma. América deja de tener miedo de su poder… y por primera vez abre portales cuando ella quiere, para enfrentarse a Wanda.</p>
        </div>
        {[0, 1, 2].map((i) => (
          <StarPortal key={i} open={step === 0} delay={1 + i * 0.4} className={`absolute size-[22cqh] ${['right-[30cqw] top-[18cqh]', 'right-[8cqw] top-[30cqh]', 'right-[22cqw] top-[56cqh]'][i]}`}>
            <div className="h-full w-full" style={{ background: ['#CFE8FF', '#0A3A5A', '#1A0A2A'][i] }} />
          </StarPortal>
        ))}
      </div>
      <div className="js-house invisible absolute inset-0">
        <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
          <rect width="1600" height="900" fill="#1a140e" />
          <rect x="200" y="180" width="260" height="200" fill="#3a2e22" stroke="#5a4a3a" strokeWidth="6" />
          <rect y="720" width="1600" height="180" fill="#120e0a" />
          <g>
            <path d="M420 720 L432 520 Q470 490 508 520 L520 720 Z" fill="#6a1a2a" />
            <circle cx="470" cy="488" r="32" fill="#6a1a2a" />
            <text x="470" y="780" textAnchor="middle" fill="#FF9AAA" fontSize="20" className="font-mono">
              WANDA (616)
            </text>
          </g>
          <g className="js-w838">
            <path d="M1060 720 L1072 520 Q1110 490 1148 520 L1160 720 Z" fill="#8A6A5A" />
            <circle cx="1110" cy="488" r="32" fill="#8A6A5A" />
            <text x="1110" y="780" textAnchor="middle" fill="#FFE0C8" fontSize="20" className="font-mono">
              WANDA (838)
            </text>
          </g>
          {[1220, 1270].map((x, i) => (
            <g key={x} className="js-boy">
              <path d={`M${x - 16} 720 L${x - 12} 620 Q${x} 606 ${x + 12} 620 L${x + 16} 720 Z`} fill={i ? '#7CD8FF' : '#4F86FF'} />
              <circle cx={x} cy="596" r="16" fill={i ? '#7CD8FF' : '#4F86FF'} />
            </g>
          ))}
        </svg>
        <p className="absolute inset-x-[6cqw] top-[8cqh] border-l-[0.3cqw] border-[#FF9AAA] bg-black/70 px-[1.2cqw] py-[1cqh] font-body text-[1.15cqw] leading-snug text-white/90">
          {step <= 1 ? 'América lleva a Wanda ante Billy y Tommy de Tierra-838, los hijos que ella tanto deseaba.' : 'Los niños sienten miedo al verla: gritan y se esconden detrás de su madre, la Wanda de 838. Wanda comprende el daño que está causando.'}
        </p>
      </div>
      <div className="js-echo pointer-events-none absolute inset-x-[14cqw] top-[30cqh] text-center">
        <p className="invisible font-regal text-[2.2cqw] leading-snug text-white/90">En Westview, Wanda creó a sus hijos a la fuerza.</p>
        <p className="invisible mt-[2.4cqh] font-regal text-[2.2cqw] leading-snug text-white/90">Aquí, por fin, ve que no puede arrebatárselos a otra madre.</p>
        <p className="invisible mt-[2.4cqh] font-body text-[1.1cqw] italic text-[#FF9AAA]">Conecta con el final de WandaVision (Capítulo 07): otra despedida.</p>
      </div>
    </div>
  )
}

/* ───────────── Escena 26 · La caída de la Bruja Escarlata ───────────── */

export const FALL_STEPS = 4

export function ScarletFall({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useSteps(root, step, ({ tl, q, reached, reduced, instant }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: MV_PAL.scarlet, mode: 'embers', intensity: 0.3 })
      tl.fromTo(q('.js-mount'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.2 })
        .add(() => !instant && audio.sfx('thunder'))
        .to(q('.js-rock'), { y: () => gsap.utils.random(200, 420), rotation: () => gsap.utils.random(-60, 60), duration: reduced ? 0.4 : 2.4, ease: 'power2.in', stagger: 0.08, transformOrigin: '50% 50%', smoothOrigin: false })
    }
    if (reached(1)) tl.to(q('.js-mount'), { autoAlpha: 0.2, duration: 0.6 }).fromTo(q('.js-books'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5 }).to(q('.js-bk'), { autoAlpha: 0, scale: 0.4, filter: 'brightness(3)', duration: reduced ? 0.3 : 0.9, stagger: { each: 0.08, from: 'random' } }, '+=0.6')
    if (reached(2)) tl.to(q('.js-books'), { autoAlpha: 0, duration: 0.5 }).fromTo(q('.js-end'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 1 })
    if (reached(3)) tl.to(q('.js-end'), { autoAlpha: 0, duration: 0.5 }).fromTo(q('.js-fact'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.3 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Interference color={MV.scarlet} />
      <TvaHead code="Monte Wundagore" title="La caída de la Bruja Escarlata" color="#FF8A9A" />
      <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="js-mount invisible absolute inset-0 h-full w-full" aria-hidden>
        <rect width="1600" height="900" fill="#14060a" />
        <path d="M300 900 L700 260 L820 320 L920 220 L1300 900 Z" fill="#2a0e14" />
        {Array.from({ length: 16 }, (_, i) => (
          <path key={i} className="js-rock" d={`M${620 + (i % 6) * 60} ${300 + Math.floor(i / 6) * 70} l40 6 l-8 36 l-36 -6 z`} fill="#3a141c" stroke="#D8203B" strokeOpacity="0.4" />
        ))}
        <circle cx="810" cy="300" r="140" fill="#D8203B" opacity="0.18" />
      </svg>
      <p className="absolute inset-x-[5cqw] top-[22cqh] max-w-[44cqw] font-body text-[1.15cqw] leading-snug text-white/90">{step === 0 ? 'Wanda decide destruir el Darkhold en todas las realidades y derrumba el monte Wundagore desde dentro.' : ''}</p>
      <div className="js-books invisible absolute inset-x-[10cqw] top-[26cqh]">
        <p className="mb-[2cqh] text-center font-body text-[1.15cqw] text-white/85">Todas las copias del Darkhold, en todos los universos, desaparecen.</p>
        <div className="grid grid-cols-8 gap-[1.2cqw]">
          {Array.from({ length: 16 }, (_, i) => (
            <div key={i} className="js-bk mx-auto h-[12cqh] w-[8cqh] rounded-sm border border-[#5a1a1a] bg-gradient-to-br from-[#3a0a0a] to-[#0a0202]" style={{ boxShadow: '0 0 1.6cqw #D8203B88' }} />
          ))}
        </div>
      </div>
      <div className="js-end invisible pointer-events-none absolute inset-x-[16cqw] top-[34cqh] text-center">
        <p className="font-regal text-[2.2cqw] leading-snug text-white/90">El monte se derrumba sobre ella.</p>
        <p className="mt-[2cqh] font-body text-[1.2cqw] italic text-white/70">La película termina su historia ahí, sin mostrar más.</p>
      </div>
      <div className="absolute inset-x-[5cqw] top-[30cqh] grid grid-cols-2 gap-[2cqw]">
        <div className="js-fact invisible border-t-[0.3cqw] border-[#34D399] bg-black/80 px-[1.4cqw] py-[1.4cqh]">
          <Source kind="film" />
          <ul className="mt-[1cqh] space-y-[0.8cqh] font-body text-[1.08cqw] text-white/90">
            <li>· Wanda destruye el Darkhold en todas las realidades.</li>
            <li>· Wundagore se derrumba mientras ella está dentro.</li>
            <li>· Comprende el daño que ha causado.</li>
          </ul>
        </div>
        <div className="js-fact invisible border-t-[0.3cqw] border-[#F87171] bg-black/80 px-[1.4cqw] py-[1.4cqh]">
          <Source kind="theory" />
          <ul className="mt-[1cqh] space-y-[0.8cqh] font-body text-[1.08cqw] text-white/90">
            <li>· Si Wanda sobrevivió o no.</li>
            <li>· Si volverá en Avengers: Doomsday: no está confirmado oficialmente.</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

/* ───────────── Escena 27 · La advertencia de Clea ───────────── */

export const CLEA_STEPS = 5

export function CleaWarning({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const saved = useStore(c09).cleaAt
  useSteps(
    root,
    step,
    ({ tl, q, reached, reduced, instant }) => {
      if (reached(0)) {
        deferAtmosphere({ palette: { primary: '#2a2a3a', secondary: '#08080c', accent: '#E0E4FF', glow: '#9AA8D8', base: '#040406' }, mode: 'embers', intensity: 0.15 })
        tl.fromTo(q('.js-street'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.2 }).fromTo(q('.js-eye'), { scaleY: 0, autoAlpha: 0 }, { scaleY: 1, autoAlpha: 1, duration: reduced ? 0.3 : 1.4, ease: 'power2.out', transformOrigin: '50% 50%', smoothOrigin: false }, '+=1')
      }
      if (reached(1)) tl.add(() => setAtmosphere({ palette: MV_PAL.dark, mode: 'cosmic', intensity: 0.3 })).fromTo(q('.js-clea'), { autoAlpha: 0, x: 30 }, { autoAlpha: 1, x: 0, duration: 1 })
      if (reached(2)) tl.add(() => !instant && audio.sfx('alarm')).fromTo(q('.js-l1'), { autoAlpha: 0, scale: 1.08 }, { autoAlpha: 1, scale: 1, duration: 0.8 })
      if (reached(3)) tl.fromTo(q('.js-l2'), { autoAlpha: 0, scale: 1.08 }, { autoAlpha: 1, scale: 1, duration: 0.8 })
      if (reached(4)) {
        tl.add(() => saveOnce('cleaAt'))
          .to(q('.js-l1, .js-l2, .js-street, .js-clea'), { autoAlpha: 0.03, duration: 0.6 })
          .fromTo(q('.js-tear'), { autoAlpha: 0, scaleY: 0.02 }, { autoAlpha: 1, scaleY: 1, duration: reduced ? 0.3 : 1.6, ease: 'power3.out' })
          .fromTo(q('.js-dark-t'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.8 })
      }
    },
    { delay: 0.8 },
  )
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="js-street invisible absolute inset-0 h-full w-full" aria-hidden>
        <rect width="1600" height="900" fill="#0a0a10" />
        {Array.from({ length: 12 }, (_, i) => (
          <rect key={i} x={i * 140} y={300 + ((i * 97) % 200)} width="120" height="700" fill="#12121c" />
        ))}
        <path d="M770 760 L780 560 Q800 536 820 560 L830 760 Z" fill="#1e1e2a" />
        <circle cx="800" cy="528" r="26" fill="#1e1e2a" />
        <ellipse className="js-eye" cx="800" cy="512" rx="8" ry="4" fill="#B04AFF" style={{ filter: 'drop-shadow(0 0 6px #B04AFF)' }} />
      </svg>
      <p className="pointer-events-none absolute left-[5cqw] top-[8cqh] font-mono text-[0.8cqw] uppercase tracking-[0.3em] text-[#C8B8FF]">Escena a mitad de créditos · Tierra-616</p>
      <p className="pointer-events-none absolute left-[5cqw] top-[12cqh] max-w-[40cqw] font-body text-[1.1cqw] leading-snug text-white/85">{step === 0 ? 'De vuelta en su universo, a Strange se le abre un tercer ojo en la frente: una consecuencia de haber usado el Darkhold.' : ''}</p>
      <div className="js-clea invisible absolute right-[6cqw] top-[16cqh] flex w-[32cqw] gap-[1.2cqw] border-l-[0.3cqw] border-[#B04AFF] bg-black/75 px-[1.2cqw] py-[1.2cqh]">
        <Portrait p={CAST.clea} dir={CAST_DIR} className="h-[20cqh] w-[9cqw] shrink-0" />
        <div>
          <p className="font-display text-[2cqw] uppercase leading-none text-white">Clea</p>
          <p className="mt-[0.8cqh] font-body text-[1.02cqw] leading-snug text-white/85">Una hechicera desconocida aparece de repente y se dirige a Strange.</p>
        </div>
      </div>
      <div className="pointer-events-none absolute inset-x-0 top-[50cqh] text-center">
        <p className="js-l1 invisible font-display text-[4cqw] uppercase leading-none text-white" style={{ textShadow: '0 0 2cqw #B04AFF' }}>
          Has provocado una incursión.
        </p>
        <p className="js-l2 invisible mt-[2cqh] font-display text-[4cqw] uppercase leading-none text-[#E8C8FF]" style={{ textShadow: '0 0 2cqw #B04AFF' }}>
          Tenemos que arreglarla.
        </p>
      </div>
      <div className="js-tear invisible absolute left-1/2 top-[14cqh] h-[56cqh] w-[16cqw] -translate-x-1/2" style={{ background: 'radial-gradient(ellipse, #F0C8FF, #B04AFF 40%, #3a0a5a 70%, transparent 72%)', filter: 'drop-shadow(0 0 3cqw #B04AFF)', clipPath: 'polygon(50% 0%, 70% 20%, 62% 45%, 80% 70%, 50% 100%, 22% 72%, 38% 46%, 28% 20%)' }} />
      <div className="js-dark-t invisible absolute inset-x-[10cqw] top-[74cqh] text-center">
        <p className="font-body text-[1.15cqw] leading-snug text-white/90">Clea abre un portal hacia la Dimensión Oscura. Strange la sigue. Lo que ocurre después no se ha contado todavía.</p>
        <p className="mt-[1cqh] font-mono text-[0.7cqw] uppercase tracking-[0.2em] text-[#C8B8FF]">◆ Conexión pendiente hacia el Acto V{saved ? ' · guardada' : ''}</p>
      </div>
    </div>
  )
}

/* ───────────── Escena 28 · Archivo de amenazas multiversales ───────────── */

export function ThreatFile() {
  useEffect(() => saveOnce('archiveAt'), [])
  return (
    <div className="relative h-full w-full overflow-hidden">
      <Interference color={MV.violet} />
      <TvaHead code="De Loki a Multiverse of Madness" title="Archivo de amenazas multiversales" color="#C8B8FF" />
      <p className="absolute right-[5cqw] top-[9cqh] max-w-[34cqw] text-right font-body text-[0.95cqw] text-white/60">Este archivo seguirá disponible en los próximos capítulos.</p>
      <ThreatArchive className="absolute inset-x-[5cqw] bottom-[11cqh] top-[21cqh]" />
    </div>
  )
}

/* ───────────── Escena 29 · Evaluación multiversal ───────────── */

const EXAM: Activity[] = [
  {
    kind: 'assign',
    title: '¿Qué Peter vivió cada historia?',
    help: 'Toca cada frase para elegir.',
    options: ['Peter 1', 'Peter 2', 'Peter 3'],
    items: [
      { id: 'a', label: 'Su mentor fue Tony Stark', answer: 'Peter 1' },
      { id: 'b', label: 'Se enfrentó a Doctor Octopus', answer: 'Peter 2' },
      { id: 'c', label: 'Perdió a Gwen Stacy', answer: 'Peter 3' },
      { id: 'd', label: 'Sus telarañas salen de su cuerpo', answer: 'Peter 2' },
      { id: 'e', label: 'Se enfrentó a Lizard y Electro', answer: 'Peter 3' },
    ],
    why: 'Peter 1 (Holland): Tony Stark. Peter 2 (Maguire): Goblin, Doc Ock, Sandman y telarañas orgánicas. Peter 3 (Garfield): Lizard, Electro y la pérdida de Gwen.',
  },
  {
    kind: 'assign',
    title: '¿De qué continuidad viene cada visitante?',
    help: 'Toca cada villano para elegir.',
    options: ['Sam Raimi', 'Marc Webb'],
    items: [
      { id: 'g', label: 'Green Goblin', answer: 'Sam Raimi' },
      { id: 'o', label: 'Doctor Octopus', answer: 'Sam Raimi' },
      { id: 's', label: 'Sandman', answer: 'Sam Raimi' },
      { id: 'e', label: 'Electro', answer: 'Marc Webb' },
      { id: 'l', label: 'Lizard', answer: 'Marc Webb' },
    ],
    why: 'Goblin, Doc Ock y Sandman vienen de la trilogía de Sam Raimi; Electro y Lizard, de las películas de Marc Webb.',
  },
  { kind: 'mc', title: '¿Cuál es el poder de América Chávez?', options: ['Leer mentes', 'Abrir portales con forma de estrella entre universos', 'Controlar el tiempo', 'Volverse invisible'], answer: 1, why: 'Abre portales en forma de estrella entre universos. Al principio no sabía controlarlos.' },
  {
    kind: 'assign',
    title: '¿Tierra-616 o Tierra-838?',
    help: 'Toca cada frase para elegir.',
    options: ['Tierra-616', 'Tierra-838'],
    items: [
      { id: 'a', label: 'Los Avengers derrotaron a Thanos', answer: 'Tierra-616' },
      { id: 'b', label: 'Los Illuminati derrotaron a Thanos', answer: 'Tierra-838' },
      { id: 'c', label: 'Peggy Carter es Captain Carter', answer: 'Tierra-838' },
      { id: 'd', label: 'Carol Danvers es Captain Marvel', answer: 'Tierra-616' },
    ],
    why: 'Tierra-616 es nuestro universo principal. En Tierra-838 los Illuminati vencieron a Thanos y Peggy es Captain Carter.',
  },
  { kind: 'mc', title: '¿Quién formaba parte de los Illuminati de Tierra-838?', options: ['Wong', 'Reed Richards', 'Clea', 'Ned Leeds'], answer: 1, why: 'Los Illuminati: Mordo, Captain Carter, Black Bolt, Maria Rambeau, Reed Richards y Charles Xavier.' },
  { kind: 'mc', title: '¿Qué es el Dreamwalking?', options: ['Viajar físicamente a otro universo', 'Controlar el cuerpo de una variante en otro universo proyectando la conciencia', 'Soñar con el futuro', 'Abrir un portal de estrella'], answer: 1, why: 'Es magia del Darkhold: la conciencia controla a una variante; el cuerpo original no viaja.' },
  {
    kind: 'assign',
    title: '¿Ramificación o incursión?',
    help: 'Toca cada frase para elegir.',
    options: ['Ramificación', 'Incursión'],
    items: [
      { id: 'a', label: 'Una línea temporal se divide en dos', answer: 'Ramificación' },
      { id: 'b', label: 'Dos universos colisionan', answer: 'Incursión' },
      { id: 'c', label: 'La TVA las podaba en Loki', answer: 'Ramificación' },
      { id: 'd', label: 'Puede destruir uno o ambos universos', answer: 'Incursión' },
    ],
    why: 'Una ramificación se separa de la línea; una incursión es un choque entre universos que ya existen.',
  },
  { kind: 'mc', title: '¿Qué consecuencias tiene el Darkhold?', options: ['Ninguna: es un libro de historia', 'Corrompe a quien lo usa y causa grandes daños', 'Solo funciona en Tierra-838', 'Cura a los villanos'], answer: 1, why: 'Corrompió a Wanda, condenó al Strange de 838 y a Sinister Strange, y dejó un tercer ojo a nuestro Strange.' },
  { kind: 'mc', title: '¿Qué le dice Clea a Strange?', options: ['Que Wanda sigue viva', 'Que ha provocado una incursión y tienen que arreglarla', 'Que debe volver a Kamar-Taj', 'Que América le necesita'], answer: 1, why: '"Has provocado una incursión. Tenemos que arreglarla." Después abre un portal a la Dimensión Oscura.' },
  {
    kind: 'assign',
    title: '¿Confirmado o hipótesis?',
    help: 'Toca cada frase para elegir.',
    options: ['Confirmado', 'Hipótesis'],
    items: [
      { id: 'a', label: 'Las incursiones existen en el MCU', answer: 'Confirmado' },
      { id: 'b', label: 'Todos olvidaron a Peter Parker', answer: 'Confirmado' },
      { id: 'c', label: 'Wanda volverá en Doomsday', answer: 'Hipótesis' },
      { id: 'd', label: 'Los Illuminati de 838 aparecerán en Doomsday', answer: 'Hipótesis' },
    ],
    why: 'Las incursiones y el final de No Way Home aparecen en las películas. El regreso de Wanda o de estos Illuminati en Doomsday no está confirmado.',
  },
]

export function MultiverseExam(props: SceneComponentProps) {
  return <Evaluation {...props} activities={EXAM} scoreId="c09-multiverso" kicker="Evaluación multiversal" accent={MV.violet} verdicts={['Perfecto. Exploradora del multiverso.', 'Muy bien. El multiverso ya no tiene secretos para ti.', 'Lo importante es entenderlo: repasa abajo lo que faltó.']} onDone={() => unlockAchievement('exploradora-multiverso', { replay: true })} />
}

/* ───────────── Escena 30 · El tiempo está colapsando ───────────── */

const TILES = ['#3D8BFF', '#D8203B', '#5AC8FF', '#CFE6FF', '#8E5CFF', '#FF9A2E', '#4FB86A', '#F2C14E']
export const COLLAPSE_STEPS = 5

export function TimeCollapsing({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [model] = useState(() => createFlow({ flow: 1.3 }))
  const [count, setCount] = useState(0)
  const grow = step >= 2
  useEffect(() => {
    if (!grow) return
    const cap = prefersReducedMotion() ? 100 : 260
    let tick = 0
    const id = window.setInterval(() => {
      tick++
      for (let k = 0; k < Math.min(1 + Math.floor(tick / 10), 5) && model.branches.length < cap; k++) {
        const pool = model.branches.filter((b) => b.g > 0.4 && b.depth < 4)
        const parent = !pool.length || Math.random() < 0.2 ? null : pool[Math.floor(Math.random() * pool.length)]
        sprout(model, { parent: parent ? parent.id : null, t: parent ? 0.2 + Math.random() * 0.7 : 0.05 + Math.random() * 0.9, rgb: [RGB.amber, RGB.orange, RGB.gold, RGB.red][Math.floor(Math.random() * 4)], dy: (Math.random() - 0.5) * (parent ? 0.5 : 0.9), speed: 0.4 + Math.random() * 0.4 })
      }
      setCount(model.branches.length)
      if (model.branches.length >= cap) window.clearInterval(id)
    }, 150)
    return () => window.clearInterval(id)
  }, [grow, model])
  useSteps(
    root,
    step,
    ({ tl, q, reached, reduced, instant }) => {
      if (reached(0)) {
        deferAtmosphere({ palette: MV_PAL.cosmic, mode: 'cosmic', intensity: 0.35 })
        tl.fromTo(q('.js-tile'), { autoAlpha: 0, scale: 0.8 }, { autoAlpha: 1, scale: 1, duration: 0.6, stagger: 0.1 })
        if (!reduced) q('.js-tile').forEach((el, i) => gsap.to(el, { y: i % 2 ? 10 : -10, duration: 3 + i * 0.3, yoyo: true, repeat: -1, ease: 'sine.inOut' }))
      }
      if (reached(1)) {
        tl.add(() => setAtmosphere({ palette: TVA_PAL.office, mode: 'tva', intensity: 0.3 }))
          .to(q('.js-tile'), { filter: 'sepia(1) hue-rotate(-20deg) saturate(2) brightness(0.7)', duration: 1, stagger: 0.05 })
          .fromTo(q('.js-tva'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8 })
      }
      if (reached(2)) tl.to(q('.js-tiles'), { autoAlpha: 0, duration: 0.8 }).fromTo(q('.js-flow'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8 }, '<')
      if (reached(3)) {
        tl.add(() => {
          if (!instant) audio.sfx('alarm')
          setAtmosphere({ palette: TVA_PAL.alert })
        }).fromTo(q('.js-alarm > *'), { autoAlpha: 0, x: -20 }, { autoAlpha: 1, x: 0, duration: 0.6, stagger: 0.6 })
      }
      if (reached(4)) tl.to(q('.js-alarm, .js-flow, .js-tva'), { autoAlpha: 0.1, duration: 0.8 }).fromTo(q('.js-next > *'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.5 })
    },
    { delay: 0.6 },
  )
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Interference k={step} color={step >= 1 ? TVA.orange : MV.cosmic} />
      <div className="js-tiles absolute inset-x-[8cqw] top-[16cqh] grid grid-cols-4 gap-[1.4cqw]">
        {TILES.map((c, i) => (
          <div key={c} className="js-tile invisible h-[26cqh] rounded-[0.6cqw] border border-white/15" style={{ background: `radial-gradient(circle at ${30 + (i % 3) * 20}% 40%, ${c}, #05050c 75%)` }} />
        ))}
      </div>
      <div className="js-tva invisible absolute left-[5cqw] top-[6cqh]">
        <p className="font-mono text-[0.8cqw] uppercase tracking-[0.3em] text-[#FFB43A]">● Monitor de la TVA · recuerda el final del Capítulo 08</p>
        <p className="mt-[0.4cqh] font-body text-[1.05cqw] text-white/75">Sin Aquel que Permanece, ya nadie poda las ramas.</p>
      </div>
      <div className="js-flow invisible absolute inset-x-0 bottom-[10cqh] top-[16cqh]">
        <TimeFlow model={model} className="absolute inset-0 h-full w-full" particles={40} />
        <p className="absolute right-[5cqw] top-0 font-mono text-[2cqw] tabular-nums text-[#FFD48A]">{count}</p>
      </div>
      <div className="js-alarm pointer-events-none absolute left-[5cqw] top-[30cqh] space-y-[2cqh]">
        <p className="invisible animate-pulse border-l-[0.4cqw] border-[#E5482E] bg-black/85 px-[1.4cqw] py-[1cqh] font-mono text-[1.6cqw] uppercase tracking-[0.15em] text-[#FFB49A]">⚠ Crecimiento temporal incontrolado</p>
        <p className="invisible border-l-[0.4cqw] border-[#E5482E] bg-black/85 px-[1.4cqw] py-[1cqh] font-mono text-[1.6cqw] uppercase tracking-[0.15em] text-[#FFB49A]">⚠ Estabilidad del sistema comprometida</p>
      </div>
      <div className="js-next pointer-events-none absolute inset-x-0 top-[34cqh] text-center">
        <p className="invisible font-mono text-[1cqw] uppercase tracking-[0.6em] text-[#FFB43A]">A continuación</p>
        <p className="invisible mt-[1.6cqh] font-display text-[2.4cqw] uppercase leading-none text-white/70">Capítulo 10</p>
        <p className="invisible mt-[1cqh] font-display text-[4.8cqw] uppercase leading-none text-white" style={{ textShadow: '0 0 2.4cqw #FF8A00' }}>
          Loki, el protector del multiverso
        </p>
      </div>
    </div>
  )
}
