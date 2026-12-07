import { useRef, useState } from 'react'
import { audio } from '../../../engine/audio'
import { useStore } from '../../../lib/createStore'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { Caveat, Figure, Head12, Panel } from '../../acto-3/c12/kit12'
import { useBeats } from '../../acto-3/c12/useBeats'
import { Source, TvaStamp } from '../../shared/tva/TvaKit'
import { ADAPT_POWERS, DOFP_SYNC, LATER_FILMS, RECAST, SENTINELS, SURVIVORS, TIME_RULES15 } from './content15'
import { addTo15, btn15, c15, CAST15, CEREBRO, MAG, MYST_EYE, MYSTIQUE, PAL15, PHOENIX, SENTINEL, sfx15, X_BLUE, X_YELLOW } from './data15'
import { Face15, FactList, XPanel } from './kit15'

/* ═══════════════════════════════════════════════════════════════
   Escenas 17–22 del Capítulo 15: X-Men: Days of Future Past
   (Centinelas, el futuro de 2023, el viaje de la conciencia de
   Logan, la decisión de Mystique), la nueva cronología y
   Apocalypse / Dark Phoenix.
   ═══════════════════════════════════════════════════════════════ */

/** Centinela (diseño propio de la presentación, no el modelo oficial). */
function SentinelArt({ kind, tint, className = '' }: { kind: 'proto' | 'future'; tint?: string; className?: string }) {
  const body = kind === 'proto' ? '#7A7468' : '#26222E'
  const plate = tint ?? (kind === 'proto' ? '#A89A70' : '#3A3448')
  return (
    <svg viewBox="0 0 100 160" className={className} aria-hidden>
      <rect x="34" y="6" width="32" height="28" rx={kind === 'proto' ? 12 : 4} fill={body} stroke={plate} strokeWidth="2" style={{ transition: 'stroke 0.6s' }} />
      <rect x="40" y="16" width="20" height="5" fill="#FF3A2E" opacity="0.9" />
      <path d="M22 38 L78 38 L72 92 L28 92 Z" fill={body} stroke={plate} strokeWidth="2" style={{ transition: 'stroke 0.6s' }} />
      {kind === 'future' && [46, 56, 66, 76].map((y) => <line key={y} x1="28" y1={y} x2="72" y2={y} stroke={plate} strokeWidth="2.5" style={{ transition: 'stroke 0.6s' }} />)}
      <rect x="8" y="40" width="12" height="52" rx="5" fill={body} stroke={plate} strokeWidth="2" />
      <rect x="80" y="40" width="12" height="52" rx="5" fill={body} stroke={plate} strokeWidth="2" />
      <rect x="32" y="94" width="14" height="62" fill={body} stroke={plate} strokeWidth="2" />
      <rect x="54" y="94" width="14" height="62" fill={body} stroke={plate} strokeWidth="2" />
      <circle cx="50" cy="60" r="6" fill={tint ?? '#FF3A2E'} opacity="0.8" style={{ transition: 'fill 0.6s' }} />
    </svg>
  )
}

/* ───────────── Escena 17 · Los Centinelas ───────────── */

export const SENTINEL_STEPS = 3

