import type { CompareItem, CompareRow, HeroFile, LoreEntry } from '../../shared/heroes/compare'
import { CAST13, RIRI, TEAL, VIOLET } from './data13'

/* ═══════════════════════════════════════════════════════════════
   Contenido del Capítulo 13: líneas temporales, puntos de Wakanda,
   zonas de Talokan, comparaciones y expedientes. Solo hechos de las
   películas citadas; lo dudoso se redacta de forma neutra.
   Las ubicaciones de los mapas son CONCEPTUALES.
   ═══════════════════════════════════════════════════════════════ */

/* ───────────── Escenas 1 y 24 · Línea temporal de T'Challa ───────────── */

export const TCHALLA_TIMELINE = [
  { y: '2016', t: 'Captain America: Civil War', d: 'Su padre, T’Chaka, muere en un atentado. T’Challa aparece como Black Panther, persigue al responsable equivocado y, al descubrir la verdad, renuncia a la venganza (Capítulo 04).' },
  { y: '2018', t: 'Black Panther', d: 'Se convierte en rey, supera el desafío de Killmonger y decide que Wakanda comparta sus conocimientos con el resto del mundo.' },
  { y: '2018', t: 'Infinity War', d: 'Wakanda se convierte en el campo de batalla para proteger a Vision. T’Challa desaparece con el chasquido (Capítulo 05).' },
  { y: '2019', t: 'Endgame', d: 'Regresa con los Avengers para la batalla final contra Thanos (Capítulo 06).' },
]

/* ───────────── Escena 4 · Puntos conceptuales de Wakanda ───────────── */

export const WAKANDA_POINTS = [
  { id: 'city', name: 'Ciudad principal', x: 50, y: 52, t: 'Birnin Zana, la Ciudad Dorada: el corazón de Wakanda, donde la tecnología convive con la tradición.' },
  { id: 'lab', name: 'Laboratorio de Shuri', x: 64, y: 40, t: 'Donde Shuri diseña trajes y dispositivos. En Wakanda Forever intenta allí recrear la hierba en forma de corazón.' },
  { id: 'palace', name: 'Palacio', x: 42, y: 36, t: 'Sede de la familia real y del consejo de las tribus. Allí se toman las grandes decisiones.' },
  { id: 'jabari', name: 'Territorio de los Jabari', x: 24, y: 20, t: 'Las montañas de M’Baku y su pueblo, que durante mucho tiempo vivió apartado del resto de Wakanda.' },
  { id: 'tech', name: 'Centro de desarrollo tecnológico', x: 76, y: 64, t: 'Representa la industria del vibranium: la base del avance tecnológico de Wakanda.' },
  { id: 'dora', name: 'Instalaciones de las Dora Milaje', x: 34, y: 66, t: 'Donde entrenan las guerreras de élite que protegen a la familia real y a la nación.' },
]

/* ───────────── Escena 8 · Zonas conceptuales de Talokan ───────────── */

export const TALOKAN_ZONES = [
  { id: 'overview', name: 'La ciudad', t: 'Una gran ciudad bajo el océano, oculta durante siglos al mundo de la superficie.' },
  { id: 'temples', name: 'Arquitectura', t: 'Construcciones que recuerdan a las de las culturas mesoamericanas: el origen maya de su pueblo.' },
  { id: 'homes', name: 'Vida del pueblo', t: 'Talokan tiene su propia cultura, sus tradiciones y su lengua: no es solo una fortaleza.' },
  { id: 'vibranium', name: 'Vibranium', t: 'Bajo el océano también hay vibranium. Talokan lo utiliza para sus armas y herramientas.' },
  { id: 'guard', name: 'Defensa', t: 'Guerreros capaces de moverse bajo el agua y atacar por sorpresa. Su mayor defensa ha sido el secreto.' },
]

/* ───────────── Escena 7 · Origen de Talokan (relato de Namor) ───────────── */

