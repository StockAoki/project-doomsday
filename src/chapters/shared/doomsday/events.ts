/* ═══════════════════════════════════════════════════════════════
   Acontecimientos y misterios del Capítulo 20 (fuente única para la
   escena 17, el centro de operaciones y el tablero de misterios).
   Solo hechos de las películas o de comunicados oficiales.
   ═══════════════════════════════════════════════════════════════ */

export interface KeyEvent {
  id: string
  label: string
  when: string
  chapter: string
  text: string
  source: string
  color: string
  /** Uno de los tres acontecimientos del adelanto de Encore. */
  encore?: boolean
}

export const ENCORE_SOURCE = 'The Walt Disney Company · «Russo Brothers… Avengers: Endgame – Encore… Doomsday» (29/09/2026)'

export const KEY_EVENTS: KeyEvent[] = [
  { id: 'endgame', label: 'Steve se queda con Peggy', when: 'Avengers: Endgame', chapter: 'c06', text: 'Tras devolver las gemas, Steve vive su vida con Peggy y, ya anciano, entrega el escudo a Sam.', source: 'Avengers: Endgame', color: '#4A7AE8' },
  { id: 'tree', label: 'Nace el árbol multiversal', when: 'Loki T2', chapter: 'c10', text: 'Loki sostiene las líneas temporales en el final del tiempo.', source: 'Loki T2', color: '#4FD88A' },
  { id: 'clea', label: 'La advertencia de Clea', when: 'Multiverse of Madness', chapter: 'c09', text: 'Clea le dice a Strange que ha provocado una incursión.', source: 'Doctor Strange in the Multiverse of Madness', color: '#C84AE8' },
  { id: 'ship', label: 'La nave del «4»', when: 'Thunderbolts*', chapter: 'c14', text: 'Los New Avengers detectan una nave extradimensional con el símbolo de los Cuatro Fantásticos.', source: 'Thunderbolts*', color: '#6FC4FF' },
  { id: 'franklin', label: 'Doom junto a Franklin', when: 'First Steps', chapter: 'c16', text: 'En la escena de mitad de créditos, Doom aparece junto a Franklin en Tierra-828.', source: 'The Fantastic Four: First Steps', color: '#2FBF6A' },
  { id: 'return', label: 'Steve Rogers regresará', when: 'Avance oficial', chapter: 'c18', text: 'Marvel Entertainment publica «Steve Rogers Will Return».', source: 'Marvel Entertainment · YouTube', color: '#4A7AE8' },
  { id: 'loki-steve', label: 'Loki visita a Steve y Peggy', when: 'Adelanto de Encore', chapter: 'c18', text: 'Loki llama a la puerta de Steve cuando él y Peggy viven su «final feliz».', source: ENCORE_SOURCE, color: '#4FD88A', encore: true },
  { id: 'doom-banner', label: 'Doom va en busca de Bruce Banner', when: 'Adelanto de Encore', chapter: 'c18', text: 'Doom «recoge» a Bruce Banner. Disney dice que lo hace por razones desconocidas.', source: ENCORE_SOURCE, color: '#2FBF6A', encore: true },
  { id: 'tva-collapse', label: 'La TVA ve colapsar el multiverso', when: 'Adelanto de Encore', chapter: 'c18', text: 'Mobius, Casey y OB observan una cadena de incursiones simultáneas. La causa es, por ahora, un misterio.', source: ENCORE_SOURCE, color: '#FF8A2A', encore: true },
  { id: 'final-trailer', label: 'Tráiler final', when: '23/11/2026', chapter: 'c20', text: 'Marvel publica el tráiler final y el póster de la máscara de Doom.', source: 'Disney UK Press (23/11/2026)', color: '#2FBF6A' },
]

export const ENCORE_EVENTS = KEY_EVENTS.filter((e) => e.encore)

export interface Mystery {
  id: string
  q: string
  known: string
  source: string
}

export const PENDING_MYSTERIES: Mystery[] = [
  { id: 'cause', q: '¿Qué provoca el colapso multiversal?', known: 'Disney: las incursiones simultáneas son «un misterio por ahora».', source: ENCORE_SOURCE },
  { id: 'franklin', q: '¿Qué quiere Doom de Franklin?', known: 'Solo sabemos que aparece a su lado al final de First Steps.', source: 'The Fantastic Four: First Steps' },
  { id: 'banner', q: '¿Para qué busca Doom a Bruce Banner?', known: 'Disney: «por razones desconocidas».', source: ENCORE_SOURCE },
  { id: 'loki', q: '¿Por qué busca Loki a Steve?', known: 'Solo sabemos que llama a su puerta.', source: ENCORE_SOURCE },
  { id: 'ship', q: '¿Quién viaja en la nave del «4» y por qué?', known: 'Solo sabemos que fue detectada desde la Watchtower.', source: 'Thunderbolts*' },
  { id: 'xmen', q: '¿Qué versiones de los X-Men veremos?', known: 'Los actores están confirmados; sus versiones y cronología, no.', source: 'Disney UK Press (23/11/2026) · guía de Disney+' },
  { id: 'rings', q: '¿Qué significa la señal de los diez anillos?', known: 'Sigue sin explicación.', source: 'Shang-Chi y la leyenda de los diez anillos' },
  { id: 'monica', q: '¿Volverá Monica Rambeau de la otra realidad?', known: 'No hay anuncio oficial.', source: 'The Marvels' },
]
