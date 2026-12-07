import { useLayoutEffect, useRef } from 'react'
import { audio } from '../../../engine/audio'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { useCanvasLoop } from '../../acto-1/c03/canvasLoop'
import { Source } from '../../shared/tva/TvaKit'
import { CAST, GOLD, MEDIA, ORANGE, PAL12, POSTERS, RING_BLUE, sfx12 } from './data12'
import { AssetOr } from '../../acto-1/c03/GemIcon'
import { Poster } from '../../acto-2/c11/kit11'
import { Caveat, Face, Fact, Figure, Head12, Panel, RecruitTicker, RingsSvg } from './kit12'
import { useBeats } from './useBeats'

/* ═══════════════════════════════════════════════════════════════
   Escenas 2–4 del Capítulo 12 · Shang-Chi y la leyenda de los diez
   anillos: Shang-Chi, Wenwu (el verdadero Mandarín) y Ta Lo.
   Dorado y naranja; azul para los anillos de Wenwu.
   ═══════════════════════════════════════════════════════════════ */

/* ───────────── Escena 2 · Shang-Chi y los diez anillos ───────────── */

export const SHANG_STEPS = 5

export function ShangChiIntro({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) {
      tl.add(() => sfx12('rings'), 0)
        .fromTo(q('.js-circle'), { autoAlpha: 0, scale: 0.3, rotate: -90 }, { autoAlpha: 1, scale: 1, rotate: 0, duration: reduced ? 0.3 : 1.6, stagger: 0.18, ease: 'expo.out' }, 0)
        .fromTo(q('.js-rings'), { autoAlpha: 0, scale: 1.6 }, { autoAlpha: 1, scale: 1, duration: 1.4, ease: 'power3.out' }, 0.4)
        .fromTo(q('.js-fig'), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 1 }, 0.8)
        .fromTo(q('.js-name > *'), { autoAlpha: 0, x: -30, filter: 'blur(8px)' }, { autoAlpha: 1, x: 0, filter: 'blur(0px)', duration: 0.9, stagger: 0.2 }, 1.2)
    }
    if (reached(4)) tl.to(q('.js-facts'), { autoAlpha: 0, duration: 0.5 }, 0)
  })
  const facts = [
    { n: 1, t: 'Hijo de Xu Wenwu', d: 'Su padre es el líder de la organización de los Diez Anillos.' },
    { n: 1, t: 'Entrenado desde niño', d: 'Su padre lo entrenó durante años en artes marciales para convertirlo en un guerrero.' },
    { n: 2, t: 'Abandonó la organización', d: 'Siendo adolescente, huyó y dejó atrás la vida que su padre había elegido para él.' },
    { n: 2, t: 'Una nueva vida en Estados Unidos', d: 'En San Francisco se hace llamar Shaun y trabaja como aparcacoches junto a su mejor amiga, Katy.' },
    { n: 3, t: 'El pasado lo alcanza', d: 'Unos hombres de su padre lo atacan en un autobús y le arrebatan el colgante que le dio su madre.' },
  ]
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <RecruitTicker add="shang" />
      <div className="absolute left-[4cqw] top-[12cqh] size-[70cqh]">
        {[100, 78, 56].map((s, i) => (
          <div key={s} className="js-circle invisible absolute rounded-full border-[0.2cqw]" style={{ inset: `${(100 - s) / 2}%`, borderColor: i === 1 ? ORANGE : GOLD, boxShadow: `0 0 2cqw ${GOLD}55, inset 0 0 2cqw ${ORANGE}33`, borderStyle: i === 2 ? 'dashed' : 'solid' }} />
        ))}
        <RingsSvg className="js-rings invisible absolute inset-0 h-full w-full" />
        <div className="absolute inset-x-0 top-[27%] h-[46%]">
          <Figure className="js-fig invisible mx-auto h-full" color="#FFE2A8" style={{ filter: `drop-shadow(0 0 1.2cqw ${ORANGE})` }} />
        </div>
      </div>
      <div className="js-name absolute left-[50cqw] top-[10cqh]">
        <p className="invisible font-hud text-[0.95cqw] font-bold uppercase tracking-[0.4em]" style={{ color: GOLD }}>
          Shang-Chi y la leyenda de los diez anillos · 2021
        </p>
        <p className="invisible mt-[0.6cqh] font-display text-[4.4cqw] uppercase leading-none text-white" style={{ textShadow: `0 0 2cqw ${ORANGE}` }}>
          Xu Shang-Chi
        </p>
      </div>
      <div className="js-facts absolute left-[50cqw] right-[4cqw] top-[26cqh] space-y-[1.4cqh]">
        {facts.map((f) => (
          <Fact key={f.t} className={`js-s${f.n} invisible`} t={f.t} d={f.d} color={GOLD} src={null} />
        ))}
        <Source kind="film" className="js-s1 invisible" />
      </div>
      <div className="absolute left-[50cqw] right-[4cqw] top-[36cqh] grid grid-cols-2 gap-[1.4cqw]">
        {[
          { p: CAST.katy, t: 'Su mejor amiga. Trabaja con él en San Francisco y lo acompaña durante toda la aventura.' },
          { p: CAST.xialing, t: 'Su hermana menor. Su padre no la dejó entrenar, así que aprendió por su cuenta. Se marchó y creó su propio club de lucha en Macao.' },
        ].map((c) => (
          <div key={c.p.id} className="js-s4 invisible flex gap-[1cqw]">
            <Face p={c.p} className="h-[26cqh] w-[11cqw] shrink-0" />
            <p className="font-body text-[1cqw] leading-snug text-white/85">{c.t}</p>
          </div>
        ))}
      </div>
      <Poster src={POSTERS.shangChi} title="Shang-Chi" year="2021" color={GOLD} className="js-s0 invisible absolute bottom-[12cqh] right-[4cqw] h-[16cqh] w-[7cqw]" />
    </div>
  )
}

