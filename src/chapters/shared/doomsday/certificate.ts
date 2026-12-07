/* ═══════════════════════════════════════════════════════════════
   DoomsdayCertificate · datos y exportación.
   La imagen se DIBUJA en un Canvas 2D (texto y formas propias), así
   que la exportación PNG y la vista de impresión no dependen de
   capturar el DOM. Reconocimiento personal de la experiencia: no es
   una certificación oficial de Marvel.
   ═══════════════════════════════════════════════════════════════ */

export interface CertificateData {
  name: string
  /** Todos los capítulos obligatorios completados. */
  full: boolean
  /** Fecha real de finalización (ms) o null si aún no se ha completado. */
  date: number | null
  chapters: number
  totalChapters: number
  acts: number
  totalActs: number
  finalAchievement: boolean
  /** Mejor resultado de la evaluación final, solo si existe. */
  evaluation: { label: string; score: number; max: number } | null
  missing: string[]
}

export const CERT_TEXT = {
  project: 'PROJECT DOOMSDAY — FIO EDITION',
  title: 'Certificado de finalización',
  provisional: 'Certificado provisional · progreso pendiente',
  body: 'Por completar su recorrido a través de la Saga del Infinito, la Saga del Multiverso y las historias que conducen a Avengers: Doomsday.',
  provisionalBody: 'Su recorrido a través de la Saga del Infinito y la Saga del Multiverso continúa. Este certificado se completará al terminar todos los capítulos.',
  disclaimer: 'Reconocimiento personal de esta experiencia. No es una certificación oficial de Marvel Studios ni de Disney.',
  achievement: 'Guardiana del Multiverso — Doomsday Edition',
}

const W = 1754
const H = 1240

function wrap(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, maxW: number, lh: number) {
  const words = text.split(' ')
  let line = ''
  let yy = y
  for (const w of words) {
    const t = line ? `${line} ${w}` : w
    if (ctx.measureText(t).width > maxW && line) {
      ctx.fillText(line, x, yy)
      line = w
      yy += lh
    } else line = t
  }
  if (line) ctx.fillText(line, x, yy)
  return yy
}

export const fmtCertDate = (ms: number) => new Date(ms).toLocaleDateString('es-CR', { day: 'numeric', month: 'long', year: 'numeric' })

