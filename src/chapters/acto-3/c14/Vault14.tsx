import { useRef, useState } from 'react'
import { audio } from '../../../engine/audio'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { Source, TvaStamp } from '../../shared/tva/TvaKit'
import { Caveat, Fact, Figure, Head12, Panel } from '../c12/kit12'
import { useBeats } from '../c12/useBeats'
import { SKILLS } from './content14'
import { btn14, CAST14, markOnce14, PAL14, SENTRY_GOLD, sfx14, YELLOW } from './data14'
import { Dossier, Face14, Redacted } from './kit14'

/* ═══════════════════════════════════════════════════════════════
   Escenas 5–9 del Capítulo 14: una misión sin retorno, ¿quién es
   Bob?, escapando juntos, Red Guardian y Bucky, y el Proyecto Sentry.
   ═══════════════════════════════════════════════════════════════ */

/* ───────────── Escena 5 · Una misión sin retorno ───────────── */

export const MISSION_STEPS = 5

export function NoReturnMission({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL14.vault, mode: 'embers', intensity: 0.2 })
    if (reached(3)) tl.to(q('.js-task'), { filter: 'grayscale(1) brightness(0.35)', duration: 1.2 }, 0)
    if (reached(4)) {
      tl.add(() => {
        sfx14('alarm')
        sfx14('door')
      }, 0)
        .fromTo(q('.js-door-l'), { autoAlpha: 1, xPercent: -100 }, { autoAlpha: 1, xPercent: 0, duration: reduced ? 0.3 : 1.8, ease: 'power2.inOut' }, 0)
        .fromTo(q('.js-door-r'), { autoAlpha: 1, xPercent: 100 }, { autoAlpha: 1, xPercent: 0, duration: reduced ? 0.3 : 1.8, ease: 'power2.inOut' }, 0)
        .fromTo(q('.js-alarm'), { autoAlpha: 0 }, { autoAlpha: 0.5, duration: 0.35, repeat: reduced ? 0 : 7, yoyo: true }, 0)
    }
  })
  const agents = [CAST14.yelena, CAST14.ghost, CAST14.walker, CAST14.taskmaster]
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <div className="js-alarm invisible pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(ellipse at 50% 50%, transparent 40%, #E8402A88)' }} />
      <div className="js-door-l invisible pointer-events-none absolute inset-y-0 left-0 w-1/2 border-r-[0.3cqw] border-[#E8C21A]" style={{ background: 'repeating-linear-gradient(135deg, #1a1a1a 0 2cqw, #121212 2cqw 4cqw)' }} />
      <div className="js-door-r invisible pointer-events-none absolute inset-y-0 right-0 w-1/2 border-l-[0.3cqw] border-[#E8C21A]" style={{ background: 'repeating-linear-gradient(45deg, #1a1a1a 0 2cqw, #121212 2cqw 4cqw)' }} />
      <Head12 kicker="Escena 5 · Thunderbolts*" title="Una misión sin retorno" color={YELLOW} className="z-10" />
      <div className="absolute inset-x-[5cqw] top-[22cqh] z-10 grid grid-cols-4 gap-[1cqw]">
        {agents.map((p) => (
          <div key={p.id} className={`js-s0 invisible ${p.id === 'taskmaster' ? 'js-task' : ''}`}>
            <Face14 p={p} className="h-[22cqh] w-full" />
            {p.id === 'taskmaster' && (
              <p className="js-s3 invisible mt-[0.6cqh] font-mono text-[0.62cqw] uppercase tracking-[0.15em] text-[#FF8A8A]">Estado actualizado: fallecida</p>
            )}
          </div>
        ))}
      </div>
      <div className="absolute inset-x-[5cqw] top-[56cqh] z-10 grid grid-cols-2 gap-[2cqw]">
        <div className="space-y-[1.2cqh]">
          <Fact className="js-s0 invisible" t="Cuatro misiones, un mismo destino" d="Valentina envía a Yelena, Ghost, John Walker y Taskmaster a una instalación secreta, cada uno con una misión distinta." color={YELLOW} />
          <Fact className="js-s1 invisible" t="El verdadero plan" d="Valentina pretende eliminar las pruebas de sus operaciones… y a los agentes que participaron en ellas." color="#FF8A6A" />
        </div>
        <div className="space-y-[1.2cqh]">
          <Fact className="js-s2 invisible" t="Han sido utilizados" d="Al encontrarse, se enfrentan entre ellos hasta descubrir que todos han caído en la misma trampa." color={YELLOW} />
          <Fact className="js-s3 invisible" t="Antonia Dreykov" d="Durante el enfrentamiento inicial, Ghost mata a Taskmaster." color="#B8B8C0" />
        </div>
      </div>
      <p className="js-s4 invisible absolute inset-x-0 top-[44cqh] z-20 text-center font-display text-[3.6cqw] uppercase text-white" style={{ textShadow: '0 0 2cqw #E8402A' }}>
        La instalación se sella
      </p>
    </div>
  )
}

