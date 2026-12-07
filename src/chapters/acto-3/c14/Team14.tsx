import { useRef, useState } from 'react'
import { audio } from '../../../engine/audio'
import { useStore } from '../../../lib/createStore'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { VideoSlot } from '../../acto-1/c06/kit06'
import { CompareBoard } from '../../shared/heroes/CompareBoard'
import { HeroArchive } from '../../shared/heroes/HeroArchive'
import { Caveat, Fact, Head12, Panel } from '../c12/kit12'
import { useBeats } from '../c12/useBeats'
import { Stance } from '../c13/kit13'
import { TEAM_FILES, TEAM_ROWS, TEAMS, TOWER_ZONES } from './content14'
import { addTo14, c14, CAST14, CAST_DIR14, MEDIA14, NEW_BLUE, NEW_SILVER, PAL14, setTeamView, sfx14, YELLOW } from './data14'
import { Face14 } from './kit14'

/* ═══════════════════════════════════════════════════════════════
   Escenas 20–24 del Capítulo 14: los Thunderbolts, la estrategia de
   Valentina, los New Avengers, catorce meses después (Watchtower) y
   dos equipos con un mismo nombre. Azul y plateado.
   ═══════════════════════════════════════════════════════════════ */

/* ───────────── Escena 20 · Los Thunderbolts ───────────── */

export const BOLTS_STEPS = 3

const ROLE: Record<string, string> = {
  yelena: 'Entró en la oscuridad para acompañar a Bob.',
  alexei: 'Apoyó a Yelena en todo momento.',
  bucky: 'Investigó a Valentina y se unió al grupo.',
  walker: 'Aportó su fuerza durante la huida.',
  ghost: 'Su intangibilidad ayudó a escapar.',
  bob: 'Se enfrentó a su propia sombra sin quedarse solo.',
}

export function Thunderbolts({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [sel, setSel] = useState<string | null>(null)
  useBeats(root, step, ({ reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL14.ops, mode: 'electric', intensity: 0.22 })
  })
  const team = [CAST14.yelena, CAST14.alexei, CAST14.bucky, CAST14.walker, CAST14.ghost, CAST14.bob]
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Head12 kicker="Escena 20 · Un nombre con historia" title="Los Thunderbolts" color={YELLOW} />
      <div className="js-s0 invisible absolute left-[5cqw] top-[22cqh] flex w-[40cqw] items-start gap-[1.6cqw]">
        <svg viewBox="0 0 100 120" className="h-[22cqh] shrink-0" aria-hidden>
          <path d="M20 10 L80 10 L76 40 Q70 70 50 74 Q30 70 24 40 Z" fill="#E8C21A" stroke="#8a6a0a" strokeWidth="3" />
          <rect x="42" y="74" width="16" height="20" fill="#C8A01A" />
          <rect x="28" y="94" width="44" height="12" rx="2" fill="#8a6a0a" />
          <path d="M44 24 L56 24 L48 42 L58 42 L40 64 L46 46 L38 46 Z" fill="#fff" />
        </svg>
        <Fact t="¿Por qué «Thunderbolts»?" d="Es el nombre del equipo de fútbol infantil en el que jugaba Yelena de pequeña. Alexei lo recuerda." color={YELLOW} />
      </div>
      <p className="js-s0 invisible absolute right-[5cqw] top-[24cqh] max-w-[38cqw] rotate-[-2deg] border-2 border-dashed border-[#E8C21A]/60 px-[1cqw] py-[1cqh] font-hud text-[1.1cqw] font-bold uppercase tracking-[0.1em] text-[#E8C21A]">
        Un nombre de equipo infantil para unos agentes muy poco infantiles.
        <span className="mt-[0.4cqh] block font-mono text-[0.55cqw] tracking-[0.15em] text-white/40">Humor original de la presentación</span>
      </p>
      <div className="js-s1 invisible absolute inset-x-[5cqw] top-[50cqh]">
        <p className="font-mono text-[0.65cqw] uppercase tracking-[0.3em] text-white/55">Foto de equipo · toca a cada integrante</p>
        <div className="mt-[1cqh] grid grid-cols-6 gap-[0.8cqw]">
          {team.map((p, i) => (
            <button key={p.id} type="button" onClick={(e) => (setSel(p.id), audio.sfx('select'), e.currentTarget.blur())} className="text-left" style={{ rotate: `${(i % 2 ? 1 : -1) * 2}deg` }}>
              <Face14 p={p} className="h-[16cqh] w-full" style={{ outline: sel === p.id ? `0.2cqw solid ${YELLOW}` : undefined }} />
            </button>
          ))}
        </div>
      </div>
      <Panel className="js-s2 invisible absolute bottom-[11cqh] left-[5cqw] right-[5cqw] min-h-[7cqh] px-[1.4cqw] py-[1cqh]" color={YELLOW}>
        <p key={sel ?? 'none'} className="font-body text-[1.05cqw] leading-snug text-white/90">
          {sel ? (
            <>
              <b className="font-hud uppercase tracking-[0.1em] text-white">{team.find((p) => p.id === sel)?.name.split(' / ')[0]}:</b> {ROLE[sel]}
            </>
          ) : (
            'Personas muy diferentes que, por fin, forman un equipo. Toca una foto para ver cómo contribuyó.'
          )}
        </p>
      </Panel>
    </div>
  )
}

