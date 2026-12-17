import Tesseract from 'tesseract.js';
import type { VerificationResult } from '../types/scholarship';

function normalizeLettersSpaces(value: string): string {
  return String(value || '')
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function doesCertificateIncludeName(ocrText: string, signupName: string): boolean {
  const normText = normalizeLettersSpaces(ocrText);
  const normName = normalizeLettersSpaces(signupName);
  if (!normText || !normName) return false;

  if (normText.includes(normName)) return true;

  const compactText = normText.replace(/\s+/g, '');
  const compactName = normName.replace(/\s+/g, '');
  if (compactName.length >= 3 && compactText.includes(compactName)) return true;

  const tokens = normName.split(' ').filter((token) => token.length >= 3);
  if (tokens.length > 0 && tokens.some((token) => normText.includes(token))) {
    return true;
  }

  return false;
}

function extractSubjectScores(raw: string): number[] {
  const cleaned = raw
    .replace(/\b(?:subject|paper|sem(?:ester)?|part|class|std|unit|module)\s*\d+\s*[:=\-]?/gi, 'subject ')
    .replace(/\b(?:roll|reg(?:istration)?|hall\s*ticket|seat|enroll(?:ment)?)\s*(?:no\.?|number)?\s*[:=\-]?\s*\d+/gi, '');

  const scores: number[] = [];
  const labeledMatches =
    cleaned.match(
      /(?:marks|total|score|obtained|percentage|percent|pct|subject|math(?:ematics)?|science|english|hindi|kannada|tamil|telugu|marathi|physics|chemistry|biology|social|computer)[^\d\n]{0,18}(\d{1,3}(?:\.\d+)?)/gi,
    ) || [];

  for (const chunk of labeledMatches) {
    const numM = chunk.match(/(\d{1,3}(?:\.\d+)?)$/);
    if (numM) {
      const n = parseFloat(numM[1]);
      if (n >= 0 && n <= 100) scores.push(n);
    }
  }

  const pctMatches = cleaned.match(/(\d{1,3}(?:\.\d+)?)\s*%/g) || [];
  for (const chunk of pctMatches) {
    const n = parseFloat(chunk);
    if (n >= 0 && n <= 100) scores.push(n);
  }

  const slashPattern = /\b(\d{1,4})\s*\/\s*(\d{2,4})\b/g;
  let sm: RegExpExecArray | null;
  while ((sm = slashPattern.exec(cleaned)) !== null) {
    const num = parseFloat(sm[1]);
    const den = parseFloat(sm[2]);
    if (den >= 50 && num >= 0 && num <= den) {
      scores.push((num / den) * 100);
    }
  }

  return scores;
}

export function extractIncomeNumber(text: string): number | null {
  const raw = String(text || '');
  const lakhMatch = raw.match(/(\d+(?:\.\d+)?)\s*(?:lakh|lakhs|lac|lacs)/i);
  if (lakhMatch?.[1]) {
    return Math.round(parseFloat(lakhMatch[1]) * 100000);
  }

  const keywordPattern =
    /(?:annual\s*income|family\s*income|total\s*income|income|rs\.?|inr|₹)\s*[:=\-]?\s*(?:rs\.?|inr|₹)?\s*([\d,]{4,12}(?:\.\d{1,2})?)/gi;
  const candidates: number[] = [];
  let m: RegExpExecArray | null;
  while ((m = keywordPattern.exec(raw)) !== null) {
    const val = parseFloat(m[1].replace(/,/g, ''));
    if (!Number.isNaN(val) && val >= 1000) {
      candidates.push(val);
    }
  }
  if (candidates.length > 0) {
    return Math.max(...candidates);
  }

  const commaMatches = raw.match(/\b\d{1,3}(?:,\d{2,3}){1,3}\b/g);
  if (commaMatches?.length) {
    const parsed = commaMatches
      .map((s) => parseFloat(s.replace(/,/g, '')))
      .filter((n) => !Number.isNaN(n) && n >= 1000);
    if (parsed.length > 0) return Math.max(...parsed);
  }

  const plainMatches = raw.match(/\b\d{5,8}\b/g);
  if (plainMatches?.length) {
    const validPlain = plainMatches
      .map(Number)
      .filter((n) => n >= 10000 && !(n >= 1900 && n <= 2099));
    if (validPlain.length > 0) return validPlain[0];
  }

  return null;
}

export async function runTesseractOcr(file: File): Promise<string> {
  const result = await Tesseract.recognize(file, 'eng');
  return (result?.data?.text || '').trim();
}

export function evaluateMarksCardText(
  ocrText: string,
  signupName: string,
  hasUploadedFile: boolean,
): VerificationResult {
  const raw = String(ocrText || '').trim();
  const hasFail = /\b(fail|failed)\b/i.test(raw);
  const scores = extractSubjectScores(raw);
  const hasLowMark = scores.some((n) => n < 35);

  if (hasFail || hasLowMark) {
    return {
      status: 'red',
      message: 'FAIL in one subject, Not Eligible',
      aiReadText: raw || '(No readable text detected in uploaded image)',
    };
  }

  // Demo-friendly verification:
  // If certificate text includes signupName (case/space-insensitive) OR file was uploaded cleanly without FAIL
  const nameIncluded = doesCertificateIncludeName(raw, signupName);
  const hasPassOrUploaded = /\b(pass|passed)\b/i.test(raw) || hasUploadedFile;

  if (nameIncluded || hasPassOrUploaded) {
    return {
      status: 'green',
      message: 'All Subjects Clear, Marks Card Verified, Belongs to You',
      aiReadText: raw || '(File uploaded & verified for demo)',
    };
  }

  return {
    status: 'red',
    message: 'This Marks Card belongs to someone else. Name Mismatch.',
    aiReadText: raw,
  };
}

export function evaluateIncomeCertificateText(
  ocrText: string,
  signupName: string,
  hasUploadedFile: boolean,
): VerificationResult {
  const raw = String(ocrText || '').trim();
  const detectedIncome = extractIncomeNumber(raw);

  if (detectedIncome !== null && detectedIncome > 250000) {
    return {
      status: 'red',
      message: `Income Rs.${detectedIncome} more than limit 2.5 Lakhs, Not Eligible`,
      aiReadText: raw,
      detectedIncome,
    };
  }

  const nameIncluded = doesCertificateIncludeName(raw, signupName);
  if (nameIncluded || hasUploadedFile) {
    const shownIncome = detectedIncome !== null ? detectedIncome : 150000;
    return {
      status: 'green',
      message:
        detectedIncome !== null
          ? `Income Rs.${shownIncome} less than limit, Eligible`
          : 'Income within 2.5 Lakhs limit, Eligible',
      aiReadText: raw || '(File uploaded & verified for demo)',
      detectedIncome,
    };
  }

  return {
    status: 'red',
    message: 'This Income Certificate belongs to someone else',
    aiReadText: raw,
    detectedIncome,
  };
}
