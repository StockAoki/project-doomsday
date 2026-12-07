import { useRef, useState } from 'react'
import { useStore } from '../../../lib/createStore'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { VideoSlot } from '../../acto-1/c06/kit06'
import { CompareBoard } from '../../shared/heroes/CompareBoard'
import { HeroArchive } from '../../shared/heroes/HeroArchive'
import { createWaterCtl } from '../../shared/ocean/oceanModel'
import { WaterLayer } from '../../shared/ocean/WaterLayer'
import { Source } from '../../shared/tva/TvaKit'
import { Caveat, Fact, Head12, Panel } from '../c12/kit12'
import { useBeats } from '../c12/useBeats'
import { FORCE_ROWS, FORCES, TALOKAN_FILES, WAKANDA_FILES } from './content13'
import { btn13, c13, CAST_DIR13, FIRE, GOLD13, MEDIA13, PAL13, setChoice, sfx13, TEAL, VIOLET, VIOLET_SOFT, type Choice } from './data13'
import { Holo, Stance } from './kit13'

/* ═══════════════════════════════════════════════════════════════
   Escenas 17–21 del Capítulo 13: los protectores de Wakanda y de
   Talokan, la debilidad de Namor (simulación conceptual sin
   números), el enfrentamiento final y la decisión de una protectora.
   ═══════════════════════════════════════════════════════════════ */

/* ───────────── Escena 17 · Los protectores de Wakanda ───────────── */

export const WPROT_STEPS = 2

export function WakandaProtectors({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL13.wakanda, mode: 'electric', intensity: 0.25 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <div className="pointer-events-none absolute inset-0" style={{ background: `repeating-linear-gradient(90deg, ${VIOLET}0c 0 1px, transparent 1px 3cqw)` }} />
      <Head12 kicker="Escena 17 · Interfaz de defensa de Wakanda" title="Los protectores de Wakanda" color={VIOLET_SOFT} />
      <HeroArchive files={WAKANDA_FILES} dir={CAST_DIR13} accent={GOLD13} className="js-s0 invisible absolute inset-x-[4cqw] top-[18cqh] h-[52cqh]" />
      <Holo className="js-s1 invisible absolute inset-x-[4cqw] top-[72cqh] flex items-center gap-[1.6cqw] px-[1.4cqw] py-[1cqh]">
        <p className="relative shrink-0 font-display text-[1.6cqw] uppercase leading-none text-white">Midnight Angels</p>
        <p className="relative font-body text-[0.95cqw] leading-snug text-white/85">Armaduras de tecnología wakandiana que permiten volar y combatir. En la película las usan Okoye y Aneka.</p>
        <p className="relative shrink-0 font-mono text-[0.55cqw] uppercase tracking-[0.15em] text-white/45">No es el reparto confirmado de Doomsday</p>
      </Holo>
    </div>
  )
}

/* ───────────── Escena 18 · Los protectores de Talokan ───────────── */

export const TPROT_STEPS = 2

