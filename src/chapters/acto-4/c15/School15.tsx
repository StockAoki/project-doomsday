import { useRef, useState } from 'react'
import { audio } from '../../../engine/audio'
import { useStore } from '../../../lib/createStore'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { AssetOr } from '../../acto-1/c03/GemIcon'
import { Caveat, Head12 } from '../../acto-3/c12/kit12'
import { useBeats } from '../../acto-3/c12/useBeats'
import { CerebroScanner } from '../../shared/cerebro/CerebroScanner'
import { spreadTargets } from '../../shared/cerebro/cerebroModel'
import { Source } from '../../shared/tva/TvaKit'
import { CEREBRO_SIGNALS, MANSION } from './content15'
import { addTo15, c15, CAST15, CEREBRO, MEDIA15, PAL15, sfx15, X_BLUE, X_YELLOW } from './data15'
import { Face15, XPanel } from './kit15'

/* ═══════════════════════════════════════════════════════════════
   Escenas 7–8 del Capítulo 15: la Mansión X (distribución
   conceptual) y Cerebro (CerebroScanner).
   ═══════════════════════════════════════════════════════════════ */

/* ───────────── Escena 7 · La Mansión X ───────────── */

export const MANSION_STEPS = 3

function MansionArt() {
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
      <defs>
        <linearGradient id="c15-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0a1430" />
          <stop offset="1" stopColor="#050912" />
        </linearGradient>
        <linearGradient id="c15-under" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#081226" />
          <stop offset="1" stopColor="#02040a" />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="100" height="52" fill="url(#c15-sky)" />
      <rect x="0" y="52" width="100" height="48" fill="url(#c15-under)" />
      {/* Casa: cuerpo, torres y tejados (silueta propia) */}
      <path d="M4 52 L4 26 L14 18 L24 26 L24 22 L50 10 L76 22 L76 26 L86 18 L96 26 L96 52 Z" fill="#0f1c38" stroke="#C8D2E0" strokeOpacity="0.35" strokeWidth="0.3" vectorEffect="non-scaling-stroke" />
      {Array.from({ length: 14 }, (_, i) => (
        <rect key={i} x={7 + i * 6.4} y={i % 2 ? 22 : 40} width="2.2" height="4" fill="#FFD84A" fillOpacity={0.15 + ((i * 7) % 5) / 12} />
      ))}
      <line x1="0" y1="52" x2="100" y2="52" stroke="#5AB8FF" strokeOpacity="0.6" strokeWidth="0.4" vectorEffect="non-scaling-stroke" />
      <line x1="50" y1="52" x2="50" y2="96" stroke="#5AB8FF" strokeOpacity="0.25" strokeDasharray="1 1" strokeWidth="0.3" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

export function XMansion({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [sel, setSel] = useState<string | null>(null)
  const { roomsSeen } = useStore(c15)
  useBeats(root, step, ({ tl, q, reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL15.xmen, mode: 'electric', intensity: 0.18 })
    if (reached(1)) tl.fromTo(q('.js-zone'), { autoAlpha: 0, scale: 0.9 }, { autoAlpha: 1, scale: 1, duration: 0.4, stagger: 0.08 }, 0)
  })
  const room = MANSION.find((r) => r.id === sel)
  const open = (id: string) => {
    setSel(id)
    addTo15('roomsSeen', id)
    audio.sfx('scan')
  }
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Head12 kicker="Escena 7 · Escuela Xavier para Jóvenes Dotados" title="La Mansión X" color={X_YELLOW} />
      <div className="js-s0 invisible absolute left-[4cqw] top-[20cqh] h-[64cqh] w-[58cqw] overflow-hidden border border-[#5AB8FF]/30">
        <AssetOr src={MEDIA15.mansion} alt="La Mansión X" className="absolute inset-0 h-full w-full object-cover opacity-60" fallback={<MansionArt />} />
        <span className="absolute left-[1cqw] top-[1cqh] font-mono text-[0.58cqw] uppercase tracking-[0.2em] text-white/60">Superficie</span>
        <span className="absolute left-[1cqw] top-[53%] font-mono text-[0.58cqw] uppercase tracking-[0.2em] text-[#9FD0FF]">Niveles inferiores</span>
        {MANSION.map((r) => (
          <button
            key={r.id}
            type="button"
            onClick={(e) => (open(r.id), e.currentTarget.blur())}
            className="js-zone invisible absolute border font-hud text-[0.78cqw] font-bold uppercase tracking-[0.1em] text-white transition-colors"
            style={{ left: `${r.x}%`, top: `${r.y}%`, width: `${r.w}%`, height: `${r.h}%`, borderColor: sel === r.id ? X_YELLOW : 'rgb(90 184 255 / 0.55)', background: sel === r.id ? 'rgb(255 199 44 / 0.22)' : 'rgb(3 8 20 / 0.6)' }}
          >
            {roomsSeen.includes(r.id) ? '✓ ' : ''}
            {r.name}
          </button>
        ))}
      </div>
      <div className="absolute right-[4cqw] top-[20cqh] w-[30cqw] space-y-[1.6cqh]">
        <XPanel className="js-s1 invisible" title={room?.name ?? 'Explora la escuela'} code={`${roomsSeen.length}/${MANSION.length} zonas`}>
          {room ? (
            <div key={room.id}>
              <p className="font-body text-[1cqw] leading-snug text-white/85">{room.d}</p>
              <Source kind={room.src} className="mt-[1cqh]" />
            </div>
          ) : (
            <p className="font-body text-[1cqw] leading-snug text-white/60">Toca una zona del plano para consultarla.</p>
          )}
        </XPanel>
        <Caveat className="js-s1 invisible" color={X_YELLOW}>
          Distribución conceptual creada para la presentación: no es un plano oficial de la mansión.
        </Caveat>
        <div className="js-s2 invisible border-l-[0.25cqw] pl-[1cqw]" style={{ borderColor: X_BLUE }}>
          <p className="font-hud text-[1.05cqw] font-bold uppercase text-white">Un hogar y una escuela</p>
          <p className="mt-[0.4cqh] font-body text-[0.95cqw] leading-snug text-white/80">Muchos alumnos llegan asustados o rechazados. En la escuela aprenden a controlar sus capacidades, a convivir y, si lo desean, a formar parte de los X-Men.</p>
          <Source kind="fox" className="mt-[0.8cqh]" />
        </div>
      </div>
    </div>
  )
}

