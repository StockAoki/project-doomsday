import { gsap } from 'gsap'
import { useEffect, useRef, useState } from 'react'
import { setAtmosphere } from '../../../engine/atmosphere'
import { audio } from '../../../engine/audio'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { makeGlow, useCanvasLoop } from '../../acto-1/c03/canvasLoop'
import { Narration } from '../../acto-1/c06/kit06'
import { useSteps } from '../../acto-1/c06/useSteps'
import { saveRef } from './data07'
import { Crt, Face, Interference, Tag } from './kit07'
import { AGATHA, PAL, SCARLET } from './theme07'
import { Couple, Living } from './Wanda'
import { Glyph } from './Westview'

/* ═══════════════════════════════════════════════════════════════
   Escenas 11–14 del Capítulo 07: la Bruja Escarlata, los dos
   Vision, el adiós de Wanda y el Darkhold.
   ═══════════════════════════════════════════════════════════════ */

/** Corona de la Bruja Escarlata (silueta estilizada). */
function Crown({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 120" className={className} aria-hidden>
      <path d="M10 110 Q30 80 50 70 L70 20 L84 62 L100 0 L116 62 L130 20 L150 70 Q170 80 190 110 Q150 92 100 92 Q50 92 10 110 Z" fill={SCARLET} stroke="#FF9AAA" strokeWidth="2" style={{ filter: `drop-shadow(0 0 12px ${SCARLET})` }} />
      <path d="M100 30 L108 64 L100 78 L92 64 Z" fill="#FFD0D8" opacity="0.8" />
    </svg>
  )
}

/** Partículas escarlata ascendentes (Canvas 2D). `energyRef` 0–1. */
function Embers({ energyRef }: { energyRef: { current: number } }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const parts = useRef<{ x: number; y: number; v: number; s: number; p: number }[] | null>(null)
  const glow = useRef<HTMLCanvasElement | null>(null)
  useCanvasLoop(canvas, (ctx, w, h, dt, time) => {
    glow.current ??= makeGlow('216,32,59', 64)
    parts.current ??= Array.from({ length: 140 }, () => ({ x: Math.random(), y: Math.random(), v: 0.02 + Math.random() * 0.05, s: 4 + Math.random() * 14, p: Math.random() * 6 }))
    const e = energyRef.current
    ctx.clearRect(0, 0, w, h)
    ctx.globalCompositeOperation = 'lighter'
    for (const p of parts.current) {
      p.y -= p.v * dt * (0.4 + e * 2.2)
      if (p.y < -0.05) {
        p.y = 1.05
        p.x = Math.random()
      }
      const x = (p.x + Math.sin(time * 0.6 + p.p) * 0.01) * w
      const s = p.s * (0.6 + e)
      ctx.globalAlpha = 0.25 + e * 0.55
      ctx.drawImage(glow.current, x - s, p.y * h - s, s * 2, s * 2)
    }
    ctx.globalAlpha = 1
    ctx.globalCompositeOperation = 'source-over'
  })
  return <canvas ref={canvas} className="pointer-events-none absolute inset-0 h-full w-full" />
}

/* ───────────── Escena 11 · La Bruja Escarlata ───────────── */

export const SW_STEPS = 5
const SLOTS = 8

