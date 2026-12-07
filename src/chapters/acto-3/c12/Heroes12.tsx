import { useRef, useState } from 'react'
import { audio } from '../../../engine/audio'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { CompareBoard } from '../../shared/heroes/CompareBoard'
import { Source } from '../../shared/tva/TvaKit'
import { WINGS_COMPARE, WINGS_ROWS } from './content12'
import { CAP_BLUE, CAP_RED, CAST, GAMMA, ICE, PAL12, POSTERS, SILVER } from './data12'
import { Poster } from '../../acto-2/c11/kit11'
import { Caveat, Face, Fact, Head12, Panel, RecruitTicker, ShieldIcon } from './kit12'
import { useBeats } from './useBeats'

/* ═══════════════════════════════════════════════════════════════
   Escenas 15–17 del Capítulo 12: la evolución de Bruce Banner
   (con She-Hulk), Sam Wilson como Capitán América y Joaquin Torres
   como el nuevo Falcon. Rojo, blanco y azul; verde gamma.
   ═══════════════════════════════════════════════════════════════ */

/* ───────────── Escena 15 · ¿Qué ocurrió con Hulk? ───────────── */

export const HULK_STEPS = 4

const HULK_FILMS = [
  { n: 0, y: '2008', t: 'The Incredible Hulk', d: 'Bruce huye mientras el general Ross lo persigue para usarlo como arma.' },
  { n: 0, y: '2012', t: 'Los Avengers', d: 'Se une al equipo y aprende a canalizar a Hulk en la Batalla de Nueva York.' },
  { n: 0, y: '2015', t: 'Age of Ultron', d: 'Una visión provocada por Wanda descontrola a Hulk. Al final se marcha solo.' },
  { n: 1, y: '2017', t: 'Thor: Ragnarok', d: 'Pasa años en Sakaar como gladiador, con Hulk al mando y Bruce atrapado dentro.' },
  { n: 1, y: '2018', t: 'Infinity War', d: 'Thanos derrota a Hulk. Después, Hulk se niega a salir.' },
  { n: 1, y: '2019', t: 'Endgame', d: 'Bruce une su mente con el cuerpo de Hulk y usa el guantelete para traer de vuelta a los desaparecidos.' },
]