/* ───────────── Escena 21 · La estrategia de Valentina ───────────── */

export const PRESS_STEPS = 5

export function ValentinaStrategy({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(1)) tl.fromTo(q('.js-flash'), { autoAlpha: 0 }, { autoAlpha: 0.35, duration: 0.08, repeat: reduced ? 0 : 5, yoyo: true, repeatDelay: 0.25, onStart: () => sfx14('flash') }, 0)
    if (reached(3)) {
      tl.to(q('.js-tb'), { autoAlpha: 0, y: -20, filter: 'blur(8px)', duration: reduced ? 0.2 : 0.9 }, 0)
        .fromTo(q('.js-na'), { autoAlpha: 0, y: 20, filter: 'blur(8px)' }, { autoAlpha: 1, y: 0, filter: 'blur(0px)', duration: reduced ? 0.2 : 1.2 }, 0.6)
        .add(() => deferAtmosphere({ palette: PAL14.newAv, mode: 'electric', intensity: 0.3 }), 0.6)
    }
  })
  const heads = ['¿Nuevos héroes en Nueva York?', 'Valentina presenta a un nuevo equipo', '«Los nuevos Avengers»']
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <div className="js-flash invisible pointer-events-none absolute inset-0 bg-white" />
      <Head12 kicker="Escena 21 · Rueda de prensa" title="La estrategia de Valentina" color={YELLOW} />
      <div className="absolute left-[5cqw] top-[22cqh] w-[40cqw] space-y-[1.4cqh]">
        <Fact className="js-s0 invisible" t="Enfrentarse a Valentina" d="El equipo intenta enfrentarse a ella por todo lo que ha hecho." color={YELLOW} />
        <Fact className="js-s1 invisible" t="Le da la vuelta" d="Valentina aprovecha la situación y, ante la prensa, los presenta como un nuevo grupo de Avengers." color={NEW_BLUE} />
        <Caveat className="js-s4 invisible" color={YELLOW}>
          Que Valentina los presente no significa que se haya redimido: sigue actuando por su propio interés.
        </Caveat>
      </div>
      <div className="js-s1 invisible absolute right-[5cqw] top-[22cqh] w-[40cqw] space-y-[0.8cqh]">
        {heads.map((h) => (
          <p key={h} className="border-l-[0.3cqw] border-[#E8C21A] bg-white/90 px-[0.8cqw] py-[0.6cqh] font-display text-[1.2cqw] uppercase leading-tight text-black">
            {h}
          </p>
        ))}
        <p className="font-mono text-[0.55cqw] uppercase tracking-[0.15em] text-white/40">Titulares ficticios de la presentación</p>
      </div>
      <div className="pointer-events-none absolute inset-x-0 top-[58cqh] text-center">
        <p className="js-s2 js-tb invisible font-display text-[6cqw] uppercase leading-none text-[#E8C21A]">Thunderbolts*</p>
        <p className="js-na invisible -mt-[6cqw] font-display text-[6cqw] uppercase leading-none" style={{ color: NEW_SILVER, textShadow: `0 0 2cqw ${NEW_BLUE}` }}>
          The New Avengers
        </p>
      </div>
      <Panel className="js-s4 invisible absolute bottom-[11cqh] right-[5cqw] w-[40cqw] px-[1.2cqw] py-[1cqh]" color={NEW_BLUE}>
        <p className="font-body text-[0.95cqw] leading-snug text-white/85">
          <b className="font-hud uppercase tracking-[0.1em] text-white">El asterisco:</b> el título de la película lo llevaba desde el principio. Al final se revela su sentido: el nombre «Thunderbolts» no es el definitivo, porque el equipo se presenta como The New Avengers.
        </p>
      </Panel>
      <VideoSlot src={MEDIA14.pressVideo} label="Ver la escena" />
    </div>
  )
}