/* ───────────── Escena 3 · El verdadero Mandarín ───────────── */

export const WENWU_STEPS = 5

export function TrueMandarin({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ tl, q, reached }) => {
    if (reached(0)) tl.fromTo(q('.js-wenwu'), { autoAlpha: 0, scale: 1.08 }, { autoAlpha: 1, scale: 1, duration: 1.2 }, 0).fromTo(q('.js-arm'), { autoAlpha: 0, x: -20 }, { autoAlpha: 1, x: 0, duration: 0.5, stagger: 0.08 }, 0.6)
    if (reached(4)) tl.to(q('.js-life'), { autoAlpha: 0, duration: 0.5 }, 0)
  })
  const life = [
    { n: 1, t: 'Encontró los diez anillos hace siglos', d: 'Le dieron un poder enorme y una vida extraordinariamente larga.' },
    { n: 2, t: 'Fundó los Diez Anillos', d: 'Con ese poder construyó una organización que actuó durante siglos desde las sombras.' },
    { n: 3, t: 'Conoció a Ying Li y formó una familia', d: 'Buscando Ta Lo conoció a Ying Li, su guardiana. Por ella dejó los anillos y su vida anterior.' },
    { n: 3, t: 'La perdió', d: 'Cuando Ying Li murió a manos de antiguos enemigos, Wenwu volvió a ponerse los anillos y regresó a su antigua vida.' },
  ]
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Head12 kicker="Escena 3 · Xu Wenwu" title="El verdadero Mandarín" color={RING_BLUE} />
      <div className="js-wenwu invisible absolute left-[5cqw] top-[22cqh] h-[56cqh] w-[22cqw]">
        <Face p={CAST.wenwu} className="absolute inset-0" />
        <div className="absolute -right-[3cqw] top-[10%] flex flex-col gap-[1cqh]">
          {Array.from({ length: 5 }, (_, i) => (
            <span key={i} className="js-arm invisible block h-[1.4cqh] w-[4cqw] rounded-full border-[0.25cqw]" style={{ borderColor: RING_BLUE, boxShadow: `0 0 1cqw ${RING_BLUE}` }} />
          ))}
        </div>
      </div>
      <div className="js-life absolute left-[32cqw] right-[5cqw] top-[22cqh] space-y-[1.6cqh]">
        {life.map((l) => (
          <Fact key={l.t} className={`js-s${l.n} invisible`} t={l.t} d={l.d} color={RING_BLUE} src={l.n === 1 ? 'film' : null} />
        ))}
        <Caveat className="js-s1 invisible">La película no revela el origen definitivo de los anillos: ni quién los creó ni de dónde proceden.</Caveat>
      </div>
      <div className="absolute left-[32cqw] right-[5cqw] top-[24cqh] grid grid-cols-2 gap-[1.6cqw]">
        <Panel className="js-s4 invisible px-[1.2cqw] py-[1.4cqh]" color={RING_BLUE}>
          <p className="font-mono text-[0.65cqw] uppercase tracking-[0.3em] text-[#9FD0FF]">Conexión · Iron Man (2008)</p>
          <p className="mt-[0.6cqh] font-display text-[1.6cqw] uppercase leading-none text-white">Los Diez Anillos ya estaban ahí</p>
          <p className="mt-[1cqh] font-body text-[1cqw] leading-snug text-white/80">El grupo que secuestró a Tony Stark en Afganistán actuaba bajo el nombre y el emblema de los Diez Anillos: la misma organización de Wenwu.</p>
          <Source kind="film" className="mt-[1cqh]" />
        </Panel>
        <Panel className="js-s4 invisible px-[1.2cqw] py-[1.4cqh]" color={GOLD}>
          <p className="font-mono text-[0.65cqw] uppercase tracking-[0.3em] text-[#FFD27A]">Aclaración · Iron Man 3 (2013)</p>
          <p className="mt-[0.6cqh] font-display text-[1.6cqw] uppercase leading-none text-white">El falso Mandarín</p>
          <p className="mt-[1cqh] font-body text-[1cqw] leading-snug text-white/80">
            El «Mandarín» de Iron Man 3 era un montaje: Trevor Slattery, un actor contratado por Aldrich Killian para fingir ser un terrorista. Wenwu es el líder real de los Diez Anillos. Trevor reaparece en Shang-Chi.
          </p>
          <div className="mt-[1cqh] flex items-center gap-[1cqw]">
            <Face p={CAST.trevor} className="h-[9cqh] w-[5cqw]" label={false} />
            <Source kind="film" />
          </div>
        </Panel>
      </div>
    </div>
  )
}

