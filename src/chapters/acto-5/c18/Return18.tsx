import { useEffect, useRef, useState } from 'react'
import { useStore } from '../../../lib/createStore'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { AssetOr } from '../../acto-1/c03/GemIcon'
import { VideoSlot } from '../../acto-1/c06/kit06'
import { HornedFigure } from '../../acto-2/c08/kit08'
import { CAST as CAST10, CAST_DIR as CAST_DIR10 } from '../../acto-2/c10/data10'
import { Figure } from '../../acto-3/c12/kit12'
import { useBeats } from '../../acto-3/c12/useBeats'
import { OriginTag } from '../../shared/doom/OriginTag'
import { Portrait } from '../../shared/tva/TvaKit'
import { ENCORE_FACTS, LOKI_QUESTIONS, RUSSO_QUOTES, TEASER_SHOTS, TEASER_UNKNOWN } from './content18'
import { addTo18, c18, CAP_BLUE, IVORY, knockTimes18, LOKI18, MEDIA18, PAL18, preload18, sfx18, TEMPORAL, TEMPORAL_BG, WARM } from './data18'
import { Grain, Head18, House, Panel18 } from './kit18'

/* ═══════════════════════════════════════════════════════════════
   Escenas 10–13 del Capítulo 18: el avance oficial «Steve Rogers
   Will Return», Avengers Endgame: Encore (2019 vs 2026), Loki llega
   a la casa de Steve (fuente: Disney, 29/09/2026) y la pantalla de
   investigación «¿por qué Loki busca a Steve?».
   Solo se representan elementos descritos por fuentes oficiales o
   por la prensa que describe el material oficial; nada de diálogos.
   ═══════════════════════════════════════════════════════════════ */

/* ───────────── Escena 10 · El regreso anunciado ───────────── */

export const TEASER18_STEPS = 5

function TeaserFallback() {
  return (
    <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, #2a2a30 0%, #4a3e30 60%, #1a140c 100%)' }}>
      <House className="absolute bottom-[6%] right-[8%] h-[62%] w-[46%]" light="#E8C27A" />
      <svg viewBox="0 0 100 50" className="absolute bottom-[6%] left-[10%] h-[30%] w-[26%]" aria-hidden>
        <circle cx="20" cy="38" r="9" fill="none" stroke="#111" strokeWidth="3" />
        <circle cx="74" cy="38" r="9" fill="none" stroke="#111" strokeWidth="3" />
        <path d="M20 38 L40 20 L64 20 L74 38 M40 20 L48 36 L64 20" fill="none" stroke="#111" strokeWidth="3" />
      </svg>
      <div className="absolute inset-0 grid place-items-center">
        <span className="font-mono text-[0.7cqw] uppercase tracking-[0.3em] text-white/50">Espacio para el avance oficial</span>
      </div>
    </div>
  )
}

