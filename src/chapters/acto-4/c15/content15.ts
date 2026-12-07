import type { HeroFile } from '../../shared/heroes/compare'
import type { SourceKind } from '../../shared/tva/tvaTheme'
import { CAST15, CEREBRO, GAMBIT, KURT, MAG, MYSTIQUE, PHOENIX, RUBY, SENTINEL, X_BLUE, X_YELLOW } from './data15'

/* ═══════════════════════════════════════════════════════════════
   Contenido del Capítulo 15. Cada dato lleva su procedencia:
   'fox' (películas de Fox), 'mcu' (Marvel Studios), 'comic'
   (referencia de los cómics), 'interp' (simplificación de la
   presentación) o 'sim' (simulación educativa).
   ═══════════════════════════════════════════════════════════════ */

export interface Fact15 {
  t: string
  d: string
  src: SourceKind
}

/* ───────────── Escena 2 · ¿Qué es un mutante? ───────────── */

export type HeroKind = 'mutant' | 'soldier' | 'experiment' | 'magic' | 'tech'

export const KINDS: { id: HeroKind; label: string; color: string; d: string }[] = [
  { id: 'mutant', label: 'Mutante', color: X_YELLOW, d: 'Nace con el gen X. Sus capacidades vienen de su propia biología.' },
  { id: 'soldier', label: 'Supersoldado', color: '#5A8BFF', d: 'Persona corriente mejorada con un suero.' },
  { id: 'experiment', label: 'Experimento', color: '#5BD45B', d: 'Sus poderes aparecen por un experimento o un accidente científico.' },
  { id: 'magic', label: 'Magia', color: '#FF9A3A', d: 'Aprende a usar fuerzas místicas mediante el estudio.' },
  { id: 'tech', label: 'Tecnología', color: '#C8D2E0', d: 'Sus capacidades vienen de un traje, un arma o un dispositivo.' },
]

export const CLASSIFY: { id: string; name: string; answer: HeroKind; why: string }[] = [
  { id: 'scott', name: 'Cíclope', answer: 'mutant', why: 'Nace con su mutación: sus rayos ópticos son parte de su biología.' },
  { id: 'steve', name: 'Steve Rogers', answer: 'soldier', why: 'El suero del supersoldado lo transformó (Capítulo 02).' },
  { id: 'strange', name: 'Doctor Strange', answer: 'magic', why: 'Estudió las artes místicas en Kamar-Taj.' },
  { id: 'storm', name: 'Storm', answer: 'mutant', why: 'Su control del clima es una mutación de nacimiento.' },
  { id: 'tony', name: 'Tony Stark', answer: 'tech', why: 'Sus capacidades están en sus armaduras.' },
  { id: 'bruce', name: 'Bruce Banner', answer: 'experiment', why: 'Hulk surge de un experimento con radiación gamma.' },
  { id: 'namor', name: 'Namor', answer: 'mutant', why: 'En Wakanda Forever se describe a sí mismo como mutante (Capítulo 13).' },
  { id: 'sam', name: 'Sam Wilson', answer: 'tech', why: 'Vuela gracias a sus alas mecánicas; no tiene el suero.' },
]

/* ───────────── Escena 3 · Un mundo que teme lo diferente ───────────── */

export const FEAR_CHAIN: Fact15[] = [
  { t: 'Miedo', d: 'Parte de la sociedad teme lo que los mutantes podrían hacer con sus capacidades.', src: 'fox' },
  { t: 'Discriminación', d: 'Los mutantes son rechazados, señalados o tratados como peligrosos por ser como son.', src: 'fox' },
  { t: 'Persecución', d: 'Algunos gobiernos y grupos quieren registrarlos, controlarlos o experimentar con ellos.', src: 'fox' },
  { t: 'Conflicto político', d: 'En X-Men (2000), un senador defiende una ley de registro de mutantes.', src: 'fox' },
]

/* ───────────── Escena 4 · Charles Xavier ───────────── */

