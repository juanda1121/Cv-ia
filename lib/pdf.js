import { readFile } from 'node:fs/promises';
import { getDocument } from 'pdfjs-dist/legacy/build/pdf.mjs';

const CV_PDF_PATH = new URL('../public/cv-juanda.pdf', import.meta.url);
let cvTextPromise;

async function extractCVText() {
  const bytes = new Uint8Array(await readFile(CV_PDF_PATH));
  const document = await getDocument({ data: bytes }).promise;

  try {
    const pages = [];
    for (let pageNumber = 1; pageNumber <= document.numPages; pageNumber += 1) {
      const page = await document.getPage(pageNumber);
      const content = await page.getTextContent();
      pages.push(
        content.items
          .map((item) => `${item.str || ''}${item.hasEOL ? '\n' : ' '}`)
          .join('')
          .trim()
      );
    }

    const text = pages
      .join('\n\n')
      .replace(/\*/g, '')
      .replace(/[^\S\n]+/g, ' ')
      .trim();
    if (!text) throw new Error('No se pudo extraer texto del PDF del CV.');
    return text;
  } finally {
    await document.destroy();
  }
}

export function readCVText() {
  if (!cvTextPromise) {
    cvTextPromise = extractCVText().catch((error) => {
      cvTextPromise = undefined;
      throw error;
    });
  }
  return cvTextPromise;
}
