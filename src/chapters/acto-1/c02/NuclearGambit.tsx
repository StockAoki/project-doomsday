import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { MotionPathPlugin } from 'gsap/MotionPathPlugin'
import { useRef } from 'react'
import { EASE } from '../../../animations/presets'
import { audio } from '../../../engine/audio'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { deferAtmosphere, usePrevStep } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'

gsap.registerPlugin(MotionPathPlugin)

/* ═══════════════════════════════════════════════════════════════
   Escena 5 · El sacrificio de Tony Stark
   0  Lanzan un misil nuclear contra Manhattan
   1  Iron Man lo intercepta
   2  Lo desvía hacia el portal
   3  Al otro lado: la nave nodriza Chitauri; la armadura se apaga
   4  Natasha cierra el portal; Tony cae en el último segundo
   5  Hulk lo atrapa: Tony regresa
   6  Conexión con el futuro (sin revelar detalles)
   ═══════════════════════════════════════════════════════════════ */

const BEATS = [
  { kicker: 'Orden de lanzamiento', title: 'Un misil nuclear', text: 'Los superiores de Fury deciden destruir Manhattan para detener la invasión.' },
  { kicker: 'Intercepción', title: 'Iron Man lo alcanza', text: 'Tony vuela hacia el misil y lo sujeta con su armadura.' },
  { kicker: 'Sin billete de vuelta', title: 'Hacia el portal', text: 'Lo lleva hacia el portal, sabiendo que quizá no pueda regresar.' },
  { kicker: 'Al otro lado', title: 'En el espacio', text: 'El misil destruye la nave nodriza Chitauri. La armadura se queda sin energía.' },
  { kicker: 'Último segundo', title: 'Cierren el portal', text: 'Natasha usa el cetro de Loki para cerrarlo. Tony cae a través de él justo a tiempo.' },
  { kicker: 'Regreso', title: 'Tony vuelve', text: 'Hulk lo atrapa en el aire. Tony abre los ojos.' },
]

export const NUCLEAR_STEPS = BEATS.length + 1

const GOLD = '#E0A42B'
const RED = '#FF3B3B'
const PORTAL = { x: 800, y: 150 }

// Trayectorias (viewBox 1600×900)
const PATH_IN = 'M1720 380 C 1560 380, 1380 430, 1250 520'
const PATH_IMPACT = 'M1250 520 C 1120 610, 980 650, 860 700'
const PATH_IRON = 'M800 430 C 920 330, 1130 380, 1250 520'
const PATH_UP = 'M1250 520 C 1300 360, 1080 230, 800 150'
const PATH_FALL = 'M800 170 C 795 260, 780 360, 770 470'
const PATH_HULK = 'M640 760 C 650 600, 720 500, 770 470'
const PATH_LAND = 'M770 470 C 740 560, 720 640, 710 742'

// Silueta de la ciudad (determinista)
const SKYLINE = (() => {
  const out: { x: number; w: number; h: number; lit: number[] }[] = []
  let x = -20
  let seed = 7
  const rnd = () => ((seed = (seed * 9301 + 49297) % 233280), seed / 233280)
  while (x < 1640) {
    const w = 30 + rnd() * 50
    const h = 70 + rnd() * (Math.abs(x - 800) < 300 ? 260 : 170)
    if (x + w < 760 || x > 845) out.push({ x, w, h, lit: Array.from({ length: 5 }, () => rnd()) })
    x += w + 3
  }
  return out
})()

const STARS = Array.from({ length: 140 }, (_, i) => ({
  x: (i * 977) % 1600,
  y: (i * 613) % 900,
  r: ((i * 31) % 10) / 10 + 0.4,
}))

