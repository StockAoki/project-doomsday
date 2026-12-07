import type { Chapter } from '../../types/presentation'
import { ASSEMBLED_STEPS, Assembled } from './c02/Assembled'
import { BATTLE_STEPS, BattleNY } from './c02/BattleNY'
import { BROKEN_STEPS, BrokenTeam } from './c02/BrokenTeam'
import { DebriefQuiz } from './c02/DebriefQuiz'
import { NUCLEAR_STEPS, NuclearGambit } from './c02/NuclearGambit'
import { RECRUIT_STEPS, Recruitment } from './c02/Recruitment'
import { RELICS_STEPS, Relics } from './c02/Relics'
import { THREAT_STEPS, ThreatAlert } from './c02/ThreatAlert'
import { THREAT_REVEAL_STEPS, TrueThreat } from './c02/TrueThreat'

/* ═══════════════════════════════════════════════════════════════
   ACTO I · CAPÍTULO 02 — NACEN LOS AVENGERS
   Basado en The Avengers (2012). Sin recursos multimedia
   obligatorios: todo se dibuja con SVG, Canvas y Three.js.
   Recursos opcionales: docs/recursos/acto-1-capitulo-02.md
   ═══════════════════════════════════════════════════════════════ */

const SHIELD = { primary: '#2B3A52', secondary: '#0E141E', accent: '#D8E1EA', glow: '#8FB8FF', base: '#05070B' }

