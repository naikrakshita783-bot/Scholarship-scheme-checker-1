import Tesseract from 'tesseract.js';
import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

function normalizeOcrDigitGlitches(text: string): string {
  return text
    .replace(/(?<=\d)[Oo,]+(?=[Oo\d,]*\d|[Oo]{2,})/g, (m) => m.replace(/[Oo]/g, '0'))
    .replace(/(?<=\d)[Oo]+/g, (m) => '0'.repeat(m.length))
    .replace(/[Oo]+(?=\d)/g, (m) => '0'.repeat(m.length));
}

function parseIndianNumberToken(token: string): number | null {
  const cleaned = token.replace(/,/g, '').trim();
  if (!cleaned) return null;
  const num = Number(cleaned);
  if (!Number.isFinite(num)) return null;
  return Math.round(num);
}

export function extractIncomeNumberFromOcr(rawText: string): number | null {
  const text = normalizeOcrDigitGlitches(rawText || '');
  if (!text.trim()) return null;

  const lines = text.split(/\r?\n/);

  interface Candidate {
    value: number;
    score: number;
  }

  const candidates: Candidate[] = [];

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) continue;

    const lower = line.toLowerCase();
    const hasIncomeKeyword =
      /\b(annual|family|total|gross|net)?\s*income\b|rupees|rs\.?|inr|₹|per\s*annum|p\.a\.|ಆದಾಯ/.test(
        lower,
      );
    const isNonIncomeLine =
      /\b(pin\s*code|pincode|postal|certificate\s*no|rd\s*no|serial|sl\.?\s*no|application|aadhaar|mobile|phone|tel|fax|date|valid\s*upto|issued\s*on)\b/.test(
        lower,
      ) && !hasIncomeKeyword;

    if (isNonIncomeLine) continue;

    // 1. Check "X Lakhs / Lacs" patterns
    const lakhRegex = /(\d+(?:\.\d{1,2})?)\s*(?:lakhs?|lacs?)\b/gi;
    let lakhMatch: RegExpExecArray | null;
    while ((lakhMatch = lakhRegex.exec(line)) !== null) {
      const val = Math.round(Number(lakhMatch[1]) * 100000);
      if (val >= 10000 && val <= 50000000) {
        candidates.push({ value: val, score: hasIncomeKeyword ? 110 : 90 });
      }
    }

    // 2. Remove date-like strings before scanning digits so years aren't picked up
    const lineWithoutDates = line
      .replace(/\b\d{1,2}[\/-]\d{1,2}[\/-]\d{2,4}\b/g, ' ')
      .replace(/\bRD\d+\b/gi, ' ');

    // 3. Explicit currency prefix matches (Rs. 1,80,000 / ₹ 250000 / INR 1,50,000)
    const currencyRegex =
      /(?:rs\.?|inr|₹|rupees)\s*[:=\-]?\s*(\d{1,2}(?:,\d{2})*,\d{3}|\d{1,3}(?:,\d{3})+|\d{4,8})(?:\.\d{1,2})?/gi;
    let curMatch: RegExpExecArray | null;
    while ((curMatch = currencyRegex.exec(lineWithoutDates)) !== null) {
      const val = parseIndianNumberToken(curMatch[1]);
      if (val !== null && val >= 1000 && val <= 50000000) {
        candidates.push({ value: val, score: hasIncomeKeyword ? 120 : 100 });
      }
    }

    // 4. General numbers on income-labeled lines or comma-formatted Indian numbers
    const numRegex = /(\d{1,2}(?:,\d{2})*,\d{3}|\d{1,3}(?:,\d{3})+|\d{4,8})(?:\.\d{1,2})?/g;
    let numMatch: RegExpExecArray | null;
    while ((numMatch = numRegex.exec(lineWithoutDates)) !== null) {
      const rawToken = numMatch[1];
      const val = parseIndianNumberToken(rawToken);
      if (val === null || val < 1000 || val > 50000000) continue;

      const hasCommas = rawToken.includes(',');
      // Skip plausible calendar years unless prefixed by currency
      if (!hasCommas && val >= 1950 && val <= 2039) continue;
      // Skip 10-digit or longer IDs (already capped at 8, skip 6-digit PINs if not income line)
      if (!hasCommas && !hasIncomeKeyword && val >= 100000 && val <= 999999) continue;

      let score = 0;
      if (hasIncomeKeyword) score += 80;
      if (hasCommas) score += 30;
      if (val >= 10000 && val <= 5000000) score += 10;

      if (score >= 30) {
        candidates.push({ value: val, score });
      }
    }
  }

  if (candidates.length === 0) return null;

  candidates.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return b.value - a.value;
  });

  return candidates[0].value;
}

