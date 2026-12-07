import { useRef, useState } from 'react'
import { useStore } from '../../../lib/createStore'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { CompareBoard } from '../../shared/heroes/CompareBoard'
import { type Facet, FACET_ORDER, FACETS } from '../../shared/sentry/sentryModel'
import { SentryFacets } from '../../shared/sentry/SentryFacets'
import { Source } from '../../shared/tva/TvaKit'
import { Caveat, Fact, Head12, Panel } from '../c12/kit12'
import { useBeats } from '../c12/useBeats'
import { POWER_ROWS, POWERS } from './content14'
import { addTo14, btn14, c14, PAL14, SENTRY_GOLD, sfx14 } from './data14'

/* ═══════════════════════════════════════════════════════════════
   Escenas 10–14 del Capítulo 14: el nacimiento de Sentry, un poder
   extraordinario, Valentina pierde el control, The Void y las tres
   facetas de Bob (componente reutilizable SentryFacets).
   The Void es ficción sobrenatural: se aclara que no representa
   condiciones de salud mental reales.
   ═══════════════════════════════════════════════════════════════ */

/* ───────────── Escena 10 · El nacimiento de Sentry ───────────── */

export const BIRTH_STEPS = 6

export function SentryBirth({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ tl, q, reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL14.ops, mode: 'embers', intensity: 0.12 })
    if (reached(1)) tl.add(() => {
      deferAtmosphere({ palette: PAL14.sentry, mode: 'embers', intensity: 0.4, energy: 0.4 })
      sfx14('gold')
    }, 0)
    if (reached(4)) tl.fromTo(q('.js-name > *'), { autoAlpha: 0, y: 20, letterSpacing: '0.6em' }, { autoAlpha: 1, y: 0, letterSpacing: '0.1em', duration: 1.2, stagger: 0.7 }, 0)
    if (reached(5)) tl.to(q('.js-name'), { autoAlpha: 0, duration: 0.5 }, 0)
  })
  const beats = ['Bob, un hombre corriente.', 'Una luz dorada lo envuelve.', 'Partículas de energía. Empieza a flotar.', 'Aparece el traje.']
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <SentryFacets facet={step >= 1 ? 'sentry' : 'bob'} className="absolute inset-0 h-full w-full" />
      <div className="absolute left-[5cqw] top-[10cqh] w-[30cqw] space-y-[1cqh]">
        {beats.map((b, i) => (
          <p key={b} className={`js-s${i} invisible font-hud text-[1.1cqw] font-bold uppercase tracking-[0.12em] text-white/85`}>
            {b}
          </p>
        ))}
      </div>
      <div className="js-name pointer-events-none absolute inset-x-0 top-[60cqh] text-center">
        <p className="invisible font-display text-[2.6cqw] uppercase leading-none text-white/90">Robert Reynolds.</p>
        <p className="invisible mt-[1cqh] font-display text-[6cqw] uppercase leading-none" style={{ color: '#FFF2C8', textShadow: `0 0 3cqw ${SENTRY_GOLD}` }}>
          Sentry.
        </p>
      </div>
      <div className="js-s5 invisible absolute right-[5cqw] top-[18cqh] w-[34cqw] space-y-[1.4cqh]">
        <Panel className="px-[1.4cqw] py-[1.4cqh]" color={SENTRY_GOLD}>
          <p className="font-hud text-[0.85cqw] font-bold uppercase tracking-[0.25em] text-[#FFE2A0]">Lo que demuestra en la película</p>
          <ul className="mt-[1cqh] space-y-[0.6cqh] font-body text-[1.05cqw] text-white/90">
            <li>· Fuerza extraordinaria</li>
            <li>· Vuelo</li>
            <li>· Gran resistencia</li>
          </ul>
          <Source kind="film" className="mt-[1cqh]" />
        </Panel>
        <Caveat color={SENTRY_GOLD}>«El poder de un millón de soles» es una descripción tradicional de los cómics. La película no lo mide así.</Caveat>
      </div>
    </div>
  )
}

/* ───────────── Escena 11 · Un poder extraordinario ───────────── */

export const POWER_STEPS = 3

