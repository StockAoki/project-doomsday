import { useRef, useState } from 'react'
import { audio } from '../../../engine/audio'
import { hasAsset } from '../../../lib/asset'
import { useStore } from '../../../lib/createStore'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { AssetOr } from '../../acto-1/c03/GemIcon'
import { CAST as CAST12, CAST_DIR as CAST_DIR12 } from '../../acto-3/c12/data12'
import { Face, Figure } from '../../acto-3/c12/kit12'
import { useBeats } from '../../acto-3/c12/useBeats'
import { BattleworldExplorer } from '../../shared/battleworld/BattleworldExplorer'
import { DOMAINS } from '../../shared/battleworld/battleworldModel'
import { DoomFigure } from '../../shared/doom/DoomFigure'
import { OriginTag } from '../../shared/doom/OriginTag'
import { CAST19, ORDER, STRANGE_COMPARE, THORS } from './content19'
import { addFragment19, btn19, c19, CAST_DIR19, GOLD19, IMPERIAL19_BG, IVORY19, MEDIA19, OWEN, PAL19, see19, sfx19, SILVER19, STRANGE19, VOID19 } from './data19'
import { Hammer, Head19, Panel19, Throne } from './kit19'

/* ═══════════════════════════════════════════════════════════════
   Escenas 21–27 del Capítulo 19 · ETAPA 3 — Battleworld.
   Blanco, dorado y plateado; arquitectura imperial; fragmentos de
   civilizaciones. God Emperor Doom, el nacimiento de Battleworld,
   BattleworldExplorer, el orden imperial, el Cuerpo de Thors, el
   sheriff Strange y la familia de Doom. HISTORIA DE LOS CÓMICS.
   ═══════════════════════════════════════════════════════════════ */

const CAPE_WHITE = ['#F4F2EA', '#9AA0A8', '#ECEAE2', '#6A7078'] as const

/* ───────────── Escena 21 · Doom consigue el poder de los Beyonders ───────────── */

export const GOD_STEPS = 6

