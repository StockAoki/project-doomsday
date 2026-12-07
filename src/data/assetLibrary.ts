/* ═══════════════════════════════════════════════════════════════
   Biblioteca audiovisual compartida · CATÁLOGO (fuente única)
   ─────────────────────────────────────────────────────────────
   Una entrada por ARCHIVO de public/assets/shared/. Cada entrada
   declara las rutas originales de los capítulos a las que sirve
   (`serves`): asset() / hasAsset() resuelven así (src/lib/asset.ts):

     1. archivo en la ruta original   → anulación propia del capítulo
     2. archivo compartido del alias  → shared/<tipo>/<archivo>
     3. nada                          → respaldo vectorial / sintetizado

   · El alias puede cambiar de extensión (.jpg → .png, .webp…).
   · ASSETS.md y ASSET_ACQUISITION.md se GENERAN desde aquí:
     `npm run assets:report`. No editarlos a mano.
   · Este archivo no importa nada: lo leen la app, el informe
     (Node) y la configuración. Solo datos.
   ═══════════════════════════════════════════════════════════════ */

export type AssetKind = 'character' | 'location' | 'still' | 'poster' | 'comic' | 'object' | 'music' | 'sfx' | 'clip' | 'trailer'
export type AssetPriority = 'alta' | 'media' | 'baja'
/** activo · condicional (solo si Marvel lo publica) · no-disponible (exclusivo de un evento o de cines: no se busca). */
export type AssetStatus = 'activo' | 'condicional' | 'no-disponible'

export interface LibraryAsset {
  /** Identificador único (= nombre del archivo sin extensión). */
  id: string
  /** Nombre descriptivo. */
  name: string
  kind: AssetKind
  /** Ruta compartida, relativa a public/assets. */
  file: string
  /** Versión narrativa (universo, etapa, película). */
  version?: string
  /** Actor de referencia para buscar la imagen (verificar siempre). */
  actor?: string
  /** Rutas originales a las que sustituye (relativas a public/assets). */
  serves: string[]
  priority: AssetPriority
  /** Proporción recomendada (3:4, 16:9, 2:3…) o «audio». */
  ratio: string
  /** Resolución o formato recomendado. */
  resolution: string
  /** Capítulos que lo muestran (incluye reutilizaciones). */
  chapters: string[]
  /** Punto focal (CSS object-position) para recortes; por defecto 50% 25% en retratos y centrado en el resto. */
  focus?: string
  /** Id de YouTube VERIFICADO (oEmbed, canal oficial) para el reproductor oficial bajo demanda. */
  youtube?: string
  /** Música / efectos: cómo suena (lo decide cada escena; aquí solo se documenta). */
  playback?: 'bucle' | 'una vez' | 'bucle y una vez'
  status?: AssetStatus
  /** Lote de ASSET_ACQUISITION.md (1–9). Sin lote = opcional. */
  batch?: number
  /** Uso narrativo e instrucciones especiales. */
  note?: string
  /** Términos de búsqueda sugeridos (si no se indican se derivan de nombre, actor y versión). */
  search?: string
}

/** Carpetas de la biblioteca compartida por tipo. */
export const SHARED_DIRS: Record<AssetKind, string> = {
  character: 'shared/characters',
  location: 'shared/locations',
  still: 'shared/stills',
  poster: 'shared/posters',
  comic: 'shared/comics',
  object: 'shared/objects',
  music: 'shared/music',
  sfx: 'shared/sfx',
  clip: 'shared/videos/clips',
  trailer: 'shared/videos/trailers',
}

type Opt = Partial<Omit<LibraryAsset, 'id' | 'name' | 'kind' | 'file' | 'serves' | 'priority' | 'chapters'>> & { ext?: string }

const make = (kind: AssetKind, ext: string, ratio: string, resolution: (p: AssetPriority) => string) =>
  (id: string, name: string, priority: AssetPriority, chapters: string[], serves: string[], opt: Opt = {}): LibraryAsset => {
    const { ext: e = ext, ...rest } = opt
    return { id, name, kind, file: `${SHARED_DIRS[kind]}/${id}.${e}`, serves, priority, ratio, resolution: resolution(priority), chapters, ...rest }
  }

const portraitRes = (p: AssetPriority) => (p === 'alta' ? '1200×1600' : '900×1200')
const character = make('character', 'jpg', '3:4', portraitRes)
/** Retrato: id, nombre, versión, actor, prioridad, capítulos, rutas originales. */
const ch = (id: string, name: string, version: string, actor: string | null, priority: AssetPriority, chapters: string[], serves: string[], opt: Opt = {}) =>
  character(id, name, priority, chapters, serves, { version, ...(actor ? { actor } : {}), ...opt })
const location = make('location', 'jpg', '16:9', () => '1920×1080')
const still = make('still', 'jpg', '16:9', () => '1920×1080')
const poster = make('poster', 'jpg', '2:3', () => '1000×1500')
const comic = make('comic', 'jpg', '3:4', () => '1200×1600 (portada completa)')
const object = make('object', 'png', '1:1', () => 'PNG transparente')
const clip = make('clip', 'mp4', '16:9', () => 'MP4 H.264 ≤1080p, recortado a la escena')
const trailer = make('trailer', 'mp4', '16:9', () => 'MP4 H.264 ≤1080p (solo para presentar sin conexión)')
const music = make('music', 'mp3', 'audio', () => 'MP3 192–256 kbps, licencia libre o adquirida')
const sfx = make('sfx', 'mp3', 'audio', () => 'MP3 o OGG corto, normalizado')

const A1 = 'images/acto-1'
const A2 = 'images/acto-2'
const A3 = 'images/acto-3'
const A4 = 'images/acto-4'
const A5 = 'images/acto-5'

/* ─────────────── Retratos (shared/characters, 3:4) ───────────────
   Sufijo --<versión> obligatorio cuando hay variantes (universo, actor,
   etapa o cómics). Rostro en el tercio superior y centrado. */