export function Sentinels({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [sel, setSel] = useState('trask')
  const [power, setPower] = useState<string | null>(null)
  const { sentinelsSeen } = useStore(c15)
  useBeats(root, step, ({ tl, reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL15.sentinel, mode: 'embers', intensity: 0.15 })
    if (reached(1)) tl.add(() => sfx15('sentinel'), 0)
  })
  const s = SENTINELS.find((x) => x.id === sel)!
  const pw = ADAPT_POWERS.find((p) => p.id === power)
  const open = (id: string) => {
    setSel(id)
    addTo15('sentinelsSeen', id)
    audio.sfx('scan')
  }
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={{ background: 'radial-gradient(circle at 70% 40%, rgb(176 58 58 / 0.12), transparent 60%)' }}>
      <Head12 kicker="Escena 17 · X-Men: Days of Future Past (2014)" title="Los Centinelas" color="#FF8A7A" sub="Robots diseñados para detectar y combatir mutantes." />
      <div className="js-s1 invisible absolute left-[5cqw] top-[32cqh] w-[52cqw]">
        <XPanel title="Interfaz de identificación" code={`Identificados ${sentinelsSeen.length}/${SENTINELS.length}`} color={SENTINEL}>
          <div className="flex gap-[0.4cqw]">
            {SENTINELS.map((x) => (
              <button key={x.id} type="button" onClick={(e) => (open(x.id), e.currentTarget.blur())} className="border px-[0.7cqw] py-[0.45cqh] text-left" style={{ borderColor: sel === x.id ? x.color : 'rgb(255 255 255 / 0.2)', background: sel === x.id ? `${x.color}22` : 'transparent' }}>
                <p className="font-hud text-[0.8cqw] font-bold uppercase text-white">
                  {sentinelsSeen.includes(x.id) ? '✓ ' : ''}
                  {x.name}
                </p>
                <p className="font-mono text-[0.52cqw] uppercase tracking-[0.12em] text-white/50">{x.era}</p>
              </button>
            ))}
          </div>
          <div key={s.id} className="mt-[1.2cqh] flex gap-[1.2cqw]">
            <div className="flex h-[24cqh] w-[11cqw] shrink-0 items-end justify-center border border-white/10 bg-black/50">
              {s.id === 'trask' ? <Face15 p={CAST15.trask} className="h-full w-full" /> : <SentinelArt kind={s.id as 'proto' | 'future'} className="h-[92%]" />}
            </div>
            <FactList items={s.facts} color={s.color} className="flex-1" />
          </div>
        </XPanel>
      </div>
      <div className="js-s0 invisible absolute right-[4cqw] top-[20cqh] w-[34cqw]">
        <p className="font-body text-[1cqw] leading-snug text-white/85">
          <b className="text-white">Bolivar Trask</b> desarrolla un programa de Centinelas. En el futuro de la película, sus versiones avanzadas casi acaban con los mutantes.
        </p>
        <Source kind="fox" className="mt-[0.8cqh]" />
      </div>
      <div className="js-s2 invisible absolute right-[4cqw] top-[34cqh] w-[34cqw]">
        <XPanel title="Adaptación a los poderes" code="Representación" color="#8A3AC8">
          <p className="font-body text-[0.85cqw] leading-snug text-white/70">Elige un poder mutante: el Centinela del futuro modifica su cuerpo para contrarrestarlo.</p>
          <div className="mt-[1cqh] flex flex-wrap gap-[0.4cqw]">
            {ADAPT_POWERS.map((p) => (
              <button key={p.id} type="button" onClick={(e) => (setPower(p.id), sfx15('sentinel'), e.currentTarget.blur())} className={btn15} style={{ borderColor: power === p.id ? p.color : 'rgb(255 255 255 / 0.25)', background: power === p.id ? `${p.color}33` : undefined }}>
                {p.label}
              </button>
            ))}
          </div>
          <div className="mt-[1cqh] flex items-center gap-[1cqw]">
            <SentinelArt kind="future" tint={pw?.color} className="h-[20cqh] w-auto" />
            <div>
              <p className="font-mono text-[0.62cqw] uppercase tracking-[0.2em]" style={{ color: pw ? pw.color : 'rgb(255 255 255 / 0.4)' }}>
                {pw ? `Poder detectado: ${pw.label}` : 'Esperando'}
              </p>
              {pw && (
                <p key={pw.id} className="mt-[0.5cqh] font-display text-[1.4cqw] uppercase leading-none text-white">
                  Adaptación completada
                </p>
              )}
            </div>
          </div>
          <Caveat className="mt-[1cqh]" color="#FF8A7A">
            La película muestra que se adaptan a distintos poderes. Los emparejamientos de esta interfaz son ilustrativos: no hay especificaciones técnicas oficiales.
          </Caveat>
        </XPanel>
      </div>
    </div>
  )
}

/* ───────────── Escena 18 · Un futuro destruido ───────────── */

