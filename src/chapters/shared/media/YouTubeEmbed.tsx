/* ═══════════════════════════════════════════════════════════════
   Reproductor oficial de YouTube (youtube-nocookie), siempre bajo
   demanda: solo se monta cuando el presentador lo pide. Solo con ids
   VERIFICADOS (catálogo src/data/assetLibrary.ts o trailers.ts).
   Si el propietario deshabilitó la inserción, queda el enlace oficial.
   ═══════════════════════════════════════════════════════════════ */

const youtubeUrl = (id: string) => `https://www.youtube.com/watch?v=${id}`

export function YouTubeEmbed({ id, title, className = '' }: { id: string; title: string; className?: string }) {
  return (
    <iframe
      className={className}
      src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
      title={title}
      allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
      allowFullScreen
    />
  )
}

/** Enlace al vídeo en YouTube (para cuando la inserción está deshabilitada). */
export function YouTubeLink({ id, className = '' }: { id: string; className?: string }) {
  return (
    <a href={youtubeUrl(id)} target="_blank" rel="noreferrer" className={className}>
      Abrir en YouTube ↗
    </a>
  )
}