export function ScarletWitch({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const energy = useRef(0.2)
  const [runes, setRunes] = useState<number[]>([])
  const [tested, setTested] = useState(false)
  const sealed = runes.length === SLOTS
  const place = (i: number) => {
    if (runes.includes(i)) return
    setRunes((r) => [...r, i])
    audio.sfx(runes.length + 1 === SLOTS ? 'unlock' : 'select')
  }
  useSteps(root, step, ({ tl, q, reached, reduced, instant }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL.scarlet, intensity: 0.2, energy: 0 })
      tl.fromTo(q('.js-intro > *'), { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 1.2, stagger: 0.4 })
    }
    if (reached(1)) tl.to(q('.js-intro'), { autoAlpha: 0, duration: 0.6 }).fromTo(q('.js-circle'), { autoAlpha: 0, scale: 0.85 }, { autoAlpha: 1, scale: 1, duration: 1 })
    if (reached(2)) {
      tl.to(q('.js-circle, .js-intro'), { autoAlpha: 0, duration: 0.6 })
        .to(energy, { current: 1, duration: reduced ? 0.3 : 3, ease: 'power1.in' })
        .add(() => {
          if (!instant) audio.sfx('thunder')
          setAtmosphere({ energy: 0.9, intensity: 0.6 })
        }, '<')
        .fromTo(q('.js-wave'), { scale: 0.2, autoAlpha: 0.8 }, { scale: 2.6, autoAlpha: 0, duration: reduced ? 0.5 : 2.4, stagger: 0.5, repeat: reduced ? 0 : 1 }, '<0.5')
        .fromTo(q('.js-rune-f'), { autoAlpha: 0, y: 30 }, { autoAlpha: 0.8, y: 0, duration: 1.2, stagger: 0.08 }, '<')
        .fromTo(q('.js-crown'), { autoAlpha: 0, y: 30, scale: 0.8 }, { autoAlpha: 1, y: 0, scale: 1, duration: reduced ? 0.4 : 2, ease: 'power2.out' }, '-=1.4')
        .fromTo(q('.js-warp'), { opacity: 0 }, { opacity: 0.8, duration: 1.4, yoyo: true, repeat: 1 }, '<')
    }
    if (reached(3)) tl.fromTo(q('.js-n1'), { autoAlpha: 0, letterSpacing: '0.6em' }, { autoAlpha: 1, letterSpacing: '0.18em', duration: 1.6 })
    if (reached(4)) tl.fromTo(q('.js-n2'), { autoAlpha: 0, scale: 1.3 }, { autoAlpha: 1, scale: 1, duration: 1, ease: 'power3.out' }).add(() => !instant && audio.sfx('impact'), '<0.3')
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Embers energyRef={energy} />
      <div className="js-warp pointer-events-none absolute inset-0 opacity-0" style={{ background: `radial-gradient(ellipse at 50% 45%, transparent 30%, ${SCARLET}55 60%, transparent 80%)`, filter: 'blur(1cqw)' }} />
      {[0, 1, 2].map((i) => (
        <div key={i} className="js-wave pointer-events-none absolute left-1/2 top-[44%] size-[30cqh] -translate-x-1/2 -translate-y-1/2 rounded-full border-[0.3cqw] opacity-0" style={{ borderColor: SCARLET }} />
      ))}
      {Array.from({ length: 10 }, (_, i) => (
        <span key={i} className="js-rune-f pointer-events-none absolute size-[3cqw] opacity-0" style={{ left: `${12 + ((i * 37) % 76)}%`, top: `${14 + ((i * 53) % 60)}%`, filter: `drop-shadow(0 0 0.8cqw ${SCARLET})` }}>
          <Glyph seed={i + 40} className="size-full" color="#FF6A80" />
        </span>
      ))}
      <div className="js-crown pointer-events-none absolute left-1/2 top-[18cqh] w-[22cqw] -translate-x-1/2 opacity-0">
        <Crown className="w-full" />
      </div>
      <div className="pointer-events-none absolute inset-x-0 top-[50cqh] text-center">
        <p className="js-n1 invisible font-display text-[3.2cqw] uppercase text-white">Wanda Maximoff.</p>
        <p className="js-n2 invisible mt-[1cqh] font-display text-[6.4cqw] uppercase leading-none" style={{ color: SCARLET, textShadow: `0 0 3cqw ${SCARLET}` }}>
          The Scarlet Witch
        </p>
      </div>
      <div className="js-intro absolute inset-x-[18cqw] top-[26cqh] text-center">
        <p className="invisible font-hud text-[0.9cqw] font-bold uppercase tracking-[0.5em]" style={{ color: SCARLET }}>
          WandaVision · el final
        </p>
        <p className="invisible mt-[2cqh] font-display text-[4cqw] uppercase leading-none text-white">Magia del caos</p>
        <p className="invisible mt-[2cqh] font-body text-[1.4cqw] font-light leading-snug text-white/85">Agatha le revela la verdad: Wanda no solo mueve objetos o lee mentes. Puede reescribir la realidad. La Gema de la Mente despertó un poder que ya estaba en ella.</p>
      </div>
      <div className="js-circle invisible absolute inset-0">
        <div className="absolute left-[30cqw] top-1/2 size-[56cqh] -translate-x-1/2 -translate-y-1/2">
          <div className="absolute inset-[12%] rounded-full border-2 border-dashed transition-colors duration-700" style={{ borderColor: sealed ? SCARLET : 'rgb(255 255 255 / 0.25)', background: sealed ? `radial-gradient(circle, ${SCARLET}33, transparent 70%)` : undefined }} />
          {Array.from({ length: SLOTS }, (_, i) => {
            const a = -Math.PI / 2 + (i / SLOTS) * Math.PI * 2
            const on = runes.includes(i)
            return (
              <button
                key={i}
                type="button"
                onClick={(e) => (place(i), e.currentTarget.blur())}
                className="absolute grid size-[4.4cqw] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border transition-all"
                style={{ left: `${50 + Math.cos(a) * 44}%`, top: `${50 + Math.sin(a) * 44}%`, borderColor: on ? SCARLET : 'rgb(255 255 255 / 0.3)', background: on ? `${SCARLET}33` : 'rgb(0 0 0 / 0.5)', boxShadow: on ? `0 0 1.4cqw ${SCARLET}` : undefined }}
                aria-label={`Colocar runa ${i + 1}`}
              >
                {on ? <Glyph seed={i + 7} className="size-[70%]" color="#FF9AAA" /> : <span className="font-hud text-[1.2cqw] text-white/40">+</span>}
              </button>
            )
          })}
          <div className="absolute inset-[30%] grid place-items-center text-center">
            {tested ? (
              <p className="font-body text-[1.05cqw] leading-snug text-white/90">{sealed ? 'La magia de Agatha se apaga. Aquí solo funciona la de quien colocó las runas.' : 'Sin el círculo completo, Agatha todavía puede usar su magia.'}</p>
            ) : (
              <p className="font-hud text-[0.8cqw] font-bold uppercase tracking-[0.25em] text-white/60">
                Runas {runes.length} / {SLOTS}
              </p>
            )}
          </div>
          {tested && <div className="pointer-events-none absolute inset-[30%] rounded-full" style={{ boxShadow: `0 0 3cqw ${sealed ? '#444' : AGATHA} inset` }} />}
        </div>
        <div className="absolute right-[6cqw] top-[22cqh] w-[34cqw]">
          <p className="font-hud text-[0.85cqw] font-bold uppercase tracking-[0.4em]" style={{ color: SCARLET }}>
            La regla de las runas
          </p>
          <p className="mt-[1.4cqh] font-body text-[1.3cqw] leading-snug text-white/85">Según WandaVision, dentro de un espacio protegido por runas solo puede usar magia la bruja que las colocó.</p>
          <p className="mt-[1.4cqh] font-body text-[1.1cqw] text-white/65">Wanda las fue grabando en secreto en el límite de Westview. Coloca tú las runas (toca los círculos).</p>
          <div className="mt-[2cqh] flex items-center gap-[1cqw]">
            <button
              type="button"
              onClick={(e) => {
                setTested(true)
                audio.sfx(sealed ? 'correct' : 'wrong')
                e.currentTarget.blur()
              }}
              className="border px-[1cqw] py-[0.6cqh] font-hud text-[0.8cqw] font-bold uppercase tracking-[0.25em]"
              style={{ borderColor: AGATHA, color: '#E0C8FF' }}
            >
              Agatha intenta usar magia
            </button>
            <Tag kind="sim" />
          </div>
          <p className="mt-[1.4cqh] font-body text-[0.9cqw] italic text-white/45">Los símbolos son decorativos: no reproducen runas reales de la serie. Es opcional.</p>
        </div>
      </div>
    </div>
  )
}

