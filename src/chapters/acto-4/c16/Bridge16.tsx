import { gsap } from 'gsap'
import { useMemo, useRef, useState } from 'react'
import { audio } from '../../../engine/audio'
import { useStore } from '../../../lib/createStore'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { Caveat } from '../../acto-3/c12/kit12'
import { useBeats } from '../../acto-3/c12/useBeats'
import { activateSite, BRIDGE_SITES, createBridgeCtl, loseSite, setOnline } from '../../shared/bridges/bridgeModel'
import { PlanetaryBridgeSimulator } from '../../shared/bridges/PlanetaryBridgeSimulator'
import { Source, TypeText } from '../../shared/tva/TvaKit'
import { SIGNALS } from './content16'
import { addTo16, ALERT, c16, CAST16, CREAM, FRANKLIN, JOHNNY, markOnce16, ORANGE, PAL16, REED, sfx16, SKY, SURFER } from './data16'
import { Face16, Head16, RetroPanel } from './kit16'

/* ═══════════════════════════════════════════════════════════════
   Escenas 19–21 del Capítulo 16: el proyecto para trasladar la
   Tierra (PlanetaryBridgeSimulator), el plan fracasa y la historia
   de Shalla-Bal. Todas las cantidades del simulador son ficticias.
   ═══════════════════════════════════════════════════════════════ */

const BRIDGE_TEAL = '#5AD8FF'
const LAST = 'n-america'

/* ───────────── Escena 19 · El proyecto para trasladar la Tierra ───────────── */

export const PLAN_STEPS = 4

export function MoveTheEarth({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [ctl] = useState(() => createBridgeCtl(BRIDGE_SITES, {}, c16.get().bridgesOn))
  const { bridgesOn } = useStore(c16)
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL16.bridge, mode: 'cosmic', intensity: 0.22 })
    if (reached(1)) tl.add(() => markOnce16('bridgeSimAt'), 0)
    if (reached(2)) {
      tl.add(() => {
        ctl.orbit = 1
      }, 0)
      BRIDGE_SITES.forEach((s, i) =>
        tl.add(() => {
          if (activateSite(ctl, s.id)) addTo16('bridgesOn', s.id)
        }, reduced ? 0 : 0.3 + i * 0.25),
      )
      tl.add(() => sfx16('bridge'), 0.3)
    }
    if (reached(3)) tl.add(() => (setOnline(ctl), sfx16('bridge')), 0).to(ctl, { transfer: 1, duration: reduced ? 0.3 : 4.5, ease: 'power2.in' }, 0.4).fromTo(q('.js-hypo'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8 }, reduced ? 0.4 : 4.6)
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden bg-[#02070c]">
      <Head16 kicker="Escena 19 · El plan de Reed" title="El proyecto para trasladar la Tierra" color={BRIDGE_TEAL} />
      <div className="js-s0 invisible absolute left-[5cqw] top-[22cqh] w-[30cqw] space-y-[1.2cqh]">
        <RetroPanel color={REED}>
          <div className="flex items-center gap-[0.8cqw]">
            <Face16 p={CAST16.reed} className="h-[10cqh] w-[5.6cqw] shrink-0" label={false} />
            <p className="font-body text-[0.98cqw] leading-snug text-white/90">Reed propone usar una red de <b className="text-white">puentes de teletransportación</b> repartidos por el planeta para trasladar la Tierra a un lugar seguro, lejos de Galactus.</p>
          </div>
          <Source kind="film" className="mt-[0.6cqh]" />
        </RetroPanel>
        <Caveat color={BRIDGE_TEAL}>No es la capacidad de America Chavez de abrir portales entre universos: es tecnología de Reed. Tampoco afirmamos que el destino fuera otro universo.</Caveat>
        <p className="js-s1 invisible font-mono text-[0.6cqw] uppercase tracking-[0.15em] text-[#9FE8FF]">
          Inspecciona y activa las instalaciones · {bridgesOn.length}/{BRIDGE_SITES.length} activadas por Fio
        </p>
      </div>
      <div className="js-s1 invisible absolute bottom-[11cqh] right-[3cqw] top-[19cqh] w-[60cqw]">
        <PlanetaryBridgeSimulator ctl={ctl} className="absolute inset-0" allowTransfer onActivate={(id) => addTo16('bridgesOn', id)} onTransfer={() => {
            sfx16('bridge')
            audio.sfx('whoosh')
            gsap.fromTo(ctl, { transfer: 0.001 }, { transfer: 1, duration: 4.5, ease: 'power2.in' })
          }} />
      </div>
      <div className="js-s2 invisible absolute bottom-[12cqh] left-[5cqw] w-[30cqw]">
        <p className="font-body text-[0.95cqw] leading-snug text-white/85">Activación progresiva: cada instalación se conecta con la siguiente hasta cerrar un anillo alrededor del planeta.</p>
      </div>
      <div className="js-hypo invisible pointer-events-none absolute right-[3cqw] top-[64cqh] w-[60cqw] text-center">
        <p className="font-display text-[2.6cqw] uppercase leading-none text-white" style={{ textShadow: `0 0 2cqw ${BRIDGE_TEAL}` }}>
          Traslado conceptual completado
        </p>
        <p className="mt-[0.8cqh] font-mono text-[0.75cqw] uppercase tracking-[0.25em] text-[#FFD8A0]">Resultado hipotético de la simulación · no es lo que ocurre en la película</p>
      </div>
    </div>
  )
}

