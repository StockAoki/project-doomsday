import { useEffect, useRef, useState } from 'react'
import { audio } from '../../../engine/audio'
import { useStore } from '../../../lib/createStore'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { VideoSlot } from '../../acto-1/c06/kit06'
import { Caveat } from '../../acto-3/c12/kit12'
import { useBeats } from '../../acto-3/c12/useBeats'
import { c14 } from '../../acto-3/c14/data14'
import { FourMark } from '../../acto-3/c14/kit14'
import { MultiverseTree } from '../../shared/loki/MultiverseTree'
import { createTreeCtl } from '../../shared/loki/treeModel'
import { REALITY_ARCHIVE } from '../../shared/multiverse/realityData'
import { RealityMap } from '../../shared/multiverse/RealityArchive'
import { Source, TvaStamp } from '../../shared/tva/TvaKit'
import { c16, CREAM, DOOM, FF, FRANKLIN, markOnce16, MEDIA16, METAL, ORANGE, PAL16, sfx16, SKY, SUE } from './data16'
import { Figure16, Head16, MetalMask, Official, RetroPanel } from './kit16'

/* ═══════════════════════════════════════════════════════════════
   Escenas 27–29 del Capítulo 16: cuatro años después, la primera
   aparición de Doctor Doom (escena de mitad de créditos, sin
   diálogos inventados y con el rostro oculto) y la nave de los
   Cuatro Fantásticos en Tierra-616 (conexión pendiente).
   La figura y la máscara son diseños originales de la presentación.
   ═══════════════════════════════════════════════════════════════ */

/** Habitación familiar del Edificio Baxter (ilustración propia). */
function Nursery({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMax slice" className={className} aria-hidden>
      <rect width="320" height="180" fill="#2a1e14" />
      <rect y="138" width="320" height="42" fill="#3a2818" />
      <rect x="30" y="28" width="70" height="54" rx="6" fill="#0c1a2a" stroke={CREAM} strokeOpacity="0.5" strokeWidth="2" />
      <path d="M65 28 L65 82 M30 55 L100 55" stroke={CREAM} strokeOpacity="0.4" strokeWidth="1.5" />
      {Array.from({ length: 10 }, (_, i) => (
        <circle key={i} cx={36 + ((i * 17) % 60)} cy={34 + ((i * 11) % 44)} r="0.8" fill="#fff" opacity="0.7" />
      ))}
      <rect x="230" y="40" width="60" height="98" fill="#4a3220" stroke="#6a4a30" strokeWidth="1.5" />
      {[60, 84, 108].map((y) => (
        <g key={y}>
          <line x1="230" y1={y} x2="290" y2={y} stroke="#6a4a30" strokeWidth="2" />
          {Array.from({ length: 6 }, (_, i) => (
            <rect key={i} x={234 + i * 9} y={y - 18 + (i % 2) * 3} width="6" height={18 - (i % 2) * 3} fill={['#C8604A', SKY, '#E8C870', '#7A9A5A'][i % 4]} opacity="0.8" />
          ))}
        </g>
      ))}
      <g className="js-lamp">
        <path d="M150 20 L170 20 L178 40 L142 40 Z" fill="#E8C890" />
        <line x1="160" y1="0" x2="160" y2="20" stroke="#8a7a5a" />
        <ellipse cx="160" cy="44" rx="40" ry="10" fill="#FFD27A" opacity="0.2" />
      </g>
      <rect x="100" y="120" width="110" height="18" rx="4" fill="#6a4a30" />
    </svg>
  )
}

/* ───────────── Escena 27 · Cuatro años después ───────────── */

export const LATER16_STEPS = 5