export const RUINED_STEPS = 4

function RuinedCity({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 90" preserveAspectRatio="xMidYMax slice" className={className} aria-hidden>
      <defs>
        <linearGradient id="c15-ash" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1a0a0a" />
          <stop offset="0.7" stopColor="#3a1410" />
          <stop offset="1" stopColor="#0a0505" />
        </linearGradient>
      </defs>
      <rect width="160" height="90" fill="url(#c15-ash)" />
      <path d="M0 90 L0 60 L8 60 L8 48 L14 52 L16 40 L22 40 L24 56 L32 56 L33 44 L40 36 L44 46 L50 46 L52 58 L60 58 L62 42 L66 38 L70 50 L78 50 L80 30 L86 34 L88 52 L96 52 L98 44 L104 46 L106 56 L114 56 L116 38 L122 42 L124 54 L132 54 L134 46 L140 48 L142 58 L150 58 L152 50 L160 52 L160 90 Z" fill="#070404" />
      {[12, 46, 84, 118, 146].map((x, i) => (
        <rect key={x} x={x} y={62 + (i % 2) * 6} width="1.4" height="1" fill="#FF6A3A" opacity="0.6" />
      ))}
    </svg>
  )
}

export function RuinedFuture({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL15.future, mode: 'embers', intensity: 0.25 })
      if (!reduced) tl.fromTo(q('.js-beam'), { rotate: -18 }, { rotate: 18, duration: 5, repeat: -1, yoyo: true, ease: 'sine.inOut', stagger: 1.3 }, 0)
    }
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <div className="js-s0 invisible absolute inset-0">
        <RuinedCity className="absolute inset-0 h-full w-full" />
        {[22, 58, 82].map((x) => (
          <div key={x} className="absolute top-[20cqh]" style={{ left: `${x}cqw` }}>
            <div className="js-beam h-[70cqh] w-[6cqw] origin-top" style={{ background: 'linear-gradient(180deg, rgb(255 90 70 / 0.35), transparent)', clipPath: 'polygon(45% 0, 55% 0, 100% 100%, 0 100%)' }} />
          </div>
        ))}
        {[18, 54, 78].map((x) => (
          <div key={x} className="absolute top-[12cqh]" style={{ left: `${x}cqw` }}>
            <SentinelArt kind="future" className="h-[22cqh] w-auto opacity-80" />
          </div>
        ))}
      </div>
      <Head12 kicker="Escena 18 · El futuro de 2023 en Days of Future Past" title="Un futuro destruido" color="#FF8A7A" />
      <div className="absolute left-[5cqw] top-[48cqh] w-[42cqw] space-y-[1.2cqh]">
        <Panel className="js-s1 invisible px-[1.1cqw] py-[1cqh]" color={SENTINEL}>
          <p className="font-hud text-[1cqw] font-bold uppercase text-white">Mutantes perseguidos</p>
          <p className="mt-[0.3cqh] font-body text-[0.9cqw] leading-snug text-white/80">Los Centinelas persiguen a los mutantes y a quienes los ayudan. Los supervivientes se esconden en refugios y cambian de lugar sin descanso.</p>
          <Source kind="fox" className="mt-[0.6cqh]" />
        </Panel>
        <Panel className="js-s2 invisible px-[1.1cqw] py-[1cqh]" color={X_YELLOW}>
          <p className="font-hud text-[1cqw] font-bold uppercase text-white">Los supervivientes</p>
          <div className="mt-[0.6cqh] flex flex-wrap gap-[0.4cqw]">
            {SURVIVORS.map((s) => (
              <span key={s} className="border border-white/20 bg-black/60 px-[0.5cqw] py-[0.2cqh] font-mono text-[0.62cqw] uppercase tracking-[0.1em] text-white/85">
                {s}
              </span>
            ))}
          </div>
        </Panel>
      </div>
      <div className="js-s3 invisible absolute right-[4cqw] top-[48cqh] w-[42cqw]">
        <Panel className="px-[1.2cqw] py-[1.2cqh]" color={CEREBRO}>
          <div className="flex items-center gap-[1cqw]">
            <Face15 p={CAST15.charles} className="h-[12cqh] w-[6.5cqw] shrink-0" label={false} />
            <span className="font-display text-[1.6cqw] text-white">+</span>
            <Face15 p={CAST15.erik} className="h-[12cqh] w-[6.5cqw] shrink-0" label={false} />
          </div>
          <p className="mt-[1cqh] font-body text-[1cqw] leading-snug text-white/85">Frente a una amenaza común, Charles y Erik, ya mayores, vuelven a colaborar. Sus diferencias siguen ahí, pero comparten el mismo objetivo: salvar a los mutantes.</p>
          <Source kind="fox" className="mt-[0.6cqh]" />
        </Panel>
      </div>
    </div>
  )
}

