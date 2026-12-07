import { useMemo, useRef, useState } from 'react'
import { audio } from '../../../engine/audio'
import { useStore } from '../../../lib/createStore'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { Face } from '../../acto-3/c12/kit12'
import { useBeats } from '../../acto-3/c12/useBeats'
import { MultiverseReconstruction } from '../../shared/cosmos/MultiverseReconstruction'
import { DoomMask } from '../../shared/doom/DoomFigure'
import { OriginTag } from '../../shared/doom/OriginTag'
import { MultiverseTree } from '../../shared/loki/MultiverseTree'
import { createTreeCtl } from '../../shared/loki/treeModel'
import { BEFORE_AFTER, CAST19, REBUILDERS, SW_COMPARE } from './content19'
import { c19, CAST_DIR19, COSMIC, COSMOS_BG, PAL19, POP_YELLOW, see19, setRecon19, sfx19 } from './data19'
import { Head19, Panel19 } from './kit19'

/* ═══════════════════════════════════════════════════════════════
   Escenas 35–37 del Capítulo 19 · ETAPA 4 — renacimiento.
   Azul, blanco y energía cósmica. MultiverseReconstruction (Fio
   activa las etapas), un nuevo comienzo (antes / después) y la
   comparación interactiva Secret Wars 1984 / 2015.
   ═══════════════════════════════════════════════════════════════ */

/* ───────────── Escena 35 · Reconstruyendo el multiverso ───────────── */

export const RECON_STEPS = 3

export function Reconstruction({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const { reconStage } = useStore(c19)
  const [stage, setStage] = useState(reconStage)
  const tree = useMemo(() => createTreeCtl({ growth: 0.2, zoom: 22, throne: 0, glow: 1 }), [])
  useBeats(root, step, ({ tl, reached, reduced }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL19.rebirth, mode: 'cosmic', intensity: 0.2 })
    if (reached(2)) tl.to(tree, { growth: 1, duration: reduced ? 0.2 : 5, ease: 'power2.out' }, 0)
  })
  const onStage = (n: number) => {
    setStage(n)
    setRecon19(n)
    sfx19('create')
  }
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={COSMOS_BG}>
      <Head19 stage="rebirth" kicker="Escena 35 · Secret Wars #9" title="Reconstruyendo el multiverso" tag="comic" className="js-s0 invisible" />
      <MultiverseReconstruction stage={stage} onStage={onStage} className="js-s0 invisible absolute bottom-[12cqh] left-[4cqw] right-[30cqw] top-[17cqh]" />
      <div className="absolute right-[4cqw] top-[17cqh] flex w-[24cqw] flex-col gap-[0.6cqh]">
        <div className="js-s0 invisible grid grid-cols-3 gap-[0.4cqw]">
          {REBUILDERS.map((r) =>
            r.id === 'ff' ? (
              <div key={r.id} className="grid h-[10cqh] place-items-center border text-center font-hud text-[0.62cqw] font-bold uppercase tracking-[0.08em]" style={{ borderColor: `${r.color}88`, color: r.color, background: 'rgb(0 0 0 / 0.5)' }}>
                Fundación Futuro
              </div>
            ) : (
              <Face key={r.id} p={CAST19[r.id]} dir={CAST_DIR19} className="h-[10cqh] w-full" />
            ),
          )}
        </div>
        <Panel19 stage="rebirth" className="js-s1 invisible" title="Quién hace qué" tag="comic">
          <ul className="flex flex-col gap-[0.35cqh]">
            {REBUILDERS.slice(0, 3).map((r) => (
              <li key={r.id} className="font-body text-[0.74cqw] leading-snug text-white/88">
                <b style={{ color: r.color }}>{r.name}:</b> {r.text}
              </li>
            ))}
          </ul>
          <p className="mt-[0.4cqh] font-body text-[0.72cqw] leading-snug text-white/70">Junto a Sue, Valeria y la Fundación Futuro, restauran el multiverso una realidad tras otra.</p>
        </Panel19>
        <div className="js-s2 invisible relative h-[20cqh] overflow-hidden border border-[#8FC8FF]/30">
          <MultiverseTree ctl={tree} className="absolute inset-0" />
          <p className="absolute inset-x-0 bottom-0 bg-black/70 px-[0.5cqw] py-[0.3cqh] font-body text-[0.64cqw] leading-snug text-white/80">Árbol multiversal (Capítulo 10) como imagen del multiverso que vuelve a crecer. No representa una participación de Loki en esta historia.</p>
        </div>
      </div>
    </div>
  )
}

