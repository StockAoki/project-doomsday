/** `relative` solo si la clase recibida no posiciona ya el elemento (evita combinar `relative` con `absolute`). */
export const posRel = (className: string) => (/\b(absolute|fixed)\b/.test(className) ? '' : 'relative')
