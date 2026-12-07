import { gsap } from 'gsap'
import { useCallback, useEffect, useRef, useState } from 'react'
import { sceneExit } from '../animations/presets'
import { loadChapter, type LoadedChapter } from '../chapters/registry'
import { ChapterIndex, EndCard } from '../components/hud/ChapterIndex'
import { HelpOverlay, Hud, NotesPanel, PauseOverlay } from '../components/hud/Hud'
import { adjacentChapter, findChapterMeta } from '../data/acts'
import { useStore } from '../lib/createStore'
import { SceneView } from '../scenes/SceneView'
import { musicSceneAt, sceneLabel, sceneStepCount } from '../scenes/sceneUtils'
import type { Scene } from '../types/presentation'
import { setAtmosphere } from './atmosphere'
import { audio } from './audio'
import { toggleFullscreen } from './fullscreen'
import { registerNavigator } from './navigation'
import { markCompleted, progress, saveScene } from './progress'
import { setPaused, setVolume, settings, toggleMute, toggleNotes, togglePaused } from './settings'

/* ═══════════════════════════════════════════════════════════════
   PresentationEngine
   Carga un capítulo y gestiona: navegación, pasos de revelación,
   teclado, HUD, overlays, audio por escena y guardado de progreso.
   Se monta con `key={chapterId}`: cada capítulo es una instancia nueva.
   ═══════════════════════════════════════════════════════════════ */

type Overlay = 'none' | 'index' | 'help' | 'end'

interface Props {
  chapterId: string
  /** Escena inicial. Si se omite, se retoma la última guardada. */
  startScene?: number
  onExit: () => void
  onOpenChapter: (id: string, scene?: number) => void
}

const HUD_IDLE_MS = 2800
const NO_SCENES: Scene[] = []

