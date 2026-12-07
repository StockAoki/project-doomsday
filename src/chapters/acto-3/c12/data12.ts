import { audio } from '../../../engine/audio'
import { createStore } from '../../../lib/createStore'
import { readJSON, writeJSON } from '../../../lib/storage'
import type { SfxName } from '../../../types/presentation'

/* ═══════════════════════════════════════════════════════════════
   Datos del Capítulo 12 (La nueva generación de Avengers).
   Shang-Chi · Thor: Love and Thunder · Guardians Vol. 3 ·
   Quantumania · She-Hulk · Captain America: Brave New World.
   Conexiones: LocalStorage doomsday:c12.
   ═══════════════════════════════════════════════════════════════ */

export interface C12State {
  /** Expedientes añadidos a la interfaz de reclutamiento a lo largo del capítulo. */
  files: string[]
  /** Escena 5: configuraciones de los anillos exploradas. */
  ringModes: string[]
  /** Escena 6: misterio de la señal de los anillos registrado (para el Acto V). */
  signalAt: number | null
  /** Escena 14: referencia al Consejo de Kangs y a la variante del reino adyacente. */
  councilAt: number | null
  /** Escena 20: conexiones descubiertas en el tablero de investigación. */
  links: string[]
  /** Escena 22: equipo ideal elegido por Fio (selección educativa, no oficial). */
  team: string[]
  teamAt: number | null
  /** Escena 23: advertencia de The Leader registrada (para el Acto V). */
  leaderAt: number | null
  /** Escena 26: capítulo terminado. */
  doneAt: number | null
}

const EMPTY: C12State = { files: [], ringModes: [], signalAt: null, councilAt: null, links: [], team: [], teamAt: null, leaderAt: null, doneAt: null }
export const c12 = createStore<C12State>({ ...EMPTY, ...readJSON<Partial<C12State>>('c12', EMPTY) })
c12.subscribe(() => writeJSON('c12', c12.get()))

type ListKey = 'files' | 'ringModes' | 'links'
export const addTo12 = (k: ListKey, id: string) => {
  const cur = c12.get()[k]
  if (!cur.includes(id)) c12.set({ [k]: [...cur, id] } as Partial<C12State>)
}
export const markOnce12 = (k: 'signalAt' | 'councilAt' | 'leaderAt' | 'doneAt') => {
  if (!c12.get()[k]) c12.set({ [k]: Date.now() } as Partial<C12State>)
}
export const TEAM_MAX = 6
export const toggleTeam = (id: string) => {
  const cur = c12.get().team
  if (cur.includes(id)) c12.set({ team: cur.filter((x) => x !== id) })
  else if (cur.length < TEAM_MAX) c12.set({ team: [...cur, id], teamAt: Date.now() })
}
export const clearTeam = () => c12.set({ team: [], teamAt: null })

/* ───────────── Identidad visual (Acto III) ───────────── */

export const BLUE = '#2F8BFF'
export const ICE = '#9FD0FF'
export const SILVER = '#C8D2E0'
export const NIGHT = '#030710'
export const CAP_RED = '#D6303A'
export const CAP_BLUE = '#2450B8'
export const GOLD = '#F2B53A'
export const ORANGE = '#FF8A2A'
export const RING_BLUE = '#58B6FF'
export const THUNDER = '#7FC4FF'
export const ASGARD_GOLD = '#E8C24A'
export const QUANTUM = '#E04AFF'
export const QUANTUM_TEAL = '#2FE0D0'
export const KANG = '#9A5BFF'
export const KANG_GREEN = '#5BE3A0'
export const GAMMA = '#5BD45B'
export const RED_HULK = '#FF3A2A'
export const INTEL = '#3FD7C0'
export const ADAM = '#B8C4D4'
export const VIBRANIUM = '#9A7BFF'
export const WAKANDA = '#8A4AFF'