const CHARACTERS: LibraryAsset[] = [
  ch('agatha-harkness', 'Agatha Harkness', 'MCU · WandaVision', 'Kathryn Hahn', 'baja', ['c07'], ['images/acto-2/c07/cast/agatha.jpg']),
  ch('alexei-shostakov', 'Alexei Shostakov / Red Guardian', 'MCU · Tierra-616', 'David Harbour', 'alta', ['c07', 'c13', 'c14', 'c20'], ['images/acto-2/c07/cast/alexei.jpg', 'images/acto-3/c13/cast/red-guardian.jpg', 'images/acto-3/c14/cast/red-guardian.jpg'], { batch: 2 }),
  ch('alioth', 'Alioth', 'MCU · Loki (el Vacío)', null, 'baja', ['c08', 'c10'], ['images/acto-2/c10/cast/alioth.jpg']),
  ch('america-chavez', 'America Chavez', 'MCU · Multiverse of Madness', 'Xochitl Gomez', 'media', ['c09'], ['images/acto-2/c09/cast/america.jpg'], { batch: 3 }),
  ch('aneka', 'Aneka', 'MCU · Wakanda Forever', 'Michaela Coel', 'baja', ['c13'], ['images/acto-3/c13/cast/aneka.jpg']),
  ch('aquel-que-permanece', 'Aquel que Permanece', 'MCU · Loki (Ciudadela)', 'Jonathan Majors', 'media', ['c08', 'c10', 'c12'], ['images/acto-2/c08/cast/he-who-remains.jpg', 'images/acto-2/c10/cast/he-who-remains.jpg', 'images/acto-3/c12/cast/aquel-que-permanece.jpg'], { batch: 3 }),
  ch('attuma', 'Attuma', 'MCU · Talokan', 'Alex Livinalli', 'alta', ['c13', 'c20'], ['images/acto-3/c13/cast/attuma.jpg'], { batch: 2 }),
  ch('ayo', 'Ayo', 'MCU · Wakanda Forever', 'Florence Kasumba', 'baja', ['c13'], ['images/acto-3/c13/cast/ayo.jpg']),
  ch('beast--comics', 'Bestia', 'Cómics · Secret Wars (arte autorizado)', null, 'baja', ['c19'], ['images/acto-5/c19/cast/beast.jpg']),
  ch('ben-grimm--828', 'Ben Grimm / La Cosa', 'Tierra-828 (First Steps)', 'Ebon Moss-Bachrach', 'alta', ['c16', 'c20'], ['images/acto-4/c16/cast/ben-grimm.jpg'], { batch: 2 }),
  ch('betty-ross', 'Betty Ross', 'MCU · Brave New World', 'Liv Tyler', 'baja', ['c12'], ['images/acto-3/c12/cast/betty-ross.jpg']),
  ch('billy-maximoff', 'Billy (hijo de Wanda)', 'MCU · WandaVision', null, 'baja', ['c07'], ['images/acto-2/c07/cast/billy.jpg']),
  ch('billy-tommy--838', 'Billy y Tommy de Tierra-838', 'Tierra-838', null, 'baja', ['c09'], ['images/acto-2/c09/cast/boys-838.jpg']),
  ch('black-bolt--838', 'Black Bolt', 'Tierra-838 (Illuminati)', 'Anson Mount', 'baja', ['c09'], ['images/acto-2/c09/cast/black-bolt.jpg']),
  ch('black-bolt--comics', 'Black Bolt', 'Cómics · Secret Wars (arte autorizado)', null, 'baja', ['c19'], ['images/acto-5/c19/cast/black-bolt.jpg']),
  ch('black-panther--comics', 'Black Panther', 'Cómics · Secret Wars (arte autorizado)', null, 'baja', ['c19'], ['images/acto-5/c19/cast/black-panther.jpg']),
  ch('black-swan--comics', 'Black Swan', 'Cómics · Secret Wars (arte autorizado)', null, 'baja', ['c19'], ['images/acto-5/c19/cast/black-swan.jpg']),
  ch('blade', 'Blade', 'El Vacío (Deadpool & Wolverine)', 'Wesley Snipes', 'baja', ['c11'], ['images/acto-2/c11/cast/blade.jpg']),
  ch('bob-reynolds', 'Bob Reynolds / Sentry', 'MCU · Thunderbolts*', 'Lewis Pullman', 'alta', ['c14', 'c20'], ['images/acto-3/c14/cast/bob.jpg'], { batch: 2 }),
  ch('bolivar-trask', 'Bolivar Trask', 'Days of Future Past', 'Peter Dinklage', 'baja', ['c15'], ['images/acto-4/c15/cast/bolivar-trask.jpg']),
  ch('bruce-banner', 'Bruce Banner (Profesor Hulk)', 'MCU · después de Endgame', 'Mark Ruffalo', 'alta', ['c07', 'c12', 'c18', 'c20'], ['images/acto-2/c07/cast/bruce.jpg', 'images/acto-3/c12/cast/bruce-banner.jpg'], { batch: 2 }),
  ch('bucky-barnes', 'Bucky Barnes', 'MCU · actual (Nuevos Avengers)', 'Sebastian Stan', 'alta', ['c04', 'c05', 'c06', 'c07', 'c12', 'c13', 'c14', 'c18', 'c20'], ['images/acto-1/c04/heroes/bucky.jpg', 'images/acto-1/c04/tablero-bucky.jpg', 'images/acto-1/c05/cast/bucky.jpg', 'images/acto-2/c07/cast/bucky.jpg', 'images/acto-3/c13/cast/bucky.jpg', 'images/acto-3/c14/cast/bucky.jpg', 'images/acto-3/c12/cast/bucky-barnes.jpg'], { batch: 2 }),
  ch('bucky-barnes--1943', 'Bucky Barnes', 'MCU · 1943 (se muestra en sepia)', 'Sebastian Stan', 'media', ['c04'], ['images/acto-1/c04/bucky-1943.jpg'], { batch: 3 }),
  ch('bucky-barnes--soldado-invierno', 'El Soldado del Invierno', 'MCU · máscara y brazo metálico', 'Sebastian Stan', 'media', ['c04'], ['images/acto-1/c04/soldado-invierno.jpg'], { batch: 3 }),
  ch('cable', 'Cable', 'Tierra-10005', 'Josh Brolin', 'baja', ['c11'], ['images/acto-2/c11/cast/cable.jpg']),
  ch('captain-carter--838', 'Capitana Carter', 'Tierra-838 (Illuminati)', 'Hayley Atwell', 'media', ['c09'], ['images/acto-2/c09/cast/captain-carter.jpg'], { batch: 3 }),
  ch('carol-danvers', 'Carol Danvers / Capitana Marvel', 'MCU · Tierra-616', 'Brie Larson', 'alta', ['c05', 'c06', 'c12', 'c15'], ['images/acto-1/c05/cast/carol.jpg', 'images/acto-3/c12/cast/carol-danvers.jpg', 'images/acto-4/c15/cast/carol-danvers.jpg'], { batch: 4 }),
  ch('casey', 'Casey', 'MCU · TVA', 'Eugene Cordero', 'alta', ['c08', 'c10', 'c18', 'c20'], ['images/acto-2/c08/cast/casey.jpg', 'images/acto-2/c10/cast/casey.jpg'], { batch: 2 }),
  ch('cassandra-nova', 'Cassandra Nova', 'El Vacío (Deadpool & Wolverine)', 'Emma Corrin', 'media', ['c11'], ['images/acto-2/c11/cast/cassandra-nova.jpg'], { batch: 4 }),
  ch('cassie-lang', 'Cassie Lang', 'MCU · Quantumania', 'Kathryn Newton', 'alta', ['c12', 'c20'], ['images/acto-3/c12/cast/cassie-lang.jpg'], { batch: 2 }),
  ch('charles-xavier--838', 'Charles Xavier', 'Tierra-838 (Illuminati)', 'Patrick Stewart', 'media', ['c09'], ['images/acto-2/c09/cast/charles-xavier.jpg'], { batch: 3 }),
  ch('charles-xavier--logan', 'Charles Xavier (2029)', 'Logan (2017)', 'Patrick Stewart', 'baja', ['c11'], ['images/acto-2/c11/cast/charles-xavier.jpg']),
  ch('charles-xavier--x-men', 'Charles Xavier / Profesor X', 'Películas de X-Men (Fox)', 'Patrick Stewart', 'alta', ['c15', 'c20'], ['images/acto-4/c15/cast/charles-xavier.jpg'], { batch: 2 }),
  ch('christine-palmer', 'Christine Palmer', 'MCU · Multiverse of Madness', 'Rachel McAdams', 'baja', ['c09'], ['images/acto-2/c09/cast/christine.jpg']),
  ch('clea', 'Clea', 'MCU · Multiverse of Madness (poscréditos)', 'Charlize Theron', 'media', ['c09'], ['images/acto-2/c09/cast/clea.jpg'], { batch: 4 }),
  ch('clint-barton', 'Clint Barton / Hawkeye', 'MCU · Tierra-616', 'Jeremy Renner', 'alta', ['c01', 'c02', 'c04', 'c05', 'c06', 'c07', 'c12'], ['images/acto-1/c02/cast/hawkeye.jpg', 'images/acto-1/c01/expediente-hawkeye.jpg', 'images/acto-1/c04/heroes/hawkeye.jpg', 'images/acto-1/c05/cast/hawkeye.jpg', 'images/acto-2/c07/cast/clint.jpg', 'images/acto-3/c12/cast/clint-barton.jpg'], { batch: 1 }),
  ch('colossus', 'Colossus', 'Trilogía de X-Men (Fox)', 'Daniel Cudmore', 'baja', ['c15'], ['images/acto-4/c15/cast/colossus.jpg']),
  ch('corvus-glaive--comics', 'Corvus Glaive', 'Cómics · Secret Wars (arte autorizado)', null, 'baja', ['c19'], ['images/acto-5/c19/cast/corvus-glaive.jpg']),
  ch('cyclops--comics', 'Cíclope', 'Cómics · Secret Wars (arte autorizado)', null, 'baja', ['c19'], ['images/acto-5/c19/cast/cyclops.jpg']),
  ch('cynthia-von-doom--comics', 'Cynthia von Doom', 'Cómics (ilustración autorizada)', null, 'baja', ['c17'], ['images/acto-5/c17/cast/cynthia.jpg']),
  ch('dar-benn', 'Dar-Benn', 'MCU · The Marvels', 'Zawe Ashton', 'baja', ['c15'], ['images/acto-4/c15/cast/dar-benn.jpg']),
  ch('dientes-de-sable', 'Dientes de Sable', 'El Vacío (Deadpool & Wolverine)', 'Tyler Mane', 'baja', ['c11'], ['images/acto-2/c11/cast/dientes-de-sable.jpg']),
  ch('doctor-doom--comics', 'Doctor Doom', 'Cómics · Secret Wars (arte autorizado)', null, 'media', ['c19'], ['images/acto-5/c19/cast/doctor-doom.jpg'], { batch: 3 }),
  ch('doctor-doom--kebbell-2015', 'Doctor Doom', 'Fantastic Four (2015)', 'Toby Kebbell', 'baja', ['c17'], ['images/acto-5/c17/cine/kebbell-2015.jpg']),
  ch('doctor-doom--mcmahon-2005', 'Doctor Doom', 'Fantastic Four (2005)', 'Julian McMahon', 'baja', ['c17'], ['images/acto-5/c17/cine/mcmahon-2005.jpg']),
  ch('doctor-doom--mcmahon-2007', 'Doctor Doom', 'Rise of the Silver Surfer (2007)', 'Julian McMahon', 'baja', ['c17'], ['images/acto-5/c17/cine/mcmahon-2007.jpg']),
  ch('doctor-doom--mcu', 'Victor von Doom / Doctor Doom', 'Personaje · MCU (First Steps → Doomsday, material oficial con máscara)', 'Robert Downey Jr.', 'alta', ['c16', 'c20'], ['images/acto-4/c16/cast/doctor-doom.jpg'], { batch: 2 }),
  ch('doctor-octopus', 'Doctor Octopus', 'Universo de Maguire (No Way Home)', 'Alfred Molina', 'baja', ['c09'], ['images/acto-2/c09/cast/doctor-octopus.jpg']),
  ch('doctor-strange', 'Stephen Strange / Doctor Strange', 'MCU · Tierra-616', 'Benedict Cumberbatch', 'alta', ['c05', 'c06', 'c09', 'c12', 'c20'], ['images/acto-1/c05/cast/strange.jpg', 'images/acto-2/c09/cast/strange.jpg', 'images/acto-3/c12/cast/doctor-strange.jpg'], { batch: 4 }),
  ch('doctor-strange--838', 'Strange de Tierra-838', 'Tierra-838', 'Benedict Cumberbatch', 'baja', ['c09'], ['images/acto-2/c09/cast/strange-838.jpg']),
  ch('doctor-strange--comics', 'Doctor Strange', 'Cómics · Secret Wars (arte autorizado)', null, 'baja', ['c19'], ['images/acto-5/c19/cast/doctor-strange.jpg']),
  ch('doctor-strange--defensor', 'Strange defensor', 'Variante (Multiverse of Madness)', 'Benedict Cumberbatch', 'baja', ['c09'], ['images/acto-2/c09/cast/defender-strange.jpg']),
  ch('doctor-strange--siniestro', 'Strange siniestro', 'Variante (Multiverse of Madness)', 'Benedict Cumberbatch', 'media', ['c09'], ['images/acto-2/c09/cast/sinister-strange.jpg'], { batch: 3 }),
  ch('domino', 'Domino', 'Tierra-10005', 'Zazie Beetz', 'baja', ['c11'], ['images/acto-2/c11/cast/domino.jpg']),
  ch('dox', 'General Dox', 'MCU · TVA', 'Kate Dickie', 'baja', ['c10'], ['images/acto-2/c10/cast/dox.jpg']),
  ch('drax', 'Drax', 'MCU · Guardianes', 'Dave Bautista', 'media', ['c03', 'c05', 'c06'], ['images/acto-1/c03/guardianes-drax.jpg', 'images/acto-1/c05/cast/drax.jpg'], { batch: 4 }),
  ch('dreykov', 'Dreykov', 'MCU · Black Widow', 'Ray Winstone', 'baja', ['c07'], ['images/acto-2/c07/cast/dreykov.jpg']),
  ch('electro', 'Electro', 'Universo de Garfield (No Way Home)', 'Jamie Foxx', 'baja', ['c09'], ['images/acto-2/c09/cast/electro.jpg']),
  ch('elektra', 'Elektra', 'El Vacío (Deadpool & Wolverine)', 'Jennifer Garner', 'baja', ['c11'], ['images/acto-2/c11/cast/elektra.jpg']),
  ch('erik-lehnsherr', 'Erik Lehnsherr / Magneto', 'Películas de X-Men (Fox)', 'Ian McKellen', 'alta', ['c15', 'c20'], ['images/acto-4/c15/cast/erik-lehnsherr.jpg'], { batch: 2 }),
  ch('everett-ross', 'Everett Ross', 'MCU · Wakanda Forever', 'Martin Freeman', 'baja', ['c13'], ['images/acto-3/c13/cast/everett-ross.jpg']),
  ch('franklin-richards--828', 'Franklin Richards', 'Tierra-828 (First Steps)', null, 'alta', ['c16', 'c20'], ['images/acto-4/c16/cast/franklin-richards.jpg'], { batch: 3 }),
  ch('franklin-richards--comics', 'Franklin Richards', 'Cómics · Secret Wars (arte autorizado)', null, 'baja', ['c19'], ['images/acto-5/c19/cast/franklin-richards.jpg']),
  ch('galactus', 'Galactus', 'Tierra-828 (First Steps)', 'Ralph Ineson', 'media', ['c16'], ['images/acto-4/c16/cast/galactus.jpg', 'images/acto-4/c16/galactus.jpg'], { batch: 4 }),
  ch('gamora', 'Gamora', 'MCU · Guardianes / Infinity War', 'Zoe Saldaña', 'media', ['c03', 'c05', 'c06'], ['images/acto-1/c03/guardianes-gamora.jpg', 'images/acto-1/c05/cast/gamora.jpg'], { batch: 4 }),
  ch('gamora--2014', 'Gamora (variante de 2014)', 'MCU · Guardianes Vol. 3', 'Zoe Saldaña', 'baja', ['c12'], ['images/acto-3/c12/cast/gamora-2014.jpg']),
  ch('ghost', 'Ava Starr / Ghost', 'MCU · Tierra-616', 'Hannah John-Kamen', 'alta', ['c13', 'c14', 'c20'], ['images/acto-3/c13/cast/ghost.jpg', 'images/acto-3/c14/cast/ghost.jpg'], { batch: 2 }),
  ch('god-emperor-doom--comics', 'God Emperor Doom', 'Cómics · Secret Wars (arte autorizado)', null, 'media', ['c19'], ['images/acto-5/c19/cast/god-emperor-doom.jpg'], { batch: 3 }),
  ch('gorr', 'Gorr', 'MCU · Love and Thunder', 'Christian Bale', 'baja', ['c12'], ['images/acto-3/c12/cast/gorr.jpg']),
  ch('green-goblin', 'Duende Verde', 'Universo de Maguire (No Way Home)', 'Willem Dafoe', 'baja', ['c09'], ['images/acto-2/c09/cast/green-goblin.jpg']),
  ch('groot', 'Groot', 'MCU · Guardianes', 'Vin Diesel (voz)', 'media', ['c03', 'c05', 'c06'], ['images/acto-1/c03/guardianes-groot.jpg', 'images/acto-1/c05/cast/groot.jpg'], { batch: 4 }),
  ch('hank-mccoy', 'Hank McCoy / Bestia', 'Películas de X-Men · The Marvels', 'Kelsey Grammer', 'alta', ['c15', 'c20'], ['images/acto-4/c15/cast/hank-mccoy.jpg'], { batch: 2 }),
  ch('hank-pym', 'Hank Pym', 'MCU · Quantumania', 'Michael Douglas', 'baja', ['c12'], ['images/acto-3/c12/cast/hank-pym.jpg']),
  ch('happy-hogan', 'Happy Hogan', 'MCU · Tierra-616', 'Jon Favreau', 'baja', ['c09', 'c11'], ['images/acto-2/c09/cast/happy.jpg', 'images/acto-2/c11/cast/happy-hogan.jpg']),
  ch('heimdall', 'Heimdall', 'MCU · Tierra-616', 'Idris Elba', 'baja', ['c05', 'c06'], ['images/acto-1/c05/cast/heimdall.jpg']),
  ch('helmut-zemo', 'Helmut Zemo', 'MCU · Tierra-616', 'Daniel Brühl', 'baja', ['c04', 'c07'], ['images/acto-1/c04/tablero-zemo.jpg', 'images/acto-2/c07/cast/zemo.jpg'], { focus: '40% 26%', note: 'Civil War (gafas, chaqueta oscura). 651×651, baja resolución. Corrección C04 (04/12/2026).' }),
  ch('herbie', 'H.E.R.B.I.E.', 'Tierra-828 (First Steps)', null, 'baja', ['c16'], ['images/acto-4/c16/cast/herbie.jpg']),
  ch('hope-van-dyne', 'Hope van Dyne / Wasp', 'MCU · Tierra-616', 'Evangeline Lilly', 'media', ['c05', 'c06', 'c12'], ['images/acto-1/c05/cast/wasp.jpg', 'images/acto-3/c12/cast/hope-van-dyne.jpg'], { batch: 4 }),
  ch('hulk', 'Bruce Banner / Hulk', 'MCU · Saga del Infinito (Hulk clásico)', 'Mark Ruffalo', 'alta', ['c01', 'c02', 'c04', 'c05', 'c06'], ['images/acto-1/c04/heroes/hulk.jpg', 'images/acto-1/c02/cast/hulk.jpg', 'images/acto-1/c01/expediente-hulk.jpg', 'images/acto-1/c05/cast/hulk.jpg'], { batch: 1 }),
  ch('hunter-b15', 'Cazadora B-15', 'MCU · TVA', 'Wunmi Mosaku', 'media', ['c08', 'c10', 'c11'], ['images/acto-2/c08/cast/hunter-b15.jpg', 'images/acto-2/c10/cast/hunter-b15.jpg', 'images/acto-2/c11/cast/hunter-b15.jpg'], { batch: 4 }),
  ch('iceman', 'Iceman', 'Trilogía de X-Men (Fox)', 'Shawn Ashmore', 'baja', ['c15'], ['images/acto-4/c15/cast/iceman.jpg']),
  ch('isaiah-bradley', 'Isaiah Bradley', 'MCU · Tierra-616', 'Carl Lumbly', 'baja', ['c07', 'c12'], ['images/acto-2/c07/cast/isaiah.jpg', 'images/acto-3/c12/cast/isaiah-bradley.jpg']),
  ch('james-rhodes', 'James Rhodes / War Machine', 'MCU · Tierra-616', 'Don Cheadle', 'media', ['c04', 'c05', 'c06'], ['images/acto-1/c04/heroes/war-machine.jpg', 'images/acto-1/c05/cast/war-machine.jpg'], { batch: 4 }),
  ch('jane-foster', 'Jane Foster / Mighty Thor', 'MCU · Love and Thunder', 'Natalie Portman', 'media', ['c12'], ['images/acto-3/c12/cast/jane-foster.jpg'], { batch: 4 }),
  ch('jane-foster--comics', 'Jane Foster', 'Cómics · Secret Wars (arte autorizado)', null, 'baja', ['c19'], ['images/acto-5/c19/cast/jane-foster.jpg']),
  ch('janet-van-dyne', 'Janet van Dyne', 'MCU · Quantumania', 'Michelle Pfeiffer', 'baja', ['c12'], ['images/acto-3/c12/cast/janet-van-dyne.jpg']),
  ch('jean-grey', 'Jean Grey', 'Trilogía de X-Men (Fox)', 'Famke Janssen', 'media', ['c15'], ['images/acto-4/c15/cast/jean-grey.jpg'], { batch: 4 }),
  ch('jennifer-walters', 'Jennifer Walters / She-Hulk', 'MCU · She-Hulk', 'Tatiana Maslany', 'media', ['c12'], ['images/acto-3/c12/cast/jennifer-walters.jpg'], { batch: 4 }),
  ch('joaquin-torres', 'Joaquin Torres / Falcon', 'MCU · Brave New World', 'Danny Ramirez', 'alta', ['c12', 'c20'], ['images/acto-3/c12/cast/joaquin-torres.jpg'], { batch: 2 }),
  ch('john-walker', 'John Walker / U.S. Agent', 'MCU · Tierra-616', 'Wyatt Russell', 'alta', ['c07', 'c13', 'c14', 'c20'], ['images/acto-2/c07/cast/walker.jpg', 'images/acto-3/c13/cast/us-agent.jpg', 'images/acto-3/c14/cast/us-agent.jpg'], { batch: 2 }),
  ch('johnny-storm--828', 'Johnny Storm / Antorcha Humana', 'Tierra-828 (First Steps)', 'Joseph Quinn', 'alta', ['c16', 'c20'], ['images/acto-4/c16/cast/johnny-storm.jpg'], { batch: 2 }),
  ch('johnny-storm--evans', 'Johnny Storm (el Vacío)', 'Variante de Deadpool & Wolverine', 'Chris Evans', 'alta', ['c11'], ['images/acto-2/c11/cast/johnny-storm.jpg'], { batch: 3 }),
  ch('juggernaut', 'Juggernaut', 'El Vacío (Deadpool & Wolverine)', null, 'baja', ['c11'], ['images/acto-2/c11/cast/juggernaut.jpg']),
  ch('kamala-khan', 'Kamala Khan / Ms. Marvel', 'MCU · Ms. Marvel · The Marvels', 'Iman Vellani', 'media', ['c15'], ['images/acto-4/c15/cast/kamala-khan.jpg'], { batch: 4 }),
  ch('kang', 'Kang el Conquistador', 'MCU · Quantumania (variante)', 'Jonathan Majors', 'media', ['c12'], ['images/acto-3/c12/cast/kang.jpg'], { batch: 3 }),
  ch('karli-morgenthau', 'Karli Morgenthau', 'MCU · Falcon and the Winter Soldier', 'Erin Kellyman', 'baja', ['c07'], ['images/acto-2/c07/cast/karli.jpg']),
  ch('kate-bishop', 'Kate Bishop', 'MCU · Hawkeye', 'Hailee Steinfeld', 'baja', ['c07'], ['images/acto-2/c07/cast/kate.jpg']),
  ch('katy', 'Katy', 'MCU · Shang-Chi', 'Awkwafina', 'baja', ['c12'], ['images/acto-3/c12/cast/katy.jpg']),
  ch('killmonger', 'Erik Killmonger', 'MCU · plano ancestral', 'Michael B. Jordan', 'baja', ['c13'], ['images/acto-3/c13/cast/killmonger.jpg']),
  ch('kingpin', 'Wilson Fisk / Kingpin', 'MCU · Hawkeye', 'Vincent D\'Onofrio', 'baja', ['c07'], ['images/acto-2/c07/cast/kingpin.jpg']),
  ch('kitty-pryde', 'Kitty Pryde', 'Trilogía de X-Men (Fox)', 'Elliot Page', 'baja', ['c15'], ['images/acto-4/c15/cast/kitty-pryde.jpg']),
  ch('kurt-wagner', 'Kurt Wagner / Nightcrawler', 'Películas de X-Men (Fox)', 'Alan Cumming', 'alta', ['c15', 'c20'], ['images/acto-4/c15/cast/kurt-wagner.jpg'], { batch: 2 }),
  ch('laura--deadpool-wolverine', 'Laura / X-23', 'Deadpool & Wolverine · adulta, en el Vacío', 'Dafne Keen', 'media', ['c11'], ['images/acto-2/c11/cast/laura.jpg'], { batch: 3 }),
  ch('laura--logan', 'Laura / X-23', 'Logan (2017) · niña, 2029', 'Dafne Keen', 'media', ['c15'], ['images/acto-4/c15/cast/laura.jpg'], { batch: 3 }),
  ch('lemar-hoskins', 'Lemar Hoskins', 'MCU · Falcon and the Winter Soldier', 'Clé Bennett', 'baja', ['c07'], ['images/acto-2/c07/cast/lemar.jpg']),
  ch('lizard', 'Lagarto', 'Universo de Garfield (No Way Home)', 'Rhys Ifans', 'baja', ['c09'], ['images/acto-2/c09/cast/lizard.jpg']),
  ch('logan--2029', 'Logan (2029)', 'Logan (2017)', 'Hugh Jackman', 'media', ['c11'], ['images/acto-2/c11/cast/logan-2029.jpg'], { batch: 3 }),
  ch('logan--x-men', 'Logan / Wolverine', 'Trilogía de X-Men (Fox)', 'Hugh Jackman', 'media', ['c15'], ['images/acto-4/c15/cast/logan.jpg'], { batch: 3 }),
  ch('loki--caiman', 'Loki caimán', 'MCU · Loki T1 (variante)', null, 'baja', ['c08'], ['images/acto-2/c08/cast/alligator-loki.jpg']),
  ch('loki--clasico', 'Loki clásico', 'MCU · Loki T1 (variante)', 'Richard E. Grant', 'baja', ['c08'], ['images/acto-2/c08/cast/classic-loki.jpg']),
  ch('loki--fanfarron', 'Loki fanfarrón', 'MCU · Loki T1 (variante)', 'DeObia Oparei', 'baja', ['c08'], ['images/acto-2/c08/cast/boastful-loki.jpg']),
  ch('loki--nino', 'Kid Loki', 'MCU · Loki T1 (variante)', 'Jack Veal', 'baja', ['c08'], ['images/acto-2/c08/cast/kid-loki.jpg']),
  ch('loki--presidente', 'Presidente Loki', 'MCU · Loki T1 (variante)', null, 'baja', ['c08'], ['images/acto-2/c08/cast/president-loki.jpg']),
  ch('loki--universo-principal', 'Loki (universo principal)', 'MCU · muere en Infinity War', 'Tom Hiddleston', 'media', ['c05', 'c06', 'c08'], ['images/acto-1/c05/cast/loki.jpg', 'images/acto-2/c08/cast/loki-principal.jpg'], { batch: 3 }),
  ch('loki--variante-2012', 'Loki (variante de 2012)', 'MCU · Loki T1–T2 (TVA → final del tiempo)', 'Tom Hiddleston', 'alta', ['c08', 'c10', 'c18', 'c20'], ['images/acto-2/c08/cast/loki.jpg', 'images/acto-2/c10/cast/loki.jpg'], { batch: 2 }),
  ch('love', 'Love (hija de Gorr)', 'MCU · Love and Thunder', null, 'baja', ['c12'], ['images/acto-3/c12/cast/love.jpg']),
  ch('mantis', 'Mantis', 'MCU · Saga del Infinito', 'Pom Klementieff', 'baja', ['c05', 'c06'], ['images/acto-1/c05/cast/mantis.jpg']),
  ch('maria-hill', 'Maria Hill', 'MCU · Tierra-616', 'Cobie Smulders', 'baja', ['c05', 'c06'], ['images/acto-1/c05/cast/hill.jpg']),
  ch('maria-rambeau--838', 'Maria Rambeau / Capitana Marvel', 'Tierra-838 (Illuminati)', 'Lashana Lynch', 'baja', ['c09'], ['images/acto-2/c09/cast/maria-rambeau.jpg']),
  ch('maria-rambeau--binary', 'Maria Rambeau / Binary', 'Realidad alternativa (The Marvels)', 'Lashana Lynch', 'media', ['c15'], ['images/acto-4/c15/cast/maria-binary.jpg'], { batch: 3 }),
  ch('maximus--comics', 'Maximus', 'Cómics · Secret Wars (arte autorizado)', null, 'baja', ['c19'], ['images/acto-5/c19/cast/maximus.jpg']),
  ch('may-parker', 'May Parker', 'MCU · No Way Home', 'Marisa Tomei', 'baja', ['c09'], ['images/acto-2/c09/cast/may.jpg']),
  ch('mbaku', 'M\'Baku', 'MCU · Wakanda Forever', 'Winston Duke', 'alta', ['c13', 'c20'], ['images/acto-3/c13/cast/mbaku.jpg'], { batch: 2 }),
  ch('mel', 'Mel', 'MCU · Thunderbolts*', 'Geraldine Viswanathan', 'baja', ['c14'], ['images/acto-3/c14/cast/mel.jpg']),
  ch('melina-vostokoff', 'Melina Vostokoff', 'MCU · Black Widow', 'Rachel Weisz', 'baja', ['c07'], ['images/acto-2/c07/cast/melina.jpg']),
  ch('miles-morales--comics', 'Miles Morales', 'Cómics · Secret Wars (arte autorizado)', null, 'baja', ['c19'], ['images/acto-5/c19/cast/miles-morales.jpg']),
  ch('miss-minutes', 'Miss Minutes', 'MCU · TVA (PNG con transparencia)', 'Tara Strong (voz)', 'alta', ['c08', 'c10'], ['images/acto-2/c08/miss-minutes.png', 'images/acto-2/c10/cast/miss-minutes.jpg'], { batch: 3, ext: 'png' }),
  ch('mj', 'MJ', 'MCU · No Way Home', 'Zendaya', 'baja', ['c09'], ['images/acto-2/c09/cast/mj.jpg']),
  ch('mobius', 'Mobius', 'MCU · TVA', 'Owen Wilson', 'alta', ['c08', 'c10', 'c18', 'c20'], ['images/acto-2/c08/cast/mobius.jpg', 'images/acto-2/c10/cast/mobius.jpg'], { batch: 2 }),
  ch('mole-man', 'Hombre Topo', 'Tierra-828 (First Steps)', 'Paul Walter Hauser', 'baja', ['c16'], ['images/acto-4/c16/cast/mole-man.jpg']),
  ch('monica-rambeau', 'Monica Rambeau', 'MCU · WandaVision → The Marvels', 'Teyonah Parris', 'alta', ['c07', 'c15', 'c20'], ['images/acto-2/c07/cast/monica.jpg', 'images/acto-4/c15/cast/monica-rambeau.jpg'], { batch: 3 }),
  ch('mordo--838', 'Karl Mordo', 'Tierra-838', 'Chiwetel Ejiofor', 'baja', ['c09'], ['images/acto-2/c09/cast/mordo.jpg']),
  ch('mysterio', 'Quentin Beck / Mysterio', 'MCU · Lejos de casa', 'Jake Gyllenhaal', 'baja', ['c07'], ['images/acto-2/c07/cast/beck.jpg']),
  ch('nakia', 'Nakia', 'MCU · Wakanda Forever', 'Lupita Nyong\'o', 'baja', ['c13'], ['images/acto-3/c13/cast/nakia.jpg']),
  ch('namor', 'Namor', 'MCU · Talokan (Tierra-616)', 'Tenoch Huerta Mejía', 'alta', ['c13', 'c15', 'c19', 'c20'], ['images/acto-3/c13/cast/namor.jpg', 'images/acto-4/c15/cast/namor.jpg'], { batch: 2 }),
  ch('namor--comics', 'Namor', 'Cómics · Secret Wars (arte autorizado)', null, 'baja', ['c19'], ['images/acto-5/c19/cast/namor.jpg']),
  ch('namora', 'Namora', 'MCU · Talokan', 'Mabel Cadena', 'alta', ['c13', 'c20'], ['images/acto-3/c13/cast/namora.jpg'], { batch: 2 }),
  ch('natasha-romanoff', 'Natasha Romanoff / Black Widow', 'MCU · Tierra-616', 'Scarlett Johansson', 'alta', ['c01', 'c02', 'c04', 'c05', 'c06', 'c07', 'c12'], ['images/acto-1/c02/cast/widow.jpg', 'images/acto-1/c01/expediente-black-widow.jpg', 'images/acto-1/c04/heroes/widow.jpg', 'images/acto-1/c05/cast/widow.jpg', 'images/acto-2/c07/cast/natasha.jpg', 'images/acto-3/c12/cast/natasha-romanoff.jpg'], { batch: 1 }),
  ch('nebula', 'Nebula', 'MCU · Saga del Infinito', 'Karen Gillan', 'baja', ['c05', 'c06'], ['images/acto-1/c05/cast/nebula.jpg']),
  ch('ned-leeds', 'Ned Leeds', 'MCU · No Way Home', 'Jacob Batalon', 'baja', ['c09'], ['images/acto-2/c09/cast/ned.jpg']),
  ch('nick-fury', 'Nick Fury', 'MCU · Tierra-616', 'Samuel L. Jackson', 'alta', ['c01', 'c05', 'c06'], ['images/acto-1/c01/nick-fury.jpg', 'images/acto-1/c05/cast/fury.jpg'], { batch: 1 }),
  ch('okoye', 'Okoye', 'MCU · Wakanda Forever', 'Danai Gurira', 'media', ['c13'], ['images/acto-3/c13/cast/okoye.jpg'], { batch: 4 }),
  ch('ouroboros', 'Ouroboros (OB)', 'MCU · TVA', 'Ke Huy Quan', 'alta', ['c10', 'c18', 'c20'], ['images/acto-2/c10/cast/ouroboros.jpg'], { batch: 2 }),
  ch('owen-reece--comics', 'Owen Reece / Molecule Man', 'Cómics · Secret Wars (arte autorizado)', null, 'media', ['c19'], ['images/acto-5/c19/cast/owen-reece.jpg'], { batch: 3 }),
  ch('paradox', 'Paradox', 'TVA (Deadpool & Wolverine)', 'Matthew Macfadyen', 'baja', ['c11'], ['images/acto-2/c11/cast/paradox.jpg']),
  ch('peggy-carter', 'Peggy Carter', 'MCU · años 40 (Tierra-616)', 'Hayley Atwell', 'alta', ['c01', 'c17', 'c18', 'c20'], ['images/acto-1/c01/peggy-carter.jpg', 'images/acto-5/c17/peggy-carter.jpg', 'images/acto-5/c18/cast/peggy-carter.jpg'], { batch: 1 }),
  ch('peter-parker--garfield', 'Peter Parker (otra realidad)', 'No Way Home', 'Andrew Garfield', 'alta', ['c09'], ['images/acto-2/c09/cast/peter-3.jpg'], { batch: 3 }),
  ch('peter-parker--holland', 'Peter Parker / Spider-Man', 'MCU · Tierra-616', 'Tom Holland', 'alta', ['c04', 'c05', 'c06', 'c07', 'c09', 'c20'], ['images/acto-1/c04/heroes/spider.jpg', 'images/acto-1/c05/cast/spider.jpg', 'images/acto-2/c07/cast/peter.jpg', 'images/acto-2/c09/cast/peter-1.jpg'], { batch: 3 }),
  ch('peter-parker--maguire', 'Peter Parker (otra realidad)', 'No Way Home', 'Tobey Maguire', 'alta', ['c09'], ['images/acto-2/c09/cast/peter-2.jpg'], { batch: 3 }),
  ch('peter-wilson', 'Peter (amigo de Wade)', 'Tierra-10005', 'Rob Delaney', 'baja', ['c11'], ['images/acto-2/c11/cast/peter.jpg']),
  ch('proxima-midnight--comics', 'Proxima Midnight', 'Cómics · Secret Wars (arte autorizado)', null, 'baja', ['c19'], ['images/acto-5/c19/cast/proxima-midnight.jpg']),
  ch('pyro', 'Pyro', 'El Vacío (Deadpool & Wolverine)', 'Aaron Stanford', 'baja', ['c11'], ['images/acto-2/c11/cast/pyro.jpg']),
  ch('ramonda', 'Reina Ramonda', 'MCU · Wakanda Forever', 'Angela Bassett', 'media', ['c13'], ['images/acto-3/c13/cast/ramonda.jpg'], { batch: 4 }),
  ch('raven-darkholme', 'Raven Darkhölme / Mystique', 'Películas de X-Men (Fox)', 'Rebecca Romijn', 'alta', ['c15', 'c20'], ['images/acto-4/c15/cast/raven-darkholme.jpg'], { batch: 2 }),
  ch('ravonna-renslayer', 'Ravonna Renslayer', 'MCU · TVA', 'Gugu Mbatha-Raw', 'baja', ['c08', 'c10'], ['images/acto-2/c08/cast/ravonna.jpg', 'images/acto-2/c10/cast/ravonna.jpg']),
  ch('reed-richards--828', 'Reed Richards / Mister Fantástico', 'Tierra-828 (First Steps)', 'Pedro Pascal', 'alta', ['c16', 'c20'], ['images/acto-4/c16/cast/reed-richards.jpg'], { batch: 2 }),
  ch('reed-richards--838', 'Reed Richards', 'Tierra-838 (Illuminati)', 'John Krasinski', 'media', ['c09'], ['images/acto-2/c09/cast/reed-richards.jpg'], { batch: 3 }),
  ch('reed-richards--comics', 'Reed Richards', 'Cómics · Secret Wars (arte autorizado)', null, 'media', ['c19'], ['images/acto-5/c19/cast/reed-richards.jpg'], { batch: 3, focus: '50% 12%', note: 'Arte vertical 2:3 con el rostro arriba: c19 escenas 10, 11 (tarjeta muy apaisada), 28 y 35.' }),
  ch('remy-lebeau', 'Remy LeBeau / Gambito', 'El Vacío (Deadpool & Wolverine)', 'Channing Tatum', 'alta', ['c11', 'c15', 'c20'], ['images/acto-2/c11/cast/gambito.jpg', 'images/acto-4/c15/cast/remy-lebeau.jpg'], { batch: 2 }),
  ch('riri-williams', 'Riri Williams', 'MCU · Wakanda Forever', 'Dominique Thorne', 'media', ['c13'], ['images/acto-3/c13/cast/riri-williams.jpg'], { batch: 4 }),
  ch('robert-downey-jr--doom-anuncio', 'Robert Downey Jr.', 'Actor durante el anuncio (SDCC 2024) · no es un fotograma del personaje', 'Robert Downey Jr.', 'media', ['c17'], ['images/acto-5/c17/cine/downey-doomsday.jpg'], { batch: 2 }),
  ch('rocket', 'Rocket', 'MCU · Guardianes', 'Bradley Cooper (voz)', 'media', ['c03', 'c05', 'c06', 'c12'], ['images/acto-1/c03/guardianes-rocket.jpg', 'images/acto-1/c05/cast/rocket.jpg', 'images/acto-3/c12/cast/rocket.jpg'], { batch: 4 }),
  ch('rogue', 'Pícara', 'Trilogía de X-Men (Fox)', 'Anna Paquin', 'baja', ['c15'], ['images/acto-4/c15/cast/rogue.jpg']),
  ch('sam-wilson', 'Sam Wilson / Capitán América', 'MCU · desde Falcon and the Winter Soldier', 'Anthony Mackie', 'alta', ['c07', 'c12', 'c18', 'c20'], ['images/acto-2/c07/cast/sam.jpg', 'images/acto-3/c12/cast/sam-wilson.jpg'], { batch: 2 }),
  ch('sam-wilson--falcon', 'Sam Wilson / Falcon', 'MCU · Saga del Infinito', 'Anthony Mackie', 'media', ['c04', 'c05', 'c06'], ['images/acto-1/c04/heroes/falcon.jpg', 'images/acto-1/c05/cast/falcon.jpg'], { batch: 3 }),
  ch('samuel-sterns', 'Samuel Sterns / The Leader', 'MCU · Brave New World', 'Tim Blake Nelson', 'baja', ['c12'], ['images/acto-3/c12/cast/samuel-sterns.jpg']),
  ch('sandman', 'Sandman', 'Universo de Maguire (No Way Home)', 'Thomas Haden Church', 'baja', ['c09'], ['images/acto-2/c09/cast/sandman.jpg']),
  ch('sapo', 'Sapo', 'El Vacío (Deadpool & Wolverine)', null, 'baja', ['c11'], ['images/acto-2/c11/cast/sapo.jpg']),
  ch('scott-lang', 'Scott Lang / Ant-Man', 'MCU · Tierra-616', 'Paul Rudd', 'alta', ['c04', 'c05', 'c06', 'c12', 'c20'], ['images/acto-1/c04/heroes/ant-man.jpg', 'images/acto-1/c05/cast/ant-man.jpg', 'images/acto-3/c12/cast/scott-lang.jpg'], { batch: 2 }),
  ch('scott-summers', 'Scott Summers / Cíclope', 'Películas de X-Men (Fox)', 'James Marsden', 'alta', ['c15', 'c20'], ['images/acto-4/c15/cast/scott-summers.jpg'], { batch: 2 }),
  ch('sebastian-shaw', 'Sebastian Shaw', 'X-Men: First Class', 'Kevin Bacon', 'baja', ['c15'], ['images/acto-4/c15/cast/sebastian-shaw.jpg']),
  ch('shalla-bal', 'Shalla-Bal / Silver Surfer', 'Tierra-828 (First Steps)', 'Julia Garner', 'media', ['c16'], ['images/acto-4/c16/cast/shalla-bal.jpg', 'images/acto-4/c16/silver-surfer.jpg'], { batch: 4 }),
  ch('shang-chi', 'Shang-Chi', 'MCU · Tierra-616', 'Simu Liu', 'alta', ['c12', 'c20'], ['images/acto-3/c12/cast/shang-chi.jpg'], { batch: 2 }),
  ch('shuri', 'Shuri / Black Panther', 'MCU · Wakanda Forever', 'Letitia Wright', 'alta', ['c13', 'c20'], ['images/acto-3/c13/cast/shuri.jpg'], { batch: 2 }),
  ch('skaar', 'Skaar', 'MCU · She-Hulk', null, 'baja', ['c12'], ['images/acto-3/c12/cast/skaar.jpg']),
  ch('star-lord', 'Peter Quill / Star-Lord', 'MCU · Guardianes', 'Chris Pratt', 'media', ['c03', 'c05', 'c06'], ['images/acto-1/c03/guardianes-star-lord.jpg', 'images/acto-1/c05/cast/star-lord.jpg'], { batch: 4 }),
  ch('steve-rogers', 'Steve Rogers / Capitán América', 'MCU · Tierra-616 (uniforme clásico, 2011–2019)', 'Chris Evans', 'alta', ['c01', 'c02', 'c04', 'c07', 'c12', 'c18', 'c20'], ['images/acto-1/c02/cast/cap.jpg', 'images/acto-1/c01/expediente-capitan-america.jpg', 'images/acto-1/c04/heroes/cap.jpg', 'images/acto-1/c04/tablero-steve.jpg', 'images/acto-2/c07/cast/steve.jpg', 'images/acto-3/c12/cast/steve-rogers.jpg'], { batch: 1 }),
  ch('steve-rogers--comics', 'Steve Rogers', 'Cómics · Secret Wars (arte autorizado)', null, 'baja', ['c19'], ['images/acto-5/c19/cast/steve-rogers.jpg']),
  ch('steve-rogers--infinity-war', 'Steve Rogers', 'Infinity War (con barba)', 'Chris Evans', 'media', ['c05', 'c06'], ['images/acto-1/c05/cast/cap.jpg'], { batch: 3 }),
  ch('steve-rogers--peggy-carter', 'Steve Rogers y Peggy Carter', 'MCU · su «final feliz» (Endgame)', 'Chris Evans · Hayley Atwell', 'alta', ['c18'], ['images/acto-5/c18/cast/steve-peggy.jpg'], { batch: 2 }),
  ch('storm', 'Tormenta', 'Trilogía de X-Men (Fox)', 'Halle Berry', 'media', ['c15'], ['images/acto-4/c15/cast/storm.jpg'], { batch: 4 }),
  ch('sue-storm--828', 'Sue Storm / Mujer Invisible', 'Tierra-828 (First Steps)', 'Vanessa Kirby', 'alta', ['c16', 'c20'], ['images/acto-4/c16/cast/sue-storm.jpg'], { batch: 2 }),
  ch('sue-storm--comics', 'Sue Storm', 'Cómics · Secret Wars (arte autorizado)', null, 'baja', ['c19'], ['images/acto-5/c19/cast/sue-storm.jpg']),
  ch('sylvie', 'Sylvie', 'MCU · Loki', 'Sophia Di Martino', 'media', ['c08', 'c10'], ['images/acto-2/c08/cast/sylvie.jpg', 'images/acto-2/c10/cast/sylvie.jpg'], { batch: 3 }),
  ch('taskmaster', 'Antonia Dreykov / Taskmaster', 'MCU · Tierra-616', 'Olga Kurylenko', 'baja', ['c07', 'c13', 'c14'], ['images/acto-2/c07/cast/taskmaster.jpg', 'images/acto-3/c13/cast/taskmaster.jpg', 'images/acto-3/c14/cast/taskmaster.jpg']),
  ch('tchaka', 'T\'Chaka', 'MCU · Civil War', 'John Kani', 'baja', ['c04'], ['images/acto-1/c04/tablero-tchaka.jpg'], { focus: '50% 30%', note: 'En la conferencia de Viena. 640×536, baja resolución. Corrección C04 (04/12/2026).' }),
  ch('tchalla', 'T\'Challa / Black Panther', 'MCU · Tierra-616', 'Chadwick Boseman', 'media', ['c04', 'c05', 'c06', 'c12', 'c13'], ['images/acto-1/c04/heroes/panther.jpg', 'images/acto-1/c04/tablero-tchalla.jpg', 'images/acto-1/c05/cast/panther.jpg', 'images/acto-3/c12/cast/tchalla.jpg', 'images/acto-3/c13/cast/tchalla.jpg'], { batch: 4 }),
  ch('terrax--comics', 'Terrax', 'Cómics · Secret Wars (arte autorizado)', null, 'baja', ['c19'], ['images/acto-5/c19/cast/terrax.jpg']),
  ch('thaddeus-ross', 'Thaddeus Ross / Red Hulk', 'MCU · Brave New World', 'Harrison Ford', 'media', ['c12'], ['images/acto-3/c12/cast/thaddeus-ross.jpg'], { batch: 4 }),
  ch('thanos', 'Thanos', 'Avengers: Infinity War (2018)', 'Josh Brolin', 'media', ['c05'], [`${A1}/c05/thanos.jpg`], { batch: 4, focus: '50% 30%', note: 'c05 escena 1 («El Titán Loco»): fondo oscurecido tras la columna del expediente.' }),
  ch('ultron', 'Ultrón', 'Avengers: La era de Ultrón (2015)', 'James Spader', 'media', ['c04'], [`${A1}/c04/ultron.jpg`], { batch: 4, focus: '45% 30%', note: 'c04 escena 4 («Ultrón toma el control»): retrato en la diapositiva inicial, antes del secuestro.' }),
  ch('thanos--comics', 'Thanos', 'Cómics · Secret Wars (arte autorizado)', null, 'baja', ['c19'], ['images/acto-5/c19/cast/thanos.jpg']),
  ch('the-maker--comics', 'The Maker', 'Cómics · Secret Wars (arte autorizado)', null, 'baja', ['c19'], ['images/acto-5/c19/cast/the-maker.jpg']),
  ch('thor', 'Thor', 'Clásica · Saga del Infinito temprana (The Avengers, 2012)', 'Chris Hemsworth', 'alta', ['c01', 'c02', 'c04'], ['images/acto-1/c04/heroes/thor.jpg', 'images/acto-1/c02/cast/thor.jpg', 'images/acto-1/c01/expediente-thor.jpg'], { batch: 1 }),
  ch('thor--infinity-war', 'Thor', 'Infinity War · Endgame (Saga del Infinito final)', 'Chris Hemsworth', 'media', ['c05', 'c06', 'c07'], ['images/acto-1/c05/cast/thor.jpg', 'images/acto-2/c07/cast/thor.jpg'], { batch: 3 }),
  ch('thor--love-and-thunder', 'Thor', 'Love and Thunder (cuida de Love)', 'Chris Hemsworth', 'alta', ['c12', 'c20'], ['images/acto-3/c12/cast/thor.jpg'], { batch: 2 }),
  ch('tommy-maximoff', 'Tommy (hijo de Wanda)', 'MCU · WandaVision', null, 'baja', ['c07'], ['images/acto-2/c07/cast/tommy.jpg']),
  ch('tony-stark', 'Tony Stark / Iron Man', 'MCU · Saga del Infinito (Tierra-616)', 'Robert Downey Jr.', 'alta', ['c01', 'c02', 'c04', 'c05', 'c06', 'c07', 'c12'], ['images/acto-1/c02/cast/iron-man.jpg', 'images/acto-1/c01/expediente-iron-man.jpg', 'images/acto-1/c04/heroes/iron-man.jpg', 'images/acto-1/c04/tablero-tony.jpg', 'images/acto-1/c05/cast/iron-man.jpg', 'images/acto-2/c07/cast/tony.jpg', 'images/acto-3/c12/cast/tony-stark.jpg'], { batch: 1 }),
  ch('tony-stark--comics', 'Tony Stark', 'Cómics · Secret Wars (arte autorizado)', null, 'baja', ['c19'], ['images/acto-5/c19/cast/tony-stark.jpg']),
  ch('toussaint', 'Toussaint (hijo de T\'Challa)', 'MCU · Wakanda Forever', null, 'media', ['c13'], ['images/acto-3/c13/cast/toussaint.jpg'], { batch: 4 }),
  ch('trevor-slattery', 'Trevor Slattery', 'MCU · Shang-Chi', 'Ben Kingsley', 'baja', ['c12'], ['images/acto-3/c12/cast/trevor-slattery.jpg']),
  ch('valentina', 'Valentina Allegra de Fontaine', 'MCU · Tierra-616', 'Julia Louis-Dreyfus', 'media', ['c07', 'c13', 'c14'], ['images/acto-2/c07/cast/valentina.jpg', 'images/acto-3/c13/cast/valentina.jpg', 'images/acto-3/c14/cast/valentina.jpg'], { batch: 4 }),
  ch('valeria-richards--comics', 'Valeria Richards', 'Cómics (ilustración autorizada)', null, 'baja', ['c17', 'c19'], ['images/acto-5/c17/cast/valeria-richards.jpg', 'images/acto-5/c19/cast/valeria-richards.jpg']),
  ch('valkyrie', 'Valkyrie', 'MCU · Tierra-616', 'Tessa Thompson', 'media', ['c05', 'c06', 'c12'], ['images/acto-1/c05/cast/valkyrie.jpg', 'images/acto-3/c12/cast/valkyrie.jpg'], { batch: 4 }),
  ch('vanessa', 'Vanessa', 'Tierra-10005', 'Morena Baccarin', 'baja', ['c11'], ['images/acto-2/c11/cast/vanessa.jpg']),
  ch('victor-timely', 'Victor Timely', 'MCU · Loki T2 (variante)', 'Jonathan Majors', 'baja', ['c10', 'c12'], ['images/acto-2/c10/cast/victor-timely.jpg', 'images/acto-3/c12/cast/victor-timely.jpg']),
  ch('vision', 'Vision', 'MCU · Tierra-616', 'Paul Bettany', 'media', ['c04', 'c05', 'c06', 'c07'], ['images/acto-1/c04/heroes/vision.jpg', 'images/acto-1/c05/cast/vision.jpg', 'images/acto-2/c07/cast/vision.jpg'], { batch: 4 }),
  ch('vision--blanco', 'White Vision', 'MCU · WandaVision', 'Paul Bettany', 'baja', ['c07'], ['images/acto-2/c07/cast/white.jpg']),
  ch('wade-wilson', 'Wade Wilson / Deadpool', 'Tierra-10005', 'Ryan Reynolds', 'media', ['c11'], ['images/acto-2/c11/cast/wade-wilson.jpg'], { batch: 3 }),
  ch('wanda-maximoff', 'Wanda Maximoff', 'MCU · hasta WandaVision', 'Elizabeth Olsen', 'media', ['c04', 'c05', 'c06', 'c07'], ['images/acto-1/c04/heroes/wanda.jpg', 'images/acto-1/c05/cast/wanda.jpg', 'images/acto-2/c07/cast/wanda.jpg'], { batch: 4 }),
  ch('wanda-maximoff--bruja-escarlata', 'Wanda / Bruja Escarlata', 'MCU · Multiverse of Madness', 'Elizabeth Olsen', 'media', ['c09'], ['images/acto-2/c09/cast/wanda.jpg'], { batch: 3 }),
  ch('wenwu', 'Wenwu', 'MCU · Shang-Chi', 'Tony Leung', 'baja', ['c12'], ['images/acto-3/c12/cast/wenwu.jpg']),
  ch('werner-von-doom--comics', 'Werner von Doom', 'Cómics (ilustración autorizada)', null, 'baja', ['c17'], ['images/acto-5/c17/cast/werner.jpg']),
  ch('wolverine--deadpool-wolverine', 'Wolverine (traje amarillo)', 'Variante (Deadpool & Wolverine)', 'Hugh Jackman', 'alta', ['c11', 'c20'], ['images/acto-2/c11/cast/wolverine.jpg'], { batch: 3 }),
  ch('wong', 'Wong', 'MCU · Tierra-616', 'Benedict Wong', 'media', ['c09', 'c12'], ['images/acto-2/c09/cast/wong.jpg', 'images/acto-3/c12/cast/wong.jpg'], { batch: 4 }),
  ch('xialing', 'Xialing', 'MCU · Shang-Chi', 'Meng\'er Zhang', 'baja', ['c12'], ['images/acto-3/c12/cast/xialing.jpg']),
  ch('yelena-belova', 'Yelena Belova', 'MCU · Tierra-616', 'Florence Pugh', 'alta', ['c07', 'c13', 'c14', 'c20'], ['images/acto-2/c07/cast/yelena.jpg', 'images/acto-3/c13/cast/yelena.jpg', 'images/acto-3/c14/cast/yelena.jpg'], { batch: 2 }),
]

