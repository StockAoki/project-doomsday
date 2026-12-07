import { useRef, useState } from 'react'
import { audio } from '../../../engine/audio'
import { useStore } from '../../../lib/createStore'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { StarkGauntlet } from '../../acto-1/c06/Endgame'
import { Face, ShieldIcon } from '../../acto-3/c12/kit12'
import { CAST } from '../../acto-3/c12/data12'
import { useBeats } from '../../acto-3/c12/useBeats'
import { OriginTag } from '../../shared/doom/OriginTag'
import { LAST_BATTLE, PEGGY_MEMORIES, STEVE_LIFE } from './content18'
import { addTo18, c18, CAP_RED, CAST_DIR18, FORTIES_BG, IVORY, MEDIA18, PAL18, sfx18, WARM } from './data18'
import { Clock, Grain, Head18, Panel18, Photo } from './kit18'

/* ═══════════════════════════════════════════════════════════════
   Escenas 1–3 del Capítulo 18: el hombre fuera de su tiempo (línea
   temporal emocional), Peggy Carter (recuerdos de época) y la
   última batalla de Endgame. Estética nostálgica: azul oscuro,
   rojo, blanco, dorado cálido, sepia, relojes y grano de película.
   ═══════════════════════════════════════════════════════════════ */

const PEGGY = { id: 'peggy-carter', name: 'Peggy Carter', mono: 'PC', color: CAP_RED }

/* ───────────── Escena 1 · El hombre fuera de su tiempo ───────────── */

export const LIFE_STEPS = 5