export function GodEmperor({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL19.doom, mode: 'doom', intensity: 0.12 })
    if (reached(1)) {
      tl.fromTo(q('.js-blast'), { autoAlpha: 0, scale: 0.3 }, { autoAlpha: 1, scale: 1.4, duration: reduced ? 0.2 : 1.2, ease: 'expo.out' }, 0)
        .to(q('.js-blast'), { autoAlpha: 0, duration: 1.4 }, 1.2)
        .add(() => sfx19('rift'), 0.1)
    }
    if (reached(2)) {
      deferAtmosphere({ palette: PAL19.battle, mode: 'cosmic', intensity: 0.22 })
      tl.fromTo(q('.js-beam'), { autoAlpha: 0, scaleX: 0 }, { autoAlpha: 1, scaleX: 1, duration: reduced ? 0.2 : 1.6, transformOrigin: '0% 50%' }, 0).add(() => sfx19('cosmic'), 0.2)
    }
    if (reached(3)) {
      tl.to(q('.js-green'), { filter: 'saturate(0) brightness(1.6)', duration: reduced ? 0.2 : 2.5 }, 0)
        .to(q('.js-green'), { autoAlpha: 0, duration: reduced ? 0.2 : 1.5 }, reduced ? 0.2 : 2)
        .fromTo(q('.js-white'), { autoAlpha: 0 }, { autoAlpha: 1, duration: reduced ? 0.2 : 2 }, reduced ? 0.2 : 1.6)
        .to(q('.js-beam'), { autoAlpha: 0, duration: 1 }, 2.5)
    }
    if (reached(4)) {
      deferAtmosphere({ palette: PAL19.battle, mode: 'embers', intensity: 0.2 })
      tl.fromTo(q('.js-title > *'), { autoAlpha: 0, y: 20, letterSpacing: '0.5em' }, { autoAlpha: 1, y: 0, letterSpacing: '0.12em', duration: reduced ? 0.3 : 1.6, stagger: 0.5, ease: 'expo.out' }, 0).add(() => sfx19('throne'), 0.2)
    }
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={{ backgroundColor: VOID19 }}>
      <div className="pointer-events-none absolute inset-0" style={IMPERIAL19_BG} />
      <Head19 stage="battle" kicker="Escena 21 · Secret Wars #5" title="Doom consigue el poder de los Beyonders" tag="comic" className="js-s0 invisible" />
      {/* Owen (izquierda) → Doom (centro) */}
      <div className="js-s0 invisible absolute left-[8cqw] top-[40cqh] flex flex-col items-center gap-[0.6cqh]">
        <span className="block size-[9cqh] rounded-full" style={{ background: `radial-gradient(circle, #fff, ${OWEN} 40%, transparent 70%)`, boxShadow: `0 0 3cqw ${OWEN}` }} />
        <span className="font-hud text-[0.78cqw] font-bold uppercase tracking-[0.14em]" style={{ color: OWEN }}>
          Owen Reece
        </span>
      </div>
      <span className="js-beam invisible absolute left-[12cqw] top-[44.5cqh] h-[1.2cqh] w-[32cqw] rounded-full" style={{ background: `linear-gradient(90deg, ${OWEN}, #fff, ${GOLD19})`, boxShadow: `0 0 2cqw ${GOLD19}` }} />
      <span className="js-blast invisible pointer-events-none absolute left-[10cqw] top-[25cqh] size-[40cqh] rounded-full" style={{ background: 'radial-gradient(circle, #fff, rgb(244 239 226 / 0.6) 25%, transparent 65%)' }} />
      <div className="absolute bottom-[8cqh] left-[40cqw] top-[16cqh] w-[18cqw]">
        <DoomFigure className="js-green js-s0 invisible absolute inset-0 h-full w-full" />
        <DoomFigure className="js-white invisible absolute inset-0 h-full w-full" cape={CAPE_WHITE} glow={GOLD19} style={{ filter: `drop-shadow(0 0 1.6cqw ${GOLD19}88)` }} />
      </div>
      <div className="js-title pointer-events-none absolute right-[5cqw] top-[30cqh] w-[34cqw] text-center">
        <p className="invisible font-regal text-[3.4cqw] font-bold uppercase leading-none" style={{ color: IVORY19, textShadow: `0 0 2cqw ${GOLD19}` }}>
          God Emperor Doom
        </p>
        <p className="invisible mt-[1.4cqh] font-regal text-[2cqw] uppercase leading-none" style={{ color: GOLD19 }}>
          Dios Emperador Doom
        </p>
      </div>
      <div className="absolute bottom-[12cqh] right-[5cqw] flex w-[34cqw] flex-col gap-[1cqh]">
        <Panel19 stage="battle" className="js-s1 invisible" title="La bomba" tag="comic">
          <p className="font-body text-[0.82cqw] leading-snug text-white/88">Doom, Strange y Owen detonan una bomba hecha de Molecule Men contra los Beyonders, que mueren.</p>
        </Panel19>
        <Panel19 stage="battle" className="js-s2 invisible" title="El poder cambia de manos" tag="comic">
          <p className="font-body text-[0.82cqw] leading-snug text-white/88">Owen absorbe el poder de los Beyonders y lo canaliza hacia Doom. Es la pieza fundamental para acceder a ese poder y mantenerlo.</p>
        </Panel19>
      </div>
      <div className="js-s5 invisible absolute bottom-[12cqh] left-[40cqw] flex w-[18cqw] flex-col items-center gap-[0.4cqh]">
        <OriginTag kind="comic" />
        <p className="text-center font-mono text-[0.55cqw] uppercase tracking-[0.12em] text-white/60">Apariencia de los cómics · no es un diseño cinematográfico confirmado</p>
      </div>
    </div>
  )
}

