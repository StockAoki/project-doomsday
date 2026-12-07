import { useRef, useState } from 'react'
import { audio } from '../../../engine/audio'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { AssetOr } from '../../acto-1/c03/GemIcon'
import { Caveat, Head12, Panel } from '../../acto-3/c12/kit12'
import { useBeats } from '../../acto-3/c12/useBeats'
import { Source } from '../../shared/tva/TvaKit'
import { PHOENIX_VERSIONS, TRILOGY } from './content15'
import { CAST15, PAL15, PHOENIX, POSTER_DIR15, sfx15, X_YELLOW } from './data15'
import { Face15, FactList, XPanel } from './kit15'
import { PhoenixBird } from './sims15'

/* ═══════════════════════════════════════════════════════════════
   Escenas 15–16 del Capítulo 15: la trilogía original (selector
   temporal) y Jean Grey / Phoenix.
   ═══════════════════════════════════════════════════════════════ */

/* ───────────── Escena 15 · La trilogía original ───────────── */

export const TRILOGY_STEPS = 2

export function OriginalTrilogy({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [sel, setSel] = useState(TRILOGY[0].id)
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL15.xmen, mode: 'electric', intensity: 0.2 })
      tl.fromTo(q('.js-rail'), { scaleX: 0 }, { scaleX: 1, duration: reduced ? 0.3 : 1.2 }, 0.2)
    }
  })
  const f = TRILOGY.find((x) => x.id === sel)!
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Head12 kicker="Escena 15 · Continuidad Fox · 2000–2006" title="La trilogía original" color={X_YELLOW} sub="Toca cada película en la línea temporal." />
      <div className="js-s0 invisible absolute inset-x-[8cqw] top-[27cqh]">
        <div className="js-rail absolute inset-x-0 top-1/2 h-[0.3cqh] origin-left" style={{ transform: 'scaleX(0)', background: `linear-gradient(90deg, ${TRILOGY.map((t) => t.color).join(',')})` }} />
        <div className="relative flex justify-between">
          {TRILOGY.map((t) => (
            <button key={t.id} type="button" onClick={(e) => (setSel(t.id), audio.sfx('select'), e.currentTarget.blur())} className="flex flex-col items-center gap-[0.6cqh]">
              <span className="font-display text-[1.6cqw] leading-none" style={{ color: sel === t.id ? t.color : 'rgb(255 255 255 / 0.5)' }}>
                {t.year}
              </span>
              <span className="size-[1.6cqw] rounded-full border-[0.25cqw]" style={{ borderColor: t.color, background: sel === t.id ? t.color : '#05070c', boxShadow: sel === t.id ? `0 0 1.2cqw ${t.color}` : undefined }} />
              <span className="font-hud text-[0.85cqw] font-bold uppercase tracking-[0.1em] text-white">{t.title}</span>
            </button>
          ))}
        </div>
      </div>
      <div key={f.id} className="js-s0 invisible absolute inset-x-[8cqw] top-[42cqh] flex gap-[2cqw]">
        <div className="relative h-[38cqh] w-[17cqw] shrink-0 overflow-hidden border" style={{ borderColor: `${f.color}88` }}>
          <AssetOr
            src={`${POSTER_DIR15}/${f.id}.jpg`}
            alt={f.title}
            className="absolute inset-0 h-full w-full object-cover"
            fallback={
              <div className="absolute inset-0 grid place-items-center p-[1cqw] text-center" style={{ background: `linear-gradient(160deg, ${f.color}44, #03050a 70%)` }}>
                <div>
                  <p className="font-display text-[3cqw] leading-none" style={{ color: f.color }}>
                    {f.year}
                  </p>
                  <p className="mt-[1cqh] font-display text-[1.4cqw] uppercase leading-tight text-white">{f.title}</p>
                  <p className="mt-[1cqh] font-mono text-[0.5cqw] uppercase tracking-[0.2em] text-white/40">Póster pendiente</p>
                </div>
              </div>
            }
          />
        </div>
        <FactList items={f.beats} color={f.color} className="grid flex-1 grid-cols-2 gap-x-[1.6cqw] gap-y-[1.6cqh]" />
      </div>
      <div className="js-s1 invisible absolute inset-x-[8cqw] top-[83cqh]">
        <Caveat color={X_YELLOW}>Resumen de lo esencial. Más adelante, Days of Future Past cambiará esta historia (escenas 17–21).</Caveat>
      </div>
    </div>
  )
}

