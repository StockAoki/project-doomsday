import { gsap } from 'gsap'
import { useRef, useState } from 'react'
import { setAtmosphere } from '../../../engine/atmosphere'
import { audio } from '../../../engine/audio'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { makeGlow, useCanvasLoop } from '../../acto-1/c03/canvasLoop'
import { Narration } from '../../acto-1/c06/kit06'
import { useSteps } from '../../acto-1/c06/useSteps'
import { Interference } from '../c07/kit07'
import { Portrait, Source, TimeDoor, TvaEmblem, TvaHead, TvaScreen, TypeText } from '../../shared/tva/TvaKit'
import { LOKI_GREEN, SYLVIE, TVA, TVA_PAL } from '../../shared/tva/tvaTheme'
import { CASE_FILES, CAST } from './data08'
import { HornedFigure } from './kit08'

/* ═══════════════════════════════════════════════════════════════
   Escenas 11–13 del Capítulo 08: Sylvie, Lamentis-1 y la
   mentira de la TVA.
   ═══════════════════════════════════════════════════════════════ */

/* ───────────── Escena 11 · Sylvie ───────────── */

const PARALLEL = [
  { k: 'Encuentro con la TVA', loki: 'Arrestado en 2012, ya adulto, tras escapar con el Teseracto.', sylvie: 'Detenida por la TVA cuando todavía era una niña.' },
  { k: 'Lo que hizo', loki: 'Acepta colaborar con Mobius dentro de la TVA.', sylvie: 'Consiguió escapar de la TVA.' },
  { k: 'Su vida', loki: 'Creció como príncipe en Asgard, con Frigga, Odín y Thor.', sylvie: 'Pasó gran parte de su vida huyendo, escondida en apocalipsis.' },
  { k: 'Lo que busca', loki: 'Entender su destino… y, poco a poco, cambiarlo.', sylvie: 'Destruir el sistema que le arrebató su vida.' },
]

const COMPARE = {
  same: ['Ambos son variantes de Loki.', 'Ingeniosos, desconfiados y hábiles con el engaño.', 'Usan magia.', 'Arrastran heridas de soledad y abandono.'],
  diff: ['Loki crea ilusiones y duplicados; Sylvie puede encantar: tocar a alguien y tomar el control de su mente.', 'Loki tuvo una familia; Sylvie creció sola, huyendo.', 'Sylvie rechaza el nombre "Loki": prefiere llamarse Sylvie.', 'Loki busca un propósito; Sylvie, justicia contra la TVA.'],
  bond: ['Al principio: desconfianza total. Ella lo considera un estorbo.', 'En Lamentis-1 se ven obligados a colaborar para sobrevivir.', 'Hablan de sus vidas, del amor, de su soledad… y nace una conexión.', 'Sus motivaciones siguen siendo distintas: eso pesará al final.'],
}
export const SYLVIE_STEPS = PARALLEL.length + 2

