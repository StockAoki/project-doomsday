import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { useRef, useState, type RefObject } from 'react'
import { EASE } from '../../../animations/presets'
import { audio } from '../../../engine/audio'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { Corners, Split } from '../../../scenes/kit/Kit'
import { deferAtmosphere, usePrevStep } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { makeGlow, useCanvasLoop } from './canvasLoop'
import { GemIcon } from './GemIcon'
import { GEM_BY_ID } from './gemData'

/* ═══════════════════════════════════════════════════════════════
   Escena 8 · Gema del Alma — el gran misterio
   0  Niebla, brasas y la silueta de un planeta lejano (Vormir, sin nombrarlo)
   1  "Una gema que nadie había visto."
   2  Expediente con todos los campos censurados + botón "Desclasificar"
   3  "Su secreto se revelará más adelante."
   Al desclasificar SOLO se desbloquea la información básica; el resto
   queda en ACCESO DENEGADO. No se revela el sacrificio (Infinity War).
   ═══════════════════════════════════════════════════════════════ */

const GEM = GEM_BY_ID.alma

export const SOUL_STEPS = 4

const FIELDS: { k: string; v: string; open: boolean }[] = [
  { k: 'Color', v: 'Naranja', open: true },
  { k: 'Aspecto', v: 'La esencia de la vida', open: true },
  { k: 'Ubicación', v: 'Desconocida para casi todos', open: true },
  { k: 'Recipiente', v: 'Desconocido', open: true },
  { k: 'Cómo obtenerla', v: '', open: false },
  { k: 'Guardián', v: '', open: false },
  { k: 'Historia', v: '', open: false },
]

const GLYPHS = '█▓▒░#%&@$*'

function buildRidge() {
  // Silueta: cordillera baja + gran aguja central
  const pts: [number, number][] = []
  for (let i = 0; i <= 40; i++) {
    const x = i / 40
    const spire = Math.max(0, 1 - Math.abs(x - 0.2) / 0.07)
    const y = 0.8 - Math.sin(x * 9) * 0.03 - Math.sin(x * 23 + 1) * 0.015 - Math.pow(spire, 1.6) * 0.42
    pts.push([x, y])
  }
  const embers = Array.from({ length: prefersReducedMotion() ? 40 : 120 }, () => ({ x: Math.random(), y: Math.random(), s: 0.02 + Math.random() * 0.05, p: Math.random() * 6, z: 0.4 + Math.random() * 0.6 }))
  return { pts, embers, glow: makeGlow(GEM.rgb, 256, 1), fog: makeGlow('120,50,20', 256, 0.6) }
}

function VormirCanvas({ ctrlRef }: { ctrlRef: RefObject<{ light: number; pulse: number }> }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const dataRef = useRef<ReturnType<typeof buildRidge> | null>(null)

  useCanvasLoop(canvas, (ctx, w, h, dt, time) => {
    const d = (dataRef.current ??= buildRidge())
    const c = ctrlRef.current
    ctx.clearRect(0, 0, w, h)
    const L = c.light

    // Cielo: resplandor naranja tras la aguja
    ctx.globalCompositeOperation = 'lighter'
    const sx = w * 0.2
    const sy = h * 0.36
    const gs = w * 0.5 * (1 + Math.sin(time * 0.8) * 0.04 + c.pulse * 0.2)
    ctx.globalAlpha = 0.55 * L
    ctx.drawImage(d.glow, sx - gs, sy - gs, gs * 2, gs * 2)
    for (let i = 0; i < 4; i++) {
      const x = w * (0.2 + i * 0.25 + Math.sin(time * 0.05 + i) * 0.05)
      const r = w * 0.35
      ctx.globalAlpha = 0.35 * L
      ctx.drawImage(d.fog, x - r, h * 0.55 - r * 0.6, r * 2, r * 1.2)
    }

    // Silueta
    ctx.globalCompositeOperation = 'source-over'
    ctx.globalAlpha = Math.min(1, L * 1.4)
    ctx.fillStyle = '#060302'
    ctx.beginPath()
    ctx.moveTo(0, h)
    d.pts.forEach(([x, y]) => ctx.lineTo(x * w, y * h))
    ctx.lineTo(w, h)
    ctx.closePath()
    ctx.fill()
    ctx.strokeStyle = `rgba(${GEM.rgb},0.35)`
    ctx.lineWidth = 1
    ctx.stroke()

    // Destello en la cima
    ctx.globalCompositeOperation = 'lighter'
    const tip = d.pts[Math.round(0.2 * 40)]
    const ts = w * 0.03 * (1 + Math.sin(time * 2.2) * 0.25 + c.pulse)
    ctx.globalAlpha = L * 0.9
    ctx.drawImage(d.glow, tip[0] * w - ts, tip[1] * h - ts, ts * 2, ts * 2)

    // Brasas que ascienden
    ctx.fillStyle = '#ffb066'
    for (const e of d.embers) {
      e.y -= e.s * dt * e.z
      if (e.y < -0.02) {
        e.y = 1.02
        e.x = Math.random()
      }
      const x = (e.x + Math.sin(time * 0.6 + e.p) * 0.01) * w
      ctx.globalAlpha = L * e.z * (0.4 + 0.6 * Math.abs(Math.sin(time * 2 + e.p)))
      ctx.fillRect(x, e.y * h, 1.6 * e.z, 1.6 * e.z)
    }

    // Niebla en primer plano
    for (let i = 0; i < 3; i++) {
      const x = ((i * 0.4 + time * 0.012) % 1.4) - 0.2
      const r = w * 0.4
      ctx.globalAlpha = 0.18 * L
      ctx.drawImage(d.fog, x * w - r, h * 0.82 - r * 0.4, r * 2, r * 0.8)
    }
    ctx.globalAlpha = 1
    ctx.globalCompositeOperation = 'source-over'
  })

  return <canvas ref={canvas} className="absolute inset-0 h-full w-full" />
}

