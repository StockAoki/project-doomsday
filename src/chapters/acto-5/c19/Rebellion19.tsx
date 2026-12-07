import { useEffect, useRef, useState } from 'react'
import { audio } from '../../../engine/audio'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { AssetOr, GemIcon } from '../../acto-1/c03/GemIcon'
import { GEMS } from '../../acto-1/c03/gemData'
import { Face } from '../../acto-3/c12/kit12'
import { useBeats } from '../../acto-3/c12/useBeats'
import { BattleworldExplorer } from '../../shared/battleworld/BattleworldExplorer'
import { DOMAINS } from '../../shared/battleworld/battleworldModel'
import { DoomFigure } from '../../shared/doom/DoomFigure'
import { OriginTag } from '../../shared/doom/OriginTag'
import { ALLIES, CAST19, FROM_LABEL, POWER_CHAIN, RIVALRY, SURVIVORS, type Survivor } from './content19'
import { CAST_DIR19, COSMOS_BG, GOLD19, IMPERIAL19_BG, IVORY19, MEDIA19, OWEN, PAL19, REED19, see19, sfx19, VOID19 } from './data19'
import { Head19, MoleculeField, Panel19, Raft } from './kit19'

/* ═══════════════════════════════════════════════════════════════
   Escenas 28–34 del Capítulo 19 · ETAPA 3 — la rebelión.
   Supervivientes, la decisión de Strange (sin violencia gráfica),
   la rebelión (mapa de alianzas), el poder oculto, Black Panther y
   las Gemas, Reed contra Victor (narración original, sin citas
   literales) y la caída de God Emperor Doom. HISTORIA DE LOS CÓMICS.
   ═══════════════════════════════════════════════════════════════ */

const CAPE_WHITE = ['#F4F2EA', '#9AA0A8', '#ECEAE2', '#6A7078'] as const

/* ───────────── Escena 28 · Los supervivientes regresan ───────────── */

export const SURVIVORS_STEPS = 4

export function SurvivorsReturn({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [sel, setSel] = useState<Survivor | null>(null)
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL19.battle, mode: 'embers', intensity: 0.12 })
      tl.fromTo(q('.js-pod'), { filter: 'brightness(0.3)' }, { filter: 'brightness(1.2)', duration: reduced ? 0.2 : 2 }, 0.3)
    }
  })
  const pick = (s: Survivor) => {
    setSel(s)
    see19('s28', s.id)
    audio.sfx('select')
  }
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={IMPERIAL19_BG}>
      <Head19 stage="battle" kicker="Escena 28 · Secret Wars #2–3" title="Los supervivientes regresan" tag="comic" className="js-s0 invisible" />
      <div className="js-s0 invisible absolute left-[5cqw] top-[18cqh] flex w-[34cqw] items-center gap-[1cqw] border border-[#E8C25A]/30 bg-black/55 p-[0.8cqw]">
        <Raft className="js-pod h-[9cqh] w-[12cqw] shrink-0" />
        <p className="font-body text-[0.84cqw] leading-snug text-white/88">La nave de Reed se abre tras <b>ocho años</b> en suspensión. Doctor Strange los encuentra. La nave del Maker y la Cábala también llega.</p>
      </div>
      <Panel19 stage="battle" className="js-s1 invisible absolute left-[5cqw] top-[38cqh] w-[34cqw]" title="Doom gobierna lo que queda" tag="comic">
        <p className="font-body text-[0.84cqw] leading-snug text-white/88">Los supervivientes descubren que el multiverso ha desaparecido y que Doom reina como un dios sobre Battleworld.</p>
      </Panel19>
      <div className="js-s2 invisible absolute bottom-[12cqh] left-[5cqw] grid w-[34cqw] grid-cols-2 gap-[0.6cqw]">
        <div className="border border-[#E8C25A]/40 bg-black/55 px-[0.8cqw] py-[0.6cqh]">
          <p className="font-hud text-[0.74cqw] font-bold uppercase tracking-[0.14em] text-[#E8C25A]">Habitantes de Battleworld</p>
          <p className="font-body text-[0.78cqw] leading-snug text-white/85">Para ellos, Doom es el dios que creó el mundo.</p>
        </div>
        <div className="border border-[#4A9AFF]/40 bg-black/55 px-[0.8cqw] py-[0.6cqh]">
          <p className="font-hud text-[0.74cqw] font-bold uppercase tracking-[0.14em] text-[#4A9AFF]">Supervivientes</p>
          <p className="font-body text-[0.78cqw] leading-snug text-white/85">Recuerdan el multiverso anterior y saben que no siempre fue así.</p>
        </div>
      </div>
      <div className="js-s3 invisible absolute right-[5cqw] top-[18cqh] w-[48cqw]">
        <div className="flex items-center justify-between">
          <p className="font-hud text-[0.82cqw] font-bold uppercase tracking-[0.16em] text-white">Expedientes · quienes conservan los recuerdos</p>
          <span className="font-mono text-[0.55cqw] uppercase tracking-[0.12em] text-white/45">Lista parcial · fuentes consultadas</span>
        </div>
        <div className="mt-[0.6cqh] grid grid-cols-5 gap-[0.5cqw]">
          {SURVIVORS.map((s) => (
            <button key={s.id} type="button" onClick={(e) => (pick(s), e.currentTarget.blur())} style={{ outline: sel?.id === s.id ? '2px solid #fff' : undefined }}>
              <Face p={CAST19[s.id]} dir={CAST_DIR19} className="h-[13cqh] w-full" />
            </button>
          ))}
        </div>
        <Panel19 stage="battle" className="mt-[0.8cqh] min-h-[11cqh]" title={sel ? `${CAST19[sel.id].name} · ${FROM_LABEL[sel.from]}` : 'Toca un expediente'} tag="comic">
          <p className="font-body text-[0.84cqw] leading-snug text-white/88">{sel ? sel.text : 'Supervivientes de la Tierra-616, del universo Ultimate y de la Cábala.'}</p>
        </Panel19>
      </div>
    </div>
  )
}

