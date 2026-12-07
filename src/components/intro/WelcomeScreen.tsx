import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { useEffect, useRef, useState } from 'react'
import { EASE, metalSheen } from '../../animations/presets'
import { DOOM_PALETTE } from '../../data/acts'
import { setAtmosphere } from '../../engine/atmosphere'
import { audio } from '../../engine/audio'
import { prefersReducedMotion } from '../../hooks/useReducedMotion'
import { DoomSigil } from './DoomSigil'

const TITLE = 'DOOMSDAY'

/* ═══════════════════════════════════════════════════════════════
   Pantalla de bienvenida
   Secuencia: negro → partículas y niebla → luz ambiental → sello →
   título metálico → lema → botón. Clic/tecla durante la intro la
   adelanta. ENTER o el botón inician la experiencia.
   ═══════════════════════════════════════════════════════════════ */

export function WelcomeScreen({ onStart }: { onStart: () => void }) {
  const root = useRef<HTMLDivElement>(null)
  const intro = useRef<gsap.core.Timeline | null>(null)
  const leaving = useRef(false)
  const [ready, setReady] = useState(false)

  const { contextSafe } = useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const reduced = prefersReducedMotion()

      setAtmosphere({ mode: 'doom', palette: DOOM_PALETTE, intensity: 0, fog: 0.9 })

      gsap.set(q('.js-in'), { autoAlpha: 0 })
      gsap.set(q('.js-sigil-ring'), { strokeDashoffset: 1 })

      const tl = gsap.timeline({ defaults: { ease: EASE.cine }, onComplete: () => setReady(true) })
      intro.current = tl

      if (reduced) {
        tl.add(() => setAtmosphere({ intensity: 1 }))
          .set(q('.js-sigil-ring'), { strokeDashoffset: 0 })
          .set(q('.js-chars'), { autoAlpha: 0 })
          .to(q('.js-in'), { autoAlpha: 1, duration: 0.8, stagger: 0.08, ease: 'none' })
        return
      }

      tl
        // 1 · Negro absoluto
        .to({}, { duration: 0.9 })
        // 2 · Partículas y niebla emergen
        .add(() => setAtmosphere({ intensity: 1 }))
        // 3 · Iluminación ambiental
        .fromTo(q('.js-light'), { autoAlpha: 0, scale: 0.55 }, { autoAlpha: 1, scale: 1, duration: 3.2, ease: EASE.soft }, '+=0.3')
        .fromTo(q('.js-shaft'), { autoAlpha: 0, scaleY: 0.3 }, { autoAlpha: 1, scaleY: 1, duration: 2.6, stagger: 0.25, ease: EASE.soft }, '<0.4')
        // 4 · Dedicatoria
        .fromTo(
          q('.js-kicker'),
          { autoAlpha: 0, letterSpacing: '1.4em', filter: 'blur(6px)' },
          { autoAlpha: 1, letterSpacing: '0.62em', filter: 'blur(0px)', duration: 2.2 },
          '<0.3',
        )
        // 5 · Sello grabado
        .to(q('.js-sigil'), { autoAlpha: 1, duration: 0.01 }, '-=1.2')
        .to(q('.js-sigil-ring'), { strokeDashoffset: 0, duration: 2.4, stagger: 0.3, ease: EASE.heavy }, '<')
        .fromTo(q('.js-sigil-outer, .js-sigil-inner'), { scale: 0.85, rotate: -40 }, { scale: 1, rotate: 0, duration: 3, ease: EASE.cine }, '<')
        // 6 · Título
        .fromTo(q('.js-project'), { autoAlpha: 0, y: 20, letterSpacing: '1.8em' }, { autoAlpha: 1, y: 0, letterSpacing: '1.05em', duration: 1.6 }, '-=1.6')
        .to(q('.js-title'), { autoAlpha: 1, duration: 0.01 }, '-=1.1')
        .fromTo(
          q('.js-char'),
          { autoAlpha: 0, yPercent: 60, rotateX: -85, filter: 'blur(14px)' },
          { autoAlpha: 1, yPercent: 0, rotateX: 0, filter: 'blur(0px)', duration: 1.5, stagger: 0.07 },
          '<',
        )
        .add(() => {
          audio.sfx('impact')
        }, '-=0.6')
        .to(q('.js-metal'), { autoAlpha: 1, duration: 0.9, ease: 'power2.inOut' }, '-=0.5')
        .to(q('.js-chars'), { autoAlpha: 0, duration: 0.9, ease: 'power2.inOut' }, '<')
        .add(metalSheen(q('.js-metal')[0]), '<0.3')
        .fromTo(q('.js-titleglow'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.8, ease: EASE.soft }, '<')
        // 7 · Regla y lema
        .fromTo(q('.js-rule'), { autoAlpha: 0, scaleX: 0 }, { autoAlpha: 1, scaleX: 1, duration: 1.4, ease: EASE.heavy }, '-=2')
        .fromTo(q('.js-tagline'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 1.3 }, '-=0.9')
        // 8 · Botón
        .fromTo(q('.js-btn'), { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 1 }, '-=0.5')
        .fromTo(q('.js-btn-line'), { scaleX: 0 }, { scaleX: 1, duration: 1.1, ease: EASE.heavy }, '<')
        // 9 · Firma
        .fromTo(q('.js-footer'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.2 }, '-=0.4')
        .to(q('.js-skip'), { autoAlpha: 0, duration: 0.4 }, '<')

      // Ambientes en bucle tras la intro
      gsap.to(q('.js-sigil-outer'), { rotate: 360, duration: 140, ease: 'none', repeat: -1, delay: tl.duration() })
      gsap.to(q('.js-sigil-inner'), { rotate: -360, duration: 200, ease: 'none', repeat: -1, delay: tl.duration() })
      gsap.to(q('.js-light'), { opacity: 0.75, duration: 4, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: tl.duration() })
      metalSheen(q('.js-metal')[0], { repeat: -1, delay: tl.duration() + 3 })
    },
    { scope: root },
  )

  // Muestra la pista de "saltar" solo durante la secuencia
  useGSAP(
    () => {
      gsap.fromTo('.js-skip', { autoAlpha: 0 }, { autoAlpha: 0.5, duration: 1, delay: 1.5 })
    },
    { scope: root },
  )

  const start = contextSafe(() => {
    if (leaving.current) return
    leaving.current = true
    audio.unlock()
    audio.sfx('whoosh')
    audio.playMusic('menu')

    const q = gsap.utils.selector(root)
    if (prefersReducedMotion()) {
      gsap.to(root.current, { autoAlpha: 0, duration: 0.4, onComplete: onStart })
      return
    }
    gsap
      .timeline({ onComplete: onStart })
      .to(q('.js-btn'), { scale: 0.97, duration: 0.12, ease: 'power2.in' })
      .to(q('.js-btn'), { scale: 1, duration: 0.3, ease: EASE.cine })
      .fromTo(q('.js-flash'), { autoAlpha: 0, scaleX: 0 }, { autoAlpha: 1, scaleX: 1, duration: 0.45, ease: 'power4.in' }, '<')
      .to(q('.js-fadeout'), { autoAlpha: 0, y: -18, filter: 'blur(6px)', duration: 0.6, stagger: 0.04, ease: EASE.in }, '<')
      .to(q('.js-title'), { scale: 1.35, filter: 'blur(18px)', autoAlpha: 0, duration: 1.1, ease: EASE.in }, '<0.1')
      .to(q('.js-sigil'), { scale: 2.4, autoAlpha: 0, duration: 1.3, ease: EASE.in }, '<')
      .to(q('.js-flash'), { scaleY: 260, autoAlpha: 0, duration: 0.9, ease: 'power2.out' }, '-=0.5')
      .to(q('.js-light'), { autoAlpha: 0, duration: 0.6 }, '<')
  })

  // Teclado: cualquier tecla adelanta la intro; ENTER/ESPACIO inicia
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.repeat) return
      audio.unlock()
      if (!ready) {
        intro.current?.progress(1)
        return
      }
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault()
        start()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [ready, start])

  const skip = () => {
    audio.unlock()
    if (!ready) intro.current?.progress(1)
  }

  return (
    <div ref={root} className="absolute inset-0 overflow-hidden" onPointerDown={skip}>
      {/* Iluminación ambiental */}
      <div
        className="js-in js-light pointer-events-none absolute left-1/2 top-[46%] h-[70cqw] w-[70cqw] -translate-x-1/2 -translate-y-1/2"
        style={{ background: 'radial-gradient(circle, rgb(39 131 77 / 0.32) 0%, rgb(18 42 28 / 0.22) 32%, transparent 62%)' }}
      />
      {[-16, 0, 16].map((x, i) => (
        <div
          key={x}
          className="js-in js-shaft pointer-events-none absolute top-[-10%] h-[80%] w-[7cqw] origin-top"
          style={{
            left: `calc(50% + ${x}cqw - 3.5cqw)`,
            transform: `skewX(${x * -1.2}deg)`,
            background: 'linear-gradient(to bottom, transparent, rgb(196 205 199 / 0.09) 25%, transparent 85%)',
            filter: 'blur(1.2cqw)',
            opacity: i === 1 ? 1 : 0.7,
          }}
        />
      ))}

      {/* Sello */}
      <div className="js-in js-sigil pointer-events-none absolute left-1/2 top-[47%] w-[44cqw] -translate-x-1/2 -translate-y-1/2 opacity-60">
        <DoomSigil className="h-auto w-full" />
      </div>

      {/* Composición central */}
      <div className="relative flex h-full flex-col items-center justify-center text-center">
        <p className="js-in js-kicker js-fadeout font-hud text-[1cqw] font-semibold uppercase tracking-[0.62em] text-doom-emerald">
          Una experiencia exclusiva para Fio
        </p>

        <div className="js-in js-title relative mt-[3.2cqh]" style={{ perspective: '60cqw' }}>
          <div
            className="js-in js-titleglow pointer-events-none absolute inset-x-[-10%] inset-y-[-30%]"
            style={{ background: 'radial-gradient(ellipse at center, rgb(39 131 77 / 0.35), transparent 65%)', filter: 'blur(2cqw)' }}
          />
          <p className="js-in js-project relative font-regal text-[1.9cqw] font-bold uppercase tracking-[1.05em] text-doom-silver/80 [margin-right:-1.05em]">
            Project
          </p>
          <h1 className="relative font-regal text-[10.5cqw] font-black uppercase leading-[0.95] tracking-[0.06em]" aria-label={`Project ${TITLE}`}>
            {/* Capa 1: letras que se revelan una a una (color sólido) */}
            <span className="js-chars block text-doom-silver" aria-hidden style={{ textShadow: '0 0 2cqw rgb(39 131 77 / 0.5)' }}>
              {TITLE.split('').map((ch, i) => (
                <span key={i} className="js-in js-char inline-block" style={{ transformOrigin: '50% 100%' }}>
                  {ch}
                </span>
              ))}
            </span>
            {/* Capa 2: acabado metálico (background-clip no atraviesa hijos transformados) */}
            <span
              className="js-in js-metal text-metal absolute inset-0 block"
              aria-hidden
              style={{ filter: 'drop-shadow(0 0.3cqw 1.6cqw rgb(0 0 0 / 0.8))' }}
            >
              {TITLE}
            </span>
          </h1>
        </div>

        <div className="js-in js-rule js-fadeout mt-[3cqh] h-px w-[34cqw] bg-gradient-to-r from-transparent via-doom-silver/60 to-transparent" />

        <p className="js-in js-tagline js-fadeout mt-[3cqh] max-w-[52cqw] font-body text-[1.55cqw] font-light italic text-doom-silver/85">
          Todo lo que necesitas saber antes de que los universos colisionen.
        </p>

        <button
          type="button"
          onClick={start}
          onMouseEnter={() => ready && audio.sfx('hover')}
          className="js-in js-btn js-fadeout group relative mt-[6.5cqh] flex items-center gap-[1.4cqw] px-[2.4cqw] py-[1.4cqh]"
        >
          <span className="js-btn-line h-px w-[5cqw] origin-right bg-doom-emerald" />
          <span className="relative overflow-hidden px-[1.6cqw] py-[1cqh]">
            <span className="absolute inset-0 origin-left scale-x-0 bg-doom-emerald/25 transition-transform duration-500 ease-[var(--ease-cine)] group-hover:scale-x-100" />
            <span className="absolute inset-0 border border-doom-silver/30 transition-colors duration-300 group-hover:border-doom-emerald" />
            <span className="relative font-hud text-[1.25cqw] font-bold uppercase tracking-[0.45em] text-doom-silver transition-colors group-hover:text-white">
              Iniciar experiencia
            </span>
          </span>
          <span className="js-btn-line h-px w-[5cqw] origin-left bg-doom-emerald" />
        </button>
      </div>

      {/* Firma */}
      <p className="js-in js-footer js-fadeout absolute bottom-[4.5cqh] left-1/2 -translate-x-1/2 font-hud text-[0.85cqw] font-semibold uppercase tracking-[0.6em] text-doom-silver/50">
        Fio Edition · 2026
      </p>

      <p className="js-skip pointer-events-none absolute bottom-[4.5cqh] right-[3cqw] font-hud text-[0.75cqw] uppercase tracking-[0.3em] text-doom-silver/60 opacity-0">
        Clic o cualquier tecla para saltar
      </p>

      {/* Destello de transición */}
      <div
        className="js-flash pointer-events-none absolute left-0 top-1/2 h-[2px] w-full -translate-y-1/2 opacity-0"
        style={{ background: 'linear-gradient(90deg, transparent, #27834D 20%, #C4CDC7 50%, #27834D 80%, transparent)', boxShadow: '0 0 2cqw #27834D' }}
      />
    </div>
  )
}