/* ───────────── Escena 8 · Cerebro ───────────── */

export const CEREBRO_STEPS = 3

const TARGETS = spreadTargets(CEREBRO_SIGNALS.map((s) => ({ id: s.id as string, name: s.name, tag: s.tag, color: CAST15[s.id].color })))

export function Cerebro({ step, active }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [sel, setSel] = useState<string | null>(null)
  const { cerebroFound } = useStore(c15)
  const [initial] = useState(() => c15.get().cerebroFound)
  useBeats(root, step, ({ tl, reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL15.cerebro, mode: 'electric', intensity: 0.25 })
    if (reached(1)) tl.add(() => sfx15('cerebro'), 0)
  })
  const sig = CEREBRO_SIGNALS.find((s) => s.id === sel)
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Head12 kicker="Escena 8 · Sistema de localización" title="Cerebro" color={CEREBRO} />
      <div className="absolute right-[4cqw] top-[18cqh] w-[32cqw] space-y-[1.4cqh]">
        <div className="js-s0 invisible space-y-[1cqh] font-body text-[1cqw] leading-snug text-white/85">
          <p>
            Cerebro <b className="text-white">amplifica la telepatía de Charles</b>: le permite sentir mentes en todo el planeta y localizar personas, sobre todo mutantes.
          </p>
          <p className="text-white/70">En First Class, el joven Hank McCoy construye la primera versión. En X2, Stryker fabrica una copia para atacar a los mutantes.</p>
          <Source kind="fox" />
        </div>
        <XPanel className="js-s1 invisible" title={sig ? sig.name : 'Expediente'} code="Toca una señal identificada" color={CEREBRO}>
          {sig ? (
            <div key={sig.id} className="flex gap-[0.9cqw]">
              <Face15 p={CAST15[sig.id]} className="h-[12cqh] w-[6.5cqw] shrink-0" label={false} />
              <div>
                <p className="font-mono text-[0.62cqw] uppercase tracking-[0.15em] text-[#9FD0FF]">{sig.tag}</p>
                <p className="mt-[0.5cqh] font-body text-[0.95cqw] leading-snug text-white/85">{sig.d}</p>
              </div>
            </div>
          ) : (
            <p className="font-body text-[0.95cqw] text-white/55">Espera a que el barrido identifique las señales y toca una.</p>
          )}
        </XPanel>
        <p className="js-s1 invisible font-mono text-[0.6cqw] uppercase tracking-[0.15em] text-white/45">Descubiertos en total (guardado): {cerebroFound.length}/{TARGETS.length}</p>
        <p className="js-s2 invisible font-regal text-[1.1cqw] italic leading-snug text-[#DDF2FF]">Volveremos a usar Cerebro al final del capítulo para revelar a los X-Men confirmados para Doomsday.</p>
      </div>
      <div className="js-s1 invisible absolute left-[4cqw] top-[18cqh] h-[68cqh] w-[58cqw]">
        {active && step >= 1 && <CerebroScanner targets={TARGETS} initial={initial} selected={sel} onSelect={setSel} onDiscover={(id) => addTo15('cerebroFound', id)} className="h-full w-full" />}
      </div>
      <Source kind="sim" className="js-s1 invisible absolute bottom-[11cqh] left-[4cqw]" />
    </div>
  )
}
