import { useRef, useState } from 'react'
import { audio } from '../../../engine/audio'
import { useStore } from '../../../lib/createStore'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { Caveat } from '../../acto-3/c12/kit12'
import { useBeats } from '../../acto-3/c12/useBeats'
import { FourMark } from '../../acto-3/c14/kit14'
import { Source } from '../../shared/tva/TvaKit'
import { BAXTER_ZONES, HERBIE_TASKS, INFLUENCE } from './content16'
import { addTo16, BLUEPRINT_BG, btn16, c16, CAST16, CREAM, FF, FRANKLIN, MEDIA16, ORANGE, PAL16, PAPER, REED, sfx16, SKY, SUE } from './data16'
import { Dial, Face16, Head16, Herbie, Official, RetroPanel, RetroTv } from './kit16'

/* ═══════════════════════════════════════════════════════════════
   Escenas 8–10 del Capítulo 16: el Edificio Baxter (distribución
   conceptual), la Fundación Futuro y una nueva vida.
   ═══════════════════════════════════════════════════════════════ */

/* ───────────── Escena 8 · El Edificio Baxter ───────────── */

export const BAXTER_STEPS = 3

export function BaxterBuilding({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [zone, setZone] = useState<string | null>(null)
  const [task, setTask] = useState<string | null>(null)
  const { zonesSeen } = useStore(c16)
  useBeats(root, step, ({ tl, q, reached }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL16.retro, mode: 'cosmic', intensity: 0.12 })
      tl.fromTo(q('.js-floor'), { autoAlpha: 0, x: -20 }, { autoAlpha: 1, x: 0, duration: 0.5, stagger: 0.12 }, 0)
    }
    if (reached(2)) tl.add(() => sfx16('herbie'), 0.2).fromTo(q('.js-herbie'), { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.9, ease: 'back.out(1.6)' }, 0)
  })
  const z = BAXTER_ZONES.find((x) => x.id === zone)
  const t = HERBIE_TASKS.find((x) => x.id === task)
  const floors = [...BAXTER_ZONES].sort((a, b) => b.floor - a.floor)
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={BLUEPRINT_BG}>
      <Head16 kicker="Escena 8 · Sede de la familia" title="El Edificio Baxter" color={SKY} />
      <div className="absolute bottom-[11cqh] left-[8cqw] top-[22cqh] w-[24cqw]">
        <Official src={MEDIA16.baxter} alt="Edificio Baxter" className="absolute inset-0 h-full w-full object-contain opacity-30">
          <span />
        </Official>
        <div className="relative mx-auto h-[7cqh] w-[60%] rounded-t-full border-2 border-b-0 border-[#7EC8E8]/70 bg-[#0B2433]">
          <FourMark className="absolute left-1/2 top-[30%] size-[4cqh] -translate-x-1/2" color={FF} />
        </div>
        <div className="flex h-[calc(100%-7cqh)] flex-col border-2 border-[#7EC8E8]/70">
          {floors.map((f) => (
            <button
              key={f.id}
              type="button"
              disabled={step < 1}
              onClick={(e) => {
                setZone(f.id)
                addTo16('zonesSeen', f.id)
                audio.sfx('select')
                e.currentTarget.blur()
              }}
              className="js-floor invisible relative flex flex-1 items-center justify-between border-b border-[#7EC8E8]/40 px-[1cqw] text-left transition-colors last:border-b-0 hover:bg-[#7EC8E8]/15"
              style={{ background: zone === f.id ? 'rgb(242 166 90 / 0.25)' : undefined }}
            >
              <span className="font-hud text-[0.85cqw] font-bold uppercase tracking-[0.12em] text-[#F6F1E4]">
                {zonesSeen.includes(f.id) ? '✓ ' : ''}
                {f.name}
              </span>
              <span className="font-mono text-[0.55cqw] uppercase tracking-[0.15em] text-[#7EC8E8]">Nivel {f.floor}</span>
            </button>
          ))}
        </div>
        <p className="mt-[0.6cqh] text-center font-mono text-[0.55cqw] uppercase tracking-[0.15em] text-[#FFD8A0]">Distribución conceptual · no es un plano oficial</p>
      </div>
      <div className="js-s1 invisible absolute right-[5cqw] top-[22cqh] w-[40cqw]">
        <RetroPanel title={z ? z.name : 'Explora el edificio'} code={z ? `Nivel ${z.floor}` : `${zonesSeen.length}/${BAXTER_ZONES.length} zonas`} color={SKY}>
          <p className="min-h-[5cqh] font-body text-[1.02cqw] leading-snug text-white/90">{z ? z.d : 'Toca una planta del edificio para abrir su ficha.'}</p>
          <p className="mt-[0.4cqh] font-body text-[0.88cqw] text-white/60">El Edificio Baxter es la sede y el hogar de los Cuatro Fantásticos en Nueva York.</p>
        </RetroPanel>
      </div>
      <div className="js-herbie invisible absolute bottom-[12cqh] right-[5cqw] flex w-[40cqw] items-end gap-[1.2cqw]">
        <Herbie className="h-[22cqh] w-[9cqw] shrink-0" />
        <RetroPanel title="H.E.R.B.I.E." code="Asistente robótico" color={ORANGE} className="flex-1">
          <p className="font-body text-[0.92cqw] leading-snug text-white/85">El robot asistente de la familia: ayuda en el laboratorio y en las tareas de la casa.</p>
          <div className="mt-[0.8cqh] flex flex-wrap gap-[0.3cqw]">
            {HERBIE_TASKS.map((x) => (
              <button key={x.id} type="button" onClick={(e) => (setTask(x.id), sfx16('herbie'), e.currentTarget.blur())} className={btn16} style={{ borderColor: task === x.id ? ORANGE : 'rgb(255 255 255 / 0.25)' }}>
                {x.label}
              </button>
            ))}
          </div>
          <p className="mt-[0.6cqh] min-h-[2.4cqh] font-mono text-[0.68cqw] uppercase tracking-[0.1em] text-[#FFD8A0]">{t ? `▸ ${t.reply}` : '▸ Esperando instrucciones…'}</p>
          <p className="font-mono text-[0.5cqw] uppercase tracking-[0.12em] text-white/40">Diseño del robot: ilustración propia</p>
        </RetroPanel>
      </div>
    </div>
  )
}

