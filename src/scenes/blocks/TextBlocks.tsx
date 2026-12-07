import type {
  DividerBlock,
  KickerBlock,
  ListBlock,
  QuoteBlock,
  StatBlock,
  TextBlock,
  TitleBlock,
} from '../../types/presentation'

export type Align = 'center' | 'left'

export function Kicker({ block, align }: { block: KickerBlock; align: Align }) {
  return (
    <p className={`flex items-center gap-[1cqw] ${align === 'center' ? 'justify-center' : ''}`}>
      <span className="h-px w-[3cqw] bg-[var(--act-glow)]" />
      <span className="font-hud text-[1cqw] font-semibold uppercase tracking-[0.5em] text-[var(--act-accent)]">
        {block.text}
      </span>
      {align === 'center' && <span className="h-px w-[3cqw] bg-[var(--act-glow)]" />}
    </p>
  )
}

const TITLE_SIZE = { xl: 'text-[8cqw] leading-[0.92]', lg: 'text-[5.2cqw] leading-[0.95]', md: 'text-[3.5cqw] leading-none' }

export function Title({ block }: { block: TitleBlock }) {
  const size = TITLE_SIZE[block.size ?? 'lg']
  const font = block.font === 'regal' ? 'font-regal font-black tracking-[0.04em]' : 'font-display tracking-[0.01em]'
  const finish = block.metallic ? 'js-sheen text-act-metal' : 'text-white'
  return (
    <h2
      className={`${size} ${font} ${finish} uppercase`}
      style={{ filter: 'drop-shadow(0 0.4cqw 1.8cqw rgb(0 0 0 / 0.75))' }}
    >
      {block.text}
    </h2>
  )
}

const TEXT_SIZE = { lg: 'text-[2.1cqw]', md: 'text-[1.65cqw]', sm: 'text-[1.25cqw]' }

export function Text({ block }: { block: TextBlock }) {
  return (
    <p className={`${TEXT_SIZE[block.size ?? 'md']} max-w-[52cqw] font-body font-light leading-snug text-doom-silver/90`}>
      {block.text}
    </p>
  )
}

export function Quote({ block, align }: { block: QuoteBlock; align: Align }) {
  return (
    <figure className={`relative max-w-[62cqw] ${align === 'center' ? 'mx-auto text-center' : ''}`}>
      <span
        aria-hidden
        className="pointer-events-none absolute -top-[5cqw] left-1/2 -translate-x-1/2 font-regal text-[14cqw] leading-none text-[var(--act-glow)] opacity-25"
      >
        “
      </span>
      <blockquote className="relative font-body text-[3.3cqw] font-light italic leading-tight text-white">
        {block.text}
      </blockquote>
      {block.author && (
        <figcaption className="mt-[2.4cqh] font-hud text-[1cqw] font-semibold uppercase tracking-[0.45em] text-[var(--act-accent)]">
          — {block.author}
        </figcaption>
      )}
    </figure>
  )
}

export function List({ block }: { block: ListBlock }) {
  return (
    <ol className="w-[40cqw] text-left">
      {block.items.map((item, i) => (
        <li key={i} className="js-sub flex items-baseline gap-[1.4cqw] border-b border-white/10 py-[1.4cqh]">
          <span className="font-hud text-[1.1cqw] font-bold tracking-[0.2em] text-[var(--act-glow)]">
            {String(i + 1).padStart(2, '0')}
          </span>
          <span className="font-body text-[1.7cqw] font-normal text-doom-silver">{item}</span>
        </li>
      ))}
    </ol>
  )
}

export function Stat({ block }: { block: StatBlock }) {
  return (
    <div className="flex flex-col items-center">
      <span className="js-sheen text-act-metal font-display text-[12cqw] leading-[0.9]">{block.value}</span>
      <span className="mt-[1cqh] font-hud text-[1.2cqw] font-semibold uppercase tracking-[0.6em] text-[var(--act-accent)]">
        {block.label}
      </span>
    </div>
  )
}

export function Divider({ align }: { block: DividerBlock; align: Align }) {
  return (
    <div className={`flex items-center gap-[0.8cqw] ${align === 'center' ? 'justify-center' : ''}`} aria-hidden>
      <span className="h-px w-[9cqw] bg-gradient-to-r from-transparent to-[var(--act-accent)] opacity-60" />
      <span className="size-[0.55cqw] rotate-45 border border-[var(--act-glow)]" />
      <span className="h-px w-[9cqw] bg-gradient-to-l from-transparent to-[var(--act-accent)] opacity-60" />
    </div>
  )
}