/* ───────────── Escena 22 · El nacimiento de Battleworld ───────────── */

export const BIRTH_STEPS = 6

const FRAGS = [
  [10, 24, 4, '#7FA8E8'],
  [80, 18, 5, '#D8506A'],
  [18, 70, 3.6, '#5FC46A'],
  [86, 66, 4.4, '#B07AF0'],
  [46, 14, 3.2, '#5FD8E8'],
  [62, 82, 3.8, '#9FC8F2'],
  [30, 44, 2.8, '#E8C25A'],
  [70, 40, 3, '#4FD8B0'],
] as const

export function BattleworldBirth({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const built = step >= 4 ? DOMAINS.length : step >= 3 ? 7 : step >= 2 ? 3 : 0
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL19.silver, mode: 'cosmic', intensity: 0.14 })
      if (!reduced) tl.to(q('.js-frag'), { y: '-=12', rotate: '+=10', duration: 4, ease: 'sine.inOut', yoyo: true, repeat: 1 }, 0)
    }
    if (reached(1)) {
      const host = root.current!.getBoundingClientRect()
      q('.js-frag').forEach((el, i) => {
        const r = el.getBoundingClientRect()
        tl.to(el, { x: host.left + host.width * 0.38 - (r.left + r.width / 2), y: host.top + host.height * 0.52 - (r.top + r.height / 2), scale: 0.3, autoAlpha: 0, duration: reduced ? 0.2 : 2.2, ease: 'power2.in' }, i * 0.12)
      })
      tl.add(() => sfx19('cosmic'), 0.2)
    }
    if (reached(2)) {
      deferAtmosphere({ palette: PAL19.battle, mode: 'embers', intensity: 0.18 })
      tl.fromTo(q('.js-planet'), { autoAlpha: 0, scale: 0.6 }, { autoAlpha: 1, scale: 1, duration: reduced ? 0.3 : 2, ease: 'expo.out' }, 0).add(() => sfx19('create'), 0.3)
    }
    if (reached(3) || reached(4)) tl.add(() => sfx19('create'), 0.1)
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={{ backgroundColor: '#030306' }}>
      <Head19 stage="battle" kicker="Escena 22 · Secret Wars (2015)" title="El nacimiento de Battleworld" tag={['comic', 'concept']} className="js-s0 invisible" />
      {FRAGS.map(([x, y, s, c], i) => (
        <svg key={i} viewBox="0 0 40 40" className="js-frag js-s0 invisible absolute" style={{ left: `${x}cqw`, top: `${y}cqh`, width: `${s}cqw`, height: `${s}cqw` }} aria-hidden>
          <path d="M4 30 L18 4 L36 14 L28 36 Z" fill={c} fillOpacity="0.55" stroke="#F4EFE2" strokeOpacity="0.8" />
          <path d="M18 4 L22 22 L28 36 M22 22 L4 30" stroke="#fff" strokeOpacity="0.4" fill="none" />
        </svg>
      ))}
      <div className="js-planet invisible absolute bottom-[10cqh] left-[4cqw] top-[16cqh] w-[62cqw]">
        <BattleworldExplorer built={built} controls={false} panel={false} className="absolute inset-0" />
      </div>
      <div className="absolute right-[4cqw] top-[18cqh] flex w-[27cqw] flex-col gap-[1cqh]">
        <Panel19 stage="battle" className="js-s0 invisible" title="Fragmentos" tag="comic">
          <p className="font-body text-[0.82cqw] leading-snug text-white/88">Restos de muchas realidades destruidas flotan en el vacío.</p>
        </Panel19>
        <Panel19 stage="battle" className="js-s1 invisible" title="Unirlos" tag="comic">
          <p className="font-body text-[0.82cqw] leading-snug text-white/88">Con su nuevo poder, Doom preserva esos fragmentos y los une en un solo planeta.</p>
        </Panel19>
        <Panel19 stage="battle" className="js-s3 invisible" title="Un mundo hecho de mundos" tag="comic">
          <p className="font-body text-[0.82cqw] leading-snug text-white/88">Cada dominio procede de una realidad distinta. Battleworld es lo que queda de muchas de ellas.</p>
        </Panel19>
        <Panel19 stage="battle" className="js-s5 invisible" title="Lo que hizo y lo que no" tag="interp">
          <p className="font-body text-[0.86cqw] leading-snug text-white">Doom no evitó la desaparición del multiverso original: preservó parte de lo que quedaba y creó un mundo nuevo a su medida.</p>
        </Panel19>
      </div>
    </div>
  )
}

