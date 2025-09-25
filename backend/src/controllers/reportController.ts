import { Request, Response } from 'express';
import path from 'path';
import { getRecordBySessionId } from '../services/configService';
import { loadConfigForAssessment } from '../services/configService';
import { resolveSectionsAndRenderHtml } from '../services/templateService';
import { renderHtmlToPdf } from '../services/pdfService';

export async function generateReport(req: Request, res: Response) {
  const session_id = (req.query.session_id || req.body.session_id) as string;
  if (!session_id) return res.status(400).json({ error: 'session_id required' });

  const record = getRecordBySessionId(session_id);
  if (!record) return res.status(404).json({ error: 'session_not_found' });

  const config = loadConfigForAssessment(record.assessment_id);
  if (!config) return res.status(500).json({ error: 'config_not_found' });

  const html = resolveSectionsAndRenderHtml(config, record);

  // Save PDFs to the project root generated_pdfs/ (one level up from backend/)
  const outDir = path.join(process.cwd(), '..', 'generated_pdfs');
  const outfile = `${session_id}_${Date.now()}.pdf`;
  const pdfPath = await renderHtmlToPdf(html, outDir, outfile);

  return res.json({ success: true, path: pdfPath });
}