export const CHARLES_SKILLS: { id: string; tab: string; t: string; d: string; src: SourceKind; wave: number }[] = [
  { id: 'read', tab: 'Telepatía', t: 'Leer mentes', d: 'Percibe pensamientos, recuerdos y emociones de otras personas. Es uno de los telépatas más poderosos de las películas.', src: 'fox', wave: 0 },
  { id: 'talk', tab: 'Comunicación', t: 'Hablar mente a mente', d: 'Puede comunicarse mentalmente con otras personas, aunque estén lejos o no puedan oírle.', src: 'fox', wave: 1 },
  { id: 'halt', tab: 'Influencia', t: 'Detener e influir', d: 'En varias películas inmoviliza a personas o influye en su percepción. Suele evitar hacerlo: respeta la voluntad ajena.', src: 'fox', wave: 2 },
  { id: 'amp', tab: 'Cerebro', t: 'Amplificación', d: 'Con Cerebro, su telepatía alcanza todo el planeta para localizar personas, sobre todo mutantes.', src: 'fox', wave: 3 },
  { id: 'peace', tab: 'Filosofía', t: 'Convivencia pacífica', d: 'Cree que humanos y mutantes pueden vivir juntos si se conocen y se respetan.', src: 'fox', wave: 1 },
  { id: 'school', tab: 'Fundador', t: 'Fundador de los X-Men', d: 'Funda una escuela para que los jóvenes mutantes aprendan a controlar sus capacidades y, con ella, a los X-Men.', src: 'fox', wave: 0 },
]

/* ───────────── Escena 5 · Erik Lehnsherr ───────────── */

export const ERIK_LIFE: Fact15[] = [
  { t: 'Una infancia en el Holocausto', d: 'Siendo un niño judío, Erik es llevado a un campo de concentración nazi durante la Segunda Guerra Mundial y separado de sus padres.', src: 'fox' },
  { t: 'El primer despertar', d: 'Al ver cómo se llevan a sus padres, el dolor hace que doble una verja metálica sin tocarla. Es la primera vez que se manifiesta su poder.', src: 'fox' },
  { t: 'La persecución', d: 'En X-Men: First Class, el científico Klaus Schmidt —más tarde Sebastian Shaw— intenta forzar su poder y asesina a su madre ante él.', src: 'fox' },
  { t: 'El control', d: 'Con los años aprende a dominar los campos magnéticos y todo lo metálico. Charles le ayudará a encontrar un equilibrio entre la ira y la serenidad.', src: 'fox' },
  { t: 'Su temor', d: 'Erik ha visto de lo que es capaz el odio organizado. Teme que los mutantes sufran una persecución semejante y está dispuesto a todo para impedirlo.', src: 'fox' },
]

/* ───────────── Escena 6 · X-Men: First Class ───────────── */

export const FIRST_CLASS: { year?: string; t: string; d: string; who?: keyof typeof CAST15 }[] = [
  { year: '1962', t: 'Charles conoce a Erik', d: 'Charles lo salva cuando Erik intenta atrapar él solo a Sebastian Shaw. Se hacen amigos.', who: 'charles' },
  { t: 'Sebastian Shaw', d: 'Un mutante que absorbe energía y quiere provocar una guerra nuclear para que los mutantes hereden el mundo.', who: 'shaw' },
  { t: 'Los primeros X-Men', d: 'Con la ayuda de la CIA reclutan a jóvenes mutantes, entre ellos Raven y Hank, y los entrenan juntos.', who: 'hank' },
  { t: 'La crisis de los misiles', d: 'Dentro de la ficción de la película, Shaw manipula la crisis de los misiles de Cuba. El grupo lo enfrenta frente a la costa.', who: 'erik' },
  { t: 'Dos caminos', d: 'Erik derrota a Shaw y, cuando los barcos atacan, intenta volver los misiles contra ellos. Charles quiere detenerlo.', who: 'erik' },
  { t: 'La lesión', d: 'Una bala desviada alcanza la columna de Charles: pierde la movilidad de las piernas.', who: 'charles' },
  { t: 'La separación', d: 'Erik se marcha con Raven y otros mutantes y adopta el nombre de Magneto. Charles abre su escuela.', who: 'raven' },
]

export const IDEALS = {
  charles: { t: 'Charles', color: CEREBRO, d: 'Convivir, enseñar y demostrar que los mutantes no son una amenaza. Confía en que la humanidad puede cambiar.' },
  erik: { t: 'Erik', color: MAG, d: 'Proteger a los mutantes a cualquier precio. No confía en que quienes los temen vayan a cambiar por sí solos.' },
  shared: 'Los dos quieren lo mismo: que los mutantes estén a salvo. Discrepan en el cómo.',
}

/* ───────────── Escena 7 · La Mansión X ───────────── */

