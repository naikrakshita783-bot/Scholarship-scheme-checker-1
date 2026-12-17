import type { DocumentReadResult } from '../types/scholarship';

function readFileAsBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const res = typeof reader.result === 'string' ? reader.result : '';
      if (!res) {
        reject(new Error('Could not read file contents.'));
        return;
      }
      resolve(res);
    };
    reader.onerror = () => reject(new Error('Failed to read uploaded file.'));
    reader.readAsDataURL(file);
  });
}

export async function readDocumentWithCloudAI(
  file: File,
  expectedType: 'Marks Card' | 'Income Certificate',
): Promise<DocumentReadResult> {
  const dataUrl = await readFileAsBase64(file);
  const mimeType =
    file.type || (/\.pdf$/i.test(file.name) ? 'application/pdf' : 'image/jpeg');

  const response = await fetch('/api/read-document', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      fileBase64: dataUrl,
      mimeType,
      expectedType,
    }),
  });

  const payload = (await response.json().catch(() => ({}))) as Partial<DocumentReadResult> & {
    error?: string;
  };

  if (!response.ok) {
    throw new Error(payload.error || 'Unable to read uploaded document with Cloud AI.');
  }

  return {
    documentType: payload.documentType || expectedType,
    name: payload.name ?? null,
    marksOrIncome: payload.marksOrIncome ?? null,
    status: 'Uploaded Successfully',
  };
}