export function SylvieFile({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [tab, setTab] = useState<'same' | 'diff' | 'bond'>('same')
  useSteps(root, step, ({ tl, q, reached }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: { primary: '#8A6A1A', secondary: '#1a1206', accent: '#FFE6A0', glow: '#E8B23A', base: '#070502' }, mode: 'tva', intensity: 0.3 })
      tl.fromTo(q('.js-head'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.2 })
    }
    for (let i = 0; i < PARALLEL.length; i++) if (reached(i + 1)) tl.fromTo(q(`[data-row="${i}"] > *`), { autoAlpha: 0, x: (k) => (k === 1 ? -20 : k === 2 ? 20 : 0) }, { autoAlpha: 1, x: 0, duration: 0.5, stagger: 0.1 })
    if (reached(PARALLEL.length + 1)) tl.to(q('.js-rows'), { autoAlpha: 0, duration: 0.5 }).fromTo(q('.js-cmp'), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.6 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Interference color={SYLVIE} />
      <div className="absolute inset-x-[5cqw] top-[6cqh] grid grid-cols-[1fr_auto_1fr] items-center gap-[2cqw]">
        <div className="js-head invisible flex items-center gap-[1.2cqw]">
          <Portrait p={CAST.loki} className="h-[18cqh] w-[9cqw]" label={false} />
          <div>
            <p className="font-mono text-[0.7cqw] uppercase tracking-[0.25em]" style={{ color: LOKI_GREEN }}>
              Expediente · variante 2012
            </p>
            <p className="font-display text-[2.6cqw] uppercase leading-none text-white">Loki</p>
          </div>
        </div>
        <div className="js-head invisible text-center">
          <p className="font-mono text-[0.7cqw] uppercase tracking-[0.3em] text-[#FFB43A]">Expedientes paralelos</p>
          <p className="font-display text-[1.6cqw] uppercase text-white/50">vs</p>
        </div>
        <div className="js-head invisible flex flex-row-reverse items-center gap-[1.2cqw] text-right">
          <Portrait p={CAST.sylvie} className="h-[18cqh] w-[9cqw]" label={false} />
          <div>
            <p className="font-mono text-[0.7cqw] uppercase tracking-[0.25em]" style={{ color: SYLVIE }}>
              Expediente · variante fugitiva
            </p>
            <p className="font-display text-[2.6cqw] uppercase leading-none text-white">Sylvie</p>
          </div>
        </div>
      </div>
      <div className="js-rows absolute inset-x-[5cqw] top-[30cqh] space-y-[1.2cqh]">
        {PARALLEL.map((r, i) => (
          <div key={r.k} data-row={i} className="grid grid-cols-[1fr_12cqw_1fr] items-stretch gap-[1cqw]">
            <p className="invisible border-r-[0.25cqw] bg-black/60 px-[1.2cqw] py-[1.2cqh] text-right font-body text-[1.1cqw] leading-snug text-white/85" style={{ borderColor: LOKI_GREEN }}>
              {r.loki}
            </p>
            <p className="invisible self-center text-center font-mono text-[0.68cqw] uppercase tracking-[0.2em] text-[#FFB43A]">{r.k}</p>
            <p className="invisible border-l-[0.25cqw] bg-black/60 px-[1.2cqw] py-[1.2cqh] font-body text-[1.1cqw] leading-snug text-white/85" style={{ borderColor: SYLVIE }}>
              {r.sylvie}
            </p>
          </div>
        ))}
      </div>
      <div className="js-cmp invisible absolute inset-x-[12cqw] top-[30cqh] border border-[#E8B23A]/40 bg-black/80 px-[2cqw] py-[2cqh]">
        <div className="flex gap-[0.6cqw]">
          {(
            [
              ['same', 'Similitudes'],
              ['diff', 'Diferencias'],
              ['bond', 'Su relación'],
            ] as const
          ).map(([k, l]) => (
            <button key={k} type="button" onClick={(e) => (setTab(k), audio.sfx('select'), e.currentTarget.blur())} className="border-b-[0.25cqw] px-[1cqw] py-[0.6cqh] font-mono text-[0.8cqw] uppercase tracking-[0.2em]" style={{ borderColor: tab === k ? SYLVIE : 'transparent', color: tab === k ? '#FFE6A0' : 'rgb(255 255 255 / 0.45)' }}>
              {l}
            </button>
          ))}
        </div>
        <ul key={tab} className="mt-[2cqh] grid grid-cols-2 gap-[1.2cqw]">
          {COMPARE[tab].map((t) => (
            <li key={t} className="border-l-[0.2cqw] border-white/20 pl-[1cqw] font-body text-[1.1cqw] leading-snug text-white/85">
              {t}
            </li>
          ))}
        </ul>
        <p className="mt-[2.4cqh] font-body text-[1cqw] italic text-white/55">Sylvie no es una copia del Loki principal: es otra persona con su propia historia, que comparte un origen con él.</p>
      </div>
    </div>
  )
}

/* ───────────── Escena 12 · Lamentis-1 ───────────── */

export const LAMENTIS_STEPS = 5

interface Meteor {
  x: number
  y: number
  v: number
  len: number
}