export const MANSION: { id: string; name: string; x: number; y: number; w: number; h: number; d: string; src: SourceKind }[] = [
  { id: 'aulas', name: 'Aulas', x: 8, y: 30, w: 22, h: 18, d: 'Los alumnos estudian asignaturas corrientes además de aprender sobre sí mismos. Es, ante todo, una escuela.', src: 'fox' },
  { id: 'biblioteca', name: 'Biblioteca', x: 34, y: 30, w: 18, h: 18, d: 'Un lugar tranquilo para estudiar y conversar. Charles conversa a menudo con sus alumnos.', src: 'interp' },
  { id: 'labs', name: 'Laboratorios', x: 56, y: 30, w: 20, h: 18, d: 'Donde Hank McCoy investiga y crea tecnología para el equipo.', src: 'fox' },
  { id: 'entreno', name: 'Sala de entrenamiento', x: 8, y: 56, w: 30, h: 16, d: 'Una sala para practicar en situaciones simuladas. En The Last Stand se ve a los X-Men entrenando en ella.', src: 'fox' },
  { id: 'hangar', name: 'Hangar', x: 42, y: 56, w: 26, h: 16, d: 'Oculto bajo la mansión: guarda el avión de los X-Men.', src: 'fox' },
  { id: 'cerebro', name: 'Cerebro', x: 72, y: 56, w: 18, h: 16, d: 'La cámara esférica que amplifica la telepatía de Charles, en los niveles inferiores.', src: 'fox' },
]

/* ───────────── Escena 8 · Cerebro ───────────── */

export const CEREBRO_SIGNALS: { id: keyof typeof CAST15; name: string; tag: string; d: string }[] = [
  { id: 'scott', name: 'Cíclope', tag: 'Rayos ópticos', d: 'Scott Summers. Líder de campo de los X-Men.' },
  { id: 'jean', name: 'Jean Grey', tag: 'Telepatía · telequinesis', d: 'Una de las mutantes más poderosas.' },
  { id: 'storm', name: 'Storm', tag: 'Control del clima', d: 'Ororo Munroe. Profesora y miembro de los X-Men.' },
  { id: 'logan', name: 'Wolverine', tag: 'Regeneración · garras', d: 'Logan. Su esqueleto está recubierto de adamantium.' },
  { id: 'rogue', name: 'Rogue', tag: 'Absorción por contacto', d: 'Absorbe energía, recuerdos y poderes al tocar la piel.' },
  { id: 'kurt', name: 'Nightcrawler', tag: 'Teletransportación', d: 'Kurt Wagner. Aparece y desaparece en una nube de humo.' },
  { id: 'hank', name: 'Bestia', tag: 'Genio · fuerza', d: 'Hank McCoy. Científico de los X-Men.' },
  { id: 'raven', name: 'Mystique', tag: 'Cambio de forma', d: 'Raven Darkhölme. Puede adoptar cualquier apariencia.' },
  { id: 'remy', name: 'Gambito', tag: 'Energía cinética', d: 'Remy LeBeau. Carga objetos de energía.' },
  { id: 'bobby', name: 'Iceman', tag: 'Hielo', d: 'Bobby Drake. Genera y controla el hielo.' },
  { id: 'kitty', name: 'Kitty Pryde', tag: 'Atravesar la materia', d: 'Puede volverse intangible.' },
  { id: 'colossus', name: 'Colossus', tag: 'Piel de acero', d: 'Piotr Rasputin. Su cuerpo se vuelve metálico.' },
  { id: 'erik', name: 'Magneto', tag: 'Magnetismo', d: 'Erik Lehnsherr. Charles lo localiza… pero no puede controlarlo.' },
]

/* ───────────── Escenas 9–13 · expedientes ───────────── */

export const CYCLOPS: Fact15[] = [
  { t: 'Rayos ópticos', d: 'De sus ojos salen rayos que golpean con una fuerza capaz de derribar muros o lanzar objetos.', src: 'fox' },
  { t: 'No son rayos de calor', d: 'En los cómics se describen como energía de fuerza de impacto: empujan y destrozan, no queman.', src: 'comic' },
  { t: 'Sin control', d: 'No puede apagarlos: en cuanto abre los ojos sin protección, el rayo sale.', src: 'fox' },
  { t: 'El visor', d: 'Unas lentes especiales contienen el rayo y le permiten regular su apertura. En los cómics son de cuarzo rubí.', src: 'fox' },
  { t: 'Líder', d: 'Es el líder de campo de los X-Men en la trilogía original.', src: 'fox' },
  { t: 'Jean y Logan', d: 'Su pareja es Jean Grey; Logan también se siente atraído por ella, y eso alimenta su rivalidad.', src: 'fox' },
]

