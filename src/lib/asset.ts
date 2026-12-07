import manifest from 'virtual:asset-manifest'
import { ASSET_LIBRARY, type LibraryAsset } from '../data/assetLibrary'
import { buildAliasTable, createResolver, isExternalAsset, normalizeAssetPath, type Resolution } from './assetResolve'

/* ═══════════════════════════════════════════════════════════════
   Recursos de public/assets con biblioteca compartida.
   asset() y hasAsset() usan la MISMA resolución (src/lib/assetResolve.ts):
     1. archivo en la ruta original (anulación de un capítulo)
     2. archivo compartido asociado por alias (src/data/assetLibrary.ts)
     3. nada → el componente muestra su respaldo (sin peticiones 404)
   ═══════════════════════════════════════════════════════════════ */

const TABLE = buildAliasTable(ASSET_LIBRARY)
const resolver = createResolver(manifest, TABLE)

const BY_ID = new Map(ASSET_LIBRARY.map((e) => [e.id, e]))
const BY_SOURCE = new Map<string, LibraryAsset>()
for (const e of ASSET_LIBRARY) for (const s of e.serves) if (!BY_SOURCE.has(normalizeAssetPath(s))) BY_SOURCE.set(normalizeAssetPath(s), e)

if (import.meta.env.DEV && TABLE.issues.length) {
  console.warn(`[assets] ${TABLE.issues.length} alias inválidos en el catálogo (npm run assets:report):`, TABLE.issues)
}

/* Registro de rutas pedidas en desarrollo (verificación con el navegador). */
const requested = new Set<string>()
if (import.meta.env.DEV && typeof window !== 'undefined') {
  ;(window as unknown as { __doomsdayAssets: unknown }).__doomsdayAssets = { requested, resolve: (p: string) => resolver(p), issues: TABLE.issues }
}

/** Resolución completa: archivo real y si llega por la ruta original o por la biblioteca. */
export function resolveAsset(path: string | undefined | null): Resolution | null {
  if (!path || isExternalAsset(path)) return null
  if (import.meta.env.DEV) requested.add(normalizeAssetPath(path))
  return resolver(path)
}

/**
 * URL de un recurso respetando el `base` de Vite (GitHub Pages).
 *   asset('images/acto-1/c01/peggy-carter.jpg') → './assets/shared/characters/peggy-carter.jpg'
 * Si no existe ningún archivo devuelve la ruta original (no se pide: los
 * componentes comprueban antes hasAsset). Las URL absolutas no cambian.
 */
export function asset(path: string): string {
  if (isExternalAsset(path)) return path
  const file = resolveAsset(path)?.path ?? normalizeAssetPath(path)
  return `${import.meta.env.BASE_URL}assets/${file}`
}

/** ¿Hay un archivo para esta ruta (original o compartido)? Permite mostrar respaldos sin 404. */
export function hasAsset(path: string | undefined | null): path is string {
  if (!path) return false
  return isExternalAsset(path) || resolveAsset(path) !== null
}

/** Entrada del catálogo asociada a una ruta original o a un archivo compartido. */
export function assetEntry(path: string | undefined | null): LibraryAsset | undefined {
  if (!path) return undefined
  const p = normalizeAssetPath(path)
  const viaSource = BY_SOURCE.get(p)
  if (viaSource) return viaSource
  const id = TABLE.owner.get(p)
  return id ? BY_ID.get(id) : undefined
}

/**
 * Punto focal (object-position) para recortes. Solo se aplica cuando la imagen
 * llega de la biblioteca compartida: una anulación propia del capítulo ya está
 * encuadrada para su hueco. Retratos: rostro en el tercio superior (50% 25%).
 */
export function assetFocus(path: string | undefined | null): string | undefined {
  const res = resolveAsset(path)
  if (!res || res.via !== 'compartido') return undefined
  const e = assetEntry(path)
  if (!e) return undefined
  return e.focus ?? (e.kind === 'character' ? '50% 25%' : undefined)
}

/** ¿El recurso resuelto es un vídeo? (el alias puede cambiar la extensión). */
export const isVideoAsset = (path: string) => /\.(mp4|webm|m4v)$/i.test(resolveAsset(path)?.path ?? path)
