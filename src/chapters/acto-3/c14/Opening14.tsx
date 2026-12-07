import { useRef, useState } from 'react'
import { audio } from '../../../engine/audio'
import { useStore } from '../../../lib/createStore'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { HeroArchive } from '../../shared/heroes/HeroArchive'
import { Source, TvaStamp } from '../../shared/tva/TvaKit'
import { CAST } from '../c12/data12'
import { Caveat, Face, Fact, Head12, Panel } from '../c12/kit12'
import { useBeats } from '../c12/useBeats'
import { CLASSIFIED_FILES, VAL_NODES, YELENA_LIFE } from './content14'
import { addTo14, c14, CAST14, CAST_DIR14, PAL14, YELLOW } from './data14'
import { Dossier, Face14, Redacted } from './kit14'

/* ═══════════════════════════════════════════════════════════════
   Escenas 1–4 del Capítulo 14: héroes sin propósito, Yelena Belova,
   los expedientes clasificados y Valentina Allegra de Fontaine.
   Negro, gris industrial y amarillo.
   ═══════════════════════════════════════════════════════════════ */

const STRIPES = { background: 'repeating-linear-gradient(135deg, rgb(232 194 26 / 0.035) 0 2cqw, transparent 2cqw 4cqw)' }

/* ───────────── Escena 1 · Héroes sin propósito ───────────── */

export const PURPOSE_STEPS = 4