/* ───────────── Escena 20 · El plan fracasa ───────────── */

export const FAIL_STEPS = 5

const LOSS_ORDER = ['pacific', 'asia', 'oceania', 'africa', 'europe', 's-america', 'arctic']

export function PlanFails({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [ctl] = useState(() => createBridgeCtl(BRIDGE_SITES, { keep: LAST, orbit: 1 }, BRIDGE_SITES.map((s) => s.id)))
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL16.alert, mode: 'cosmic', intensity: 0.25, energy: 0.2 })
      tl.add(() => sfx16('surfer'), 0.3).fromTo(q('.js-streak'), { autoAlpha: 0, x: -200 }, { autoAlpha: 1, x: 0, duration: reduced ? 0.3 : 1.6 }, 0.3).to(ctl, { interference: 1, duration: reduced ? 0.3 : 2 }, 0.6)
    }
    if (reached(1)) {
      LOSS_ORDER.forEach((id, i) =>
        tl.add(() => {
          if (loseSite(ctl, id) && i % 2 === 0) sfx16('failure')
        }, reduced ? 0 : i * 0.45),
      )
      tl.fromTo(q('.js-alert'), { autoAlpha: 0, x: 20 }, { autoAlpha: 1, x: 0, duration: 0.3, stagger: reduced ? 0 : 0.45 }, 0)
    }
    if (reached(2)) tl.add(() => markOnce16('bridgeFailAt'), 0).to(ctl, { interference: 0.3, duration: 1.5 }, 0)
    if (reached(3))
      tl.add(() => {
        ctl.selected = LAST
      }, 0).to(q('.js-s0, .js-streak'), { autoAlpha: 0, duration: 0.5 }, 0)
    if (reached(4)) tl.to(q('.js-s2'), { autoAlpha: 0, duration: 0.5 }, 0)
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden bg-[#060203]">
      <Head16 kicker="Escena 20 · Interferencia" title="El plan fracasa" color={ALERT} />
      <div className="absolute bottom-[11cqh] left-[3cqw] top-[20cqh] w-[56cqw]">
        <PlanetaryBridgeSimulator ctl={ctl} className="absolute inset-0" controls={false} tag="Simulación · valores ficticios" />
        <div className="js-streak invisible pointer-events-none absolute left-[18%] top-[16%] h-[1cqh] w-[30%] rounded-full" style={{ background: `linear-gradient(90deg, transparent, ${SURFER})`, boxShadow: `0 0 1.4cqw ${SURFER}` }} />
      </div>
      <div className="js-s0 invisible absolute right-[4cqw] top-[20cqh] w-[34cqw]">
        <RetroPanel color={SURFER}>
          <p className="font-body text-[0.98cqw] leading-snug text-white/90">Silver Surfer interfiere con las instalaciones de teletransportación.</p>
          <Source kind="film" className="mt-[0.5cqh]" />
        </RetroPanel>
      </div>
      <div className="js-s1 invisible absolute right-[4cqw] top-[34cqh] w-[34cqw] space-y-[0.4cqh]">
        {LOSS_ORDER.map((id) => {
          const s = BRIDGE_SITES.find((x) => x.id === id)
          return (
            <p key={id} className="js-alert invisible border-l-[0.25cqw] bg-[#2a0808]/70 px-[0.8cqw] py-[0.25cqh] font-mono text-[0.62cqw] uppercase tracking-[0.12em] text-[#FFB4A0]" style={{ borderColor: ALERT }}>
              ⚠ {s?.name} · {s?.region} · conexión perdida
            </p>
          )
        })}
      </div>
      <div className="js-s2 invisible absolute bottom-[12cqh] right-[4cqw] w-[34cqw]">
        <Caveat color={ALERT}>Sin la red completa, trasladar toda la Tierra deja de ser viable.</Caveat>
      </div>
      <div className="js-s3 invisible absolute right-[4cqw] top-[20cqh] w-[34cqw]">
        <RetroPanel color={FRANKLIN} title="★ El último puente" code="Ubicación conceptual">
          <p className="font-body text-[0.98cqw] leading-snug text-white/90">Una instalación sigue en pie. Será la pieza fundamental del siguiente plan.</p>
          <Source kind="film" className="mt-[0.5cqh]" />
        </RetroPanel>
      </div>
      <div className="js-s4 invisible absolute bottom-[12cqh] right-[4cqw] w-[34cqw]">
        <div className="grid grid-cols-2 gap-[0.6cqw]">
          <div className="border px-[0.7cqw] py-[0.6cqh]" style={{ borderColor: `${BRIDGE_TEAL}66` }}>
            <p className="font-mono text-[0.55cqw] uppercase tracking-[0.15em] text-[#9FE8FF]">Escena 19 · hipótesis</p>
            <p className="mt-[0.3cqh] font-body text-[0.85cqw] leading-snug text-white/85">En la simulación, la red completa trasladaba el planeta.</p>
          </div>
          <div className="border px-[0.7cqw] py-[0.6cqh]" style={{ borderColor: `${ALERT}66` }}>
            <p className="font-mono text-[0.55cqw] uppercase tracking-[0.15em] text-[#FFB4A0]">En la película</p>
            <p className="mt-[0.3cqh] font-body text-[0.85cqw] leading-snug text-white/85">La red pierde sus conexiones y el traslado no llega a producirse.</p>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ───────────── Escena 21 · La historia de Shalla-Bal ───────────── */

export const SHALLA_STEPS = 4

/** Símbolo gráfico original (no es un alfabeto oficial). */
function Glyph({ k, color }: { k: number; color: string }) {
  const p = { fill: 'none', stroke: color, strokeWidth: 3, strokeLinecap: 'round' as const }
  return (
    <svg viewBox="0 0 60 60" className="h-full w-full" aria-hidden>
      <circle cx="30" cy="30" r="24" {...p} strokeOpacity="0.35" />
      {k === 0 && <path {...p} d="M30 10 L30 50 M14 30 A16 16 0 0 0 46 30" />}
      {k === 1 && <path {...p} d="M14 18 L46 42 M46 18 L14 42 M30 8 L30 16" />}
      {k === 2 && <path {...p} d="M12 40 Q30 6 48 40 M22 40 L38 40" />}
      {k === 3 && <path {...p} d="M18 18 L42 18 L30 44 Z M30 44 L30 52" />}
    </svg>
  )
}

function Scope({ color }: { color: string }) {
  const d = useMemo(() => {
    let s = 'M0 30'
    for (let x = 0; x <= 200; x += 2) s += ` L${x} ${30 + Math.sin(x * 0.18) * 10 * Math.sin(x * 0.03) + Math.sin(x * 0.9) * 3}`
    return s
  }, [])
  return (
    <svg viewBox="0 0 200 60" preserveAspectRatio="none" className="h-full w-full" aria-hidden>
      <path d="M0 30 L200 30 M50 0 L50 60 M100 0 L100 60 M150 0 L150 60" stroke={CREAM} strokeOpacity="0.15" />
      <path className="c16-scan" d={d} fill="none" stroke={color} strokeWidth="1.6" />
    </svg>
  )
}

export function ShallaBalStory({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [sel, setSel] = useState<string | null>(null)
  const { signalsRead } = useStore(c16)
  useBeats(root, step, ({ reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL16.surfer, mode: 'cosmic', intensity: 0.2 })
  })
  const s = SIGNALS.find((x) => x.id === sel)
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Head16 kicker="Escena 21 · Johnny estudia la señal" title="La historia de Shalla-Bal" color={JOHNNY} />
      <div className="js-s0 invisible absolute left-[5cqw] top-[22cqh] w-[50cqw]">
        <RetroPanel title="Análisis de señales cósmicas" code="Mensajes de Silver Surfer" color={JOHNNY}>
          <div className="flex items-center gap-[1cqw]">
            <Face16 p={CAST16.johnny} className="h-[10cqh] w-[5.6cqw] shrink-0" label={false} />
            <div className="h-[10cqh] flex-1 rounded-[0.6cqw] border border-[#F2E6C8]/20 bg-[#06141C]">
              <Scope color={SURFER} />
            </div>
          </div>
          <p className="mt-[0.8cqh] font-body text-[0.95cqw] leading-snug text-white/85">Johnny estudia las señales y mensajes que Silver Surfer ha transmitido, buscando su significado.</p>
          <Source kind="film" className="mt-[0.4cqh]" />
        </RetroPanel>
      </div>
      <div className="js-s1 invisible absolute bottom-[12cqh] left-[5cqw] w-[50cqw]">
        <p className="font-mono text-[0.6cqw] uppercase tracking-[0.2em] text-[#FFD8A0]">Toca un símbolo para traducirlo · {signalsRead.length}/{SIGNALS.length}</p>
        <div className="mt-[0.8cqh] flex gap-[1cqw]">
          {SIGNALS.map((x) => (
            <button key={x.id} type="button" onClick={(e) => (setSel(x.id), addTo16('signalsRead', x.id), audio.sfx('scan'), e.currentTarget.blur())} className="size-[7cqw] rounded-[0.8cqw] border-2 bg-black/60 p-[0.8cqw] transition-transform hover:scale-105" style={{ borderColor: sel === x.id ? JOHNNY : signalsRead.includes(x.id) ? `${SURFER}88` : 'rgb(255 255 255 / 0.2)' }}>
              <Glyph k={x.glyph} color={sel === x.id ? '#FFE2A0' : SURFER} />
            </button>
          ))}
        </div>
        <p className="mt-[1cqh] min-h-[3cqh] font-mono text-[0.85cqw] uppercase tracking-[0.08em] text-white">{s ? <TypeText key={s.id} text={`▸ ${s.meaning}`} speed={28} /> : '▸ …'}</p>
        <p className="font-mono text-[0.5cqw] uppercase tracking-[0.12em] text-white/40">Símbolos gráficos originales · no es un idioma oficial</p>
      </div>
      <div className="js-s2 invisible absolute right-[4cqw] top-[22cqh] w-[36cqw]">
        <RetroPanel title="Lo que descubre Johnny" color={SURFER}>
          <ul className="space-y-[0.7cqh] font-body text-[0.98cqw] leading-snug text-white/90">
            <li>· La heraldo se llama <b className="text-white">Shalla-Bal</b>.</li>
            <li>· Su mundo natal es <b className="text-white">Zenn-La</b>.</li>
            <li>· Aceptó convertirse en heraldo de Galactus para proteger su planeta.</li>
          </ul>
          <Source kind="film" className="mt-[0.6cqh]" />
        </RetroPanel>
      </div>
      <div className="js-s3 invisible absolute bottom-[12cqh] right-[4cqw] w-[36cqw]">
        <RetroPanel color={ORANGE}>
          <p className="font-body text-[0.98cqw] leading-snug text-white/90">Johnny comprende sus motivaciones y el sufrimiento que carga por su papel. Ya no la ve solo como una amenaza.</p>
          <p className="mt-[0.4cqh] font-mono text-[0.55cqw] uppercase tracking-[0.15em]" style={{ color: SKY }}>
            Esta conexión será importante en la batalla final
          </p>
        </RetroPanel>
      </div>
    </div>
  )
}