function MeteorSky({ rate }: { rate: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const state = useRef<{ ms: Meteor[]; glow: HTMLCanvasElement | null; acc: number }>({ ms: [], glow: null, acc: 0 })
  useCanvasLoop(canvasRef, (ctx, w, h, dt) => {
    const s = state.current
    if (!s.glow) s.glow = makeGlow('255,150,90', 64)
    ctx.clearRect(0, 0, w, h)
    s.acc += dt * rate
    while (s.acc > 1 && s.ms.length < 40) {
      s.acc -= 1
      s.ms.push({ x: Math.random() * w * 1.2, y: -20, v: 160 + Math.random() * 220, len: 40 + Math.random() * 90 })
    }
    ctx.globalCompositeOperation = 'lighter'
    ctx.lineCap = 'round'
    for (const m of s.ms) {
      m.x -= m.v * dt * 0.55
      m.y += m.v * dt
      const g = ctx.createLinearGradient(m.x, m.y, m.x + m.len * 0.55, m.y - m.len)
      g.addColorStop(0, 'rgba(255,200,150,0.9)')
      g.addColorStop(1, 'rgba(255,120,60,0)')
      ctx.strokeStyle = g
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.moveTo(m.x, m.y)
      ctx.lineTo(m.x + m.len * 0.55, m.y - m.len)
      ctx.stroke()
      ctx.drawImage(s.glow, m.x - 8, m.y - 8, 16, 16)
    }
    ctx.globalCompositeOperation = 'source-over'
    s.ms = s.ms.filter((m) => m.y < h * 0.8)
  })
  return <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 h-full w-full" />
}

export function Lamentis({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useSteps(root, step, ({ tl, q, reached, reduced, instant }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: TVA_PAL.lamentis, mode: 'embers', intensity: 0.35, energy: 0.3 })
      tl.fromTo(q('.js-sky'), { autoAlpha: 0 }, { autoAlpha: 1, duration: reduced ? 0.3 : 2 })
      if (!reduced) q('.js-chunk').forEach((el, i) => gsap.to(el, { x: (i % 2 ? 1 : -1) * (14 + i * 4), y: -8 - i * 3, rotation: (i % 2 ? 1 : -1) * 12, duration: 6 + i, yoyo: true, repeat: -1, ease: 'sine.inOut', svgOrigin: '1160 260' }))
    }
    if (reached(1)) tl.fromTo(q('.js-ark'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8 }).fromTo(q('.js-tempad'), { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.5 })
    if (reached(2)) {
      tl.add(() => !instant && audio.sfx('impact'))
        .fromTo(q('.js-boom'), { autoAlpha: 0, attr: { r: 30 } }, { autoAlpha: 0.85, attr: { r: 190 }, duration: 0.8 })
        .to(q('.js-ark'), { autoAlpha: 0, duration: 0.4 }, '<0.3')
        .to(q('.js-boom'), { autoAlpha: 0, duration: 1.6 })
        .to(q('.js-tempad'), { autoAlpha: 0, duration: 0.4 }, '<')
    }
    if (reached(3)) {
      tl.to(q('.js-loki'), { x: 40, duration: reduced ? 0.2 : 1.6, ease: 'power2.inOut' })
        .to(q('.js-sylvie'), { x: -40, duration: reduced ? 0.2 : 1.6, ease: 'power2.inOut' }, '<')
        .fromTo(q('.js-bond'), { autoAlpha: 0, attr: { r: 20 } }, { autoAlpha: 0.9, attr: { r: 100 }, duration: 1.4 })
        .add(() => {
          if (!instant) audio.sfx('alarm')
          setAtmosphere({ palette: TVA_PAL.office, mode: 'tva' })
        })
        .fromTo(q('.js-detect'), { autoAlpha: 0, x: 30 }, { autoAlpha: 1, x: 0, duration: 0.6 })
        .fromTo(q('.js-spike'), { strokeDashoffset: 400 }, { strokeDashoffset: 0, duration: 1.2 })
    }
    if (reached(4)) {
      tl.to(q('.js-scene, .js-detect'), { autoAlpha: 0.1, duration: 0.8 })
        .add(() => setAtmosphere({ palette: TVA_PAL.alert, intensity: 0.2 }))
        .fromTo(q('.js-reveal'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6 })
        .fromTo(q('.js-crack'), { strokeDashoffset: 300 }, { strokeDashoffset: 0, duration: reduced ? 0.2 : 1.2, stagger: 0.2 })
        .fromTo(q('.js-rev-t > *'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.4 })
    }
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Interference k={step >= 4 ? 'rev' : 'moon'} color={step >= 4 ? TVA.red : '#FF6A3A'} />
      <div className="js-scene absolute inset-0">
        <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="js-sky invisible absolute inset-0 h-full w-full" aria-hidden>
          <defs>
            <radialGradient id="lam-sky" cx="70%" cy="25%" r="90%">
              <stop offset="0" stopColor="#5a1a2a" />
              <stop offset="0.6" stopColor="#1a0610" />
              <stop offset="1" stopColor="#060205" />
            </radialGradient>
            <radialGradient id="lam-planet" cx="40%" cy="35%" r="70%">
              <stop offset="0" stopColor="#FFB08A" />
              <stop offset="0.5" stopColor="#C8502A" />
              <stop offset="1" stopColor="#3a0a0a" />
            </radialGradient>
          </defs>
          <rect width="1600" height="900" fill="url(#lam-sky)" />
          {Array.from({ length: 70 }, (_, i) => (
            <circle key={i} cx={(i * 233) % 1600} cy={(i * 131) % 520} r={1 + (i % 3) * 0.6} fill="#fff" opacity="0.5" />
          ))}
          <circle cx="1160" cy="260" r="200" fill="url(#lam-planet)" />
          <path d="M1040 140 L1120 240 L1090 330 L1180 400 M1180 120 L1200 230 L1290 300" stroke="#2a0606" strokeWidth="6" fill="none" />
          {[
            [1340, 180, 34],
            [1010, 380, 26],
            [1300, 420, 20],
            [980, 200, 16],
          ].map(([x, y, r], i) => (
            <circle key={i} className="js-chunk" cx={x} cy={y} r={r} fill="#8A3A1A" stroke="#2a0606" strokeWidth="3" />
          ))}
          <path d="M0 700 L160 660 L300 690 L460 640 L620 680 L800 650 L980 690 L1160 650 L1340 680 L1600 640 L1600 900 L0 900 Z" fill="#1a0a0a" />
          <path d="M0 760 Q400 720 800 760 T1600 750 L1600 900 L0 900 Z" fill="#0c0406" />
          <g className="js-ark invisible">
            <path d="M1260 640 L1300 560 L1340 560 L1380 640 Z" fill="#3a3a4a" />
            <circle cx="1320" cy="580" r="6" fill="#FFE0A0" />
          </g>
          <circle className="js-boom" cx="1320" cy="640" r="140" fill="#FF8A3A" opacity="0" />
          <g className="js-loki">
            <HornedFigure x={680} y={740} s={0.95} fill="#0e1a10" />
          </g>
          <g className="js-sylvie">
            <HornedFigure x={920} y={740} s={0.9} fill="#1a140a" />
          </g>
          <circle className="js-bond" cx="800" cy="640" r="90" fill={SYLVIE} opacity="0" style={{ mixBlendMode: 'screen', filter: 'blur(14px)' }} />
        </svg>
        <MeteorSky rate={step >= 2 ? 6 : 2.5} />
        <p className="absolute left-[5cqw] top-[6cqh] font-mono text-[0.8cqw] uppercase tracking-[0.3em] text-[#FFC0A0]">Lamentis-1 · 2077</p>
        <div className="js-tempad invisible absolute right-[5cqw] top-[6cqh] border border-[#FFB43A]/60 bg-black/70 px-[0.9cqw] py-[0.6cqh] font-mono text-[0.75cqw] uppercase tracking-[0.2em] text-[#FFB43A]">
          TemPad · batería 0% · sin salida
        </div>
      </div>
      {step < 4 && (
        <Narration
          color="#FF6A3A"
          step={step}
          lines={[
            { k: 'Una luna condenada', t: 'Lamentis-1', d: 'Loki y Sylvie acaban en una luna minera. Su planeta, Lamentis, se está rompiendo y va a chocar contra ella: es un apocalipsis.' },
            { k: 'Atrapados', t: 'Sin TemPad', d: 'El dispositivo para abrir puertas temporales se queda sin energía. Su única salida es el Arca, una nave de evacuación.' },
            { k: 'El Arca', t: 'Sin escapatoria', d: 'Llegan tarde: el Arca es destruida ante sus ojos. Solo les queda esperar el final.' },
            { k: 'Un instante', t: 'Una conexión', d: 'Mientras todo se derrumba, entre los dos surge un vínculo emocional. Dos variantes de Loki conectando así… crea una anomalía enorme. La TVA la detecta y los encuentra.' },
          ]}
        />
      )}
      <TvaScreen className="js-detect invisible absolute right-[5cqw] top-[14cqh] h-[24cqh] w-[30cqw]" label="Alerta · TVA" tone={TVA.red}>
        <div className="absolute inset-[1.2cqw]">
          <p className="font-mono text-[0.75cqw] uppercase tracking-[0.2em] text-[#FFB49A]">⚠ Acontecimiento Nexus · magnitud extrema</p>
          <svg viewBox="0 0 300 100" preserveAspectRatio="none" className="mt-[1cqh] h-[11cqh] w-full" aria-hidden>
            <path className="js-spike" d="M0 80 L120 78 L150 76 L170 70 L190 10 L210 60 L230 30 L300 20" fill="none" stroke={TVA.red} strokeWidth="3" strokeDasharray="400" />
          </svg>
          <p className="font-mono text-[0.65cqw] uppercase tracking-[0.2em] text-white/60">Lamentis-1 · 2077 · dos variantes</p>
        </div>
      </TvaScreen>
      <TimeDoor open={step === 3} delay={2.6} className="pointer-events-none absolute left-[33cqw] top-[54cqh] h-[30cqh] w-[4.4cqw] mix-blend-screen" />
      <div className="js-reveal invisible absolute inset-0">
        <div className="absolute left-[8cqw] top-[22cqh] size-[30cqw]">
          <TvaEmblem className="size-full opacity-70" />
          <svg viewBox="0 0 120 120" className="absolute inset-0 size-full" aria-hidden>
            <path className="js-crack" d="M60 4 L52 40 L66 58 L50 82 L62 116" stroke={TVA.red} strokeWidth="2.5" fill="none" strokeDasharray="300" />
            <path className="js-crack" d="M10 50 L40 60 L52 40" stroke={TVA.red} strokeWidth="2" fill="none" strokeDasharray="300" />
            <path className="js-crack" d="M66 58 L96 70 L112 88" stroke={TVA.red} strokeWidth="2" fill="none" strokeDasharray="300" />
          </svg>
        </div>
        <div className="js-rev-t absolute right-[6cqw] top-[20cqh] w-[48cqw]">
          <p className="invisible font-mono text-[0.85cqw] uppercase tracking-[0.3em] text-[#FFB49A]">Lo que Sylvie le contó a Loki en Lamentis</p>
          <p className="invisible mt-[1.6cqh] font-display text-[3.6cqw] uppercase leading-[1.02] text-[#FFF1DA]">Todos los que trabajan en la TVA son variantes.</p>
          <p className="invisible mt-[2cqh] font-body text-[1.3cqw] font-light leading-snug text-white/85">No fueron creados por los Guardianes del Tiempo: fueron arrancados de sus líneas temporales, igual que Loki y Sylvie. Los mismos agentes que cazan variantes… son variantes.</p>
          <div className="invisible mt-[2cqh]">
            <Source kind="canon" />
          </div>
        </div>
      </div>
    </div>
  )
}