export function extractMarksPercentageFromOcr(rawText: string): number | null {
  const text = normalizeOcrDigitGlitches(rawText || '');
  if (!text.trim()) return null;

  const lines = text.split(/\r?\n/);

  interface PctCandidate {
    value: number;
    score: number;
  }

  const candidates: PctCandidate[] = [];

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) continue;
    const lower = line.toLowerCase();

    const isOverallLine =
      /\b(percentage|percent|pct|aggregate|overall|grand\s*total|total\s*marks|result|final)\b/.test(
        lower,
      );

    // 1. Explicit percentage with % symbol
    const pctRegex = /(\d{1,3}(?:\.\d{1,2})?)\s*%/g;
    let pctMatch: RegExpExecArray | null;
    while ((pctMatch = pctRegex.exec(line)) !== null) {
      const val = Number(pctMatch[1]);
      if (Number.isFinite(val) && val > 0 && val <= 100) {
        candidates.push({ value: val, score: isOverallLine ? 120 : 95 });
      }
    }

    // 2. Keyword-labeled percentage without % sign ("Percentage: 82.5")
    const labeledPctRegex =
      /\b(?:percentage|percent|aggregate|overall\s*%)\s*[:=\-]?\s*(\d{1,3}(?:\.\d{1,2})?)\b/gi;
    let lblMatch: RegExpExecArray | null;
    while ((lblMatch = labeledPctRegex.exec(line)) !== null) {
      const val = Number(lblMatch[1]);
      if (Number.isFinite(val) && val > 0 && val <= 100) {
        candidates.push({ value: val, score: 110 });
      }
    }

    // 3. Fraction format ("492 / 600", "480 out of 600")
    const fracRegex = /\b(\d{2,4})\s*(?:\/|out\s+of)\s*(\d{3,4})\b/gi;
    let fracMatch: RegExpExecArray | null;
    while ((fracMatch = fracRegex.exec(line)) !== null) {
      const obtained = Number(fracMatch[1]);
      const total = Number(fracMatch[2]);
      if (total >= 100 && obtained > 0 && obtained <= total) {
        const pct = Math.round(((obtained / total) * 100) * 100) / 100;
        const score = total >= 200 ? (isOverallLine ? 115 : 105) : 70;
        candidates.push({ value: pct, score });
      }
    }

    // 4. SGPA / CGPA fallback
    const gpaRegex = /\b(?:cgpa|sgpa)\s*[:=\-]?\s*(\d{1,2}(?:\.\d{1,2})?)\b/gi;
    let gpaMatch: RegExpExecArray | null;
    while ((gpaMatch = gpaRegex.exec(line)) !== null) {
      const gpa = Number(gpaMatch[1]);
      if (Number.isFinite(gpa) && gpa > 0 && gpa <= 10) {
        const isVtu = /\b(vtu|visvesvaraya)\b/i.test(text);
        const rawPct = isVtu ? (gpa - 0.75) * 10 : gpa * 9.5;
        const clamped = Math.max(0, Math.min(100, Math.round(rawPct * 100) / 100));
        candidates.push({ value: clamped, score: 80 });
      }
    }
  }

  if (candidates.length === 0) return null;

  candidates.sort((a, b) => b.score - a.score);
  return candidates[0].value;
}

async function runOcrOnImageSource(source: File | HTMLCanvasElement): Promise<string> {
  const result = await Tesseract.recognize(source, 'eng');
  return result.data.text || '';
}