export function HeroesWithoutPurpose({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ tl, q, reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL14.ops, mode: 'electric', intensity: 0.22 })
    if (reached(1)) tl.fromTo(q('.js-vac'), { autoAlpha: 0, scale: 1.6 }, { autoAlpha: 1, scale: 1, duration: 0.35, stagger: 0.15, ease: 'back.out(2)' }, 0.2)
    if (reached(3)) tl.to(q('.js-orig, .js-misfits'), { autoAlpha: 0.12, duration: 0.6 }, 0)
  })
  const originals = [
    { p: CAST.tony, vac: true },
    { p: CAST.steve, vac: true },
    { p: CAST.natasha, vac: true },
    { p: CAST.thor, vac: false },
    { p: CAST.bruce, vac: false },
    { p: CAST.clint, vac: false },
  ]
  const misfits = [CAST14.yelena, CAST14.bucky, CAST14.alexei, CAST14.walker, CAST14.ghost, CAST14.bob]
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <div className="pointer-events-none absolute inset-0" style={STRIPES} />
      <Head12 kicker="Escena 1 · Recuperado de los Capítulos 06 y 12" title="Héroes sin propósito" color={YELLOW} />
      <div className="js-orig absolute inset-x-[5cqw] top-[20cqh]">
        <p className="js-s0 invisible font-mono text-[0.65cqw] uppercase tracking-[0.3em] text-white/55">Avengers originales</p>
        <div className="mt-[1cqh] grid grid-cols-6 gap-[0.8cqw]">
          {originals.map((o) => (
            <div key={o.p.id} className="js-s0 invisible relative">
              <Face p={o.p} className="h-[18cqh] w-full" dim={o.vac} />
              {o.vac && (
                <span className="absolute inset-x-0 top-[7cqh] flex justify-center">
                  <span className="js-vac invisible border-[0.18cqw] border-[#E8C21A] bg-black/70 px-[0.4cqw] font-display text-[0.9cqw] uppercase text-[#E8C21A]" style={{ rotate: '-10deg' }}>
                    Vacante
                  </span>
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
      <div className="js-misfits absolute inset-x-[5cqw] top-[50cqh]">
        <p className="js-s2 invisible font-mono text-[0.65cqw] uppercase tracking-[0.3em] text-[#E8C21A]">Archivos clasificados · identidades parcialmente ocultas</p>
        <div className="mt-[1cqh] grid grid-cols-6 gap-[0.8cqw]">
          {misfits.map((p) => (
            <Dossier key={p.id} className="js-s2 invisible" code="CLASIFICADO">
              <Face14 p={p} className="h-[14cqh] w-full" label={false} style={{ filter: 'grayscale(1) contrast(1.2) brightness(0.6)' }} />
              <Redacted lines={2} className="mt-[0.8cqh]" />
            </Dossier>
          ))}
        </div>
      </div>
      <p className="js-s3 invisible absolute inset-x-[6cqw] top-[40cqh] text-center font-display text-[3.6cqw] uppercase leading-tight text-white" style={{ textShadow: `0 0 2cqw ${YELLOW}55` }}>
        No todos los héroes tienen un pasado heroico.
      </p>
    </div>
  )
}

/* ───────────── Escena 2 · Yelena Belova ───────────── */

export const YELENA_STEPS = 6

export function YelenaBelova({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ tl, q, reached }) => {
    for (let n = 0; n < YELENA_LIFE.length; n++) if (reached(n)) tl.to(q('.js-fill'), { scaleX: (n + 1) / YELENA_LIFE.length, duration: 0.8 }, 0)
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Head12 kicker="Escena 2 · Black Widow · Hawkeye" title="Yelena Belova" color="#C8D2E0" />
      <Face14 p={CAST14.yelena} className="js-s0 invisible absolute left-[5cqw] top-[24cqh] h-[50cqh] w-[20cqw]" />
      <div className="absolute left-[29cqw] right-[5cqw] top-[24cqh]">
        <div className="relative h-[0.4cqh] bg-white/10">
          <div className="js-fill absolute inset-0 origin-left" style={{ transform: 'scaleX(0)', background: `linear-gradient(90deg, #C8D2E0, ${YELLOW})` }} />
        </div>
        <div className="mt-[2cqh] space-y-[1.4cqh]">
          {YELENA_LIFE.map((e, i) => (
            <div key={e.t} className={`js-s${i} invisible flex items-start gap-[1.4cqw]`}>
              <span className="w-[9cqw] shrink-0 pt-[0.2cqh] font-mono text-[0.65cqw] uppercase tracking-[0.15em] text-white/45">{e.src}</span>
              <div>
                <p className="font-hud text-[1.05cqw] font-bold uppercase tracking-[0.06em] text-white">{e.t}</p>
                <p className="font-body text-[0.95cqw] leading-snug text-white/75">{e.d}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="js-s5 invisible mt-[2.4cqh] font-regal text-[1.4cqw] italic leading-snug text-[#E8EEF6]">Su historia personal será la clave para entender su conexión con Bob.</p>
      </div>
    </div>
  )
}

/* ───────────── Escena 3 · Los expedientes clasificados ───────────── */

export const FILES_STEPS = 3

export function ClassifiedFiles({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step)
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <div className="pointer-events-none absolute inset-0" style={STRIPES} />
      <Head12 kicker="Escena 3 · Selección de personajes" title="Los expedientes clasificados" color={YELLOW} />
      <HeroArchive files={CLASSIFIED_FILES} dir={CAST_DIR14} accent={YELLOW} onOpen={(id) => addTo14('filesSeen', id)} className="js-s0 invisible absolute inset-x-[4cqw] top-[18cqh] h-[54cqh]" />
      <div className="absolute inset-x-[4cqw] top-[75cqh] grid grid-cols-2 gap-[2cqw]">
        <Panel className="js-s1 invisible px-[1.2cqw] py-[1cqh]" color="#B8D0E8">
          <p className="font-body text-[0.92cqw] leading-snug text-white/85">
            <b className="font-hud uppercase tracking-[0.1em] text-white">Origen de Ghost:</b> en Ant-Man and the Wasp, un accidente cuántico en el laboratorio de su padre dejó a Ava Starr atrapada entre fases de la materia.
          </p>
        </Panel>
        <div className="js-s2 invisible">
          <Caveat color={YELLOW}>Taskmaster aparece al comienzo de la historia, pero no forma parte de la formación final de los New Avengers.</Caveat>
        </div>
      </div>
    </div>
  )
}

/* ───────────── Escena 4 · Valentina Allegra de Fontaine ───────────── */

export const VAL_STEPS = 4

export function ValentinaFile({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [sel, setSel] = useState('val')
  const { filesSeen } = useStore(c14)
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(1)) tl.fromTo(q('.js-link'), { strokeDashoffset: 100 }, { strokeDashoffset: 0, duration: reduced ? 0.3 : 1.2, stagger: 0.12 }, 0.2)
  })
  const node = VAL_NODES.find((n) => n.id === sel)!
  const main = VAL_NODES[0]
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <div className="pointer-events-none absolute inset-0" style={STRIPES} />
      <Head12 kicker="Escena 4 · Directora de la CIA" title="Valentina Allegra de Fontaine" color={YELLOW} />
      <div className="js-s0 invisible absolute left-[4cqw] top-[18cqh] h-[64cqh] w-[56cqw] border border-[#E8C21A]/25 bg-black/50">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
          {VAL_NODES.slice(1).map((n) => (
            <line key={n.id} className="js-link" x1={main.x} y1={main.y} x2={n.x} y2={n.y} stroke={n.id === 'sentry' ? '#FF6A4A' : YELLOW} strokeOpacity="0.7" strokeDasharray="100" strokeDashoffset="100" pathLength={100} vectorEffect="non-scaling-stroke" style={{ strokeWidth: 1.5 }} />
          ))}
        </svg>
        {VAL_NODES.map((n) => (
          <button key={n.id} type="button" onClick={(e) => (setSel(n.id), audio.sfx('scan'), e.currentTarget.blur())} className="absolute -translate-x-1/2 -translate-y-1/2 border px-[0.7cqw] py-[0.5cqh] font-hud text-[0.8cqw] font-bold uppercase tracking-[0.08em] text-white" style={{ left: `${n.x}%`, top: `${n.y}%`, borderColor: sel === n.id ? YELLOW : 'rgb(232 194 26 / 0.35)', background: n.id === 'sentry' ? '#3a0a06' : sel === n.id ? 'rgb(232 194 26 / 0.2)' : 'rgb(0 0 0 / 0.75)' }}>
            {n.id === 'sentry' ? '█ ' : ''}
            {n.name}
          </button>
        ))}
      </div>
      <div className="absolute right-[4cqw] top-[18cqh] w-[34cqw] space-y-[1.6cqh]">
        <div className="js-s0 invisible flex gap-[1cqw]">
          <Face14 p={CAST14.valentina} className="h-[18cqh] w-[8.5cqw] shrink-0" />
          <Face14 p={CAST14.mel} className="h-[18cqh] w-[8.5cqw] shrink-0" />
        </div>
        <Dossier className="js-s1 invisible" title={node.name} code="Toca un nodo">
          <p key={node.id} className="font-body text-[1cqw] leading-snug text-white/85">{node.d}</p>
        </Dossier>
        <Fact className="js-s2 invisible" t="Bajo presión" d="Unas investigaciones políticas amenazan su posición, y Valentina necesita borrar las pruebas de sus operaciones." color={YELLOW} />
        <Dossier className="js-s3 invisible" title="Proyecto Sentry" code="Acceso restringido">
          <Redacted lines={3} />
          <div className="mt-[1cqh] flex items-center gap-[1cqw]">
            <TvaStamp color="#FF6A4A" rotate={-4}>
              Acceso restringido
            </TvaStamp>
            <Source kind="film" />
          </div>
        </Dossier>
        <p className="js-s1 invisible font-mono text-[0.58cqw] uppercase tracking-[0.15em] text-white/40">Expedientes abiertos en la escena 3: {filesSeen.length}/6</p>
      </div>
    </div>
  )
}