/* ───────────── Escena 19 · Cambiar el pasado ───────────── */

export const PAST_STEPS = 3

export function ChangeThePast({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [i, setI] = useState(0)
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL15.xmen, mode: 'electric', intensity: 0.2 })
      tl.fromTo(q('.js-arc'), { strokeDashoffset: 100 }, { strokeDashoffset: 0, duration: reduced ? 0.3 : 1.6 }, 0.4)
    }
  })
  const go = (d: number) => {
    setI((k) => Math.max(0, Math.min(DOFP_SYNC.length - 1, k + d)))
    audio.sfx('select')
  }
  const e = DOFP_SYNC[i]
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Head12 kicker="Escena 19 · El plan" title="Cambiar el pasado" color={X_YELLOW} />
      <div className="js-s0 invisible absolute left-[5cqw] top-[20cqh] w-[90cqw]">
        <div className="relative flex h-[13cqh] items-center justify-between">
          <div className="w-[26cqw]">
            <p className="font-display text-[1.6cqw] uppercase leading-none text-[#FFD8A0]">1973</p>
            <p className="font-body text-[0.85cqw] leading-snug text-white/75">El cuerpo joven de Logan.</p>
          </div>
          <svg viewBox="0 0 100 20" preserveAspectRatio="none" className="absolute left-[27cqw] top-[3cqh] h-[9cqh] w-[36cqw] overflow-visible" aria-hidden>
            <path className="js-arc" d="M98 19 Q50 -4 2 19" fill="none" stroke={X_YELLOW} strokeWidth="0.5" pathLength={100} strokeDasharray="100" strokeDashoffset="100" />
          </svg>
          <p className="absolute left-1/2 -top-[1.4cqh] -translate-x-1/2 font-mono text-[0.6cqw] uppercase tracking-[0.2em] text-[#FFD84A]">Solo viaja la conciencia</p>
          <div className="w-[26cqw] text-right">
            <p className="font-display text-[1.6cqw] uppercase leading-none text-[#FF8A7A]">2023</p>
            <p className="font-body text-[0.85cqw] leading-snug text-white/75">Kitty Pryde envía la mente de Logan al pasado; su capacidad de regenerarse le permite resistirlo.</p>
          </div>
        </div>
        <div className="mt-[0.6cqh] flex items-center gap-[0.8cqw]">
          <Source kind="fox" />
          <Source kind="comic" />
          <p className="font-body text-[0.78cqw] text-white/55">En los cómics originales, el viaje y quién lo protagoniza son distintos.</p>
        </div>
        <p className="mt-[0.8cqh] font-body text-[0.95cqw] leading-snug text-white/85">Misión: encontrar a los jóvenes Charles y Erik y, juntos, impedir los hechos que llevarán al futuro de los Centinelas.</p>
      </div>
      <div className="js-s1 invisible absolute left-[5cqw] top-[48cqh] w-[90cqw]">
        <div className="grid grid-cols-2 gap-[0.6cqw]">
          <div className="border-t-[0.3cqw] border-[#FFD8A0] bg-black/60 px-[1.2cqw] py-[1cqh]">
            <p className="font-mono text-[0.65cqw] uppercase tracking-[0.3em] text-[#FFD8A0]">1973 — Pasado</p>
            <p key={`p${i}`} className="mt-[0.6cqh] min-h-[7cqh] font-body text-[1.05cqw] leading-snug text-white">{e.past}</p>
          </div>
          <div className="border-t-[0.3cqw] border-[#FF8A7A] bg-black/60 px-[1.2cqw] py-[1cqh]">
            <p className="font-mono text-[0.65cqw] uppercase tracking-[0.3em] text-[#FF8A7A]">2023 — Futuro</p>
            <p key={`f${i}`} className="mt-[0.6cqh] min-h-[7cqh] font-body text-[1.05cqw] leading-snug text-white">{e.future}</p>
          </div>
        </div>
        <div className="mt-[1cqh] flex items-center gap-[0.8cqw]">
          <button type="button" onClick={(ev) => (go(-1), ev.currentTarget.blur())} className={btn15} style={{ borderColor: 'rgb(255 255 255 / 0.3)' }} disabled={i === 0}>
            ◀
          </button>
          <div className="flex flex-1 gap-[0.3cqw]">
            {DOFP_SYNC.map((_, k) => (
              <button key={k} type="button" onClick={(ev) => (setI(k), audio.sfx('select'), ev.currentTarget.blur())} className="h-[1cqh] flex-1" style={{ background: k <= i ? X_YELLOW : 'rgb(255 255 255 / 0.12)' }} aria-label={`Momento ${k + 1}`} />
            ))}
          </div>
          <button type="button" onClick={(ev) => (go(1), ev.currentTarget.blur())} className={btn15} style={{ borderColor: X_YELLOW }} disabled={i === DOFP_SYNC.length - 1}>
            ▶
          </button>
        </div>
      </div>
      <div className="js-s2 invisible absolute inset-x-[5cqw] top-[72cqh] grid grid-cols-3 gap-[0.8cqw]">
        {TIME_RULES15.map((r) => (
          <div key={r.id} className="border-l-[0.25cqw] bg-black/55 px-[0.9cqw] py-[0.7cqh]" style={{ borderColor: r.color }}>
            <p className="font-hud text-[0.9cqw] font-bold uppercase text-white">{r.t}</p>
            <p className="font-body text-[0.78cqw] leading-snug text-white/75">{r.d}</p>
          </div>
        ))}
        <p className="col-span-3 font-mono text-[0.58cqw] uppercase tracking-[0.15em] text-white/45">Cada saga tiene sus propias reglas temporales: no hay que suponer que funcionan igual.</p>
      </div>
    </div>
  )
}