export const ORIGIN = [
  { y: 'Siglo XVI', t: 'Enfermedad y colonización', d: 'Un pueblo maya de la península de Yucatán sufre las enfermedades llegadas con los colonizadores españoles.' },
  { y: 'Siglo XVI', t: 'La planta', d: 'Su chamán bebe un preparado de una planta submarina relacionada con el vibranium. Quienes lo toman pueden respirar bajo el agua y su piel se vuelve azul.' },
  { y: 'Siglo XVI', t: 'Una nueva vida bajo el mar', d: 'La comunidad se marcha a vivir al fondo del océano. Así nace Talokan.' },
  { y: 'Siglo XVI', t: 'El nacimiento de Namor', d: 'Su madre estaba embarazada al tomar la planta. Namor nace distinto: respira dentro y fuera del agua, tiene alas en los tobillos y envejece muy despacio.' },
  { y: 'Siglos después', t: '«El niño sin amor»', d: 'Al subir a la superficie ve la crueldad de los colonizadores. Uno de ellos lo llama «el niño sin amor»: de ahí el nombre Namor.' },
  { y: 'Actualidad', t: 'Un secreto que proteger', d: 'Talokan sigue oculto. Namor lo defiende de cualquiera que pueda descubrirlo.' },
]

/* ───────────── Escena 9 · Dos civilizaciones ocultas ───────────── */

export const CIV_ROWS: CompareRow[] = [
  { key: 'history', label: 'Historia' },
  { key: 'culture', label: 'Cultura' },
  { key: 'ruler', label: 'Gobernantes' },
  { key: 'protector', label: 'Protectores' },
  { key: 'vib', label: 'Vibranium' },
  { key: 'tech', label: 'Tecnología' },
  { key: 'army', label: 'Fuerzas militares' },
  { key: 'world', label: 'Relación con el exterior' },
]

export const CIVS: CompareItem[] = [
  {
    id: 'wakanda',
    name: 'Wakanda',
    sub: 'África',
    color: VIOLET,
    src: 'film',
    values: {
      history: 'Un meteorito de vibranium cayó hace miles de años; las tribus se unieron alrededor de él.',
      culture: 'Tradiciones africanas unidas a una tecnología futurista.',
      ruler: 'La familia real. Tras T’Challa, gobierna la reina Ramonda.',
      protector: 'Black Panther.',
      vib: 'Un enorme yacimiento en su territorio.',
      tech: 'La más avanzada del mundo: nanotecnología, medicina, naves.',
      army: 'Dora Milaje, ejército y aliados como los Jabari.',
      world: 'Se ocultó durante siglos; T’Challa decidió abrirla al mundo.',
    },
  },
  {
    id: 'talokan',
    name: 'Talokan',
    sub: 'Bajo el océano',
    color: TEAL,
    src: 'film',
    values: {
      history: 'Un pueblo maya del siglo XVI transformado por una planta relacionada con el vibranium.',
      culture: 'Raíces mayas, con su propia lengua y costumbres bajo el mar.',
      ruler: 'Namor, a quien su pueblo llama K’uk’ulkan.',
      protector: 'Namor y sus guerreros.',
      vib: 'Vibranium en el fondo del océano.',
      tech: 'Armas y herramientas propias; se apoyan en criaturas marinas.',
      army: 'Guerreros talokanil como Namora y Attuma.',
      world: 'Sigue oculto: ser descubierto es su mayor amenaza.',
    },
  },
]

/* ───────────── Escena 17 · Protectores de Wakanda ───────────── */

const H = (p: { id: string; name: string; mono: string; color: string }, alias: string, rest: Omit<HeroFile, 'id' | 'name' | 'alias' | 'mono' | 'color'>): HeroFile => ({ id: p.id, name: p.name.split(' / ')[0], alias, mono: p.mono, color: p.color, ...rest })

