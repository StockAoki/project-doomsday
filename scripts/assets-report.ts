/* ═══════════════════════════════════════════════════════════════
   npm run assets:report  [-- --no-write]
   ─────────────────────────────────────────────────────────────
   Cruza el catálogo (src/data/assetLibrary.ts) con los archivos reales
   de public/assets usando el MISMO resolutor que la app
   (src/lib/assetResolve.ts) y:
     · imprime el informe (totales, prioridades, tipos, cobertura,
       alias inválidos, archivos no reconocidos, anulaciones, tamaño);
     · regenera ASSETS.md y ASSET_ACQUISITION.md desde el catálogo.
   Un recurso pendiente NO es un error. Sale con código 1 solo si el
   catálogo tiene alias inválidos (colisiones, destinos fuera de shared/…).
   No toca ASSET_AUDIT.md (registro histórico).
   ═══════════════════════════════════════════════════════════════ */

import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { join, relative, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import { ASSET_LIBRARY, DEFAULT_AUDIO, RESERVED_PATHS, SHARED_DIRS, SYNTH_SFX, type AssetKind, type LibraryAsset } from '../src/data/assetLibrary.ts'
import { buildAliasTable, createResolver, normalizeAssetPath, sharedCandidates } from '../src/lib/assetResolve.ts'

const ROOT = fileURLToPath(new URL('..', import.meta.url))
const ASSETS = join(ROOT, 'public', 'assets')
const WRITE = !process.argv.includes('--no-write')
const IGNORED = new Set(['.gitkeep', 'README.md'])

/* ─────────────── Datos reales ─────────────── */

function scan(dir: string): string[] {
  if (!existsSync(dir)) return []
  let out: string[] = []
  for (const name of readdirSync(dir)) {
    if (IGNORED.has(name)) continue
    const full = join(dir, name)
    if (statSync(full).isDirectory()) out = out.concat(scan(full))
    else out.push(relative(ASSETS, full).split(sep).join('/'))
  }
  return out
}

const files = scan(ASSETS)
const fileSet = new Set(files)
const size = (p: string) => statSync(join(ASSETS, p)).size
const table = buildAliasTable(ASSET_LIBRARY)
const resolve = createResolver(files, table)

const sharedFileOf = (e: LibraryAsset) => sharedCandidates(e.file).find((c) => fileSet.has(c))
const overridesOf = (e: LibraryAsset) => e.serves.map(normalizeAssetPath).filter((s) => fileSet.has(s))

type State = 'incorporado' | 'anulado' | 'pendiente' | 'youtube' | 'condicional' | 'no-disponible'
function stateOf(e: LibraryAsset): State {
  if (sharedFileOf(e)) return 'incorporado'
  if (overridesOf(e).length) return 'anulado'
  if (e.status === 'no-disponible') return 'no-disponible'
  if (e.status === 'condicional') return 'condicional'
  if (e.youtube) return 'youtube'
  return 'pendiente'
}
const STATE_LABEL: Record<State, string> = {
  incorporado: 'Incorporado',
  anulado: 'Solo en ruta original',
  pendiente: 'Pendiente',
  youtube: 'Sin archivo · reproductor oficial de YouTube',
  condicional: 'Condicional (solo si Marvel lo publica)',
  'no-disponible': 'No disponible públicamente',
}

/* ─────────────── Análisis ─────────────── */

const active = ASSET_LIBRARY.filter((e) => e.status !== 'no-disponible')
const states = new Map(ASSET_LIBRARY.map((e) => [e.id, stateOf(e)]))
const count = <T>(xs: T[], f: (x: T) => boolean) => xs.filter(f).length

const known = new Set<string>()
for (const e of ASSET_LIBRARY) {
  sharedCandidates(normalizeAssetPath(e.file)).forEach((c) => known.add(c))
  e.serves.forEach((s) => known.add(normalizeAssetPath(s)))
}
SYNTH_SFX.forEach(([p]) => known.add(p))
RESERVED_PATHS.forEach((r) => known.add(r.path))
Object.values(DEFAULT_AUDIO.music).forEach((p) => known.add(p))
Object.values(DEFAULT_AUDIO.sfx).forEach((p) => known.add(p))

const unknownFiles = files.filter((f) => !known.has(f))
const overrides = ASSET_LIBRARY.flatMap((e) => overridesOf(e).map((p) => ({ e, p, shared: !!sharedFileOf(e) })))
const allServes = ASSET_LIBRARY.flatMap((e) => e.serves.map(normalizeAssetPath))
const servesResolved = allServes.filter((s) => resolve(s))
const totalBytes = files.reduce((n, f) => n + size(f), 0)
const reservedPresent = RESERVED_PATHS.filter((r) => fileSet.has(r.path))

/* Rutas literales del código que el catálogo no conoce (las de plantilla
   `${…}` se verifican en el navegador con window.__doomsdayAssets). */
function srcLiterals(): string[] {
  const out = new Set<string>()
  const walk = (dir: string) => {
    for (const name of readdirSync(dir)) {
      const full = join(dir, name)
      if (statSync(full).isDirectory()) walk(full)
      else if (/\.(ts|tsx)$/.test(name)) {
        for (const m of readFileSync(full, 'utf8').matchAll(/['"`]((?:images|videos|music|sfx|models|shared)\/[^'"`$\s<]+\.[a-z0-9]{2,4})['"`]/g)) out.add(m[1])
      }
    }
  }
  walk(join(ROOT, 'src'))
  return [...out].sort()
}
const codeUnknown = srcLiterals().filter((p) => !known.has(p))

const mb = (b: number) => `${(b / 1048576).toFixed(2)} MB`
const KIND_LABEL: Record<AssetKind, string> = {
  character: 'Retratos',
  location: 'Escenarios',
  still: 'Fotogramas',
  poster: 'Pósteres',
  comic: 'Cómics',
  object: 'Objetos',
  clip: 'Escenas en vídeo',
  trailer: 'Avances',
  music: 'Música',
  sfx: 'Efectos',
}
const KINDS = Object.keys(KIND_LABEL) as AssetKind[]

/* ─────────────── Informe en consola ─────────────── */

const line = (s = '') => console.log(s)
line('══ PROJECT DOOMSDAY · informe de recursos audiovisuales ══')
line(`Recursos únicos del catálogo: ${ASSET_LIBRARY.length} (activos ${active.length} · no disponibles públicamente ${ASSET_LIBRARY.length - active.length})`)
line(`Incorporados (archivo compartido): ${count(ASSET_LIBRARY, (e) => states.get(e.id) === 'incorporado')}`)
line(`Solo en ruta original: ${count(ASSET_LIBRARY, (e) => states.get(e.id) === 'anulado')}`)
line(`Pendientes: ${count(ASSET_LIBRARY, (e) => states.get(e.id) === 'pendiente')} · condicionales ${count(ASSET_LIBRARY, (e) => states.get(e.id) === 'condicional')} · con YouTube verificado (sin archivo) ${count(ASSET_LIBRARY, (e) => states.get(e.id) === 'youtube')}`)
line(`Núcleo prioritario (lotes 1–9 de ASSET_ACQUISITION.md): ${count(ASSET_LIBRARY, (e) => !!e.batch)}`)
line()
line('Por prioridad:  ' + (['alta', 'media', 'baja'] as const).map((p) => `${p} ${count(active, (e) => e.priority === p)}`).join(' · '))
line('Por tipo:       ' + KINDS.map((k) => `${KIND_LABEL[k].toLowerCase()} ${count(ASSET_LIBRARY, (e) => e.kind === k)}`).join(' · '))
line()
line(`Rutas originales cubiertas por alias: ${allServes.length} (con archivo disponible: ${servesResolved.length})`)
line(`Efectos de capítulo que siguen sintetizados: ${SYNTH_SFX.length} · rutas reservadas: ${RESERVED_PATHS.length}`)
line(`Archivos en public/assets: ${files.length} · tamaño total ${mb(totalBytes)}`)
line()
line(`Alias inválidos o conflictivos: ${table.issues.length}`)
table.issues.forEach((i) => line(`  ✗ [${i.type}] ${i.id}: ${i.path} — ${i.detail}`))
line(`Anulaciones mediante rutas originales: ${overrides.length}`)
overrides.forEach((o) => line(`  ↺ ${o.p} (anula ${o.e.file}${o.shared ? ', que también existe' : ''})`))
line(`Archivos no reconocidos: ${unknownFiles.length}`)
unknownFiles.forEach((f) => line(`  ? ${f}`))
line(`Rutas literales del código sin catalogar: ${codeUnknown.length}`)
codeUnknown.forEach((f) => line(`  ? ${f}`))
if (reservedPresent.length) {
  line('Rutas reservadas con archivo (revisar):')
  reservedPresent.forEach((r) => line(`  ! ${r.path} — ${r.note}`))
}

/* ─────────────── ASSETS.md ─────────────── */

const esc = (s: string) => s.replace(/\|/g, '\\|')
const prio = (p: string) => p[0].toUpperCase() + p.slice(1)
const chs = (e: LibraryAsset) => e.chapters.join(', ')
const servesCell = (e: LibraryAsset) => (e.serves.length ? e.serves.map((s) => `\`${s}\``).join('<br>') : '— (ruta directa)')

function chapterNotes(): Map<string, { title: string; body: string }> {
  const path = join(ROOT, 'docs', 'recursos', 'notas-capitulos.md')
  const out = new Map<string, { title: string; body: string }>()
  if (!existsSync(path)) return out
  for (const part of readFileSync(path, 'utf8').split(/^## /m).slice(1)) {
    const [head, ...rest] = part.split('\n')
    const m = /^(c\d\d) · (.*)$/.exec(head.trim())
    if (m) out.set(m[1], { title: m[2], body: rest.join('\n').trim() })
  }
  return out
}

function kindTable(k: AssetKind): string {
  const rows = ASSET_LIBRARY.filter((e) => e.kind === k)
  if (!rows.length) return ''
  const extra = k === 'music' || k === 'sfx' ? 'Reproducción' : 'Proporción'
  let s = `### ${KIND_LABEL[k]} (${rows.length}) · \`${SHARED_DIRS[k]}/\`\n\n`
  s += `| Estado | Recurso | Versión | Archivo compartido | Sustituye a | Prioridad | ${extra} | Resolución | Capítulos | Notas |\n|---|---|---|---|---|---|---|---|---|---|\n`
  for (const e of rows) {
    const version = [e.version, e.actor ? `Actor: ${e.actor}` : ''].filter(Boolean).join(' · ')
    const note = [e.youtube ? `YouTube verificado \`${e.youtube}\`` : '', e.focus ? `Punto focal ${e.focus}` : '', e.note ?? ''].filter(Boolean).join('. ')
    s += `| ${STATE_LABEL[states.get(e.id)!]} | **${esc(e.name)}** | ${esc(version || '—')} | \`${e.file.split('/').pop()}\` | ${servesCell(e)} | ${prio(e.priority)} | ${k === 'music' || k === 'sfx' ? (e.playback ?? '—') : e.ratio} | ${esc(e.resolution)} | ${chs(e)} | ${esc(note || '—')} |\n`
  }
  return s + '\n'
}

function assetsMd(): string {
  const notes = chapterNotes()
  const chapters = [...new Set(ASSET_LIBRARY.flatMap((e) => e.chapters))].filter((c) => /^c\d\d$/.test(c)).sort()
  let s = `# Inventario de recursos audiovisuales · PROJECT DOOMSDAY

> **Archivo generado** por \`npm run assets:report\` desde el catálogo [src/data/assetLibrary.ts](src/data/assetLibrary.ts) y las notas de [docs/recursos/notas-capitulos.md](docs/recursos/notas-capitulos.md). No lo edites a mano: cambia el catálogo o las notas y vuelve a ejecutar el comando. El registro histórico de la auditoría es [ASSET_AUDIT.md](ASSET_AUDIT.md) y la lista de trabajo es [ASSET_ACQUISITION.md](ASSET_ACQUISITION.md).

**Ningún recurso es obligatorio.** Cada capítulo funciona completo sin archivos (SVG, Canvas 2D, Three.js y sonido sintetizado). Basta con copiar un archivo con el **nombre exacto** en su carpeta de \`public/assets/shared/\`: el manifiesto automático lo detecta y aparece en todas las escenas que lo usan, sin tocar código.

## Cómo se resuelve cada recurso

Los capítulos siguen pidiendo sus rutas originales (\`images/acto-…\`, \`music/…\`, \`sfx/…\`, \`videos/…\`). \`asset()\` y \`hasAsset()\` ([src/lib/asset.ts](src/lib/asset.ts)) aplican siempre el mismo orden:

1. **Archivo en la ruta original** → se usa (anulación propia de un capítulo).
2. **Archivo compartido** del alias (\`shared/…\`) → se usa. Admite otra extensión de la misma familia (\`.jpg\`/\`.png\`/\`.webp\`, \`.mp3\`/\`.ogg\`, \`.mp4\`/\`.webm\`).
3. **Nada** → respaldo vectorial, sintetizado o visual existente. Nunca se pide un archivo inexistente (sin 404).

| Cómo se usa | Si falta |
|---|---|
| \`AssetSlot\` (retratos de c01) | Silueta de retrato, sin rutas técnicas (en desarrollo, un punto discreto con la ruta en su \`title\`; \`?recursos\` en la URL la muestra) |
| \`AssetOr\` (retratos, fondos, objetos de casi todos los capítulos) | Versión vectorial (monograma, silueta, dibujo) |
| \`background\` de una escena | Invisible: solo se ve la atmósfera 3D |
| \`VideoSlot\` (escenas oficiales) | Con id de YouTube verificado: botón con el **reproductor oficial** bajo demanda. Sin él: no aparece el botón |
| \`TrailerPlayer\` (c20) | Reproductor oficial de YouTube bajo demanda o marcador |
| Música | Dron sintetizado (las piezas de una vez, silencio). Los silencios narrativos no cambian |
| Efectos | Efecto sintetizado equivalente |

Los recortes usan un **punto focal** (\`object-position\`) cuando la imagen llega de la biblioteca: retratos \`50% 25%\` (rostro en el tercio superior) salvo que el catálogo indique otro.

## Publicación y derechos

- **Decisión del autor (07/12/2026): los recursos de \`public/assets\` se suben a GitHub y se publican en GitHub Pages** con la presentación completa. \`.gitignore\` solo excluye \`recursos-pendientes/\` (originales sin procesar), \`node_modules\`, \`dist\` y archivos sensibles.
- \`.github/workflows/deploy.yml\` publica con \`npm run build\` (incluye todos los recursos). Ver \`docs/despliegue.md\`.
- \`npm run build:public\` (sin recursos) + \`npm run assets:check-dist\` se conservan por si alguna vez hay que publicar una versión sin material audiovisual.
- Límites de GitHub: archivos < 100 MB (aviso a partir de 50 MB), sitio de Pages ≤ 1 GB. Comprimir los vídeos nuevos antes de añadirlos.
- Presentación local: \`npm run present\` (build + vista previa en \`http://localhost:4173\`), o \`npm run dev\`.

## Resumen

| | Total | Alta | Media | Baja | Incorporados | Pendientes |
|---|---|---|---|---|---|---|
`
  for (const k of KINDS) {
    const r = ASSET_LIBRARY.filter((e) => e.kind === k)
    s += `| ${KIND_LABEL[k]} | ${r.length} | ${count(r, (e) => e.priority === 'alta')} | ${count(r, (e) => e.priority === 'media')} | ${count(r, (e) => e.priority === 'baja')} | ${count(r, (e) => states.get(e.id) === 'incorporado')} | ${count(r, (e) => states.get(e.id) === 'pendiente')} |\n`
  }
  const A = ASSET_LIBRARY
  s += `| **Total** | **${A.length}** | **${count(A, (e) => e.priority === 'alta')}** | **${count(A, (e) => e.priority === 'media')}** | **${count(A, (e) => e.priority === 'baja')}** | **${count(A, (e) => states.get(e.id) === 'incorporado')}** | **${count(A, (e) => states.get(e.id) === 'pendiente')}** |\n\n`
  s += `- Rutas originales cubiertas por alias: **${allServes.length}**. Efectos de capítulo que siguen sintetizados: **${SYNTH_SFX.length}**.\n`
  s += `- No disponibles públicamente (no se buscan): ${count(A, (e) => e.status === 'no-disponible')}. Condicionales (solo si Marvel los publica): ${count(A, (e) => e.status === 'condicional')}. Avances con YouTube verificado (no necesitan archivo): ${count(A, (e) => !!e.youtube)}.\n`
  s += `- Núcleo prioritario (ASSET_ACQUISITION.md): **${count(A, (e) => !!e.batch)}** recursos. Archivos en \`public/assets\`: ${files.length} (${mb(totalBytes)}).\n`
  s += `- Alias inválidos: ${table.issues.length}. Anulaciones por ruta original: ${overrides.length}. Archivos no reconocidos: ${unknownFiles.length}.\n\n`

  s += `### Recursos por capítulo\n\n| Capítulo | Recursos | Alta | Media | Baja | Incorporados |\n|---|---|---|---|---|---|\n`
  for (const c of [...chapters, 'global']) {
    const r = A.filter((e) => e.chapters.includes(c))
    s += `| ${c} | ${r.length} | ${count(r, (e) => e.priority === 'alta')} | ${count(r, (e) => e.priority === 'media')} | ${count(r, (e) => e.priority === 'baja')} | ${count(r, (e) => states.get(e.id) === 'incorporado')} |\n`
  }
  s += `\nUn recurso compartido cuenta en cada capítulo que lo usa.\n\n## Catálogo\n\n`
  for (const k of KINDS) s += kindTable(k)

  s += `## Efectos que siguen sintetizados (${SYNTH_SFX.length})\n\nNo tienen archivo compartido: la síntesis encaja (interfaz, ciencia ficción). Un archivo en la ruta original sigue funcionando como anulación.\n\n| Ruta original | Respaldo sintetizado |\n|---|---|\n`
  for (const [p, f] of SYNTH_SFX) s += `| \`${p}\` | \`${f}\` |\n`
  s += `\n## Rutas reservadas (no se buscan)\n\n| Ruta | Motivo | Nota |\n|---|---|---|\n`
  for (const r of RESERVED_PATHS) s += `| \`${r.path}\` | ${r.reason} | ${esc(r.note)} |\n`

  s += `\n## Notas por capítulo\n`
  for (const c of chapters) {
    const n = notes.get(c)
    const ids = A.filter((e) => e.chapters.includes(c))
    s += `\n### ${c}${n ? ` · ${n.title}` : ''}\n\n${n?.body ?? ''}\n\nRecursos (${ids.length}): ${ids.map((e) => `\`${e.id}\``).join(', ')}.\n`
  }
  return s
}

/* ─────────────── ASSET_ACQUISITION.md ─────────────── */

const BATCHES: [number, string, string][] = [
  [1, 'LOTE 01 — Los ocho retratos originales del capítulo 01', 'Eran los únicos marcadores visibles de toda la presentación.'],
  [2, 'LOTE 02 — Personajes de Doomsday', 'Confirmados por material oficial (rosterData.ts de c20), más Steve y Peggy, Thor en Love and Thunder y la foto del anuncio de Robert Downey Jr.'],
  [3, 'LOTE 03 — Variantes y personajes fundamentales del multiverso', 'Variantes que la narración compara (Peter ×3, Johnny ×2, Loki, Xavier, Logan, Strange, Reed…) y piezas clave del multiverso.'],
  [4, 'LOTE 04 — Personajes secundarios relevantes', 'Resto de retratos de prioridad alta y media.'],
  [5, 'LOTE 05 — Escenarios y fotogramas', 'Fotogramas de revelaciones y escenarios principales (16:9).'],
  [6, 'LOTE 06 — Pósteres y cómics', 'Pósteres oficiales y portadas de cómics (solo copias autorizadas).'],
  [7, 'LOTE 07 — Videos y avances', 'Escenas en copia local autorizada. Los avances con YouTube verificado no necesitan archivo (solo para presentar sin conexión). No usar filtraciones.'],
  [8, 'LOTE 08 — Música', 'Diez atmósferas. Solo música con licencia libre o adquirida: nunca bandas sonoras de las películas.'],
  [9, 'LOTE 09 — Efectos de sonido', 'Los seis efectos esenciales (los otros 11 del catálogo y los globales pueden quedarse sintetizados).'],
]

function searchTerms(e: LibraryAsset): string {
  if (e.search) return e.search
  const film = (e.version ?? '').replace(/^MCU · /, '')
  switch (e.kind) {
    case 'character':
      return e.version?.includes('Cómics') ? `«${e.name} Marvel comics art» (arte autorizado)` : `«${[e.actor, e.name.split(' / ')[0]].filter(Boolean).join(' ')} ${film}» · «${e.name.split(' / ')[0]} official still»`
    case 'music':
      return `«${e.name.replace('Atmósfera ', '')} cinematic ${e.playback === 'una vez' ? 'piano strings' : 'orchestral loop'} royalty free»`
    case 'sfx':
      return `«${e.name} sound effect» (licencia CC0 / CC-BY)`
    case 'trailer':
      return e.youtube ? `Canal oficial Marvel Entertainment · YouTube \`${e.youtube}\` (verificado)` : `«${e.name}» en el canal oficial de Marvel Entertainment`
    default:
      return `«${e.name}${film && film !== e.name ? ` ${film}` : ''}» · material oficial o autorizado`
  }
}

function acquisitionMd(): string {
  const core = ASSET_LIBRARY.filter((e) => e.batch)
  const done = count(core, (e) => states.get(e.id) === 'incorporado')
  let s = `# Lista de adquisición · núcleo prioritario

> **Archivo generado** por \`npm run assets:report\` desde [src/data/assetLibrary.ts](src/data/assetLibrary.ts). Las casillas reflejan los archivos que **existen físicamente** en \`public/assets/shared/\`: se marcan solas al volver a ejecutar el comando. Para cambiar la lista, edita el campo \`batch\` del catálogo.

Solo el núcleo que de verdad vamos a conseguir: **${core.length} recursos** (${done} incorporados). El resto del catálogo es opcional y ya tiene respaldo. No hay enlaces de descarga: los términos de búsqueda son orientativos y cada imagen debe ser material oficial o con permiso. Los **actores son una referencia para buscar**: hay que verificarlos.

Preparación: retratos 3:4 con el rostro en el tercio superior y centrado (JPG calidad ~80 o WebP); fondos y fotogramas 1920×1080; MP4 H.264 ≤1080p recortado a la escena; música MP3 192–256 kbps. Al terminar cada lote: \`npm run assets:report\`, revisar las escenas afectadas y comprobar que nada se subirá a GitHub (\`git status\`).
`
  for (const [b, title, intro] of BATCHES) {
    const rows = ASSET_LIBRARY.filter((e) => e.batch === b)
    s += `\n## ${title} (${rows.length})\n\n${intro}\n\n`
    for (const e of rows) {
      const st = states.get(e.id)!
      const name = e.file.split('/').pop()
      const dest = `public/assets/${e.file.slice(0, e.file.lastIndexOf('/') + 1)}`
      s += `- [${st === 'incorporado' ? 'x' : ' '}] **${e.name}**${e.version ? ` · ${e.version}` : ''}${e.actor ? ` · _${e.actor}_` : ''}\n`
      s += `  - Archivo: \`${name}\` → \`${dest}\` · ${e.resolution}${e.ratio !== 'audio' ? ` (${e.ratio})` : ''}\n`
      s += `  - Capítulos: ${chs(e)} · Prioridad: ${prio(e.priority)} · Estado: **${STATE_LABEL[st]}**\n`
      s += `  - Buscar: ${searchTerms(e)}\n`
    }
  }
  return s
}

if (WRITE) {
  writeFileSync(join(ROOT, 'ASSETS.md'), assetsMd())
  writeFileSync(join(ROOT, 'ASSET_ACQUISITION.md'), acquisitionMd())
  line()
  line('ASSETS.md y ASSET_ACQUISITION.md regenerados desde el catálogo.')
}

if (table.issues.length) process.exitCode = 1
