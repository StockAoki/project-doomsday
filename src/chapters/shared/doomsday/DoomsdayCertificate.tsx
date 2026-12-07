import { useState } from 'react'
import { audio } from '../../../engine/audio'
import { Corners } from '../../../scenes/kit/Kit'
import { CERT_TEXT, type CertificateData, downloadCertificatePNG, fmtCertDate, printCertificate } from './certificate'

/* ═══════════════════════════════════════════════════════════════
   DoomsdayCertificate · certificado de finalización.
   Completo solo si todos los capítulos obligatorios están
   terminados; si no, se muestra como provisional con lo que falta.
   Botones: imprimir (vista específica) y guardar como PNG.
   ═══════════════════════════════════════════════════════════════ */

export function DoomsdayCertificate({ data, className = '', actions = true }: { data: CertificateData; className?: string; actions?: boolean }) {
  const [msg, setMsg] = useState<string | null>(null)
  const rows: [string, string][] = [
    ['Fecha de finalización', data.full && data.date ? fmtCertDate(data.date) : 'Pendiente'],
    ['Capítulos completados', `${data.chapters} / ${data.totalChapters}`],
    ['Actos completados', `${data.acts} / ${data.totalActs}`],
    ['Logro final', data.finalAchievement ? CERT_TEXT.achievement : 'Pendiente'],
  ]
  if (data.evaluation) rows.push(['Evaluación final', `${data.evaluation.label}: ${data.evaluation.score} / ${data.evaluation.max}`])

  return (
    <div className={`flex flex-col items-center ${className}`}>
      <div className="relative aspect-[1754/1240] w-full overflow-hidden border-[0.25cqw] border-[#C9A24A] bg-[radial-gradient(circle_at_50%_40%,#0F2A1B,#06120B_55%,#010302)] text-center shadow-[0_0_3cqw_rgb(47_191_106/0.25)]">
        <div className="absolute inset-[1.2cqw] border border-[#C8D2E0]/40" />
        <p className="mt-[5%] font-mono text-[0.8cqw] uppercase tracking-[0.45em] text-[#2FBF6A]">{CERT_TEXT.project}</p>
        <p className="mt-[3%] font-regal text-[2.6cqw] font-bold uppercase leading-none text-[#F4F1E6]">{data.full ? CERT_TEXT.title : 'Certificado provisional'}</p>
        {!data.full && <p className="mt-[0.8cqh] font-body text-[0.9cqw] text-[#F2B53A]">{CERT_TEXT.provisional}</p>}
        <p className="mt-[4%] font-display text-[5cqw] uppercase leading-none text-[#C9A24A]" style={{ textShadow: '0 0 2cqw rgb(201 162 74 / 0.4)' }}>
          {data.name}
        </p>
        <p className="mx-auto mt-[3%] max-w-[72%] font-body text-[1.1cqw] font-light leading-snug text-[#DCE6DE]">{data.full ? CERT_TEXT.body : CERT_TEXT.provisionalBody}</p>
        <div className="absolute inset-x-[6%] bottom-[16%] flex justify-around gap-[1cqw]">
          {rows.map(([k, v]) => (
            <div key={k} className="min-w-0 flex-1">
              <p className="font-mono text-[0.55cqw] uppercase tracking-[0.16em] text-[#7FD8A6]">{k}</p>
              <p className="mt-[0.5cqh] font-hud text-[0.9cqw] font-bold leading-tight text-white">{v}</p>
            </div>
          ))}
        </div>
        <p className="absolute inset-x-0 bottom-[6%] font-body text-[0.7cqw] italic text-white/50">{CERT_TEXT.disclaimer}</p>
        <Corners size="0.9cqw" className="border-[#C9A24A]" />
      </div>
      {!data.full && data.missing.length > 0 && <p className="mt-[1cqh] font-body text-[0.8cqw] text-[#F2B53A]">Faltan: {data.missing.map((c) => `Capítulo ${c.replace('c', '')}`).join(', ')}.</p>}
      {actions && (
        <div className="mt-[1.4cqh] flex items-center gap-[1cqw]">
          <button
            type="button"
            onClick={(e) => {
              e.currentTarget.blur()
              audio.sfx('select')
              void printCertificate(data).then((ok) => setMsg(ok ? 'Vista de impresión abierta en otra ventana.' : 'El navegador bloqueó la ventana de impresión.'))
            }}
            className="border-2 border-[#C9A24A] px-[1.2cqw] py-[0.5cqh] font-hud text-[0.75cqw] font-bold uppercase tracking-[0.22em] text-white"
          >
            Imprimir
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.currentTarget.blur()
              audio.sfx('select')
              void downloadCertificatePNG(data).then(() => setMsg('Imagen PNG generada.'))
            }}
            className="border border-white/40 px-[1.2cqw] py-[0.5cqh] font-hud text-[0.75cqw] font-bold uppercase tracking-[0.22em] text-white/85"
          >
            Guardar como PNG
          </button>
          {msg && <span className="font-body text-[0.72cqw] text-white/55">{msg}</span>}
        </div>
      )}
    </div>
  )
}
