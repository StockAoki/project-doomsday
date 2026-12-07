import { type ReactNode, useRef, useState } from 'react'
import { audio } from '../../../engine/audio'
import { useStore } from '../../../lib/createStore'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { AssetOr } from '../../acto-1/c03/GemIcon'
import { VideoSlot } from '../../acto-1/c06/kit06'
import { useBeats } from '../../acto-3/c12/useBeats'
import { Figure16 } from '../../acto-4/c16/kit16'
import { DoomFigure, DoomMask } from '../../shared/doom/DoomFigure'
import { OriginTag } from '../../shared/doom/OriginTag'
import { ORIGIN_TAG } from '../../shared/doom/originTags'
import { CONFIRMED22, FRANKLIN_COLS, NOT_CONFIRMED, THEORIES, TONY_PATH, UNKNOWN22 } from './content17'
import { addTo17, c17, EMERALD, EMERALD_LIGHT, FRANKLIN17, GOLD17, HELL, MEDIA17, PAL17, sfx17, STARK, SUE17 } from './data17'
import { Head17, Helm, Imperial, Line17, Motes, Note17, Sigil } from './kit17'

/* ═══════════════════════════════════════════════════════════════
   Escenas 21–24 del Capítulo 17: Robert Downey Jr. regresa a
   Marvel (mismo actor, personaje diferente), el expediente «¿es una
   variante de Tony?», la escena con Franklin (vimos / sabemos / no
   sabemos) y la pregunta del poder extraordinario.
   Información oficial revisada el 2026-12-03 (ver PROJECT_STATUS).
   ═══════════════════════════════════════════════════════════════ */

/* ───────────── Escena 21 · Robert Downey Jr. regresa a Marvel ───────────── */

export const RDJ_STEPS = 6