export const PAL12 = {
  hero: { primary: '#1E6BFF', secondary: '#0A1430', accent: '#D3DCE8', glow: '#4DA3FF', base: '#04070F' },
  cap: { primary: '#2450B8', secondary: '#1A0608', accent: '#F2F4F8', glow: '#D6303A', base: '#05060C' },
  rings: { primary: '#B86A10', secondary: '#1A0C02', accent: '#FFD27A', glow: '#FF8A2A', base: '#070401' },
  ringsBlue: { primary: '#1A5AA8', secondary: '#04101C', accent: '#CFE8FF', glow: '#58B6FF', base: '#02050A' },
  talo: { primary: '#8A6A1A', secondary: '#0A1406', accent: '#FFE6A0', glow: '#F2B53A', base: '#040602' },
  thor: { primary: '#1A4AA8', secondary: '#0A0C1A', accent: '#F2D27A', glow: '#7FC4FF', base: '#03040A' },
  eternity: { primary: '#4A3A9A', secondary: '#0A0618', accent: '#F2E6FF', glow: '#B89AFF', base: '#030208' },
  guardians: { primary: '#A8461A', secondary: '#120A1A', accent: '#FFD0A0', glow: '#FF7A3A', base: '#050308' },
  quantum: { primary: '#7A1AA8', secondary: '#06101A', accent: '#C8FFF6', glow: '#E04AFF', base: '#04020A' },
  kang: { primary: '#5A2AA8', secondary: '#08061A', accent: '#D8FFE8', glow: '#9A5BFF', base: '#040309' },
  gamma: { primary: '#2A7A2A', secondary: '#061206', accent: '#D8FFD0', glow: '#5BD45B', base: '#020502' },
  red: { primary: '#A81A1A', secondary: '#1A0404', accent: '#FFD0C0', glow: '#FF3A2A', base: '#070101' },
  intel: { primary: '#1A6A6A', secondary: '#041210', accent: '#D0FFF6', glow: '#3FD7C0', base: '#020606' },
  ocean: { primary: '#1A4A7A', secondary: '#04101A', accent: '#E8F0FF', glow: '#8AB8E8', base: '#02050A' },
  wakanda: { primary: '#5A2AA8', secondary: '#140A04', accent: '#F2D27A', glow: '#8A4AFF', base: '#050208' },
}

/** Botón estándar del capítulo (plateado con brillo azul). */
export const btn12 = 'border px-[1cqw] py-[0.6cqh] font-hud text-[0.8cqw] font-bold uppercase tracking-[0.2em] text-white transition-colors hover:bg-white/10'

/* ───────────── Recursos opcionales (se usan solo si existen) ───────────── */

export const CAST_DIR = 'images/acto-3/c12/cast'

export const POSTERS = {
  shangChi: 'images/acto-3/c12/posters/shang-chi.jpg',
  loveThunder: 'images/acto-3/c12/posters/thor-love-and-thunder.jpg',
  gotg3: 'images/acto-3/c12/posters/guardianes-vol-3.jpg',
  quantumania: 'images/acto-3/c12/posters/quantumania.jpg',
  sheHulk: 'images/acto-3/c12/posters/she-hulk.jpg',
  bnw: 'images/acto-3/c12/posters/brave-new-world.jpg',
}

export const MEDIA = {
  ringsVideo: 'videos/acto-3/c12/anillos-escena-creditos.mp4',
  councilVideo: 'videos/acto-3/c12/consejo-de-kangs.mp4',
  leaderVideo: 'videos/acto-3/c12/advertencia-leader.mp4',
  redHulkVideo: 'videos/acto-3/c12/red-hulk.mp4',
  celestial: 'images/acto-3/c12/isla-celestial.jpg',
  talo: 'images/acto-3/c12/ta-lo.jpg',
  wakanda: 'images/acto-3/c12/wakanda.jpg',
}

/** Efectos propios del capítulo; sin archivo, suena el efecto sintetizado indicado. */
const SFX12: Record<string, [string, SfxName]> = {
  rings: ['sfx/c12/anillos.mp3', 'whoosh'],
  pulse: ['sfx/c12/onda-anillos.mp3', 'thunder'],
  signal: ['sfx/c12/senal.mp3', 'scan'],
  thunder: ['sfx/c12/trueno-thor.mp3', 'thunder'],
  shrink: ['sfx/c12/encoger.mp3', 'whoosh'],
  roar: ['sfx/c12/red-hulk.mp3', 'impact'],
  recruit: ['sfx/c12/reclutamiento.mp3', 'unlock'],
}
export const sfx12 = (k: keyof typeof SFX12) => {
  const [path, fb] = SFX12[k]
  audio.playClip(path, fb)
}

/* ───────────── Personajes (retrato opcional: images/acto-3/c12/cast/<id>.jpg) ───────────── */

export interface Person {
  id: string
  name: string
  mono: string
  color: string
}
const P = (id: string, name: string, mono: string, color: string): Person => ({ id, name, mono, color })

