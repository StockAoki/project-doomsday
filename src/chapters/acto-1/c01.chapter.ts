import type { Chapter } from '../../types/presentation'
import { ASGARD_STEPS, AsgardBrothers } from './c01/AsgardBrothers'
import { AvengersFiles, FILES_STEPS } from './c01/AvengersFiles'
import { CAPTAIN_STEPS, CaptainTimeline } from './c01/CaptainTimeline'
import { FINAL_STEPS, FinalCall } from './c01/FinalCall'
import { GAMMA_STEPS, GammaMeter } from './c01/GammaMeter'
import { IRON_MAN_STEPS, IronManHud } from './c01/IronManHud'
import { MissionQuiz } from './c01/MissionQuiz'
import { Origin } from './c01/Origin'
import { TESSERACT_STEPS, Tesseract } from './c01/Tesseract'

/* ═══════════════════════════════════════════════════════════════
   ACTO I · CAPÍTULO 01 — EL COMIENZO DE TODO
   Documental interactivo: de Iron Man (2008) a la Iniciativa Avengers.
   Recursos opcionales: docs/recursos/acto-1-capitulo-01.md
   ═══════════════════════════════════════════════════════════════ */

const c01: Chapter = {
  id: 'c01',
  title: 'El comienzo de todo',
  subtitle: 'Los primeros héroes',
  music: 'music/acto-1/c01-tema.mp3',
  scenes: [
    /* 1 ─────────────────────────────────────────────────────────── */
    {
      id: 'origen',
      label: 'El comienzo de una historia',
      layout: 'free',
      transition: 'fade',
      atmosphere: { intensity: 0.06, fog: 0.3 },
      blocks: [{ type: 'component', component: Origin, steps: 3 }],
      notes: `Empieza en silencio. Deja que el "2008" respire un par de segundos antes de hablar.

ESPACIO 1 → la frase. Cuéntale que todo este universo nació de una apuesta arriesgada: una película sobre un héroe que entonces casi nadie conocía.

ESPACIO 2 → la línea temporal. Estas seis películas forman la "Fase Uno". Cada una presentó a un héroe por separado… para reunirlos a todos en Avengers (2012). Ese es el plan maestro que vamos a recorrer.

Dato extra: al final de Iron Man aparece Nick Fury por sorpresa hablando de la "Iniciativa Avengers". Fue la primera escena post-créditos famosa de Marvel.`,
    },

    /* 2 ─────────────────────────────────────────────────────────── */
    {
      id: 'iron-man',
      label: 'Iron Man',
      layout: 'free',
      transition: 'zoom',
      atmosphere: { intensity: 0.75 },
      background: { image: 'images/acto-1/c01/iron-man-fondo.jpg', dim: 0.75 },
      blocks: [{ type: 'component', component: IronManHud, steps: IRON_MAN_STEPS }],
      notes: `El HUD se enciende solo. Cada ESPACIO desbloquea un registro (5 en total) y el sexto lanza la frase final.

1. Tony Stark: genio, millonario y dueño de Stark Industries, que vendía armas al ejército.
2. En una demostración lo secuestra un grupo terrorista que le exige construir un misil.
3. En la cueva conoce a Yinsen, otro prisionero. Juntos construyen una armadura en lugar del misil. Yinsen muere ayudándolo a escapar: su sacrificio cambia a Tony.
4. Al volver, cierra la fabricación de armas y perfecciona la armadura para proteger, no destruir.
5. En lugar de mantener una identidad secreta, como casi todos los superhéroes, lo confiesa en una rueda de prensa.

Final: "I am Iron Man". Recuérdale esta frase: volverá a tener muchísimo peso al final de la saga.`,
    },

    /* 3 ─────────────────────────────────────────────────────────── */
    {
      id: 'capitan-america',
      label: 'Capitán América',
      layout: 'free',
      transition: 'slide',
      atmosphere: {
        mode: 'doom',
        palette: { primary: '#1F3C88', secondary: '#0A1024', accent: '#E8E1D0', glow: '#C8102E', base: '#05070F' },
      },
      blocks: [{ type: 'component', component: CaptainTimeline, steps: CAPTAIN_STEPS }],
      notes: `Línea temporal de 1943 a 2011. Cada ESPACIO enciende el siguiente hito; con clic se puede volver a cualquiera ya visto.

1943 · Steve Rogers era un chico frágil de Brooklyn al que el ejército rechazaba una y otra vez. Lo que lo define no es su fuerza, sino que nunca se rinde.
1943 · El Dr. Erskine lo elige precisamente por su bondad para el suero del supersoldado.
1944 · Lucha contra HYDRA, la división científica nazi de Red Skull, que acabó queriendo conquistar el mundo por su cuenta.
1945 · PEGGY CARTER (detente aquí). Agente británica, fuerte e inteligente, que creyó en Steve antes que nadie. Antes de estrellar el avión, por radio, se prometen un baile. Ese baile pendiente es una de las claves emocionales de Endgame: pídele que lo recuerde.
1945 · Estrella la aeronave de Red Skull en el Ártico para que sus bombas no lleguen a las ciudades.
2011 · Lo encuentran congelado y despierta en el presente. Todo lo que conocía, incluida Peggy, quedó setenta años atrás.`,
    },

    /* 4 ─────────────────────────────────────────────────────────── */
    {
      id: 'hulk',
      label: 'Hulk',
      layout: 'free',
      transition: 'flash',
      atmosphere: {
        mode: 'embers',
        palette: { primary: '#2F8F2A', secondary: '#0B2008', accent: '#C8FF9E', glow: '#7CFF4F', base: '#040A03' },
        intensity: 0.8,
      },
      background: { image: 'images/acto-1/c01/hulk-fondo.jpg', dim: 0.8 },
      blocks: [{ type: 'component', component: GammaMeter, steps: GAMMA_STEPS }],
      notes: `Tres ESPACIOS para los datos; después, la interacción.

1. Bruce Banner es un científico brillante que investigaba la radiación gamma.
2. Un experimento sale mal y la radiación lo cambia: cuando se enfurece o está en peligro, se convierte en Hulk, un gigante verde casi indestructible que no controla.
3. El ejército, liderado por el general Ross, lo persigue para estudiarlo y convertirlo en arma. Por eso Banner vive huyendo y escondiéndose.

INTERACCIÓN: invita a Fio a mantener pulsado el medidor (o la tecla G). La radiación, las partículas y la luz suben; al 100 % aparece Hulk con un temblor.

Dato extra: en esta época Hulk lo interpretó Edward Norton; desde Avengers lo interpreta Mark Ruffalo. Es el mismo personaje.`,
    },

    /* 5 ─────────────────────────────────────────────────────────── */
    {
      id: 'thor-loki',
      label: 'Thor y Loki',
      layout: 'free',
      transition: 'fade',
      enterSfx: 'whoosh',
      atmosphere: {
        mode: 'cosmic',
        palette: { primary: '#2A3FA0', secondary: '#0A0F2E', accent: '#F2C14E', glow: '#7CA8FF', base: '#04061A' },
      },
      background: { image: 'images/acto-1/c01/asgard-fondo.jpg', dim: 0.7 },
      blocks: [{ type: 'component', component: AsgardBrothers, steps: ASGARD_STEPS }],
      notes: `Entrada con el Bifrost, el puente arcoíris que conecta los reinos.

Paso 0 · Asgard es un reino en otra parte del cosmos; sus habitantes viven miles de años y en la Tierra los recordamos como dioses nórdicos. Odín, su rey, protege los Nueve Reinos (la Tierra es "Midgard").
Paso 1 · Thor es el hijo mayor y heredero: fuerte y valiente, pero arrogante. Loki es su hermano menor: inteligente, ingenioso y cansado de vivir a su sombra.
Paso 2 · Por iniciar una guerra imprudente, Odín le quita sus poderes a Thor y lo destierra a la Tierra. Su martillo, Mjolnir, solo podrá levantarlo quien sea digno.
Paso 3 · Loki descubre que no es hijo de Odín: es un Gigante de Hielo, del pueblo enemigo, adoptado de bebé. Ese secreto lo rompe por dentro.
Paso 4 · Hermanos, rivales, familia. Su relación de amor y traición es uno de los hilos más largos de toda la saga.`,
    },

    /* 6 ─────────────────────────────────────────────────────────── */
    {
      id: 'teseracto',
      label: 'El Teseracto',
      layout: 'free',
      transition: 'zoom',
      enterSfx: 'reveal',
      atmosphere: {
        mode: 'cosmic',
        palette: { primary: '#1B4FBF', secondary: '#06122E', accent: '#BFE6FF', glow: '#4FA8FF', base: '#020611' },
        intensity: 0.7,
      },
      blocks: [{ type: 'component', component: Tesseract, steps: TESSERACT_STEPS }],
      notes: `Invita a Fio a girar el cubo arrastrándolo con el ratón: tiene inercia y brilla más al pasar el cursor.

1942 · Red Skull lo encuentra escondido en un pueblo de Noruega, donde lo custodiaban desde hacía siglos.
1943 · HYDRA usa su energía para fabricar armas muy por delante de su época.
1945 · Tras el sacrificio del Capitán América, Howard Stark (el padre de Tony) lo rescata del fondo del océano mientras buscaba a Steve.
2011 · S.H.I.E.L.D. lo guarda y estudia en secreto.

IMPORTANTE: no reveles todavía qué hay dentro del Teseracto. Ese secreto se descubre en el capítulo de las Gemas del Infinito. Si pregunta, responde: "Pronto lo sabrás".`,
    },

    /* 7 ─────────────────────────────────────────────────────────── */
    {
      id: 'iniciativa',
      label: 'La iniciativa Avengers',
      layout: 'free',
      transition: 'slide',
      atmosphere: {
        mode: 'doom',
        palette: { primary: '#2B3A52', secondary: '#0E141E', accent: '#D8E1EA', glow: '#8FB8FF', base: '#05070B' },
      },
      blocks: [{ type: 'component', component: AvengersFiles, steps: FILES_STEPS }],
      notes: `S.H.I.E.L.D. es una agencia secreta de inteligencia que protege la Tierra de amenazas extraordinarias. Su director es Nick Fury, el hombre del parche en el ojo que fue reuniendo a los héroes en las escenas post-créditos.

La Iniciativa Avengers es su plan: formar un equipo con las personas más extraordinarias del planeta.

Cada ESPACIO desbloquea un expediente (también se pueden abrir con clic):
· Iron Man y Capitán América: ya los conoce.
· Thor: tras su destierro, ahora es aliado de la Tierra.
· Hulk: Fury no lo quiere por su fuerza, sino por la mente de Banner… aunque la fuerza ayuda.
· Black Widow (Natasha Romanoff): exespía rusa entrenada desde niña; aparece por primera vez en Iron Man 2.
· Hawkeye (Clint Barton): agente de S.H.I.E.L.D. y arquero infalible; aparece brevemente en Thor.

Black Widow y Hawkeye no tienen superpoderes: son humanos extraordinariamente entrenados.`,
    },

    /* 8 ─────────────────────────────────────────────────────────── */
    {
      id: 'evaluacion',
      label: 'Evaluación de campo',
      layout: 'free',
      transition: 'flash',
      enterSfx: 'boot',
      atmosphere: { intensity: 0.6 },
      blocks: [{ type: 'component', component: MissionQuiz }],
      notes: `Cuatro preguntas. Fio responde con clic o con las teclas 1–4; ESPACIO pasa a la siguiente pregunta. Mientras la evaluación no termina, ESPACIO no cambia de escena.

Respuestas: 1) Yinsen · 2) HYDRA · 3) Gigante de Hielo adoptado · 4) S.H.I.E.L.D.

Al terminar aparece "AGENTE FIO · MISIÓN COMPLETADA" con su puntuación. Las respuestas se guardan; se puede repetir con el botón "Repetir evaluación".`,
    },

    /* 9 ─────────────────────────────────────────────────────────── */
    {
      id: 'final',
      label: 'Transición final',
      layout: 'free',
      transition: 'fade',
      atmosphere: { intensity: 0.2, fog: 0.5 },
      blocks: [{ type: 'component', component: FinalCall, steps: FINAL_STEPS }],
      notes: `Ritmo lento, una frase por ESPACIO, con pausas.

"Seis héroes." Cada columna de luz es uno de los que acabamos de conocer.
"Una amenaza." No digas todavía cuál: alguien que ya conocimos en este capítulo volverá con un ejército.
"Una oportunidad para salvar el mundo." Las luces se unen.

Último ESPACIO: anuncio del Capítulo 02 — Nacen los Avengers. Otro ESPACIO cierra el capítulo y muestra la pantalla de "Capítulo completado".`,
    },
  ],
}

export default c01