export function HulkEvolution({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ tl, q, reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL12.gamma, mode: 'electric', intensity: 0.26 })
    if (reached(0)) tl.fromTo(q('.js-bar'), { scaleX: 0 }, { scaleX: 0.5, duration: 1.2, transformOrigin: '0% 50%' }, 0)
    if (reached(1)) tl.to(q('.js-bar'), { scaleX: 1, duration: 1.2 }, 0)
    if (reached(3)) tl.to(q('.js-films'), { autoAlpha: 0, duration: 0.5 }, 0)
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <RecruitTicker add="bruce" on={step >= 2} />
      <Head12 kicker="Escena 15 · Bruce Banner" title="¿Qué ocurrió con Hulk?" color={GAMMA} />
      <div className="js-films absolute inset-x-[5cqw] top-[24cqh]">
        <div className="relative h-[0.5cqh] bg-white/10">
          <div className="js-bar absolute inset-0 origin-left" style={{ background: `linear-gradient(90deg, ${GAMMA}55, ${GAMMA})`, boxShadow: `0 0 1cqw ${GAMMA}` }} />
        </div>
        <div className="mt-[2cqh] grid grid-cols-6 gap-[1cqw]">
          {HULK_FILMS.map((f) => (
            <div key={f.t} className={`js-s${f.n} invisible`}>
              <p className="font-mono text-[0.8cqw] tracking-[0.2em]" style={{ color: GAMMA }}>
                {f.y}
              </p>
              <p className="mt-[0.3cqh] font-display text-[1.3cqw] uppercase leading-none text-white">{f.t}</p>
              <p className="mt-[0.8cqh] font-body text-[0.92cqw] leading-snug text-white/75">{f.d}</p>
            </div>
          ))}
        </div>
        <Panel className="js-s2 invisible mt-[4cqh] flex items-center gap-[2cqw] px-[2cqw] py-[2cqh]" color={GAMMA}>
          <Face p={CAST.bruce} className="h-[20cqh] w-[9cqw] shrink-0" label={false} />
          <div>
            <p className="font-display text-[2cqw] uppercase leading-none text-white">Inteligencia + fuerza</p>
            <p className="mt-[1cqh] font-body text-[1.1cqw] leading-snug text-white/85">Tras años de conflicto entre Bruce y Hulk, Endgame muestra un acuerdo: la mente del científico y la fuerza de Hulk, juntas en una sola persona.</p>
            <p className="mt-[1cqh] font-body text-[0.95cqw] leading-snug text-white/60">Usar el guantelete le dejó el brazo gravemente herido.</p>
          </div>
          <Source kind="film" />
        </Panel>
      </div>
      <div className="js-s3 invisible absolute inset-x-[5cqw] top-[22cqh] grid grid-cols-[1fr_1fr_12cqw] gap-[2cqw]">
        <div className="space-y-[1.6cqh]">
          <p className="font-hud text-[0.9cqw] font-bold uppercase tracking-[0.3em] text-[#7FE08A]">She-Hulk (serie, 2022) · lo esencial</p>
          <Fact t="Jennifer Walters" d="La prima de Bruce recibe accidentalmente su sangre tras un accidente de coche." color={CAST.jen.color} src="canon" />
          <Fact t="Sus propias capacidades" d="Desarrolla una fuerza como la de Hulk, aunque su relación con ella es distinta a la de Bruce." color={CAST.jen.color} src={null} />
        </div>
        <div className="space-y-[1.6cqh] pt-[3.4cqh]">
          <Fact t="Bruce sigue buscando su sitio" d="Continúa explorando su identidad y su vida familiar." color={GAMMA} src={null} />
          <Fact t="Skaar" d="Al final de la serie, Bruce regresa acompañado de su hijo, Skaar." color={CAST.skaar.color} src="canon" />
          <Caveat color={GAMMA}>Solo lo esencial: no desarrollamos la serie ni damos por hecho que estos personajes aparecerán en Doomsday.</Caveat>
        </div>
        <div className="flex flex-col gap-[1cqh]">
          <Face p={CAST.jen} className="h-[22cqh] w-full" />
          <Poster src={POSTERS.sheHulk} title="She-Hulk" year="2022" color={GAMMA} className="h-[20cqh] w-full" />
        </div>
      </div>
    </div>
  )
}

/* ───────────── Escena 16 · Sam Wilson: un Capitán América diferente ───────────── */

export const SAM_STEPS = 3

type Part = 'suit' | 'wings' | 'shield'
const PARTS: Record<Part, { t: string; d: string }> = {
  suit: { t: 'El traje', d: 'Desarrollado en Wakanda y entregado a Sam a través de Bucky en The Falcon and the Winter Soldier. Combina los colores del Capitán América con el diseño de Falcon.' },
  wings: { t: 'Las alas', d: 'Integradas en el traje. Le permiten volar, planear y maniobrar en el aire, la habilidad que Sam ya dominaba como Falcon.' },
  shield: { t: 'El escudo', d: 'De vibranium, el mismo que Steve Rogers le entregó al final de Endgame. Sam lo usa para defenderse y lanzarlo, y lo combina con el vuelo.' },
}

