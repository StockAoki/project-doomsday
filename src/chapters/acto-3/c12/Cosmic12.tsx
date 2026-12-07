import { useLayoutEffect, useRef, useState } from 'react'
import { audio } from '../../../engine/audio'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { useCanvasLoop } from '../../acto-1/c03/canvasLoop'
import { Poster } from '../../acto-2/c11/kit11'
import { CompareBoard } from '../../shared/heroes/CompareBoard'
import { Source } from '../../shared/tva/TvaKit'
import { ASGARD_GOLD, CAST, PAL12, POSTERS, sfx12, THUNDER } from './data12'
import { MJOLNIR_COMPARE, MJOLNIR_ROWS } from './content12'
import { Caveat, Face, Fact, Head12, Panel, RecruitTicker } from './kit12'
import { useBeats } from './useBeats'

/* ═══════════════════════════════════════════════════════════════
   Escenas 7–10 del Capítulo 12: Thor después de Endgame, Mighty
   Thor, Eternidad y el nacimiento de Love, y el estado de los
   Guardianes de la Galaxia. Azul, dorado y relámpagos.
   ═══════════════════════════════════════════════════════════════ */

/** Relámpago SVG decorativo (clase js-bolt para animarlo). */
function Bolt({ className = '', color = THUNDER }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 60 200" className={className} aria-hidden>
      <path className="js-bolt" d="M34 0 L14 86 L32 86 L10 200 L52 70 L32 70 L48 0 Z" fill={color} style={{ filter: `drop-shadow(0 0 6px ${color})` }} />
    </svg>
  )
}

/* ───────────── Escena 7 · Thor después de Endgame ───────────── */

export const THOR_STEPS = 5

export function ThorAfter({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) {
      tl.add(() => sfx12('thunder'), 0).fromTo(q('.js-bolt'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.08, repeat: reduced ? 0 : 3, yoyo: true }, 0).to(q('.js-bolt'), { autoAlpha: 0.25, duration: 0.6 })
    }
    if (reached(2)) tl.to(q('.js-intro'), { autoAlpha: 0, duration: 0.5 }, 0)
    if (reached(4)) tl.to(q('.js-cast'), { autoAlpha: 0, duration: 0.5 }, 0)
  })
  const cast = [
    { p: CAST.thor, t: 'Dios del Trueno. Busca un nuevo propósito.' },
    { p: CAST.jane, t: 'Su antigua pareja. Regresa de una forma inesperada.' },
    { p: CAST.valkyrie, t: 'Gobierna Nueva Asgard desde Endgame.' },
    { p: CAST.gorr, t: 'El Carnicero de Dioses.' },
  ]
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <RecruitTicker add="thor" />
      <Bolt className="absolute left-[2cqw] top-[6cqh] h-[50cqh]" />
      <Bolt className="absolute right-[8cqw] top-[30cqh] h-[40cqh] -scale-x-100" color={ASGARD_GOLD} />
      <Head12 kicker="Escena 7 · Thor: Love and Thunder (2022)" title="Thor después de Endgame" color={THUNDER} />
      <div className="js-intro absolute left-[5cqw] right-[30cqw] top-[24cqh] space-y-[2cqh]">
        <Fact className="js-s0 invisible" t="Recuerda: el final de Endgame" d="Thor deja a Valkyrie al frente de Nueva Asgard y se marcha al espacio con los Guardianes de la Galaxia." color={THUNDER} />
        <Fact className="js-s1 invisible" t="Love and Thunder, en resumen" d="Mientras viaja con los Guardianes, Thor descubre que alguien está matando dioses. Ese asesino ataca Nueva Asgard y se lleva a sus niños. Para rescatarlos, Thor se reúne con Valkyrie… y con Jane Foster." color={THUNDER} />
      </div>
      <Poster src={POSTERS.loveThunder} title="Love and Thunder" year="2022" color={THUNDER} className="js-intro js-s0 invisible absolute right-[5cqw] top-[24cqh] h-[34cqh] w-[15cqw]" />
      <div className="js-cast absolute inset-x-[5cqw] top-[22cqh]">
        <div className="grid grid-cols-6 gap-[1cqw]">
          {cast.map((c) => (
            <div key={c.p.id} className="js-s2 invisible">
              <Face p={c.p} className="h-[30cqh] w-full" />
              <p className="mt-[0.8cqh] font-body text-[0.9cqw] leading-snug text-white/80">{c.t}</p>
            </div>
          ))}
          {[
            { n: 'Mjolnir', d: 'El martillo que Hela destruyó en Ragnarok. Ha vuelto a unirse.', c: '#B8C4D4' },
            { n: 'Stormbreaker', d: 'El hacha forjada en Nidavellir (Capítulo 05). El arma de Thor desde Infinity War.', c: ASGARD_GOLD },
          ].map((w) => (
            <div key={w.n} className="js-s2 invisible">
              <div className="grid h-[30cqh] place-items-center border" style={{ borderColor: `${w.c}66`, background: `radial-gradient(circle, ${w.c}33, transparent 70%)` }}>
                <span className="font-display text-[1.8cqw] uppercase text-white">{w.n}</span>
              </div>
              <p className="mt-[0.8cqh] font-body text-[0.9cqw] leading-snug text-white/80">{w.d}</p>
            </div>
          ))}
        </div>
        <Panel className="js-s3 invisible mt-[2.4cqh] flex items-center gap-[1.4cqw] px-[1.4cqw] py-[1.2cqh]" color="#8A8A9A">
          <Face p={CAST.gorr} className="h-[12cqh] w-[6cqw] shrink-0" label={false} />
          <p className="font-body text-[1.05cqw] leading-snug text-white/85">
            <b className="font-hud uppercase tracking-[0.1em] text-white">Gorr</b> perdió a su hija. Su dios, al que había rezado toda la vida, se burló de su dolor. Con una espada capaz de matar dioses, la Necroespada, se convirtió en el Carnicero de Dioses.
          </p>
          <Source kind="film" />
        </Panel>
      </div>
      <div className="js-s4 invisible absolute inset-x-[8cqw] top-[26cqh] text-center">
        <p className="font-hud text-[1cqw] font-bold uppercase tracking-[0.35em] text-[#9FD0FF]">Lo que Thor ha perdido</p>
        <div className="mt-[2cqh] flex justify-center gap-[1.4cqw]">
          {['Su madre, Frigga', 'Su padre, Odín', 'Su hermano, Loki', 'Heimdall', 'Asgard, su hogar'].map((x) => (
            <span key={x} className="border border-white/20 bg-black/50 px-[1cqw] py-[1cqh] font-hud text-[1cqw] font-bold uppercase tracking-[0.1em] text-white/80">
              {x}
            </span>
          ))}
        </div>
        <p className="mt-[5cqh] font-regal text-[2.2cqw] italic leading-snug text-white">Después de perder a casi toda su familia, Thor intenta descubrir quién es y para qué lucha.</p>
      </div>
    </div>
  )
}

