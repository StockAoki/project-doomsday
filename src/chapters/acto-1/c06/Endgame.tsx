import { useRef } from 'react'
import { setAtmosphere } from '../../../engine/atmosphere'
import { audio } from '../../../engine/audio'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { GauntletArt, GoldDefs } from '../c03/Gauntlet'
import { GemIcon } from '../c03/GemIcon'
import { GEMS, type GemId } from '../c03/gemData'
import { H, SOCKETS, W } from '../c03/gauntletData'
import { CAST_BY_ID, THANOS, type CastMember } from '../c05/cast'
import { CastCard } from '../c05/kit05'
import { NOT_RESTORED } from './story'
import { Narration, VideoSlot, Vitals } from './kit06'
import { useSteps } from './useSteps'

/* ═══════════════════════════════════════════════════════════════
   Escenas 14–18 del Capítulo 06: el chasquido de Hulk, el regreso de
   Thanos de 2014, Cap digno, "Avengers… Assemble" y la batalla final.
   ═══════════════════════════════════════════════════════════════ */

const ALL_GEMS: GemId[] = GEMS.map((g) => g.id)

/** Guantelete de Stark: mismo dibujo base que el de Thanos, tintado plata y rojo. */
export function StarkGauntlet({ gems, className = '' }: { gems: GemId[]; className?: string }) {
  return (
    <div className={`${/\b(absolute|fixed)\b/.test(className) ? '' : 'relative'} ${className}`}>
      <div className="relative h-full" style={{ aspectRatio: `${W} / ${H}` }}>
        <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full overflow-visible" style={{ filter: 'grayscale(1) brightness(1.25) sepia(0.6) hue-rotate(-45deg) saturate(2.2)' }} aria-hidden>
          <GoldDefs />
          <GauntletArt />
        </svg>
        {GEMS.map((g) => {
          const s = SOCKETS[g.id]
          return (
            <span key={g.id} className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-black/70" style={{ left: `${(s.x / W) * 100}%`, top: `${(s.y / H) * 100}%`, width: `${((s.r * 2.3) / W) * 100}%`, aspectRatio: '1' }}>
              {gems.includes(g.id) && (
                <span data-sg={g.id} className="absolute inset-[-14%]">
                  <GemIcon gem={g} className="size-full" />
                </span>
              )}
            </span>
          )
        })}
      </div>
    </div>
  )
}

/* ───────────── Escena 14 · El chasquido de Hulk ───────────── */

export const HULK_STEPS = 6

const RESTORED = ['spider', 'strange', 'panther', 'wanda', 'bucky', 'falcon', 'star-lord', 'fury']

