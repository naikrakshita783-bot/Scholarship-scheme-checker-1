import type { StudentProfile, UserAccount } from '../types/scholarship';

const ALL_USERS_KEY = 'scholarship_all_users';
const CURRENT_EMAIL_KEY = 'scholarship_current_user_email';

export function createEmptyProfile(): StudentProfile {
  return {
    dob: '',
    age: null,
    education: '',
    state: 'Karnataka',
    district: '',
    pinCode: '',
    collegeName: '',
    casteCategory: 'General',
    annualIncome: '',
    previousMarks: '',
  };
}

const LEGACY_EDUCATION_MAP: Record<string, StudentProfile['education']> = {
  '10th/SSLC': 'SSLC',
  'PUC/12th': 'PUC',
  'Graduation (BCA/B.Com/BBA/BA)': 'B.Com',
  'Post-Graduation': 'M.Tech',
  PhD: 'M.Tech',
};

function sanitizeUser(raw: Partial<UserAccount>): UserAccount {
  const email = String(raw.email || '').trim().toLowerCase();
  const profileRaw = (raw.profile && typeof raw.profile === 'object' ? raw.profile : {}) as Partial<StudentProfile>;
  const empty = createEmptyProfile();
  const rawEdu = String(profileRaw.education ?? empty.education);
  const normalizedEdu = (LEGACY_EDUCATION_MAP[rawEdu] ?? rawEdu) as StudentProfile['education'];

  return {
    id: String(raw.id || `usr_${Date.now()}`),
    fullName: String(raw.fullName || '').trim(),
    email,
    mobile: String(raw.mobile || '').replace(/\D/g, '').slice(0, 10),
    password: String(raw.password || ''),
    profile: {
      dob: String(profileRaw.dob ?? empty.dob),
      age: typeof profileRaw.age === 'number' ? profileRaw.age : null,
      education: normalizedEdu,
      state: String(profileRaw.state || empty.state),
      district: String(profileRaw.district || empty.district),
      pinCode: String(profileRaw.pinCode || empty.pinCode).replace(/\D/g, '').slice(0, 6),
      collegeName: String(profileRaw.collegeName || empty.collegeName),
      casteCategory: (profileRaw.casteCategory || empty.casteCategory) as StudentProfile['casteCategory'],
      annualIncome: String(profileRaw.annualIncome ?? empty.annualIncome),
      previousMarks: String(profileRaw.previousMarks ?? empty.previousMarks),
    },
    createdAt: String(raw.createdAt || new Date().toISOString()),
    updatedAt: String(raw.updatedAt || new Date().toISOString()),
  };
}

export function getAllUsers(): UserAccount[] {
  try {
    const raw = localStorage.getItem(ALL_USERS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.map((item) => sanitizeUser(item));
  } catch {
    return [];
  }
}

export function saveAllUsers(users: UserAccount[]): void {
  localStorage.setItem(ALL_USERS_KEY, JSON.stringify(users.map((u) => sanitizeUser(u))));
}

export function getCurrentUserEmail(): string {
  return (localStorage.getItem(CURRENT_EMAIL_KEY) || '').trim().toLowerCase();
}

export function getCurrentUser(): UserAccount | null {
  const email = getCurrentUserEmail();
  if (!email) return null;
  const users = getAllUsers();
  return users.find((u) => u.email === email) || null;
}

export function registerUser(input: {
  fullName: string;
  email: string;
  mobile: string;
  password: string;
}): UserAccount {
  const cleanEmail = input.email.trim().toLowerCase();
  const cleanMobile = input.mobile.replace(/\D/g, '').slice(0, 10);
  const users = getAllUsers();

  if (users.some((u) => u.email === cleanEmail)) {
    throw new Error('An account with this Email ID already exists. Please Login.');
  }

  const now = new Date().toISOString();
  const newUser: UserAccount = {
    id: `usr_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    fullName: input.fullName.trim(),
    email: cleanEmail,
    mobile: cleanMobile,
    password: input.password,
    profile: createEmptyProfile(),
    createdAt: now,
    updatedAt: now,
  };

  saveAllUsers([newUser, ...users]);
  localStorage.removeItem(CURRENT_EMAIL_KEY);
  return newUser;
}

export function loginUser(identifier: string, password: string): UserAccount {
  const raw = identifier.trim();
  const cleanEmail = raw.toLowerCase();
  const cleanMobile = raw.replace(/\D/g, '');
  const users = getAllUsers();

  const match = users.find((u) => {
    const emailMatch = Boolean(cleanEmail && u.email === cleanEmail);
    const mobileMatch = Boolean(cleanMobile.length === 10 && u.mobile === cleanMobile);
    return emailMatch || mobileMatch;
  });

  if (!match || match.password !== password) {
    throw new Error('Invalid Email/Mobile or Password.');
  }

  localStorage.setItem(CURRENT_EMAIL_KEY, match.email);
  return match;
}

export function logoutUser(): void {
  localStorage.removeItem(CURRENT_EMAIL_KEY);
}

export function updateUserProfile(email: string, profile: StudentProfile): UserAccount {
  const cleanEmail = email.trim().toLowerCase();
  const users = getAllUsers();
  const idx = users.findIndex((u) => u.email === cleanEmail);
  if (idx === -1) {
    throw new Error('Logged-in account not found.');
  }

  const updated: UserAccount = {
    ...users[idx],
    profile: { ...profile },
    updatedAt: new Date().toISOString(),
  };
  users[idx] = updated;
  saveAllUsers(users);
  return updated;
}