/* ───────────── Escena 6 · ¿Quién es Bob? ───────────── */

export const BOB_STEPS = 4

export function WhoIsBob({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step)
  const rows = [
    { n: 1, k: 'Nombre', v: 'Robert Reynolds, «Bob».' },
    { n: 1, k: 'Situación', v: 'Aparece en la instalación sin entender dónde está ni qué ocurre.' },
    { n: 2, k: 'Proyecto', v: 'Fue sometido a experimentos del Proyecto Sentry.' },
    { n: 3, k: 'Su vida', v: 'Arrastra problemas personales y una gran sensación de soledad.' },
  ]
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Head12 kicker="Escena 6 · Un desconocido" title="¿Quién es Bob?" color="#C8C8D0" />
      <div className="js-s0 invisible absolute left-[5cqw] top-[22cqh] h-[56cqh] w-[22cqw] border border-white/15 bg-[#121214]">
        <Figure className="absolute inset-x-0 bottom-0 mx-auto h-[80%]" color="#9A9AA4" />
        <p className="absolute left-[1cqw] top-[1cqh] font-mono text-[0.6cqw] uppercase tracking-[0.2em] text-white/45">Sujeto sin identificar</p>
      </div>
      <Dossier className="absolute left-[30cqw] right-[5cqw] top-[22cqh]" title="Expediente · Robert Reynolds" code="Información incompleta">
        <p className="js-s0 invisible font-body text-[1.05cqw] leading-snug text-white/80">Un hombre aparentemente corriente, desorientado y asustado.</p>
        <div className="mt-[1.4cqh] space-y-[1.2cqh]">
          {rows.map((r) => (
            <div key={r.k} className="grid grid-cols-[10cqw_1fr] gap-[1cqw]">
              <p className="font-hud text-[0.85cqw] font-bold uppercase tracking-[0.15em] text-[#E8C21A]">{r.k}</p>
              <div className="relative">
                {step < r.n && <Redacted lines={1} />}
                <p className={`js-s${r.n} invisible font-body text-[1cqw] leading-snug text-white/90`}>{r.v}</p>
              </div>
            </div>
          ))}
          <div className="grid grid-cols-[10cqw_1fr] gap-[1cqw]">
            <p className="font-hud text-[0.85cqw] font-bold uppercase tracking-[0.15em] text-[#E8C21A]">Capacidades</p>
            <p className="font-mono text-[0.85cqw] uppercase tracking-[0.2em] text-[#FF8A6A]">█ Clasificado · se desvelará más adelante</p>
          </div>
        </div>
      </Dossier>
    </div>
  )
}

/* ───────────── Escena 7 · Escapando juntos ───────────── */

export const ESCAPE_STEPS = 3

const WHO = ['Yelena', 'John Walker', 'Ghost', 'Todos juntos']
const ANSWER: Record<string, string> = { yelena: 'Yelena', walker: 'John Walker', ghost: 'Ghost', all: 'Todos juntos' }

