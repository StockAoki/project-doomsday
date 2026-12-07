import { useRef, useState } from 'react'
import { audio } from '../../../engine/audio'
import { useStore } from '../../../lib/createStore'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { useBeats } from '../../acto-3/c12/useBeats'
import { DoomArmorInspector } from '../../shared/doom/DoomArmorInspector'
import { DoomFigure, DoomMask } from '../../shared/doom/DoomFigure'
import { OriginTag } from '../../shared/doom/OriginTag'
import { BOT_USES, BOTS, MAGIC_ITEMS, RULE, SCIENCE_ITEMS, TIME_TECH } from './content17'
import { addTo17, btn17, c17, EMERALD, GOLD17, HELL, IMG17, markOnce17, MEDIA17, MYSTIC, PAL17, SCIENCE, sfx17, SILVER } from './data17'
import { Castle, ComicFrame, Head17, Imperial, Line17, Motes, Note17, Sigil, TimePlatform } from './kit17'

/* ═══════════════════════════════════════════════════════════════
   Escenas 10–15 del Capítulo 17: gobierno de Latveria, armadura
   (DoomArmorInspector), ciencia y magia, Doctor Strange, Doombots y
   tecnología temporal. Antecedentes de los CÓMICS salvo lo marcado.
   ═══════════════════════════════════════════════════════════════ */

/* ───────────── Escena 10 · El gobernante de Latveria ───────────── */

export const RULER_STEPS = 3

export function Ruler({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [sel, setSel] = useState<string | null>(null)
  const { ruleSeen } = useStore(c17)
  const r = RULE.find((x) => x.id === sel)
  useBeats(root, step, ({ tl, q, reached }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL17.castle, mode: 'doom', intensity: 0.2 })
      tl.fromTo(q('.js-bg'), { autoAlpha: 0 }, { autoAlpha: 0.35, duration: 2 }, 0)
    }
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden bg-[#010302]">
      <div className="js-bg invisible absolute inset-0">
        <Castle className="absolute inset-0 h-full w-full" />
      </div>
      <Head17 kicker="Escena 10 · Monarca absoluto" title="El gobernante de Latveria" tag="comic" sub="Doom regresa a Latveria, derroca a su gobernante y se proclama monarca. Desde entonces gobierna desde el castillo." />
      <div className="js-s1 invisible absolute left-[5cqw] top-[34cqh] w-[56cqw]">
        <div className="flex items-center gap-[0.8cqw]">
          <p className="font-hud text-[0.9cqw] font-bold uppercase tracking-[0.15em] text-white/80">Analiza su forma de gobernar</p>
          <OriginTag kind="interp" />
        </div>
        <div className="mt-[1cqh] flex flex-wrap gap-[0.5cqw]">
          {RULE.map((x) => (
            <button
              key={x.id}
              type="button"
              onClick={(e) => {
                setSel(x.id)
                addTo17('ruleSeen', x.id)
                audio.sfx('select')
                e.currentTarget.blur()
              }}
              className={btn17}
              style={{ borderColor: sel === x.id ? EMERALD : 'rgb(255 255 255 / 0.2)', background: sel === x.id ? `${EMERALD}33` : ruleSeen.includes(x.id) ? 'rgb(255 255 255 / 0.06)' : 'rgb(0 0 0 / 0.5)' }}
            >
              {x.name}
            </button>
          ))}
        </div>
        <div className="mt-[1.4cqh] grid min-h-[18cqh] grid-cols-2 gap-[1cqw]">
          {r ? (
            <>
              <Imperial key={`${r.id}a`} title="Beneficio aparente" color={EMERALD}>
                <p className="font-body text-[1.02cqw] leading-snug text-white/90">{r.seems}</p>
              </Imperial>
              <Imperial key={`${r.id}b`} title="Consecuencia" color={HELL}>
                <p className="font-body text-[1.02cqw] leading-snug text-white/90">{r.cost}</p>
              </Imperial>
            </>
          ) : (
            <p className="col-span-2 self-center font-body text-[0.95cqw] text-white/60">Elige un aspecto para comparar lo que parece ofrecer con lo que cuesta.</p>
          )}
        </div>
        <p className="mt-[0.8cqh] font-mono text-[0.55cqw] uppercase tracking-[0.2em] text-white/40">Aspectos analizados: {ruleSeen.length}/{RULE.length}</p>
      </div>
      <div className="js-s2 invisible absolute right-[4cqw] top-[34cqh] w-[30cqw] space-y-[1.2cqh]">
        <Imperial title="Lo que Doom cree" tag="comic" color={GOLD17}>
          <p className="font-body text-[0.98cqw] leading-snug text-white/90">Doom considera que su propia dirección es indispensable para el bienestar de quienes gobierna: que nadie más podría proteger Latveria como él.</p>
        </Imperial>
        <Note17 color={HELL}>Estabilidad no es lo mismo que libertad. Su gobierno es autoritario: concentra todo el poder y no existe libertad política. Esta presentación no idealiza ese modelo.</Note17>
      </div>
    </div>
  )
}

