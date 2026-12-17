import express from 'express';
import path from 'node:path';
import { GoogleGenAI } from '@google/genai';

const CLOUD_AI_PROMPT = `You are a document reader for Scholarship Checker App.Do NOT verify. Do NOT reject. Do NOT mark as FAILED.Your job is ONLY to read the file and extract details.Document can be in English or Kannada. It can be Marks Card or Income Certificate.Image may be blurry, tilted, or a photo of a screen. Try your best to read.Extract and return ONLY this JSON:{  "documentType": "Marks Card or Income Certificate",  "name": "Name found in document, if not clear return null",  "marksOrIncome": "Marks / Percentage / SGPA or Income amount",  "status": "Uploaded Successfully"}Rules:1. NEVER say FAILED, NOT ELIGIBLE, or NAME MISMATCH.2. If you cannot read clearly, return null for that field, but still return status as "Uploaded Successfully".3. Do NOT compare name with signup name.4. Do NOT decide eligibility. Eligibility will be decided separately from profile details.5. If document is VTU Marks Card with SGPA, just return SGPA, do not say FAILED.`;

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
});

function sanitizeExtractedValue(val: unknown): string | null {
  if (val === null || val === undefined) return null;
  const text = String(val).trim();
  if (!text || text.toLowerCase() === 'null') return null;
  if (/\b(failed|not eligible|name mismatch)\b/i.test(text)) return null;
  return text;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '15mb' }));

  app.post('/api/read-document', async (req, res) => {
    try {
      if (!process.env.GEMINI_API_KEY) {
        res.status(500).json({
          error:
            'Gemini API key is not configured on the server. Please check your key in Settings > Secrets.',
        });
        return;
      }

      const { fileBase64, mimeType, expectedType } = req.body as {
        fileBase64?: string;
        mimeType?: string;
        expectedType?: string;
      };

      if (!fileBase64 || !mimeType) {
        res.status(400).json({ error: 'Missing uploaded file data or MIME type.' });
        return;
      }

      const cleanBase64 = fileBase64.replace(/^data:[^;]+;base64,/, '');
      const isPdf = mimeType === 'application/pdf';
      const contentPart = isPdf
        ? { type: 'document' as const, mime_type: 'application/pdf', data: cleanBase64 }
        : { type: 'image' as const, mime_type: mimeType, data: cleanBase64 };

      const hintText = expectedType
        ? `\nExpected document category: ${expectedType}.`
        : '';

      const interaction = await ai.interactions.create({
        model: 'gemini-4-hydrogen',
        input: [
          contentPart,
          {
            type: 'text',
            text: `${CLOUD_AI_PROMPT}${hintText}`,
          },
        ],
        response_format: {
          type: 'text',
          mime_type: 'application/json',
        },
        store: false,
      });

      const rawText = (interaction.output_text || '').trim();
      let parsed: Record<string, unknown> = {};
      try {
        const cleanedJson = rawText
          .replace(/^```(?:json)?/i, '')
          .replace(/```$/i, '')
          .trim();
        parsed = JSON.parse(cleanedJson || '{}') as Record<string, unknown>;
      } catch {
        parsed = {};
      }

      const fallbackType =
        expectedType === 'Income Certificate' ? 'Income Certificate' : 'Marks Card';
      const rawDocType = sanitizeExtractedValue(parsed.documentType);

      res.json({
        documentType: rawDocType || fallbackType,
        name: sanitizeExtractedValue(parsed.name),
        marksOrIncome: sanitizeExtractedValue(parsed.marksOrIncome),
        status: 'Uploaded Successfully',
      });
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Unable to read uploaded document with Cloud AI.';
      res.status(502).json({ error: message });
    }
  });

  if (process.env.NODE_ENV === 'production') {
    const distDir = path.resolve('dist');
    app.use(express.static(distDir));
    app.use((_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  const port = Number(process.env.PORT || 3000);
  app.listen(port, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${port}`);
  });
}

void startServer();
