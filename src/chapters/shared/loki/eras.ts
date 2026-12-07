/* Momentos del deslizamiento temporal (datos). */

export type Era = 'past' | 'present' | 'future'

export const ERAS: Record<Era, { label: string; sub: string; mobius: string; b15: string; note: string }> = {
  past: { label: 'Pasado', sub: 'La TVA de una época anterior', mobius: 'No conoce a Loki', b15: 'Lo trata como a un intruso', note: 'Menos monitores, mobiliario nuevo y personas que todavía no han vivido nada con Loki.' },
  present: { label: 'Presente', sub: 'La TVA tras la temporada 1', mobius: 'Es su amigo', b15: 'Duda, pero lo escucha', note: 'El momento al que Loki quiere volver: el de sus amigos.' },
  future: { label: 'Futuro', sub: 'Una TVA dañada', mobius: 'No está', b15: 'No está', note: 'Un vistazo a un futuro en el que la TVA ha sufrido un desastre.' },
}