/* ───────────── Escena 4 · Ta Lo ───────────── */

export const TALO_STEPS = 7

/** Partículas doradas, hojas y bruma (Canvas 2D). */
function GoldenField({ heat = 0 }: { heat?: number }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const motesRef = useRef<{ x: number; y: number; s: number; v: number; leaf: boolean }[] | null>(null)
  const heatRef = useRef(heat)
  useLayoutEffect(() => {
    heatRef.current = heat
  })
  useCanvasLoop(ref, (ctx, w, h, dt, time) => {
    ctx.clearRect(0, 0, w, h)
    motesRef.current ??= Array.from({ length: 160 }, (_, i) => ({ x: ((i * 61) % 100) / 100, y: ((i * 37) % 100) / 100, s: 0.6 + ((i * 13) % 10) / 6, v: 0.01 + ((i * 7) % 10) / 400, leaf: i % 7 === 0 }))
    for (const m of motesRef.current) {
      m.y -= m.v * dt * (m.leaf ? -1.4 : 1)
      m.x += Math.sin(time * 0.6 + m.s * 3) * dt * 0.004
      if (m.y < -0.02) m.y = 1.02
      if (m.y > 1.02) m.y = -0.02
      const a = 0.25 + 0.5 * Math.abs(Math.sin(time + m.s * 4))
      if (m.leaf) {
        ctx.save()
        ctx.translate(m.x * w, m.y * h)
        ctx.rotate(time * 0.8 + m.s)
        ctx.fillStyle = `rgba(120,200,120,${a * 0.6})`
        ctx.beginPath()
        ctx.ellipse(0, 0, 6 * m.s, 2.4 * m.s, 0, 0, Math.PI * 2)
        ctx.fill()
        ctx.restore()
      } else {
        ctx.fillStyle = `rgba(255,${190 - heatRef.current * 60},90,${a})`
        ctx.beginPath()
        ctx.arc(m.x * w, m.y * h, m.s, 0, Math.PI * 2)
        ctx.fill()
      }
    }
    ctx.globalAlpha = 1
  })
  return <canvas ref={ref} className="pointer-events-none absolute inset-0 h-full w-full" />
}