/** Dibuja el certificado en un canvas de 1754×1240 (A4 apaisado a 150 ppp). */
export async function drawCertificate(d: CertificateData): Promise<HTMLCanvasElement> {
  try {
    await document.fonts.ready
  } catch {
    /* fuentes del sistema */
  }
  const cv = document.createElement('canvas')
  cv.width = W
  cv.height = H
  const ctx = cv.getContext('2d')!
  const g = ctx.createRadialGradient(W / 2, H * 0.42, 80, W / 2, H / 2, W * 0.75)
  g.addColorStop(0, '#0F2A1B')
  g.addColorStop(0.55, '#06120B')
  g.addColorStop(1, '#010302')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, W, H)
  // Estrellas deterministas
  for (let i = 0; i < 260; i++) {
    const x = (Math.sin(i * 12.9898) * 43758.5453) % 1
    const y = (Math.sin(i * 78.233) * 12543.123) % 1
    ctx.globalAlpha = 0.15 + (i % 7) / 14
    ctx.fillStyle = i % 9 === 0 ? '#9FE8C0' : '#FFFFFF'
    ctx.fillRect(Math.abs(x) * W, Math.abs(y) * H, i % 5 === 0 ? 2.4 : 1.4, i % 5 === 0 ? 2.4 : 1.4)
  }
  ctx.globalAlpha = 1
  // Marcos
  ctx.strokeStyle = '#C9A24A'
  ctx.lineWidth = 4
  ctx.strokeRect(56, 56, W - 112, H - 112)
  ctx.strokeStyle = '#C8D2E0'
  ctx.globalAlpha = 0.5
  ctx.lineWidth = 1.5
  ctx.strokeRect(78, 78, W - 156, H - 156)
  ctx.globalAlpha = 1
  for (const [x, y] of [
    [56, 56],
    [W - 56, 56],
    [56, H - 56],
    [W - 56, H - 56],
  ]) {
    ctx.fillStyle = '#C9A24A'
    ctx.beginPath()
    ctx.arc(x, y, 9, 0, Math.PI * 2)
    ctx.fill()
  }
  ctx.textAlign = 'center'
  ctx.fillStyle = '#2FBF6A'
  ctx.font = '600 30px "IBM Plex Mono", monospace'
  ctx.fillText(CERT_TEXT.project.split('').join(' '), W / 2, 190)
  ctx.fillStyle = '#F4F1E6'
  ctx.font = '700 84px Cinzel, serif'
  ctx.fillText(d.full ? CERT_TEXT.title.toUpperCase() : 'CERTIFICADO PROVISIONAL', W / 2, 320)
  if (!d.full) {
    ctx.fillStyle = '#F2B53A'
    ctx.font = '500 30px Barlow, sans-serif'
    ctx.fillText(CERT_TEXT.provisional, W / 2, 372)
  }
  ctx.fillStyle = '#C9A24A'
  ctx.font = '400 160px Anton, Impact, sans-serif'
  ctx.fillText(d.name.toUpperCase(), W / 2, 560)
  ctx.fillStyle = '#DCE6DE'
  ctx.font = '300 38px Barlow, sans-serif'
  wrap(ctx, d.full ? CERT_TEXT.body : CERT_TEXT.provisionalBody, W / 2, 650, 1260, 52)
  // Datos
  const rows: [string, string][] = [
    ['Fecha de finalización', d.full && d.date ? fmtCertDate(d.date) : 'Pendiente'],
    ['Capítulos completados', `${d.chapters} / ${d.totalChapters}`],
    ['Actos completados', `${d.acts} / ${d.totalActs}`],
    ['Logro final', d.finalAchievement ? CERT_TEXT.achievement : 'Pendiente'],
  ]
  if (d.evaluation) rows.push(['Evaluación final', `${d.evaluation.label}: ${d.evaluation.score} / ${d.evaluation.max}`])
  const colW = (W - 320) / rows.length
  rows.forEach(([k, v], i) => {
    const x = 160 + colW * i + colW / 2
    ctx.fillStyle = '#7FD8A6'
    ctx.font = '600 22px "IBM Plex Mono", monospace'
    ctx.fillText(k.toUpperCase(), x, 900)
    ctx.fillStyle = '#FFFFFF'
    ctx.font = '600 30px Rajdhani, Barlow, sans-serif'
    wrap(ctx, v, x, 946, colW - 30, 36)
  })
  ctx.fillStyle = 'rgba(255,255,255,0.5)'
  ctx.font = 'italic 300 24px Barlow, sans-serif'
  ctx.fillText(CERT_TEXT.disclaimer, W / 2, H - 120)
  return cv
}

export async function downloadCertificatePNG(d: CertificateData) {
  const cv = await drawCertificate(d)
  const a = document.createElement('a')
  a.href = cv.toDataURL('image/png')
  a.download = `project-doomsday-certificado-${d.name.toLowerCase()}.png`
  a.click()
}

/** Vista de impresión específica: una ventana con solo el certificado. */
export async function printCertificate(d: CertificateData) {
  const w = window.open('', '_blank', 'width=1200,height=860')
  if (!w) return false
  const cv = await drawCertificate(d)
  const src = cv.toDataURL('image/png')
  w.document.title = 'Certificado · Project Doomsday'
  w.document.body.style.margin = '0'
  w.document.body.style.background = '#000'
  const style = w.document.createElement('style')
  style.textContent = '@page { size: A4 landscape; margin: 0 } html, body { margin: 0; height: 100% } img { display: block; width: 100%; height: auto } @media print { body { background: #fff } }'
  w.document.head.appendChild(style)
  const img = w.document.createElement('img')
  img.alt = 'Certificado de finalización'
  img.src = src
  img.onload = () => {
    w.focus()
    w.print()
  }
  w.document.body.appendChild(img)
  return true
}
