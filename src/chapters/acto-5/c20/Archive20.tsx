import { useRef, useState } from 'react'
import { saveScore } from '../../../engine/progress'
import { useStore } from '../../../lib/createStore'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { AssetOr } from '../../acto-1/c03/GemIcon'
import { useBeats } from '../../acto-3/c12/useBeats'
import { MEDIA18 } from '../c18/data18'
import { BattleworldExplorer } from '../../shared/battleworld/BattleworldExplorer'
import { MultiverseReconstruction } from '../../shared/cosmos/MultiverseReconstruction'
import { DoomFigure } from '../../shared/doom/DoomFigure'
import { OriginTag } from '../../shared/doom/OriginTag'
import { BOARD_NODES } from '../../shared/doomsday/connections'
import { DoomsdayConnectionBoard } from '../../shared/doomsday/DoomsdayConnectionBoard'
import { DoomsdayRoster } from '../../shared/doomsday/DoomsdayRoster'
import { DoomsdayThreatArchive } from '../../shared/doomsday/DoomsdayThreatArchive'
import { ENCORE_EVENTS, ENCORE_SOURCE } from '../../shared/doomsday/events'
import { OfficialTrailerGallery, TrailerPlayer } from '../../shared/doomsday/OfficialTrailerGallery'
import { FINAL_TRAILER, setTrailersOff, seeTrailer, trailerPrefs } from '../../shared/doomsday/trailers'
import { MultiverseCollapseSimulator } from '../../shared/multiverse/MultiverseCollapseSimulator'
import { CATEGORY_LABEL, CLASSIFY_CARDS, COMPARE_COLUMNS, COMPARE_ROWS } from './content20'
import { btn20, c20, type Category, DOOM20, FINAL_BG, markOnce20, PAL20, resetClassify20, see20, setCategory20, TVA20 } from './data20'
import { Head20, Panel20, Scan20 } from './kit20'

/* ═════════════ Escena 14 · Archivo de personajes ═════════════ */

export const ROSTER_STEPS = 2

export function RosterScene({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL20.final, mode: 'electric', intensity: 0.08 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={FINAL_BG}>
      <Scan20 />
      <Head20 kicker="Escena 14 · DoomsdayRoster" title="Archivo de personajes" sub="Una sola fuente de datos: filtra por agrupación, universo, habilidad o estado de confirmación." tag="promo" className="js-s0 invisible" />
      <DoomsdayRoster cols={6} initial="doom" onOpen={(id) => see20('roster', id)} className="js-s0 invisible absolute bottom-[17cqh] left-[5cqw] right-[4cqw] top-[21cqh]" />
      <p className="js-s1 invisible absolute bottom-[10.5cqh] left-[5cqw] right-[4cqw] border-l-[0.25cqw] border-[#F2B53A] bg-black/70 px-[0.9cqw] py-[0.5cqh] font-body text-[0.8cqw] leading-snug text-white/82">
        El reparto oficial no necesariamente está completo. Haber aparecido en una película anterior no prueba que un personaje aparezca en Doomsday.
      </p>
    </div>
  )
}

/* ═════════════ Escena 15 · Archivo de amenazas ═════════════ */

export const THREATS_STEPS = 2

export function ThreatsScene({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL20.doom, mode: 'doom', intensity: 0.1 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={{ background: 'radial-gradient(ellipse at 60% 40%, #1a0808, #030202 65%)' }}>
      <Scan20 color="#E8403A" />
      <Head20 kicker="Escena 15 · Archivo de amenazas" title="Las amenazas" sub="Separadas en relacionadas oficialmente, contexto narrativo y no confirmadas." color="#E8403A" tag={['promo', 'mcu']} className="js-s0 invisible" />
      <DoomsdayThreatArchive
        className="js-s0 invisible absolute bottom-[17cqh] left-[5cqw] right-[4cqw] top-[21cqh]"
        onOpen={(id) => see20('threats', id)}
        detail={(id) =>
          id === 'incursions' || id === 'collapse' ? (
            <div className="relative h-[30cqh]">
              <MultiverseCollapseSimulator compact className="absolute inset-0" />
            </div>
          ) : id === 'doom' ? (
            <div className="relative h-[30cqh]">
              <DoomFigure className="absolute inset-0 m-auto h-full" glow={DOOM20} />
            </div>
          ) : null
        }
      />
      <p className="js-s1 invisible absolute bottom-[10.5cqh] left-[5cqw] right-[4cqw] border-l-[0.25cqw] border-[#E8403A] bg-black/70 px-[0.9cqw] py-[0.5cqh] font-body text-[0.8cqw] leading-snug text-white/82">
        Kang, Galactus, Cassandra Nova y The Void no están confirmados como antagonistas de Doomsday. El simulador es una ilustración educativa, no una escena de la película.
      </p>
    </div>
  )
}