export function ExtraordinaryPower({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step)
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Head12 kicker="Escena 11 · Sentry frente al equipo" title="Un poder extraordinario" color={SENTRY_GOLD} />
      <Fact className="js-s0 invisible absolute left-[5cqw] right-[5cqw] top-[20cqh]" t="El enfrentamiento" d="Cuando el grupo se enfrenta a Sentry, él consigue imponerse a todos." color={SENTRY_GOLD} />
      <div className="js-s1 invisible absolute inset-x-[5cqw] top-[31cqh]">
        <p className="font-mono text-[0.62cqw] uppercase tracking-[0.3em] text-white/50">Consulta las diferencias · pestañas para cambiar</p>
        <CompareBoard items={POWERS} rows={POWER_ROWS} cols={2} initial={['sentry', 'yelena']} accent={SENTRY_GOLD} className="mt-[1cqh] h-[34cqh]" />
      </div>
      <div className="js-s2 invisible absolute inset-x-[5cqw] top-[73cqh] grid grid-cols-2 gap-[2cqw]">
        <Panel className="px-[1.2cqw] py-[1cqh]" color={SENTRY_GOLD}>
          <p className="font-body text-[1.02cqw] leading-snug text-white/90">Tener un poder extraordinario no garantiza saber usarlo con responsabilidad.</p>
        </Panel>
        <Caveat color={SENTRY_GOLD}>Sin rankings ni cifras: no afirmamos que Sentry sea superior a todos los personajes del MCU.</Caveat>
      </div>
    </div>
  )
}

/* ───────────── Escena 12 · Valentina pierde el control ───────────── */

export const CONTROL_STEPS = 5

export function ValentinaLosesControl({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(3)) tl.add(() => {
      deferAtmosphere({ palette: PAL14.void, mode: 'embers', intensity: 0.1, energy: 0 })
      sfx14('void')
    }, 0)
    if (reached(4)) tl.to(q('.js-facts'), { autoAlpha: 0.15, duration: 0.6 }, 0).fromTo(q('.js-void'), { autoAlpha: 0, scale: 1.3, filter: 'blur(16px)' }, { autoAlpha: 1, scale: 1, filter: 'blur(0px)', duration: reduced ? 0.3 : 2.4 }, 0.3)
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <SentryFacets facet={step >= 3 ? 'void' : 'sentry'} figure={step < 4} className="absolute inset-0 h-full w-full" />
      <Head12 kicker="Escena 12 · Thunderbolts*" title="Valentina pierde el control" color={SENTRY_GOLD} />
      <div className="js-facts absolute left-[5cqw] top-[22cqh] w-[40cqw] space-y-[1.4cqh]">
        <Fact className="js-s0 invisible" t="Bob duda" d="Bob empieza a cuestionar el control que Valentina intenta ejercer sobre él." color="#FFE2A0" />
        <Fact className="js-s1 invisible" t="El mecanismo de seguridad" d="Valentina intenta detenerlo con un mecanismo de seguridad." color="#E8C21A" />
        <Fact className="js-s2 invisible" t="Consecuencias inesperadas" d="Su intento no sale como esperaba y desencadena algo que nadie controla." color="#FF8A6A" />
        <p className="js-s3 invisible font-regal text-[1.3cqw] italic text-white/80">La luz dorada se apaga lentamente…</p>
      </div>
      <p className="js-void invisible pointer-events-none absolute inset-x-0 top-[40cqh] text-center font-display text-[8cqw] uppercase leading-none text-[#D0D0D8]" style={{ letterSpacing: '0.2em', textShadow: '0 0 3cqw #000' }}>
        The Void
      </p>
    </div>
  )
}

/* ───────────── Escena 13 · The Void ───────────── */

export const VOID_STEPS = 6

