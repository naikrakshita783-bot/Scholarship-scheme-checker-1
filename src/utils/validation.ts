import {
  EDUCATION_AGE_RANGES,
  EDUCATION_TO_SCHEME_COURSES,
  KARNATAKA_PIN_PREFIXES,
  type EducationLevel,
  type StudentProfile,
} from '../types/scholarship';
import { REAL_SCHEMES, type ScholarshipScheme } from '../data/schemes';

const BLOCKED_DUMMY_MOBILES = new Set(['0000000000', '1111111111', '1234567890']);

export function validateSignupInput(values: {
  fullName: string;
  email: string;
  mobile: string;
  password: string;
}): string | null {
  const name = values.fullName.trim();
  const email = values.email.trim();
  const mobile = values.mobile.replace(/\D/g, '');
  const password = values.password;

  if (name.length < 3) {
    return 'Full Name must be at least 3 characters.';
  }
  if (!email.includes('@') || !email.includes('.')) {
    return 'Email ID must be valid and contain @ and .';
  }
  if (mobile.length !== 10) {
    return 'Mobile Number must be 10 digits.';
  }
  if (BLOCKED_DUMMY_MOBILES.has(mobile)) {
    return 'Invalid Mobile Number. Dummy numbers (0000000000, 1111111111, 1234567890) are blocked.';
  }
  if (!/^[6-9]\d{9}$/.test(mobile)) {
    return 'Mobile Number must be 10 digits starting with 6, 7, 8, or 9.';
  }
  if (password.length < 6) {
    return 'Password must be at least 6 characters.';
  }
  return null;
}

export function getMaxAllowedDobDate(): string {
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  return yesterday.toISOString().split('T')[0];
}

export function calculateAgeFromDob(dob: string): number | null {
  if (!dob) return null;
  const parts = dob.split('-');
  if (parts.length !== 3) return null;
  const year = Number(parts[0]);
  if (!Number.isFinite(year) || year < 1940) return null;

  const currentYear = new Date().getFullYear();
  return currentYear - year;
}

export function isDobValid(dob: string): { valid: boolean; error?: string } {
  if (!dob) {
    return { valid: false, error: 'Please select your Date of Birth.' };
  }
  const picked = new Date(`${dob}T00:00:00`);
  if (Number.isNaN(picked.getTime())) {
    return { valid: false, error: 'Please enter a valid Date of Birth.' };
  }
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  if (picked >= today) {
    return { valid: false, error: 'DOB cannot be today or a future date.' };
  }
  return { valid: true };
}

export function validateAgeVsEducation(
  age: number | null,
  education: EducationLevel | '',
): { status: 'green' | 'red' | 'idle'; message: string } {
  if (age === null || !education) {
    return { status: 'idle', message: '' };
  }
  const range = EDUCATION_AGE_RANGES[education];
  if (!range) {
    return { status: 'idle', message: '' };
  }
  if (age < range.min || age > range.max) {
    return {
      status: 'red',
      message: `Age ${age} does not match Education ${education}. Check DOB or Education.`,
    };
  }
  return {
    status: 'green',
    message: `Age ${age} matches Education`,
  };
}

export function validatePinForDistrict(
  pinCode: string,
  state: string,
  district: string,
): { valid: boolean; error?: string } {
  const cleanPin = pinCode.replace(/\D/g, '');
  if (!/^\d{6}$/.test(cleanPin)) {
    return { valid: false, error: 'PIN Code must be 6 digits.' };
  }
  if (cleanPin === '000000') {
    return { valid: false, error: 'PIN Code cannot be 000000.' };
  }
  if (state === 'Karnataka' && district) {
    const allowedPrefixes = KARNATAKA_PIN_PREFIXES[district];
    if (allowedPrefixes && allowedPrefixes.length > 0) {
      const matched = allowedPrefixes.some((prefix) => cleanPin.startsWith(prefix));
      if (!matched) {
        return {
          valid: false,
          error: `PIN does not belong to ${district}`,
        };
      }
    }
  }
  return { valid: true };
}

export function validateProfileForSave(profile: StudentProfile): string | null {
  const dobCheck = isDobValid(profile.dob);
  if (!dobCheck.valid) return dobCheck.error || 'Invalid DOB.';

  const age = calculateAgeFromDob(profile.dob);
  if (age === null) return 'Invalid Date of Birth.';

  if (!profile.education) {
    return 'Please select your Education level.';
  }

  const ageCheck = validateAgeVsEducation(age, profile.education);
  if (ageCheck.status === 'red') {
    return ageCheck.message;
  }

  if (!profile.state) {
    return 'Please select your State.';
  }
  if (!profile.district) {
    return 'Please choose your District from the dropdown.';
  }

  const pinCheck = validatePinForDistrict(profile.pinCode, profile.state, profile.district);
  if (!pinCheck.valid) {
    return pinCheck.error || 'Invalid PIN Code.';
  }

  if (profile.collegeName.trim().length < 5) {
    return 'College Name must be at least 5 characters.';
  }

  const incomeNum = Number(profile.annualIncome);
  if (profile.annualIncome.trim() === '' || Number.isNaN(incomeNum) || incomeNum < 0) {
    return 'Please enter a valid Annual Family Income.';
  }

  const marksNum = Number(profile.previousMarks);
  if (
    profile.previousMarks.trim() === '' ||
    Number.isNaN(marksNum) ||
    marksNum < 0 ||
    marksNum > 100
  ) {
    return 'Previous Marks % must be between 0 and 100.';
  }

  return null;
}

