import { type ReactNode, useMemo, useRef, useState } from 'react'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { useBeats } from '../../acto-3/c12/useBeats'
import { TALOKAN_ZONES, WAKANDA_POINTS } from '../../acto-3/c13/content13'
import { CerebroScanner } from '../../shared/cerebro/CerebroScanner'
import { spreadTargets } from '../../shared/cerebro/cerebroModel'
import { DoomArmorInspector } from '../../shared/doom/DoomArmorInspector'
import { DoomFigure } from '../../shared/doom/DoomFigure'
import { OriginTag } from '../../shared/doom/OriginTag'
import { DoomsdayRoster, RosterDetail } from '../../shared/doomsday/DoomsdayRoster'
import { Emblem } from '../../shared/doomsday/Emblem'
import type { EmblemId } from '../../shared/doomsday/emblems'
import { ENCORE_EVENTS } from '../../shared/doomsday/events'
import { byGroup, ROSTER_BY_ID, type RosterGroup } from '../../shared/doomsday/rosterData'
import { SentryFacets } from '../../shared/sentry/SentryFacets'
import { FACET_ORDER, FACETS } from '../../shared/sentry/sentryModel'
import type { Facet } from '../../shared/sentry/sentryModel'
import { AVENGERS20, DOOM20, FF20, PAL20, see20, sfx20, TALOKAN20, TVA20, WAKANDA20, XMEN20 } from './data20'
import { Head20, Panel20 } from './kit20'

/* Escena de equipo: cabecera, expedientes de la agrupación (DoomsdayRoster) y panel propio. */
function TeamScene({ root, n, title, group, color, emblem, sub, side, note, cols = 4 }: { root: React.RefObject<HTMLDivElement | null>; n: number; title: string; group: RosterGroup; color: string; emblem: EmblemId; sub: string; side: ReactNode; note: string; cols?: number }) {
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={{ background: `radial-gradient(ellipse at 30% 30%, ${color}22, #020403 60%)` }}>
      <Emblem id={emblem} className="js-s0 invisible pointer-events-none absolute right-[3cqw] top-[3cqh] size-[9cqw] opacity-25" />
      <Head20 kicker={`Escena ${n} · Expedientes del equipo`} title={title} sub={sub} color={color} tag="mcu" className="js-s0 invisible" />
      <DoomsdayRoster group={group} filters={false} cols={cols} accent={color} initial={byGroup(group)[0]?.id ?? null} onOpen={(id) => see20(`team-${group}`, id)} className="js-s0 invisible absolute bottom-[19cqh] left-[5cqw] top-[24cqh] w-[60cqw]" />
      <div className="js-s1 invisible absolute bottom-[19cqh] right-[4cqw] top-[24cqh] w-[27cqw] space-y-[1cqh] overflow-y-auto overflow-x-hidden">{side}</div>
      <p className="js-s2 invisible absolute bottom-[11cqh] left-[5cqw] right-[4cqw] border-l-[0.25cqw] bg-black/70 px-[0.9cqw] py-[0.6cqh] font-body text-[0.82cqw] leading-snug text-white/82" style={{ borderColor: color }}>
        {note}
      </p>
    </div>
  )
}

export const TEAM_STEPS = 3

/* ═════════════ Escena 5 · Los Avengers ═════════════ */

export function Avengers20({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL20.avengers, mode: 'electric', intensity: 0.12 })
  })
  return (
    <TeamScene
      root={root}
      n={5}
      title="Los Avengers"
      group="avengers"
      color={AVENGERS20}
      emblem="avengers"
      sub="Personajes asociados a los Avengers en el reparto oficial y en el material descrito por Disney."
      side={
        <>
          <Panel20 title="Lo que sabemos" color={AVENGERS20} tag="promo">
            <p className="font-body text-[0.82cqw] leading-snug text-white/85">El reparto oficial incluye a Chris Evans, Chris Hemsworth, Anthony Mackie, Paul Rudd, Simu Liu, Danny Ramirez y Kathryn Newton. La ficha oficial identifica a sus personajes.</p>
          </Panel20>
          <Panel20 title="Bruce Banner" color="#5AC85A" tag="promo">
            <p className="font-body text-[0.8cqw] leading-snug text-white/85">Disney describe que, en el adelanto de Encore, Doom «recoge» a Bruce Banner. Mark Ruffalo no figura en las listas oficiales de reparto consultadas.</p>
          </Panel20>
        </>
      }
      note="Agrupación organizativa de la presentación: no implica conocer la formación definitiva del equipo durante la película."
    />
  )
}

