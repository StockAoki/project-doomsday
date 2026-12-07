/** Iconografía HUD de trazo fino (sin dependencias). */
export type IconName =
  | 'play'
  | 'pause'
  | 'restart'
  | 'volume'
  | 'mute'
  | 'fullscreen'
  | 'exit-fullscreen'
  | 'notes'
  | 'index'
  | 'back'
  | 'help'
  | 'next'
  | 'prev'

const PATHS: Record<IconName, string> = {
  play: 'M7 4.5v15l12-7.5z',
  pause: 'M7 4.5v15M17 4.5v15',
  restart: 'M4 12a8 8 0 1 0 2.4-5.7M4 4v4.6h4.6',
  volume: 'M4 9h4l5-4v14l-5-4H4zM16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12',
  mute: 'M4 9h4l5-4v14l-5-4H4zM16 9l5 6M21 9l-5 6',
  fullscreen: 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5',
  'exit-fullscreen': 'M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5',
  notes: 'M5 4h14v16H5zM8 9h8M8 13h8M8 17h5',
  index: 'M4 6h2M9 6h11M4 12h2M9 12h11M4 18h2M9 18h11',
  back: 'M15 5l-7 7 7 7',
  help: 'M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7v.5M12 17.5v.5',
  next: 'M9 5l7 7-7 7',
  prev: 'M15 5l-7 7 7 7',
}

export function Icon({ name, className = '' }: { name: IconName; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="square"
      strokeLinejoin="miter"
      className={className}
      aria-hidden
    >
      <path d={PATHS[name]} />
    </svg>
  )
}