/* ─────────────── Escenarios (shared/locations, 16:9) ─────────────── */
const LOCATIONS: LibraryAsset[] = [
  location('wakanda', 'Wakanda', 'media', ['c05', 'c06', 'c12', 'c13'], [`${A1}/c05/fondo-wakanda.jpg`, `${A3}/c12/wakanda.jpg`, `${A3}/c13/cast/wakanda.jpg`], { batch: 5, version: 'Ciudad de Wakanda (tonos violeta y dorado)', note: 'Fondo de c05 escena 9, horizonte de c12 escena 26 y ficha 3:4 del archivo de civilizaciones de c13 (recorte central): conviene la ciudad en el centro del encuadre.' }),
  location('vormir', 'Vormir', 'media', ['c03', 'c05', 'c06', 'c18'], [`${A1}/c03/vormir-silueta.jpg`, `${A5}/c18/vormir.jpg`], { batch: 5, note: 'Silueta entre niebla naranja, muy oscura y SIN personajes (c03 escena 8; reutilizada en c05–c06; fondo al 60 % en c18 escena 6).' }),
  location('tierra-828', 'Tierra-828 · ciudad retrofuturista', 'media', ['c16'], [`${A4}/c16/tierra-828.jpg`], { batch: 5, version: 'The Fantastic Four: First Steps', note: 'c16 escena 1: sustituye a la ciudad dibujada.' }),
  location('edificio-baxter', 'Edificio Baxter', 'media', ['c16'], [`${A4}/c16/edificio-baxter.jpg`], { batch: 5, ratio: '16:10', version: 'Tierra-828', note: 'c16 escena 8: bajo las zonas interactivas.' }),
  location('ta-lo', 'Ta Lo', 'media', ['c12'], [`${A3}/c12/ta-lo.jpg`], { batch: 5, version: 'Shang-Chi', note: 'c12 escena 4: de fondo bajo las partículas doradas.' }),
  location('siberia', 'Búnker de Siberia', 'media', ['c04'], [`${A1}/c04/fondo-siberia.jpg`], { batch: 5, version: 'Capitán América: Civil War', note: 'c04 escena 13: búnker nevado, casi negro.' }),
  location('asgard', 'Asgard / cosmos', 'media', ['c01'], [`${A1}/c01/asgard-fondo.jpg`], { batch: 5, note: 'c01 escena 5 (Thor y Loki).' }),
  location('taller-stark', 'Taller de Tony Stark', 'media', ['c01'], [`${A1}/c01/iron-man-fondo.jpg`], { batch: 5, note: 'c01 escena 2: taller o armadura en tonos oscuros.' }),
  location('laboratorio-hulk', 'Laboratorio de Bruce Banner', 'baja', ['c01'], [`${A1}/c01/hulk-fondo.jpg`], { note: 'c01 escena 4: laboratorio o silueta verde.' }),
  location('teseracto', 'El Teseracto', 'baja', ['c03'], [`${A1}/c03/fondo-teseracto.jpg`], { note: 'c03 escena 3: energía azul, oscuro.' }),
  location('cetro-loki', 'Cetro de Loki', 'baja', ['c03'], [`${A1}/c03/fondo-cetro.jpg`], { note: 'c03 escena 4: cetro o energía amarilla.' }),
  location('eter-londres', 'El Éter / Londres', 'baja', ['c03'], [`${A1}/c03/fondo-eter.jpg`], { note: 'c03 escena 5.' }),
  location('xandar', 'Xandar / el Orbe', 'baja', ['c03'], [`${A1}/c03/fondo-xandar.jpg`], { note: 'c03 escena 6.' }),
  location('kamar-taj', 'Kamar-Taj', 'baja', ['c03'], [`${A1}/c03/fondo-kamar-taj.jpg`], { note: 'c03 escena 7: Kamar-Taj o mandalas verdes.' }),
  location('triskelion', 'Triskelion (S.H.I.E.L.D., Washington)', 'baja', ['c04'], [`${A1}/c04/fondo-triskelion.jpg`], { note: 'c04 escena 1: muy oscuro.' }),
  location('viena', 'Sala de conferencias de Viena', 'baja', ['c04'], [`${A1}/c04/fondo-viena.jpg`], { focus: '50% 40%', note: 'Fondo de c04 escena 8 (la sala donde se iban a firmar los Acuerdos). La tarjeta del tablero usa `viena--ciudad`.' }),
  location('viena--ciudad', 'Viena (vista de la ciudad)', 'baja', ['c04'], [`${A1}/c04/tablero-viena.jpg`], { note: 'Tarjeta «Viena» del tablero de Zemo (c04 escena 9, en blanco y negro): panorámica con la cúpula de San Carlos Borromeo y la catedral de San Esteban. No es la sala de conferencias: por eso no sirve de fondo a la escena 8. Corrección C04 (04/12/2026), 3840×2558 reducida a 1920×1280.' }),
  location('titan', 'Titán en ruinas', 'baja', ['c05'], [`${A1}/c05/fondo-titan.jpg`], { note: 'c05 escena 1: cielo violeta y dorado.' }),
  location('sanctum', 'Sanctum Sanctorum de Nueva York', 'baja', ['c05'], [`${A1}/c05/fondo-sanctum.jpg`], { note: 'c05 escena 4.' }),
  location('isla-celestial', 'Isla Celestial (restos de Tiamut)', 'baja', ['c12'], [`${A3}/c12/isla-celestial.jpg`], { note: 'c12 escena 19: sustituye a la ilustración.' }),
  location('mansion-x', 'Mansión X', 'baja', ['c15'], [`${A4}/c15/mansion-x.jpg`], { ratio: '16:10', note: 'c15 escena 7: se muestra al 60 % bajo las zonas interactivas (distribución conceptual).' }),
  location('torre-stark', 'Torre Stark (Nueva York)', 'baja', ['c02'], [`${A1}/c02/fondo-torre-stark.jpg`], { version: 'The Avengers (2012)', note: 'c02 escena 4: fondo atenuado alrededor del mapa de Manhattan.' }),
  location('sokovia', 'Sokovia elevada', 'baja', ['c04'], [`${A1}/c04/fondo-sokovia.jpg`], { version: 'Avengers: La era de Ultrón', note: 'c04 escena 6: fondo bajo la composición SVG (el cielo dibujado se vuelve semitransparente).' }),
  location('complejo-avengers', 'Complejo de los Avengers', 'baja', ['c04'], [`${A1}/c04/fondo-complejo-avengers.jpg`], { version: 'Vista aérea (La era de Ultrón / Civil War)', note: 'c04 escena 7: la nueva base de los Avengers.' }),
  location('westview', 'Westview', 'baja', ['c07'], [`${A2}/c07/fondo-westview.jpg`], { version: 'WandaVision', note: 'c07 escena 5: fondo muy atenuado tras el televisor (sin archivo, fondo negro).' }),
  location('tva', 'Sede de la TVA', 'baja', ['c08'], [`${A2}/c08/fondo-tva.jpg`], { version: 'Loki (temporada 1)', note: 'c08 escena 2: fondo atenuado tras la terminal de Fio.' }),
  location('ciudadela-fin-del-tiempo', 'La Ciudadela al Final del Tiempo', 'baja', ['c08'], [`${A2}/c08/ciudadela.jpg`], { version: 'Loki (temporada 1)', focus: '50% 35%', note: 'c08 escena 17: sustituye a la ilustración de la Ciudadela (misma animación de entrada).' }),
  location('arbol-multiversal', 'El árbol multiversal (Yggdrasil)', 'baja', ['c10'], [`${A2}/c10/fondo-arbol-multiversal.jpg`], { version: 'Loki (temporada 2)', note: 'c10 escena 27: fondo tras el árbol 3D interactivo.' }),
  location('el-vacio', 'El Vacío', 'baja', ['c11'], [`${A2}/c11/fondo-vacio.jpg`], { version: 'Deadpool & Wolverine', note: 'c11 escena 17 («Los habitantes del Vacío»): fondo atenuado. La escena 14 no lo usa porque su ilustración interactiva cubre todo el escenario.' }),
  location('cerebro', 'Cerebro', 'baja', ['c15'], [`${A4}/c15/fondo-cerebro.jpg`], { version: 'Sala esférica (películas de X-Men)', note: 'c15 escena 8: fondo atenuado tras el escáner.' }),
  location('latveria', 'Latveria', 'baja', ['c17'], [`${A5}/c17/latveria.jpg`], { version: 'Ilustración (castillo y pueblo)', note: 'c17 escena 3: sustituye al castillo dibujado (misma animación).' }),
  location('talokan', 'Talokan', 'baja', ['c13'], [`${A3}/c13/cast/talokan.jpg`], { ratio: '3:4', resolution: '900×1200', note: 'Ficha del archivo de civilizaciones de c13 (escena 25). Sin archivo, monograma.' }),
]

