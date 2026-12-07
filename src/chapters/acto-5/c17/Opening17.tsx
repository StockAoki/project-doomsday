import { useRef, useState } from 'react'
import { audio } from '../../../engine/audio'
import { useStore } from '../../../lib/createStore'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { AssetOr } from '../../acto-1/c03/GemIcon'
import { useBeats } from '../../acto-3/c12/useBeats'
import { Figure16, RetroCity, RetroTv } from '../../acto-4/c16/kit16'
import { DoomFigure, DoomMask } from '../../shared/doom/DoomFigure'
import { OriginTag } from '../../shared/doom/OriginTag'
import type { OriginKind } from '../../shared/doom/originTags'
import { DOOM_TRAITS, LATVERIA_WHY, ZONES } from './content17'
import { addTo17, c17, EMERALD, FRANKLIN17, GOLD17, MEDIA17, PAL17, REED17, sfx17, SILVER } from './data17'
import { Castle, ComicFrame, Head17, Imperial, Line17, Motes, Note17, Sigil } from './kit17'

/* ═══════════════════════════════════════════════════════════════
   Escenas 1–3 del Capítulo 17: una nueva amenaza (recupera el final
   del Capítulo 16), el expediente inicial y Latveria.
   ═══════════════════════════════════════════════════════════════ */

/* ───────────── Escena 1 · Una nueva amenaza ───────────── */

export const THREAT_STEPS = 6

const LEGEND: OriginKind[] = ['mcu', 'comic', 'films', 'interp', 'theory']