export const WAKANDA_FILES: HeroFile[] = [
  H(CAST13.shuri, 'Black Panther', { identity: 'Princesa de Wakanda, hermana de T’Challa y la mayor científica del país.', powers: 'Tras tomar la hierba sintética: fuerza, agilidad y resistencia de Black Panther.', gear: 'Un traje de Black Panther con nanotecnología diseñado por ella.', history: 'Intentó salvar a su hermano y perdió también a su madre. Venció a Namor y le perdonó la vida.', last: 'Es Black Panther y visita a Nakia en Haití.' }),
  H(CAST13.mbaku, 'Líder de los Jabari', { identity: 'Jefe de la tribu de las montañas.', powers: 'Gran fuerza y experiencia en combate.', gear: 'Armas tradicionales jabari.', history: 'Desafió a T’Challa en Black Panther y después se convirtió en su aliado.', last: 'Se presenta para reclamar el trono de Wakanda.' }),
  H(CAST13.okoye, 'Midnight Angel', { identity: 'Antigua general de las Dora Milaje.', powers: 'Una de las mejores guerreras de Wakanda.', gear: 'Lanza y armadura de Midnight Angel.', history: 'Ramonda la apartó de su cargo después del secuestro de Shuri.', last: 'Lucha con la armadura de Midnight Angel.' }),
  H(CAST13.nakia, 'Espía de Wakanda', { identity: 'Antigua espía wakandiana que vive en Haití.', powers: 'Infiltración y combate.', gear: 'Armas de vibranium.', history: 'Fue la pareja de T’Challa. Rescata a Shuri y a Riri en Talokan.', last: 'Vive en Haití con su hijo, Toussaint.' }),
  H(CAST13.ayo, 'Dora Milaje', { identity: 'Guerrera de las Dora Milaje.', powers: 'Combate de élite.', gear: 'Lanza de vibranium.', history: 'Protege a la familia real durante la crisis con Talokan.', last: 'Sigue sirviendo a Wakanda.' }),
  H(CAST13.aneka, 'Midnight Angel', { identity: 'Guerrera de las Dora Milaje.', powers: 'Combate de élite.', gear: 'Armadura de Midnight Angel.', history: 'Combate junto a Okoye con las nuevas armaduras.', last: 'Sigue sirviendo a Wakanda.' }),
  H(CAST13.riri, 'Ironheart', { identity: 'Riri Williams, joven inventora y estudiante del MIT.', powers: 'Ingenio: no tiene superpoderes.', gear: 'Una armadura construida por ella misma.', history: 'Creó un detector de vibranium que puso a Talokan en peligro.', last: 'Regresa a Estados Unidos. Su historia continúa en la serie Ironheart.' }),
]

/* ───────────── Escena 18 · Protectores de Talokan ───────────── */

export const TALOKAN_FILES: HeroFile[] = [
  H(CAST13.namor, 'K’uk’ulkan', { identity: 'Gobernante de Talokan, nacido hace siglos.', powers: 'Respira dentro y fuera del agua, fuerza sobrehumana, vuela gracias a las alas de sus tobillos y vive muchísimo tiempo. Se describe a sí mismo como mutante.', gear: 'Lanza de vibranium.', history: 'Protege a su pueblo desde su nacimiento en el siglo XVI.', last: 'Detiene la guerra y llega a un acuerdo con Wakanda.', mystery: 'Lo que hará Talokan con este acuerdo.' }),
  H(CAST13.namora, 'Guerrera talokanil', { identity: 'Guerrera de confianza de Namor.', powers: 'Respira bajo el agua, gran fuerza y velocidad en el mar.', gear: 'Armas talokanil.', history: 'Participa en el ataque a Wakanda.', last: 'Leal a Namor.' }),
  H(CAST13.attuma, 'Guerrero talokanil', { identity: 'Guerrero de Talokan.', powers: 'Respira bajo el agua y combate con gran fuerza.', gear: 'Armas talokanil.', history: 'Lucha contra Wakanda en la batalla final.', last: 'Cuestiona que Namor acepte la paz; Namor le explica su estrategia.' }),
]

export const FORCE_ROWS: CompareRow[] = [
  { key: 'env', label: 'Dónde son más fuertes' },
  { key: 'arms', label: 'Armas' },
  { key: 'style', label: 'Forma de luchar' },
  { key: 'weak', label: 'Punto débil' },
]

export const FORCES: CompareItem[] = [
  { id: 'talokanil', name: 'Guerreros de Talokan', color: TEAL, src: 'film', values: { env: 'Bajo el agua.', arms: 'Lanzas y armas con vibranium; apoyo de criaturas marinas.', style: 'Ataques por sorpresa desde el agua.', weak: 'Necesitan agua: en la superficie usan máscaras para respirar.' } },
  { id: 'dora', name: 'Dora Milaje', color: '#E8403A', src: 'film', values: { env: 'En tierra.', arms: 'Lanzas de vibranium.', style: 'Combate cuerpo a cuerpo disciplinado.', weak: 'No combaten bajo el agua.' } },
  { id: 'angels', name: 'Midnight Angels', color: '#6A8AFF', src: 'film', values: { env: 'En el aire y en tierra.', arms: 'Armaduras con tecnología wakandiana.', style: 'Combate aéreo.', weak: 'Solo hay dos armaduras en la película.' } },
]