async function extractTextFromPdf(file: File): Promise<string> {
  const arrayBuffer = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
  const maxPages = Math.min(pdf.numPages, 2);

  let embeddedText = '';
  for (let p = 1; p <= maxPages; p++) {
    const page = await pdf.getPage(p);
    const content = await page.getTextContent();
    const strings = content.items
      .map((item) => ('str' in item ? item.str : ''))
      .filter(Boolean);
    embeddedText += strings.join(' ') + '\n';
  }

  // If digital PDF already contains clear text with digits, use it directly
  if (embeddedText.replace(/\s+/g, '').length >= 20 && /\d/.test(embeddedText)) {
    return embeddedText;
  }

  // Scanned PDF fallback: render first page(s) to canvas and run Tesseract OCR
  let ocrText = '';
  for (let p = 1; p <= maxPages; p++) {
    const page = await pdf.getPage(p);
    const viewport = page.getViewport({ scale: 2.0 });
    const canvas = document.createElement('canvas');
    canvas.width = Math.ceil(viewport.width);
    canvas.height = Math.ceil(viewport.height);
    const ctx = canvas.getContext('2d');
    if (!ctx) continue;

    await page.render({ canvasContext: ctx, viewport, canvas }).promise;
    ocrText += (await runOcrOnImageSource(canvas)) + '\n';
  }

  return ocrText;
}

export async function extractDocumentTextWithOcr(file: File): Promise<string> {
  const isPdf = file.type === 'application/pdf' || /\.pdf$/i.test(file.name);
  if (isPdf) {
    return extractTextFromPdf(file);
  }
  return runOcrOnImageSource(file);
}

export function compareIncomeWithProfile(
  extractedIncome: number | null,
  profileIncomeStr: string,
): {
  status: 'verified' | 'mismatch' | 'unreadable';
  message: string;
} {
  if (extractedIncome === null) {
    return {
      status: 'unreadable',
      message:
        'Could not read Annual Income number from certificate. Please upload a clearer Income Certificate.',
    };
  }

  const profileIncome = Number(profileIncomeStr);
  if (profileIncomeStr.trim() === '' || Number.isNaN(profileIncome) || profileIncome < 0) {
    return {
      status: 'mismatch',
      message:
        'Mismatch! Profile Income does not match Income Certificate. Please correct profile or upload correct certificate.',
    };
  }

  const diffPercent =
    profileIncome === 0
      ? extractedIncome === 0
        ? 0
        : 100
      : (Math.abs(extractedIncome - profileIncome) / profileIncome) * 100;

  if (diffPercent <= 10) {
    return {
      status: 'verified',
      message: 'Income Verified - Matches Certificate',
    };
  }

  return {
    status: 'mismatch',
    message:
      'Mismatch! Profile Income does not match Income Certificate. Please correct profile or upload correct certificate.',
  };
}

export function compareMarksWithProfile(
  extractedMarks: number | null,
  profileMarksStr: string,
): {
  status: 'verified' | 'mismatch' | 'unreadable';
  message: string;
} {
  if (extractedMarks === null) {
    return {
      status: 'unreadable',
      message:
        'Could not read Marks % from Marks Card. Please upload a clearer Marks Card.',
    };
  }

  const profileMarks = Number(profileMarksStr);
  if (
    profileMarksStr.trim() === '' ||
    Number.isNaN(profileMarks) ||
    profileMarks < 0 ||
    profileMarks > 100
  ) {
    return {
      status: 'mismatch',
      message:
        'Mismatch! Profile Marks % does not match Marks Card. Please correct profile or upload correct marks card.',
    };
  }

  const diff = Math.abs(extractedMarks - profileMarks);
  if (diff <= 5) {
    return {
      status: 'verified',
      message: 'Marks Verified - Matches Marks Card',
    };
  }

  return {
    status: 'mismatch',
    message:
      'Mismatch! Profile Marks % does not match Marks Card. Please correct profile or upload correct marks card.',
  };
}