/** Figura con alas (diseño de la presentación, no el traje real). */
function WingedFigure({ palette, spread, shield, hot, onPart }: { palette: { body: string; accent: string; wing: string }; spread: number; shield: boolean; hot?: Part | null; onPart?: (p: Part) => void }) {
  const wa = -10 - spread * 50
  const glow = (p: Part) => (hot === p ? { filter: `drop-shadow(0 0 6px ${ICE})` } : undefined)
  const click = (p: Part) => (onPart ? { onClick: () => onPart(p), style: { cursor: 'pointer', ...glow(p) } } : {})
  return (
    <svg viewBox="-200 -150 400 300" className="h-full w-full" aria-hidden>
      <g {...click('wings')}>
        {[-1, 1].map((s) => (
          <g key={s} style={{ transform: `translate(${s * 14}px, -50px) scale(${s}, 1) rotate(${wa}deg)`, transition: 'transform 0.8s cubic-bezier(.2,.8,.2,1)' }}>
            {Array.from({ length: 7 }, (_, k) => (
              <path key={k} d={`M0 0 L${150 - k * 12} ${-6 + k * 14} L${142 - k * 12} ${4 + k * 14} Z`} fill={palette.wing} opacity={0.95 - k * 0.07} stroke="#0a1020" strokeWidth="1" />
            ))}
          </g>
        ))}
      </g>
      <g {...click('suit')}>
        <circle cx="0" cy="-92" r="20" fill={palette.body} />
        <path d="M-12 -98 L12 -98 L10 -86 L-10 -86 Z" fill={palette.accent} opacity="0.8" />
        <path d="M-30 -66 Q0 -76 30 -66 L36 20 L22 22 L18 120 L4 120 L0 40 L-4 120 L-18 120 L-22 22 L-36 20 Z" fill={palette.body} />
        <path d="M-30 -66 Q0 -76 30 -66 L26 -20 L-26 -20 Z" fill={palette.accent} opacity="0.85" />
        <path d="M0 -58 l5 14 h15 l-12 9 l5 15 l-13 -9 l-13 9 l5 -15 l-12 -9 h15 Z" fill="#F2F4F8" opacity={shield ? 1 : 0} />
      </g>
      {shield && (
        <g {...click('shield')} transform="translate(-62 6)">
          <circle r="34" fill={CAP_RED} />
          <circle r="25" fill="#E8ECF2" />
          <circle r="17" fill={CAP_RED} />
          <circle r="11" fill={CAP_BLUE} />
          <path d="M0 -9 l2.6 7.4 h7.8 l-6.3 4.6 l2.4 7.4 l-6.5 -4.6 l-6.5 4.6 l2.4 -7.4 l-6.3 -4.6 h7.8 Z" fill="#F2F4F8" />
        </g>
      )}
    </svg>
  )
}

