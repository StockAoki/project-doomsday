import { useState } from 'react'
import { Atmosphere } from './components/fx/Atmosphere'
import { AtmosphereOverlays } from './components/fx/AtmosphereOverlays'
import { AchievementToast } from './components/hud/AchievementToast'
import { WelcomeScreen } from './components/intro/WelcomeScreen'
import { MainMenu } from './components/menu/MainMenu'
import { Stage } from './components/ui/Stage'
import { ACTS, findChapterMeta } from './data/acts'
import { setAtmosphere } from './engine/atmosphere'
import { audio } from './engine/audio'
import { PresentationEngine } from './engine/PresentationEngine'
import { progress } from './engine/progress'

type Screen =
  | { name: 'intro' }
  | { name: 'menu'; act: number }
  | { name: 'chapter'; chapterId: string; scene?: number }

/** Índice del acto de un capítulo (para volver al menú en el acto correcto). */
function actIndexOf(chapterId: string | null): number {
  if (!chapterId) return 0
  const found = findChapterMeta(chapterId)
  return found ? Math.max(0, ACTS.findIndex((a) => a.id === found.act.id)) : 0
}

/** `?saltar` en la URL omite la intro (útil durante el desarrollo). */
function initialScreen(): Screen {
  if (new URLSearchParams(window.location.search).has('saltar')) {
    setAtmosphere({ intensity: 1 })
    return { name: 'menu', act: actIndexOf(progress.get().lastChapterId) }
  }
  return { name: 'intro' }
}

export default function App() {
  const [screen, setScreen] = useState<Screen>(initialScreen)

  const openChapter = (chapterId: string, scene?: number) => setScreen({ name: 'chapter', chapterId, scene })

  return (
    <>
      <Atmosphere />
      <AtmosphereOverlays />
      <Stage>
        {screen.name === 'intro' && (
          <WelcomeScreen onStart={() => setScreen({ name: 'menu', act: actIndexOf(progress.get().lastChapterId) })} />
        )}
        {screen.name === 'menu' && <MainMenu initialAct={screen.act} onOpenChapter={openChapter} />}
        {screen.name === 'chapter' && (
          <PresentationEngine
            key={`${screen.chapterId}:${screen.scene ?? 'resume'}`}
            chapterId={screen.chapterId}
            startScene={screen.scene}
            onOpenChapter={openChapter}
            onExit={() => {
              audio.playMusic('menu')
              setScreen({ name: 'menu', act: actIndexOf(screen.chapterId) })
            }}
          />
        )}
        <AchievementToast />
      </Stage>
    </>
  )
}