export function NewThreat({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    const d = reduced ? 0.3 : 2.4
    if (reached(0)) {
      deferAtmosphere({ palette: PAL17.retro, mode: 'cosmic', intensity: 0.12 })
      tl.fromTo(q('.js-retro'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.2 }, 0)
    }
    if (reached(1)) {
      deferAtmosphere({ palette: PAL17.emerald, mode: 'doom', intensity: 0.1 })
      tl.to(q('.js-retro'), { autoAlpha: 0, duration: d }, 0)
        .fromTo(q('.js-dark'), { autoAlpha: 0 }, { autoAlpha: 1, duration: d }, 0)
        .fromTo(q('.js-mask'), { autoAlpha: 0, scale: 0.85 }, { autoAlpha: 1, scale: 1, duration: reduced ? 0.3 : 3.2, ease: 'power2.out' }, d * 0.6)
        .add(() => sfx17('doom'), d * 0.6)
    }
    if (reached(2)) tl.fromTo(q('.js-n1'), { autoAlpha: 0, letterSpacing: '1.2em' }, { autoAlpha: 1, letterSpacing: '0.5em', duration: reduced ? 0.3 : 2.2 }, 0)
    if (reached(3)) {
      deferAtmosphere({ palette: PAL17.emerald, mode: 'doom', intensity: 0.3, energy: 0.15 })
      tl.fromTo(q('.js-n2'), { autoAlpha: 0, scale: reduced ? 1 : 1.25 }, { autoAlpha: 1, scale: 1, duration: reduced ? 0.3 : 2, ease: 'power3.out' }, 0)
    }
    if (reached(4)) {
      deferAtmosphere({ palette: PAL17.castle, mode: 'doom', intensity: 0.35 })
      tl.fromTo(q('.js-imperial'), { autoAlpha: 0 }, { autoAlpha: 1, duration: d, stagger: 0.3 }, 0).to(q('.js-names'), { y: () => -(root.current?.clientHeight ?? 900) * 0.04, duration: 1.4 }, 0)
    }
    if (reached(5)) tl.to(q('.js-names'), { autoAlpha: 0, duration: 0.8 }, 0)
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden bg-black">
      <div className="js-retro invisible absolute inset-0">
        <RetroCity className="absolute inset-0 h-full w-full opacity-40" dusk={1} />
        <RetroTv className="absolute left-[30cqw] top-[18cqh] h-[54cqh] w-[40cqw]" label="Tierra-828 · mitad de créditos">
          <div className="absolute inset-0 bg-[#0a1410]" />
          <div className="absolute bottom-[8%] left-[30%] h-[78%] w-[22%]">
            <Figure16 pose="cloak" color={EMERALD} fill="#04120a" className="h-full w-full" />
          </div>
          <div className="absolute bottom-[8%] left-[56%] h-[28%] w-[10%]">
            <Figure16 pose="child" color={FRANKLIN17} className="h-full w-full" />
          </div>
        </RetroTv>
        <div className="absolute left-[5cqw] top-[7cqh] w-[24cqw]">
          <p className="font-mono text-[0.65cqw] uppercase tracking-[0.3em] text-[#7EC8E8]">Recuperado · Capítulo 16</p>
          <p className="mt-[0.6cqh] font-body text-[1cqw] leading-snug text-white/85">Escena de mitad de créditos de The Fantastic Four: First Steps: una figura encapuchada junto a Franklin.</p>
          <OriginTag kind="mcu" className="mt-[0.6cqh]" />
        </div>
      </div>
      <div className="js-dark invisible absolute inset-0" style={{ background: `radial-gradient(ellipse at 50% 42%, ${EMERALD}22, #010201 62%)` }}>
        <Motes kind="dust" count={50} power={0.7} />
      </div>
      <div className="js-imperial invisible absolute inset-x-0 bottom-0 h-[42cqh] opacity-80" style={{ maskImage: 'linear-gradient(transparent, black 45%)', WebkitMaskImage: 'linear-gradient(transparent, black 45%)' }}>
        <Castle className="absolute inset-0 h-full w-full" />
      </div>
      <div className="js-imperial invisible absolute left-1/2 top-[6cqh] h-[50cqh] w-[28cqw] -translate-x-1/2 opacity-40">
        <Sigil className="h-full w-full" color={EMERALD} />
      </div>
      <div className="js-imperial invisible pointer-events-none absolute inset-[3cqh_3cqw] border border-[#C9D3CF]/20">
        <p className="absolute left-[1cqw] top-[0.8cqh] font-mono text-[0.6cqw] uppercase tracking-[0.3em] text-[#7CF0A8]/70">Archivo imperial · Castillo Doom</p>
        <p className="absolute right-[1cqw] top-[0.8cqh] font-mono text-[0.6cqw] uppercase tracking-[0.3em] text-[#7CF0A8]/70">Acceso: Agente Fio</p>
      </div>
      <div className="js-mask invisible absolute left-1/2 top-[10cqh] h-[40cqh] w-[15cqw] -translate-x-1/2">
        <div className="c17-float h-full w-full">
          <DoomMask className="h-full w-full" style={{ filter: `drop-shadow(0 0 2.2cqw ${EMERALD})` }} />
        </div>
      </div>
      <div className="js-names pointer-events-none absolute inset-x-0 top-[54cqh]">
        <p className="js-n1 invisible text-center font-regal text-[1.8cqw] font-bold uppercase text-[#C9D3CF]">Victor von Doom</p>
        <p className="js-n2 invisible mt-[1cqh] text-center font-display text-[6cqw] uppercase leading-none tracking-[0.12em] text-[#E8EEEA]" style={{ textShadow: `0 0 2.4cqw ${EMERALD}` }}>
          Doctor Doom
        </p>
      </div>
      <div className="js-s5 invisible absolute inset-x-[8cqw] top-[56cqh] text-center">
        <p className="font-mono text-[0.9cqw] uppercase tracking-[0.5em] text-[#7CF0A8]">Acto V · Capítulo 17</p>
        <p className="mt-[0.8cqh] font-regal text-[3.4cqw] font-bold uppercase leading-none tracking-[0.1em] text-white">Doctor Doom</p>
        <div className="mx-auto mt-[2cqh] flex max-w-[70cqw] flex-wrap justify-center gap-[0.6cqw]">
          {LEGEND.map((k) => (
            <OriginTag key={k} kind={k} />
          ))}
        </div>
        <p className="mx-auto mt-[1.2cqh] max-w-[52cqw] font-body text-[0.95cqw] leading-snug text-white/70">La mayor parte de este capítulo procede de los cómics. Cada dato lleva su etiqueta: la historia de los cómics no se traslada automáticamente al Doom de Avengers: Doomsday.</p>
      </div>
      <p className="absolute bottom-[5cqh] right-[4cqw] font-mono text-[0.5cqw] uppercase tracking-[0.15em] text-white/35">Máscara y figura: diseños originales · no se revela su rostro</p>
    </div>
  )
}

/* ───────────── Escena 2 · ¿Quién es Doctor Doom? ───────────── */

export const WHO_STEPS = 4

