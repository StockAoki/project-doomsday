import { gsap } from 'gsap'
import { useEffect, useRef, useState } from 'react'
import { unlockAchievement } from '../../../engine/achievements'
import { setAtmosphere } from '../../../engine/atmosphere'
import { audio } from '../../../engine/audio'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { useSteps } from '../../acto-1/c06/useSteps'
import { type Activity, Evaluation } from '../../shared/Evaluation'
import { MultiverseTree } from '../../shared/loki/MultiverseTree'
import { createTreeCtl, setTree } from '../../shared/loki/treeModel'
import { Folder, Source, TvaHead, TvaStamp } from '../../shared/tva/TvaKit'
import { EMERALD, markOnce, PAL10 } from './data10'

/* ═══════════════════════════════════════════════════════════════
   Escenas 31–33 del Capítulo 10: el estado del multiverso, la
   evaluación temporal avanzada y "otros universos existen".
   ═══════════════════════════════════════════════════════════════ */

/* ───────────── Escena 31 · El estado del multiverso ───────────── */

const STATE = [
  { t: 'Sagrada Línea Temporal', before: 'La única línea permitida, protegida por la TVA.', after: 'Ya no es la única: convive con todas las ramas.' },
  { t: 'Ramificaciones', before: 'Se podaban en cuanto aparecían.', after: 'Siguen creciendo, sostenidas por Loki.' },
  { t: 'Variantes', before: 'Consideradas amenazas por existir.', after: 'Personas con derecho a su propia vida.' },
  { t: 'TVA', before: 'Podaba ramas siguiendo a los Guardianes del Tiempo.', after: 'Vigila amenazas, sobre todo las variantes de Aquel que Permanece.' },
  { t: 'Poda', before: 'La herramienta principal de la TVA.', after: 'Deja de ser su misión por defecto.' },
  { t: 'Deslizamiento temporal', before: 'No existía como problema.', after: 'Loki lo domina y lo usa para aprender.' },
  { t: 'Telar Temporal', before: 'Parecía un procesador de tiempo.', after: 'Destruido: era un mecanismo de seguridad.' },
  { t: 'Aquel que Permanece', before: 'Controlaba todo desde la Ciudadela.', after: 'Muerto. Sus variantes siguen siendo una amenaza.' },
  { t: 'Árbol multiversal', before: 'No existía.', after: 'Las líneas temporales forman un árbol sostenido por Loki.' },
  { t: 'Incursiones', before: 'Ya ocurrían en otras realidades (Capítulo 09).', after: 'Siguen siendo posibles: el árbol no inmuniza a nadie.' },
]

export function MultiverseState() {
  const [mode, setMode] = useState<'before' | 'after'>('after')
  const toggle = (m: 'before' | 'after') => {
    setMode(m)
    audio.sfx('select')
    requestAnimationFrame(() => gsap.fromTo('.js-st', { autoAlpha: 0, y: 6 }, { autoAlpha: 1, y: 0, duration: 0.4, stagger: 0.03 }))
  }
  return (
    <div className="relative h-full w-full overflow-hidden">
      <TvaHead code="Archivo actualizado" title="El estado del multiverso" color="#9BE38A" />
      <div className="absolute right-[5cqw] top-[9cqh] flex">
        {(
          [
            ['before', 'Antes de la temporada 2'],
            ['after', 'Después'],
          ] as const
        ).map(([k, l]) => (
          <button key={k} type="button" onClick={(e) => (toggle(k), e.currentTarget.blur())} className="border px-[1cqw] py-[0.6cqh] font-mono text-[0.75cqw] uppercase tracking-[0.15em] text-white" style={{ borderColor: EMERALD, background: mode === k ? `${EMERALD}44` : 'rgb(0 0 0 / 0.6)' }}>
            {l}
          </button>
        ))}
      </div>
      <div className="absolute inset-x-[5cqw] top-[22cqh] grid grid-cols-5 gap-[0.9cqw]">
        {STATE.map((s) => (
          <div key={s.t} className="border-t-[0.25cqw] bg-black/70 px-[0.8cqw] py-[1cqh]" style={{ borderColor: mode === 'after' ? EMERALD : '#FFB43A' }}>
            <p className="font-display text-[1.05cqw] uppercase leading-tight text-white">{s.t}</p>
            <p className="js-st mt-[0.5cqh] font-body text-[0.9cqw] leading-snug text-white/85">{mode === 'after' ? s.after : s.before}</p>
          </div>
        ))}
      </div>
      <div className="absolute inset-x-[5cqw] top-[76cqh] flex items-center gap-[1.2cqw] border border-white/15 bg-black/75 px-[1.2cqw] py-[1cqh]">
        <Source kind="canon" />
        <p className="font-body text-[0.98cqw] leading-snug text-white/80">Preservar las líneas temporales no significa que todas las realidades estén a salvo de amenazas o incursiones. Y nada de esto confirma qué papel tendrá Loki en Avengers: Doomsday.</p>
      </div>
    </div>
  )
}

/* ───────────── Escena 32 · Evaluación temporal avanzada ───────────── */