/* ───────────── Escena 36 · Un nuevo comienzo ───────────── */

export const NEWSTART_STEPS = 3

export function NewBeginning({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [after, setAfter] = useState(false)
  useBeats(root, step, ({ reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL19.rebirth, mode: 'cosmic', intensity: 0.16 })
  })
  const flip = (v: boolean) => {
    setAfter(v)
    see19('s36', v ? 'despues' : 'antes')
    audio.sfx('whoosh')
  }
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={COSMOS_BG}>
      <Head19 stage="rebirth" kicker="Escena 36 · Después de Secret Wars" title="Un nuevo comienzo" tag="comic" className="js-s0 invisible" />
      <div className="js-s0 invisible absolute left-[5cqw] top-[18cqh] flex gap-[0.5cqw]">
        {[false, true].map((v) => (
          <button key={String(v)} type="button" onClick={(e) => (flip(v), e.currentTarget.blur())} className="border px-[1.4cqw] py-[0.7cqh] font-display text-[1.3cqw] uppercase" style={{ borderColor: after === v ? COSMIC : 'rgb(255 255 255 / 0.2)', background: after === v ? 'rgb(143 200 255 / 0.18)' : 'rgb(0 0 0 / 0.5)', color: after === v ? '#fff' : 'rgb(255 255 255 / 0.55)' }}>
            {v ? 'Después de Secret Wars' : 'Antes de Secret Wars'}
          </button>
        ))}
      </div>
      <div className="js-s1 invisible absolute left-[5cqw] right-[5cqw] top-[27cqh] grid grid-cols-4 gap-[0.8cqw]">
        {BEFORE_AFTER.map((r) => (
          <div key={r.k} className="flex min-h-[30cqh] flex-col border bg-black/55 p-[0.9cqw] transition-colors" style={{ borderColor: after ? `${COSMIC}88` : 'rgb(255 80 90 / 0.4)' }}>
            <p className="font-hud text-[0.8cqw] font-bold uppercase tracking-[0.16em]" style={{ color: after ? COSMIC : '#FF8A9A' }}>
              {r.k}
            </p>
            {r.k === 'Victor von Doom' && <DoomMask className="mx-auto my-[1cqh] h-[9cqh] w-[5cqw]" glow={after ? COSMIC : '#2FBF6A'} />}
            <p className="mt-[0.8cqh] font-body text-[0.92cqw] leading-snug text-white/90">{after ? r.after : r.before}</p>
          </div>
        ))}
      </div>
      <Panel19 stage="rebirth" className="js-s2 invisible absolute bottom-[12cqh] left-[5cqw] right-[5cqw]" title="No es un reinicio absoluto" tag={['comic', 'interp']}>
        <p className="font-body text-[0.86cqw] leading-snug text-white/88">El multiverso se restaura y se transforma, pero eso no significa que todas las continuidades desaparecieran para siempre ni que todas las historias de Marvel empezaran de cero.</p>
      </Panel19>
    </div>
  )
}

/* ───────────── Escena 37 · Secret Wars 1984 vs 2015 ───────────── */

export const VERSUS_STEPS = 2