/* ───────────── Escena 12 · Los dos Vision ───────────── */

export const VIS_STEPS = 5
const PLANKS = 8

export function TwoVisions({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [swapped, setSwapped] = useState<number[]>([])
  const [second, setSecond] = useState(false)
  useSteps(root, step, ({ tl, q, reached, reduced, instant }) => {
    if (reached(0)) tl.fromTo(q('.js-vw'), { autoAlpha: 0, x: -30 }, { autoAlpha: 1, x: 0, duration: 0.9 }).fromTo(q('.js-vb'), { autoAlpha: 0, x: 30 }, { autoAlpha: 1, x: 0, duration: 0.9 }, '<0.2')
    if (reached(1)) {
      tl.to(q('.js-vw'), { x: () => (root.current?.clientWidth ?? 1600) * 0.06, duration: 0.5, ease: 'power2.in' })
        .to(q('.js-vb'), { x: () => -(root.current?.clientWidth ?? 1600) * 0.06, duration: 0.5, ease: 'power2.in' }, '<')
        .add(() => !instant && audio.sfx('impact'))
        .fromTo(q('.js-clash'), { autoAlpha: 0, scale: 0.4 }, { autoAlpha: 1, scale: 1.2, duration: 0.25 })
        .to(q('.js-clash'), { autoAlpha: 0, duration: 0.6 })
        .to(q('.js-vw, .js-vb'), { x: 0, duration: 0.8 })
        .fromTo(q('.js-talk'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8 })
    }
    if (reached(2)) tl.to(q('.js-talk'), { autoAlpha: 0, duration: 0.4 }).to(q('.js-vw, .js-vb'), { autoAlpha: 0.25, duration: 0.6 }, '<').fromTo(q('.js-ship'), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.8 })
    if (reached(3)) {
      tl.to(q('.js-ship'), { autoAlpha: 0, duration: 0.5 })
        .to(q('.js-vw, .js-vb'), { autoAlpha: 1, duration: 0.6 })
        .fromTo(q('.js-data'), { strokeDashoffset: 200 }, { strokeDashoffset: 0, duration: reduced ? 0.3 : 1.6, stagger: 0.1 })
        .to(q('.js-vb-face'), { boxShadow: '0 0 3cqw #E8EEF6', duration: 0.6 })
        .fromTo(q('.js-iam'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1 })
    }
    if (reached(4)) tl.to(q('.js-vb'), { y: () => -(root.current?.clientHeight ?? 900) * 0.6, autoAlpha: 0, duration: reduced ? 0.4 : 2.4, ease: 'power2.in' }).fromTo(q('.js-open'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1 })
  })
  const original = PLANKS - swapped.length
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Interference color="#E8EEF6" />
      <div className="js-vw invisible absolute left-[6cqw] top-[16cqh] w-[26cqw]">
        <Face p="vision" className="h-[26cqh] w-full" />
        <div className="mt-[1cqh] border-l-[0.25cqw] border-[#E0436B] bg-black/60 px-[1cqw] py-[1cqh]">
          <p className="font-hud text-[0.75cqw] font-bold uppercase tracking-[0.3em] text-[#FF7A9A]">Vision de Westview</p>
          <p className="mt-[0.5cqh] font-body text-[1.05cqw] leading-snug text-white/85">Creado con los poderes de Wanda. Solo puede existir dentro del Hex. No tiene recuerdos de su vida anterior.</p>
        </div>
      </div>
      <div className="js-vb invisible absolute right-[6cqw] top-[16cqh] w-[26cqw]">
        <div className="js-vb-face">
          <Face p="white" className="h-[26cqh] w-full" />
        </div>
        <div className="mt-[1cqh] border-l-[0.25cqw] border-[#E8EEF6] bg-black/60 px-[1cqw] py-[1cqh]">
          <p className="font-hud text-[0.75cqw] font-bold uppercase tracking-[0.3em] text-[#E8EEF6]">White Vision</p>
          <p className="mt-[0.5cqh] font-body text-[1.05cqw] leading-snug text-white/85">El cuerpo original, reconstruido por S.W.O.R.D. y activado con energía de Wanda. Al principio no recuerda nada.</p>
        </div>
      </div>
      <div className="js-clash invisible pointer-events-none absolute left-1/2 top-[30cqh] size-[14cqw] -translate-x-1/2 rounded-full" style={{ background: 'radial-gradient(circle, #fff, #E8EEF6 30%, transparent 70%)' }} />
      <p className="js-talk invisible absolute inset-x-[34cqw] top-[24cqh] text-center font-body text-[1.2cqw] text-white/85">Pelean… hasta que dejan de pelear y empiezan a hablar: ¿quién de los dos es el verdadero Vision?</p>
      <svg viewBox="0 0 800 300" className="pointer-events-none absolute inset-x-[34cqw] top-[20cqh] h-[20cqh] w-[32cqw]" aria-hidden>
        {[0, 1, 2, 3, 4].map((i) => (
          <path key={i} className="js-data" d={`M0 ${120 + i * 14} Q400 ${40 + i * 30} 800 ${120 + i * 14}`} fill="none" stroke="#E8EEF6" strokeWidth="2" strokeDasharray="200" strokeDashoffset="200" opacity="0.7" />
        ))}
      </svg>
      <p className="js-iam invisible absolute inset-x-0 top-[62cqh] text-center font-display text-[3cqw] uppercase text-white" style={{ textShadow: '0 0 1.6cqw #E8EEF6' }}>
        «Yo soy Vision.»
      </p>
      <p className="js-open invisible absolute right-[6cqw] top-[30cqh] w-[26cqw] border border-[#FFB43A]/50 bg-black/70 px-[1cqw] py-[1.2cqh] font-body text-[1.1cqw] text-white/85">
        White Vision se marcha volando. Al terminar WandaVision su destino queda <b>abierto</b>.
      </p>
      <div className="js-ship invisible absolute inset-x-[30cqw] top-[16cqh] text-center">
        <p className="font-hud text-[0.85cqw] font-bold uppercase tracking-[0.4em] text-[#E8EEF6]">La paradoja del barco de Teseo</p>
        <svg viewBox="0 0 400 210" className="mx-auto mt-[2cqh] w-[34cqw] overflow-visible">
          <path d="M40 120 L360 120 L320 170 L80 170 Z" fill="#1a1a1a" stroke="#555" strokeWidth="2" />
          {Array.from({ length: PLANKS }, (_, i) => {
            const on = swapped.includes(i)
            return (
              <rect
                key={i}
                role="button"
                tabIndex={-1}
                x={60 + i * 36}
                y={126}
                width="32"
                height="38"
                fill={on ? '#E8EEF6' : '#8A5A3A'}
                stroke={on ? '#fff' : '#5a3a2a'}
                className="cursor-pointer"
                onClick={() => {
                  if (on) return
                  setSwapped((s) => [...s, i])
                  audio.sfx('select')
                }}
              />
            )
          })}
          <path d="M200 120 L200 20 L280 100 Z" fill="#C9D1DA" opacity="0.6" />
          {second && (
            <g transform="translate(250 150) scale(0.35)" opacity="0.95">
              <path d="M40 120 L360 120 L320 170 L80 170 Z" fill="#1a1a1a" stroke="#555" strokeWidth="4" />
              {Array.from({ length: PLANKS }, (_, k) => (
                <rect key={k} x={60 + k * 36} y={126} width="32" height="38" fill="#8A5A3A" stroke="#5a3a2a" />
              ))}
              <path d="M200 120 L200 20 L280 100 Z" fill="#8A7A6A" opacity="0.6" />
            </g>
          )}
        </svg>
        <p className="mt-[1cqh] font-hud text-[0.85cqw] font-bold uppercase tracking-[0.25em] text-white/70">
          Piezas originales: <span className="font-display text-[1.4cqw] text-white">{original}</span> / {PLANKS} · toca una tabla para cambiarla
        </p>
        <p className="mt-[1.4cqh] font-body text-[1.25cqw] text-white/90">{original === PLANKS ? 'Si cambias todas las piezas de un barco, una a una… ¿sigue siendo el mismo barco?' : original > 0 ? '¿Y ahora? ¿Sigue siendo el mismo?' : '¿Es el mismo barco aunque no le quede ni una pieza original?'}</p>
        {original === 0 && !second && (
          <button type="button" onClick={(e) => (setSecond(true), audio.sfx('reveal'), e.currentTarget.blur())} className="mt-[1.4cqh] border border-white/40 px-[1cqw] py-[0.5cqh] font-hud text-[0.8cqw] font-bold uppercase tracking-[0.25em] text-white/80">
            Construir otro barco con las tablas viejas
          </button>
        )}
        {second && <p className="mt-[1.4cqh] font-body text-[1.1cqw] italic text-white/75">Ahora hay dos barcos. ¿Cuál es el de Teseo? No hay una única respuesta correcta.</p>}
        <p className="mt-[1.4cqh] font-body text-[0.95cqw] text-white/55">Los dos Vision usan esta paradoja: uno tiene el cuerpo original; el otro, los recuerdos y la experiencia de Westview.</p>
      </div>
      <Narration
        color="#E8EEF6"
        step={step}
        lines={[
          { k: 'Dos versiones', t: 'Dos Vision', d: 'Uno nacido de la magia de Wanda; otro del cuerpo original reconstruido por S.W.O.R.D.' },
          { k: 'Westview', t: 'Cara a cara', d: 'S.W.O.R.D. envía a White Vision a destruir al de Westview.' },
          { k: 'Pregunta abierta', t: 'El barco de Teseo', d: 'Prueba la paradoja. Decide tú qué opinas: no hay respuesta obligatoria.' },
          { k: 'Los recuerdos', t: 'Recupera quién es', d: 'El Vision de Westview le devuelve los recuerdos guardados en su cuerpo.' },
          { k: 'Final', t: 'Se marcha', d: 'No sabemos todavía a dónde va.' },
        ]}
      />
    </div>
  )
}