/* ───────────── Escena 23 · Battleworld interactivo ───────────── */

export const EXPLORER_STEPS = 2

export function BattleworldScene({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [built, setBuilt] = useState(DOMAINS.length)
  const { fragmentsBuilt } = useStore(c19)
  useBeats(root, step, ({ reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL19.battle, mode: 'embers', intensity: 0.14 })
  })
  const add = () => {
    setBuilt((b) => Math.min(DOMAINS.length, b + 1))
    addFragment19()
    sfx19('create')
  }
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={IMPERIAL19_BG}>
      <Head19 stage="battle" kicker="Escena 23 · BattleworldExplorer" title="Battleworld" tag={['comic', 'concept']} className="js-s0 invisible" />
      <BattleworldExplorer built={built} onSelect={(id) => see19('s23', id)} className="js-s0 invisible absolute bottom-[12cqh] left-[4cqw] right-[4cqw] top-[16cqh]" />
      <div className="js-s0 invisible absolute right-[4cqw] top-[7cqh] flex items-center gap-[0.5cqw]">
        {built < DOMAINS.length ? (
          <button type="button" className={`${btn19} border-[#E8C25A]/70 bg-[#E8C25A]/15`} onClick={(e) => (add(), e.currentTarget.blur())}>
            ✦ Añadir fragmento ({built}/{DOMAINS.length})
          </button>
        ) : (
          <button type="button" className={`${btn19} border-white/30 bg-black/60`} onClick={(e) => (setBuilt(0), audio.sfx('whoosh'), e.currentTarget.blur())}>
            Construir desde el vacío
          </button>
        )}
        <span className="font-mono text-[0.55cqw] uppercase tracking-[0.15em] text-white/45">Fragmentos añadidos por Fio: {fragmentsBuilt}</span>
      </div>
      <p className="js-s1 invisible absolute bottom-[8.5cqh] left-[4cqw] font-body text-[0.78cqw] text-white/65">Dominios reales de los cómics en un mapa conceptual. No se afirma que aparezcan en Avengers: Secret Wars.</p>
    </div>
  )
}

/* ───────────── Escena 24 · El orden de God Emperor Doom ───────────── */

export const ORDER_STEPS = 5