export const BEAST_FACTS: Fact15[] = [
  { t: 'Un genio', d: 'Hank McCoy es un científico brillante. En First Class diseña la primera versión de Cerebro y el avión del equipo.', src: 'fox' },
  { t: 'Su mutación', d: 'De joven solo tiene pies prensiles. Un suero que crea para ocultarlo lo transforma: pelaje azul, garras y rasgos felinos.', src: 'fox' },
  { t: 'Fuerza y agilidad', d: 'Es muy fuerte, salta y trepa con gran agilidad, sin perder su mente científica.', src: 'fox' },
  { t: 'Dentro de los X-Men', d: 'Profesor, científico y aliado de Charles. En The Last Stand trabaja en el gobierno como responsable de asuntos mutantes.', src: 'fox' },
]

export const MYSTIQUE_FACTS: Fact15[] = [
  { t: 'Cambiar de forma', d: 'Puede adoptar la apariencia y la voz de cualquier persona. Su forma natural es azul, con ojos amarillos.', src: 'fox' },
  { t: 'Charles', d: 'En First Class crece junto a Charles, que la trata como a una hermana.', src: 'fox' },
  { t: 'Erik', d: 'Al final de First Class se marcha con Erik. En la trilogía original es su aliada más cercana.', src: 'fox' },
  { t: 'Momentos clave', d: 'Se infiltra en lugares vigilados haciéndose pasar por otras personas. En Days of Future Past, sus decisiones cambian el futuro.', src: 'fox' },
]

export const MYSTIQUE_VERSIONS = [
  { who: 'Rebecca Romijn', films: 'X-Men · X2 · The Last Stand', d: 'Aliada de Magneto, fría y eficaz. Confirmada para Doomsday.' },
  { who: 'Jennifer Lawrence', films: 'First Class · Days of Future Past · Apocalypse · Dark Phoenix', d: 'Raven joven: la hermana de Charles que duda entre los dos caminos.' },
]

export const KURT_FACTS: Fact15[] = [
  { t: 'Teletransportación', d: 'Desaparece y reaparece en otro punto en un instante, dejando una nube de humo oscuro.', src: 'fox' },
  { t: 'Su aspecto', d: 'Piel azul, cola, orejas puntiagudas y ojos amarillos. Su piel está cubierta de marcas relacionadas con su fe.', src: 'fox' },
  { t: 'X2 (2003)', d: 'Aparece atacando la Casa Blanca bajo control mental. Después se une a los X-Men contra William Stryker.', src: 'fox' },
  { t: 'Fe y bondad', d: 'Antiguo artista de circo alemán, profundamente religioso: reza y perdona a pesar del rechazo que sufre.', src: 'fox' },
  { t: 'Con los demás', d: 'Su amabilidad le gana la confianza de Storm y del equipo. En Apocalypse, una versión joven se hace amiga de Scott y Jean.', src: 'fox' },
]

export const GAMBIT_FACTS: Fact15[] = [
  { t: 'Energía cinética', d: 'Carga objetos con energía; al lanzarlos, estallan.', src: 'fox' },
  { t: 'Las cartas', d: 'Su arma favorita: una baraja de naipes que convierte en proyectiles explosivos.', src: 'fox' },
  { t: 'El bastón', d: 'Pelea con un bastón y con una gran agilidad.', src: 'fox' },
  { t: 'Los X-Men', d: 'En los cómics es un miembro clásico de los X-Men, y su historia está muy unida a Rogue.', src: 'comic' },
]

export const GAMBIT_VERSIONS = [
  { who: 'Taylor Kitsch', film: 'X-Men Origins: Wolverine (2009)', d: 'Logan lo busca para encontrar la instalación de Stryker. Su papel en la película es secundario.' },
  { who: 'Channing Tatum', film: 'Deadpool & Wolverine (2024)', d: 'Uno de los héroes olvidados que sobreviven en el Vacío. Lucha junto a Blade, Elektra y Laura en la resistencia.' },
]

/* ───────────── Escena 14 · Los demás X-Men ───────────── */

const NOT_CONFIRMED = 'No figura en el reparto oficial publicado de Avengers: Doomsday.'

