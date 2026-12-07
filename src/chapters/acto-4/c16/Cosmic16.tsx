import { gsap } from 'gsap'
import { useEffect, useMemo, useRef, useState } from 'react'
import { audio } from '../../../engine/audio'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { useStore } from '../../../lib/createStore'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { makeGlow, useCanvasLoop } from '../../acto-1/c03/canvasLoop'
import { Caveat } from '../../acto-3/c12/kit12'
import { useBeats } from '../../acto-3/c12/useBeats'
import { Source } from '../../shared/tva/TvaKit'
import { LEGS, SCALES } from './content16'
import { addTo16, c16, CAST16, CREAM, GALACTUS, MEDIA16, ORANGE, PAL16, sfx16, SKY, SURFER } from './data16'
import { Colossus, Dial, Face16, Figure16, Head16, Official, RetroCity, RetroPanel, RetroShip, SilverBoard, Stars } from './kit16'

/* ═══════════════════════════════════════════════════════════════
   Escenas 11–15 del Capítulo 16: la señal desde el espacio, Silver
   Surfer, Galactus, su escala y el viaje espacial. La estética pasa
   del optimismo retro a la amenaza cósmica. Galactus y Silver Surfer
   se representan con formas originales (no el diseño de la película).
   ═══════════════════════════════════════════════════════════════ */

/* ───────────── Escena 11 · Una señal desde el espacio ───────────── */

export const SIGNAL16_STEPS = 5