export function FourYearsLater({ step, active }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!active) return
    return audio.playClip(MEDIA16.ambience)
  }, [active])
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    const W = () => root.current?.clientWidth ?? 1600
    if (reached(0)) {
      deferAtmosphere({ palette: PAL16.warm, mode: 'embers', intensity: 0.08 })
      tl.fromTo(q('.js-card'), { autoAlpha: 0, letterSpacing: '0.9em' }, { autoAlpha: 1, letterSpacing: '0.4em', duration: reduced ? 0.3 : 2 }, 0)
    }
    if (reached(1)) tl.to(q('.js-card'), { autoAlpha: 0, duration: 0.8 }, 0).fromTo(q('.js-room'), { autoAlpha: 0 }, { autoAlpha: 1, duration: reduced ? 0.3 : 2 }, 0.4)
    if (reached(2)) tl.to(q('.js-sue'), { x: () => W() * 0.3, autoAlpha: 0, duration: reduced ? 0.3 : 3, ease: 'power1.inOut' }, 0)
    if (reached(3)) {
      deferAtmosphere({ palette: PAL16.doom, mode: 'doom', intensity: 0.05 })
      tl.to(q('.js-dim'), { autoAlpha: 0.75, duration: reduced ? 0.3 : 4 }, 0).to(q('.js-lamp'), { opacity: 0.25, duration: 0.15, repeat: reduced ? 0 : 3, yoyo: true }, 1).to(q('.js-lamp'), { opacity: 0.35, duration: 1 }, 2)
    }
    if (reached(4)) tl.add(() => sfx16('doom'), 0).fromTo(q('.js-shape'), { autoAlpha: 0 }, { autoAlpha: 0.9, duration: reduced ? 0.3 : 3, ease: 'power1.in' }, 0)
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden bg-black">
      <div className="js-room invisible absolute inset-0">
        <Nursery className="absolute inset-0 h-full w-full" />
        <div className="absolute bottom-[22cqh] left-[40cqw] h-[22cqh] w-[8cqw]">
          <Figure16 pose="child" color={FRANKLIN} className="h-full w-full" />
        </div>
        <div className="js-sue absolute bottom-[22cqh] left-[48cqw] h-[34cqh] w-[10cqw]">
          <Figure16 color={SUE} className="h-full w-full" />
          <span className="absolute left-[54%] top-[42%] h-[2cqh] w-[2.2cqw] rounded-[0.2cqw] bg-[#C8604A]" />
        </div>
        <div className="js-shape invisible absolute bottom-[22cqh] left-[28cqw] h-[44cqh] w-[12cqw]">
          <Figure16 pose="cloak" color="#1a2a1e" fill="#030504" className="h-full w-full" />
        </div>
        <div className="js-dim invisible absolute inset-0 bg-[#020403]" />
      </div>
      <p className="js-card invisible absolute inset-x-0 top-[44cqh] text-center font-display text-[3.4cqw] uppercase text-[#F6F1E4]">Cuatro años después</p>
      <div className="js-s1 invisible absolute left-[5cqw] top-[7cqh] w-[40cqw]">
        <p className="font-mono text-[0.62cqw] uppercase tracking-[0.25em] text-[#FFD8A0]">Escena 27 · Escena de mitad de créditos</p>
        <p className="mt-[0.6cqh] font-body text-[1.02cqw] leading-snug text-white/90">Una habitación del Edificio Baxter. Sue lee junto a Franklin, que todavía es un niño pequeño.</p>
        <Source kind="film" className="mt-[0.4cqh]" />
      </div>
      <p className="js-s2 invisible absolute bottom-[12cqh] right-[5cqw] w-[30cqw] font-body text-[1cqw] leading-snug text-white/85">Sue se aleja un momento para buscar otro libro…</p>
      <p className="js-s4 invisible absolute bottom-[12cqh] left-[5cqw] w-[30cqw] font-mono text-[0.75cqw] uppercase tracking-[0.2em] text-[#8ABF9A]">Alguien está junto a Franklin.</p>
    </div>
  )
}

/* ───────────── Escena 28 · La primera aparición de Doctor Doom ───────────── */

export const DOOM16_STEPS = 6