/* ───────────── Escena 16 · Jean Grey y Phoenix ───────────── */

export const PHOENIX_STEPS = 4

export function JeanPhoenix({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [ver, setVer] = useState(PHOENIX_VERSIONS[0].id)
  useBeats(root, step, ({ tl, q, reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL15.xmen, mode: 'electric', intensity: 0.18 })
    if (reached(1)) {
      deferAtmosphere({ palette: PAL15.phoenix, mode: 'embers', intensity: 0.35, energy: 0.3 })
      tl.add(() => sfx15('phoenix'), 0).fromTo(q('.js-bird'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.4 }, 0)
    }
  })
  const v = PHOENIX_VERSIONS.find((x) => x.id === ver)!
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <div className="js-bird invisible absolute left-[34cqw] right-0 top-[6cqh] h-[78cqh]">
        <PhoenixBird form={step >= 1 ? 1 : 0} className="h-full w-full" />
      </div>
      <Head12 kicker="Escena 16 · Telepatía y telequinesis" title="Jean Grey y Phoenix" color={PHOENIX} />
      <div className="absolute left-[5cqw] top-[20cqh] w-[36cqw]">
        <div className="js-s0 invisible flex gap-[1cqw]">
          <Face15 p={CAST15.jean} className="h-[16cqh] w-[9cqw] shrink-0" />
          <div className="space-y-[0.6cqh] font-body text-[0.92cqw] leading-snug text-white/80">
            <p>Una de las mutantes más poderosas: lee mentes (telepatía) y mueve objetos con la mente (telequinesis).</p>
            <p>
              <b className="text-white">Famke Janssen</b> (trilogía original) · <b className="text-white">Sophie Turner</b> (Apocalypse, Dark Phoenix).
            </p>
            <Source kind="fox" />
          </div>
        </div>
        <Panel className="js-s1 invisible mt-[1.6cqh] px-[1.1cqw] py-[1cqh]" color={PHOENIX}>
          <p className="font-display text-[1.6cqw] uppercase leading-none text-[#FFD8A0]">Phoenix</p>
          <p className="mt-[0.6cqh] font-body text-[0.92cqw] leading-snug text-white/85">Un poder inmenso asociado a Jean que, en las películas, ella no consigue controlar.</p>
          <div className="mt-[0.6cqh] flex items-center gap-[0.6cqw]">
            <Source kind="comic" />
            <p className="font-body text-[0.78cqw] text-white/60">En los cómics, la Fuerza Fénix es una entidad cósmica.</p>
          </div>
        </Panel>
        <XPanel className="js-s2 invisible mt-[1.6cqh]" title="Dos versiones distintas" code="No mezclarlas" color={PHOENIX}>
          <div className="flex gap-[0.4cqw]">
            {PHOENIX_VERSIONS.map((x) => (
              <button key={x.id} type="button" onClick={(e) => (setVer(x.id), audio.sfx('select'), e.currentTarget.blur())} className="border px-[0.6cqw] py-[0.4cqh] font-hud text-[0.72cqw] font-bold uppercase tracking-[0.08em] text-white" style={{ borderColor: ver === x.id ? PHOENIX : 'rgb(255 255 255 / 0.25)', background: ver === x.id ? `${PHOENIX}33` : undefined }}>
                {x.film}
              </button>
            ))}
          </div>
          <div key={v.id} className="mt-[1cqh]">
            <p className="font-mono text-[0.6cqw] uppercase tracking-[0.15em] text-[#FFB070]">Jean: {v.who}</p>
            <p className="mt-[0.4cqh] font-body text-[0.92cqw] leading-snug text-white/85">{v.d}</p>
            <Source kind="fox" className="mt-[0.6cqh]" />
          </div>
        </XPanel>
      </div>
      <div className="js-s3 invisible absolute bottom-[12cqh] right-[4cqw] w-[40cqw]">
        <Caveat color={PHOENIX}>Son dos historias separadas de la misma saga. Jean Grey no figura en el reparto oficial publicado de Avengers: Doomsday.</Caveat>
      </div>
      <Source kind="sim" className="js-s1 invisible absolute right-[4cqw] top-[8cqh]" />
    </div>
  )
}