export function TheVoid({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) tl.fromTo(q('.js-world'), { filter: 'saturate(1) brightness(1)' }, { filter: 'saturate(0) brightness(0.8)', duration: reduced ? 0.3 : 3 }, 0)
    if (reached(3)) tl.to(q('.js-world'), { skewX: reduced ? 0 : 3, scaleY: 1.03, duration: 0.18, repeat: reduced ? 0 : 7, yoyo: true }, 0)
    if (reached(4)) tl.to(q('.js-win'), { autoAlpha: 0, duration: 0.25, stagger: { each: reduced ? 0 : 0.03, from: 'random' } }, 0)
    if (reached(5)) tl.to(q('.js-world'), { autoAlpha: 0.35, duration: 0.8 }, 0)
  })
  const windows = Array.from({ length: 70 }, (_, i) => ({ x: 3 + ((i * 37) % 94), y: 52 + ((i * 53) % 34), c: i % 3 }))
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden bg-black">
      <div className="js-world absolute inset-0">
        <SentryFacets facet={step >= 1 ? 'void' : 'sentry'} figure={step >= 2} className="absolute inset-0 h-full w-full" />
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 h-[50cqh] w-full" aria-hidden>
          {Array.from({ length: 22 }, (_, i) => (
            <rect key={i} x={i * 4.6} y={40 + ((i * 29) % 40)} width="4" height="100" fill="#0c0c10" />
          ))}
          {windows.map((w, i) => (
            <rect key={i} className="js-win" x={w.x} y={w.y + 10} width="0.8" height="1.6" fill={w.c ? '#FFD88A' : '#9FD0FF'} />
          ))}
        </svg>
      </div>
      <Head12 kicker="Escena 13 · La faceta oscura" title="The Void" color="#B8B8C0" />
      <div className="absolute right-[5cqw] top-[16cqh] w-[30cqw] space-y-[0.8cqh] text-right">
        {['Los colores desaparecen.', 'Las sombras se expanden.', 'Una silueta oscura.', 'El escenario se distorsiona.', 'Nueva York se apaga.'].map((t, i) => (
          <p key={t} className={`js-s${i} invisible font-hud text-[1.05cqw] font-bold uppercase tracking-[0.12em] text-white/80`}>
            {t}
          </p>
        ))}
      </div>
      <div className="js-s5 invisible absolute inset-x-[10cqw] top-[48cqh] space-y-[1.4cqh]">
        <Panel className="px-[1.6cqw] py-[1.4cqh]" color="#8A8A9A">
          <p className="font-body text-[1.15cqw] leading-snug text-white/90">The Void es una manifestación peligrosa de Bob, asociada a su sufrimiento y a sus poderes. Es parte de una historia de ficción sobrenatural.</p>
        </Panel>
        <Caveat color="#9FD0FF">En la vida real, la tristeza, la depresión, las adicciones u otros problemas de salud mental no convierten a nadie en una amenaza. Quien los vive merece comprensión y ayuda.</Caveat>
      </div>
    </div>
  )
}

/* ───────────── Escena 14 · Bob, Sentry y The Void ───────────── */

export const FACETS_STEPS = 2

export function BobFacets({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [facet, setFacet] = useState<Facet>('bob')
  const { facetsSeen } = useStore(c14)
  useBeats(root, step, ({ reached }) => {
    if (reached(0)) addTo14('facetsSeen', 'bob')
  })
  const f = FACETS[facet]
  const pick = (x: Facet) => {
    setFacet(x)
    addTo14('facetsSeen', x)
    sfx14(x === 'void' ? 'void' : x === 'sentry' ? 'gold' : 'flash')
  }
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <SentryFacets facet={facet} className="absolute left-0 top-0 h-full w-[58cqw]" />
      <Head12 kicker="Escena 14 · Tres facetas, una persona" title="Bob, Sentry y The Void" color={f.accent} />
      <div className="js-s0 invisible absolute right-[4cqw] top-[16cqh] w-[36cqw]">
        <div className="flex gap-[0.4cqw]">
          {FACET_ORDER.map((x) => (
            <button key={x} type="button" onClick={(e) => (pick(x), e.currentTarget.blur())} className={`${btn14} flex-1`} style={{ borderColor: facet === x ? FACETS[x].accent : 'rgb(255 255 255 / 0.2)', background: facet === x ? `${FACETS[x].accent}30` : 'rgb(0 0 0 / 0.5)' }}>
              {FACETS[x].name}
            </button>
          ))}
        </div>
        <div key={facet} className="mt-[1.6cqh] border bg-black/70 px-[1.4cqw] py-[1.4cqh]" style={{ borderColor: `${f.accent}66` }}>
          <p className="font-mono text-[0.62cqw] uppercase tracking-[0.3em]" style={{ color: f.accent }}>
            {f.tag}
          </p>
          <p className="mt-[0.4cqh] font-display text-[2.4cqw] uppercase leading-none text-white">{f.name}</p>
          <div className="mt-[1.2cqh] space-y-[1cqh]">
            {f.file.map((r) => (
              <div key={r.label}>
                <p className="font-hud text-[0.75cqw] font-bold uppercase tracking-[0.2em]" style={{ color: f.accent }}>
                  {r.label}
                </p>
                <p className="font-body text-[0.98cqw] leading-snug text-white/85">{r.text}</p>
              </div>
            ))}
          </div>
        </div>
        <p className="mt-[1cqh] font-hud text-[0.8cqw] font-bold uppercase tracking-[0.2em] text-white/50">Facetas consultadas: {facetsSeen.length}/3</p>
      </div>
      <div className="js-s1 invisible absolute bottom-[11cqh] right-[4cqw] w-[36cqw]">
        <Caveat color={f.accent}>Son facetas del mismo individuo: no son variantes de otros universos ni tres seres distintos.</Caveat>
      </div>
    </div>
  )
}
