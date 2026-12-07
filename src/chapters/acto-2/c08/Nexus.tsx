import { gsap } from 'gsap'
import { useEffect, useRef, useState } from 'react'
import { setAtmosphere } from '../../../engine/atmosphere'
import { audio } from '../../../engine/audio'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { useSteps } from '../../acto-1/c06/useSteps'
import { Interference } from '../c07/kit07'
import { clearFlow, createFlow, prune, RGB, setFlow, sprout, type FlowModel } from '../../shared/tva/timeline'
import { Gauge, Readout, Source, TimeFlow, TvaHead, TvaScreen } from '../../shared/tva/TvaKit'
import { TVA, TVA_PAL } from '../../shared/tva/tvaTheme'
import { saveSim } from './data08'

/* ═══════════════════════════════════════════════════════════════
   Escenas 6–7 del Capítulo 08: acontecimientos Nexus y el
   simulador de la TVA. Ambas son SIMULACIONES EDUCATIVAS.
   ═══════════════════════════════════════════════════════════════ */

const live = (m: FlowModel) => m.branches.filter((b) => b.status !== 'pruning')

/** Gráfica animada (SVG) de los últimos valores, con línea de umbral. */
function Spark({ data, threshold, className = '' }: { data: number[]; threshold: number; className?: string }) {
  const pts = data.map((v, i) => `${(i / Math.max(1, data.length - 1)) * 200},${60 - Math.min(1, v) * 56}`).join(' ')
  const over = (data[data.length - 1] ?? 0) >= threshold
  return (
    <svg viewBox="0 0 200 64" preserveAspectRatio="none" className={className} aria-hidden>
      {[16, 32, 48].map((y) => (
        <line key={y} x1="0" x2="200" y1={y} y2={y} stroke="#5a3a1e" strokeWidth="0.6" />
      ))}
      <line x1="0" x2="200" y1={60 - threshold * 56} y2={60 - threshold * 56} stroke={TVA.red} strokeDasharray="4 3" strokeWidth="1" />
      <polyline points={`0,64 ${pts} 200,64`} fill={over ? `${TVA.red}33` : `${TVA.amber}22`} stroke="none" />
      <polyline points={pts} fill="none" stroke={over ? TVA.red : TVA.glow} strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

/* ───────────── Escena 6 · Acontecimientos Nexus ───────────── */

const DECISIONS = [
  { id: 'inv', t: 0.2, title: 'Una inventora termina una máquina de energía ilimitada', a: 'La guarda en un cajón', b: 'La presenta al mundo', minor: false, effect: 'Cambian la economía, la política y la vida diaria de todo el planeta: la historia se separa de la prevista.', div: 0.42 },
  { id: 'king', t: 0.42, title: 'Un rey duda entre firmar la paz o declarar una guerra', a: 'Firma la paz', b: 'Declara la guerra', minor: false, effect: 'Millones de vidas siguen otro camino. Nace una rama completamente nueva.', div: 0.38 },
  { id: 'tea', t: 0.66, title: 'Una persona elige qué desayunar', a: 'Café', b: 'Té', minor: true, effect: 'Una variación mínima: el curso general de la historia no cambia. No es un acontecimiento Nexus.', div: 0.02 },
]
const NEXUS_LIMIT = 0.6
export const NEXUS_STEPS = 3

export function NexusEvents({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [model] = useState(() => createFlow({ mainY: 0.42, flow: 1 }))
  const [choice, setChoice] = useState<Record<string, 'a' | 'b'>>({})
  const [msg, setMsg] = useState<{ t: string; d: string; minor: boolean } | null>(null)
  const [stats, setStats] = useState({ branches: 0, alerts: 0 })
  const [hist, setHist] = useState<number[]>(() => Array(30).fill(0))
  const [evolve, setEvolve] = useState(false)
  const divRef = useRef(0)
  const ripple = useRef<HTMLDivElement>(null)

  useSteps(root, step, ({ tl, q, reached }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: TVA_PAL.office, mode: 'tva', intensity: 0.25 })
      tl.fromTo(q('.js-def > *'), { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.2 })
    }
    if (reached(1)) tl.fromTo(q('.js-sim'), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.15 })
    if (reached(2)) tl.fromTo(q('.js-caveat'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.6 })
  })

  // Indicadores: divergencia acumulada con un poco de ruido analógico.
  useEffect(() => {
    const id = window.setInterval(() => {
      const n = live(model).length
      const v = Math.min(1, divRef.current + n * 0.012 + Math.random() * 0.025)
      setHist((h) => [...h.slice(1), v])
      setStats((s) => ({ ...s, branches: n }))
    }, 450)
    return () => window.clearInterval(id)
  }, [model])

  // Evolución libre: las ramas existentes generan sub-ramas con el tiempo.
  useEffect(() => {
    if (!evolve) return
    const id = window.setInterval(() => {
      const ls = live(model)
      if (!ls.length || ls.length > 16) return
      const p = ls[Math.floor(Math.random() * ls.length)]
      sprout(model, { parent: p.id, t: 0.35 + Math.random() * 0.5, rgb: RGB.gold })
      divRef.current = Math.min(1, divRef.current + 0.04)
    }, 1400)
    return () => window.clearInterval(id)
  }, [evolve, model])

  const decide = (d: (typeof DECISIONS)[number], opt: 'a' | 'b') => {
    setChoice((c) => ({ ...c, [d.id]: opt }))
    if (opt === 'a') {
      audio.sfx('select')
      setMsg({ t: d.a, d: 'La historia sigue el camino previsto. No aparece ninguna rama.', minor: true })
      return
    }
    if (d.minor) {
      audio.sfx('select')
      divRef.current = Math.min(1, divRef.current + d.div)
      setMsg({ t: d.b, d: d.effect, minor: true })
      if (ripple.current) {
        ripple.current.style.left = `${d.t * 100}%`
        gsap.fromTo(ripple.current, { scale: 0.2, autoAlpha: 0.9 }, { scale: 2.6, autoAlpha: 0, duration: 1.4, ease: 'power2.out' })
      }
      return
    }
    // Una decisión importante abre una rama. Si ya existe, la nueva brota de la anterior.
    const prev = live(model).filter((b) => b.label === d.id)
    const parent = prev.length ? prev[prev.length - 1].id : null
    sprout(model, { parent, t: parent === null ? d.t : 0.3 + Math.random() * 0.3, label: d.id, status: 'nexus', rgb: parent === null ? RGB.orange : RGB.gold })
    divRef.current = Math.min(1, divRef.current + d.div * (parent === null ? 1 : 0.3))
    setStats((s) => ({ ...s, alerts: s.alerts + 1 }))
    setMsg({ t: d.b, d: d.effect, minor: false })
    audio.sfx(divRef.current >= NEXUS_LIMIT ? 'alarm' : 'whoosh')
    if (divRef.current >= NEXUS_LIMIT) setAtmosphere({ palette: TVA_PAL.alert })
  }

  const reset = () => {
    clearFlow(model)
    divRef.current = 0
    setChoice({})
    setMsg(null)
    setEvolve(false)
    setStats({ branches: 0, alerts: 0 })
    setHist(Array(30).fill(0))
    setAtmosphere({ palette: TVA_PAL.office })
    audio.sfx('select')
  }

  const div = hist[hist.length - 1]
  const alert = div >= NEXUS_LIMIT
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Interference />
      <TvaHead code="Departamento de Variaciones · formación" title="Acontecimientos Nexus" />
      <div className="js-def absolute right-[5cqw] top-[6cqh] w-[46cqw]">
        <p className="invisible font-body text-[1.1cqw] leading-snug text-white/90">
          En Loki, un <b className="text-[#FFB43A]">acontecimiento Nexus</b> es una desviación lo bastante importante como para crear una rama que se separa de la Sagrada Línea Temporal.
        </p>
        <p className="invisible mt-[0.6cqh] font-body text-[1cqw] leading-snug text-white/70">La TVA lo detecta como una alerta y envía agentes para "reiniciar" esa rama.</p>
      </div>

      <TvaScreen className="js-sim invisible absolute left-[4cqw] top-[22cqh] h-[44cqh] w-[60cqw]" label="Simulador de decisiones · modo formación">
        <TimeFlow model={model} className="absolute inset-0 h-full w-full" />
        <div ref={ripple} className="pointer-events-none invisible absolute top-[42%] size-[3cqw] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#9BE38A]" />
        {DECISIONS.map((d) => (
          <span key={d.id} className="pointer-events-none absolute top-[42%] size-[0.9cqw] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 bg-[#120a04]" style={{ left: `${d.t * 100}%`, borderColor: choice[d.id] === 'b' ? (d.minor ? TVA.stable : TVA.orange) : TVA.glow }} />
        ))}
        <div className="absolute left-[1.4cqw] top-[1.4cqh]">
          <Source kind="sim" />
        </div>
        {alert && (
          <div className="pointer-events-none absolute inset-0 animate-pulse border-[0.3cqw] border-[#E5482E]">
            <p className="absolute right-[1.4cqw] top-[1.2cqh] bg-[#E5482E] px-[0.6cqw] font-mono text-[0.75cqw] uppercase tracking-[0.2em] text-black">⚠ Alerta Nexus · la TVA intervendría</p>
          </div>
        )}
      </TvaScreen>

      <div className="js-sim invisible absolute right-[4cqw] top-[22cqh] w-[28cqw]">
        <div className="grid grid-cols-3 gap-[0.5cqw]">
          <Readout label="Ramas" value={stats.branches} />
          <Readout label="Alertas" value={stats.alerts} color={TVA.red} />
          <Readout label="Divergencia" value={`${Math.round(div * 100)}%`} color={alert ? TVA.red : TVA.glow} />
        </div>
        <div className="mt-[0.8cqh] border border-[#5a3a1e] bg-[#120a04]/90 p-[0.5cqw]">
          <p className="font-mono text-[0.55cqw] uppercase tracking-[0.25em] text-[#E9D6AE]/60">Divergencia respecto a lo previsto</p>
          <Spark data={hist} threshold={NEXUS_LIMIT} className="mt-[0.4cqh] h-[9cqh] w-full" />
        </div>
        <div className="mt-[0.8cqh] min-h-[13cqh] border-l-[0.25cqw] bg-black/70 px-[0.9cqw] py-[0.9cqh]" style={{ borderColor: msg ? (msg.minor ? TVA.stable : TVA.orange) : '#5a3a1e' }}>
          {msg ? (
            <>
              <p className="font-mono text-[0.65cqw] uppercase tracking-[0.2em]" style={{ color: msg.minor ? TVA.stable : TVA.orange }}>
                {msg.minor ? 'Sin ramificación' : 'Nueva ramificación'} · {msg.t}
              </p>
              <p className="mt-[0.4cqh] font-body text-[0.95cqw] leading-snug text-white/85">{msg.d}</p>
            </>
          ) : (
            <p className="font-body text-[0.95cqw] leading-snug text-white/60">Elige qué ocurre en cada acontecimiento hipotético. Puedes volver a elegir la opción diferente para que la rama siga ramificándose.</p>
          )}
        </div>
        <div className="mt-[0.8cqh] flex gap-[0.5cqw]">
          <button type="button" onClick={(e) => (setEvolve((v) => !v), audio.sfx('select'), e.currentTarget.blur())} className="flex-1 border border-[#FFB43A]/60 bg-[#1a0f04] py-[0.7cqh] font-mono text-[0.7cqw] uppercase tracking-[0.15em] text-[#FFD48A] hover:bg-[#3a2412]" style={{ background: evolve ? '#3a2412' : undefined }}>
            {evolve ? '■ Detener evolución' : '▶ Dejar evolucionar'}
          </button>
          <button type="button" onClick={(e) => (reset(), e.currentTarget.blur())} className="border border-white/30 px-[0.8cqw] py-[0.7cqh] font-mono text-[0.7cqw] uppercase tracking-[0.15em] text-white/70 hover:bg-white/10">
            Restablecer
          </button>
        </div>
      </div>

      <div className="js-sim invisible absolute inset-x-[4cqw] top-[68cqh] grid grid-cols-3 gap-[1cqw]">
        {DECISIONS.map((d) => (
          <div key={d.id} className="border border-[#5a3a1e] bg-[#120a04]/90 px-[0.9cqw] py-[0.9cqh]">
            <p className="font-body text-[0.92cqw] leading-tight text-white/90">{d.title}</p>
            <div className="mt-[0.7cqh] flex gap-[0.4cqw]">
              {(['a', 'b'] as const).map((o) => (
                <button
                  key={o}
                  type="button"
                  disabled={step < 1}
                  onClick={(e) => (decide(d, o), e.currentTarget.blur())}
                  className="flex-1 border px-[0.4cqw] py-[0.5cqh] text-left font-mono text-[0.62cqw] uppercase leading-tight tracking-[0.08em] hover:bg-white/10"
                  style={{ borderColor: choice[d.id] === o ? (o === 'a' ? TVA.stable : TVA.orange) : 'rgb(255 255 255 / 0.2)', color: o === 'a' ? '#CFEFC8' : '#FFD48A' }}
                >
                  {o === 'a' ? '● Previsto: ' : '◆ Diferente: '}
                  {o === 'a' ? d.a : d.b}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="js-caveat invisible absolute left-[4cqw] top-[83cqh] w-[60cqw] -translate-y-1/2 border border-[#9BE38A]/50 bg-[#06120a]/90 px-[1.2cqw] py-[0.8cqh]">
        <p className="font-body text-[0.98cqw] leading-snug text-white/85">
          <b className="text-[#9BE38A]">No toda decisión es un Nexus.</b> Elegir té en lugar de café no obliga a nadie a intervenir. En la serie, la TVA reacciona cuando una desviación crece y amenaza con separarse de la línea que vigila.
        </p>
      </div>
    </div>
  )
}

/* ───────────── Escena 7 · Simulador de la TVA ───────────── */

interface BranchInfo {
  code: string
  year: number
  div: number
  people: string
}

const THRESHOLD = 0.75
const CAPACITY = 12
export const SIM_STEPS = 2

export function TvaSimulator({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [model] = useState(() => createFlow({ mainY: 0.5, flow: 1 }))
  const info = useRef(new Map<number, BranchInfo>())
  const [sel, setSel] = useState<number | null>(null)
  const [inspect, setInspect] = useState<(BranchInfo & { id: number; variant: boolean; depth: number }) | null>(null)
  const [selCode, setSelCode] = useState<string | null>(null)
  const [active, setActive] = useState(0)
  const [anomalies, setAnomalies] = useState(0)
  const [prunes, setPrunes] = useState(0)
  const [made, setMade] = useState(0)
  const [log, setLog] = useState<string[]>(['Simulador listo. Ninguna rama activa.'])
  const [scan, setScan] = useState(0)
  const clock = useRef(0)

  useSteps(root, step, ({ tl, q, reached }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: TVA_PAL.office, mode: 'tva', intensity: 0.25 })
      tl.fromTo(q('.js-con'), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.12 })
    }
    if (reached(1)) tl.to(q('.js-con'), { autoAlpha: 0.25, duration: 0.6 }).fromTo(q('.js-ethic > *'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.35 })
  })

  useEffect(() => {
    const id = window.setInterval(() => setActive(live(model).length), 300)
    return () => window.clearInterval(id)
  }, [model])

  useEffect(() => {
    if (made || anomalies || prunes) saveSim({ branches: made, anomalies, prunes })
  }, [made, anomalies, prunes])

  const load = Math.min(1, active / CAPACITY)
  const over = load >= THRESHOLD
  const wasOver = useRef(false)
  useEffect(() => {
    if (over && !wasOver.current) {
      audio.sfx('alarm')
      setAtmosphere({ palette: TVA_PAL.alert })
    } else if (!over && wasOver.current) setAtmosphere({ palette: TVA_PAL.office })
    wasOver.current = over
  }, [over])

  const say = (s: string) => {
    clock.current += 1
    setLog((l) => [...l.slice(-4), `T+${String(clock.current).padStart(3, '0')} · ${s}`])
  }

  const select = (id: number | null) => {
    setFlow(model, { selected: id })
    setSel(id)
    const code = id !== null ? (info.current.get(id)?.code ?? '—') : null
    setSelCode(code)
    if (id !== null) {
      audio.sfx('select')
      say(`Línea seleccionada: ${code}`)
    }
  }

  const generate = () => {
    if (live(model).length >= 20) {
      say('Capacidad del monitor alcanzada. Poda o restablece.')
      audio.sfx('wrong')
      return
    }
    const parent = sel !== null && live(model).some((b) => b.id === sel) ? sel : null
    const b = sprout(model, { parent, rgb: parent === null ? RGB.orange : RGB.gold, status: 'stable' })
    const pInfo = parent !== null ? info.current.get(parent) : null
    const year = pInfo ? pInfo.year + 5 + Math.floor(Math.random() * 60) : 1200 + Math.floor(b.t * 820)
    const code = `R-${String(b.id).padStart(3, '0')}`
    info.current.set(b.id, { code, year, div: Math.round((0.15 + Math.random() * 0.6) * 100), people: `${(1 + Math.random() * 8).toFixed(1)} mil millones (estimación ficticia)` })
    setMade((n) => n + 1)
    audio.sfx('whoosh')
    say(`Ramificación ${code} generada${parent ? ` desde ${pInfo?.code}` : ''} · año ${year}.`)
  }

  const doInspect = () => {
    if (sel === null) {
      say('Selecciona una línea en el monitor para inspeccionarla.')
      audio.sfx('wrong')
      return
    }
    const b = model.branches.find((x) => x.id === sel)
    const data = info.current.get(sel)
    if (b && data) setInspect({ ...data, id: sel, variant: b.variant, depth: b.depth })
    audio.sfx('scan')
    say(`Inspeccionando ${info.current.get(sel)?.code}.`)
  }

  const detect = () => {
    const ls = live(model).filter((b) => !b.variant)
    if (!ls.length) {
      say('Barrido completo: no hay líneas nuevas que analizar.')
      return
    }
    setScan((k) => k + 1)
    audio.sfx('scan')
    let found = 0
    ls.forEach((b, i) => {
      if (Math.random() < 0.45 || (i === 0 && !model.branches.some((x) => x.variant))) {
        b.variant = true
        b.status = 'alert'
        b.rgb = RGB.red
        found++
      }
    })
    setAnomalies((n) => n + found)
    say(found ? `Barrido: ${found} variante(s) detectada(s).` : 'Barrido: ninguna variante detectada.')
  }

  const doPrune = () => {
    let n = 0
    if (sel !== null) n = prune(model, sel)
    else live(model).filter((b) => b.variant).forEach((b) => (n += prune(model, b.id)))
    if (!n) {
      say('Nada que podar: selecciona una línea o detecta variantes primero.')
      audio.sfx('wrong')
      return
    }
    setSel(null)
    setSelCode(null)
    setInspect(null)
    setPrunes((p) => p + n)
    audio.sfx('impact')
    say(`Poda ejecutada: ${n} línea(s) eliminada(s).`)
  }

  const reset = () => {
    clearFlow(model)
    info.current.clear()
    setSel(null)
    setSelCode(null)
    setInspect(null)
    setAnomalies(0)
    setPrunes(0)
    setMade(0)
    clock.current = 0
    setLog(['Simulación restablecida. Solo queda la línea principal.'])
    audio.sfx('select')
  }

  const ii = inspect
  const btn = 'border border-[#FFB43A]/50 bg-[#1a0f04] px-[0.6cqw] py-[0.9cqh] text-left font-mono text-[0.68cqw] uppercase leading-tight tracking-[0.12em] text-[#FFD48A] hover:bg-[#3a2412] disabled:opacity-30'
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Interference k={scan} />
      <TvaHead code="Consola de la TVA · acceso: agente Fio" title="Simulador de la TVA" />
      <div className="absolute right-[4cqw] top-[8cqh]">
        <Source kind="sim" />
      </div>
      <TvaScreen className="js-con invisible absolute left-[4cqw] top-[20cqh] h-[58cqh] w-[60cqw]" label="Monitor de ramificaciones · toca una línea para seleccionarla">
        <TimeFlow model={model} className="absolute inset-0 h-full w-full" onPick={select} particles={50} />
        <p className="pointer-events-none absolute left-[1.2cqw] top-[1.2cqh] font-mono text-[0.65cqw] uppercase tracking-[0.2em] text-[#FFB43A]/70">Sagrada Línea Temporal (simulada)</p>
        {scan > 0 && <div key={scan} className="pointer-events-none absolute inset-y-0 w-[0.3cqw] animate-[tva-scan_1.2s_ease-in-out_forwards] bg-[#E5482E] shadow-[0_0_2cqw_#E5482E]" />}
        {over && (
          <div className="pointer-events-none absolute inset-0 animate-pulse border-[0.35cqw] border-[#E5482E]">
            <p className="absolute left-1/2 top-[1.4cqh] -translate-x-1/2 bg-[#E5482E] px-[0.8cqw] py-[0.2cqh] font-mono text-[0.8cqw] uppercase tracking-[0.25em] text-black">⚠ Umbral de ramificación superado</p>
          </div>
        )}
      </TvaScreen>

      <div className="js-con invisible absolute right-[4cqw] top-[20cqh] w-[28cqw]">
        <div className="grid grid-cols-3 gap-[0.4cqw]">
          <Readout label="Líneas activas" value={active + 1} />
          <Readout label="Anomalías" value={anomalies} color={TVA.red} />
          <Readout label="Podas" value={prunes} color="#FF9A7A" />
        </div>
        <div className="mt-[0.8cqh] grid grid-cols-[9cqw_1fr] gap-[0.6cqw]">
          <Gauge value={load} threshold={THRESHOLD} label="CARGA TEMPORAL" className="h-[12cqh]" />
          <div className="grid grid-cols-2 gap-[0.4cqw]">
            <button type="button" className={btn} onClick={(e) => (generate(), e.currentTarget.blur())}>
              ✚ Generar ramificación
            </button>
            <button type="button" className={btn} onClick={(e) => (doInspect(), e.currentTarget.blur())}>
              ⌕ Inspeccionar
            </button>
            <button type="button" className={btn} onClick={(e) => (detect(), e.currentTarget.blur())}>
              ◎ Detectar variantes
            </button>
            <button type="button" className={`${btn} border-[#E5482E]/70 text-[#FFB49A]`} onClick={(e) => (doPrune(), e.currentTarget.blur())}>
              ✂ Simular poda
            </button>
          </div>
        </div>
        <div className="mt-[0.8cqh] flex items-center justify-between">
          <p className="font-mono text-[0.6cqw] uppercase tracking-[0.2em] text-white/45">{selCode ? `Seleccionada: ${selCode}` : 'Sin selección: las acciones usan la línea principal'}</p>
          <button type="button" onClick={(e) => (reset(), e.currentTarget.blur())} className="font-mono text-[0.62cqw] uppercase tracking-[0.2em] text-white/55 underline hover:text-white">
            Restablecer
          </button>
        </div>
        <div className="mt-[0.8cqh] min-h-[13cqh] border border-[#5a3a1e] bg-[#120a04]/90 px-[0.9cqw] py-[0.8cqh]">
          {ii ? (
            <>
              <p className="font-mono text-[0.65cqw] uppercase tracking-[0.2em] text-[#FFB43A]">Inspección · {ii.code}</p>
              <dl className="mt-[0.5cqh] grid grid-cols-[7cqw_1fr] gap-y-[0.3cqh] font-mono text-[0.68cqw] text-[#FFE6C0]">
                <dt className="text-white/45">Nace en</dt>
                <dd>Año {ii.year}</dd>
                <dt className="text-white/45">Divergencia</dt>
                <dd>{ii.div}%</dd>
                <dt className="text-white/45">Habitantes</dt>
                <dd>{ii.people}</dd>
                <dt className="text-white/45">Variantes</dt>
                <dd style={{ color: ii.variant ? TVA.red : TVA.stable }}>{ii.variant ? 'Detectadas' : 'No detectadas'}</dd>
                <dt className="text-white/45">Profundidad</dt>
                <dd>{ii.depth === 0 ? 'Rama directa' : `Sub-rama de nivel ${ii.depth}`}</dd>
              </dl>
            </>
          ) : (
            <ul className="space-y-[0.3cqh] font-mono text-[0.66cqw] leading-snug text-[#FFE6C0]/80">
              {log.map((l, i) => (
                <li key={`${i}-${l}`}>{l}</li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="js-ethic pointer-events-none absolute inset-x-[10cqw] top-[24cqh]">
        <p className="invisible font-mono text-[0.85cqw] uppercase tracking-[0.35em] text-[#FFB49A]">Lo que el simulador no muestra</p>
        <p className="invisible mt-[1.4cqh] font-display text-[3.4cqw] uppercase leading-[1.05] text-[#FFF1DA]">Cada línea podada era una realidad.</p>
        <p className="invisible mt-[2cqh] max-w-[60cqw] font-body text-[1.35cqw] font-light leading-snug text-white/85">
          Con personas, recuerdos y futuros. En la consola, podar es pulsar un botón; para quienes vivían allí, significa que su realidad deja de existir.
        </p>
        <p className="invisible mt-[2cqh] max-w-[60cqw] border-l-[0.3cqw] border-[#E5482E] bg-black/70 px-[1.2cqw] py-[1cqh] font-body text-[1.15cqw] leading-snug text-white/90">
          La TVA dice proteger el orden, pero eso no la convierte automáticamente en una organización moralmente correcta. Lo iremos viendo.
        </p>
      </div>
    </div>
  )
}