/* ─────────────── Fotogramas de revelaciones (shared/stills, 16:9) ─────────────── */
const STILLS: LibraryAsset[] = [
  still('steve-rogers-will-return', 'Avance «Steve Rogers Will Return»', 'alta', ['c18', 'c20'], [`${A5}/c18/steve-rogers-will-return.jpg`, `${A5}/c20/avances/steve-rogers-will-return.jpg`], { batch: 5, version: 'Material promocional oficial (Marvel Entertainment)', note: 'c18 escena 10 (sustituye a la casa y la moto provisionales) y miniatura del avance en c20.' }),
  still('sdcc-2024-anuncio', 'Anuncio de Robert Downey Jr. en la SDCC 2024', 'alta', ['c17'], [`${A5}/c17/sdcc-2024.jpg`], { batch: 5, version: 'Fotografía oficial del panel (27/07/2024)', note: 'c17 escena 21: sustituye a la recreación provisional.' }),
  still('encore-loki', 'Adelanto de Encore · Loki en casa de Steve', 'alta', ['c18', 'c20'], [`${A5}/c18/encore-loki.jpg`], { batch: 5, status: 'condicional', note: 'Solo si Marvel publica la imagen oficial (Loki · Steve · Peggy). Cubre la escena 12 de c18; c20 escena 17 la reutiliza.' }),
  still('encore-tva', 'Adelanto de Encore · la TVA', 'alta', ['c18', 'c20'], [`${A5}/c18/encore-tva.jpg`], { batch: 5, status: 'condicional', note: 'Solo si se publica (Mobius, Casey, OB). Fondo al 20 % en c18 escena 14.' }),
  still('encore-doom-banner', 'Adelanto de Encore · Doom y Bruce Banner', 'alta', ['c18', 'c20'], [`${A5}/c18/encore-doom-banner.jpg`], { batch: 5, status: 'condicional', note: 'Solo si se publica. Fondo al 30 % en c18 escena 16.' }),
  still('loki-proposito-glorioso', 'Loki ante el Telar Temporal', 'media', ['c10'], [`${A2}/c10/proposito-glorioso.jpg`], { batch: 5, version: 'Loki T2 · final', note: 'c10 escena 25: oscuro; si falta se ve la versión dibujada.' }),
  still('logan-tumba', 'La tumba de Logan', 'media', ['c11'], [`${A2}/c11/tumba-logan.jpg`], { batch: 5, version: 'Logan (2017)', note: 'c11 escena 7: la cruz girada en forma de X; sustituye al dibujo animado.' }),
  still('first-steps-doom-mitad-creditos', 'Doom en la mitad de créditos de First Steps', 'media', ['c16', 'c17'], [`${A4}/c16/doom-mitad-creditos.jpg`], { batch: 5, note: 'c16 escena 28 y c17 escena 23: sustituye a la figura y la máscara propias.' }),
  still('endgame-baile', 'Endgame · el baile final', 'media', ['c18'], [`${A5}/c18/endgame-baile.jpg`], { batch: 5, note: 'c18 escena 7.' }),
  still('endgame-banco', 'Endgame · Steve en el banco junto al lago', 'media', ['c18'], [`${A5}/c18/endgame-banco.jpg`], { batch: 5, note: 'c18 escena 8.' }),
  still('endgame-plataforma', 'Endgame · la plataforma cuántica', 'media', ['c18'], [`${A5}/c18/endgame-plataforma.jpg`], { batch: 5, note: 'c18 escena 4: fondo al 25 %.' }),
  still('wakanda-forever-funeral', 'Wakanda Forever · el funeral', 'media', ['c13'], [`${A3}/c13/funeral.jpg`], { batch: 5, note: 'c13 escena 2: fotograma respetuoso, tonos blancos, baja opacidad.' }),
  still('deadpool-wolverine-familia', 'Deadpool & Wolverine · la familia en casa', 'baja', ['c11'], [`${A2}/c11/familia.jpg`], { note: 'c11 escena 26: sustituye al comedor dibujado (cálido).' }),
  still('avance-official-trailer', 'Miniatura · Avengers: Doomsday Official Trailer', 'baja', ['c20'], [`${A5}/c20/avances/official-trailer.jpg`], { note: 'Miniatura del avance en c20 (escenas 18–19).' }),
  still('avance-special-look', 'Miniatura · Avengers: Doomsday Special Look', 'baja', ['c20'], [`${A5}/c20/avances/special-look.jpg`]),
  still('avance-the-return', 'Miniatura · Avengers: Doomsday The Return', 'baja', ['c20'], [`${A5}/c20/avances/the-return.jpg`]),
  still('avance-final-trailer', 'Miniatura · Avengers: Doomsday Final Trailer', 'baja', ['c20'], [`${A5}/c20/avances/final-trailer.jpg`]),
  still('avance-sdcc-2026', 'Miniatura · adelanto exclusivo de Comic-Con 2026', 'baja', ['c20'], [`${A5}/c20/avances/sdcc-2026.jpg`], { status: 'no-disponible', note: 'Exclusivo del Hall H: no hay imagen pública. No buscar.' }),
  still('avance-encore-look', 'Miniatura · adelanto exclusivo de Encore', 'baja', ['c20'], [`${A5}/c20/avances/encore-look.jpg`], { status: 'no-disponible', note: 'Proyectado solo en cines: no hay imagen pública. No buscar.' }),
]