export const OTHER_XMEN: HeroFile[] = [
  { id: 'logan', name: 'Logan', alias: 'Wolverine', mono: 'W', color: X_YELLOW, identity: 'Mutante con un factor de regeneración y garras. Su esqueleto fue recubierto de adamantium (Capítulo 11).', powers: 'Regeneración, sentidos agudos, garras de adamantium.', gear: 'Ninguno: su cuerpo es el arma.', history: 'Llega a la escuela con Rogue en X-Men (2000) y se convierte en el X-Man más conocido. Muere en Logan (2029); otra variante llega en Deadpool & Wolverine.', last: NOT_CONFIRMED, mystery: 'Su historia completa está en el Capítulo 11.' },
  { id: 'jean-grey', name: 'Jean Grey', mono: 'JG', color: PHOENIX, identity: 'Mutante telépata y telequinética, alumna y después profesora.', powers: 'Telepatía y telequinesis; el poder asociado a Phoenix.', gear: 'Uniforme de los X-Men.', history: 'Pareja de Scott. Se sacrifica en X2 y vuelve transformada en The Last Stand.', last: NOT_CONFIRMED },
  { id: 'storm', name: 'Ororo Munroe', alias: 'Storm', mono: 'ST', color: '#DDE6F2', identity: 'Mutante que controla el clima. Profesora en la escuela.', powers: 'Viento, lluvia, niebla, rayos, tormentas.', gear: 'Uniforme de los X-Men.', history: 'Miembro esencial de los X-Men en todas las etapas. En el futuro de Days of Future Past es una de las supervivientes.', last: NOT_CONFIRMED },
  { id: 'rogue', name: 'Rogue', mono: 'RG', color: '#4FB86A', identity: 'Joven mutante que huye de casa tras manifestar su poder.', powers: 'Al tocar la piel de otra persona absorbe su energía, sus recuerdos y, si es mutante, sus poderes.', gear: 'Guantes: no puede tocar a nadie sin riesgo.', history: 'Llega a la escuela con Logan en X-Men (2000). Magneto quiere usar su poder en su máquina.', last: NOT_CONFIRMED },
  { id: 'iceman', name: 'Bobby Drake', alias: 'Iceman', mono: 'IC', color: '#9FE0FF', identity: 'Alumno de la escuela y amigo de Rogue.', powers: 'Genera y controla el hielo.', gear: 'Uniforme de los X-Men.', history: 'Crece en la trilogía hasta convertirse en un X-Man completo. Es otro de los supervivientes del futuro de 2023.', last: NOT_CONFIRMED },
  { id: 'kitty-pryde', name: 'Kitty Pryde', mono: 'KP', color: '#E8A0C8', identity: 'Alumna de la escuela.', powers: 'Atraviesa paredes y objetos volviéndose intangible.', gear: 'Uniforme de los X-Men.', history: 'En Days of Future Past es quien envía la conciencia de Logan al pasado (en la película; en los cómics esa historia es distinta).', last: NOT_CONFIRMED },
  { id: 'colossus', name: 'Piotr Rasputin', alias: 'Colossus', mono: 'CO', color: '#A8B4C4', identity: 'Mutante de gran tamaño y carácter tranquilo.', powers: 'Convierte su piel en acero: fuerza y resistencia enormes.', gear: '—', history: 'Aparece con los X-Men desde X2 y en el futuro de Days of Future Past. Su versión de las películas de Deadpool es otra interpretación.', last: NOT_CONFIRMED },
]

/* ───────────── Escena 15 · La trilogía original ───────────── */

