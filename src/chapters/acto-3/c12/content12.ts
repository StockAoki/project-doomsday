import type { CompareItem, CompareRow, HeroFile } from '../../shared/heroes/compare'
import { ADAM, ASGARD_GOLD, CAP_BLUE, CAST, GAMMA, KANG, RED_HULK, SILVER, THUNDER, VIBRANIUM } from './data12'

/* ═══════════════════════════════════════════════════════════════
   Contenido del Capítulo 12: comparaciones interactivas y
   expedientes del archivo de héroes. Solo hechos de las películas y
   series citadas; lo dudoso se redacta de forma neutra.
   ═══════════════════════════════════════════════════════════════ */

/* ───────────── Escena 8 · Thor, Mighty Thor, Mjolnir y Stormbreaker ───────────── */

export const MJOLNIR_ROWS: CompareRow[] = [
  { key: 'what', label: 'Qué es' },
  { key: 'power', label: 'Poder' },
  { key: 'worthy', label: 'Dignidad' },
  { key: 'lt', label: 'En Love and Thunder' },
]

export const MJOLNIR_COMPARE: CompareItem[] = [
  { id: 'thor', name: 'Thor', sub: 'Dios del Trueno', color: THUNDER, src: 'film', values: { what: 'Un dios asgardiano, hijo de Odín.', power: 'El trueno forma parte de él: en Ragnarok descubre que su poder no depende de un martillo.', worthy: 'Fue digno de Mjolnir desde que recuperó sus poderes en su primera película.', lt: 'Busca un nuevo propósito y se enfrenta a Gorr con Stormbreaker.' } },
  { id: 'mighty', name: 'Mighty Thor', sub: 'Jane Foster', color: '#B8D8FF', src: 'film', values: { what: 'Jane Foster, una humana, transformada al empuñar Mjolnir.', power: 'Recibe el poder de Thor a través del martillo: fuerza, vuelo y rayos.', worthy: 'Mjolnir responde a ella.', lt: 'Lucha junto a Thor aunque la transformación debilita su cuerpo y afecta a su tratamiento.' } },
  { id: 'mjolnir', name: 'Mjolnir', sub: 'El martillo', color: SILVER, src: 'film', values: { what: 'El martillo encantado por Odín.', power: 'Concede el poder de Thor a quien sea digno de él.', worthy: 'Solo quien sea digno puede levantarlo (Thor, Vision, Steve Rogers… y Jane).', lt: 'Destruido por Hela en Ragnarok, sus fragmentos vuelven a unirse para Jane.' } },
  { id: 'storm', name: 'Stormbreaker', sub: 'El hacha', color: ASGARD_GOLD, src: 'film', values: { what: 'El hacha forjada en Nidavellir durante Infinity War (Capítulo 05).', power: 'Un arma enorme de Thor; también puede abrir el Bifrost.', worthy: 'No se presenta con la inscripción de dignidad de Mjolnir.', lt: 'Gorr la necesita: es la llave para abrir el camino hacia Eternidad.' } },
]

/* ───────────── Escena 12 · Aquel que Permanece, Victor Timely y Kang ───────────── */

export const KANG_ROWS: CompareRow[] = [
  { key: 'first', label: 'Dónde lo conocimos' },
  { key: 'where', label: 'Situación' },
  { key: 'know', label: 'Conocimiento' },
  { key: 'motive', label: 'Motivación' },
  { key: 'manner', label: 'Comportamiento' },
  { key: 'last', label: 'Última situación' },
]