/* ─────────────── Pósteres (shared/posters, 2:3) ─────────────── */
const POSTERS: LibraryAsset[] = [
  poster('avengers-doomsday-final', 'Avengers: Doomsday · póster final (máscara de Doom)', 'alta', ['c20'], [`${A5}/c20/poster-final.jpg`], { batch: 6, version: 'Póster oficial del 23/11/2026', note: 'c20 escena 33: fondo al 15 %.' }),
  poster('deadpool', 'Deadpool (2016)', 'media', ['c11'], [`${A2}/c11/posters/deadpool.jpg`], { batch: 6 }),
  poster('deadpool-2', 'Deadpool 2 (2018)', 'media', ['c11'], [`${A2}/c11/posters/deadpool-2.jpg`], { batch: 6 }),
  poster('logan', 'Logan (2017)', 'media', ['c11'], [`${A2}/c11/posters/logan.jpg`], { batch: 6 }),
  poster('deadpool-wolverine', 'Deadpool & Wolverine (2024)', 'media', ['c11'], [`${A2}/c11/posters/deadpool-wolverine.jpg`], { batch: 6 }),
  poster('shang-chi--poster', 'Shang-Chi y la leyenda de los diez anillos (2021)', 'media', ['c12'], [`${A3}/c12/posters/shang-chi.jpg`], { batch: 6 }),
  poster('thor-love-and-thunder', 'Thor: Love and Thunder (2022)', 'media', ['c12'], [`${A3}/c12/posters/thor-love-and-thunder.jpg`], { batch: 6 }),
  poster('guardianes-vol-3', 'Guardianes de la Galaxia Vol. 3 (2023)', 'media', ['c12'], [`${A3}/c12/posters/guardianes-vol-3.jpg`], { batch: 6 }),
  poster('quantumania', 'Ant-Man and the Wasp: Quantumania (2023)', 'media', ['c12'], [`${A3}/c12/posters/quantumania.jpg`], { batch: 6 }),
  poster('she-hulk', 'She-Hulk: Attorney at Law (2022)', 'media', ['c12'], [`${A3}/c12/posters/she-hulk.jpg`], { batch: 6 }),
  poster('brave-new-world', 'Captain America: Brave New World (2025)', 'media', ['c12'], [`${A3}/c12/posters/brave-new-world.jpg`], { batch: 6 }),
  poster('x-men-2000', 'X-Men (2000)', 'media', ['c15'], [`${A4}/c15/posters/x1.jpg`], { batch: 6 }),
  poster('x2-2003', 'X2 (2003)', 'media', ['c15'], [`${A4}/c15/posters/x2.jpg`], { batch: 6 }),
  poster('x-men-the-last-stand-2006', 'X-Men: The Last Stand (2006)', 'media', ['c15'], [`${A4}/c15/posters/x3.jpg`], { batch: 6 }),
  poster('avengers-endgame-encore', 'Avengers: Endgame – Encore', 'media', ['c18'], [`${A5}/c18/endgame-encore-poster.jpg`], { batch: 6, note: 'c18 escena 11: esquina superior derecha.' }),
]