export const TRILOGY: { id: string; year: string; title: string; color: string; beats: Fact15[] }[] = [
  {
    id: 'x1',
    year: '2000',
    title: 'X-Men',
    color: X_BLUE,
    beats: [
      { t: 'Logan y Rogue', d: 'Rogue huye de casa y se encuentra con Logan. Ambos llegan a la escuela de Charles.', src: 'fox' },
      { t: 'El miedo político', d: 'Un senador impulsa una ley para registrar a los mutantes.', src: 'fox' },
      { t: 'El plan de Magneto', d: 'Construye una máquina que provoca mutaciones y quiere usar a Rogue para hacerla funcionar ante líderes mundiales.', src: 'fox' },
      { t: 'El enfrentamiento', d: 'Los X-Men lo detienen y salvan a Rogue. Magneto acaba en una prisión de plástico.', src: 'fox' },
    ],
  },
  {
    id: 'x2',
    year: '2003',
    title: 'X2',
    color: '#5BE3A0',
    beats: [
      { t: 'William Stryker', d: 'Un militar con un largo historial de experimentos con mutantes ataca la escuela.', src: 'fox' },
      { t: 'El pasado de Logan', d: 'Stryker está relacionado con los experimentos que recubrieron de adamantium el esqueleto de Logan.', src: 'fox' },
      { t: 'Un Cerebro falso', d: 'Stryker quiere obligar a Charles a usar una copia de Cerebro para atacar a todos los mutantes. X-Men y Magneto colaboran temporalmente.', src: 'fox' },
      { t: 'El sacrificio de Jean', d: 'Jean se queda atrás para salvar a sus compañeros en el lago Alkali. Al final, una sombra con forma de ave aparece bajo el agua.', src: 'fox' },
    ],
  },
  {
    id: 'x3',
    year: '2006',
    title: 'X-Men: The Last Stand',
    color: PHOENIX,
    beats: [
      { t: 'La «cura»', d: 'Una empresa anuncia una supuesta cura que elimina la mutación. Los mutantes se dividen: ¿es una opción o una amenaza?', src: 'fox' },
      { t: 'El regreso de Jean', d: 'Jean vuelve transformada: un poder inmenso que ya no controla, al que llaman Phoenix.', src: 'fox' },
      { t: 'Pérdidas', d: 'Scott desaparece y Charles muere ante el poder de Jean. Magneto lidera un ataque contra la instalación de la cura.', src: 'fox' },
      { t: 'Consecuencias', d: 'Logan detiene a Jean. Rogue toma la cura y Magneto pierde sus poderes… aunque el final sugiere que no del todo.', src: 'fox' },
    ],
  },
]

/* ───────────── Escena 16 · Jean Grey y Phoenix ───────────── */

export const PHOENIX_VERSIONS = [
  { id: 'x3', film: 'X-Men: The Last Stand (2006)', who: 'Famke Janssen', d: 'Phoenix se presenta como una parte de la propia mente de Jean, un poder que Charles había contenido con barreras mentales. Al liberarse, ella ya no lo controla.' },
  { id: 'dp', film: 'Dark Phoenix (2019)', who: 'Sophie Turner', d: 'Durante una misión de rescate en el espacio, Jean absorbe una fuerza cósmica desconocida que amplifica su poder hasta lo incontrolable.' },
]

/* ───────────── Escena 17 · Los Centinelas ───────────── */

export const SENTINELS: { id: string; name: string; era: string; color: string; facts: Fact15[] }[] = [
  {
    id: 'trask',
    name: 'Bolivar Trask',
    era: 'El creador',
    color: SENTINEL,
    facts: [
      { t: 'Científico e industrial', d: 'Fascinado por los mutantes, defiende que suponen un peligro para la humanidad.', src: 'fox' },
      { t: 'Experimentos', d: 'Estudia a mutantes capturados para desarrollar un programa de defensa contra ellos.', src: 'fox' },
    ],
  },
  {
    id: 'proto',
    name: 'Centinelas de 1973',
    era: 'Primeros prototipos',
    color: '#C8A050',
    facts: [
      { t: 'Diseñados para detectar', d: 'Robots gigantes capaces de identificar a los mutantes.', src: 'fox' },
      { t: 'Presentados en Washington', d: 'Trask los muestra en un acto público ante el presidente de Estados Unidos.', src: 'fox' },
    ],
  },
  {
    id: 'future',
    name: 'Centinelas del futuro',
    era: '2023',
    color: '#8A3AC8',
    facts: [
      { t: 'Adaptables', d: 'Pueden cambiar su cuerpo para resistir y contrarrestar casi cualquier poder mutante.', src: 'fox' },
      { t: 'El origen de la adaptación', d: 'La película lo relaciona con el ADN de Mystique, capturada en 1973.', src: 'fox' },
      { t: 'Imparables', d: 'Persiguen también a los humanos que podrían tener descendientes mutantes.', src: 'fox' },
    ],
  },
]

export const ADAPT_POWERS = [
  { id: 'fire', label: 'Fuego', color: '#FF7A2A' },
  { id: 'ice', label: 'Hielo', color: '#9FE0FF' },
  { id: 'steel', label: 'Piel de acero', color: '#A8B4C4' },
  { id: 'portal', label: 'Portales', color: '#C86AFF' },
]