/* ───────────── Escena 22 · Los Nuevos Avengers ───────────── */

export const NEWAV_STEPS = 3

export function NewAvengers({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) tl.fromTo(q('.js-hero'), { autoAlpha: 0, y: 40, scale: 0.9 }, { autoAlpha: 1, y: 0, scale: 1, duration: reduced ? 0.3 : 0.8, stagger: 0.18, ease: 'power3.out' }, 0.3).fromTo(q('.js-title'), { autoAlpha: 0, letterSpacing: '0.8em' }, { autoAlpha: 1, letterSpacing: '0.2em', duration: 1.4 }, 1.4)
    if (reached(1)) tl.to(q('.js-line'), { autoAlpha: 0, duration: 0.5 }, 0)
  })
  const team = [CAST14.yelena, CAST14.bucky, CAST14.alexei, CAST14.walker, CAST14.ghost, CAST14.bob]
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={{ background: `radial-gradient(ellipse at 50% 30%, #12234a, #03050c 70%)` }}>
      <div className="js-line absolute inset-0">
        <p className="js-title invisible absolute inset-x-0 top-[12cqh] text-center font-display text-[4cqw] uppercase text-white" style={{ textShadow: `0 0 2cqw ${NEW_BLUE}` }}>
          The New Avengers
        </p>
        <div className="absolute inset-x-[6cqw] top-[30cqh] grid grid-cols-6 gap-[1cqw]">
          {team.map((p, i) => (
            <div key={p.id} className="js-hero invisible" style={{ marginTop: `${[4, 0, 2, 2, 0, 4][i]}cqh` }}>
              <Face14 p={p} className="h-[38cqh] w-full" style={{ boxShadow: `0 0 2cqw ${NEW_BLUE}55` }} />
            </div>
          ))}
        </div>
      </div>
      <Head12 kicker="Escena 22 · Expedientes del equipo" title="Los Nuevos Avengers" color={NEW_SILVER} className="js-s1 invisible" />
      <HeroArchive files={TEAM_FILES} dir={CAST_DIR14} accent={NEW_BLUE} className="js-s1 invisible absolute inset-x-[4cqw] top-[18cqh] h-[56cqh]" />
      <div className="js-s2 invisible absolute bottom-[11cqh] left-[4cqw] right-[4cqw] grid grid-cols-2 gap-[2cqw]">
        <Caveat color="#FFC83A">Bob forma parte del grupo, pero evita usar sus poderes por el peligro de The Void.</Caveat>
        <Caveat color={NEW_SILVER}>Taskmaster no forma parte de esta formación.</Caveat>
      </div>
    </div>
  )
}

/* ───────────── Escena 23 · Catorce meses después ───────────── */

export const TOWER_STEPS = 3