export function ManOutOfTime({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const { lifeSeen } = useStore(c18)
  const [sel, setSel] = useState('antes')
  const m = STEVE_LIFE.find((x) => x.id === sel)!
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL18.sepia, mode: 'embers', intensity: 0.1 })
      tl.fromTo(q('.js-clock'), { autoAlpha: 0, scale: 0.9 }, { autoAlpha: 0.9, scale: 1, duration: reduced ? 0.3 : 1.6 }, 0).add(() => sfx18('clock'), 0.2)
    }
    if (reached(1)) tl.fromTo(q('.js-track-a'), { scaleX: 0 }, { scaleX: 1, transformOrigin: 'left center', duration: reduced ? 0.2 : 1.2 }, 0)
    if (reached(2)) {
      deferAtmosphere({ palette: PAL18.forties, mode: 'embers', intensity: 0.12 })
      tl.fromTo(q('.js-track-b'), { scaleX: 0 }, { scaleX: 1, transformOrigin: 'left center', duration: reduced ? 0.2 : 1.2 }, 0)
    }
    if (reached(3)) tl.to(q('.js-clock'), { autoAlpha: 0.35, duration: 0.8 }, 0)
  })
  const pick = (id: string) => {
    setSel(id)
    addTo18('lifeSeen', id)
    audio.sfx('select')
  }
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={FORTIES_BG}>
      <Clock className="js-clock invisible absolute right-[5cqw] top-[5cqh] size-[13cqw]" />
      <Head18 kicker="Capítulo 18 · Escena 1" title="El hombre fuera de su tiempo" tag="mcu" sub="La vida de Steve Rogers en las películas: una línea temporal emocional (Capítulos 01–06)." />
      <div className="js-s1 invisible absolute left-[5cqw] top-[26cqh] h-[17cqh] w-[8cqw]">
        <Face p={CAST.steve} className="h-full w-full" />
      </div>

      {/* Línea temporal: años 40 → mundo moderno */}
      <div className="absolute left-[19cqw] right-[5cqw] top-[33cqh] h-[10cqh]">
        <div className="js-track-a absolute left-0 top-[1.4cqh] h-[0.3cqh] w-[54%]" style={{ background: `linear-gradient(90deg, ${WARM}, ${IVORY})`, transform: 'scaleX(0)' }} />
        <div className="js-track-b absolute left-[54%] right-0 top-[1.4cqh] h-[0.3cqh]" style={{ background: `linear-gradient(90deg, #8FB8FF, ${CAP_RED})`, transform: 'scaleX(0)' }} />
        {STEVE_LIFE.map((x, i) => {
          const on = x.id === sel
          const seen = lifeSeen.includes(x.id)
          const c = x.era === 'forties' ? WARM : '#8FB8FF'
          return (
            <button key={x.id} type="button" onClick={(e) => (pick(x.id), e.currentTarget.blur())} className={`${x.era === 'forties' ? 'js-s1' : 'js-s2'} invisible absolute top-0 flex w-[7cqw] -translate-x-1/2 flex-col items-center`} style={{ left: `${(i / (STEVE_LIFE.length - 1)) * 100}%` }}>
              <span className="size-[1.4cqw] rotate-45 border-2 transition-transform" style={{ borderColor: c, background: on ? c : seen ? `${c}66` : '#0b0906', transform: on ? 'rotate(45deg) scale(1.25)' : undefined }} />
              <span className="mt-[0.8cqh] font-mono text-[0.6cqw] text-white/60">{x.when}</span>
              <span className="text-center font-hud text-[0.72cqw] font-bold uppercase leading-tight tracking-[0.06em]" style={{ color: on ? '#fff' : 'rgb(255 255 255 / 0.75)' }}>
                {x.title}
              </span>
            </button>
          )
        })}
      </div>

      <Panel18 className="js-s1 invisible absolute left-[5cqw] top-[52cqh] w-[44cqw]" tone={m.era === 'forties' ? 'warm' : 'cool'} title={`${m.when} · ${m.title}`} tag="mcu">
        <p className="font-body text-[1.05cqw] leading-snug text-white/90">{m.text}</p>
        <p className="mt-[0.8cqh] font-mono text-[0.62cqw] uppercase tracking-[0.15em] text-white/50">{m.ref}</p>
      </Panel18>
      <p className="js-s1 invisible absolute left-[5cqw] top-[72cqh] font-mono text-[0.6cqw] uppercase tracking-[0.2em] text-white/40">Momentos consultados: {lifeSeen.length}/{STEVE_LIFE.length}</p>

      <div className="absolute right-[5cqw] top-[54cqh] w-[44cqw] text-right">
        <p className="js-s3 invisible font-regal text-[2.5cqw] font-bold uppercase leading-none" style={{ color: IVORY }}>
          Salvó al mundo.
        </p>
        <p className="js-s4 invisible mt-[1.6cqh] font-regal text-[2.1cqw] font-bold uppercase leading-tight" style={{ color: WARM }}>
          Pero perdió la vida que quería vivir.
        </p>
        <div className="js-s4 invisible mt-[1.2cqh] flex justify-end">
          <OriginTag kind="interp" />
        </div>
      </div>
      <Grain />
    </div>
  )
}

/* ───────────── Escena 2 · Peggy Carter ───────────── */

export const PEGGY_STEPS = 4

const PHOTO_POS = [
  { l: 6, t: 26, r: -5 },
  { l: 21, t: 22, r: 3 },
  { l: 36, t: 27, r: -2 },
  { l: 8, t: 52, r: 4 },
  { l: 23, t: 50, r: -4 },
  { l: 38, t: 54, r: 2 },
]