/* ───────────── Escena 13 · La mentira de la TVA ───────────── */

const NOISE = '▓▒░█▚▞#%&@$?!'
const scramble = (s: string, k: number) => s.replace(/\S/g, (c, i) => ((i * 7 + k) % 5 === 0 ? NOISE[(i + k) % NOISE.length] : c))

export const LIE_STEPS = 3

export function TvaLie({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(CASE_FILES[0].id)
  const [done, setDone] = useState<string[]>([])
  const f = CASE_FILES.find((x) => x.id === open)!
  const decrypt = (id: string) => {
    if (done.includes(id)) return
    setDone((d) => [...d, id])
    audio.sfx('scan')
    requestAnimationFrame(() => gsap.fromTo('.js-doc', { x: -6, skewX: 8, filter: 'hue-rotate(-40deg) contrast(1.6)' }, { x: 0, skewX: 0, filter: 'hue-rotate(0deg) contrast(1)', duration: 0.6, ease: 'steps(6)' }))
  }
  const corruption = done.length / CASE_FILES.length
  useSteps(root, step, ({ tl, q, reached, instant }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: TVA_PAL.office, mode: 'tva', intensity: 0.3 })
      tl.fromTo(q('.js-term'), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.8 })
    }
    if (reached(1)) {
      tl.add(() => {
        setDone(CASE_FILES.map((x) => x.id))
        setOpen('keepers')
        if (!instant) audio.sfx('alarm')
        setAtmosphere({ palette: TVA_PAL.alert })
      })
    }
    if (reached(2)) {
      tl.to(q('.js-term'), { autoAlpha: 0.1, duration: 0.8 }).fromTo(q('.js-q > *'), { autoAlpha: 0, y: 20, filter: 'blur(8px)' }, { autoAlpha: 1, y: 0, filter: 'blur(0px)', duration: 1.2, stagger: 0.5 })
    }
  })
  const isDone = done.includes(f.id)
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Interference k={done.length} color={corruption > 0.5 ? TVA.red : TVA.amber} />
      <div className="js-term invisible absolute inset-0">
        <TvaHead code="Archivo clasificado · acceso restringido" title="La mentira de la TVA" color={corruption > 0.5 ? TVA.red : TVA.amber} />
        <div className="absolute right-[5cqw] top-[8cqh] text-right font-mono uppercase">
          <p className="text-[0.65cqw] tracking-[0.25em] text-white/50">Archivos descifrados</p>
          <p className="text-[2cqw] leading-none" style={{ color: corruption > 0.5 ? TVA.red : TVA.glow }}>
            {done.length} / {CASE_FILES.length}
          </p>
        </div>
        <div className="absolute left-[5cqw] top-[24cqh] w-[24cqw] space-y-[0.8cqh]">
          {CASE_FILES.map((x) => (
            <button key={x.id} type="button" onClick={(e) => (setOpen(x.id), audio.sfx('select'), e.currentTarget.blur())} className="flex w-full items-center justify-between border bg-[#120a04]/90 px-[1cqw] py-[1.1cqh] text-left font-mono text-[0.8cqw] uppercase tracking-[0.12em]" style={{ borderColor: open === x.id ? TVA.amber : '#5a3a1e', color: done.includes(x.id) ? '#FFB49A' : '#FFE6C0' }}>
              <span>{x.title}</span>
              <span className="text-[0.6cqw] tracking-[0.2em]">{done.includes(x.id) ? '◆ descifrado' : '▣ clasificado'}</span>
            </button>
          ))}
        </div>
        <TvaScreen className="js-doc absolute right-[5cqw] top-[24cqh] h-[56cqh] w-[60cqw]" label="Visor de expedientes" tone={isDone ? TVA.red : TVA.amber}>
          <div className="absolute inset-[2cqw] flex gap-[1.6cqw]">
            {f.who && <Portrait p={f.who} className="h-[24cqh] w-[11cqw] shrink-0" />}
            <div className="flex-1">
              <p className="font-display text-[2.2cqw] uppercase leading-none text-[#FFF1DA]">{f.title}</p>
              <p className="mt-[2cqh] font-mono text-[0.65cqw] uppercase tracking-[0.25em] text-[#FFB43A]">Versión oficial</p>
              <p className={`mt-[0.6cqh] font-mono text-[0.95cqw] leading-snug ${isDone ? 'text-white/35 line-through decoration-[#E5482E]' : 'text-[#FFE6C0]'}`}>{f.official}</p>
              <p className="mt-[2.4cqh] font-mono text-[0.65cqw] uppercase tracking-[0.25em] text-[#FFB49A]">Lo que se descubre</p>
              {isDone ? (
                <p className="mt-[0.6cqh] font-mono text-[1cqw] leading-snug text-[#FFE6C0]">
                  <TypeText text={f.truth} k={f.id} speed={90} />
                </p>
              ) : (
                <>
                  <p className="mt-[0.6cqh] select-none font-mono text-[1cqw] leading-snug text-[#E5482E]/70 blur-[1px]">{scramble(f.truth, 3)}</p>
                  <button type="button" onClick={(e) => (decrypt(f.id), e.currentTarget.blur())} className="mt-[1.6cqh] border border-[#E5482E] bg-[#2a0a04] px-[1cqw] py-[0.8cqh] font-mono text-[0.8cqw] uppercase tracking-[0.2em] text-[#FFB49A] hover:bg-[#4a140a]">
                    ⌁ Descifrar expediente
                  </button>
                </>
              )}
            </div>
          </div>
          {corruption > 0 && <div className="pointer-events-none absolute inset-0" style={{ opacity: corruption * 0.5, background: 'repeating-linear-gradient(0deg, transparent 0 18px, rgb(229 72 46 / 0.25) 18px 20px)' }} />}
        </TvaScreen>
      </div>
      <div className="js-q pointer-events-none absolute inset-x-0 top-[28cqh] text-center">
        <p className="invisible font-mono text-[1cqw] uppercase tracking-[0.5em] text-[#FFB49A]">Si los Guardianes del Tiempo no existen…</p>
        <p className="invisible mt-[3cqh] font-display text-[5.4cqw] uppercase leading-[1] text-[#FFF1DA]" style={{ textShadow: '0 0 3cqw #E5482E' }}>
          ¿Quién controla
          <br />
          realmente el tiempo?
        </p>
      </div>
    </div>
  )
}
