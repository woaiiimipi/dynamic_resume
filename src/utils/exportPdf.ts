import html2canvas from 'html2canvas'
import { jsPDF } from 'jspdf'

const PAGE_TOP_PADDING_MM = 14
const PAGE_BOTTOM_PADDING_MM = 14
const CONTENT_HEIGHT_PER_PAGE_MM = 297 - PAGE_TOP_PADDING_MM - PAGE_BOTTOM_PADDING_MM // 269

const BREAK_SELECTORS = [
  '.block-item',
  '.project-item',
  '.education-line',
  '.personal-project-item',
  '.resume-section',
]

function getBreakPointsMm(el: HTMLElement, imgH: number): number[] {
  const elH = el.offsetHeight
  if (!elH) return []
  const set = new Set<number>()
  set.add(PAGE_TOP_PADDING_MM)
  for (const sel of BREAK_SELECTORS) {
    el.querySelectorAll(sel).forEach((node) => {
      const html = node as HTMLElement
      const bottom = html.offsetTop + html.offsetHeight
      const mm = (bottom / elH) * imgH
      if (mm > PAGE_TOP_PADDING_MM && mm < imgH - PAGE_BOTTOM_PADDING_MM) set.add(mm)
    })
  }
  set.add(imgH - PAGE_BOTTOM_PADDING_MM)
  return [...set].sort((a, b) => a - b)
}

function computePageEnds(breakPointsMm: number[], contentStartMm: number, contentEndMm: number): number[] {
  const ends: number[] = []
  let start = contentStartMm
  while (start < contentEndMm) {
    const idealEnd = start + CONTENT_HEIGHT_PER_PAGE_MM
    const candidates = breakPointsMm.filter((bp) => bp > start && bp <= idealEnd)
    const end = candidates.length > 0 ? Math.max(...candidates) : Math.min(idealEnd, contentEndMm)
    ends.push(end)
    start = end
  }
  return ends
}

export async function exportResumeToPdf(element: HTMLElement, filename = 'resume.pdf') {
  const scale = 2
  const canvas = await html2canvas(element, {
    scale,
    useCORS: true,
    logging: false,
    backgroundColor: '#ffffff',
    windowWidth: element.scrollWidth,
    windowHeight: element.scrollHeight,
  })

  const imgW = 210
  const imgH = (canvas.height * imgW) / canvas.width
  const contentStartMm = PAGE_TOP_PADDING_MM
  const contentEndMm = imgH - PAGE_BOTTOM_PADDING_MM

  const breakPointsMm = getBreakPointsMm(element, imgH)
  const pageEndsMm = computePageEnds(breakPointsMm, contentStartMm, contentEndMm)
  const numPages = pageEndsMm.length || 1

  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  })

  const pageCanvasW = canvas.width
  const pageCanvasH = (297 / 210) * canvas.width

  let startMm = contentStartMm
  for (let p = 0; p < numPages; p++) {
    if (p > 0) pdf.addPage()

    const endMm = pageEndsMm[p]
    const chunkMm = endMm - startMm

    const sourceY = (startMm / imgH) * canvas.height
    const sourceH = (chunkMm / imgH) * canvas.height
    const destY = (PAGE_TOP_PADDING_MM / 297) * pageCanvasH
    const destH = (chunkMm / 297) * pageCanvasH

    const pageCanvas = document.createElement('canvas')
    pageCanvas.width = pageCanvasW
    pageCanvas.height = pageCanvasH
    const ctx = pageCanvas.getContext('2d')!
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, pageCanvasW, pageCanvasH)
    ctx.drawImage(canvas, 0, sourceY, canvas.width, sourceH, 0, destY, pageCanvasW, destH)

    const pageData = pageCanvas.toDataURL('image/jpeg', 0.96)
    pdf.addImage(pageData, 'JPEG', 0, 0, 210, 297)

    startMm = endMm
  }

  pdf.save(filename)
}