export function PresentationEngine({ chapterId, startScene, onExit, onOpenChapter }: Props) {
  const [loaded, setLoaded] = useState<LoadedChapter | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [sceneIndex, setSceneIndex] = useState(0)
  const [step, setStep] = useState(0)
  const [restartKey, setRestartKey] = useState(0)
  const [overlay, setOverlay] = useState<Overlay>('none')
  const [hudVisible, setHudVisible] = useState(true)
  const { paused, notes } = useStore(settings)

  const rootRef = useRef<HTMLDivElement>(null)
  const sceneRef = useRef<HTMLDivElement>(null)
  const busy = useRef(false)
  const idleTimer = useRef<number | undefined>(undefined)

  const scenes = loaded?.chapter.scenes ?? NO_SCENES
  const scene = scenes[sceneIndex]
  const stepCount = scene ? sceneStepCount(scene) : 1

  /* ─── Carga ─── */
  useEffect(() => {
    let alive = true
    loadChapter(chapterId)
      .then((l) => {
        if (!alive) return
        const total = l.chapter.scenes.length
        const saved = progress.get().chapters[chapterId]
        const resume = saved && !saved.completed ? saved.scene : 0
        setSceneIndex(Math.min(Math.max(startScene ?? resume, 0), total - 1))
        setStep(0)
        setLoaded(l)
      })
      .catch((e: unknown) => alive && setError(e instanceof Error ? e.message : String(e)))
    return () => {
      alive = false
    }
  }, [chapterId, startScene])

  // Al salir del motor, nunca dejar las animaciones congeladas
  useEffect(() => () => setPaused(false), [])

  /* ─── Efectos por escena: atmósfera, guardado, música, sonido de entrada ─── */
  useEffect(() => {
    if (!loaded || !scene) return
    const a = scene.atmosphere
    setAtmosphere({
      mode: a?.mode ?? loaded.act.atmosphere,
      palette: { ...loaded.act.palette, ...a?.palette },
      intensity: a?.intensity ?? 1,
      fog: a?.fog ?? 0.7,
      energy: a?.energy ?? 0,
    })
  }, [loaded, scene, restartKey])

  useEffect(() => {
    if (!loaded || !scene) return
    saveScene(chapterId, sceneIndex, scenes.length)
    // Misma pista que la escena anterior → playMusic no la reinicia.
    const { music, level } = musicSceneAt(loaded.chapter, sceneIndex)
    if (music === null) audio.stopMusic()
    else audio.playMusic(music, level)
    if (scene.enterSfx) audio.sfx(scene.enterSfx)
  }, [loaded, scene, chapterId, sceneIndex, scenes.length])

  /* ─── HUD auto-ocultable ─── */
  const pokeHud = useCallback(() => {
    setHudVisible(true)
    window.clearTimeout(idleTimer.current)
    idleTimer.current = window.setTimeout(() => setHudVisible(false), HUD_IDLE_MS)
  }, [])
  useEffect(() => {
    idleTimer.current = window.setTimeout(() => setHudVisible(false), HUD_IDLE_MS)
    return () => window.clearTimeout(idleTimer.current)
  }, [])

  /* ─── Navegación ─── */
  const goToScene = useCallback(
    (index: number, revealAll = false) => {
      if (!loaded || busy.current || settings.get().paused) return
      if (index < 0 || index >= scenes.length || index === sceneIndex) return
      busy.current = true
      setOverlay('none')
      audio.releaseEffects()
      audio.sfx('whoosh')
      const target = scenes[index]
      const commit = () => {
        setSceneIndex(index)
        setStep(revealAll ? sceneStepCount(target) - 1 : 0)
        busy.current = false
      }
      const el = sceneRef.current
      if (el) sceneExit(el, index > sceneIndex ? 1 : -1).eventCallback('onComplete', commit)
      else commit()
    },
    [loaded, scenes, sceneIndex],
  )

  const finishChapter = useCallback(() => {
    markCompleted(chapterId, scenes.length)
    audio.sfx('impact')
    setOverlay('end')
  }, [chapterId, scenes.length])

  const advance = useCallback(() => {
    if (!loaded || busy.current || settings.get().paused) return
    if (step < stepCount - 1) {
      setStep((s) => s + 1)
      audio.sfx('reveal')
    } else if (sceneIndex < scenes.length - 1) {
      goToScene(sceneIndex + 1)
    } else {
      finishChapter()
    }
  }, [loaded, step, stepCount, sceneIndex, scenes.length, goToScene, finishChapter])

  const previous = useCallback(() => goToScene(sceneIndex - 1, true), [goToScene, sceneIndex])
  const nextScene = useCallback(() => {
    if (sceneIndex >= scenes.length - 1) finishChapter()
    else goToScene(sceneIndex + 1)
  }, [sceneIndex, scenes.length, goToScene, finishChapter])

  const restartScene = useCallback(() => {
    if (settings.get().paused) setPaused(false)
    audio.releaseEffects()
    setStep(0)
    setRestartKey((k) => k + 1)
  }, [])

  const exit = useCallback(() => {
    if (settings.get().paused) setPaused(false)
    audio.releaseEffects()
    audio.sfx('whoosh')
    gsap.to(rootRef.current, { autoAlpha: 0, duration: 0.5, ease: 'power2.in', onComplete: onExit })
  }, [onExit])

  const openChapter = useCallback(
    (id: string | null, sceneNo?: number) => {
      if (!id) return
      if (settings.get().paused) setPaused(false)
      audio.releaseEffects()
      audio.sfx('whoosh')
      gsap.to(rootRef.current, { autoAlpha: 0, duration: 0.45, ease: 'power2.in', onComplete: () => onOpenChapter(id, sceneNo) })
    },
    [onOpenChapter],
  )

  // Acciones de navegación para las escenas (menú final, galería de logros…).
  useEffect(() => registerNavigator({ goToScene, openChapter: (id, n) => openChapter(id, n), exit }), [goToScene, openChapter, exit])

  const replay = useCallback(() => {
    setOverlay('none')
    if (sceneIndex === 0) restartScene()
    else goToScene(0)
  }, [sceneIndex, restartScene, goToScene])

  const nextChapterId = adjacentChapter(chapterId, 1)
  const nextChapterTitle = nextChapterId ? findChapterMeta(nextChapterId)?.meta.title : undefined

  /* ─── Teclado ─── */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return
      if (e.target instanceof HTMLInputElement) return
      pokeHud()
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key
      ;(document.activeElement as HTMLElement | null)?.blur?.()

      // Atajos globales (también en pausa y con overlays)
      switch (key) {
        case 'f':
          void toggleFullscreen()
          return
        case 'p':
          togglePaused()
          return
        case 'm':
          toggleMute()
          return
        case 'n':
          toggleNotes()
          return
        case 'ArrowUp':
        case '+':
        case '=':
          e.preventDefault()
          setVolume(settings.get().volume + 0.1)
          return
        case 'ArrowDown':
        case '-':
          e.preventDefault()
          setVolume(settings.get().volume - 0.1)
          return
      }

      if (overlay === 'end') {
        if (key === 'Enter' && nextChapterId) openChapter(nextChapterId, 0)
        else if (key === 'r') replay()
        else if (key === 'Escape') exit()
        return
      }
      if (overlay === 'help' || overlay === 'index') {
        if (key === 'Escape' || (overlay === 'help' && (key === 'h' || key === '?')) || (overlay === 'index' && key === 'c')) {
          setOverlay('none')
        }
        return
      }

      switch (key) {
        case ' ':
        case 'PageDown':
        case 'Enter':
          e.preventDefault()
          if (!e.repeat) advance()
          break
        case 'ArrowRight':
          e.preventDefault()
          if (e.shiftKey) openChapter(nextChapterId, 0)
          else nextScene()
          break
        case 'ArrowLeft':
        case 'PageUp':
          e.preventDefault()
          if (e.shiftKey) openChapter(adjacentChapter(chapterId, -1), 0)
          else previous()
          break
        case 'Home':
          goToScene(0)
          break
        case 'End':
          goToScene(scenes.length - 1, true)
          break
        case 'r':
          restartScene()
          break
        case 'c':
          setOverlay('index')
          break
        case 'h':
        case '?':
          setOverlay('help')
          break
        case 'Escape':
          exit()
          break
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [overlay, advance, replay, nextScene, previous, goToScene, restartScene, exit, openChapter, nextChapterId, chapterId, scenes.length, pokeHud])

  /* ─── Render ─── */
  if (error) {
    return (
      <div className="absolute inset-0 grid place-items-center text-center">
        <div>
          <p className="font-hud text-[1cqw] uppercase tracking-[0.4em] text-red-400">Error al cargar el capítulo</p>
          <p className="mt-[1cqh] font-body text-[1.2cqw] text-doom-silver/70">{error}</p>
          <button type="button" onClick={onExit} className="mt-[3cqh] font-hud text-[1cqw] uppercase tracking-[0.35em] text-white underline">
            Volver al menú
          </button>
        </div>
      </div>
    )
  }

  if (!loaded || !scene) {
    return (
      <div className="absolute inset-0 grid place-items-center">
        <p className="animate-pulse font-hud text-[0.9cqw] uppercase tracking-[0.6em] text-[var(--act-accent)]">Cargando archivo…</p>
      </div>
    )
  }

  return (
    <div
      ref={rootRef}
      className={`absolute inset-0 ${hudVisible || overlay !== 'none' ? '' : 'cursor-none'}`}
      onPointerMove={pokeHud}
    >
      <SceneView key={`${scene.id}:${restartKey}`} scene={scene} step={step} rootRef={sceneRef} />

      <Hud
        act={loaded.act}
        meta={loaded.meta}
        chapterTitle={loaded.chapter.title}
        scenes={scenes}
        sceneIndex={sceneIndex}
        step={step}
        stepCount={stepCount}
        visible={(hudVisible && scene.chrome !== 'minimal') || paused}
        onSelectScene={(i) => goToScene(i)}
        onPrev={previous}
        onNext={advance}
        onRestart={restartScene}
        onIndex={() => setOverlay('index')}
        onHelp={() => setOverlay('help')}
        onExit={exit}
      />

      {notes && <NotesPanel notes={scene.notes} next={scenes[sceneIndex + 1] ? sceneLabel(scenes[sceneIndex + 1], sceneIndex + 1) : undefined} />}
      {paused && <PauseOverlay />}
      {overlay === 'help' && <HelpOverlay onClose={() => setOverlay('none')} />}
      {overlay === 'index' && (
        <ChapterIndex
          act={loaded.act}
          chapterId={chapterId}
          scenes={scenes}
          sceneIndex={sceneIndex}
          onScene={(i) => goToScene(i)}
          onChapter={(id) => (id === chapterId ? setOverlay('none') : openChapter(id))}
          onClose={() => setOverlay('none')}
        />
      )}
      {overlay === 'end' && (
        <EndCard
          hasNext={Boolean(nextChapterId)}
          nextTitle={nextChapterTitle}
          onNext={() => openChapter(nextChapterId, 0)}
          onReplay={replay}
          onMenu={exit}
        />
      )}
    </div>
  )
}