export function WhoIsDoom({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL17.castle, mode: 'doom', intensity: 0.2 })
    if (reached(2)) tl.to(q('.js-comics'), { autoAlpha: 0, x: reduced ? 0 : -30, duration: 1.2, stagger: 0.15 }, 0).fromTo(q('.js-orig'), { autoAlpha: 0, scale: 0.94 }, { autoAlpha: 1, scale: 1, duration: 1.6 }, 0.6)
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Head17 kicker="Escena 2 · Expediente inicial" title="¿Quién es Doctor Doom?" tag="comic" />
      <div className="absolute left-[5cqw] top-[24cqh] h-[56cqh] w-[34cqw]">
        <div className="js-s0 invisible js-comics absolute left-0 top-0 h-[34cqh] w-[20cqw] -rotate-2">
          <ComicFrame src={MEDIA17.ff5} alt="Fantastic Four #5 (1962)" caption="Fantastic Four #5 · 1962" className="h-full w-full">
            <div className="absolute inset-x-[18%] bottom-0 top-[12%]">
              <DoomFigure className="h-full w-full" />
            </div>
          </ComicFrame>
        </div>
        <div className="js-s0 invisible js-comics absolute left-[14cqw] top-[16cqh] h-[30cqh] w-[18cqw] rotate-3">
          <ComicFrame src={MEDIA17.annual2} alt="Fantastic Four Annual #2 (1964)" caption="Annual #2 · 1964 · su origen" className="h-full w-full">
            <div className="absolute inset-0 grid place-items-center">
              <DoomMask className="h-[60%] w-[40%]" />
            </div>
          </ComicFrame>
        </div>
        <div className="js-orig invisible absolute inset-0">
          <Sigil className="absolute left-[4cqw] top-[2cqh] h-[50cqh] w-[26cqw] opacity-40" color={EMERALD} />
          <DoomFigure className="absolute left-[9cqw] top-[2cqh] h-[52cqh] w-[16cqw]" style={{ filter: `drop-shadow(0 0 1.4cqw ${EMERALD}66)` }} />
          <p className="absolute bottom-[-3cqh] left-0 font-mono text-[0.55cqw] uppercase tracking-[0.18em] text-white/45">Representación original de la presentación</p>
        </div>
      </div>
      <div className="absolute right-[5cqw] top-[22cqh] w-[48cqw] space-y-[1.4cqh]">
        <Imperial className="js-s0 invisible" title="Primera aparición" tag="comic">
          <p className="font-body text-[1cqw] leading-snug text-white/90">
            <b className="text-white">Fantastic Four #5</b>, publicado en <b className="text-white">1962</b>, creado por Stan Lee y Jack Kirby. Su origen completo se contó dos años después, en Fantastic Four Annual #2 (1964).
          </p>
        </Imperial>
        <div className="js-s1 invisible grid grid-cols-2 gap-x-[1.4cqw] gap-y-[0.8cqh]">
          {DOOM_TRAITS.map((t) => (
            <div key={t.t} className="border-l-2 pl-[0.8cqw]" style={{ borderColor: `${EMERALD}aa` }}>
              <p className="font-hud text-[0.95cqw] font-bold uppercase tracking-[0.06em] text-white">{t.t}</p>
              <p className="font-body text-[0.82cqw] leading-snug text-white/70">{t.d}</p>
            </div>
          ))}
        </div>
        <Imperial className="js-s3 invisible" title="Victor y Reed Richards" tag="comic" color={REED17}>
          <p className="font-body text-[0.98cqw] leading-snug text-white/90">Se conocen como estudiantes. Dos inteligencias extraordinarias que se convierten en rivales: la relación con Reed es la base de toda la historia de Doom.</p>
        </Imperial>
      </div>
      <p className="js-s2 invisible absolute bottom-[11cqh] left-[5cqw] w-[34cqw] font-body text-[0.9cqw] italic text-white/70">De las viñetas a una representación propia: en este capítulo no usamos imágenes oficiales salvo que se añadan después.</p>
    </div>
  )
}

/* ───────────── Escena 3 · Latveria ───────────── */

export const LATVERIA_STEPS = 3

/** Contorno inventado (no es cartografía real ni oficial). */
const OUTLINE = 'M10 40 L22 22 L40 16 L58 10 L78 14 L92 26 L94 46 L86 64 L72 80 L54 88 L34 84 L18 72 L8 56 Z'