/* ───────────── Escena 18 · Un futuro destruido ───────────── */

export const SURVIVORS = ['Charles (mayor)', 'Erik (mayor)', 'Logan', 'Storm', 'Kitty Pryde', 'Iceman', 'Colossus', 'Bishop', 'Blink', 'Sunspot', 'Warpath']

/* ───────────── Escena 19 · Cambiar el pasado ───────────── */

export const DOFP_SYNC: { past: string; future: string }[] = [
  { past: 'Logan despierta en su cuerpo de 1973.', future: 'Kitty mantiene la conexión con su mente; el cuerpo de Logan duerme.' },
  { past: 'Encuentra a un Charles joven y desanimado: un suero de Hank le permite caminar, pero bloquea su telepatía.', future: 'Los supervivientes esperan. Cada minuto cuenta.' },
  { past: 'Liberan a Erik de una prisión bajo el Pentágono, con ayuda de un joven mutante muy veloz.', future: 'Los Centinelas rastrean el refugio.' },
  { past: 'En París, Mystique intenta matar a Trask. Erik intenta impedir que la capturen… a su manera.', future: 'El ataque comienza.' },
  { past: 'En Washington, Erik toma el control de los Centinelas. Charles habla con Raven.', future: 'Los supervivientes resisten hasta el último momento.' },
  { past: 'Raven decide no disparar a Trask.', future: 'El futuro de los Centinelas deja de existir.' },
]

export const TIME_RULES15 = [
  { id: 'dofp', t: 'Days of Future Past', color: X_YELLOW, d: 'No viaja el cuerpo: la conciencia de Logan regresa a su propio cuerpo del pasado. La película muestra que el futuro cambia.' },
  { id: 'eg', t: 'Endgame', color: '#5AC8FF', d: 'Viajan físicamente a través del reino cuántico. Cambiar el pasado crea una ramificación, no cambia su propio futuro (Capítulo 06).' },
  { id: 'loki', t: 'Loki', color: '#FFB43A', d: 'El deslizamiento temporal hace que Loki salte sin control entre pasado, presente y futuro de la TVA (Capítulo 10).' },
]

/* ───────────── Escena 22 · Apocalypse y Dark Phoenix ───────────── */

export const RECAST: { who: string; a: string; b: string }[] = [
  { who: 'Charles Xavier', a: 'Patrick Stewart', b: 'James McAvoy' },
  { who: 'Erik Lehnsherr', a: 'Ian McKellen', b: 'Michael Fassbender' },
  { who: 'Scott Summers', a: 'James Marsden', b: 'Tye Sheridan' },
  { who: 'Jean Grey', a: 'Famke Janssen', b: 'Sophie Turner' },
  { who: 'Hank McCoy', a: 'Kelsey Grammer', b: 'Nicholas Hoult' },
  { who: 'Raven / Mystique', a: 'Rebecca Romijn', b: 'Jennifer Lawrence' },
  { who: 'Kurt Wagner', a: 'Alan Cumming', b: 'Kodi Smit-McPhee' },
  { who: 'Ororo / Storm', a: 'Halle Berry', b: 'Alexandra Shipp' },
]

export const LATER_FILMS: { id: string; year: string; title: string; color: string; beats: string[] }[] = [
  { id: 'apoc', year: '2016', title: 'X-Men: Apocalypse', color: '#7A5AC8', beats: ['Despierta En Sabah Nur, Apocalypse, un mutante antiquísimo que se cree un dios.', 'Recluta seguidores, entre ellos Storm y Magneto.', 'Una nueva generación —Scott, Jean, Nightcrawler— se une a los X-Men.', 'Jean libera todo su poder para derrotar a Apocalypse.'] },
  { id: 'dark', year: '2019', title: 'Dark Phoenix', color: PHOENIX, beats: ['En una misión en el espacio, Jean absorbe una fuerza cósmica.', 'Pierde el control; el equipo se divide.', 'Mystique muere en el enfrentamiento.', 'Jean se sacrifica para proteger a los demás; la escuela pasa a llevar su nombre.'] },
]

/* ───────────── Escena 25 · The Marvels ───────────── */