/* ═════════════ Escena 6 · Los Nuevos Avengers ═════════════ */

export function NewAvengers20({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [facet, setFacet] = useState<Facet>('bob')
  useBeats(root, step, ({ reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL20.avengers, mode: 'electric', intensity: 0.1 })
  })
  const f = FACETS[facet]
  return (
    <TeamScene
      root={root}
      n={6}
      title="Los Nuevos Avengers"
      group="newav"
      color="#C8CED8"
      emblem="newav"
      cols={3}
      sub="Los personajes de Thunderbolts* que regresan, según la guía oficial de Disney+."
      side={
        <>
          <Panel20 title="Bob · Sentry · The Void" color="#FFD86A" tag="mcu">
            <div className="relative h-[16cqh] overflow-hidden">
              <SentryFacets facet={facet} className="absolute inset-0 h-full w-full" />
            </div>
            <div className="mt-[0.6cqh] flex gap-[0.4cqw]">
              {FACET_ORDER.map((k) => (
                <button key={k} type="button" onClick={(e) => (setFacet(k), see20('facets', k), e.currentTarget.blur())} className="flex-1 border px-[0.3cqw] py-[0.3cqh] font-hud text-[0.62cqw] font-bold uppercase text-white" style={{ borderColor: facet === k ? '#FFD86A' : 'rgb(255 255 255 / 0.2)' }}>
                  {FACETS[k].name}
                </button>
              ))}
            </div>
            <p className="mt-[0.6cqh] font-body text-[0.74cqw] leading-snug text-white/80">{f.file[f.file.length - 1]?.text}</p>
          </Panel20>
          <Panel20 title="Al final de Thunderbolts*" color="#6FC4FF" tag="mcu">
            <p className="font-body text-[0.78cqw] leading-snug text-white/85">Valentina los presenta como los New Avengers. Desde la Watchtower detectan una nave extradimensional con el símbolo «4» (Capítulo 14).</p>
          </Panel20>
        </>
      }
      note="El papel de Bob en Doomsday no se ha revelado. Lewis Pullman figura en el reparto oficial."
    />
  )
}

/* ═════════════ Escena 7 · Wakanda ═════════════ */