export const KANG_COMPARE: CompareItem[] = [
  { id: 'hwr', name: 'Aquel que Permanece', sub: 'Loki T1 (Capítulo 08)', color: CAST.hwr.color, src: 'canon', values: { first: 'Final de la primera temporada de Loki.', where: 'En la Ciudadela, al final del tiempo.', know: 'Creó la TVA y controlaba la Sagrada Línea Temporal.', motive: 'Según su relato, evitar una guerra entre sus propias variantes.', manner: 'Tranquilo, irónico y manipulador.', last: 'Muere a manos de Sylvie.' } },
  { id: 'timely', name: 'Victor Timely', sub: 'Loki T2 (Capítulo 10)', color: CAST.timely.color, src: 'canon', values: { first: 'Segunda temporada de Loki.', where: 'Un inventor del siglo XIX.', know: 'Su ingenio es clave para intentar reparar el Telar Temporal.', motive: 'Ser reconocido como inventor; acaba ayudando a la TVA.', manner: 'Nervioso, curioso y amable.', last: 'Muere al intentar reparar el Telar.' } },
  { id: 'kang', name: 'Kang el Conquistador', sub: 'Quantumania (2023)', color: KANG, src: 'film', values: { first: 'Ant-Man and the Wasp: Quantumania.', where: 'Desterrado en el reino cuántico.', know: 'Domina los viajes temporales y multiversales; construyó una nave capaz de recorrerlos.', motive: 'Escapar de su destierro y volver a conquistar.', manner: 'Amenazador, frío y violento.', last: 'Derrotado en el reino cuántico. La película no deja claro si es definitivo.' } },
]

/* ───────────── Escena 17 · Capitán América y Falcon ───────────── */

export const WINGS_ROWS: CompareRow[] = [
  { key: 'who', label: 'Quién' },
  { key: 'role', label: 'Papel' },
  { key: 'wings', label: 'Alas' },
  { key: 'gear', label: 'Equipo' },
  { key: 'bg', label: 'Trayectoria' },
  { key: 'serum', label: 'Suero del supersoldado' },
]

export const WINGS_COMPARE: CompareItem[] = [
  { id: 'cap', name: 'Capitán América', sub: 'Sam Wilson', color: CAP_BLUE, src: 'film', values: { who: 'Sam Wilson.', role: 'Líder en el campo de batalla.', wings: 'Alas integradas en un traje desarrollado en Wakanda.', gear: 'El escudo de vibranium que le entregó Steve Rogers.', bg: 'Antiguo paracaidista de rescate de la Fuerza Aérea; Falcon durante años.', serum: 'No lo tiene.' } },
  { id: 'falcon', name: 'Falcon', sub: 'Joaquin Torres', color: SILVER, src: 'film', values: { who: 'Joaquin Torres.', role: 'Compañero de Sam y nuevo Falcon.', wings: 'Las alas de Falcon, el legado que recibe de Sam.', gear: 'Sin escudo: combate y apoyo desde el aire.', bg: 'Teniente de la Fuerza Aérea que ayudó a Sam en The Falcon and the Winter Soldier.', serum: 'No lo tiene.' } },
]

/* ───────────── Escena 19 · Vibranium y adamantium ───────────── */

export const METAL_ROWS: CompareRow[] = [
  { key: 'where', label: 'Dónde aparece' },
  { key: 'prop', label: 'Propiedad principal' },
  { key: 'use', label: 'Usos conocidos' },
  { key: 'stakes', label: 'Importancia' },
]

export const METAL_COMPARE: CompareItem[] = [
  { id: 'vib', name: 'Vibranium', sub: 'Wakanda', color: VIBRANIUM, src: 'film', values: { where: 'Wakanda, donde cayó hace mucho tiempo.', prop: 'Absorbe la energía de los impactos y las vibraciones.', use: 'El escudo del Capitán América, el traje de Black Panther y la tecnología wakandiana.', stakes: 'La base del enorme desarrollo tecnológico de Wakanda.' } },
  { id: 'adam', name: 'Adamantium', sub: 'Isla Celestial', color: ADAM, src: 'film', values: { where: 'En Tierra-616, Brave New World lo relaciona con la Isla Celestial.', prop: 'Un material extremadamente resistente.', use: 'En otras continuidades cinematográficas, el esqueleto y las garras de Wolverine (Capítulo 11).', stakes: 'Su descubrimiento provoca una disputa internacional en Brave New World.' } },
]

