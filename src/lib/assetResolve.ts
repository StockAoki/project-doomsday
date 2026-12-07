/* ═══════════════════════════════════════════════════════════════
   Resolución de recursos con alias · lógica pura (sin Vite ni DOM).
   La usan src/lib/asset.ts (app) y scripts/assets-report.ts (Node),
   así que asset(), hasAsset() y el informe deciden exactamente igual.

   Orden de resolución de una ruta pedida por un capítulo:
     1. el archivo existe en la ruta original        → 'original'
     2. existe el archivo compartido de su alias     → 'compartido'
        (con la extensión del catálogo o con otra de la misma familia:
         .jpg ↔ .png ↔ .webp…, .mp3 ↔ .ogg…, .mp4 ↔ .webm)
     3. nada                                         → null (respaldo)

   · Un solo salto: los orígenes nunca están en shared/ y los destinos
     siempre lo están, así que no puede haber ciclos.
   · Solo se devuelven archivos del manifiesto: nunca se pide un archivo
     inexistente (sin 404).
   ═══════════════════════════════════════════════════════════════ */

export const SHARED_ROOT = 'shared/'

const FAMILIES: string[][] = [
  ['jpg', 'jpeg', 'webp', 'png', 'avif'],
  ['mp3', 'ogg', 'm4a', 'aac', 'opus', 'wav'],
  ['mp4', 'webm', 'm4v'],
  ['glb', 'gltf'],
]

export const normalizeAssetPath = (path: string) => path.replace(/^\.?\/+/, '').replace(/^assets\//, '')
export const isExternalAsset = (path: string) => /^(https?:|data:|blob:)/.test(path)

const extOf = (path: string) => /\.([a-z0-9]+)$/i.exec(path)?.[1]?.toLowerCase() ?? ''
const familyOf = (ext: string) => FAMILIES.find((f) => f.includes(ext))

/** Candidatos de un archivo compartido: la extensión del catálogo primero y después las de su familia. */
export function sharedCandidates(file: string): string[] {
  const ext = extOf(file)
  const fam = familyOf(ext)
  if (!fam) return [file]
  const stem = file.slice(0, -ext.length)
  return [file, ...fam.filter((e) => e !== ext).map((e) => stem + e)]
}

export interface AliasSource {
  id: string
  file: string
  serves: string[]
}

export type AliasIssueType =
  | 'id-duplicado'
  | 'archivo-duplicado'
  | 'destino-fuera-de-shared'
  | 'origen-en-shared'
  | 'colision'
  | 'familia-distinta'

export interface AliasIssue {
  type: AliasIssueType
  id: string
  path: string
  detail: string
}

export interface AliasTable {
  /** ruta original → archivo compartido (canónico del catálogo). */
  map: Map<string, string>
  /** archivo compartido (y sus variantes de extensión) → id del catálogo. */
  owner: Map<string, string>
  issues: AliasIssue[]
}

/**
 * Construye la tabla de alias y detecta problemas del catálogo.
 * Ante una colisión gana la primera entrada (orden del catálogo) y se informa.
 */
export function buildAliasTable(entries: readonly AliasSource[]): AliasTable {
  const map = new Map<string, string>()
  const owner = new Map<string, string>()
  const issues: AliasIssue[] = []
  const ids = new Set<string>()
  const by = new Map<string, string>()
  for (const e of entries) {
    if (ids.has(e.id)) issues.push({ type: 'id-duplicado', id: e.id, path: e.file, detail: `El id «${e.id}» se repite.` })
    ids.add(e.id)
    const file = normalizeAssetPath(e.file)
    if (!file.startsWith(SHARED_ROOT)) {
      issues.push({ type: 'destino-fuera-de-shared', id: e.id, path: file, detail: 'El archivo compartido debe estar en shared/.' })
      continue
    }
    const clash = sharedCandidates(file).map((c) => owner.get(c)).find((prev) => prev && prev !== e.id)
    if (clash) issues.push({ type: 'archivo-duplicado', id: e.id, path: file, detail: `Mismo archivo (o misma base con otra extensión) que «${clash}».` })
    for (const cand of sharedCandidates(file)) if (!owner.has(cand)) owner.set(cand, e.id)
    const fam = familyOf(extOf(file))
    for (const raw of e.serves) {
      const src = normalizeAssetPath(raw)
      if (src.startsWith(SHARED_ROOT)) {
        issues.push({ type: 'origen-en-shared', id: e.id, path: src, detail: 'Una ruta original no puede estar en shared/ (evita ciclos).' })
        continue
      }
      if (fam && !fam.includes(extOf(src))) {
        issues.push({ type: 'familia-distinta', id: e.id, path: src, detail: `Alias entre tipos incompatibles (.${extOf(src)} → .${extOf(file)}).` })
        continue
      }
      const prev = by.get(src)
      if (prev) {
        issues.push({ type: 'colision', id: e.id, path: src, detail: `La ruta ya la sirve «${prev}»; se mantiene la primera.` })
        continue
      }
      by.set(src, e.id)
      map.set(src, file)
    }
  }
  return { map, owner, issues }
}

export type ResolvedVia = 'original' | 'compartido'

export interface Resolution {
  /** Archivo que se servirá (relativo a public/assets). */
  path: string
  via: ResolvedVia
}

/** Resolutor con caché sobre la lista real de archivos (manifiesto). */
export function createResolver(files: Iterable<string>, table: Pick<AliasTable, 'map'>) {
  const available = new Set(files)
  const cache = new Map<string, Resolution | null>()
  return function resolve(path: string): Resolution | null {
    const p = normalizeAssetPath(path)
    const hit = cache.get(p)
    if (hit !== undefined) return hit
    let res: Resolution | null = null
    if (available.has(p)) res = { path: p, via: 'original' }
    else {
      const target = table.map.get(p)
      const found = target ? sharedCandidates(target).find((c) => available.has(c)) : undefined
      if (found) res = { path: found, via: 'compartido' }
    }
    cache.set(p, res)
    return res
  }
}