export function Wakanda20({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [pt, setPt] = useState<string>(WAKANDA_POINTS[0].id)
  useBeats(root, step, ({ reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL20.wakanda, mode: 'electric', intensity: 0.14 })
  })
  const p = WAKANDA_POINTS.find((x) => x.id === pt)!
  return (
    <TeamScene
      root={root}
      n={7}
      title="Wakanda"
      group="wakanda"
      color={WAKANDA20}
      emblem="panther"
      cols={3}
      sub="Shuri y M’Baku figuran en el reparto oficial. La ficha oficial también muestra a las Dora Milaje, sin nombrar a sus actrices."
      side={
        <>
          <Panel20 title="Mapa holográfico conceptual" color={WAKANDA20} tag="concept">
            <div className="relative h-[17cqh] overflow-hidden border border-[#8A4AFF]/30 bg-[radial-gradient(circle_at_50%_50%,#2a1650,#07030f)]">
              {WAKANDA_POINTS.map((w) => (
                <button key={w.id} type="button" onClick={(e) => (setPt(w.id), see20('wakanda', w.id), e.currentTarget.blur())} className="absolute size-[1cqw] -translate-x-1/2 -translate-y-1/2 rounded-full border-2" style={{ left: `${w.x}%`, top: `${w.y}%`, borderColor: w.id === pt ? '#F2C24A' : '#C8A8FF', background: w.id === pt ? '#F2C24A88' : 'transparent' }} aria-label={w.name} />
              ))}
            </div>
            <p className="mt-[0.5cqh] font-hud text-[0.72cqw] font-bold uppercase text-white">{p.name}</p>
            <p className="font-body text-[0.74cqw] leading-snug text-white/80">{p.t}</p>
          </Panel20>
          <Panel20 title="Vibranium y tecnología" color={WAKANDA20} tag="mcu">
            <p className="font-body text-[0.76cqw] leading-snug text-white/85">El vibranium es la base de su avance tecnológico. Tras Wakanda Forever, Shuri es Black Panther y Wakanda mantiene un acuerdo con Talokan (Capítulo 13).</p>
          </Panel20>
        </>
      }
      note="Solo se presentan como confirmados los personajes de Wakanda que aparecen en las fuentes oficiales actualizadas."
    />
  )
}

/* ═════════════ Escena 8 · Talokan ═════════════ */

export function Talokan20({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [z, setZ] = useState(0)
  useBeats(root, step, ({ reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL20.talokan, mode: 'electric', intensity: 0.14 })
  })
  return (
    <TeamScene
      root={root}
      n={8}
      title="Talokan"
      group="talokan"
      color={TALOKAN20}
      emblem="talokan"
      cols={3}
      sub="Tenoch Huerta Mejía (Namor) y Mabel Cadena (Namora) figuran en la guía de Disney+. El comunicado del tráiler final incluye a Alex Livinalli."
      side={
        <>
          <Panel20 title="La ciudad bajo el océano" color={TALOKAN20} tag="mcu">
            <div className="flex flex-wrap gap-[0.3cqw]">
              {TALOKAN_ZONES.map((t, i) => (
                <button key={t.id} type="button" onClick={(e) => (setZ(i), see20('talokan', t.id), e.currentTarget.blur())} className="border px-[0.4cqw] py-[0.2cqh] font-hud text-[0.6cqw] font-bold uppercase text-white" style={{ borderColor: z === i ? TALOKAN20 : 'rgb(255 255 255 / 0.2)' }}>
                  {t.name}
                </button>
              ))}
            </div>
            <p className="mt-[0.6cqh] font-body text-[0.76cqw] leading-snug text-white/82">{TALOKAN_ZONES[z].t}</p>
          </Panel20>
          <Panel20 title="Namor, mutante" color={XMEN20} tag="mcu">
            <p className="font-body text-[0.76cqw] leading-snug text-white/85">En Wakanda Forever, Namor se describe como mutante: un vínculo con el universo mutante del Acto IV.</p>
          </Panel20>
          <Panel20 title="El acuerdo con Wakanda" color={TALOKAN20} tag="interp">
            <p className="font-body text-[0.76cqw] leading-snug text-white/85">Al final de Wakanda Forever, las dos naciones alcanzan un acuerdo. Eso no determina automáticamente lo que harán en el futuro.</p>
          </Panel20>
        </>
      }
      note="Alex Livinalli interpretó a Attuma en Wakanda Forever; ninguna fuente oficial consultada indica su personaje en Doomsday."
    />
  )
}

/* ═════════════ Escena 9 · Los X-Men ═════════════ */

const XMEN_TARGETS = spreadTargets(
  byGroup('xmen')
    .filter((e) => e.id !== 'namor')
    .map((e) => ({ id: e.id, name: e.name.split(' / ')[1] ?? e.name, tag: e.actor, color: e.color })),
  2,
)

export const XMEN_STEPS = 3