export function TaLo({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL12.talo, mode: 'embers', intensity: 0.3 })
      tl.fromTo(q('.js-trees > *'), { autoAlpha: 0, scaleY: 0.4 }, { autoAlpha: 1, scaleY: 1, duration: 1, stagger: 0.05, transformOrigin: '50% 100%' }, 0).to(q('.js-trees > *'), { x: (i: number) => (i % 2 ? 1 : -1) * (reduced ? 0 : 40), duration: 2, ease: 'sine.inOut' }, 1)
    }
    if (reached(1)) tl.to(q('.js-trees'), { autoAlpha: 0.25, duration: 0.8 }, 0)
    if (reached(4)) tl.fromTo(q('.js-dragon'), { autoAlpha: 0, x: -60 }, { autoAlpha: 1, x: 0, duration: 1.6, ease: 'power2.out' }, 0.2)
    if (reached(6)) {
      tl.to(q('.js-beats, .js-dragon'), { autoAlpha: 0, duration: 0.5 }, 0)
        .fromTo(q('.js-pass'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5 }, 0.3)
        .fromTo(q('.js-r'), { x: 0, autoAlpha: 1 }, { x: () => (root.current?.clientWidth ?? 1600) * 0.5, duration: reduced ? 0.3 : 1.8, stagger: 0.08, ease: 'power2.inOut', onStart: () => sfx12('rings') }, 0.8)
        .to(q('.js-r'), { borderColor: GOLD, boxShadow: `0 0 1cqw ${GOLD}`, duration: 0.6, stagger: 0.05 }, '<1')
        .add(() => audio.sfx('reveal'))
    }
  })
  const beats = [
    { n: 1, t: 'El origen familiar', d: 'Ying Li, la madre de Shang-Chi y Xialing, procedía de Ta Lo. Allí vive todavía parte de su familia.', src: 'film' as const },
    { n: 2, t: 'La voz', d: 'Wenwu cree oír a su esposa llamándolo desde detrás de una puerta sellada en Ta Lo, y decide abrirla.', src: 'story' as const },
    { n: 3, t: 'El Morador de la Oscuridad', d: 'En realidad la voz pertenece a una criatura antigua encerrada tras esa puerta, que se alimenta de almas. Si escapara, amenazaría a nuestro mundo.', src: 'film' as const },
    { n: 4, t: 'La Gran Protectora', d: 'Un dragón guardián que protege Ta Lo desde hace mucho tiempo.', src: 'film' as const },
    { n: 5, t: 'El enfrentamiento final', d: 'Wenwu ataca la puerta y Shang-Chi se enfrenta a su padre. La puerta cede y el Morador logra salir.', src: 'film' as const },
  ]
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <div className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(ellipse at 50% 85%, #3a2a08 0%, #0a1206 55%, #020301 100%)' }} />
      <AssetOr src={MEDIA.talo} alt="Ta Lo" className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-40" fallback={null} />
      <GoldenField heat={step >= 6 ? 1 : 0} />
      <div className="js-trees pointer-events-none absolute inset-x-0 bottom-0 h-[80cqh]">
        {Array.from({ length: 14 }, (_, i) => (
          <div key={i} className="invisible absolute bottom-0 w-[0.9cqw] rounded-t-full" style={{ left: `${3 + i * 7}%`, height: `${55 + ((i * 17) % 35)}%`, background: 'linear-gradient(180deg, #4a7a3a, #142a10)', opacity: 0.7 }} />
        ))}
      </div>
      <Head12 kicker="Escena 4 · Una realidad mística" title="Ta Lo" color={GOLD} sub="Un lugar oculto que solo se alcanza por un paso secreto: un bosque que se mueve y esconde el camino." />
      <div className="js-beats absolute left-[5cqw] top-[30cqh] w-[46cqw] space-y-[1.3cqh]">
        {beats.map((b) => (
          <Fact key={b.t} className={`js-s${b.n} invisible`} t={b.t} d={b.d} color={GOLD} src={b.src} />
        ))}
      </div>
      <svg viewBox="0 0 400 200" className="js-dragon invisible absolute right-[2cqw] top-[18cqh] w-[44cqw]" aria-hidden>
        <path d="M10 140 C 60 60, 120 180, 180 110 S 280 40, 330 90 S 380 130, 392 100" fill="none" stroke="#E8F2FF" strokeOpacity="0.85" strokeWidth="10" strokeLinecap="round" />
        <path d="M10 140 C 60 60, 120 180, 180 110 S 280 40, 330 90 S 380 130, 392 100" fill="none" stroke="#9FE0FF" strokeWidth="2" strokeDasharray="6 10" />
        <circle cx="384" cy="98" r="9" fill="#E8F2FF" />
        <text x="200" y="190" textAnchor="middle" fill="#CFEAFF" fontSize="14" fontFamily="Rajdhani" letterSpacing="4">LA GRAN PROTECTORA · ILUSTRACIÓN</text>
      </svg>
      <div className="js-pass invisible absolute inset-x-[5cqw] top-[28cqh] h-[50cqh]">
        <div className="absolute left-0 top-0 w-[18cqw] text-center">
          <Face p={CAST.wenwu} className="mx-auto h-[26cqh] w-[13cqw]" dim />
          <p className="mt-[1cqh] font-body text-[1cqw] leading-snug text-white/80">Wenwu protege a su hijo del Morador y, antes de morir, le entrega los diez anillos.</p>
        </div>
        <div className="absolute left-[15cqw] top-[6cqh] flex flex-col gap-[0.8cqh]">
          {Array.from({ length: 10 }, (_, i) => (
            <span key={i} className="js-r block h-[1.2cqh] w-[3.4cqw] rounded-full border-[0.25cqw]" style={{ borderColor: RING_BLUE, boxShadow: `0 0 0.8cqw ${RING_BLUE}` }} />
          ))}
        </div>
        <div className="absolute right-0 top-0 w-[22cqw] text-center">
          <Face p={CAST.shang} className="mx-auto h-[26cqh] w-[13cqw]" />
          <p className="mt-[1cqh] font-body text-[1cqw] leading-snug text-white/85">Con los anillos y la ayuda de la Gran Protectora, Shang-Chi derrota al Morador de la Oscuridad.</p>
          <Source kind="film" className="mt-[1cqh]" />
        </div>
        <p className="absolute inset-x-0 bottom-0 text-center font-regal text-[1.6cqw] italic text-[#FFE2A8]">El sacrificio de un padre. El legado de un hijo.</p>
      </div>
    </div>
  )
}
