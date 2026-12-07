import type { ReactNode } from 'react'
import { audio } from '../../engine/audio'
import { toggleFullscreen } from '../../engine/fullscreen'
import { setVolume, settings, toggleMute, toggleNotes, togglePaused } from '../../engine/settings'
import { useFullscreen } from '../../hooks/useFullscreen'
import { useStore } from '../../lib/createStore'
import { sceneLabel } from '../../scenes/sceneUtils'
import type { ActDefinition, ChapterMeta, Scene } from '../../types/presentation'
import { Icon, type IconName } from '../ui/Icon'

/* ═══════════════════════════════════════════════════════════════
   HUD del motor: se oculta solo tras unos segundos de inactividad.
   ═══════════════════════════════════════════════════════════════ */

interface HudProps {
  act: ActDefinition
  meta: ChapterMeta
  chapterTitle: string
  scenes: Scene[]
  sceneIndex: number
  step: number
  stepCount: number
  visible: boolean
  onSelectScene: (i: number) => void
  onPrev: () => void
  onNext: () => void
  onRestart: () => void
  onIndex: () => void
  onHelp: () => void
  onExit: () => void
}

const pad = (n: number) => String(n).padStart(2, '0')

function HudButton({ icon, label, onClick, active }: { icon: IconName; label: string; onClick: () => void; active?: boolean }) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      onClick={(e) => {
        onClick()
        audio.sfx('select')
        e.currentTarget.blur()
      }}
      onMouseEnter={() => audio.sfx('hover')}
      className={`grid size-[2.6cqw] place-items-center transition-colors duration-200 hover:text-white ${
        active ? 'text-[var(--act-glow)]' : 'text-doom-silver/70'
      }`}
    >
      <Icon name={icon} className="size-[1.35cqw]" />
    </button>
  )
}

export function Hud(props: HudProps) {
  const { act, meta, chapterTitle, scenes, sceneIndex, step, stepCount, visible } = props
  const { volume, muted, paused, notes } = useStore(settings)
  const fullscreen = useFullscreen()
  const fade = `transition-opacity duration-700 ${visible ? 'opacity-100' : 'pointer-events-none opacity-0'}`

  return (
    <>
      {/* Superior: identificación + controles */}
      <header className={`absolute left-[3cqw] right-[3cqw] top-[3.2cqh] flex items-start justify-between ${fade}`}>
        <button
          type="button"
          onClick={props.onExit}
          className="group flex items-center gap-[1cqw] text-left"
          title="Volver al menú (Esc)"
        >
          <Icon name="back" className="size-[1.2cqw] text-doom-silver/50 transition-transform group-hover:-translate-x-[0.3cqw] group-hover:text-white" />
          <span className="font-display text-[2.2cqw] leading-none text-[var(--act-glow)]">{act.numeral}</span>
          <span className="flex flex-col">
            <span className="font-hud text-[0.8cqw] font-semibold uppercase tracking-[0.4em] text-doom-silver/50">
              {meta.number > 0 ? `Capítulo ${pad(meta.number)}` : 'Prólogo'} · {act.title}
            </span>
            <span className="font-hud text-[1.15cqw] font-bold uppercase tracking-[0.18em] text-doom-silver">{chapterTitle}</span>
          </span>
        </button>

        <nav className="flex items-center gap-[0.2cqw]" aria-label="Controles">
          <VolumeControl volume={volume} muted={muted} />
          <HudButton icon={paused ? 'play' : 'pause'} label={paused ? 'Reanudar (P)' : 'Pausar (P)'} onClick={togglePaused} active={paused} />
          <HudButton icon="restart" label="Reiniciar escena (R)" onClick={props.onRestart} />
          <HudButton icon="notes" label="Notas del presentador (N)" onClick={toggleNotes} active={notes} />
          <HudButton icon="index" label="Menú de capítulos (C)" onClick={props.onIndex} />
          <HudButton icon="help" label="Atajos (H)" onClick={props.onHelp} />
          <HudButton
            icon={fullscreen ? 'exit-fullscreen' : 'fullscreen'}
            label="Pantalla completa (F)"
            onClick={() => void toggleFullscreen()}
            active={fullscreen}
          />
        </nav>
      </header>

      {/* Inferior: progreso */}
      <footer className="absolute bottom-[3.2cqh] left-[3cqw] right-[3cqw]">
        <div className={`mb-[1.3cqh] flex items-end justify-between ${fade}`}>
          <p className="font-hud text-[0.95cqw] font-semibold uppercase tracking-[0.3em] text-doom-silver/70">
            <span className="text-white">{pad(sceneIndex + 1)}</span>
            <span className="text-doom-silver/40"> / {pad(scenes.length)}</span>
            <span className="ml-[1.2cqw] text-doom-silver/55">{sceneLabel(scenes[sceneIndex], sceneIndex)}</span>
          </p>
          <div className="flex items-center gap-[1.2cqw]">
            {stepCount > 1 && (
              <span className="flex gap-[0.35cqw]" aria-label={`Paso ${step + 1} de ${stepCount}`}>
                {Array.from({ length: stepCount }, (_, i) => (
                  <span
                    key={i}
                    className={`size-[0.45cqw] rotate-45 transition-colors duration-300 ${i <= step ? 'bg-[var(--act-glow)]' : 'bg-white/15'}`}
                  />
                ))}
              </span>
            )}
            <span className="flex items-center">
              <HudButton icon="prev" label="Escena anterior (←)" onClick={props.onPrev} />
              <HudButton icon="next" label="Avanzar (Espacio)" onClick={props.onNext} />
            </span>
          </div>
        </div>
        <ProgressSegments count={scenes.length} current={sceneIndex} step={step} stepCount={stepCount} onSelect={props.onSelectScene} dim={!visible} />
      </footer>
    </>
  )
}

