import type { Chapter } from '../../types/presentation'

/* ═══════════════════════════════════════════════════════════════
   PRÓLOGO · Escena de demostración del motor.
   Sirve como referencia de TODOS los tipos de bloque y layouts.
   Copia este archivo como plantilla para los capítulos reales.
   ═══════════════════════════════════════════════════════════════ */

const demo: Chapter = {
  id: 'demo',
  title: 'Protocolo de prueba',
  subtitle: 'Demostración del motor de presentación',
  scenes: [
    {
      id: 'bienvenida',
      label: 'Bienvenida',
      layout: 'title',
      transition: 'zoom',
      enterSfx: 'reveal',
      notes: 'Escena de apertura. Explícale a Fio que la barra espaciadora avanza y que todo se guarda solo.',
      blocks: [
        { type: 'kicker', text: 'Prólogo · Protocolo de prueba' },
        { type: 'title', text: 'Bienvenida, Fio', size: 'xl', metallic: true, font: 'regal', animation: 'mask', delay: 0.15 },
        { type: 'divider', delay: 0.6 },
        { type: 'text', text: 'Pulsa ESPACIO para continuar.', size: 'md', step: 1, animation: 'blur' },
      ],
    },
    {
      id: 'revelacion',
      label: 'Revelación progresiva',
      layout: 'split',
      transition: 'slide',
      notes: 'Cada pulsación de ESPACIO revela un elemento. Con → se salta directamente a la siguiente escena.',
      blocks: [
        { type: 'kicker', text: 'Cómo funciona' },
        { type: 'title', text: 'Paso a paso', size: 'lg', animation: 'mask' },
        { type: 'text', text: 'El contenido aparece cuando tú decides, sin prisas.', delay: 0.3 },
        {
          type: 'list',
          step: 1,
          items: ['ESPACIO revela lo siguiente', '← → cambian de escena', 'N muestra las notas'],
          animation: 'slide-left',
        },
        {
          type: 'image',
          area: 'aside',
          alt: 'Imagen provisional',
          caption: 'Aquí irá una imagen de public/assets/images',
          animation: 'blur',
          delay: 0.4,
        },
      ],
    },
    {
      id: 'estructura',
      label: 'Estructura',
      layout: 'center',
      transition: 'fade',
      notes: 'La línea temporal admite cualquier número de hitos.',
      blocks: [
        { type: 'kicker', text: 'Mapa de la experiencia' },
        { type: 'title', text: 'Cinco actos', size: 'lg', animation: 'mask' },
        {
          type: 'timeline',
          step: 1,
          items: [
            { label: 'I', detail: 'Infinito' },
            { label: 'II', detail: 'Multiverso' },
            { label: 'III', detail: 'Nueva generación' },
            { label: 'IV', detail: 'Más allá' },
            { label: 'V', detail: 'Doomsday' },
          ],
        },
      ],
    },
    {
      id: 'multimedia',
      label: 'Multimedia',
      layout: 'media',
      transition: 'flash',
      notes: 'Los videos se pausan con P y respetan el volumen global.',
      blocks: [
        { type: 'video', area: 'aside', caption: 'Video provisional', loop: true, muted: true, animation: 'fade' },
        { type: 'kicker', text: 'Soporte de video', delay: 0.4 },
        { type: 'title', text: 'Pantalla completa', size: 'lg', animation: 'rise', delay: 0.5 },
      ],
    },
    {
      id: 'impacto',
      label: 'Impacto',
      layout: 'center',
      transition: 'zoom',
      notes: 'El bloque de audio usa un efecto sintetizado hasta que haya un archivo real en public/assets/sfx.',
      blocks: [
        { type: 'quote', text: 'Los universos no colisionan por accidente.', author: 'Protocolo Doomsday', animation: 'blur' },
        { type: 'audio', step: 1, fallback: 'impact' },
        { type: 'stat', step: 1, value: '20', label: 'capítulos', animation: 'glitch' },
      ],
    },
    {
      id: 'cuestionario',
      label: 'Cuestionario',
      layout: 'center',
      transition: 'slide',
      notes: 'Responde con el ratón o con las teclas 1–4. La respuesta queda guardada.',
      blocks: [
        { type: 'kicker', text: 'Prueba rápida' },
        {
          type: 'quiz',
          id: 'demo-tecla',
          question: '¿Qué tecla revela el siguiente elemento?',
          options: ['Barra espaciadora', 'Tecla F', 'Tecla N', 'Tecla M'],
          answer: 0,
          explanation: 'F es pantalla completa, N las notas y M silencia el audio.',
          delay: 0.2,
        },
      ],
    },
    {
      id: 'cierre',
      label: 'Cierre',
      layout: 'title',
      transition: 'zoom',
      enterSfx: 'impact',
      notes: 'Fin de la demo. Desde aquí se vuelve al menú o se pasa al Acto I.',
      blocks: [
        { type: 'kicker', text: 'Fin del protocolo' },
        { type: 'title', text: 'El viaje comienza', size: 'xl', metallic: true, animation: 'mask', delay: 0.2 },
        { type: 'text', text: 'Primera parada: la Saga del Infinito.', size: 'md', step: 1, animation: 'rise' },
      ],
    },
  ],
}

export default demo
