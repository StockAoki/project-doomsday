import { useEffect, useRef } from 'react'
import { unlockAchievement } from '../../../engine/achievements'
import { markCompleted, progress } from '../../../engine/progress'
import { useStore } from '../../../lib/createStore'
import { deferAtmosphere } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'
import { AssetOr, GemIcon } from '../../acto-1/c03/GemIcon'
import { GEMS } from '../../acto-1/c03/gemData'
import { useBeats } from '../../acto-3/c12/useBeats'
import { Figure, ShieldIcon } from '../../acto-3/c12/kit12'
import { TvaStamp } from '../../shared/tva/TvaKit'
import { DoomArchive } from '../../shared/doom/DoomArchive'
import { DoomMask } from '../../shared/doom/DoomFigure'
import { DOOM_FILE } from '../../shared/doom/doomFile'
import { OriginTag } from '../../shared/doom/OriginTag'
import { type Activity, Evaluation } from '../../shared/Evaluation'
import { addTo17, c17, CAP, EMERALD, GOLD17, markOnce17, MEDIA17, PAL17, sfx17 } from './data17'
import { Head17 } from './kit17'

/* ═══════════════════════════════════════════════════════════════
   Escenas 25–27 del Capítulo 17: expediente imperial (DoomArchive,
   reutilizable en c19 y c20), evaluación y cierre que prepara el
   Capítulo 18 (sin desarrollar el regreso de Steve Rogers).
   ═══════════════════════════════════════════════════════════════ */

export const C17_TOTAL = 27

/* ───────────── Escena 25 · El archivo imperial ───────────── */

export const ARCHIVE17_STEPS = 2