/* ───────────── Escena 9 · La Fundación Futuro ───────────── */

export const FOUNDATION_STEPS = 4

function Icon({ id, color }: { id: string; color: string }) {
  const p = { fill: 'none', stroke: color, strokeWidth: 3, strokeLinecap: 'round' as const }
  return (
    <svg viewBox="0 0 60 60" className="h-[45%]" aria-hidden>
      {id === 'science' && (
        <g {...p}>
          <ellipse cx="30" cy="30" rx="24" ry="9" />
          <ellipse cx="30" cy="30" rx="24" ry="9" transform="rotate(60 30 30)" />
          <ellipse cx="30" cy="30" rx="24" ry="9" transform="rotate(-60 30 30)" />
          <circle cx="30" cy="30" r="3" fill={color} />
        </g>
      )}
      {id === 'space' && <path {...p} d="M30 6 Q42 18 40 38 L20 38 Q18 18 30 6 Z M20 38 L12 50 M40 38 L48 50 M30 38 L30 54" />}
      {id === 'coop' && (
        <g {...p}>
          <circle cx="30" cy="30" r="22" />
          <path d="M8 30 L52 30 M30 8 Q18 30 30 52 M30 8 Q42 30 30 52" />
        </g>
      )}
      {id === 'protect' && <path {...p} d="M30 6 L50 14 L48 34 Q44 48 30 54 Q16 48 12 34 L10 14 Z" />}
      {id === 'tech' && (
        <g {...p}>
          <circle cx="30" cy="30" r="10" />
          {Array.from({ length: 8 }, (_, i) => {
            const a = (i / 8) * Math.PI * 2
            return <line key={i} x1={30 + Math.cos(a) * 14} y1={30 + Math.sin(a) * 14} x2={30 + Math.cos(a) * 22} y2={30 + Math.sin(a) * 22} />
          })}
        </g>
      )}
    </svg>
  )
}