export function DowneyReturns({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL17.stark, mode: 'embers', intensity: 0.15 })
      tl.fromTo(q('.js-helm'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.4 }, 0)
    }
    if (reached(1)) {
      deferAtmosphere({ palette: PAL17.emerald, mode: 'doom', intensity: 0.25 })
      tl.add(() => sfx17('doom'), 0.6)
        .to(q('.js-tony'), { autoAlpha: 0, duration: 1 }, 0)
        .to(q('.js-helm'), { autoAlpha: 0, scale: 0.92, duration: reduced ? 0.3 : 2 }, 0)
        .fromTo(q('.js-mask'), { autoAlpha: 0, scale: 1.08 }, { autoAlpha: 1, scale: 1, duration: reduced ? 0.3 : 2 }, 0.4)
    }
    if (reached(2)) tl.to(q('.js-face'), { x: () => -(root.current?.clientWidth ?? 1600) * 0.28, scale: 0.7, duration: reduced ? 0.3 : 1.4 }, 0).fromTo(q('.js-sdcc'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.2 }, 0.4)
    if (reached(3)) tl.to(q('.js-sdcc'), { autoAlpha: 0.15, duration: 0.8 }, 0)
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden bg-[#020202]">
      <div className="js-face absolute left-1/2 top-[16cqh] h-[44cqh] w-[16cqw] -translate-x-1/2">
        <Helm className="js-helm invisible absolute inset-0 h-full w-full" style={{ filter: `drop-shadow(0 0 1.6cqw ${STARK}88)` }} />
        <DoomMask className="js-mask invisible absolute inset-0 h-full w-full" style={{ filter: `drop-shadow(0 0 1.8cqw ${EMERALD})` }} />
      </div>
      <Head17 kicker="Escena 21 · Mismo actor" title="Robert Downey Jr. regresa a Marvel" tag="mcu" />
      <div className="js-tony js-s0 invisible absolute left-[5cqw] top-[24cqh] w-[26cqw]">
        <p className="font-mono text-[0.6cqw] uppercase tracking-[0.25em] text-[#FFB08A]">Recuperado · Acto I</p>
        <p className="mt-[0.4cqh] font-regal text-[1.3cqw] font-bold text-white">Tony Stark / Iron Man</p>
        <div className="mt-[0.8cqh] space-y-[0.6cqh] border-l-2 pl-[0.9cqw]" style={{ borderColor: STARK }}>
          {TONY_PATH.map((t) => (
            <p key={t.year} className="font-body text-[0.86cqw] leading-snug text-white/85">
              <span className="mr-[0.5cqw] font-display text-[1cqw] text-[#FFB08A]">{t.year}</span>
              {t.t}
            </p>
          ))}
        </div>
        <p className="mt-[0.6cqh] font-mono text-[0.5cqw] uppercase tracking-[0.15em] text-white/35">Casco: diseño genérico de la presentación</p>
      </div>
      <div className="js-sdcc invisible absolute right-[5cqw] top-[22cqh] w-[52cqw]">
        <div className="relative h-[30cqh] overflow-hidden border border-white/15 bg-black">
          <AssetOr
            src={MEDIA17.sdcc}
            alt="San Diego Comic-Con 2024"
            className="absolute inset-0 h-full w-full"
            fallback={
              <div className="absolute inset-0" style={{ background: `radial-gradient(ellipse at 50% 0%, ${EMERALD}44, #020403 70%)` }}>
                {[18, 32, 46, 60, 74].map((x, i) => (
                  <div key={x} className="absolute bottom-[8%] h-[62%] w-[10%]" style={{ left: `${x}%` }}>
                    <Figure16 pose="cloak" color={i === 2 ? EMERALD_LIGHT : EMERALD} fill="#04120a" className="h-full w-full" />
                  </div>
                ))}
                <div className="absolute inset-x-0 bottom-0 h-[10%] bg-[#0a1410]" />
                <p className="absolute left-[1cqw] top-[1cqh] font-mono text-[0.55cqw] uppercase tracking-[0.2em] text-white/50">Recreación provisional · material oficial pendiente</p>
              </div>
            }
          />
        </div>
        <div className="mt-[1cqh] flex items-start gap-[0.8cqw]">
          <OriginTag kind="mcu" />
          <p className="font-body text-[0.95cqw] leading-snug text-white/88">San Diego Comic-Con, 27 de julio de 2024. En el panel de Marvel Studios, figuras encapuchadas con máscaras salen al escenario; una de ellas se revela: Robert Downey Jr. interpretará a Doctor Doom.</p>
        </div>
      </div>
      <div className="absolute inset-x-0 top-[62cqh] text-center">
        <p className="js-s3 invisible font-display text-[3.4cqw] uppercase leading-none text-white">Mismo actor.</p>
        <p className="js-s4 invisible mt-[1cqh] font-display text-[3.4cqw] uppercase leading-none" style={{ color: EMERALD_LIGHT, textShadow: `0 0 1.6cqw ${EMERALD}` }}>
          Un personaje diferente.
        </p>
      </div>
      <div className="js-s5 invisible absolute bottom-[8cqh] inset-x-[5cqw] grid grid-cols-[1fr_1.6fr] gap-[1.4cqw]">
        <Imperial title="Confirmado" tag="mcu">
          <p className="font-body text-[0.95cqw] leading-snug text-white/90">Robert Downey Jr. interpreta a Doctor Doom.</p>
        </Imperial>
        <Imperial title="Esto NO confirma…" color={HELL}>
          <div className="grid grid-cols-2 gap-x-[1cqw] gap-y-[0.3cqh]">
            {NOT_CONFIRMED.map((n) => (
              <Line17 key={n} color={HELL} className="!text-[0.86cqw]">
                {n}
              </Line17>
            ))}
          </div>
        </Imperial>
      </div>
      <VideoSlot src={MEDIA17.sdccVideo} label="Ver el anuncio" />
    </div>
  )
}

/* ───────────── Escena 22 · ¿Es Doom una variante de Tony Stark? ───────────── */

export const VARIANT_STEPS = 3