export const MARVELS_FACTS: Fact15[] = [
  { t: 'Poderes entrelazados', d: 'Una anomalía conecta los poderes basados en la luz de Carol, Monica y Kamala. Cuando los usan a la vez, intercambian sus posiciones.', src: 'mcu' },
  { t: 'Dar-Benn', d: 'Líder kree que culpa a Carol de la destrucción de su mundo. Con uno de los brazaletes cuánticos —el otro es el de Kamala— abre saltos para robar recursos de otros planetas.', src: 'mcu' },
  { t: 'Una ruptura', d: 'Al final, el uso de los brazaletes abre una ruptura entre realidades que amenaza con no cerrarse.', src: 'mcu' },
]

export const MARVELS_ORIGINS = [
  { id: 'carol', t: 'Carol Danvers', d: 'Absorbió la energía del Teseracto en 1989 (Capítulo 06).' },
  { id: 'monica', t: 'Monica Rambeau', d: 'Obtuvo sus poderes al cruzar varias veces la barrera de Westview (Capítulo 07).' },
  { id: 'kamala', t: 'Kamala Khan', d: 'Admiradora de Carol; sus poderes de luz sólida despiertan con el brazalete de su familia (Ms. Marvel).' },
]

/* ───────────── Escena 28 · Las conexiones entre universos ───────────── */

export const REALITIES: { id: string; label: string; short: string; d: string; charles: string; src: SourceKind }[] = [
  { id: '616', label: 'Tierra-616', short: 'Universo principal del MCU.', d: 'Donde transcurren casi todos los capítulos anteriores. Hay referencias a mutantes (Namor, la mutación de Kamala), pero no un equipo de X-Men como el de Fox.', charles: 'No ha aparecido ningún Charles Xavier.', src: 'mcu' },
  { id: '10005', label: 'Tierra-10005', short: 'Realidad identificada en Deadpool & Wolverine.', d: 'La realidad de Deadpool, preservada tras la muerte de su ser ancla, Logan (Capítulo 11).', charles: 'En Logan, la película de su ser ancla, Charles (Patrick Stewart) muere en 2029.', src: 'mcu' },
  { id: '838', label: 'Tierra-838', short: 'Realidad de los Illuminati en Multiverse of Madness.', d: 'Allí aparecen versiones alternativas de Charles Xavier y Reed Richards entre los Illuminati (Capítulo 09).', charles: 'Un Charles de los Illuminati (Patrick Stewart), con otro aspecto y otra historia. Wanda lo derrota.', src: 'mcu' },
  { id: 'marvels', label: 'Realidad de The Marvels', short: 'Donde Monica encuentra a Bestia y Binary.', d: 'Una realidad alternativa sin número oficial confirmado. En ella existen los X-Men.', charles: 'No aparece en la escena.', src: 'mcu' },
]

/* ───────────── Escena 29 · Los X-Men confirmados ───────────── */

export const DOOMSDAY_XMEN: { id: keyof typeof CAST15; name: string; actor: string; power: string; films: string; color: string }[] = [
  { id: 'charles', name: 'Charles Xavier / Profesor X', actor: 'Patrick Stewart', power: 'Telepatía', films: 'X-Men · X2 · The Last Stand · Days of Future Past · Logan · Doctor Strange in the Multiverse of Madness', color: CEREBRO },
  { id: 'erik', name: 'Erik Lehnsherr / Magneto', actor: 'Ian McKellen', power: 'Magnetismo', films: 'X-Men · X2 · The Last Stand · Days of Future Past', color: MAG },
  { id: 'scott', name: 'Scott Summers / Cíclope', actor: 'James Marsden', power: 'Rayos ópticos', films: 'X-Men · X2 · The Last Stand · Days of Future Past', color: RUBY },
  { id: 'hank', name: 'Hank McCoy / Bestia', actor: 'Kelsey Grammer', power: 'Genio científico · fuerza', films: 'The Last Stand · Days of Future Past · The Marvels', color: '#3A5ACF' },
  { id: 'raven', name: 'Raven Darkhölme / Mystique', actor: 'Rebecca Romijn', power: 'Cambio de forma', films: 'X-Men · X2 · The Last Stand', color: MYSTIQUE },
  { id: 'kurt', name: 'Kurt Wagner / Nightcrawler', actor: 'Alan Cumming', power: 'Teletransportación', films: 'X2', color: KURT },
  { id: 'remy', name: 'Remy LeBeau / Gambito', actor: 'Channing Tatum', power: 'Energía cinética', films: 'Deadpool & Wolverine', color: GAMBIT },
]