/* ─────────────── Cómics (shared/comics; solo copias autorizadas) ─────────────── */
const COMICS: LibraryAsset[] = [
  comic('fantastic-four-5-1962', 'Fantastic Four #5 (1962) · debut de Doctor Doom', 'media', ['c17'], [`${A5}/c17/comics/fantastic-four-5-1962.jpg`], { batch: 6, note: 'c17 escena 2: se recorta en una viñeta 3:5.' }),
  comic('secret-wars-1984-1', 'Marvel Super Heroes Secret Wars #1 (1984)', 'media', ['c19'], [`${A5}/c19/secret-wars-1984-1.jpg`], { batch: 6, note: 'c19 escena 2: sustituye a la composición propia.' }),
  comic('fantastic-four-annual-2-1964', 'Fantastic Four Annual #2 (1964)', 'baja', ['c17'], [`${A5}/c17/comics/fantastic-four-annual-2-1964.jpg`], { note: 'c17 escena 2: portada o viñeta.' }),
  comic('triumph-and-torment-1989', 'Doctor Strange and Doctor Doom: Triumph and Torment (1989)', 'baja', ['c17'], [`${A5}/c17/comics/triumph-and-torment-1989.jpg`], { note: 'c17 escena 13.' }),
  comic('secret-wars-1984-8', 'Secret Wars #8 (1984) · el traje negro', 'baja', ['c19'], [`${A5}/c19/secret-wars-1984-8.jpg`], { note: 'c19 escena 6.' }),
  comic('secret-wars-2015-reed-vs-doom', 'Secret Wars #9 (2015) · Reed contra Doom', 'baja', ['c19'], [`${A5}/c19/reed-vs-doom.jpg`], { ratio: '16:9', resolution: '1920×1080', note: 'c19 escena 33: viñeta autorizada, fondo atenuado.' }),
  comic('battleworld-mapa-2015', 'Mapa de Battleworld (Secret Wars, 2015)', 'baja', ['c19'], [`${A5}/c19/battleworld-mapa.jpg`], { ratio: '16:9', resolution: '1920×1080', focus: '78% 55%', note: 'c19 escena 24: panel vertical al 70 % (sustituye al trono); el punto focal centra el globo. BattleworldExplorer ya cubre el mapa conceptual.' }),
]

