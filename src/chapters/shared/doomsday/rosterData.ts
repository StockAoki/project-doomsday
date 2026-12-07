/* ═══════════════════════════════════════════════════════════════
   DoomsdayRoster · FUENTE ÚNICA de personajes del Capítulo 20.
   La usan el directorio (escena 14), las escenas de equipos
   (5–13), el centro de operaciones, «Forma tu equipo» y las
   estadísticas finales. Cada personaje aparece UNA sola vez,
   aunque pertenezca a varias agrupaciones.

   Fuentes oficiales (consultadas el 03/12/2026):
   · DISNEY_UK  → Disney UK Press, «Final trailer and poster for
     Avengers: Doomsday are here» (23/11/2026): lista de reparto.
   · DISNEY_PLUS → Explore Disney+, guía «Avengers: Doomsday»
     (revisada el 01/12/2026): personajes de cada actor.
   · DISNEY_MOVIES → movies.disney.com/avengers-doomsday (ficha
     oficial, sin fecha): pies de foto con personajes.
   · ENCORE → The Walt Disney Company (29/09/2026): adelanto
     exclusivo mostrado con Avengers: Endgame – Encore.
   · SDCC → The Walt Disney Company (25/07/2026): Comic-Con 2026.
   · CAST_2025 → anuncio del reparto (26/03/2025).
   El reparto registrado NO es necesariamente completo.
   Haber salido en una película anterior NO prueba la aparición.
   ═══════════════════════════════════════════════════════════════ */

export type RosterGroup = 'avengers' | 'newav' | 'wakanda' | 'talokan' | 'xmen' | 'ff' | 'tva' | 'doom' | 'key'
export type Ability = 'liderazgo' | 'ciencia' | 'magia' | 'cosmico' | 'fuerza' | 'tecnologia' | 'tiempo' | 'mutacion'
/** confirmed: anunciado oficialmente · important: clave para entender la historia, sin anuncio · unconfirmed: sin anuncio oficial. */
export type RosterStatus = 'confirmed' | 'important' | 'unconfirmed'

export interface RosterEntry {
  id: string
  name: string
  actor?: string
  /** Aviso sobre el actor o el personaje (p. ej. personaje no indicado por la fuente). */
  note?: string
  groups: RosterGroup[]
  universe: string
  abilities: Ability[]
  status: RosterStatus
  source: string
  /** Fecha de confirmación o de la última revisión. */
  date: string
  /** Capítulo donde se explicó (id del registro). */
  chapter: string
  situation: string
  color: string
  /** Retrato opcional ya inventariado en ASSETS.md (public/assets/<dir>/<file>.jpg). */
  portrait: { dir: string; file: string }
  mono: string
}

export const GROUP_LABEL: Record<RosterGroup, string> = {
  avengers: 'Avengers',
  newav: 'Nuevos Avengers',
  wakanda: 'Wakanda',
  talokan: 'Talokan',
  xmen: 'X-Men',
  ff: 'Cuatro Fantásticos',
  tva: 'Loki y la TVA',
  doom: 'Doctor Doom',
  key: 'Personajes clave',
}

export const ABILITY_LABEL: Record<Ability, string> = {
  liderazgo: 'Liderazgo',
  ciencia: 'Ciencia',
  magia: 'Magia',
  cosmico: 'Poder cósmico',
  fuerza: 'Fuerza',
  tecnologia: 'Tecnología',
  tiempo: 'Exploración temporal',
  mutacion: 'Mutación',
}

export const STATUS_LABEL: Record<RosterStatus, { label: string; color: string }> = {
  confirmed: { label: 'Confirmado oficialmente', color: '#34D399' },
  important: { label: 'Importante para comprender la historia', color: '#F2B53A' },
  unconfirmed: { label: 'Aparición sin confirmar', color: '#9AA6B8' },
}

const C12 = 'images/acto-3/c12/cast'
const C13 = 'images/acto-3/c13/cast'
const C14 = 'images/acto-3/c14/cast'
const C15 = 'images/acto-4/c15/cast'
const C16 = 'images/acto-4/c16/cast'
const C10 = 'images/acto-2/c10/cast'
const C18 = 'images/acto-5/c18/cast'
const C09 = 'images/acto-2/c09/cast'
const C11 = 'images/acto-2/c11/cast'

