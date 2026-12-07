import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { useEffect, useRef, useState } from 'react'
import { EASE } from '../../../animations/presets'
import { setAtmosphere } from '../../../engine/atmosphere'
import { audio } from '../../../engine/audio'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { Corners } from '../../../scenes/kit/Kit'
import { useStepReveal } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { HydraMark } from './kit04'

/* ═══════════════════════════════════════════════════════════════
   Escena 1 · El enemigo estaba dentro (Capitán América: El Soldado de Invierno)
   Terminal de S.H.I.E.L.D. aparentemente normal.
   · Fio abre archivos clasificados: cada uno esconde una anomalía y
     traza una conexión hacia un nodo oculto. La interfaz se corrompe.
   · Paso 4 (o los cuatro archivos abiertos): el símbolo de HYDRA
     emerge entre interferencias y sustituye al de S.H.I.E.L.D.
   ═══════════════════════════════════════════════════════════════ */

const LOG = [
  { tag: 'Agente', text: 'Steve Rogers trabaja para S.H.I.E.L.D. en misiones especiales.' },
  { tag: 'Insight', text: 'Proyecto Insight: tres helicarriers conectados a satélites para eliminar amenazas antes de que actúen.' },
  { tag: 'Alerta', text: 'Nick Fury, Natasha y Steve descubren que algo no encaja… y se convierten en objetivos.' },
  { tag: 'HYDRA', text: 'HYDRA llevaba décadas infiltrada dentro de S.H.I.E.L.D.' },
  { tag: 'Caída', text: 'Derriban los helicarriers y revelan los secretos al mundo. S.H.I.E.L.D. queda desmantelada.' },
]

export const INSIDE_STEPS = LOG.length + 1

const FILES = [
  { id: 'insight', title: 'Proyecto Insight', body: 'Tres helicarriers enlazados a satélites. Objetivo: neutralizar amenazas potenciales.', anomaly: 'Lista de objetivos: millones de personas.' },
  { id: 'zola', title: 'Algoritmo de Zola', body: 'Analiza el pasado de cada persona para predecir quién podría ser una amenaza.', anomaly: 'Autor: Arnim Zola, científico de HYDRA.' },
  { id: 'lemurian', title: 'Operación Lemurian Star', body: 'Rescate de rehenes en un barco de S.H.I.E.L.D.', anomaly: 'Natasha tenía otra orden: copiar datos secretos.' },
  { id: 'fury', title: 'Director · Nick Fury', body: 'Estado: activo. Nivel de acceso: máximo.', anomaly: 'Estado: atacado en Washington. Acceso revocado.' },
]

const RED = { primary: '#8A1410', secondary: '#1A0504', accent: '#FF9B8F', glow: '#E0281E', base: '#0A0202' }