export function TeaserReturn({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL18.forties, mode: 'embers', intensity: 0.08 })
      tl.fromTo(q('.js-bars'), { scaleY: 0 }, { scaleY: 1, duration: reduced ? 0.2 : 1 }, 0)
    }
    if (reached(3)) tl.to(q('.js-screen, .js-shots, .js-unknown'), { autoAlpha: 0.15, duration: 1 }, 0).add(() => sfx18('doom'), 0.3)
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden bg-black">
      <Head18 kicker="Escena 10 · Avance oficial" title="El regreso anunciado" tag="promo" tone="warm" />
      <div className="js-screen js-s0 invisible absolute left-[5cqw] top-[20cqh] h-[44cqh] w-[52cqw] overflow-hidden border border-white/15">
        <AssetOr src={MEDIA18.teaserStill} alt="Steve Rogers Will Return (avance oficial)" className="absolute inset-0 h-full w-full" fallback={<TeaserFallback />} />
        <div className="js-bars absolute inset-x-0 top-0 h-[9%] bg-black" style={{ transformOrigin: 'top' }} />
        <div className="js-bars absolute inset-x-0 bottom-0 h-[9%] bg-black" style={{ transformOrigin: 'bottom' }} />
        <Grain strength={0.6} />
      </div>
      <p className="js-s0 invisible absolute left-[5cqw] top-[65cqh] w-[52cqw] font-mono text-[0.58cqw] leading-relaxed text-white/50">
        Marvel Entertainment · YouTube: «Steve Rogers Will Return | Avengers: Doomsday in Theaters December 18, 2026». Sin diálogos. Descripción según ABC7 (23/12/2025).
      </p>
      <div className="js-shots absolute right-[5cqw] top-[8cqh] flex w-[34cqw] flex-col gap-[0.7cqh]">
        <div className="js-s1 invisible flex items-center gap-[0.6cqw]">
          <span className="font-hud text-[0.8cqw] font-bold uppercase tracking-[0.2em] text-white/70">Lo que muestra el avance</span>
          <OriginTag kind="promo" />
        </div>
        {TEASER_SHOTS.map((s, i) => (
          <div key={s.id} className="js-s1 invisible flex gap-[0.7cqw] border-l-[0.25cqw] bg-black/60 px-[0.8cqw] py-[0.5cqh]" style={{ borderColor: WARM }}>
            <span className="font-mono text-[0.7cqw] text-white/40">{String(i + 1).padStart(2, '0')}</span>
            <div>
              <p className="font-display text-[1cqw] uppercase leading-none text-white">{s.t}</p>
              <p className="mt-[0.2cqh] font-body text-[0.84cqw] leading-snug text-white/80">{s.d}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="js-unknown js-s2 invisible absolute bottom-[12cqh] right-[5cqw] w-[34cqw] border border-[#F87171]/50 bg-black/70 px-[1cqw] py-[0.7cqh]">
        <div className="flex items-center gap-[0.6cqw]">
          <span className="font-hud text-[0.78cqw] font-bold uppercase tracking-[0.18em] text-[#F87171]">Sin confirmar</span>
        </div>
        <p className="mt-[0.3cqh] font-body text-[0.84cqw] leading-snug text-white/80">{TEASER_UNKNOWN.join(' · ')}. No se afirma que el bebé sea un héroe concreto de los cómics.</p>
      </div>
      <div className="pointer-events-none absolute inset-x-0 top-[34cqh] text-center">
        <p className="js-s3 invisible font-display text-[4.2cqw] uppercase leading-none tracking-[0.06em] text-white" style={{ textShadow: `0 0 2cqw ${CAP_BLUE}` }}>
          Steve Rogers will return.
        </p>
        <p className="js-s4 invisible mt-[2cqh] font-display text-[2.6cqw] uppercase leading-none tracking-[0.2em]" style={{ color: TEMPORAL }}>
          Avengers: Doomsday
        </p>
        <p className="js-s4 invisible mt-[1cqh] font-mono text-[0.8cqw] uppercase tracking-[0.4em] text-white/60">18 · 12 · 2026</p>
      </div>
      <VideoSlot src={MEDIA18.teaser} label="Ver el avance oficial" />
    </div>
  )
}

/* ───────────── Escena 11 · Avengers Endgame: Encore ───────────── */

export const ENCORE18_STEPS = 4

function FilmStrip({ className = '', color }: { className?: string; color: string }) {
  return (
    <div className={`flex flex-col justify-between py-[0.4cqh] ${className}`} style={{ background: '#0a0a0a' }}>
      {Array.from({ length: 9 }, (_, i) => (
        <span key={i} className="mx-auto h-[1.2cqh] w-[0.7cqw] rounded-[0.1cqw]" style={{ background: color, opacity: 0.5 }} />
      ))}
    </div>
  )
}

export function EncoreScene({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ tl, q, reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL18.battle, mode: 'cosmic', intensity: 0.14 })
    if (reached(1)) tl.add(() => sfx18('film'), 0)
    if (reached(2)) tl.fromTo(q('.js-plus'), { autoAlpha: 0, scale: 0.6 }, { autoAlpha: 1, scale: 1, duration: 0.6 }, 0)
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden bg-[#05060c]">
      <Head18 kicker="Escena 11 · Reestreno en cines" title="Avengers Endgame: Encore" tag={['mcu', 'directors']} tone="cool" />
      <AssetOr src={MEDIA18.encorePoster} alt="Avengers Endgame: Encore" className="js-s0 invisible absolute right-[5cqw] top-[6cqh] h-[12cqh] w-[8cqw]" fallback={<span />} />
      <div className="absolute left-[5cqw] right-[5cqw] top-[20cqh] flex h-[44cqh] gap-[1.5cqw]">
        {/* 2019 */}
        <div className="js-s1 invisible flex flex-1 border border-white/15 bg-black/60">
          <FilmStrip className="w-[1.4cqw]" color={IVORY} />
          <div className="flex-1 px-[1.2cqw] py-[1cqh]">
            <p className="font-display text-[3cqw] leading-none text-white/90">2019</p>
            <div className="mt-[0.4cqh] flex items-center gap-[0.5cqw]">
              <p className="font-hud text-[0.86cqw] font-bold uppercase tracking-[0.15em] text-[#BFD4FF]">El final original de Avengers: Endgame</p>
              <OriginTag kind="mcu" short />
            </div>
            <ul className="mt-[1.2cqh] flex flex-col gap-[0.7cqh] font-body text-[0.95cqw] leading-snug text-white/85">
              <li>· Steve devuelve las gemas y se queda en el pasado.</li>
              <li>· Baila con Peggy.</li>
              <li>· Ya anciano, entrega el escudo a Sam.</li>
              <li>· La historia de Steve parece cerrada.</li>
            </ul>
          </div>
          <FilmStrip className="w-[1.4cqw]" color={IVORY} />
        </div>
        <div className="js-plus invisible grid w-[3cqw] place-items-center font-display text-[3cqw] text-white/60">+</div>
        {/* 2026 */}
        <div className="js-s2 invisible flex flex-1 border border-[#4FE08A]/40 bg-black/60">
          <FilmStrip className="w-[1.4cqw]" color={TEMPORAL} />
          <div className="flex-1 px-[1.2cqw] py-[1cqh]">
            <p className="font-display text-[3cqw] leading-none" style={{ color: TEMPORAL }}>
              2026
            </p>
            <div className="mt-[0.4cqh] flex items-center gap-[0.5cqw]">
              <p className="font-hud text-[0.86cqw] font-bold uppercase tracking-[0.15em] text-[#BFF4D8]">Material adicional de Encore</p>
              <OriginTag kind="promo" short />
            </div>
            <ul className="mt-[1.2cqh] flex flex-col gap-[0.7cqh] font-body text-[0.9cqw] leading-snug text-white/85">
              {ENCORE_FACTS.map((f) => (
                <li key={f.t}>
                  · <b className="text-white">{f.t}:</b> {f.d}
                </li>
              ))}
            </ul>
          </div>
          <FilmStrip className="w-[1.4cqw]" color={TEMPORAL} />
        </div>
      </div>
      <p className="js-s2 invisible absolute left-[5cqw] top-[66cqh] w-[60cqw] font-body text-[0.86cqw] leading-snug text-white/70">
        La película original y el adelanto adicional son materiales distintos: el adelanto pertenece a Doomsday y no implica que el montaje de Endgame cambie.
      </p>
      <div className="js-s3 invisible absolute bottom-[12cqh] left-[5cqw] flex w-[60cqw] gap-[1cqw]">
        {RUSSO_QUOTES.map((r) => (
          <div key={r.text} className="flex-1 border-l-[0.25cqw] border-[#7FC4FF] bg-black/60 px-[1cqw] py-[0.6cqh]">
            <OriginTag kind="directors" short />
            <p className="mt-[0.4cqh] font-body text-[0.86cqw] italic leading-snug text-white/85">{r.text}</p>
            <p className="mt-[0.3cqh] font-mono text-[0.56cqw] uppercase tracking-[0.15em] text-white/45">{r.who} · paráfrasis · Disney / D23, 29/09/2026</p>
          </div>
        ))}
      </div>
      <VideoSlot src={MEDIA18.encoreTrailer} label="Ver el tráiler de Encore" />
    </div>
  )
}