/* ───────────── Escena 21 · Hulk y Red Hulk ───────────── */

export const HULK_ROWS: CompareRow[] = [
  { key: 'who', label: 'Quién' },
  { key: 'origin', label: 'Origen del poder' },
  { key: 'trigger', label: 'Qué lo transforma' },
  { key: 'control', label: 'Control' },
  { key: 'film', label: 'Dónde lo vemos' },
]

export const HULK_COMPARE: CompareItem[] = [
  { id: 'hulk', name: 'Hulk', sub: 'Bruce Banner', color: GAMMA, src: 'film', values: { who: 'El científico Bruce Banner.', origin: 'Radiación gamma.', trigger: 'Durante años, la ira y el estrés.', control: 'Tras mucho tiempo, consigue unir su mente con el cuerpo de Hulk (Endgame).', film: 'Desde The Incredible Hulk (2008).' } },
  { id: 'red', name: 'Red Hulk', sub: 'Thaddeus Ross', color: RED_HULK, src: 'film', values: { who: 'Thaddeus Ross, presidente de Estados Unidos.', origin: 'Los tratamientos que le dio Samuel Sterns, relacionados con la radiación gamma.', trigger: 'El estrés y un ritmo cardiaco muy alto.', control: 'Le cuesta controlarse; Sam consigue llegar a su parte humana.', film: 'Captain America: Brave New World (2025).' } },
]

/* ───────────── Escena 24 · Archivo de héroes ───────────── */

const H = (p: { id: string; name: string; mono: string; color: string }, alias: string, rest: Omit<HeroFile, 'id' | 'name' | 'alias' | 'mono' | 'color'>): HeroFile => ({ id: p.id, name: p.name.split(' / ')[0], alias, mono: p.mono, color: p.color, ...rest })

