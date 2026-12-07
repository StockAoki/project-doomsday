import { gsap } from 'gsap'
import { useRef, useState } from 'react'
import { audio } from '../../../engine/audio'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { useStore } from '../../../lib/createStore'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { Caveat, Head12, Panel } from '../../acto-3/c12/kit12'
import { useBeats } from '../../acto-3/c12/useBeats'
import { HeroArchive } from '../../shared/heroes/HeroArchive'
import { Source, TvaStamp } from '../../shared/tva/TvaKit'
import { BEAST_FACTS, CYCLOPS, GAMBIT_FACTS, GAMBIT_VERSIONS, KURT_FACTS, MYSTIQUE_FACTS, MYSTIQUE_VERSIONS, OTHER_XMEN } from './content15'
import { addTo15, BEAST, btn15, c15, CAST_DIR15, CAST15, CEREBRO, GAMBIT, KURT, markOnce15, MYST_EYE, MYSTIQUE, PAL15, RUBY, sfx15, X_BLUE, X_YELLOW } from './data15'
import { Confirmed, Face15, FactList, Helix, XPanel } from './kit15'
import { MORPHS } from './shapes15'
import { BeamLab, MorphCanvas, TeleportStage } from './sims15'

/* ═══════════════════════════════════════════════════════════════
   Escenas 9–14 del Capítulo 15: Cíclope, Bestia, Mystique,
   Nightcrawler, Gambito y los demás X-Men.
   ═══════════════════════════════════════════════════════════════ */

/* ───────────── Escena 9 · Cíclope ───────────── */

export const CYCLOPS_STEPS = 3