/* ───────────── Escena 12 · Loki llega a la casa de Steve ───────────── */

export const LOKI18_STEPS = 6

export function LokiArrives({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useEffect(() => preload18('knock'), [])
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL18.home, mode: 'embers', intensity: 0.1 })
      tl.fromTo(q('.js-house'), { autoAlpha: 0, scale: 1.06 }, { autoAlpha: 1, scale: 1, duration: reduced ? 0.3 : 3, ease: 'sine.out' }, 0)
    }
    if (reached(2)) {
      tl.add(() => sfx18('knock'), 0)
      // Una sacudida leve por golpe, en el instante en que suena (≈ 3 px a 1280 de ancho).
      if (!reduced) {
        const amp = (root.current?.clientWidth ?? 1280) * 0.0022
        knockTimes18().forEach((t, i) => {
          tl.fromTo(q('.js-house'), { x: -amp * (i % 2 ? 0.75 : 1) }, { x: 0, duration: 0.24, ease: 'power3.out', immediateRender: false }, t)
        })
      }
    }
    if (reached(3)) {
      deferAtmosphere({ palette: PAL18.green, mode: 'doom', intensity: 0.2 })
      tl.fromTo(q('.js-green'), { autoAlpha: 0 }, { autoAlpha: 1, duration: reduced ? 0.3 : 2.4 }, 0)
        .fromTo(q('.js-loki'), { autoAlpha: 0 }, { autoAlpha: 1, duration: reduced ? 0.3 : 2 }, 0.4)
        .to(q('.js-window rect'), { attr: { fill: LOKI18 }, duration: 2 }, 0)
    }
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden bg-[#080502]">
      <div className="js-house invisible absolute inset-0">
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 40% 70%, #3a2410 0%, #080502 70%)' }} />
        <House className="absolute bottom-[8cqh] left-[6cqw] h-[58cqh] w-[54cqw]" light="#F2C27A" />
        <AssetOr src={MEDIA18.encoreLoki} alt="Loki en el adelanto de Doomsday (Endgame: Encore)" className="absolute inset-0 h-full w-full" fallback={<span />} />
      </div>
      <div className="js-green invisible pointer-events-none absolute inset-0" style={{ background: `radial-gradient(ellipse at 33% 75%, ${LOKI18}55, transparent 55%)`, mixBlendMode: 'screen' }} />
      <svg viewBox="0 0 540 580" className="js-loki invisible absolute bottom-[8cqh] left-[6cqw] h-[58cqh] w-[54cqw]" aria-hidden>
        <HornedFigure x={270} y={575} s={0.95} fill="#06140a" />
      </svg>
      <div className="js-s1 invisible absolute bottom-[14cqh] left-[48cqw] flex items-end gap-[0.3cqw]">
        <Figure className="h-[12cqh] w-[2.4cqw]" color="#2a1a0c" />
        <Figure className="h-[11cqh] w-[2.2cqw]" color="#3a2210" />
      </div>
      <Head18 kicker="Escena 12 · Avengers Endgame: Encore" title="Loki llega a la casa de Steve" tag="promo" tone="warm" />
      <div className="absolute right-[4cqw] top-[8cqh] flex w-[34cqw] flex-col gap-[1cqh]">
        <Panel18 className="js-s1 invisible" title="Un final feliz" tag="mcu">
          <p className="font-body text-[0.9cqw] leading-snug text-white/90">Endgame dejó a Steve y Peggy juntos, con una vida en común.</p>
        </Panel18>
        <Panel18 className="js-s2 invisible" title="La interrupción" tag="promo">
          <p className="font-body text-[0.9cqw] leading-snug text-white/90">
            Según Disney, Encore mostró «lo rápido que pueden cambiar las cosas» cuando Loki <i>llamó a la puerta</i> («came knocking») de ese final feliz.
          </p>
        </Panel18>
        <div className="js-s4 invisible flex gap-[0.8cqw] border border-[#4FB86A]/60 bg-black/70 p-[0.8cqw]">
          <Portrait p={CAST10.loki} dir={CAST_DIR10} className="h-[13cqh] w-[7cqw] shrink-0" />
          <div>
            <div className="flex items-center gap-[0.5cqw]">
              <p className="font-display text-[1.1cqw] uppercase leading-none text-white">Expediente · Loki</p>
              <OriginTag kind="mcu" short />
            </div>
            <p className="mt-[0.4cqh] font-body text-[0.84cqw] leading-snug text-white/85">Variante de la TVA (Capítulo 08). Al final de la temporada 2 sostiene las líneas temporales desde el centro del árbol multiversal (Capítulo 10).</p>
          </div>
        </div>
        <Panel18 className="js-s5 invisible" tone="doom" title="Lo que no se afirma" tag="interp">
          <p className="font-body text-[0.82cqw] leading-snug text-white/85">No hay diálogos ni mecanismo conocido de su llegada. No se afirma que haya abandonado su trono ni que responsabilice a Steve del colapso.</p>
        </Panel18>
      </div>
      <p className="js-s3 invisible absolute bottom-[8cqh] left-[6cqw] font-mono text-[0.55cqw] uppercase tracking-[0.15em] text-white/40">Casa, siluetas y luz verde: representación conceptual · espacio para imágenes oficiales en {MEDIA18.encoreLoki}</p>
    </div>
  )
}

