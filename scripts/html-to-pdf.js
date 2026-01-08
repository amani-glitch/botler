import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import puppeteer from 'puppeteer';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function htmlToPdf() {
  const projectRoot = path.resolve(__dirname, '..');
  const htmlPath = path.join(projectRoot, 'GUIDE_SEO_PDF.html');
  if (!fs.existsSync(htmlPath)) {
    console.error('Fichier introuvable:', htmlPath);
    process.exit(2);
  }

  const pdfPath = path.join(projectRoot, 'GUIDE_SEO_PDF.pdf');

  const browser = await puppeteer.launch({ headless: true });
  try {
    const page = await browser.newPage();
    await page.goto('file://' + htmlPath, { waitUntil: 'networkidle0' });
    await page.pdf({ path: pdfPath, format: 'A4', printBackground: true });
    console.log('PDF généré:', pdfPath);
  } catch (err) {
    console.error('Erreur lors de la génération du PDF:', err);
    process.exitCode = 1;
  } finally {
    await browser.close();
  }
}

htmlToPdf();
