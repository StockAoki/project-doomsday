import type { SceneComponentProps } from '../../../types/presentation'
import { type Activity, Evaluation } from '../../shared/Evaluation'
import type { GemId } from '../c03/gemData'
import { GEM_BY_ID } from '../c03/gemData'

/* ═══════════════════════════════════════════════════════════════
   Escena 24 · Evaluación final de la Saga del Infinito (10 actividades).
   El motor de evaluación es compartido: chapters/shared/Evaluation.tsx.
   El resultado se guarda con saveScore('c06-final').
   ═══════════════════════════════════════════════════════════════ */

const ACTIVITIES: Activity[] = [
  {
    kind: 'order',
    title: 'Ordena la saga cronológicamente',
    items: [
      { id: 'armor', label: 'La primera armadura', sub: '2008' },
      { id: 'ny', label: 'La batalla de Nueva York', sub: '2012' },
      { id: 'ultron', label: 'Ultrón', sub: '2015' },
      { id: 'civil', label: 'Civil War', sub: '2016' },
      { id: 'snap', label: 'El chasquido de Thanos', sub: '2018' },
      { id: 'hulk', label: 'El chasquido de Hulk', sub: '2023' },
    ],
    shuffled: ['civil', 'snap', 'armor', 'hulk', 'ultron', 'ny'],
    why: 'Iron Man (2008) → Los Vengadores (2012) → La era de Ultrón (2015) → Civil War (2016) → Infinity War (2018) → Endgame (2023).',
  },
  {
    kind: 'assign',
    title: 'Identifica las seis Gemas del Infinito',
    help: 'Toca cada gema para cambiar su nombre.',
    options: ['Espacio', 'Mente', 'Realidad', 'Poder', 'Tiempo', 'Alma'],
    items: (['tiempo', 'realidad', 'espacio', 'alma', 'mente', 'poder'] as GemId[]).map((g) => ({ id: g, label: '', answer: GEM_BY_ID[g].name, gem: g })),
    why: 'Espacio azul (Teseracto) · Mente amarilla (cetro) · Realidad roja (Éter) · Poder morada (Orbe) · Tiempo verde (Ojo de Agamotto) · Alma naranja (Vormir).',
  },
  {
    kind: 'assign',
    title: '¿A qué misión del atraco fue cada equipo?',
    help: 'Toca cada equipo para cambiar el destino.',
    options: ['Nueva York 2012', 'Asgard 2013', 'Morag 2014', 'Vormir 2014'],
    items: [
      { id: 'ny', label: 'Tony, Steve, Bruce y Scott', answer: 'Nueva York 2012' },
      { id: 'asg', label: 'Thor y Rocket', answer: 'Asgard 2013' },
      { id: 'mor', label: 'Rhodey y Nebula', answer: 'Morag 2014' },
      { id: 'vor', label: 'Natasha y Clint', answer: 'Vormir 2014' },
    ],
    why: 'Nueva York: Mente, Tiempo (y Espacio, al final desde 1970) · Asgard: Realidad · Morag: Poder · Vormir: Alma.',
  },
  {
    kind: 'assign',
    title: 'Relaciona cada personaje con su momento',
    help: 'Toca cada personaje para cambiar la historia.',
    options: ['El busca de Fury', 'Camp Lehigh 1970', 'Asgard 2013', 'La Gema del Tiempo', 'Vormir'],
    items: [
      { id: 'carol', label: 'Captain Marvel', answer: 'El busca de Fury' },
      { id: 'howard', label: 'Howard Stark', answer: 'Camp Lehigh 1970' },
      { id: 'frigga', label: 'Frigga', answer: 'Asgard 2013' },
      { id: 'ancient', label: 'La Anciana', answer: 'La Gema del Tiempo' },
      { id: 'skull', label: 'Red Skull', answer: 'Vormir' },
    ],
    why: 'Fury avisó a Carol con su busca · Tony habló con su padre en 1970 · Thor se despidió de su madre · la Anciana dio a Bruce la Gema del Tiempo · Red Skull guarda la Gema del Alma.',
  },
  {
    kind: 'mc',
    title: '¿Qué Thanos lucha en la batalla final?',
    options: ['El de 2018, que resucitó', 'El de 2014, traído del pasado', 'Un clon creado por Nebula', 'El de otro universo'],
    answer: 1,
    why: 'El Thanos de 2018 murió a manos de Thor. El de la batalla final es su versión de 2014, que viajó al presente.',
  },
  {
    kind: 'mc',
    title: '¿Qué Loki escapa con el Teseracto?',
    options: ['El de Infinity War', 'El de Ragnarok', 'El de 2012', 'Ninguno'],
    answer: 2,
    why: 'Es el Loki de 2012, justo después de la batalla de Nueva York. El de Infinity War murió a manos de Thanos.',
  },
  {
    kind: 'assign',
    title: '¿Quién vuelve con el chasquido de Hulk?',
    help: 'Toca cada ficha: vuelve o no vuelve.',
    options: ['Vuelve', 'No vuelve'],
    items: [
      { id: 'spider', label: 'Spider-Man', answer: 'Vuelve' },
      { id: 'natasha', label: 'Natasha', answer: 'No vuelve' },
      { id: 'wanda', label: 'Wanda', answer: 'Vuelve' },
      { id: 'vision', label: 'Vision', answer: 'No vuelve' },
      { id: 'strange', label: 'Doctor Strange', answer: 'Vuelve' },
      { id: 'loki', label: 'Loki (Infinity War)', answer: 'No vuelve' },
    ],
    why: 'Solo vuelven los que se convirtieron en polvo con el chasquido. Natasha, Vision y Loki murieron de otra forma.',
  },
  {
    kind: 'mc',
    title: '¿Por qué es Bruce quien hace el chasquido?',
    options: ['Porque es el más listo', 'Porque la energía es sobre todo radiación gamma', 'Porque Tony se lo ordena', 'Porque Thor no quiere'],
    answer: 1,
    why: 'La energía de las gemas es principalmente gamma, y Hulk es el único capaz de resistirla.',
  },
  {
    kind: 'mc',
    title: '¿Quién levanta Mjolnir en la batalla final?',
    options: ['Tony Stark', 'Captain Marvel', 'Steve Rogers', 'Bruce Banner'],
    answer: 2,
    why: 'Steve ya lo había movido un poco en La era de Ultrón. En Endgame demuestra que es digno.',
  },
  {
    kind: 'mc',
    title: '¿Qué hace Steve después de devolver las gemas?',
    options: ['Vuelve al momento exacto', 'Se queda en el pasado con Peggy', 'Se pierde en el reino cuántico', 'Se une a la TVA'],
    answer: 1,
    why: 'Decide quedarse y vivir su vida con Peggy. Vuelve de anciano y le entrega el escudo a Sam.',
  },
]

export function FinalEval(props: SceneComponentProps) {
  return <Evaluation {...props} activities={ACTIVITIES} scoreId="c06-final" kicker="Evaluación final · Saga del Infinito" accent="#E0A42B" verdicts={['Perfecto. Conoces la saga entera.', 'Muy bien. Eres toda una agente.', 'Lo importante es la historia: repasa abajo lo que faltó.']} />
}
