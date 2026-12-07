import type { ReactNode } from 'react'

/**
 * Escenario cinematográfico 16:9. Se centra en la ventana y deja barras de
 * cine cuando la proporción no coincide. Dentro, usa unidades cqw/cqh.
 */
export function Stage({ children }: { children: ReactNode }) {
  return (
    <div className="fixed inset-0 grid place-items-center overflow-hidden">
      <div className="stage">{children}</div>
    </div>
  )
}