export function NuclearGambit({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const prevRef = usePrevStep()
  const beatIndex = Math.min(Math.max(step, 0), BEATS.length - 1)
  const beat = BEATS[beatIndex]
  const isFinal = step >= BEATS.length

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const reduced = prefersReducedMotion()
      const from = prevRef.current
      prevRef.current = step
      const reached = (n: number) => from < n && step >= n
      const tl = gsap.timeline({ defaults: { ease: EASE.cine }, delay: from < 0 ? 0.4 : 0 })
      const follow = (target: string, path: string, dur: number, ease = 'power1.inOut') => {
        const el = root.current?.querySelector<SVGPathElement>(path) ?? undefined
        return tl.to(q(target), {
          motionPath: { path: el ?? '', align: el, alignOrigin: [0.5, 0.5], autoRotate: true },
          duration: reduced ? Math.min(dur, 0.6) : dur,
          ease,
        })
      }

      if (!isFinal) gsap.fromTo(q('.js-beat > *'), { autoAlpha: 0, y: reduced ? 0 : 12 }, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.08, ease: EASE.cine, delay: from < 0 ? 0.6 : 0.2 })

      // 0 · Lanzamiento
      if (reached(0)) {
        deferAtmosphere({ intensity: 0.4 })
        tl.fromTo(q('.js-city'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.2 })
          .fromTo(q('.js-portal'), { autoAlpha: 0, scale: 0.3, transformOrigin: '50% 50%' }, { autoAlpha: 1, scale: 1, duration: 1.4 }, '<0.3')
          .fromTo(q('.js-traj-in, .js-traj-impact'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.2, ease: 'power2.inOut' })
          .add(() => audio.sfx('alarm'), '<')
          .fromTo(q('.js-impact'), { autoAlpha: 0, scale: 0.5, transformOrigin: '50% 50%' }, { autoAlpha: 1, scale: 1, duration: 0.6, ease: 'back.out(2)' })
          .fromTo(q('.js-counter'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6 }, '<')
          .set(q('.js-missile'), { autoAlpha: 1 })
        follow('.js-missile', '.js-path-in', 3.6, 'power1.in')
        const counter = { v: 180 }
        tl.to(counter, {
          v: 92,
          duration: reduced ? 0.6 : 3.6,
          ease: 'none',
          onUpdate: () => {
            const el = q('.js-count')[0]
            if (el) el.textContent = `0${Math.floor(counter.v / 60)}:${String(Math.floor(counter.v % 60)).padStart(2, '0')}`
          },
        }, '<')
        if (!reduced) gsap.to(q('.js-impact-ring'), { scale: 1.8, opacity: 0, transformOrigin: '50% 50%', duration: 1.4, repeat: -1, ease: 'power1.out' })
        gsap.to(q('.js-portal-swirl'), { strokeDashoffset: -200, duration: 6, repeat: -1, ease: 'none' })
      }

      // 1 · Intercepción
      if (reached(1)) {
        tl.set(q('.js-iron'), { autoAlpha: 1 })
          .fromTo(q('.js-traj-iron'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.4, ease: 'power2.inOut' })
          .add(() => audio.sfx('whoosh'), '<')
        follow('.js-iron', '.js-path-iron', 1.6, 'power2.in').add(() => {
          audio.sfx('impact')
        })
        tl.fromTo(q('.js-hit'), { autoAlpha: 0, scale: 0.3, transformOrigin: '50% 50%' }, { autoAlpha: 1, scale: 1.4, duration: 0.25 })
          .to(q('.js-hit'), { autoAlpha: 0, duration: 0.8 })
      }

      // 2 · Hacia el portal
      if (reached(2)) {
        tl.to(q('.js-missile, .js-iron, .js-traj-impact, .js-impact, .js-traj-iron'), { autoAlpha: 0, duration: 0.3 })
          .set(q('.js-pair'), { autoAlpha: 1 })
          .fromTo(q('.js-traj-up'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.4, ease: 'power2.inOut' }, '<')
          .add(() => {
            const el = q('.js-count')[0]
            if (el) el.textContent = 'Desviado'
            audio.sfx('whoosh')
          }, '<')
          .to(q('.js-counter'), { color: GOLD, duration: 0.4 }, '<')
        follow('.js-pair', '.js-path-up', 3.2, 'power2.in')
        tl.to(q('.js-pair'), { scale: 0.2, autoAlpha: 0, duration: 0.4 })
          .fromTo(q('.js-portal-flash'), { autoAlpha: 0 }, { autoAlpha: 0.85, duration: 0.15 }, '<')
          .to(q('.js-portal-flash'), { autoAlpha: 0, duration: 1 })
      }

      // 3 · El espacio
      if (reached(3)) {
        deferAtmosphere({ mode: 'cosmic', intensity: 0.3 })
        tl.to(q('.js-traj-up, .js-traj-in, .js-counter'), { autoAlpha: 0, duration: 0.4 }, 0)
          .fromTo(q('.js-space'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.2, ease: 'power2.inOut' }, 0)
          .fromTo(q('.js-ship'), { autoAlpha: 0, scale: 0.9, transformOrigin: '50% 50%' }, { autoAlpha: 1, scale: 1, duration: 1.6 }, 0.4)
          .fromTo(q('.js-streak'), { attr: { x2: 200 } }, { attr: { x2: 1080 }, duration: reduced ? 0.4 : 1.4, ease: 'power2.in' })
          .add(() => audio.sfx('impact'))
          .fromTo(q('.js-boom'), { autoAlpha: 0, scale: 0.1, transformOrigin: '50% 50%' }, { autoAlpha: 1, scale: 1, duration: 0.5, ease: 'power4.out' })
          .to(q('.js-streak'), { autoAlpha: 0, duration: 0.2 }, '<')
          .to(q('.js-ship'), { autoAlpha: 0, duration: 1.6 }, '<0.2')
          .to(q('.js-boom'), { autoAlpha: 0, scale: 1.6, duration: 2.2, ease: 'power2.out' }, '<0.4')
          .fromTo(q('.js-hud'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6 }, '<')
        const pw = { v: 12 }
        tl.to(pw, {
          v: 0,
          duration: reduced ? 0.5 : 2.4,
          ease: 'power1.in',
          onUpdate: () => {
            const el = q('.js-power')[0]
            if (el) el.textContent = `${Math.round(pw.v)}%`
          },
        })
          .to(q('.js-hud'), { color: RED, duration: 0.3 })
          .to(q('.js-drift'), { autoAlpha: 1, duration: 0.6 }, '<')
          .to(q('.js-drift'), { y: 40, rotation: 40, duration: 4, ease: 'none' }, '<')
      }

      // 4 · Cierre del portal
      if (reached(4)) {
        deferAtmosphere({ mode: 'doom', intensity: 0.5 })
        tl.to(q('.js-space'), { autoAlpha: 0, duration: 1.2, ease: 'power2.inOut' }, 0)
          .fromTo(q('.js-widow'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5 }, 0.6)
          .fromTo(q('.js-beam'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.6 }, '>')
          .add(() => audio.sfx('reveal'), '<')
          .to(q('.js-portal'), { scale: 0.45, duration: reduced ? 0.5 : 2.4, ease: 'power1.in', transformOrigin: '50% 50%' })
          .set(q('.js-fall'), { autoAlpha: 1 })
        follow('.js-fall', '.js-path-fall', 1.4, 'power2.in')
        tl.to(q('.js-portal'), { scale: 0, autoAlpha: 0, duration: 0.6, ease: 'power3.in', transformOrigin: '50% 50%' }, '-=1.1')
          .to(q('.js-beam'), { autoAlpha: 0, duration: 0.3 }, '<0.5')
          .add(() => audio.sfx('thunder'), '<')
      }

      // 5 · Hulk lo atrapa
      if (reached(5)) {
        tl.set(q('.js-hulk'), { autoAlpha: 1 })
        follow('.js-hulk', '.js-path-hulk', 0.9, 'power2.out')
        tl.add(() => audio.sfx('impact'))
          .set(q('.js-fall'), { autoAlpha: 0 })
          .set(q('.js-caught'), { autoAlpha: 1 })
        follow('.js-caught', '.js-path-land', 1.1, 'power2.in')
        tl.to(q('.js-hulk'), { autoAlpha: 0, duration: 0.01 }, '<')
          .fromTo(q('.js-dust'), { autoAlpha: 0.8, scale: 0.2, transformOrigin: '50% 50%' }, { autoAlpha: 0, scale: 1.6, duration: 1.2, ease: 'power2.out' })
          .fromTo(q('.js-ecg'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6 }, '+=0.2')
          .fromTo(q('.js-ecg-line'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: reduced ? 0.4 : 2.4, ease: 'none' })
          .add(() => audio.sfx('correct'), '-=0.9')
      }

      // 6 · Recuerda este momento
      if (reached(6)) {
        deferAtmosphere({ intensity: 0.12 })
        tl.to(q('.js-city, .js-ecg'), { autoAlpha: 0.08, duration: 1.4 }, 0)
          .set(q('.js-final'), { autoAlpha: 1 })
          .fromTo(q('.js-final-1 .js-word'), { yPercent: 110 }, { yPercent: 0, duration: 1, stagger: 0.06 }, 0.8)
          .fromTo(q('.js-final-2'), { autoAlpha: 0, letterSpacing: '1em' }, { autoAlpha: 1, letterSpacing: '0.45em', duration: 1.6 }, '+=0.8')
          .fromTo(q('.js-final-3'), { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 1 }, '+=0.6')
      }

      if (from < 0 && step > 0) tl.progress(1)
    },
    { scope: root, dependencies: [step] },
  )

  const traj = { fill: 'none', pathLength: 1, strokeDasharray: '1', strokeDashoffset: 1 } as const

  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      {/* ── Ciudad ── */}
      <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="js-city invisible absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <linearGradient id="c02-sky" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#05060C" />
            <stop offset="0.7" stopColor="#0E1322" />
            <stop offset="1" stopColor="#1A1410" />
          </linearGradient>
          <radialGradient id="c02-portal">
            <stop offset="0" stopColor="#000" />
            <stop offset="0.7" stopColor="#060A1C" />
            <stop offset="0.92" stopColor="#3D7BFF" stopOpacity="0.7" />
            <stop offset="1" stopColor="#BFE6FF" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="1600" height="900" fill="url(#c02-sky)" opacity="0.85" />

        {/* Portal */}
        <g className="js-portal">
          <ellipse cx={PORTAL.x} cy={PORTAL.y} rx="230" ry="80" fill="#3D7BFF" opacity="0.15" style={{ filter: 'blur(18px)' }} />
          <ellipse cx={PORTAL.x} cy={PORTAL.y} rx="180" ry="62" fill="url(#c02-portal)" />
          {[0, 1, 2].map((i) => (
            <ellipse
              key={i}
              className="js-portal-swirl"
              cx={PORTAL.x}
              cy={PORTAL.y}
              rx={170 - i * 34}
              ry={58 - i * 12}
              fill="none"
              stroke="#BFE6FF"
              strokeOpacity={0.55 - i * 0.12}
              strokeWidth={2 - i * 0.4}
              strokeDasharray="60 40 20 40"
            />
          ))}
          {STARS.slice(0, 14).map((st, i) => (
            <circle key={i} cx={PORTAL.x - 110 + ((i * 37) % 220)} cy={PORTAL.y - 30 + ((i * 23) % 60)} r={st.r} fill="#fff" opacity="0.7" />
          ))}
        </g>
        <ellipse className="js-portal-flash invisible" cx={PORTAL.x} cy={PORTAL.y} rx="240" ry="100" fill="#E8F6FF" opacity="0.85" style={{ filter: 'blur(30px)' }} />

        {/* Rascacielos */}
        {SKYLINE.map((b, i) => (
          <g key={i}>
            <rect x={b.x} y={900 - b.h} width={b.w} height={b.h} fill="#070A10" stroke="#1C2638" strokeWidth="1" />
            {b.lit.map((l, k) =>
              l > 0.55 ? <rect key={k} x={b.x + 6 + (k % 2) * (b.w / 2 - 4)} y={900 - b.h + 14 + k * 22} width="5" height="3" fill="#E9C27A" opacity={0.25 + l * 0.4} /> : null,
            )}
          </g>
        ))}
        {/* Torre Stark */}
        <path d="M772 900 L774 470 L760 440 L788 402 L814 402 L842 438 L828 470 L830 900 Z" fill="#0B1220" stroke="#8FB8FF" strokeWidth="1.5" />
        <rect x="792" y="410" width="18" height="40" fill="#BFE6FF" opacity="0.65" style={{ filter: 'blur(3px)' }} />
        <text x="850" y="460" className="font-hud" fontSize="16" fontWeight="700" letterSpacing="5" fill="#8FB8FF">
          TORRE STARK
        </text>

        {/* Trayectorias */}
        <path className="js-path-in" d={PATH_IN} fill="none" stroke="none" />
        <path className="js-path-iron" d={PATH_IRON} fill="none" stroke="none" />
        <path className="js-path-up" d={PATH_UP} fill="none" stroke="none" />
        <path className="js-path-fall" d={PATH_FALL} fill="none" stroke="none" />
        <path className="js-path-hulk" d={PATH_HULK} fill="none" stroke="none" />
        <path className="js-path-land" d={PATH_LAND} fill="none" stroke="none" />
        <path className="js-traj-in" d={PATH_IN} {...traj} stroke={RED} strokeOpacity="0.7" strokeWidth="2" />
        <path className="js-traj-impact" d={PATH_IMPACT} {...traj} stroke={RED} strokeOpacity="0.7" strokeWidth="2" />
        <path className="js-traj-iron" d={PATH_IRON} {...traj} stroke={GOLD} strokeOpacity="0.6" strokeWidth="1.6" />
        <path className="js-traj-up" d={PATH_UP} {...traj} stroke={GOLD} strokeWidth="2.6" style={{ filter: `drop-shadow(0 0 6px ${GOLD})` }} />

        {/* Punto de impacto */}
        <g className="js-impact invisible" transform="translate(860 700)">
          <circle className="js-impact-ring" r="26" fill="none" stroke={RED} strokeWidth="2" />
          <circle r="26" fill="none" stroke={RED} strokeWidth="1.5" strokeDasharray="4 6" />
          <path d="M-36 0 L-14 0 M14 0 L36 0 M0 -36 L0 -14 M0 14 L0 36" stroke={RED} strokeWidth="2" />
        </g>

        {/* Natasha y el haz del cetro */}
        <g className="js-widow invisible">
          <circle cx="801" cy="396" r="6" fill="#FF5A5F" style={{ filter: 'drop-shadow(0 0 6px #FF5A5F)' }} />
          <line className="js-beam" x1="801" y1="390" x2={PORTAL.x} y2={PORTAL.y + 40} pathLength={1} strokeDasharray="1" strokeDashoffset="1" stroke="#4FB8FF" strokeWidth="3" style={{ filter: 'drop-shadow(0 0 8px #4FB8FF)' }} />
        </g>

        {/* Móviles */}
        <g className="js-missile invisible">
          <path d="M-22 -4 L14 -4 L24 0 L14 4 L-22 4 L-28 -9 L-24 0 L-28 9 Z" fill="#D8DEE6" />
          <circle cx="-30" cy="0" r="7" fill="#FF8A3D" opacity="0.9" style={{ filter: 'blur(3px)' }} />
        </g>
        <g className="js-iron invisible">
          <circle r="7" fill={GOLD} style={{ filter: `drop-shadow(0 0 8px ${GOLD})` }} />
          <line x1="-30" y1="0" x2="-8" y2="0" stroke={GOLD} strokeOpacity="0.6" strokeWidth="3" />
        </g>
        <circle className="js-hit invisible" cx="1250" cy="520" r="40" fill="#FFF4D0" style={{ filter: 'blur(10px)' }} />
        <g className="js-pair invisible">
          <path d="M-22 -4 L14 -4 L24 0 L14 4 L-22 4 L-28 -9 L-24 0 L-28 9 Z" fill="#D8DEE6" />
          <circle cx="-6" cy="10" r="7" fill={GOLD} style={{ filter: `drop-shadow(0 0 8px ${GOLD})` }} />
          <line x1="-60" y1="0" x2="-30" y2="0" stroke={GOLD} strokeWidth="4" strokeOpacity="0.7" />
        </g>
        <g className="js-fall invisible">
          <circle r="7" fill="#8A6A2B" stroke={GOLD} strokeWidth="1.5" />
        </g>
        <g className="js-hulk invisible">
          <circle r="11" fill="#7CFF4F" style={{ filter: 'drop-shadow(0 0 8px #7CFF4F)' }} />
        </g>
        <g className="js-caught invisible">
          <circle r="11" fill="#7CFF4F" style={{ filter: 'drop-shadow(0 0 8px #7CFF4F)' }} />
          <circle cx="10" cy="-6" r="6" fill="#8A6A2B" stroke={GOLD} strokeWidth="1.5" />
        </g>
        <ellipse className="js-dust invisible" cx="710" cy="760" rx="90" ry="20" fill="#C4CDC7" opacity="0.4" style={{ filter: 'blur(8px)' }} />
      </svg>

      {/* Cuenta atrás */}
      <div className="js-counter invisible absolute right-[5cqw] top-[10cqh] text-right" style={{ color: RED }}>
        <p className="font-hud text-[0.8cqw] font-bold uppercase tracking-[0.45em] opacity-70">Impacto estimado</p>
        <p className="js-count font-display text-[3.4cqw] leading-none">03:00</p>
      </div>

      {/* Monitor cardíaco */}
      <div className="js-ecg invisible absolute bottom-[8cqh] right-[5cqw] w-[22cqw]">
        <p className="font-hud text-[0.8cqw] font-bold uppercase tracking-[0.45em] text-[#7CFF4F]">Constantes vitales · Stark</p>
        <svg viewBox="0 0 300 60" className="mt-[0.8cqh] h-[6cqh] w-full" aria-hidden>
          <path
            className="js-ecg-line"
            d="M0 30 L120 30 L130 30 L140 30 L150 30 L160 30 L170 30 L180 30 L190 12 L198 50 L206 22 L214 30 L240 30 L250 18 L258 44 L266 30 L300 30"
            fill="none"
            stroke="#7CFF4F"
            strokeWidth="2"
            pathLength={1}
            strokeDasharray="1"
            strokeDashoffset="1"
            style={{ filter: 'drop-shadow(0 0 4px #7CFF4F)' }}
          />
        </svg>
      </div>

      {/* ── Espacio (al otro lado del portal) ── */}
      <div className="js-space invisible absolute inset-0 bg-[#010207]">
        <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
          {STARS.map((st, i) => (
            <circle key={i} cx={st.x} cy={st.y} r={st.r} fill="#fff" opacity={0.3 + (i % 5) * 0.12} />
          ))}
          <g className="js-ship">
            <path d="M980 420 C 1080 330, 1300 330, 1420 410 L1460 450 L1420 490 C 1300 570, 1080 570, 980 480 L940 450 Z" fill="#0D1316" stroke="#5E7A80" strokeWidth="2" />
            <path d="M1040 450 L1400 450 M1080 410 L1360 410 M1080 490 L1360 490" stroke="#5E7A80" strokeOpacity="0.5" />
            <circle cx="1200" cy="450" r="18" fill="#FF8A3D" opacity="0.7" style={{ filter: 'blur(4px)' }} />
            <text x="1200" y="600" textAnchor="middle" className="font-hud" fontSize="16" fontWeight="700" letterSpacing="6" fill="#5E7A80">
              NAVE NODRIZA CHITAURI
            </text>
          </g>
          <line className="js-streak" x1="140" y1="440" x2="200" y2="440" stroke="#FFF4D0" strokeWidth="3" style={{ filter: 'drop-shadow(0 0 8px #FFD08A)' }} />
          <g className="js-boom invisible">
            <circle cx="1180" cy="450" r="260" fill="#FF8A3D" opacity="0.5" style={{ filter: 'blur(40px)' }} />
            <circle cx="1180" cy="450" r="120" fill="#FFF4D0" opacity="0.9" style={{ filter: 'blur(20px)' }} />
          </g>
          <g className="js-drift invisible" transform="translate(520 360)">
            <circle r="7" fill="#8A6A2B" stroke={GOLD} strokeWidth="1.5" />
          </g>
        </svg>
        <div className="js-hud invisible absolute left-1/2 top-[14cqh] -translate-x-1/2 text-center text-[#8FE3FF]">
          <p className="font-hud text-[0.85cqw] font-bold uppercase tracking-[0.5em] opacity-70">Armadura · Energía</p>
          <p className="js-power font-display text-[4cqw] leading-none">12%</p>
        </div>
      </div>

      {/* ── Texto ── */}
      {!isFinal && (
        <div key={beatIndex} className="js-beat absolute left-[6cqw] top-[12cqh] w-[34cqw]">
          <p className="font-hud text-[0.95cqw] font-bold uppercase tracking-[0.45em] text-[var(--act-glow)]">
            {String(beatIndex + 1).padStart(2, '0')} · {beat.kicker}
          </p>
          <h2 className="mt-[1.2cqh] font-display text-[4cqw] uppercase leading-[0.95] text-white">{beat.title}</h2>
          <p className="mt-[2cqh] font-body text-[1.6cqw] font-light leading-snug text-white/85">{beat.text}</p>
        </div>
      )}

      {/* ── Conexión con el futuro ── */}
      <div className="js-final invisible absolute inset-0 grid place-items-center text-center">
        <div className="max-w-[60cqw]">
          <p className="js-final-1 font-display text-[3.8cqw] uppercase leading-[1.05] text-white">
            {'Tony estaba dispuesto a dar su vida por los demás.'.split(' ').map((w, i) => (
              <span key={i} className="inline-block overflow-hidden align-bottom">
                <span className="js-word inline-block">{w}&nbsp;</span>
              </span>
            ))}
          </p>
          <p className="js-final-2 mt-[4cqh] font-hud text-[1.2cqw] font-bold uppercase tracking-[0.45em]" style={{ color: GOLD }}>
            Recuerda este momento
          </p>
          <p className="js-final-3 mt-[1.6cqh] font-body text-[1.5cqw] font-light italic text-white/60">No será la última vez que tenga que elegir.</p>
        </div>
      </div>
    </div>
  )
}
