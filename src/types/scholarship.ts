export type EducationLevel =
  | '10th/SSLC'
  | 'PUC/12th'
  | 'Diploma'
  | 'Graduation (BCA/B.Com/BBA/BA)'
  | 'Post-Graduation'
  | 'PhD';

export type CasteCategory = 'General' | 'OBC' | 'SC' | 'ST' | 'EWS';

export interface StudentProfile {
  dob: string;
  age: number | null;
  education: EducationLevel | '';
  state: string;
  district: string;
  pinCode: string;
  collegeName: string;
  casteCategory: CasteCategory;
  annualIncome: string;
  previousMarks: string;
}

export interface UserAccount {
  id: string;
  fullName: string;
  email: string;
  mobile: string;
  password: string;
  profile: StudentProfile;
  createdAt: string;
  updatedAt: string;
}

export interface DocumentReadResult {
  documentType: string;
  name: string | null;
  marksOrIncome: string | null;
  status: 'Uploaded Successfully';
}

export interface VerificationResult {
  status: 'green' | 'red';
  message: string;
  aiReadText: string;
  detectedIncome?: number | null;
}

export interface OfficialScheme {
  id: string;
  name: string;
  amount: string;
  lastDate: string;
  portalUrl: string;
  portalLabel: string;
}

export const EDUCATION_OPTIONS: EducationLevel[] = [
  '10th/SSLC',
  'PUC/12th',
  'Diploma',
  'Graduation (BCA/B.Com/BBA/BA)',
  'Post-Graduation',
  'PhD',
];

export const EDUCATION_AGE_RANGES: Record<EducationLevel, { min: number; max: number }> = {
  '10th/SSLC': { min: 14, max: 16 },
  'PUC/12th': { min: 16, max: 18 },
  Diploma: { min: 16, max: 20 },
  'Graduation (BCA/B.Com/BBA/BA)': { min: 17, max: 22 },
  'Post-Graduation': { min: 21, max: 26 },
  PhD: { min: 23, max: 35 },
};

export const CASTE_OPTIONS: CasteCategory[] = ['General', 'OBC', 'SC', 'ST', 'EWS'];

export const KARNATAKA_DISTRICTS: string[] = [
  'Bagalkote',
  'Ballari',
  'Belagavi',
  'Bengaluru Rural',
  'Bengaluru Urban',
  'Bidar',
  'Chamarajanagara',
  'Chikballapur',
  'Chikkamagaluru',
  'Chitradurga',
  'Dakshina Kannada',
  'Davangere',
  'Dharwad',
  'Gadag',
  'Hassan',
  'Haveri',
  'Kalaburagi',
  'Kodagu',
  'Kolar',
  'Koppal',
  'Mandya',
  'Mysuru',
  'Raichur',
  'Ramanagara',
  'Shivamogga',
  'Tumakuru',
  'Udupi',
  'Uttara Kannada',
  'Vijayanagara',
  'Vijayapura',
  'Yadgir',
];

export const KARNATAKA_PIN_PREFIXES: Record<string, string[]> = {
  Bagalkote: ['5871', '5872', '5873'],
  Ballari: ['5831', '5832'],
  Belagavi: ['5900', '5911', '5912', '5913'],
  'Bengaluru Rural': ['5600', '5612', '5621'],
  'Bengaluru Urban': ['5600'],
  Bidar: ['5853', '5854'],
  Chamarajanagara: ['5711', '5713', '5714'],
  Chikballapur: ['5612', '5621', '5631'],
  Chikkamagaluru: ['5771', '5772', '5775'],
  Chitradurga: ['5775', '5776'],
  'Dakshina Kannada': ['5741', '5742', '5750'],
  Davangere: ['5770', '5772', '5775'],
  Dharwad: ['5800', '5811', '5812'],
  Gadag: ['5821', '5822'],
  Hassan: ['5731', '5732'],
  Haveri: ['5811', '5812'],
  Kalaburagi: ['5851', '5852', '5853'],
  Kodagu: ['5712'],
  Kolar: ['5631'],
  Koppal: ['5832'],
  Mandya: ['5714'],
  Mysuru: ['5700'],
  Raichur: ['5841'],
  Ramanagara: ['5621'],
  Shivamogga: ['5772', '5774'],
  Tumakuru: ['5721', '5722'],
  Udupi: ['5761', '5762'],
  'Uttara Kannada': ['5813', '5814'],
  Vijayanagara: ['5831', '5832'],
  Vijayapura: ['5861', '5862'],
  Yadgir: ['5852', '5853'],
};

export const STATE_DISTRICTS: Record<string, string[]> = {
  Karnataka: KARNATAKA_DISTRICTS,
  'Andhra Pradesh': ['Anantapur', 'Chittoor', 'Guntur', 'Krishna', 'Kurnool', 'Visakhapatnam'],
  Delhi: ['Central Delhi', 'East Delhi', 'New Delhi', 'North Delhi', 'South Delhi', 'West Delhi'],
  Gujarat: ['Ahmedabad', 'Gandhinagar', 'Rajkot', 'Surat', 'Vadodara'],
  Kerala: ['Ernakulam', 'Kannur', 'Kochi', 'Kozhikode', 'Thiruvananthapuram', 'Thrissur'],
  'Madhya Pradesh': ['Bhopal', 'Gwalior', 'Indore', 'Jabalpur', 'Ujjain'],
  Maharashtra: ['Aurangabad', 'Mumbai', 'Nagpur', 'Nashik', 'Pune', 'Thane'],
  Rajasthan: ['Ajmer', 'Bikaner', 'Jaipur', 'Jodhpur', 'Kota', 'Udaipur'],
  'Tamil Nadu': ['Chennai', 'Coimbatore', 'Madurai', 'Salem', 'Tiruchirappalli', 'Vellore'],
  Telangana: ['Hyderabad', 'Karimnagar', 'Khammam', 'Nizamabad', 'Rangareddy', 'Warangal'],
  'Uttar Pradesh': ['Agra', 'Allahabad', 'Kanpur', 'Lucknow', 'Noida', 'Varanasi'],
  'West Bengal': ['Darjeeling', 'Howrah', 'Kolkata', 'Murshidabad', 'Siliguri'],
};

export const INDIAN_STATES: string[] = [
  'Karnataka',
  'Andhra Pradesh',
  'Delhi',
  'Gujarat',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Rajasthan',
  'Tamil Nadu',
  'Telangana',
  'Uttar Pradesh',
  'West Bengal',
];

export const OFFICIAL_SCHEMES: OfficialScheme[] = [
  {
    id: 'post-matric-ka',
    name: 'Post-Matric Scholarship Karnataka',
    amount: 'Rs.10000/Year',
    lastDate: '31 Oct 2026',
    portalUrl: 'https://ssp.karnataka.gov.in',
    portalLabel: 'ssp.karnataka.gov.in',
  },
  {
    id: 'nsp-merit',
    name: 'NSP Merit Scholarship',
    amount: 'Rs.12000/Year',
    lastDate: '15 Nov 2026',
    portalUrl: 'https://scholarships.gov.in',
    portalLabel: 'scholarships.gov.in',
  },
  {
    id: 'vidyasiri-ka',
    name: 'Vidyasiri Scholarship',
    amount: 'Rs.8000/Year',
    lastDate: '30 Nov 2026',
    portalUrl: 'https://ssp.karnataka.gov.in',
    portalLabel: 'ssp.karnataka.gov.in',
  },
];
