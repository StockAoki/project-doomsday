import { gsap } from 'gsap'
import { useState } from 'react'
import { audio } from '../../../engine/audio'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { Corners } from '../../../scenes/kit/Kit'
import { Source } from '../tva/TvaKit'
import { CONCEPTS, type Concept } from './threats'

/* ═══════════════════════════════════════════════════════════════
   Archivo de amenazas multiversales (reutilizable en los capítulos
   posteriores: <ThreatArchive /> en cualquier escena).
   Toca un concepto para abrir su ficha; activa "Comparar" y toca
   dos conceptos para verlos lado a lado.
   ═══════════════════════════════════════════════════════════════ */

const ROWS: { k: keyof Concept; label: string }[] = [
  { k: 'definition', label: 'Definición' },
  { k: 'example', label: 'Ejemplo en el MCU' },
  { k: 'people', label: 'Personajes' },
  { k: 'consequences', label: 'Consecuencias' },
  { k: 'differs', label: 'En qué se diferencia' },
]

const text = (c: Concept, k: keyof Concept) => {
  const v = c[k]
  return Array.isArray(v) ? v.join(' · ') : String(v)
}

export function ThreatArchive({ className = '', concepts = CONCEPTS }: { className?: string; concepts?: Concept[] }) {
  const [sel, setSel] = useState<string[]>([concepts[concepts.length - 1].id])
  const [compare, setCompare] = useState(false)
  const pick = (id: string) => {
    audio.sfx('select')
    setSel((s) => (compare ? (s.includes(id) ? s : [...s.slice(-1), id]) : [id]))
    requestAnimationFrame(() => {
      if (!prefersReducedMotion()) gsap.fromTo('.js-arch-card', { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.45, stagger: 0.05 })
    })
  }
  const shown = sel.map((id) => concepts.find((c) => c.id === id)!).filter(Boolean)
  return (
    <div className={`${/\b(absolute|fixed)\b/.test(className) ? '' : 'relative'} grid grid-cols-[22cqw_1fr] gap-[1.6cqw] ${className}`}>
      <div className="flex flex-col gap-[0.6cqh]">
        {concepts.map((c) => {
          const on = sel.includes(c.id)
          return (
            <button key={c.id} type="button" onClick={(e) => (pick(c.id), e.currentTarget.blur())} className="flex items-center gap-[0.8cqw] border-l-[0.3cqw] bg-black/60 px-[0.9cqw] py-[0.9cqh] text-left transition-colors hover:bg-white/5" style={{ borderColor: on ? c.color : 'rgb(255 255 255 / 0.12)', background: on ? `${c.color}1f` : undefined }}>
              <span className="size-[0.8cqw] shrink-0 rounded-full" style={{ background: c.color, boxShadow: `0 0 0.6cqw ${c.color}` }} />
              <span>
                <span className="block font-display text-[1.15cqw] uppercase leading-none text-white">{c.name}</span>
                <span className="block font-mono text-[0.58cqw] uppercase tracking-[0.12em] text-white/50">{c.short}</span>
              </span>
            </button>
          )
        })}
        <button type="button" onClick={(e) => (setCompare((v) => !v), setSel((s) => s.slice(-1)), audio.sfx('select'), e.currentTarget.blur())} className="mt-[0.6cqh] border border-white/30 py-[0.8cqh] font-mono text-[0.7cqw] uppercase tracking-[0.2em] text-white/80 hover:bg-white/10" style={{ borderColor: compare ? '#8E5CFF' : undefined, color: compare ? '#C8B8FF' : undefined }}>
          {compare ? '◆ Comparando: toca otro concepto' : 'Comparar dos conceptos'}
        </button>
      </div>
      <div className={`grid gap-[1.2cqw] ${shown.length > 1 ? 'grid-cols-2' : 'grid-cols-1'}`}>
        {shown.map((c) => (
          <div key={c.id} className="js-arch-card relative border bg-black/75 px-[1.4cqw] py-[1.4cqh]" style={{ borderColor: `${c.color}66` }}>
            <div className="flex items-center justify-between">
              <p className="font-mono text-[0.65cqw] uppercase tracking-[0.25em]" style={{ color: c.color }}>
                {c.chapter}
              </p>
              <Source kind={c.status === 'confirmed' ? 'film' : 'theory'} />
            </div>
            <p className="mt-[0.4cqh] font-display text-[2.2cqw] uppercase leading-none text-white">{c.name}</p>
            <div className="mt-[1.2cqh] space-y-[1cqh]">
              {ROWS.map((r) => (
                <div key={r.k}>
                  <p className="font-mono text-[0.58cqw] uppercase tracking-[0.25em] text-white/45">{r.label}</p>
                  <p className={`mt-[0.2cqh] font-body leading-snug text-white/90 ${shown.length > 1 ? 'text-[0.92cqw]' : 'text-[1.08cqw]'}`}>{text(c, r.k)}</p>
                </div>
              ))}
            </div>
            <Corners size="0.6cqw" className="border-white/25" />
          </div>
        ))}
      </div>
    </div>
  )
}