export function EmperorOrder({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [sel, setSel] = useState('dios')
  const item = ORDER.find((o) => o.id === sel)!
  useBeats(root, step, ({ reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL19.battle, mode: 'embers', intensity: 0.14 })
  })
  const waves = [1, 1, 2, 3, 3]
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={IMPERIAL19_BG}>
      <Head19 stage="battle" kicker="Escena 24 · Battleworld" title="El orden de God Emperor Doom" tag="comic" className="js-s0 invisible" />
      <div className="js-s0 invisible absolute bottom-[12cqh] left-[5cqw] top-[18cqh] w-[26cqw] border border-[#E8C25A]/40 bg-black/40">
        <AssetOr src={MEDIA19.battleworldMap} alt="Mapa oficial de Battleworld" className="absolute inset-0 h-full w-full opacity-70" fallback={<Throne className="absolute inset-[6%] h-[88%] w-[88%]" />} />
        <span className="absolute bottom-[1.5%] left-[3%] font-mono text-[0.5cqw] uppercase tracking-[0.15em] text-white/50">
          {/* Misma comprobación que AssetOr: el pie describe lo que se ve (mapa oficial o dibujo propio). */}
          {hasAsset(MEDIA19.battleworldMap) ? 'Mapa oficial de Battleworld — Secret Wars (2015)' : 'Trono sobre el Árbol del Mundo · diseño propio'}
        </span>
      </div>
      <div className="absolute left-[34cqw] right-[5cqw] top-[18cqh] grid grid-cols-5 gap-[0.6cqw]">
        {ORDER.map((o, i) => (
          <button key={o.id} type="button" onClick={(e) => (setSel(o.id), see19('s24', o.id), audio.sfx('select'), e.currentTarget.blur())} className={`js-s${waves[i]} invisible border px-[0.6cqw] py-[1cqh] text-center`} style={{ borderColor: sel === o.id ? GOLD19 : 'rgb(244 239 226 / 0.25)', background: sel === o.id ? 'rgb(232 194 90 / 0.18)' : 'rgb(0 0 0 / 0.55)' }}>
            <span className="font-regal text-[1.1cqw] font-bold uppercase" style={{ color: sel === o.id ? IVORY19 : GOLD19 }}>
              {o.title}
            </span>
          </button>
        ))}
      </div>
      <Panel19 stage="battle" className="js-s1 invisible absolute left-[34cqw] right-[5cqw] top-[30cqh] min-h-[16cqh]" title={item.title} tag="comic">
        <p className="font-body text-[1cqw] leading-snug text-white/90">{item.text}</p>
      </Panel19>
      <Panel19 stage="battle" className="js-s4 invisible absolute bottom-[12cqh] left-[34cqw] right-[5cqw]" title="Preservar no es liberar" tag="interp">
        <p className="font-body text-[0.94cqw] leading-snug text-white">Doom conservó parte de la existencia, pero no construyó una sociedad libre: fronteras cerradas, barones nombrados por él y castigos para quien lo desafía.</p>
      </Panel19>
    </div>
  )
}

/* ───────────── Escena 25 · El Cuerpo de Thors ───────────── */

export const THORS_STEPS = 4

export function ThorCorps({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL19.silver, mode: 'electric', intensity: 0.16 })
    if (reached(1)) {
      tl.fromTo(q('.js-thor'), { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: reduced ? 0.2 : 0.8, stagger: 0.18 }, 0)
        .fromTo(q('.js-flash'), { autoAlpha: 0 }, { autoAlpha: 0.7, duration: 0.08, yoyo: true, repeat: 3 }, 0.1)
        .add(() => sfx19('hammer'), 0.1)
    }
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={{ ...IMPERIAL19_BG, backgroundColor: '#05070C' }}>
      <span className="js-flash invisible pointer-events-none absolute inset-0 bg-[#DCE8FF]" />
      <Head19 stage="battle" kicker="Escena 25 · Doomgard" title="El Cuerpo de Thors" tag="comic" className="js-s0 invisible" />
      <div className="absolute left-[5cqw] right-[5cqw] top-[20cqh] grid grid-cols-6 gap-[0.8cqw]">
        {THORS.map((t, i) => (
          <div key={t.name} className="js-thor invisible relative flex h-[42cqh] flex-col items-center border border-[#C8CED8]/30 bg-gradient-to-b from-[#0E1420] to-black/80 pt-[1cqh]">
            <Hammer v={i} className="h-[13cqh] w-[5cqw]" color={i === 3 ? '#E8EEF6' : SILVER19} />
            <Figure className="mt-[1cqh] h-[18cqh] w-[6cqw]" color={i === 3 ? '#9FC8F2' : ['#6A7AA8', '#8A6A5A', '#5A8A7A', '', '#A88A5A', '#7A5AA8'][i]} />
            <p className="mt-auto font-hud text-[0.78cqw] font-bold uppercase tracking-[0.12em] text-white">{t.name}</p>
            <p className="mb-[0.6cqh] font-mono text-[0.5cqw] uppercase tracking-[0.1em] text-white/50">{t.note}</p>
          </div>
        ))}
      </div>
      <div className="absolute bottom-[12cqh] left-[5cqw] right-[5cqw] flex gap-[1cqw]">
        <Panel19 stage="battle" className="js-s1 invisible flex-1" title="La policía de Battleworld" tag="comic">
          <p className="font-body text-[0.82cqw] leading-snug text-white/88">Diferentes versiones de Thor mantienen el orden de Doom bajo el mando del sheriff Strange. Para formar parte del cuerpo hay que poder levantar Mjolnir.</p>
        </Panel19>
        <Panel19 stage="battle" className="js-s2 invisible flex-1" title="Variantes" tag="interp">
          <p className="font-body text-[0.82cqw] leading-snug text-white/88">Recuerda el Capítulo 08: una variante es otra versión de alguien. Aquí son muchas versiones del mismo héroe, reunidas al servicio de un dios.</p>
        </Panel19>
        <Panel19 stage="battle" className="js-s3 invisible flex-1" title="No son las del cine" tag="comic">
          <p className="font-body text-[0.82cqw] leading-snug text-white/88">La galería es ilustrativa. Estas variantes pertenecen a los cómics, no al MCU.</p>
        </Panel19>
      </div>
    </div>
  )
}