export function ImperialArchive({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const { archiveSeen, doomFileAt } = useStore(c17)
  useBeats(root, step, ({ tl, reached }) => {
    if (reached(0)) deferAtmosphere({ palette: PAL17.castle, mode: 'doom', intensity: 0.2 })
    if (reached(1)) tl.add(() => {
      markOnce17('doomFileAt')
      sfx17('doom')
    }, 0)
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <Head17 kicker="Escena 25 · Expediente reutilizable" title="El archivo imperial" />
      <DoomArchive className="js-s0 invisible absolute bottom-[12cqh] left-[5cqw] right-[5cqw] top-[19cqh]" onOpen={(id) => addTo17('archiveSeen', id)} />
      <p className="js-s0 invisible absolute right-[5cqw] top-[8cqh] font-mono text-[0.6cqw] uppercase tracking-[0.2em] text-white/45">
        Secciones consultadas: {archiveSeen.length}/{DOOM_FILE.length}
      </p>
      <div className="js-s1 invisible absolute bottom-[5cqh] right-[5cqw]">
        <TvaStamp color={EMERALD} rotate={-3}>
          {doomFileAt ? 'Expediente guardado · Secret Wars y capítulo final' : 'Guardando…'}
        </TvaStamp>
      </div>
    </div>
  )
}

/* ───────────── Escena 26 · Evaluación ───────────── */

const EXAM: Activity[] = [
  {
    kind: 'mc',
    title: '¿Quién es Victor von Doom en los cómics?',
    options: ['Un científico y hechicero que gobierna Latveria', 'Un agente de la TVA', 'Una variante de Kang', 'El heraldo de Galactus'],
    answer: 0,
    why: 'Victor von Doom es científico, inventor, hechicero, estratega y gobernante de Latveria. Apareció por primera vez en Fantastic Four #5 (1962).',
  },
  {
    kind: 'mc',
    title: '¿Por qué es importante Latveria para entender a Victor?',
    options: ['Es su lugar de origen y la nación que gobierna', 'Es la base de los Avengers', 'Es un planeta lejano', 'Es donde nació Reed Richards'],
    answer: 0,
    why: 'Latveria es una nación europea ficticia: allí nace, sufre la persecución de su comunidad y, después, gobierna.',
  },
  {
    kind: 'mc',
    title: 'En los cómics, ¿qué relación tiene Cynthia con la historia de Victor?',
    options: ['Es su madre; practicaba artes místicas y su alma quedó atrapada por Mephisto', 'Es su hermana y lo acompaña a Estados Unidos', 'Es la gobernante a la que Victor derroca', 'Es una científica rival de Reed'],
    answer: 0,
    why: 'Cynthia von Doom practicaba las artes místicas. Liberar su alma del reino de Mephisto se convierte en una obsesión para Victor.',
  },
  {
    kind: 'order',
    title: 'Ordena el origen de la rivalidad con Reed (cómics)',
    items: [
      { id: 'uni', label: 'Victor y Reed se conocen en la universidad' },
      { id: 'aviso', label: 'Reed detecta un error en los cálculos y le advierte' },
      { id: 'boom', label: 'Victor continúa y la máquina explota' },
      { id: 'culpa', label: 'Victor culpa a Reed del accidente' },
    ],
    shuffled: ['boom', 'culpa', 'uni', 'aviso'],
    why: 'Reed advierte del error; Victor no lo acepta, la máquina explota y él responsabiliza a Reed.',
  },
  {
    kind: 'assign',
    title: 'Ciencia o magia',
    help: 'Toca cada elemento para alternar entre Ciencia y Magia.',
    options: ['Ciencia', 'Magia'],
    items: [
      { id: 'robotica', label: 'Robótica', answer: 'Ciencia' },
      { id: 'hechiceria', label: 'Hechicería', answer: 'Magia' },
      { id: 'armaduras', label: 'Armaduras', answer: 'Ciencia' },
      { id: 'proteccion', label: 'Protección mística', answer: 'Magia' },
      { id: 'tiempo', label: 'Viajes temporales', answer: 'Ciencia' },
      { id: 'invocaciones', label: 'Invocaciones', answer: 'Magia' },
    ],
    why: 'Una característica fundamental de Doom es que combina conocimientos científicos y artes místicas.',
  },
  {
    kind: 'mc',
    title: '¿Qué son los Doombots?',
    options: ['Duplicados robóticos creados por Doom', 'Soldados de la TVA', 'Armaduras de Tony Stark', 'Variantes de Doom de otros universos'],
    answer: 0,
    why: 'Los Doombots son duplicados robóticos que protegen Latveria, ejecutan misiones, actúan en su nombre y crean dudas sobre la presencia del verdadero Doom.',
  },
  {
    kind: 'mc',
    title: '¿Qué cree Doom sobre su forma de gobernar?',
    options: ['Que su dirección es indispensable para el bienestar de quienes gobierna', 'Que hay que eliminar a la mitad de la vida del universo', 'Que debe proteger la Sagrada Línea Temporal', 'Que no le interesa el poder'],
    answer: 0,
    why: 'Doom se considera la persona más adecuada para imponer soluciones. Su orgullo y su ambición lo llevan a decidir por los demás.',
  },
  {
    kind: 'assign',
    title: 'Thanos, Kang o Doom',
    help: 'Toca cada característica para asignarla.',
    options: ['Thanos', 'Kang', 'Doom'],
    items: [
      { id: 'gemas', label: 'Gemas del Infinito', answer: 'Thanos' },
      { id: 'variantes', label: 'Conflictos entre variantes', answer: 'Kang' },
      { id: 'cienciamagia', label: 'Ciencia y magia', answer: 'Doom' },
      { id: 'equilibrio', label: 'Equilibrio impuesto', answer: 'Thanos' },
      { id: 'realidades', label: 'Dominio sobre otras realidades', answer: 'Kang' },
      { id: 'politico', label: 'Poder político en Latveria', answer: 'Doom' },
    ],
    why: 'Thanos: equilibrio impuesto con las gemas. Kang: tiempo, variantes y otras realidades. Doom (cómics): ciencia, magia, orgullo y poder político.',
  },
  {
    kind: 'mc',
    title: 'Robert Downey Jr. interpreta a Doctor Doom. ¿Qué confirma eso?',
    options: ['Que el mismo actor interpreta a un personaje diferente', 'Que Doom es Tony Stark', 'Que Doom tiene los recuerdos de Tony', 'Que es el Tony Stark de Endgame'],
    answer: 0,
    why: 'Mismo actor, personaje diferente. Ninguna conexión con Tony Stark está confirmada oficialmente.',
  },
  {
    kind: 'assign',
    title: 'Cómics, MCU o teoría',
    help: 'Toca cada afirmación para clasificarla.',
    options: ['MCU confirmado', 'Cómics', 'Teoría'],
    items: [
      { id: 'franklin', label: 'Doom aparece junto a Franklin en First Steps', answer: 'MCU confirmado' },
      { id: 'mascara', label: 'Victor se coloca la máscara todavía caliente', answer: 'Cómics' },
      { id: 'rdj', label: 'Robert Downey Jr. interpreta a Doctor Doom', answer: 'MCU confirmado' },
      { id: 'strange', label: 'Doom y Strange se enfrentan a Mephisto por el alma de Cynthia', answer: 'Cómics' },
      { id: 'valeria', label: 'Doom es el padrino de Valeria', answer: 'Cómics' },
      { id: 'tony', label: 'Doom es una variante de Tony Stark', answer: 'Teoría' },
    ],
    why: 'La mayor parte de la historia de Doom procede de los cómics. Del MCU solo se ha confirmado su aparición en First Steps y que lo interpreta Robert Downey Jr.',
  },
]

export function Exam17(props: SceneComponentProps) {
  return <Evaluation {...props} activities={EXAM} scoreId="c17-doom" kicker="Evaluación · Doctor Doom" accent={EMERALD} verdicts={['Perfecto. Especialista en Doctor Doom.', 'Muy bien. Los archivos de Latveria no tienen secretos para ti.', 'Lo importante es distinguir cómics y MCU: repasa abajo lo que faltó.']} onDone={() => unlockAchievement('especialista-doctor-doom', { replay: true })} />
}

/* ───────────── Escena 27 · Una historia que parecía haber terminado ───────────── */

export const ENDING17_STEPS = 7

function QuantumPad({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 80" className={className} aria-hidden>
      <ellipse cx="100" cy="50" rx="92" ry="22" fill="#0a1020" stroke="#C8D2E0" strokeOpacity="0.6" strokeWidth="1.5" />
      <ellipse cx="100" cy="46" rx="72" ry="16" fill="none" stroke="#7FA8FF" strokeWidth="1.5" strokeDasharray="5 4" />
      <ellipse cx="100" cy="44" rx="40" ry="8" fill="#7FA8FF" opacity="0.2" />
      <path d="M8 50 L8 60 Q100 92 192 60 L192 50" fill="#060a14" stroke="#C8D2E0" strokeOpacity="0.4" />
    </svg>
  )
}

export function StoryNotOver({ step, active }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!active) return
    if (!progress.get().chapters.c17?.completed) markCompleted('c17', C17_TOTAL)
    markOnce17('doneAt')
  }, [active])
  useBeats(root, step, ({ tl, q, reached, reduced }) => {
    if (reached(0)) {
      deferAtmosphere({ palette: PAL17.emerald, mode: 'doom', intensity: 0.15 })
      tl.fromTo(q('.js-mask'), { autoAlpha: 1 }, { autoAlpha: 0, scale: 0.94, duration: reduced ? 0.3 : 5, ease: 'power1.in' }, 0.4)
    }
    if (reached(1)) {
      deferAtmosphere({ palette: PAL17.endgame, mode: 'cosmic', intensity: 0.2 })
      tl.fromTo(q('.js-shield'), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 1.6 }, 0)
    }
    if (reached(2)) tl.fromTo(q('.js-pad'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.4 }, 0).fromTo(q('.js-gem'), { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.15 }, 0.5)
    if (reached(3)) tl.fromTo(q('.js-photo'), { autoAlpha: 0, rotate: 0 }, { autoAlpha: 1, rotate: -4, duration: 1.4 }, 0).fromTo(q('.js-steve'), { autoAlpha: 0 }, { autoAlpha: 0.85, duration: reduced ? 0.3 : 2.4 }, 0.6)
    if (reached(4)) tl.to(q('.js-objects'), { autoAlpha: 0.3, duration: 1.4 }, 0)
    if (reached(6)) tl.to(q('.js-lines, .js-objects'), { autoAlpha: 0, duration: 1 }, 0).fromTo(q('.js-next > *'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 1.2, stagger: 0.7 }, 0.6)
  })
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden bg-[#02030a]">
      <div className="js-mask absolute left-1/2 top-[14cqh] h-[44cqh] w-[16cqw] -translate-x-1/2">
        <DoomMask className="h-full w-full" style={{ filter: `drop-shadow(0 0 2cqw ${EMERALD})` }} />
      </div>
      <div className="js-objects absolute inset-0">
        <div className="js-s1 invisible absolute left-[5cqw] top-[6cqh] flex items-center gap-[0.8cqw]">
          <span className="font-mono text-[0.62cqw] uppercase tracking-[0.3em] text-[#BFD4FF]">Recuperado · Avengers: Endgame · Capítulo 06</span>
          <OriginTag kind="mcu" />
        </div>
        <ShieldIcon className="js-shield invisible absolute left-[10cqw] top-[22cqh] h-[26cqh] w-[14.6cqw]" />
        <div className="absolute left-[34cqw] top-[40cqh] w-[30cqw]">
          <QuantumPad className="js-pad invisible h-[12cqh] w-full" />
          <div className="absolute inset-x-[10%] -top-[8cqh] flex justify-between">
            {GEMS.map((g) => (
              <div key={g.id} className="js-gem invisible size-[3.4cqw]">
                <GemIcon gem={g} className="size-full" />
              </div>
            ))}
          </div>
        </div>
        <div className="js-photo invisible absolute right-[22cqw] top-[18cqh] h-[24cqh] w-[11cqw] border-[0.4cqw] border-[#EFE6D2] bg-[#EFE6D2] shadow-[0_0.6cqh_1.6cqw_rgb(0_0_0/0.6)]">
          <AssetOr src={MEDIA17.peggy} alt="Peggy Carter" className="h-[84%] w-full" fallback={<div className="grid h-[84%] w-full place-items-center bg-[#6a5a44]" style={{ filter: 'sepia(0.6)' }}><Figure className="h-[80%] w-[40%]" color="#3a2e22" /></div>} />
          <p className="text-center font-regal text-[0.62cqw] text-[#3a2e22]">Peggy Carter</p>
        </div>
        <div className="js-steve invisible absolute bottom-[14cqh] right-[6cqw] h-[44cqh] w-[10cqw]">
          <Figure className="h-full w-full" color="#0c1428" style={{ filter: `drop-shadow(0 0 0.8cqw ${CAP})` }} />
        </div>
      </div>
      <div className="js-lines pointer-events-none absolute inset-x-0 top-[66cqh] text-center">
        <p className="js-s4 invisible font-display text-[2.6cqw] uppercase leading-none text-white/85">Algunas historias parecían haber terminado.</p>
        <p className="js-s5 invisible mt-[1.4cqh] font-display text-[3.6cqw] uppercase leading-none" style={{ color: GOLD17 }}>
          Pero no todas.
        </p>
      </div>
      <div className="js-next pointer-events-none absolute inset-x-0 top-[40cqh] text-center">
        <p className="invisible font-mono text-[1cqw] uppercase tracking-[0.6em] text-[#BFD4FF]">A continuación</p>
        <p className="invisible mt-[1.4cqh] font-display text-[3.4cqw] uppercase leading-none text-white">Capítulo 18 — El regreso de Steve Rogers</p>
      </div>
      <p className="absolute bottom-[5cqh] left-[4cqw] font-mono text-[0.5cqw] uppercase tracking-[0.15em] text-white/35">Escudo, plataforma y siluetas: representaciones de la presentación · fotografía opcional</p>
    </div>
  )
}