/* ───────────── Escena 8 · Mighty Thor ───────────── */

export const MIGHTY_STEPS = 4

export function MightyThor({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ tl, q, reached }) => {
    if (reached(1)) tl.fromTo(q('.js-glow'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.4, onStart: () => sfx12('thunder') }, 0)
    if (reached(3)) tl.to(q('.js-story'), { autoAlpha: 0, duration: 0.5 }, 0)
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Head12 kicker="Escena 8 · Jane Foster" title="Mighty Thor" color={THUNDER} />
      <div className="js-story absolute inset-x-[5cqw] top-[22cqh] flex gap-[3cqw]">
        <div className="js-s0 invisible relative h-[56cqh] w-[22cqw] shrink-0">
          <Face p={CAST.jane} className="absolute inset-0" />
          <div className="js-glow invisible pointer-events-none absolute -inset-[1cqw]" style={{ boxShadow: `0 0 4cqw ${THUNDER}, inset 0 0 3cqw ${THUNDER}88` }} />
        </div>
        <div className="flex-1 space-y-[2cqh]">
          <Fact className="js-s0 invisible" t="Una enfermedad grave" d="Jane Foster, la científica que conocimos en las primeras películas de Thor, padece cáncer. Está recibiendo tratamiento." color="#B8D8FF" />
          <Fact className="js-s1 invisible" t="Mjolnir responde a ella" d="Los fragmentos del martillo vuelven a unirse cuando Jane se acerca. Con él se transforma en Mighty Thor, con los poderes de Thor." color={THUNDER} />
          <Fact className="js-s2 invisible" t="Un precio muy alto" d="Cada vez que usa el martillo, la transformación interfiere con su tratamiento y debilita su cuerpo humano." color="#F2B53A" />
          <Fact className="js-s2 invisible" t="Su decisión" d="Aun sabiéndolo, Jane decide ayudar a Thor en el enfrentamiento contra Gorr. Es su elección: ser una heroína hasta el final." color={THUNDER} />
        </div>
      </div>
      <div className="js-s3 invisible absolute inset-x-[5cqw] top-[20cqh] flex h-[64cqh] gap-[1.6cqw]">
        <CompareBoard items={MJOLNIR_COMPARE} rows={MJOLNIR_ROWS} cols={2} accent={THUNDER} className="h-full flex-1" />
        <Panel className="w-[22cqw] shrink-0 px-[1.2cqw] py-[1.4cqh]" color={ASGARD_GOLD}>
          <p className="font-mono text-[0.65cqw] uppercase tracking-[0.3em] text-[#F2D27A]">Recuerda · la dignidad</p>
          <p className="mt-[1cqh] font-body text-[0.95cqw] leading-snug text-white/85">«Quien sostenga este martillo, si es digno, poseerá el poder de Thor». Por eso Mjolnir no depende de la fuerza, sino del corazón.</p>
          <ul className="mt-[1.4cqh] space-y-[0.8cqh] font-body text-[0.9cqw] leading-snug text-white/75">
            <li>
              <b className="text-white">Capítulo 01:</b> Odín pone esa condición al martillo.
            </li>
            <li>
              <b className="text-white">Capítulo 04:</b> Vision lo levanta.
            </li>
            <li>
              <b className="text-white">Capítulo 06:</b> Steve Rogers también es digno.
            </li>
            <li>
              <b className="text-white">Ahora:</b> Mjolnir responde a Jane.
            </li>
          </ul>
        </Panel>
      </div>
    </div>
  )
}