export function HulkSnap({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useSteps(root, step, ({ tl, q, reached, reduced, instant }) => {
    if (reached(0)) tl.fromTo(q('[data-sg]'), { autoAlpha: 0, scale: 3, y: -40 }, { autoAlpha: 1, scale: 1, y: 0, duration: 0.8, stagger: 0.35, ease: 'power3.out' }).add(() => !instant && audio.sfx('unlock'), '<')
    if (reached(1)) tl.fromTo(q('.js-gamma'), { scaleX: 0 }, { scaleX: 1, duration: 1.6, transformOrigin: 'left center' })
    if (reached(2)) {
      tl.to(q('.js-gaunt'), { scale: 1.08, duration: 0.6, ease: 'power2.in' })
        .add(() => {
          if (!instant) audio.sfx('impact')
          setAtmosphere({ energy: 1 })
        })
        .fromTo(q('.js-flash'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.12 })
        .to(q('.js-flash'), { autoAlpha: 0, duration: reduced ? 0.3 : 2.2 })
        .to(q('.js-gaunt'), { scale: 1, duration: 0.6 }, '<')
        .fromTo(q('.js-arm'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8 }, '<0.6')
        .add(() => setAtmosphere({ energy: 0.15 }))
    }
    if (reached(3)) tl.to(q('.js-left'), { autoAlpha: 0, x: -40, duration: 0.6 }).fromTo(q('.js-vital'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.18 }).fromTo(q('.js-beat-line'), { strokeDashoffset: 320 }, { strokeDashoffset: 0, duration: 1.4, stagger: 0.18 }, '<0.3')
    if (reached(4)) tl.to(q('.js-vitals'), { autoAlpha: 0, duration: 0.6 }).fromTo(q('.js-lost'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.2, stagger: 0.3 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <div className="js-left absolute left-[8cqw] top-[12cqh] flex h-[64cqh] items-end gap-[3cqw]">
        <div className="js-gaunt relative h-full">
          <StarkGauntlet gems={ALL_GEMS} className="h-full" />
          <p className="mt-[1cqh] text-center font-hud text-[0.8cqw] font-bold uppercase tracking-[0.3em] text-[#FF8A7A]">Guantelete Stark · nanotecnología</p>
        </div>
        <div className={`mb-[6cqh] w-[22cqw] ${step >= 1 ? '' : 'invisible'}`}>
          <p className="font-hud text-[0.75cqw] font-bold uppercase tracking-[0.3em] text-[#7CFF4F]">Radiación gamma del chasquido</p>
          <div className="mt-[1cqh] h-[1.6cqh] w-full bg-white/10">
            <div className="js-gamma h-full w-full" style={{ background: 'linear-gradient(90deg, #3a8a20, #7CFF4F, #ffffff)' }} />
          </div>
          <p className="mt-[1cqh] font-body text-[1.05cqw] leading-snug text-white/80">Casi toda la energía es gamma. El único cuerpo capaz de aguantarla es el de Hulk.</p>
          <p className="js-arm invisible mt-[2cqh] border-l-[0.2cqw] border-[#7CFF4F] pl-[0.8cqw] font-body text-[1.05cqw] text-white/80">Sobrevive… pero su brazo derecho queda gravemente quemado.</p>
        </div>
      </div>
      <div className="js-vitals pointer-events-none absolute right-[6cqw] top-[14cqh] grid w-[44cqw] grid-cols-2 gap-x-[1.6cqw] gap-y-[1.4cqh]">
        {RESTORED.map((id) => (
          <div key={id} className="js-vital invisible flex items-center gap-[0.8cqw] border border-[#34D399]/30 bg-black/60 px-[0.8cqw] py-[0.6cqh]">
            <CastCard c={CAST_BY_ID[id]} className="h-[7cqh] w-[5cqw] shrink-0" />
            <div className="min-w-0 flex-1">
              <p className="font-hud text-[0.62cqw] font-bold uppercase tracking-[0.25em] text-[#34D399]">Constantes vitales</p>
              {step >= 3 && <Vitals alive className="h-[3.4cqh] w-full" />}
            </div>
          </div>
        ))}
      </div>
      {step >= 4 && (
        <div className="absolute right-[6cqw] top-[18cqh] w-[44cqw]">
          <p className="js-lost invisible font-hud text-[0.85cqw] font-bold uppercase tracking-[0.35em] text-white/60">No regresan</p>
          <div className="mt-[1.4cqh] grid grid-cols-3 gap-[1cqw]">
            {NOT_RESTORED.slice(0, 3).map((n) => (
              <div key={n.id} className="js-lost invisible border border-white/15 bg-black/70 px-[0.8cqw] py-[1.2cqh]">
                <p className="font-display text-[1.25cqw] uppercase leading-none text-white/85">{n.name}</p>
                <Vitals alive={false} className="mt-[1cqh] h-[3cqh] w-full" />
                <p className="mt-[0.6cqh] font-body text-[0.9cqw] leading-snug text-white/60">{n.note}</p>
              </div>
            ))}
          </div>
          <p className="js-lost invisible mt-[1.6cqh] font-body text-[1.05cqw] italic text-white/65">El chasquido de Hulk devuelve a los desintegrados. No resucita a quien murió de otra forma.</p>
        </div>
      )}
      <div className="js-flash invisible pointer-events-none absolute inset-0 bg-white" />
      <Narration
        place="bottom-center"
        color="#7CFF4F"
        step={step}
        lines={[
          { t: 'Seis gemas', d: 'Tony, Bruce y Rocket construyen un guantelete nuevo con nanotecnología de Stark.' },
          { t: '¿Quién chasquea?', d: 'Thor se ofrece, pero no está bien. Bruce insiste: está hecho para soportarlo.' },
          { t: 'El chasquido de Hulk', d: 'Bruce desea que vuelvan todos los que desaparecieron hace cinco años.' },
          { t: 'Funciona', d: 'Por todo el universo, quienes se convirtieron en polvo vuelven a estar vivos.' },
          { t: 'Pero no todos', d: 'Natasha, Vision y el Loki de Infinity War no vuelven: no fueron desintegrados.' },
          { t: 'Un segundo de alegría', d: 'Y justo entonces, el complejo de los Avengers empieza a temblar…' },
        ]}
      />
    </div>
  )
}

/* ───────────── Escena 15 · Vuelve Thanos (2014) ───────────── */

export const RETURN_STEPS = 5

function ThanosFile({ year, state, lines, color, cls }: { year: string; state: string; lines: string[]; color: string; cls: string }) {
  return (
    <div className={`${cls} w-[24cqw] border-2 bg-black/75 px-[1.4cqw] py-[1.6cqh]`} style={{ borderColor: color }}>
      <p className="font-hud text-[0.75cqw] font-bold uppercase tracking-[0.35em]" style={{ color }}>
        Thanos · {year}
      </p>
      <p className="mt-[0.6cqh] font-display text-[1.8cqw] uppercase leading-none text-white">{state}</p>
      <ul className="mt-[1.2cqh] space-y-[0.6cqh]">
        {lines.map((l) => (
          <li key={l} className="font-body text-[1cqw] leading-snug text-white/80">
            · {l}
          </li>
        ))}
      </ul>
    </div>
  )
}

export function ThanosReturns({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useSteps(root, step, ({ tl, q, reached, reduced, instant }) => {
    if (reached(0)) tl.fromTo(q('.js-compound'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.4 })
    if (reached(1)) tl.fromTo(q('.js-ship'), { y: -300, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: reduced ? 0.3 : 2.4, ease: 'power2.out' })
    if (reached(2)) {
      tl.add(() => {
        if (!instant) {
          audio.sfx('alarm')
          audio.sfx('impact')
        }
        setAtmosphere({ energy: 0.9 })
      })
        .fromTo(q('.js-missile'), { y: -200, autoAlpha: 1 }, { y: 420, duration: 0.6, stagger: 0.1, ease: 'power2.in' })
        .to(q('.js-compound'), { y: 8, duration: 0.05, repeat: reduced ? 0 : 9, yoyo: true }, '<0.4')
        .to(q('.js-building'), { scaleY: 0.25, transformOrigin: 'bottom', duration: 1.2, ease: 'power3.in' }, '<')
        .fromTo(q('.js-fire'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6 }, '<0.4')
        .add(() => setAtmosphere({ energy: 0.4 }))
    }
    if (reached(3)) tl.to(q('.js-compound'), { filter: 'brightness(0.35)', duration: 0.8 }).fromTo(q('.js-tf'), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.3 })
    if (reached(4)) tl.to(q('.js-tf'), { autoAlpha: 0, duration: 0.5 }).fromTo(q('.js-trio > *'), { autoAlpha: 0, x: -30 }, { autoAlpha: 1, x: 0, duration: 0.6, stagger: 0.2 }).fromTo(q('.js-titan'), { autoAlpha: 0, scale: 1.2 }, { autoAlpha: 1, scale: 1, duration: 1 }, '<')
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="js-compound invisible absolute inset-0 h-full w-full" aria-hidden>
        <rect width="1600" height="900" fill="#1c2430" />
        <rect y="700" width="1600" height="200" fill="#202a1c" />
        <g className="js-building">
          <rect x="520" y="420" width="560" height="280" fill="#c9d1da" />
          <rect x="700" y="340" width="200" height="80" fill="#b0b8c2" />
          <text x="800" y="395" textAnchor="middle" fill="#5a6a80" fontSize="44" className="font-display">
            A
          </text>
          {Array.from({ length: 8 }, (_, i) => (
            <rect key={i} x={548 + i * 66} y="470" width="40" height="60" fill="#7a8a9a" />
          ))}
        </g>
        <g className="js-ship" opacity="0">
          <path d="M500 60 Q800 -20 1100 60 L1040 120 L560 120 Z" fill="#3a2a40" stroke="#6a4a7a" strokeWidth="4" />
          <circle cx="800" cy="90" r="16" fill="#E0B44A" />
        </g>
        {[620, 720, 840, 960].map((x) => (
          <rect key={x} className="js-missile" x={x} y="140" width="6" height="40" fill="#ffb060" opacity="0" />
        ))}
        <g className="js-fire" opacity="0">
          <ellipse cx="800" cy="690" rx="420" ry="60" fill="#ff7a2a" opacity="0.6" />
          <ellipse cx="800" cy="680" rx="260" ry="90" fill="#ffd07a" opacity="0.35" />
        </g>
      </svg>
      <div className="absolute inset-x-0 top-[16cqh] flex justify-center gap-[3cqw]">
        <ThanosFile cls="js-tf invisible" year="2018 · Infinity War" state="Fallecido" color="#8a7a6a" lines={['Hizo el chasquido', 'Destruyó las gemas', 'Thor lo mató en 2018']} />
        <ThanosFile cls="js-tf invisible" year="2014 · viene del pasado" state="Activo" color={THANOS.gold} lines={['Todavía no ha hecho el chasquido', 'Ha visto el futuro en los recuerdos de Nebula', 'Trae a todo su ejército']} />
      </div>
      <div className="js-trio absolute left-[8cqw] top-[18cqh] flex flex-col gap-[1.4cqh]">
        {['iron-man', 'thor', 'cap'].map((id) => (
          <CastCard key={id} c={CAST_BY_ID[id]} className="invisible h-[14cqh] w-[10cqw]" />
        ))}
      </div>
      <div className="js-titan invisible absolute right-[10cqw] top-[16cqh] text-right">
        <p className="font-hud text-[0.8cqw] font-bold uppercase tracking-[0.35em] text-[#E0B44A]">3 contra 1</p>
        <p className="mt-[0.6cqh] font-display text-[4cqw] uppercase leading-none text-white">Thanos</p>
        <p className="mt-[1cqh] max-w-[30cqw] font-body text-[1.1cqw] text-white/75">Ni Iron Man, ni Thor con Stormbreaker y Mjolnir, ni el Capitán América pueden con él. Su escudo acaba partido.</p>
      </div>
      <Narration
        color={THANOS.gold}
        step={step}
        lines={[
          { k: 'Complejo de los Avengers', t: 'Calma', d: 'Clint recibe una llamada de su esposa: su familia ha vuelto.' },
          { k: 'Nebula de 2014', t: 'Abre la puerta', d: 'La impostora usa la máquina del tiempo para traer la nave de Thanos al presente.' },
          { k: 'Sin aviso', t: 'Bombardeo', d: 'La nave destruye el complejo con todos dentro.' },
          { k: 'Importante', t: '¿Qué Thanos es este?', d: 'No es el que ganó y murió: es su versión de 2014, más joven. Sabe que sus planes fracasarán… y decide destruir el universo entero para reconstruirlo.' },
          { k: 'Entre las ruinas', t: 'Los tres grandes', d: 'Tony, Thor y Steve se enfrentan solos a Thanos.' },
        ]}
      />
    </div>
  )
}

/* ───────────── Escena 16 · Cap es digno ───────────── */

export const WORTHY_STEPS = 4

export function CapWorthy({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useSteps(root, step, ({ tl, q, reached, reduced, instant }) => {
    if (reached(0)) tl.fromTo(q('.js-rule'), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.3 })
    if (reached(1)) {
      tl.to(q('.js-rules'), { autoAlpha: 0, duration: 0.6 })
        .fromTo(q('.js-stage'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1 })
        .to(q('.js-mj'), { x: 4, duration: 0.05, repeat: reduced ? 0 : 15, yoyo: true })
    }
    if (reached(2)) {
      tl.to(q('.js-mj'), { x: 0, duration: 0.01 })
        .to(q('.js-mj'), { x: -720, y: -90, rotation: -540, duration: reduced ? 0.3 : 0.9, ease: 'power3.in', svgOrigin: '1180 700' })
        .add(() => {
          if (!instant) {
            audio.sfx('thunder')
            audio.sfx('impact')
          }
          setAtmosphere({ energy: 1 })
        })
        .fromTo(q('.js-bolt'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.07, repeat: 7, yoyo: true, stagger: 0.05 })
        .fromTo(q('.js-knew'), { autoAlpha: 0, scale: 1.4 }, { autoAlpha: 1, scale: 1, duration: 0.6 })
        .add(() => setAtmosphere({ energy: 0.35 }))
    }
    if (reached(3)) tl.to(q('.js-knew'), { autoAlpha: 0, duration: 0.4 }).fromTo(q('.js-fight'), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.8 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <div className="js-rules absolute inset-x-[8cqw] top-[12cqh] grid grid-cols-2 gap-[2cqw]">
        <div className="js-rule invisible border border-[#9FD3FF]/40 bg-black/60 px-[1.6cqw] py-[2cqh]">
          <p className="font-hud text-[0.75cqw] font-bold uppercase tracking-[0.35em] text-[#9FD3FF]">Thor (2011) · Capítulo 01</p>
          <p className="mt-[1.2cqh] font-regal text-[1.7cqw] italic leading-snug text-white">«Quien sostenga este martillo, si es digno, poseerá el poder de Thor.»</p>
          <p className="mt-[1.2cqh] font-body text-[1cqw] text-white/70">Odín lo encantó: solo alguien digno puede levantarlo.</p>
        </div>
        <div className="js-rule invisible border border-[#4F86FF]/40 bg-black/60 px-[1.6cqw] py-[2cqh]">
          <p className="font-hud text-[0.75cqw] font-bold uppercase tracking-[0.35em] text-[#4F86FF]">La era de Ultrón (2015) · Capítulo 04</p>
          <p className="mt-[1.2cqh] font-regal text-[1.7cqw] italic leading-snug text-white">En la fiesta, todos lo intentan. Solo Steve lo mueve… un poco.</p>
          <p className="mt-[1.2cqh] font-body text-[1cqw] text-white/70">Thor se puso nervioso. Steve no insistió.</p>
        </div>
      </div>
      <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="js-stage invisible absolute inset-0 h-full w-full" aria-hidden>
        <rect width="1600" height="900" fill="#14110f" />
        <rect y="760" width="1600" height="140" fill="#0c0a09" />
        <g fill="#0a0808">
          <path d="M420 760 L430 560 Q440 520 470 520 Q500 520 508 560 L516 760 Z" />
          <circle cx="468" cy="494" r="24" />
          <path d="M380 600 A50 50 0 0 1 380 700" stroke="#4F86FF" strokeWidth="10" fill="none" opacity="0.6" />
        </g>
        <g fill="#2a1a40">
          <path d="M1260 760 L1270 500 Q1282 450 1330 450 Q1378 450 1388 500 L1398 760 Z" />
          <circle cx="1328" cy="418" r="34" />
        </g>
        <g className="js-mj">
          <rect x="1150" y="680" width="60" height="34" rx="4" fill="#9aa3ad" stroke="#dfe6ee" />
          <rect x="1176" y="714" width="8" height="40" fill="#6a4a2a" />
        </g>
        {[0, 1, 2].map((i) => (
          <path key={i} className="js-bolt" d={`M${420 + i * 50} 0 L${400 + i * 50} 200 L${440 + i * 50} 220 L${460 + i * 40} 520`} fill="none" stroke="#dff4ff" strokeWidth="5" opacity="0" style={{ filter: 'drop-shadow(0 0 12px #9FD3FF)' }} />
        ))}
      </svg>
      <p className="js-knew invisible pointer-events-none absolute inset-x-0 top-[12cqh] text-center font-display text-[4.4cqw] uppercase text-[#dff4ff]" style={{ textShadow: '0 0 2cqw #9FD3FF' }}>
        «¡Lo sabía!»
      </p>
      <p className="js-fight invisible absolute right-[6cqw] top-[14cqh] max-w-[32cqw] text-right font-body text-[1.25cqw] text-white/85">Escudo en una mano, Mjolnir en la otra. Por primera vez, alguien hace retroceder a Thanos.</p>
      <Narration
        color="#9FD3FF"
        step={step}
        lines={[
          { k: 'Recuerda', t: 'Las reglas de Mjolnir', d: 'El martillo de Thor solo obedece a quien es digno de él.' },
          { k: 'Thanos aplasta a Thor', t: 'El martillo tiembla', d: 'Mjolnir, en el suelo, empieza a moverse… pero no va hacia Thor.' },
          { k: 'Steve Rogers', t: 'Es digno', d: 'El martillo vuela a la mano del Capitán América. Llama al rayo.' },
          { k: 'Por fin', t: 'El Capitán contraataca', d: 'Durante unos segundos, Steve parece capaz de ganar solo.' },
        ]}
      />
    </div>
  )
}

/* ───────────── Escena 17 · Avengers… Assemble ───────────── */

export const ASSEMBLE_STEPS = 6

const EXTRA: Record<string, CastMember> = {
  valkyrie: { id: 'valkyrie', name: 'Valkyrie', mono: 'VK', color: '#E8E1D0', fate: 'survivor' },
  wasp: { id: 'wasp', name: 'The Wasp', mono: 'WP', color: '#F2C14E', fate: 'vanished' },
  carol: { id: 'carol', name: 'Captain Marvel', mono: 'CM', color: '#F2B33D', fate: 'survivor' },
}

const PORTALS: { c: CastMember; who: string; x: number; y: number; s: number }[] = [
  { c: CAST_BY_ID.panther, who: 'Wakanda', x: 20, y: 30, s: 1.15 },
  { c: CAST_BY_ID.strange, who: 'Hechiceros de Kamar-Taj', x: 38, y: 22, s: 1 },
  { c: CAST_BY_ID.spider, who: 'Spider-Man', x: 56, y: 26, s: 0.95 },
  { c: CAST_BY_ID['star-lord'], who: 'Guardianes de la Galaxia', x: 74, y: 22, s: 1 },
  { c: CAST_BY_ID.falcon, who: 'Falcon', x: 86, y: 40, s: 0.9 },
  { c: CAST_BY_ID.bucky, who: 'Bucky', x: 12, y: 52, s: 0.9 },
  { c: CAST_BY_ID.wanda, who: 'Wanda', x: 30, y: 50, s: 1.05 },
  { c: EXTRA.valkyrie, who: 'Valkyrie y Asgard', x: 66, y: 50, s: 0.95 },
  { c: EXTRA.wasp, who: 'The Wasp', x: 82, y: 64, s: 0.8 },
  { c: EXTRA.carol, who: 'Captain Marvel', x: 48, y: 10, s: 0.85 },
]

export function Assemble({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useSteps(root, step, ({ tl, q, reached, reduced, instant }) => {
    if (reached(0)) {
      deferAtmosphere({ intensity: 0.15, energy: 0, fog: 0.85 })
      tl.fromTo(q('.js-army'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 2 }).fromTo(q('.js-steve'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.4 }, '<0.6')
    }
    if (reached(1)) tl.fromTo(q('.js-radio'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6 }).add(() => !instant && audio.sfx('scan'))
    if (reached(2)) {
      tl.to(q('.js-radio'), { autoAlpha: 0, duration: 0.4 })
        .add(() => {
          if (!instant) audio.sfx('reveal')
          setAtmosphere({ intensity: 0.6, energy: 0.6, palette: { primary: '#8a5a10', secondary: '#1a1004', accent: '#FFD27A', glow: '#F2B33D', base: '#070502' } })
        })
        .fromTo(q('.js-portal'), { autoAlpha: 0, scale: 0 }, { autoAlpha: 1, scale: 1, duration: reduced ? 0.3 : 0.9, stagger: reduced ? 0.05 : 0.32, ease: 'back.out(1.6)' })
    }
    if (reached(3)) tl.to(q('.js-army'), { autoAlpha: 0.35, duration: 1 }).fromTo(q('.js-who'), { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.12 }, '<')
    if (reached(4)) tl.to(q('.js-who'), { autoAlpha: 0, duration: 0.4 }).to(q('.js-portal'), { autoAlpha: 0.28, duration: 1 }, '<').fromTo(q('.js-av'), { autoAlpha: 0, letterSpacing: '0.6em' }, { autoAlpha: 1, letterSpacing: '0.15em', duration: reduced ? 0.3 : 2.4 })
    if (reached(5)) tl.fromTo(q('.js-as'), { autoAlpha: 0, scale: 1.5 }, { autoAlpha: 1, scale: 1, duration: 0.5, ease: 'power4.out' }).add(() => !instant && audio.sfx('impact'), '<0.3')
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="js-army invisible absolute inset-0 h-full w-full" aria-hidden>
        <rect width="1600" height="900" fill="#100c0a" />
        {Array.from({ length: 70 }, (_, i) => {
          const x = 900 + ((i * 97) % 700)
          const y = 560 + ((i * 53) % 180)
          const s = 0.4 + (y - 560) / 300
          return <path key={i} d={`M${x} ${y} l${-8 * s} ${60 * s} l${16 * s} 0 Z M${x} ${y - 6 * s} m-${6 * s} 0 a${6 * s} ${6 * s} 0 1 0 ${12 * s} 0 a${6 * s} ${6 * s} 0 1 0 -${12 * s} 0`} fill="#2a1a2e" />
        })}
        <path d="M1300 160 Q1450 120 1600 170 L1600 260 L1300 240 Z" fill="#2a1a40" opacity="0.8" />
      </svg>
      <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="js-steve invisible absolute inset-0 h-full w-full" aria-hidden>
        <g fill="#0a0808">
          <path d="M300 760 L310 560 Q318 524 346 524 Q374 524 382 560 L392 760 Z" />
          <circle cx="346" cy="498" r="22" />
          <path d="M252 640 A44 44 0 0 1 280 580 L300 600 A30 30 0 0 0 282 650 Z" fill="#4F86FF" opacity="0.7" />
        </g>
      </svg>
      <p className="js-radio invisible absolute left-[8cqw] top-[24cqh] border-l-[0.25cqw] border-[#C24A3A] bg-black/70 px-[1.2cqw] py-[1.2cqh] font-hud text-[1.1cqw] font-bold uppercase tracking-[0.2em] text-white/90">
        <span className="text-[#C24A3A]">Radio ·</span> «Cap… ¿me oyes? Soy Sam. A tu izquierda.»
      </p>
      {PORTALS.map((p) => (
        <div key={p.c.id} className="js-portal invisible absolute -translate-x-1/2" style={{ left: `${p.x}%`, top: `${p.y}%`, width: `${9 * p.s}cqw` }}>
          <div className="relative aspect-square">
            <div className="absolute inset-0 rounded-full border-[0.35cqw] border-dashed border-[#FFC24A]" style={{ animation: 'spin-slow 8s linear infinite', boxShadow: '0 0 2cqw #F2B33D, inset 0 0 1.6cqw #F2B33D' }} />
            <div className="absolute inset-[14%] overflow-hidden rounded-full">
              <CastCard c={p.c} className="h-full w-full" />
            </div>
          </div>
          <p className="js-who invisible mt-[0.6cqh] text-center font-hud text-[0.65cqw] font-bold uppercase tracking-[0.15em] text-[#FFD27A]">{p.who}</p>
        </div>
      ))}
      <div className="pointer-events-none absolute inset-x-0 bottom-[22cqh] text-center">
        <p className="js-av invisible font-display text-[4.6cqw] uppercase text-white" style={{ textShadow: '0 0 2cqw #F2B33D' }}>
          Avengers…
        </p>
        <p className="js-as invisible font-display text-[7cqw] uppercase leading-none text-[#FFD27A]" style={{ textShadow: '0 0 3cqw #F2B33D' }}>
          Assemble.
        </p>
      </div>
      <VideoSlot src="videos/acto-1/c06/avengers-assemble.mp4" label="Ver la escena" />
      {step < 4 && (
        <Narration
          color="#F2B33D"
          step={step}
          lines={[
            { k: 'Steve, solo', t: 'Contra un ejército', d: 'Con el escudo roto, Steve se levanta frente a todas las tropas de Thanos.' },
            { k: 'Radio', t: 'Una voz', d: 'Sam: "A tu izquierda" — lo mismo que Steve le decía cuando se conocieron corriendo.' },
            { k: 'Portales dorados', t: 'Llegan todos', d: 'Los hechiceros de Strange abren portales. Los que volvieron con el chasquido de Hulk llegan a la batalla.' },
            { k: 'Todos juntos', t: 'Cada historia del Acto I', d: 'Wakanda, Kamar-Taj, los Guardianes, Asgard… todo lo que has visto en estos capítulos, en un solo lugar.' },
          ]}
        />
      )}
    </div>
  )
}

/* ───────────── Escena 18 · La batalla final ───────────── */

export const BATTLE_STEPS = 5

const RELAY = [
  { who: 'Hawkeye', color: '#B48CFF' },
  { who: 'Black Panther', color: '#9B6BFF' },
  { who: 'Spider-Man', color: '#E33B3B' },
  { who: 'Captain Marvel', color: '#F2B33D' },
]

export function FinalBattle({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useSteps(root, step, ({ tl, q, reached, reduced, instant }) => {
    const show = (sel: string) => tl.to(q('.js-panel'), { autoAlpha: 0, duration: 0.4 }).fromTo(q(sel), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.7 })
    if (reached(0)) {
      tl.fromTo(q('.js-relay'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5 })
        .fromTo(q('.js-r-node'), { autoAlpha: 0, scale: 0.5 }, { autoAlpha: 1, scale: 1, duration: 0.5, stagger: 0.5 })
        .fromTo(q('.js-r-line'), { scaleX: 0 }, { scaleX: 1, duration: 0.5, stagger: 0.5, transformOrigin: 'left center' }, '<0.25')
        .fromTo(q('.js-r-glove'), { left: '8%' }, { left: '92%', duration: reduced ? 0.3 : 2.4, ease: 'none' }, '<')
    }
    if (reached(1)) show('.js-wanda')
    if (reached(2)) {
      show('.js-carol')
      tl.fromTo(q('.js-beam'), { scaleY: 0 }, { scaleY: 1, duration: 0.5, transformOrigin: 'bottom' })
        .add(() => !instant && audio.sfx('impact'))
        .to(q('.js-sanctuary'), { autoAlpha: 0, scale: 1.3, duration: 0.8 })
    }
    if (reached(3)) show('.js-grab')
    if (reached(4)) {
      show('.js-one')
      tl.fromTo(q('.js-fut'), { strokeDashoffset: 1400 }, { strokeDashoffset: 0, duration: 0.8, stagger: 0.02 })
        .to(q('.js-fut'), { opacity: 0.08, duration: 1 })
        .fromTo(q('.js-win'), { strokeDashoffset: 1400 }, { strokeDashoffset: 0, duration: reduced ? 0.3 : 1.8 }, '<')
        .fromTo(q('.js-finger'), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.8 })
        .add(() => !instant && audio.sfx('reveal'), '<')
    }
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <div className="js-relay invisible js-panel absolute inset-x-[8cqw] top-[22cqh]">
        <p className="font-hud text-[0.85cqw] font-bold uppercase tracking-[0.4em] text-[#FF8A7A]">El relevo del guantelete</p>
        <p className="mt-[0.6cqh] font-body text-[1.1cqw] text-white/70">Hay que devolver las gemas a la máquina del tiempo (la furgoneta de Scott) antes de que Thanos las recupere.</p>
        <div className="relative mt-[6cqh] flex items-center justify-between">
          {RELAY.map((r, i) => (
            <div key={r.who} className="relative flex flex-1 items-center">
              <div className="js-r-node invisible z-10 grid size-[6cqw] shrink-0 place-items-center rounded-full border-2 bg-black/70" style={{ borderColor: r.color }}>
                <span className="text-center font-hud text-[0.65cqw] font-bold uppercase leading-tight text-white">{r.who}</span>
              </div>
              {i < RELAY.length - 1 && <div className="js-r-line h-[0.3cqh] flex-1 bg-white/40" />}
            </div>
          ))}
          <span className="js-r-glove absolute top-1/2 size-[2.4cqw] -translate-x-1/2 -translate-y-[180%] rounded-full" style={{ background: 'radial-gradient(circle, #fff, #FF8A7A 60%, transparent)', boxShadow: '0 0 1.6cqw #FF8A7A' }} />
        </div>
      </div>
      <div className="js-wanda js-panel invisible absolute inset-x-[10cqw] top-[18cqh] grid grid-cols-[1fr_auto] items-center gap-[3cqw]">
        <div>
          <p className="font-hud text-[0.85cqw] font-bold uppercase tracking-[0.4em] text-[#E0315C]">Wanda contra Thanos</p>
          <p className="mt-[1cqh] font-regal text-[2.4cqw] italic leading-tight text-white">«Me lo quitaste todo.»</p>
          <p className="mt-[1cqh] font-regal text-[1.6cqw] italic leading-tight text-white/60">— «Ni siquiera sé quién eres.»</p>
          <p className="mt-[2cqh] max-w-[44cqw] font-body text-[1.15cqw] text-white/80">Este Thanos es el de 2014: no recuerda haber matado a Vision. Wanda lo levanta en el aire y le arranca la armadura. Él tiene que ordenar a su nave disparar contra su propio ejército para soltarse.</p>
        </div>
        <CastCard c={CAST_BY_ID.wanda} className="h-[30cqh] w-[20cqw]" />
      </div>
      <div className="js-carol js-panel invisible absolute inset-0">
        <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
          <g className="js-sanctuary" style={{ transformOrigin: '1000px 200px' }}>
            <path d="M700 160 Q1000 80 1300 160 L1240 240 L760 240 Z" fill="#3a2a40" stroke="#6a4a7a" strokeWidth="4" />
          </g>
          <rect className="js-beam" x="992" y="240" width="16" height="660" fill="#FFD27A" style={{ filter: 'drop-shadow(0 0 16px #F2B33D)' }} />
        </svg>
        <div className="absolute left-[8cqw] top-[24cqh] max-w-[36cqw]">
          <p className="font-hud text-[0.85cqw] font-bold uppercase tracking-[0.4em] text-[#F2B33D]">Captain Marvel</p>
          <p className="mt-[1cqh] font-display text-[2.6cqw] uppercase leading-none text-white">Atraviesa la nave</p>
          <p className="mt-[1.4cqh] font-body text-[1.15cqw] text-white/80">Carol llega del espacio y destruye ella sola la nave nodriza de Thanos, la Sanctuary II.</p>
        </div>
      </div>
      <div className="js-grab js-panel invisible absolute inset-x-[10cqw] top-[22cqh] text-center">
        <p className="font-hud text-[0.85cqw] font-bold uppercase tracking-[0.4em] text-[#E0B44A]">El guantelete, en peligro</p>
        <p className="mx-auto mt-[1.4cqh] max-w-[60cqw] font-body text-[1.35cqw] leading-snug text-white/85">Thanos derriba a Carol de un cabezazo y se pone el guantelete. Tony se lanza a por él… y no lo consigue. Thanos lo aparta.</p>
      </div>
      <div className="js-one js-panel invisible absolute inset-0">
        <svg viewBox="0 0 1600 900" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
          {Array.from({ length: 24 }, (_, i) => (
            <path key={i} className="js-fut" d={`M200 450 Q600 ${450 + (i - 12) * 6} 1400 ${120 + i * 28}`} fill="none" stroke="#2FE07A" strokeWidth="1.5" strokeDasharray="1400" opacity="0.7" />
          ))}
          <path className="js-win" d="M200 450 Q700 470 1400 470" fill="none" stroke="#ffe07a" strokeWidth="4" strokeDasharray="1400" style={{ filter: 'drop-shadow(0 0 10px #ffe07a)' }} />
        </svg>
        <div className="js-finger invisible absolute right-[8cqw] top-[16cqh] text-right">
          <p className="font-hud text-[0.85cqw] font-bold uppercase tracking-[0.4em] text-[#2FE07A]">Doctor Strange · Capítulo 05</p>
          <p className="mt-[0.6cqh] font-display text-[2.4cqw] uppercase leading-none text-white">14.000.605 futuros</p>
          <p className="mt-[0.4cqh] font-display text-[5cqw] leading-none text-[#ffe07a]">→ 1</p>
          <p className="mt-[1.4cqh] max-w-[30cqw] font-body text-[1.1cqw] text-white/80">Tony mira a Strange. Él levanta un solo dedo: es el único futuro en el que ganan. Por eso le dio la Gema del Tiempo a Thanos para salvar a Tony en Titán.</p>
        </div>
      </div>
      <Narration
        color="#FF8A7A"
        step={step}
        lines={[
          { k: 'Todos contra Thanos', t: 'Pásalo', d: 'El guantelete pasa de mano en mano por el campo de batalla.' },
          { k: 'Wanda', t: 'La venganza de Wanda', d: 'Es la primera que pone a Thanos contra las cuerdas de verdad.' },
          { k: 'Carol Danvers', t: 'Llega Captain Marvel', d: 'La heroína del busca de Fury, justo a tiempo.' },
          { k: 'El peor momento', t: 'Thanos lo tiene', d: 'Con el guantelete en la mano, solo le falta chasquear.' },
          { k: 'Una oportunidad', t: 'El único futuro', d: 'Tony entiende lo que tiene que hacer.' },
        ]}
      />
    </div>
  )
}
