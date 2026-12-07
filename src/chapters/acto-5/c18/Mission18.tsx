import { useRef, useState } from 'react'
import { audio } from '../../../engine/audio'
import { useStore } from '../../../lib/createStore'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { AssetOr, GemIcon } from '../../acto-1/c03/GemIcon'
import { GEMS } from '../../acto-1/c03/gemData'
import { CAST } from '../../acto-3/c12/data12'
import { Face, Figure } from '../../acto-3/c12/kit12'
import { useBeats } from '../../acto-3/c12/useBeats'
import { OriginTag } from '../../shared/doom/OriginTag'
import { InfinityStoneReturnMap } from '../../shared/legacy/InfinityStoneReturnMap'
import { RETURN_DESTINATIONS } from '../../shared/legacy/returnMap'
import { TvaStamp } from '../../shared/tva/TvaKit'
import { VORMIR_FACTS } from './content18'
import { addTo18, c18, CAP_BLUE, MEDIA18, PAL18, sfx18 } from './data18'
import { Briefcase, Head18, Panel18, QuantumPad } from './kit18'

/* ═══════════════════════════════════════════════════════════════
   Escenas 4–6 del Capítulo 18: la última misión (plataforma
   cuántica, maletín con las seis gemas, Mjolnir), el mapa
   InfinityStoneReturnMap y el regreso a Vormir (reconstrucción
   hipotética: la película no muestra esa devolución).
   ═══════════════════════════════════════════════════════════════ */

const BUCKY = { id: 'bucky-barnes', name: 'Bucky Barnes', mono: 'BB', color: '#8A9AB0' }

/* ───────────── Escena 4 · La última misión ───────────── */

export const MISSION18_STEPS = 6

const SUIT_PARTS = ['Traje cuántico', 'Partículas Pym', 'Navegador temporal en la muñeca']