const EXAM: Activity[] = [
  {
    kind: 'assign',
    title: '¿Viaje temporal o deslizamiento?',
    help: 'Toca cada frase para elegir.',
    options: ['Viaje (Endgame)', 'Deslizamiento (Loki)'],
    items: [
      { id: 'a', label: 'Con trajes y el reino cuántico', answer: 'Viaje (Endgame)' },
      { id: 'b', label: 'Ocurre sin querer, sin máquinas', answer: 'Deslizamiento (Loki)' },
      { id: 'c', label: 'Destino elegido de antemano', answer: 'Viaje (Endgame)' },
      { id: 'd', label: 'El cuerpo se deshilacha entre momentos', answer: 'Deslizamiento (Loki)' },
    ],
    why: 'En Endgame el viaje es planeado y tecnológico. El deslizamiento de Loki es involuntario hasta que aprende a controlarlo.',
  },
  { kind: 'mc', title: '¿Quién es Ouroboros (O.B.)?', options: ['Un juez de la TVA', 'El técnico de Reparaciones y Mejoras, autor del manual', 'Una variante de Loki', 'El jefe de los cazadores'], answer: 1, why: 'O.B. trabaja en Reparaciones y Mejoras y escribió el manual de la TVA.' },
  { kind: 'mc', title: '¿Qué parecía hacer el Telar Temporal?', options: ['Destruir universos', 'Convertir el tiempo en bruto en líneas temporales', 'Abrir portales a otros universos', 'Fabricar puertas naranjas'], answer: 1, why: 'Su función aparente: tejer el tiempo en bruto y convertirlo en líneas temporales.' },
  { kind: 'mc', title: '¿Cuál era su verdadera función?', options: ['Un mecanismo de seguridad que elimina las ramas y deja solo la Sagrada Línea Temporal', 'Un generador de energía para la TVA', 'Un archivo de recuerdos', 'Una prisión para variantes'], answer: 0, why: 'Aquel que Permanece lo diseñó para que, si las ramas lo saturaban, se borrara todo salvo su línea.' },
  { kind: 'mc', title: '¿Quién es Victor Timely?', options: ['Un agente de la TVA', 'Una variante de Aquel que Permanece, inventor del siglo XIX', 'El padre de Mobius', 'El autor del manual'], answer: 1, why: 'Es otra variante de Aquel que Permanece. Recibió de niño el manual de la TVA.' },
  { kind: 'mc', title: '¿Por qué ampliar el Telar no resuelve el problema?', options: ['Porque la TVA no tiene dinero', 'Porque una capacidad finita no puede contener un crecimiento sin límite', 'Porque Loki no sabe repararlo', 'Porque Sylvie lo impide'], answer: 1, why: 'Por mucho que crezca la máquina, las ramas siguen multiplicándose: el infinito no cabe en algo finito.' },
  {
    kind: 'order',
    title: 'Ordena lo que hace Loki',
    items: [
      { id: 'a', label: 'Victor falla al intentar reparar el Telar' },
      { id: 'b', label: 'Loki rebobina e intenta otra vez' },
      { id: 'c', label: 'Pasa siglos aprendiendo' },
      { id: 'd', label: 'El multiplicador funciona, pero no basta' },
      { id: 'e', label: 'Destruye el Telar y sostiene las ramas' },
    ],
    shuffled: ['d', 'a', 'e', 'c', 'b'],
    why: 'Fracaso → intentos → siglos de aprendizaje → éxito técnico insuficiente → el sacrificio final.',
  },
  { kind: 'mc', title: '¿Qué decide Loki al final?', options: ['Ocupar la Ciudadela y podar ramas', 'Volver a Asgard', 'Destruir el Telar y sostener él mismo las líneas temporales', 'Matar a Sylvie'], answer: 2, why: 'Renuncia a su vida y a sus amigos para sostener las ramas y que nadie tenga que podarlas.' },
  { kind: 'mc', title: '¿Qué forman las líneas temporales sostenidas por Loki?', options: ['Una espiral', 'Un árbol multiversal, inspirado en Yggdrasil', 'Un círculo cerrado', 'Una sola línea dorada'], answer: 1, why: 'Una estructura con forma de árbol, con Loki en un trono en su centro.' },
  {
    kind: 'assign',
    title: 'La TVA: ¿antes o ahora?',
    help: 'Toca cada frase para elegir.',
    options: ['Antes', 'Ahora'],
    items: [
      { id: 'a', label: 'Poda cualquier ramificación', answer: 'Antes' },
      { id: 'b', label: 'Vigila a las variantes de Aquel que Permanece', answer: 'Ahora' },
      { id: 'c', label: 'Obedece a los Guardianes del Tiempo', answer: 'Antes' },
      { id: 'd', label: 'Deja que las ramas existan', answer: 'Ahora' },
    ],
    why: 'La TVA pasa de podar por norma a vigilar amenazas concretas.',
  },
]

export function TemporalExam(props: SceneComponentProps) {
  return <Evaluation {...props} activities={EXAM} scoreId="c10-telar" kicker="Evaluación temporal avanzada" accent={EMERALD} verdicts={['Perfecto. Protectora de las líneas temporales.', 'Muy bien. Loki estaría orgulloso.', 'Lo importante es entenderlo: repasa abajo lo que faltó.']} onDone={() => unlockAchievement('protectora-lineas', { replay: true })} />
}