/* ───────────── Escena 20 · La decisión de Mystique ───────────── */

export const DECISION_STEPS = 4

export function MystiqueDecision({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [view, setView] = useState<'ruined' | 'changed'>('ruined')
  const { mystiqueFileAt } = useStore(c15)
  useBeats(root, step, ({ reached }) => {
    if (reached(0)) deferAtmosphere({ palette: { ...PAL15.xmen, glow: MYSTIQUE, accent: MYST_EYE }, mode: 'electric', intensity: 0.18 })
  })
  const ruined = view === 'ruined'
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Head12 kicker="Escena 20 · París y Washington, 1973" title="La decisión de Mystique" color="#7AA0FF" />
      <div className="absolute left-[5cqw] top-[20cqh] w-[40cqw] space-y-[1.4cqh]">
        <div className="js-s0 invisible flex gap-[1cqw]">
          <Face15 p={CAST15.raven} className="h-[14cqh] w-[8cqw] shrink-0" label={false} />
          <div>
            {mystiqueFileAt && <p className="font-mono text-[0.58cqw] uppercase tracking-[0.15em] text-[#FFD08A]">Expediente recuperado · escena 11</p>}
            <p className="mt-[0.4cqh] font-body text-[0.95cqw] leading-snug text-white/85">Raven quiere matar a Trask para vengar a los mutantes con los que experimentó. Si lo hace, la capturan.</p>
            <Source kind="fox" className="mt-[0.5cqh]" />
          </div>
        </div>
        <div className="js-s1 invisible border-l-[0.25cqw] pl-[1cqw]" style={{ borderColor: SENTINEL }}>
          <p className="font-hud text-[1cqw] font-bold uppercase text-white">Una consecuencia en cadena</p>
          <p className="mt-[0.3cqh] font-body text-[0.92cqw] leading-snug text-white/80">Su captura entrega su ADN al programa de Trask. Con él, los Centinelas aprenden a adaptarse… y nace el futuro de 2023.</p>
          <Source kind="fox" className="mt-[0.5cqh]" />
        </div>
        <div className="js-s2 invisible border-l-[0.25cqw] pl-[1cqw]" style={{ borderColor: CEREBRO }}>
          <p className="font-hud text-[1cqw] font-bold uppercase text-white">Charles no la obliga</p>
          <p className="mt-[0.3cqh] font-body text-[0.92cqw] leading-snug text-white/80">Podría controlar su mente, pero decide hablarle y confiar en ella: le pide que elija otro camino. Erik, en cambio, cree que solo la fuerza los protegerá.</p>
          <p className="mt-[0.3cqh] font-body text-[0.92cqw] leading-snug text-white/80">Raven baja el arma frente a todo el mundo.</p>
          <Source kind="fox" className="mt-[0.5cqh]" />
        </div>
      </div>
      <div className="js-s3 invisible absolute right-[4cqw] top-[20cqh] w-[46cqw]">
        <div className="flex gap-[0.4cqw]">
          <button type="button" onClick={(e) => (setView('ruined'), sfx15('sentinel'), e.currentTarget.blur())} className={btn15} style={{ borderColor: ruined ? SENTINEL : 'rgb(255 255 255 / 0.25)', background: ruined ? `${SENTINEL}33` : undefined }}>
            Futuro devastado
          </button>
          <button type="button" onClick={(e) => (setView('changed'), audio.sfx('reveal'), e.currentTarget.blur())} className={btn15} style={{ borderColor: !ruined ? X_BLUE : 'rgb(255 255 255 / 0.25)', background: !ruined ? `${X_BLUE}33` : undefined }}>
            Futuro modificado
          </button>
        </div>
        <div className="relative mt-[1cqh] h-[44cqh] overflow-hidden border" style={{ borderColor: ruined ? `${SENTINEL}88` : `${X_BLUE}88`, transition: 'border-color 0.6s' }}>
          <div className="absolute inset-0 transition-opacity duration-700" style={{ opacity: ruined ? 1 : 0 }}>
            <RuinedCity className="absolute inset-0 h-full w-full" />
            <SentinelArt kind="future" className="absolute left-[10%] top-[8%] h-[50%] w-auto opacity-85" />
            <SentinelArt kind="future" className="absolute right-[12%] top-[14%] h-[44%] w-auto opacity-70" />
          </div>
          <div className="absolute inset-0 transition-opacity duration-700" style={{ opacity: ruined ? 0 : 1, background: 'linear-gradient(180deg, #2a5ab8 0%, #8ac0ff 55%, #2a4a2a 56%, #142814 100%)' }}>
            <div className="absolute bottom-[44%] left-[18%] h-[24%] w-[64%] bg-[#1a2a48]" style={{ clipPath: 'polygon(0 100%, 0 40%, 12% 30%, 24% 40%, 24% 20%, 50% 0, 76% 20%, 76% 40%, 88% 30%, 100% 40%, 100% 100%)' }} />
            <div className="absolute bottom-[10%] left-[20%] flex gap-[1cqw]">
              {[X_YELLOW, CEREBRO, '#DDE6F2', PHOENIX, '#9FE0FF'].map((c, k) => (
                <Figure key={k} color={c} className="h-[12cqh] w-auto" />
              ))}
            </div>
          </div>
          <p className="absolute bottom-[1cqh] left-[1cqw] font-display text-[1.6cqw] uppercase leading-none text-white" style={{ textShadow: '0 0 1cqw #000' }}>
            {ruined ? 'Si Raven dispara' : 'Si Raven elige otro camino'}
          </p>
        </div>
        <div className="mt-[1cqh] flex items-center gap-[0.8cqw]">
          <Source kind="fox" />
          <Source kind="interp" />
        </div>
        <Caveat className="mt-[1cqh]" color={MYST_EYE}>
          Las películas muestran estos dos futuros. Cualquier otra ramificación («¿y si…?») sería una hipótesis, no un hecho oficial.
        </Caveat>
      </div>
    </div>
  )
}

