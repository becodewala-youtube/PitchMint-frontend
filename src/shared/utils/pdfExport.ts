import { jsPDF } from 'jspdf';

export const exportToPDF = async () => {
  if (import.meta.env.DEV) console.error('exportToPDF is deprecated and requires html2canvas which was removed.');
  throw new Error('exportToPDF is deprecated. Use exportAllSlidesToPDF instead.');
};

function sanitizePdfFilename(filename: string): string {
  const cleaned = filename
    .trim()
    .replace(/\.pdf$/i, '')
    .replace(/[^a-zA-Z0-9_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return cleaned || 'pitch-deck';
}

export const exportAllSlidesToPDF = async (slides: { title: string; content: string }[], filename: string) => {
  try {
    const pdf = new jsPDF('l', 'mm', 'a4'); // Landscape orientation
    const pageWidth = 297; // A4 landscape width (mm)
    const pageHeight = 210; // A4 landscape height (mm)
    const bannerMargin = 20;
    const bannerY = 20;
    const bannerHeight = 25;
    const contentStartY = bannerY + bannerHeight + 15;
    const bottomMargin = 18;
    const lineHeight = 7;
    const maxTextWidth = pageWidth - bannerMargin * 2;
    const linesPerPage = Math.max(1, Math.floor((pageHeight - contentStartY - bottomMargin) / lineHeight));

    const drawSlideBackground = () => {
      pdf.setFillColor(55, 65, 81);
      pdf.rect(0, 0, pageWidth, pageHeight, 'F');
    };

    const drawBanner = (rawTitle: string, continuation = false) => {
      pdf.setFillColor(139, 92, 246);
      pdf.rect(bannerMargin, bannerY, maxTextWidth, bannerHeight, 'F');
      pdf.setTextColor(255, 255, 255);

      const label = continuation && rawTitle ? `${rawTitle} (cont.)` : rawTitle;
      const baseFontSize = 26;
      const rawWidth = (pdf.getStringUnitWidth(label) * baseFontSize) / pdf.internal.scaleFactor;
      const fontSize = rawWidth > maxTextWidth - 8
        ? Math.max(12, Math.floor((baseFontSize * (maxTextWidth - 8)) / rawWidth))
        : baseFontSize;

      pdf.setFontSize(fontSize);
      pdf.setFont('helvetica', 'bold');

      const finalWidth = (pdf.getStringUnitWidth(label) * fontSize) / pdf.internal.scaleFactor;
      const titleX = Math.max(bannerMargin + 4, (pageWidth - finalWidth) / 2);
      pdf.text(label, titleX, bannerY + 17);
    };

    for (let i = 0; i < slides.length; i++) {
      if (i > 0) {
        pdf.addPage();
      }

      const title = slides[i].title || '';
      const content = slides[i].content || '';
      const textLines = pdf.splitTextToSize(content, maxTextWidth);
      const chunks: string[][] = [];

      if (Array.isArray(textLines) && textLines.length > 0) {
        for (let offset = 0; offset < textLines.length; offset += linesPerPage) {
          chunks.push(textLines.slice(offset, offset + linesPerPage));
        }
      } else {
        chunks.push([]);
      }

      chunks.forEach((chunk, pageIdx) => {
        if (pageIdx > 0) {
          pdf.addPage();
        }
        drawSlideBackground();
        drawBanner(title, pageIdx > 0);
        pdf.setFontSize(14);
        pdf.setFont('helvetica', 'normal');
        pdf.setTextColor(230, 230, 230);
        if (chunk.length > 0) {
          pdf.text(chunk, bannerMargin, contentStartY);
        }
      });
    }

    pdf.save(`${sanitizePdfFilename(filename)}.pdf`);
  } catch (error) {
    if (import.meta.env.DEV) console.error('Error generating PDF:', error);
    throw new Error('Failed to generate PDF');
  }
};