export function Cyclops({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [aperture, setAperture] = useState(0.4)
  const [visor, setVisor] = useState(true)
  const [rebuild, setRebuild] = useState(0)
  useBeats(root, step, ({ reached }) => {
    if (reached(0)) deferAtmosphere({ palette: { ...PAL15.xmen, glow: RUBY }, mode: 'electric', intensity: 0.18 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Head12 kicker="Escena 9 · Scott Summers" title="Cíclope" color={RUBY} />
      <div className="absolute left-[5cqw] top-[20cqh] w-[40cqw]">
        <div className="js-s0 invisible flex items-center gap-[1cqw]">
          <Face15 p={CAST15.scott} className="h-[13cqh] w-[7.5cqw] shrink-0" label={false} />
          <p className="font-body text-[0.9cqw] leading-snug text-white/75">
            <b className="text-white">James Marsden</b> (X-Men, X2, The Last Stand) · <b className="text-white">Tye Sheridan</b>, versión joven (Apocalypse, Dark Phoenix).
          </p>
        </div>
        <FactList items={CYCLOPS} color={RUBY} className="mt-[1.4cqh]" itemClass={(i) => `invisible js-s${i < 3 ? 0 : i < 5 ? 1 : 2}`} />
      </div>
      <div className="js-s1 invisible absolute right-[4cqw] top-[18cqh] w-[46cqw]">
        <XPanel title="Simulación · visor y rayos ópticos" code="Fuerza de impacto" color={RUBY}>
          <BeamLab aperture={aperture} visor={visor} rebuild={rebuild} className="h-[36cqh] w-full bg-[#06080d]" />
          <div className="mt-[1cqh] flex flex-wrap items-center gap-[0.6cqw]">
            <label className="flex items-center gap-[0.5cqw] font-mono text-[0.62cqw] uppercase tracking-[0.15em] text-white/60">
              Apertura del visor
              <input type="range" min={0} max={1} step={0.05} value={aperture} disabled={!visor} onChange={(e) => setAperture(Number(e.target.value))} className="w-[9cqw] accent-[#FF3A4A]" />
            </label>
            <button type="button" onClick={(e) => (setVisor((v) => !v), sfx15('beam'), e.currentTarget.blur())} className={btn15} style={{ borderColor: visor ? 'rgb(255 255 255 / 0.3)' : RUBY, background: visor ? undefined : `${RUBY}33` }}>
              {visor ? 'Quitar el visor' : 'Ponerse el visor'}
            </button>
            <button type="button" onClick={(e) => (setRebuild((n) => n + 1), e.currentTarget.blur())} className={btn15} style={{ borderColor: 'rgb(255 255 255 / 0.3)' }}>
              Reconstruir
            </button>
          </div>
          <p className="mt-[0.8cqh] font-body text-[0.82cqw] leading-snug text-white/60">{visor ? 'Con el visor, Scott regula el rayo.' : 'Sin el visor, el rayo sale sin control en cuanto abre los ojos.'}</p>
          <Source kind="sim" className="mt-[0.6cqh]" />
        </XPanel>
      </div>
      <Confirmed className="js-s2 invisible absolute right-[4cqw] top-[80cqh] w-[46cqw]" actor="James Marsden" />
    </div>
  )
}

/* ───────────── Escena 10 · Bestia ───────────── */

export const BEAST_STEPS = 3

const LAB_TABS = [
  { id: 'gen', t: 'Análisis genético', d: 'Hank estudia la mutación con el rigor de un científico. Su propio suero, pensado para ocultar sus pies, acabó transformándolo.' },
  { id: 'cerebro', t: 'Diseño de Cerebro', d: 'En First Class construye la primera versión de Cerebro: un amplificador que conecta la telepatía de Charles con mentes de todo el mundo.' },
  { id: 'body', t: 'Fuerza y agilidad', d: 'Su cuerpo es mucho más fuerte y ágil que el de una persona corriente. Las películas no dan cifras.' },
]

export function Beast({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [tab, setTab] = useState(LAB_TABS[0].id)
  const { beastLinkAt } = useStore(c15)
  useBeats(root, step, ({ tl, reached }) => {
    if (reached(0)) deferAtmosphere({ palette: { ...PAL15.xmen, glow: BEAST }, mode: 'electric', intensity: 0.2 })
    if (reached(2)) tl.add(() => markOnce15('beastLinkAt'), 0)
  })
  const t = LAB_TABS.find((x) => x.id === tab)!
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Head12 kicker="Escena 10 · Hank McCoy" title="Bestia" color="#7A9AFF" />
      <div className="absolute left-[5cqw] top-[20cqh] w-[40cqw]">
        <div className="js-s0 invisible flex items-center gap-[1cqw]">
          <Face15 p={CAST15.hank} className="h-[13cqh] w-[7.5cqw] shrink-0" label={false} />
          <p className="font-body text-[0.9cqw] leading-snug text-white/75">
            <b className="text-white">Kelsey Grammer</b> (The Last Stand, The Marvels) · <b className="text-white">Nicholas Hoult</b>, versión joven (First Class → Dark Phoenix).
          </p>
        </div>
        <FactList items={BEAST_FACTS} color={BEAST} className="mt-[1.4cqh]" itemClass={(i) => `invisible js-s${i < 2 ? 0 : 1}`} />
      </div>
      <div className="js-s1 invisible absolute right-[4cqw] top-[18cqh] w-[46cqw]">
        <XPanel title="Laboratorio de Hank McCoy" code="Interfaz de laboratorio" color={BEAST}>
          <div className="flex gap-[0.4cqw]">
            {LAB_TABS.map((x) => (
              <button key={x.id} type="button" onClick={(e) => (setTab(x.id), audio.sfx('scan'), e.currentTarget.blur())} className="border px-[0.6cqw] py-[0.4cqh] font-hud text-[0.72cqw] font-bold uppercase tracking-[0.1em] text-white" style={{ borderColor: tab === x.id ? X_YELLOW : `${BEAST}88`, background: tab === x.id ? 'rgb(255 199 44 / 0.15)' : 'transparent' }}>
                {x.t}
              </button>
            ))}
          </div>
          <div key={t.id} className="mt-[1.2cqh] flex h-[24cqh] gap-[1.2cqw]">
            <div className="relative w-[14cqw] shrink-0 border border-white/10 bg-[#030712]">
              {t.id === 'gen' && <Helix className="absolute inset-0 h-full w-full p-[1cqh]" color="#7A9AFF" mark={0.3} />}
              {t.id === 'cerebro' && (
                <svg viewBox="-50 -50 100 100" className="absolute inset-0 h-full w-full" aria-hidden>
                  {[40, 30, 20].map((r) => (
                    <circle key={r} r={r} fill="none" stroke={CEREBRO} strokeOpacity={0.5} strokeDasharray="2 3" />
                  ))}
                  {[0, 30, 60, 90, 120, 150].map((a) => (
                    <ellipse key={a} rx={40} ry={12} fill="none" stroke={CEREBRO} strokeOpacity={0.3} transform={`rotate(${a})`} />
                  ))}
                  <circle r="4" fill={X_YELLOW} />
                  <line x1="0" y1="4" x2="0" y2="48" stroke="#C8D2E0" strokeOpacity="0.5" />
                </svg>
              )}
              {t.id === 'body' && (
                <div className="absolute inset-[1.2cqh] flex flex-col justify-center gap-[1.4cqh]">
                  {['Fuerza', 'Agilidad', 'Intelecto'].map((k) => (
                    <div key={k}>
                      <p className="font-mono text-[0.58cqw] uppercase tracking-[0.15em] text-white/60">{k}</p>
                      <div className="mt-[0.3cqh] h-[0.8cqh] bg-white/10">
                        <div className="h-full w-[88%]" style={{ background: `linear-gradient(90deg, ${BEAST}, #9FB8FF)` }} />
                      </div>
                    </div>
                  ))}
                  <p className="font-mono text-[0.5cqw] uppercase tracking-[0.12em] text-white/40">Barras ilustrativas · sin cifras</p>
                </div>
              )}
            </div>
            <div>
              <p className="font-display text-[1.5cqw] uppercase leading-none text-white">{t.t}</p>
              <p className="mt-[0.8cqh] font-body text-[0.95cqw] leading-snug text-white/85">{t.d}</p>
              <Source kind={t.id === 'body' ? 'sim' : 'fox'} className="mt-[1cqh]" />
            </div>
          </div>
        </XPanel>
      </div>
      <div className="js-s2 invisible absolute right-[4cqw] top-[64cqh] w-[46cqw] space-y-[1.2cqh]">
        <Panel className="px-[1.2cqw] py-[1cqh]" color={X_YELLOW}>
          <div className="flex items-center gap-[0.8cqw]">
            <p className="font-hud text-[0.95cqw] font-bold uppercase tracking-[0.1em] text-[#FFD84A]">Conexión guardada {beastLinkAt ? '✓' : ''}</p>
            <Source kind="mcu" />
          </div>
          <p className="mt-[0.4cqh] font-body text-[0.92cqw] leading-snug text-white/85">Kelsey Grammer vuelve como Bestia en la escena de mitad de créditos de The Marvels (2023). La veremos en la escena 27.</p>
        </Panel>
        <Confirmed actor="Kelsey Grammer" />
      </div>
    </div>
  )
}

/* ───────────── Escena 11 · Mystique ───────────── */

export const MYSTIQUE_STEPS = 4

export function Mystique({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [shape, setShape] = useState('raven')
  const { mystiqueFileAt } = useStore(c15)
  useBeats(root, step, ({ tl, reached }) => {
    if (reached(0)) deferAtmosphere({ palette: { ...PAL15.xmen, glow: MYSTIQUE, accent: MYST_EYE }, mode: 'electric', intensity: 0.2 })
    if (reached(3)) tl.add(() => markOnce15('mystiqueFileAt'), 0)
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Head12 kicker="Escena 11 · Raven Darkhölme" title="Mystique" color="#7AA0FF" />
      <div className="absolute left-[5cqw] top-[20cqh] w-[40cqw]">
        <FactList items={MYSTIQUE_FACTS} color={MYSTIQUE} itemClass={(i) => `invisible js-s${i === 0 ? 0 : i < 3 ? 1 : 2}`} />
        <div className="js-s2 invisible mt-[1.6cqh] grid grid-cols-2 gap-[0.6cqw]">
          {MYSTIQUE_VERSIONS.map((v) => (
            <div key={v.who} className="border border-white/15 bg-black/55 px-[0.8cqw] py-[0.7cqh]">
              <p className="font-hud text-[0.92cqw] font-bold uppercase text-white">{v.who}</p>
              <p className="font-mono text-[0.55cqw] uppercase tracking-[0.1em] text-[#9FB8FF]">{v.films}</p>
              <p className="mt-[0.3cqh] font-body text-[0.8cqw] leading-snug text-white/75">{v.d}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="js-s0 invisible absolute right-[4cqw] top-[18cqh] w-[46cqw]">
        <XPanel title="Simulación · cambio de forma" code="Siluetas genéricas" color={MYSTIQUE}>
          <MorphCanvas shape={shape} className="h-[34cqh] w-full bg-[#03050c]" />
          <div className="mt-[1cqh] flex flex-wrap gap-[0.4cqw]">
            {MORPHS.map((m) => (
              <button key={m.id} type="button" onClick={(e) => (setShape(m.id), sfx15('morph'), e.currentTarget.blur())} className={btn15} style={{ borderColor: shape === m.id ? m.color : 'rgb(255 255 255 / 0.25)', background: shape === m.id ? `${m.color}33` : undefined }}>
                {m.label}
              </button>
            ))}
          </div>
          <Caveat className="mt-[1cqh]" color={MYST_EYE}>
            Cambiar de apariencia no significa adquirir los poderes de la persona imitada: copia el aspecto, no sus capacidades.
          </Caveat>
        </XPanel>
      </div>
      <div className="js-s3 invisible absolute right-[4cqw] top-[78cqh] flex w-[46cqw] items-center gap-[0.8cqw]">
        <Confirmed className="flex-1" actor="Rebecca Romijn" />
        <TvaStamp color={MYST_EYE} rotate={-4}>
          {mystiqueFileAt ? 'Guardado' : 'Guardando'}
        </TvaStamp>
      </div>
      <p className="js-s3 invisible absolute left-[5cqw] top-[82cqh] w-[40cqw] font-mono text-[0.6cqw] uppercase tracking-[0.15em] text-[#FFD08A]">Expediente guardado para Days of Future Past (escenas 19–20)</p>
    </div>
  )
}

/* ───────────── Escena 12 · Nightcrawler ───────────── */

export const KURT_STEPS = 3

export function Nightcrawler({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [jumps, setJumps] = useState(0)
  useBeats(root, step, ({ reached }) => {
    if (reached(0)) deferAtmosphere({ palette: { ...PAL15.xmen, glow: KURT, primary: '#2A2A78' }, mode: 'electric', intensity: 0.15 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Head12 kicker="Escena 12 · Kurt Wagner" title="Nightcrawler" color="#9A9AFF" />
      <div className="absolute left-[5cqw] top-[20cqh] w-[40cqw]">
        <div className="js-s0 invisible flex items-center gap-[1cqw]">
          <Face15 p={CAST15.kurt} className="h-[13cqh] w-[7.5cqw] shrink-0" label={false} />
          <p className="font-body text-[0.9cqw] leading-snug text-white/75">
            <b className="text-white">Alan Cumming</b> (X2) · <b className="text-white">Kodi Smit-McPhee</b>, versión joven (Apocalypse, Dark Phoenix).
          </p>
        </div>
        <FactList items={KURT_FACTS} color={KURT} className="mt-[1.4cqh]" itemClass={(i) => `invisible js-s${i < 2 ? 0 : i < 4 ? 1 : 2}`} />
      </div>
      <div className="js-s0 invisible absolute right-[4cqw] top-[18cqh] w-[46cqw]">
        <XPanel title="Simulación · teletransportación" code={`Saltos: ${jumps}`} color={KURT}>
          <TeleportStage onJump={() => (setJumps((n) => n + 1), sfx15('bamf'))} className="h-[40cqh] w-full bg-[#04040c]" />
          <p className="mt-[0.8cqh] font-body text-[0.85cqw] text-white/65">Toca un punto del escenario: Kurt desaparece en una nube de humo y reaparece allí.</p>
          <div className="mt-[0.6cqh] flex items-center gap-[0.8cqw]">
            <Source kind="sim" />
            <p className="font-body text-[0.75cqw] text-white/50">Sin distancias ni límites numéricos: las películas no los establecen.</p>
          </div>
        </XPanel>
      </div>
      <Confirmed className="js-s2 invisible absolute right-[4cqw] top-[80cqh] w-[46cqw]" actor="Alan Cumming" />
    </div>
  )
}

/* ───────────── Escena 13 · Gambito ───────────── */

export const GAMBIT_STEPS = 4
const CARDS = ['A', 'K', 'Q', 'J', '10']

export function Gambit({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [charged, setCharged] = useState<number[]>([])
  const { gambitAt } = useStore(c15)
  useBeats(root, step, ({ tl, reached }) => {
    if (reached(0)) deferAtmosphere({ palette: { ...PAL15.xmen, glow: GAMBIT, accent: '#E8C8FF' }, mode: 'electric', intensity: 0.2 })
    if (reached(3)) tl.add(() => markOnce15('gambitAt'), 0)
  })
  const charge = (i: number) => {
    if (charged.includes(i)) {
      const el = root.current?.querySelector(`.js-card-${i}`)
      if (el) {
        const reduced = prefersReducedMotion()
        gsap.timeline()
          .to(el, { y: -30, x: 60, rotate: 25, autoAlpha: 0, scale: 1.4, duration: reduced ? 0.1 : 0.45, ease: 'power2.in' })
          .set(el, { x: 0, y: 0, rotate: 0, scale: 1 })
          .to(el, { autoAlpha: 1, duration: 0.4, delay: 0.3 })
      }
      setCharged(charged.filter((x) => x !== i))
      sfx15('beam')
      return
    }
    setCharged([...charged, i])
    sfx15('card')
  }
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Head12 kicker="Escena 13 · Remy LeBeau" title="Gambito" color="#D89AFF" />
      <div className="absolute left-[5cqw] top-[20cqh] w-[40cqw]">
        <Panel className="js-s0 invisible flex gap-[1cqw] px-[1cqw] py-[1cqh]" color={GAMBIT}>
          <Face15 p={CAST15.remy} className="h-[13cqh] w-[7.5cqw] shrink-0" label={false} />
          <div>
            <p className="font-mono text-[0.6cqw] uppercase tracking-[0.25em] text-[#D89AFF]">Recuerda · Capítulo 11 · Deadpool & Wolverine</p>
            <p className="mt-[0.5cqh] font-body text-[0.92cqw] leading-snug text-white/85">En el Vacío, Wade y Logan encuentran a Gambito entre los héroes olvidados que resisten a Cassandra Nova.</p>
            <Source kind="mcu" className="mt-[0.6cqh]" />
          </div>
        </Panel>
        <FactList items={GAMBIT_FACTS} color={GAMBIT} className="mt-[1.6cqh]" itemClass={() => 'invisible js-s1'} />
      </div>
      <div className="js-s1 invisible absolute right-[4cqw] top-[18cqh] w-[46cqw]">
        <XPanel title="Simulación · carga cinética" code="Toca para cargar · otra vez para lanzar" color={GAMBIT}>
          <div className="relative flex h-[24cqh] items-center justify-center gap-[1.2cqw] bg-[#07040c]">
            {CARDS.map((c, i) => {
              const on = charged.includes(i)
              return (
                <button key={c} type="button" onClick={(e) => (charge(i), e.currentTarget.blur())} className={`js-card-${i} c15-float relative flex h-[15cqh] w-[6cqw] flex-col justify-between rounded-[0.4cqw] border bg-[#F4F0E8] px-[0.4cqw] py-[0.4cqh] text-left ${on ? 'c15-charge' : ''}`} style={{ animationDelay: `${i * 0.35}s`, rotate: `${(i - 2) * 6}deg`, borderColor: on ? GAMBIT : '#C8C0B0', background: on ? 'linear-gradient(160deg, #F4E8FF, #C89AFF)' : undefined }}>
                  <span className="font-display text-[1.2cqw] leading-none" style={{ color: i % 2 ? '#C8303A' : '#141414' }}>
                    {c}
                  </span>
                  <span className="self-center font-display text-[2cqw] leading-none" style={{ color: i % 2 ? '#C8303A' : '#141414' }}>
                    {i % 2 ? '♥' : '♠'}
                  </span>
                  {on && <span className="absolute inset-[-0.4cqw] rounded-[0.5cqw]" style={{ background: 'radial-gradient(circle, rgb(176 72 255 / 0.35), transparent 70%)' }} />}
                </button>
              )
            })}
          </div>
          <div className="mt-[0.8cqh] flex items-center gap-[0.8cqw]">
            <Source kind="sim" />
            <p className="font-body text-[0.8cqw] text-white/60">Cartas cargadas: {charged.length}/{CARDS.length}. La energía violeta es una representación visual.</p>
          </div>
        </XPanel>
      </div>
      <div className="js-s2 invisible absolute right-[4cqw] top-[54cqh] grid w-[46cqw] grid-cols-2 gap-[0.6cqw]">
        {GAMBIT_VERSIONS.map((v) => (
          <div key={v.who} className="border border-white/15 bg-black/60 px-[0.9cqw] py-[0.8cqh]">
            <p className="font-hud text-[0.95cqw] font-bold uppercase text-white">{v.who}</p>
            <p className="font-mono text-[0.55cqw] uppercase tracking-[0.12em] text-[#D89AFF]">{v.film}</p>
            <p className="mt-[0.4cqh] font-body text-[0.82cqw] leading-snug text-white/75">{v.d}</p>
          </div>
        ))}
        <Caveat color={GAMBIT} className="col-span-2">
          La versión de Channing Tatum solo se ha visto en Deadpool & Wolverine: no conocemos el resto de su historia.
        </Caveat>
      </div>
      <div className="js-s3 invisible absolute right-[4cqw] top-[79cqh] flex w-[46cqw] items-center gap-[0.8cqw]">
        <Confirmed className="flex-1" actor="Channing Tatum" />
        <TvaStamp color={GAMBIT} rotate={-4}>
          {gambitAt ? 'Registrado' : 'Registrando'}
        </TvaStamp>
      </div>
    </div>
  )
}

/* ───────────── Escena 14 · Los demás X-Men ───────────── */

export const OTHERS_STEPS = 2

export function OtherXMen({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const { othersSeen } = useStore(c15)
  useBeats(root, step, ({ reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL15.xmen, mode: 'electric', intensity: 0.18 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Head12 kicker="Escena 14 · Expedientes breves" title="Los demás X-Men" color={X_YELLOW} />
      <p className="js-s0 invisible absolute right-[4cqw] top-[9cqh] font-mono text-[0.62cqw] uppercase tracking-[0.2em] text-white/50">Expedientes abiertos: {othersSeen.length}/{OTHER_XMEN.length}</p>
      <HeroArchive files={OTHER_XMEN} dir={CAST_DIR15} accent={X_BLUE} badge={() => 'No confirmado para Doomsday'} onOpen={(id) => addTo15('othersSeen', id)} className="js-s0 invisible absolute inset-x-[4cqw] top-[18cqh] h-[58cqh]" />
      <div className="js-s1 invisible absolute inset-x-[4cqw] top-[78cqh] grid grid-cols-2 gap-[2cqw]">
        <Panel className="px-[1.2cqw] py-[0.8cqh]" color={X_YELLOW}>
          <p className="font-body text-[0.9cqw] leading-snug text-white/85">
            <b className="font-hud uppercase tracking-[0.1em] text-white">Wolverine:</b> su historia (adamantium, Logan, Tierra-10005 y la variante que llega con Wade) está en el Capítulo 11.
          </p>
        </Panel>
        <Caveat color={CEREBRO}>Ninguno de estos siete figura en el reparto oficial publicado de Avengers: Doomsday. No los damos por confirmados.</Caveat>
      </div>
    </div>
  )
}