export function SignalFromSpace({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    const H = () => root.current?.clientHeight ?? 900
    const W = () => root.current?.clientWidth ?? 1600
    if (reached(0)) deferAtmosphere({ palette: PAL16.warm, mode: 'cosmic', intensity: 0.12 })
    if (reached(1)) {
      deferAtmosphere({ palette: PAL16.space, mode: 'cosmic', intensity: 0.25 })
      tl.to(q('.js-city'), { y: () => H() * 0.9, duration: reduced ? 0.3 : 2.6, ease: 'power2.in' }, 0).fromTo(q('.js-space'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 2 }, 0.6)
    }
    if (reached(2)) {
      deferAtmosphere({ palette: PAL16.surfer, mode: 'cosmic', intensity: 0.35, energy: 0.3 })
      tl.add(() => sfx16('surfer'), 0).fromTo(q('.js-surfer'), { autoAlpha: 0, x: () => W() * 0.55, y: () => -H() * 0.3 }, { autoAlpha: 1, x: 0, y: 0, duration: reduced ? 0.3 : 2.4, ease: 'power3.out' }, 0)
    }
    if (reached(4)) {
      deferAtmosphere({ palette: PAL16.galactus, mode: 'cosmic', intensity: 0.3 })
      tl.to(q('.js-tell'), { autoAlpha: 0, duration: 0.5 }, 0).fromTo(q('.js-chosen'), { autoAlpha: 0, scale: reduced ? 1 : 1.2 }, { autoAlpha: 1, scale: 1, duration: 1.6, ease: 'power3.out' }, 0.3).add(() => sfx16('galactus'), 0.3)
    }
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden bg-[#02030a]">
      <div className="js-space invisible absolute inset-0">
        <Stars n={140} seed={3} />
        <div className="absolute -bottom-[60cqh] left-[10cqw] size-[90cqh] rounded-full" style={{ background: 'radial-gradient(circle at 50% 20%, #8FD0F0, #1A5A8A 45%, #041426 75%)', boxShadow: '0 0 5cqw #7EC8E866' }} />
      </div>
      <div className="js-city absolute inset-0">
        <RetroCity className="absolute inset-0 h-full w-full" dusk={1} />
        <div className="absolute inset-0 bg-black/30" />
      </div>
      <div className="js-surfer invisible absolute right-[22cqw] top-[22cqh] w-[26cqw]">
        <Official src={MEDIA16.surfer} alt="Silver Surfer" className="h-[40cqh] w-full object-contain">
          <div className="relative h-[40cqh] w-full">
            <Figure16 color="#FFFFFF" fill="#B8C4D4" glow={SURFER} className="absolute bottom-[14%] left-[46%] h-[60%]" />
            <SilverBoard className="absolute bottom-0 left-0 w-full" style={{ filter: `drop-shadow(0 0 1cqw ${SURFER})` }} />
          </div>
        </Official>
      </div>
      <Head16 kicker="Escena 11 · Edificio Baxter → espacio exterior" title="Una señal desde el espacio" color={SURFER} />
      <p className="js-s1 invisible absolute bottom-[12cqh] left-[5cqw] font-mono text-[0.7cqw] uppercase tracking-[0.3em] text-[#BFE4F0]">Algo se acerca a la Tierra…</p>
      <div className="js-tell js-s3 invisible absolute bottom-[12cqh] left-[5cqw] w-[40cqw]">
        <RetroPanel color={SURFER} title="Silver Surfer" code="Mensaje">
          <p className="font-body text-[1.02cqw] leading-snug text-white/90">Una figura plateada sobre una tabla llega desde el espacio y anuncia que la Tierra ha sido <b className="text-white">seleccionada por Galactus</b>.</p>
          <Source kind="film" className="mt-[0.6cqh]" />
        </RetroPanel>
      </div>
      <p className="js-s2 invisible absolute right-[4cqw] top-[7cqh] font-mono text-[0.55cqw] uppercase tracking-[0.15em] text-white/45">Figura: representación original de la presentación</p>
      <p className="js-chosen invisible absolute inset-x-0 top-[68cqh] text-center font-display text-[4.4cqw] uppercase leading-none text-white" style={{ textShadow: `0 0 2.4cqw ${GALACTUS}` }}>
        La Tierra ha sido elegida.
      </p>
    </div>
  )
}

/* ───────────── Escena 12 · Silver Surfer ───────────── */

export const SURFER_STEPS = 4

function BoardRide() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const ptr = useRef<[number, number]>([0.5, 0.6])
  const board = useRef({ x: 0.5, tilt: 0 })
  const starsRef = useRef<{ x: number; y: number; z: number }[]>([])
  const glow = useMemo(() => makeGlow('221,232,246', 128, 1), [])
  useCanvasLoop(canvasRef, (g, w, h, dt, time) => {
    g.fillStyle = '#02030a'
    g.fillRect(0, 0, w, h)
    const stars = starsRef.current
    if (!stars.length) for (let i = 0; i < 260; i++) stars.push({ x: Math.random() * 2 - 1, y: Math.random() * 2 - 1, z: Math.random() })
    const speed = 0.15 + (1 - ptr.current[1]) * 0.9
    const b = board.current
    const prev = b.x
    b.x += (ptr.current[0] - b.x) * Math.min(1, dt * 2.5)
    b.tilt += ((b.x - prev) * 40 - b.tilt) * Math.min(1, dt * 5)
    const cx = w / 2 + (0.5 - b.x) * w * 0.3
    const cy = h * 0.45
    g.fillStyle = '#ffffff'
    for (const s of stars) {
      s.z -= dt * speed
      if (s.z <= 0.02) {
        s.z = 1
        s.x = Math.random() * 2 - 1
        s.y = Math.random() * 2 - 1
      }
      const k = 1 / s.z
      const x = cx + s.x * w * 0.2 * k
      const y = cy + s.y * h * 0.2 * k
      if (x < 0 || x > w || y < 0 || y > h) continue
      const r = Math.min(3, 0.4 + (1 - s.z) * 2.4)
      g.globalAlpha = Math.min(1, (1 - s.z) * 1.4)
      g.fillRect(x, y, r, r * (1 + speed * 4 * (1 - s.z)))
    }
    g.globalAlpha = 1
    // planeta lejano
    const px = cx + Math.sin(time * 0.1) * w * 0.25
    g.fillStyle = '#2a2a5a'
    g.beginPath()
    g.arc(px, cy - h * 0.1, h * 0.05, 0, Math.PI * 2)
    g.fill()
    // tabla
    const bx = b.x * w
    const by = h * 0.78
    g.save()
    g.translate(bx, by)
    g.rotate(b.tilt * 0.15)
    g.globalCompositeOperation = 'lighter'
    g.globalAlpha = 0.5
    g.drawImage(glow, -w * 0.12, -h * 0.1, w * 0.24, h * 0.2)
    g.globalCompositeOperation = 'source-over'
    g.globalAlpha = 1
    const grad = g.createLinearGradient(0, -12, 0, 12)
    grad.addColorStop(0, '#ffffff')
    grad.addColorStop(1, '#7A8AA0')
    g.fillStyle = grad
    g.beginPath()
    g.ellipse(0, 0, w * 0.08, h * 0.018, 0, 0, Math.PI * 2)
    g.fill()
    g.restore()
    // estela
    g.globalCompositeOperation = 'lighter'
    for (let i = 0; i < 18; i++) {
      g.globalAlpha = (1 - i / 18) * 0.25
      g.drawImage(glow, bx - 20 - (prev - b.x) * w * i * 0.3, by + 4 + i * 6 * speed, 40, 18)
    }
    g.globalAlpha = 1
    g.globalCompositeOperation = 'source-over'
  })
  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 h-full w-full cursor-crosshair"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        ptr.current = [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]
      }}
    />
  )
}

