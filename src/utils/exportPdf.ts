import html2canvas from 'html2canvas'
import { jsPDF } from 'jspdf'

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
  const pdf = new jsPDF({
    orientation: imgH > 297 ? 'portrait' : 'portrait',
    unit: 'mm',
    format: 'a4',
  })

  const pageH = 297
  let heightLeft = imgH
  let position = 0
  const imgData = canvas.toDataURL('image/jpeg', 0.96)

  pdf.addImage(imgData, 'JPEG', 0, position, imgW, imgH)
  heightLeft -= pageH

  while (heightLeft > 0) {
    position = heightLeft - imgH
    pdf.addPage()
    pdf.addImage(imgData, 'JPEG', 0, position, imgW, imgH)
    heightLeft -= pageH
  }

  pdf.save(filename)
}