/* ═════════════ Escena 16 · Tablero de conexiones ═════════════ */

export const BOARD_STEPS = 4

export function BoardScene({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL20.final, mode: 'electric', intensity: 0.08 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={FINAL_BG}>
      <Scan20 />
      <Head20 kicker="Escena 16 · DoomsdayConnectionBoard" title="Tablero de conexiones" sub={`${BOARD_NODES.length} piezas del recorrido. Selecciona una para ver su fuente.`} tag={['mcu', 'promo']} className="js-s0 invisible" />
      <DoomsdayConnectionBoard reveal={Math.min(3, step + 1)} onOpen={(id) => see20('board', id)} className="js-s0 invisible absolute bottom-[16cqh] left-[4cqw] right-[4cqw] top-[20cqh]" />
      <p className="js-s3 invisible absolute bottom-[10cqh] left-[5cqw] right-[4cqw] border-l-[0.25cqw] border-[#F2B53A] bg-black/70 px-[0.9cqw] py-[0.5cqh] font-body text-[0.8cqw] leading-snug text-white/82">
        Las líneas no forman una cadena causal: solo indican relaciones mostradas en pantalla o descritas por fuentes oficiales (continuas) o posibles (discontinuas).
      </p>
    </div>
  )
}

/* ═════════════ Escena 17 · Endgame: Encore ═════════════ */

const ENCORE_MEDIA: Record<string, string> = {
  'loki-steve': MEDIA18.encoreLoki,
  'doom-banner': MEDIA18.encoreDoomBanner,
  'tva-collapse': MEDIA18.encoreTva,
}

export const ENCORE_STEPS = 5

export function EncoreScene({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL20.tva, mode: 'tva', intensity: 0.08 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={{ background: 'radial-gradient(ellipse at 50% 30%, #1a1208, #030201 65%)' }}>
      <Head20 kicker="Escena 17 · Informe Endgame: Encore" title="Tres acontecimientos" sub="El adelanto exclusivo del reestreno, tal como lo describe Disney. Recupera el Capítulo 18." color={TVA20} tag="promo" className="js-s0 invisible" />
      <div className="absolute left-[5cqw] right-[4cqw] top-[23cqh] grid grid-cols-3 gap-[1.2cqw]">
        {ENCORE_EVENTS.map((e, i) => (
          <div key={e.id} className={`js-s${i + 1} invisible`}>
            <Panel20 title={e.label} color={e.color} tag="promo">
              <div className="relative h-[22cqh] overflow-hidden border border-white/10 bg-black">
                <AssetOr
                  src={ENCORE_MEDIA[e.id]}
                  alt={e.label}
                  className="absolute inset-0 h-full w-full"
                  fallback={
                    <div className="absolute inset-0 grid place-items-center bg-[repeating-linear-gradient(45deg,#0a0a0a_0_10px,#101010_10px_20px)]">
                      <span className="font-mono text-[0.6cqw] uppercase tracking-[0.2em] text-white/40">Espacio para fotograma oficial</span>
                    </div>
                  }
                />
              </div>
              <p className="mt-[0.7cqh] font-body text-[0.86cqw] leading-snug text-white/85">{e.text}</p>
            </Panel20>
          </div>
        ))}
      </div>
      <div className="js-s4 invisible absolute bottom-[11cqh] left-[5cqw] right-[4cqw] space-y-[0.6cqh]">
        <p className="border-l-[0.25cqw] border-[#F2B53A] bg-black/70 px-[0.9cqw] py-[0.5cqh] font-body text-[0.82cqw] leading-snug text-white/85">
          <OriginTag kind="interp" /> Los tres acontecimientos parten de lo que dejó el final de Endgame: la vida de Steve con Peggy, el árbol que cuida la TVA y un Doom que ya actúa. No hay diálogos publicados de estas escenas.
        </p>
        <p className="font-body text-[0.62cqw] italic text-white/45">Fuente: {ENCORE_SOURCE}</p>
      </div>
    </div>
  )
}