/* ───────────── Escena 13 · El adiós de Wanda ───────────── */

export const BYE_STEPS = 5

export function Goodbye({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useSteps(
    root,
    step,
    ({ tl, q, reached, reduced }) => {
      const d = (s: number) => (reduced ? Math.min(s, 0.6) : s)
      if (reached(0)) {
        deferAtmosphere({ palette: PAL.scarlet, intensity: 0.1, energy: 0, fog: 0.8 })
        tl.fromTo(q('.js-house'), { autoAlpha: 0 }, { autoAlpha: 1, duration: d(2.4) })
      }
      if (reached(2)) {
        tl.to(q('.js-kids'), { autoAlpha: 0, duration: d(3), stagger: 1 })
          .to(q('.js-house'), { scale: 0.7, duration: d(5), ease: 'power1.inOut' }, '<')
          .to(q('.js-lines'), { opacity: 0, duration: d(4) }, '<')
      }
      if (reached(3)) tl.fromTo(q('.js-quote > *'), { autoAlpha: 0 }, { autoAlpha: 1, duration: d(2), stagger: d(2.4) })
      if (reached(4)) {
        tl.to(q('.js-quote'), { autoAlpha: 0, duration: d(1.4) })
          .to(q('.js-house'), { autoAlpha: 0, scale: 0.5, duration: d(3), ease: 'power1.in' }, '<')
          .add(() => setAtmosphere({ palette: PAL.amber, intensity: 0.3 }))
          .fromTo(q('.js-after'), { autoAlpha: 0 }, { autoAlpha: 1, duration: d(2.4) })
      }
    },
    { delay: 0.8 },
  )
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <div className="js-house invisible absolute left-1/2 top-[40%] h-[50cqh] -translate-x-1/2 -translate-y-1/2">
        <Crt aspect="16 / 9" className="h-full" style={{ filter: 'saturate(0.8)' }}>
          <Living wall="#E8D8C0" floor="#8A6A4A" accent="#7A3A3A" sofa="modern">
            <Couple color="#3a1a1a" />
            <g className="js-kids" fill="#2a4a8a">
              <path d="M236 210 L239 166 Q242 156 250 156 Q258 156 261 166 L264 210 Z" />
              <circle cx="250" cy="146" r="9" />
            </g>
            <g className="js-kids" fill="#3a8ab0">
              <path d="M272 210 L275 168 Q278 158 286 158 Q294 158 297 168 L300 210 Z" />
              <circle cx="286" cy="148" r="9" />
            </g>
          </Living>
          <div className="js-lines pointer-events-none absolute inset-0" style={{ boxShadow: `inset 0 0 0 0.4cqw ${SCARLET}55` }} />
        </Crt>
      </div>
      <div className="js-quote pointer-events-none absolute inset-x-[16cqw] top-[16cqh] text-center">
        <p className="invisible font-regal text-[2cqw] italic text-white/90">«Ya nos hemos despedido antes…»</p>
        <p className="invisible mt-[2cqh] font-regal text-[2cqw] italic" style={{ color: '#FF9AAA' }}>
          «…así que volveremos a decirnos hola.»
        </p>
      </div>
      <div className="js-after invisible absolute inset-x-[18cqw] top-[28cqh] text-center">
        <p className="font-hud text-[0.85cqw] font-bold uppercase tracking-[0.45em] text-[#FFB43A]">Westview vuelve a ser un pueblo normal</p>
        <p className="mt-[2cqh] font-body text-[1.4cqw] font-light leading-snug text-white/85">Los vecinos recuperan sus vidas. Wanda se marcha sola, sabiendo lo que hizo.</p>
      </div>
      <Narration
        tone="quiet"
        place="bottom-center"
        color={SCARLET}
        step={step}
        lines={[
          { t: 'El dolor de los demás', d: 'Wanda siente el sufrimiento de los vecinos: llevan semanas atrapados en su sueño.' },
          { t: 'La decisión', d: 'Para liberarlos tiene que deshacer el Hex… y todo lo que hay dentro.' },
          { t: 'Billy y Tommy', d: 'Acuesta a sus hijos y se despide de ellos.' },
          { t: 'Vision', d: 'Él se desvanece con la última luz del Hex.' },
          { t: '', d: 'El mundo televisivo desaparece. Vuelve la realidad.' },
        ]}
      />
    </div>
  )
}

