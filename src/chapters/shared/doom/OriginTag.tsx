import { ORIGIN_TAG, type OriginKind } from './originTags'

/** Etiqueta visible de procedencia (MCU, cómics, cine anterior, interpretación, teoría, conceptual). */
export function OriginTag({ kind, className = '', short = false }: { kind: OriginKind; className?: string; short?: boolean }) {
  const t = ORIGIN_TAG[kind]
  return (
    <span className={`inline-flex shrink-0 items-center gap-[0.4cqw] whitespace-nowrap border px-[0.55cqw] py-[0.18cqh] font-mono text-[0.58cqw] font-bold uppercase tracking-[0.2em] ${className}`} style={{ borderColor: t.color, color: t.color, background: `${t.color}14` }}>
      <span className="size-[0.4cqw] rotate-45" style={{ background: t.color }} />
      {short ? t.short : t.label}
    </span>
  )
}
