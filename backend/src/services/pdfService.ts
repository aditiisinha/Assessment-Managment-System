import fs from 'fs';
import path from 'path';
import puppeteer from 'puppeteer';

export async function renderHtmlToPdf(html: string, outDir: string, filename: string) {
  fs.mkdirSync(outDir, { recursive: true });
  const browser = await puppeteer.launch({ args: ['--no-sandbox'] });
  const page = await browser.newPage();
  await page.setContent(html, { waitUntil: 'networkidle0' });
  const fullPath = path.join(outDir, filename);
  await page.pdf({ path: fullPath, format: 'A4', printBackground: true });
  await browser.close();
  return fullPath;
}