/* ───────────── Escena 29 · La decisión de Doctor Strange ───────────── */

export const STRANGE_STEPS = 5

const SPARKS = Array.from({ length: 14 }, (_, i) => [Math.cos(i * 2.4) * (24 + (i % 4) * 6), Math.sin(i * 2.4) * (18 + (i % 3) * 6)])

export function StrangeDecision({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL19.battle, mode: 'embers', intensity: 0.1 })
    if (reached(1)) {
      tl.fromTo(q('.js-spark'), { autoAlpha: 1, x: 0, y: 0 }, { x: (i) => `${SPARKS[i][0]}cqw`, y: (i) => `${SPARKS[i][1]}cqh`, autoAlpha: 0, duration: reduced ? 0.2 : 2.2, ease: 'power2.out', stagger: 0.04 }, 0.2).add(() => sfx19('cosmic'), 0.2)
    }
    if (reached(2)) {
      deferAtmosphere({ palette: PAL19.void, mode: 'cosmic', intensity: 0.05 })
      tl.to(q('.js-eye'), { autoAlpha: 0.15, scale: 0.8, duration: reduced ? 0.2 : 3, ease: 'power2.in' }, 0.4).to(q('.js-strange'), { filter: 'grayscale(1) brightness(0.4)', duration: reduced ? 0.2 : 3 }, 0.4)
    }
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={{ backgroundColor: VOID19 }}>
      <Head19 stage="battle" kicker="Escena 29 · Secret Wars #4" title="La decisión de Doctor Strange" tag="comic" className="js-s0 invisible" />
      <div className="absolute left-[30cqw] top-[48cqh]">
        {SPARKS.map((_, i) => (
          <span key={i} className="js-spark invisible absolute size-[0.9cqw] rounded-full" style={{ background: '#FFD8A0', boxShadow: '0 0 1cqw #FFB060' }} />
        ))}
      </div>
      <div className="absolute left-[20cqw] top-[24cqh] size-[46cqh]">
        <svg viewBox="0 0 100 100" className="js-eye js-s0 invisible absolute inset-0 h-full w-full" aria-hidden>
          <circle cx="50" cy="50" r="44" fill="none" stroke="#FFB060" strokeOpacity="0.6" strokeDasharray="3 5" />
          <path d="M14 50 Q50 18 86 50 Q50 82 14 50 Z" fill="none" stroke="#FFD8A0" strokeWidth="2" />
          <circle cx="50" cy="50" r="12" fill="#5FC46A" opacity="0.8" />
        </svg>
        <Face p={CAST19.strange} dir={CAST_DIR19} className="js-strange js-s0 invisible absolute left-1/2 top-1/2 h-[14cqh] w-[7.5cqw] -translate-x-1/2 -translate-y-1/2" />
      </div>
      <div className="absolute right-[5cqw] top-[20cqh] flex w-[38cqw] flex-col gap-[1.1cqh]">
        <Panel19 stage="battle" className="js-s0 invisible" title="Doom los descubre" tag="comic">
          <p className="font-body text-[0.84cqw] leading-snug text-white/88">Doom descubre la presencia de los supervivientes.</p>
        </Panel19>
        <Panel19 stage="battle" className="js-s1 invisible" title="Strange los protege" tag="comic">
          <p className="font-body text-[0.84cqw] leading-snug text-white/88">Usa sus poderes para dispersarlos por Battleworld y ponerlos a salvo.</p>
        </Panel19>
        <Panel19 stage="battle" className="js-s2 invisible" title="El precio" tag="comic">
          <p className="font-body text-[0.84cqw] leading-snug text-white/88">Furioso, Doom acaba con la vida de Strange.</p>
        </Panel19>
        <Panel19 stage="battle" className="js-s3 invisible" title="Lo que demuestra" tag="interp">
          <p className="font-body text-[0.88cqw] leading-snug text-white">Strange no compartía incondicionalmente la autoridad de Doom: cuando tuvo que elegir, protegió a los supervivientes.</p>
        </Panel19>
        <div className="js-s4 invisible flex flex-col gap-[0.4cqh] border border-white/15 bg-black/60 px-[1cqw] py-[0.7cqh]">
          <p className="flex items-center gap-[0.5cqw] font-body text-[0.8cqw] text-white/85">
            <OriginTag kind="comic" short /> Doctor Strange (Secret Wars, 2015): muere en Battleworld.
          </p>
          <p className="flex items-center gap-[0.5cqw] font-body text-[0.8cqw] text-white/85">
            <OriginTag kind="mcu" short /> El Doctor Strange del MCU no cambia.
          </p>
        </div>
      </div>
    </div>
  )
}