export function Watchtower({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [zone, setZone] = useState<string | null>(null)
  const { towerSeen } = useStore(c14)
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) tl.fromTo(q('.js-14'), { autoAlpha: 0, scale: 1.2 }, { autoAlpha: 1, scale: 1, duration: reduced ? 0.3 : 1.4 }, 0).to(q('.js-14'), { autoAlpha: 0, duration: 0.8 }, 2.4)
  })
  const z = TOWER_ZONES.find((x) => x.id === zone)
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={{ background: 'linear-gradient(180deg, #0a1020, #03050c)' }}>
      <p className="js-14 invisible pointer-events-none absolute inset-x-0 top-[40cqh] z-10 text-center font-display text-[6cqw] uppercase text-white">14 meses después</p>
      <Head12 kicker="Escena 23 · Escena final de créditos" title="La Watchtower" color={NEW_SILVER} />
      <div className="js-s1 invisible absolute left-[5cqw] top-[22cqh] w-[34cqw] space-y-[1.4cqh]">
        <Fact t="La misma torre" d="En The Avengers era la Torre Stark; en Age of Ultron, la Torre de los Avengers. Ahora es la Watchtower de los New Avengers." color={NEW_BLUE} />
        <p className="font-body text-[1cqw] text-white/70">Toca cada zona de la torre para consultarla.</p>
        <Panel className="min-h-[12cqh] px-[1.2cqw] py-[1.2cqh]" color={NEW_SILVER}>
          <div key={zone ?? 'none'}>
            <p className="font-display text-[1.6cqw] uppercase leading-none text-white">{z ? z.t : 'Watchtower'}</p>
            <p className="mt-[0.8cqh] font-body text-[1cqw] leading-snug text-white/85">{z ? z.d : 'Una representación conceptual de sus instalaciones.'}</p>
          </div>
        </Panel>
        <p className="font-hud text-[0.8cqw] font-bold uppercase tracking-[0.2em] text-white/50">Zonas consultadas: {towerSeen.length}/{TOWER_ZONES.length}</p>
      </div>
      <div className="js-s1 invisible absolute right-[10cqw] top-[14cqh] h-[70cqh] w-[26cqw]">
        <svg viewBox="0 0 100 200" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
          <path d="M30 200 L30 40 L50 10 L70 40 L70 200 Z" fill="#0c1426" stroke={NEW_SILVER} strokeOpacity="0.5" strokeWidth="0.6" />
          <path d="M70 60 L90 64 L70 72 Z" fill="#1a2a4a" stroke={NEW_SILVER} strokeOpacity="0.4" strokeWidth="0.4" />
        </svg>
        {TOWER_ZONES.map((t, i) => (
          <button key={t.id} type="button" onClick={(e) => (setZone(t.id), addTo14('towerSeen', t.id), audio.sfx('scan'), e.currentTarget.blur())} className="absolute left-[30%] right-[30%] border px-[0.3cqw] py-[0.5cqh] font-hud text-[0.68cqw] font-bold uppercase leading-tight tracking-[0.05em] text-white" style={{ top: `${18 + i * 15}%`, borderColor: zone === t.id ? NEW_BLUE : 'rgb(200 210 224 / 0.3)', background: zone === t.id ? `${NEW_BLUE}44` : towerSeen.includes(t.id) ? 'rgb(77 139 255 / 0.12)' : 'rgb(0 0 0 / 0.6)' }}>
            {t.t}
          </button>
        ))}
      </div>
      <div className="js-s2 invisible absolute bottom-[11cqh] left-[5cqw] w-[34cqw]">
        <Caveat color={NEW_SILVER}>Instalaciones conceptuales de la presentación: no es un plano oficial del edificio.</Caveat>
      </div>
    </div>
  )
}

/* ───────────── Escena 24 · Dos equipos, un mismo nombre ───────────── */

export const TEAMS_STEPS = 3

export function TwoTeams({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const { teamView } = useStore(c14)
  useBeats(root, step, ({ tl, q, reached }) => {
    if (reached(2)) tl.to(q('.js-cmp'), { autoAlpha: 0, duration: 0.5 }, 0)
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Head12 kicker="Escena 24 · Una disputa por el nombre" title="Dos equipos, un mismo nombre" color={NEW_SILVER} />
      <div className="js-cmp absolute inset-x-[5cqw] top-[20cqh]">
        <Fact className="js-s0 invisible" t="¿Quiénes son los Avengers?" d="Sam Wilson también quiere reconstruir a los Avengers (Capítulo 12), y surge una disputa por el uso del nombre." color={NEW_BLUE} />
        <CompareBoard items={TEAMS} rows={TEAM_ROWS} cols={2} accent={NEW_BLUE} className="js-s1 invisible mt-[2cqh] h-[44cqh]" />
      </div>
      <div className="js-s2 invisible absolute inset-x-[5cqw] top-[22cqh]">
        <p className="font-body text-[1.15cqw] text-white/85">Y tú, ¿qué opinas? Es una opinión personal: no cambia la historia.</p>
        <div className="mt-[2cqh] grid grid-cols-3 gap-[1.4cqw]">
          <Stance title="El de Sam" color="#2450B8" on={teamView === 'sam'} onClick={() => setTeamView('sam')}>
            Un proyecto que nace de la decisión del Capitán América de reconstruir el equipo.
          </Stance>
          <Stance title="Los New Avengers" color={NEW_BLUE} on={teamView === 'new'} onClick={() => setTeamView('new')}>
            Personas imperfectas que demostraron ser un equipo frente a The Void.
          </Stance>
          <Stance title="Los dos" color={YELLOW} on={teamView === 'both'} onClick={() => setTeamView('both')}>
            Quizá el mundo necesite a más de un grupo de héroes.
          </Stance>
        </div>
        <p className="mt-[2cqh] font-body text-[0.9cqw] text-white/55">No inventamos una formación definitiva para el equipo de Sam.</p>
        {teamView && <p className="mt-[1cqh] font-hud text-[0.85cqw] font-bold uppercase tracking-[0.2em] text-[#34D399]">✓ Opinión guardada</p>}
      </div>
    </div>
  )
}