/* ═════════════ Escena 18 · Galería de avances ═════════════ */

export const GALLERY_STEPS = 1

export function GalleryScene({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL20.final, mode: 'electric', intensity: 0.06 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={FINAL_BG}>
      <Scan20 />
      <Head20 kicker="Escena 18 · OfficialTrailerGallery" title="Avances oficiales" sub="Solo material verificado. Un reproductor a la vez; puedes ocultar los avances si prefieres llegar sin verlos." tag="promo" className="js-s0 invisible" />
      <OfficialTrailerGallery className="js-s0 invisible absolute bottom-[11cqh] left-[5cqw] right-[4cqw] top-[21cqh]" />
    </div>
  )
}

/* ═════════════ Escena 19 · El tráiler final ═════════════ */

export const FINAL_TRAILER_STEPS = 3

export function FinalTrailerScene({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const prefs = useStore(trailerPrefs)
  useBeats(root, step, ({ reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL20.doom, mode: 'doom', intensity: 0.08 })
  })
  const t = FINAL_TRAILER
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden bg-black">
      <Head20 kicker={`Escena 19 · ${t.date}`} title="El tráiler final" sub={t.description} tag="promo" className="js-s0 invisible" />
      <div className="js-s0 invisible absolute left-[5cqw] top-[24cqh] h-[50cqh] w-[52cqw]">
        {prefs.off ? (
          <div className="grid h-full place-items-center border border-white/15 bg-black/80 text-center">
            <div>
              <p className="font-hud text-[1cqw] font-bold uppercase tracking-[0.2em] text-white/80">Avances ocultos por preferencia</p>
              <button type="button" onClick={(e) => (setTrailersOff(false), e.currentTarget.blur())} className={`${btn20} mt-[1.5cqh] border-white/30`}>
                Mostrar el tráiler
              </button>
            </div>
          </div>
        ) : (
          <TrailerPlayer t={t} className="h-full w-full" onPlay={() => seeTrailer(t.id)} />
        )}
      </div>
      <div className="absolute right-[4cqw] top-[24cqh] w-[34cqw] space-y-[1cqh]">
        <Panel20 className="js-s1 invisible" title="Detalles verificables" color={DOOM20} tag="promo">
          <ul className="space-y-[0.5cqh] font-body text-[0.8cqw] leading-snug text-white/85">
            <li>— Publicado el 23/11/2026 junto al póster final de la máscara de Doom (Disney UK Press).</li>
            <li>— Vídeo oficial: «Avengers: Doomsday | Final Trailer» (Marvel Entertainment).</li>
            {t.observed.map((o) => (
              <li key={o}>— {o}</li>
            ))}
          </ul>
        </Panel20>
        <Panel20 className="js-s1 invisible" title="Personajes identificados" color="#F2B53A">
          <p className="font-body text-[0.8cqw] leading-snug text-white/80">Pendiente: el contenido del vídeo no se pudo inspeccionar. Este espacio se completará tras revisarlo, sin inventar momentos ni marcas de tiempo.</p>
        </Panel20>
        <Panel20 className="js-s2 invisible" title="Conexiones con el recorrido" color={TVA20}>
          <p className="font-body text-[0.8cqw] leading-snug text-white/80">Doom (Capítulo 17), el colapso multiversal (Capítulo 18) y el tablero de conexiones (Escena 16).</p>
        </Panel20>
      </div>
      <p className="js-s2 invisible absolute bottom-[11cqh] left-[5cqw] w-[52cqw] border-l-[0.25cqw] border-[#F2B53A] bg-black/70 px-[0.9cqw] py-[0.5cqh] font-body text-[0.8cqw] leading-snug text-white/82">
        El montaje promocional no prueba la cronología: el orden de las imágenes en un tráiler no es el orden de la película.
      </p>
    </div>
  )
}