export function LastMission({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [gem, setGem] = useState<string | null>(null)
  const g = GEMS.find((x) => x.id === gem) ?? null
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL18.quantum, mode: 'cosmic', intensity: 0.18 })
      tl.fromTo(q('.js-pad'), { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: reduced ? 0.3 : 1.4 }, 0)
    }
    if (reached(3)) {
      tl.fromTo(q('.js-suit path'), { strokeDashoffset: 120 }, { strokeDashoffset: 0, duration: reduced ? 0.2 : 1.6, stagger: 0.1 }, 0.2)
        .fromTo(q('.js-check'), { autoAlpha: 0, x: -10 }, { autoAlpha: 1, x: 0, duration: 0.4, stagger: 0.35 }, 0.4)
        .add(() => sfx18('portal'), 0)
    }
    if (reached(4)) tl.fromTo(q('.js-gem'), { autoAlpha: 0, scale: 0.4 }, { autoAlpha: 1, scale: 1, duration: 0.5, stagger: 0.12, ease: 'back.out(2)' }, 0.3)
    if (reached(5)) tl.to(q('.js-q-beam'), { opacity: 1, duration: reduced ? 0.2 : 1.2 }, 0).to(q('.js-q-ring'), { strokeDashoffset: -60, duration: 3, ease: 'none', repeat: 2 }, 0).add(() => sfx18('portal'), 0)
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden bg-[#03040c]">
      <Head18 kicker="Escena 4 · Avengers: Endgame" title="La última misión" tag="mcu" tone="cool" sub="Después de la batalla, una plataforma cuántica junto a un lago." />
      <AssetOr src={MEDIA18.platform} alt="Plataforma cuántica (Avengers: Endgame)" className="absolute inset-0 h-full w-full opacity-25" fallback={<span />} />
      <div className="js-pad invisible absolute left-[30cqw] top-[50cqh] w-[34cqw]">
        <QuantumPad className="h-[20cqh] w-full" />
      </div>
      {/* Steve con el traje cuántico (silueta propia) */}
      <div className="absolute left-[42cqw] top-[22cqh] h-[36cqh] w-[10cqw]">
        <Figure className="js-s1 invisible h-full w-full" color="#0c1428" style={{ filter: `drop-shadow(0 0 0.8cqw ${CAP_BLUE})` }} />
        <svg viewBox="0 0 100 200" className="js-suit js-s3 invisible absolute inset-0 h-full w-full" aria-hidden>
          {['M50 46 L50 120', 'M30 60 L22 110', 'M70 60 L78 110', 'M42 124 L38 190', 'M58 124 L62 190', 'M34 58 L66 58'].map((d) => (
            <path key={d} d={d} stroke="#F2F4F8" strokeWidth="2" strokeDasharray="120" fill="none" />
          ))}
          <circle cx="22" cy="112" r="4" fill="#7FA8FF" />
        </svg>
      </div>
      {/* Quién está */}
      <div className="absolute left-[5cqw] top-[26cqh] flex w-[22cqw] flex-col gap-[1cqh]">
        {[
          [CAST.steve, 'Viaja para devolver las gemas'],
          [CAST.bruce, 'Opera la plataforma'],
          [CAST.sam, 'Lo despide junto a Bucky'],
          [BUCKY, 'Lo despide junto a Sam'],
        ].map(([p, d]) => {
          const who = p as typeof BUCKY
          return (
            <div key={who.id} className="js-s1 invisible flex items-center gap-[0.8cqw]">
              <Face p={who} label={false} className="size-[5.4cqw] shrink-0" />
              <div>
                <p className="font-display text-[1.1cqw] uppercase leading-none text-white">{who.name}</p>
                <p className="font-body text-[0.82cqw] text-white/70">{d as string}</p>
              </div>
            </div>
          )
        })}
      </div>
      {/* Misión */}
      <div className="absolute right-[5cqw] top-[8cqh] flex w-[32cqw] flex-col gap-[1cqh]">
        <Panel18 className="js-s1 invisible" tone="cool" title="La misión" tag="mcu">
          <p className="font-body text-[0.95cqw] leading-snug text-white/90">Devolver cada Gema del Infinito al momento exacto del que se tomó.</p>
        </Panel18>
        <Panel18 className="js-s2 invisible" tone="cool" title="También Mjolnir" tag="mcu">
          <p className="font-body text-[0.95cqw] leading-snug text-white/90">Steve lleva el martillo junto al maletín para devolverlo.</p>
        </Panel18>
        <Panel18 className="js-s3 invisible" tone="cool" title="Preparación" tag="concept">
          {SUIT_PARTS.map((x) => (
            <p key={x} className="js-check invisible font-mono text-[0.8cqw] text-[#BFD4FF]">
              ✓ {x}
            </p>
          ))}
        </Panel18>
      </div>
      {/* Maletín con las seis gemas (interactivo) */}
      <div className="js-s4 invisible absolute bottom-[12cqh] right-[5cqw] flex w-[32cqw] gap-[1cqw]">
        <div className="relative h-[20cqh] w-[13cqw] shrink-0">
          <Briefcase className="h-full w-full" />
          <div className="absolute inset-x-0 bottom-0 top-[20%]">
            <div className="absolute inset-[10%] grid grid-cols-3 grid-rows-2 gap-[6%]">
              {GEMS.map((x) => (
                <button key={x.id} type="button" aria-label={x.full} onClick={(e) => (setGem(x.id), audio.sfx('select'), e.currentTarget.blur())} className="rounded-[0.3cqw] hover:bg-white/10" style={{ outline: gem === x.id ? `2px solid ${x.color}` : undefined }} />
              ))}
            </div>
          </div>
        </div>
        <div className="min-w-0 flex-1 border border-white/12 bg-black/60 px-[0.9cqw] py-[0.7cqh]">
          {g ? (
            <>
              <div className="flex items-center gap-[0.6cqw]">
                <GemIcon gem={g} className="size-[2cqw]" />
                <p className="font-display text-[1.15cqw] uppercase leading-none" style={{ color: g.light }}>
                  {g.full}
                </p>
              </div>
              <p className="mt-[0.5cqh] font-body text-[0.82cqw] leading-snug text-white/85">{g.power}</p>
              <p className="mt-[0.4cqh] font-mono text-[0.58cqw] uppercase tracking-[0.15em] text-white/45">Expediente completo · Capítulo 03</p>
            </>
          ) : (
            <p className="font-body text-[0.86cqw] leading-snug text-white/70">El maletín con las seis gemas. Toca una gema para recordar su poder.</p>
          )}
        </div>
      </div>
      <p className="js-s5 invisible absolute bottom-[12cqh] left-[5cqw] font-display text-[2cqw] uppercase leading-none text-white">Steve parte.</p>
      <p className="absolute bottom-[8cqh] left-[5cqw] font-mono text-[0.52cqw] uppercase tracking-[0.15em] text-white/35">Plataforma, traje y maletín: representaciones conceptuales · fotografía opcional en {MEDIA18.platform}</p>
    </div>
  )
}

/* ───────────── Escena 5 · Devolver las Gemas del Infinito ───────────── */

export const RETURN18_STEPS = 2