export function Latveria({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [sel, setSel] = useState<string | null>(null)
  const { zonesSeen } = useStore(c17)
  const z = ZONES.find((x) => x.id === sel)
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL17.castle, mode: 'doom', intensity: 0.25 })
      tl.fromTo(q('.js-land'), { autoAlpha: 0, scale: reduced ? 1 : 1.06 }, { autoAlpha: 1, scale: 1, duration: 2.4 }, 0)
    }
    if (reached(1)) tl.to(q('.js-land'), { autoAlpha: 0.4, duration: 1 }, 0)
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden bg-[#010302]">
      <div className="js-land invisible absolute inset-0">
        {/* Imagen opcional (biblioteca: shared/locations/latveria.jpg); sin archivo, el castillo dibujado. */}
        <AssetOr src={MEDIA17.latveria} alt="" className="absolute inset-0 h-full w-full brightness-[0.55]" fallback={<Castle className="absolute inset-0 h-full w-full" />} />
        {[
          [18, 22], [62, 18], [80, 30],
        ].map(([x, y], i) => (
          <div key={x} className="c17-float absolute" style={{ left: `${x}cqw`, top: `${y}cqh`, animationDelay: `${i * 0.8}s` }}>
            <svg viewBox="0 0 40 20" className="h-[2.4cqh] w-[3cqw]" aria-hidden>
              <ellipse cx="20" cy="10" rx="14" ry="6" fill="#1a2420" stroke={SILVER} strokeOpacity="0.6" />
              <circle cx="20" cy="10" r="2.6" fill={EMERALD} />
              <path d="M6 10 L0 6 M34 10 L40 6" stroke={SILVER} strokeOpacity="0.5" />
            </svg>
          </div>
        ))}
      </div>
      <Head17 kicker="Escena 3 · Una nación ficticia" title="Latveria" tag={['comic', 'concept']} sub="Un país europeo ficticio del universo Marvel: montañas, pueblos, un castillo medieval… y tecnología avanzada." />
      <div className="js-s1 invisible absolute left-[5cqw] top-[30cqh] h-[50cqh] w-[40cqw]">
        <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" preserveAspectRatio="none" aria-hidden>
          <path d={OUTLINE} fill="#06140c" fillOpacity="0.85" stroke={EMERALD} strokeWidth="0.5" />
          {[
            [30, 30], [48, 22], [66, 28], [24, 58], [74, 60],
          ].map(([x, y]) => (
            <path key={`${x}-${y}`} d={`M${x - 4} ${y + 3} L${x} ${y - 3} L${x + 4} ${y + 3}`} fill="none" stroke={SILVER} strokeOpacity="0.35" strokeWidth="0.5" />
          ))}
          <path d="M14 50 Q40 52 52 70 T88 70" fill="none" stroke="#4A8ABF" strokeOpacity="0.5" strokeWidth="0.7" />
        </svg>
        {ZONES.map((zz) => {
          const on = zz.id === sel
          const seen = zonesSeen.includes(zz.id)
          return (
            <button
              key={zz.id}
              type="button"
              onClick={(e) => {
                setSel(zz.id)
                addTo17('zonesSeen', zz.id)
                audio.sfx('scan')
                e.currentTarget.blur()
              }}
              className="absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-[0.4cqw]"
              style={{ left: `${zz.at[0]}%`, top: `${zz.at[1]}%` }}
            >
              <span className="grid size-[1.6cqw] place-items-center rounded-full border-2" style={{ borderColor: on ? '#fff' : EMERALD, background: on ? EMERALD : seen ? `${EMERALD}55` : '#000a' }}>
                <span className="size-[0.45cqw] rotate-45 bg-white" />
              </span>
              <span className="whitespace-nowrap bg-black/70 px-[0.4cqw] font-hud text-[0.72cqw] font-bold uppercase tracking-[0.08em] text-white">{zz.name}</span>
            </button>
          )
        })}
        <p className="absolute -bottom-[3cqh] left-0 font-mono text-[0.56cqw] uppercase tracking-[0.15em] text-[#8FD3FF]">Mapa conceptual · no es cartografía oficial ni un lugar real</p>
      </div>
      <div className="js-s1 invisible absolute right-[5cqw] top-[30cqh] w-[42cqw] space-y-[1.4cqh]">
        <Imperial title={z ? z.name : 'Explora Latveria'} tag={z?.id === 'biblioteca' || z?.id === 'defensas' ? 'concept' : 'comic'}>
          {z ? (
            <div key={z.id}>
              <p className="font-body text-[1cqw] leading-snug text-white/90">{z.d}</p>
              <p className="mt-[0.8cqh] font-body text-[0.92cqw] italic leading-snug" style={{ color: '#9FE8C0' }}>
                {z.why}
              </p>
            </div>
          ) : (
            <p className="font-body text-[0.95cqw] text-white/65">Toca los puntos del mapa: castillo, laboratorios, capital, defensas y biblioteca de artes místicas.</p>
          )}
          <p className="mt-[0.8cqh] font-mono text-[0.55cqw] uppercase tracking-[0.2em] text-white/40">Zonas exploradas: {zonesSeen.length}/{ZONES.length}</p>
        </Imperial>
        <Imperial className="js-s2 invisible" title="¿Por qué importa Latveria?" tag="comic" color={GOLD17}>
          <div className="space-y-[0.5cqh]">
            {LATVERIA_WHY.map((w) => (
              <Line17 key={w} color={GOLD17}>
                {w}
              </Line17>
            ))}
          </div>
        </Imperial>
        <Note17 className="js-s2 invisible">Para entender a Victor hay que entender Latveria: es su origen, su herida y su trono.</Note17>
      </div>
    </div>
  )
}