/* ───────────── Escena 25 · Archivo de civilizaciones ───────────── */

export const LORE: LoreEntry[] = [
  { id: 'wakanda', name: 'Wakanda', kind: 'Civilización', mono: 'WK', color: VIOLET, fields: [{ label: 'Contexto', text: 'Nación africana oculta durante siglos y la más avanzada del mundo gracias al vibranium.' }, { label: 'Última situación', text: 'Ha perdido a T’Challa y a Ramonda. Tiene una nueva Black Panther y un acuerdo frágil con Talokan.' }] },
  { id: 'talokan', name: 'Talokan', kind: 'Civilización', mono: 'TK', color: TEAL, fields: [{ label: 'Contexto', text: 'Civilización submarina de origen maya, creada en el siglo XVI. Es una creación del MCU, distinta de la Atlantis de los cómics.' }, { label: 'Última situación', text: 'Sigue oculta y ha detenido la guerra con Wakanda.' }] },
  { id: 'vibranium', name: 'Vibranium', kind: 'Recurso', mono: 'VB', color: '#9A7BFF', fields: [{ label: 'Contexto', text: 'Metal que absorbe energía. Existe en Wakanda y bajo el océano, donde dio origen a Talokan.' }, { label: 'Última situación', text: 'Muchos países lo quieren. Ambos reinos lo protegen.' }, { label: 'Recuerda', text: 'Distinto del adamantium (Capítulo 12).' }] },
  { id: 'shuri', name: 'Shuri', kind: 'Personaje', mono: 'SH', color: CAST13.shuri.color, fields: [{ label: 'Contexto', text: 'Científica y princesa; se convierte en Black Panther con una hierba sintetizada por ella.' }, { label: 'Última situación', text: 'Black Panther. Elige la paz y visita a Nakia en Haití.' }] },
  { id: 'namor', name: 'Namor', kind: 'Personaje', mono: 'NM', color: TEAL, fields: [{ label: 'Contexto', text: 'Gobernante de Talokan, K’uk’ulkan para su pueblo. Nació hace siglos.' }, { label: 'Última situación', text: 'Acepta detener la guerra y llega a un acuerdo con Wakanda.' }, { label: 'Conexión · Capítulo 15', text: 'En la película se describe como mutante. Lo recordaremos al hablar de los X-Men, sin afirmar que forme parte de ellos.', highlight: true }, { label: 'Cómics frente al MCU', text: 'En los cómics, Namor ha tenido relación con Doctor Doom. Nada de eso ha ocurrido en el MCU.' }] },
  { id: 'mbaku', name: 'M’Baku', kind: 'Personaje', mono: 'MB', color: CAST13.mbaku.color, fields: [{ label: 'Contexto', text: 'Líder de los Jabari, antiguo rival y después aliado de T’Challa.' }, { label: 'Última situación', text: 'Reclama el trono de Wakanda.' }] },
  { id: 'okoye', name: 'Okoye', kind: 'Personaje', mono: 'OK', color: CAST13.okoye.color, fields: [{ label: 'Contexto', text: 'Antigua general de las Dora Milaje.' }, { label: 'Última situación', text: 'Combate como Midnight Angel.' }] },
  { id: 'riri-williams', name: 'Riri Williams', kind: 'Personaje', mono: 'RW', color: RIRI, fields: [{ label: 'Contexto', text: 'Inventora del MIT que creó el detector de vibranium y su propia armadura.' }, { label: 'Última situación', text: 'Regresa a Estados Unidos; su historia continúa en Ironheart.' }] },
  { id: 'namora', name: 'Namora', kind: 'Personaje', mono: 'NA', color: CAST13.namora.color, fields: [{ label: 'Contexto', text: 'Guerrera talokanil de confianza de Namor.' }, { label: 'Última situación', text: 'Leal a Namor.' }] },
  { id: 'attuma', name: 'Attuma', kind: 'Personaje', mono: 'AT', color: CAST13.attuma.color, fields: [{ label: 'Contexto', text: 'Guerrero talokanil.' }, { label: 'Última situación', text: 'Cuestiona la paz; Namor le explica que la relación con Wakanda puede beneficiar a Talokan.' }] },
]