export function VariantFile({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [sel, setSel] = useState<string | null>(null)
  const { theoriesSeen } = useStore(c17)
  const th = THEORIES.find((x) => x.id === sel)
  useBeats(root, step, ({ reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL17.emerald, mode: 'doom', intensity: 0.2 })
  })
  const col = (title: string, color: string, children: ReactNode, cls: string) => (
    <div className={`${cls} invisible relative border bg-black/65 px-[1.2cqw] py-[1.2cqh]`} style={{ borderColor: `${color}77` }}>
      <p className="font-display text-[1.7cqw] uppercase leading-none" style={{ color }}>
        {title}
      </p>
      <div className="mt-[1cqh] space-y-[0.8cqh]">{children}</div>
    </div>
  )
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Head17 kicker="Escena 22 · Expediente de investigación" title="¿Es Doom una variante de Tony Stark?" />
      <div className="absolute inset-x-[5cqw] top-[22cqh] grid grid-cols-3 gap-[1.2cqw]">
        {col(
          'Confirmado',
          ORIGIN_TAG.mcu.color,
          <>
            <OriginTag kind="mcu" />
            {CONFIRMED22.map((c) => (
              <Line17 key={c} color={ORIGIN_TAG.mcu.color} className="!text-[0.9cqw]">
                {c}
              </Line17>
            ))}
          </>,
          'js-s0',
        )}
        {col(
          'Teorías',
          ORIGIN_TAG.theory.color,
          <>
            <OriginTag kind="theory" />
            {THEORIES.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={(e) => {
                  setSel(t.id)
                  addTo17('theoriesSeen', t.id)
                  audio.sfx('scan')
                  e.currentTarget.blur()
                }}
                className="block w-full border px-[0.8cqw] py-[0.6cqh] text-left font-body text-[0.9cqw] leading-snug transition-colors"
                style={{ borderColor: sel === t.id ? ORIGIN_TAG.theory.color : 'rgb(255 255 255 / 0.15)', background: sel === t.id ? `${ORIGIN_TAG.theory.color}22` : 'rgb(0 0 0 / 0.4)', color: theoriesSeen.includes(t.id) ? '#fff' : 'rgb(255 255 255 / 0.78)' }}
              >
                ? {t.t}
              </button>
            ))}
            <p className="min-h-[7cqh] font-body text-[0.85cqw] italic leading-snug text-white/75">{th ? th.why : 'Toca una teoría para ver por qué no es un hecho.'}</p>
          </>,
          'js-s1',
        )}
        {col(
          'Sin confirmación',
          GOLD17,
          <>
            <p className="font-body text-[0.9cqw] leading-snug text-white/80">Más allá de lo establecido oficialmente, no se conoce:</p>
            {UNKNOWN22.map((u) => (
              <Line17 key={u} color={GOLD17} className="!text-[0.9cqw]">
                {u}
              </Line17>
            ))}
          </>,
          'js-s1',
        )}
      </div>
      <div className="js-s2 invisible absolute bottom-[8cqh] inset-x-[5cqw] grid grid-cols-2 gap-[1.2cqw]">
        <Note17 color={HELL}>Compartir actor no basta para establecer una conexión entre los personajes.</Note17>
        <Note17 color={GOLD17}>Revisado el 3 de diciembre de 2026: no se encontró una confirmación oficial de la identidad exacta de este Doom. Si Marvel la publica, se actualizará este expediente citando la fuente.</Note17>
      </div>
    </div>
  )
}

/* ───────────── Escena 23 · La aparición junto a Franklin ───────────── */

export const FRANKLIN17_STEPS = 4

export function FranklinScene({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState<'vimos' | 'sabemos' | 'no'>('vimos')
  const { franklinSeen } = useStore(c17)
  useBeats(root, step, ({ tl, q, reached }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL17.castle, mode: 'doom', intensity: 0.1 })
      tl.fromTo(q('.js-recon'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 2 }, 0)
    }
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden bg-[#010201]">
      <div className="js-recon invisible absolute left-[3cqw] top-[18cqh] h-[66cqh] w-[38cqw] overflow-hidden border border-white/10">
        <AssetOr
          src={MEDIA17.firstSteps}
          alt="Escena de mitad de créditos de First Steps"
          className="absolute inset-0 h-full w-full"
          fallback={
            <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 40% 70%, rgb(242 216 138 / 0.12), #020302 70%)' }}>
              <div className="absolute bottom-[6%] left-[12%] h-[80%] w-[30%]">
                <Figure16 pose="cloak" color={EMERALD} fill="#04120a" className="h-full w-full" style={{ filter: `drop-shadow(0 0 1cqw ${EMERALD}55)` }} />
              </div>
              <DoomMask className="absolute bottom-[38%] left-[36%] h-[16%] w-[10%]" />
              <div className="absolute bottom-[6%] left-[50%] h-[22%] w-[10%]">
                <Figure16 pose="child" color={FRANKLIN17} className="h-full w-full" />
              </div>
              <div className="absolute bottom-[6%] right-[6%] h-[50%] w-[18%]">
                <Figure16 pose="reach" color={SUE17} className="h-full w-full" />
              </div>
              <p className="absolute left-[0.8cqw] top-[0.8cqh] font-mono text-[0.52cqw] uppercase tracking-[0.18em] text-white/45">Representación con elementos conocidos · sin rostro</p>
            </div>
          }
        />
      </div>
      <Head17 kicker="Escena 23 · Análisis" title="La aparición junto a Franklin" tag="mcu" className="!left-[44cqw]" />
      <div className="js-s1 invisible absolute left-[44cqw] right-[4cqw] top-[22cqh]">
        <div className="flex gap-[0.4cqw]">
          {FRANKLIN_COLS.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={(e) => {
                setOpen(c.id)
                addTo17('franklinSeen', c.id)
                audio.sfx('select')
                e.currentTarget.blur()
              }}
              className="flex-1 border px-[0.6cqw] py-[0.7cqh] font-hud text-[0.85cqw] font-bold uppercase tracking-[0.1em] transition-colors"
              style={{ borderColor: open === c.id ? EMERALD : 'rgb(255 255 255 / 0.18)', background: open === c.id ? `${EMERALD}30` : 'rgb(0 0 0 / 0.5)', color: franklinSeen.includes(c.id) || open === c.id ? '#fff' : 'rgb(255 255 255 / 0.7)' }}
            >
              {c.title}
            </button>
          ))}
        </div>
        {FRANKLIN_COLS.filter((c) => c.id === open).map((c) => (
          <Imperial key={c.id} className="mt-[1cqh]" title={c.title} tag={c.tag ?? undefined} color={c.id === 'no' ? GOLD17 : EMERALD}>
            <div className="space-y-[0.5cqh]">
              {c.items.map((it) => (
                <Line17 key={it} color={c.id === 'no' ? GOLD17 : EMERALD}>
                  {it}
                </Line17>
              ))}
            </div>
          </Imperial>
        ))}
      </div>
      <div className="js-s2 invisible absolute left-[44cqw] right-[4cqw] top-[58cqh]">
        <div className="flex items-center gap-[0.8cqw]">
          <p className="font-hud text-[0.85cqw] font-bold uppercase tracking-[0.12em] text-white/75">Preguntas sin resolver</p>
          <OriginTag kind="theory" />
        </div>
        <div className="mt-[0.6cqh] space-y-[0.3cqh] font-body text-[0.9cqw] leading-snug text-white/80">
          <p>¿Pretende llevarse a Franklin?</p>
          <p>¿Franklin actúa por voluntad propia?</p>
          <p>¿Le interesan sus poderes?</p>
        </div>
      </div>
      <Note17 className="js-s3 invisible absolute bottom-[8cqh] left-[44cqw] right-[4cqw]">No hay evidencia oficial de que Doom secuestre a Franklin, de que Franklin colabore con él ni de que quiera robar sus poderes. Por eso aparecen solo como preguntas.</Note17>
      <VideoSlot src={MEDIA17.midCredits} label="Ver la escena oficial" />
    </div>
  )
}

