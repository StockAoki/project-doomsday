/* ═══════════════════════════════════════════════════════════════
   Etiquetas de procedencia del Acto V (shared/doom).
   Separan de forma visible y permanente el origen de cada dato:
   MCU confirmado · historia de los cómics · adaptaciones
   cinematográficas anteriores · interpretación · teoría no
   confirmada · representación conceptual (mapas y diseños propios).
   Desde c18: material promocional oficial · declaraciones de los
   directores / guionistas · reconstrucción hipotética · simulación.
   Desde c19: paralelismo narrativo (cómics ↔ MCU, sin confirmar).
   ═══════════════════════════════════════════════════════════════ */

export type OriginKind = 'mcu' | 'comic' | 'films' | 'interp' | 'theory' | 'concept' | 'promo' | 'directors' | 'writers' | 'hypo' | 'sim' | 'parallel'

export const ORIGIN_TAG: Record<OriginKind, { label: string; short: string; color: string }> = {
  mcu: { label: 'MCU confirmado', short: 'MCU', color: '#5BE3C8' },
  comic: { label: 'Historia de los cómics', short: 'Cómics', color: '#F2B53A' },
  films: { label: 'Adaptaciones cinematográficas anteriores', short: 'Cine anterior', color: '#9FB4FF' },
  interp: { label: 'Interpretación', short: 'Interpretación', color: '#C9A2FF' },
  theory: { label: 'Teoría no confirmada', short: 'Teoría', color: '#F87171' },
  concept: { label: 'Representación conceptual', short: 'Conceptual', color: '#8FD3FF' },
  /* Añadidas en el Capítulo 18 */
  promo: { label: 'Material promocional oficial', short: 'Promocional', color: '#FFB43A' },
  directors: { label: 'Declaraciones de los directores', short: 'Directores', color: '#7FC4FF' },
  writers: { label: 'Declaraciones de los guionistas', short: 'Guionistas', color: '#9FE0B4' },
  hypo: { label: 'Reconstrucción hipotética', short: 'Hipotética', color: '#F0A0D0' },
  sim: { label: 'Simulación educativa', short: 'Simulación', color: '#A8C8E8' },
  /* Añadida en el Capítulo 19 */
  parallel: { label: 'Paralelismo narrativo', short: 'Paralelismo', color: '#FF9AD5' },
}