export function SilverSurfer({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL16.surfer, mode: 'cosmic', intensity: 0.3 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Head16 kicker="Escena 12 · Heraldo de Galactus" title="Silver Surfer" color={SURFER} />
      <div className="js-s0 invisible absolute left-[5cqw] top-[22cqh] w-[38cqw]">
        <div className="flex items-center gap-[1cqw]">
          <Face16 p={CAST16.shalla} className="h-[16cqh] w-[9cqw]" />
          <div>
            <p className="font-display text-[2cqw] uppercase leading-none text-white">Shalla-Bal</p>
            <p className="mt-[0.4cqh] font-body text-[0.95cqw] text-white/75">La Silver Surfer de esta película.</p>
          </div>
        </div>
        <ul className="mt-[1.4cqh] space-y-[0.7cqh] font-body text-[1cqw] leading-snug text-white/88">
          <li>· Es la <b className="text-white">heraldo de Galactus</b>.</li>
          <li>· Viaja por el espacio sobre su tabla plateada.</li>
          <li>· Posee capacidades asociadas al poder cósmico.</li>
          <li>· Anuncia la llegada de Galactus.</li>
          <li>· Su papel está vinculado a la supervivencia de su mundo natal.</li>
        </ul>
        <Source kind="film" className="mt-[0.8cqh]" />
      </div>
      <div className="js-s1 invisible absolute bottom-[12cqh] right-[4cqw] top-[22cqh] w-[48cqw]">
        <div className="absolute inset-0 overflow-hidden rounded-[1cqw] border-2 border-[#DDE8F6]/40">
          <BoardRide />
        </div>
        <p className="pointer-events-none absolute left-[1cqw] top-[1cqh] font-mono text-[0.55cqw] uppercase tracking-[0.2em] text-[#DDE8F6]">Mueve el puntero: izquierda/derecha para virar · arriba para acelerar</p>
        <p className="pointer-events-none absolute right-[1cqw] top-[1cqh] font-mono text-[0.55cqw] uppercase tracking-[0.15em] text-[#7FC8FF]">Navegación · simulación</p>
      </div>
      <div className="js-s2 invisible absolute bottom-[12cqh] left-[5cqw] w-[38cqw]">
        <Caveat color={SURFER}>No es Norrin Radd, el Silver Surfer de los cómics y de la película de 2007. Son versiones distintas: no damos por hecho que compartan la misma historia.</Caveat>
      </div>
      <p className="js-s3 invisible absolute bottom-[6cqh] left-[5cqw] font-mono text-[0.62cqw] uppercase tracking-[0.2em] text-[#BFE4F0]">Su historia completa… la descubrirá Johnny más adelante.</p>
    </div>
  )
}