/* ───────────── Escena 33 · Otros universos existen ───────────── */

export const OTHERS_STEPS = 5

export function OtherUniverses({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [ctl] = useState(() => createTreeCtl({ growth: 1, zoom: 20, throne: 1 }))
  useEffect(() => {
    const z = [20, 32, 38, 38, 38][Math.max(0, Math.min(step, 4))]
    const tw = gsap.to(ctl, { zoom: z, duration: prefersReducedMotion() ? 0.4 : 4, ease: 'power1.inOut' })
    setTree(ctl, { glow: step >= 3 ? 0.5 : 1 })
    return () => {
      tw.kill()
    }
  }, [step, ctl])
  useSteps(
    root,
    step,
    ({ tl, q, reached, instant }) => {
      if (reached(0)) {
        deferAtmosphere({ palette: PAL10.cosmic, mode: 'cosmic', intensity: 0.3 })
        tl.fromTo(q('.js-tree'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.4 })
      }
      if (reached(1)) tl.fromTo(q('.js-win'), { autoAlpha: 0, scale: 0.3 }, { autoAlpha: 1, scale: 1, duration: 0.8, stagger: 0.25 })
      if (reached(2)) tl.fromTo(q('.js-t > *'), { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.8 })
      if (reached(3)) {
        tl.to(q('.js-t, .js-win'), { autoAlpha: 0.15, duration: 0.6 })
          .add(() => {
            markOnce('wadeAt')
            if (!instant) audio.sfx('alarm')
            setAtmosphere({ palette: PAL10.wade })
          })
          .fromTo(q('.js-wade'), { autoAlpha: 0, x: 30 }, { autoAlpha: 1, x: 0, duration: 0.7 })
      }
      if (reached(4)) tl.to(q('.js-wade, .js-t, .js-win'), { autoAlpha: 0, duration: 0.6 }).to(q('.js-tree'), { autoAlpha: 0.3, duration: 0.6 }, '<').fromTo(q('.js-next > *'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.5 })
    },
    { delay: 0.6 },
  )
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <MultiverseTree ctl={ctl} className="js-tree invisible absolute inset-0" />
      {[
        { l: '12cqw', t: '24cqh', c: '#7FC8FF' },
        { l: '76cqw', t: '18cqh', c: '#FF8A6A' },
        { l: '18cqw', t: '62cqh', c: '#B98AF2' },
        { l: '80cqw', t: '60cqh', c: '#F2C14E' },
      ].map((w, i) => (
        <div key={i} className="js-win invisible absolute size-[11cqh] rounded-full" style={{ left: w.l, top: w.t, background: `radial-gradient(circle at 35% 35%, #fff, ${w.c} 45%, #000 75%)`, boxShadow: `0 0 2cqw ${w.c}` }} />
      ))}
      <div className="js-t pointer-events-none absolute inset-x-0 top-[12cqh] text-center">
        <p className="invisible font-display text-[2.6cqw] uppercase leading-none text-white" style={{ textShadow: '0 0 1.4cqw #000' }}>
          Mientras Loki protege las líneas temporales…
        </p>
        <p className="invisible mt-[2cqh] font-display text-[2.6cqw] uppercase leading-none text-[#CFF5DA]" style={{ textShadow: '0 0 1.4cqw #000' }}>
          Otras realidades continúan sus propias historias.
        </p>
      </div>
      <Folder tab="Expediente temporal · nueva anomalía" title="Wade Wilson" className="js-wade invisible absolute right-[6cqw] top-[24cqh] w-[34cqw]" style={{ background: 'linear-gradient(170deg, #F2D84E, #C8302E)' }} stamp={<TvaStamp color="#1a0404">Clasificado</TvaStamp>}>
        <p className="text-[#1a0404]">Se detecta una anomalía relacionada con Wade Wilson en otra realidad.</p>
        <p className="mt-[0.6cqh] pb-[4cqh] text-[#1a0404]/80">Detalles: pendientes. Se abrirán en el Capítulo 11.</p>
      </Folder>
      <div className="js-next pointer-events-none absolute inset-x-0 top-[34cqh] text-center">
        <p className="invisible font-mono text-[1cqw] uppercase tracking-[0.6em] text-[#FFD84A]">A continuación</p>
        <p className="invisible mt-[1.6cqh] font-display text-[2.4cqw] uppercase leading-none text-white/70">Capítulo 11</p>
        <p className="invisible mt-[1cqh] font-display text-[4.6cqw] uppercase leading-none text-white" style={{ textShadow: '0 0 2.4cqw #E8322E' }}>
          Otros universos están en peligro
        </p>
      </div>
      <p className="pointer-events-none absolute left-[5cqw] top-[7cqh] font-mono text-[0.75cqw] uppercase tracking-[0.3em] text-[#9BE38A]">Las ramas resaltadas no tienen todavía identificadores oficiales</p>
    </div>
  )
}