export function PeggyCarter({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const { memoriesSeen } = useStore(c18)
  const [sel, setSel] = useState<string | null>(null)
  const m = PEGGY_MEMORIES.find((x) => x.id === sel) ?? null
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL18.sepia, mode: 'embers', intensity: 0.08 })
      tl.fromTo(q('.js-portrait'), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: reduced ? 0.3 : 1.4 }, 0)
    }
    if (reached(1)) tl.fromTo(q('.js-photo'), { autoAlpha: 0, y: -30 }, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.16, ease: 'back.out(1.4)' }, 0).add(() => sfx18('film'), 0)
  }, { y: 10 })
  const open = (id: string) => {
    setSel(id)
    addTo18('memoriesSeen', id)
    sfx18('record')
  }
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={FORTIES_BG}>
      <Head18 kicker="Escena 2 · Recuerdos" title="Peggy Carter" tag="mcu" sub="La persona más importante en la historia de Steve." />
      <div className="js-portrait invisible absolute right-[6cqw] top-[8cqh] h-[34cqh] w-[17cqw]">
        <Photo src={MEDIA18.peggyPhoto} caption="Peggy Carter" className="h-full w-full" tilt={3}>
          <Face p={PEGGY} dir={CAST_DIR18} label={false} className="absolute inset-0 border-0" style={{ filter: 'sepia(0.7)' }} />
        </Photo>
      </div>
      {PEGGY_MEMORIES.map((x, i) => {
        const p = PHOTO_POS[i]
        const seen = memoriesSeen.includes(x.id)
        return (
          <button key={x.id} type="button" onClick={(e) => (open(x.id), e.currentTarget.blur())} className="js-photo invisible absolute h-[21cqh] w-[12cqw] transition-transform hover:scale-105" style={{ left: `${p.l}cqw`, top: `${p.t}cqh`, rotate: `${p.r}deg`, zIndex: sel === x.id ? 5 : 1 }}>
            <Photo caption={x.when} className="h-full w-full">
              <div className="absolute inset-0 grid place-items-center">
                <span className="px-[0.6cqw] text-center font-regal text-[0.95cqw] font-bold uppercase leading-tight text-[#F2EBDC]">{x.title}</span>
              </div>
              {seen && <span className="absolute right-[0.4cqw] top-[0.4cqh] font-mono text-[0.55cqw] text-[#F2EBDC]/80">✓</span>}
            </Photo>
          </button>
        )
      })}
      <Panel18 className="js-s2 invisible absolute right-[5cqw] top-[48cqh] w-[34cqw]" title={m ? `${m.when} · ${m.title}` : 'Recuerdos de época'} tag="mcu">
        {m ? (
          <>
            <p className="font-body text-[1.05cqw] leading-snug text-white/90">{m.text}</p>
            <p className="mt-[0.8cqh] font-mono text-[0.62cqw] uppercase tracking-[0.15em] text-white/50">{m.ref}</p>
          </>
        ) : (
          <p className="font-body text-[1cqw] leading-snug text-white/75">Toca una fotografía para abrir el recuerdo.</p>
        )}
      </Panel18>
      <p className="js-s3 invisible absolute bottom-[12cqh] right-[5cqw] w-[34cqw] font-regal text-[1.25cqw] italic leading-snug text-[#F2EBDC]/85">
        Un baile prometido en 1945 que, durante décadas, pareció imposible.
      </p>
      <p className="absolute bottom-[8cqh] left-[5cqw] font-mono text-[0.52cqw] uppercase tracking-[0.15em] text-white/35">Fotografías: composiciones de la presentación · retrato opcional en {CAST_DIR18}/peggy-carter.jpg</p>
      <Grain />
    </div>
  )
}

/* ───────────── Escena 3 · La última batalla ───────────── */

export const BATTLE18_STEPS = 6

function MjolnirArt({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 120" className={className} aria-hidden>
      <rect x="8" y="6" width="64" height="38" rx="4" fill="#9AA6B4" stroke="#E8EEF6" strokeWidth="2" />
      <path d="M14 18 L66 18 M14 32 L66 32" stroke="#5A6472" strokeWidth="1.5" />
      <rect x="34" y="44" width="12" height="62" rx="3" fill="#6A4A2E" stroke="#C8A070" strokeWidth="1.5" />
      <circle cx="40" cy="112" r="5" fill="#C8A070" />
      <path d="M20 0 L28 10 M60 0 L52 10" stroke="#BFE0FF" strokeWidth="2" className="c17-flicker" />
    </svg>
  )
}