/* ─────────────── Objetos (shared/objects, PNG transparente) ─────────────── */
const GEMS: [string, string][] = [
  ['espacio', 'Gema del Espacio'],
  ['mente', 'Gema de la Mente'],
  ['realidad', 'Gema de la Realidad'],
  ['poder', 'Gema del Poder'],
  ['tiempo', 'Gema del Tiempo'],
  ['alma', 'Gema del Alma'],
]
const OBJECTS: LibraryAsset[] = [
  object('guantelete-infinito', 'Guantelete del Infinito', 'baja', ['c03', 'c05', 'c06', 'c18', 'c19'], [`${A1}/c03/guantelete.png`], { ratio: '400:560', resolution: '800×1120 PNG transparente', note: 'Vista del dorso. Los engastes se superponen encima: deben coincidir con el dibujo vectorial (puede requerir ajustar posiciones).' }),
  ...GEMS.map(([g, name]) => object(`gema-${g}`, name, 'baja', ['c03', 'c05', 'c06', 'c18', 'c19'], [`${A1}/c03/gema-${g}.png`], { resolution: '512×512 PNG transparente', note: 'La gema procedural (GemIcon) ya es el respaldo.' })),
  object('armadura-doom', 'Armadura de Doctor Doom', 'baja', ['c17'], [`${A5}/c17/armadura.png`], { ratio: '1:2', resolution: '600×1200 PNG transparente', note: 'Ilustración autorizada. Los marcadores usan armorModel.ts (prop `parts`): habrá que ajustar posiciones.' }),
  object('simbolo-x', 'Símbolo de los X-Men', 'baja', ['c15'], [`${A4}/c15/simbolo-x.png`], { resolution: '800×800 PNG transparente', note: 'c15 escenas 1 y 27. Sin archivo, símbolo propio.' }),
  object('vibranium', 'Vibranium', 'baja', ['c13'], [`${A3}/c13/cast/vibranium.jpg`], { ext: 'jpg', ratio: '3:4', resolution: '900×1200', note: 'Ficha del archivo de civilizaciones de c13. Sin archivo, monograma.' }),
]

/* ─────────────── Escenas en vídeo (shared/videos/clips; solo copias autorizadas) ─────────────── */
const V = 'videos'
const CLIPS: LibraryAsset[] = [
  clip('avengers-assemble', 'Endgame · «Avengers… assemble»', 'alta', ['c06'], [`${V}/acto-1/c06/avengers-assemble.mp4`], { batch: 7, note: 'c06 escena 17: botón «Ver la escena».' }),
  clip('loki-proposito-glorioso--escena', 'Loki T2 · propósito glorioso', 'alta', ['c10'], [`${V}/acto-2/c10/proposito-glorioso.mp4`], { batch: 7, note: 'c10 escena 25: Loki camina hacia el Telar.' }),
  clip('deadpool-wolverine-traje-amarillo', 'Deadpool & Wolverine · el traje amarillo', 'alta', ['c11'], [`${V}/acto-2/c11/traje-amarillo.mp4`], { batch: 7, note: 'c11 escena 13: botón «Ver la revelación».' }),
  clip('thunderbolts-nave-extradimensional', 'Thunderbolts* · la nave extradimensional (poscréditos)', 'alta', ['c14'], [`${V}/acto-3/c14/nave-extradimensional.mp4`], { batch: 7, note: 'c14 escena 25.' }),
  clip('the-marvels-mitad-creditos', 'The Marvels · Bestia (mitad de créditos)', 'alta', ['c15'], [`${V}/acto-4/c15/the-marvels-mitad-creditos.mp4`], { batch: 7, note: 'c15 escena 27.' }),
  clip('first-steps-mitad-creditos', 'First Steps · Doom (mitad de créditos)', 'alta', ['c16', 'c17'], [`${V}/acto-4/c16/first-steps-mitad-creditos.mp4`], { batch: 7, note: 'c16 escena 28 y c17 escena 23.' }),
  clip('sdcc-2024-anuncio--video', 'Anuncio de Robert Downey Jr. (SDCC 2024)', 'alta', ['c17'], [`${V}/acto-5/c17/sdcc-2024-anuncio.mp4`], { batch: 7, note: 'c17 escena 21: comprobar si Marvel lo publicó oficialmente.' }),
  clip('shang-chi-escena-creditos', 'Shang-Chi · la señal de los anillos (mitad de créditos)', 'media', ['c12'], [`${V}/acto-3/c12/anillos-escena-creditos.mp4`], { batch: 7, note: 'c12 escena 6.' }),
  clip('quantumania-consejo-de-kangs', 'Quantumania · el Consejo de Kangs', 'media', ['c12'], [`${V}/acto-3/c12/consejo-de-kangs.mp4`], { batch: 7, note: 'c12 escena 14.' }),
  clip('brave-new-world-advertencia-leader', 'Brave New World · la advertencia de The Leader', 'media', ['c12'], [`${V}/acto-3/c12/advertencia-leader.mp4`], { batch: 7, note: 'c12 escena 23 (poscréditos).' }),
  clip('wakanda-forever-escena-creditos', "Wakanda Forever · el hijo de T'Challa", 'media', ['c13'], [`${V}/acto-3/c13/escena-creditos.mp4`], { batch: 7, note: 'c13 escena 24 (mitad de créditos).' }),
  clip('endgame-baile--escena', 'Endgame · el baile final', 'media', ['c18'], [`${V}/acto-5/c18/endgame-baile.mp4`], { batch: 7, note: 'c18 escena 7: botón «Ver el baile».' }),
  clip('endgame-escudo-sam', 'Endgame · Steve entrega el escudo a Sam', 'media', ['c18'], [`${V}/acto-5/c18/endgame-escudo-sam.mp4`], { batch: 7, note: 'c18 escena 8: botón «Ver la escena del escudo».' }),
  clip('loki-orientacion-miss-minutes', 'Loki T1 · vídeo de orientación de Miss Minutes', 'baja', ['c08'], [`${V}/acto-2/c08/orientacion-miss-minutes.mp4`], { note: 'c08 escena 2.' }),
  clip('deadpool-wolverine-entrevista-happy', 'Deadpool & Wolverine · entrevista con Happy Hogan', 'baja', ['c11'], [`${V}/acto-2/c11/entrevista-happy.mp4`], { note: 'c11 escena 4.' }),
  clip('brave-new-world-red-hulk', 'Brave New World · Red Hulk', 'baja', ['c12'], [`${V}/acto-3/c12/red-hulk.mp4`], { note: 'c12 escena 21.' }),
  clip('wakanda-forever-expedicion', 'Wakanda Forever · la expedición atacada', 'baja', ['c13'], [`${V}/acto-3/c13/expedicion.mp4`], { note: 'c13 escena 5.' }),
  clip('wakanda-forever-enfrentamiento-final', 'Wakanda Forever · Shuri contra Namor', 'baja', ['c13'], [`${V}/acto-3/c13/enfrentamiento-final.mp4`], { note: 'c13 escena 20.' }),
  clip('thunderbolts-rueda-de-prensa', 'Thunderbolts* · la rueda de prensa', 'baja', ['c14'], [`${V}/acto-3/c14/rueda-de-prensa.mp4`], { note: 'c14 escena 21.' }),
  clip('origen-universo', 'Montaje de fondo · nacimiento del universo', 'baja', ['c03'], [`${V}/acto-1/c03/origen-universo.mp4`], { resolution: 'MP4 H.264 sin audio, 10–20 s en bucle, oscuro', note: 'c03 escena 1. La atmósfera Three.js ya cumple.' }),
  clip('doomsday-apertura', 'Montaje de fondo · apertura del informe final', 'baja', ['c20'], [`${V}/acto-5/c20/apertura.mp4`], { resolution: 'MP4 H.264 sin audio (fragmentos autorizados)', note: 'c20 escena 1: al 30 %.' }),
]

/* ─────────────── Avances (shared/videos/trailers) ───────────────
   Con `youtube` verificado no hace falta archivo: VideoSlot y TrailerPlayer
   cargan el reproductor oficial bajo demanda. La copia local solo sirve para
   presentar sin conexión. Ids comprobados por oEmbed el 03/12/2026
   (autor: Marvel Entertainment). */
const TRAILERS: LibraryAsset[] = [
  trailer('steve-rogers-will-return--avance', 'Steve Rogers Will Return | Avengers: Doomsday', 'alta', ['c18', 'c20'], [`${V}/acto-5/c18/steve-rogers-will-return.mp4`, `${V}/acto-5/c20/steve-rogers-will-return.mp4`], { batch: 7, youtube: 'UiMg566PREA', note: 'c18 escena 10 y galería de c20.' }),
  trailer('avengers-doomsday-final-trailer', 'Avengers: Doomsday | Final Trailer', 'alta', ['c20'], [`${V}/acto-5/c20/final-trailer.mp4`], { batch: 7, youtube: 'hGaXQ8L_Z28', note: 'Título de la versión del Reino Unido («In UK Cinemas December 16»). c20 escenas 18–19.' }),
  trailer('avengers-endgame-encore-trailer', 'Avengers Endgame: Encore | Official Trailer', 'alta', ['c18'], [`${V}/acto-5/c18/endgame-encore-trailer.mp4`], { batch: 7, youtube: 'L2NAh3CIdig', note: 'c18 escena 11.' }),
  trailer('avengers-doomsday-official-trailer', 'Avengers: Doomsday | Official Trailer', 'media', ['c20'], [`${V}/acto-5/c20/official-trailer.mp4`], { note: 'Id de YouTube sin verificar: añadirlo aquí y en trailers.ts cuando se confirme.' }),
  trailer('avengers-doomsday-special-look', 'Avengers: Doomsday | Special Look', 'media', ['c20'], [`${V}/acto-5/c20/special-look.mp4`], { note: 'Id de YouTube sin verificar.' }),
  trailer('avengers-doomsday-the-return', 'Avengers: Doomsday | The Return', 'media', ['c20'], [`${V}/acto-5/c20/the-return.mp4`], { note: 'Id de YouTube sin verificar.' }),
  trailer('avengers-doomsday-sdcc-2026', 'Adelanto exclusivo de Comic-Con 2026 (Hall H)', 'baja', ['c20'], [`${V}/acto-5/c20/sdcc-2026.mp4`], { status: 'no-disponible', note: 'Exclusivo del panel: no existe públicamente. No sustituir por filtraciones.' }),
  trailer('avengers-doomsday-encore-look', 'Adelanto ampliado exclusivo de Encore', 'baja', ['c20'], [`${V}/acto-5/c20/encore-look.mp4`], { status: 'no-disponible', note: 'Proyectado solo en cines: no existe públicamente. No sustituir por filtraciones.' }),
]

/* ─────────────── Música (shared/music): 34 piezas → 10 atmósferas ───────────────
   Los silencios (`music: null` y los que gestionan c19–c20) no pasan por aquí
   y se conservan. Bucle o «una vez» lo decide cada escena. Sin archivo: dron
   sintetizado (o silencio en las piezas de una vez). Solo música con licencia
   libre o adquirida: nunca bandas sonoras de las películas. */
const M = 'music'
const MUSIC: LibraryAsset[] = [
  music('heroica', 'Atmósfera heroica', 'media', ['intro', 'menu', 'c01', 'c02', 'c11', 'c12', 'c15'], [`${M}/acto-1/c01-tema.mp3`, `${M}/acto-1/c02-tema.mp3`, `${M}/acto-2/c11-tema.mp3`, `${M}/acto-3/c12-tema.mp3`, `${M}/acto-4/c15-tema.mp3`], { batch: 8, playback: 'bucle', note: 'También la música de bienvenida y del menú (AUDIO_LIBRARY.music.intro / menu apuntan directamente a este archivo).' }),
  music('epica', 'Atmósfera épica', 'media', ['c05', 'c06', 'c09', 'c13', 'c20'], [`${M}/acto-1/c05-tema.mp3`, `${M}/acto-1/c06-tema.mp3`, `${M}/acto-2/c09-tema.mp3`, `${M}/acto-3/c13-tema.mp3`, `${M}/acto-5/c20-final.mp3`], { batch: 8, playback: 'bucle' }),
  music('emocional-perdida', 'Atmósfera emocional · pérdida', 'media', ['c04', 'c05', 'c06'], [`${M}/acto-1/c04-siberia.mp3`, `${M}/acto-1/c05-vormir.mp3`, `${M}/acto-1/c06-vormir.mp3`], { batch: 8, playback: 'una vez', note: 'Piano o cuerdas, 1–2 min. Suena una vez; la escena silencia la música general.' }),
  music('emocional-nostalgia', 'Atmósfera emocional · nostalgia (años 40)', 'media', ['c06', 'c18', 'c20'], [`${M}/acto-1/c06-iron-man.mp3`, `${M}/acto-5/c18-tema.mp3`, `${M}/acto-5/c20-personal.mp3`], { batch: 8, playback: 'bucle y una vez', note: 'Una vez en c06 escena 19 («Yo soy Iron Man», muy baja); en bucle y baja (musicLevel 0,5) en c06 escena 20 «El legado»; en bucle en c18 y c20.' }),
  music('misteriosa', 'Atmósfera misteriosa', 'media', ['c07', 'c17'], [`${M}/acto-2/c07-tema.mp3`, `${M}/acto-5/c17-mistico.mp3`], { batch: 8, playback: 'bucle' }),
  music('temporal', 'Atmósfera temporal (TVA, retro, relojes)', 'media', ['c06', 'c08', 'c10', 'c11'], [`${M}/acto-2/c08-tema.mp3`, `${M}/acto-2/c10-tema.mp3`], { batch: 8, playback: 'bucle', note: 'También c06 escena 26 (gancho al Acto II, ruta de c08) y c11 escenas 8–11 (TVA, ruta de c10).' }),
  music('cosmica', 'Atmósfera cósmica', 'media', ['c03', 'c05', 'c19'], [`${M}/acto-1/c03-tema.mp3`, `${M}/acto-1/c05-esperanza.mp3`, `${M}/acto-5/c19-renacimiento.mp3`], { batch: 8, playback: 'bucle' }),
  music('amenazante', 'Atmósfera amenazante', 'media', ['c04', 'c14', 'c16', 'c18', 'c19', 'c20'], [`${M}/acto-1/c04-tema.mp3`, `${M}/acto-3/c14-tema.mp3`, `${M}/acto-4/c16-galactus.mp3`, `${M}/acto-5/c18-amenaza.mp3`, `${M}/acto-5/c19-colapso.mp3`, `${M}/acto-5/c20-informe.mp3`, `${M}/acto-5/c20-operaciones.mp3`], { batch: 8, playback: 'bucle', note: 'c20 escenas 1–21 (informe → operaciones) no se reinician: playMusic compara la ruta resuelta.' }),
  music('imperial', 'Atmósfera imperial', 'media', ['c17', 'c19'], [`${M}/acto-5/c17-tema.mp3`, `${M}/acto-5/c19-battleworld.mp3`], { batch: 8, playback: 'bucle' }),
  music('retrofuturista', 'Atmósfera retrofuturista', 'media', ['c16', 'c19'], [`${M}/acto-4/c16-tema.mp3`, `${M}/acto-5/c19-clasico.mp3`], { batch: 8, playback: 'bucle' }),
]