export function XMen20({ step, active }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [sel, setSel] = useState<string | null>(null)
  useBeats(root, step, ({ reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL20.xmen, mode: 'electric', intensity: 0.12 })
  })
  const e = sel ? ROSTER_BY_ID[sel] : null
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={{ background: 'radial-gradient(ellipse at 35% 45%, #1a1606, #020302 65%)' }}>
      <Head20 kicker="Escena 9 · CerebroScanner" title="Los X-Men" sub="Siete actores de las películas de X-Men figuran en el reparto oficial. Localiza cada señal para revelar su expediente." color={XMEN20} tag="mcu" className="js-s0 invisible" />
      <div className="js-s0 invisible absolute bottom-[12cqh] left-[3cqw] top-[22cqh] w-[52cqw]">
        <CerebroScanner
          targets={XMEN_TARGETS}
          revealAll={step >= 1}
          selected={sel}
          onSelect={(id) => (setSel(id), see20('xmen', id))}
          onDiscover={(id) => {
            setSel(id)
            sfx20('reveal')
          }}
          autoStart={active}
          className="absolute inset-0"
        />
      </div>
      <div className="absolute right-[4cqw] top-[22cqh] w-[38cqw]">
        {e ? (
          <RosterDetail key={e.id} e={e} accent={XMEN20} className="c20-reveal" />
        ) : (
          <Panel20 className="js-s0 invisible" title="Revelación de expedientes" color={XMEN20}>
            <p className="font-body text-[0.9cqw] leading-snug text-white/75">Cada señal localizada por Cerebro abre el expediente del mutante: poderes, antecedentes y fuente.</p>
          </Panel20>
        )}

      </div>
      <p className="js-s2 invisible absolute bottom-[11cqh] right-[4cqw] w-[38cqw] border-l-[0.25cqw] bg-black/70 px-[0.9cqw] py-[0.6cqh] font-body text-[0.8cqw] leading-snug text-white/82" style={{ borderColor: XMEN20 }}>
        El regreso de estos actores no establece la cronología exacta ni la versión de los personajes que interpretarán.
      </p>
    </div>
  )
}

/* ═════════════ Escena 10 · Los Cuatro Fantásticos ═════════════ */

export function FantasticFour20({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL20.ff, mode: 'cosmic', intensity: 0.14 })
  })
  return (
    <TeamScene
      root={root}
      n={10}
      title="Los Cuatro Fantásticos"
      group="ff"
      color={FF20}
      emblem="ff"
      cols={3}
      sub="La familia de Tierra-828 figura en el reparto oficial. Franklin aparece como personaje narrativamente relevante, sin confirmación independiente."
      side={
        <>
          <Panel20 title="Tierra-828" color={FF20} tag="mcu">
            <p className="font-body text-[0.76cqw] leading-snug text-white/85">Radiación cósmica, Galactus y el último puente (First Steps). Cuatro años después, Doom aparece junto a Franklin.</p>
          </Panel20>
          <Panel20 title="La nave del «4»" color="#C8CED8" tag="mcu">
            <p className="font-body text-[0.76cqw] leading-snug text-white/85">En Thunderbolts*, los New Avengers detectan una nave extradimensional con su símbolo. No sabemos quién viaja en ella ni por qué.</p>
          </Panel20>
        </>
      }
      note="Que Franklin sea importante para entender la historia no confirma su participación ni su función en Doomsday."
    />
  )
}

/* ═════════════ Escena 11 · Loki y la TVA ═════════════ */