export function EscapingTogether({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [picks, setPicks] = useState<Record<string, string>>({})
  const [checked, setChecked] = useState(false)
  useBeats(root, step, ({ reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL14.vault, mode: 'embers', intensity: 0.2 })
  })
  const cycle = (id: string) => {
    if (checked) return
    const cur = picks[id]
    const next = WHO[(WHO.indexOf(cur ?? '') + 1) % WHO.length]
    setPicks((p) => ({ ...p, [id]: next }))
    audio.sfx('select')
  }
  const check = () => {
    setChecked(true)
    markOnce14('escapeAt')
    audio.sfx(SKILLS.every((s) => picks[s.id] === ANSWER[s.id]) ? 'correct' : 'wrong')
  }
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Head12 kicker="Escena 7 · La huida" title="Escapando juntos" color={YELLOW} />
      <p className="js-s0 invisible absolute left-[5cqw] top-[20cqh] max-w-[70cqw] font-body text-[1.1cqw] leading-snug text-white/85">Para salir de la instalación, los supervivientes tienen que colaborar. Relaciona cada habilidad con quien la aporta (toca para cambiar).</p>
      <div className="js-s1 invisible absolute inset-x-[5cqw] top-[30cqh] grid grid-cols-4 gap-[1.2cqw]">
        {SKILLS.map((s) => {
          const v = picks[s.id]
          const ok = checked && v === ANSWER[s.id]
          return (
            <button key={s.id} type="button" onClick={(e) => (cycle(s.id), e.currentTarget.blur())} className="border-2 px-[1cqw] py-[2cqh] text-left transition-colors" style={{ borderColor: checked ? (ok ? '#34D399' : '#F87171') : v ? YELLOW : 'rgb(255 255 255 / 0.2)', background: 'rgb(0 0 0 / 0.55)' }}>
              <p className="font-mono text-[0.6cqw] uppercase tracking-[0.25em] text-white/50">Habilidad</p>
              <p className="mt-[0.4cqh] font-display text-[1.6cqw] uppercase leading-none text-white">{s.skill}</p>
              <p className="mt-[1.4cqh] font-hud text-[1cqw] font-bold uppercase tracking-[0.1em]" style={{ color: v ? YELLOW : 'rgb(255 255 255 / 0.35)' }}>
                {v ?? '¿Quién?'}
              </p>
              {checked && !ok && <p className="mt-[0.4cqh] font-body text-[0.85cqw] text-white/60">Era: {ANSWER[s.id]}</p>}
            </button>
          )
        })}
      </div>
      <div className="js-s1 invisible absolute left-[5cqw] top-[58cqh] flex gap-[0.6cqw]">
        <button type="button" disabled={checked || Object.keys(picks).length < SKILLS.length} onClick={(e) => (check(), e.currentTarget.blur())} className={`${btn14} disabled:opacity-35`} style={{ borderColor: YELLOW }}>
          Comprobar
        </button>
        {checked && (
          <button type="button" onClick={(e) => (setPicks({}), setChecked(false), e.currentTarget.blur())} className={btn14} style={{ borderColor: 'rgb(255 255 255 / 0.3)' }}>
            Repetir
          </button>
        )}
      </div>
      <Panel className="js-s2 invisible absolute inset-x-[5cqw] top-[68cqh] px-[1.4cqw] py-[1.2cqh]" color={YELLOW}>
        <p className="font-body text-[1.1cqw] leading-snug text-white/90">
          <b className="font-hud uppercase tracking-[0.1em] text-white">Ninguno puede resolverlo todo solo.</b> Combate, fuerza, intangibilidad y estrategia solo funcionan cuando se combinan.
        </p>
      </Panel>
    </div>
  )
}

/* ───────────── Escena 8 · Red Guardian y Bucky ───────────── */

export const ALLIES_STEPS = 4

export function RedGuardianBucky({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(3)) tl.to(q('.js-facts'), { autoAlpha: 0, duration: 0.5 }, 0).fromTo(q('.js-card'), { x: (i: number) => (i - 3) * (reduced ? 0 : 60), rotate: (i: number) => (i % 2 ? 8 : -8), autoAlpha: 0.4 }, { x: 0, rotate: 0, autoAlpha: 1, duration: 1.2, stagger: 0.1, ease: 'power3.out' }, 0.4).fromTo(q('.js-chain'), { scaleX: 0 }, { scaleX: 1, duration: 1.2, transformOrigin: '0% 50%' }, 1.2)
  })
  const team = [CAST14.yelena, CAST14.walker, CAST14.ghost, CAST14.bob, CAST14.alexei, CAST14.bucky]
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Head12 kicker="Escena 8 · Dos incorporaciones" title="Red Guardian y Bucky" color={YELLOW} />
      <div className="js-facts absolute inset-x-[5cqw] top-[22cqh] grid grid-cols-2 gap-[3cqw]">
        <div className="js-s0 invisible flex gap-[1.4cqw]">
          <Face14 p={CAST14.alexei} className="h-[30cqh] w-[13cqw] shrink-0" />
          <Fact t="Alexei acude" d="Red Guardian intenta ayudar a Yelena, a quien sigue considerando su hija." color="#C8202E" />
        </div>
        <div className="js-s1 invisible flex gap-[1.4cqw]">
          <Face14 p={CAST14.bucky} className="h-[30cqh] w-[13cqw] shrink-0" />
          <Fact t="Bucky, congresista" d="Bucky es ahora congresista e investiga las actividades de Valentina." color="#8FA3B8" />
        </div>
        <Fact className="js-s2 invisible col-span-2" t="Un objetivo común" d="Cuando se encuentran, deciden dirigirse contra Valentina." color={YELLOW} />
      </div>
      <div className="js-s3 invisible absolute inset-x-[5cqw] top-[30cqh]">
        <div className="relative grid grid-cols-6 gap-[1cqw]">
          <div className="js-chain absolute inset-x-[4cqw] top-[12cqh] h-[0.3cqh] bg-[#E8C21A]" />
          {team.map((p) => (
            <Dossier key={p.id} className="js-card" code="Equipo">
              <Face14 p={p} className="h-[20cqh] w-full" />
            </Dossier>
          ))}
        </div>
        <p className="mt-[3cqh] text-center font-display text-[2.6cqw] uppercase text-white">Los expedientes empiezan a formar un equipo</p>
      </div>
    </div>
  )
}