export function LastBattle({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL18.battle, mode: 'cosmic', intensity: 0.22 })
    if (reached(1)) tl.fromTo(q('.js-hammer'), { autoAlpha: 0, y: 30, rotate: -20 }, { autoAlpha: 1, y: 0, rotate: 0, duration: reduced ? 0.3 : 1, ease: 'back.out(1.6)' }, 0).add(() => sfx18('doom'), 0.2)
    if (reached(2)) tl.fromTo(q('.js-crack'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 }, 0).fromTo(q('.js-shield'), { x: -8 }, { x: 0, duration: 0.5, ease: 'elastic.out(1, 0.3)' }, 0)
    if (reached(3)) tl.fromTo(q('.js-portal'), { autoAlpha: 0, scale: 0.2 }, { autoAlpha: 1, scale: 1, duration: 0.9, stagger: 0.12, ease: 'back.out(1.3)' }, 0)
    if (reached(4)) tl.fromTo(q('.js-gauntlet'), { autoAlpha: 0, scale: 0.9 }, { autoAlpha: 1, scale: 1, duration: 0.8 }, 0).to(q('.js-portals'), { autoAlpha: 0.35, duration: 0.8 }, 0)
    if (reached(5)) tl.to(q('.js-gauntlet'), { autoAlpha: 0.25, duration: 1.4 }, 0)
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden bg-[#04050c]">
      <Head18 kicker="Escena 3 · Recuperado del Capítulo 06" title="La última batalla" tag="mcu" tone="cool" />
      <div className="js-portals absolute inset-0">
        {[
          [62, 24, 9],
          [78, 18, 7],
          [88, 36, 8],
          [70, 44, 6],
          [56, 40, 5],
        ].map(([l, t, s]) => (
          <span key={`${l}-${t}`} className="js-portal invisible absolute rounded-full border-[0.3cqw] border-dashed border-[#F2B53A]" style={{ left: `${l}cqw`, top: `${t}cqh`, width: `${s}cqw`, height: `${s}cqw`, boxShadow: '0 0 1.6cqw #F2B53A, inset 0 0 1.2cqw #F2B53A' }} />
        ))}
      </div>
      <MjolnirArt className="js-hammer invisible absolute left-[8cqw] top-[26cqh] h-[22cqh] w-[8cqw]" />
      <div className="js-s2 invisible absolute left-[20cqw] top-[24cqh] h-[24cqh] w-[13.5cqw]">
        <ShieldIcon className="js-shield h-full w-full" />
        <svg viewBox="0 0 100 100" className="js-crack invisible absolute inset-0 h-full w-full" aria-hidden>
          <path d="M50 4 L46 30 L56 42 L44 60 L52 76 L48 96" fill="none" stroke="#0a0a12" strokeWidth="3" />
          <path d="M56 42 L74 36 M44 60 L24 66" fill="none" stroke="#0a0a12" strokeWidth="2" />
        </svg>
      </div>
      <div className="js-gauntlet invisible absolute left-[38cqw] top-[22cqh] h-[30cqh] w-[14cqw]">
        <StarkGauntlet gems={['espacio', 'mente', 'realidad', 'poder', 'tiempo', 'alma']} className="h-full w-full" />
      </div>
      <div className="absolute bottom-[12cqh] left-[5cqw] grid w-[90cqw] grid-cols-5 gap-[0.8cqw]">
        {LAST_BATTLE.map((b, i) => (
          <div key={b.id} className={`js-s${i + 1} invisible border border-white/15 bg-black/60 px-[0.9cqw] py-[0.8cqh]`} style={{ borderTop: `0.3cqh solid ${i === 4 ? CAP_RED : '#8FB8FF'}` }}>
            <p className="font-display text-[1.2cqw] uppercase leading-none text-white">{b.title}</p>
            <p className="mt-[0.5cqh] font-body text-[0.86cqw] leading-snug text-white/80">{b.text}</p>
          </div>
        ))}
      </div>
      <Panel18 className="js-s5 invisible absolute right-[5cqw] top-[52cqh] w-[40cqw]" tone="cool" title="Después de la batalla" tag="mcu">
        <p className="font-body text-[1.02cqw] leading-snug text-white/90">
          Steve todavía tenía <b style={{ color: '#BFD4FF' }}>una última responsabilidad</b>: devolver las Gemas del Infinito a los momentos de donde se tomaron.
        </p>
      </Panel18>
      <p className="absolute bottom-[8cqh] left-[5cqw] font-mono text-[0.52cqw] uppercase tracking-[0.15em] text-white/35">Martillo, escudo, portales y guantelete: representaciones de la presentación</p>
    </div>
  )
}