export const CAST: Record<string, Person> = {
  tony: P('tony-stark', 'Tony Stark', 'TS', '#E8523A'),
  steve: P('steve-rogers', 'Steve Rogers', 'SR', CAP_BLUE),
  natasha: P('natasha-romanoff', 'Natasha Romanoff', 'NR', '#C8323A'),
  clint: P('clint-barton', 'Clint Barton', 'CB', '#8A5AC8'),
  shang: P('shang-chi', 'Xu Shang-Chi', 'SC', GOLD),
  katy: P('katy', 'Katy', 'K', '#E8A0B8'),
  xialing: P('xialing', 'Xu Xialing', 'XL', '#E85A7A'),
  wenwu: P('wenwu', 'Xu Wenwu', 'WW', RING_BLUE),
  trevor: P('trevor-slattery', 'Trevor Slattery', 'TR', '#A89A8A'),
  wong: P('wong', 'Wong', 'WG', '#E8A040'),
  bruce: P('bruce-banner', 'Bruce Banner', 'BB', GAMMA),
  carol: P('carol-danvers', 'Carol Danvers', 'CD', '#E8C24A'),
  thor: P('thor', 'Thor', 'TH', THUNDER),
  jane: P('jane-foster', 'Jane Foster / Mighty Thor', 'JF', '#B8D8FF'),
  valkyrie: P('valkyrie', 'Valkyrie', 'VK', '#C8D2E0'),
  gorr: P('gorr', 'Gorr', 'GR', '#8A8A9A'),
  love: P('love', 'Love', 'LV', '#FFD8F0'),
  rocket: P('rocket', 'Rocket', 'RK', '#C88A4A'),
  gamora: P('gamora-2014', 'Gamora (de 2014)', 'GM', '#5BC88A'),
  scott: P('scott-lang', 'Scott Lang / Ant-Man', 'SL', '#E8323A'),
  hope: P('hope-van-dyne', 'Hope van Dyne / Wasp', 'HV', '#F2C23A'),
  cassie: P('cassie-lang', 'Cassie Lang', 'CL', '#7AA8FF'),
  hank: P('hank-pym', 'Hank Pym', 'HP', '#8AA8C8'),
  janet: P('janet-van-dyne', 'Janet van Dyne', 'JV', '#E8D27A'),
  kang: P('kang', 'Kang el Conquistador', 'KG', KANG),
  hwr: P('aquel-que-permanece', 'Aquel que Permanece', 'AP', '#B98AF2'),
  timely: P('victor-timely', 'Victor Timely', 'VT', '#C89A4A'),
  jen: P('jennifer-walters', 'Jennifer Walters / She-Hulk', 'JW', '#3AC86A'),
  skaar: P('skaar', 'Skaar', 'SK', '#6A9A4A'),
  sam: P('sam-wilson', 'Sam Wilson / Capitán América', 'SW', CAP_BLUE),
  joaquin: P('joaquin-torres', 'Joaquin Torres / Falcon', 'JT', '#C8D2E0'),
  ross: P('thaddeus-ross', 'Thaddeus Ross', 'TR', '#A8B4C8'),
  isaiah: P('isaiah-bradley', 'Isaiah Bradley', 'IB', '#E8B86A'),
  sterns: P('samuel-sterns', 'Samuel Sterns / The Leader', 'SS', GAMMA),
  betty: P('betty-ross', 'Betty Ross', 'BR', '#E8C8B8'),
  strange: P('doctor-strange', 'Doctor Strange', 'DS', '#E0502A'),
  tchalla: P('tchalla', "T'Challa / Black Panther", 'TC', WAKANDA),
}

/* ───────────── Interfaz de reclutamiento (selección EDUCATIVA, no oficial) ───────────── */

export interface Recruit {
  id: string
  who: Person
  role: string
  /** Escena del capítulo donde se añade su expediente. */
  at: string
}

export const RECRUITS: Recruit[] = [
  { id: 'sam', who: CAST.sam, role: 'Capitán América', at: 'Escena 16' },
  { id: 'joaquin', who: CAST.joaquin, role: 'Falcon', at: 'Escena 17' },
  { id: 'shang', who: CAST.shang, role: 'Maestro de los diez anillos', at: 'Escena 2' },
  { id: 'thor', who: CAST.thor, role: 'Dios del Trueno', at: 'Escena 7' },
  { id: 'scott', who: CAST.scott, role: 'Ant-Man', at: 'Escena 11' },
  { id: 'hope', who: CAST.hope, role: 'Wasp', at: 'Escena 11' },
  { id: 'bruce', who: CAST.bruce, role: 'Hulk', at: 'Escena 15' },
  { id: 'strange', who: CAST.strange, role: 'Hechicero', at: 'Escena 23' },
  { id: 'carol', who: CAST.carol, role: 'Captain Marvel', at: 'Escena 6' },
]
export const RECRUIT_BY_ID = Object.fromEntries(RECRUITS.map((r) => [r.id, r])) as Record<string, Recruit>