/* ───────────── Escena 26 · Doctor Strange, el sheriff ───────────── */

export const SHERIFF_STEPS = 4

export function SheriffStrange({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL19.battle, mode: 'embers', intensity: 0.12 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={IMPERIAL19_BG}>
      <Head19 stage="battle" kicker="Escena 26 · Battleworld" title="Doctor Strange, el sheriff" tag="comic" className="js-s0 invisible" />
      <div className="absolute left-[5cqw] top-[20cqh] flex w-[30cqw] flex-col gap-[1cqh]">
        <div className="js-s0 invisible flex gap-[1cqw]">
          <Face p={CAST19.strange} dir={CAST_DIR19} className="h-[20cqh] w-[11cqw] shrink-0" />
          <div className="flex flex-col justify-center gap-[0.5cqh]">
            <p className="font-regal text-[1.4cqw] font-bold uppercase leading-none" style={{ color: STRANGE19 }}>
              Sheriff Strange
            </p>
            <p className="font-body text-[0.84cqw] leading-snug text-white/85">Aliado y autoridad de Battleworld: la mano derecha de Doom.</p>
          </div>
        </div>
        <Panel19 stage="battle" className="js-s1 invisible" title="Conoce la verdad" tag="comic">
          <p className="font-body text-[0.84cqw] leading-snug text-white/88">Sabe cómo nació este mundo: él y Doom acabaron con los Beyonders y tomaron su poder.</p>
        </Panel19>
        <Panel19 stage="battle" className="js-s2 invisible" title="Sus responsabilidades" tag="comic">
          <p className="font-body text-[0.84cqw] leading-snug text-white/88">Dirige al Cuerpo de Thors y vive en la Isla de Agamotto, que conserva como recuerdo de su mundo. Sirve a Doom, pero conserva su propio criterio.</p>
        </Panel19>
      </div>
      <div className="js-s3 invisible absolute right-[5cqw] top-[20cqh] w-[52cqw]">
        <div className="grid grid-cols-[9cqw_1fr_1fr] items-stretch gap-[0.5cqw]">
          <span />
          <div className="flex items-center gap-[0.6cqw] border border-[#5BE3C8]/40 bg-black/60 p-[0.5cqw]">
            <Face p={CAST12.strange} dir={CAST_DIR12} className="h-[8cqh] w-[4.4cqw] shrink-0" label={false} />
            <div>
              <OriginTag kind="mcu" />
              <p className="mt-[0.3cqh] font-hud text-[0.78cqw] font-bold uppercase text-white">Doctor Strange del MCU</p>
            </div>
          </div>
          <div className="flex items-center gap-[0.6cqw] border border-[#F2B53A]/40 bg-black/60 p-[0.5cqw]">
            <Face p={CAST19.strange} dir={CAST_DIR19} className="h-[8cqh] w-[4.4cqw] shrink-0" label={false} />
            <div>
              <OriginTag kind="comic" />
              <p className="mt-[0.3cqh] font-hud text-[0.78cqw] font-bold uppercase text-white">Strange · Secret Wars 2015</p>
            </div>
          </div>
          {STRANGE_COMPARE.map((r) => (
            <div key={r.k} className="contents">
              <span className="flex items-center font-hud text-[0.72cqw] font-bold uppercase tracking-[0.12em] text-white/60">{r.k}</span>
              <p className="border border-white/10 bg-black/55 px-[0.7cqw] py-[0.7cqh] font-body text-[0.8cqw] leading-snug text-white/85">{r.mcu}</p>
              <p className="border border-white/10 bg-black/55 px-[0.7cqw] py-[0.7cqh] font-body text-[0.8cqw] leading-snug text-white/85">{r.comic}</p>
            </div>
          ))}
        </div>
        <p className="mt-[0.8cqh] font-body text-[0.76cqw] text-white/60">Son personajes de continuidades distintas: sus historias no se mezclan.</p>
      </div>
    </div>
  )
}