/* ───────────── Escena 24 · Un poder extraordinario ───────────── */

export const POWER17_STEPS = 4

export function ExtraordinaryPower({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL17.cosmic, mode: 'cosmic', intensity: 0.2 })
    if (reached(2)) {
      deferAtmosphere({ palette: PAL17.cosmic, mode: 'cosmic', intensity: 0.55, energy: 0.7 })
      tl.add(() => sfx17('cosmic'), 0).fromTo(q('.js-halo'), { autoAlpha: 0, scale: 0.6 }, { autoAlpha: 1, scale: 1, duration: reduced ? 0.3 : 3 }, 0)
    }
    if (reached(3)) tl.to(q('.js-info'), { autoAlpha: 0, duration: 1 }, 0).to(q('.js-doom'), { autoAlpha: 0.35, duration: 2 }, 0)
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden bg-[#010206]">
      <Motes kind="energy" color={EMERALD_LIGHT} count={step >= 2 ? 110 : 50} power={step >= 2 ? 1 : 0.45} />
      <div className="js-doom absolute left-1/2 top-[14cqh] h-[72cqh] w-[18cqw] -translate-x-1/2">
        <div className="js-halo invisible absolute inset-[-30%]">
          <Sigil className="h-full w-full" color="#9FB4FF" />
        </div>
        <DoomFigure className="absolute inset-0 h-full w-full" field={step >= 2} glow={EMERALD_LIGHT} style={{ filter: `drop-shadow(0 0 ${step >= 2 ? 2.4 : 1}cqw ${EMERALD_LIGHT})` }} />
      </div>
      <Head17 kicker="Escena 24 · Grandes eventos" title="Cuando Doom consigue un poder extraordinario" tag="comic" className="js-info" />
      <div className="js-info absolute left-[5cqw] top-[26cqh] w-[28cqw] space-y-[1cqh]">
        <Line17 className="js-s1 invisible">Doom ocupa un lugar central en grandes eventos de los cómics: Secret Wars (1984) y Secret Wars (2015).</Line17>
        <Line17 className="js-s1 invisible">Se enfrenta a entidades de poder extraordinario.</Line17>
        <Line17 className="js-s1 invisible">Busca capacidades que superan las de cualquier ser humano.</Line17>
      </div>
      <div className="js-info js-s1 invisible absolute right-[5cqw] top-[26cqh] w-[26cqw]">
        <Note17 color="#9FB4FF">Los detalles de estos acontecimientos se reservan para el Capítulo 19 — Secret Wars.</Note17>
      </div>
      <p className="js-s3 invisible absolute inset-x-[12cqw] top-[64cqh] text-center font-regal text-[2.1cqw] font-bold uppercase leading-tight text-white" style={{ textShadow: `0 0 1.6cqw ${EMERALD}, 0 0 0.4cqw #000` }}>
        ¿Qué sucedería si alguien como Doom consiguiera el poder necesario para reconstruir la realidad?
      </p>
    </div>
  )
}