const DISNEY_UK = 'Disney UK Press · tráiler final (23/11/2026)'
const DISNEY_PLUS = 'Guía oficial de Disney+ (revisada el 01/12/2026)'
const DISNEY_MOVIES = 'Ficha oficial movies.disney.com (consultada el 03/12/2026)'
const ENCORE = 'The Walt Disney Company · adelanto de Endgame: Encore (29/09/2026)'
const OFFICIAL = `${DISNEY_UK} · ${DISNEY_PLUS}`
const DATE = '01/12/2026 · revisado 03/12/2026'

const R = (e: Omit<RosterEntry, 'mono'> & { mono?: string }): RosterEntry => ({
  ...e,
  mono:
    e.mono ??
    e.name
      .split(/[ /]+/)
      .filter((w) => /^[A-ZÁÉÍÓÚ]/.test(w))
      .slice(0, 2)
      .map((w) => w[0])
      .join(''),
})

export const ROSTER: RosterEntry[] = [
  /* ─── Avengers ─── */
  R({ id: 'steve', name: 'Steve Rogers', actor: 'Chris Evans', groups: ['avengers', 'key'], universe: 'Tierra-616 · vida en el pasado con Peggy (interpretaciones del Capítulo 18)', abilities: ['liderazgo', 'fuerza'], status: 'confirmed', source: `${OFFICIAL} · avance «Steve Rogers Will Return»`, date: DATE, chapter: 'c18', situation: 'Tras devolver las gemas se quedó en el pasado con Peggy y, ya anciano, entregó el escudo a Sam (Endgame). Su regreso fue anunciado oficialmente; en el adelanto de Encore, Loki llama a su puerta.', color: '#4A7AE8', portrait: { dir: C12, file: 'steve-rogers' } }),
  R({ id: 'thor', name: 'Thor', actor: 'Chris Hemsworth', groups: ['avengers'], universe: 'Tierra-616', abilities: ['cosmico', 'fuerza'], status: 'confirmed', source: OFFICIAL, date: DATE, chapter: 'c12', situation: 'Al final de Love and Thunder cuida de Love, la hija de Gorr.', color: '#9FC8F2', portrait: { dir: C12, file: 'thor' } }),
  R({ id: 'sam', name: 'Sam Wilson / Captain America', actor: 'Anthony Mackie', groups: ['avengers'], universe: 'Tierra-616', abilities: ['liderazgo', 'tecnologia'], status: 'confirmed', source: OFFICIAL, date: DATE, chapter: 'c12', situation: 'Es el Capitán América. Al final de Brave New World quiere volver a reunir a los Avengers.', color: '#2450B8', portrait: { dir: C12, file: 'sam-wilson' } }),
  R({ id: 'scott', name: 'Scott Lang / Ant-Man', actor: 'Paul Rudd', groups: ['avengers'], universe: 'Tierra-616', abilities: ['ciencia', 'tecnologia'], status: 'confirmed', source: OFFICIAL, date: DATE, chapter: 'c12', situation: 'Volvió del reino cuántico con Cassie tras enfrentarse a Kang (Quantumania).', color: '#E8403A', portrait: { dir: C12, file: 'scott-lang' } }),
  R({ id: 'shang', name: 'Shang-Chi', actor: 'Simu Liu', groups: ['avengers'], universe: 'Tierra-616', abilities: ['fuerza', 'magia'], status: 'confirmed', source: `${OFFICIAL} · ${DISNEY_MOVIES}`, date: DATE, chapter: 'c12', situation: 'Maestro de los diez anillos. En la escena poscréditos de su película, los anillos emiten una señal desconocida.', color: '#7FB8FF', portrait: { dir: C12, file: 'shang-chi' } }),
  R({ id: 'joaquin', name: 'Joaquin Torres / Falcon', actor: 'Danny Ramirez', groups: ['avengers'], universe: 'Tierra-616', abilities: ['tecnologia'], status: 'confirmed', source: `${DISNEY_UK} · ${DISNEY_MOVIES}`, date: DATE, chapter: 'c12', situation: 'Es el nuevo Falcon y compañero de Sam (Brave New World).', color: '#C8423A', portrait: { dir: C12, file: 'joaquin-torres' } }),
  R({ id: 'cassie', name: 'Cassie Lang', actor: 'Kathryn Newton', groups: ['avengers'], universe: 'Tierra-616', abilities: ['ciencia', 'tecnologia'], status: 'confirmed', source: `${DISNEY_UK} · ${DISNEY_MOVIES}`, date: DATE, chapter: 'c12', situation: 'Volvió del reino cuántico con su padre (Quantumania).', color: '#E86A8A', portrait: { dir: C12, file: 'cassie-lang' } }),
  R({ id: 'bruce', name: 'Bruce Banner / Hulk', actor: 'Mark Ruffalo', note: 'Disney describe a Bruce Banner en el adelanto de Encore; Mark Ruffalo no figura en las listas oficiales de reparto consultadas.', groups: ['avengers', 'key'], universe: 'Tierra-616', abilities: ['ciencia', 'fuerza'], status: 'confirmed', source: ENCORE, date: '29/09/2026 · revisado 03/12/2026', chapter: 'c18', situation: 'En el adelanto de Encore, Doom «recoge» a Bruce Banner por razones desconocidas.', color: '#5AC85A', portrait: { dir: C12, file: 'bruce-banner' } }),

  /* ─── Nuevos Avengers ─── */
  R({ id: 'yelena', name: 'Yelena Belova', actor: 'Florence Pugh', groups: ['newav'], universe: 'Tierra-616', abilities: ['liderazgo', 'fuerza'], status: 'confirmed', source: `${OFFICIAL} · ${DISNEY_MOVIES}`, date: DATE, chapter: 'c14', situation: 'Al final de Thunderbolts*, Valentina presenta al equipo como los New Avengers.', color: '#C8CED8', portrait: { dir: C14, file: 'yelena' } }),
  R({ id: 'bucky', name: 'Bucky Barnes', actor: 'Sebastian Stan', groups: ['newav'], universe: 'Tierra-616', abilities: ['fuerza', 'tecnologia'], status: 'confirmed', source: `${OFFICIAL} · ${DISNEY_MOVIES}`, date: DATE, chapter: 'c14', situation: 'Forma parte de los New Avengers (Thunderbolts*).', color: '#8A9AB8', portrait: { dir: C14, file: 'bucky' } }),
  R({ id: 'alexei', name: 'Red Guardian', actor: 'David Harbour', groups: ['newav'], universe: 'Tierra-616', abilities: ['fuerza'], status: 'confirmed', source: `${OFFICIAL} · ${DISNEY_MOVIES}`, date: DATE, chapter: 'c14', situation: 'Forma parte de los New Avengers (Thunderbolts*).', color: '#C8423A', portrait: { dir: C14, file: 'red-guardian' } }),
  R({ id: 'walker', name: 'John Walker / U.S. Agent', actor: 'Wyatt Russell', groups: ['newav'], universe: 'Tierra-616', abilities: ['fuerza'], status: 'confirmed', source: `${OFFICIAL} · ${DISNEY_MOVIES}`, date: DATE, chapter: 'c14', situation: 'Forma parte de los New Avengers (Thunderbolts*).', color: '#3A5ACF', portrait: { dir: C14, file: 'us-agent' } }),
  R({ id: 'ghost', name: 'Ava Starr / Ghost', actor: 'Hannah John-Kamen', groups: ['newav'], universe: 'Tierra-616', abilities: ['tecnologia'], status: 'confirmed', source: `${OFFICIAL} · ${DISNEY_MOVIES}`, date: DATE, chapter: 'c14', situation: 'Forma parte de los New Avengers (Thunderbolts*).', color: '#9AE0E8', portrait: { dir: C14, file: 'ghost' } }),
  R({ id: 'bob', name: 'Bob Reynolds / Sentry', actor: 'Lewis Pullman', note: 'La guía de Disney+ lo incluye entre los personajes que regresan de Thunderbolts*; no detalla su papel.', groups: ['newav'], universe: 'Tierra-616', abilities: ['fuerza', 'cosmico'], status: 'confirmed', source: `${OFFICIAL}`, date: DATE, chapter: 'c14', situation: 'Vive con el equipo y evita usar sus poderes. Su papel en Doomsday no se conoce.', color: '#FFD86A', portrait: { dir: C14, file: 'bob' } }),

  /* ─── Wakanda ─── */
  R({ id: 'shuri', name: 'Shuri / Black Panther', actor: 'Letitia Wright', groups: ['wakanda'], universe: 'Tierra-616', abilities: ['ciencia', 'tecnologia', 'liderazgo'], status: 'confirmed', source: `${OFFICIAL} · ${DISNEY_MOVIES}`, date: DATE, chapter: 'c13', situation: 'Asumió el manto de Black Panther y eligió la paz con Talokan (Wakanda Forever).', color: '#9A7AE8', portrait: { dir: C13, file: 'shuri' } }),
  R({ id: 'mbaku', name: "M'Baku", actor: 'Winston Duke', groups: ['wakanda'], universe: 'Tierra-616', abilities: ['liderazgo', 'fuerza'], status: 'confirmed', source: `${OFFICIAL} · ${DISNEY_MOVIES}`, date: DATE, chapter: 'c13', situation: 'Líder de los Jabari; luchó junto a Shuri en Wakanda Forever.', color: '#6A8A4A', portrait: { dir: C13, file: 'mbaku' } }),

  /* ─── Talokan ─── */
  R({ id: 'namor', name: 'Namor', actor: 'Tenoch Huerta Mejía', groups: ['talokan', 'xmen'], universe: 'Tierra-616', abilities: ['liderazgo', 'fuerza', 'mutacion'], status: 'confirmed', source: OFFICIAL, date: DATE, chapter: 'c13', situation: 'Rey de Talokan. Se declara mutante. Tras enfrentarse a Shuri, Talokan y Wakanda alcanzan un acuerdo (Wakanda Forever).', color: '#3AC8C8', portrait: { dir: C13, file: 'namor' } }),
  R({ id: 'namora', name: 'Namora', actor: 'Mabel Cadena', groups: ['talokan'], universe: 'Tierra-616', abilities: ['fuerza'], status: 'confirmed', source: OFFICIAL, date: DATE, chapter: 'c13', situation: 'Guerrera de Talokan, cercana a Namor (Wakanda Forever).', color: '#2AA8B8', portrait: { dir: C13, file: 'namora' } }),
  R({ id: 'attuma', name: 'Attuma', actor: 'Alex Livinalli', note: 'El comunicado del tráiler final incluye a Alex Livinalli (actor de Attuma en Wakanda Forever), pero ninguna fuente oficial consultada indica su personaje en Doomsday.', groups: ['talokan'], universe: 'Tierra-616', abilities: ['fuerza'], status: 'confirmed', source: DISNEY_UK, date: '23/11/2026', chapter: 'c13', situation: 'Guerrero de Talokan en Wakanda Forever.', color: '#2A8A98', portrait: { dir: C13, file: 'attuma' } }),

  /* ─── X-Men ─── */
  R({ id: 'charles', name: 'Charles Xavier / Profesor X', actor: 'Patrick Stewart', groups: ['xmen'], universe: 'Por confirmar (versiones de las películas de X-Men)', abilities: ['liderazgo', 'mutacion'], status: 'confirmed', source: OFFICIAL, date: DATE, chapter: 'c15', situation: 'Telépata y fundador de los X-Men. El regreso del actor no fija qué versión interpreta.', color: '#7FC4FF', portrait: { dir: C15, file: 'charles-xavier' } }),
  R({ id: 'erik', name: 'Erik Lehnsherr / Magneto', actor: 'Ian McKellen', groups: ['xmen'], universe: 'Por confirmar (versiones de las películas de X-Men)', abilities: ['liderazgo', 'mutacion'], status: 'confirmed', source: OFFICIAL, date: DATE, chapter: 'c15', situation: 'Controla el magnetismo. El regreso del actor no fija qué versión interpreta.', color: '#B84AE8', portrait: { dir: C15, file: 'erik-lehnsherr' } }),
  R({ id: 'scottS', name: 'Scott Summers / Cíclope', actor: 'James Marsden', groups: ['xmen'], universe: 'Por confirmar (versiones de las películas de X-Men)', abilities: ['liderazgo', 'mutacion'], status: 'confirmed', source: `${OFFICIAL} · ${DISNEY_MOVIES}`, date: DATE, chapter: 'c15', situation: 'Rayos ópticos. El regreso del actor no fija qué versión interpreta.', color: '#E8403A', portrait: { dir: C15, file: 'scott-summers' } }),
  R({ id: 'hank', name: 'Hank McCoy / Bestia', actor: 'Kelsey Grammer', groups: ['xmen'], universe: 'Por confirmar · apareció en la realidad donde está Monica (The Marvels)', abilities: ['ciencia', 'mutacion'], status: 'confirmed', source: OFFICIAL, date: DATE, chapter: 'c15', situation: 'Genio científico. Apareció junto a Monica Rambeau en la escena de mitad de créditos de The Marvels.', color: '#3A5ACF', portrait: { dir: C15, file: 'hank-mccoy' } }),
  R({ id: 'raven', name: 'Raven Darkhölme / Mystique', actor: 'Rebecca Romijn', groups: ['xmen'], universe: 'Por confirmar (versiones de las películas de X-Men)', abilities: ['mutacion'], status: 'confirmed', source: `${OFFICIAL} · ${DISNEY_MOVIES}`, date: DATE, chapter: 'c15', situation: 'Cambia de forma. El regreso de la actriz no fija qué versión interpreta.', color: '#3A7ACF', portrait: { dir: C15, file: 'raven-darkholme' } }),
  R({ id: 'kurt', name: 'Kurt Wagner / Nightcrawler', actor: 'Alan Cumming', groups: ['xmen'], universe: 'Por confirmar (versiones de las películas de X-Men)', abilities: ['mutacion'], status: 'confirmed', source: OFFICIAL, date: DATE, chapter: 'c15', situation: 'Se teletransporta. El regreso del actor no fija qué versión interpreta.', color: '#4A3AAF', portrait: { dir: C15, file: 'kurt-wagner' } }),
  R({ id: 'remy', name: 'Remy LeBeau / Gambito', actor: 'Channing Tatum', groups: ['xmen'], universe: 'Apareció en el Vacío (Deadpool & Wolverine)', abilities: ['mutacion'], status: 'confirmed', source: `${OFFICIAL} · ${DISNEY_MOVIES}`, date: DATE, chapter: 'c15', situation: 'Carga objetos con energía cinética. Apareció en el Vacío en Deadpool & Wolverine.', color: '#C83A8A', portrait: { dir: C15, file: 'remy-lebeau' } }),

  /* ─── Cuatro Fantásticos ─── */
  R({ id: 'reed', name: 'Reed Richards / Mister Fantastic', actor: 'Pedro Pascal', groups: ['ff'], universe: 'Tierra-828', abilities: ['ciencia', 'liderazgo', 'cosmico'], status: 'confirmed', source: `${OFFICIAL} · ${DISNEY_MOVIES}`, date: DATE, chapter: 'c16', situation: 'Tras apartar a Galactus de la Tierra, cuatro años después Doom aparece junto a su hijo Franklin (First Steps).', color: '#4A8AF0', portrait: { dir: C16, file: 'reed-richards' } }),
  R({ id: 'sue', name: 'Sue Storm / Mujer Invisible', actor: 'Vanessa Kirby', groups: ['ff'], universe: 'Tierra-828', abilities: ['cosmico', 'liderazgo'], status: 'confirmed', source: `${OFFICIAL} · ${DISNEY_MOVIES}`, date: DATE, chapter: 'c16', situation: 'Madre de Franklin. Reacciona al ver a Doom junto a su hijo (First Steps).', color: '#7FC4FF', portrait: { dir: C16, file: 'sue-storm' } }),
  R({ id: 'johnny', name: 'Johnny Storm / Antorcha Humana', actor: 'Joseph Quinn', groups: ['ff'], universe: 'Tierra-828', abilities: ['cosmico'], status: 'confirmed', source: `${OFFICIAL} · ${DISNEY_MOVIES}`, date: DATE, chapter: 'c16', situation: 'Tradujo las señales de Galactus (First Steps). No es el Johnny Storm de Chris Evans que aparece en el Vacío.', color: '#FF8A2A', portrait: { dir: C16, file: 'johnny-storm' } }),
  R({ id: 'ben', name: 'Ben Grimm / La Cosa', actor: 'Ebon Moss-Bachrach', groups: ['ff'], universe: 'Tierra-828', abilities: ['cosmico', 'fuerza'], status: 'confirmed', source: `${OFFICIAL} · ${DISNEY_MOVIES}`, date: DATE, chapter: 'c16', situation: 'Miembro de los Cuatro Fantásticos de Tierra-828 (First Steps).', color: '#E8913A', portrait: { dir: C16, file: 'ben-grimm' } }),
  R({ id: 'franklin', name: 'Franklin Richards', note: 'Importante para comprender la historia; ninguna fuente oficial consultada confirma su participación ni su función en Doomsday.', groups: ['ff', 'key'], universe: 'Tierra-828', abilities: ['cosmico'], status: 'important', source: 'The Fantastic Four: First Steps (escena de mitad de créditos)', date: 'Revisado 03/12/2026', chapter: 'c16', situation: 'Hijo de Reed y Sue. Doom aparece a su lado al final de First Steps; no sabemos qué quiere de él.', color: '#FFD23A', portrait: { dir: C16, file: 'franklin-richards' } }),

  /* ─── Loki y la TVA ─── */
  R({ id: 'loki', name: 'Loki', actor: 'Tom Hiddleston', note: 'Las listas de reparto no indican su personaje; Disney lo describe como Loki en el adelanto de Encore.', groups: ['tva', 'key'], universe: 'El final del tiempo (sostiene el árbol multiversal)', abilities: ['magia', 'tiempo'], status: 'confirmed', source: `${DISNEY_UK} · ${ENCORE}`, date: DATE, chapter: 'c10', situation: 'Sostiene las líneas temporales en el final del tiempo (Loki T2). En el adelanto de Encore llama a la puerta de Steve.', color: '#4FB86A', portrait: { dir: C10, file: 'loki' } }),
  R({ id: 'mobius', name: 'Mobius', note: 'Descrito por Disney en el adelanto de Encore; no figura en las listas de reparto consultadas.', groups: ['tva'], universe: 'TVA', abilities: ['tiempo'], status: 'confirmed', source: ENCORE, date: '29/09/2026', chapter: 'c10', situation: 'En el adelanto de Encore observa, con Casey y OB, el colapso del multiverso por incursiones simultáneas.', color: '#FFB43A', portrait: { dir: C10, file: 'mobius' } }),
  R({ id: 'casey', name: 'Casey', note: 'Descrito por Disney en el adelanto de Encore; no figura en las listas de reparto consultadas.', groups: ['tva'], universe: 'TVA', abilities: ['tiempo', 'tecnologia'], status: 'confirmed', source: ENCORE, date: '29/09/2026', chapter: 'c10', situation: 'Agente de la TVA presente en la escena descrita del adelanto de Encore.', color: '#FF9A4A', portrait: { dir: C10, file: 'casey' } }),
  R({ id: 'ob', name: 'Ouroboros (OB)', note: 'Descrito por Disney en el adelanto de Encore; no figura en las listas de reparto consultadas.', groups: ['tva'], universe: 'TVA', abilities: ['tiempo', 'ciencia', 'tecnologia'], status: 'confirmed', source: ENCORE, date: '29/09/2026', chapter: 'c10', situation: 'El técnico de la TVA aparece en la escena descrita del adelanto de Encore.', color: '#E8A83A', portrait: { dir: C10, file: 'ouroboros' } }),

  /* ─── Personajes clave ─── */
  R({ id: 'peggy', name: 'Peggy Carter', actor: 'Hayley Atwell', groups: ['key'], universe: 'La vida de Steve en el pasado (Capítulo 18)', abilities: ['liderazgo'], status: 'confirmed', source: `${DISNEY_UK} · ${DISNEY_PLUS} · Comic-Con 2026 (25/07/2026)`, date: DATE, chapter: 'c18', situation: 'Vive su «final feliz» con Steve; en el adelanto de Encore, Loki llega en ese momento.', color: '#C8423A', portrait: { dir: C18, file: 'peggy-carter' } }),
  R({ id: 'doom', name: 'Victor von Doom / Doctor Doom', actor: 'Robert Downey Jr.', groups: ['doom', 'key'], universe: 'Visto en Tierra-828 (First Steps)', abilities: ['magia', 'tecnologia', 'liderazgo'], status: 'confirmed', source: `Anuncio del reparto (26/03/2025) · ${DISNEY_PLUS} · ${ENCORE}`, date: DATE, chapter: 'c17', situation: 'Monarca de Latveria y maestro de la hechicería y la tecnología (guía de Disney+). En Encore recoge a Bruce Banner por razones desconocidas.', color: '#2FBF6A', portrait: { dir: C16, file: 'doctor-doom' } }),
  R({ id: 'monica', name: 'Monica Rambeau', note: 'Importante por su situación; ninguna fuente oficial consultada la incluye en Doomsday.', groups: ['key'], universe: 'Realidad alternativa sin número oficial (The Marvels)', abilities: ['cosmico'], status: 'important', source: 'The Marvels (escena de mitad de créditos)', date: 'Revisado 03/12/2026', chapter: 'c15', situation: 'Atrapada en una realidad alternativa con Bestia y una Maria Rambeau alternativa. No se afirma que sea Tierra-10005.', color: '#F2C14E', portrait: { dir: C15, file: 'monica-rambeau' } }),
  R({ id: 'strange', name: 'Doctor Strange', note: 'Sin anuncio oficial para Doomsday.', groups: ['key'], universe: 'Tierra-616', abilities: ['magia'], status: 'unconfirmed', source: 'Sin anuncio oficial (revisado 03/12/2026)', date: 'Revisado 03/12/2026', chapter: 'c09', situation: 'Clea le advierte de que ha provocado una incursión (Multiverse of Madness).', color: '#E8A23A', portrait: { dir: C09, file: 'strange' } }),
  R({ id: 'peter', name: 'Peter Parker / Spider-Man', note: 'Sin anuncio oficial para Doomsday.', groups: ['key'], universe: 'Tierra-616', abilities: ['fuerza', 'ciencia'], status: 'unconfirmed', source: 'Sin anuncio oficial (revisado 03/12/2026)', date: 'Revisado 03/12/2026', chapter: 'c09', situation: 'Tras No Way Home, nadie recuerda quién es Peter Parker.', color: '#E8403A', portrait: { dir: C09, file: 'peter-1' } }),
  R({ id: 'wolverine', name: 'Wolverine (variante de Deadpool & Wolverine)', note: 'Sin anuncio oficial para Doomsday.', groups: ['key'], universe: 'Tierra-10005 (llegado de otra realidad)', abilities: ['fuerza', 'mutacion'], status: 'unconfirmed', source: 'Sin anuncio oficial (revisado 03/12/2026)', date: 'Revisado 03/12/2026', chapter: 'c11', situation: 'Ayudó a Wade a salvar Tierra-10005 (Deadpool & Wolverine).', color: '#E8C23A', portrait: { dir: C11, file: 'wolverine' } }),
]

export const ROSTER_BY_ID: Record<string, RosterEntry> = Object.fromEntries(ROSTER.map((r) => [r.id, r]))

export const byGroup = (g: RosterGroup) => ROSTER.filter((r) => r.groups.includes(g))