/* ─────────────── Efectos (shared/sfx) ───────────────
   17 efectos con archivo recomendado (6 en el núcleo) + los 10 globales de
   interfaz, que pueden quedarse sintetizados. Los demás efectos de capítulo
   siguen sintetizados (SYNTH_SFX). */
const S = 'sfx'
const UI_SFX: [string, string][] = [
  ['hover', 'Interfaz · paso del cursor'],
  ['select', 'Interfaz · selección'],
  ['whoosh', 'Transición'],
  ['reveal', 'Revelación'],
  ['correcto', 'Respuesta correcta'],
  ['error', 'Respuesta incorrecta'],
  ['arranque', 'Arranque de HUD y simulaciones'],
  ['escaneo', 'Escaneo de interfaz'],
  ['desbloqueo', 'Desbloqueo / logro'],
  ['alarma', 'Alarma'],
]
const SFX: LibraryAsset[] = [
  sfx('doom', 'Sello sonoro de Doctor Doom', 'media', ['c16', 'c17', 'c18', 'c19', 'c20'], [`${S}/c16/doom.mp3`, `${S}/c17/doom.mp3`], { batch: 9, playback: 'una vez', note: 'Unifica el duplicado c16 / c17 (c18–c20 reutilizan el de c17). 7,1 s, golpe a 0,1 s y cola grave; −16 LUFS. Respaldo: thunder.' }),
  sfx('llamada-puerta', 'Llamada a la puerta', 'media', ['c18'], [`${S}/c18/llamada-puerta.mp3`], { batch: 9, playback: 'una vez', note: 'Loki llama a la puerta de Steve. Cinco golpes en 1,6 s; −16 LUFS. Respaldo: impact.' }),
  sfx('garras', 'Garras de Wolverine', 'media', ['c11'], [`${S}/c11/garras.mp3`], { batch: 9, playback: 'una vez', note: '1,75 s, ataque a 0,1 s; −17 LUFS. Respaldo: impact.' }),
  sfx('reloj', 'Tictac de reloj de época', 'baja', ['c18'], [`${S}/c18/reloj.mp3`], { batch: 9, playback: 'una vez', note: 'Ocho tics (uno por segundo, 8,1 s); −22 LUFS, de fondo. Respaldo: scan.' }),
  sfx('tocadiscos', 'Tocadiscos', 'baja', ['c18'], [`${S}/c18/tocadiscos.mp3`], { batch: 9, playback: 'una vez', note: 'Crepitar de vinilo, 9,8 s; −29 LUFS con limitador, de fondo. Respaldo: reveal.' }),
  sfx('latido', 'Latido', 'baja', ['c16'], [`${S}/c16/latido.mp3`], { batch: 9, playback: 'una vez', note: 'Cuatro latidos dobles (6,5 s, el primero al instante); −18 LUFS. Respaldo: reveal.' }),
  sfx('proyector', 'Proyector de cine', 'baja', ['c18'], [`${S}/c18/proyector.mp3`], { playback: 'una vez', note: 'Respaldo: whoosh.' }),
  sfx('habitacion-ambiente', 'Ambiente de habitación tranquila', 'baja', ['c16'], [`${S}/c16/habitacion-ambiente.mp3`], { playback: 'una vez', note: 'c16 escena 27. SIN respaldo: sin archivo, silencio.' }),
  sfx('trueno', 'Trueno cinematográfico', 'baja', ['global', 'c12', 'c19'], [`${S}/c12/trueno-thor.mp3`, `${S}/c19/martillo.mp3`], { playback: 'una vez', note: 'También el efecto global `thunder` (AUDIO_LIBRARY.sfx.thunder).' }),
  sfx('impacto', 'Impacto cinematográfico', 'baja', ['global', 'c17', 'c19'], [`${S}/c19/golpe-comic.mp3`, `${S}/c17/explosion.mp3`, `${S}/c17/forja.mp3`], { playback: 'una vez', note: 'También el efecto global `impact`.' }),
  sfx('agua', 'Agua', 'baja', ['c13'], [`${S}/c13/agua.mp3`], { playback: 'una vez', note: 'Respaldo: whoosh.' }),
  sfx('the-void', 'The Void', 'baja', ['c14'], [`${S}/c14/the-void.mp3`], { playback: 'una vez', note: 'Respaldo: thunder.' }),
  sfx('galactus--sonido', 'Galactus', 'baja', ['c16'], [`${S}/c16/galactus.mp3`], { playback: 'una vez', note: 'Respaldo: thunder.' }),
  sfx('energia-cosmica', 'Energía cósmica', 'baja', ['c17', 'c19'], [`${S}/c17/energia-cosmica.mp3`, `${S}/c19/energia-cosmica.mp3`], { playback: 'una vez', note: 'Unifica el duplicado c17 / c19.' }),
  sfx('rugido', 'Rugido (Red Hulk)', 'baja', ['c12'], [`${S}/c12/red-hulk.mp3`], { playback: 'una vez', note: 'Respaldo: impact.' }),
  sfx('phoenix', 'Phoenix', 'baja', ['c15'], [`${S}/c15/phoenix.mp3`], { playback: 'una vez', note: 'Respaldo: thunder.' }),
  sfx('compuerta', 'Compuerta / golpe metálico', 'baja', ['c13', 'c14'], [`${S}/c14/compuerta.mp3`, `${S}/c13/choque.mp3`], { playback: 'una vez', note: 'Respaldo: impact.' }),
  ...UI_SFX.map(([id, name]) => sfx(id, name, 'baja', ['global'], [], { playback: 'una vez', note: 'Efecto global de AUDIO_LIBRARY (ruta directa, sin alias). La síntesis actual encaja: archivo opcional.' })),
]

/** Catálogo completo de la biblioteca compartida. */
export const ASSET_LIBRARY: LibraryAsset[] = [...CHARACTERS, ...LOCATIONS, ...STILLS, ...POSTERS, ...COMICS, ...OBJECTS, ...CLIPS, ...TRAILERS, ...MUSIC, ...SFX]

/** Rutas por defecto de AUDIO_LIBRARY (src/data/audio.ts). */
export const DEFAULT_AUDIO = {
  music: { intro: 'shared/music/heroica.mp3', menu: 'shared/music/heroica.mp3' },
  sfx: {
    hover: 'shared/sfx/hover.mp3',
    select: 'shared/sfx/select.mp3',
    whoosh: 'shared/sfx/whoosh.mp3',
    impact: 'shared/sfx/impacto.mp3',
    reveal: 'shared/sfx/reveal.mp3',
    correct: 'shared/sfx/correcto.mp3',
    wrong: 'shared/sfx/error.mp3',
    boot: 'shared/sfx/arranque.mp3',
    thunder: 'shared/sfx/trueno.mp3',
    scan: 'shared/sfx/escaneo.mp3',
    unlock: 'shared/sfx/desbloqueo.mp3',
    alarm: 'shared/sfx/alarma.mp3',
  },
} as const

/* ─────────────── Rutas conocidas sin archivo compartido ─────────────── */

/** Efectos de capítulo que se quedan sintetizados (ruta original, respaldo). Un archivo en la ruta original sigue funcionando. */
export const SYNTH_SFX: [string, string][] = [
  ['sfx/c11/interferencia.mp3', 'alarm'], ['sfx/c11/tempad.mp3', 'whoosh'], ['sfx/c11/time-ripper.mp3', 'thunder'],
  ['sfx/c12/anillos.mp3', 'whoosh'], ['sfx/c12/encoger.mp3', 'whoosh'], ['sfx/c12/onda-anillos.mp3', 'thunder'], ['sfx/c12/reclutamiento.mp3', 'unlock'], ['sfx/c12/senal.mp3', 'scan'],
  ['sfx/c13/hierba.mp3', 'reveal'], ['sfx/c13/holograma.mp3', 'scan'], ['sfx/c13/nanotecnologia.mp3', 'boot'], ['sfx/c13/sonar.mp3', 'scan'],
  ['sfx/c14/alarma.mp3', 'alarm'], ['sfx/c14/deteccion.mp3', 'scan'], ['sfx/c14/flash.mp3', 'select'], ['sfx/c14/sentry.mp3', 'reveal'],
  ['sfx/c15/carta-cargada.mp3', 'reveal'], ['sfx/c15/centinela.mp3', 'alarm'], ['sfx/c15/cerebro.mp3', 'scan'], ['sfx/c15/intercambio.mp3', 'whoosh'], ['sfx/c15/magnetismo.mp3', 'thunder'], ['sfx/c15/rayo-optico.mp3', 'impact'], ['sfx/c15/teletransporte.mp3', 'whoosh'], ['sfx/c15/transformacion.mp3', 'reveal'],
  ['sfx/c16/campo-fuerza.mp3', 'reveal'], ['sfx/c16/estirar.mp3', 'whoosh'], ['sfx/c16/fallo.mp3', 'alarm'], ['sfx/c16/herbie.mp3', 'boot'], ['sfx/c16/llamarada.mp3', 'whoosh'], ['sfx/c16/puente.mp3', 'scan'], ['sfx/c16/roca.mp3', 'impact'], ['sfx/c16/silver-surfer.mp3', 'whoosh'], ['sfx/c16/television.mp3', 'scan'],
  ['sfx/c17/doombot.mp3', 'scan'], ['sfx/c17/grimorio.mp3', 'whoosh'], ['sfx/c17/plataforma-temporal.mp3', 'whoosh'], ['sfx/c17/runa.mp3', 'reveal'], ['sfx/c17/tecnologia.mp3', 'boot'],
  ['sfx/c18/alerta-tva.mp3', 'alarm'], ['sfx/c18/colapso.mp3', 'thunder'], ['sfx/c18/portal-cuantico.mp3', 'whoosh'],
  ['sfx/c19/creacion.mp3', 'unlock'], ['sfx/c19/fractura.mp3', 'thunder'], ['sfx/c19/incursion.mp3', 'alarm'], ['sfx/c19/silencio.mp3', 'whoosh'], ['sfx/c19/trono.mp3', 'impact'],
  ['sfx/c20/acceso.mp3', 'boot'], ['sfx/c20/medalla.mp3', 'unlock'], ['sfx/c20/modulo.mp3', 'scan'], ['sfx/c20/revelacion.mp3', 'reveal'],
]

export interface ReservedPath {
  path: string
  reason: 'personal' | 'incognita' | 'descartado' | 'demo'
  note: string
}

/** Rutas que el código conoce pero que NO forman parte de la biblioteca (no se buscan ni se generan). */
export const RESERVED_PATHS: ReservedPath[] = [
  { path: `${A2}/c09/cast/fio.jpg`, reason: 'personal', note: 'Fio en el ejemplo multiversal de c09. Opcional: solo si el autor decide añadir una foto personal; nunca automáticamente.' },
  { path: `${A2}/c09/cast/fio-117.jpg`, reason: 'personal', note: 'Variante inventada de Fio (c09). Opcional y personal.' },
  { path: `${A5}/c18/cast/amenaza.jpg`, reason: 'incognita', note: 'Expediente «?» intencionado (amenaza desconocida): debe seguir siendo una incógnita. No llenar.' },
  { path: 'models/gema.glb', reason: 'descartado', note: 'Descartado del inventario activo: no hay GLTFLoader; se conserva la gema procedural de GemField.tsx.' },
  { path: 'models/guantelete.glb', reason: 'descartado', note: 'Solo mencionado en un comentario de Gauntlet.tsx; se conserva el guantelete vectorial.' },
  { path: 'images/acto-1/portada.jpg', reason: 'demo', note: 'Capítulo de prueba del motor (demo).' },
  { path: 'images/acto-1/escena.jpg', reason: 'demo', note: 'Capítulo de prueba del motor (demo).' },
  { path: 'videos/trailer.mp4', reason: 'demo', note: 'Capítulo de prueba del motor (demo).' },
  { path: 'sfx/chasquido.mp3', reason: 'demo', note: 'Ejemplo en un comentario de src/types/presentation.ts.' },
]