/* ───────────── Escena 30 · La rebelión ───────────── */

export const REBEL_STEPS = 4

export function Rebellion({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [sel, setSel] = useState<string | null>(null)
  const node = ALLIES.find((a) => a.id === sel)
  useBeats(root, step, ({ reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL19.battle, mode: 'embers', intensity: 0.14 })
  })
  const doom = ALLIES[0]
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={IMPERIAL19_BG}>
      <Head19 stage="battle" kicker="Escena 30 · Secret Wars #4–8" title="La rebelión contra Doom" tag="comic" className="js-s0 invisible" />
      <div className="absolute bottom-[12cqh] left-[4cqw] top-[17cqh] w-[60cqw] border border-[#E8C25A]/20 bg-black/35">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
          {ALLIES.slice(1).map((a) => (
            <line key={a.id} className={`js-s${a.wave} invisible`} x1={doom.x} y1={doom.y} x2={a.x} y2={a.y} stroke={a.side === 'doom' ? GOLD19 : '#FF6A6A'} strokeOpacity="0.6" strokeWidth="0.4" strokeDasharray={a.side === 'doom' ? undefined : '1.5 1'} vectorEffect="non-scaling-stroke" />
          ))}
        </svg>
        {ALLIES.map((a) => (
          <button key={a.id} type="button" onClick={(e) => (setSel(a.id), see19('s30', a.id), audio.sfx('select'), e.currentTarget.blur())} className={`js-s${a.wave} invisible absolute w-[12cqw] -translate-x-1/2 -translate-y-1/2 border px-[0.5cqw] py-[0.5cqh] text-center`} style={{ left: `${a.x}%`, top: `${a.y}%`, borderColor: sel === a.id ? '#fff' : `${a.color}aa`, background: a.id === 'doom' ? 'rgb(232 194 90 / 0.25)' : 'rgb(0 0 0 / 0.8)' }}>
            <span className="font-hud text-[0.74cqw] font-bold uppercase leading-tight tracking-[0.08em]" style={{ color: a.color }}>
              {a.label}
            </span>
          </button>
        ))}
        <span className="absolute bottom-[1.5%] left-[1.5%] font-mono text-[0.5cqw] uppercase tracking-[0.15em] text-white/45">Mapa de alianzas · línea discontinua = oposición a Doom</span>
      </div>
      <div className="absolute right-[5cqw] top-[17cqh] flex w-[26cqw] flex-col gap-[1cqh]">
        <Panel19 stage="battle" className="js-s0 invisible min-h-[16cqh]" title={node ? node.label : 'El orden se resquebraja'} tag="comic">
          <p className="font-body text-[0.84cqw] leading-snug text-white/88">{node ? node.text : 'Diferentes personajes empiezan a cuestionar el orden de Battleworld. Toca cada grupo.'}</p>
        </Panel19>
        <Panel19 stage="battle" className="js-s3 invisible" title="Muchas historias" tag="comic">
          <p className="font-body text-[0.8cqw] leading-snug text-white/80">Cada dominio tuvo sus propios cómics derivados. Aquí solo seguimos la historia principal.</p>
        </Panel19>
      </div>
    </div>
  )
}