export const HERO_FILES: HeroFile[] = [
  H(CAST.sam, 'Capitán América', { identity: 'Sam Wilson, antiguo Falcon.', powers: 'Sin suero del supersoldado. Experiencia militar, liderazgo, empatía y entrenamiento.', gear: 'Traje con alas desarrollado en Wakanda y el escudo de vibranium.', history: 'Compañero de Steve Rogers, aceptó el escudo en The Falcon and the Winter Soldier (Capítulo 07). En Brave New World destapa la conspiración de Samuel Sterns.', last: 'Ha decidido reconstruir a los Avengers.', mystery: 'La advertencia de Sterns sobre otros mundos.' }),
  H(CAST.joaquin, 'Falcon', { identity: 'Joaquin Torres, teniente de la Fuerza Aérea.', powers: 'Piloto y apoyo aéreo. Sin superpoderes.', gear: 'Las alas de Falcon.', history: 'Ayudó a Sam en The Falcon and the Winter Soldier y se convierte en el nuevo Falcon.', last: 'Herido durante Brave New World; se recupera.' }),
  H(CAST.isaiah, 'Supersoldado olvidado', { identity: 'Isaiah Bradley, veterano de la guerra de Corea.', powers: 'Recibió una versión del suero del supersoldado.', gear: '—', history: 'Fue encarcelado y sometido a experimentos durante décadas (Capítulo 07). En Brave New World es manipulado mediante control mental.', last: 'Su nombre queda limpio y recupera la libertad.' }),
  H(CAST.shang, 'Maestro de los diez anillos', { identity: 'Xu Shang-Chi, hijo de Xu Wenwu y Ying Li.', powers: 'Maestro de las artes marciales.', gear: 'Los diez anillos.', history: 'Huyó de la organización de su padre, que lo alcanzó años después. En Ta Lo heredó los anillos.', last: 'Junto a Wong y Katy, tras descubrir que los anillos emiten una señal.', mystery: 'El origen de los anillos y el destino de su señal.' }),
  H(CAST.xialing, 'Líder de los Diez Anillos', { identity: 'Xu Xialing, hermana de Shang-Chi.', powers: 'Luchadora entrenada por su cuenta.', gear: 'Armas de combate (dardo con cuerda).', history: 'Creó un club de lucha en Macao y luchó junto a su hermano en Ta Lo.', last: 'Ha asumido el control de la organización de los Diez Anillos.', mystery: 'Qué hará con la organización.' }),
  H(CAST.thor, 'Dios del Trueno', { identity: 'Thor Odinson, hijo de Odín.', powers: 'Poder del trueno, fuerza y longevidad asgardianas.', gear: 'Stormbreaker.', history: 'Perdió a gran parte de su familia. En Love and Thunder se enfrenta a Gorr y vuelve a perder a Jane.', last: 'Cuida de Love como padre adoptivo.' }),
  H(CAST.love, 'Hija adoptiva de Thor', { identity: 'La hija de Gorr, devuelta a la vida por Eternidad.', powers: 'Aparece con habilidades; su alcance no está explicado.', gear: '—', history: 'Gorr usó su deseo ante Eternidad para recuperarla y pidió a Thor que la cuidara.', last: 'Vive con Thor.', mystery: 'El alcance de sus poderes.' }),
  H(CAST.scott, 'Ant-Man', { identity: 'Scott Lang.', powers: 'Encoge y crece gracias a las partículas Pym.', gear: 'Traje de Ant-Man.', history: 'Fue clave en Endgame gracias al reino cuántico. En Quantumania vuelve a quedar atrapado allí con su familia y se enfrenta a Kang.', last: 'De vuelta en casa con su familia.', mystery: 'Al final se pregunta si la amenaza de Kang ha terminado de verdad.' }),
  H(CAST.hope, 'Wasp', { identity: 'Hope van Dyne, hija de Hank Pym y Janet van Dyne.', powers: 'Encoge y vuela.', gear: 'Traje de Wasp con alas.', history: 'Lucha junto a Scott en Endgame y en Quantumania.', last: 'De vuelta en casa tras escapar del reino cuántico.' }),
  H(CAST.cassie, 'La hija de Scott', { identity: 'Cassie Lang.', powers: 'Usa su propio traje con tecnología Pym.', gear: 'Traje propio.', history: 'Su dispositivo para comunicarse con el reino cuántico hace que la familia quede atrapada allí.', last: 'De vuelta en casa con su familia.' }),
  H(CAST.bruce, 'Hulk', { identity: 'Bruce Banner.', powers: 'Une su inteligencia con la fuerza de Hulk.', gear: '—', history: 'De The Incredible Hulk a Endgame. En She-Hulk ayuda a su prima Jennifer y presenta a su hijo, Skaar.', last: 'Al final de She-Hulk regresa con su hijo, Skaar.' }),
  H(CAST.jen, 'She-Hulk', { identity: 'Jennifer Walters, abogada y prima de Bruce.', powers: 'Fuerza y resistencia de Hulk.', gear: '—', history: 'Recibió accidentalmente sangre de Bruce y desarrolló sus propias capacidades.', last: 'Al final de su serie, sigue con su vida como abogada.' }),
  H(CAST.carol, 'Captain Marvel', { identity: 'Carol Danvers.', powers: 'Energía cósmica, vuelo y una fuerza enorme.', gear: '—', history: 'Ayudó en Endgame. Aparece como holograma estudiando los diez anillos.', last: 'Su historia continúa en The Marvels (mencionada en el Capítulo 07).' }),
  H(CAST.strange, 'Hechicero', { identity: 'Stephen Strange.', powers: 'Artes místicas.', gear: 'Capa de levitación.', history: 'Protagonista del Capítulo 09 (Multiverse of Madness).', last: 'Parte con Clea para afrontar una incursión (escena poscréditos de Multiverse of Madness).', mystery: 'La incursión de la que le advierte Clea.' }),
]
