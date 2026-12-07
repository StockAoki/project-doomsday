import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { readdirSync, rmSync, statSync } from 'node:fs'
import { join, relative, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig, type Plugin } from 'vite'

const ASSETS_DIR = fileURLToPath(new URL('./public/assets', import.meta.url))
const IGNORED = new Set(['.gitkeep', 'README.md'])

/** Lista recursiva de archivos de public/assets (rutas relativas con '/'). */
function scanAssets(dir: string = ASSETS_DIR, base: string = ASSETS_DIR): string[] {
  let out: string[] = []
  for (const name of readdirSync(dir)) {
    if (IGNORED.has(name)) continue
    const full = join(dir, name)
    if (statSync(full).isDirectory()) out = out.concat(scanAssets(full, base))
    else out.push(relative(base, full).split(sep).join('/'))
  }
  return out
}

/**
 * Build SIN RECURSOS (`vite build --mode public`, opcional): no incluye ningún
 * recurso audiovisual de public/assets. El manifiesto sale vacío (la app
 * muestra sus respaldos) y los archivos que Vite copia a dist/assets se borran.
 * El build normal (`npm run build`) incluye todos los recursos: es el que usa
 * deploy.yml para GitHub Pages y `npm run present`. Ver docs/despliegue.md.
 */
const isPublicBuild = (mode: string) => mode === 'public'

/**
 * Módulo virtual `virtual:asset-manifest`: la lista de recursos que existen
 * realmente en public/assets (incluida la biblioteca shared/). La app solo pide
 * archivos presentes (sin 404) y los marcadores provisionales se sustituyen
 * solos al añadir un archivo. Los alias se resuelven en src/lib/asset.ts.
 */
function assetManifest(publicBuild: boolean): Plugin {
  const id = 'virtual:asset-manifest'
  const resolved = '\0' + id
  let outDir = ''
  return {
    name: 'doomsday-asset-manifest',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir)
    },
    resolveId: (source) => (source === id ? resolved : undefined),
    load: (source) => (source === resolved ? `export default ${JSON.stringify(publicBuild ? [] : scanAssets())}` : undefined),
    closeBundle() {
      if (!publicBuild || !outDir) return
      const copied = join(outDir, 'assets')
      let removed = 0
      let entries: string[] = []
      try {
        entries = readdirSync(copied)
      } catch {
        return
      }
      for (const name of entries) {
        if (name === 'README.md') continue
        const full = join(copied, name)
        removed += statSync(full).isDirectory() ? scanAssets(full, full).length : 1
        rmSync(full, { recursive: true, force: true })
      }
      this.info(`build público: ${removed} recursos de public/assets excluidos de dist/`)
    },
    configureServer(server) {
      const refresh = (file: string) => {
        if (!file.startsWith(ASSETS_DIR)) return
        const mod = server.moduleGraph.getModuleById(resolved)
        if (mod) server.moduleGraph.invalidateModule(mod)
        server.ws.send({ type: 'full-reload' })
      }
      server.watcher.add(ASSETS_DIR)
      server.watcher.on('add', refresh)
      server.watcher.on('unlink', refresh)
    },
  }
}

// https://vite.dev/config/
// `base: './'` genera rutas relativas: el build funciona igual en
// https://<usuario>.github.io/project-doomsday/ que en local, sin
// depender del nombre del repositorio.
export default defineConfig(({ mode }) => ({
  base: './',
  plugins: [react(), tailwindcss(), assetManifest(isPublicBuild(mode))],
  build: {
    target: 'es2022',
    // Código compilado aparte de los recursos de public/assets
    assetsDir: 'build',
    chunkSizeWarningLimit: 1200,
  },
}))