/* ───────────── Escena 9 · El Proyecto Sentry ───────────── */

export const PROJECT_STEPS = 4

export function ProjectSentry({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) tl.fromTo(q('.js-arc'), { strokeDashoffset: 300 }, { strokeDashoffset: 0, duration: reduced ? 0.3 : 2, stagger: 0.2 }, 0.3)
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Head12 kicker="Escena 9 · Expediente completo" title="El Proyecto Sentry" color={SENTRY_GOLD} />
      <div className="js-s0 invisible absolute left-[5cqw] top-[20cqh] h-[62cqh] w-[34cqw] border border-[#FFC83A]/30 bg-black/60">
        <svg viewBox="-100 -120 200 240" className="absolute inset-0 h-full w-full" aria-hidden>
          {[40, 60, 80, 100].map((r, i) => (
            <circle key={r} className="js-arc" cx="0" cy="-10" r={r} fill="none" stroke={SENTRY_GOLD} strokeOpacity={0.5 - i * 0.1} strokeWidth="1" strokeDasharray="300" />
          ))}
          <path d="M0 -82 a12 12 0 1 0 0.01 0 Z M-18 -62 Q0 -70 18 -62 L22 10 L12 12 L10 80 L2 80 L0 26 L-2 80 L-10 80 L-12 12 L-22 10 Z" fill="#E8E0C8" fillOpacity="0.85" />
          {[-60, -20, 20, 60].map((y) => (
            <line key={y} x1="30" y1={y} x2="80" y2={y} stroke="#FFC83A" strokeOpacity="0.5" />
          ))}
        </svg>
        <p className="absolute bottom-[1cqh] left-[1cqw] font-mono text-[0.55cqw] uppercase tracking-[0.15em] text-white/40">Interfaz de investigación ficticia · sin mediciones oficiales</p>
      </div>
      <div className="absolute left-[42cqw] right-[5cqw] top-[20cqh] space-y-[1.6cqh]">
        <Dossier title="Proyecto Sentry" code="Desclasificado">
          <Fact className="js-s1 invisible" t="El objetivo" d="Los experimentos buscaban crear a una persona con capacidades extraordinarias." color={SENTRY_GOLD} />
          <Fact className="js-s2 invisible mt-[1.2cqh]" t="El sujeto" d="Bob fue uno de los sujetos del proyecto." color="#E8E0C8" />
          <Fact className="js-s3 invisible mt-[1.2cqh]" t="Lo que quiere Valentina" d="Utilizar sus poderes para reforzar su propia posición." color={YELLOW} />
          <div className="mt-[1.4cqh]">
            <Redacted lines={3} />
          </div>
        </Dossier>
        <div className="js-s3 invisible flex items-center gap-[1cqw]">
          <TvaStamp color={SENTRY_GOLD} rotate={-3}>
            Sujeto: Robert Reynolds
          </TvaStamp>
          <Source kind="film" />
        </div>
        <Caveat className="js-s0 invisible" color={SENTRY_GOLD}>
          Los diagramas son decorativos: no mostramos fórmulas, procedimientos ni mediciones de poder.
        </Caveat>
      </div>
    </div>
  )
}