/* ───────────── Escena 21 · Una nueva cronología ───────────── */

export const CHRONO_STEPS = 3

export function NewTimeline({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL15.xmen, mode: 'electric', intensity: 0.2 })
      tl.fromTo(q('.js-orig'), { scaleX: 0 }, { scaleX: 1, duration: reduced ? 0.3 : 1.2 }, 0.2)
    }
    if (reached(1)) tl.fromTo(q('.js-branch'), { strokeDashoffset: 100 }, { strokeDashoffset: 0, duration: reduced ? 0.3 : 1.4 }, 0.3).to(q('.js-dead'), { autoAlpha: 0.35, duration: 0.8 }, 0.4)
  })
  const node = (label: string, sub: string, color: string, cls: string, left: string, top: string) => (
    <div className={`${cls} invisible absolute`} style={{ left, top }}>
      <span className="block size-[1.2cqw] rounded-full border-[0.2cqw]" style={{ borderColor: color, background: '#05070c' }} />
      <p className="mt-[0.6cqh] w-[14cqw] font-hud text-[0.85cqw] font-bold uppercase leading-tight text-white">{label}</p>
      <p className="w-[14cqw] font-body text-[0.75cqw] leading-tight text-white/60">{sub}</p>
    </div>
  )
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Head12 kicker="Escena 21 · Diagrama simplificado" title="Una nueva cronología" color={X_YELLOW} />
      <div className="absolute inset-x-[5cqw] top-[24cqh] h-[46cqh]">
        <p className="js-s0 invisible absolute left-0 top-0 font-mono text-[0.65cqw] uppercase tracking-[0.25em] text-[#FF8A7A]">Cronología original</p>
        <div className="js-orig js-s0 invisible absolute left-0 right-0 top-[8cqh] h-[0.3cqh] origin-left bg-[#FF8A7A]/70" style={{ transform: 'scaleX(0)' }} />
        <div className="js-dead">
          {node('1973', 'Mystique es capturada', '#FF8A7A', 'js-s0', '22%', '6.6cqh')}
          {node('2000 · 2003 · 2006', 'X-Men · X2 · The Last Stand', '#FF8A7A', 'js-s0', '46%', '6.6cqh')}
          {node('2023', 'El futuro de los Centinelas', '#FF8A7A', 'js-s0', '80%', '6.6cqh')}
        </div>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="js-s1 invisible absolute inset-0 h-full w-full" aria-hidden>
          <path className="js-branch" d="M23 17 C 30 60, 34 70, 44 72 L 100 72" fill="none" stroke={X_BLUE} strokeWidth="0.6" pathLength={100} strokeDasharray="100" strokeDashoffset="100" />
        </svg>
        <div className="js-s1 invisible absolute left-[18%] top-[16cqh] border border-[#FFD84A] bg-black/80 px-[0.8cqw] py-[0.5cqh]">
          <p className="font-hud text-[0.85cqw] font-bold uppercase text-[#FFD84A]">Punto de modificación · 1973</p>
        </div>
        <p className="js-s1 invisible absolute left-[44%] top-[26cqh] font-mono text-[0.65cqw] uppercase tracking-[0.25em] text-[#9FC8FF]">Cronología modificada</p>
        {node('1983', 'X-Men: Apocalypse', X_BLUE, 'js-s1', '52%', '31.6cqh')}
        {node('1992', 'Dark Phoenix', X_BLUE, 'js-s1', '70%', '31.6cqh')}
        {node('2023', 'Logan despierta en la escuela', X_YELLOW, 'js-s2', '86%', '31.6cqh')}
      </div>
      <div className="absolute inset-x-[5cqw] top-[72cqh] grid grid-cols-[1.2fr_1fr] gap-[1.4cqw]">
        <Panel className="js-s2 invisible px-[1.1cqw] py-[0.9cqh]" color={X_YELLOW}>
          <p className="font-body text-[0.92cqw] leading-snug text-white/85">Al volver a 2023, Logan despierta en un futuro distinto: Jean, Scott, Hank y otros personajes que había perdido vuelven a estar vivos. Él recuerda lo que los demás no vivieron.</p>
          <Source kind="fox" className="mt-[0.5cqh]" />
        </Panel>
        <Caveat className="js-s2 invisible" color={CEREBRO}>
          Es una simplificación. Las películas de Fox contienen inconsistencias cronológicas que no intentamos resolver con información inventada.
        </Caveat>
      </div>
    </div>
  )
}