/* ───────────── Escena 9 · Eternidad y el nacimiento de Love ───────────── */

export const LOVE_STEPS = 7

/** Puntos de una silueta (adulto o niña) muestreando un lienzo auxiliar. */
function silhouettePoints(n: number): { x: number; y: number }[] {
  const c = document.createElement('canvas')
  c.width = 200
  c.height = 200
  const g = c.getContext('2d')!
  g.fillStyle = '#fff'
  // Thor (adulto)
  g.beginPath()
  g.arc(70, 46, 15, 0, Math.PI * 2)
  g.fill()
  g.beginPath()
  g.moveTo(44, 70)
  g.quadraticCurveTo(70, 58, 96, 70)
  g.lineTo(100, 130)
  g.lineTo(88, 132)
  g.lineTo(86, 196)
  g.lineTo(54, 196)
  g.lineTo(52, 132)
  g.lineTo(40, 130)
  g.closePath()
  g.fill()
  // Niña
  g.beginPath()
  g.arc(130, 118, 10, 0, Math.PI * 2)
  g.fill()
  g.beginPath()
  g.moveTo(116, 134)
  g.quadraticCurveTo(130, 126, 144, 134)
  g.lineTo(150, 196)
  g.lineTo(110, 196)
  g.closePath()
  g.fill()
  // Manos unidas
  g.fillRect(96, 128, 24, 5)
  const d = g.getImageData(0, 0, 200, 200).data
  const pts: { x: number; y: number }[] = []
  for (let y = 0; y < 200; y += 3) for (let x = 0; x < 200; x += 3) if (d[(y * 200 + x) * 4 + 3] > 128) pts.push({ x: x / 200, y: y / 200 })
  return Array.from({ length: n }, (_, i) => pts[(i * 7919) % pts.length])
}