export function LokiTva20({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL20.tva, mode: 'tva', intensity: 0.12 })
  })
  const tvaEvent = ENCORE_EVENTS.find((e) => e.id === 'tva-collapse')!
  const lokiEvent = ENCORE_EVENTS.find((e) => e.id === 'loki-steve')!
  return (
    <TeamScene
      root={root}
      n={11}
      title="Loki y la TVA"
      group="tva"
      color={TVA20}
      emblem="tva"
      cols={4}
      sub="Tom Hiddleston figura en el reparto oficial. Disney describe a Loki, Mobius, Casey y OB en el adelanto de Encore."
      side={
        <>
          <Panel20 title="La nueva misión de la TVA" color={TVA20} tag="mcu">
            <p className="font-body text-[0.76cqw] leading-snug text-white/85">Tras la temporada 2, Loki sostiene las líneas temporales y forma el árbol multiversal; la TVA cuida de sus ramas.</p>
          </Panel20>
          <Panel20 title="Adelanto de Encore" color={TVA20} tag="promo">
            <p className="font-body text-[0.76cqw] leading-snug text-white/85">{tvaEvent.text}</p>
            <p className="mt-[0.5cqh] font-body text-[0.76cqw] leading-snug text-white/85">{lokiEvent.text}</p>
          </Panel20>
        </>
      }
      note="Nada indica que Loki pueda impedir cualquier incursión. Su destino en Doomsday no se conoce."
    />
  )
}

/* ═════════════ Escena 12 · Steve y Peggy ═════════════ */

const STEVE_TIMELINE = [
  { t: 'La decisión de Steve', d: 'Tras devolver las gemas, decide quedarse en el pasado.', src: 'Avengers: Endgame', tag: 'mcu' as const },
  { t: 'Su vida con Peggy', d: 'Vive su vida con Peggy y, ya anciano, entrega el escudo a Sam.', src: 'Avengers: Endgame', tag: 'mcu' as const },
  { t: 'El avance de su regreso', d: '«Steve Rogers Will Return»: Marvel anuncia su regreso.', src: 'Marvel Entertainment · YouTube', tag: 'promo' as const },
  { t: 'El encuentro con Loki', d: 'Loki llama a la puerta cuando Steve y Peggy viven su «final feliz».', src: 'The Walt Disney Company (29/09/2026)', tag: 'promo' as const },
]

export const STEVE_STEPS = 5

export function StevePeggy20({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL20.avengers, mode: 'embers', intensity: 0.1 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={{ background: 'radial-gradient(ellipse at 50% 40%, #1a1208, #040302 65%)' }}>
      <Head20 kicker="Escena 12 · Capítulo 18" title="Steve y Peggy" sub="Chris Evans como Steve Rogers y Hayley Atwell como Peggy Carter, confirmada en Comic-Con 2026." color="#E8C08A" tag={['mcu', 'promo']} className="js-s0 invisible" />
      <div className="js-s0 invisible absolute left-[5cqw] top-[22cqh] grid w-[52cqw] grid-cols-2 gap-[1cqw]">
        <RosterDetail e={ROSTER_BY_ID.steve} accent="#E8C08A" />
        <RosterDetail e={ROSTER_BY_ID.peggy} accent="#E8C08A" />
      </div>
      <div className="absolute right-[4cqw] top-[22cqh] w-[33cqw] space-y-[1cqh]">
        {STEVE_TIMELINE.map((x, i) => (
          <div key={x.t} className={`js-s${i + 1} invisible relative border-l-[0.25cqw] border-[#E8C08A] bg-black/70 px-[0.9cqw] py-[0.7cqh]`}>
            <div className="flex items-center justify-between">
              <p className="font-hud text-[0.86cqw] font-bold uppercase text-white">{x.t}</p>
              <OriginTag kind={x.tag} />
            </div>
            <p className="mt-[0.3cqh] font-body text-[0.8cqw] leading-snug text-white/82">{x.d}</p>
            <p className="font-body text-[0.64cqw] italic text-white/45">{x.src}</p>
          </div>
        ))}
        <p className="js-s4 invisible border border-dashed border-[#F2B53A]/50 px-[0.9cqw] py-[0.5cqh] font-body text-[0.78cqw] text-[#F2D27A]">Pregunta abierta: el motivo exacto por el que Loki busca a Steve no se ha revelado.</p>
      </div>
    </div>
  )
}

/* ═════════════ Escena 13 · Doctor Doom ═════════════ */

