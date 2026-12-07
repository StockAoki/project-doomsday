import { useRef, useState } from 'react'
import { audio } from '../../../engine/audio'
import { useStore } from '../../../lib/createStore'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { AssetOr } from '../../acto-1/c03/GemIcon'
import { useBeats } from '../../acto-3/c12/useBeats'
import { ARCHIVE16 } from '../../acto-4/c16/content16'
import { c16 } from '../../acto-4/c16/data16'
import { DoomMask } from '../../shared/doom/DoomFigure'
import { OriginTag } from '../../shared/doom/OriginTag'
import { CompareBoard } from '../../shared/heroes/CompareBoard'
import { FILMS, RIVALRY, VILLAIN_ROWS, VILLAINS } from './content17'
import { addTo17, c17, CAST_DIR17, EMERALD, FILM_DIR17, type FreedomView, FRANKLIN17, GOLD17, HELL, PAL17, REED17, setView17, SILVER, SUE17, VALERIA } from './data17'
import { Head17, Imperial, Line17, Motes, Note17 } from './kit17'

/* ═══════════════════════════════════════════════════════════════
   Escenas 16–20 del Capítulo 17: la obsesión con Reed, la familia
   Richards, la filosofía de Doom (opinión de Fio), Thanos / Kang /
   Doom y las adaptaciones cinematográficas.
   ═══════════════════════════════════════════════════════════════ */

/* ───────────── Escena 16 · La obsesión con Reed Richards ───────────── */

export const OBSESSION_STEPS = 3

