import { findChapterMeta } from '../data/acts'
import type { ActDefinition, Chapter, ChapterMeta } from '../types/presentation'

/* ═══════════════════════════════════════════════════════════════
   Registro de capítulos
   Cualquier archivo `src/chapters/**\/<id>.chapter.ts` se detecta
   automáticamente y se carga bajo demanda (code splitting).
   El <id> del nombre de archivo debe coincidir con el id de
   ChapterMeta en src/data/acts.ts (c01 … c20, demo).
   Si un capítulo aún no tiene archivo, se genera una portada
   provisional para que la navegación siga funcionando.
   ═══════════════════════════════════════════════════════════════ */

const modules = import.meta.glob<{ default: Chapter }>('./**/*.chapter.ts')

const loaders = new Map<string, () => Promise<{ default: Chapter }>>()
for (const [path, loader] of Object.entries(modules)) {
  const id = path.split('/').pop()!.replace('.chapter.ts', '')
  loaders.set(id, loader)
}

export function hasChapterContent(id: string): boolean {
  return loaders.has(id)
}

export interface LoadedChapter {
  chapter: Chapter
  act: ActDefinition
  meta: ChapterMeta
  placeholder: boolean
}

export async function loadChapter(id: string): Promise<LoadedChapter> {
  const found = findChapterMeta(id)
  if (!found) throw new Error(`Capítulo desconocido: ${id}`)
  const loader = loaders.get(id)
  if (!loader) {
    return { chapter: placeholderChapter(found.meta, found.act), act: found.act, meta: found.meta, placeholder: true }
  }
  const mod = await loader()
  return { chapter: mod.default, act: found.act, meta: found.meta, placeholder: false }
}

function placeholderChapter(meta: ChapterMeta, act: ActDefinition): Chapter {
  return {
    id: meta.id,
    title: meta.title,
    subtitle: meta.subtitle,
    scenes: [
      {
        id: `${meta.id}-portada`,
        layout: 'title',
        label: 'Portada',
        transition: 'zoom',
        enterSfx: 'reveal',
        notes: `Capítulo sin guion todavía. Crea src/chapters/acto-X/${meta.id}.chapter.ts para reemplazar esta portada.`,
        blocks: [
          { type: 'kicker', text: `Acto ${act.numeral} · ${act.title}` },
          { type: 'title', text: meta.title, size: 'xl', metallic: true, animation: 'mask', delay: 0.2 },
          { type: 'divider', delay: 0.6 },
          { type: 'text', text: 'Este capítulo está en preparación. El guion llegará pronto.', size: 'md', delay: 0.8 },
        ],
      },
    ],
  }
}