function ProgressSegments({
  count,
  current,
  step,
  stepCount,
  onSelect,
  dim,
}: {
  count: number
  current: number
  step: number
  stepCount: number
  onSelect: (i: number) => void
  dim: boolean
}) {
  const within = stepCount > 1 ? (step + 1) / stepCount : 1
  return (
    <div className={`flex gap-[0.3cqw] transition-opacity duration-700 ${dim ? 'opacity-40' : 'opacity-100'}`}>
      {Array.from({ length: count }, (_, i) => {
        const fill = i < current ? 1 : i === current ? within : 0
        return (
          <button
            key={i}
            type="button"
            aria-label={`Ir a la escena ${i + 1}`}
            onClick={(e) => {
              onSelect(i)
              e.currentTarget.blur()
            }}
            className="group relative h-[1.4cqh] flex-1"
          >
            <span className="absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 bg-white/12 transition-colors group-hover:bg-white/30" />
            <span
              className="absolute left-0 top-1/2 h-[2px] -translate-y-1/2 bg-[var(--act-glow)] transition-[width] duration-700 ease-[var(--ease-cine)]"
              style={{ width: `${fill * 100}%`, boxShadow: i === current ? '0 0 0.8cqw var(--act-glow)' : undefined }}
            />
          </button>
        )
      })}
    </div>
  )
}

function VolumeControl({ volume, muted }: { volume: number; muted: boolean }) {
  return (
    <div className="group flex items-center">
      <div className="w-0 overflow-hidden transition-[width] duration-300 group-hover:w-[7cqw] group-focus-within:w-[7cqw]">
        <input
          type="range"
          min={0}
          max={1}
          step={0.05}
          value={muted ? 0 : volume}
          aria-label="Volumen"
          onChange={(e) => setVolume(Number(e.target.value))}
          className="h-[2px] w-[6cqw] cursor-pointer appearance-none bg-white/20 accent-[var(--act-glow)]"
        />
      </div>
      <HudButton icon={muted || volume === 0 ? 'mute' : 'volume'} label="Silenciar (M) · Volumen (↑ ↓)" onClick={toggleMute} active={muted} />
    </div>
  )
}

/* ───────────────────────── Paneles ───────────────────────── */

export function Panel({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`bevel border-l-2 border-[var(--act-glow)] bg-[color-mix(in_oklab,var(--act-base)_88%,transparent)] backdrop-blur-md ${className}`}
    >
      {children}
    </div>
  )
}

export function NotesPanel({ notes, next }: { notes?: string; next?: string }) {
  return (
    <div className="absolute bottom-[11cqh] left-[3cqw] w-[46cqw]">
      <Panel className="max-h-[52cqh] overflow-y-auto px-[1.8cqw] py-[2cqh]">
        <p className="font-hud text-[0.8cqw] font-bold uppercase tracking-[0.45em] text-[var(--act-glow)]">Notas del presentador</p>
        <p className="mt-[1cqh] whitespace-pre-line font-body text-[1.1cqw] leading-snug text-doom-silver/90">{notes ?? 'Sin notas para esta escena.'}</p>
        {next && (
          <p className="mt-[1.4cqh] font-hud text-[0.8cqw] uppercase tracking-[0.3em] text-doom-silver/45">Siguiente → {next}</p>
        )}
      </Panel>
    </div>
  )
}

export function PauseOverlay() {
  return (
    <div className="pointer-events-none absolute inset-0 grid place-items-center bg-black/45">
      <div className="text-center">
        <p className="font-display text-[5cqw] uppercase tracking-[0.3em] text-white/90 [margin-right:-0.3em]">En pausa</p>
        <p className="mt-[1.4cqh] font-hud text-[0.95cqw] uppercase tracking-[0.4em] text-doom-silver/60">Pulsa P para continuar</p>
      </div>
    </div>
  )
}

const SHORTCUTS: [string, string][] = [
  ['Espacio', 'Revelar / avanzar'],
  ['→  ←', 'Escena siguiente / anterior'],
  ['Shift + → ←', 'Capítulo siguiente / anterior'],
  ['F', 'Pantalla completa'],
  ['P', 'Pausar animaciones'],
  ['R', 'Reiniciar escena'],
  ['N', 'Notas del presentador'],
  ['C', 'Menú de capítulos'],
  ['M · ↑ ↓', 'Silenciar · Volumen'],
  ['Esc', 'Cerrar / volver al menú'],
]

export function HelpOverlay({ onClose }: { onClose: () => void }) {
  return (
    <div className="absolute inset-0 grid place-items-center bg-black/60" onClick={onClose}>
      <Panel className="w-[46cqw] px-[3cqw] py-[4cqh]">
        <p className="font-hud text-[0.9cqw] font-bold uppercase tracking-[0.45em] text-[var(--act-glow)]">Controles</p>
        <dl className="mt-[2.4cqh] grid grid-cols-[auto_1fr] gap-x-[2.4cqw] gap-y-[1.3cqh]">
          {SHORTCUTS.map(([k, v]) => (
            <div key={k} className="contents">
              <dt className="font-hud text-[1.1cqw] font-bold uppercase tracking-[0.15em] text-white">{k}</dt>
              <dd className="font-body text-[1.15cqw] font-light text-doom-silver/80">{v}</dd>
            </div>
          ))}
        </dl>
      </Panel>
    </div>
  )
}
