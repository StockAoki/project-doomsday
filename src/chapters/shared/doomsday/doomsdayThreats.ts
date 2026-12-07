/* ═══════════════════════════════════════════════════════════════
   Archivo de amenazas del Capítulo 20 (escena 15 y centro de
   operaciones). `related`: relacionada oficialmente con Doomsday ·
   `context`: concepto anterior que solo da contexto · `notConfirmed`:
   antagonista de capítulos anteriores SIN evidencia oficial de que
   participe en Doomsday.
   ═══════════════════════════════════════════════════════════════ */

export type ThreatKind = 'related' | 'context' | 'notConfirmed'

export interface DoomsdayThreat {
  id: string
  label: string
  kind: ThreatKind
  chapter: string
  text: string
  source: string
  color: string
}

export const THREAT_KIND: Record<ThreatKind, { label: string; color: string }> = {
  related: { label: 'Relacionada oficialmente con Doomsday', color: '#E8403A' },
  context: { label: 'Concepto anterior · solo contexto', color: '#7FC4FF' },
  notConfirmed: { label: 'Sin evidencia oficial para Doomsday', color: '#9AA6B8' },
}

export const DOOMSDAY_THREATS: DoomsdayThreat[] = [
  { id: 'incursions', label: 'Incursiones', kind: 'related', chapter: 'c09', text: 'Disney describe que, en el adelanto de Encore, Mobius, Casey y OB ven colapsar el multiverso por incursiones simultáneas. Según Disney, la causa es un misterio por ahora.', source: 'The Walt Disney Company (29/09/2026)', color: '#E8403A' },
  { id: 'collapse', label: 'Destrucción multiversal', kind: 'related', chapter: 'c18', text: 'Sinopsis oficial: héroes de tres universos distintos en una «trayectoria de colisión mortal» ante una amenaza existencial sin precedentes. La guía de Disney+ resume: «los universos colisionan».', source: 'Ficha oficial y guía de Disney+ (01/12/2026)', color: '#C84AE8' },
  { id: 'doom', label: 'Doctor Doom', kind: 'related', chapter: 'c17', text: 'Robert Downey Jr. es Victor von Doom, monarca de Latveria y maestro de la hechicería y la tecnología. La guía de Disney+ lo presenta como uno de los villanos. Sus planes no se han revelado.', source: 'Guía oficial de Disney+ (01/12/2026)', color: '#2FBF6A' },
  { id: 'variants', label: 'Variantes peligrosas', kind: 'context', chapter: 'c08', text: 'La TVA podaba variantes; Aquel que Permanece advirtió de variantes peligrosas de sí mismo (Loki). Es contexto: no se ha anunciado ninguna variante como amenaza de Doomsday.', source: 'Loki (T1 y T2)', color: '#FF8A2A' },
  { id: 'stability', label: 'Pérdida de estabilidad de realidades', kind: 'context', chapter: 'c11', text: 'Una realidad puede deteriorarse si pierde su ser ancla (Deadpool & Wolverine); el Time Ripper aceleraba ese final. Es contexto narrativo, no un dato de Doomsday.', source: 'Deadpool & Wolverine', color: '#FFC72C' },
  { id: 'kang', label: 'Kang y sus variantes', kind: 'notConfirmed', chapter: 'c12', text: 'El Consejo de Kangs apareció en Quantumania. No hay evidencia oficial de que Kang sea antagonista de Doomsday.', source: 'Ant-Man and the Wasp: Quantumania', color: '#8A6AE8' },
  { id: 'galactus', label: 'Galactus', kind: 'notConfirmed', chapter: 'c16', text: 'Fue apartado de la Tierra-828 en First Steps. No hay evidencia oficial de que participe en Doomsday.', source: 'The Fantastic Four: First Steps', color: '#9A8AFF' },
  { id: 'nova', label: 'Cassandra Nova', kind: 'notConfirmed', chapter: 'c11', text: 'Gobernaba el Vacío en Deadpool & Wolverine. No hay evidencia oficial de que participe en Doomsday.', source: 'Deadpool & Wolverine', color: '#C8C8D8' },
  { id: 'void', label: 'The Void', kind: 'notConfirmed', chapter: 'c14', text: 'El lado oscuro de Bob en Thunderbolts*. No hay evidencia oficial de que sea un antagonista de Doomsday.', source: 'Thunderbolts*', color: '#2A2A3A' },
]