/* ───────────── Escena 22 · Apocalypse y Dark Phoenix ───────────── */

export const LATER_STEPS = 3

export function ApocalypseDarkPhoenix({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL15.xmen, mode: 'electric', intensity: 0.2 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Head12 kicker="Escena 22 · La cronología modificada" title="Apocalypse y Dark Phoenix" color={X_YELLOW} />
      <div className="absolute left-[5cqw] top-[20cqh] w-[44cqw] space-y-[1.4cqh]">
        {LATER_FILMS.map((f) => (
          <div key={f.id} className="js-s0 invisible border-l-[0.3cqw] bg-black/55 px-[1.1cqw] py-[1cqh]" style={{ borderColor: f.color }}>
            <p className="font-display text-[1.6cqw] uppercase leading-none text-white">
              <span style={{ color: f.color }}>{f.year}</span> · {f.title}
            </p>
            <ul className="mt-[0.8cqh] space-y-[0.4cqh] font-body text-[0.9cqw] leading-snug text-white/80">
              {f.beats.map((b) => (
                <li key={b}>· {b}</li>
              ))}
            </ul>
          </div>
        ))}
        <div className="js-s0 invisible flex items-center gap-[0.8cqw]">
          <Source kind="fox" />
          <p className="font-body text-[0.78cqw] text-white/55">Resumen breve: no desarrollamos las dos películas en detalle.</p>
        </div>
      </div>
      <div className="js-s1 invisible absolute right-[4cqw] top-[20cqh] w-[42cqw]">
        <XPanel title="Cambios de reparto" code="Dos generaciones" color={X_BLUE}>
          <div className="grid grid-cols-[1.2fr_1fr_1fr] gap-y-[0.5cqh] font-body text-[0.85cqw]">
            <span className="font-mono text-[0.55cqw] uppercase tracking-[0.15em] text-white/45">Personaje</span>
            <span className="font-mono text-[0.55cqw] uppercase tracking-[0.15em] text-white/45">Trilogía original</span>
            <span className="font-mono text-[0.55cqw] uppercase tracking-[0.15em] text-white/45">Versión joven</span>
            {RECAST.map((r) => (
              <div key={r.who} className="contents">
                <span className="border-t border-white/10 pt-[0.4cqh] font-hud font-bold uppercase text-white">{r.who}</span>
                <span className="border-t border-white/10 pt-[0.4cqh] text-white/80">{r.a}</span>
                <span className="border-t border-white/10 pt-[0.4cqh] text-white/80">{r.b}</span>
              </div>
            ))}
          </div>
        </XPanel>
      </div>
      <div className="js-s2 invisible absolute right-[4cqw] top-[72cqh] w-[42cqw] space-y-[0.8cqh]">
        <Caveat color={MAG}>Scott, Jean, Nightcrawler y Storm de estas películas son versiones jóvenes con otros actores. Los confirmados para Doomsday son los de la trilogía original (escena 29).</Caveat>
        <TvaStamp color={X_YELLOW} rotate={-2}>
          Versiones distintas
        </TvaStamp>
      </div>
    </div>
  )
}