export function StoneReturn({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const { stonesSeen } = useStore(c18)
  useBeats(root, step, ({ reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL18.quantum, mode: 'cosmic', intensity: 0.16 })
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden bg-[#02040c]">
      <Head18 kicker="Escena 5 · InfinityStoneReturnMap" title="Devolver las Gemas del Infinito" tag={['mcu', 'hypo']} tone="cool" />
      <InfinityStoneReturnMap
        className="js-s0 invisible absolute bottom-[12cqh] left-[5cqw] right-[5cqw] top-[19cqh]"
        onPick={(d, o) => {
          addTo18('stonesSeen', d)
          addTo18('stonesSeen', `${d}:${o}`)
          sfx18('portal')
        }}
      />
      <p className="js-s0 invisible absolute right-[5cqw] top-[8cqh] font-mono text-[0.6cqw] uppercase tracking-[0.2em] text-white/45">
        Destinos consultados: {RETURN_DESTINATIONS.filter((d) => stonesSeen.includes(d.id)).length}/{RETURN_DESTINATIONS.length}
      </p>
      <div className="js-s1 invisible absolute right-[6cqw] top-[11cqh]">
        <TvaStamp color="#F0A0D0" rotate={-3}>
          Orden de las devoluciones · no mostrado
        </TvaStamp>
      </div>
    </div>
  )
}

/* ───────────── Escena 6 · El regreso a Vormir ───────────── */

export const VORMIR18_STEPS = 4

function VormirArt({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMax slice" className={className} aria-hidden>
      <defs>
        <linearGradient id="vsky18" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#120a22" />
          <stop offset="0.6" stopColor="#3a2244" />
          <stop offset="1" stopColor="#8a4a2a" />
        </linearGradient>
      </defs>
      <rect width="400" height="240" fill="url(#vsky18)" />
      <circle cx="300" cy="70" r="26" fill="#F2D8B0" opacity="0.25" />
      <path d="M0 240 L60 150 L110 190 L170 90 L200 70 L230 90 L290 190 L340 150 L400 240 Z" fill="#0a0612" />
      <path d="M186 74 L200 60 L214 74 L214 96 L186 96 Z" fill="#14101c" />
      <path d="M178 96 L222 96 L224 104 L176 104 Z" fill="#1c1626" />
      <circle cx="200" cy="64" r="3" fill="#F2A23A" opacity="0.9" />
    </svg>
  )
}

export function VormirReturn({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL18.vormir, mode: 'embers', intensity: 0.12 })
      tl.fromTo(q('.js-vormir'), { autoAlpha: 0, scale: 1.05 }, { autoAlpha: 1, scale: 1, duration: reduced ? 0.3 : 2.4 }, 0)
    }
    if (reached(2)) tl.fromTo(q('.js-steve'), { autoAlpha: 0, y: 10 }, { autoAlpha: 0.9, y: 0, duration: reduced ? 0.3 : 2 }, 0)
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden bg-[#06030a]">
      <div className="js-vormir invisible absolute inset-0">
        <AssetOr src={MEDIA18.vormir} alt="Vormir" className="absolute inset-0 h-full w-full opacity-60" fallback={<VormirArt className="absolute inset-0 h-full w-full" />} />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/30 to-transparent" />
      </div>
      <Head18 kicker="Escena 6 · Gema del Alma" title="El regreso a Vormir" tag="mcu" tone="warm" />
      <div className="absolute left-[5cqw] top-[22cqh] flex w-[38cqw] flex-col gap-[1cqh]">
        {VORMIR_FACTS.map((f) => (
          <div key={f.t} className="js-s1 invisible border-l-[0.25cqw] border-[#F2A23A] bg-black/55 px-[1cqw] py-[0.7cqh]">
            <div className="flex items-center gap-[0.6cqw]">
              <p className="font-display text-[1.15cqw] uppercase leading-none text-white">{f.t}</p>
              <OriginTag kind={f.src} short />
            </div>
            <p className="mt-[0.4cqh] font-body text-[0.92cqw] leading-snug text-white/85">{f.d}</p>
          </div>
        ))}
      </div>
      <div className="js-steve invisible absolute bottom-[14cqh] left-[60cqw] h-[30cqh] w-[8cqw]">
        <Figure className="h-full w-full" color="#0a0810" style={{ filter: 'drop-shadow(0 0 0.8cqw #F2A23A)' }} />
      </div>
      <div className="js-s2 invisible absolute bottom-[46cqh] left-[56cqw]">
        <OriginTag kind="hypo" />
        <p className="mt-[0.4cqh] w-[22cqw] font-body text-[0.8cqw] leading-snug text-white/75">Silueta de Steve frente a un Vormir conceptual. La película no muestra esta escena.</p>
      </div>
      <div className="absolute bottom-[12cqh] left-[5cqw] flex w-[42cqw] flex-col gap-[0.8cqh]">
        <Panel18 className="js-s3 invisible" tone="warm" title="Lo que no se afirma" tag="hypo">
          <p className="font-body text-[0.86cqw] leading-snug text-white/85">No sabemos si Steve se encontró con Red Skull ni qué ocurrió en Vormir. Tampoco que devolver la gema permita recuperar a Natasha.</p>
        </Panel18>
        <Panel18 className="js-s3 invisible" tone="warm" title="Los guionistas, en 2019" tag="writers">
          <p className="font-body text-[0.86cqw] leading-snug text-white/85">Preguntados por qué ocurre al devolver la Gema del Alma, Markus y McFeely respondieron que era una pregunta «para otro momento» (Fandango, 03/05/2019).</p>
        </Panel18>
      </div>
    </div>
  )
}
