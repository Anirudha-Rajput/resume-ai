import { createElement } from 'react';
import { pdf } from '@react-pdf/renderer';
import ResumePDFDocument from '../components/pdf/ResumePDFDocument';

export async function downloadResumePDF(resume) {
  const safeName = (resume.title || 'Resume')
    .trim()
    .replace(/[^a-zA-Z0-9-_ ]/g, '')
    .replace(/\s+/g, '_');

  const blob = await pdf(createElement(ResumePDFDocument, { resume })).toBlob();
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.download = `${safeName}.pdf`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}