/* ───────────── Escena 13 · Galactus ───────────── */

export const GALACTUS_STEPS = 6

export function Galactus({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    const d = reduced ? 0.3 : 2.2
    if (reached(0)) {
      deferAtmosphere({ palette: PAL16.galactus, mode: 'cosmic', intensity: 0.2 })
      tl.fromTo(q('.js-g-struct'), { autoAlpha: 0 }, { autoAlpha: 1, duration: d }, 0.3)
    }
    if (reached(1)) tl.add(() => sfx16('galactus'), 0).fromTo(q('.js-g-sil'), { autoAlpha: 0 }, { autoAlpha: 1, duration: d }, 0).fromTo(q('.js-col'), { scale: 1.25, y: () => (root.current?.clientHeight ?? 900) * 0.12 }, { scale: 1, y: 0, duration: reduced ? 0.3 : 4, ease: 'power2.out' }, 0)
    if (reached(2)) tl.fromTo(q('.js-g-armor'), { autoAlpha: 0 }, { autoAlpha: 1, duration: d }, 0)
    if (reached(3)) tl.fromTo(q('.js-g-helm'), { autoAlpha: 0 }, { autoAlpha: 1, duration: d * 0.8 }, 0).fromTo(q('.js-g-eyes'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6, repeat: reduced ? 0 : 2, yoyo: true }, d * 0.6).set(q('.js-g-eyes'), { autoAlpha: 1 }).fromTo(q('.js-name'), { autoAlpha: 0, letterSpacing: '1em' }, { autoAlpha: 1, letterSpacing: '0.4em', duration: 2 }, d * 0.6)
    if (reached(4)) tl.to(q('.js-col'), { x: () => -(root.current?.clientWidth ?? 1600) * 0.2, duration: reduced ? 0.3 : 1.4 }, 0)
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden bg-[#020106]">
      <Stars n={70} seed={5} />
      <div className="js-col absolute inset-x-0 bottom-0 top-[4cqh] flex justify-center">
        <Official src={MEDIA16.galactus} alt="Galactus" className="h-full object-contain">
          <Colossus className="h-full" />
        </Official>
      </div>
      <p className="js-name invisible absolute inset-x-0 bottom-[11cqh] text-center font-display text-[4cqw] uppercase leading-none text-white" style={{ textShadow: `0 0 2cqw ${GALACTUS}` }}>
        Galactus
      </p>
      <p className="js-s0 invisible absolute left-[4cqw] top-[6cqh] font-mono text-[0.7cqw] uppercase tracking-[0.3em] text-[#C8B4FF]">Una estructura de enormes dimensiones…</p>
      <p className="js-s1 invisible absolute right-[4cqw] top-[6cqh] font-mono text-[0.55cqw] uppercase tracking-[0.15em] text-white/45">Representación original de la presentación · no es el diseño de la película</p>
      <div className="js-s4 invisible absolute right-[4cqw] top-[16cqh] w-[40cqw] space-y-[1cqh]">
        {[
          ['Entidad cósmica', 'No es un ser humano ni un conquistador: es una fuerza del cosmos.'],
          ['Consume mundos', 'Devora planetas para satisfacer su hambre.'],
          ['Amenaza planetaria', 'Su llegada pone en peligro a un planeta entero.'],
          ['Su heraldo', 'Silver Surfer anuncia su llegada a los mundos elegidos.'],
        ].map(([t, d]) => (
          <div key={t} className="border-l-[0.22cqw] pl-[0.9cqw]" style={{ borderColor: GALACTUS }}>
            <p className="font-hud text-[1cqw] font-bold uppercase tracking-[0.06em] text-white">{t}</p>
            <p className="font-body text-[0.92cqw] leading-snug text-white/78">{d}</p>
          </div>
        ))}
        <Source kind="film" />
      </div>
      <div className="js-s5 invisible absolute bottom-[18cqh] right-[4cqw] w-[40cqw] space-y-[0.8cqh]">
        <div className="grid grid-cols-2 gap-[0.8cqw]">
          <RetroPanel title="Thanos" code="Capítulos 03–06" color="#C8A04A">
            <p className="font-body text-[0.86cqw] leading-snug text-white/85">Buscaba las Gemas del Infinito para imponer su plan sobre el universo.</p>
          </RetroPanel>
          <RetroPanel title="Galactus" code="Capítulo 16" color={GALACTUS}>
            <p className="font-body text-[0.86cqw] leading-snug text-white/85">No quiere gobernar: tiene hambre. Consume mundos para sobrevivir.</p>
          </RetroPanel>
        </div>
        <Caveat color={GALACTUS}>No inventamos su origen: la película no lo explica por completo.</Caveat>
      </div>
    </div>
  )
}

/* ───────────── Escena 14 · La escala de Galactus ───────────── */

export const SCALE_STEPS = 2

const VIEW_H = [5, 22, 70, 240, 9000]
const FOCUS_X = [0.6, 4, 18, 70, 2600]

export function GalactusScale({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const svgRef = useRef<SVGSVGElement>(null)
  const [lvl, setLvl] = useState(0)
  const cam = useRef({ h: VIEW_H[0], x: FOCUS_X[0] })
  const { scaleSeen } = useStore(c16)
  useBeats(root, step, ({ reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL16.galactus, mode: 'cosmic', intensity: 0.2 })
  })
  useEffect(() => {
    const apply = () => {
      const { h, x } = cam.current
      const w = h * (16 / 9)
      svgRef.current?.setAttribute('viewBox', `${x - w * 0.45} ${-h * 0.74} ${w} ${h}`)
    }
    apply()
    const i = Math.floor(lvl)
    const f = lvl - i
    const lerpLog = (a: number[]) => (i >= a.length - 1 ? a[a.length - 1] : Math.exp(Math.log(a[i]) * (1 - f) + Math.log(a[i + 1]) * f))
    const tw = gsap.to(cam.current, { h: lerpLog(VIEW_H), x: lerpLog(FOCUS_X), duration: prefersReducedMotion() ? 0.2 : 1.6, ease: 'power2.inOut', onUpdate: apply })
    return () => {
      tw.kill()
    }
  }, [lvl])
  const go = (v: number) => {
    setLvl(v)
    const s = SCALES[Math.round(v)]
    if (s) addTo16('scaleSeen', s.id)
  }
  const cur = SCALES[Math.round(lvl)]
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden bg-[#03020a]">
      <svg ref={svgRef} className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden>
        <circle cx="2600" cy="-4200" r="4200" fill="#1A3A5A" stroke="#7EC8E8" strokeWidth="20" />
        <rect x="-20000" y="0" width="40000" height="20000" fill="#0a0814" />
        <line x1="-20000" y1="0" x2="20000" y2="0" stroke="#7EC8E8" strokeOpacity="0.4" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
        {/* persona */}
        <g transform="translate(0 -1.8) scale(0.0095)">
          <circle cx="50" cy="30" r="12" fill={CREAM} />
          <path d="M38 46 L62 46 L60 112 L40 112 Z M44 112 L40 180 L48 180 L50 120 L52 180 L60 180 L56 112 Z" fill={CREAM} />
        </g>
        {/* edificio */}
        <rect x="4" y="-14" width="4" height="14" fill="#E9E1CB" opacity="0.85" />
        {Array.from({ length: 12 }, (_, r) => [0, 1, 2].map((c) => <rect key={`${r}-${c}`} x={4.6 + c * 1.15} y={-13.2 + r * 1.1} width="0.45" height="0.5" fill="#2A3550" opacity="0.7" />))}
        <ellipse cx="6" cy="-14" rx="3" ry="0.6" fill={SKY} />
        {/* nave */}
        <g transform="translate(8 -34) scale(0.2)">
          <path d="M8 34 Q30 14 70 16 Q104 18 116 32 Q104 44 70 46 Q30 48 8 34 Z" fill="#E6ECF2" />
        </g>
        {/* gigante (silueta abstracta) */}
        <g transform="translate(40 -200) scale(0.334)" opacity="0.95">
          <path d="M200 70 C 232 70 250 96 250 130 L252 160 L330 196 L356 330 L326 470 L290 470 L300 330 L280 250 L276 600 L124 600 L120 250 L100 330 L110 470 L74 470 L44 330 L70 196 L148 160 L150 130 C 150 96 168 70 200 70 Z" fill="#2a1a4a" stroke={GALACTUS} strokeWidth="4" />
        </g>
      </svg>
      <Head16 kicker="Escena 14 · Representación ilustrativa" title="La escala de Galactus" color={GALACTUS} />
      <div className="js-s0 invisible absolute bottom-[12cqh] left-[5cqw] right-[5cqw]">
        <div className="flex items-end justify-between gap-[1cqw]">
          <div>
            <p className="font-display text-[2.4cqw] uppercase leading-none text-white">{cur?.name}</p>
            <p className="mt-[0.4cqh] font-body text-[1cqw] text-white/75">{cur?.d}</p>
          </div>
          <div className="flex gap-[0.4cqw]">
            {SCALES.map((s, i) => (
              <button key={s.id} type="button" onClick={(e) => (go(i), audio.sfx('select'), e.currentTarget.blur())} className="rounded-full border px-[0.9cqw] py-[0.5cqh] font-hud text-[0.75cqw] font-bold uppercase tracking-[0.12em] text-white" style={{ borderColor: Math.round(lvl) === i ? GALACTUS : 'rgb(255 255 255 / 0.25)', background: Math.round(lvl) === i ? 'rgb(122 74 200 / 0.3)' : 'rgb(0 0 0 / 0.5)' }}>
                {scaleSeen.includes(s.id) ? '✓ ' : ''}
                {s.name}
              </button>
            ))}
          </div>
        </div>
        <input type="range" min={0} max={4} step={0.01} value={lvl} onChange={(e) => go(Number(e.target.value))} onKeyDown={(e) => e.key === ' ' && e.preventDefault()} className="mt-[1.4cqh] w-full accent-[#7A4AC8]" aria-label="Escala de la cámara" />
        <p className="mt-[0.4cqh] font-mono text-[0.55cqw] uppercase tracking-[0.15em] text-white/50">Arrastra para cambiar la escala de la cámara</p>
      </div>
      <div className="js-s1 invisible absolute left-[5cqw] top-[20cqh] w-[34cqw]">
        <Caveat color={GALACTUS}>Representación ilustrativa: no usamos medidas ni alturas oficiales. Solo sirve para sentir la diferencia de escala.</Caveat>
      </div>
    </div>
  )
}

/* ───────────── Escena 15 · El viaje espacial ───────────── */

export const JOURNEY_STEPS = 3

const WAY: [number, number][] = [
  [8, 78],
  [26, 58],
  [46, 50],
  [66, 34],
  [84, 22],
]

export function SpaceJourney({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [leg, setLeg] = useState(0)
  const { legsSeen } = useStore(c16)
  useBeats(root, step, ({ reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL16.space, mode: 'cosmic', intensity: 0.25 })
  })
  const go = (i: number) => {
    setLeg(i)
    addTo16('legsSeen', LEGS[i].id)
    if (i >= 3) sfx16('galactus')
    else audio.sfx('scan')
  }
  const L = LEGS[leg]
  const path = `M${WAY.map((p) => p.join(' ')).join(' L')}`
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden bg-[#03050c]">
      <Head16 kicker="Escena 15 · Rumbo a Galactus" title="El viaje espacial" color={SKY} />
      <div className="js-s0 invisible absolute bottom-[12cqh] left-[4cqw] top-[22cqh] w-[58cqw] overflow-hidden rounded-[1.2cqw] border-2 border-[#F2E6C8]/40 bg-[#050a14]">
        <Stars n={80} seed={7} />
        <div className="absolute right-[3%] top-[4%] h-[44%] w-[22%] opacity-80" style={{ filter: `drop-shadow(0 0 1cqw ${GALACTUS})` }}>
          <Colossus className="h-full w-full" />
        </div>
        <div className="absolute bottom-[6%] left-[2%] size-[12%] rounded-full" style={{ background: 'radial-gradient(circle at 35% 30%, #9FE0FF, #1A5A8A 55%, #041426)' }} />
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
          <path d={path} fill="none" stroke={CREAM} strokeOpacity="0.35" strokeWidth="0.4" strokeDasharray="1.5 1.2" />
          {WAY.map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={i === leg ? 1.6 : 1} fill={i <= leg ? ORANGE : '#3a4a5a'} />
          ))}
        </svg>
        <RetroShip className="absolute h-[9%] -translate-x-1/2 -translate-y-1/2 transition-[left,top] duration-[1400ms] ease-in-out" style={{ left: `${WAY[leg][0]}%`, top: `${WAY[leg][1]}%` }} />
        <div className="absolute bottom-[3%] left-[16%] right-[3%] flex flex-wrap gap-[0.3cqw]">
          {LEGS.map((x, i) => (
            <button key={x.id} type="button" onClick={(e) => (go(i), e.currentTarget.blur())} className="rounded-full border bg-black/60 px-[0.7cqw] py-[0.35cqh] font-hud text-[0.68cqw] font-bold uppercase tracking-[0.1em] text-white" style={{ borderColor: leg === i ? ORANGE : 'rgb(255 255 255 / 0.25)' }}>
              {legsSeen.includes(x.id) ? '✓ ' : ''}
              {i + 1} · {x.name}
            </button>
          ))}
        </div>
      </div>
      <div className="js-s0 invisible absolute right-[4cqw] top-[22cqh] w-[30cqw]">
        <RetroPanel title="Consola de navegación" code="Instrumentos analógicos" color={ORANGE}>
          <div className="grid grid-cols-3 gap-[0.6cqw]">
            <Dial value={0.2 + leg * 0.15} label="Distancia" color={SKY} />
            <Dial value={L.danger} label="Peligro" color={L.danger > 0.7 ? '#FF5A4A' : ORANGE} />
            <Dial value={0.3 + L.danger * 0.6} label="Señal" color={SURFER} />
          </div>
          <p className="mt-[1cqh] font-display text-[1.5cqw] uppercase leading-none text-white">{L.name}</p>
          <p className="mt-[0.4cqh] min-h-[4cqh] font-body text-[0.95cqw] leading-snug text-white/85">{L.d}</p>
          <p className="font-mono text-[0.5cqw] uppercase tracking-[0.12em] text-[#7FC8FF]">Valores de los instrumentos: ilustrativos</p>
        </RetroPanel>
      </div>
      <div className="js-s1 invisible absolute bottom-[12cqh] right-[4cqw] w-[30cqw]">
        <RetroPanel color={SKY}>
          <p className="font-body text-[0.98cqw] leading-snug text-white/90">Los Cuatro Fantásticos viajan al espacio para encontrarse con Galactus e intentar salvar su planeta.</p>
          <Source kind="film" className="mt-[0.5cqh]" />
        </RetroPanel>
      </div>
      <p className="js-s2 invisible absolute bottom-[5cqh] left-[4cqw] font-mono text-[0.65cqw] uppercase tracking-[0.25em] text-[#FFD8A0]">Descubrimiento y peligro: cuanto más cerca, más pequeña parece la nave.</p>
    </div>
  )
}