/* ───────────── Escena 27 · La familia de Doom ───────────── */

export const FAMILY_STEPS = 4

export function DoomFamily({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL19.battle, mode: 'embers', intensity: 0.14 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={IMPERIAL19_BG}>
      <Head19 stage="battle" kicker="Escena 27 · Battleworld" title="La familia de Doom" tag="comic" className="js-s0 invisible" />
      <div className="absolute bottom-[10cqh] left-[4cqw] top-[16cqh] w-[52cqw]">
        <Throne className="js-s0 invisible absolute left-1/2 top-0 h-[70%] w-[50%] -translate-x-1/2" />
        <DoomFigure className="js-s0 invisible absolute left-1/2 top-[6%] h-[64%] w-[16%] -translate-x-1/2" cape={CAPE_WHITE} glow={GOLD19} />
        <div className="js-s1 invisible absolute inset-x-0 bottom-0 flex justify-center gap-[1cqw]">
          {[CAST19.sue, CAST19.franklin, CAST19.valeria].map((p) => (
            <Face key={p.id} p={p} dir={CAST_DIR19} className="h-[18cqh] w-[10cqw]" />
          ))}
        </div>
      </div>
      <div className="absolute right-[5cqw] top-[18cqh] flex w-[34cqw] flex-col gap-[1.1cqh]">
        <Panel19 stage="battle" className="js-s1 invisible" title="Una revelación" tag="comic">
          <p className="font-body text-[0.86cqw] leading-snug text-white/90">En Battleworld, Sue Storm es la esposa de Doom, y Franklin y Valeria Richards son sus hijos.</p>
        </Panel19>
        <Panel19 stage="battle" className="js-s2 invisible" title="La vida de Reed" tag="interp">
          <p className="font-body text-[0.86cqw] leading-snug text-white/90">Doom se ha quedado con la vida que asocia con Reed: su familia. Es una apropiación simbólica de todo lo que envidiaba de su rival.</p>
        </Panel19>
        <Panel19 stage="battle" className="js-s3 invisible" title="Para no confundirse" tag={['comic', 'theory']}>
          <p className="font-body text-[0.82cqw] leading-snug text-white/88">Son las versiones que viven en Battleworld, donde Doom ha reescrito la historia: no es que la familia de Reed lo abandonara. Con el tiempo, Valeria empieza a sospechar de su padre.</p>
          <p className="mt-[0.5cqh] font-body text-[0.78cqw] text-white/65">No se afirma que esto vaya a ocurrir en las películas.</p>
        </Panel19>
      </div>
    </div>
  )
}