export function DoomAppears({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    const d = reduced ? 0.3 : 2.4
    if (reached(0)) {
      deferAtmosphere({ palette: PAL16.doom, mode: 'doom', intensity: 0.08 })
      tl.fromTo(q('.js-cape'), { autoAlpha: 0 }, { autoAlpha: 1, duration: d }, 0)
    }
    if (reached(1)) tl.fromTo(q('.js-figure'), { autoAlpha: 0 }, { autoAlpha: 1, duration: d }, 0).fromTo(q('.js-child'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.4 }, 0.4)
    if (reached(2)) tl.add(() => sfx16('doom'), 0).fromTo(q('.js-mask'), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: d, ease: 'power2.out' }, 0)
    if (reached(3)) tl.fromTo(q('.js-sue'), { autoAlpha: 0, x: 30 }, { autoAlpha: 1, x: 0, duration: 1.4 }, 0)
    if (reached(4)) {
      deferAtmosphere({ palette: PAL16.doom, mode: 'doom', intensity: 0.3, energy: 0.2 })
      tl.add(() => markOnce16('doomAt'), 0).to(q('.js-stage'), { autoAlpha: 0.25, duration: 1 }, 0).fromTo(q('.js-name'), { autoAlpha: 0, scale: reduced ? 1 : 1.3, letterSpacing: '0.6em' }, { autoAlpha: 1, scale: 1, letterSpacing: '0.18em', duration: reduced ? 0.3 : 2.2, ease: 'power3.out' }, 0.4)
    }
    if (reached(5)) tl.to(q('.js-name'), { autoAlpha: 0.3, duration: 0.6 }, 0)
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden bg-[#010201]">
      <div className="js-stage absolute inset-0">
        <Official src={MEDIA16.doomScene} alt="Escena de mitad de créditos" className="absolute inset-0 h-full w-full object-cover opacity-60">
          <span />
        </Official>
        <div className="js-cape invisible absolute bottom-0 left-[28cqw] h-[86cqh] w-[26cqw]" style={{ background: `radial-gradient(ellipse at 50% 70%, ${DOOM}44, transparent 65%)` }} />
        <div className="js-figure invisible absolute bottom-[6cqh] left-[30cqw] h-[76cqh] w-[22cqw]">
          <Figure16 pose="cloak" color={DOOM} fill="#04120a" className="h-full w-full" style={{ filter: `drop-shadow(0 0 1.2cqw ${DOOM}66)` }} />
        </div>
        <div className="js-mask invisible absolute bottom-[34cqh] left-[46cqw] h-[16cqh] w-[6cqw]">
          <MetalMask className="h-full w-full" style={{ filter: `drop-shadow(0 0 1cqw ${METAL})` }} />
        </div>
        <div className="js-child invisible absolute bottom-[6cqh] left-[56cqw] h-[20cqh] w-[7cqw]">
          <Figure16 pose="child" color={FRANKLIN} className="h-full w-full" />
        </div>
        <div className="js-sue invisible absolute bottom-[6cqh] right-[8cqw] h-[44cqh] w-[12cqw]">
          <Figure16 pose="reach" color={SUE} className="h-full w-full" />
        </div>
      </div>
      <Head16 kicker="Escena 28 · Mitad de créditos" title="La primera aparición" color={DOOM} />
      <div className="absolute right-[4cqw] top-[7cqh] w-[30cqw] space-y-[0.5cqh] text-right">
        <p className="js-s0 invisible font-body text-[0.95cqw] text-white/85">Una capa verde en la penumbra.</p>
        <p className="js-s1 invisible font-body text-[0.95cqw] text-white/85">Una figura frente a Franklin.</p>
        <p className="js-s2 invisible font-body text-[0.95cqw] text-white/85">En sus manos, una máscara metálica.</p>
        <p className="js-s3 invisible font-body text-[0.95cqw] text-white/85">Sue regresa… y lo ve.</p>
        <Source kind="film" className="js-s0 invisible" />
      </div>
      <p className="js-name invisible absolute inset-x-0 top-[40cqh] text-center font-display text-[6cqw] uppercase leading-none text-[#D8E2DC]" style={{ textShadow: `0 0 2.4cqw ${DOOM}, 0 0 0.4cqw #000` }}>
        Doctor Doom
      </p>
      <div className="js-s5 invisible absolute bottom-[12cqh] left-[5cqw] w-[46cqw]">
        <Caveat color={DOOM}>No se ve su rostro y no inventamos diálogos. La escena no muestra que se lleve a Franklin ni que lo controle. Su historia completa llegará en el Acto V.</Caveat>
      </div>
      <p className="absolute bottom-[6cqh] left-[5cqw] font-mono text-[0.5cqw] uppercase tracking-[0.15em] text-white/35">Figura y máscara: diseños originales de la presentación</p>
      <VideoSlot src={MEDIA16.midCredits} label="Ver la escena oficial" />
    </div>
  )
}