export function FutureFoundation({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [ch, setCh] = useState<string | null>(null)
  useBeats(root, step, ({ tl, q, reached }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL16.warm, mode: 'cosmic', intensity: 0.15 })
      tl.fromTo(q('.js-tv'), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.12 }, 0)
    }
    if (reached(1)) tl.add(() => sfx16('tv'), 0)
  })
  const on = step >= 1
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={{ background: 'radial-gradient(ellipse at 50% 30%, #2a2418, #0c0806 75%)' }}>
      <Head16 kicker="Escena 9 · Su influencia en Tierra-828" title="La Fundación Futuro" color={ORANGE} sub="Los Cuatro Fantásticos son las personas más famosas de su mundo." />
      <div className="absolute left-[4cqw] right-[4cqw] top-[27cqh] grid grid-cols-5 gap-[1.4cqw]">
        {INFLUENCE.map((x, i) => (
          <button key={x.id} type="button" disabled={!on} onClick={(e) => (setCh(x.id), sfx16('tv'), e.currentTarget.blur())} className="js-tv invisible text-left">
            <RetroTv className="h-[24cqh] w-full" label={`Canal ${i + 2}`} color={ch === x.id ? ORANGE : '#8A7A5A'}>
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-[0.6cqh] px-[0.6cqw] text-center transition-opacity duration-500" style={{ opacity: on ? 1 : 0.06, background: ch === x.id ? 'radial-gradient(circle, #2a4a5a, #0b1418)' : '#0b1418' }}>
                <Icon id={x.id} color={ch === x.id ? '#FFE2A0' : CREAM} />
                <p className="font-hud text-[0.75cqw] font-bold uppercase leading-tight tracking-[0.08em] text-[#F6F1E4]">{x.name}</p>
              </div>
            </RetroTv>
          </button>
        ))}
      </div>
      <div className="js-s1 invisible absolute bottom-[12cqh] left-[4cqw] w-[44cqw]">
        <RetroPanel title={ch ? INFLUENCE.find((x) => x.id === ch)?.name : 'Sintoniza un canal'} code="Archivo público ficticio" color={ORANGE}>
          <p className="min-h-[4.6cqh] font-body text-[1cqw] leading-snug text-white/90">{ch ? INFLUENCE.find((x) => x.id === ch)?.d : 'Toca un televisor para ver cómo influye la familia en su mundo.'}</p>
          <p className="mt-[0.4cqh] font-mono text-[0.55cqw] uppercase tracking-[0.12em] text-white/45">Emisiones creadas por la presentación · no son escenas de la película</p>
        </RetroPanel>
      </div>
      <div className="js-s2 invisible absolute bottom-[12cqh] right-[4cqw] w-[44cqw]">
        <RetroPanel title="Mole Man y Subterranea" code="Contexto" color="#A8884A">
          <div className="flex gap-[1cqw]">
            <Face16 p={CAST16.mole} className="h-[12cqh] w-[7cqw] shrink-0" label={false} />
            <div>
              <p className="font-body text-[0.92cqw] leading-snug text-white/88">Mole Man gobierna <b className="text-white">Subterranea</b>, un mundo bajo la superficie. Los Cuatro Fantásticos ya se han cruzado con él: su papel volverá a ser importante más adelante en la película.</p>
              <Source kind="film" className="mt-[0.5cqh]" />
            </div>
          </div>
        </RetroPanel>
      </div>
      <div className="js-s3 invisible absolute right-[4cqw] top-[7cqh] w-[34cqw]">
        <Caveat color={ORANGE}>Los canales, titulares y entrevistas de esta escena son ilustraciones; no se atribuyen a la película acontecimientos concretos que no aparecen en ella.</Caveat>
      </div>
    </div>
  )
}

/* ───────────── Escena 10 · Una nueva vida ───────────── */

export const LIFE_STEPS = 4