export function InsideEnemy({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useStepReveal(root, step)
  const [opened, setOpened] = useState<string[]>([])
  const [current, setCurrent] = useState<string | null>(null)
  const revealed = step >= 4 || opened.length === FILES.length
  const corruption = revealed ? 1 : Math.max(step >= 3 ? 0.45 : step >= 2 ? 0.2 : 0, opened.length * 0.18)
  const doneRef = useRef(false)

  const open = (id: string) => {
    setCurrent(id)
    if (!opened.includes(id)) {
      setOpened((o) => [...o, id])
      audio.sfx('scan')
      gsap.delayedCall(0.8, () => audio.sfx('wrong'))
    } else audio.sfx('select')
  }

  // Interferencias periódicas proporcionales a la corrupción
  useEffect(() => {
    if (corruption <= 0 || prefersReducedMotion()) return
    const bars = root.current?.querySelectorAll<HTMLElement>('.js-bar')
    if (!bars) return
    const id = window.setInterval(() => {
      bars.forEach((b) => {
        if (Math.random() > corruption) return
        gsap.fromTo(
          b,
          { top: `${Math.random() * 100}%`, opacity: 0.25 + corruption * 0.5, scaleY: 0.5 + Math.random() * 2 },
          { opacity: 0, duration: 0.25 + Math.random() * 0.3, ease: 'steps(3)' },
        )
      })
      if (Math.random() < corruption * 0.5) gsap.fromTo('.js-terminal', { x: (Math.random() - 0.5) * 10 * corruption }, { x: 0, duration: 0.15, ease: 'steps(2)' })
    }, 900 - corruption * 500)
    return () => window.clearInterval(id)
  }, [corruption])

  // Revelación de HYDRA
  useGSAP(
    () => {
      if (!revealed || doneRef.current) return
      doneRef.current = true
      const q = gsap.utils.selector(root)
      const reduced = prefersReducedMotion()
      const tl = gsap.timeline({ delay: 0.3 })
      tl.add(() => {
        audio.sfx('alarm')
        setAtmosphere({ palette: RED, intensity: 0.5 })
      })
        .set(q('.js-hydra'), { autoAlpha: 1 })
      if (!reduced) {
        for (let i = 0; i < 8; i++) {
          tl.to(q('.js-hydra'), { x: gsap.utils.random(-30, 30), skewX: gsap.utils.random(-20, 20), opacity: gsap.utils.random(0.2, 1), clipPath: `inset(${gsap.utils.random(0, 60)}% 0 ${gsap.utils.random(0, 30)}% 0)`, duration: 0.07, ease: 'none' })
        }
      }
      tl.to(q('.js-hydra'), { x: 0, skewX: 0, opacity: 1, clipPath: 'inset(0% 0 0% 0)', duration: 0.2 })
        .fromTo(q('.js-hydra .js-arm'), { strokeDasharray: 80, strokeDashoffset: 80 }, { strokeDashoffset: 0, duration: 1.2, stagger: 0.06, ease: 'power2.out' }, '<')
        .add(() => audio.sfx('impact'), '<')
        .fromTo(q('.js-hydra-text'), { autoAlpha: 0, letterSpacing: '1.4em' }, { autoAlpha: 1, letterSpacing: '0.5em', duration: 1.2, ease: EASE.cine }, '<0.3')
        .to(q('.js-hydra'), { autoAlpha: 0, scale: 0.6, duration: 0.8, ease: EASE.in }, '+=1.4')
        .to(q('.js-shield-logo'), { autoAlpha: 0, duration: 0.2 }, '<')
        .to(q('.js-hydra-logo'), { autoAlpha: 1, duration: 0.4 }, '<0.3')
    },
    { scope: root, dependencies: [revealed] },
  )

  const file = FILES.find((f) => f.id === current)
  const tint = revealed ? '#E0281E' : corruption > 0.3 ? '#FF7A5C' : '#4FA8FF'

  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      {/* Terminal */}
      <div className="js-terminal absolute inset-x-[4cqw] bottom-[10cqh] top-[9cqh]" style={{ filter: corruption > 0.3 ? `hue-rotate(${corruption * -25}deg) saturate(${1 + corruption})` : undefined }}>
        <div data-at="0" data-fx="fade" className="reveal-block flex items-center justify-between border-b pb-[1.2cqh]" style={{ borderColor: `${tint}55` }}>
          <div className="flex items-center gap-[1cqw]">
            <div className="relative size-[3.2cqw]">
              <svg viewBox="0 0 40 40" className="js-shield-logo absolute inset-0" aria-hidden>
                <circle cx="20" cy="20" r="17" fill="none" stroke="#BFE2FF" strokeWidth="2" />
                <path d="M8 22 Q20 6 32 22 Q20 16 8 22 Z" fill="#BFE2FF" />
                <path d="M20 14 L20 32" stroke="#BFE2FF" strokeWidth="2" />
              </svg>
              <HydraMark className="js-hydra-logo invisible absolute inset-0" />
            </div>
            <div>
              <p className="font-hud text-[1cqw] font-bold uppercase tracking-[0.4em] text-white">S.H.I.E.L.D. · Archivo central</p>
              <p className="font-hud text-[0.75cqw] font-bold uppercase tracking-[0.3em]" style={{ color: tint }}>
                Washington D. C. · Estado: {revealed ? 'COMPROMETIDO' : corruption > 0.3 ? 'ANOMALÍAS DETECTADAS' : 'nominal'}
              </p>
            </div>
          </div>
          <p className="font-hud text-[0.8cqw] font-bold uppercase tracking-[0.3em] text-white/50">
            Integridad <span className="font-display text-[1.5cqw] tracking-normal" style={{ color: tint }}>{Math.round((1 - corruption) * 100)}%</span>
          </p>
        </div>

        <div className="mt-[3cqh] grid grid-cols-[1fr_1.15fr] gap-[3cqw]">
          {/* Registro */}
          <ol className="flex flex-col gap-[1.6cqh]">
            {LOG.map((l, i) => (
              <li key={l.tag} data-at={i + 1} data-fx="slide-left" className="reveal-block flex gap-[1cqw]">
                <span className="w-[5.4cqw] shrink-0 pt-[0.3cqh] text-right font-hud text-[0.8cqw] font-bold uppercase tracking-[0.18em]" style={{ color: i === 3 ? '#E0281E' : tint }}>
                  {l.tag}
                </span>
                <span className={`font-body text-[1.2cqw] leading-snug ${i === 3 ? 'font-semibold text-white' : 'font-light text-white/85'}`}>{l.text}</span>
              </li>
            ))}
          </ol>

          {/* Archivos */}
          <div data-at="0" data-fx="rise" className="reveal-block">
            <p className="font-hud text-[0.78cqw] font-bold uppercase tracking-[0.35em] text-white/50">Archivos clasificados · {opened.length}/4 inspeccionados</p>
            <div className="relative mt-[1.4cqh] grid grid-cols-2 gap-[1cqw]">
              {FILES.map((f) => {
                const seen = opened.includes(f.id)
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={(e) => {
                      open(f.id)
                      e.currentTarget.blur()
                    }}
                    onMouseEnter={() => audio.sfx('hover')}
                    className="relative border px-[1cqw] py-[1.4cqh] text-left transition-colors hover:bg-white/[0.07]"
                    style={{ borderColor: current === f.id ? tint : seen ? '#E0281E66' : 'rgb(255 255 255 / 0.15)', background: 'rgb(0 0 0 / 0.4)' }}
                  >
                    <p className="font-hud text-[0.7cqw] font-bold uppercase tracking-[0.3em]" style={{ color: seen ? '#FF7A5C' : 'rgb(255 255 255 / 0.4)' }}>
                      {seen ? 'Anomalía' : 'Clasificado'}
                    </p>
                    <p className="mt-[0.4cqh] font-display text-[1.4cqw] uppercase leading-none text-white">{f.title}</p>
                  </button>
                )
              })}
            </div>
            <div className="relative mt-[1.6cqh] min-h-[18cqh] border bg-black/45 px-[1.4cqw] py-[1.8cqh]" style={{ borderColor: `${tint}44` }}>
              {file ? (
                <div key={file.id}>
                  <p className="font-hud text-[0.75cqw] font-bold uppercase tracking-[0.35em]" style={{ color: tint }}>
                    {file.title}
                  </p>
                  <p className="mt-[1cqh] font-body text-[1.15cqw] text-white/85">{file.body}</p>
                  <p className="mt-[1.2cqh] inline-block bg-[#E0281E]/20 px-[0.5cqw] font-hud text-[1cqw] font-bold uppercase tracking-[0.1em] text-[#FF9B8F]" style={{ textShadow: '1px 0 #00e0ff, -1px 0 #ff2050' }}>
                    ⚠ {file.anomaly}
                  </p>
                </div>
              ) : (
                <p className="font-hud text-[0.85cqw] uppercase tracking-[0.3em] text-white/35">Selecciona un archivo para inspeccionarlo</p>
              )}
              <Corners size="0.9cqw" className="border-white/30" />
            </div>
          </div>
        </div>
      </div>

      {/* Interferencias */}
      <div className="pointer-events-none absolute inset-0">
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="js-bar absolute inset-x-0 h-[1.2cqh] opacity-0" style={{ background: i % 2 ? 'rgb(224 40 30 / 0.5)' : 'rgb(80 200 255 / 0.35)', mixBlendMode: 'screen' }} />
        ))}
        <div className="absolute inset-0 transition-opacity duration-1000" style={{ opacity: corruption * 0.8, background: 'radial-gradient(ellipse at center, transparent 40%, rgb(120 0 0 / 0.55))' }} />
      </div>

      {/* HYDRA */}
      <div className="js-hydra invisible pointer-events-none absolute inset-0 flex flex-col items-center justify-center bg-black/70">
        <HydraMark className="size-[22cqw]" />
        <p className="js-hydra-text mt-[2cqh] font-display text-[3.6cqw] uppercase text-[#E0281E]" style={{ textShadow: '3px 0 #00e0ff66, -3px 0 #ff205066' }}>
          Hail HYDRA
        </p>
      </div>
    </div>
  )
}