/* ───────────── Escena 29 · La nave de los Cuatro Fantásticos ───────────── */

export const SHIP_STEPS = 5

const PAIR = REALITY_ARCHIVE.filter((r) => r.id === '616' || r.id === '828').map((r) => ({ ...r, pos: (r.id === '828' ? [22, 50] : [78, 50]) as [number, number] }))

export function FourShip({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [ctl] = useState(() => createTreeCtl({ growth: 1, zoom: 26, throne: 1 }))
  const { shipAt } = useStore(c14)
  const { linkAt } = useStore(c16)
  useBeats(root, step, ({ tl, q, reached }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL16.cosmic, mode: 'cosmic', intensity: 0.25 })
      tl.fromTo(q('.js-tree'), { autoAlpha: 0 }, { autoAlpha: 0.45, duration: 1.4 }, 0)
    }
    if (reached(2)) tl.fromTo(q('.js-map'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.2 }, 0)
    if (reached(4)) tl.add(() => {
      markOnce16('linkAt')
      audio.sfx('unlock')
    }, 0)
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <MultiverseTree ctl={ctl} className="js-tree invisible absolute inset-0" />
      <Head16 kicker="Escena 29 · Dos acontecimientos separados" title="La nave de los Cuatro Fantásticos" color={FF} />
      <div className="absolute inset-x-[5cqw] top-[22cqh] grid grid-cols-2 gap-[8cqw]">
        <div className="js-s0 invisible">
          <RetroPanel title="Acontecimiento A" code="Tierra-828 · First Steps" color={DOOM}>
            <div className="flex items-center gap-[1cqw]">
              <MetalMask className="h-[9cqh] w-[4cqw] shrink-0" />
              <p className="font-body text-[0.98cqw] leading-snug text-white/90">Doctor Doom aparece junto a Franklin en Tierra-828 (escena de mitad de créditos).</p>
            </div>
            <Source kind="film" className="mt-[0.5cqh]" />
          </RetroPanel>
        </div>
        <div className="js-s1 invisible">
          <RetroPanel title="Acontecimiento B" code="Tierra-616 · Thunderbolts*" color={FF}>
            <div className="flex items-center gap-[1cqw]">
              <FourMark className="size-[8cqh] shrink-0" color={FF} />
              <p className="font-body text-[0.98cqw] leading-snug text-white/90">Los New Avengers detectan una nave extradimensional con el símbolo de los Cuatro Fantásticos.</p>
            </div>
            <p className="mt-[0.5cqh] font-mono text-[0.55cqw] uppercase tracking-[0.15em] text-[#9FC8FF]">Recuperado · Capítulo 14{shipAt ? ' · registrado en esta presentación' : ''}</p>
            <Source kind="film" className="mt-[0.4cqh]" />
          </RetroPanel>
        </div>
      </div>
      <div className="js-map invisible absolute inset-x-[10cqw] top-[48cqh] h-[22cqh]">
        <RealityMap entries={PAIR} className="absolute inset-0" />
        <p className="absolute inset-x-0 top-[58%] text-center font-mono text-[0.62cqw] uppercase tracking-[0.2em] text-[#F2B53A]">Conexión narrativa pendiente</p>
      </div>
      <div className="js-s3 invisible absolute bottom-[11cqh] left-[5cqw] w-[60cqw]">
        <ul className="grid grid-cols-2 gap-x-[1.6cqw] gap-y-[0.4cqh] font-body text-[0.86cqw] leading-snug text-white/80">
          <li>· No afirmamos que las dos escenas ocurran al mismo tiempo.</li>
          <li>· No sabemos cómo ni por qué la nave llega a Tierra-616.</li>
          <li>· No afirmamos que Tierra-828 haya sido destruida.</li>
          <li>· No hay pruebas oficiales de que la familia huya de Doom.</li>
        </ul>
      </div>
      <div className="js-s4 invisible absolute bottom-[11cqh] right-[5cqw]">
        <TvaStamp color={ORANGE} rotate={-4}>
          {linkAt ? 'Conexión pendiente registrada' : 'Registrando…'}
        </TvaStamp>
      </div>
    </div>
  )
}