export function SamCaptain({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [part, setPart] = useState<Part | null>(null)
  useBeats(root, step, ({ tl, q, reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL12.cap, mode: 'electric', intensity: 0.28 })
    if (reached(2)) tl.to(q('.js-story'), { autoAlpha: 0, duration: 0.5 }, 0)
  })
  const pick = (p: Part) => {
    setPart(p)
    audio.sfx('scan')
  }
  const path = [
    { y: '2014', t: 'Falcon', d: 'Conoce a Steve en The Winter Soldier.' },
    { y: '2016', t: 'Civil War', d: 'Se pone del lado de Steve.' },
    { y: '2019', t: 'Endgame', d: 'Steve le entrega el escudo.' },
    { y: '2021', t: 'Capitán América', d: 'Acepta el escudo (Capítulo 07).' },
  ]
  const qualities = [
    { t: 'Experiencia militar', d: 'Fue paracaidista de rescate de la Fuerza Aérea.' },
    { t: 'Liderazgo', d: 'Sabe coordinar a un equipo bajo presión.' },
    { t: 'Empatía', d: 'Escucha y ayuda a la gente; trabajó con veteranos.' },
    { t: 'Entrenamiento', d: 'Combate, vuelo y uso del escudo.' },
    { t: 'Equipamiento de Wakanda', d: 'Traje con alas y escudo de vibranium.' },
  ]
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <RecruitTicker add="sam" />
      <Head12 kicker="Escena 16 · Recuperado del Capítulo 07" title="Sam Wilson: un Capitán América diferente" color={CAP_RED} />
      <div className="js-story absolute inset-x-[5cqw] top-[24cqh]">
        <div className="grid grid-cols-4 gap-[1.4cqw]">
          {path.map((p, i) => (
            <div key={p.y} className="js-s0 invisible border-t-[0.3cqw] pt-[1cqh]" style={{ borderColor: i < 3 ? SILVER : CAP_RED }}>
              <p className="font-mono text-[0.8cqw] tracking-[0.2em] text-white/55">{p.y}</p>
              <p className="mt-[0.3cqh] font-display text-[1.6cqw] uppercase leading-none text-white">{p.t}</p>
              <p className="mt-[0.6cqh] font-body text-[0.95cqw] leading-snug text-white/75">{p.d}</p>
            </div>
          ))}
        </div>
        <p className="js-s0 invisible mt-[3cqh] font-display text-[2cqw] uppercase leading-none" style={{ color: CAP_RED }}>
          Sam no tiene el suero del supersoldado.
        </p>
        <div className="mt-[2.4cqh] grid grid-cols-5 gap-[1cqw]">
          {qualities.map((x) => (
            <div key={x.t} className="js-s1 invisible border border-white/12 bg-black/50 px-[0.9cqw] py-[1.2cqh]">
              <p className="font-hud text-[0.95cqw] font-bold uppercase leading-tight tracking-[0.08em]" style={{ color: ICE }}>
                {x.t}
              </p>
              <p className="mt-[0.5cqh] font-body text-[0.9cqw] leading-snug text-white/75">{x.d}</p>
            </div>
          ))}
        </div>
        <p className="js-s1 invisible mt-[2.4cqh] font-regal text-[1.5cqw] italic text-white/90">Lo que lo convierte en Capitán América no es su fuerza, sino quién es.</p>
      </div>
      <div className="js-s2 invisible absolute inset-x-[5cqw] top-[20cqh] grid grid-cols-[1.2fr_1fr] gap-[3cqw]">
        <div className="relative h-[62cqh] border border-white/10 bg-[radial-gradient(circle_at_50%_40%,#12244a,#03060e_70%)]">
          <WingedFigure palette={{ body: CAP_BLUE, accent: '#E8ECF2', wing: '#C8D2E0' }} spread={1} shield hot={part} onPart={pick} />
          {(['wings', 'suit', 'shield'] as Part[]).map((p, i) => (
            <button key={p} type="button" onClick={(e) => (pick(p), e.currentTarget.blur())} className="absolute border px-[0.7cqw] py-[0.4cqh] font-hud text-[0.75cqw] font-bold uppercase tracking-[0.2em] text-white" style={{ left: ['70%', '52%', '12%'][i], top: ['18%', '62%', '64%'][i], borderColor: part === p ? ICE : 'rgb(255 255 255 / 0.3)', background: part === p ? `${ICE}30` : 'rgb(0 0 0 / 0.6)' }}>
              ◉ {PARTS[p].t}
            </button>
          ))}
          <p className="absolute bottom-[1cqh] left-[1cqw] font-mono text-[0.55cqw] uppercase tracking-[0.15em] text-white/40">Esquema de la presentación · toca cada parte</p>
        </div>
        <div>
          <p className="font-mono text-[0.7cqw] uppercase tracking-[0.35em] text-[#9FD0FF]">Inspección del equipo</p>
          <Panel className="mt-[1.4cqh] min-h-[24cqh] px-[1.6cqw] py-[1.6cqh]" color={part ? ICE : SILVER}>
            {part ? (
              <div key={part}>
                <p className="font-display text-[2.2cqw] uppercase leading-none text-white">{PARTS[part].t}</p>
                <p className="mt-[1.2cqh] font-body text-[1.1cqw] leading-snug text-white/85">{PARTS[part].d}</p>
                <Source kind="film" className="mt-[1.2cqh]" />
              </div>
            ) : (
              <p className="font-body text-[1.1cqw] text-white/60">Toca el traje, las alas o el escudo para inspeccionarlos.</p>
            )}
          </Panel>
          <div className="mt-[2cqh] flex items-center gap-[1.4cqw]">
            <ShieldIcon className="size-[10cqh]" />
            <p className="font-body text-[1cqw] leading-snug text-white/70">El equipo ayuda, pero Sam sigue siendo humano: su experiencia y sus decisiones son las que marcan la diferencia.</p>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ───────────── Escena 17 · El nuevo Falcon ───────────── */

export const FALCON_STEPS = 3

export function NewFalcon({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [who, setWho] = useState<'cap' | 'falcon'>('falcon')
  const [fly, setFly] = useState(true)
  useBeats(root, step, ({ tl, q, reached }) => {
    if (reached(1)) tl.to(q('.js-intro'), { autoAlpha: 0, duration: 0.5 }, 0)
  })
  const pal = who === 'cap' ? { body: CAP_BLUE, accent: '#E8ECF2', wing: '#C8D2E0' } : { body: '#2A3440', accent: '#8A98AA', wing: '#9AA8BA' }
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <RecruitTicker add="joaquin" />
      <Head12 kicker="Escena 17 · Joaquin Torres" title="El nuevo Falcon" color={SILVER} />
      <div className="js-intro absolute inset-x-[5cqw] top-[24cqh] flex gap-[3cqw]">
        <Face p={CAST.joaquin} className="js-s0 invisible h-[50cqh] w-[20cqw] shrink-0" />
        <div className="flex-1 space-y-[2cqh]">
          <Fact className="js-s0 invisible" t="Teniente de la Fuerza Aérea" d="Joaquin ayudó a Sam en The Falcon and the Winter Soldier consiguiendo información y apoyándolo en sus misiones." color={SILVER} />
          <Fact className="js-s0 invisible" t="Hereda las alas" d="Cuando Sam se convierte en Capitán América, Joaquin se queda con las alas de Falcon." color={ICE} />
          <Fact className="js-s0 invisible" t="El nuevo Falcon" d="En Brave New World ya es Falcon y lucha junto a Sam como su compañero." color={ICE} />
        </div>
      </div>
      <div className="js-s1 invisible absolute inset-x-[4cqw] top-[18cqh] grid grid-cols-[1fr_1.1fr] gap-[2cqw]">
        <div className="relative h-[46cqh] overflow-hidden border border-white/10" style={{ background: 'linear-gradient(180deg, #0a1a34, #02050c)' }}>
          {fly && Array.from({ length: 8 }, (_, k) => <span key={k} className="c12-pulse absolute h-[0.2cqh] bg-white/30" style={{ left: `${(k * 37) % 90}%`, top: `${10 + k * 11}%`, width: `${10 + (k % 3) * 6}cqw`, animationDelay: `${k * 0.2}s` }} />)}
          <div className="absolute inset-0" style={{ transform: fly ? 'translateY(-2%) rotate(-4deg)' : 'none', transition: 'transform 0.8s' }}>
            <WingedFigure palette={pal} spread={fly ? 1 : 0.1} shield={who === 'cap'} />
          </div>
          <div className="absolute left-[1cqw] top-[1cqh] flex gap-[0.4cqw]">
            {(['cap', 'falcon'] as const).map((k) => (
              <button key={k} type="button" onClick={(e) => (setWho(k), audio.sfx('select'), e.currentTarget.blur())} className="border px-[0.8cqw] py-[0.4cqh] font-hud text-[0.75cqw] font-bold uppercase tracking-[0.15em] text-white" style={{ borderColor: who === k ? ICE : 'rgb(255 255 255 / 0.25)', background: who === k ? `${ICE}30` : 'rgb(0 0 0 / 0.5)' }}>
                {k === 'cap' ? 'Capitán América' : 'Falcon'}
              </button>
            ))}
            <button type="button" onClick={(e) => (setFly((f) => !f), audio.sfx('whoosh'), e.currentTarget.blur())} className="border border-white/25 bg-black/50 px-[0.8cqw] py-[0.4cqh] font-hud text-[0.75cqw] font-bold uppercase tracking-[0.15em] text-white">
              {fly ? '▼ Plegar alas' : '▲ Modo vuelo'}
            </button>
          </div>
          <p className="absolute bottom-[1cqh] left-[1cqw] font-mono text-[0.55cqw] uppercase tracking-[0.15em] text-white/40">Interfaz de vuelo · diseño provisional de la presentación, no el traje real</p>
        </div>
        <CompareBoard items={WINGS_COMPARE} rows={WINGS_ROWS} cols={2} accent={ICE} compact className="h-[46cqh]" />
      </div>
      <Panel className="js-s2 invisible absolute inset-x-[4cqw] top-[67cqh] flex items-center gap-[2cqw] px-[1.6cqw] py-[1.2cqh]" color={ICE}>
        <p className="font-display text-[1.5cqw] uppercase leading-none text-white">Un legado que se transmite</p>
        <p className="font-body text-[1.05cqw] leading-snug text-white/85">Igual que Steve confió en Sam, ahora Sam guía a Joaquin: lo entrena, comparte con él lo que aprendió como Falcon y lo trata como a un compañero.</p>
      </Panel>
    </div>
  )
}