const ENGINEERING_EDUCATION_LEVELS = new Set<EducationLevel>([
  'B.E. - Bachelor of Engineering',
  'B.Tech - Bachelor of Technology',
  'M.Tech',
  'M.E.',
]);

export function isEngineeringEducation(education: EducationLevel | ''): boolean {
  return Boolean(education && ENGINEERING_EDUCATION_LEVELS.has(education));
}

export interface ProfileEligibilityOutcome {
  eligible: boolean;
  reasons: string[];
  matchedSchemes: ScholarshipScheme[];
  isEngineering: boolean;
}

export function evaluateEligibilityFromProfile(profile: StudentProfile): ProfileEligibilityOutcome {
  if (!profile.education) {
    return {
      eligible: false,
      reasons: ['Please select your Education in My Profile first.'],
      matchedSchemes: [],
      isEngineering: false,
    };
  }

  const incomeNum = Number(profile.annualIncome);
  if (profile.annualIncome.trim() === '' || Number.isNaN(incomeNum) || incomeNum < 0) {
    return {
      eligible: false,
      reasons: ['Please enter a valid Annual Family Income in My Profile first.'],
      matchedSchemes: [],
      isEngineering: false,
    };
  }

  const marksNum = Number(profile.previousMarks);
  if (
    profile.previousMarks.trim() === '' ||
    Number.isNaN(marksNum) ||
    marksNum < 0 ||
    marksNum > 100
  ) {
    return {
      eligible: false,
      reasons: ['Please enter valid Previous Marks % (0-100) in My Profile first.'],
      matchedSchemes: [],
      isEngineering: false,
    };
  }

  const income = incomeNum;
  const marks = marksNum;
  const normState = (profile.state || 'Karnataka').trim().toLowerCase();
  const normCaste = (profile.casteCategory || 'General').trim().toLowerCase();
  const targetCourses = EDUCATION_TO_SCHEME_COURSES[profile.education] || [];
  const normTargetCourses = targetCourses.map((c) => c.toLowerCase());
  const isEngineering = isEngineeringEducation(profile.education);

  const matchedSchemes = REAL_SCHEMES.filter((scheme) => {
    if (scheme.disabilityRequired) return false;
    // Skip female-only schemes when profile does not capture gender
    const isFemaleOnly =
      scheme.eligibility.genders.length === 1 &&
      scheme.eligibility.genders[0].toLowerCase() === 'female';
    if (isFemaleOnly) return false;

    const schemeStates = scheme.states.map((s) => s.toLowerCase());
    const stateMatch = schemeStates.includes('all india') || schemeStates.includes(normState);
    if (!stateMatch) return false;

    const casteMatch = scheme.eligibility.castes.some((c) => {
      const lc = c.toLowerCase();
      return lc === 'all' || lc === normCaste;
    });
    if (!casteMatch) return false;

    if (income > scheme.eligibility.maxIncome) return false;
    if (marks < scheme.eligibility.minMarks) return false;

    const courseMatch = scheme.eligibility.courses.some(
      (c) => c.toLowerCase() === 'all' || normTargetCourses.includes(c.toLowerCase()),
    );
    return courseMatch;
  }).sort((a, b) => {
    if (isEngineering) {
      const aDedicatedEng =
        a.eligibility.courses.includes('Engineering / B.Tech') &&
        !a.eligibility.courses.includes('Undergraduate (UG)')
          ? 1
          : 0;
      const bDedicatedEng =
        b.eligibility.courses.includes('Engineering / B.Tech') &&
        !b.eligibility.courses.includes('Undergraduate (UG)')
          ? 1
          : 0;
      if (aDedicatedEng !== bDedicatedEng) return bDedicatedEng - aDedicatedEng;

      const aEng = a.eligibility.courses.includes('Engineering / B.Tech') ? 1 : 0;
      const bEng = b.eligibility.courses.includes('Engineering / B.Tech') ? 1 : 0;
      if (aEng !== bEng) return bEng - aEng;
    }
    return b.numericAmount - a.numericAmount;
  });

  if (matchedSchemes.length === 0) {
    const reasons: string[] = [];
    if (income > 400000) {
      reasons.push(
        `No scholarships matched Annual Family Income Rs. ${income.toLocaleString('en-IN')} for ${profile.casteCategory} in ${profile.state}.`,
      );
    } else if (marks < 45) {
      reasons.push(
        `No scholarships matched Previous Marks ${marks}% (most schemes require 45%+).`,
      );
    } else {
      reasons.push(
        `No schemes matched your combination of ${profile.education}, ${profile.casteCategory}, Income Rs. ${income.toLocaleString('en-IN')}, Marks ${marks}% in ${profile.state}.`,
      );
    }
    return {
      eligible: false,
      reasons,
      matchedSchemes: [],
      isEngineering,
    };
  }

  return {
    eligible: true,
    reasons: [
      `State: ${profile.state}`,
      `Education: ${profile.education}`,
      `Category: ${profile.casteCategory}`,
      `Income: Rs. ${income.toLocaleString('en-IN')}`,
      `Marks: ${marks}%`,
    ],
    matchedSchemes,
    isEngineering,
  };
}