const c02: Chapter = {
  id: 'c02',
  title: 'Nacen los Avengers',
  subtitle: 'Nueva York, 2012',
  music: 'music/acto-1/c02-tema.mp3',
  scenes: [
    /* 1 ─────────────────────────────────────────────────────────── */
    {
      id: 'amenaza',
      label: 'Una amenaza desconocida',
      layout: 'free',
      transition: 'fade',
      atmosphere: {
        mode: 'cosmic',
        palette: { primary: '#1B4FBF', secondary: '#06122E', accent: '#BFE6FF', glow: '#4FA8FF', base: '#020611' },
        intensity: 0.08,
        fog: 0.4,
      },
      blocks: [{ type: 'component', component: ThreatAlert, steps: THREAT_STEPS }],
      notes: `Empieza en silencio con "2012". Han pasado unos meses desde el final del capítulo anterior.

ESPACIO 1 → El Teseracto, que S.H.I.E.L.D. estudiaba en secreto, empieza a cargarse solo. Deja que el contador llegue al 100 %: el cubo abre un portal.
ESPACIO 2 → Alerta. Por el portal llega Loki, el hermano adoptivo de Thor. Tras su derrota en Asgard cayó al vacío… y alguien lo encontró.
ESPACIO 3 → Trae un cetro que le entregaron sus nuevos aliados. No digas todavía quiénes son.
ESPACIO 4 → Con el cetro controla mentes: le basta un toque para que Hawkeye y el Dr. Erik Selvig (el científico amigo de Thor) le obedezcan. Fíjate en sus ojos, que se vuelven azules.
ESPACIO 5 → Loki escapa con el Teseracto mientras la base se derrumba.
ESPACIO 6 → Su plan: abrir un portal sobre la Tierra para que entre un ejército alienígena, los Chitauri, y gobernar el planeta.

Dato extra: Nick Fury estaba presente y sobrevive de milagro. Ese mismo día decide reactivar la Iniciativa Avengers.`,
    },

    /* 2 ─────────────────────────────────────────────────────────── */
    {
      id: 'reclutamiento',
      label: 'Activando la iniciativa',
      layout: 'free',
      transition: 'slide',
      enterSfx: 'boot',
      atmosphere: { mode: 'doom', palette: SHIELD, intensity: 0.7 },
      blocks: [{ type: 'component', component: Recruitment, steps: RECRUIT_STEPS }],
      notes: `El Helicarrier es la base voladora de S.H.I.E.L.D.: un portaaviones que vuela gracias a cuatro rotores gigantes. Será el centro de operaciones del equipo.

ESPACIO 1 → Fury reactiva la Iniciativa que había descartado.
ESPACIOS 2 a 7 → cada uno recluta a un héroe (Fio puede abrir cualquier expediente con clic):
· Black Widow: la llaman en plena misión. Su encargo: traer a Banner.
· Hulk: Banner vivía escondido en Calcuta, curando enfermos. Fury lo quiere por su cerebro, para rastrear el Teseracto por su radiación gamma.
· Capitán América: Fury lo encuentra golpeando sacos en un gimnasio. Lleva poco tiempo despierto y se siente fuera de lugar.
· Iron Man: el agente Coulson le lleva los expedientes a la Torre Stark.
· Thor: nadie lo llama. Llega desde Asgard por su cuenta para llevarse a su hermano.
· Hawkeye: el último expediente sale en rojo. Recuérdale que está bajo el control de Loki.`,
    },

    /* 3 ─────────────────────────────────────────────────────────── */
    {
      id: 'tension',
      label: 'Seis héroes que no saben trabajar juntos',
      layout: 'free',
      transition: 'fade',
      atmosphere: {
        mode: 'embers',
        palette: { primary: '#B3121B', secondary: '#1A0607', accent: '#D9A72B', glow: '#FF4A2B', base: '#0A0505' },
        intensity: 0.6,
      },
      blocks: [{ type: 'component', component: BrokenTeam, steps: BROKEN_STEPS }],
      notes: `La red representa al equipo. Cada ESPACIO es un momento de la película.

1. En Alemania, el Capitán América e Iron Man capturan a Loki. Se rinde demasiado fácil: quería que lo atraparan.
2. Thor llega y se lo lleva. Iron Man y el Capitán lo persiguen y acaban peleando los tres en un bosque.
3. Ya en el Helicarrier discuten sin parar. Además descubren que Fury usaba el Teseracto para fabricar armas.
4. El cetro de Loki está en el laboratorio, junto a ellos. La película da a entender que aviva su ira.
5. Hawkeye, controlado, ataca el Helicarrier: Banner se transforma en Hulk, Thor queda atrapado en una celda que lanzan al vacío y Loki escapa. Las conexiones se rompen.
6. Pausa. El agente Phil Coulson, el hombre que los había reunido a todos y gran admirador del Capitán América, muere enfrentándose a Loki.
7. Fury les dice que Coulson creía en los héroes. Su pérdida les da la razón que les faltaba para luchar juntos. La red se vuelve a unir, ahora en dorado. Hawkeye vuelve a estar de su lado: Natasha lo libera del control de Loki durante el ataque.`,
    },

    /* 4 ─────────────────────────────────────────────────────────── */
    {
      id: 'nueva-york',
      background: { image: 'images/acto-1/c02/fondo-torre-stark.jpg', dim: 0.85 },
      label: 'La batalla de Nueva York',
      layout: 'free',
      transition: 'zoom',
      atmosphere: {
        mode: 'doom',
        palette: { primary: '#2B3A52', secondary: '#0E141E', accent: '#D8E1EA', glow: '#FF5A4F', base: '#04070D' },
        intensity: 0.75,
      },
      blocks: [{ type: 'component', component: BattleNY, steps: BATTLE_STEPS }],
      notes: `La escena más importante. El mapa es Manhattan visto desde arriba, con la Torre Stark en el centro.

ESPACIO 1 → Llegan los Leviatanes, criaturas enormes como ballenas acorazadas.
ESPACIO 2 → Los seis Avengers aparecen en el mapa.

INTERACCIÓN: deja que Fio pulse cada Avenger (o teclas 1–6). Cada uno ejecuta su maniobra en el mapa:
· Iron Man: vuela entre los edificios atrayendo enemigos.
· Capitán América: el líder táctico. Da a cada uno su posición; es el momento en que por fin actúan como equipo.
· Thor: invoca rayos desde lo alto de un rascacielos.
· Hulk: derriba un Leviatán de un golpe. Es la escena del famoso "Hulk… aplasta".
· Black Widow: sube a la torre, donde el cetro de Loki puede cerrar el portal.
· Hawkeye: desde una azotea avisa de cada movimiento y abate enemigos sin fallar.

Cuando consulte a los seis aparece "Nueva York resiste". El portal sigue abierto, y eso enlaza con la siguiente escena.

Dato extra: al final de la batalla Hulk agarra a Loki y lo estampa contra el suelo varias veces. Es uno de los momentos más divertidos de la película.`,
    },

    /* 5 ─────────────────────────────────────────────────────────── */
    {
      id: 'sacrificio',
      label: 'El sacrificio de Tony Stark',
      layout: 'free',
      transition: 'flash',
      atmosphere: {
        mode: 'doom',
        palette: { primary: '#7A1F12', secondary: '#160705', accent: '#E0A42B', glow: '#FF6A2B', base: '#060303' },
        intensity: 0.4,
      },
      blocks: [{ type: 'component', component: NuclearGambit, steps: NUCLEAR_STEPS }],
      notes: `Cuenta esta escena despacio: es el corazón emocional del capítulo.

0 · Los jefes de Fury (un consejo secreto) deciden lanzar un misil nuclear contra Manhattan para frenar la invasión. Fury se niega, pero lo lanzan igualmente.
1 · Tony lo alcanza en el aire y lo sujeta con la armadura.
2 · En vez de alejarlo, lo lleva hacia el portal. Sabe que quizá no pueda volver. Hasta entonces Tony era egoísta; el Capitán América le había dicho que nunca se sacrificaría por los demás.
3 · Al otro lado del portal está el espacio. El misil destruye la nave nodriza Chitauri y, como todos los Chitauri dependen de ella, el ejército cae en la Tierra. La armadura de Tony se queda sin energía.
4 · Natasha usa el cetro para cerrar el portal. Tony cae a través de él en el último segundo.
5 · Hulk lo atrapa en el aire. Tony despierta.
6 · "Recuerda este momento." No cuentes nada de Endgame: solo que este gesto define a Tony y que la saga volverá sobre él.

Dato extra: tras esta batalla Tony sufre ansiedad por lo que vio al otro lado del portal. Lo veremos en Iron Man 3.`,
    },

    /* 6 ─────────────────────────────────────────────────────────── */
    {
      id: 'unidos',
      label: 'Los Avengers finalmente unidos',
      layout: 'free',
      transition: 'zoom',
      atmosphere: {
        mode: 'embers',
        palette: { primary: '#B3121B', secondary: '#1A0607', accent: '#F2C14E', glow: '#FFB43A', base: '#0A0505' },
      },
      blocks: [{ type: 'component', component: Assembled, steps: ASSEMBLED_STEPS }],
      notes: `El círculo homenajea el plano más famoso de la película: la cámara gira alrededor de los seis, espalda con espalda, en plena batalla.

ESPACIO 1 → "Individualmente eran héroes": los paneles se separan.
ESPACIO 2 → "Juntos se convirtieron en los Avengers": se unen y se iluminan en dorado.
ESPACIO 3 → Logro desbloqueado: "Iniciativa Avengers completada". Queda guardado y aparece en el menú principal.

Buen momento para preguntarle a Fio cuál es su Avenger favorito hasta ahora.`,
    },

    /* 7 ─────────────────────────────────────────────────────────── */
    {
      id: 'verdadera-amenaza',
      label: 'La verdadera amenaza',
      layout: 'free',
      transition: 'fade',
      atmosphere: {
        mode: 'cosmic',
        palette: { primary: '#5B2A86', secondary: '#12061F', accent: '#F2C14E', glow: '#9B5CFF', base: '#05020A' },
        intensity: 0.05,
        fog: 0.2,
      },
      blocks: [{ type: 'component', component: TrueThreat, steps: THREAT_REVEAL_STEPS }],
      notes: `Oscuridad total al entrar. Habla bajo.

0 · Loki no actuaba solo.
1 · Las dos pistas: el ejército Chitauri obedecía a alguien más, y el cetro también fue un regalo de ese alguien. Loki era solo su enviado.
2 · El nombre: Thanos. Aparece en la escena post-créditos de la película: se gira hacia la cámara y sonríe.
3 · "La batalla por la Tierra solo fue el principio."

IMPORTANTE: no expliques todavía quién es Thanos ni qué quiere. Si Fio pregunta, responde: "Lo descubriremos poco a poco".`,
    },

    /* 8 ─────────────────────────────────────────────────────────── */
    {
      id: 'informe',
      label: 'Informe de misión',
      layout: 'free',
      transition: 'flash',
      enterSfx: 'boot',
      atmosphere: { mode: 'doom', palette: SHIELD, intensity: 0.6 },
      blocks: [{ type: 'component', component: DebriefQuiz }],
      notes: `Cinco preguntas. Fio responde con clic o con las teclas 1–4; ESPACIO pasa a la siguiente. Mientras el informe no termina, ESPACIO no cambia de escena.

Respuestas: 1) El Teseracto · 2) Hawkeye · 3) Chitauri · 4) Iron Man · 5) Thanos

Cada acierto gana una insignia. Al final aparece su rango:
5 · Leyenda de S.H.I.E.L.D.
4 · Agente de élite
3 · Agente de campo
0–2 · Recluta prometedora

Las respuestas se guardan; "Repetir informe" lo reinicia.`,
    },

    /* 9 ─────────────────────────────────────────────────────────── */
    {
      id: 'reliquias',
      label: 'Transición',
      layout: 'free',
      transition: 'fade',
      atmosphere: {
        mode: 'cosmic',
        palette: { primary: '#2B44C9', secondary: '#0B0F2E', accent: '#F2C14E', glow: '#6B7CFF', base: '#03040F' },
        intensity: 0.15,
        fog: 0.4,
      },
      blocks: [{ type: 'component', component: Relics, steps: RELICS_STEPS }],
      notes: `El Teseracto y el cetro flotan en la oscuridad. Fio puede mover el ratón para inclinar la cámara.

ESPACIO 1 → "Estos objetos no eran simples armas."
ESPACIO 2 → "Formaban parte de algo mucho más poderoso." Al fondo aparecen seis luces de colores. No digas qué son: es el gancho del próximo capítulo.
ESPACIO 3 → Anuncio del Capítulo 03 · Las Gemas del Infinito. Otro ESPACIO cierra el capítulo.`,
    },
  ],
}

export default c02