export function SoulStone({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const prevRef = usePrevStep()
  const ctrl = useRef({ light: 0, pulse: 0 })
  const [declassified, setDeclassified] = useState(false)

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const reduced = prefersReducedMotion()
      const from = prevRef.current
      prevRef.current = step
      const reached = (n: number) => from < n && step >= n
      const tl = gsap.timeline({ defaults: { ease: EASE.cine }, delay: from < 0 ? 0.3 : 0 })
      const showLine = (i: number) => {
        tl.to(q('.js-line'), { autoAlpha: 0, duration: 0.5 })
          .set(q(`.js-line-${i}`), { autoAlpha: 1 })
          .fromTo(q(`.js-line-${i} .js-word`), { yPercent: 110 }, { yPercent: 0, duration: 1.1, stagger: reduced ? 0 : 0.08 })
      }
      if (reached(0)) {
        deferAtmosphere({ intensity: 0.12, fog: 0.8 })
        tl.to(ctrl.current, { light: 1, duration: reduced ? 0.6 : 4, ease: 'power1.inOut' })
          .fromTo(q('.js-kicker'), { autoAlpha: 0, letterSpacing: '1em' }, { autoAlpha: 1, letterSpacing: '0.5em', duration: 1.6 }, 1)
          .fromTo(q('.js-gem'), { autoAlpha: 0, scale: 0.6, filter: 'blur(12px)' }, { autoAlpha: 1, scale: 1, filter: 'blur(0px)', duration: 2 }, 1.4)
          .add(() => audio.sfx('reveal'), 1.4)
      }
      if (reached(1)) showLine(0)
      if (reached(2)) {
        tl.to(q('.js-lines'), { autoAlpha: 0, duration: 0.5 })
          .to(q('.js-gem'), { x: () => -(root.current?.clientWidth ?? 0) * 0.2, duration: 1.2, ease: EASE.heavy }, '<')
          .fromTo(q('.js-file'), { autoAlpha: 0, clipPath: 'inset(0% 100% 0% 0%)' }, { autoAlpha: 1, clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1, ease: EASE.heavy }, '<0.4')
          .fromTo(q('.js-field'), { autoAlpha: 0, x: 16 }, { autoAlpha: 1, x: 0, duration: 0.6, stagger: 0.08 }, '-=0.5')
          .fromTo(q('.js-stamp'), { autoAlpha: 0, scale: 2.2, rotation: -24 }, { autoAlpha: 1, scale: 1, rotation: -12, duration: 0.5, ease: 'back.out(2)' })
          .add(() => audio.sfx('impact'), '<0.3')
      }
      if (reached(3)) {
        tl.set(q('.js-lines'), { autoAlpha: 1 })
        showLine(1)
      }
      if (from < 0 && step > 0) tl.progress(1)
    },
    { scope: root, dependencies: [step] },
  )

  const declassify = () => {
    if (declassified) return
    setDeclassified(true)
    const q = gsap.utils.selector(root)
    audio.sfx('scan')
    gsap.to(ctrl.current, { pulse: 1, duration: 0.3, yoyo: true, repeat: 1 })
    q('.js-field').forEach((el, i) => {
      const f = FIELDS[i]
      const val = el.querySelector<HTMLElement>('.js-val')
      if (!val) return
      if (f.open) {
        const target = f.v
        const o = { p: 0 }
        gsap.to(o, {
          p: 1,
          duration: 1.2,
          delay: i * 0.25,
          ease: 'none',
          onUpdate: () => {
            const n = Math.floor(o.p * target.length)
            val.textContent = target.slice(0, n) + Array.from({ length: Math.max(0, target.length - n) }, () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)]).join('')
          },
          onComplete: () => {
            val.textContent = target
            audio.sfx('unlock')
          },
        })
      } else {
        gsap.delayedCall(1.4 + (i - 4) * 0.3, () => {
          val.textContent = 'ACCESO DENEGADO · NIVEL OMEGA'
          val.style.color = '#FF5A4F'
          audio.sfx('wrong')
          if (!prefersReducedMotion()) gsap.fromTo(el, { x: -8 }, { x: 0, duration: 0.6, ease: 'elastic.out(1, 0.3)' })
        })
      }
    })
  }

  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <VormirCanvas ctrlRef={ctrl} />

      <p className="js-kicker invisible absolute inset-x-0 top-[10cqh] text-center font-hud text-[0.95cqw] font-bold uppercase tracking-[0.5em]" style={{ color: GEM.color }}>
        Expediente 06 / 06 · Gema del Alma
      </p>

      <div className="js-gem invisible absolute left-1/2 top-[25cqh] -translate-x-1/2">
        <GemIcon gem={GEM} className="size-[10cqw]" style={{ filter: 'brightness(0.85)' }} />
      </div>

      <div className="js-lines pointer-events-none absolute inset-x-0 top-[48cqh] text-center">
        {['Una gema que nadie había visto.', 'Su secreto se revelará más adelante.'].map((l, i) => (
          <p key={l} className={`js-line js-line-${i} invisible absolute inset-x-0 ${i === 1 ? 'top-[32cqh]' : 'top-0'} font-display text-[3.4cqw] uppercase leading-none text-white`} style={{ textShadow: `0 0 2cqw ${GEM.color}66` }}>
            <Split text={l} />
          </p>
        ))}
      </div>

      <div className="js-file invisible absolute right-[7cqw] top-[18cqh] w-[40cqw] border bg-black/65 px-[2.2cqw] py-[3cqh]" style={{ borderColor: `${GEM.color}55` }}>
        <p className="font-hud text-[0.8cqw] font-bold uppercase tracking-[0.45em]" style={{ color: GEM.color }}>
          Archivo cósmico · Gema del Alma
        </p>
        <dl className="mt-[2cqh] flex flex-col">
          {FIELDS.map((f) => (
            <div key={f.k} className="js-field grid grid-cols-[10cqw_1fr] items-baseline gap-[1cqw] border-t border-white/10 py-[1.1cqh]">
              <dt className="font-hud text-[0.78cqw] font-bold uppercase tracking-[0.25em] text-white/45">{f.k}</dt>
              <dd className="js-val font-hud text-[1.15cqw] font-bold tracking-[0.08em] text-white/85">{'█'.repeat(Math.max(8, Math.min(18, (f.v || 'xxxxxxxxxxxxxx').length)))}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-[2.2cqh] flex items-center justify-between">
          <button
            type="button"
            disabled={declassified}
            onClick={(e) => {
              declassify()
              e.currentTarget.blur()
            }}
            className="whitespace-nowrap border px-[1.2cqw] py-[1cqh] font-hud text-[0.9cqw] font-bold uppercase tracking-[0.22em] transition-colors enabled:hover:bg-white/10 disabled:opacity-40"
            style={{ borderColor: GEM.color, color: GEM.light }}
          >
            {declassified ? 'Datos básicos abiertos' : 'Desclasificar'}
          </button>
          <p className="font-hud text-[0.7cqw] font-bold uppercase tracking-[0.3em] text-white/35">Autorización parcial</p>
        </div>
        <div className="js-stamp invisible pointer-events-none absolute right-[2cqw] top-[2cqh] border-[0.2cqw] px-[0.8cqw] py-[0.3cqh] font-display text-[1.6cqw] uppercase tracking-[0.1em] text-[#FF5A4F]" style={{ borderColor: '#FF5A4F' }}>
          Clasificado
        </div>
        <Corners size="1cqw" className="border-white/40" />
      </div>
    </div>
  )
}
