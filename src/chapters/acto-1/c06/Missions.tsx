import { useEffect, useRef } from 'react'
import { setAtmosphere } from '../../../engine/atmosphere'
import { audio } from '../../../engine/audio'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { HEIST, markLokiBranch } from './story'
import { HeistCounter, Narration } from './kit06'
import { useSteps } from './useSteps'

/* ═══════════════════════════════════════════════════════════════
   Escenas 9–13 del Capítulo 06: las misiones del atraco temporal.
   El contador de gemas es acumulativo entre escenas (HEIST).
   ═══════════════════════════════════════════════════════════════ */

/* ───────────── Escena 9 · Nueva York, 2012 ───────────── */

export const NY_STEPS = 6

export function NewYork2012({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const gems = step >= 2 ? HEIST.ny : step >= 1 ? ['mente' as const] : HEIST.plan
  const fresh = step === 1 ? 'mente' : step === 2 ? 'tiempo' : null
  useSteps(root, step, ({ tl, q, reached, reduced, instant }) => {
    if (reached(0)) tl.fromTo(q('.js-city'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.6 })
    if (reached(2)) tl.fromTo(q('.js-ancient'), { autoAlpha: 0, scale: 0.8 }, { autoAlpha: 1, scale: 1, duration: 1.2 }).fromTo(q('.js-a-branch'), { strokeDashoffset: 200 }, { strokeDashoffset: 0, duration: 1.4 }, '<0.6')
    if (reached(3)) tl.to(q('.js-ancient'), { autoAlpha: 0, duration: 0.6 }).fromTo(q('.js-cube'), { x: 0, autoAlpha: 1 }, { x: 260, rotation: 180, duration: reduced ? 0.3 : 1.2, ease: 'power2.out', svgOrigin: '600 640' }).add(() => !instant && audio.sfx('impact'), '<0.8')
    if (reached(4)) {
      tl.to(q('.js-cube'), { autoAlpha: 0, duration: 0.2 })
        .fromTo(q('.js-loki-flash'), { autoAlpha: 0, scale: 0.3 }, { autoAlpha: 1, scale: 1.4, duration: 0.4, svgOrigin: '860 640' })
        .to(q('.js-loki, .js-loki-flash'), { autoAlpha: 0, duration: 0.4 })
        .add(() => {
          markLokiBranch()
          if (!instant) audio.sfx('alarm')
          setAtmosphere({ palette: { primary: '#E8731A', secondary: '#2A1607', accent: '#FFB43A', glow: '#FF8A00', base: '#0D0804' } })
        })
        .to(q('.js-world'), { filter: 'grayscale(1) contrast(1.2) brightness(0.6)', duration: reduced ? 0.1 : 0.6 })
        .set(q('.js-freeze'), { autoAlpha: 1 })
        .fromTo(q('.js-branch'), { strokeDashoffset: 900 }, { strokeDashoffset: 0, duration: reduced ? 0.3 : 2, ease: 'power2.out' })
        .fromTo(q('.js-tva > *'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.05, stagger: 0.25, ease: 'steps(1)' }, '-=1')
    }
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <div className="js-world absolute inset-0">
        <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="js-city invisible absolute inset-0 h-full w-full" aria-hidden>
          <rect width="1600" height="900" fill="#141a26" />
          <circle cx="800" cy="120" r="70" fill="none" stroke="#6ab4ff" strokeWidth="8" opacity="0.7" />
          {[120, 260, 400, 1100, 1260, 1420].map((x, i) => (
            <rect key={x} x={x} y={360 + (i % 3) * 50} width="110" height="540" fill="#1c2230" />
          ))}
          <path d="M740 900 L760 300 L800 240 L840 300 L860 900 Z" fill="#232a38" />
          <text x="800" y="420" textAnchor="middle" fill="#3a4254" fontSize="40" className="font-display">
            STARK
          </text>
          <path d="M0 700 L1600 700 L1600 900 L0 900 Z" fill="#10141c" />
          <rect className="js-cube" x="585" y="625" width="30" height="30" fill="#6ab4ff" style={{ filter: 'drop-shadow(0 0 10px #6ab4ff)' }} />
          <g className="js-loki" fill="#1a3a22">
            <path d="M840 700 L846 600 Q852 580 868 580 Q884 580 888 600 L894 700 Z" />
            <circle cx="866" cy="560" r="16" />
          </g>
          <circle className="js-loki-flash" cx="866" cy="640" r="60" fill="#6ab4ff" opacity="0" />
        </svg>
        <div className="js-ancient invisible absolute right-[6cqw] top-[12cqh] w-[30cqw] border border-[#2FE07A]/50 bg-black/70 px-[1.4cqw] py-[1.4cqh]">
          <p className="font-hud text-[0.75cqw] font-bold uppercase tracking-[0.3em] text-[#2FE07A]">La Anciana explica</p>
          <svg viewBox="0 0 300 80" className="mt-[1cqh] w-full" aria-hidden>
            <line x1="10" y1="30" x2="290" y2="30" stroke="#2FE07A" strokeWidth="3" />
            <path className="js-a-branch" d="M120 30 Q170 70 290 70" fill="none" stroke="#FF8A1F" strokeWidth="3" strokeDasharray="200" />
            <text x="290" y="22" textAnchor="end" fill="#2FE07A" fontSize="11" className="font-hud">
              CON SU GEMA
            </text>
            <text x="290" y="64" textAnchor="end" fill="#FF8A1F" fontSize="11" className="font-hud">
              SIN SU GEMA: EN PELIGRO
            </text>
          </svg>
          <p className="mt-[0.6cqh] font-body text-[1cqw] leading-snug text-white/80">Si se quita una gema de su línea temporal, nace una realidad alternativa sin defensa. Bruce promete devolverla.</p>
        </div>
      </div>
      <div className="js-freeze invisible pointer-events-none absolute inset-0">
        <div className="absolute inset-0" style={{ background: 'repeating-linear-gradient(to bottom, rgb(255 140 0 / 0.07) 0 2px, transparent 2px 5px)' }} />
        <svg viewBox="0 0 1600 900" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
          <path d="M0 520 L1600 520" stroke="#ffffff" strokeOpacity="0.5" strokeWidth="3" />
          <path className="js-branch" d="M866 520 Q1100 520 1250 760 L1600 820" fill="none" stroke="#FF8A00" strokeWidth="5" strokeDasharray="900" style={{ filter: 'drop-shadow(0 0 8px #FF8A00)' }} />
        </svg>
        <div className="js-tva absolute right-[6cqw] top-[14cqh] border-2 border-[#FFB43A] bg-[#1a0f04]/90 px-[1.6cqw] py-[1.6cqh] font-hud uppercase text-[#FFB43A]">
          <p className="text-[0.8cqw] font-bold tracking-[0.3em]">⚠ Acontecimiento diferente detectado</p>
          <p className="mt-[0.8cqh] font-display text-[2.6cqw] tracking-[0.05em] text-[#FFD08A]">Variante de Loki</p>
          <p className="mt-[0.6cqh] text-[0.75cqw] font-bold tracking-[0.25em] text-[#FFB43A]/70">Nueva York · 2012 · rama desconocida</p>
        </div>
      </div>
      <HeistCounter gems={gems} fresh={fresh} className="absolute left-[5cqw] top-[8cqh]" />
      <Narration
        color="#6ab4ff"
        step={step}
        lines={[
          { k: 'Nueva York · 2012', t: 'Volver a la batalla', d: 'Tony, Steve, Bruce y Scott aterrizan en mitad de la batalla del Capítulo 02, viéndola desde otro ángulo.' },
          { k: 'Steve', t: 'El cetro', d: 'En un ascensor lleno de agentes de HYDRA infiltrados, Steve finge ser uno de ellos y se lleva el cetro con la Gema de la Mente.' },
          { k: 'Bruce', t: 'La Anciana', d: 'Bruce pide la Gema del Tiempo a la Anciana, la maestra de Strange. Ella se la da cuando él promete devolverla.' },
          { k: 'Fallo', t: 'El Teseracto', d: 'El plan para robar el Teseracto sale mal: un golpe accidental y el cubo resbala… hasta los pies de Loki.' },
          { k: 'Ramificación', t: 'Loki escapa', d: 'El Loki de 2012 coge el Teseracto y desaparece. Eso no pasaba en la historia original.' },
          { k: 'Recuerda', t: 'Otro Loki', d: 'Este Loki no es el que murió en Infinity War: es una versión de 2012 que ahora vive en otra rama de la historia.' },
        ]}
      />
    </div>
  )
}

/* ───────────── Escena 10 · Camp Lehigh, 1970 ───────────── */

export const LEHIGH_STEPS = 5

export function Lehigh1970({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useSteps(root, step, ({ tl, q, reached }) => {
    if (reached(0)) tl.fromTo(q('.js-pane'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.6, stagger: 0.4 })
    if (reached(1)) tl.to(q('.js-tony-pane'), { filter: 'brightness(1.25) sepia(0.4)', duration: 1.4 }).to(q('.js-steve-pane'), { filter: 'brightness(0.5)', duration: 1.4 }, '<').fromTo(q('.js-howard'), { x: 30 }, { x: 0, duration: 2 }, '<')
    if (reached(2)) tl.to(q('.js-steve-pane'), { filter: 'brightness(1.15)', duration: 1.4 }).to(q('.js-tony-pane'), { filter: 'brightness(0.5) sepia(0.4)', duration: 1.4 }, '<').fromTo(q('.js-peggy'), { opacity: 0 }, { opacity: 1, duration: 2.4 }, '<')
    if (reached(3)) tl.to(q('.js-pane'), { filter: 'brightness(1) sepia(0.2)', duration: 1 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <div className="absolute inset-x-[5cqw] bottom-[26cqh] top-[16cqh] grid grid-cols-2 gap-[1.2cqw]">
        <div className="js-pane js-tony-pane invisible relative overflow-hidden border border-[#E0A42B]/40" style={{ filter: 'sepia(0.4)' }}>
          <svg viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
            <rect width="600" height="400" fill="#3a2e20" />
            <rect x="0" y="300" width="600" height="100" fill="#2a2016" />
            <g fill="#1a140e">
              <path d="M200 300 L206 190 Q212 170 232 170 Q252 170 256 190 L262 300 Z" />
              <circle cx="232" cy="150" r="20" />
            </g>
            <g className="js-howard" fill="#120e0a">
              <path d="M340 300 L346 186 Q352 164 374 164 Q396 164 400 186 L406 300 Z" />
              <circle cx="374" cy="142" r="21" />
              <path d="M360 128 Q374 120 388 128" stroke="#3a2e20" strokeWidth="3" fill="none" />
            </g>
          </svg>
          <p className="absolute left-[1cqw] top-[1cqh] font-hud text-[0.8cqw] font-bold uppercase tracking-[0.35em] text-[#F2D08A]">Tony y Howard Stark</p>
        </div>
        <div className="js-pane js-steve-pane invisible relative overflow-hidden border border-[#4F86FF]/40">
          <svg viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
            <rect width="600" height="400" fill="#1c2430" />
            <rect x="300" y="60" width="260" height="200" fill="#2a3444" stroke="#5a6a80" strokeWidth="6" />
            <g className="js-peggy" fill="#3a2a2a">
              <path d="M410 260 L416 170 Q422 150 440 150 Q458 150 462 170 L468 260 Z" />
              <circle cx="440" cy="130" r="18" />
            </g>
            <rect x="300" y="60" width="260" height="200" fill="#9fc8ff" opacity="0.08" />
            <g fill="#0c1018">
              <path d="M140 400 L148 230 Q156 200 180 200 Q204 200 210 230 L218 400 Z" />
              <circle cx="180" cy="176" r="22" />
            </g>
          </svg>
          <p className="absolute left-[1cqw] top-[1cqh] font-hud text-[0.8cqw] font-bold uppercase tracking-[0.35em] text-[#BFD3FF]">Steve y Peggy Carter</p>
        </div>
      </div>
      <div className="absolute left-[5cqw] top-[7cqh]">
        <p className="font-hud text-[0.85cqw] font-bold uppercase tracking-[0.45em] text-[#F2C14E]">Nueva Jersey · 1970</p>
        <h2 className="mt-[0.4cqh] font-display text-[3cqw] uppercase leading-none text-white">Camp Lehigh</h2>
      </div>
      <HeistCounter gems={step >= 3 ? HEIST.lehigh : HEIST.ny} fresh={step === 3 ? 'espacio' : null} className="absolute right-[5cqw] top-[8cqh]" />
      <Narration
        place="bottom-center"
        color="#F2C14E"
        step={step}
        lines={[
          { t: 'Un plan improvisado', d: 'Sin el Teseracto y sin partículas para volver, Tony y Steve viajan a 1970, a una base de S.H.I.E.L.D. donde había ambas cosas.' },
          { t: 'Tony y su padre', d: 'Tony habla con Howard, que espera el nacimiento de su hijo… Tony. Howard: "Haría lo que fuera por él." Tony lo abraza.' },
          { t: 'Steve y Peggy', d: 'Steve ve a Peggy a través de un cristal. Es la directora de S.H.I.E.L.D. No se atreve a hablarle.' },
          { t: 'Lo consiguen', d: 'Tony recupera el Teseracto y Steve las partículas Pym. Ya pueden volver.' },
          { t: 'Lo que se llevan', d: 'Tony hace las paces con su padre. Steve ve la vida que nunca tuvo. Los dos tomarán decisiones muy distintas al final.' },
        ]}
      />
    </div>
  )
}

/* ───────────── Escena 11 · Asgard, 2013 ───────────── */

export const ASGARD13_STEPS = 5

export function Asgard2013({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const conf = [12, 30, 45, 100, 100][Math.min(Math.max(step, 0), 4)]
  useSteps(root, step, ({ tl, q, reached, reduced, instant }) => {
    if (reached(0)) tl.fromTo(q('.js-asg'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.6 })
    if (reached(3)) {
      tl.fromTo(q('.js-hammer'), { x: 900, y: -60, rotation: 0 }, { x: 0, y: 0, rotation: -720, duration: reduced ? 0.3 : 1.2, ease: 'power3.in', svgOrigin: '470 470' })
        .add(() => {
          if (!instant) {
            audio.sfx('thunder')
            audio.sfx('impact')
          }
          setAtmosphere({ energy: 0.8 })
        })
        .fromTo(q('.js-bolt'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.08, repeat: 5, yoyo: true })
        .fromTo(q('.js-worthy'), { autoAlpha: 0, scale: 1.3 }, { autoAlpha: 1, scale: 1, duration: 0.8 })
        .add(() => setAtmosphere({ energy: 0.2 }), '+=1.5')
    }
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="js-asg invisible absolute inset-0 h-full w-full" aria-hidden>
        <rect width="1600" height="900" fill="#2a2010" />
        {[200, 360, 1180, 1340].map((x, i) => (
          <path key={x} d={`M${x} 900 L${x + 20} ${300 - (i % 2) * 80} L${x + 60} ${300 - (i % 2) * 80} L${x + 80} 900 Z`} fill="#4a3a1a" />
        ))}
        <g fill="#14100a">
          <path d="M420 760 L428 560 Q436 520 470 518 Q504 520 510 560 L518 760 Z" />
          <circle cx="470" cy="490" r="28" />
        </g>
        <g fill="#2a1e2e">
          <path d="M640 760 L650 560 Q656 524 684 522 Q712 524 718 560 L728 760 Z" />
          <circle cx="684" cy="494" r="24" />
        </g>
        <g className="js-hammer" style={{ visibility: step >= 3 ? 'visible' : 'hidden' }}>
          <rect x="440" y="440" width="60" height="34" rx="4" fill="#9aa3ad" stroke="#dfe6ee" />
          <rect x="466" y="474" width="8" height="46" fill="#6a4a2a" />
        </g>
        <path className="js-bolt" d="M470 0 L440 160 L480 170 L450 440" fill="none" stroke="#dff4ff" strokeWidth="6" opacity="0" style={{ filter: 'drop-shadow(0 0 12px #9FD3FF)' }} />
      </svg>
      <div className="absolute right-[6cqw] top-[24cqh] flex h-[46cqh] flex-col items-center">
        <p className="font-hud text-[0.75cqw] font-bold uppercase tracking-[0.3em] text-[#9FD3FF]">Confianza de Thor</p>
        <div className="relative mt-[1cqh] w-[1.4cqw] flex-1 overflow-hidden bg-white/10">
          <div className="absolute inset-x-0 bottom-0 transition-all duration-1000" style={{ height: `${conf}%`, background: 'linear-gradient(0deg, #3D8BFF, #dff4ff)' }} />
        </div>
        <p className="mt-[1cqh] font-display text-[1.6cqw] text-white">{conf}%</p>
      </div>
      <p className="js-worthy invisible pointer-events-none absolute inset-x-0 top-[12cqh] text-center font-display text-[4cqw] uppercase text-[#dff4ff]" style={{ textShadow: '0 0 2cqw #9FD3FF' }}>
        «¡Sigo siendo digno!»
      </p>
      <div className="absolute left-[5cqw] top-[7cqh]">
        <p className="font-hud text-[0.85cqw] font-bold uppercase tracking-[0.45em] text-[#E0B44A]">Asgard · 2013</p>
      </div>
      <HeistCounter gems={step >= 2 ? HEIST.asgard : HEIST.lehigh} fresh={step === 2 ? 'realidad' : null} className="absolute left-[5cqw] top-[11cqh]" />
      <Narration
        color="#9FD3FF"
        step={step}
        lines={[
          { k: 'Thor y Rocket', t: 'Un mal día', d: 'Llegan al día en que muere Frigga, la madre de Thor. Él entra en pánico.' },
          { k: 'Frigga', t: 'Una madre lo sabe', d: 'Frigga se da cuenta de que viene del futuro. No le deja advertirla: le pide que sea quien es, no quien debía ser.' },
          { k: 'Rocket', t: 'El Éter', d: 'Mientras tanto, Rocket extrae el Éter del cuerpo de Jane, que duerme. Gema de la Realidad conseguida.' },
          { k: 'Mjolnir', t: 'Todavía digno', d: 'Antes de irse, Thor llama a su viejo martillo… y vuelve a su mano. Sigue siendo digno.' },
          { k: 'Thor', t: 'Vuelve la confianza', d: 'No ha superado su dolor, pero recupera algo que creía perdido: la fe en sí mismo.' },
        ]}
      />
    </div>
  )
}

/* ───────────── Escena 12 · Morag, 2014 ───────────── */

export const MORAG_STEPS = 5

function NebulaFile({ year, tag, color, line, cls }: { year: string; tag: string; color: string; line: string; cls: string }) {
  return (
    <div className={`${cls} absolute top-[24cqh] w-[24cqw] border-2 bg-black/70 px-[1.4cqw] py-[1.6cqh]`} style={{ borderColor: color, boxShadow: `0 0 1.6cqw ${color}55` }}>
      <p className="font-hud text-[0.75cqw] font-bold uppercase tracking-[0.35em]" style={{ color }}>
        Nebula · {year}
      </p>
      <svg viewBox="0 0 100 70" className="mt-[1cqh] w-[40%]" aria-hidden>
        <circle cx="50" cy="28" r="20" fill={color} opacity="0.5" />
        <path d="M38 22 Q50 14 62 22" stroke="#1a1a2a" strokeWidth="3" fill="none" />
        <path d="M18 70 Q20 48 50 46 Q80 48 82 70 Z" fill={color} opacity="0.35" />
      </svg>
      <p className="mt-[1cqh] inline-block px-[0.5cqw] font-hud text-[0.8cqw] font-bold uppercase tracking-[0.15em] text-black" style={{ background: color }}>
        {tag}
      </p>
      <p className="mt-[1cqh] font-body text-[1.05cqw] leading-snug text-white/85">{line}</p>
    </div>
  )
}

export function Morag2014({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useSteps(root, step, ({ tl, q, reached, reduced, instant }) => {
    if (reached(0)) tl.fromTo(q('.js-n23, .js-n14'), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.4 })
    if (reached(1)) tl.fromTo(q('.js-link'), { strokeDashoffset: 300 }, { strokeDashoffset: 0, duration: 1.2 }).to(q('.js-link'), { strokeDashoffset: -300, duration: 2, repeat: -1, ease: 'none' }).add(() => !instant && audio.sfx('scan'), 0)
    if (reached(2)) tl.fromTo(q('.js-mem'), { autoAlpha: 0, scale: 0.6 }, { autoAlpha: 1, scale: 1, duration: 0.6, stagger: 0.35 })
    if (reached(3)) {
      tl.to(q('.js-mem'), { autoAlpha: 0, duration: 0.5 })
        .to(q('.js-n23'), { x: () => -(root.current?.clientWidth ?? 1600) * 0.05, opacity: 0.4, duration: 1 })
        .to(q('.js-n14'), { x: () => -(root.current?.clientWidth ?? 1600) * 0.3, duration: reduced ? 0.3 : 1.6, ease: 'power3.inOut' })
        .fromTo(q('.js-impostor'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8 })
        .add(() => !instant && audio.sfx('wrong'))
    }
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <div className="absolute left-[5cqw] top-[7cqh]">
        <p className="font-hud text-[0.85cqw] font-bold uppercase tracking-[0.45em] text-[#A23BFF]">Morag · 2014</p>
        <h2 className="mt-[0.4cqh] font-display text-[3cqw] uppercase leading-none text-white">Dos Nebulas</h2>
      </div>
      <HeistCounter gems={HEIST.morag} fresh={step === 0 ? 'poder' : null} className="absolute right-[5cqw] top-[8cqh]" />
      <NebulaFile cls="js-n23 invisible left-[8cqw]" year="2023" tag="Aliada de los Avengers" color="#5A8AD4" line="Viene del futuro con Rhodey. Su implante guarda todos sus recuerdos." />
      <NebulaFile cls="js-n14 invisible right-[8cqw]" year="2014" tag="Leal a Thanos" color="#B06BFF" line="Sirve a su padre. Todavía no ha cambiado de bando." />
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full">
        <path className="js-link" d="M33 40 Q50 25 67 40" fill="none" stroke="#C9A2FF" strokeWidth="0.6" strokeDasharray="4 3" vectorEffect="non-scaling-stroke" style={{ strokeWidth: 3, visibility: step >= 1 && step < 3 ? 'visible' : 'hidden' }} />
      </svg>
      <div className="absolute left-1/2 top-[44cqh] flex -translate-x-1/2 flex-col gap-[1cqh]">
        {['Thanos destruye las gemas', 'Thor lo mata', 'Los Avengers viajan en el tiempo'].map((m) => (
          <p key={m} className="js-mem invisible border border-[#E0B44A]/60 bg-black/70 px-[1cqw] py-[0.6cqh] text-center font-hud text-[0.8cqw] font-bold uppercase tracking-[0.2em] text-[#E0B44A]">
            ▣ {m}
          </p>
        ))}
      </div>
      <p className="js-impostor invisible absolute left-[34cqw] top-[20cqh] font-hud text-[0.85cqw] font-bold uppercase tracking-[0.3em] text-[#B06BFF]">Viaja a 2023 haciéndose pasar por la otra</p>
      <Narration
        color="#A23BFF"
        step={step}
        lines={[
          { k: 'Rhodey y Nebula', t: 'La Gema del Poder', d: 'Noquean a Star-Lord mientras baila (antes de que robe el Orbe) y se llevan la gema.' },
          { k: 'Un fallo inesperado', t: 'Conexión', d: 'El implante de la Nebula de 2023 se conecta con el de la Nebula de 2014, que está con Thanos.' },
          { k: 'Thanos de 2014', t: 'Ve el futuro', d: 'A través de esos recuerdos descubre que ganará… y que los Avengers intentan deshacerlo.' },
          { k: 'El cambio', t: 'Una impostora', d: 'Thanos captura a la Nebula de 2023. La de 2014 ocupa su lugar y viaja al presente con los Avengers.' },
          { k: 'Ojo', t: 'Dos versiones', d: 'Azul: la Nebula aliada (2023). Violeta: la Nebula de 2014, todavía leal a Thanos. Son la misma persona en momentos distintos.' },
        ]}
      />
    </div>
  )
}

/* ───────────── Escena 13 · El sacrificio de Natasha ───────────── */

export const NAT_STEPS = 6

export function NatashaSacrifice({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useEffect(() => audio.playClip('music/acto-1/c06-vormir.mp3'), [])
  useSteps(
    root,
    step,
    ({ tl, q, reached, reduced }) => {
      if (reached(0)) {
        deferAtmosphere({ intensity: 0.06, fog: 0.8, energy: 0 })
        tl.fromTo(q('.js-vormir'), { autoAlpha: 0 }, { autoAlpha: 1, duration: reduced ? 0.5 : 4, ease: 'power1.inOut' })
      }
      if (reached(3)) tl.to(q('.js-nat'), { y: reduced ? 0 : 520, autoAlpha: 0, duration: reduced ? 0.6 : 5, ease: 'power1.in' }).to(q('.js-vormir'), { filter: 'brightness(0.4)', duration: 4 }, '<')
      if (reached(4)) tl.to(q('.js-vormir'), { filter: 'brightness(0.75)', duration: 3 })
      if (reached(5)) tl.fromTo(q('.js-nat-card'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 2.4 })
    },
    { delay: 0.8 },
  )
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="js-vormir invisible absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <linearGradient id="c06-vormir" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#050302" />
            <stop offset="0.6" stopColor="#2a1206" />
            <stop offset="1" stopColor="#5a2a0c" />
          </linearGradient>
        </defs>
        <rect width="1600" height="900" fill="url(#c06-vormir)" />
        <path d="M700 900 L1040 300 L1120 120 L1200 300 L1500 900 Z" fill="#0a0604" />
        <path d="M0 900 L0 640 L560 600 L660 640 L660 900 Z" fill="#080503" />
        <g fill="#14100e">
          <path d="M380 600 L388 500 Q394 476 414 476 Q434 476 440 500 L448 600 Z" />
          <circle cx="414" cy="456" r="16" />
        </g>
        <g className="js-nat" fill="#2a0e10">
          <path d="M560 600 L566 506 Q572 486 588 486 Q604 486 608 506 L614 600 Z" />
          <circle cx="588" cy="468" r="15" />
          <circle cx="588" cy="540" r="40" fill="#FF5A5F" opacity="0.12" />
        </g>
      </svg>
      <div className="js-nat-card invisible absolute right-[8cqw] top-[22cqh] w-[18cqw] border border-white/20 bg-black/70 px-[1.2cqw] py-[1.4cqh] text-center">
        <p className="font-display text-[1.6cqw] uppercase leading-none text-white/85">Natasha Romanoff</p>
        <p className="mt-[0.6cqh] font-hud text-[0.75cqw] font-bold uppercase tracking-[0.3em] text-[#FF8A8A]">Fallecida · 2023</p>
        <p className="mt-[0.8cqh] font-body text-[1cqw] italic text-white/70">Su sacrificio hizo posible recuperar a la mitad del universo.</p>
      </div>
      <HeistCounter gems={step >= 4 ? HEIST.vormir : HEIST.morag} fresh={step === 4 ? 'alma' : null} className="absolute left-[5cqw] top-[8cqh]" />
      <Narration
        tone="quiet"
        place="top-center"
        color="#FF8A1F"
        step={step}
        lines={[
          { t: 'Vormir, otra vez', d: 'Natasha y Clint llegan al planeta de la Gema del Alma. Red Skull les recuerda el precio.' },
          { t: 'Un alma por un alma', d: 'Para conseguirla, uno de los dos tiene que morir.' },
          { t: 'Ninguno quiere que muera el otro', d: 'Clint intenta sacrificarse para que ella viva. Natasha intenta lo mismo por él.' },
          { t: '', d: 'Natasha da su vida para que Clint pueda llevarse la gema.' },
          { t: 'La Gema del Alma', d: 'Clint despierta con la gema en la mano. Ya tienen las seis.' },
          { t: 'Natasha', d: 'Fue la primera Avenger que no volvería a casa.' },
        ]}
      />
    </div>
  )
}