/* ───────────── Escena 11 · La armadura ───────────── */

export const ARMOR_STEPS = 2

export function Armor({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const { partsSeen } = useStore(c17)
  useBeats(root, step, ({ reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL17.emerald, mode: 'doom', intensity: 0.22 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Head17 kicker="Escena 11 · Inspector de armadura" title="La armadura de Doctor Doom" tag="comic" />
      <DoomArmorInspector className="js-s0 invisible absolute bottom-[12cqh] left-[6cqw] right-[6cqw] top-[20cqh]" art={`${IMG17}/armadura.png`} onPick={(id) => addTo17('partsSeen', id)} />
      <p className="js-s0 invisible absolute right-[6cqw] top-[8cqh] font-mono text-[0.6cqw] uppercase tracking-[0.2em] text-white/45">Partes inspeccionadas: {partsSeen.length}/7</p>
      <Note17 className="js-s1 invisible absolute bottom-[6cqh] left-[6cqw] w-[56cqw]" color={SILVER}>
        Diseño provisional: está preparado para sustituirse por arte autorizado (images/acto-5/c17/armadura.png) sin cambiar la escena.
      </Note17>
    </div>
  )
}

/* ───────────── Escena 12 · Ciencia y magia ───────────── */

export const ARCANE_STEPS = 3

function Circuit({ on, className = '' }: { on: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden style={{ opacity: on ? 1 : 0.18, transition: 'opacity 0.6s' }}>
      <g fill="none" stroke={SCIENCE} strokeWidth="1.2">
        {[30, 70, 110, 150].map((y, i) => (
          <path key={y} d={`M10 ${y} L60 ${y} L80 ${y + 20} L140 ${y + 20} L160 ${y} L190 ${y}`} strokeOpacity={0.4 + i * 0.12} className={on ? 'c16-scan' : undefined} />
        ))}
        {[40, 100, 160].map((x) => (
          <rect key={x} x={x - 12} y="88" width="24" height="24" strokeOpacity="0.8" />
        ))}
      </g>
      {[[60, 30], [140, 90], [80, 130], [160, 150], [30, 70]].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="3" fill={SCIENCE} />
      ))}
    </svg>
  )
}

export function ScienceMagic({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [sci, setSci] = useState(false)
  const [mag, setMag] = useState(false)
  const both = sci && mag
  const toggle = (k: 'sci' | 'mag') => {
    const nextSci = k === 'sci' ? !sci : sci
    const nextMag = k === 'mag' ? !mag : mag
    if (k === 'sci') setSci(nextSci)
    else setMag(nextMag)
    if (nextSci && nextMag) {
      markOnce17('fusionAt')
      sfx17('doom')
      deferAtmosphere({ palette: PAL17.emerald, mode: 'doom', intensity: 0.5, energy: 0.4 })
    } else {
      sfx17(k === 'sci' ? 'tech' : 'rune')
      deferAtmosphere({ palette: nextMag ? PAL17.mystic : nextSci ? PAL17.science : PAL17.castle, mode: 'doom', intensity: 0.25, energy: 0 })
    }
  }
  useBeats(root, step, ({ reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL17.castle, mode: 'doom', intensity: 0.2 })
  })
  const sys = (title: string, items: string[], color: string, on: boolean, k: 'sci' | 'mag') => (
    <div className="space-y-[0.6cqh]">
      <button type="button" onClick={(e) => { toggle(k); e.currentTarget.blur() }} className="w-full border px-[1cqw] py-[0.8cqh] font-display text-[1.6cqw] uppercase tracking-[0.08em] transition-colors" style={{ borderColor: color, color: on ? '#02060a' : color, background: on ? color : 'rgb(0 0 0 / 0.55)', boxShadow: on ? `0 0 1.6cqw ${color}88` : undefined }}>
        {on ? `${title} · activa` : `Activar ${title.toLowerCase()}`}
      </button>
      {items.map((t) => (
        <p key={t} className="font-hud text-[0.92cqw] font-bold uppercase tracking-[0.06em] transition-colors" style={{ color: on ? '#fff' : 'rgb(255 255 255 / 0.35)' }}>
          ◆ {t}
        </p>
      ))}
    </div>
  )
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden bg-[#010302]">
      <Circuit on={sci} className="absolute left-[2cqw] top-[40cqh] h-[50cqh] w-[34cqw]" />
      <div className="absolute right-[2cqw] top-[38cqh] h-[54cqh] w-[30cqw]" style={{ opacity: mag ? 0.85 : 0.15, transition: 'opacity 0.6s' }}>
        <Sigil className="h-full w-full" color={MYSTIC} />
      </div>
      <div className="pointer-events-none absolute inset-0" style={{ opacity: both ? 1 : 0, transition: 'opacity 1s' }}>
        <Motes kind="energy" color={EMERALD} count={60} power={both ? 0.9 : 0} />
        <div className="absolute left-1/2 top-[26cqh] h-[40cqh] w-[22cqw] -translate-x-1/2">
          <Sigil className="absolute inset-[-12%] h-[124%] w-[124%]" color={EMERALD} />
          <DoomMask className="absolute inset-[18%] h-[64%] w-[64%]" eyes glow={EMERALD} style={{ filter: `drop-shadow(0 0 1.8cqw ${EMERALD})` }} />
        </div>
      </div>
      <Head17 kicker="Escena 12 · Dos sistemas" title="Ciencia y magia" tag="comic" />
      <div className="js-s1 invisible absolute left-[5cqw] top-[24cqh] w-[22cqw]">{sys('Ciencia', SCIENCE_ITEMS, SCIENCE, sci, 'sci')}</div>
      <div className="js-s1 invisible absolute right-[5cqw] top-[24cqh] w-[22cqw]">{sys('Magia', MAGIC_ITEMS, MYSTIC, mag, 'mag')}</div>
      <p className="js-s0 invisible absolute inset-x-[30cqw] top-[24cqh] text-center font-body text-[1cqw] leading-snug text-white/80" style={{ opacity: both ? 0 : undefined }}>
        Activa cada sistema por separado… y después los dos a la vez.
      </p>
      <div className="absolute inset-x-[28cqw] top-[68cqh] text-center" style={{ opacity: both ? 1 : 0, transition: 'opacity 1s' }}>
        <p className="font-display text-[2.6cqw] uppercase leading-none text-white" style={{ textShadow: `0 0 1.6cqw ${EMERALD}` }}>
          Ciencia + magia
        </p>
        <p className="mt-[0.6cqh] font-body text-[0.95cqw] text-white/85">Una característica fundamental de Doom: domina ambas.</p>
      </div>
      <Note17 className="js-s2 invisible absolute bottom-[11cqh] left-[5cqw] w-[40cqw]" color={GOLD17}>
        Doom no es «Iron Man con una capa»: su poder no depende solo de la tecnología. Estudia hechicería desde la historia de su madre y combina ambos conocimientos.
      </Note17>
    </div>
  )
}

/* ───────────── Escena 13 · Doctor Doom y Doctor Strange ───────────── */

export const STRANGE_STEPS = 4

export function DoomAndStrange({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL17.mystic, mode: 'doom', intensity: 0.25 })
    if (reached(2)) {
      deferAtmosphere({ palette: PAL17.hell, mode: 'embers', intensity: 0.25 })
      tl.fromTo(q('.js-realm'), { autoAlpha: 0 }, { autoAlpha: 1, duration: reduced ? 0.3 : 2 }, 0)
    }
    if (reached(3)) deferAtmosphere({ palette: PAL17.mystic, mode: 'doom', intensity: 0.25 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <div className="js-realm invisible absolute inset-0" style={{ background: `radial-gradient(ellipse at 30% 70%, ${HELL}33, transparent 60%)` }} />
      <Head17 kicker="Escena 13 · Dos hechiceros" title="Doctor Doom y Doctor Strange" tag="comic" />
      <div className="absolute left-[5cqw] top-[22cqh] w-[44cqw] space-y-[1.2cqh]">
        <Line17 className="js-s0 invisible" color={MYSTIC}>
          Doom posee grandes conocimientos de hechicería. En los cómics, su relación con Doctor Strange mezcla rivalidad y respeto.
        </Line17>
        <div className="js-s1 invisible flex gap-[1.2cqw]">
          <ComicFrame src={MEDIA17.triumph} alt="Doctor Strange and Doctor Doom: Triumph and Torment (1989)" caption="Triumph and Torment · 1989" className="h-[24cqh] w-[13cqw] shrink-0 -rotate-2">
            <div className="absolute inset-0 grid place-items-center">
              <Sigil className="h-[70%] w-[90%]" color={GOLD17} spin={false} />
            </div>
          </ComicFrame>
          <div>
            <p className="font-regal text-[1.15cqw] font-bold text-white">Doctor Strange and Doctor Doom: Triumph and Torment</p>
            <p className="mt-[0.5cqh] font-body text-[0.92cqw] leading-snug text-white/80">Novela gráfica publicada en 1989 (Roger Stern y Mike Mignola). Doom consigue que Strange lo ayude en una misión muy personal.</p>
          </div>
        </div>
        <Imperial className="js-s2 invisible" title="La misión" tag="comic" color={HELL}>
          <p className="font-body text-[0.95cqw] leading-snug text-white/88">Juntos se enfrentan a Mephisto para liberar el alma de Cynthia, la madre de Victor.</p>
        </Imperial>
      </div>
      <div className="js-s2 invisible absolute right-[5cqw] top-[22cqh] w-[38cqw]">
        <div className="flex items-center gap-[0.8cqw]">
          <p className="font-hud text-[0.9cqw] font-bold uppercase tracking-[0.15em] text-white/80">Dos motivaciones</p>
          <OriginTag kind="interp" />
        </div>
        <div className="mt-[1cqh] grid grid-cols-2 gap-[0.8cqw]">
          <Imperial title="Strange" color="#7FA8FF">
            <p className="font-body text-[0.9cqw] leading-snug text-white/88">Cumple su compromiso y ayuda a liberar un alma atrapada.</p>
          </Imperial>
          <Imperial title="Doom" color={EMERALD}>
            <p className="font-body text-[0.9cqw] leading-snug text-white/88">Busca rescatar a su madre… y demostrar que puede desafiar a Mephisto.</p>
          </Imperial>
        </div>
        <p className="js-s3 invisible mt-[1.6cqh] font-regal text-[1.15cqw] italic leading-snug text-[#E8EEEA]">Doom puede colaborar con héroes cuando sus objetivos coinciden.</p>
      </div>
      <div className="js-s3 invisible absolute bottom-[11cqh] right-[5cqw] w-[38cqw]">
        <Note17>Esta aventura no ocurrió en el MCU. Tampoco se afirma que Doctor Strange vaya a colaborar con Doom en Doomsday.</Note17>
      </div>
    </div>
  )
}

/* ───────────── Escena 14 · Los Doombots ───────────── */

export const BOTS_STEPS = 2

export function Doombots({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [sel, setSel] = useState(BOTS[0].id)
  const { botsSeen } = useStore(c17)
  const b = BOTS.find((x) => x.id === sel) ?? BOTS[0]
  useBeats(root, step, ({ reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL17.science, mode: 'doom', intensity: 0.2 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Head17 kicker="Escena 14 · Duplicados robóticos" title="Los Doombots" tag="comic" sub="Copias robóticas creadas por Doctor Doom que actúan en su nombre." />
      <div className="js-s0 invisible absolute left-[5cqw] top-[30cqh] flex h-[48cqh] gap-[1.2cqw]">
        {BOTS.map((x) => {
          const on = x.id === sel
          return (
            <button
              key={x.id}
              type="button"
              onClick={(e) => {
                setSel(x.id)
                addTo17('botsSeen', x.id)
                sfx17('bot')
                e.currentTarget.blur()
              }}
              className="relative h-full w-[8cqw] border transition-colors"
              style={{ borderColor: on ? x.tint : 'rgb(255 255 255 / 0.15)', background: on ? `${x.tint}18` : 'rgb(0 0 0 / 0.5)' }}
            >
              <DoomFigure className="absolute inset-x-[6%] bottom-[12%] top-[4%] h-[84%] w-[88%]" glow={x.tint} style={{ filter: `grayscale(${on ? 0.1 : 0.7})` }} />
              {on && <div className="c17-scan pointer-events-none absolute inset-x-0 top-0 h-full" style={{ background: `linear-gradient(transparent 45%, ${x.tint}66 50%, transparent 55%)` }} />}
              <p className="absolute inset-x-0 bottom-[0.6cqh] font-hud text-[0.62cqw] font-bold uppercase tracking-[0.06em] text-white/85">
                {x.name}
                {botsSeen.includes(x.id) && ' ✓'}
              </p>
            </button>
          )
        })}
      </div>
      <div className="js-s0 invisible absolute right-[5cqw] top-[30cqh] w-[33cqw] space-y-[1.2cqh]">
        <Imperial key={b.id} title={b.name} tag="concept" color={b.tint}>
          <p className="font-hud text-[0.95cqw] font-bold uppercase tracking-[0.1em]" style={{ color: b.tint }}>
            Función: {b.role}
          </p>
          <p className="mt-[0.6cqh] font-mono text-[0.55cqw] uppercase tracking-[0.2em] text-white/50">Características tecnológicas ficticias</p>
          <div className="mt-[0.4cqh] space-y-[0.4cqh]">
            {b.feats.map((f) => (
              <Line17 key={f} color={b.tint} className="!text-[0.9cqw]">
                {f}
              </Line17>
            ))}
          </div>
          <p className="mt-[0.8cqh] font-mono text-[0.6cqw] uppercase tracking-[0.2em] text-[#F2B53A]">Escáner: ¿Doom o Doombot? · resultado no concluyente</p>
        </Imperial>
        <div>
          <p className="font-hud text-[0.85cqw] font-bold uppercase tracking-[0.15em] text-white/70">Para qué los usa (cómics)</p>
          <div className="mt-[0.5cqh] flex flex-wrap gap-[0.4cqw]">
            {BOT_USES.map((u) => (
              <span key={u} className="border border-white/20 bg-black/50 px-[0.6cqw] py-[0.3cqh] font-body text-[0.8cqw] text-white/85">
                {u}
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="js-s1 invisible absolute bottom-[7cqh] left-[5cqw] right-[5cqw] grid grid-cols-2 gap-[1cqw]">
        <Note17>Que Doom sea derrotado no significa automáticamente que fuera un Doombot: depende de cada historia.</Note17>
        <Note17 color={HELL}>No hay evidencia oficial de que los Doombots aparezcan en Avengers: Doomsday. Los modelos mostrados son diseños de la presentación.</Note17>
      </div>
    </div>
  )
}

/* ───────────── Escena 15 · La tecnología temporal ───────────── */

export const TIME17_STEPS = 3

export function TimeTech({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [sel, setSel] = useState('doom')
  const { techSeen } = useStore(c17)
  const t = TIME_TECH.find((x) => x.id === sel) ?? TIME_TECH[0]
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL17.emerald, mode: 'doom', intensity: 0.3 })
      tl.add(() => sfx17('portal'), 0).fromTo(q('.js-platform'), { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 1.6 }, 0)
      if (!reduced) tl.fromTo(q('.js-ring'), { opacity: 0.4 }, { opacity: 1, duration: 1.2, repeat: 2, yoyo: true }, 0.6)
    }
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Head17 kicker="Escena 15 · Viajes en el tiempo" title="La tecnología temporal" tag="comic" />
      <div className="js-platform invisible absolute left-[5cqw] top-[22cqh] h-[50cqh] w-[26cqw]">
        <TimePlatform className="h-full w-full" />
        <div className="absolute inset-x-0 top-[16%] flex justify-center gap-[0.6cqw]">
          {['1962', '¿?', '…'].map((y) => (
            <span key={y} className="c17-flicker font-mono text-[0.7cqw] text-[#7CF0A8]/70">
              {y}
            </span>
          ))}
        </div>
      </div>
      <div className="js-s0 invisible absolute left-[5cqw] top-[74cqh] w-[26cqw]">
        <p className="font-body text-[0.92cqw] leading-snug text-white/85">En los cómics, Doom desarrolla una plataforma temporal ya en su primera aparición (Fantastic Four #5, 1962). Aquí, una representación conceptual.</p>
        <OriginTag kind="concept" className="mt-[0.4cqh]" />
      </div>
      <div className="js-s1 invisible absolute right-[5cqw] top-[22cqh] w-[56cqw]">
        <p className="font-mono text-[0.6cqw] uppercase tracking-[0.2em] text-white/50">Recuperado · interfaces temporales de los Capítulos 06, 08, 10 y 12</p>
        <div className="mt-[0.8cqh] grid grid-cols-5 gap-[0.4cqw]">
          {TIME_TECH.map((x) => (
            <button
              key={x.id}
              type="button"
              onClick={(e) => {
                setSel(x.id)
                addTo17('techSeen', x.id)
                audio.sfx('scan')
                e.currentTarget.blur()
              }}
              className="min-h-[7cqh] border px-[0.5cqw] py-[0.6cqh] text-left font-hud text-[0.74cqw] font-bold uppercase leading-tight tracking-[0.06em] transition-colors"
              style={{ borderColor: sel === x.id ? x.color : 'rgb(255 255 255 / 0.16)', background: sel === x.id ? `${x.color}26` : 'rgb(0 0 0 / 0.5)', color: techSeen.includes(x.id) || sel === x.id ? '#fff' : 'rgb(255 255 255 / 0.7)' }}
            >
              {x.name}
            </button>
          ))}
        </div>
        <Imperial key={t.id} className="mt-[1.2cqh]" title={t.name} tag={t.tag} color={t.color}>
          <div className="grid grid-cols-[auto_1fr] gap-x-[1cqw] gap-y-[0.6cqh] font-body text-[0.95cqw] leading-snug">
            <span className="font-hud font-bold uppercase tracking-[0.08em] text-white/55">Continuidad</span>
            <span className="text-white/90">{t.where}</span>
            <span className="font-hud font-bold uppercase tracking-[0.08em] text-white/55">Mecanismo</span>
            <span className="text-white/90">{t.how}</span>
            <span className="font-hud font-bold uppercase tracking-[0.08em] text-white/55">Quién la usa</span>
            <span className="text-white/90">{t.who}</span>
          </div>
        </Imperial>
      </div>
      <Note17 className="js-s2 invisible absolute bottom-[11cqh] right-[5cqw] w-[56cqw]">
        Son continuidades y mecanismos narrativos distintos. No se afirma que Doom utilice tecnología de Kang, de la TVA o cuántica dentro del MCU.
      </Note17>
    </div>
  )
}