export function TalokanProtectors({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [water] = useState(() => createWaterCtl({ light: 0.45 }))
  useBeats(root, step, ({ tl, q, reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL13.talokan, mode: 'cosmic', intensity: 0.2 })
    if (reached(1)) tl.to(q('.js-files'), { autoAlpha: 0, duration: 0.5 }, 0)
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <WaterLayer ctl={water} className="absolute inset-0 h-full w-full opacity-60" />
      <Head12 kicker="Escena 18 · Identidad submarina" title="Los protectores de Talokan" color={TEAL} />
      <div className="js-files absolute inset-x-[4cqw] top-[18cqh] h-[60cqh]">
        <HeroArchive files={TALOKAN_FILES} dir={CAST_DIR13} accent={TEAL} className="js-s0 invisible absolute inset-0" />
      </div>
      <div className="js-s1 invisible absolute inset-x-[4cqw] top-[18cqh]">
        <p className="font-mono text-[0.65cqw] uppercase tracking-[0.3em] text-[#9FE8E0]">Comparar fuerzas · pestañas para cambiar</p>
        <CompareBoard items={FORCES} rows={FORCE_ROWS} cols={2} accent={TEAL} className="mt-[1cqh] h-[54cqh]" />
      </div>
    </div>
  )
}

/* ───────────── Escena 19 · La debilidad de Namor ───────────── */

export const WEAK_STEPS = 3

type Env = 'sea' | 'humid' | 'dry'
const ENVS: Record<Env, { t: string; level: number; d: string; bg: string }> = {
  sea: { t: 'Bajo el agua', level: 3, d: 'Su entorno natural: todas sus capacidades al máximo.', bg: 'linear-gradient(180deg, #0E5A7A, #02121C)' },
  humid: { t: 'Ambiente húmedo', level: 2, d: 'Fuera del agua sigue siendo muy poderoso mientras se mantiene hidratado.', bg: 'linear-gradient(180deg, #3a5a5a, #0a1414)' },
  dry: { t: 'Ambiente seco', level: 1, d: 'Lejos del agua y sin hidratarse, se debilita.', bg: 'linear-gradient(180deg, #9A6A2A, #1A1006)' },
}
const LEVEL = ['', 'Menor', 'Alta', 'Máxima']

export function NamorWeakness({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [env, setEnv] = useState<Env>('sea')
  useBeats(root, step)
  const e = ENVS[env]
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Head12 kicker="Escena 19 · La observación de Shuri" title="La debilidad de Namor" color={TEAL} />
      <div className="absolute left-[5cqw] top-[22cqh] w-[38cqw] space-y-[1.6cqh]">
        <Fact className="js-s0 invisible" t="Lo que descubre Shuri" d="Namor necesita mantenerse hidratado para conservar plenamente sus capacidades." color={TEAL} />
        <Fact className="js-s2 invisible" t="Su estrategia" d="Si consigue alejarlo del agua y llevarlo a un lugar seco, la batalla estará más igualada." color={VIOLET_SOFT} />
      </div>
      <div className="js-s1 invisible absolute right-[5cqw] top-[16cqh] w-[48cqw]">
        <div className="flex items-center gap-[0.8cqw]">
          <Source kind="sim" />
          <p className="font-mono text-[0.6cqw] uppercase tracking-[0.15em] text-white/50">Niveles conceptuales · la película no da cifras</p>
        </div>
        <div className="mt-[1cqh] flex gap-[0.4cqw]">
          {(Object.keys(ENVS) as Env[]).map((k) => (
            <button key={k} type="button" onClick={(ev) => (setEnv(k), sfx13(k === 'dry' ? 'clash' : 'water'), ev.currentTarget.blur())} className={btn13} style={{ borderColor: env === k ? TEAL : 'rgb(255 255 255 / 0.25)', background: env === k ? `${TEAL}30` : undefined }}>
              {ENVS[k].t}
            </button>
          ))}
        </div>
        <div className="relative mt-[1.4cqh] flex h-[46cqh] gap-[2cqw] overflow-hidden border border-white/10 px-[2cqw] py-[2cqh] transition-[background] duration-700" style={{ background: e.bg }}>
          <svg viewBox="0 0 60 140" className="h-full shrink-0 transition-[filter] duration-700" style={{ filter: env === 'dry' ? 'saturate(0.3) brightness(0.7)' : `drop-shadow(0 0 1cqw ${TEAL})` }} aria-hidden>
            <circle cx="30" cy="16" r="11" fill="#7FD8E0" />
            <path d="M12 36 Q30 28 48 36 L52 84 L44 86 L42 62 L40 138 L32 138 L30 92 L28 138 L20 138 L18 62 L16 86 L8 84 Z" fill="#7FD8E0" />
            <path d="M20 132 L10 124 L20 128 Z M40 132 L50 124 L40 128 Z" fill="#E8F2FF" />
          </svg>
          <div className="flex-1 space-y-[2cqh]">
            {['Fuerza', 'Resistencia'].map((k) => (
              <div key={k}>
                <p className="font-hud text-[0.9cqw] font-bold uppercase tracking-[0.2em] text-white">
                  {k} · <span style={{ color: e.level === 1 ? '#FFB08A' : TEAL }}>{LEVEL[e.level]}</span>
                </p>
                <div className="mt-[0.6cqh] flex gap-[0.4cqw]">
                  {[1, 2, 3].map((n) => (
                    <span key={n} className="h-[1.4cqh] flex-1 transition-colors duration-700" style={{ background: n <= e.level ? (e.level === 1 ? '#FF8A4A' : TEAL) : 'rgb(255 255 255 / 0.1)' }} />
                  ))}
                </div>
              </div>
            ))}
            <p key={env} className="font-body text-[1.05cqw] leading-snug text-white/90">{e.d}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ───────────── Escena 20 · El enfrentamiento final ───────────── */

export const BATTLE_STEPS = 5

export function FinalBattle({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL13.ocean, mode: 'cosmic', intensity: 0.3 })
    if (reached(1)) tl.add(() => deferAtmosphere({ palette: PAL13.desert, mode: 'embers', intensity: 0.35 }), 0).to(q('.js-sea'), { autoAlpha: 0, duration: 1.6 }, 0)
    if (reached(2)) tl.add(() => sfx13('clash'), 0).fromTo(q('.js-flash'), { autoAlpha: 0 }, { autoAlpha: 0.7, duration: 0.1, repeat: reduced ? 0 : 5, yoyo: true }, 0)
    if (reached(3)) tl.add(() => deferAtmosphere({ palette: PAL13.mourn, mode: 'embers', intensity: 0.12, energy: 0 }), 0).to(q('.js-fight'), { autoAlpha: 0, duration: 1.4 }, 0)
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <div className="pointer-events-none absolute inset-0" style={{ background: 'linear-gradient(180deg, #2a1a08, #0a0604)' }} />
      <div className="js-sea pointer-events-none absolute inset-0" style={{ background: 'linear-gradient(180deg, #0a3a4a, #02121c)' }} />
      <div className="js-flash invisible pointer-events-none absolute inset-0" style={{ background: `radial-gradient(circle at 50% 55%, ${VIOLET}aa, transparent 60%)` }} />
      <Head12 kicker="Escena 20 · Wakanda Forever" title="El enfrentamiento final" color={GOLD13} />
      <div className="js-fight absolute left-[5cqw] top-[22cqh] w-[46cqw] space-y-[1.6cqh]">
        <Fact className="js-s0 invisible" t="La batalla en el mar" d="Wakanda y Talokan se enfrentan en el océano. Shuri tiene un plan para separar a Namor del agua." color={TEAL} />
        <Fact className="js-s1 invisible" t="Lejos del agua" d="Shuri atrapa a Namor en una nave y lo aleja del mar. La nave cae en un lugar seco, donde él se debilita." color={GOLD13} />
        <Fact className="js-s2 invisible" t="Frente a frente" d="Shuri y Namor luchan con todas sus fuerzas." color={FIRE} />
      </div>
      <div className="js-s3 invisible absolute inset-x-[10cqw] top-[26cqh] text-center">
        <p className="font-regal text-[2.2cqw] italic leading-snug text-white">Shuri tiene la oportunidad de matar a Namor.</p>
        <p className="mt-[2cqh] font-body text-[1.2cqw] leading-snug text-white/80">Recuerda a su madre y decide perdonarle la vida. Namor se rinde.</p>
        <Source kind="film" className="mt-[1.4cqh]" />
      </div>
      <Panel className="js-s4 invisible absolute bottom-[12cqh] left-[20cqw] right-[20cqw] px-[1.6cqw] py-[1.4cqh] text-center" color={GOLD13}>
        <p className="font-body text-[1.1cqw] leading-snug text-white/90">Su decisión evita que la guerra entre los dos pueblos continúe.</p>
      </Panel>
      <VideoSlot src={MEDIA13.battleVideo} label="Ver la escena" />
    </div>
  )
}

/* ───────────── Escena 21 · La decisión de una protectora ───────────── */

export const CHOICE_STEPS = 3

export function ProtectorChoice({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const { choice } = useStore(c13)
  useBeats(root, step)
  const pick = (c: Choice) => setChoice(c)
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Head12 kicker="Escena 21 · Reflexión, como en Civil War y Loki" title="La decisión de una protectora" color={GOLD13} />
      <p className="js-s0 invisible absolute left-[5cqw] top-[20cqh] max-w-[70cqw] font-body text-[1.15cqw] leading-snug text-white/85">Ponte en el lugar de Shuri, frente a Namor rendido. ¿Qué pesa más para ti? No hay respuesta correcta y no cambia la película.</p>
      <div className="js-s1 invisible absolute inset-x-[5cqw] top-[30cqh] grid grid-cols-2 gap-[2cqw]">
        <Stance title="Venganza" color={FIRE} on={choice === 'vengeance'} onClick={() => pick('vengeance')}>
          Continuar el enfrentamiento para responder por las pérdidas sufridas.
          <p className="mt-[1cqh] text-white/60">Posible consecuencia: la guerra seguiría y habría más víctimas en los dos pueblos.</p>
        </Stance>
        <Stance title="Paz" color={TEAL} on={choice === 'peace'} onClick={() => pick('peace')}>
          Detener la guerra y proteger las vidas de ambos pueblos.
          <p className="mt-[1cqh] text-white/60">Posible consecuencia: el dolor no desaparece, pero se evitan nuevas pérdidas.</p>
        </Stance>
      </div>
      <div className="js-s2 invisible absolute inset-x-[5cqw] top-[68cqh] flex items-start gap-[1.6cqw]">
        <Panel className="flex-1 px-[1.4cqw] py-[1.2cqh]" color={TEAL}>
          <p className="font-body text-[1.1cqw] leading-snug text-white/90">
            <b className="font-hud uppercase tracking-[0.1em] text-white">En la película, Shuri elige la paz.</b> {choice ? `Tu reflexión (${choice === 'peace' ? 'paz' : 'venganza'}) queda guardada.` : 'Puedes elegir arriba cuando quieras.'}
          </p>
        </Panel>
        <Caveat className="w-[30cqw]" color={GOLD13}>
          Tu elección es una reflexión personal: no modifica lo que ocurre en la película.
        </Caveat>
      </div>
    </div>
  )
}