/* ───────────── Escena 13 · ¿Por qué Loki busca a Steve? ───────────── */

export const WHYLOKI_STEPS = 4

export function WhyLoki({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const { questionsSeen } = useStore(c18)
  const [q, setQ] = useState<string | null>(null)
  useBeats(root, step, ({ reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL18.green, mode: 'tva', intensity: 0.16 })
  })
  const open = (id: string) => {
    setQ(id)
    addTo18('questionsSeen', id)
    sfx18('clock')
  }
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={TEMPORAL_BG}>
      <Head18 kicker="Escena 13 · Pantalla de investigación" title="¿Por qué Loki busca a Steve?" tone="doom" />
      <div className="absolute left-[5cqw] right-[5cqw] top-[20cqh] grid h-[34cqh] grid-cols-3 gap-[1.2cqw]">
        <Panel18 className="js-s1 invisible" tone="doom" title="Confirmado" tag="promo">
          <p className="font-body text-[0.95cqw] leading-snug text-white/90">Loki aparece en el material adicional de Endgame: Encore en relación con Steve y Peggy.</p>
          <p className="mt-[1cqh] font-mono text-[0.58cqw] uppercase tracking-[0.15em] text-white/45">Fuente · Disney y D23, 29/09/2026</p>
        </Panel18>
        <Panel18 className="js-s2 invisible" tone="tva" title="Contexto conocido" tag="mcu">
          <p className="font-body text-[0.95cqw] leading-snug text-white/90">Al final de su segunda temporada, Loki sostiene las líneas temporales y se convierte en el centro del árbol multiversal.</p>
          <p className="mt-[1cqh] font-mono text-[0.58cqw] uppercase tracking-[0.15em] text-white/45">Loki T2 · Capítulo 10</p>
        </Panel18>
        <Panel18 className="js-s3 invisible flex flex-col" tone="doom" title="Preguntas pendientes" tag="theory">
          <div className="flex flex-col gap-[0.6cqh]">
            {LOKI_QUESTIONS.map((x) => {
              const on = q === x.id
              const seen = questionsSeen.includes(x.id)
              return (
                <button key={x.id} type="button" onClick={(e) => (open(x.id), e.currentTarget.blur())} className="border px-[0.8cqw] py-[0.5cqh] text-left font-body text-[0.9cqw] leading-snug transition-colors" style={{ borderColor: on ? TEMPORAL : 'rgb(255 255 255 / 0.15)', background: on ? `${TEMPORAL}1f` : 'rgb(0 0 0 / 0.4)', color: '#fff' }}>
                  {seen ? '◆ ' : '◇ '}
                  {x.q}
                </button>
              )
            })}
          </div>
          {q && <p className="mt-[1cqh] border-l-2 border-[#F87171] pl-[0.6cqw] font-body text-[0.84cqw] leading-snug text-white/80">Sin respuesta oficial. Cualquier explicación sería una teoría, no un hecho.</p>}
        </Panel18>
      </div>
      {/* Expedientes y conexiones pendientes (sin causalidad) */}
      <div className="js-s3 invisible absolute bottom-[12cqh] left-[5cqw] right-[5cqw] top-[58cqh] border border-white/10 bg-black/45">
        <span className="absolute left-[1cqw] top-[0.8cqh] font-mono text-[0.55cqw] uppercase tracking-[0.2em] text-white/45">Expedientes · conexiones pendientes</span>
        <svg viewBox="0 0 100 20" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
          <line x1="31" y1="11" x2="43" y2="11" stroke={TEMPORAL} strokeOpacity="0.6" strokeDasharray="1 1.2" vectorEffect="non-scaling-stroke" />
          <line x1="64" y1="11" x2="77" y2="11" stroke={TEMPORAL} strokeOpacity="0.6" strokeDasharray="1 1.2" vectorEffect="non-scaling-stroke" />
        </svg>
        {[
          { x: 16, p: { id: 'steve-peggy', name: 'Steve y Peggy', mono: 'SP', color: WARM }, dir: 'images/acto-5/c18/cast', sub: 'Su final feliz (Endgame)' },
          { x: 50, p: CAST10.loki, dir: CAST_DIR10, sub: 'Llega a su casa (Encore)' },
          { x: 84, p: { id: 'amenaza', name: 'Amenaza', mono: '?', color: '#F87171' }, dir: 'images/acto-5/c18/cast', sub: 'Sin identificar' },
        ].map((n) => (
          <div key={n.p.id} className="absolute top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center gap-[0.7cqw]" style={{ left: `${n.x}%` }}>
            <Portrait p={n.p} dir={n.dir} className="h-[11cqh] w-[6cqw]" label={false} />
            <div>
              <p className="font-display text-[1.05cqw] uppercase leading-none text-white">{n.p.name}</p>
              <p className="font-body text-[0.76cqw] text-white/65">{n.sub}</p>
            </div>
          </div>
        ))}
        <span className="absolute left-[33%] top-[62%] -translate-x-1/2 font-mono text-[0.55cqw] uppercase tracking-[0.15em] text-[#8FE8C8]">¿por qué?</span>
        <span className="absolute left-[67%] top-[62%] -translate-x-1/2 font-mono text-[0.55cqw] uppercase tracking-[0.15em] text-[#8FE8C8]">¿qué relación?</span>
      </div>
    </div>
  )
}