export function NewLife({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL16.retro, mode: 'cosmic', intensity: 0.12 })
    if (reached(1)) {
      deferAtmosphere({ palette: PAL16.franklin, mode: 'embers', intensity: 0.12 })
      tl.add(() => sfx16('heart'), 0).fromTo(q('.js-warm'), { autoAlpha: 0 }, { autoAlpha: 1, duration: reduced ? 0.3 : 2.4 }, 0).to(q('.js-lab'), { autoAlpha: 0.35, duration: 2 }, 0)
    }
    if (reached(2)) tl.fromTo(q('.js-name'), { autoAlpha: 0, letterSpacing: '0.8em' }, { autoAlpha: 1, letterSpacing: '0.3em', duration: reduced ? 0.3 : 2 }, 0)
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <div className="js-lab absolute bottom-0 left-0 top-0 w-1/2" style={BLUEPRINT_BG}>
        <div className="absolute left-[5cqw] top-[24cqh] grid w-[34cqw] grid-cols-3 gap-[1.4cqw]">
          <Dial value={0.62} label="Energía" color={SKY} />
          <Dial value={0.3} label="Presión" color={SKY} />
          <Dial value={0.81} label="Señal" color={SKY} />
        </div>
        <p className="absolute left-[5cqw] top-[48cqh] w-[34cqw] font-mono text-[0.6cqw] uppercase tracking-[0.2em] text-[#7EC8E8]">Laboratorio · instrumentos ilustrativos</p>
      </div>
      <div className="js-warm invisible absolute inset-0" style={{ background: 'radial-gradient(ellipse at 72% 55%, rgb(255 210 122 / 0.35), transparent 60%)' }}>
        <svg viewBox="0 0 200 160" className="absolute bottom-[12cqh] right-[8cqw] h-[48cqh]" aria-hidden>
          <path d="M40 150 L40 90 Q100 70 160 90 L160 150" fill="none" stroke={CREAM} strokeWidth="3" />
          <path d="M40 100 L160 100 M40 130 L160 130" stroke={CREAM} strokeOpacity="0.5" strokeWidth="2" />
          {Array.from({ length: 9 }, (_, i) => (
            <line key={i} x1={52 + i * 12} y1="100" x2={52 + i * 12} y2="130" stroke={CREAM} strokeOpacity="0.4" strokeWidth="1.5" />
          ))}
          <line x1="100" y1="6" x2="100" y2="40" stroke={CREAM} strokeOpacity="0.6" />
          <line x1="70" y1="40" x2="130" y2="40" stroke={CREAM} strokeOpacity="0.6" />
          {[70, 90, 110, 130].map((x, i) => (
            <g key={x} className="c16-bob" style={{ animationDelay: `${i * 0.4}s` }}>
              <line x1={x} y1="40" x2={x} y2={52 + (i % 2) * 6} stroke={CREAM} strokeOpacity="0.5" />
              <path d={`M${x} ${56 + (i % 2) * 6} l3 6 l6 1 l-5 4 l2 6 l-6 -3 l-6 3 l2 -6 l-5 -4 l6 -1 z`} fill={i % 2 ? FRANKLIN : SKY} />
            </g>
          ))}
        </svg>
      </div>
      <Head16 kicker="Escena 10 · Reed y Sue" title="Una nueva vida" color={FRANKLIN} />
      <div className="js-s1 invisible absolute left-[5cqw] top-[58cqh] w-[40cqw]">
        <RetroPanel color={FRANKLIN}>
          <p className="font-body text-[1.08cqw] leading-snug text-white/92">
            <b style={{ color: SUE }}>Sue</b> y <b style={{ color: REED }}>Reed</b> esperan un hijo. Entre planos, máquinas y experimentos, empieza a prepararse algo mucho más importante: una familia que crece.
          </p>
          <Source kind="film" className="mt-[0.6cqh]" />
        </RetroPanel>
      </div>
      <p className="js-name invisible absolute right-[6cqw] top-[22cqh] font-display text-[3.4cqw] uppercase leading-none" style={{ color: PAPER, textShadow: `0 0 2cqw ${FRANKLIN}` }}>
        Franklin Richards
      </p>
      <div className="js-s3 invisible absolute bottom-[12cqh] left-[5cqw] w-[40cqw] space-y-[0.8cqh]">
        <p className="font-body text-[1cqw] leading-snug text-white/85">La noticia cambia las prioridades de la familia: ahora, lo primero es proteger a quien está por llegar.</p>
        <p className="font-mono text-[0.6cqw] uppercase tracking-[0.15em] text-[#FFD8A0]">Lo que Franklin puede llegar a hacer… lo descubriremos más adelante.</p>
      </div>
    </div>
  )
}