function CosmicForm({ form }: { form: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const formRef = useRef(form)
  useLayoutEffect(() => {
    formRef.current = form
  })
  const [parts] = useState(() => {
    const tg = silhouettePoints(1500)
    return tg.map((t, i) => ({ a: (i * 2.399) % (Math.PI * 2), r: 0.05 + ((i * 37) % 100) / 220, x: 0.5, y: 0.5, tx: t.x, ty: t.y, s: 1.1 + ((i * 13) % 10) / 9, gold: i % 4 === 0 }))
  })
  const mix = useRef(0)
  useCanvasLoop(ref, (ctx, w, h, dt, time) => {
    ctx.clearRect(0, 0, w, h)
    mix.current += ((formRef.current ? 1 : 0) - mix.current) * Math.min(1, dt * 0.6)
    const m = mix.current
    const S = Math.min(w, h) * 0.9
    const ox = (w - S) / 2
    const oy = (h - S) / 2
    ctx.globalCompositeOperation = 'lighter'
    for (const p of parts) {
      const a = p.a + time * (0.15 + p.r)
      const sx = 0.5 + Math.cos(a) * p.r * 1.2
      const sy = 0.5 + Math.sin(a) * p.r * 0.7
      const jx = Math.sin(time * 1.3 + p.s * 9) * 0.003
      const x = sx + (p.tx + jx - sx) * m
      const y = sy + (p.ty - sy) * m
      ctx.fillStyle = p.gold ? `rgba(255,214,140,${0.75 + 0.25 * Math.sin(time * 2 + p.s)})` : `rgba(200,182,255,${0.7 + 0.3 * Math.sin(time * 2 + p.s * 3)})`
      ctx.beginPath()
      ctx.arc(ox + x * S, oy + y * S, p.s, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.globalCompositeOperation = 'source-over'
  })
  return <canvas ref={ref} className="pointer-events-none absolute inset-0 h-full w-full" />
}

export function EternityLove({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ tl, q, reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL12.eternity, mode: 'cosmic', intensity: 0.3 })
    if (reached(6)) tl.to(q('.js-beats'), { autoAlpha: 0, duration: 0.8 }, 0).add(() => audio.sfx('reveal'), 1).fromTo(q('.js-love'), { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 1.4, stagger: 0.8 }, 3)
  })
  const beats = [
    { n: 0, t: 'Eternidad', d: 'Una entidad cósmica que habita en el centro del universo. Quien consigue llegar hasta ella puede pedirle un deseo.', c: '#C8B8FF' },
    { n: 1, t: 'El plan de Gorr', d: 'Gorr quiere llegar a Eternidad y desear que todos los dioses desaparezcan.', c: '#8A8A9A' },
    { n: 2, t: 'Thor no lucha solo con la fuerza', d: 'Thor consigue que Gorr reconsidere su objetivo: en lugar de venganza, puede pedir algo por amor.', c: THUNDER },
    { n: 3, t: 'El deseo', d: 'Gorr utiliza su deseo para recuperar a su hija.', c: ASGARD_GOLD },
    { n: 4, t: 'Jane', d: 'Jane fallece junto a Thor, después de haber elegido ser una heroína hasta el final. En la escena poscréditos, es recibida en Valhalla.', c: '#B8D8FF' },
    { n: 5, t: 'Una promesa', d: 'Gorr también muere, y Thor se compromete a cuidar de su hija.', c: THUNDER },
  ]
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <CosmicForm form={step >= 6} />
      <Head12 kicker="Escena 9 · El final de Love and Thunder" title="Eternidad y el nacimiento de Love" color="#C8B8FF" />
      <div className="js-beats absolute left-[5cqw] top-[22cqh] w-[40cqw] space-y-[1.4cqh]">
        {beats.map((b) => (
          <Fact key={b.t} className={`js-s${b.n} invisible`} t={b.t} d={b.d} color={b.c} src={b.n === 0 ? 'film' : null} />
        ))}
      </div>
      <div className="absolute right-[5cqw] top-[24cqh] w-[28cqw] text-right">
        <p className="js-love invisible font-mono text-[0.7cqw] uppercase tracking-[0.35em] text-[#FFD8F0]">Love</p>
        <p className="js-love invisible mt-[1cqh] font-regal text-[1.9cqw] italic leading-snug text-white">Thor encuentra un nuevo propósito: ser el padre adoptivo de Love.</p>
        <p className="js-love invisible mt-[2cqh] font-body text-[1cqw] leading-snug text-white/75">Love es la hija de Gorr, devuelta a la vida por Eternidad. Al final de la película, Thor y ella viven juntos.</p>
        <div className="js-love invisible mt-[2cqh]">
          <Caveat color="#C8B8FF">No sabemos todavía el alcance completo de sus poderes ni qué papel tendrá en el futuro.</Caveat>
        </div>
      </div>
    </div>
  )
}

/* ───────────── Escena 10 · El estado de los Guardianes ───────────── */

export const GUARD_STEPS = 5

const OLD_TEAM = ['Star-Lord (Peter Quill)', 'Gamora', 'Drax', 'Rocket', 'Groot', 'Mantis', 'Nebula']
const NEW_TEAM = ['Rocket · líder', 'Groot', 'Kraglin', 'Cosmo', 'Adam Warlock', 'Phyla, una de las niñas rescatadas']