/* ───────────── Escena 31 · El poder oculto ───────────── */

export const HIDDEN_STEPS = 4

export function HiddenPower({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [sel, setSel] = useState('owen')
  const n = POWER_CHAIN.find((x) => x.id === sel)!
  useBeats(root, step, ({ reached }) => {
    if (reached(0)) deferAtmosphere({ palette: { ...PAL19.battle, glow: OWEN }, mode: 'cosmic', intensity: 0.14 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={IMPERIAL19_BG}>
      <Head19 stage="battle" kicker="Escena 31 · Secret Wars #7–9" title="El poder oculto" tag="comic" className="js-s0 invisible" />
      <div className="js-s1 invisible absolute left-[5cqw] right-[5cqw] top-[20cqh] flex items-center gap-[0.6cqw]">
        {POWER_CHAIN.map((x, i) => (
          <div key={x.id} className="flex flex-1 items-center gap-[0.6cqw]">
            <button type="button" onClick={(e) => (setSel(x.id), see19('s31', x.id), audio.sfx('select'), e.currentTarget.blur())} className="flex-1 border px-[0.8cqw] py-[1.2cqh] text-center" style={{ borderColor: sel === x.id ? '#fff' : `${x.color}88`, background: sel === x.id ? `${x.color}26` : 'rgb(0 0 0 / 0.6)', boxShadow: `0 0 1.2cqw ${x.color}33` }}>
              <span className="font-display text-[1.4cqw] uppercase" style={{ color: x.color }}>
                {x.label}
              </span>
            </button>
            {i < POWER_CHAIN.length - 1 && <span className="font-display text-[1.6cqw] text-white/50">→</span>}
          </div>
        ))}
      </div>
      <Panel19 stage="battle" className="js-s1 invisible absolute left-[5cqw] top-[33cqh] w-[44cqw]" title={n.label} tag="comic">
        <p className="font-body text-[0.92cqw] leading-snug text-white/90">{n.text}</p>
      </Panel19>
      <div className="js-s2 invisible absolute bottom-[12cqh] left-[5cqw] h-[34cqh] w-[44cqw] overflow-hidden border border-[#5FE0C8]/40" style={{ background: 'linear-gradient(#1a160c 0 22%, #050608 22%)' }}>
        <span className="absolute left-[3%] top-[3%] font-hud text-[0.72cqw] font-bold uppercase tracking-[0.15em] text-[#E8C25A]">Doomstadt</span>
        <span className="absolute left-[3%] top-[26%] font-mono text-[0.55cqw] uppercase tracking-[0.15em] text-white/50">Bajo la ciudad</span>
        <MoleculeField shape="sphere" className="absolute inset-[24%_20%_0_20%] h-[76%] w-[60%]" />
        <span className="absolute bottom-[3%] right-[3%] font-hud text-[0.72cqw] font-bold uppercase tracking-[0.14em]" style={{ color: OWEN }}>
          Owen Reece
        </span>
      </div>
      <div className="absolute right-[5cqw] top-[33cqh] flex w-[38cqw] flex-col gap-[1cqh]">
        <Panel19 stage="battle" className="js-s2 invisible" title="Reed investiga" tag="comic">
          <p className="font-body text-[0.84cqw] leading-snug text-white/88">Reed y otros supervivientes investigan de dónde procede el poder de Doom. La respuesta está oculta bajo Doomstadt: Molecule Man.</p>
        </Panel19>
        <div className="js-s3 invisible grid grid-cols-2 gap-[0.6cqw]">
          {[CAST19.miles, CAST19.maker].map((p) => (
            <div key={p.id} className="flex items-center gap-[0.6cqw] border border-white/15 bg-black/60 p-[0.5cqw]">
              <Face p={p} dir={CAST_DIR19} className="h-[10cqh] w-[5.4cqw] shrink-0" />
              <p className="font-body text-[0.78cqw] leading-snug text-white/85">{p.id === 'miles-morales' ? 'Miles Morales también forma parte del descubrimiento.' : 'The Maker participa, aunque con sus propios planes.'}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ───────────── Escena 32 · Black Panther y las Gemas del Infinito ───────────── */

export const GAUNTLET_STEPS = 4

export function PantherGauntlet({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL19.battle, mode: 'embers', intensity: 0.14 })
    if (reached(1)) {
      tl.fromTo(q('.js-gem'), { autoAlpha: 0, scale: 0.3 }, { autoAlpha: 1, scale: 1, duration: reduced ? 0.2 : 0.6, stagger: 0.12, ease: 'back.out(2)' }, 0).add(() => sfx19('cosmic'), 0.3)
    }
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={IMPERIAL19_BG}>
      <Head19 stage="battle" kicker="Escena 32 · Secret Wars #6–9" title="Black Panther y las Gemas del Infinito" tag="comic" className="js-s0 invisible" />
      <div className="absolute bottom-[12cqh] left-[6cqw] top-[20cqh] w-[34cqw]">
        <div className="absolute inset-[12%] rounded-full" style={{ background: 'radial-gradient(circle, rgb(154 122 232 / 0.35), transparent 70%)' }} />
        {GEMS.map((g, i) => {
          const a = (i / GEMS.length) * Math.PI * 2 - Math.PI / 2
          return <GemIcon key={g.id} gem={g} className="js-gem invisible absolute size-[5cqw] -translate-x-1/2 -translate-y-1/2" style={{ left: `${50 + Math.cos(a) * 34}%`, top: `${50 + Math.sin(a) * 34}%` }} />
        })}
        <Face p={CAST19.tchalla} dir={CAST_DIR19} className="js-s0 invisible absolute left-1/2 top-1/2 h-[18cqh] w-[10cqw] -translate-x-1/2 -translate-y-1/2" />
      </div>
      <div className="absolute right-[5cqw] top-[20cqh] flex w-[44cqw] flex-col gap-[1.1cqh]">
        <Panel19 stage="battle" className="js-s0 invisible" title="Los objetos de Strange" tag="comic">
          <p className="font-body text-[0.84cqw] leading-snug text-white/88">Black Panther y Namor llegan a la Isla de Agamotto y acceden a los objetos de Strange. Entre ellos hay un Guantelete del Infinito que solo funciona en Doomstadt.</p>
        </Panel19>
        <Panel19 stage="battle" className="js-s1 invisible" title="Frente a Doom" tag="comic">
          <p className="font-body text-[0.84cqw] leading-snug text-white/88">Con el guantelete, Black Panther se enfrenta a Doom en la ofensiva final, junto a Namor.</p>
        </Panel19>
        <Panel19 stage="battle" className="js-s2 invisible" title="Parte de una estrategia" tag="comic">
          <p className="font-body text-[0.84cqw] leading-snug text-white/88">El enfrentamiento sirve para mantener ocupado a Doom mientras Reed intenta llegar hasta Molecule Man. Después, Black Panther usa la Gema de la Realidad para volver a Wakanda.</p>
        </Panel19>
        <Panel19 stage="battle" className="js-s3 invisible" title="Las reglas de esta historia" tag={['comic', 'theory']}>
          <p className="font-body text-[0.82cqw] leading-snug text-white/85">El funcionamiento de este guantelete pertenece a los cómics (Capítulo 03 explica las gemas del MCU). No se afirma que las gemas del cine vuelvan para resolver Doomsday.</p>
        </Panel19>
      </div>
    </div>
  )
}

/* ───────────── Escena 33 · Reed Richards contra Victor von Doom ───────────── */

export const DUEL_STEPS = 6

export function ReedVsDoom({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL19.battle, mode: 'embers', intensity: 0.16 })
    if (reached(2)) tl.to(q('.js-doomfig'), { filter: 'brightness(0.65) saturate(0.6)', duration: reduced ? 0.2 : 1.6 }, 0).add(() => sfx19('throne'), 0.1)
    if (reached(5)) {
      deferAtmosphere({ palette: PAL19.rebirth, mode: 'cosmic', intensity: 0.22 })
      tl.fromTo(q('.js-transfer'), { autoAlpha: 0, scaleX: 0 }, { autoAlpha: 1, scaleX: 1, duration: reduced ? 0.2 : 1.8, transformOrigin: '100% 50%' }, 0)
        .to(q('.js-reedfig'), { filter: `drop-shadow(0 0 2cqw ${REED19})`, duration: 1.2 }, 1)
        .add(() => sfx19('cosmic'), 0.2)
    }
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={IMPERIAL19_BG}>
      <AssetOr src={MEDIA19.reedDoom} alt="Reed y Doom en Secret Wars #9" className="absolute inset-0 h-full w-full opacity-20" fallback={<span />} />
      <Head19 stage="battle" kicker="Escena 33 · Secret Wars #9 · la escena central" title="Reed Richards contra Victor von Doom" tag="comic" className="js-s0 invisible" />
      {/* Duelo */}
      <div className="absolute left-[5cqw] top-[18cqh] h-[46cqh] w-[44cqw]">
        <div className="js-reedfig js-s0 invisible absolute bottom-0 left-[6%] flex h-full w-[30%] flex-col items-center justify-end">
          <svg viewBox="0 0 100 220" className="h-[86%] w-full" aria-hidden>
            <circle cx="50" cy="30" r="16" fill="#1a2440" stroke={REED19} strokeWidth="2" />
            <path d="M26 54 Q50 44 74 54 L80 130 L66 130 L62 214 L52 214 L50 140 L48 214 L38 214 L34 130 L20 130 Z" fill="#1a2a5a" stroke={REED19} strokeWidth="2" />
            <circle cx="50" cy="80" r="8" fill="none" stroke="#fff" strokeOpacity="0.7" />
          </svg>
          <p className="font-hud text-[0.8cqw] font-bold uppercase tracking-[0.14em]" style={{ color: REED19 }}>
            Reed
          </p>
        </div>
        <span className="js-transfer invisible absolute left-[30%] top-[38%] h-[1.2cqh] w-[40%] rounded-full" style={{ background: `linear-gradient(90deg, ${REED19}, #fff, ${OWEN})`, boxShadow: `0 0 2cqw ${OWEN}` }} />
        <div className="js-doomfig js-s0 invisible absolute bottom-0 right-[6%] flex h-full w-[30%] flex-col items-center justify-end">
          <DoomFigure className="h-[86%] w-full" cape={CAPE_WHITE} glow={GOLD19} />
          <p className="font-hud text-[0.8cqw] font-bold uppercase tracking-[0.14em]" style={{ color: GOLD19 }}>
            Victor
          </p>
        </div>
      </div>
      {/* Rivalidad */}
      <div className="js-s1 invisible absolute bottom-[12cqh] left-[5cqw] w-[44cqw]">
        <div className="grid grid-cols-[9cqw_1fr_1fr] gap-[0.4cqw]">
          <span className="font-mono text-[0.52cqw] uppercase tracking-[0.12em] text-white/45">Capítulo 17</span>
          <span className="font-hud text-[0.7cqw] font-bold uppercase tracking-[0.12em]" style={{ color: REED19 }}>
            Reed
          </span>
          <span className="font-hud text-[0.7cqw] font-bold uppercase tracking-[0.12em]" style={{ color: GOLD19 }}>
            Victor
          </span>
          {RIVALRY.map((r) => (
            <div key={r.k} className="contents">
              <span className="font-hud text-[0.66cqw] font-bold uppercase tracking-[0.1em] text-white/60">{r.k}</span>
              <span className="border-l border-white/15 pl-[0.4cqw] font-body text-[0.72cqw] leading-snug text-white/85">{r.reed}</span>
              <span className="border-l border-white/15 pl-[0.4cqw] font-body text-[0.72cqw] leading-snug text-white/85">{r.doom}</span>
            </div>
          ))}
        </div>
      </div>
      {/* Narración */}
      <div className="absolute right-[5cqw] top-[18cqh] flex w-[38cqw] flex-col gap-[1cqh]">
        <Panel19 stage="battle" className="js-s2 invisible" title="Un duelo justo" tag="comic">
          <p className="font-body text-[0.82cqw] leading-snug text-white/88">Molecule Man retira a Doom la mayor parte de su poder para que el enfrentamiento sea justo.</p>
        </Panel19>
        <Panel19 stage="battle" className="js-s3 invisible" title="No solo con fuerza" tag="comic">
          <p className="font-body text-[0.82cqw] leading-snug text-white/88">El conflicto se decide con palabras. Reed le recuerda que lo primero que hizo con un poder casi infinito fue quedarse con su vida y su familia.</p>
        </Panel19>
        <Panel19 stage="battle" className="js-s4 invisible" title="La confesión" tag="comic">
          <p className="font-body text-[0.9cqw] leading-snug text-white">Al final, Doom admite que Reed habría podido hacerlo mejor con ese poder.</p>
          <p className="mt-[0.4cqh] font-mono text-[0.52cqw] uppercase tracking-[0.12em] text-white/45">Narración original · no es una cita literal</p>
        </Panel19>
        <Panel19 stage="rebirth" className="js-s5 invisible" title="El poder cambia de manos" tag="comic">
          <p className="font-body text-[0.84cqw] leading-snug text-white/90">Molecule Man transfiere a Reed el poder que sostenía a Doom.</p>
        </Panel19>
      </div>
    </div>
  )
}

/* ───────────── Escena 34 · La caída de God Emperor Doom ───────────── */

export const FALL_STEPS = 4

export function DoomFall({ step, active }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [built, setBuilt] = useState(() => (step >= 1 ? 0 : DOMAINS.length))
  // Battleworld se deshace dominio a dominio (paso 1). Al volver a la escena se muestra el estado final.
  useEffect(() => {
    if (!active) return
    const target = step >= 1 ? 0 : DOMAINS.length
    const id = window.setInterval(() => setBuilt((b) => (b === target ? b : b + (target > b ? 1 : -1))), 260)
    return () => window.clearInterval(id)
  }, [step, active])
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL19.battle, mode: 'embers', intensity: 0.12 })
      tl.to(q('.js-doomfall'), { filter: 'grayscale(1) brightness(0.5)', duration: reduced ? 0.2 : 3 }, 0.4)
    }
    if (reached(1)) tl.add(() => sfx19('rift'), 0.1)
    if (reached(2)) {
      deferAtmosphere({ palette: PAL19.void, mode: 'cosmic', intensity: 0.08 })
      tl.to(q('.js-imperial'), { autoAlpha: 0, duration: reduced ? 0.2 : 2.5 }, 0)
    }
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={COSMOS_BG}>
      <div className="js-imperial pointer-events-none absolute inset-0" style={IMPERIAL19_BG} />
      <Head19 stage="battle" kicker="Escena 34 · Secret Wars #9" title="La caída de God Emperor Doom" tag="comic" className="js-s0 invisible" />
      <div className="js-s0 invisible absolute bottom-[10cqh] left-[4cqw] top-[16cqh] w-[52cqw]">
        <BattleworldExplorer built={built} controls={false} panel={false} className="absolute inset-0" />
      </div>
      <DoomFigure className="js-doomfall js-s0 invisible absolute bottom-[12cqh] right-[38cqw] h-[34cqh] w-[8cqw]" cape={CAPE_WHITE} glow={IVORY19} />
      <div className="absolute right-[5cqw] top-[18cqh] flex w-[31cqw] flex-col gap-[1.1cqh]">
        <Panel19 stage="battle" className="js-s0 invisible" title="Sin poder" tag="comic">
          <p className="font-body text-[0.84cqw] leading-snug text-white/88">Doom pierde el poder que lo convertía en dios.</p>
        </Panel19>
        <Panel19 stage="battle" className="js-s1 invisible" title="Battleworld se deshace" tag="comic">
          <p className="font-body text-[0.84cqw] leading-snug text-white/88">Cuando el poder pasa a Reed, Battleworld desaparece.</p>
        </Panel19>
        <Panel19 stage="rebirth" className="js-s3 invisible" title="Una nueva etapa" tag="comic">
          <p className="font-body text-[0.84cqw] leading-snug text-white/88">La caída de Doom abre la puerta a reconstruir la realidad.</p>
        </Panel19>
        <Panel19 stage="rebirth" className="js-s3 invisible" title="¿Y en el cine?" tag="theory">
          <p className="font-body text-[0.8cqw] leading-snug text-white/80">No es un desenlace confirmado de Avengers: Secret Wars.</p>
        </Panel19>
      </div>
    </div>
  )
}
