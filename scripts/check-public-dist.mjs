/* npm run assets:check-dist
   Falla si dist/assets contiene algún recurso audiovisual (protección antes
   de publicar). Solo se admite el README. Ver ASSETS.md → «Publicación». */
import { existsSync, readdirSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const dist = fileURLToPath(new URL('../dist', import.meta.url))
const dir = join(dist, 'assets')
if (!existsSync(dist)) {
  console.error('No existe dist/: ejecuta antes npm run build:public.')
  process.exit(1)
}
const found = []
const walk = (d) => {
  for (const name of readdirSync(d)) {
    const full = join(d, name)
    if (statSync(full).isDirectory()) walk(full)
    else if (!(d === dir && name === 'README.md') && name !== '.gitkeep') found.push(relative(dist, full))
  }
}
if (existsSync(dir)) walk(dir)
if (found.length) {
  console.error(`✗ dist/ contiene ${found.length} recursos de public/assets. No publicar este build:`)
  found.slice(0, 40).forEach((f) => console.error(`  ${f}`))
  console.error('Usa npm run build:public.')
  process.exit(1)
}
console.log('✓ dist/ no contiene recursos audiovisuales: se puede publicar.')