export function GuardiansState({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [team, setTeam] = useState<'old' | 'new'>('new')
  useBeats(root, step, ({ tl, q, reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL12.guardians, mode: 'cosmic', intensity: 0.28 })
    if (reached(3)) tl.to(q('.js-story'), { autoAlpha: 0, duration: 0.5 }, 0)
    if (reached(4)) tl.to(q('.js-gamora'), { autoAlpha: 0, duration: 0.5 }, 0)
  })
  const list = team === 'old' ? OLD_TEAM : NEW_TEAM
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Head12 kicker="Escena 10 · Guardians of the Galaxy Vol. 3 (2023)" title="El estado de los Guardianes" color="#FF7A3A" />
      <div className="js-story absolute inset-x-[5cqw] top-[22cqh] grid grid-cols-[1fr_1fr_16cqw] gap-[2cqw]">
        <div className="space-y-[2cqh]">
          <Fact className="js-s0 invisible" t="El pasado de Rocket" d="Rocket no nació así: fue uno de los animales con los que experimentaba un científico obsesionado con crear seres «perfectos»." color="#C88A4A" />
          <Fact className="js-s1 invisible" t="El Alto Evolucionador" d="Ese científico es el Alto Evolucionador. Quiere recuperar a Rocket para estudiar su inteligencia." color="#B83AB8" />
        </div>
        <div className="space-y-[2cqh]">
          <Fact className="js-s2 invisible" t="Todos para salvar a Rocket" d="Rocket queda gravemente herido y el equipo entero colabora para salvarle la vida, enfrentándose al Alto Evolucionador." color="#FF7A3A" />
        </div>
        <div className="js-s0 invisible flex flex-col items-center gap-[1cqh]">
          <Face p={CAST.rocket} className="h-[24cqh] w-full" />
          <Poster src={POSTERS.gotg3} title="Guardianes Vol. 3" year="2023" color="#FF7A3A" className="h-[22cqh] w-[10cqw]" />
        </div>
      </div>
      <div className="js-gamora js-s3 invisible absolute inset-x-[5cqw] top-[22cqh] grid grid-cols-2 gap-[2cqw]">
        {[
          { t: 'Gamora de Infinity War', d: 'Murió en Vormir: Thanos la sacrificó para conseguir la Gema del Alma (Capítulo 05). Vivió todas las aventuras con Peter Quill.', dim: true },
          { t: 'Gamora de 2014', d: 'Llegó al presente con el viaje en el tiempo de Endgame. Es una variante del pasado: nunca vivió esas aventuras y no comparte los recuerdos de Quill. En Vol. 3 forma parte de los Saqueadores.', dim: false },
        ].map((g) => (
          <Panel key={g.t} className="flex gap-[1.4cqw] px-[1.4cqw] py-[1.6cqh]" color="#5BC88A">
            <Face p={CAST.gamora} className="h-[30cqh] w-[12cqw] shrink-0" dim={g.dim} label={false} />
            <div>
              <p className="font-display text-[1.8cqw] uppercase leading-none text-white">{g.t}</p>
              <p className="mt-[1cqh] font-body text-[1.05cqw] leading-snug text-white/80">{g.d}</p>
              <Source kind="film" className="mt-[1cqh]" />
            </div>
          </Panel>
        ))}
      </div>
      <div className="js-s4 invisible absolute inset-x-[5cqw] top-[22cqh] grid grid-cols-[1fr_1.2fr] gap-[3cqw]">
        <div className="space-y-[2cqh]">
          <Fact t="Peter Quill vuelve a casa" d="Al final de la película, Quill decide regresar a la Tierra para reencontrarse con su abuelo." color="#E86A2A" />
          <Fact t="Una nueva formación" d="Rocket se convierte en el líder de unos nuevos Guardianes. Los demás miembros del equipo original toman caminos distintos." color="#C88A4A" />
        </div>
        <Panel className="px-[1.6cqw] py-[1.6cqh]" color="#FF7A3A">
          <div className="flex gap-[0.5cqw]">
            {(['old', 'new'] as const).map((k) => (
              <button key={k} type="button" onClick={(e) => (setTeam(k), audio.sfx('select'), e.currentTarget.blur())} className="flex-1 border px-[0.8cqw] py-[0.6cqh] font-hud text-[0.8cqw] font-bold uppercase tracking-[0.2em] text-white" style={{ borderColor: team === k ? '#FF7A3A' : 'rgb(255 255 255 / 0.2)', background: team === k ? '#FF7A3A30' : undefined }}>
                {k === 'old' ? 'Formación anterior' : 'Nueva formación'}
              </button>
            ))}
          </div>
          <div key={team} className="mt-[2cqh] flex flex-wrap gap-[0.6cqw]">
            {list.map((n) => (
              <span key={n} className="border border-white/20 bg-black/40 px-[1cqw] py-[1cqh] font-hud text-[1cqw] font-bold uppercase tracking-[0.08em] text-white/90">
                {n}
              </span>
            ))}
          </div>
          <p className="mt-[2cqh] font-body text-[0.95cqw] leading-snug text-white/65">{team === 'old' ? 'Los Guardianes que conocimos en la Saga del Infinito (Gamora original incluida).' : 'Rocket al mando, con nuevos compañeros.'}</p>
        </Panel>
      </div>
    </div>
  )
}
