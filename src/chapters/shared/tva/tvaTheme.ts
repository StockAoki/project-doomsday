/* ═══════════════════════════════════════════════════════════════
   Identidad visual de la TVA (Autoridad de Variación Temporal).
   Reutilizable por cualquier capítulo con escenas de la TVA:
   naranja y ámbar, marrón oscuro, negro, monitores CRT y
   expedientes clasificados. (Archivo .ts aparte por Fast Refresh.)
   ═══════════════════════════════════════════════════════════════ */

export const TVA = {
  /** Naranja de las puertas temporales y alertas. */
  orange: '#FF7A1A',
  /** Ámbar de los monitores. */
  amber: '#FFB43A',
  /** Ámbar claro (texto principal de terminal). */
  glow: '#FFD48A',
  /** Crema de los expedientes en papel. */
  paper: '#E9D6AE',
  /** Marrón de la madera y el plástico de los equipos. */
  wood: '#3A2412',
  brown: '#21140A',
  deep: '#120A04',
  black: '#070402',
  /** Rojo de alerta / poda. */
  red: '#E5482E',
  /** Verde de la Sagrada Línea Temporal "estable" en los monitores. */
  stable: '#9BE38A',
  /** Azul frío para lo que viene de fuera de la TVA (otras realidades). */
  cold: '#7FC8FF',
}

/** Colores de los personajes de Loki (temporada 1). */
export const LOKI_GREEN = '#4CC47A'
export const SYLVIE = '#E8B23A'
export const MOBIUS = '#C9A27A'
export const HUNTER = '#D9DDE2'
export const HWR = '#B98AF2'
export const ALIOTH = '#8E3BD9'

/** Paletas de atmósfera (mismo formato que ActPalette). */
export const TVA_PAL = {
  office: { primary: '#B8620F', secondary: '#1A0E04', accent: '#FFB43A', glow: '#FF8A00', base: '#070402' },
  alert: { primary: '#A8321A', secondary: '#1A0704', accent: '#FFB49A', glow: '#E5482E', base: '#070202' },
  desert: { primary: '#9A6A2A', secondary: '#1A1006', accent: '#FFE2B0', glow: '#E8A050', base: '#080503' },
  lamentis: { primary: '#8A2A3A', secondary: '#16060C', accent: '#FFC0A0', glow: '#FF6A3A', base: '#060205' },
  void: { primary: '#4A2A5A', secondary: '#0C0610', accent: '#D8C8E8', glow: '#8E3BD9', base: '#050307' },
  citadel: { primary: '#5A3A8A', secondary: '#0C0818', accent: '#E8DCFF', glow: '#B98AF2', base: '#040309' },
  memory: { primary: '#2A6A4A', secondary: '#06120C', accent: '#CFEFDC', glow: '#4CC47A', base: '#030604' },
  multiverse: { primary: '#2A4AA8', secondary: '#060A1A', accent: '#FFD48A', glow: '#7FC8FF', base: '#03040A' },
}

/** Tipos de fuente narrativa que se distinguen en pantalla. */
export type SourceKind = 'canon' | 'film' | 'story' | 'official' | 'sim' | 'theory' | 'fox' | 'mcu' | 'comic' | 'interp' | 'cast'

export const SOURCE_LABEL: Record<SourceKind, { label: string; color: string }> = {
  canon: { label: 'Hecho de la serie', color: '#34D399' },
  film: { label: 'Hecho de la película', color: '#34D399' },
  theory: { label: 'Hipótesis · no confirmado', color: '#F87171' },
  story: { label: 'Relato de un personaje', color: '#C9A2FF' },
  official: { label: 'Versión oficial de la TVA', color: '#FFB43A' },
  sim: { label: 'Simulación educativa', color: '#7FC8FF' },
  fox: { label: 'Continuidad Fox', color: '#FFC72C' },
  mcu: { label: 'Hecho del MCU', color: '#34D399' },
  comic: { label: 'Referencia de los cómics', color: '#FF9A5A' },
  interp: { label: 'Interpretación · simplificación', color: '#C9A2FF' },
  cast: { label: 'Confirmado oficialmente', color: '#5BE3C8' },
}