const DOOM_COLUMNS = [
  { kind: 'mcu' as const, title: 'Confirmado para el MCU', items: ['Robert Downey Jr. interpreta a Victor von Doom (anuncio del 26/03/2025).', 'Monarca de Latveria y maestro de la hechicería y la tecnología (guía de Disney+, 01/12/2026).', 'Aparece junto a Franklin al final de First Steps.', 'Recoge a Bruce Banner en el adelanto de Encore, por razones desconocidas.'] },
  { kind: 'comic' as const, title: 'Historia de los cómics', items: ['Rivalidad con Reed Richards (Capítulo 17).', 'Armadura que une ciencia y magia.', 'God Emperor Doom en Secret Wars (2015).'] },
  { kind: 'theory' as const, title: 'Todavía desconocido', items: ['Su origen en el MCU.', 'Sus planes y su relación con las incursiones.', 'Qué quiere de Franklin y de Bruce Banner.', 'La guía de Disney+ dice que no hay conexión confirmada entre Tony Stark y Doom.'] },
]

export const DOOM_STEPS = 5

export function Doom20({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const parts = useMemo(() => DOOM_COLUMNS, [])
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL20.doom, mode: 'doom', intensity: 0.04 })
    if (reached(1)) tl.add(() => sfx20('doom'), 0)
    if (reached(3)) tl.fromTo(q('.js-figure'), { autoAlpha: 0, scale: reduced ? 1 : 1.1 }, { autoAlpha: 0.9, scale: 1, duration: 1.6 }, 0)
    if (reached(4)) {
      deferAtmosphere({ palette: PAL20.doom, mode: 'doom', intensity: 0.12 })
      tl.to(q('.js-reveal'), { autoAlpha: 0, duration: 0.8 }, 0).to(q('.js-figure'), { autoAlpha: 0.06, duration: 0.8 }, 0)
    }
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden bg-black">
      <div className="js-figure invisible pointer-events-none absolute left-1/2 top-[8cqh] h-[80cqh] w-[30cqw] -translate-x-1/2">
        <DoomFigure className="absolute inset-0 h-full w-full" glow={DOOM20} />
      </div>
      <div className="js-reveal absolute inset-x-0 top-[34cqh] flex flex-col items-center gap-[2cqh] text-center">
        <p className="js-s1 invisible font-hud text-[2cqw] font-bold uppercase tracking-[0.7em] text-white/90">Robert Downey Jr.</p>
        <p className="js-s2 invisible font-regal text-[3.4cqw] font-bold uppercase tracking-[0.2em] text-[#C4CDC7]">Victor von Doom</p>
        <p className="js-s3 invisible font-display text-[6cqw] uppercase leading-none tracking-[0.08em]" style={{ color: DOOM20, textShadow: `0 0 3cqw ${DOOM20}` }}>
          Doctor Doom
        </p>
      </div>
      <div className="js-s4 invisible absolute inset-0">
        <Head20 kicker="Escena 13 · Expediente cinematográfico actualizado" title="Doctor Doom" color={DOOM20} tag={['mcu', 'comic']} />
        <DoomArmorInspector className="absolute bottom-[11cqh] left-[4cqw] top-[18cqh] w-[40cqw]" accent={DOOM20} onPick={(id) => see20('armor', id)} />
        <div className="absolute bottom-[11cqh] right-[4cqw] top-[18cqh] grid w-[48cqw] grid-cols-3 gap-[0.8cqw]">
          {parts.map((c) => (
            <Panel20 key={c.title} title={c.title} color={c.kind === 'mcu' ? '#5BE3C8' : c.kind === 'comic' ? '#F2B53A' : '#F87171'} tag={c.kind}>
              <ul className="space-y-[0.7cqh] font-body text-[0.78cqw] leading-snug text-white/85">
                {c.items.map((x) => (
                  <li key={x}>— {x}</li>
                ))}
              </ul>
            </Panel20>
          ))}
        </div>
      </div>
    </div>
  )
}