export function Obsession({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [sel, setSel] = useState(RIVALRY[0].id)
  const { rivalSeen } = useStore(c17)
  const ev = RIVALRY.find((x) => x.id === sel) ?? RIVALRY[0]
  useBeats(root, step, ({ reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL17.emerald, mode: 'doom', intensity: 0.22 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Head17 kicker="Escena 16 · Línea temporal" title="La obsesión con Reed Richards" tag="comic" sub="Doom considera a Reed uno de sus principales rivales intelectuales. Su orgullo le impide reconocer sus propios errores." />
      <div className="js-s0 invisible absolute inset-x-[5cqw] top-[33cqh]">
        <div className="relative h-[10cqh]">
          <div className="absolute inset-x-0 top-1/2 h-[0.25cqh]" style={{ background: `linear-gradient(90deg, ${REED17}, ${EMERALD})` }} />
          <div className="absolute inset-0 flex justify-between">
            {RIVALRY.map((r) => {
              const on = r.id === sel
              return (
                <button
                  key={r.id}
                  type="button"
                  onClick={(e) => {
                    setSel(r.id)
                    addTo17('rivalSeen', r.id)
                    audio.sfx('select')
                    e.currentTarget.blur()
                  }}
                  className="flex w-[13cqw] flex-col items-center justify-center gap-[0.5cqh]"
                >
                  <span className="font-mono text-[0.62cqw] uppercase tracking-[0.15em] text-white/60">{r.when}</span>
                  <span className="size-[1.4cqw] rotate-45 border-2 transition-colors" style={{ borderColor: on ? '#fff' : EMERALD, background: on ? EMERALD : rivalSeen.includes(r.id) ? `${EMERALD}66` : '#020604' }} />
                </button>
              )
            })}
          </div>
        </div>
        <Imperial key={ev.id} className="mx-auto mt-[1.4cqh] w-[52cqw]" title={ev.t} tag="comic">
          <p className="font-body text-[1cqw] leading-snug text-white/90">{ev.d}</p>
        </Imperial>
      </div>
      <div className="js-s1 invisible absolute inset-x-[5cqw] top-[62cqh] grid grid-cols-2 gap-[1.4cqw]">
        <Imperial title="Reed" color={REED17} tag="comic">
          <p className="font-body text-[0.98cqw] leading-snug text-white/90">Busca comprender y solucionar problemas, aunque pueda equivocarse.</p>
        </Imperial>
        <Imperial title="Doom" color={EMERALD} tag="comic">
          <p className="font-body text-[0.98cqw] leading-snug text-white/90">Considera que su inteligencia y su determinación lo convierten en la persona más adecuada para imponer soluciones.</p>
        </Imperial>
      </div>
      <Note17 className="js-s2 invisible absolute bottom-[8cqh] inset-x-[5cqw]">
        Esta rivalidad es fundamental para comprender Secret Wars (Capítulo 19). No se han mostrado acontecimientos previos entre el Reed de Pedro Pascal y el Doom de Robert Downey Jr.
      </Note17>
    </div>
  )
}

/* ───────────── Escena 17 · La familia Richards ───────────── */

export const FAMILY17_STEPS = 4

const FAMILY_IDS: [string, string][] = [
  ['reed-richards', REED17],
  ['sue-storm', SUE17],
  ['franklin-richards', FRANKLIN17],
]

export function RichardsFamily({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const { franklinFileAt, doomAt } = useStore(c16)
  useBeats(root, step, ({ reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL17.retro, mode: 'doom', intensity: 0.15 })
    if (reached(3)) deferAtmosphere({ palette: PAL17.emerald, mode: 'doom', intensity: 0.2 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Head17 kicker="Escena 17 · Expedientes recuperados" title="La familia Richards" tag={['mcu', 'comic']} />
      <div className="js-s0 invisible absolute left-[5cqw] top-[22cqh] grid w-[58cqw] grid-cols-3 gap-[0.8cqw]">
        {FAMILY_IDS.map(([id, color]) => {
          const e = ARCHIVE16.find((x) => x.id === id)
          if (!e) return null
          return (
            <Imperial key={id} title={e.name} tag="mcu" color={color}>
              <p className="font-mono text-[0.52cqw] uppercase tracking-[0.18em]" style={{ color }}>
                Capítulo 16 · Tierra-828{id === 'franklin-richards' && franklinFileAt ? ' · expediente guardado' : ''}
              </p>
              {e.fields.filter((f) => f.label === 'En pantalla' || f.label === 'Al final de la película').map((f) => (
                <p key={f.label} className="mt-[0.4cqh] font-body text-[0.8cqw] leading-snug text-white/82">
                  {f.text}
                </p>
              ))}
            </Imperial>
          )
        })}
      </div>
      <div className="js-s1 invisible absolute right-[4cqw] top-[22cqh] w-[29cqw] space-y-[1cqh]">
        <Imperial title="Valeria Richards" tag="comic" color={VALERIA}>
          <div className="flex gap-[0.8cqw]">
            <div className="relative h-[10cqh] w-[5.4cqw] shrink-0 overflow-hidden border" style={{ borderColor: `${VALERIA}77` }}>
              <AssetOr src={`${CAST_DIR17}/valeria-richards.jpg`} alt="Valeria Richards" className="absolute inset-0 h-full w-full" fallback={<div className="absolute inset-0 grid place-items-center font-display text-[1.4cqw] text-white/90" style={{ background: `radial-gradient(circle, ${VALERIA}66, #04060c 75%)` }}>VR</div>} />
            </div>
            <p className="font-body text-[0.88cqw] leading-snug text-white/88">En los cómics, hija de Reed y Sue. En determinadas historias, Doom desarrolla con ella una relación especial y se convierte en su padrino.</p>
          </div>
        </Imperial>
        <Note17 color={VALERIA}>Valeria no debe considerarse introducida en el MCU por aparecer en los cómics.</Note17>
      </div>
      <div className="js-s2 invisible absolute left-[5cqw] top-[52cqh] w-[58cqw] space-y-[0.6cqh]">
        <p className="font-hud text-[0.95cqw] font-bold uppercase tracking-[0.12em] text-white/80">Una relación narrativa compleja (cómics)</p>
        <Line17 color={REED17}>Reed: su gran rival intelectual.</Line17>
        <Line17 color={SUE17}>Sue: una relación de respeto y tensión a la vez.</Line17>
        <Line17 color={VALERIA}>Los hijos de la familia: en algunas historias, Doom muestra hacia ellos un interés y una protección inesperados.</Line17>
      </div>
      <div className="js-s3 invisible absolute bottom-[8cqh] left-[5cqw] right-[4cqw] grid grid-cols-[auto_1fr] items-center gap-[1.4cqw]">
        <DoomMask className="h-[12cqh] w-[5cqw]" />
        <div className="space-y-[0.8cqh]">
          <p className="font-body text-[0.95cqw] leading-snug text-white/88">
            <OriginTag kind="mcu" className="mr-[0.6cqw]" />
            En First Steps, Doom aparece junto a Franklin en Tierra-828{doomAt ? ' (escena vista por Fio en el Capítulo 16)' : ''}.
          </p>
          <Note17>No se concluye que sus intenciones respecto a Franklin sean las mismas que en otras historias de los cómics.</Note17>
        </div>
      </div>
    </div>
  )
}

/* ───────────── Escena 18 · La filosofía de Doom ───────────── */

export const PHILOSOPHY_STEPS = 4

const VIEWS: { id: FreedomView; t: string }[] = [
  { id: 'no', t: 'No. Proteger a las personas también significa proteger su libertad.' },
  { id: 'depende', t: 'Depende. Buscaría otra forma de protegerlas sin quitarles la libertad.' },
  { id: 'si', t: 'Sí, si fuera la única manera de salvarlo.' },
  { id: 'nose', t: 'Todavía no lo sé.' },
]

function DomeCity({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMax slice" className={className} aria-hidden>
      <rect width="320" height="180" fill="#010302" />
      <path d="M40 170 A120 120 0 0 1 280 170" fill={EMERALD} fillOpacity="0.06" stroke={EMERALD} strokeOpacity="0.6" strokeWidth="1" />
      <path d="M70 170 A90 95 0 0 1 250 170" fill="none" stroke={EMERALD} strokeOpacity="0.2" strokeDasharray="3 5" />
      <g fill="#06100a" stroke={SILVER} strokeOpacity="0.35" strokeWidth="0.6">
        {[64, 84, 100, 120, 196, 214, 232, 252].map((x, i) => (
          <rect key={x} x={x} y={170 - (24 + ((i * 17) % 30))} width="14" height={24 + ((i * 17) % 30)} />
        ))}
        <path d="M150 170 L150 80 L160 60 L170 80 L170 170 Z" />
      </g>
      <circle cx="160" cy="74" r="4" fill={EMERALD} className="c17-pulse" style={{ transformOrigin: '160px 74px' }} />
      <g className="c17-spin" style={{ transformOrigin: '160px 74px' }}>
        <path d="M160 74 L60 150 L80 160 Z" fill={EMERALD} opacity="0.12" />
      </g>
      <g fill={GOLD17} opacity="0.5">
        {Array.from({ length: 24 }, (_, i) => (
          <rect key={i} x={68 + ((i * 37) % 190)} y={130 + ((i * 13) % 34)} width="1.6" height="2" />
        ))}
      </g>
      <rect y="170" width="320" height="10" fill="#030805" />
    </svg>
  )
}

export function DoomPhilosophy({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const { view } = useStore(c17)
  useBeats(root, step, ({ tl, q, reached }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL17.castle, mode: 'doom', intensity: 0.15 })
      tl.fromTo(q('.js-city'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 2.4 }, 0)
    }
    if (reached(2)) tl.to(q('.js-city'), { autoAlpha: 0.35, duration: 1.4 }, 0)
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden bg-[#010302]">
      <div className="js-city invisible absolute inset-x-0 bottom-0 top-[20cqh]">
        <DomeCity className="absolute inset-0 h-full w-full" />
      </div>
      <Head17 kicker="Escena 18 · Reflexión" title="La filosofía de Doom" tag="interp" sub="Una ciudad protegida por tecnología… y sometida a un poder central absoluto (representación conceptual)." />
      <div className="js-s1 invisible absolute right-[5cqw] top-[24cqh] w-[34cqw]">
        <Imperial title="La visión de Victor" tag="comic">
          <div className="space-y-[0.5cqh]">
            <Line17>Cree poseer los conocimientos para resolver problemas que otros no pueden solucionar.</Line17>
            <Line17>Cree que su liderazgo puede proporcionar estabilidad.</Line17>
            <Line17>Busca controlar las circunstancias.</Line17>
            <Line17 color={HELL}>Su orgullo y su ambición lo llevan a imponer decisiones sobre otras personas.</Line17>
          </div>
        </Imperial>
      </div>
      <p className="js-s2 invisible absolute left-[5cqw] top-[30cqh] w-[50cqw] font-regal text-[1.9cqw] font-bold leading-tight text-white" style={{ textShadow: '0 0 1cqw #000' }}>
        ¿Es suficiente salvar un mundo si para hacerlo se elimina la libertad de quienes viven en él?
      </p>
      <div className="js-s3 invisible absolute left-[5cqw] top-[52cqh] w-[50cqw]">
        <div className="grid grid-cols-2 gap-[0.6cqw]">
          {VIEWS.map((v) => {
            const on = view === v.id
            return (
              <button
                key={v.id}
                type="button"
                onClick={(e) => {
                  setView17(v.id)
                  audio.sfx('select')
                  e.currentTarget.blur()
                }}
                className="border px-[1cqw] py-[1cqh] text-left font-body text-[0.92cqw] leading-snug transition-colors"
                style={{ borderColor: on ? GOLD17 : 'rgb(255 255 255 / 0.2)', background: on ? `${GOLD17}26` : 'rgb(0 0 0 / 0.6)', color: on ? '#fff' : 'rgb(255 255 255 / 0.8)' }}
              >
                {v.t}
              </button>
            )
          })}
        </div>
        <p className="mt-[0.8cqh] font-mono text-[0.58cqw] uppercase tracking-[0.15em] text-white/50">{view ? 'Opinión guardada · ' : ''}Reflexión personal de Fio · no hay respuesta correcta</p>
      </div>
      <Note17 className="js-s3 invisible absolute bottom-[8cqh] right-[5cqw] w-[34cqw]">Esta escena invita a reflexionar: no justifica los métodos autoritarios de Doom.</Note17>
    </div>
  )
}

/* ───────────── Escena 19 · Thanos, Kang y Doom ───────────── */

export const VILLAINS_STEPS = 2

export function ThreeVillains({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL17.emerald, mode: 'doom', intensity: 0.2 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Head17 kicker="Escena 19 · Comparación" title="Thanos, Kang y Doom" />
      <div className="js-s0 invisible absolute left-[5cqw] top-[15cqh] flex gap-[0.6cqw]">
        <OriginTag kind="mcu" />
        <span className="font-body text-[0.8cqw] text-white/60">Thanos y Kang</span>
        <OriginTag kind="comic" className="ml-[1cqw]" />
        <span className="font-body text-[0.8cqw] text-white/60">Doom (antecedentes de los cómics)</span>
      </div>
      <CompareBoard className="js-s0 invisible absolute bottom-[19cqh] left-[5cqw] right-[5cqw] top-[20cqh]" items={VILLAINS} rows={VILLAIN_ROWS} cols={3} accent={EMERALD} />
      <p className="js-s0 invisible absolute bottom-[15cqh] left-[5cqw] font-mono text-[0.58cqw] uppercase tracking-[0.15em] text-white/45">Toca el nombre de una fila para resaltarla</p>
      <Note17 className="js-s1 invisible absolute bottom-[8cqh] inset-x-[5cqw]">No existe una clasificación oficial de niveles de poder: esta comparación no dice quién es «más poderoso». Compara objetivos, medios y convicciones.</Note17>
    </div>
  )
}

/* ───────────── Escena 20 · Doom en el cine ───────────── */

export const FILMS17_STEPS = 2

export function DoomOnFilm({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [sel, setSel] = useState(FILMS[0].id)
  const { filmsSeen } = useStore(c17)
  const f = FILMS.find((x) => x.id === sel) ?? FILMS[0]
  useBeats(root, step, ({ reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL17.castle, mode: 'doom', intensity: 0.2 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Motes kind="dust" count={40} power={0.5} />
      <Head17 kicker="Escena 20 · Galería" title="Doom en el cine" tag={['films', 'mcu']} />
      <div className="js-s0 invisible absolute left-[5cqw] right-[5cqw] top-[22cqh] grid grid-cols-4 gap-[1cqw]">
        {FILMS.map((x, i) => {
          const on = x.id === sel
          const mcu = x.tag === 'mcu'
          return (
            <button
              key={x.id}
              type="button"
              onClick={(e) => {
                setSel(x.id)
                addTo17('filmsSeen', x.id)
                audio.sfx('scan')
                e.currentTarget.blur()
              }}
              className="relative h-[34cqh] overflow-hidden border-2 text-left transition-transform hover:-translate-y-[0.4cqh]"
              style={{ borderColor: on ? (mcu ? EMERALD : '#9FB4FF') : 'rgb(255 255 255 / 0.15)' }}
            >
              <AssetOr
                src={`${FILM_DIR17}/${x.id}.jpg`}
                alt={`${x.actor} · ${x.film}`}
                className="absolute inset-0 h-full w-full"
                fallback={
                  <div className="absolute inset-0 grid place-items-center" style={{ background: `radial-gradient(circle at 50% 40%, ${mcu ? EMERALD : '#5A6AA8'}44, #030504 75%)` }}>
                    <DoomMask className="h-[48%] w-[44%]" glow={mcu ? EMERALD : '#9FB4FF'} style={{ filter: `hue-rotate(${i * 20}deg) saturate(${mcu ? 1 : 0.4})` }} />
                  </div>
                }
              />
              <div className="absolute inset-x-0 bottom-0 bg-black/80 px-[0.7cqw] py-[0.6cqh]">
                <p className="font-display text-[1.6cqw] leading-none text-white">{x.year}</p>
                <p className="font-hud text-[0.8cqw] font-bold uppercase tracking-[0.06em] text-white/85">{x.actor}</p>
                {filmsSeen.includes(x.id) && <span className="absolute right-[0.6cqw] top-[0.6cqh] text-[0.8cqw] text-white/60">✓</span>}
              </div>
            </button>
          )
        })}
      </div>
      <div className="js-s0 invisible absolute left-[5cqw] top-[60cqh] w-[56cqw]">
        <Imperial key={f.id} title={`${f.film} (${f.year})`} tag={f.tag} color={f.tag === 'mcu' ? EMERALD : '#9FB4FF'}>
          <p className="font-body text-[0.98cqw] leading-snug text-white/90">
            <b className="text-white">{f.actor}</b> · {f.d}
          </p>
        </Imperial>
      </div>
      <div className="js-s1 invisible absolute right-[5cqw] top-[60cqh] w-[29cqw] space-y-[0.8cqh]">
        <Note17>Cada adaptación tiene su propio origen y características. No son variantes conectadas narrativamente entre sí.</Note17>
        <Note17 color={HELL}>No se afirma que las versiones anteriores vayan a aparecer en Doomsday.</Note17>
      </div>
      <p className="absolute bottom-[5cqh] left-[5cqw] font-mono text-[0.5cqw] uppercase tracking-[0.15em] text-white/35">Retratos opcionales en images/acto-5/c17/cine/ · máscaras de respaldo: diseño propio</p>
    </div>
  )
}