/* ═════════════ Escena 20 · ¿Confirmado, pendiente o teoría? ═════════════ */

const CATS: Category[] = ['confirmed', 'pending', 'theory']

export const CLASSIFY_STEPS = 1

export function ClassifyScene({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const st = useStore(c20)
  const [sel, setSel] = useState<string | null>(null)
  const [checked, setChecked] = useState(() => !!c20.get().classifyAt && Object.keys(c20.get().classify).length === CLASSIFY_CARDS.length)
  useBeats(root, step, ({ reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL20.final, mode: 'electric', intensity: 0.06 })
  })
  const assign = (id: string, cat: Category) => {
    setCategory20(id, cat)
    setSel(null)
    setChecked(false)
  }
  const placed = Object.keys(st.classify).length
  const correct = CLASSIFY_CARDS.filter((c) => st.classify[c.id] === c.answer).length
  const check = () => {
    setChecked(true)
    markOnce20('classifyAt')
    saveScore('c20-clasificacion', correct, CLASSIFY_CARDS.length)
  }
  const pool = CLASSIFY_CARDS.filter((c) => !st.classify[c.id])
  const card = (c: (typeof CLASSIFY_CARDS)[number]) => {
    const cat = st.classify[c.id]
    const ok = checked && cat === c.answer
    const bad = checked && cat && cat !== c.answer
    return (
      <div
        key={c.id}
        draggable
        onDragStart={(e) => e.dataTransfer.setData('text/plain', c.id)}
        onClick={() => setSel(sel === c.id ? null : c.id)}
        className="cursor-grab border bg-black/75 px-[0.7cqw] py-[0.5cqh]"
        style={{ borderColor: sel === c.id ? '#FFFFFF' : ok ? '#34D399' : bad ? '#F87171' : 'rgb(255 255 255 / 0.18)' }}
      >
        <p className="font-body text-[0.78cqw] leading-snug text-white/90">{c.text}</p>
        {checked && cat && (
          <p className="mt-[0.3cqh] font-body text-[0.66cqw] leading-snug" style={{ color: ok ? '#9FF0C8' : '#FFB4B4' }}>
            {ok ? '✓' : `✗ Es «${CATEGORY_LABEL[c.answer].label}».`} {c.why}
          </p>
        )}
      </div>
    )
  }
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={FINAL_BG}>
      <Scan20 />
      <Head20 kicker="Escena 20 · Clasificación" title="¿Confirmado, pendiente o teoría?" sub="Arrastra cada tarjeta a su columna, o selecciónala y pulsa una columna." className="js-s0 invisible" />
      <div className="js-s0 invisible absolute bottom-[11cqh] left-[5cqw] right-[4cqw] top-[21cqh] grid grid-cols-[22cqw_1fr_1fr_1fr] gap-[0.9cqw]">
        <div className="flex flex-col overflow-hidden">
          <p className="mb-[0.5cqh] font-mono text-[0.6cqw] uppercase tracking-[0.16em] text-white/55">Tarjetas ({pool.length})</p>
          <div className="flex-1 space-y-[0.5cqh] overflow-y-auto pr-[0.3cqw]">
            {pool.map((c) => (
              card(c)
            ))}
          </div>
          <div className="mt-[0.8cqh] flex gap-[0.4cqw]">
            <button type="button" disabled={placed < CLASSIFY_CARDS.length} onClick={(e) => (check(), e.currentTarget.blur())} className={`${btn20} flex-1 border-[#2FBF6A] disabled:opacity-35`}>
              Comprobar
            </button>
            <button type="button" onClick={(e) => (resetClassify20(), setChecked(false), e.currentTarget.blur())} className={`${btn20} border-white/25`}>
              Reiniciar
            </button>
          </div>
        </div>
        {CATS.map((k) => (
          <div
            key={k}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              const id = e.dataTransfer.getData('text/plain')
              if (id) assign(id, k)
            }}
            onClick={() => sel && assign(sel, k)}
            className="flex flex-col overflow-hidden border bg-black/45"
            style={{ borderColor: `${CATEGORY_LABEL[k].color}66` }}
          >
            <p className="border-b px-[0.7cqw] py-[0.5cqh] font-hud text-[0.82cqw] font-bold uppercase tracking-[0.14em]" style={{ color: CATEGORY_LABEL[k].color, borderColor: `${CATEGORY_LABEL[k].color}44` }}>
              {CATEGORY_LABEL[k].label}
            </p>
            <div className="flex-1 space-y-[0.5cqh] overflow-y-auto p-[0.5cqw]">
              {CLASSIFY_CARDS.filter((c) => st.classify[c.id] === k).map((c) => (
                card(c)
              ))}
            </div>
          </div>
        ))}
      </div>
      {checked && (
        <p className="absolute right-[4cqw] top-[14cqh] font-hud text-[1.1cqw] font-bold uppercase text-[#9FF0C8]">
          {correct} / {CLASSIFY_CARDS.length} correctas
        </p>
      )}
    </div>
  )
}