export function Versus8415({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const [focus, setFocus] = useState<'ambas' | '84' | '15'>('ambas')
  const [row, setRow] = useState(SW_COMPARE[0].k)
  useBeats(root, step, ({ reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL19.rebirth, mode: 'cosmic', intensity: 0.12 })
  })
  const cur = SW_COMPARE.find((r) => r.k === row)!
  const pickRow = (k: string) => {
    setRow(k)
    see19('s37', k)
    audio.sfx('select')
  }
  const col = (y: '84' | '15') => (focus === 'ambas' || focus === y ? 1 : 0.25)
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={COSMOS_BG}>
      <Head19 stage="rebirth" kicker="Escena 37 · Comparación" title="Secret Wars 1984 vs. 2015" tag="comic" className="js-s0 invisible" />
      <div className="js-s0 invisible absolute right-[5cqw] top-[7cqh] flex gap-[0.4cqw]">
        {(['84', 'ambas', '15'] as const).map((f) => (
          <button key={f} type="button" onClick={(e) => (setFocus(f), audio.sfx('select'), e.currentTarget.blur())} className="border px-[1cqw] py-[0.5cqh] font-hud text-[0.76cqw] font-bold uppercase tracking-[0.14em] text-white" style={{ borderColor: focus === f ? COSMIC : 'rgb(255 255 255 / 0.2)', background: focus === f ? 'rgb(143 200 255 / 0.18)' : 'rgb(0 0 0 / 0.5)' }}>
            {f === 'ambas' ? 'Ambas' : f === '84' ? '1984' : '2015'}
          </button>
        ))}
      </div>
      <div className="js-s0 invisible absolute bottom-[12cqh] left-[5cqw] top-[18cqh] flex w-[16cqw] flex-col gap-[0.4cqh]">
        {SW_COMPARE.map((r) => (
          <button key={r.k} type="button" onClick={(e) => (pickRow(r.k), e.currentTarget.blur())} className="flex-1 border px-[0.8cqw] text-left font-hud text-[0.82cqw] font-bold uppercase tracking-[0.1em]" style={{ borderColor: row === r.k ? COSMIC : 'rgb(255 255 255 / 0.12)', background: row === r.k ? 'rgb(143 200 255 / 0.16)' : 'rgb(0 0 0 / 0.5)', color: row === r.k ? '#fff' : 'rgb(255 255 255 / 0.6)' }}>
            {r.k}
          </button>
        ))}
      </div>
      <div className="js-s0 invisible absolute bottom-[12cqh] left-[23cqw] right-[5cqw] top-[18cqh] grid grid-cols-2 gap-[1cqw]">
        <div className="flex flex-col border-[0.18cqw] border-[#F4E8C8] p-[1.2cqw] transition-opacity" style={{ opacity: col('84'), background: 'linear-gradient(160deg, rgb(232 49 42 / 0.25), rgb(14 10 18 / 0.9))', boxShadow: '0.35cqw 0.35cqw 0 #E8312A' }}>
          <p className="font-display text-[3cqw] leading-none" style={{ color: POP_YELLOW }}>
            1984
          </p>
          <p className="mt-[0.4cqh] font-mono text-[0.58cqw] uppercase tracking-[0.15em] text-white/60">Marvel Super Heroes Secret Wars #1–12</p>
          <p className="mt-[2cqh] font-hud text-[0.8cqw] font-bold uppercase tracking-[0.16em] text-[#FFD23A]">{cur.k}</p>
          <p className="mt-[0.6cqh] font-body text-[1.1cqw] leading-snug text-white">{cur.y84}</p>
        </div>
        <div className="flex flex-col border border-[#8FC8FF]/50 p-[1.2cqw] transition-opacity" style={{ opacity: col('15'), background: 'linear-gradient(160deg, rgb(143 200 255 / 0.18), rgb(2 4 12 / 0.9))' }}>
          <p className="font-display text-[3cqw] leading-none text-white">2015</p>
          <p className="mt-[0.4cqh] font-mono text-[0.58cqw] uppercase tracking-[0.15em] text-white/60">Secret Wars #1–9 · Hickman y Ribić</p>
          <p className="mt-[2cqh] font-hud text-[0.8cqw] font-bold uppercase tracking-[0.16em]" style={{ color: COSMIC }}>
            {cur.k}
          </p>
          <p className="mt-[0.6cqh] font-body text-[1.1cqw] leading-snug text-white">{cur.y15}</p>
        </div>
      </div>
      <p className="js-s1 invisible absolute bottom-[8.5cqh] left-[23cqw] flex items-center gap-[0.5cqw] font-body text-[0.78cqw] text-white/65">
        <OriginTag kind="comic" short /> Las dos historias son de los cómics. Ninguna es el argumento confirmado de las películas.
      </p>
    </div>
  )
}