/* ───────────── Escena 14 · El Darkhold ───────────── */

export const DARK_STEPS = 4
const PAGES = 4

export function Darkhold({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [page, setPage] = useState(0)
  const flip = () => {
    const next = page >= PAGES ? 0 : page + 1
    audio.sfx('whoosh')
    if (next === 0) {
      gsap.to(root.current?.querySelectorAll('.js-leaf') ?? [], { rotationY: 0, duration: 0.8, stagger: 0.08, ease: 'power2.inOut' })
    } else {
      const leaf = root.current?.querySelector(`[data-leaf="${next - 1}"]`)
      if (leaf) gsap.to(leaf, { rotationY: -178, duration: prefersReducedMotion() ? 0.2 : 1, ease: 'power2.inOut' })
    }
    setPage(next)
  }
  useEffect(() => () => gsap.killTweensOf('.js-leaf'), [])
  useSteps(root, step, ({ tl, q, reached, reduced, instant }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL.scarlet, intensity: 0.15, energy: 0.1 })
      tl.fromTo(q('.js-book'), { autoAlpha: 0, y: 30, rotationX: 30 }, { autoAlpha: 1, y: 0, rotationX: 0, duration: reduced ? 0.4 : 1.6 })
    }
    if (reached(2)) tl.to(q('.js-book'), { autoAlpha: 0.2, duration: 0.8 }).fromTo(q('.js-cabin'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.6 }).fromTo(q('.js-voice'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8, stagger: 1.2 }).add(() => !instant && audio.sfx('scan'), '<')
    if (reached(3)) {
      tl.to(q('.js-cabin'), { autoAlpha: 0, duration: 1 })
        .to(q('.js-book'), { autoAlpha: 0.35, duration: 0.6 }, '<')
        .add(() => saveRef('madness'))
        .fromTo(q('.js-price'), { autoAlpha: 0, scale: 1.08 }, { autoAlpha: 1, scale: 1, duration: 1.6 })
        .fromTo(q('.js-saved'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8 })
    }
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Interference color={SCARLET} />
      <div className="js-book invisible absolute left-[8cqw] top-[18cqh] h-[50cqh] w-[46cqw]" style={{ perspective: '1400px' }}>
        <div className="absolute inset-y-0 left-1/2 w-1/2 rounded-r-[0.6cqw] bg-[#1a0c0c] shadow-[0_2cqw_4cqw_rgb(0_0_0/0.7)]">
          <div className="absolute inset-[6%] grid place-items-center border border-[#D8203B]/30">
            <Glyph seed={99} className="size-[50%]" color={`${SCARLET}`} />
          </div>
        </div>
        {Array.from({ length: PAGES }, (_, i) => (
          <div key={i} data-leaf={i} className="js-leaf absolute inset-y-0 left-1/2 w-1/2 origin-left" style={{ transformStyle: 'preserve-3d', zIndex: PAGES - i }}>
            <div className="absolute inset-0 rounded-r-[0.6cqw] border border-[#3a1a1a] bg-[#2a1210]" style={{ backfaceVisibility: 'hidden', backgroundImage: i === 0 ? 'radial-gradient(circle at 50% 50%, #4a1a1a, #1a0808)' : 'linear-gradient(90deg,#3a2a20,#2a1e18)' }}>
              {i === 0 ? (
                <div className="absolute inset-0 grid place-items-center">
                  <div className="size-[60%] rounded-full border-4 border-[#5a2a2a]" style={{ boxShadow: `0 0 2cqw ${SCARLET}55` }}>
                    <Glyph seed={13} className="size-full" color="#7a2a2a" />
                  </div>
                </div>
              ) : (
                <div className="absolute inset-[10%] grid grid-cols-2 gap-[6%]">
                  {[0, 1, 2, 3].map((g) => (
                    <Glyph key={g} seed={i * 10 + g} className="size-full" color="#C9A070" />
                  ))}
                </div>
              )}
            </div>
            <div className="absolute inset-0 rounded-l-[0.6cqw] bg-[#3a2a20]" style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}>
              <div className="absolute inset-[12%] grid place-items-center" style={{ filter: `drop-shadow(0 0 1cqw ${SCARLET})` }}>
                <Glyph seed={i + 50} className="size-[70%]" color={SCARLET} />
              </div>
            </div>
          </div>
        ))}
        <button type="button" onClick={(e) => (flip(), e.currentTarget.blur())} className="absolute -bottom-[6cqh] left-1/2 -translate-x-1/2 border border-[#D8203B]/60 px-[1cqw] py-[0.5cqh] font-hud text-[0.8cqw] font-bold uppercase tracking-[0.25em] text-[#FF9AAA]">
          {page >= PAGES ? 'Cerrar el libro' : 'Pasar página'}
        </button>
        <p className="absolute -bottom-[10.5cqh] inset-x-0 text-center font-body text-[0.85cqw] italic text-white/45">Ilustración: los símbolos son decorativos, no páginas reales del Darkhold.</p>
      </div>
      <div className="js-cabin invisible absolute inset-0">
        <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
          <rect width="1600" height="900" fill="#0a0c10" />
          <path d="M0 700 L300 420 L520 620 L800 360 L1100 640 L1300 460 L1600 700 L1600 900 L0 900 Z" fill="#14181e" />
          <rect x="980" y="560" width="220" height="140" fill="#1e1612" />
          <path d="M960 560 L1090 470 L1220 560 Z" fill="#2a1e16" />
          <rect x="1060" y="600" width="50" height="40" fill="#E8B86A" opacity="0.7" />
          <g opacity="0.6" fill={SCARLET}>
            <ellipse cx="1085" cy="520" rx="70" ry="20" style={{ filter: `drop-shadow(0 0 12px ${SCARLET})` }} />
          </g>
        </svg>
        <div className="absolute left-[8cqw] top-[18cqh] text-left">
          <p className="js-voice invisible font-regal text-[2.2cqw] italic text-white/85">«¡Mamá!»</p>
          <p className="js-voice invisible mt-[1.6cqh] font-regal text-[2.2cqw] italic" style={{ color: '#FF9AAA' }}>
            «¡Ayúdanos!»
          </p>
        </div>
      </div>
      <div className="pointer-events-none absolute right-[6cqw] top-[22cqh] w-[34cqw]">
        <p className="js-price invisible font-display text-[3.6cqw] uppercase leading-[1.02] text-white" style={{ textShadow: `0 0 2cqw ${SCARLET}` }}>
          Existen poderes que tienen un precio.
        </p>
        <p className="js-saved invisible mt-[2cqh] font-hud text-[0.8cqw] font-bold uppercase tracking-[0.3em] text-[#FFB43A]">◆ Conexión guardada · Doctor Strange in the Multiverse of Madness</p>
      </div>
      {step < 3 && (
        <Narration
          place="right"
          color={SCARLET}
          step={step}
          lines={[
            { k: 'El libro de Agatha', t: 'El Darkhold', d: 'Agatha lo guardaba en su sótano. También lo llaman "el Libro de los Condenados".' },
            { k: 'Magia oscura', t: 'Un saber peligroso', d: 'Contiene conocimientos de magia oscura que corrompen a quien los usa. Wanda se lo queda.' },
            { k: 'Escena poscréditos', t: 'Voces', d: 'Lejos de todos, Wanda lo estudia en una cabaña… y oye a sus hijos pidiendo ayuda.' },
          ]}
        />
      )}
      {step >= 0 && step < 2 && <p className="absolute bottom-[11cqh] left-[8cqw] font-hud text-[0.7cqw] font-bold uppercase tracking-[0.3em] text-white/35">Interactivo · pasa las páginas</p>}
    </div>
  )
}