/* ═════════════ Escena 21 · Doomsday y Secret Wars ═════════════ */

export const COMPARE_STEPS = 3

export function CompareScene({ step, active }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [bg, setBg] = useState<'battleworld' | 'recon'>('battleworld')
  useBeats(root, step, ({ reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL20.secret, mode: 'cosmic', intensity: 0.08 })
  })
  const keys = ['doomsday', 'swFilm', 'comic'] as const
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden bg-[#050403]">
      <div className="pointer-events-none absolute inset-0 opacity-30">
        {active && (bg === 'battleworld' ? <BattleworldExplorer controls={false} panel={false} className="absolute inset-0" /> : <MultiverseReconstruction controls={false} stage={4} className="absolute inset-0" />)}
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/85 via-black/70 to-black/85" />
      <Head20 kicker="Escena 21 · Comparación" title="Doomsday y Secret Wars" sub="Lo que sabemos de cada película frente a la historia de los cómics (Capítulo 19)." color="#E8C878" tag={['promo', 'comic']} className="js-s0 invisible" />
      <div className="js-s0 invisible absolute right-[4cqw] top-[6cqh] flex gap-[0.4cqw]">
        {(['battleworld', 'recon'] as const).map((k) => (
          <button key={k} type="button" onClick={(e) => (setBg(k), e.currentTarget.blur())} className={`${btn20}`} style={{ borderColor: bg === k ? '#E8C878' : 'rgb(255 255 255 / 0.2)' }}>
            {k === 'battleworld' ? 'Fondo: Battleworld' : 'Fondo: reconstrucción'}
          </button>
        ))}
      </div>
      <div className="absolute left-[5cqw] right-[4cqw] top-[22cqh]">
        <div className="js-s0 invisible grid grid-cols-[13cqw_1fr_1fr_1fr] gap-[0.6cqw]">
          <span />
          {COMPARE_COLUMNS.map((c) => (
            <div key={c.id} className="border-b-[0.2cqw] pb-[0.5cqh]" style={{ borderColor: c.color }}>
              <p className="font-display text-[1.25cqw] uppercase leading-none text-white">{c.title}</p>
              <p className="font-body text-[0.66cqw] text-white/55">{c.sub}</p>
            </div>
          ))}
        </div>
        {COMPARE_ROWS.map((r, i) => (
          <div key={r.aspect} className={`js-s${i < 2 ? 1 : 2} invisible mt-[0.7cqh] grid grid-cols-[13cqw_1fr_1fr_1fr] gap-[0.6cqw]`}>
            <p className="font-hud text-[0.82cqw] font-bold uppercase tracking-[0.1em] text-[#E8C878]">{r.aspect}</p>
            {keys.map((k) => (
              <p key={k} className="bg-black/60 px-[0.6cqw] py-[0.5cqh] font-body text-[0.76cqw] leading-snug text-white/85">
                {r[k]}
              </p>
            ))}
          </div>
        ))}
      </div>
      <p className="js-s2 invisible absolute bottom-[10.5cqh] left-[5cqw] right-[4cqw] border-l-[0.25cqw] border-[#F2B53A] bg-black/75 px-[0.9cqw] py-[0.5cqh] font-body text-[0.78cqw] leading-snug text-white/82">
        Los fondos (Battleworld y la reconstrucción) son simulaciones de los cómics. No se afirma nada sobre Battleworld, God Emperor Doom ni el desenlace de las películas.
      </p>
    </div>
  )
}
